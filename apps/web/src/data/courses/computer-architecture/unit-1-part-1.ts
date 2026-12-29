import type { CourseLesson } from "@/data/course-types";

export const archUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-computer-architecture",
    titleAr:
      "ما معمارية الحاسوب؟ من البت إلى المعالج (What is Computer Architecture?)",
    titleEn: "What Is Computer Architecture? From Bit to Processor",
    summaryAr:
      "مدخل المجال من الصفر: معمارية الحاسوب هي تصميم ما يراه المبرمج من العتاد وكيف يُبنى ليكون سريعًا وموفرًا للطاقة. ستتعرف على طبقات النظام من الترانزستور إلى التطبيق، وأدواتك في الكورس، وتصنع أول نجاح: محاكاة سجلّ معالج يجمع عددين.",
    summaryEn:
      "The field from zero: computer architecture is designing what the programmer sees of the hardware and how it is built to be fast and energy-efficient. You will meet the system layers from transistor to application, your course tools, and score a first success: simulating a processor register adding two numbers.",
    duration: "80 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: [
      "لا خلفية مطلوبة إطلاقًا؛ فضول كيف يعمل الهاتف من الداخل يكفي.",
      "حاسوب أو هاتف لتشغيل أمثلة Python القصيرة في المتصفح أو محرر.",
    ],
    prerequisitesEn: [
      "No background at all; curiosity about how a phone works inside is enough.",
      "A computer or phone to run the short Python examples in a browser or editor.",
    ],
    objectivesAr: [
      "تعريف معمارية الحاسوب والتمييز بينها وبين التنظيم والتنفيذ.",
      "رسم طبقات النظام من الترانزستور إلى التطبيق.",
      "شرح دور المعالج والذاكرة والإدخال/الإخراج.",
      "تجهيز أدوات الكورس: Python ومحرر وطرفية.",
      "محاكاة سجلّ وجمع عددين وقراءة النتيجة.",
    ],
    objectivesEn: [
      "Define computer architecture and distinguish it from organization and implementation.",
      "Draw the system layers from transistor to application.",
      "Explain the roles of processor, memory, and input/output.",
      "Set up the course tools: Python, an editor, and a terminal.",
      "Simulate a register, add two numbers, and read the result.",
    ],
    explanationAr: [
      "معمارية الحاسوب (Computer Architecture) تجيب عن سؤالين: ما الواجهة التي يراها البرنامج (التعليمات والسجلات والذاكرة)؟ وكيف تُبنى هذه الواجهة بسرعة وكفاءة؟ السؤال الأول يسمى معمارية مجموعة التعليمات (Instruction Set Architecture, ISA)، والثاني التنظيم (Organization)، أما الدوائر والشرائح فهي التنفيذ (Implementation).",
      "كل حاسوب مهما صغُر فيه ثلاثة أبطال: المعالج (Processor/CPU) ينفذ التعليمات ويحسب، والذاكرة (Memory) تحفظ البرامج والبيانات، والإدخال/الإخراج (Input/Output) يصل العالم الخارجي: شاشة ولوحة مفاتيح وشبكة. بينهم مسارات تنقل البيانات تسمى الناقلات (Buses).",
      "طبقات النظام تجريد فوق تجريد: ترانزستورات تصنع بوابات منطقية، وبوابات تصنع دوائر جمع وسجلات، وسجلات ووحدة حساب تصنع معالجًا، ونظام تشغيل يديره، ولغات برمجة تخاطبه، وتطبيقات تخدمك. هذا الكورس يصعد الطبقات من الأسفل حتى تصمم حاسوبًا مصغرًا كاملًا في المشروع الختامي.",
    ],
    explanationEn: [
      "Computer architecture answers two questions: what interface does the program see (instructions, registers, memory), and how is that interface built fast and efficiently? The first is the instruction set architecture (ISA), the second is organization, and the circuits and chips are the implementation.",
      "Every computer, however small, has three heroes: the processor (CPU) executes instructions and computes, memory holds programs and data, and input/output connects the outside world: screen, keyboard, network. Buses carry data between them.",
      "System layers are abstraction upon abstraction: transistors make logic gates, gates make adders and registers, registers and an arithmetic unit make a processor, an operating system manages it, programming languages address it, and applications serve you. This course climbs the layers from the bottom until you design a complete miniature computer in the capstone.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما معمارية الحاسوب؟",
          en: "From zero 1: what is computer architecture?",
        },
        paragraphs: {
          ar: [
            "معمارية الحاسوب هي فن تصميم داخل الحاسوب: كيف تُمثَّل الأعداد والنصوص ببتات (Bits: أصغر وحدة معلومات، 0 أو 1)، وكيف تجمع الدوائر وتقرر وتتذكر، وكيف ينفذ المعالج تعليمات البرامج مليارات المرات في الثانية. من يفهمها يكتب برامج أسرع ويشخص بطء الأنظمة ويختار العتاد بوعي.",
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفَّذ أمامك قبل الانتقال لما بعدها. إذا مرّ مصطلح دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "Computer architecture is designing the inside of a computer: how numbers and text are represented in bits (the smallest unit of information, 0 or 1), how circuits add, decide, and remember, and how the processor executes program instructions billions of times per second.",
            "This course is built for absolute beginners: every new term is explained simply at first use with its English name, and each step is done in front of you before moving on.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز أدواتك خطوة بخطوة",
          en: "From zero 2: set up your tools step by step",
        },
        paragraphs: {
          ar: [
            "أدواتنا خفيفة ومجانية: لغة Python لمحاكاة الدوائر والمعالج (نثبّتها من python.org أو نستخدم محررًا في المتصفح)، ومحرر نصوص مثل VS Code من code.visualstudio.com لكتابة الأمثلة، وطرفية (Terminal: نافذة كتابة الأوامر النصية) لتشغيلها بأمر python اسم_الملف.py.",
            "أنشئ مجلدًا اسمه architecture-exercises وافتحه في المحرر من أول يوم، واحفظ كل مثال في ملف مرقم. لا عتاد خاص ولا شرائح مطلوبة: المحاكاة البرمجية ترينا ما يحدث داخل الشريحة خطوة خطوة، وهي طريقة الجامعات نفسها قبل المختبرات الفيزيائية.",
          ],
          en: [
            "Our tools are light and free: Python to simulate circuits and the processor (from python.org or a browser editor), a text editor such as VS Code from code.visualstudio.com, and a terminal (the window where you type text commands) to run files with python filename.py.",
            "Create a folder named architecture-exercises and open it in the editor from day one. No special hardware is needed: software simulation shows what happens inside the chip step by step, the same approach universities use before physical labs.",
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
            "أول نجاحك في المثال التالي مباشرة: ستحاكي سجلًّا (Register: خلية ذاكرة صغيرة داخل المعالج تحفظ عددًا واحدًا) وتجمع عددين كما يفعل المعالج الحقيقي، وترى النتيجة مطبوعة. لا تنتقل قبل تشغيله بنفسك وتغيير العددين.",
            "النجاح الصغير الأول وقود الاستمرار: كل درس بعده يبني قطعة واحدة جديدة فوق ما شغّلته بيدك، حتى يكتمل الحاسوب المصغر في النهاية.",
          ],
          en: [
            "Your first success is the very next example: you will simulate a register (a small memory cell inside the processor holding one number) and add two numbers as a real processor does. Do not move on before running it yourself and changing the numbers.",
            "The first small success fuels everything after: each lesson adds one new piece on top of what you ran with your own hands, until the miniature computer is complete.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب الذي يتبعه الكورس: تمثيل البيانات بالبتات والأعداد السالبة والعشرية، ثم البوابات والدوائر والسجلات، ثم المعالج وتعليماته ولغة التجميع وخط الأنابيب والأداء، ثم الذاكرة المخبئية والافتراضية وتعدد الأنوية ووحدات الرسوم، وأخيرًا الطاقة والأمن ومشروع تصميم حاسوب مصغر. كل مرحلة تحتاج ما قبلها فقط.",
          ],
          en: [
            "The course order: data representation in bits, negative and floating numbers, then gates, circuits, and registers, then the processor, its instructions, assembly, pipelining, and performance, then cache and virtual memory, multicore and GPUs, and finally power, security, and a miniature-computer design project. Each stage needs only what came before.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) تعليق يشرح الهدف ولا ينفَّذ. (2) السجل a يحفظ العدد 7؛ علامة = تعني «احفظ القيمة في الاسم». (3) السجل b يحفظ العدد 5. (4) وحدة الحساب تجمع السجلين وتحفظ الناتج في result. (5) اطبع كلمة result ثم القيمة؛ هذه مخرجاتك للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A comment explaining the goal; it does not run. (2) Register a holds 7; = means store the value under the name. (3) Register b holds 5. (4) The arithmetic unit adds the registers and stores the sum in result. (5) Print the word result then the value; this is your checkable output.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Simulate one processor register adding two numbers\nregister_a = 7\nregister_b = 5\nresult = register_a + register_b\nprint("result:", result)',
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "result: 12",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "الطبقات من الترانزستور إلى التطبيق",
          en: "Layers from transistor to application",
        },
        paragraphs: {
          ar: [
            "الترانزستور (Transistor) مفتاح كهربائي صغير يفتح ويغلق مليارات المرات في الثانية، ومنه تُبنى البوابات المنطقية (Logic Gates) التي تقرر 0 و1. البوابات تصنع الجامعات والسجلات، وهي تصنع المعالج، وفوقه نظام التشغيل ثم لغات البرمجة ثم التطبيق الذي تلمسه.",
            "قوة التجريد أن كل طبقة تخفي تفاصيل ما تحتها: المبرمج يكتب جمعًا دون معرفة الترانزستورات، ومصمم المعالج يبني جمعًا دون معرفة التطبيق. لكن من يفهم الطبقتين معًا يفسر لماذا برنامج أسرع من آخر بعشر مرات على نفس الجهاز.",
          ],
          en: [
            "A transistor is a tiny electric switch opening and closing billions of times per second; logic gates built from it decide 0 and 1. Gates make adders and registers, those make the processor, and above it sit the operating system, programming languages, and the application you touch.",
            "Abstraction means each layer hides the details below: the programmer writes an addition without knowing transistors, and the processor designer builds addition without knowing the application. Whoever understands both explains why one program is ten times faster than another on the same machine.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'layers = ["transistors", "gates", "processor", "operating system", "application"]\nfor i, layer in enumerate(layers, 1):\n    print(i, layer)',
          explanation: {
            ar: "الطبقات الخمس مرتبة من الأسفل إلى الأعلى.",
            en: "The five layers ordered bottom to top.",
          },
          expectedOutput:
            "1 transistors\n2 gates\n3 processor\n4 operating system\n5 application",
        },
      },
      {
        title: {
          ar: "المعالج والذاكرة والإدخال/الإخراج",
          en: "Processor, memory, and input/output",
        },
        paragraphs: {
          ar: [
            "المعالج ينفذ دورة لا تتوقف: يجلب تعليمة من الذاكرة، يفك معناها، ينفذها، ثم التالية. الذاكرة الرئيسية (RAM) سريعة لكنها تنسى عند انقطاع الطاقة، والتخزين (Storage) كالأقراص أبطأ لكنه يحتفظ بالبيانات. أجهزة الإدخال/الإخراج أبطأ منهما بكثير، وهذا التفاوت في السرعات هو مشكلة المعمارية المركزية.",
            "لهذا توجد ذاكرات مخبئية (Caches) صغيرة وسريعة قرب المعالج، وسجلات أسرع منها داخل قلبه. كل درس لاحق تقريبًا يعالج وجهًا من فجوة السرعة بين معالج سريع وذاكرة وعالم أبطأ.",
          ],
          en: [
            "The processor loops forever: fetch an instruction from memory, decode its meaning, execute it, then the next. Main memory (RAM) is fast but forgets without power; storage such as disks is slower but persistent. Input/output devices are far slower still, and this speed mismatch is the central problem of architecture.",
            "That is why small fast caches sit near the processor and even faster registers sit in its heart. Almost every later lesson treats one face of the speed gap between a fast processor and a slower memory and world.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'speeds_ns = {"register": 0.3, "cache": 1, "ram": 80, "ssd": 100000}\nfor name, ns in speeds_ns.items():\n    print(name, ns, "ns")',
          explanation: {
            ar: "أزمنة وصول تقريبية بالنانوثانية تُظهر فجوة السرعات.",
            en: "Approximate access times in nanoseconds showing the speed gap.",
          },
          expectedOutput:
            "register 0.3 ns\ncache 1 ns\nram 80 ns\nssd 100000 ns",
        },
        table: {
          title: {
            ar: "قرار: أي طبقة تدرس لهدفك؟",
            en: "Decision: which layer for your goal?",
          },
          headers: {
            ar: ["هدفك", "ركّز على", "لماذا"],
            en: ["Your goal", "Focus on", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "برامج أسرع",
                "الذاكرة المخبئية والأداء",
                "معظم البطء من انتظار البيانات",
              ],
              cellsEn: [
                "Faster programs",
                "Cache and performance",
                "Most slowness is waiting for data",
              ],
            },
            {
              cellsAr: [
                "أنظمة مدمجة",
                "التعليمات والإدخال/الإخراج",
                "تتحكم في العتاد مباشرة",
              ],
              cellsEn: [
                "Embedded systems",
                "Instructions and I/O",
                "You control hardware directly",
              ],
            },
            {
              cellsAr: [
                "أمن الأنظمة",
                "الذاكرة الافتراضية والامتيازات",
                "الحدود بين البرامج تحميها",
              ],
              cellsEn: [
                "Systems security",
                "Virtual memory and privilege",
                "Boundaries between programs protect them",
              ],
            },
            {
              cellsAr: [
                "تصميم شرائح",
                "الدوائر والسجلات وخط الأنابيب",
                "تبني المعالج نفسه",
              ],
              cellsEn: [
                "Chip design",
                "Circuits, registers, pipelining",
                "You build the processor itself",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "لماذا يهمك هذا كمطور؟",
          en: "Why this matters to you as a developer",
        },
        paragraphs: {
          ar: [
            "برنامج يلمس الذاكرة بنمط متسلسل قد يكون أسرع عشر مرات من برنامج يلمسها عشوائيًا، لأن الذاكرة المخبئية تكافئ القرب والتسلسل. وفهم خط الأنابيب يفسر كلفة التفرعات، وفهم التمثيل الثنائي يفسر أخطاء الأعداد العشرية والتجاوز. المعمارية ليست ترفًا نظريًا بل أداة تشخيص يومية.",
            "مهنيًا، المجال يفتح أبواب الأنظمة المدمجة وتصميم الشرائح وتحسين الأداء والحوسبة عالية الأداء وأمن العتاد. وجامعيًا هو مقرر أساسي في كل مناهج علوم وهندسة الحاسوب، وهذا الكورس يغطي خريطته كاملة بعمق تأسيسي متين.",
          ],
          en: [
            "A program touching memory sequentially can be ten times faster than one touching it randomly, because the cache rewards locality. Understanding pipelining explains branch costs, and binary representation explains decimal and overflow bugs. Architecture is not theoretical luxury but a daily diagnostic tool.",
            "Professionally it opens embedded systems, chip design, performance engineering, high-performance computing, and hardware security. Academically it is a core course in every computer science and engineering curriculum, and this course covers its full map at solid foundational depth.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sequential = sum(range(100000))\nprint("sum 0..99999 =", sequential)',
          explanation: {
            ar: "جمع متسلسل بسيط؛ لاحقًا نقيس لماذا نمط اللمس يغير السرعة.",
            en: "A simple sequential sum; later we measure why access pattern changes speed.",
          },
          expectedOutput: "sum 0..99999 = 4999950000",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المعمارية ليست ماركة المعالج",
            en: "Note: architecture is not a processor brand",
          },
          body: {
            ar: "«معمارية» قد تعني ISA مثل x86 وARM وRISC-V، وقد تعني علم التصميم كله. في هذا الكورس ندرس العلم، ونستخدم RISC-V مثالًا لأنه مفتوح وبسيط.",
            en: '"Architecture" can mean an ISA such as x86, ARM, or RISC-V, or the whole design science. Here we study the science, using RISC-V as the example because it is open and simple.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحاسوب يساوي المعالج",
          en: "Pitfall: the computer is the processor",
        },
        body: {
          ar: "المعالج بلا ذاكرة وإدخال/إخراج لا يفعل شيئًا؛ النظام كله هو الحاسوب.",
          en: "A processor without memory and I/O does nothing; the whole system is the computer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: السرعة تعني ترددًا أعلى فقط",
          en: "Pitfall: speed means higher clock only",
        },
        body: {
          ar: "الأداء = تعليمات × دورات لكل تعليمة × زمن الدورة؛ إهمال أي عامل يضلل المقارنة.",
          en: "Performance = instructions × cycles per instruction × cycle time; ignoring any factor misleads comparisons.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البرنامج يعمل «في المعالج» كله",
          en: "Pitfall: the program lives entirely in the processor",
        },
        body: {
          ar: "البرنامج يسكن الذاكرة ويُجلب تعليمة تعليمة؛ فهم ذلك أساس كل شيء لاحق.",
          en: "The program lives in memory and is fetched instruction by instruction; this underlies everything later.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سجلان وعملية",
          en: "Exercise 1: two registers and an operation",
        },
        prompt: {
          ar: "حاكِ سجلين قيمتاهما 12 و4، واحسب الفرق والضرب واطبعهما.",
          en: "Simulate two registers holding 12 and 4; compute and print difference and product.",
        },
        requirements: {
          ar: [
            "استخدم اسمين واضحين للسجلين.",
            "اطبع كل نتيجة في سطر مع وصفها.",
          ],
          en: [
            "Use clear register names.",
            "Print each result on its own labeled line.",
          ],
        },
        solution: {
          language: "python",
          code: 'a, b = 12, 4\nprint("difference:", a - b)\nprint("product:", a * b)',
          explanation: {
            ar: "عمليتان على نفس السجلين كما تفعل وحدة الحساب.",
            en: "Two operations on the same registers, as the arithmetic unit does.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خريطة جهازك",
          en: "Exercise 2: map your device",
        },
        prompt: {
          ar: "اكتب قائمة بمكونات هاتفك أو حاسوبك مصنفة: معالج وذاكرة وتخزين وإدخال/إخراج، واطبعها.",
          en: "List your phone or computer components classified as processor, memory, storage, and I/O, and print them.",
        },
        requirements: {
          ar: ["مكونان على الأقل في كل صنف.", "اطبع الصنف ثم مكوناته."],
          en: [
            "At least two components per class.",
            "Print the class then its components.",
          ],
        },
        solution: {
          language: "python",
          code: 'device = {"processor": ["CPU", "GPU"], "memory": ["RAM", "cache"], "storage": ["SSD"], "io": ["screen", "keyboard"]}\nfor kind, parts in device.items():\n    print(kind, "->", ", ".join(parts))',
          explanation: {
            ar: "قاموس يصنف المكونات؛ عدّله بمكونات جهازك الحقيقي.",
            en: "A dictionary classifying components; edit it with your real device.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعمارية واجهة البرنامج (ISA) وطريقة بنائها السريعة معًا.",
      "المعالج والذاكرة والإدخال/الإخراج أبطال كل حاسوب.",
      "الطبقات تجريد فوق تجريد من الترانزستور إلى التطبيق.",
      "فجوة السرعة بين المعالج والذاكرة مشكلة المجال المركزية.",
    ],
    takeawaysEn: [
      "Architecture is the program interface (ISA) plus how it is built fast.",
      "Processor, memory, and I/O are every computer's heroes.",
      "Layers are abstraction upon abstraction, transistor to application.",
      "The processor-memory speed gap is the field's central problem.",
    ],
    glossary: [
      {
        term: "Computer Architecture",
        termAr: "معمارية الحاسوب",
        definition: {
          ar: "تصميم واجهة العتاد للبرامج وبنائها بكفاءة.",
          en: "Designing the hardware interface for programs and building it efficiently.",
        },
      },
      {
        term: "ISA",
        termAr: "معمارية مجموعة التعليمات",
        definition: {
          ar: "التعليمات والسجلات والذاكرة كما يراها البرنامج.",
          en: "Instructions, registers, and memory as the program sees them.",
        },
      },
      {
        term: "Register",
        termAr: "سجلّ",
        definition: {
          ar: "خلية ذاكرة صغيرة سريعة داخل المعالج.",
          en: "A small fast memory cell inside the processor.",
        },
      },
      {
        term: "Cache",
        termAr: "ذاكرة مخبئية",
        definition: {
          ar: "ذاكرة صغيرة سريعة قرب المعالج تخفي بطء الذاكرة الرئيسية.",
          en: "Small fast memory near the processor hiding main-memory slowness.",
        },
      },
      {
        term: "Abstraction",
        termAr: "تجريد",
        definition: {
          ar: "إخفاء التفاصيل خلف واجهة واضحة.",
          en: "Hiding detail behind a clear interface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Simulate one processor register adding two numbers\nregister_a = 7\nregister_b = 5\nresult = register_a + register_b\nprint("result:", result)',
    quiz: [
      {
        questionAr:
          "برنامج يعمل على معالجين مختلفين دون إعادة ترجمة لأنهما يشتركان في ماذا؟",
        questionEn:
          "A program runs unmodified on two different processors because they share what?",
        optionsAr: [
          "نفس معمارية مجموعة التعليمات ISA",
          "نفس عدد الترانزستورات",
          "نفس التردد",
          "نفس الشركة المصنعة",
        ],
        optionsEn: [
          "The same ISA",
          "The same transistor count",
          "The same clock rate",
          "The same manufacturer",
        ],
        answer: 0,
        explanationAr: "البرنامج يرى ISA فقط؛ التنفيذ الداخلي قد يختلف تمامًا.",
        explanationEn:
          "The program sees only the ISA; the internal implementation may differ completely.",
      },
      {
        questionAr: "أي مكوّن يفقد بياناته عند انقطاع الطاقة؟",
        questionEn: "Which component loses its data when power is cut?",
        optionsAr: [
          "قرص SSD",
          "الذاكرة الرئيسية RAM",
          "الذاكرة المخبئية وحدها دون RAM",
          "الشاشة",
        ],
        optionsEn: [
          "The SSD",
          "Main memory (RAM)",
          "The cache alone, not RAM",
          "The screen",
        ],
        answer: 1,
        explanationAr: "RAM متطايرة؛ التخزين يحتفظ بالبيانات دون طاقة.",
        explanationEn: "RAM is volatile; storage keeps data without power.",
      },
      {
        questionAr: "لماذا توجد ذاكرة مخبئية قرب المعالج؟",
        questionEn: "Why is there a cache near the processor?",
        optionsAr: [
          "لزيادة حجم التخزين",
          "لتشغيل الشاشة",
          "لأن الذاكرة الرئيسية أبطأ بكثير من المعالج",
          "لتبريد المعالج",
        ],
        optionsEn: [
          "To increase storage size",
          "To drive the screen",
          "Because main memory is far slower than the processor",
          "To cool the processor",
        ],
        answer: 2,
        explanationAr:
          "المخبئية تسد فجوة السرعة بإبقاء البيانات القريبة زمنيًا ومكانيًا قريبة فعليًا.",
        explanationEn:
          "The cache bridges the speed gap by keeping temporally and spatially near data physically near.",
      },
      {
        questionAr: "أي ترتيب طبقات صحيح من الأسفل إلى الأعلى؟",
        questionEn: "Which layer order is correct bottom to top?",
        optionsAr: [
          "تطبيق، معالج، بوابة، ترانزستور",
          "نظام تشغيل، ترانزستور، تطبيق، بوابة",
          "بوابة، تطبيق، معالج، ترانزستور",
          "ترانزستور، بوابة، معالج، نظام تشغيل، تطبيق",
        ],
        optionsEn: [
          "Application, processor, gate, transistor",
          "Operating system, transistor, application, gate",
          "Gate, application, processor, transistor",
          "Transistor, gate, processor, operating system, application",
        ],
        answer: 3,
        explanationAr: "كل طبقة تُبنى مما تحتها وتخدم ما فوقها.",
        explanationEn: "Each layer is built from below and serves above.",
      },
    ],
  },
  {
    slug: "bits-bytes-number-systems",
    titleAr: "البتات والبايتات وأنظمة الأعداد (Bits, Bytes & Number Systems)",
    titleEn: "Bits, Bytes, and Number Systems",
    summaryAr:
      "كل شيء في الحاسوب بتات: أعداد ونصوص وصور وتعليمات. ستتقن الثنائي والست عشري والتحويل بينهما وبين العشري، ووحدات الحجم من البايت إلى التيرابايت، بتمارين تحويل فورية.",
    summaryEn:
      "Everything in a computer is bits: numbers, text, images, instructions. You will master binary and hexadecimal, convert among them and decimal, and use size units from byte to terabyte with instant conversion practice.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: [
      "الدرس السابق: فكرة البت والسجل.",
      "جمع وضرب أعداد صحيحة بسيطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: the bit and register idea.",
      "Simple integer addition and multiplication.",
    ],
    objectivesAr: [
      "شرح البت والبايت وعدد القيم الممكنة.",
      "التحويل بين العشري والثنائي والست عشري.",
      "قراءة أوزان المواضع في أي نظام عدّ.",
      "استخدام وحدات الحجم KiB وMiB وGiB بدقة.",
      "تمثيل لون وعنوان ذاكرة بالست عشري.",
    ],
    objectivesEn: [
      "Explain bit and byte and count possible values.",
      "Convert among decimal, binary, and hexadecimal.",
      "Read positional weights in any number system.",
      "Use KiB, MiB, GiB size units precisely.",
      "Represent a color and a memory address in hex.",
    ],
    explanationAr: [
      "البت (Bit) أصغر وحدة: 0 أو 1، لأن الترانزستور مفتاح له حالتان. البايت (Byte) ثمانية بتات ويمثل 256 قيمة (2^8)، وهو وحدة الذاكرة الأساسية: كل عنوان يشير إلى بايت. كلمة (Word) المعالج غالبًا 32 أو 64 بتًا.",
      "نظام العدّ الموضعي: قيمة الرقم = الرقم × وزن موضعه. في العشري الأوزان 1،10،100؛ في الثنائي (Binary) 1،2،4،8؛ فالعدد 1011 ثنائيًا = 8+0+2+1 = 11. الست عشري (Hexadecimal) أساسه 16 وأرقامه 0-9 ثم A-F، وكل رقم ست عشري يساوي 4 بتات بالضبط، لذا هو اختصار مقروء للثنائي.",
      "وحدات الحجم: الكيلوبايت في عالم الذاكرة 1024 بايت (KiB) لأن 2^10=1024، والميغا 1024 كيلو، والغيغا 1024 ميغا. الخلط بين 1000 و1024 سبب فرق حجم القرص المعلن عن الظاهر في نظام التشغيل.",
    ],
    explanationEn: [
      "A bit is the smallest unit: 0 or 1, because a transistor is a two-state switch. A byte is eight bits representing 256 values (2^8) and is the basic memory unit: each address points to a byte. A processor word is usually 32 or 64 bits.",
      "Positional numbering: a digit's value is digit × position weight. Decimal weights are 1,10,100; binary weights 1,2,4,8; so 1011 binary = 8+0+2+1 = 11. Hexadecimal is base 16 with digits 0-9 then A-F, and each hex digit equals exactly 4 bits, making it a readable shorthand for binary.",
      "Size units: in memory, a kibibyte is 1024 bytes (2^10), a mebibyte 1024 kibibytes, a gibibyte 1024 mebibytes. Confusing 1000 with 1024 explains why a disk's advertised size differs from what the OS shows.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) العدد العشري 11. (2) bin تطبع تمثيله الثنائي مع بادئة 0b. (3) hex تطبع تمثيله الست عشري مع بادئة 0x. (4) البادئتان 0b و0x تخبران Python بنظام العدّ؛ القيمتان متساويتان.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) The decimal number 11. (2) bin prints its binary form with prefix 0b. (3) hex prints its hexadecimal form with prefix 0x. (4) Prefixes 0b and 0x tell Python the base; both values are equal.",
          ],
        },
        code: {
          language: "python",
          snippet: "n = 11\nprint(bin(n))\nprint(hex(n))\nprint(0b1011, 0xB)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "0b1011\n0xb\n11 11",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "أوزان المواضع والتحويل اليدوي",
          en: "Positional weights and manual conversion",
        },
        paragraphs: {
          ar: [
            "للتحويل من عشري إلى ثنائي اقسم على 2 مرارًا واجمع البواقي من الأسفل للأعلى، أو اطرح أكبر قوة للاثنين تباعًا. وللعكس اضرب كل بت في وزنه واجمع. إتقان القوى حتى 2^10=1024 عن ظهر قلب يسرّع كل دروس الكورس.",
            "الست عشري يجمع البتات أربعًا أربعًا من اليمين: 1011 1111 = BF. لهذا ترى العناوين والألوان والبيانات الخام بالست عشري: قصير، وحدوده تطابق حدود البايتات.",
          ],
          en: [
            "To convert decimal to binary, divide by 2 repeatedly collecting remainders bottom-up, or subtract the largest power of two successively. Reverse by multiplying each bit by its weight and summing. Knowing powers up to 2^10=1024 by heart speeds up the whole course.",
            "Hex groups bits in fours from the right: 1011 1111 = BF. That is why addresses, colors, and raw data appear in hex: short, with boundaries matching bytes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for n in [5, 13, 42, 255]:\n    print(n, bin(n)[2:], hex(n)[2:].upper())",
          explanation: {
            ar: "أربعة أعداد بتمثيلاتها الثلاثة؛ [2:] يحذف البادئة.",
            en: "Four numbers in three representations; [2:] strips the prefix.",
          },
          expectedOutput: "5 101 5\n13 1101 D\n42 101010 2A\n255 11111111 FF",
        },
      },
      {
        title: {
          ar: "كم قيمة تستطيع n بتات تمثيلها؟",
          en: "How many values can n bits represent?",
        },
        paragraphs: {
          ar: [
            "كل بت إضافي يضاعف عدد القيم: n بتات تمثل 2^n قيمة. بايت واحد 256، وبايتان 65536، وأربعة بايتات أكثر من أربعة مليارات. هذا النمو الأسي يفسر لماذا عناوين 32 بتًا حدّت الذاكرة عند 4 GiB ولماذا انتقل العالم إلى 64 بتًا.",
            "لكن التمثيل اتفاق: نفس البتات قد تعني عددًا أو حرفًا أو لونًا أو تعليمة بحسب السياق. البتات بلا اتفاق لا معنى لها؛ الدرس القادم يبني اتفاق الأعداد السالبة.",
          ],
          en: [
            "Each extra bit doubles the values: n bits represent 2^n values. One byte 256, two bytes 65536, four bytes over four billion. This exponential growth explains why 32-bit addresses capped memory at 4 GiB and why the world moved to 64 bits.",
            "But representation is agreement: the same bits can mean a number, a character, a color, or an instruction depending on context. Bits without agreement are meaningless; the next lesson builds the agreement for negative numbers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for bits in [8, 16, 32, 64]:\n    print(bits, "bits ->", 2 ** bits, "values")',
          explanation: {
            ar: "النمو الأسي لعدد القيم مع عرض البتات.",
            en: "Exponential growth of value count with bit width.",
          },
          expectedOutput:
            "8 bits -> 256 values\n16 bits -> 65536 values\n32 bits -> 4294967296 values\n64 bits -> 18446744073709551616 values",
        },
        table: {
          title: {
            ar: "قرار: أي تمثيل تعرض؟",
            en: "Decision: which representation to show?",
          },
          headers: {
            ar: ["السياق", "التمثيل", "لماذا"],
            en: ["Context", "Representation", "Why"],
          },
          rows: [
            {
              cellsAr: ["حساب بشري", "عشري", "مألوف وسريع القراءة"],
              cellsEn: [
                "Human arithmetic",
                "Decimal",
                "Familiar and quick to read",
              ],
            },
            {
              cellsAr: ["بوابات ودوائر", "ثنائي", "كل بت إشارة فعلية"],
              cellsEn: [
                "Gates and circuits",
                "Binary",
                "Each bit is a real signal",
              ],
            },
            {
              cellsAr: [
                "عناوين وبيانات خام",
                "ست عشري",
                "قصير ويطابق البايتات",
              ],
              cellsEn: [
                "Addresses and raw data",
                "Hexadecimal",
                "Short and byte-aligned",
              ],
            },
            {
              cellsAr: ["أحجام ملفات", "GiB/MiB", "وحدات ثنائية دقيقة"],
              cellsEn: ["File sizes", "GiB/MiB", "Precise binary units"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الست عشري في الحياة اليومية",
          en: "Hexadecimal in daily life",
        },
        paragraphs: {
          ar: [
            "لون CSS مثل #FF8800 ثلاث بايتات: أحمر FF=255 وأخضر 88=136 وأزرق 00=0. عناوين MAC وIPv6 وبصمات التجزئة ومعرّفات UUID كلها ست عشرية للسبب نفسه: اختصار أمين للبتات.",
            "عند قراءة تفريغ ذاكرة (Hex Dump) ترى بايتات متجاورة؛ مهارة قراءتها ست عشريًا أساسية في تصحيح الأنظمة والأمن وتحليل الملفات.",
          ],
          en: [
            "A CSS color like #FF8800 is three bytes: red FF=255, green 88=136, blue 00=0. MAC and IPv6 addresses, hash fingerprints, and UUIDs are all hex for the same reason: faithful shorthand for bits.",
            "In a hex dump you see adjacent bytes; reading them in hex is a core skill in systems debugging, security, and file analysis.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "color = 0xFF8800\nr, g, b = (color >> 16) & 0xFF, (color >> 8) & 0xFF, color & 0xFF\nprint(r, g, b)",
          explanation: {
            ar: "إزاحة وقناع لاستخراج بايتات اللون الثلاثة.",
            en: "Shifts and masks extracting the three color bytes.",
          },
          expectedOutput: "255 136 0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 0x ليست جزءًا من العدد",
            en: "Note: 0x is not part of the number",
          },
          body: {
            ar: "البادئات 0b و0x إشارات للقارئ والمترجم فقط؛ القيمة واحدة مهما كُتبت.",
            en: "Prefixes 0b and 0x are signals to reader and compiler only; the value is one however written.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البايت 10 بتات",
          en: "Pitfall: a byte is 10 bits",
        },
        body: {
          ar: "البايت 8 بتات دائمًا في الحوسبة الحديثة؛ 256 قيمة.",
          en: "A byte is always 8 bits in modern computing; 256 values.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: 1 KB يساوي دائمًا 1024",
          en: "Pitfall: 1 KB always equals 1024",
        },
        body: {
          ar: "في الذاكرة 1024 (KiB) وفي تسويق الأقراص 1000؛ انتبه للسياق.",
          en: "In memory 1024 (KiB), in disk marketing 1000; mind the context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة الست عشري كعشري",
          en: "Pitfall: reading hex as decimal",
        },
        body: {
          ar: "العدد 10 ست عشريًا يساوي 16 عشريًا لا 10.",
          en: "Hex 10 equals decimal 16, not 10.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويلات يدوية ثم تحقق",
          en: "Exercise 1: manual conversions, then verify",
        },
        prompt: {
          ar: "حوّل 45 و200 إلى ثنائي وست عشري يدويًا ثم تحقق بالكود.",
          en: "Convert 45 and 200 to binary and hex by hand, then verify with code.",
        },
        requirements: {
          ar: ["اكتب أوزان المواضع قبل الجمع.", "قارن نتيجتك بمخرجات الكود."],
          en: [
            "Write positional weights before summing.",
            "Compare with the code output.",
          ],
        },
        solution: {
          language: "python",
          code: "for n in [45, 200]:\n    print(n, bin(n), hex(n))",
          explanation: {
            ar: "التحقق الآلي بعد العمل اليدوي يثبّت المهارة.",
            en: "Machine verification after manual work cements the skill.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حجم ذاكرة",
          en: "Exercise 2: memory size",
        },
        prompt: {
          ar: "احسب كم بايتًا في 16 GiB وكم عنوانًا تحتاجه.",
          en: "Compute bytes in 16 GiB and how many addresses that needs.",
        },
        requirements: {
          ar: ["استخدم 1024 ثلاث مرات.", "اعرض النتيجة عشريًا وست عشريًا."],
          en: ["Use 1024 three times.", "Show the result in decimal and hex."],
        },
        solution: {
          language: "python",
          code: "size = 16 * 1024 ** 3\nprint(size, hex(size))",
          explanation: {
            ar: "16 GiB = 2^34 بايتًا، لذا تحتاج 34 بت عنوان على الأقل.",
            en: "16 GiB = 2^34 bytes, needing at least 34 address bits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البت حالتان والبايت 8 بتات بـ256 قيمة.",
      "الأوزان الموضعية أساس كل تحويل.",
      "كل رقم ست عشري 4 بتات بالضبط.",
      "n بتات تمثل 2^n قيمة؛ النمو أسي.",
    ],
    takeawaysEn: [
      "A bit is two states; a byte is 8 bits with 256 values.",
      "Positional weights underlie every conversion.",
      "Each hex digit is exactly 4 bits.",
      "n bits represent 2^n values; growth is exponential.",
    ],
    glossary: [
      {
        term: "Bit",
        termAr: "بت",
        definition: {
          ar: "أصغر وحدة معلومات: 0 أو 1.",
          en: "Smallest information unit: 0 or 1.",
        },
      },
      {
        term: "Byte",
        termAr: "بايت",
        definition: {
          ar: "8 بتات، وحدة الذاكرة الأساسية.",
          en: "8 bits, the basic memory unit.",
        },
      },
      {
        term: "Binary",
        termAr: "ثنائي",
        definition: {
          ar: "نظام عدّ أساسه 2.",
          en: "Base-2 number system.",
        },
      },
      {
        term: "Hexadecimal",
        termAr: "ست عشري",
        definition: {
          ar: "نظام عدّ أساسه 16 يختصر البتات.",
          en: "Base-16 system shorthand for bits.",
        },
      },
      {
        term: "Word",
        termAr: "كلمة",
        definition: {
          ar: "عرض بيانات المعالج الطبيعي، غالبًا 64 بتًا.",
          en: "The processor's natural data width, usually 64 bits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "n = 11\nprint(bin(n))\nprint(hex(n))\nprint(0b1011, 0xB)",
    quiz: [
      {
        questionAr: "ما قيمة 1010 ثنائيًا بالعشري؟",
        questionEn: "What is binary 1010 in decimal?",
        optionsAr: ["8", "10", "12", "5"],
        optionsEn: ["8", "10", "12", "5"],
        answer: 1,
        explanationAr: "8+0+2+0=10.",
        explanationEn: "8+0+2+0=10.",
      },
      {
        questionAr: "كم قيمة يمثلها بايتان؟",
        questionEn: "How many values do two bytes represent?",
        optionsAr: ["512", "256", "65536", "32768"],
        optionsEn: ["512", "256", "65536", "32768"],
        answer: 2,
        explanationAr: "2^16=65536.",
        explanationEn: "2^16=65536.",
      },
      {
        questionAr: "اللون #00FF00 يعني؟",
        questionEn: "The color #00FF00 means?",
        optionsAr: [
          "أحمر كامل",
          "أزرق كامل",
          "رمادي",
          "أخضر كامل بلا أحمر ولا أزرق",
        ],
        optionsEn: [
          "Full red",
          "Full blue",
          "Gray",
          "Full green, no red or blue",
        ],
        answer: 3,
        explanationAr: "البايت الأوسط للأخضر وقيمته FF.",
        explanationEn: "The middle byte is green and equals FF.",
      },
      {
        questionAr: "لماذا حدّت عناوين 32 بتًا الذاكرة عند 4 GiB؟",
        questionEn: "Why did 32-bit addresses cap memory at 4 GiB?",
        optionsAr: [
          "لأن 2^32 عنوان بايت تساوي 4 GiB",
          "لأن المعالجات كانت بطيئة",
          "لأن RAM لم تُخترع",
          "لأن نظام التشغيل منعها",
        ],
        optionsEn: [
          "Because 2^32 byte addresses equal 4 GiB",
          "Processors were slow",
          "RAM was not invented",
          "The OS forbade it",
        ],
        answer: 0,
        explanationAr: "عدد العناوين الممكنة هو سقف الذاكرة القابلة للعنونة.",
        explanationEn: "Possible address count caps addressable memory.",
      },
    ],
  },
  {
    slug: "signed-integers-twos-complement",
    titleAr:
      "الأعداد الصحيحة الموقعة والمتمم الثنائي (Signed Integers & Two's Complement)",
    titleEn: "Signed Integers and Two's Complement",
    summaryAr:
      "كيف يمثل الحاسوب الأعداد السالبة؟ بالمتمم الثنائي الذي يجعل الطرح جمعًا ويكشف التجاوز. ستتقن التحويل والنفي والمدى والتجاوز الصامت الذي يسبب أخطاء حقيقية.",
    summaryEn:
      "How does a computer represent negative numbers? With two's complement, which turns subtraction into addition and exposes overflow. You will master conversion, negation, range, and the silent overflow behind real bugs.",
    duration: "90 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["التحويل الثنائي والست عشري من الدرس السابق."],
    prerequisitesEn: ["Binary and hex conversion from the previous lesson."],
    objectivesAr: [
      "شرح لماذا فشلت الإشارة والمقدار.",
      "حساب المتمم الثنائي لأي عدد سالب.",
      "تحديد مدى n بتًا موقعة وغير موقعة.",
      "كشف التجاوز في الجمع والطرح.",
      "فهم ترقية الأنواع والإشارة الممتدة.",
    ],
    objectivesEn: [
      "Explain why sign-and-magnitude failed.",
      "Compute two's complement of any negative number.",
      "State signed and unsigned ranges for n bits.",
      "Detect overflow in addition and subtraction.",
      "Understand type promotion and sign extension.",
    ],
    explanationAr: [
      "أبسط فكرة: بت للإشارة وبقية للمقدار (Sign and Magnitude)، لكنها تعطي صفرين (+0 و-0) وتجعل الجمع معقدًا بحالات. المتمم الثنائي (Two's Complement) حلّ المشكلتين: العدد السالب -x يُمثل بـ 2^n - x في n بتًا، والبت الأيسر وزنه سالب: في 8 بتات أوزان المواضع -128،64،32...1.",
      "عبقرية النظام أن نفس دائرة الجمع تعمل للموقع وغير الموقع: 5 + (-3) = 5 + 253 = 258، وبإهمال الحمل الخارج عن 8 بتات يبقى 2. الطرح يصبح جمعًا للمتمم، فلا حاجة لدائرة طرح منفصلة.",
      "مدى 8 بتات موقعة من -128 إلى 127 (غير متماثل بصفر واحد)، وغير موقعة من 0 إلى 255. تجاوز المدى (Overflow) يلتف صامتًا: 127+1 يصبح -128 في بايت موقع، وهو مصدر أخطاء وأحيانًا ثغرات أمنية.",
    ],
    explanationEn: [
      "The simplest idea, sign-and-magnitude, gives two zeros (+0 and -0) and complicates addition with cases. Two's complement solved both: -x is represented as 2^n - x in n bits, and the leftmost bit has negative weight: in 8 bits the weights are -128,64,32...1.",
      "Its genius is that the same adder circuit works signed and unsigned: 5 + (-3) = 5 + 253 = 258, and dropping the carry beyond 8 bits leaves 2. Subtraction becomes addition of the complement, so no separate subtractor circuit is needed.",
      "Eight signed bits range -128 to 127 (asymmetric, one zero); unsigned 0 to 255. Overflow wraps silently: 127+1 becomes -128 in a signed byte, a source of bugs and sometimes security holes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) دالة تفسر بايتًا كعدد موقع. (2) إن كان البت الأيسر 1 فالقيمة هي البايت ناقص 256. (3) 11111101 يساوي 253 غير موقع، أي -3 موقعًا. (4) 00000101 يساوي 5 في التفسيرين.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A function interpreting a byte as signed. (2) If the leftmost bit is 1, value is byte minus 256. (3) 11111101 is 253 unsigned, i.e. -3 signed. (4) 00000101 is 5 under both interpretations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def to_signed(byte):\n    return byte - 256 if byte >= 128 else byte\nprint(to_signed(0b11111101))\nprint(to_signed(0b00000101))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "-3\n5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "النفي: اقلب وأضف واحدًا",
          en: "Negation: flip and add one",
        },
        paragraphs: {
          ar: [
            "لنفي عدد في المتمم الثنائي: اقلب كل البتات (متمم أحادي) ثم أضف 1. مثال 5 = 00000101، قلبها 11111010، زائد 1 يعطي 11111011 = -5. طبّق مرتين تعود للأصل، إلا أقصى سالب -128 فنفيه يتجاوز المدى ويبقى -128.",
            "القاعدة نفسها تفسر لماذا -1 هو كل البتات 1 في أي عرض، ولماذا فحص الإشارة مجرد قراءة البت الأيسر.",
          ],
          en: [
            "To negate in two's complement: flip all bits (ones' complement) then add 1. 5 = 00000101, flipped 11111010, plus 1 gives 11111011 = -5. Apply twice to return, except the minimum -128 whose negation overflows and stays -128.",
            "The same rule explains why -1 is all ones at any width, and why sign testing is just reading the leftmost bit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def negate(x, bits=8):\n    return ((~x) + 1) & ((1 << bits) - 1)\nprint(bin(negate(5)), bin(negate(negate(5))))",
          explanation: {
            ar: "النفي بقلب البتات وإضافة واحد مع قناع العرض.",
            en: "Negation by flipping and adding one, masked to width.",
          },
          expectedOutput: "0b11111011 0b101",
        },
      },
      {
        title: {
          ar: "التجاوز وكشفه",
          en: "Overflow and detecting it",
        },
        paragraphs: {
          ar: [
            "يحدث التجاوز الموقع فقط عند جمع عددين بنفس الإشارة وخرجت النتيجة بإشارة معاكسة: موجب+موجب=سالب أو سالب+سالب=موجب. جمع مختلفي الإشارة لا يتجاوز أبدًا. المعالج يرفع علم تجاوز (Overflow Flag) تختبره التعليمات واللغات الآمنة.",
            "في C التجاوز الموقع سلوك غير معرّف يفترض المترجم عدم حدوثه، بينما غير الموقع يلتف معرّفًا. في Python الأعداد لا نهائية العرض فلا تجاوز، لكن عند التفاعل مع العتاد والملفات يعود العرض مهمًا.",
          ],
          en: [
            "Signed overflow happens only when adding same-sign numbers yields the opposite sign: positive+positive=negative or negative+negative=positive. Mixed signs never overflow. The processor raises an overflow flag that instructions and safe languages test.",
            "In C signed overflow is undefined behavior the compiler assumes away, while unsigned wraps by definition. Python integers are unbounded so never overflow, but width matters again at hardware and file boundaries.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def add8(a, b):\n    r = (a + b) & 0xFF\n    return r - 256 if r >= 128 else r\nprint(add8(127, 1), add8(-128, -1), add8(100, -50))",
          explanation: {
            ar: "جمع بايت موقع يلتف عند التجاوز ويبقى سليمًا مختلط الإشارة.",
            en: "Signed byte addition wrapping on overflow, safe for mixed signs.",
          },
          expectedOutput: "-128 127 50",
        },
        table: {
          title: {
            ar: "قرار: موقع أم غير موقع؟",
            en: "Decision: signed or unsigned?",
          },
          headers: {
            ar: ["البيانات", "الاختيار", "لماذا"],
            en: ["Data", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أحجام وطول مصفوفات",
                "غير موقع",
                "لا معنى لسالب، لكن احذر الطرح تحت الصفر",
              ],
              cellsEn: [
                "Sizes and array lengths",
                "Unsigned",
                "Negative is meaningless, but beware subtracting below zero",
              ],
            },
            {
              cellsAr: ["حرارة وفروق", "موقع", "السالب قيمة حقيقية"],
              cellsEn: [
                "Temperature and differences",
                "Signed",
                "Negative is a real value",
              ],
            },
            {
              cellsAr: ["عدادات تلتف عمدًا", "غير موقع", "الالتفاف معرّف ومتوقع"],
              cellsEn: [
                "Intentionally wrapping counters",
                "Unsigned",
                "Wrap is defined and expected",
              ],
            },
            {
              cellsAr: [
                "مال",
                "موقع بعدد صحيح صغير الوحدة",
                "لا كسور ولا تجاوز صامت",
              ],
              cellsEn: [
                "Money",
                "Signed integer in minor units",
                "No fractions, no silent overflow",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "امتداد الإشارة والترقية",
          en: "Sign extension and promotion",
        },
        paragraphs: {
          ar: [
            "عند توسيع عدد موقع من 8 إلى 32 بتًا ننسخ بت الإشارة في كل المواضع الجديدة (Sign Extension) فتحفظ القيمة: -3 بايتًا 11111101 تصبح 111...11111101. التوسيع بالأصفار لغير الموقع فقط، والخلط بينهما خطأ كلاسيكي.",
            "مقارنة موقع بغير موقع في لغات كثيرة تحوّل الموقع إلى غير موقع فيصبح -1 أكبر عدد، وهو سبب ثغرات تجاوز فحوص الطول. القاعدة: لا تخلط الإشارات في حساب واحد.",
          ],
          en: [
            "Widening a signed number from 8 to 32 bits copies the sign bit into all new positions (sign extension), preserving value: -3 as byte 11111101 becomes 111...11111101. Zero extension is for unsigned only; mixing them is a classic bug.",
            "Comparing signed with unsigned in many languages converts signed to unsigned, making -1 the largest value, behind length-check bypass flaws. Rule: never mix signedness in one computation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = -3\nprint(x & 0xFF, x & 0xFFFFFFFF)\nprint(hex(x & 0xFF), hex(x & 0xFFFFFFFF))",
          explanation: {
            ar: "نفس -3 بعرضين؛ البتات العليا كلها 1 بامتداد الإشارة.",
            en: "The same -3 at two widths; high bits all 1 by sign extension.",
          },
          expectedOutput: "253 4294967293\n0xfd 0xfffffffd",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البتات لا تحمل إشارة بذاتها",
            en: "Note: bits carry no sign by themselves",
          },
          body: {
            ar: "البايت 11111111 قد يكون 255 أو -1؛ النوع في البرنامج هو الاتفاق الذي يقرر.",
            en: "Byte 11111111 may be 255 or -1; the program's type is the agreement deciding.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدى متماثل حول الصفر",
          en: "Pitfall: symmetric range around zero",
        },
        body: {
          ar: "-128 موجود و+128 غير موجود في بايت موقع.",
          en: "-128 exists and +128 does not in a signed byte.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض تنبيه عند التجاوز",
          en: "Pitfall: assuming overflow warns you",
        },
        body: {
          ar: "العتاد يلتف صامتًا؛ الفحص مسؤولية البرنامج أو اللغة.",
          en: "Hardware wraps silently; checking is the program's or language's job.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط الموقع وغير الموقع",
          en: "Pitfall: mixing signed and unsigned",
        },
        body: {
          ar: "-1 قد يصبح أكبر قيمة في المقارنة ويفسد الفحوص.",
          en: "-1 can become the largest value in comparison and break checks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حوّل يدويًا",
          en: "Exercise 1: convert by hand",
        },
        prompt: {
          ar: "مثّل -10 و-100 في بايت بالمتمم الثنائي يدويًا ثم تحقق.",
          en: "Represent -10 and -100 in a byte in two's complement by hand, then verify.",
        },
        requirements: {
          ar: ["استخدم اقلب وأضف واحدًا.", "اعرض النتيجة ثنائيًا وست عشريًا."],
          en: ["Use flip-and-add-one.", "Show binary and hex."],
        },
        solution: {
          language: "python",
          code: "for x in [-10, -100]:\n    b = x & 0xFF\n    print(x, format(b, '08b'), hex(b))",
          explanation: {
            ar: "القناع & 0xFF يستخرج بايت المتمم الثنائي.",
            en: "Masking with 0xFF extracts the two's-complement byte.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كاشف تجاوز",
          en: "Exercise 2: overflow detector",
        },
        prompt: {
          ar: "اكتب دالة تخبر هل جمع بايتين موقعين يتجاوز المدى.",
          en: "Write a function reporting whether adding two signed bytes overflows.",
        },
        requirements: {
          ar: ["طبّق قاعدة نفس الإشارة.", "اختبر ثلاث حالات."],
          en: ["Apply the same-sign rule.", "Test three cases."],
        },
        solution: {
          language: "python",
          code: "def overflows(a, b):\n    r = a + b\n    return r < -128 or r > 127\nprint(overflows(100, 50), overflows(100, -50), overflows(-100, -50))",
          explanation: {
            ar: "فحص المدى بعد جمع واسع أبسط كاشف صحيح.",
            en: "Range-checking after a wide addition is the simplest correct detector.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتمم الثنائي: اقلب وأضف واحدًا للنفي.",
      "نفس دائرة الجمع للموقع وغير الموقع.",
      "المدى غير متماثل: -128 إلى 127 لبايت.",
      "التجاوز صامت ويكشف بقاعدة الإشارة.",
    ],
    takeawaysEn: [
      "Two's complement: flip and add one to negate.",
      "One adder circuit serves signed and unsigned.",
      "Range is asymmetric: -128 to 127 for a byte.",
      "Overflow is silent and detected by the sign rule.",
    ],
    glossary: [
      {
        term: "Two's Complement",
        termAr: "المتمم الثنائي",
        definition: {
          ar: "تمثيل السالب بـ2^n ناقص القيمة.",
          en: "Representing negatives as 2^n minus the value.",
        },
      },
      {
        term: "Overflow",
        termAr: "تجاوز",
        definition: {
          ar: "خروج النتيجة عن مدى العرض فتلتف.",
          en: "Result leaving the width's range and wrapping.",
        },
      },
      {
        term: "Sign Extension",
        termAr: "امتداد الإشارة",
        definition: {
          ar: "نسخ بت الإشارة عند التوسيع.",
          en: "Copying the sign bit when widening.",
        },
      },
      {
        term: "Unsigned",
        termAr: "غير موقع",
        definition: {
          ar: "تفسير كل البتات قيمة موجبة.",
          en: "Interpreting all bits as a positive value.",
        },
      },
      {
        term: "Carry",
        termAr: "حمل",
        definition: {
          ar: "بت يخرج من الجمع إلى الموضع التالي.",
          en: "A bit carried out of addition to the next position.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def to_signed(byte):\n    return byte - 256 if byte >= 128 else byte\nprint(to_signed(0b11111101))\nprint(to_signed(0b00000101))",
    quiz: [
      {
        questionAr: "ما تمثيل -1 في بايت؟",
        questionEn: "What is -1 in a byte?",
        optionsAr: ["10000001", "01111111", "11111111", "11111110"],
        optionsEn: ["10000001", "01111111", "11111111", "11111110"],
        answer: 2,
        explanationAr: "اقلب 00000001 تحصل 11111110 ثم +1 يعطي الكل 1.",
        explanationEn: "Flip 00000001 to 11111110, plus 1 gives all ones.",
      },
      {
        questionAr: "127 + 1 في بايت موقع يساوي؟",
        questionEn: "127 + 1 in a signed byte equals?",
        optionsAr: ["128", "0", "خطأ يوقف البرنامج", "-128"],
        optionsEn: ["128", "0", "An error stopping the program", "-128"],
        answer: 3,
        explanationAr: "التجاوز يلتف صامتًا إلى أقصى سالب.",
        explanationEn: "Overflow wraps silently to the minimum.",
      },
      {
        questionAr: "أي جمع لا يتجاوز أبدًا موقعًا؟",
        questionEn: "Which addition never overflows signed?",
        optionsAr: [
          "موجب + سالب",
          "موجب + موجب",
          "سالب + سالب",
          "أقصى سالب + أقصى سالب",
        ],
        optionsEn: [
          "Positive + negative",
          "Positive + positive",
          "Negative + negative",
          "Minimum + minimum",
        ],
        answer: 0,
        explanationAr: "النتيجة بين العددين فداخل المدى دائمًا.",
        explanationEn: "The result lies between the operands, always in range.",
      },
      {
        questionAr: "لماذا لا توجد دائرة طرح منفصلة؟",
        questionEn: "Why is there no separate subtractor circuit?",
        optionsAr: [
          "لأن الطرح نادر",
          "لأن الطرح جمع للمتمم الثنائي",
          "لأن المعالج لا يطرح",
          "لأن الذاكرة تطرح",
        ],
        optionsEn: [
          "Subtraction is rare",
          "Because subtraction is addition of the two's complement",
          "Processors never subtract",
          "Memory subtracts",
        ],
        answer: 1,
        explanationAr: "a-b = a+(-b) بنفس الجامع.",
        explanationEn: "a-b = a+(-b) on the same adder.",
      },
    ],
  },
  {
    slug: "floating-point-ieee754",
    titleAr: "الأعداد العشرية والفاصلة العائمة IEEE 754 (Floating Point)",
    titleEn: "Floating Point and IEEE 754",
    summaryAr:
      "لماذا 0.1 + 0.2 لا يساوي 0.3 تمامًا؟ لأن الكسور العشرية لا تُمثَّل بدقة في الثنائي. ستفهم بنية IEEE 754: إشارة وأس وكسر، والدقة والتقريب والقيم الخاصة، ومتى تستخدم العشري المضبوط للمال.",
    summaryEn:
      "Why is 0.1 + 0.2 not exactly 0.3? Because decimal fractions are inexact in binary. You will understand IEEE 754 structure—sign, exponent, fraction—precision, rounding, special values, and when to use exact decimal for money.",
    duration: "90 دقيقة",
    source: "https://standards.ieee.org/ieee/754/6210/",
    prerequisitesAr: ["الثنائي والمتمم الثنائي من الدرسين السابقين."],
    prerequisitesEn: ["Binary and two's complement from previous lessons."],
    objectivesAr: [
      "شرح أجزاء عدد فاصلة عائمة 32 و64 بتًا.",
      "تفسير عدم دقة 0.1 ثنائيًا.",
      "التمييز بين الدقة والمدى.",
      "التعامل مع NaN واللانهاية والصفر الموقع.",
      "اختيار التمثيل الصحيح للمال والقياسات.",
    ],
    objectivesEn: [
      "Explain parts of 32- and 64-bit floats.",
      "Explain why 0.1 is inexact in binary.",
      "Distinguish precision from range.",
      "Handle NaN, infinity, and signed zero.",
      "Choose the right representation for money and measurements.",
    ],
    explanationAr: [
      "الفاصلة العائمة (Floating Point) تدوين علمي ثنائي: القيمة = (-1)^إشارة × 1.كسر × 2^أس. في 64 بتًا (double): بت إشارة و11 بت أس منحاز و52 بت كسر. الأس يمنح مدى هائلًا (حتى 10^308) والكسر يمنح دقة نحو 15-17 رقمًا عشريًا.",
      "المشكلة أن كسورًا عشرية بسيطة مثل 0.1 لا تنتهي ثنائيًا (كثلث عشريًا)، فيُقرَّب لأقرب قيمة قابلة للتمثيل. الخطأ صغير لكنه يتراكم، ومقارنة المساواة المباشرة بعد حسابات فكرة سيئة؛ قارن بفرق مسموح (Epsilon).",
      "قيم خاصة: اللانهاية عند التجاوز أو القسمة على صفر، وNaN (ليس عددًا) لنتيجة غير معرّفة كجذر سالب، وصفران موقعان +0 و-0. للمال لا تستخدم فاصلة عائمة أبدًا: استخدم عددًا صحيحًا بأصغر وحدة أو نوعًا عشريًا مضبوطًا.",
    ],
    explanationEn: [
      "Floating point is binary scientific notation: value = (-1)^sign × 1.fraction × 2^exponent. In 64 bits (double): 1 sign bit, 11 biased exponent bits, 52 fraction bits. The exponent gives huge range (to 10^308) and the fraction about 15-17 decimal digits of precision.",
      "The catch: simple decimal fractions like 0.1 never terminate in binary (like one third in decimal), so they round to the nearest representable value. The error is tiny but accumulates, and direct equality after computation is a bad idea; compare within an epsilon tolerance.",
      "Special values: infinity on overflow or division by zero, NaN (not a number) for undefined results like sqrt of negative, and signed zeros +0 and -0. For money never use floating point: use integers in minor units or an exact decimal type.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) اجمع كسرين عشريين بسيطين. (2) المساواة المباشرة خاطئة بسبب التقريب الثنائي. (3) المقارنة الصحيحة: الفرق أصغر من سماحية صغيرة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Add two simple decimal fractions. (2) Direct equality is false due to binary rounding. (3) Correct comparison: difference below a small tolerance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(0.1 + 0.2)\nprint(0.1 + 0.2 == 0.3)\nprint(abs((0.1 + 0.2) - 0.3) < 1e-9)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "0.30000000000000004\nFalse\nTrue",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "تفكيك البتات",
          en: "Taking the bits apart",
        },
        paragraphs: {
          ar: [
            "الأس المنحاز (Biased Exponent): يُخزن الأس مضافًا إليه 1023 في double حتى تُمثل الأسس السالبة بلا إشارة. الكسر يفترض 1 ضمنيًا قبل الفاصلة (البت الخفي) فيكسب بت دقة مجانًا. الأعداد دون الطبيعية (Subnormal) قرب الصفر تضحي بالدقة لتدرج سلس.",
            "الدقة النسبية ثابتة تقريبًا: الفجوة بين قيمتين متجاورتين تكبر مع القيمة، فعند 10^16 لا تستطيع double تمثيل +1. لهذا معرفات كبيرة كأرقام بطاقات لا تُحفظ أعدادًا عشرية.",
          ],
          en: [
            "The biased exponent stores exponent plus 1023 in double so negative exponents need no sign. The fraction assumes an implicit leading 1 (hidden bit), gaining a free precision bit. Subnormal numbers near zero sacrifice precision for gradual underflow.",
            "Relative precision is roughly constant: the gap between neighbors grows with value, so at 10^16 a double cannot represent +1. That is why large identifiers like card numbers are never stored as floats.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import struct\nbits = struct.unpack('>Q', struct.pack('>d', 0.1))[0]\nprint(hex(bits))\nprint(format(bits, '064b'))",
          explanation: {
            ar: "بتات 0.1 في double كما تسكن الذاكرة فعلًا.",
            en: "The bits of 0.1 in a double as they actually live in memory.",
          },
          expectedOutput:
            "0x3fb999999999999a\n0011111110111001100110011001100110011001100110011001100110011010",
        },
      },
      {
        title: {
          ar: "التقريب والتراكم",
          en: "Rounding and accumulation",
        },
        paragraphs: {
          ar: [
            "كل عملية تُقرَّب لأقرب قيمة قابلة للتمثيل (Round to Nearest, Ties to Even). جمع أعداد كثيرة صغيرة إلى مجموع كبير يبتلع الصغيرة؛ خوارزمية كاهان (Kahan Summation) تعوض الخطأ، وترتيب الجمع من الأصغر يقلله.",
            "في الرسوم والفيزياء والتعلم الآلي الخطأ مقبول بل مرغوب سرعة، وتُستخدم 32 بل 16 بتًا. في المحاسبة والقانون الخطأ مرفوض. اختيار التمثيل قرار هندسي بمعايير واضحة.",
          ],
          en: [
            "Every operation rounds to the nearest representable value (ties to even). Adding many small numbers into a large sum swallows the small ones; Kahan summation compensates, and summing smallest-first reduces error.",
            "In graphics, physics, and machine learning the error is acceptable, even desirable for speed, using 32 or 16 bits. In accounting and law it is not. Representation choice is an engineering decision with clear criteria.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "total = 0.0\nfor _ in range(10):\n    total += 0.1\nprint(total, total == 1.0)",
          explanation: {
            ar: "عشر إضافات من 0.1 لا تصل 1.0 تمامًا.",
            en: "Ten additions of 0.1 do not reach exactly 1.0.",
          },
          expectedOutput: "0.9999999999999999 False",
        },
        table: {
          title: {
            ar: "قرار: أي تمثيل عددي؟",
            en: "Decision: which numeric representation?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مال وفواتير",
                "صحيح بأصغر وحدة أو Decimal",
                "دقة مضبوطة وتقريب معلن",
              ],
              cellsEn: [
                "Money and invoices",
                "Integer minor units or Decimal",
                "Exactness and declared rounding",
              ],
            },
            {
              cellsAr: ["قياسات وفيزياء", "double", "مدى واسع وخطأ نسبي صغير"],
              cellsEn: [
                "Measurements and physics",
                "double",
                "Wide range, small relative error",
              ],
            },
            {
              cellsAr: [
                "رسوم وتعلم آلي",
                "float32/16",
                "سرعة وذاكرة أقل بدقة كافية",
              ],
              cellsEn: [
                "Graphics and ML",
                "float32/16",
                "Speed and memory with enough precision",
              ],
            },
            {
              cellsAr: [
                "معرفات وأرقام بطاقات",
                "نص",
                "ليست أعدادًا حسابية أصلًا",
              ],
              cellsEn: [
                "IDs and card numbers",
                "Text",
                "Not arithmetic numbers at all",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "القيم الخاصة والمال",
          en: "Special values and money",
        },
        paragraphs: {
          ar: [
            "NaN لا يساوي نفسه، ففحصه يكون بدالة مخصصة، وينتشر في الحساب ليعلن فسادًا. اللانهاية تظهر عند تجاوز المدى أو قسمة على صفر، وعمليات كـ∞-∞ تعطي NaN. تجاهلها في البيانات يفسد المتوسطات بصمت.",
            "للمال: احفظ القروش عددًا صحيحًا (1999 قرشًا) واعرض مقسومًا، أو استخدم Decimal بعشرية مضبوطة وتقريب مصرفي معلن. لا فاصلة عائمة في فاتورة أبدًا.",
          ],
          en: [
            "NaN does not equal itself, so test it with a dedicated function; it propagates through computation announcing corruption. Infinity appears on overflow or division by zero, and ∞-∞ gives NaN. Ignoring them in data silently corrupts averages.",
            "For money: store minor units as integers (1999 cents) and divide for display, or use exact Decimal with declared banker's rounding. Never floating point in an invoice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from decimal import Decimal\nprint(Decimal('0.1') + Decimal('0.2'))\nprint(1999 + 1, 'cents = 20.00')",
          explanation: {
            ar: "العشري المضبوط والعدد الصحيح الصغير يحلان مشكلة المال.",
            en: "Exact decimal and integer minor units solve the money problem.",
          },
          expectedOutput: "0.3\n2000 cents = 20.00",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الخطأ ليس عيبًا في Python",
            en: "Note: the error is not a Python flaw",
          },
          body: {
            ar: "كل اللغات تستخدم IEEE 754؛ النتيجة نفسها في C وJava وJavaScript.",
            en: "Every language uses IEEE 754; the result is identical in C, Java, and JavaScript.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة عشرية بالمساواة",
          en: "Pitfall: float equality comparison",
        },
        body: {
          ar: "استخدم سماحية فرق بعد أي حساب.",
          en: "Use a difference tolerance after any computation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مال بفاصلة عائمة",
          en: "Pitfall: money in floating point",
        },
        body: {
          ar: "قروش صحيحة أو Decimal فقط.",
          en: "Integer minor units or Decimal only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل NaN في البيانات",
          en: "Pitfall: ignoring NaN in data",
        },
        body: {
          ar: "افحص ونظّف قبل المتوسطات والتقارير.",
          en: "Check and clean before averages and reports.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فجوة التمثيل",
          en: "Exercise 1: representation gap",
        },
        prompt: {
          ar: "أظهر أن إضافة 1 إلى 10^16 لا تغير القيمة في double.",
          en: "Show adding 1 to 10^16 does not change a double.",
        },
        requirements: {
          ar: ["اطبع القيمة قبل وبعد.", "اشرح بالفجوة بين الجيران."],
          en: ["Print before and after.", "Explain via neighbor gap."],
        },
        solution: {
          language: "python",
          code: "x = 1e16\nprint(x, x + 1 == x, x + 2 == x)",
          explanation: {
            ar: "عند هذا الحجم الفجوة 2 فتضيع الواحدات.",
            en: "At this magnitude the gap is 2, so ones vanish.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مقارنة آمنة",
          en: "Exercise 2: safe comparison",
        },
        prompt: {
          ar: "اكتب دالة close تقارن عددين بسماحية نسبية ومطلقة.",
          en: "Write a close function comparing with relative and absolute tolerance.",
        },
        requirements: {
          ar: ["استخدم math.isclose.", "اختبر ثلاث حالات."],
          en: ["Use math.isclose.", "Test three cases."],
        },
        solution: {
          language: "python",
          code: "import math\nprint(math.isclose(0.1 + 0.2, 0.3))\nprint(math.isclose(1000.0, 1000.1, rel_tol=1e-3))",
          explanation: {
            ar: "isclose تجمع السماحيتين بمعيار مدروس.",
            en: "isclose combines both tolerances sensibly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فاصلة عائمة: إشارة وأس منحاز وكسر ببت خفي.",
      "0.1 لا تنتهي ثنائيًا فتُقرَّب دائمًا.",
      "لا مساواة مباشرة ولا مال بفاصلة عائمة.",
      "NaN واللانهاية قيم يجب التعامل معها بوعي.",
    ],
    takeawaysEn: [
      "Floating point: sign, biased exponent, fraction with hidden bit.",
      "0.1 never terminates in binary, so it always rounds.",
      "No direct equality, no money in floating point.",
      "NaN and infinity must be handled consciously.",
    ],
    glossary: [
      {
        term: "Floating Point",
        termAr: "فاصلة عائمة",
        definition: {
          ar: "تدوين علمي ثنائي بمدى واسع ودقة نسبية.",
          en: "Binary scientific notation with wide range and relative precision.",
        },
      },
      {
        term: "Mantissa/Fraction",
        termAr: "كسر",
        definition: {
          ar: "جزء الدقة في العدد العشري الثنائي.",
          en: "The precision part of a float.",
        },
      },
      {
        term: "Epsilon",
        termAr: "سماحية",
        definition: {
          ar: "أصغر فرق معتبر عند المقارنة.",
          en: "Smallest meaningful difference when comparing.",
        },
      },
      {
        term: "NaN",
        termAr: "ليس عددًا",
        definition: {
          ar: "قيمة نتيجة غير معرّفة تنتشر في الحساب.",
          en: "Undefined-result value propagating through computation.",
        },
      },
      {
        term: "Subnormal",
        termAr: "دون الطبيعي",
        definition: {
          ar: "أعداد قرب الصفر بدقة منخفضة متدرجة.",
          en: "Near-zero numbers with gradually reduced precision.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(0.1 + 0.2)\nprint(0.1 + 0.2 == 0.3)\nprint(abs((0.1 + 0.2) - 0.3) < 1e-9)",
    quiz: [
      {
        questionAr: "لماذا 0.1 غير دقيقة ثنائيًا؟",
        questionEn: "Why is 0.1 inexact in binary?",
        optionsAr: [
          "لأن Python بطيئة",
          "لأن الذاكرة صغيرة",
          "لأن 0.1 عدد سالب",
          "لأن تمثيلها الثنائي لا ينتهي فيُقرَّب",
        ],
        optionsEn: [
          "Python is slow",
          "Memory is small",
          "0.1 is negative",
          "Because its binary expansion never terminates and rounds",
        ],
        answer: 3,
        explanationAr: "كثلث عشريًا تمامًا.",
        explanationEn: "Exactly like one third in decimal.",
      },
      {
        questionAr: "أفضل تمثيل لسعر منتج؟",
        questionEn: "Best representation for a product price?",
        optionsAr: [
          "عدد صحيح بأصغر وحدة عملة",
          "double",
          "float32",
          "نسبة مئوية",
        ],
        optionsEn: [
          "Integer in minor currency units",
          "double",
          "float32",
          "A percentage",
        ],
        answer: 0,
        explanationAr: "دقة مضبوطة بلا تقريب خفي.",
        explanationEn: "Exactness with no hidden rounding.",
      },
      {
        questionAr: "NaN == NaN نتيجتها؟",
        questionEn: "NaN == NaN evaluates to?",
        optionsAr: ["True دائمًا", "False دائمًا", "خطأ", "صفر"],
        optionsEn: ["Always True", "Always False", "An error", "Zero"],
        answer: 1,
        explanationAr: "لذلك تُفحص NaN بدالة مخصصة.",
        explanationEn: "Hence NaN is tested with a dedicated function.",
      },
      {
        questionAr: "زيادة بتات الأس تمنح؟",
        questionEn: "More exponent bits give?",
        optionsAr: [
          "دقة أعلى",
          "سرعة أعلى",
          "مدى أكبر لا دقة أعلى",
          "ذاكرة أكبر",
        ],
        optionsEn: [
          "Higher precision",
          "Higher speed",
          "Greater range, not higher precision",
          "More memory",
        ],
        answer: 2,
        explanationAr: "الأس للمدى والكسر للدقة.",
        explanationEn: "Exponent is range; fraction is precision.",
      },
    ],
  },
];
