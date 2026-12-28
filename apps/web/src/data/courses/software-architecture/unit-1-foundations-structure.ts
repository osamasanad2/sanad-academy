import type { CourseLesson } from "@/data/course-types";

export const archUnit1Lessons: CourseLesson[] = [
  {
    slug: "what-is-architecture-quality-attributes",
    titleAr:
      "ما معمارية البرمجيات (Software Architecture)؟ سمات الجودة (Quality Attributes) من الصفر",
    titleEn: "What is software architecture? Quality attributes from zero",
    summaryAr:
      "مدخل كورس معمارية البرمجيات في هندسة البرمجيات: المعمارية قرارات كبيرة يصعب عكسها، وسمات جودة كالأداء والتوافر والأمن وقابلية التعديل تحكمها، بمحاكاة صغيرة تقيس زمن استجابة وتوافرًا.",
    summaryEn:
      "Entry to the Software Architecture course in software engineering: architecture is big hard-to-reverse decisions governed by quality attributes like performance, availability, security, and modifiability, with small simulations measuring latency and availability.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Software_architecture",
    prerequisitesAr: [
      "لا متطلب سابق في هذا الموضوع؛ يكفي أساسيات Python: دوال وكلاسات وقوائم.",
    ],
    prerequisitesEn: [
      "No prerequisite in this topic; basic Python (functions, classes, lists) is enough.",
    ],
    objectivesAr: [
      "تعريف المعمارية وقراراتها صعبة العكس.",
      "سمات جودة رئيسية وقياسها بأرقام.",
      "التمييز بين متطلب وظيفي وسمة جودة.",
      "سيناريو سمة جودة قابل للاختبار.",
      "خريطة كورس المعمارية كاملة.",
    ],
    objectivesEn: [
      "Define architecture and its hard-to-reverse decisions.",
      "Key quality attributes and measuring them numerically.",
      "Distinguish functional requirements from quality attributes.",
      "A testable quality-attribute scenario.",
      "The full architecture course map.",
    ],
    explanationAr: [
      "المعمارية بنية النظام: مكوناته وعلاقاتها وقراراتها الكبيرة التي يصعب عكسها لاحقًا كتقسيم الخدمات واختيار قاعدة البيانات ونمط التواصل. قرارات صغيرة قابلة للعكس ليست معمارية بل تفاصيل تنفيذ.",
      "سمات الجودة (Quality Attributes) كيف يعمل النظام لا ماذا يفعل: أداء، توافر، أمن، قابلية تعديل وتوسع واختبار. متطلب وظيفي يقول «يدفع المستخدم» وسمة جودة تقول «الدفع يكتمل في ثانيتين عند ألف مستخدم متزامن».",
      "سمة بلا رقم أمنية. سيناريو سمة الجودة: محفز وبيئة واستجابة وقياس. «عند ذروة ألف طلب بالثانية، زمن الاستجابة عند المئوي 95 أقل من 300 مللي ثانية» قرار قابل للتصميم والاختبار.",
      "لا معمارية مثلى مطلقًا؛ معمارية مناسبة لسمات نظامك وقيودك وفريقك. هذا الكورس يعلمك اختيارًا مبررًا بمقايضات موثقة لا حفظ أسماء أنماط.",
    ],
    explanationEn: [
      "Architecture is system structure: components, their relations, and big decisions hard to reverse later, like service decomposition, database choice, and communication style. Small reversible decisions are not architecture but implementation details.",
      "Quality attributes are how the system works, not what it does: performance, availability, security, modifiability, scalability, testability. A functional requirement says 'users pay'; a quality attribute says 'payment completes in two seconds at a thousand concurrent users'.",
      "An attribute without a number is a wish. A quality-attribute scenario: stimulus, environment, response, measure. 'At a peak of a thousand requests per second, p95 latency under 300 milliseconds' is a designable, testable decision.",
      "There is no absolutely optimal architecture; only one fitting your system's attributes, constraints, and team. This course teaches justified choice with documented trade-offs, not memorizing pattern names.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما معمارية البرمجيات؟",
          en: "From zero, no background 1: What is software architecture?",
        },
        paragraphs: {
          ar: [
            "قرارات بناء النظام الكبيرة: مكوناته وحدوده وكيف يتواصل ويتوسع ويصمد، نتعلمها بأمثلة صغيرة تعمل فورًا.",
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة في موضوعه: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "The big decisions of building a system: components, boundaries, communication, scaling, and resilience, learned through small runnable examples.",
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
            "ثبّت Python 3.11+ من python.org وتحقق بـ python3 --version، وجهّز محررًا مثل VS Code ومجلدًا لتمارين الكورس.",
            "ثبّت Python 3.11+ من python.org وتحقق بـ python3 --version، وجهّز محررًا مثل VS Code ومجلدًا لتمارين الكورس.",
          ],
          en: [
            "Install Python 3.11+ from python.org, verify with python3 --version, and prepare an editor such as VS Code plus an exercises folder.",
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
            "ستشغّل أول محاكاة معمارية في هذا الدرس وترى نتيجتها بعينك قبل أي نظرية.",
            "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار.",
          ],
          en: [
            "You will run this lesson's first architecture simulation and see its result before any theory.",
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
            "نبدأ بسمات الجودة والمقايضات ثم أنماط البنية الداخلية فالأنظمة الموزعة فالتشغيل والموثوقية، ونختم بمشروع معماري كامل بوثائق قرار.",
            "نبدأ بسمات الجودة والمقايضات ثم أنماط البنية الداخلية فالأنظمة الموزعة فالتشغيل والموثوقية، ونختم بمشروع معماري كامل بوثائق قرار.",
          ],
          en: [
            "We start with quality attributes and trade-offs, then internal structure, distributed systems, operations and reliability, ending with a full architecture project with decision records.",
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
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نستورد وحدة الوقت time. (2) سطر فارغ. (3) نسجل لحظة البدء. (4) عمل حسابي نقيس زمنه. (5) الفرق بالثواني نحوله لمللي ثانية. (6) نطبع نتيجة العمل. (7) نطبع زمن الاستجابة مقاسًا برقم.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Import the time module. (2) Blank line. (3) Record the start moment. (4) Computation whose time we measure. (5) Difference in seconds converted to milliseconds. (6) Print the work result. (7) Print measured latency as a number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import time\n\nstart = time.time()\ntotal = sum(range(100000))\nelapsed_ms = (time.time() - start) * 1000\nprint('total:', total)\nprint('elapsed ms:', round(elapsed_ms, 2))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "total: 4999950000\nelapsed ms: 1.64",
        },
      },
      {
        title: {
          ar: "قياس التوافر بأرقام التسعات",
          en: "Measuring availability in nines",
        },
        paragraphs: {
          ar: [
            "توافر 99.9% يعني توقفًا مسموحًا نحو 8.76 ساعة سنويًا، و99.99% نحو 52 دقيقة. كل تسعة إضافية تكلفة معمارية وتشغيلية كبيرة؛ الرقم يقرر الاستثمار.",
            "محاكاة تحسب التوقف المسموح لكل مستوى فترى ثمن التسعات قبل وعد العملاء بها.",
          ],
          en: [
            "99.9% availability allows about 8.76 hours of yearly downtime; 99.99% about 52 minutes. Each extra nine is major architectural and operational cost; the number decides investment.",
            "A simulation computing allowed downtime per level shows the price of nines before promising them to customers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "minutes_year = 365 * 24 * 60\nfor availability in [99.0, 99.9, 99.99, 99.999]:\n    downtime = minutes_year * (100 - availability) / 100\n    print(availability, 'downtime min/year:', round(downtime, 1))",
          explanation: {
            ar: "توقف مسموح سنويًا لكل مستوى توافر.",
            en: "Allowed yearly downtime per availability level.",
          },
          expectedOutput:
            "99.0 downtime min/year: 5256.0\n99.9 downtime min/year: 525.6\n99.99 downtime min/year: 52.6\n99.999 downtime min/year: 5.3",
        },
        table: {
          title: {
            ar: "قرار: أي سمة تقود التصميم؟",
            en: "Decision: which attribute drives design?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["ذروة طلبات حادة", "أداء وتوسع", "قياس زمن عند الذروة"],
              cellsEn: [
                "Sharp request peaks",
                "Performance and scalability",
                "Measure latency at peak",
              ],
            },
            {
              cellsAr: [
                "توقف مكلف ماليًا",
                "توافر وموثوقية",
                "تسعات محسوبة الثمن",
              ],
              cellsEn: [
                "Costly downtime",
                "Availability and reliability",
                "Priced nines",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة",
                "أمن وخصوصية",
                "تهديدات وسيناريوهات هجوم",
              ],
              cellsEn: [
                "Sensitive data",
                "Security and privacy",
                "Threats and attack scenarios",
              ],
            },
            {
              cellsAr: [
                "متطلبات تتغير أسبوعيًا",
                "قابلية تعديل",
                "حدود وحدات واضحة",
              ],
              cellsEn: [
                "Weekly changing requirements",
                "Modifiability",
                "Clear module boundaries",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سيناريو سمة جودة قابل للاختبار",
          en: "A testable quality-attribute scenario",
        },
        paragraphs: {
          ar: [
            "نحوّل «النظام سريع وآمن» الغامضة إلى سيناريوهات مرقمة: محفز وقياس وحد نجاح. كل سيناريو يقود قرارًا معماريًا واختبار قبول.",
            "لاحظ أن السيناريو يذكر البيئة والذروة لا الحالة المثالية؛ المعمارية تُصمم للذروة والفشل لا للهدوء.",
          ],
          en: [
            "We turn vague 'the system is fast and secure' into numbered scenarios: stimulus, measure, success bound. Each scenario drives an architectural decision and an acceptance test.",
            "Notice scenarios name environment and peak, not the ideal case; architecture is designed for peak and failure, not calm.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "scenarios = [\n    ('performance', '1000 req/s peak', 'p95 < 300ms'),\n    ('availability', 'server failure', 'recover < 60s'),\n    ('security', 'brute force login', 'lock after 5 tries'),\n    ('modifiability', 'new payment provider', 'change < 2 days'),\n]\nfor name, stimulus, measure in scenarios:\n    print(name, '|', stimulus, '|', measure)",
          explanation: {
            ar: "أربعة سيناريوهات سمات بأرقام قابلة للاختبار.",
            en: "Four attribute scenarios with testable numbers.",
          },
          expectedOutput:
            "performance | 1000 req/s peak | p95 < 300ms\navailability | server failure | recover < 60s\nsecurity | brute force login | lock after 5 tries\nmodifiability | new payment provider | change < 2 days",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رقم أو لا سمة",
            en: "Tip: a number or no attribute",
          },
          body: {
            ar: "كل سمة جودة في وثيقتك برقم وبيئة وحد نجاح، وإلا فهي أمنية لا تقود قرارًا ولا تُختبر عند التسليم.",
            en: "Every quality attribute in your document with a number, environment, and success bound, or it is a wish driving no decision and untestable at delivery.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سمات غامضة",
          en: "Mistake: vague attributes",
        },
        body: {
          ar: "«سريع وآمن وقابل للتوسع» بلا أرقام لا تصمم ولا تُختبر. سيناريوهات مرقمة.",
          en: "'Fast, secure, scalable' without numbers cannot be designed or tested. Numbered scenarios.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معمارية لأقصى كل شيء",
          en: "Mistake: architecture for maximum everything",
        },
        body: {
          ar: "أعلى أداء وتوافر وأمن معًا تكلفة مستحيلة. أولويات ومقايضات صريحة.",
          en: "Maximum performance, availability, and security together cost impossibly. Explicit priorities and trade-offs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرارات كبيرة بلا توثيق",
          en: "Mistake: big decisions undocumented",
        },
        body: {
          ar: "قرار يصعب عكسه بلا سبب مكتوب يُعاد نقاشه كل شهر. وثّق من اليوم الأول.",
          en: "A hard-to-reverse decision with no written reason is re-debated monthly. Document from day one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توقف مسموح شهري",
          en: "Exercise: allowed monthly downtime",
        },
        prompt: {
          ar: "احسب دقائق التوقف المسموحة شهريًا لتوافر 99.95%.",
          en: "Compute allowed monthly downtime minutes for 99.95% availability.",
        },
        requirements: {
          ar: ["معادلة التوافر.", "نتيجة برقم واضح."],
          en: ["Availability formula.", "A clear numeric result."],
        },
        hint: {
          ar: "دقائق الشهر × نسبة التوقف.",
          en: "Month minutes × downtime ratio.",
        },
        solution: {
          language: "python",
          code: "minutes_month = 30 * 24 * 60\ndowntime = minutes_month * (100 - 99.95) / 100\nprint('allowed downtime min/month:', round(downtime, 1))",
          explanation: {
            ar: "نحو 21.6 دقيقة توقف مسموحة شهريًا.",
            en: "About 21.6 allowed downtime minutes monthly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريوهات نظامك",
          en: "Exercise: your system scenarios",
        },
        prompt: {
          ar: "اكتب ثلاثة سيناريوهات سمات لنظام دفع بأرقام وحدود نجاح واطبعها.",
          en: "Write three attribute scenarios for a payment system with numbers and success bounds; print them.",
        },
        requirements: {
          ar: ["محفز وقياس لكل سيناريو.", "بيئة ذروة أو فشل."],
          en: ["Stimulus and measure each.", "Peak or failure environment."],
        },
        hint: {
          ar: "نفس شكل سيناريوهات الدرس.",
          en: "Same shape as the lesson scenarios.",
        },
        solution: {
          language: "python",
          code: "scenarios = [\n    ('performance', '500 payments/min', 'p95 < 2s'),\n    ('availability', 'database failure', 'failover < 30s'),\n    ('security', 'stolen token', 'revoke < 1min'),\n]\nfor name, stimulus, measure in scenarios:\n    print(name, '|', stimulus, '|', measure)",
          explanation: {
            ar: "ثلاثة سيناريوهات دفع قابلة للتصميم والاختبار.",
            en: "Three payment scenarios, designable and testable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعمارية قرارات كبيرة يصعب عكسها.",
      "سمات الجودة كيف يعمل النظام لا ماذا يفعل.",
      "سيناريو برقم وبيئة وحد نجاح أو أمنية.",
      "لا مثلى مطلقًا؛ مناسبة لسماتك وقيودك.",
      "وثّق القرارات الكبيرة من اليوم الأول.",
    ],
    takeawaysEn: [
      "Architecture is big hard-to-reverse decisions.",
      "Quality attributes: how the system works, not what it does.",
      "A scenario with number, environment, bound—or a wish.",
      "No absolute optimum; fit to your attributes and constraints.",
      "Document big decisions from day one.",
    ],
    glossary: [
      {
        term: "Software Architecture",
        termAr: "معمارية البرمجيات",
        definition: {
          ar: "بنية النظام وقراراته الكبيرة صعبة العكس.",
          en: "System structure and its big hard-to-reverse decisions.",
        },
      },
      {
        term: "Quality Attribute",
        termAr: "سمة جودة",
        definition: {
          ar: "كيف يعمل النظام: أداء وتوافر وأمن.",
          en: "How the system works: performance, availability, security.",
        },
      },
      {
        term: "Availability",
        termAr: "التوافر",
        definition: {
          ar: "نسبة زمن عمل النظام المتاح.",
          en: "Percentage of time the system is available.",
        },
      },
      {
        term: "Latency",
        termAr: "زمن الاستجابة",
        definition: {
          ar: "مدة إتمام طلب واحد.",
          en: "Time to complete one request.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "scenarios = [\n    ('performance', '1000 req/s peak', 'p95 < 300ms'),\n    ('availability', 'server failure', 'recover < 60s'),\n    ('security', 'brute force login', 'lock after 5 tries'),\n    ('modifiability', 'new payment provider', 'change < 2 days'),\n]\nfor name, stimulus, measure in scenarios:\n    print(name, '|', stimulus, '|', measure)",
    quiz: [
      {
        questionAr: "«النظام يجب أن يكون سريعًا» في وثيقة معمارية. المشكلة؟",
        questionEn:
          "'The system must be fast' in an architecture document. Problem?",
        optionsAr: [
          "سمة بلا رقم لا تصمم ولا تُختبر",
          "لا مشكلة",
          "سريع يكفي",
          "السرعة بديهية",
        ],
        optionsEn: [
          "An attribute without a number cannot be designed or tested",
          "No problem",
          "Fast suffices",
          "Speed is obvious",
        ],
        answer: 0,
        explanationAr: "سيناريو برقم وبيئة وحد نجاح يحول الأمنية لقرار.",
        explanationEn:
          "A scenario with number, environment, and bound turns a wish into a decision.",
      },
      {
        questionAr: "توافر 99.99% سنويًا يعني توقفًا مسموحًا تقريبًا؟",
        questionEn: "99.99% yearly availability allows downtime of about?",
        optionsAr: [
          "يوم كامل",
          "52 دقيقة سنويًا",
          "ساعة يوميًا",
          "لا توقف إطلاقًا",
        ],
        optionsEn: [
          "A full day",
          "52 minutes yearly",
          "An hour daily",
          "Zero downtime ever",
        ],
        answer: 1,
        explanationAr: "كل تسعة إضافية تقلص التوقف وتضاعف التكلفة.",
        explanationEn: "Each extra nine shrinks downtime and multiplies cost.",
      },
      {
        questionAr: "أي مما يلي قرار معماري؟",
        questionEn: "Which of these is an architectural decision?",
        optionsAr: [
          "اسم متغير محلي",
          "لون زر",
          "تقسيم النظام لخدمات واختيار قاعدة بيانات",
          "ترتيب أسطر دالة",
        ],
        optionsEn: [
          "A local variable name",
          "Button color",
          "Decomposing into services and choosing a database",
          "Line order in a function",
        ],
        answer: 2,
        explanationAr: "المعماري كبير ويصعب عكسه؛ التفاصيل الصغيرة تنفيذ.",
        explanationEn:
          "Architectural is big and hard to reverse; small details are implementation.",
      },
      {
        questionAr: "أعلى أداء وتوافر وأمن معًا بأقصى حد. الحكم؟",
        questionEn:
          "Maximum performance, availability, and security all at once. Verdict?",
        optionsAr: [
          "هدف كل نظام",
          "مجاني بالسحابة",
          "يتحقق بالكود النظيف",
          "تكلفة مستحيلة؛ أولويات ومقايضات صريحة",
        ],
        optionsEn: [
          "Every system's goal",
          "Free in the cloud",
          "Achieved by clean code",
          "Impossible cost; explicit priorities and trade-offs",
        ],
        answer: 3,
        explanationAr: "المعمارية اختيار مبرر بين سمات متنافسة.",
        explanationEn:
          "Architecture is justified choice among competing attributes.",
      },
    ],
  },
  {
    slug: "requirements-constraints-tradeoffs",
    titleAr: "المتطلبات والقيود والمقايضات (Trade-offs): قلب قرار المعماري",
    titleEn:
      "Requirements, constraints, and trade-offs: the heart of the architect's decision",
    summaryAr:
      "ميزانية ومهلة وفريق صغير وقوانين وبيانات قائمة: القيود تحكم المعمارية قبل الأحلام. تتعلم جمع المتطلبات المعمارية المهمة وموازنة مقايضات بجدول قرار صريح.",
    summaryEn:
      "Budget, deadline, small team, laws, and existing data: constraints govern architecture before dreams. You learn gathering architecturally significant requirements and balancing trade-offs with an explicit decision table.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Software_architecture",
    prerequisitesAr: [
      "الدرس السابق: ما معمارية البرمجيات (Software Architecture)؟ سمات الجودة (Quality Attributes) من الصفر.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "استخراج متطلبات معمارية مهمة (ASR).",
      "تصنيف قيود تقنية وتنظيمية وقانونية.",
      "موازنة مقايضة بمعايير مرجحة.",
      "قانون كونواي وأثر الفريق على البنية.",
      "قرار مبرر لا انطباع شخصي.",
    ],
    objectivesEn: [
      "Extract architecturally significant requirements (ASRs).",
      "Classify technical, organizational, and legal constraints.",
      "Balance a trade-off with weighted criteria.",
      "Conway's law and team effect on structure.",
      "A justified decision, not personal impression.",
    ],
    explanationAr: [
      "المتطلبات المعمارية المهمة (ASR) هي التي تغير البنية إن تغيرت: حجم ذروة، زمن استجابة، امتثال قانوني، تكامل قائم. بقية المتطلبات تفاصيل تنفيذ داخل البنية.",
      "القيود حقائق لا اختيارات: ميزانية، مهلة إطلاق، مهارات فريق، بيانات تاريخية، قوانين حماية بيانات. معمارية تتجاهل قيدًا تفشل مهما كانت أنيقة.",
      "المقايضة (Trade-off) مكسب في سمة بثمن في أخرى: تخزين مؤقت يسرع القراءة ويعقد الاتساق، خدمات مصغرة تستقل فرقًا وتعقد التشغيل. جدول معايير مرجحة يجعل القرار قابلًا للنقاش والمراجعة.",
      "قانون كونواي: بنية النظام تشبه بنية تواصل فرق بنائه. فريق واحد صغير بنظام خدمات مصغرة كثيرة وصفة ألم؛ صمم بحدود فرقك الحقيقية لا المخطط المثالي.",
    ],
    explanationEn: [
      "Architecturally significant requirements (ASRs) are those changing structure if they change: peak volume, latency, legal compliance, existing integration. Other requirements are implementation details inside the structure.",
      "Constraints are facts, not choices: budget, launch deadline, team skills, historical data, data-protection laws. Architecture ignoring a constraint fails however elegant.",
      "A trade-off gains one attribute at another's price: caching speeds reads and complicates consistency; microservices free teams and complicate operations. A weighted-criteria table makes decisions discussable and reviewable.",
      "Conway's law: system structure mirrors the communication structure of teams building it. One small team with many microservices is a pain recipe; design to your real team boundaries, not the ideal chart.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) قاموس خياري معمارية للمقارنة. (2) أحادي: سرعة تطوير وتشغيل عاليان وتوسع أقل. (3) خدمات مصغرة: توسع عالٍ وسرعة وتشغيل أقل. (4) إغلاق قاموس الخيارات. (5) أوزان معايير بحسب أولويات المشروع. (6) نمر على كل خيار. (7) المجموع المرجح بضرب الدرجة في الوزن. (8) نطبع نتيجة كل خيار للمقارنة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Dict of two architecture options to compare. (2) Monolith: high dev speed and ops, lower scale. (3) Microservices: high scale, lower speed and ops. (4) Close the options dict. (5) Criteria weights by project priorities. (6) Iterate each option. (7) Weighted total: score times weight summed. (8) Print each option's result for comparison.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "options = {\n    'monolith': {'speed': 9, 'scale': 5, 'ops': 9},\n    'microservices': {'speed': 5, 'scale': 9, 'ops': 4},\n}\nweights = {'speed': 3, 'scale': 2, 'ops': 2}\nfor name, scores in options.items():\n    total = sum(scores[k] * weights[k] for k in weights)\n    print(name, total)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "monolith 55\nmicroservices 41",
        },
      },
      {
        title: {
          ar: "حساسية القرار للأوزان",
          en: "Decision sensitivity to weights",
        },
        paragraphs: {
          ar: [
            "غيّر وزن التوسع فينقلب القرار: مشروع ذروته ضخمة يختار خدمات، وفريق صغير بمهلة قصيرة يختار أحاديًا. لا إجابة صحيحة بلا سياق أوزان.",
            "تحليل الحساسية يكشف أي معيار يقلب القرار فعلًا، فيتركز النقاش عليه بدل الجدل العام.",
          ],
          en: [
            "Change the scale weight and the decision flips: a huge-peak project chooses services; a small team with a short deadline chooses monolith. No right answer without weight context.",
            "Sensitivity analysis reveals which criterion actually flips the decision, focusing discussion there instead of general argument.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "options = {\n    'monolith': {'speed': 9, 'scale': 5},\n    'microservices': {'speed': 5, 'scale': 9},\n}\nfor scale_weight in [1, 3, 5]:\n    print('scale weight', scale_weight)\n    for name, s in options.items():\n        print(name, s['speed'] * 2 + s['scale'] * scale_weight)",
          explanation: {
            ar: "قرار ينقلب بتغير وزن معيار واحد.",
            en: "A decision flipping as one criterion's weight changes.",
          },
          expectedOutput:
            "scale weight 1\nmonolith 23\nmicroservices 19\nscale weight 3\nmonolith 33\nmicroservices 37\nscale weight 5\nmonolith 43\nmicroservices 55",
        },
        table: {
          title: {
            ar: "قرار: كيف توازن مقايضة؟",
            en: "Decision: how to balance a trade-off?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قيود صلبة موجودة",
                "رشّح أولًا",
                "القانون والميزانية لا يفاوضان",
              ],
              cellsEn: [
                "Hard constraints exist",
                "Filter first",
                "Law and budget do not negotiate",
              ],
            },
            {
              cellsAr: [
                "معايير متنافسة",
                "جدول مرجح",
                "أوزان صريحة قابلة للنقاش",
              ],
              cellsEn: [
                "Competing criteria",
                "Weighted table",
                "Explicit discussable weights",
              ],
            },
            {
              cellsAr: [
                "قرار متقارب النقاط",
                "تحليل حساسية",
                "أي معيار يقلب القرار؟",
              ],
              cellsEn: [
                "Close-scoring decision",
                "Sensitivity analysis",
                "Which criterion flips it?",
              ],
            },
            {
              cellsAr: ["فريق صغير واحد", "بساطة بنية", "قانون كونواي يحكم"],
              cellsEn: [
                "One small team",
                "Structural simplicity",
                "Conway's law governs",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قيود تقتل خيارات قبل المقارنة",
          en: "Constraints killing options before comparison",
        },
        paragraphs: {
          ar: [
            "قيد قانوني يفرض إقامة البيانات محليًا يقتل مزودًا سحابيًا أجنبيًا قبل أي جدول نقاط. القيود الصلبة ترشح أولًا، والمقايضات توازن الباقي.",
            "ميزانية ومهلة ومهارات فريق قيود صلبة مشابهة؛ تجاهلها ينتج معمارية ورقية لا تُبنى.",
          ],
          en: [
            "A legal constraint mandating local data residency kills a foreign cloud provider before any scoring table. Hard constraints filter first; trade-offs balance the rest.",
            "Budget, deadline, and team skills are similar hard constraints; ignoring them produces paper architecture that never gets built.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "providers = [\n    ('global-cloud', 'eu'),\n    ('local-cloud', 'eg'),\n    ('on-premise', 'eg'),\n]\nrequired_region = 'eg'\nallowed = [name for name, region in providers if region == required_region]\nprint('allowed:', allowed)",
          explanation: {
            ar: "قيد إقامة بيانات يرشح الخيارات قبل أي مقارنة.",
            en: "A data-residency constraint filtering options before comparison.",
          },
          expectedOutput: "allowed: ['local-cloud', 'on-premise']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن المتطلب الذي يغير البنية",
            en: "Tip: ask which requirement changes structure",
          },
          body: {
            ar: "في اجتماع متطلبات اسأل: لو تضاعف هذا الرقم عشر مرات هل تتغير البنية؟ نعم تعني متطلبًا معماريًا مهمًا يستحق سيناريو وقياسًا.",
            en: "In a requirements meeting ask: if this number multiplied tenfold, would structure change? Yes means an architecturally significant requirement deserving a scenario and measure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة بلا أوزان",
          en: "Mistake: comparison without weights",
        },
        body: {
          ar: "قائمة مزايا وعيوب بلا أولويات لا تحسم قرارًا. أوزان صريحة من أصحاب المصلحة.",
          en: "Pros and cons without priorities decide nothing. Explicit weights from stakeholders.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل قيود الفريق",
          en: "Mistake: ignoring team constraints",
        },
        body: {
          ar: "معمارية فوق مهارات الفريق وعدد أفراده تفشل تشغيلًا. كونواي يحكم.",
          en: "Architecture beyond team skills and size fails in operations. Conway governs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل متطلب معماري",
          en: "Mistake: every requirement architectural",
        },
        body: {
          ar: "غرق في تفاصيل لا تغير البنية يضيع المهم. ركز على ASR فقط.",
          en: "Drowning in details that never change structure loses the important. Focus on ASRs only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول قرار قاعدة بيانات",
          en: "Exercise: database decision table",
        },
        prompt: {
          ar: "قارن SQL وNoSQL بمعايير مرجحة لمشروع متجر واطبع النتيجتين.",
          en: "Compare SQL and NoSQL with weighted criteria for a store project; print both results.",
        },
        requirements: {
          ar: ["ثلاثة معايير بأوزان.", "مجموع مرجح لكل خيار."],
          en: ["Three weighted criteria.", "Weighted total per option."],
        },
        hint: {
          ar: "نفس شكل مثال الدرس.",
          en: "Same shape as the lesson example.",
        },
        solution: {
          language: "python",
          code: "options = {\n    'sql': {'consistency': 9, 'scale': 6, 'simplicity': 8},\n    'nosql': {'consistency': 5, 'scale': 9, 'simplicity': 6},\n}\nweights = {'consistency': 3, 'scale': 2, 'simplicity': 2}\nfor name, scores in options.items():\n    total = sum(scores[k] * weights[k] for k in weights)\n    print(name, total)",
          explanation: {
            ar: "قرار قاعدة بأوزان صريحة قابلة للنقاش.",
            en: "A database decision with explicit discussable weights.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترشيح بقيود",
          en: "Exercise: filtering by constraints",
        },
        prompt: {
          ar: "رشح تقنيات بقيود مهلة ومهارة فريق قبل أي مقارنة نقاط.",
          en: "Filter technologies by deadline and team-skill constraints before any scoring.",
        },
        requirements: {
          ar: ["قيدان صلبان.", "قائمة مسموحة مطبوعة."],
          en: ["Two hard constraints.", "Printed allowed list."],
        },
        hint: {
          ar: "شرطان معًا في ترشيح واحد.",
          en: "Two conditions in one filter.",
        },
        solution: {
          language: "python",
          code: "techs = [\n    ('known-stack', 2, True),\n    ('new-framework', 8, False),\n    ('managed-service', 3, True),\n]\nallowed = [name for name, weeks, known in techs if weeks <= 4 and known]\nprint('allowed:', allowed)",
          explanation: {
            ar: "قيود صلبة تقتل خيارًا قبل جدول النقاط.",
            en: "Hard constraints killing an option before scoring.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ASR متطلب يغير البنية إن تغير.",
      "قيود صلبة ترشح قبل المقايضات.",
      "جدول مرجح يجعل القرار قابلًا للنقاش.",
      "حساسية الأوزان تكشف معيار الحسم.",
      "قانون كونواي: البنية تشبه فرقها.",
    ],
    takeawaysEn: [
      "An ASR changes structure if it changes.",
      "Hard constraints filter before trade-offs.",
      "Weighted tables make decisions discussable.",
      "Weight sensitivity reveals the deciding criterion.",
      "Conway's law: structure mirrors its teams.",
    ],
    glossary: [
      {
        term: "Trade-off",
        termAr: "مقايضة",
        definition: {
          ar: "مكسب في سمة بثمن في أخرى.",
          en: "Gain in one attribute at another's price.",
        },
      },
      {
        term: "Constraint",
        termAr: "قيد",
        definition: {
          ar: "حقيقة تحد الخيارات لا اختيار.",
          en: "A fact limiting options, not a choice.",
        },
      },
      {
        term: "ASR",
        termAr: "متطلب معماري مهم",
        definition: {
          ar: "متطلب يغير البنية إن تغير.",
          en: "A requirement changing structure if it changes.",
        },
      },
      {
        term: "Conway's Law",
        termAr: "قانون كونواي",
        definition: {
          ar: "بنية النظام تشبه تواصل فرقه.",
          en: "System structure mirrors team communication.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "providers = [\n    ('global-cloud', 'eu'),\n    ('local-cloud', 'eg'),\n    ('on-premise', 'eg'),\n]\nrequired_region = 'eg'\nallowed = [name for name, region in providers if region == required_region]\nprint('allowed:', allowed)",
    quiz: [
      {
        questionAr: "متطلب لو تضاعف عشر مرات تتغير البنية. تصنيفه؟",
        questionEn:
          "A requirement that tenfold would change structure. Classification?",
        optionsAr: [
          "تفصيل تنفيذ",
          "متطلب معماري مهم ASR",
          "رغبة واجهة",
          "خطأ كتابي",
        ],
        optionsEn: [
          "Implementation detail",
          "An architecturally significant requirement",
          "UI wish",
          "Typo",
        ],
        answer: 1,
        explanationAr: "ما يغير البنية يقود المعمارية ويستحق سيناريو.",
        explanationEn:
          "What changes structure drives architecture and deserves a scenario.",
      },
      {
        questionAr:
          "قانون يفرض إقامة بيانات محلية ومزود أجنبي أعلى نقاطًا. القرار؟",
        questionEn:
          "Law mandates local data residency; a foreign provider scores highest. Decision?",
        optionsAr: [
          "النقاط تنتصر",
          "تجاهل القانون",
          "القيد الصلب يقتل الخيار قبل النقاط",
          "نصف بيانات خارجًا",
        ],
        optionsEn: [
          "Points win",
          "Ignore the law",
          "The hard constraint kills the option before scoring",
          "Half the data abroad",
        ],
        answer: 2,
        explanationAr: "القيود الصلبة ترشح أولًا ولا تفاوض.",
        explanationEn: "Hard constraints filter first and do not negotiate.",
      },
      {
        questionAr: "فريق صغير واحد ومعمارية عشرين خدمة مصغرة. التحذير؟",
        questionEn:
          "One small team, twenty microservices architecture. Warning?",
        optionsAr: [
          "مثالي دائمًا",
          "أسرع تطويرًا",
          "أبسط تشغيلًا",
          "قانون كونواي: بنية فوق طاقة فرقها",
        ],
        optionsEn: [
          "Always ideal",
          "Faster development",
          "Simpler operations",
          "Conway's law: structure beyond its teams' capacity",
        ],
        answer: 3,
        explanationAr: "البنية تشبه فرقها أو تؤلمها تشغيلًا.",
        explanationEn:
          "Structure mirrors its teams or pains them in operations.",
      },
      {
        questionAr: "قرار متقارب بجدول مرجح. الخطوة التالية؟",
        questionEn: "A close weighted-table decision. Next step?",
        optionsAr: [
          "تحليل حساسية: أي وزن يقلب القرار",
          "تصويت عشوائي",
          "خيار أحدث تقنية",
          "تأجيل بلا نهاية",
        ],
        optionsEn: [
          "Sensitivity analysis: which weight flips it",
          "Random vote",
          "Newest technology",
          "Endless delay",
        ],
        answer: 0,
        explanationAr: "الحساسية تركز النقاش على معيار الحسم.",
        explanationEn:
          "Sensitivity focuses discussion on the deciding criterion.",
      },
    ],
  },
  {
    slug: "layered-architecture",
    titleAr:
      "المعمارية الطبقية (Layered Architecture): عرض ومنطق وبيانات بحدود واضحة",
    titleEn:
      "Layered architecture: presentation, logic, and data with clear boundaries",
    summaryAr:
      "أشهر نمط معماري وأبسطه: طبقات عرض ومنطق عمل ووصول بيانات، كل طبقة تنادي التي تحتها فقط. تتعلم بناءها وفحص تسرب الطبقات ومتى تصبح كرة طين.",
    summaryEn:
      "The most famous and simplest architectural pattern: presentation, business logic, and data access layers, each calling only the one below. You build it, detect layer leakage, and learn when it becomes a ball of mud.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Multitier_architecture",
    prerequisitesAr: [
      "الدرس السابق: المتطلبات والقيود والمقايضات (Trade-offs): قلب قرار المعماري.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "بناء ثلاث طبقات بحدود صريحة.",
      "اتجاه اعتماد واحد لأسفل فقط.",
      "كشف تسرب طبقات واختصارات.",
      "اختبار منطق بمعزل عن البيانات.",
      "متى تكفي الطبقية ومتى تخنق.",
    ],
    objectivesEn: [
      "Build three layers with explicit boundaries.",
      "One downward dependency direction only.",
      "Detect layer leakage and shortcuts.",
      "Test logic isolated from data.",
      "When layered suffices and when it chokes.",
    ],
    explanationAr: [
      "الطبقية تقسم النظام أفقيًا: عرض يستقبل ويعرض، منطق عمل يقرر القواعد، وصول بيانات يخزن ويسترجع. كل طبقة تنادي التي تحتها مباشرة ولا تقفز فوقها.",
      "قيمة الحدود: تغيير قاعدة بيانات يمس طبقة البيانات، وتغيير واجهة يمس العرض، ومنطق العمل يُختبر ببيانات وهمية دون قاعدة حقيقية. فصل اهتمامات على مستوى النظام.",
      "تسرب الطبقات يقتل النمط: واجهة تنادي قاعدة البيانات مباشرة، ومنطق يعرف تفاصيل HTTP. كل اختصار يربط طبقتين ويجعل التغيير جراحة واسعة.",
      "الطبقية تخنق حين تتقاطع الميزات عموديًا: كل ميزة تعدل الطبقات كلها. عندها وحدات بميزات (Modular) أو شرائح عمودية أنسب، وهو درس قادم.",
    ],
    explanationEn: [
      "Layered divides the system horizontally: presentation receives and displays, business logic decides rules, data access stores and retrieves. Each layer calls only the one directly below, never skipping.",
      "Boundary value: changing the database touches the data layer, changing UI touches presentation, and business logic tests with fake data and no real database. Separation of concerns at system level.",
      "Layer leakage kills the pattern: UI calling the database directly, logic knowing HTTP details. Each shortcut binds two layers and makes change wide surgery.",
      "Layered chokes when features cut vertically: every feature edits all layers. Then feature modules or vertical slices fit better—a coming lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) طبقة بيانات: تخزين واسترجاع فقط. (2) تعيد سعر منتج من مصدرها. (3) قاموس أسعار يمثل قاعدة البيانات. (4) سطر فارغ. (5) طبقة منطق عمل: قواعد وحساب. (6) تستقبل طبقة البيانات تحتها. (7) حساب مجموع مع ضريبة. (8) سعر من البيانات مضروبًا في الضريبة. (9) سطر فارغ. (10) طبقة عرض: استقبال وإظهار. (11) تستقبل طبقة المنطق تحتها. (12) عرض منتج ومجموعه. (13) تطبع نتيجة المنطق دون حساب. (14) سطر فارغ. (15) تركيب الطبقات من أسفل لأعلى. (16) طلب يعبر الطبقات بترتيبها.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Data layer: storage and retrieval only. (2) Returns a product price from its source. (3) Price dict representing the database. (4) Blank line. (5) Business logic layer: rules and calculation. (6) Receives the data layer below it. (7) Compute total with tax. (8) Price from data times tax. (9) Blank line. (10) Presentation layer: receive and display. (11) Receives the logic layer below it. (12) Show a product and its total. (13) Prints logic's result without calculating. (14) Blank line. (15) Compose layers bottom to top. (16) A request crossing layers in order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class DataLayer:\n    def get_price(self, item):\n        return {'book': 100, 'pen': 10}[item]\n\nclass LogicLayer:\n    def __init__(self, data): self.data = data\n    def total_with_tax(self, item):\n        return self.data.get_price(item) * 1.14\n\nclass PresentationLayer:\n    def __init__(self, logic): self.logic = logic\n    def show(self, item):\n        print(item, 'total:', self.logic.total_with_tax(item))\n\napp = PresentationLayer(LogicLayer(DataLayer()))\napp.show('book')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "book total: 113.99999999999999",
        },
      },
      {
        title: {
          ar: "اختبار منطق ببيانات وهمية",
          en: "Testing logic with fake data",
        },
        paragraphs: {
          ar: [
            "طبقة منطق تعتمد على واجهة بيانات لا قاعدة حقيقية، فيمرر الاختبار بيانات وهمية سريعة ويتحقق من القاعدة وحدها. هذا عائد الحدود الأول عمليًا.",
            "لاحظ أن المنطق لم يتغير بين الحقيقي والوهمي؛ الواجهة ثابتة والتنفيذ يتبدل.",
          ],
          en: [
            "Logic depends on a data interface, not a real database, so tests pass fast fake data and verify the rule alone. This is boundaries' first practical payoff.",
            "Notice logic is unchanged between real and fake; the interface is fixed, implementation swaps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class LogicLayer:\n    def __init__(self, data): self.data = data\n    def total_with_tax(self, item):\n        return self.data.get_price(item) * 1.14\n\nclass FakeData:\n    def get_price(self, item): return 100\n\nlogic = LogicLayer(FakeData())\nresult = logic.total_with_tax('anything')\nprint(result)\nassert round(result, 2) == 114.0\nprint('logic test passed')",
          explanation: {
            ar: "قاعدة ضريبة مختبرة بلا قاعدة بيانات.",
            en: "A tax rule tested with no database.",
          },
          expectedOutput: "113.99999999999999\nlogic test passed",
        },
        table: {
          title: {
            ar: "قرار: طبقية أم بديل؟",
            en: "Decision: layered or alternative?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نظام أعمال تقليدي",
                "طبقية ثلاثية",
                "بساطة وحدود واضحة",
              ],
              cellsEn: [
                "Traditional business system",
                "Three layers",
                "Simplicity, clear boundaries",
              ],
            },
            {
              cellsAr: [
                "ميزات تتقاطع عموديًا",
                "وحدات ميزات",
                "كل ميزة في وحدتها",
              ],
              cellsEn: [
                "Features cutting vertically",
                "Feature modules",
                "Each feature in its module",
              ],
            },
            {
              cellsAr: [
                "فريق صغير ومنتج مبكر",
                "طبقية بسيطة",
                "سرعة بلا تعقيد",
              ],
              cellsEn: [
                "Small team, early product",
                "Simple layered",
                "Speed without complexity",
              ],
            },
            {
              cellsAr: ["منطق مجال معقد جدًا", "سداسية/نظيفة", "قلب مجال محمي"],
              cellsEn: [
                "Very complex domain logic",
                "Hexagonal/clean",
                "Protected domain core",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تسرب طبقات: اختصار يقتل الحدود",
          en: "Layer leakage: a shortcut killing boundaries",
        },
        paragraphs: {
          ar: [
            "عرض ينادي البيانات مباشرة متجاوزًا المنطق يفوّت الضريبة والقواعد ويكررها لاحقًا في أماكن أخرى. الاختصار يوفر دقائق ويكلف شهورًا.",
            "فحص معماري آلي بسيط: ابحث في كود العرض عن نداءات بيانات مباشرة واجعلها خطأ بناء لا مراجعة بشرية تنسى.",
          ],
          en: [
            "Presentation calling data directly, bypassing logic, skips tax and rules and later duplicates them elsewhere. The shortcut saves minutes and costs months.",
            "A simple automated architecture check: search presentation code for direct data calls and make them a build error, not a forgettable human review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "layers = {\n    'presentation': ['logic'],\n    'logic': ['data'],\n    'data': [],\n}\ndef check(caller, callee):\n    allowed = callee in layers[caller]\n    print(caller, '->', callee, 'allowed' if allowed else 'LEAK')\n\ncheck('presentation', 'logic')\ncheck('presentation', 'data')\ncheck('logic', 'data')",
          explanation: {
            ar: "فحص اتجاه اعتماد يكشف تسرب طبقة فورًا.",
            en: "A dependency-direction check exposing layer leakage instantly.",
          },
          expectedOutput:
            "presentation -> logic allowed\npresentation -> data LEAK\nlogic -> data allowed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعتماد لأسفل فقط",
            en: "Tip: dependencies point down only",
          },
          body: {
            ar: "ارسم أسهم الاعتماد؛ أي سهم لأعلى أو قفز طبقة تسرب. فحص آلي في البناء يبقي الأسهم صادقة بعد نسيان الفريق.",
            en: "Draw dependency arrows; any upward arrow or layer skip is leakage. An automated build check keeps arrows honest after the team forgets.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق في العرض",
          en: "Mistake: logic in presentation",
        },
        body: {
          ar: "قواعد عمل داخل واجهة تتكرر مع كل واجهة جديدة وتُختبر بصعوبة.",
          en: "Business rules inside UI repeat with every new UI and test poorly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات شكلية",
          en: "Mistake: cosmetic layers",
        },
        body: {
          ar: "مجلدات طبقات ونداءات تعبرها كلها حدود وهمية. الاتجاه والفحص هما النمط.",
          en: "Layer folders with calls crossing all of them are fake boundaries. Direction and checking are the pattern.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقة منطق فارغة",
          en: "Mistake: empty logic layer",
        },
        body: {
          ar: "منطق يمرر نداءات فقط بلا قواعد طبقة زائدة؛ إما قواعد حقيقية أو ادمج.",
          en: "Logic merely forwarding calls with no rules is an extra layer; real rules or merge.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طبقات مستخدمين",
          en: "Exercise: user layers",
        },
        prompt: {
          ar: "بيانات تعيد اسم مستخدم، منطق يرحب به، عرض يطبع الترحيب.",
          en: "Data returning a user name, logic greeting them, presentation printing the greeting.",
        },
        requirements: {
          ar: ["ثلاث طبقات باتجاه واحد.", "عرض بلا حساب."],
          en: [
            "Three layers, one direction.",
            "Presentation without calculation.",
          ],
        },
        hint: {
          ar: "نفس شكل مثال الأسعار.",
          en: "Same shape as the price example.",
        },
        solution: {
          language: "python",
          code: "class DataLayer:\n    def get_name(self, user_id): return 'Sara'\nclass LogicLayer:\n    def __init__(self, data): self.data = data\n    def greeting(self, user_id):\n        return 'Welcome ' + self.data.get_name(user_id)\nclass PresentationLayer:\n    def __init__(self, logic): self.logic = logic\n    def show(self, user_id): print(self.logic.greeting(user_id))\n\nPresentationLayer(LogicLayer(DataLayer())).show(1)",
          explanation: {
            ar: "ترحيب يعبر ثلاث طبقات بترتيبها.",
            en: "A greeting crossing three layers in order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص تسرب",
          en: "Exercise: leakage check",
        },
        prompt: {
          ar: "افحص نداءات مقترحة واطبع المسموح والتسرب بحسب قواعد الطبقات.",
          en: "Check proposed calls and print allowed versus leak by layer rules.",
        },
        requirements: {
          ar: ["قواعد اعتماد صريحة.", "تسرب واحد على الأقل مكشوف."],
          en: ["Explicit dependency rules.", "At least one leak exposed."],
        },
        hint: {
          ar: "نفس فحص الدرس بنداءات جديدة.",
          en: "Same lesson check with new calls.",
        },
        solution: {
          language: "python",
          code: "allowed = {('presentation', 'logic'), ('logic', 'data')}\ncalls = [('logic', 'data'), ('data', 'logic'), ('presentation', 'logic')]\nfor caller, callee in calls:\n    status = 'allowed' if (caller, callee) in allowed else 'LEAK'\n    print(caller, '->', callee, status)",
          explanation: {
            ar: "سهم لأعلى من البيانات للمنطق تسرب مكشوف.",
            en: "An upward arrow from data to logic exposed as leak.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقات عرض ومنطق وبيانات بحدود صريحة.",
      "اعتماد لأسفل فقط بلا قفز.",
      "تسرب الطبقات يقتل قيمة الحدود.",
      "منطق يُختبر ببيانات وهمية.",
      "ميزات عمودية تحتاج وحدات لا طبقات.",
    ],
    takeawaysEn: [
      "Presentation, logic, and data layers with explicit boundaries.",
      "Downward dependencies only, no skipping.",
      "Layer leakage kills boundary value.",
      "Logic tests with fake data.",
      "Vertical features need modules, not layers.",
    ],
    glossary: [
      {
        term: "Layered Architecture",
        termAr: "معمارية طبقية",
        definition: {
          ar: "تقسيم أفقي بعرض ومنطق وبيانات.",
          en: "Horizontal division: presentation, logic, data.",
        },
      },
      {
        term: "Layer Leakage",
        termAr: "تسرب طبقات",
        definition: {
          ar: "نداء يقفز طبقة أو يعكس الاتجاه.",
          en: "A call skipping a layer or reversing direction.",
        },
      },
      {
        term: "Separation of Concerns",
        termAr: "فصل الاهتمامات",
        definition: {
          ar: "كل جزء بمسؤولية واحدة واضحة.",
          en: "Each part with one clear responsibility.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "layers = {\n    'presentation': ['logic'],\n    'logic': ['data'],\n    'data': [],\n}\ndef check(caller, callee):\n    allowed = callee in layers[caller]\n    print(caller, '->', callee, 'allowed' if allowed else 'LEAK')\n\ncheck('presentation', 'logic')\ncheck('presentation', 'data')\ncheck('logic', 'data')",
    quiz: [
      {
        questionAr:
          "واجهة تنادي قاعدة البيانات مباشرة متجاوزة المنطق. التشخيص؟",
        questionEn:
          "UI calls the database directly, bypassing logic. Diagnosis?",
        optionsAr: [
          "أداء أفضل دائمًا",
          "بساطة صحية",
          "تسرب طبقات يكسر الحدود والقواعد",
          "لا مشكلة",
        ],
        optionsEn: [
          "Always better performance",
          "Healthy simplicity",
          "Layer leakage breaking boundaries and rules",
          "No problem",
        ],
        answer: 2,
        explanationAr: "الاختصار يفوت القواعد ويكررها لاحقًا.",
        explanationEn: "The shortcut skips rules and duplicates them later.",
      },
      {
        questionAr: "تغيير قاعدة بيانات في نظام طبقي سليم يمس؟",
        questionEn: "Changing the database in a sound layered system touches?",
        optionsAr: [
          "كل الطبقات",
          "العرض فقط",
          "لا شيء",
          "طبقة البيانات وحدها غالبًا",
        ],
        optionsEn: [
          "All layers",
          "Presentation only",
          "Nothing",
          "Mostly the data layer alone",
        ],
        answer: 3,
        explanationAr: "الحدود تحصر أثر التغيير في طبقته.",
        explanationEn: "Boundaries contain change impact within its layer.",
      },
      {
        questionAr: "كل ميزة جديدة تعدل الطبقات الثلاث كلها. الإشارة؟",
        questionEn: "Every new feature edits all three layers. Signal?",
        optionsAr: [
          "ميزات عمودية تحتاج وحدات ميزات",
          "طبقية مثالية",
          "فريق بطيء",
          "بيانات كثيرة",
        ],
        optionsEn: [
          "Vertical features need feature modules",
          "Ideal layered",
          "Slow team",
          "Too much data",
        ],
        answer: 0,
        explanationAr: "التقسيم الأفقي يخنق التغير العمودي.",
        explanationEn: "Horizontal division chokes vertical change.",
      },
      {
        questionAr: "اختبار منطق بلا قاعدة بيانات حقيقية ممكن لأن؟",
        questionEn:
          "Testing logic without a real database is possible because?",
        optionsAr: [
          "المنطق فارغ",
          "المنطق يعتمد على واجهة بيانات قابلة للوهمي",
          "Python سريعة",
          "البيانات صغيرة",
        ],
        optionsEn: [
          "Logic is empty",
          "Logic depends on a data interface fakeable in tests",
          "Python is fast",
          "Data is small",
        ],
        answer: 1,
        explanationAr: "الحد بالواجهة يجعل التنفيذ قابلًا للتبديل.",
        explanationEn: "Interface boundaries make implementations swappable.",
      },
    ],
  },
  {
    slug: "modular-monolith",
    titleAr: "الأحادي المعياري (Modular Monolith): وحدات قوية داخل عملية واحدة",
    titleEn: "Modular monolith: strong modules inside one process",
    summaryAr:
      "قبل قفزة الخدمات المصغرة: نظام واحد منشور كعملية واحدة لكن مقسم وحدات بحدود صارمة وواجهات عامة. بساطة تشغيل الأحادي مع انضباط حدود يقرب من الخدمات دون ثمنها.",
    summaryEn:
      "Before the microservices leap: one system deployed as a single process but divided into modules with strict boundaries and public interfaces. Monolith operational simplicity with boundary discipline approaching services without their price.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Monolithic_application",
    prerequisitesAr: [
      "الدرس السابق: المعمارية الطبقية (Layered Architecture): عرض ومنطق وبيانات بحدود واضحة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "تقسيم نظام لوحدات بميزات لا طبقات.",
      "واجهة عامة لكل وحدة وداخل خاص.",
      "منع وصول مباشر لبيانات وحدة أخرى.",
      "تواصل وحدات بنداءات وأحداث داخلية.",
      "طريق ترقية لخدمات عند الحاجة.",
    ],
    objectivesEn: [
      "Divide a system into feature modules, not layers.",
      "A public interface per module, private internals.",
      "Prevent direct access to another module's data.",
      "Module communication via calls and internal events.",
      "An upgrade path to services when needed.",
    ],
    explanationAr: [
      "الأحادي التقليدي كتلة واحدة حدودها وهمية؛ المعياري عملية واحدة بوحدات ميزات: طلبات، دفع، مخزون، إشعارات. كل وحدة واجهة عامة صغيرة وداخل خاص لا يلمسه غيرها.",
      "قاعدة ذهبية: وحدة لا تقرأ جداول وحدة أخرى مباشرة؛ تطلب عبر واجهتها أو تستمع لأحداثها. هكذا تبقى الحدود حقيقية رغم وحدة العملية وقاعدة البيانات غالبًا.",
      "المكاسب: نشر واحد بسيط، معاملات محلية سهلة، تصحيح بمكدس واحد، وحدود تسمح باستخراج وحدة لخدمة لاحقًا حين يبرر الحمل أو الفريق.",
      "الخطر انزلاق الحدود مع ضغط التسليم: نداءات داخلية مباشرة بحجة السرعة تعيد كرة الطين. فحص اعتماد آلي بين الوحدات شرط بقاء النمط.",
    ],
    explanationEn: [
      "A traditional monolith is one block with fake boundaries; a modular one is a single process with feature modules: orders, payment, inventory, notifications. Each module has a small public interface and private internals nobody else touches.",
      "Golden rule: a module never reads another's tables directly; it requests via its interface or listens to its events. Boundaries stay real despite one process and usually one database.",
      "Gains: simple single deployment, easy local transactions, one-stack debugging, and boundaries allowing later extraction of a module into a service when load or team justifies.",
      "The danger is boundary erosion under delivery pressure: direct internal calls for speed restore the ball of mud. Automated inter-module dependency checks are the pattern's survival condition.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) وحدة مخزون بحدود واضحة. (2) مخزونها الداخلي خاص بها. (3) واجهتها العامة: حجز منتج. (4) إن توفر مخزون كافٍ... (5) ننقص المخزون الداخلي. (6) نعيد نجاح الحجز. (7) وإلا نفد المخزون فنعيد فشل الحجز. (8) سطر فارغ. (9) وحدة طلبات منفصلة. (10) تستقبل واجهة المخزون العامة. (11) وضع طلب عبر الواجهة فقط. (12) إن نجح الحجز عبر الواجهة... (13) نؤكد وضع الطلب. (14) وإلا... (15) نعلن نفاد المخزون. (16) سطر فارغ. (17) تركيب الوحدتين بواجهاتهما. (18) طلب يعبر حد وحدة بنظافة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Inventory module with clear boundaries. (2) Its internal stock is private. (3) Public interface: reserve an item. (4) If enough stock exists... (5) Decrement internal stock. (6) Return reservation success. (7) Otherwise out of stock; return reservation failure. (8) Blank line. (9) Separate orders module. (10) Receives inventory's public interface. (11) Place an order via interface only. (12) If reservation via interface succeeds... (13) Confirm order placed. (14) Otherwise... (15) Announce out of stock. (16) Blank line. (17) Compose modules via their interfaces. (18) An order crossing a module boundary cleanly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class InventoryModule:\n    def __init__(self): self._stock = {'book': 5}\n    def reserve(self, item):\n        if self._stock.get(item, 0) > 0:\n            self._stock[item] -= 1\n            return True\n        return False\n\nclass OrdersModule:\n    def __init__(self, inventory): self.inventory = inventory\n    def place(self, item):\n        if self.inventory.reserve(item):\n            print('Order placed:', item)\n        else:\n            print('Out of stock:', item)\n\norders = OrdersModule(InventoryModule())\norders.place('book')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Order placed: book",
        },
      },
      {
        title: {
          ar: "أحداث داخلية بين الوحدات",
          en: "Internal events between modules",
        },
        paragraphs: {
          ar: [
            "وحدة طلبات تنشر حدث «طلب أُتم» ووحدتا إشعارات ومخزون تستمعان دون أن تعرفهما الطلبات. اقتران أقل من نداءات مباشرة متشابكة.",
            "الأحداث داخل عملية واحدة بسيطة ومتزامنة غالبًا؛ لا تحتاج وسيط رسائل خارجيًا حتى تنفصل الخدمات فعلًا.",
          ],
          en: [
            "The orders module publishes an 'order completed' event; notification and inventory modules listen without orders knowing them. Less coupling than tangled direct calls.",
            "Events inside one process are simple and usually synchronous; no external message broker needed until services truly separate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class EventBus:\n    def __init__(self): self.handlers = {}\n    def subscribe(self, event, fn):\n        self.handlers.setdefault(event, []).append(fn)\n    def publish(self, event, data):\n        for fn in self.handlers.get(event, []):\n            fn(data)\n\nbus = EventBus()\nbus.subscribe('order_done', lambda d: print('Email for order', d))\nbus.subscribe('order_done', lambda d: print('Stock updated for', d))\nbus.publish('order_done', 42)",
          explanation: {
            ar: "حدث واحد ووحدتان تستجيبان دون معرفة الناشر.",
            en: "One event; two modules respond without publisher knowledge.",
          },
          expectedOutput: "Email for order 42\nStock updated for 42",
        },
        table: {
          title: {
            ar: "قرار: أحادي معياري أم خدمات؟",
            en: "Decision: modular monolith or services?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق واحد ومنتج نامٍ",
                "أحادي معياري",
                "بساطة تشغيل وحدود قوية",
              ],
              cellsEn: [
                "One team, growing product",
                "Modular monolith",
                "Operational simplicity, strong boundaries",
              ],
            },
            {
              cellsAr: ["فرق مستقلة كثيرة", "خدمات مصغرة", "استقلال نشر حقيقي"],
              cellsEn: [
                "Many independent teams",
                "Microservices",
                "Real deployment independence",
              ],
            },
            {
              cellsAr: [
                "معاملات معقدة عبر وحدات",
                "أحادي معياري",
                "معاملة محلية واحدة",
              ],
              cellsEn: [
                "Complex cross-module transactions",
                "Modular monolith",
                "One local transaction",
              ],
            },
            {
              cellsAr: [
                "وحدة بحمل مختلف جذريًا",
                "استخراج تلك الوحدة",
                "ترقية انتقائية مبررة",
              ],
              cellsEn: [
                "A module with radically different load",
                "Extract that module",
                "Justified selective upgrade",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فحص حدود الوحدات آليًا",
          en: "Automated module-boundary checking",
        },
        paragraphs: {
          ar: [
            "قواعد اعتماد معلنة: طلبات تعتمد مخزونًا ودفعًا، دفع لا يعتمد طلبات. فحص آلي في البناء يرفض نداءً يعكس الاتجاه قبل أن يتراكم الانزلاق.",
            "الحدود بلا فحص وعود؛ الفحص يجعلها قانون بناء لا ذاكرة فريق.",
          ],
          en: [
            "Declared dependency rules: orders depend on inventory and payment; payment never depends on orders. An automated build check rejects direction-reversing calls before erosion accumulates.",
            "Boundaries without checking are promises; checking makes them build law, not team memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "allowed = {\n    'orders': {'inventory', 'payment'},\n    'payment': set(),\n    'inventory': set(),\n}\ncalls = [('orders', 'payment'), ('payment', 'orders'), ('orders', 'inventory')]\nfor caller, callee in calls:\n    status = 'allowed' if callee in allowed[caller] else 'VIOLATION'\n    print(caller, '->', callee, status)",
          explanation: {
            ar: "اعتماد معكوس من دفع لطلبات انتهاك مكشوف.",
            en: "A reversed payment-to-orders dependency exposed as violation.",
          },
          expectedOutput:
            "orders -> payment allowed\npayment -> orders VIOLATION\norders -> inventory allowed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ معياريًا واستخرج عند الدليل",
            en: "Tip: start modular, extract on evidence",
          },
          body: {
            ar: "أحادي معياري بحدود نظيفة يجعل استخراج خدمة لاحقًا نقل وحدة لا إعادة بناء نظام. ابدأ بسيطًا وادفع ثمن التوزيع عند دليل حمل أو فريق.",
            en: "A modular monolith with clean boundaries makes later service extraction a module move, not a system rebuild. Start simple; pay distribution's price on load or team evidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة جداول وحدة أخرى",
          en: "Mistake: reading another module's tables",
        },
        body: {
          ar: "وصول مباشر لبيانات غيرك يلغي الحد ويقترن بالمخطط. واجهة أو حدث فقط.",
          en: "Direct access to another's data cancels the boundary and couples to schema. Interface or event only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وحدات بلا فحص حدود",
          en: "Mistake: modules without boundary checks",
        },
        body: {
          ar: "ضغط التسليم يذيب الحدود بنداءات داخلية. فحص بناء آلي شرط.",
          en: "Delivery pressure dissolves boundaries via internal calls. Automated build checks are required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم مبكر دقيق",
          en: "Mistake: premature fine splitting",
        },
        body: {
          ar: "وحدات صغيرة كثيرة قبل فهم المجال حدود خاطئة مكلفة. ابدأ خشنًا وقسم بدليل.",
          en: "Many small modules before understanding the domain means costly wrong boundaries. Start coarse; split on evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وحدة إشعارات",
          en: "Exercise: notifications module",
        },
        prompt: {
          ar: "وحدة إشعارات بواجهة notify ووحدة طلبات تستخدمها دون معرفة داخلها.",
          en: "A notifications module with notify interface; orders module using it without knowing internals.",
        },
        requirements: {
          ar: ["واجهة عامة صغيرة.", "داخل خاص لا يُلمس."],
          en: ["Small public interface.", "Private internals untouched."],
        },
        hint: {
          ar: "نفس شكل وحدتي الدرس.",
          en: "Same shape as the lesson modules.",
        },
        solution: {
          language: "python",
          code: "class NotificationsModule:\n    def notify(self, user, msg):\n        print('Notify', user, ':', msg)\n\nclass OrdersModule:\n    def __init__(self, notifications):\n        self.notifications = notifications\n    def place(self, user, item):\n        print('Order placed:', item)\n        self.notifications.notify(user, 'Your order shipped')\n\nOrdersModule(NotificationsModule()).place('Sara', 'book')",
          explanation: {
            ar: "طلب وإشعار عبر حد وحدة نظيف.",
            en: "Order and notification across a clean module boundary.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدث دفع مكتمل",
          en: "Exercise: payment-completed event",
        },
        prompt: {
          ar: "ناقل أحداث: دفع ينشر payment_done وطلبات وإشعارات تستمعان.",
          en: "An event bus: payment publishes payment_done; orders and notifications listen.",
        },
        requirements: {
          ar: ["ناشر لا يعرف المستمعين.", "مستمعان مستقلان."],
          en: ["Publisher knows no listeners.", "Two independent listeners."],
        },
        hint: {
          ar: "نفس شكل EventBus الدرس.",
          en: "Same lesson EventBus shape.",
        },
        solution: {
          language: "python",
          code: "class EventBus:\n    def __init__(self): self.handlers = {}\n    def subscribe(self, event, fn):\n        self.handlers.setdefault(event, []).append(fn)\n    def publish(self, event, data):\n        for fn in self.handlers.get(event, []):\n            fn(data)\n\nbus = EventBus()\nbus.subscribe('payment_done', lambda d: print('Order confirmed', d))\nbus.subscribe('payment_done', lambda d: print('Receipt sent', d))\nbus.publish('payment_done', 7)",
          explanation: {
            ar: "حدث دفع واحد واستجابتا وحدتين مستقلتين.",
            en: "One payment event; two independent module responses.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عملية واحدة ووحدات ميزات بحدود صارمة.",
      "واجهة عامة صغيرة وداخل خاص.",
      "لا قراءة جداول وحدة أخرى مباشرة.",
      "أحداث داخلية تفك الاقتران.",
      "استخراج لخدمة عند دليل لا موضة.",
    ],
    takeawaysEn: [
      "One process, feature modules, strict boundaries.",
      "Small public interface, private internals.",
      "Never read another module's tables directly.",
      "Internal events decouple modules.",
      "Extract to services on evidence, not fashion.",
    ],
    glossary: [
      {
        term: "Modular Monolith",
        termAr: "أحادي معياري",
        definition: {
          ar: "عملية واحدة بوحدات حدودها صارمة.",
          en: "One process with strict-boundary modules.",
        },
      },
      {
        term: "Module Boundary",
        termAr: "حد وحدة",
        definition: {
          ar: "واجهة عامة تفصل داخلًا خاصًا.",
          en: "Public interface separating private internals.",
        },
      },
      {
        term: "Ball of Mud",
        termAr: "كرة طين",
        definition: {
          ar: "نظام بلا حدود يعتمد كل شيء على كل شيء.",
          en: "A boundaryless system where everything depends on everything.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "allowed = {\n    'orders': {'inventory', 'payment'},\n    'payment': set(),\n    'inventory': set(),\n}\ncalls = [('orders', 'payment'), ('payment', 'orders'), ('orders', 'inventory')]\nfor caller, callee in calls:\n    status = 'allowed' if callee in allowed[caller] else 'VIOLATION'\n    print(caller, '->', callee, status)",
    quiz: [
      {
        questionAr: "وحدة طلبات تقرأ جداول مخزون مباشرة. الحكم؟",
        questionEn: "Orders module reads inventory tables directly. Verdict?",
        optionsAr: [
          "أداء ذكي",
          "بساطة",
          "لا مشكلة",
          "انتهاك حد يقترن بالمخطط الداخلي",
        ],
        optionsEn: [
          "Smart performance",
          "Simplicity",
          "No problem",
          "Boundary violation coupling to internal schema",
        ],
        answer: 3,
        explanationAr: "الطلب عبر واجهة أو حدث فقط يحفظ الحد.",
        explanationEn:
          "Requesting via interface or event only preserves the boundary.",
      },
      {
        questionAr: "فريق واحد ومنتج نامٍ بلا حمل متطرف. البداية الأنسب؟",
        questionEn: "One team, growing product, no extreme load. Best start?",
        optionsAr: [
          "أحادي معياري بحدود نظيفة",
          "عشرون خدمة مصغرة",
          "كرة طين سريعة",
          "خدمة لكل جدول",
        ],
        optionsEn: [
          "Modular monolith with clean boundaries",
          "Twenty microservices",
          "Fast ball of mud",
          "A service per table",
        ],
        answer: 0,
        explanationAr: "بساطة تشغيل مع طريق ترقية عند الدليل.",
        explanationEn:
          "Operational simplicity with an upgrade path on evidence.",
      },
      {
        questionAr: "حدود وحدات تذوب مع ضغط التسليم. الحماية؟",
        questionEn:
          "Module boundaries dissolving under delivery pressure. Protection?",
        optionsAr: [
          "اجتماعات أكثر",
          "فحص اعتماد آلي في البناء",
          "توثيق أطول فقط",
          "ثقة بالفريق",
        ],
        optionsEn: [
          "More meetings",
          "Automated dependency checks in the build",
          "Longer documentation only",
          "Trust the team",
        ],
        answer: 1,
        explanationAr: "الفحص يجعل الحدود قانونًا لا وعدًا.",
        explanationEn: "Checking makes boundaries law, not promises.",
      },
      {
        questionAr: "وحدة بحمل يفوق النظام كله بعشرة أضعاف. الخطوة؟",
        questionEn: "A module with ten times the whole system's load. Step?",
        optionsAr: [
          "استخراج الكل فورًا",
          "تجاهل الحمل",
          "استخراج تلك الوحدة لخدمة مبررة بالدليل",
          "نسخ النظام",
        ],
        optionsEn: [
          "Extract everything now",
          "Ignore the load",
          "Extract that module to a service, justified by evidence",
          "Copy the system",
        ],
        answer: 2,
        explanationAr: "ترقية انتقائية حيث يبرر الدليل.",
        explanationEn: "Selective upgrade where evidence justifies.",
      },
    ],
  },
  {
    slug: "hexagonal-clean-architecture",
    titleAr:
      "المعمارية السداسية والنظيفة (Hexagonal & Clean): قلب مجال محمي بمنافذ ومحوّلات",
    titleEn:
      "Hexagonal and clean architecture: a domain core protected by ports and adapters",
    summaryAr:
      "منطق عمل ثمين يجب ألا يعرف قاعدة بيانات ولا إطار ويب: منافذ تعرّف ما يحتاجه القلب، ومحوّلات تصل العالم الخارجي به. اختبار سريع وتبديل بنية تحتية دون لمس القواعد.",
    summaryEn:
      "Valuable business logic must know neither database nor web framework: ports define what the core needs, adapters connect the outside world to it. Fast tests and infrastructure swapping without touching rules.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Hexagonal_architecture_(software)",
    prerequisitesAr: [
      "الدرس السابق: الأحادي المعياري (Modular Monolith): وحدات قوية داخل عملية واحدة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "قلب مجال بلا اعتماد على بنية تحتية.",
      "منافذ واردة وصادرة بوعي.",
      "محوّلات عند الحواف فقط.",
      "اختبار قلب بمحوّلات وهمية.",
      "ثمن التجريد ومتى يستحق.",
    ],
    objectivesEn: [
      "A domain core with no infrastructure dependency.",
      "Inbound and outbound ports, consciously.",
      "Adapters at the edges only.",
      "Test the core with fake adapters.",
      "The cost of abstraction and when it pays.",
    ],
    explanationAr: [
      "السداسية تضع منطق المجال في القلب، وحوله منافذ (Ports) واجهات يعرفها القلب: منفذ وارد يستقبل أوامر، ومنفذ صادر يطلب حفظًا أو إشعارًا. القلب يعرف المنافذ فقط.",
      "المحوّلات (Adapters) عند الحواف تنفذ المنافذ: محوّل قاعدة بيانات، محوّل HTTP، محوّل بريد. تبديل قاعدة البيانات محوّل جديد والقلب ثابت، واختبار القلب بمحوّلات وهمية سريعة.",
      "المعمارية النظيفة قريبة: دوائر اعتماد تتجه للداخل نحو المجال، وأطر العمل تفاصيل خارجية. الفكرة واحدة: اعتماديات تشير للقلب لا منه للخارج.",
      "الثمن طبقات تجريد وملفات أكثر؛ يستحق حين منطق المجال معقد وطويل العمر، ويكون مبالغة في تطبيق CRUD بسيط قصير. اختر بحجم تعقيد المجال.",
    ],
    explanationEn: [
      "Hexagonal puts domain logic at the core, surrounded by ports—interfaces the core knows: an inbound port receiving commands, an outbound port requesting saving or notification. The core knows only ports.",
      "Adapters at the edges implement ports: a database adapter, HTTP adapter, email adapter. Swapping databases is a new adapter with the core fixed; testing the core uses fast fake adapters.",
      "Clean architecture is kin: dependency circles point inward toward the domain, frameworks are outer details. One idea: dependencies point to the core, not from it outward.",
      "The cost is abstraction layers and more files; it pays when domain logic is complex and long-lived, and is overkill in a simple short CRUD app. Choose by domain complexity size.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) قلب مجال: خدمة طلبات بقواعدها. (2) تستقبل منفذي حفظ وإشعار. (3) تحفظ المنفذين للاستخدام. (4) وضع طلب بقاعدة سعر موجبة. (5) فحص قاعدة عمل في القلب. (6) سعر غير موجب خطأ واضح. (7) حفظ عبر منفذ صادر. (8) إشعار عبر منفذ صادر. (9) إعادة نتيجة الوضع. (10) سطر فارغ. (11) محوّل حفظ ذاكرة عند الحافة. (12) حفظه طباعة تعليمية. (13) محوّل إشعار وحدة تحكم. (14) إشعاره طباعة الرسالة. (15) سطر فارغ. (16) تركيب قلب بمحوّلاته. (17) تنفيذ طلب عبر القلب وحده.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Domain core: order service with its rules. (2) Receives save and notify ports. (3) Stores both ports for use. (4) Place an order with positive-price rule. (5) Business rule check in the core. (6) Non-positive price is a clear error. (7) Save via an outbound port. (8) Notify via an outbound port. (9) Return placement result. (10) Blank line. (11) Memory save adapter at the edge. (12) Its save is educational printing. (13) Console notifier adapter. (14) Its notify prints the message. (15) Blank line. (16) Compose core with its adapters. (17) Execute an order through the core alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class OrderService:\n    def __init__(self, store, notifier):\n        self.store, self.notifier = store, notifier\n    def place(self, item, price):\n        if price <= 0:\n            raise ValueError('price must be positive')\n        self.store.save(item)\n        self.notifier.notify('Order placed: ' + item)\n        return 'placed'\n\nclass MemoryStore:\n    def save(self, item): print('Saved', item)\nclass ConsoleNotifier:\n    def notify(self, msg): print(msg)\n\nservice = OrderService(MemoryStore(), ConsoleNotifier())\nprint(service.place('book', 100))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Saved book\nOrder placed: book\nplaced",
        },
      },
      {
        title: {
          ar: "اختبار قلب بمحوّلات وهمية سريعة",
          en: "Testing the core with fast fake adapters",
        },
        paragraphs: {
          ar: [
            "محوّل حفظ وهمي يسجل النداءات في قائمة، فيختبر القلب قواعده في مللي ثوانٍ بلا قاعدة ولا شبكة. اختبارات مجال سريعة تغير عادات فريق كامل.",
            "لاحظ أن القلب لم يتغير؛ تبدلت المحوّلات حوله فقط. هذا وعد السداسية العملي.",
          ],
          en: [
            "A fake save adapter recording calls in a list lets the core test its rules in milliseconds with no database or network. Fast domain tests change a whole team's habits.",
            "Notice the core is unchanged; only adapters around it swapped. This is hexagonal's practical promise.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class OrderService:\n    def __init__(self, store): self.store = store\n    def place(self, item, price):\n        if price <= 0:\n            raise ValueError('price must be positive')\n        self.store.save(item)\n        return 'placed'\n\nclass FakeStore:\n    def __init__(self): self.saved = []\n    def save(self, item): self.saved.append(item)\n\nfake = FakeStore()\nservice = OrderService(fake)\nassert service.place('book', 100) == 'placed'\nassert fake.saved == ['book']\nprint('core test passed')",
          explanation: {
            ar: "قواعد قلب مختبرة بمحوّل وهمي سريع.",
            en: "Core rules tested with a fast fake adapter.",
          },
          expectedOutput: "core test passed",
        },
        table: {
          title: {
            ar: "قرار: سداسية أم طبقية بسيطة؟",
            en: "Decision: hexagonal or simple layered?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مجال معقد طويل العمر",
                "سداسية/نظيفة",
                "قلب محمي يستحق التجريد",
              ],
              cellsEn: [
                "Complex long-lived domain",
                "Hexagonal/clean",
                "Protected core earns abstraction",
              ],
            },
            {
              cellsAr: ["CRUD بسيط قصير", "طبقية بسيطة", "تجريد زائد يبطئ"],
              cellsEn: [
                "Simple short CRUD",
                "Simple layered",
                "Extra abstraction slows",
              ],
            },
            {
              cellsAr: ["بنية تحتية تتبدل", "سداسية", "محوّلات قابلة للعكس"],
              cellsEn: [
                "Swapping infrastructure",
                "Hexagonal",
                "Reversible adapters",
              ],
            },
            {
              cellsAr: [
                "اختبارات مجال سريعة مطلوبة",
                "سداسية",
                "وهميات عند المنافذ",
              ],
              cellsEn: [
                "Fast domain tests needed",
                "Hexagonal",
                "Fakes at ports",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تبديل بنية تحتية دون لمس القلب",
          en: "Swapping infrastructure without touching the core",
        },
        paragraphs: {
          ar: [
            "حفظ في ملف بدل ذاكرة محوّل جديد بنفس المنفذ، وخدمة الطلبات لا تعلم. قرارات بنية تحتية تصبح قابلة للعكس لأن القلب معزول عنها.",
            "نفس العزل يسمح بترقية قاعدة بيانات أو مزود بريد كمشروع حواف لا جراحة قلب.",
          ],
          en: [
            "File saving instead of memory is a new adapter on the same port; the order service never knows. Infrastructure decisions become reversible because the core is isolated from them.",
            "The same isolation allows database or email-provider upgrades as edge projects, not core surgery.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class OrderService:\n    def __init__(self, store): self.store = store\n    def place(self, item):\n        self.store.save(item)\n        return 'placed'\n\nclass MemoryStore:\n    def save(self, item): print('Memory save', item)\nclass FileStore:\n    def save(self, item): print('File save', item)\n\nprint(OrderService(MemoryStore()).place('book'))\nprint(OrderService(FileStore()).place('book'))",
          explanation: {
            ar: "قلب واحد ومحوّلا حفظ يتبادلان بحرية.",
            en: "One core; two save adapters swap freely.",
          },
          expectedOutput: "Memory save book\nplaced\nFile save book\nplaced",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعتماديات تشير للقلب",
            en: "Tip: dependencies point to the core",
          },
          body: {
            ar: "افحص أسهم الاعتماد: كل سهم نحو المجال، ولا سهم من المجال لإطار أو قاعدة. سهم واحد خارجي من القلب يكسر العزل كله.",
            en: "Check dependency arrows: every arrow toward the domain, none from domain to framework or database. One outward arrow from the core breaks all isolation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قلب يعرف إطار الويب",
          en: "Mistake: core knowing the web framework",
        },
        body: {
          ar: "طلبات HTTP داخل منطق المجال تقترن به للأبد. ترجم عند المحوّل الوارد.",
          en: "HTTP requests inside domain logic couple it forever. Translate at the inbound adapter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منافذ لكل شيء",
          en: "Mistake: ports for everything",
        },
        body: {
          ar: "تجريد كل نداء صغير طبقات ضجيج. منافذ عند حدود بنية تحتية حقيقية.",
          en: "Abstracting every small call is layer noise. Ports at real infrastructure boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سداسية لـCRUD بسيط",
          en: "Mistake: hexagonal for simple CRUD",
        },
        body: {
          ar: "ملفات وطبقات بلا مجال معقد تبطئ التسليم. الحجم يقرر.",
          en: "Files and layers with no complex domain slow delivery. Size decides.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منفذ دفع وهمي",
          en: "Exercise: fake payment port",
        },
        prompt: {
          ar: "قلب دفع يعتمد على منفذ charge ومحوّل وهمي يسجل المبالغ لاختبار.",
          en: "A payment core depending on a charge port; a fake adapter recording amounts for testing.",
        },
        requirements: {
          ar: ["قلب بلا بنية تحتية.", "وهمي يسجل النداءات."],
          en: ["Core with no infrastructure.", "Fake recording calls."],
        },
        hint: {
          ar: "نفس شكل FakeStore بمبالغ.",
          en: "Same FakeStore shape with amounts.",
        },
        solution: {
          language: "python",
          code: "class CheckoutService:\n    def __init__(self, payments): self.payments = payments\n    def checkout(self, amount):\n        self.payments.charge(amount)\n        return 'done'\n\nclass FakePayments:\n    def __init__(self): self.charged = []\n    def charge(self, amount): self.charged.append(amount)\n\nfake = FakePayments()\nassert CheckoutService(fake).checkout(250) == 'done'\nassert fake.charged == [250]\nprint('payment core test passed')",
          explanation: {
            ar: "قلب دفع مختبر بمحوّل وهمي سريع.",
            en: "Payment core tested with a fast fake adapter.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محوّلا إشعار",
          en: "Exercise: two notification adapters",
        },
        prompt: {
          ar: "قلب ترحيب بمحوّل بريد ومحوّل رسائل يتبادلان دون لمس القلب.",
          en: "A welcome core with email and SMS adapters swapping without touching the core.",
        },
        requirements: {
          ar: ["منفذ إشعار واحد.", "محوّلان عند الحافة."],
          en: ["One notification port.", "Two adapters at the edge."],
        },
        hint: {
          ar: "نفس شكل محوّلي الحفظ.",
          en: "Same shape as the save adapters.",
        },
        solution: {
          language: "python",
          code: "class WelcomeService:\n    def __init__(self, notifier): self.notifier = notifier\n    def welcome(self, user):\n        self.notifier.notify('Welcome ' + user)\n\nclass EmailNotifier:\n    def notify(self, msg): print('Email:', msg)\nclass SmsNotifier:\n    def notify(self, msg): print('SMS:', msg)\n\nWelcomeService(EmailNotifier()).welcome('Sara')\nWelcomeService(SmsNotifier()).welcome('Sara')",
          explanation: {
            ar: "قلب ترحيب واحد وقناتا إشعار تتبادلان.",
            en: "One welcome core; two notification channels swap.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قلب مجال يعرف منافذ فقط.",
      "محوّلات عند الحواف تنفذ المنافذ.",
      "اعتماديات تشير للداخل نحو المجال.",
      "اختبار سريع بوهميات عند المنافذ.",
      "تجريد يستحق بمجال معقد طويل.",
    ],
    takeawaysEn: [
      "Domain core knows only ports.",
      "Edge adapters implement ports.",
      "Dependencies point inward to the domain.",
      "Fast testing with fakes at ports.",
      "Abstraction pays with complex long-lived domains.",
    ],
    glossary: [
      {
        term: "Hexagonal Architecture",
        termAr: "معمارية سداسية",
        definition: {
          ar: "قلب مجال بمنافذ ومحوّلات حواف.",
          en: "Domain core with ports and edge adapters.",
        },
      },
      {
        term: "Port",
        termAr: "منفذ",
        definition: {
          ar: "واجهة يعرفها القلب لاحتياجه.",
          en: "An interface the core knows for its needs.",
        },
      },
      {
        term: "Adapter",
        termAr: "محوّل",
        definition: {
          ar: "تنفيذ منفذ عند حافة النظام.",
          en: "A port implementation at the system edge.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class OrderService:\n    def __init__(self, store): self.store = store\n    def place(self, item):\n        self.store.save(item)\n        return 'placed'\n\nclass MemoryStore:\n    def save(self, item): print('Memory save', item)\nclass FileStore:\n    def save(self, item): print('File save', item)\n\nprint(OrderService(MemoryStore()).place('book'))\nprint(OrderService(FileStore()).place('book'))",
    quiz: [
      {
        questionAr: "منطق مجال يستورد إطار ويب وقاعدة بيانات مباشرة. المشكلة؟",
        questionEn:
          "Domain logic imports web framework and database directly. Problem?",
        optionsAr: [
          "قلب مقترن ببنية تحتية لا يُختبر ولا يتبدل",
          "لا مشكلة",
          "سرعة",
          "بساطة دائمة",
        ],
        optionsEn: [
          "Core coupled to infrastructure; untestable and unswappable",
          "No problem",
          "Speed",
          "Permanent simplicity",
        ],
        answer: 0,
        explanationAr: "منافذ ومحوّلات تعزل القلب عن الحواف.",
        explanationEn: "Ports and adapters isolate the core from edges.",
      },
      {
        questionAr: "تطبيق CRUD بسيط قصير العمر. سداسية كاملة؟",
        questionEn: "A simple short-lived CRUD app. Full hexagonal?",
        optionsAr: [
          "إلزامية دائمًا",
          "مبالغة؛ طبقية بسيطة تكفي",
          "أسرع تسليمًا",
          "بلا ثمن",
        ],
        optionsEn: [
          "Always mandatory",
          "Overkill; simple layered suffices",
          "Faster delivery",
          "Costless",
        ],
        answer: 1,
        explanationAr: "التجريد يستحق بمجال معقد طويل.",
        explanationEn: "Abstraction pays with complex long-lived domains.",
      },
      {
        questionAr: "تبديل قاعدة بيانات في نظام سداسي سليم يمس؟",
        questionEn: "Swapping databases in a sound hexagonal system touches?",
        optionsAr: [
          "قلب المجال",
          "كل المنافذ",
          "محوّل الحفظ عند الحافة فقط",
          "الاختبارات كلها",
        ],
        optionsEn: [
          "Domain core",
          "All ports",
          "Only the save adapter at the edge",
          "All tests",
        ],
        answer: 2,
        explanationAr: "العزل يجعل البنية التحتية قابلة للعكس.",
        explanationEn: "Isolation makes infrastructure reversible.",
      },
      {
        questionAr: "اتجاه اعتماديات صحيح في النظيفة؟",
        questionEn: "Correct dependency direction in clean architecture?",
        optionsAr: [
          "من المجال للأطر",
          "دائري",
          "عشوائي",
          "نحو المجال للداخل دائمًا",
        ],
        optionsEn: [
          "From domain to frameworks",
          "Circular",
          "Random",
          "Always inward toward the domain",
        ],
        answer: 3,
        explanationAr: "سهم خارجي واحد من القلب يكسر العزل.",
        explanationEn: "One outward arrow from the core breaks isolation.",
      },
    ],
  },
  {
    slug: "mvc-client-server-styles",
    titleAr:
      "أنماط MVC والعميل والخادم (Client-Server): تنظيم التفاعل وتوزيع المسؤولية",
    titleEn:
      "MVC and client-server styles: organizing interaction and distributing responsibility",
    summaryAr:
      "واجهة تتشابك مع بيانات ومنطق، وتطبيق يوزع بين عميل وخادم: MVC يفصل العرض عن النموذج والمتحكم، والعميل والخادم يوزعان الحساب والتخزين بحدود شبكة يجب احترامها.",
    summaryEn:
      "UI tangled with data and logic, and an app distributed between client and server: MVC separates view, model, and controller; client-server distributes computation and storage across a network boundary that must be respected.",
    duration: "75 دقيقة",
    source:
      "https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93controller",
    prerequisitesAr: [
      "الدرس السابق: المعمارية السداسية والنظيفة (Hexagonal & Clean): قلب مجال محمي بمنافذ ومحوّلات.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "فصل نموذج وعرض ومتحكم بوعي.",
      "متغيرات MVP وMVVM باختصار.",
      "توزيع عميل وخادم بمسؤوليات.",
      "حدود شبكة: زمن وفشل وأمن.",
      "عميل غني مقابل خادم غني.",
    ],
    objectivesEn: [
      "Separate model, view, and controller consciously.",
      "MVP and MVVM variants briefly.",
      "Distribute client and server responsibilities.",
      "Network boundary: latency, failure, security.",
      "Rich client versus rich server.",
    ],
    explanationAr: [
      "MVC: نموذج يحمل بيانات وقواعد، عرض يرسم فقط، متحكم يستقبل إدخالًا وينسق. فصل يسمح بعروض متعددة لنموذج واحد واختبار منطق بلا واجهة.",
      "متغيرات: MVP يقدم العرض عبر وسيط قابل للاختبار، وMVVM يربط العرض بنموذج عرض ببيانات قابلة للملاحظة — أساس أطر واجهات حديثة كثيرة. الفكرة واحدة: عرض غبي ومنطق قابل للاختبار.",
      "عميل وخادم: عميل يعرض ويتفاعل، خادم يحسب ويخزن ويحمي. حد الشبكة بينهما يعني زمن انتقال وفشلًا جزئيًا ومدخلات غير موثوقة؛ كل نداء عبره قرار تصميم لا نداء دالة.",
      "عميل غني يحسب محليًا لاستجابة فورية ويعقد المزامنة والأمن؛ خادم غني يبسط العميل ويثقل الشبكة والخادم. توزيع المسؤولية مقايضة سمات لا ذوق.",
    ],
    explanationEn: [
      "MVC: a model holding data and rules, a view only rendering, a controller receiving input and coordinating. Separation allows multiple views per model and logic testing without UI.",
      "Variants: MVP presents the view via a testable presenter; MVVM binds view to a view-model with observable data—the basis of many modern UI frameworks. One idea: dumb view, testable logic.",
      "Client-server: the client displays and interacts; the server computes, stores, and protects. The network boundary between them means latency, partial failure, and untrusted input; every call across it is a design decision, not a function call.",
      "A rich client computes locally for instant response and complicates sync and security; a rich server simplifies the client and burdens network and server. Responsibility distribution is an attribute trade-off, not taste.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نموذج يحمل البيانات والقواعد. (2) يبدأ عدّاده بصفر. (3) زيادة العدّاد قاعدة نموذج. (4) سطر فارغ. (5) عرض يرسم فقط بلا منطق. (6) يطبع العدّاد المعطى له. (7) سطر فارغ. (8) متحكم يستقبل الإدخال وينسق. (9) يستقبل النموذج والعرض. (10) يحفظهما للتنسيق. (11) نقرة مستخدم تصل المتحكم. (12) يحدّث النموذج أولًا. (13) ثم يعيد رسم العرض. (14) سطر فارغ. (15) تركيب الثلاثة معًا. (16) نقرة أولى تزيد وتعرض. (17) نقرة ثانية تزيد وتعرض.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Model holding data and rules. (2) Counter starts at zero. (3) Incrementing is a model rule. (4) Blank line. (5) View only renders, no logic. (6) Prints the given counter. (7) Blank line. (8) Controller receives input and coordinates. (9) Receives model and view. (10) Stores them for coordination. (11) A user click reaches the controller. (12) Updates the model first. (13) Then re-renders the view. (14) Blank line. (15) Compose the three together. (16) First click increments and displays. (17) Second click increments and displays.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Model:\n    def __init__(self): self.count = 0\n    def increment(self): self.count += 1\n\nclass View:\n    def render(self, count): print('Count:', count)\n\nclass Controller:\n    def __init__(self, model, view):\n        self.model, self.view = model, view\n    def click(self):\n        self.model.increment()\n        self.view.render(self.model.count)\n\ncontroller = Controller(Model(), View())\ncontroller.click()\ncontroller.click()",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Count: 1\nCount: 2",
        },
      },
      {
        title: {
          ar: "عميل وخادم: نداء عبر حد شبكة",
          en: "Client-server: a call across a network boundary",
        },
        paragraphs: {
          ar: [
            "محاكاة طلب عميل لخادم بزمن انتقال وفشل محتمل: العميل يرسل ويتوقع تأخيرًا وخطأ، لا نتيجة فورية مضمونة كنداء دالة محلي.",
            "تصميم حد الشبكة يعني مهلات وإعادة محاولة ورسائل خطأ مفهومة من أول يوم، لا إضافة بعد أول انقطاع.",
          ],
          en: [
            "Simulating a client request to a server with latency and possible failure: the client sends and expects delay and error, not a guaranteed instant result like a local function call.",
            "Designing the network boundary means timeouts, retries, and understandable errors from day one, not additions after the first outage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\n\ndef server(request):\n    if request == 'price':\n        return {'price': 100}\n    return {'error': 'unknown request'}\n\ndef client(request):\n    print('Sending', request)\n    response = server(request)\n    print('Received', response)\n\nclient('price')\nclient('unknown')",
          explanation: {
            ar: "طلبات عميل وردود خادم عبر حد محاكى.",
            en: "Client requests and server responses across a simulated boundary.",
          },
          expectedOutput:
            "Sending price\nReceived {'price': 100}\nSending unknown\nReceived {'error': 'unknown request'}",
        },
        table: {
          title: {
            ar: "قرار: توزيع عميل وخادم؟",
            en: "Decision: client-server distribution?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استجابة فورية تفاعلية",
                "عميل غني",
                "حساب محلي ومزامنة واعية",
              ],
              cellsEn: [
                "Instant interactive response",
                "Rich client",
                "Local compute, conscious sync",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة وقواعد صارمة",
                "خادم غني",
                "تحقق وحماية مركزيان",
              ],
              cellsEn: [
                "Sensitive data, strict rules",
                "Rich server",
                "Central validation and protection",
              ],
            },
            {
              cellsAr: ["اتصال متقطع", "عميل يعمل منفصلًا", "مزامنة عند العودة"],
              cellsEn: [
                "Intermittent connectivity",
                "Offline-capable client",
                "Sync on return",
              ],
            },
            {
              cellsAr: ["أجهزة ضعيفة كثيرة", "خادم يحسب", "عميل خفيف عرض فقط"],
              cellsEn: [
                "Many weak devices",
                "Server computes",
                "Thin client, display only",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خادم يتحقق لأن العميل غير موثوق",
          en: "The server validates because the client is untrusted",
        },
        paragraphs: {
          ar: [
            "عميل يرسل سعرًا سالبًا أو كمية ضخمة: الخادم يتحقق من كل مدخل كأنه هجوم، لأن كود العميل بيد المستخدم يعدله كما يشاء.",
            "قاعدة أمنية معمارية: لا ثقة بحد الشبكة؛ تحقق خادمي كامل مهما تحقق العميل وديًا.",
          ],
          en: [
            "A client sends a negative price or huge quantity: the server validates every input as if an attack, because client code is in the user's hands to modify at will.",
            "An architectural security rule: no trust across the network boundary; full server validation however friendly client checks are.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def server_place_order(item, quantity):\n    if quantity <= 0 or quantity > 100:\n        return {'error': 'invalid quantity'}\n    return {'status': 'placed', 'item': item, 'quantity': quantity}\n\nprint(server_place_order('book', 2))\nprint(server_place_order('book', -5))\nprint(server_place_order('book', 10000))",
          explanation: {
            ar: "خادم يقبل الصحيح ويرفض العبث بالمدخلات.",
            en: "A server accepting the valid and rejecting input tampering.",
          },
          expectedOutput:
            "{'status': 'placed', 'item': 'book', 'quantity': 2}\n{'error': 'invalid quantity'}\n{'error': 'invalid quantity'}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: الشبكة ليست نداء دالة",
            en: "Warning: the network is not a function call",
          },
          body: {
            ar: "كل نداء عبر شبكة زمن وفشل جزئي ومدخل غير موثوق. صمم مهلات وإعادة وتحققًا خادميًا من أول طلب.",
            en: "Every network call is latency, partial failure, and untrusted input. Design timeouts, retries, and server validation from the first request.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق في العرض",
          en: "Mistake: logic in the view",
        },
        body: {
          ar: "قواعد داخل رسم الواجهة لا تُختبر وتتكرر. عرض غبي ونموذج ذكي.",
          en: "Rules inside UI rendering are untestable and repeat. Dumb view, smart model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة بمدخلات عميل",
          en: "Mistake: trusting client input",
        },
        body: {
          ar: "تحقق عميل فقط ثغرة بيد مستخدم يعدل كوده. تحقق خادمي كامل.",
          en: "Client-only validation is a hole in user-modifiable code. Full server validation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نداءات شبكة متكاثرة",
          en: "Mistake: chatty network calls",
        },
        body: {
          ar: "مئة طلب صغير لصفحة واحدة زمن متراكم. اجمع البيانات في طلبات خشنة.",
          en: "A hundred small requests per page accumulate latency. Batch data into coarse requests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: MVC قائمة مهام",
          en: "Exercise: todo MVC",
        },
        prompt: {
          ar: "نموذج مهام يضيف، عرض يطبع القائمة، متحكم ينسق إضافة وعرضًا.",
          en: "A todo model adding, a view printing the list, a controller coordinating add and display.",
        },
        requirements: {
          ar: ["ثلاثة أدوار منفصلة.", "عرض بلا منطق."],
          en: ["Three separated roles.", "View without logic."],
        },
        hint: {
          ar: "نفس شكل عدّاد الدرس بقائمة.",
          en: "Same lesson counter shape with a list.",
        },
        solution: {
          language: "python",
          code: "class Model:\n    def __init__(self): self.tasks = []\n    def add(self, task): self.tasks.append(task)\nclass View:\n    def render(self, tasks): print('Tasks:', tasks)\nclass Controller:\n    def __init__(self, model, view):\n        self.model, self.view = model, view\n    def add_task(self, task):\n        self.model.add(task)\n        self.view.render(self.model.tasks)\n\ncontroller = Controller(Model(), View())\ncontroller.add_task('Study')\ncontroller.add_task('Build')",
          explanation: {
            ar: "مهام تضاف وتعرض بفصل أدوار نظيف.",
            en: "Tasks added and displayed with clean role separation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خادم متحقق",
          en: "Exercise: validating server",
        },
        prompt: {
          ar: "خادم تسجيل يرفض بريدًا بلا @ وكلمة مرور قصيرة ويقبل الصحيح.",
          en: "A registration server rejecting email without @ and short passwords, accepting the valid.",
        },
        requirements: {
          ar: ["تحقق خادمي كامل.", "رسائل خطأ واضحة."],
          en: ["Full server validation.", "Clear error messages."],
        },
        hint: {
          ar: "شروط تحقق قبل القبول.",
          en: "Validation conditions before acceptance.",
        },
        solution: {
          language: "python",
          code: "def register(email, password):\n    if '@' not in email:\n        return {'error': 'invalid email'}\n    if len(password) < 8:\n        return {'error': 'password too short'}\n    return {'status': 'registered', 'email': email}\n\nprint(register('sara@example.com', 'secret123'))\nprint(register('bad-email', 'secret123'))\nprint(register('sara@example.com', 'short'))",
          explanation: {
            ar: "تسجيل صحيح يقبل وعبث يرفض خادميًا.",
            en: "Valid registration accepted; tampering rejected server-side.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج بيانات وقواعد، عرض رسم، متحكم تنسيق.",
      "عرض غبي ومنطق قابل للاختبار.",
      "حد شبكة زمن وفشل ومدخل غير موثوق.",
      "تحقق خادمي كامل دائمًا.",
      "توزيع عميل وخادم مقايضة سمات.",
    ],
    takeawaysEn: [
      "Model data and rules, view rendering, controller coordination.",
      "Dumb view, testable logic.",
      "Network boundary: latency, failure, untrusted input.",
      "Full server validation, always.",
      "Client-server distribution is an attribute trade-off.",
    ],
    glossary: [
      {
        term: "MVC",
        termAr: "نموذج وعرض ومتحكم",
        definition: {
          ar: "فصل بيانات وعرض وتنسيق إدخال.",
          en: "Separating data, display, and input coordination.",
        },
      },
      {
        term: "Client-Server",
        termAr: "عميل وخادم",
        definition: {
          ar: "توزيع تفاعل وحساب عبر شبكة.",
          en: "Distributing interaction and computation over a network.",
        },
      },
      {
        term: "Rich Client",
        termAr: "عميل غني",
        definition: {
          ar: "عميل يحسب محليًا لاستجابة فورية.",
          en: "A client computing locally for instant response.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def server_place_order(item, quantity):\n    if quantity <= 0 or quantity > 100:\n        return {'error': 'invalid quantity'}\n    return {'status': 'placed', 'item': item, 'quantity': quantity}\n\nprint(server_place_order('book', 2))\nprint(server_place_order('book', -5))\nprint(server_place_order('book', 10000))",
    quiz: [
      {
        questionAr: "قواعد عمل داخل كود رسم الواجهة. المشكلة؟",
        questionEn: "Business rules inside UI rendering code. Problem?",
        optionsAr: [
          "لا مشكلة",
          "منطق لا يُختبر ويتكرر مع كل عرض",
          "سرعة",
          "بساطة",
        ],
        optionsEn: [
          "No problem",
          "Untestable logic repeating with every view",
          "Speed",
          "Simplicity",
        ],
        answer: 1,
        explanationAr: "عرض غبي ونموذج يحمل القواعد.",
        explanationEn: "Dumb view; model carries rules.",
      },
      {
        questionAr: "تحقق من سعر في العميل فقط. الحكم الأمني؟",
        questionEn: "Price validated in the client only. Security verdict?",
        optionsAr: [
          "كافٍ",
          "أسرع وآمن",
          "ثغرة؛ الخادم يتحقق كاملًا دائمًا",
          "مقبول للمتاجر",
        ],
        optionsEn: [
          "Sufficient",
          "Faster and safe",
          "A hole; the server always validates fully",
          "Fine for stores",
        ],
        answer: 2,
        explanationAr: "كود العميل بيد المستخدم يعدله كما يشاء.",
        explanationEn: "Client code is in the user's hands to modify at will.",
      },
      {
        questionAr: "مئة طلب شبكة صغير لرسم صفحة. المشكلة؟",
        questionEn:
          "A hundred small network requests to render a page. Problem?",
        optionsAr: [
          "دقة أعلى",
          "أمن أكثر",
          "لا مشكلة",
          "زمن متراكم؛ طلبات خشنة مجمعة",
        ],
        optionsEn: [
          "Higher accuracy",
          "More security",
          "No problem",
          "Accumulated latency; coarse batched requests",
        ],
        answer: 3,
        explanationAr: "حد الشبكة يفرض تجميع البيانات.",
        explanationEn: "The network boundary demands data batching.",
      },
      {
        questionAr: "اتصال متقطع وتفاعل فوري مطلوب. التوزيع؟",
        questionEn:
          "Intermittent connectivity, instant interaction needed. Distribution?",
        optionsAr: [
          "عميل غني يعمل منفصلًا ويزامن لاحقًا",
          "خادم لكل نقرة",
          "لا عميل",
          "تحديث صفحة كامل",
        ],
        optionsEn: [
          "Rich client working offline, syncing later",
          "Server per click",
          "No client",
          "Full page refresh",
        ],
        answer: 0,
        explanationAr: "الحساب المحلي يستجيب والمزامنة عند العودة.",
        explanationEn: "Local computation responds; sync on return.",
      },
    ],
  },
  {
    slug: "ddd-bounded-contexts",
    titleAr:
      "التصميم المدفوع بالمجال (DDD): لغة موحدة وسياقات محددة (Bounded Contexts)",
    titleEn: "Domain-driven design: ubiquitous language and bounded contexts",
    summaryAr:
      "كلمة «عميل» تعني أشياء مختلفة في المبيعات والدعم والفوترة: DDD يقسم النظام سياقات محددة لكل منها لغته ونموذجه، وكيانات وقيم وكتل تجميع تحمي قواعد المجال.",
    summaryEn:
      "The word 'customer' means different things in sales, support, and billing: DDD divides the system into bounded contexts, each with its language and model, with entities, value objects, and aggregates protecting domain rules.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Domain-driven_design",
    prerequisitesAr: [
      "الدرس السابق: أنماط MVC والعميل والخادم (Client-Server): تنظيم التفاعل وتوزيع المسؤولية.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "لغة موحدة مع خبراء المجال.",
      "سياقات محددة بحدود لغوية.",
      "كيان مقابل كائن قيمة.",
      "كتلة تجميع تحمي اتساقًا.",
      "خريطة سياقات وعلاقاتها.",
    ],
    objectivesEn: [
      "Ubiquitous language with domain experts.",
      "Bounded contexts with language boundaries.",
      "Entity versus value object.",
      "An aggregate protecting consistency.",
      "A context map and its relationships.",
    ],
    explanationAr: [
      "اللغة الموحدة (Ubiquitous Language): مصطلحات خبراء المجال نفسها في الحوار والكود والاختبارات. «طلب مؤكد» في الكود كما في اجتماع العمل، بلا ترجمة ذهنية تزرع أخطاء.",
      "السياق المحدد (Bounded Context) حد يصح داخله نموذج ولغة: عميل المبيعات اهتماماته فرص، وعميل الفوترة حساب ودفع، وعميل الدعم تذاكر. نموذج واحد لكل المعاني وحش متضخم متناقض.",
      "كيان (Entity) هوية مستمرة تتغير صفاتها كطلب برقم، وكائن قيمة (Value Object) يعرف بقيمه ولا هوية له كنقود بعملة ومبلغ. خلطهما يفسد المساواة والاتساق.",
      "كتلة التجميع (Aggregate) مجموعة كيانات يحمي جذرها قواعد اتساقها: طلب وبنوده لا يتغيران إلا عبر الطلب. حدود تجميع صغيرة تحفظ اتساقًا بلا أقفال واسعة.",
    ],
    explanationEn: [
      "Ubiquitous language: domain experts' own terms in conversation, code, and tests. 'Confirmed order' in code as in the business meeting, with no mental translation planting bugs.",
      "A bounded context is a boundary inside which a model and language hold: sales customer means opportunities, billing customer means account and payment, support customer means tickets. One model for all meanings is a bloated contradictory monster.",
      "An entity has continuous identity with changing attributes, like a numbered order; a value object is defined by its values with no identity, like money with currency and amount. Confusing them corrupts equality and consistency.",
      "An aggregate is a group of entities whose root protects consistency rules: an order and its items change only through the order. Small aggregate boundaries preserve consistency without wide locks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) كائن قيمة نقود بلا هوية. (2) بانيه يستقبل مبلغًا وعملة. (3) قاعدة مجال: مبلغ لا يسلب. (4) رفض واضح لقيمة فاسدة. (5) حفظ المبلغ والعملة. (6) جمع نقود بقواعدها. (7) عملات مختلفة لا تجمع. (8) رفض جمع عملتين مختلفتين. (9) نقود جديدة بالمجموع لا تعديل أصل. (10) عرض نصي للنقود. (11) مبلغ وعملة مقروءان. (12) سطر فارغ. (13) سعر بمئة جنيه. (14) ضريبة بأربعة عشر جنيهًا. (15) مجموع بقواعد كائن القيمة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Money value object with no identity. (2) Constructor takes amount and currency. (3) Domain rule: amount cannot be negative. (4) Clear rejection of invalid value. (5) Store amount and currency. (6) Add money by its rules. (7) Different currencies never add. (8) Reject adding two currencies. (9) New money with the sum, original unmodified. (10) Text display of money. (11) Readable amount and currency. (12) Blank line. (13) Price of one hundred pounds. (14) Tax of fourteen pounds. (15) Sum by value-object rules.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Money:\n    def __init__(self, amount, currency):\n        if amount < 0:\n            raise ValueError('amount cannot be negative')\n        self.amount, self.currency = amount, currency\n    def add(self, other):\n        if self.currency != other.currency:\n            raise ValueError('currency mismatch')\n        return Money(self.amount + other.amount, self.currency)\n    def __str__(self):\n        return f'{self.amount} {self.currency}'\n\nprice = Money(100, 'EGP')\ntax = Money(14, 'EGP')\nprint(price.add(tax))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "114 EGP",
        },
      },
      {
        title: {
          ar: "كتلة تجميع تحمي اتساق طلب",
          en: "An aggregate protecting order consistency",
        },
        paragraphs: {
          ar: [
            "طلب وبنوده كتلة واحدة: إضافة بند تمر عبر الطلب فيتحقق من حالة قابلة للتعديل ويعيد حساب المجموع. بنود لا تتغير من خلف جذرها.",
            "حد التجميع حد معاملة واتساق: ما داخله يتسق فورًا، وما خارجه يتسق لاحقًا بأحداث.",
          ],
          en: [
            "An order and its items are one aggregate: adding an item passes through the order, checking editable state and recomputing total. Items never change behind their root.",
            "The aggregate boundary is a transaction and consistency boundary: inside is immediately consistent; outside becomes consistent later via events.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Order:\n    def __init__(self, order_id):\n        self.id = order_id\n        self.items = []\n        self.confirmed = False\n    def add_item(self, name, price):\n        if self.confirmed:\n            raise ValueError('confirmed order cannot change')\n        self.items.append((name, price))\n    def total(self):\n        return sum(price for _, price in self.items)\n    def confirm(self):\n        if not self.items:\n            raise ValueError('empty order cannot confirm')\n        self.confirmed = True\n\norder = Order(1)\norder.add_item('book', 100)\norder.add_item('pen', 10)\nprint('total:', order.total())\norder.confirm()\nprint('confirmed:', order.confirmed)",
          explanation: {
            ar: "طلب يحمي بنوده وقواعد تأكيده بنفسه.",
            en: "An order protecting its items and confirmation rules itself.",
          },
          expectedOutput: "total: 110\nconfirmed: True",
        },
        table: {
          title: {
            ar: "قرار: حدود سياق وتجميع؟",
            en: "Decision: context and aggregate boundaries?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مصطلح بمعانٍ مختلفة",
                "سياقات منفصلة",
                "لغة كل سياق تحكمه",
              ],
              cellsEn: [
                "Term with different meanings",
                "Separate contexts",
                "Each context's language governs",
              ],
            },
            {
              cellsAr: [
                "اتساق فوري مطلوب",
                "داخل تجميع واحد",
                "جذر يحمي القواعد",
              ],
              cellsEn: [
                "Immediate consistency needed",
                "Inside one aggregate",
                "Root protects rules",
              ],
            },
            {
              cellsAr: [
                "اتساق لاحق مقبول",
                "سياقات بأحداث",
                "فصل واستقلال أكبر",
              ],
              cellsEn: [
                "Eventual consistency acceptable",
                "Contexts via events",
                "Greater separation and independence",
              ],
            },
            {
              cellsAr: ["مجال بسيط واضح", "نموذج واحد بسيط", "DDD كامل مبالغة"],
              cellsEn: [
                "Simple clear domain",
                "One simple model",
                "Full DDD is overkill",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياقات محددة: عميل بثلاثة معانٍ",
          en: "Bounded contexts: customer in three meanings",
        },
        paragraphs: {
          ar: [
            "عميل مبيعات بفرص، وعميل فوترة بحساب، وعميل دعم بتذاكر: ثلاثة نماذج صغيرة نظيفة بدل نموذج عملاق بكل الحقول متناقض القواعد.",
            "السياقات تتواصل بأحداث وترجمة عند الحدود، لا بنموذج مشترك يربطها كلها بتغيير واحد.",
          ],
          en: [
            "Sales customer with opportunities, billing customer with account, support customer with tickets: three small clean models instead of one giant model with all fields and contradictory rules.",
            "Contexts communicate via events and boundary translation, not a shared model binding them all to one change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class SalesCustomer:\n    def __init__(self, name): self.name, self.opportunities = name, []\nclass BillingCustomer:\n    def __init__(self, name): self.name, self.balance = name, 0\nclass SupportCustomer:\n    def __init__(self, name): self.name, self.tickets = name, []\n\nsales = SalesCustomer('Sara')\nbilling = BillingCustomer('Sara')\nsupport = SupportCustomer('Sara')\nprint(type(sales).__name__, type(billing).__name__, type(support).__name__)",
          explanation: {
            ar: "اسم واحد وثلاثة نماذج بسياقات مختلفة.",
            en: "One name, three models in different contexts.",
          },
          expectedOutput: "SalesCustomer BillingCustomer SupportCustomer",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ باللغة لا بالكلاسات",
            en: "Tip: start with language, not classes",
          },
          body: {
            ar: "اجلس مع خبير مجال واكتب مصطلحاته كما يقولها، ثم اجعل الكود يتكلمها. DDD يبدأ حوارًا قبل أن يكون بنية.",
            en: "Sit with a domain expert, write their terms as they say them, then make code speak them. DDD starts as conversation before structure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج واحد لكل المعاني",
          en: "Mistake: one model for all meanings",
        },
        body: {
          ar: "عميل عملاق بحقول مبيعات وفوترة ودعم متناقض القواعد. سياقات منفصلة.",
          en: "A giant customer with sales, billing, and support fields and contradictory rules. Separate contexts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع ضخم",
          en: "Mistake: huge aggregate",
        },
        body: {
          ar: "كتلة بكل النظام أقفال واسعة وبطء. تجميعات صغيرة بحدود اتساق حقيقية.",
          en: "An aggregate of the whole system means wide locks and slowness. Small aggregates with real consistency boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DDD لمجال بسيط",
          en: "Mistake: DDD for a simple domain",
        },
        body: {
          ar: "سياقات وتجميعات لمدونة بسيطة تعقيد بلا عائد. الحجم يقرر.",
          en: "Contexts and aggregates for a simple blog are complexity without payoff. Size decides.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كائن قيمة بريد",
          en: "Exercise: email value object",
        },
        prompt: {
          ar: "كائن قيمة Email يرفض صيغة بلا @ ويعرض نفسه نصًا.",
          en: "An Email value object rejecting formats without @ and displaying itself as text.",
        },
        requirements: {
          ar: ["قاعدة صحة في الباني.", "رفض واضح للفاسد."],
          en: ["Validity rule in constructor.", "Clear rejection of invalid."],
        },
        hint: {
          ar: "نفس شكل Money بقاعدة بريد.",
          en: "Same Money shape with an email rule.",
        },
        solution: {
          language: "python",
          code: "class Email:\n    def __init__(self, value):\n        if '@' not in value:\n            raise ValueError('invalid email')\n        self.value = value\n    def __str__(self): return self.value\n\nprint(Email('sara@example.com'))\ntry:\n    Email('bad')\nexcept ValueError as error:\n    print('rejected:', error)",
          explanation: {
            ar: "بريد صحيح يعرض وفاسد يرفض عند الإنشاء.",
            en: "Valid email displays; invalid rejected at creation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجميع سلة",
          en: "Exercise: cart aggregate",
        },
        prompt: {
          ar: "سلة تجميع تضيف منتجات وتحسب مجموعًا وترفض إضافة بعد إتمام شراء.",
          en: "A cart aggregate adding products, computing total, rejecting adds after checkout.",
        },
        requirements: {
          ar: ["جذر يحمي القواعد.", "حالة إتمام تقفل التعديل."],
          en: ["Root protecting rules.", "Checkout state locks editing."],
        },
        hint: {
          ar: "نفس شكل Order بسلة.",
          en: "Same Order shape as a cart.",
        },
        solution: {
          language: "python",
          code: "class Cart:\n    def __init__(self):\n        self.items = []\n        self.checked_out = False\n    def add(self, name, price):\n        if self.checked_out:\n            raise ValueError('cart already checked out')\n        self.items.append((name, price))\n    def total(self):\n        return sum(price for _, price in self.items)\n    def checkout(self):\n        self.checked_out = True\n        return self.total()\n\ncart = Cart()\ncart.add('book', 100)\ncart.add('bag', 50)\nprint('checkout total:', cart.checkout())",
          explanation: {
            ar: "سلة تحمي مجموعها وقفل إتمامها.",
            en: "A cart protecting its total and checkout lock.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لغة موحدة من خبراء المجال للكود.",
      "سياق محدد حد نموذج ولغة.",
      "كيان بهوية وقيمة بقيمها.",
      "تجميع صغير يحمي اتساقًا فوريًا.",
      "مجال بسيط لا يحتاج DDD كاملًا.",
    ],
    takeawaysEn: [
      "Ubiquitous language from domain experts to code.",
      "A bounded context bounds model and language.",
      "Entities by identity; values by their values.",
      "Small aggregates protect immediate consistency.",
      "Simple domains need no full DDD.",
    ],
    glossary: [
      {
        term: "Bounded Context",
        termAr: "سياق محدد",
        definition: {
          ar: "حد يصح داخله نموذج ولغة.",
          en: "A boundary inside which a model and language hold.",
        },
      },
      {
        term: "Aggregate",
        termAr: "كتلة تجميع",
        definition: {
          ar: "مجموعة يحمي جذرها اتساقها.",
          en: "A group whose root protects its consistency.",
        },
      },
      {
        term: "Value Object",
        termAr: "كائن قيمة",
        definition: {
          ar: "يعرف بقيمه بلا هوية مستمرة.",
          en: "Defined by values, no continuous identity.",
        },
      },
      {
        term: "Ubiquitous Language",
        termAr: "لغة موحدة",
        definition: {
          ar: "مصطلحات المجال في الحوار والكود.",
          en: "Domain terms in conversation and code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class SalesCustomer:\n    def __init__(self, name): self.name, self.opportunities = name, []\nclass BillingCustomer:\n    def __init__(self, name): self.name, self.balance = name, 0\nclass SupportCustomer:\n    def __init__(self, name): self.name, self.tickets = name, []\n\nsales = SalesCustomer('Sara')\nbilling = BillingCustomer('Sara')\nsupport = SupportCustomer('Sara')\nprint(type(sales).__name__, type(billing).__name__, type(support).__name__)",
    quiz: [
      {
        questionAr: "عميل بمعانٍ متناقضة في مبيعات وفوترة ودعم. الحل؟",
        questionEn:
          "Customer with contradictory meanings in sales, billing, support. Fix?",
        optionsAr: [
          "نموذج عملاق واحد",
          "حذف مصطلح عميل",
          "سياقات محددة بنماذج منفصلة",
          "قاعدة واحدة لكل شيء",
        ],
        optionsEn: [
          "One giant model",
          "Remove the term customer",
          "Bounded contexts with separate models",
          "One database for everything",
        ],
        answer: 2,
        explanationAr: "كل سياق لغته ونموذجه النظيف.",
        explanationEn: "Each context its language and clean model.",
      },
      {
        questionAr: "نقود بمبلغ وعملة بلا هوية. تصنيفها؟",
        questionEn:
          "Money with amount and currency, no identity. Classification?",
        optionsAr: ["كيان بهوية", "سياق محدد", "تجميع", "كائن قيمة يعرف بقيمه"],
        optionsEn: [
          "Entity with identity",
          "Bounded context",
          "Aggregate",
          "A value object defined by its values",
        ],
        answer: 3,
        explanationAr: "القيمة تساوي بقيمها لا برقم هوية.",
        explanationEn: "Values equal by their values, not an identity number.",
      },
      {
        questionAr: "بنود طلب تتغير من خارج الطلب مباشرة. الانتهاك؟",
        questionEn:
          "Order items changed directly from outside the order. Violation?",
        optionsAr: ["تجاوز جذر التجميع وقواعده", "لا انتهاك", "أداء", "بساطة"],
        optionsEn: [
          "Bypassing the aggregate root and its rules",
          "No violation",
          "Performance",
          "Simplicity",
        ],
        answer: 0,
        explanationAr: "التغيير عبر الجذر يحمي الاتساق.",
        explanationEn: "Change through the root protects consistency.",
      },
      {
        questionAr: "مدونة بسيطة بسياقات وتجميعات كاملة. الحكم؟",
        questionEn: "A simple blog with full contexts and aggregates. Verdict?",
        optionsAr: ["إلزامي", "مبالغة؛ نموذج بسيط يكفي", "أسرع", "أبسط"],
        optionsEn: [
          "Mandatory",
          "Overkill; a simple model suffices",
          "Faster",
          "Simpler",
        ],
        answer: 1,
        explanationAr: "DDD يستحق بمجال معقد متناقض اللغة.",
        explanationEn:
          "DDD pays with complex domains and contradictory language.",
      },
    ],
  },
];
