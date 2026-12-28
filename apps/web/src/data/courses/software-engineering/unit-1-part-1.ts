import type { CourseLesson } from "@/data/course-types";

export const softwareEngineeringUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-software-engineering",
    titleAr:
      "ما هندسة البرمجيات؟ من كتابة شيفرة إلى بناء منتج يعيش (What is software engineering?)",
    titleEn:
      "What is software engineering? From writing code to building a product that lives",
    summaryAr:
      "البرمجة تجعل برنامجًا يعمل مرة؛ هندسة البرمجيات (Software Engineering) تجعل منتجًا يعمل سنوات، بفريق يتغير، ومستخدمين يتزايدون، ومتطلبات تتبدل. ستتعلم لماذا تفشل المشاريع، وخصائص البرمجية الجيدة، وأدوار الفريق، والفرق بين علوم الحاسوب وهندسة البرمجيات، وخريطة هذا الكورس كاملة.",
    summaryEn:
      "Programming makes a program work once; software engineering makes a product work for years, with a changing team, growing users, and shifting requirements. You will learn why projects fail, the qualities of good software, team roles, the difference between computer science and software engineering, and the full map of this course.",
    duration: "55 دقيقة",
    source:
      "https://www.computer.org/education/bodies-of-knowledge/software-engineering",
    prerequisitesAr: [
      "خبرة برمجة أساسية بلغة واحدة على الأقل وكتابة برامج صغيرة تعمل.",
      "لا خبرة فرق أو مشاريع كبيرة مطلوبة؛ سنبني الصورة من الصفر.",
      "أمثلة Python قصيرة للتوضيح والمحاكاة فقط.",
    ],
    prerequisitesEn: [
      "Basic programming in at least one language and writing small working programs.",
      "No team or large-project experience required; we build the picture from zero.",
      "Short Python examples for illustration and simulation only.",
    ],
    objectivesAr: [
      "تعريف هندسة البرمجيات والتمييز بينها وبين البرمجة وعلوم الحاسوب.",
      "شرح أسباب فشل المشاريع البرمجية تاريخيًا وحديثًا.",
      "وصف خصائص البرمجية الجيدة: صحة وموثوقية وقابلية صيانة وتطور.",
      "تسمية أدوار فريق البرمجيات ومسؤولية كل دور.",
      "قراءة خريطة الكورس وربط كل وحدة بسؤال هندسي.",
    ],
    objectivesEn: [
      "Define software engineering and distinguish it from programming and computer science.",
      "Explain why software projects fail, historically and today.",
      "Describe good software qualities: correctness, reliability, maintainability, evolvability.",
      "Name software team roles and each role's responsibility.",
      "Read the course map and tie each unit to an engineering question.",
    ],
    explanationAr: [
      "هندسة البرمجيات (Software Engineering) تطبيق منهجي منضبط وقابل للقياس لتطوير البرمجيات وتشغيلها وصيانتها، كما عرّفتها IEEE. كلمة «هندسة» تعني قرارات مبنية على مقايضات (Trade-offs) موثقة: سرعة مقابل كلفة، مرونة مقابل بساطة، إطلاق مبكر مقابل اكتمال. البرنامج الذي يعمل على جهازك اليوم ليس منتجًا بعد؛ المنتج يعمل على أجهزة آلاف المستخدمين، ويُصلح ويُطوّر دون أن ينهار.",
      "ظهر المصطلح في مؤتمر الناتو 1968 بعد «أزمة البرمجيات» (Software Crisis): مشاريع تتأخر وتتجاوز الميزانية وتسلّم أنظمة لا تعمل. الأسباب لم تكن ضعف المبرمجين، بل حجم الأنظمة وتعقيدها وتغير المتطلبات وضعف التقدير والتواصل. وما زالت تقارير Standish Group تظهر نسبة كبيرة من المشاريع المتعثرة، وغالبًا لأسباب بشرية وتنظيمية لا تقنية.",
      "البرمجية الجيدة تُقاس بخصائص: الصحة (Correctness) تطابق المتطلبات، الموثوقية (Reliability) تعمل بلا أعطال، الكفاءة (Efficiency) بموارد معقولة، قابلية الصيانة (Maintainability) تُصلح وتُطوّر بكلفة منخفضة، وقابلية الاستخدام (Usability) والأمن (Security). لاحظ أن معظم الكلفة بعد الإطلاق: الصيانة والتطور يستهلكان غالبًا أكثر من نصف كلفة العمر كله، لذا قرارات اليوم تُدفع فواتيرها سنوات.",
      "علوم الحاسوب تسأل: ما الذي يمكن حسابه وبأي كلفة؟ وهندسة البرمجيات تسأل: كيف نبني هذا النظام بفريق وموعد وميزانية وجودة مقبولة ونبقيه حيًا؟ الأولى علم الأسس، والثانية حرفة البناء المنضبط فوقها. هذا الكورس يأخذك في دورة حياة كاملة: متطلبات، تصميم، بناء، اختبار، جودة، تسليم، صيانة، ومشروع ختامي يجمعها.",
    ],
    explanationEn: [
      "Software engineering is the systematic, disciplined, quantifiable application of approaches to developing, operating, and maintaining software, as IEEE defined it. Engineering means decisions based on documented trade-offs: speed versus cost, flexibility versus simplicity, early launch versus completeness. A program that runs on your machine today is not yet a product; a product runs for thousands of users and gets fixed and evolved without collapsing.",
      "The term appeared at the 1968 NATO conference after the software crisis: projects late, over budget, delivering systems that did not work. Causes were not weak programmers but system size, complexity, changing requirements, poor estimation, and communication. Standish Group reports still show many challenged projects, mostly for human and organizational reasons, not technical ones.",
      "Good software is measured by qualities: correctness against requirements, reliability without failures, efficiency with reasonable resources, maintainability so fixes and evolution stay cheap, plus usability and security. Note most cost comes after launch: maintenance and evolution usually consume over half of lifetime cost, so today's decisions are paid for years.",
      "Computer science asks: what can be computed and at what cost? Software engineering asks: how do we build this system with a team, deadline, budget, and acceptable quality, and keep it alive? The first is the science of foundations; the second is disciplined construction above it. This course walks a full lifecycle: requirements, design, construction, testing, quality, delivery, maintenance, and a capstone joining them.",
    ],
    sections: [
      {
        title: {
          ar: "لماذا تنهار المشاريع؟ دروس الأزمة (Why projects collapse)",
          en: "Why projects collapse: lessons of the crisis",
        },
        paragraphs: {
          ar: [
            "نظام حجز طيران أو بنك لا يشبه تمرينًا جامعيًا: ملايين الأسطر، فرق متعددة، قواعد عمل معقدة، وأنظمة قديمة تتكامل معها. التعقيد (Complexity) ينمو أسرع من الحجم: كل ميزة جديدة تتفاعل مع القديمة، وكل مطور جديد يحتاج فهمًا قبل إنتاج. قانون بروكس (Brooks's Law): إضافة أشخاص لمشروع متأخر تزيده تأخرًا، لأن التواصل والتدريب يستهلكان وقت الفريق الأصلي.",
            "الأخطاء الأغلى تُزرع مبكرًا وتُكتشف متأخرًا: متطلب غامض في الأسبوع الأول يصبح إعادة بناء في الشهر السادس. لهذا تستثمر الهندسة في المتطلبات والتصميم والاختبار المبكر؛ كلفة إصلاح عيب تتضاعف كلما تأخر اكتشافه عبر المراحل، كما تظهر المحاكاة التالية.",
          ],
          en: [
            "An airline reservation or banking system is nothing like a university exercise: millions of lines, multiple teams, complex business rules, legacy systems to integrate. Complexity grows faster than size: each new feature interacts with old ones, and each new developer needs understanding before producing. Brooks's Law: adding people to a late project makes it later, because communication and training consume the original team.",
            "The most expensive mistakes are planted early and discovered late: a vague requirement in week one becomes a rebuild in month six. Hence engineering invests in requirements, design, and early testing; defect fix cost multiplies the later it is found across phases, as the simulation shows.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'phases = [("requirements", 1), ("design", 3), ("coding", 10),\n          ("testing", 30), ("production", 100)]\nbase = 2  # hours to fix if caught in requirements\nfor name, multiplier in phases:\n    print(f"{name:14s} fix cost ~{base * multiplier:4d} hours")\nprint("earliest catch is cheapest: invest in requirements and tests")',
          explanation: {
            ar: "كلفة إصلاح العيب تتضاعف مع تأخر اكتشافه عبر المراحل.",
            en: "Defect fix cost multiplies as discovery moves later across phases.",
          },
          expectedOutput:
            "requirements   fix cost ~   2 hours\ndesign         fix cost ~   6 hours\ncoding         fix cost ~  20 hours\ntesting        fix cost ~  60 hours\nproduction     fix cost ~ 200 hours\nearliest catch is cheapest: invest in requirements and tests",
        },
        table: {
          title: {
            ar: "قرار: برمجة أم هندسة؟ بحسب سياق العمل (Decision: programming or engineering?)",
            en: "Decision: programming or engineering by context",
          },
          headers: {
            ar: ["السياق", "ما يكفي", "ما يلزم إضافيًا"],
            en: ["Context", "What suffices", "What else is needed"],
          },
          rows: [
            {
              cellsAr: ["سكربت شخصي مرة واحدة", "برمجة سريعة", "لا شيء تقريبًا"],
              cellsEn: [
                "One-off personal script",
                "Quick programming",
                "Almost nothing",
              ],
            },
            {
              cellsAr: [
                "منتج لفريق ومستخدمين",
                "برمجة + عملية",
                "متطلبات واختبار ومراجعة ونشر منضبط",
              ],
              cellsEn: [
                "Product for a team and users",
                "Programming + process",
                "Requirements, testing, review, disciplined release",
              ],
            },
            {
              cellsAr: [
                "نظام بنكي أو طبي",
                "هندسة كاملة",
                "تتبع متطلبات وتدقيق وأمن وموثوقية عالية",
              ],
              cellsEn: [
                "Banking or medical system",
                "Full engineering",
                "Traceability, audit, security, high reliability",
              ],
            },
            {
              cellsAr: [
                "نموذج أولي لاستكشاف فكرة",
                "برمجة سريعة واعية",
                "قرار صريح: يُرمى أو يُعاد بناؤه",
              ],
              cellsEn: [
                "Prototype to explore an idea",
                "Conscious quick programming",
                "Explicit decision: discard or rebuild",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الكود ليس المشكلة غالبًا",
            en: "Warning: code is rarely the problem",
          },
          body: {
            ar: "معظم تعثر المشاريع سببه متطلبات غامضة وتقدير متفائل وتواصل ضعيف، لا لغة برمجة خاطئة. عالج السبب الحقيقي.",
            en: "Most project trouble comes from vague requirements, optimistic estimates, and weak communication, not a wrong language. Treat the real cause.",
          },
        },
      },
      {
        title: {
          ar: "خصائص الجودة ومقايضاتها (Quality attributes)",
          en: "Quality attributes and their trade-offs",
        },
        paragraphs: {
          ar: [
            "لا توجد برمجية «ممتازة في كل شيء»: أمن مشدد قد يبطئ الاستخدام، ومرونة قصوى تعقد الفهم، وأداء أقصى يرفع كلفة التطوير. المهندس يختار خصائص أولوية بحسب المنتج: تطبيق بنكي يقدّم الأمن والموثوقية، ولعبة تقدم الأداء، ومنصة ناشئة تقدم سرعة التطور. القرار يُوثق ويُراجع، لا يُترك للصدفة.",
            "قابلية الصيانة هي الخاصية التي تدفع ثمن غيابها كل يوم: شيفرة مفهومة، اختبارات تحمي من الكسر، وثائق قرارات، وبنية واضحة الحدود. كل اختصار «مؤقت» بلا خطة سداد يصبح دينًا تقنيًا (Technical Debt) بفوائد يومية.",
          ],
          en: [
            "No software is excellent at everything: strict security may slow use, extreme flexibility complicates understanding, maximum performance raises development cost. The engineer prioritizes qualities by product: a banking app puts security and reliability first, a game performance, a startup platform speed of evolution. The decision is documented and reviewed, not left to chance.",
            "Maintainability is the quality whose absence you pay for daily: understandable code, tests guarding against breakage, decision records, and clear boundaries. Every temporary shortcut without a repayment plan becomes technical debt with daily interest.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'products = {\n    "banking app": ["security", "reliability", "auditability"],\n    "game": ["performance", "responsiveness"],\n    "startup MVP": ["speed of change", "usability"],\n}\nfor name, priorities in products.items():\n    print(name, "->", ", ".join(priorities))\nprint("quality is a prioritized trade-off, not a maximum of everything")',
          explanation: {
            ar: "أولويات الجودة تختلف باختلاف المنتج وسياقه.",
            en: "Quality priorities differ by product and context.",
          },
          expectedOutput:
            "banking app -> security, reliability, auditability\ngame -> performance, responsiveness\nstartup MVP -> speed of change, usability\nquality is a prioritized trade-off, not a maximum of everything",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ المقايضة قبل القرار",
            en: "Tip: name the trade-off before deciding",
          },
          body: {
            ar: "اكتب ما تكسبه وما تخسره في كل قرار تصميم؛ قرار بلا مقايضة مسماة تخمين متنكر.",
            en: "Write what you gain and lose in each design decision; a decision without a named trade-off is disguised guessing.",
          },
        },
      },
      {
        title: {
          ar: "أدوار الفريق وخريطة الكورس (Team roles and course map)",
          en: "Team roles and the course map",
        },
        paragraphs: {
          ar: [
            "حتى الفريق الصغير يحتاج أدوارًا واضحة: مالك منتج (Product Owner) يمثل المستخدم والأولويات، مطورون يبنون، مختبرون/جودة يتحققون، مصمم تجربة، ومهندس موثوقية/تشغيل، ومدير مشروع أو Scrum Master يزيل العوائق. شخص واحد قد يلبس قبعات عدة في البداية، لكن المسؤوليات لا تختفي بغياب المسميات.",
            "خريطة الكورس: وحدة أولى تجيب «ماذا نبني ولماذا؟» (دورة حياة، نماذج عمليات، متطلبات)، وثانية «كيف نبنيه جيدًا؟» (تصميم، نمذجة، معمارية، شيفرة نظيفة، تعاون، اختبار)، وثالثة «كيف نسلّم ونبقيه حيًا؟» (جودة، تقدير، Agile، نشر مستمر، صيانة، مشروع ختامي). كل درس محاكاة عملية وتمرينان واختبار.",
          ],
          en: [
            "Even a small team needs clear roles: a product owner representing users and priorities, developers building, testers/quality verifying, a UX designer, a reliability/operations engineer, and a project manager or Scrum Master removing obstacles. One person may wear several hats early, but responsibilities do not vanish without titles.",
            "Course map: unit one answers what to build and why (lifecycle, process models, requirements); unit two how to build it well (design, modeling, architecture, clean code, collaboration, testing); unit three how to deliver and keep it alive (quality, estimation, Agile, continuous delivery, maintenance, capstone). Every lesson has a simulation, two exercises, and a quiz.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'units = [\n    ("1 foundations & requirements", "what to build and why?"),\n    ("2 design & construction", "how to build it well?"),\n    ("3 quality, delivery & evolution", "how to ship and keep it alive?"),\n]\nfor name, question in units:\n    print(name, "=>", question)',
          explanation: {
            ar: "وحدات الكورس الثلاث بأسئلتها الهندسية.",
            en: "The three course units with their engineering questions.",
          },
          expectedOutput:
            "1 foundations & requirements => what to build and why?\n2 design & construction => how to build it well?\n3 quality, delivery & evolution => how to ship and keep it alive?",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أخلاقيات المهنة جزء من الهندسة",
            en: "Note: professional ethics is part of engineering",
          },
          body: {
            ar: "مهندس البرمجيات مسؤول عن سلامة المستخدمين وخصوصيتهم وصدق التقديرات؛ مدونة أخلاقيات ACM/IEEE مرجع مهني لا زخرفة.",
            en: "A software engineer is responsible for user safety, privacy, and honest estimates; the ACM/IEEE code of ethics is a professional reference, not decoration.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: يعمل على جهازي إذن انتهينا",
          en: "Mistake: it works on my machine, so we are done",
        },
        body: {
          ar: "بيئة المستخدم وبياناته وحجمه مختلفون؛ «يعمل عندي» بداية التحقق لا نهايته.",
          en: "User environment, data, and scale differ; works on my machine starts verification, not ends it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الهندسة تعني وثائق كثيرة وبطئًا",
          en: "Mistake: engineering means heavy documents and slowness",
        },
        body: {
          ar: "الهندسة انضباط بقدر الخطر: مشروع صغير عملية خفيفة، ونظام حرج عملية أثقل. الخفة بلا انضباط فوضى، والثقل بلا سبب بيروقراطية.",
          en: "Engineering is discipline proportional to risk: small project, light process; critical system, heavier process. Lightness without discipline is chaos; weight without reason is bureaucracy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافة مطورين تحل التأخر فورًا",
          en: "Mistake: adding developers fixes delay instantly",
        },
        body: {
          ar: "قانون بروكس: التدريب والتواصل يستهلكان الفريق؛ الحل تقليص النطاق أو إعادة التخطيط لا التكديس.",
          en: "Brooks's Law: training and communication consume the team; the fix is cutting scope or replanning, not piling people.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص فشل مشروع (Exercise: diagnose a project failure)",
          en: "Exercise: diagnose a project failure",
        },
        prompt: {
          ar: "مشروع تطبيق توصيل تأخر ستة أشهر: متطلبات تغيرت أسبوعيًا، لا اختبارات، وتقدير أولي «شهر واحد». صنّف الأسباب: متطلبات/تقدير/جودة/تواصل، واقترح إجراءً لكل سبب.",
          en: "A delivery app project is six months late: requirements changed weekly, no tests, initial estimate one month. Classify causes: requirements/estimation/quality/communication, and propose an action per cause.",
        },
        requirements: {
          ar: [
            "جدول سبب وإجراء مقابل لكل مشكلة مذكورة.",
            "إجراء واحد على الأقل يمنع التكرار لا يعالج العرض فقط.",
          ],
          en: [
            "A cause-action table for each stated problem.",
            "At least one action preventing recurrence, not only treating symptoms.",
          ],
        },
        hint: {
          ar: "اسأل عن كل سبب: هل كان ممكنًا اكتشافه في الأسبوع الأول؟",
          en: "Ask per cause: could it have been detected in week one?",
        },
        solution: {
          language: "python",
          code: 'causes = {\n    "changing requirements": "prioritized backlog + change control",\n    "no tests": "automated tests in CI from week one",\n    "one-month guess": "estimate by analogy + buffer + re-estimate",\n}\nfor cause, action in causes.items():\n    print(f"{cause:24s} -> {action}")',
          explanation: {
            ar: "تشخيص منظم يربط كل سبب بإجراء وقائي.",
            en: "Structured diagnosis tying each cause to a preventive action.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أولويات جودة لمنتجين (Exercise: quality priorities)",
          en: "Exercise: quality priorities for two products",
        },
        prompt: {
          ar: "رتّب خمس خصائص جودة لتطبيق محفظة مالية ولتطبيق ألعاب أطفال، وبرر اختلاف الترتيب في سطرين لكل منتج.",
          en: "Rank five quality attributes for a money wallet app and a kids' games app, justifying the different order in two lines each.",
        },
        requirements: {
          ar: [
            "ترتيب صريح من 1 إلى 5 لكل منتج.",
            "تبرير يربط الخاصية بخطر أو مستخدم.",
          ],
          en: [
            "Explicit 1-to-5 ranking per product.",
            "Justification tying each attribute to a risk or user.",
          ],
        },
        hint: {
          ar: "اسأل: ما أسوأ ما يحدث إن غابت هذه الخاصية؟",
          en: "Ask: what is the worst that happens if this quality is absent?",
        },
        solution: {
          language: "python",
          code: 'wallet = ["security", "reliability", "correctness", "usability", "performance"]\ngames = ["usability", "performance", "reliability", "security", "correctness"]\nfor name, ranking in [("wallet", wallet), ("games", games)]:\n    print(name, " > ".join(ranking))',
          explanation: {
            ar: "نفس الخصائص بترتيب مختلف بحسب الخطر والمستخدم.",
            en: "Same qualities, different order by risk and user.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هندسة البرمجيات بناء منضبط قابل للقياس لمنتج يعيش سنوات.",
      "أغلب فشل المشاريع بشري وتنظيمي: متطلبات وتقدير وتواصل.",
      "العيب المبكر أرخص بكثير من العيب المكتشف في الإنتاج.",
      "الجودة أولويات مقايضة بحسب المنتج لا كمال في كل شيء.",
      "الصيانة والتطور معظم كلفة العمر؛ صمّم لهما من اليوم الأول.",
    ],
    takeawaysEn: [
      "Software engineering is disciplined, measurable building of a product that lives for years.",
      "Most project failure is human and organizational: requirements, estimation, communication.",
      "An early defect is far cheaper than one found in production.",
      "Quality is prioritized trade-offs by product, not perfection in everything.",
      "Maintenance and evolution are most of lifetime cost; design for them from day one.",
    ],
    glossary: [
      {
        term: "هندسة البرمجيات (Software Engineering)",
        definition: {
          ar: "هندسة البرمجيات: تطوير منضبط قابل للقياس للبرمجيات وتشغيلها وصيانتها.",
          en: "Disciplined, quantifiable development, operation, and maintenance of software.",
        },
      },
      {
        term: "أزمة البرمجيات (Software Crisis)",
        definition: {
          ar: "أزمة البرمجيات: تأخر المشاريع وتجاوزها الميزانية في الستينيات وما بعدها.",
          en: "Projects running late and over budget from the 1960s onward.",
        },
      },
      {
        term: "قانون بروكس (Brooks's Law)",
        definition: {
          ar: "قانون بروكس: إضافة أشخاص لمشروع متأخر تزيده تأخرًا.",
          en: "Adding people to a late project makes it later.",
        },
      },
      {
        term: "دين تقني (Technical Debt)",
        definition: {
          ar: "دين تقني: اختصارات اليوم بكلفة صيانة غدًا.",
          en: "Today's shortcuts paid as tomorrow's maintenance cost.",
        },
      },
      {
        term: "قابلية الصيانة (Maintainability)",
        definition: {
          ar: "قابلية الصيانة: سهولة إصلاح النظام وتطويره بكلفة منخفضة.",
          en: "Ease of fixing and evolving a system cheaply.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — software engineering demo: lifetime cost shape\nlifecycle = {"requirements": 8, "design": 12, "coding": 20,\n             "testing": 15, "maintenance & evolution": 45}\nfor phase, share in lifecycle.items():\n    print(f"{phase:26s} {\'#\' * share} {share}%")\nprint("most cost is after launch: engineer for change")',
    quiz: [
      {
        questionAr:
          "فريق سلّم تطبيقًا يعمل، لكن كل تعديل صغير يكسر ثلاث ميزات ولا أحد يجرؤ على لمسه. ما الخاصية الغائبة أساسًا؟",
        questionEn:
          "A team shipped a working app, but every small change breaks three features and nobody dares touch it. Which quality is mainly missing?",
        optionsAr: [
          "قابلية الصيانة (Maintainability)",
          "الكفاءة (Efficiency)",
          "قابلية الاستخدام (Usability)",
          "سرعة الإطلاق الأولى",
        ],
        optionsEn: [
          "Maintainability",
          "Efficiency",
          "Usability",
          "Speed of first launch",
        ],
        answer: 0,
        explanationAr:
          "كسر متسلسل وخوف من التعديل علامتا صيانة ضعيفة وبنية متشابكة.",
        explanationEn:
          "Cascading breakage and fear of change mark poor maintainability and tangled structure.",
      },
      {
        questionAr:
          "مشروع متأخر شهرين فأضاف المدير خمسة مطورين جددًا فتأخر أكثر. أي مبدأ يفسر؟",
        questionEn:
          "A project two months late got five new developers and slipped further. Which principle explains it?",
        optionsAr: [
          "قانون مور (Moore's Law)",
          "قانون بروكس (Brooks's Law)",
          "مبدأ باريتو",
          "قانون كونوي",
        ],
        optionsEn: [
          "Moore's Law",
          "Brooks's Law",
          "Pareto principle",
          "Conway's Law",
        ],
        answer: 1,
        explanationAr:
          "التدريب والتواصل يستهلكان الفريق الأصلي فيتأخر المشروع أكثر.",
        explanationEn:
          "Training and communication consume the original team, delaying the project further.",
      },
      {
        questionAr:
          "عيب في فهم متطلب اكتُشف بعد الإطلاق وكلّف إعادة بناء. الدرس الهندسي؟",
        questionEn:
          "A misunderstood requirement found after launch forced a rebuild. The engineering lesson?",
        optionsAr: [
          "اكتب شيفرة أسرع لتعويض الوقت",
          "أضف مطورين أكثر فورًا",
          "الاكتشاف المبكر في المتطلبات أرخص بكثير من الإصلاح المتأخر",
          "تجنب كتابة أي متطلبات",
        ],
        optionsEn: [
          "Write code faster to compensate",
          "Add more developers immediately",
          "Early discovery in requirements is far cheaper than late repair",
          "Avoid writing any requirements",
        ],
        answer: 2,
        explanationAr:
          "كلفة الإصلاح تتضاعف عبر المراحل؛ الاستثمار المبكر في الفهم يوفر لاحقًا.",
        explanationEn:
          "Fix cost multiplies across phases; early investment in understanding saves later.",
      },
      {
        questionAr: "أي وصف أدق لهندسة البرمجيات؟",
        questionEn:
          "Which description of software engineering is most accurate?",
        optionsAr: [
          "حفظ أوامر لغة برمجة واحدة",
          "كتابة أطول شيفرة ممكنة",
          "استخدام أحدث إطار عمل دائمًا",
          "بناء منضبط قابل للقياس لمنتج بفريق وموعد وجودة وصيانة طويلة",
        ],
        optionsEn: [
          "Memorizing one language's commands",
          "Writing the longest possible code",
          "Always using the newest framework",
          "Disciplined, measurable building of a product with team, deadline, quality, and long maintenance",
        ],
        answer: 3,
        explanationAr:
          "الهندسة عملية ومقايضات وجودة عبر عمر المنتج، لا مجرد كتابة شيفرة.",
        explanationEn:
          "Engineering is process, trade-offs, and quality across the product's life, not merely coding.",
      },
    ],
  },
  {
    slug: "software-development-lifecycle",
    titleAr:
      "دورة حياة تطوير البرمجيات: من الفكرة إلى التقاعد (Software Development Life Cycle)",
    titleEn: "Software development life cycle: from idea to retirement",
    summaryAr:
      "كل منتج برمجي يمر بمراحل: تخطيط ومتطلبات وتصميم وبناء واختبار ونشر وتشغيل وصيانة ثم تقاعد. ستتعلم مخرجات كل مرحلة وبواباتها، وكيف تتداخل المراحل في العمل الحديث، ولماذا تخطي مرحلة لا يلغيها بل يؤجل فاتورتها بفوائد.",
    summaryEn:
      "Every software product passes through phases: planning, requirements, design, construction, testing, deployment, operation, maintenance, and retirement. You will learn each phase's outputs and gates, how phases overlap in modern work, and why skipping a phase does not cancel it but postpones its bill with interest.",
    duration: "55 دقيقة",
    source: "https://www.iso.org/standard/63712.html",
    prerequisitesAr: [
      "الدرس السابق: ما هندسة البرمجيات وخصائص الجودة.",
      "تجربة بناء برنامج صغير من فكرة إلى تشغيل.",
      "لا معرفة سابقة بنماذج العمليات مطلوبة.",
    ],
    prerequisitesEn: [
      "Previous lesson: what software engineering and quality attributes are.",
      "Experience building a small program from idea to running.",
      "No prior process-model knowledge required.",
    ],
    objectivesAr: [
      "تسمية مراحل دورة الحياة ومخرج كل مرحلة الرئيس.",
      "شرح بوابات المراحل ومعايير الخروج منها.",
      "التمييز بين التحقق والمصادقة عبر المراحل.",
      "وصف تداخل المراحل في التطوير الحديث المتكرر.",
      "تخطيط دورة حياة مختصرة لمنتج صغير بمواعيد ومخاطر.",
    ],
    objectivesEn: [
      "Name lifecycle phases and each phase's main output.",
      "Explain phase gates and exit criteria.",
      "Distinguish verification and validation across phases.",
      "Describe phase overlap in modern iterative development.",
      "Plan a mini lifecycle for a small product with dates and risks.",
    ],
    explanationAr: [
      "دورة حياة تطوير البرمجيات (Software Development Life Cycle - SDLC) إطار ينظم العمل من الفكرة إلى تقاعد النظام: تخطيط وجدوى، متطلبات، تصميم، بناء، اختبار، نشر، تشغيل وصيانة. ليست بيروقراطية؛ كل مرحلة تجيب سؤالًا مختلفًا وتمنع أخطاء المرحلة التالية الأغلى. معيار ISO/IEC/IEEE 12207 يوثق هذه العمليات مرجعيًا للصناعة.",
      "لكل مرحلة مخرجات وبوابة خروج (Phase Gate): المتطلبات تخرج بمواصفة معتمدة، والتصميم بمعمارية مراجعة، والبناء بشيفرة مراجعة ومختبرة وحدويًا، والاختبار بتقرير عيوب وحد قبول، والنشر بخطة تراجع (Rollback). البوابة ليست توقيعًا شكليًا؛ هي لحظة سؤال: هل نعرف ما يكفي للانتقال بأمان؟",
      "سؤالان يرافقان كل مرحلة: التحقق (Verification) «هل نبني المنتج صحيحًا؟» أي مطابقة المواصفة، والمصادقة (Validation) «هل نبني المنتج الصحيح؟» أي مطابقة حاجة المستخدم الحقيقية. نظام قد يجتاز كل اختباراته ويفشل في السوق لأنه حل مشكلة لا يعانيها أحد.",
      "في العمل الحديث لا تنتظر المراحل بعضها شهورًا: دورات قصيرة متكررة (Iterations) تمر بكل المراحل بصورة مختصرة كل أسبوعين، فتتكشف الأخطاء مبكرًا ويتعلم الفريق من مستخدمين حقيقيين. لكن المراحل لا تختفي؛ تتقلص وتتكرر. من يقول «نحن Agile فلا متطلبات ولا تصميم» يمارس فوضى باسم رشيق.",
    ],
    explanationEn: [
      "The software development life cycle (SDLC) organizes work from idea to system retirement: planning and feasibility, requirements, design, construction, testing, deployment, operation, and maintenance. It is not bureaucracy; each phase answers a different question and prevents costlier errors later. ISO/IEC/IEEE 12207 documents these processes as an industry reference.",
      "Each phase has outputs and an exit gate: requirements exit with an approved specification, design with a reviewed architecture, construction with reviewed, unit-tested code, testing with a defect report and acceptance threshold, deployment with a rollback plan. A gate is not a formal signature; it asks: do we know enough to move safely?",
      "Two questions accompany every phase: verification, are we building the product right, matching the specification; and validation, are we building the right product, matching the user's real need. A system can pass all its tests and fail in the market because it solved a problem nobody has.",
      "In modern work phases do not wait months for each other: short iterations pass through all phases in miniature every two weeks, exposing errors early and learning from real users. But phases do not vanish; they shrink and repeat. Whoever says we are Agile so no requirements or design practices chaos under an agile name.",
    ],
    sections: [
      {
        title: {
          ar: "المراحل ومخرجاتها وبواباتها (Phases, outputs, gates)",
          en: "Phases, outputs, and gates",
        },
        paragraphs: {
          ar: [
            "التخطيط يجيب: هل المشروع مجدٍ تقنيًا واقتصاديًا؟ المتطلبات: ماذا بالضبط؟ التصميم: كيف بنيويًا؟ البناء: شيفرة تعمل. الاختبار: هل تعمل كما يجب في ظروف واقعية؟ النشر: كيف تصل للمستخدم بأمان وقابلية تراجع؟ التشغيل والصيانة: كيف تبقى حية ومتطورة؟ كل مرحلة بلا مخرج مكتوب مرحلة لم تحدث فعليًا.",
            "أخطر تخطي هو الاختبار والنشر المنضبط: «نشرنا الجمعة مساءً بلا خطة تراجع» قصة حوادث كلاسيكية. البوابات تحمي من حماس اللحظة بقائمة تحقق باردة: اختبارات ناجحة، نسخة احتياطية، مراقبة جاهزة، ومسؤول مناوب معروف.",
          ],
          en: [
            "Planning answers: is the project technically and economically feasible? Requirements: what exactly? Design: how structurally? Construction: working code. Testing: does it work as required in realistic conditions? Deployment: how does it reach users safely with rollback? Operation and maintenance: how does it stay alive and evolving? A phase without a written output effectively never happened.",
            "The most dangerous skips are testing and disciplined deployment: we shipped Friday evening with no rollback plan is a classic incident story. Gates protect against momentary enthusiasm with a cold checklist: passing tests, backups, monitoring ready, and a known on-call owner.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'phases = [\n    ("planning", "feasibility + budget"),\n    ("requirements", "approved specification"),\n    ("design", "reviewed architecture"),\n    ("construction", "reviewed, unit-tested code"),\n    ("testing", "defect report + acceptance"),\n    ("deployment", "release + rollback plan"),\n    ("operation", "monitoring + maintenance"),\n]\nfor i, (phase, output) in enumerate(phases, 1):\n    print(f"{i}. {phase:14s} -> {output}")',
          explanation: {
            ar: "مراحل دورة الحياة ومخرج كل مرحلة.",
            en: "Lifecycle phases and each phase's output.",
          },
          expectedOutput:
            "1. planning       -> feasibility + budget\n2. requirements   -> approved specification\n3. design         -> reviewed architecture\n4. construction   -> reviewed, unit-tested code\n5. testing        -> defect report + acceptance\n6. deployment     -> release + rollback plan\n7. operation      -> monitoring + maintenance",
        },
        table: {
          title: {
            ar: "قرار: أين تستثمر وقت المرحلة؟ (Decision: where to invest phase time?)",
            en: "Decision: where to invest phase time?",
          },
          headers: {
            ar: ["إشارة الخطر", "المرحلة الأحوج", "الإجراء"],
            en: ["Risk signal", "Phase needing investment", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "المستخدمون مختلفون على الحاجة",
                "المتطلبات والمصادقة",
                "مقابلات ونموذج أولي قبل البناء",
              ],
              cellsEn: [
                "Users disagree on the need",
                "Requirements and validation",
                "Interviews and prototype before building",
              ],
            },
            {
              cellsAr: [
                "النظام سيكبر لفرق متعددة",
                "التصميم والمعمارية",
                "حدود وحدات وقرارات موثقة",
              ],
              cellsEn: [
                "System will grow to many teams",
                "Design and architecture",
                "Module boundaries and documented decisions",
              ],
            },
            {
              cellsAr: [
                "أعطال متكررة بعد كل نشر",
                "الاختبار والنشر",
                "أتمتة اختبارات وخطة تراجع ومراقبة",
              ],
              cellsEn: [
                "Repeated failures after each release",
                "Testing and deployment",
                "Automated tests, rollback plan, monitoring",
              ],
            },
            {
              cellsAr: [
                "نظام قديم بلا مالك معروف",
                "التشغيل والتقاعد",
                "جرد ومالك وخطة ترحيل أو إيقاف",
              ],
              cellsEn: [
                "Legacy system with no known owner",
                "Operation and retirement",
                "Inventory, owner, migration or shutdown plan",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تخطي مرحلة يؤجل فاتورتها",
            en: "Warning: skipping a phase postpones its bill",
          },
          body: {
            ar: "لا متطلبات اليوم تعني إعادة بناء غدًا؛ المراحل المخطاة تعود كحوادث وإعادة عمل.",
            en: "No requirements today means a rebuild tomorrow; skipped phases return as incidents and rework.",
          },
        },
      },
      {
        title: {
          ar: "التحقق والمصادقة في كل مرحلة (Verification vs validation)",
          en: "Verification versus validation in every phase",
        },
        paragraphs: {
          ar: [
            "التحقق يقارن المخرج بمواصفته: مراجعة تصميم ضد متطلبات، اختبار شيفرة ضد تصميم. المصادقة تقارن المنتج بحاجة الإنسان: نموذج أولي أمام مستخدمين، إطلاق تجريبي وقياس. تحتاج الاثنين: منتج صحيح البناء لمنتج خاطئ هدر، ومنتج مرغوب مكسور البناء خطر.",
            "أدوات المصادقة المبكرة رخيصة: مقابلات، نماذج ورقية، صفحات هبوط، نسخة MVP ضيقة. كل أسبوع مصادقة مبكرة قد يوفر شهور بناء في اتجاه خاطئ. اسأل دائمًا: ما أرخص تجربة تثبت أننا نبني الشيء الصحيح؟",
          ],
          en: [
            "Verification compares output to its specification: design review against requirements, code testing against design. Validation compares the product to human need: prototype before users, pilot launch and measurement. You need both: a correctly built wrong product is waste; a desired but broken product is danger.",
            "Early validation tools are cheap: interviews, paper prototypes, landing pages, a narrow MVP. Each week of early validation can save months building in the wrong direction. Always ask: what is the cheapest experiment proving we build the right thing?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'checks = [\n    ("verification", "building the product right?", "tests vs spec"),\n    ("validation", "building the right product?", "users vs need"),\n]\nfor name, question, evidence in checks:\n    print(f"{name:14s} {question:32s} evidence: {evidence}")',
          explanation: {
            ar: "سؤالا التحقق والمصادقة ودليل كل منهما.",
            en: "The verification and validation questions and their evidence.",
          },
          expectedOutput:
            "verification   building the product right?      evidence: tests vs spec\nvalidation     building the right product?      evidence: users vs need",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أرخص تجربة مصادقة أولًا",
            en: "Tip: cheapest validation experiment first",
          },
          body: {
            ar: "قبل بناء نظام كامل، اختبر الفرضية الأخطر بنموذج أو نسخة ضيقة أمام مستخدمين حقيقيين.",
            en: "Before building a full system, test the riskiest assumption with a prototype or narrow version before real users.",
          },
        },
      },
      {
        title: {
          ar: "دورات قصيرة وتقاعد النظام (Iterations and retirement)",
          en: "Short iterations and system retirement",
        },
        paragraphs: {
          ar: [
            "الدورة المتكررة (Iteration) تمر بمتطلبات وتصميم وبناء واختبار ونشر بصورة مختصرة لشريحة قيمة واحدة، ثم تتعلم وتكرر. بهذا تتحول المخاطر الكبيرة المتأخرة إلى دروس صغيرة مبكرة. شرطها شريحة عمودية كاملة تعمل من الواجهة لقاعدة البيانات، لا طبقة أفقية لا يراها مستخدم.",
            "نهاية الحياة مرحلة أيضًا: تقاعد النظام (Retirement) يحتاج ترحيل بيانات وإشعار مستخدمين وأرشفة وحذف آمن للبيانات الشخصية. أنظمة «منسية» تعمل بلا صيانة ثغرات أمنية نائمة وكلفة خفية؛ خطط للنهاية كما تخطط للبداية.",
          ],
          en: [
            "An iteration passes through miniature requirements, design, construction, testing, and deployment for one value slice, then learns and repeats. Big late risks become small early lessons. Its condition is a complete vertical slice working from interface to database, not a horizontal layer no user sees.",
            "End of life is a phase too: system retirement needs data migration, user notice, archiving, and secure deletion of personal data. Forgotten systems running unmaintained are sleeping security holes and hidden cost; plan the end as you plan the beginning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'backlog = ["login", "search", "checkout", "reports", "notifications"]\nfor sprint in range(1, 4):\n    slice_ = backlog[(sprint-1)*2:sprint*2]\n    print(f"iteration {sprint}: req -> design -> build -> test -> ship {slice_}")\nprint("each iteration is a full miniature lifecycle")',
          explanation: {
            ar: "كل دورة قصيرة دورة حياة مختصرة كاملة لشريحة قيمة.",
            en: "Each iteration is a full miniature lifecycle for a value slice.",
          },
          expectedOutput:
            "iteration 1: req -> design -> build -> test -> ship ['login', 'search']\niteration 2: req -> design -> build -> test -> ship ['checkout', 'reports']\niteration 3: req -> design -> build -> test -> ship ['notifications']\neach iteration is a full miniature lifecycle",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المراحل تتكرر ولا تختفي",
            en: "Note: phases repeat, they do not vanish",
          },
          body: {
            ar: "Agile يقلص المراحل ويكررها أسبوعيًا؛ إلغاؤها ليس رشاقة بل مخاطرة غير محسوبة.",
            en: "Agile shrinks and repeats phases weekly; abolishing them is not agility but uncalculated risk.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نبدأ بالشيفرة ونفهم لاحقًا",
          en: "Mistake: start coding, understand later",
        },
        body: {
          ar: "الشيفرة أغلى وسيلة لاكتشاف أن المتطلب كان غامضًا؛ افهم أولًا ولو باختصار.",
          en: "Code is the most expensive way to discover a requirement was vague; understand first, even briefly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاختبار مرحلة أخيرة فقط",
          en: "Mistake: testing is only a final phase",
        },
        body: {
          ar: "اختبار متأخر يكتشف عيوبًا متراكمة بلا وقت إصلاح؛ اختبر كل شريحة أثناء بنائها.",
          en: "Late testing finds accumulated defects with no time to fix; test each slice as you build it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: النشر نهاية العمل",
          en: "Mistake: deployment ends the work",
        },
        body: {
          ar: "بعد النشر تبدأ المراقبة والدعم والصيانة والتطور، وهي معظم عمر المنتج وكلفته.",
          en: "After deployment begin monitoring, support, maintenance, and evolution: most of the product's life and cost.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دورة حياة تطبيق مكتبة (Exercise: library app lifecycle)",
          en: "Exercise: lifecycle for a library app",
        },
        prompt: {
          ar: "خطط دورة حياة لتطبيق إعارة كتب جامعي: مخرج واحد وبوابة خروج واحدة لكل مرحلة من السبع.",
          en: "Plan a lifecycle for a university book-lending app: one output and one exit gate per each of the seven phases.",
        },
        requirements: {
          ar: [
            "سبع مراحل بمخرج وبوابة لكل منها.",
            "بوابة نشر تتضمن خطة تراجع صريحة.",
          ],
          en: [
            "Seven phases each with output and gate.",
            "Deployment gate including an explicit rollback plan.",
          ],
        },
        hint: {
          ar: "البوابة سؤال نعم/لا قابل للفحص، لا شعور عام بالجاهزية.",
          en: "A gate is a checkable yes/no question, not a general feeling of readiness.",
        },
        solution: {
          language: "python",
          code: 'plan = {\n    "requirements": ("lending rules spec", "librarian approves"),\n    "design": ("architecture diagram", "review passed"),\n    "construction": ("working slices", "unit tests green"),\n    "testing": ("defect report", "zero critical defects"),\n    "deployment": ("release notes", "rollback rehearsed"),\n}\nfor phase, (output, gate) in plan.items():\n    print(f"{phase:14s} out={output:22s} gate={gate}")',
          explanation: {
            ar: "خطة مراحل بمخرجات وبوابات قابلة للفحص.",
            en: "Phase plan with checkable outputs and gates.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقق أم مصادقة؟ (Exercise: verification or validation?)",
          en: "Exercise: verification or validation?",
        },
        prompt: {
          ar: "صنّف: مراجعة شيفرة ضد مواصفة، تجربة نموذج مع طلاب، اختبار وحدة، قياس رضا بعد إطلاق تجريبي. وبرر كل تصنيف بسطر.",
          en: "Classify: code review against a spec, prototype trial with students, unit test, satisfaction measurement after a pilot. Justify each in one line.",
        },
        requirements: {
          ar: ["تصنيف صحيح للأربعة مع تبرير.", "مثال إضافي من عندك لكل نوع."],
          en: [
            "Correct classification of all four with justification.",
            "One extra example of your own per type.",
          ],
        },
        hint: {
          ar: "اسأل: نقارن بمواصفة أم بحاجة إنسان؟",
          en: "Ask: are we comparing to a specification or to a human need?",
        },
        solution: {
          language: "python",
          code: 'items = [\n    ("code review vs spec", "verification"),\n    ("prototype with students", "validation"),\n    ("unit test", "verification"),\n    ("pilot satisfaction", "validation"),\n]\nfor item, kind in items:\n    print(f"{item:26s} {kind}")',
          explanation: {
            ar: "المقارنة بالمواصفة تحقق، وبحاجة الإنسان مصادقة.",
            en: "Comparison to spec is verification; to human need is validation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دورة الحياة مراحل بمخرجات وبوابات، لا طقوس شكلية.",
      "التحقق: نبني صحيحًا؛ المصادقة: نبني الصحيح.",
      "الدورات القصيرة تكرر المراحل بصورة مختصرة وتكشف الخطر مبكرًا.",
      "النشر بلا تراجع ومراقبة مخاطرة لا شجاعة.",
      "تقاعد النظام مرحلة مخططة بترحيل بيانات وحذف آمن.",
    ],
    takeawaysEn: [
      "The lifecycle is phases with outputs and gates, not formal rituals.",
      "Verification: building right; validation: building the right thing.",
      "Short iterations repeat phases in miniature and expose risk early.",
      "Deployment without rollback and monitoring is risk, not courage.",
      "System retirement is a planned phase with data migration and secure deletion.",
    ],
    glossary: [
      {
        term: "دورة حياة تطوير البرمجيات (SDLC)",
        definition: {
          ar: "دورة حياة تطوير البرمجيات: مراحل المنتج من الفكرة إلى التقاعد.",
          en: "Product phases from idea to retirement.",
        },
      },
      {
        term: "بوابة مرحلة (Phase Gate)",
        definition: {
          ar: "بوابة مرحلة: معيار خروج قابل للفحص قبل الانتقال.",
          en: "Checkable exit criterion before moving on.",
        },
      },
      {
        term: "تحقق (Verification)",
        definition: {
          ar: "تحقق: بناء المنتج مطابقًا للمواصفة.",
          en: "Building the product matching the specification.",
        },
      },
      {
        term: "مصادقة (Validation)",
        definition: {
          ar: "مصادقة: بناء المنتج المطابق لحاجة المستخدم.",
          en: "Building the product matching user need.",
        },
      },
      {
        term: "خطة تراجع (Rollback Plan)",
        definition: {
          ar: "خطة تراجع: عودة آمنة للإصدار السابق عند فشل النشر.",
          en: "Safe return to the previous release if deployment fails.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — SDLC demo: gates as checkable questions\ngates = {"requirements approved": True, "tests green": True,\n         "rollback rehearsed": False, "monitoring ready": True}\nfor gate, ok in gates.items():\n    print(f"{\'PASS\' if ok else \'BLOCK\'}  {gate}")\nprint("ship only when every gate passes")',
    quiz: [
      {
        questionAr:
          "نظام اجتاز كل اختبارات المواصفة لكن المستخدمين لم يستخدموه لأنه لا يحل مشكلتهم. ما الغائب؟",
        questionEn:
          "A system passed all specification tests but users ignored it because it does not solve their problem. What is missing?",
        optionsAr: [
          "التحقق (Verification)",
          "المصادقة (Validation)",
          "اختبار الوحدة",
          "خطة التراجع",
        ],
        optionsEn: [
          "Verification",
          "Validation",
          "Unit testing",
          "Rollback plan",
        ],
        answer: 1,
        explanationAr:
          "بُني صحيحًا لكنه المنتج الخاطئ؛ غابت المصادقة مع حاجة المستخدم.",
        explanationEn:
          "Built right but the wrong product; validation against user need was missing.",
      },
      {
        questionAr: "أي بوابة نشر سليمة؟",
        questionEn: "Which deployment gate is sound?",
        optionsAr: [
          "المدير متحمس اليوم",
          "يوم جمعة مساءً والفريق متعب",
          "لا أحد جرّب التراجع لكنه سهل نظريًا",
          "اختبارات ناجحة وتراجع مُجرَّب ومراقبة جاهزة ومسؤول مناوب",
        ],
        optionsEn: [
          "The manager is enthusiastic today",
          "Friday evening and the team is tired",
          "Nobody tried rollback but it is easy in theory",
          "Passing tests, rehearsed rollback, ready monitoring, on-call owner",
        ],
        answer: 3,
        explanationAr: "بوابة النشر قائمة فحص باردة لا حماس لحظة.",
        explanationEn:
          "A deployment gate is a cold checklist, not momentary enthusiasm.",
      },
      {
        questionAr:
          "فريق Agile يقول لا متطلبات ولا تصميم عندنا. التقييم الهندسي؟",
        questionEn:
          "An Agile team says we have no requirements or design. The engineering assessment?",
        optionsAr: [
          "فوضى باسم رشيق؛ المراحل تتقلص وتتكرر ولا تختفي",
          "رشاقة مثالية",
          "أفضل ممارسة موثقة",
          "ضروري لسرعة السوق",
        ],
        optionsEn: [
          "Chaos under an agile name; phases shrink and repeat, not vanish",
          "Perfect agility",
          "Documented best practice",
          "Necessary for market speed",
        ],
        answer: 0,
        explanationAr: "الدورة القصيرة تمر بكل المراحل بصورة مختصرة؛ إلغاؤها مخاطرة.",
        explanationEn:
          "A short iteration passes through all phases in miniature; abolishing them is risk.",
      },
      {
        questionAr: "مخرج مرحلة المتطلبات السليم؟",
        questionEn: "The sound output of the requirements phase?",
        optionsAr: [
          "شيفرة كاملة تعمل",
          "خادم إنتاج منشور",
          "مواصفة معتمدة قابلة للاختبار بحدود نطاق واضحة",
          "شعار وتسويق إطلاق",
        ],
        optionsEn: [
          "Complete working code",
          "Deployed production server",
          "Approved, testable specification with clear scope boundaries",
          "Launch logo and marketing",
        ],
        answer: 2,
        explanationAr:
          "المتطلبات تجيب ماذا نبني بمواصفة قابلة للاختبار قبل البناء.",
        explanationEn:
          "Requirements answer what to build with a testable specification before construction.",
      },
    ],
  },
  {
    slug: "process-models",
    titleAr:
      "نماذج العمليات: شلال وV وحلزوني ورشيق واختيار النموذج (Process models)",
    titleEn:
      "Process models: waterfall, V-model, spiral, agile, and choosing a model",
    summaryAr:
      "لا نموذج عملية واحد يناسب كل مشروع: متطلبات ثابتة ومنظمة تختلف عن منتج يستكشف سوقًا. ستتعلم الشلال ونموذج V والتكراري والحلزوني وRUP والرشيق، ومعايير اختيار النموذج بحسب الخطر والتغير والتنظيم وحجم الفريق، ونماذج هجينة واقعية.",
    summaryEn:
      "No single process model fits every project: stable regulated requirements differ from a product exploring a market. You will learn waterfall, V-model, iterative, spiral, RUP, and agile, plus criteria for choosing by risk, change, regulation, and team size, and realistic hybrid models.",
    duration: "60 دقيقة",
    source: "https://www.agilealliance.org/agile101/",
    prerequisitesAr: [
      "الدرس السابق: مراحل دورة الحياة وبواباتها.",
      "فهم أن المتطلبات قد تتغير أثناء البناء.",
      "لا خبرة إدارة مشاريع مطلوبة.",
    ],
    prerequisitesEn: [
      "Previous lesson: lifecycle phases and gates.",
      "Understanding that requirements may change during construction.",
      "No project management experience required.",
    ],
    objectivesAr: [
      "وصف الشلال ونموذج V ومتى يناسبان.",
      "شرح التكراري والحلزوني وإدارة الخطر فيهما.",
      "تلخيص قيم Agile وبيانه دون شعارات فارغة.",
      "اختيار نموذج بمعايير: تغير وخطر وتنظيم وفريق.",
      "تصميم نموذج هجين واقعي لمشروع مختلط القيود.",
    ],
    objectivesEn: [
      "Describe waterfall and V-model and when they fit.",
      "Explain iterative and spiral models and their risk handling.",
      "Summarize Agile values and manifesto without empty slogans.",
      "Choose a model by criteria: change, risk, regulation, team.",
      "Design a realistic hybrid model for a mixed-constraint project.",
    ],
    explanationAr: [
      "نموذج العملية (Process Model) ترتيب مراحل دورة الحياة وتكرارها وتفاعلها مع العميل. الشلال (Waterfall) تسلسل صارم: متطلبات كاملة ثم تصميم ثم بناء ثم اختبار ثم تسليم واحد. يناسب متطلبات ثابتة مفهومة وتنظيمًا صارمًا كأنظمة مضمنة أو عقود حكومية محددة، ويفشل حين تتغير الحاجة أو يُكتشف الفهم الخاطئ في النهاية بعد شهور.",
      "نموذج V (V-Model) يربط كل مرحلة بناء بمستوى اختبار مقابل: متطلبات تقابل قبولًا، وتصميم نظام يقابل اختبار نظام، وتصميم وحدات يقابل اختبار وحدة. رسالته: خطط للاختبار أثناء كتابة المتطلب، لا بعد البناء. شائع في الصناعات المنظمة كالطيران والطب والسيارات حيث التتبع والتوثيق إلزاميان.",
      "النماذج التكرارية تبني شرائح عاملة متتالية وتتعلم من كل شريحة. الحلزوني (Spiral) لبوهم يضيف تحليل خطر صريحًا في كل دورة: حدد الخطر الأكبر وابنِ نموذجًا أوليًا لقتله مبكرًا. RUP إطار تكراري بأدوار ومخرجات منضبطة لمشاريع كبيرة. القاسم المشترك: خطر مكتشف مبكرًا أرخص من يقين زائف متأخر.",
      "بيان Agile ‏(2001) قيم: أفراد وتفاعلات فوق عمليات وأدوات، برمجية عاملة فوق توثيق شامل، تعاون عميل فوق تفاوض عقود، استجابة للتغير فوق اتباع خطة. «فوق» لا تعني إلغاء الطرف الثاني. الرشيق يناسب تغيرًا عاليًا وعميلًا متاحًا وفريقًا متمكنًا، ويتعثر مع عقود ثابتة السعر والنطاق أو تنظيم يفرض توثيقًا كاملًا قبل البناء.",
    ],
    explanationEn: [
      "A process model orders lifecycle phases, their repetition, and client interaction. Waterfall is strict sequence: complete requirements, then design, construction, testing, and one delivery. It fits stable understood requirements and strict regulation such as embedded systems or fixed government contracts, and fails when needs change or misunderstanding surfaces at the end after months.",
      "The V-model pairs each construction phase with a corresponding test level: requirements with acceptance, system design with system testing, unit design with unit testing. Its message: plan testing while writing the requirement, not after construction. Common in regulated industries like aviation, medicine, and automotive where traceability and documentation are mandatory.",
      "Iterative models build successive working slices and learn from each. Boehm's spiral adds explicit risk analysis each cycle: identify the biggest risk and prototype to kill it early. RUP is an iterative framework with disciplined roles and artifacts for large projects. Common thread: risk discovered early is cheaper than false certainty late.",
      "The Agile Manifesto (2001) values individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, responding to change over following a plan. Over does not mean abolishing the other side. Agile fits high change, an available customer, and an empowered team, and struggles with fixed-price fixed-scope contracts or regulation demanding full documentation before construction.",
    ],
    sections: [
      {
        title: {
          ar: "الشلال وV: انضباط حين تثبت المتطلبات (Waterfall and V)",
          en: "Waterfall and V: discipline when requirements are stable",
        },
        paragraphs: {
          ar: [
            "قوة الشلال وضوح التخطيط والعقود والتوثيق؛ ضعفه أن العميل يرى المنتج في النهاية، فيكتشف سوء الفهم بأغلى وقت. لذلك لا يصلح لمنتج سوقي يستكشف حاجة، ويصلح لترحيل نظام معروف المواصفة أو برمجية جهاز طبي بمتطلبات مجمدة تنظيميًا.",
            "نموذج V يصلح ثغرة اختبار الشلال المتأخر ذهنيًا: كل متطلب يولد معه اختبار قبوله. حين تكتب «يستجيب البحث خلال ثانيتين عند ألف مستخدم» اكتب فورًا كيف ستقيسه. متطلب بلا اختبار مخطط أمنية لا متطلب.",
          ],
          en: [
            "Waterfall's strength is clear planning, contracts, and documentation; its weakness is the client sees the product at the end, discovering misunderstanding at the costliest time. So it fails for a market product exploring need, and fits migrating a known-specification system or medical device software with regulatorily frozen requirements.",
            "The V-model mentally fixes waterfall's late testing: every requirement is born with its acceptance test. When you write search responds within two seconds at a thousand users, immediately write how you will measure it. A requirement without a planned test is a wish, not a requirement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pairs = [\n    ("requirements", "acceptance test"),\n    ("system design", "system test"),\n    ("unit design", "unit test"),\n    ("coding", "(build)"),\n]\nfor left, right in pairs:\n    print(f"{left:16s} <-> {right}")\nprint("plan the test when you write the requirement")',
          explanation: {
            ar: "أزواج نموذج V بين البناء والاختبار المقابل.",
            en: "V-model pairs between construction and corresponding testing.",
          },
          expectedOutput:
            "requirements     <-> acceptance test\nsystem design    <-> system test\nunit design      <-> unit test\ncoding           <-> (build)\nplan the test when you write the requirement",
        },
        table: {
          title: {
            ar: "قرار: أي نموذج عملية؟ (Decision: which process model?)",
            en: "Decision: which process model?",
          },
          headers: {
            ar: ["السياق", "النموذج الأنسب", "السبب"],
            en: ["Context", "Best-fit model", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق سوقي وحاجة غير مؤكدة",
                "رشيق تكراري",
                "تعلم سريع من مستخدمين وتغير مسموح",
              ],
              cellsEn: [
                "Market app, uncertain need",
                "Agile iterative",
                "Fast learning from users, change allowed",
              ],
            },
            {
              cellsAr: [
                "برمجية جهاز طبي منظمة",
                "نموذج V",
                "تتبع وتوثيق واختبار مقابل كل متطلب",
              ],
              cellsEn: [
                "Regulated medical device software",
                "V-model",
                "Traceability, documentation, test per requirement",
              ],
            },
            {
              cellsAr: [
                "تقنية جديدة غير مجربة بالمشروع",
                "حلزوني",
                "نماذج أولية تقتل الخطر الأكبر مبكرًا",
              ],
              cellsEn: [
                "Unproven new technology",
                "Spiral",
                "Prototypes kill the biggest risk early",
              ],
            },
            {
              cellsAr: [
                "ترحيل نظام معروف المواصفة تمامًا",
                "شلال منضبط",
                "متطلبات ثابتة وخطة وعقد واضحان",
              ],
              cellsEn: [
                "Migrating a fully known system",
                "Disciplined waterfall",
                "Stable requirements, clear plan and contract",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شلال متنكر في دورات",
            en: "Warning: waterfall disguised in sprints",
          },
          body: {
            ar: "دورات بلا منتج عامل يراه عميل وبلا تغير مسموح شلال مقطع، لا رشاقة.",
            en: "Sprints without a working product seen by a customer and without allowed change are sliced waterfall, not agility.",
          },
        },
      },
      {
        title: {
          ar: "الحلزوني: اقتل الخطر الأكبر أولًا (Spiral: kill the biggest risk)",
          en: "Spiral: kill the biggest risk first",
        },
        paragraphs: {
          ar: [
            "كل دورة حلزونية: حدد الأهداف والبدائل، قيّم المخاطر وابنِ نموذجًا أوليًا لأخطرها، طوّر واختبر، ثم خطط للدورة التالية. مشروع بوابة دفع خطره الأكبر تكامل بنكي، فيُبنى نموذج تكامل في الأسبوع الأول لا في الشهر الأخير. الخطر المؤجل لا يختفي؛ يتضخم بصمت.",
            "النموذج الأولي (Prototype) سؤال مجسد لا منتج مصغر: يجيب «هل يستطيع المستخدم إتمام المهمة؟» أو «هل يتحمل النظام الحمل؟» ثم يُرمى أو يُطوّر بقرار صريح. أخطر نموذج أولي يتحول إنتاجًا بالصدفة بلا اختبارات ولا أمن.",
          ],
          en: [
            "Each spiral cycle: determine objectives and alternatives, evaluate risks and prototype the riskiest, develop and test, then plan the next cycle. A payment gateway project's biggest risk is bank integration, so an integration prototype is built in week one, not the last month. Deferred risk does not vanish; it silently grows.",
            "A prototype is an embodied question, not a mini product: it answers can the user complete the task or can the system bear the load, then is discarded or evolved by explicit decision. The most dangerous prototype becomes production by accident without tests or security.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'risks = [("bank integration unknown", 9), ("UI polish", 2),\n         ("load at peak", 7), ("logo design", 1)]\nfor name, severity in sorted(risks, key=lambda r: -r[1]):\n    action = "prototype now" if severity >= 7 else "schedule later"\n    print(f"{name:28s} severity {severity} -> {action}")',
          explanation: {
            ar: "ترتيب المخاطر وبناء نموذج أولي لأخطرها أولًا.",
            en: "Ranking risks and prototyping the riskiest first.",
          },
          expectedOutput:
            "bank integration unknown     severity 9 -> prototype now\nload at peak                 severity 7 -> prototype now\nUI polish                    severity 2 -> schedule later\nlogo design                  severity 1 -> schedule later",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رتب العمل بالخطر لا بالسهولة",
            en: "Tip: order work by risk, not ease",
          },
          body: {
            ar: "ابدأ بما قد يقتل المشروع، لا بما يلمع في العرض التقديمي.",
            en: "Start with what could kill the project, not what shines in the presentation.",
          },
        },
      },
      {
        title: {
          ar: "اختيار النموذج وهجين واقعي (Choosing and hybrid models)",
          en: "Choosing a model and realistic hybrids",
        },
        paragraphs: {
          ar: [
            "معايير الاختيار: معدل تغير المتطلبات، وضوح الحاجة، خطر تقني، تنظيم وتوثيق إلزامي، توفر العميل، حجم الفريق وتوزعه، ونوع العقد. تغير عالٍ وعميل متاح: رشيق. متطلبات مجمدة وتنظيم صارم: V أو شلال منضبط. خطر تقني مجهول: حلزوني بنماذج أولية. لا نموذج يفوز دائمًا؛ السياق يفوز.",
            "الواقع هجين غالبًا: اكتشاف رشيق للواجهة وتجربة المستخدم، وبوابات V لمكونات منظمة كالدفع والبيانات الصحية، ونشر مستمر للباقي. الهجين الجيد صريح الحدود: أي جزء بأي نموذج ولماذا، لا خلط عشوائي يأخذ أسوأ الاثنين.",
          ],
          en: [
            "Selection criteria: requirement change rate, need clarity, technical risk, mandatory regulation and documentation, customer availability, team size and distribution, and contract type. High change and available customer: agile. Frozen requirements and strict regulation: V or disciplined waterfall. Unknown technical risk: spiral with prototypes. No model always wins; context wins.",
            "Reality is usually hybrid: agile discovery for interface and experience, V gates for regulated components like payments and health data, continuous delivery for the rest. A good hybrid has explicit boundaries: which part under which model and why, not random mixing taking the worst of both.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def choose(change, regulated, tech_risk):\n    if regulated and change == "low":\n        return "V-model / disciplined waterfall"\n    if tech_risk == "high":\n        return "spiral with prototypes"\n    if change == "high":\n        return "agile iterations"\n    return "iterative with phase gates"\nprint(choose("high", False, "low"))\nprint(choose("low", True, "low"))\nprint(choose("medium", False, "high"))',
          explanation: {
            ar: "دالة اختيار نموذج بمعايير التغير والتنظيم والخطر.",
            en: "A model-choice function by change, regulation, and risk.",
          },
          expectedOutput:
            "agile iterations\nV-model / disciplined waterfall\nspiral with prototypes",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النموذج وسيلة لا هوية",
            en: "Note: the model is a means, not an identity",
          },
          body: {
            ar: "تعصب لفريق لنموذج واحد في كل سياق علامة خطر؛ المهندس يطابق العملية مع المشكلة.",
            en: "Team fanaticism for one model in every context is a warning sign; the engineer matches process to problem.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Agile يعني بلا خطة ولا وثائق",
          en: "Mistake: Agile means no plan or documents",
        },
        body: {
          ar: "البيان يقدم البرمجية العاملة على التوثيق الشامل، لا يلغي التوثيق النافع ولا التخطيط.",
          en: "The manifesto prefers working software over comprehensive documentation; it does not abolish useful documentation or planning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شلال لأن الإدارة تريد تاريخًا ثابتًا لكل شيء",
          en: "Mistake: waterfall because management wants a fixed date for everything",
        },
        body: {
          ar: "تاريخ ثابت ونطاق ثابت وتغير حتمي ثلاثية مستحيلة؛ أحدها يجب أن يتحرك بوعي.",
          en: "Fixed date, fixed scope, and inevitable change are an impossible trio; one must consciously move.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج أولي يصبح إنتاجًا بالصدفة",
          en: "Mistake: a prototype becomes production by accident",
        },
        body: {
          ar: "النموذج الأولي بلا أمن واختبارات وبنية؛ قرار صريح: يُرمى أو يُعاد بناؤه.",
          en: "A prototype lacks security, tests, and structure; explicit decision: discard or rebuild.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر نموذجًا لثلاثة مشاريع (Exercise: choose models)",
          en: "Exercise: choose a model for three projects",
        },
        prompt: {
          ar: "اختر نموذجًا وبرر: تطبيق توصيل ناشئ، نظام تحكم طائرة، منصة دفع بخطر تكامل بنكي مجهول.",
          en: "Choose and justify a model: a startup delivery app, an aircraft control system, a payment platform with unknown bank integration risk.",
        },
        requirements: {
          ar: [
            "نموذج وسبب لكل مشروع من الثلاثة.",
            "خطر واحد يهدد اختيارك وكيف تعالجه.",
          ],
          en: [
            "A model and reason for each of the three projects.",
            "One risk threatening your choice and how you handle it.",
          ],
        },
        hint: {
          ar: "طابق التغير والتنظيم والخطر التقني قبل تفضيلك الشخصي.",
          en: "Match change, regulation, and technical risk before personal preference.",
        },
        solution: {
          language: "python",
          code: 'choices = {\n    "startup delivery app": "agile - uncertain need, fast learning",\n    "aircraft control": "V-model - regulated, traceable tests",\n    "payment platform": "spiral - prototype bank integration first",\n}\nfor project, model in choices.items():\n    print(f"{project:22s} {model}")',
          explanation: {
            ar: "اختيار نموذج بمعايير السياق لا بالذوق.",
            en: "Model choice by context criteria, not taste.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هجين لمنصة صحية (Exercise: hybrid for a health platform)",
          en: "Exercise: hybrid model for a health platform",
        },
        prompt: {
          ar: "صمم هجينًا لمنصة حجز عيادات: واجهة مرضى، سجلات صحية منظمة، ودفع إلكتروني. حدد نموذج كل جزء وحدوده.",
          en: "Design a hybrid for a clinic booking platform: patient interface, regulated health records, electronic payment. Specify each part's model and boundaries.",
        },
        requirements: {
          ar: [
            "نموذج لكل جزء من الثلاثة مع سبب.",
            "نقطة تكامل وبوابة بين الأجزاء.",
          ],
          en: [
            "A model per each of the three parts with a reason.",
            "An integration point and gate between parts.",
          ],
        },
        hint: {
          ar: "التنظيم يثقل أجزاء البيانات والدفع، والسوق يسرّع الواجهة.",
          en: "Regulation weighs on data and payment parts; the market speeds the interface.",
        },
        solution: {
          language: "python",
          code: 'hybrid = {\n    "patient interface": "agile iterations with user testing",\n    "health records": "V-model gates, traceable requirements",\n    "payment": "spiral prototype of gateway, then strict gates",\n}\nfor part, model in hybrid.items():\n    print(f"{part:20s} {model}")',
          explanation: {
            ar: "هجين صريح الحدود بحسب خطر كل جزء وتنظيمه.",
            en: "Explicit-boundary hybrid by each part's risk and regulation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا نموذج يفوز دائمًا؛ السياق والخطر يقرران.",
      "الشلال وV للمتطلبات الثابتة والتنظيم الصارم.",
      "الحلزوني يقتل الخطر الأكبر بنموذج أولي مبكر.",
      "Agile قيم ومقايضات لا إلغاء للتخطيط والتوثيق.",
      "الهجين الجيد صريح: أي جزء بأي نموذج ولماذا.",
    ],
    takeawaysEn: [
      "No model always wins; context and risk decide.",
      "Waterfall and V suit stable requirements and strict regulation.",
      "Spiral kills the biggest risk with an early prototype.",
      "Agile is values and trade-offs, not abolishing planning and documentation.",
      "A good hybrid is explicit: which part under which model and why.",
    ],
    glossary: [
      {
        term: "نموذج الشلال (Waterfall)",
        definition: {
          ar: "نموذج الشلال: مراحل متسلسلة بتسليم واحد في النهاية.",
          en: "Sequential phases with one delivery at the end.",
        },
      },
      {
        term: "نموذج V (V-Model)",
        definition: {
          ar: "نموذج V: ربط كل مرحلة بناء بمستوى اختبار مقابل.",
          en: "Pairing each construction phase with a test level.",
        },
      },
      {
        term: "النموذج الحلزوني (Spiral Model)",
        definition: {
          ar: "النموذج الحلزوني: دورات تحليل خطر ونماذج أولية متكررة.",
          en: "Cycles of risk analysis and repeated prototypes.",
        },
      },
      {
        term: "نموذج أولي (Prototype)",
        definition: {
          ar: "نموذج أولي: تجسيد سريع لسؤال خطر أو حاجة.",
          en: "Fast embodiment of a risk or need question.",
        },
      },
      {
        term: "بيان Agile (Agile Manifesto)",
        definition: {
          ar: "بيان Agile: قيم التطوير الرشيق الأربع منذ 2001.",
          en: "The four agile values since 2001.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — process models demo: feedback delay cost\nmodels = {"waterfall": "first user feedback at month 12",\n          "iterative": "feedback every 2 weeks",\n          "spiral": "riskiest prototype in week 1"}\nfor name, feedback in models.items():\n    print(f"{name:12s} {feedback}")',
    quiz: [
      {
        questionAr:
          "برمجية جهاز طبي بمتطلبات مجمدة وتدقيق تنظيمي صارم. النموذج الأنسب؟",
        questionEn:
          "Medical device software with frozen requirements and strict regulatory audit. Best-fit model?",
        optionsAr: [
          "رشيق بلا توثيق",
          "برمجة مباشرة بلا عملية",
          "نموذج V بتتبع واختبار مقابل كل متطلب",
          "نموذج أولي يصبح إنتاجًا",
        ],
        optionsEn: [
          "Agile with no documentation",
          "Direct coding with no process",
          "V-model with traceability and a test per requirement",
          "Prototype becoming production",
        ],
        answer: 2,
        explanationAr: "التنظيم والتتبع يفرضان V وبواباته الموثقة.",
        explanationEn:
          "Regulation and traceability demand the V-model and its documented gates.",
      },
      {
        questionAr: "أكبر خطر بالمشروع تكامل بنكي غير مجرب. أول خطوة حلزونية؟",
        questionEn:
          "The project's biggest risk is unproven bank integration. First spiral step?",
        optionsAr: [
          "نموذج أولي للتكامل في الأسبوع الأول لقتل الخطر",
          "تصميم شعار المنصة",
          "كتابة كل الواجهات أولًا",
          "تأجيل التكامل للنهاية",
        ],
        optionsEn: [
          "An integration prototype in week one to kill the risk",
          "Design the platform logo",
          "Write all interfaces first",
          "Postpone integration to the end",
        ],
        answer: 0,
        explanationAr: "الحلزوني يرتب العمل بالخطر الأكبر لا بالسهولة.",
        explanationEn: "Spiral orders work by biggest risk, not ease.",
      },
      {
        questionAr: "«برمجية عاملة فوق توثيق شامل» في بيان Agile تعني؟",
        questionEn:
          "Working software over comprehensive documentation in the Agile Manifesto means?",
        optionsAr: [
          "منع أي وثيقة",
          "التوثيق أهم من العمل",
          "لا حاجة لاختبار",
          "تقديم العامل على الشامل دون إلغاء التوثيق النافع",
        ],
        optionsEn: [
          "Banning all documents",
          "Documentation matters more than working software",
          "No need for testing",
          "Preferring working over comprehensive without abolishing useful documentation",
        ],
        answer: 3,
        explanationAr: "«فوق» أولوية لا إلغاء للطرف الثاني.",
        explanationEn: "Over is priority, not abolition of the other side.",
      },
      {
        questionAr:
          "فريق يعمل دورات أسبوعين بلا منتج يراه عميل وبلا تغير مسموح. هذا؟",
        questionEn:
          "A team runs two-week sprints with no product a customer sees and no change allowed. This is?",
        optionsAr: [
          "رشاقة مثالية",
          "شلال مقطع متنكر في دورات",
          "نموذج حلزوني",
          "نموذج V",
        ],
        optionsEn: [
          "Perfect agility",
          "Sliced waterfall disguised in sprints",
          "Spiral model",
          "V-model",
        ],
        answer: 1,
        explanationAr: "بلا تغذية راجعة وتغير، الدورات شكل بلا جوهر رشيق.",
        explanationEn:
          "Without feedback and change, sprints are form without agile substance.",
      },
    ],
  },
];
