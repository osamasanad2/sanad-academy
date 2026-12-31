import type { CourseLesson } from "@/data/course-types";

export const csFoundationsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-computer-science",
    titleAr:
      "ما علوم الحاسوب؟ الحوسبة والتجريد وطبقات النظام (What is computer science?)",
    titleEn:
      "What is computer science? Computation, abstraction, and system layers",
    summaryAr:
      "مدخل مجال علوم الحاسوب والرياضيات: علوم الحاسوب ليست «استخدام الحاسوب» ولا مجرد كتابة شيفرة، بل دراسة الحوسبة نفسها — ما الذي يمكن حسابه، وبأي كلفة، وبأي تمثيل وخوارزمية ونظام. ستتعلم التفكير الحاسوبي والتجريد وطبقات النظام من البت إلى التطبيق، وخريطة المجال كاملة قبل التعمق في كل فرع.",
    summaryEn:
      "Entry to the computer science and mathematics domain: computer science is not using computers nor merely writing code, but the study of computation itself—what can be computed, at what cost, with which representation, algorithm, and system. You will learn computational thinking, abstraction, and system layers from bit to application, plus a map of the whole field before deepening each branch.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    prerequisitesAr: [
      "استخدام يومي للحاسوب أو الهاتف وفضول: كيف يعمل هذا فعلا؟",
      "لا خبرة برمجة مطلوبة؛ أمثلة Python قصيرة للتوضيح فقط وستشرح سطرا سطرا.",
      "هذا الكورس خريطة المجال كله بعمق مدخل، وتتعمق كورسات لاحقة في كل فرع.",
    ],
    prerequisitesEn: [
      "Daily computer or phone use and curiosity: how does this actually work?",
      "No programming experience required; short Python examples only illustrate and are explained line by line.",
      "This course maps the whole field at entry depth; later courses deepen each branch.",
    ],
    objectivesAr: [
      "تعريف الحوسبة والخوارزمية والبرنامج والتمييز بينها.",
      "شرح التجريد ولماذا يبني كل فرع على طبقة تحته.",
      "رسم طبقات نظام حاسوبي من العتاد إلى المستخدم.",
      "التمييز بين علوم الحاسوب والبرمجة وتقنية المعلومات وهندسة البرمجيات.",
      "قراءة خريطة المجال واختيار فرعك التالي بوعي.",
    ],
    objectivesEn: [
      "Define computation, algorithm, and program and distinguish them.",
      "Explain abstraction and why each branch builds on a layer below.",
      "Draw the layers of a computing system from hardware to user.",
      "Distinguish computer science, programming, IT, and software engineering.",
      "Read the field map and consciously choose your next branch.",
    ],
    explanationAr: [
      "الحوسبة (Computation) تحويل منهجي لمدخلات إلى مخرجات وفق قواعد دقيقة: فرز أسماء، ضغط صورة، توجيه حزمة شبكة، تدريب نموذج. الخوارزمية (Algorithm) وصفة الخطوات نفسها مستقلة عن اللغة والجهاز، والبرنامج (Program) تحقيقها بلغة يفهمها الحاسوب. هذا الفصل بين الفكرة والتحقيق قلب علوم الحاسوب: خوارزمية بحث واحدة تعمل على هاتف وخادم وورقة وقلم.",
      "التجريد (Abstraction) إخفاء التفاصيل خلف واجهة واضحة: تضغط زر «حفظ» دون معرفة قطاعات القرص، وتستدعي دالة فرز دون معرفة خطواتها الداخلية. كل طبقة في النظام تجريد فوق أخرى: بوابات منطقية تصنع معالجا، ونظام تشغيل يديره، ولغة برمجة تخاطبه، وتطبيق يخدم المستخدم. من يفهم الطبقات يشخص الأعطال ويختار الأدوات بلا تخبط.",
      "التفكير الحاسوبي مهارة قابلة للنقل: تفكيك المشكلة لأجزاء، وملاحظة الأنماط، وتجريد جوهرها، وصياغة خوارزمية قابلة للتنفيذ والتقييم. يطبق على جدولة دراسة أو تنظيم مخزن كما يطبق على برنامج. وعلوم الحاسوب تضيف أسئلة نظرية عميقة: هل توجد خوارزمية أصلا؟ وكم تكلف وقتا وذاكرة؟ وهل الحل صحيح دائما؟",
      "المجال واسع: خوارزميات وهياكل بيانات، معمارية وأنظمة تشغيل، شبكات وأمن، لغات ومترجمات، قواعد بيانات، ذكاء اصطناعي، نظرية حوسبة، تفاعل إنسان وحاسوب. البرمجة أداة المجال لا المجال كله، كما أن الكتابة أداة الأدب لا الأدب كله. هذا الكورس يزور كل فرع زيارة مؤسسة ثم يرشدك للتعمق.",
    ],
    explanationEn: [
      "Computation is the systematic transformation of inputs to outputs by precise rules: sorting names, compressing an image, routing a network packet, training a model. An algorithm is the recipe of steps itself, independent of language and machine; a program is its realization in a language the computer understands. This separation of idea from realization is the heart of computer science: one search algorithm runs on a phone, a server, and paper.",
      "Abstraction hides detail behind a clear interface: you press Save without knowing disk sectors, and call a sort function without knowing its inner steps. Every system layer abstracts the one below: logic gates make a processor, an operating system manages it, a programming language addresses it, an application serves the user. Whoever understands the layers diagnoses faults and chooses tools without flailing.",
      "Computational thinking is a transferable skill: decompose a problem, spot patterns, abstract its essence, and formulate an executable, evaluable algorithm. It applies to scheduling study or organizing a warehouse as it does to a program. Computer science adds deep theoretical questions: does an algorithm exist at all? What does it cost in time and memory? Is the solution always correct?",
      "The field is wide: algorithms and data structures, architecture and operating systems, networks and security, languages and compilers, databases, artificial intelligence, theory of computation, human-computer interaction. Programming is the field's tool, not the whole field, as writing is literature's tool, not all of literature. This course visits each branch foundationally, then guides your deepening.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما علوم الحاسوب؟",
            "en": "From zero, no background 1: what is computer science?"
          },
          "paragraphs": {
            "ar": [
              "كيف يعمل الحاسوب والبرامج من الداخل: بيانات ومنطق وخوارزميات، من الصفر المطلق.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات علوم الحاسوب خطوة بخطوة",
            "en": "From zero 2: set up computer science tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت للبدء؛ ورقة وقلم وحاسوب يكفيان، ولاحقًا لغة برمجة للتجربة.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في علوم الحاسوب",
            "en": "From zero 3: your first practical success in computer science"
          },
          "paragraphs": {
            "ar": [
              "اكتب خطوات صنع كوب شاي بترتيب دقيق؛ هذه خوارزمية، وأنت بدأت التفكير الحاسوبي.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: البيانات والمنطق ثم الخوارزميات وهياكل البيانات ثم المعمارية والأنظمة ومعالجة الأخطاء ثم النظرية المتقدمة. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "من المشكلة إلى الحوسبة: مثال فرز وبحث (From problem to computation)",
          en: "From problem to computation: sorting and searching",
        },
        paragraphs: {
          ar: [
            "مكتبة فيها ألف كتاب بلا ترتيب: البحث عن عنوان يفحص كتابا كتابا في أسوأ حال ألف خطوة. رتبها أبجديا مرة واحدة ثم ابحث بتقسيم النطاق نصفا كل مرة: عشر خطوات فقط. نفس البيانات ونفس السؤال، لكن التمثيل والخوارزمية غيّرا الكلفة مئة ضعف. هذا هو جوهر المجال: ليس «هل يعمل؟» بل «بأي كلفة ويتوسع كيف؟».",
            "لاحظ أن الفرز نفسه له كلفة تدفع مرة لتوفير متكرر: مقايضة (Trade-off) نموذجية. علوم الحاسوب مليئة بالمقايضات: وقت مقابل ذاكرة، بساطة مقابل سرعة، أمان مقابل سهولة. المهندس الجيد يسمي المقايضة ويبرر اختياره بالأرقام لا بالذوق.",
          ],
          en: [
            "A library of a thousand unordered books: finding a title checks book by book, a thousand steps worst case. Sort alphabetically once, then search by halving the range: ten steps only. Same data, same question, but representation and algorithm changed the cost a hundredfold. That is the field's essence: not merely does it work, but at what cost and how does it scale?",
            "Note sorting itself has a cost paid once for repeated savings: a typical trade-off. Computer science is full of trade-offs: time versus memory, simplicity versus speed, security versus ease. A good engineer names the trade-off and justifies the choice with numbers, not taste.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'books = ["algorithms", "biology", "chemistry", "databases", "networks"]\ntarget = "databases"\nsteps = 0\nlo, hi = 0, len(books) - 1\nwhile lo <= hi:\n    steps += 1\n    mid = (lo + hi) // 2\n    if books[mid] == target:\n        print("found at", mid, "in", steps, "steps")\n        break\n    elif books[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
          explanation: {
            ar: "بحث ثنائي في قائمة مرتبة: كل خطوة تستبعد النصف.",
            en: "Binary search in a sorted list: each step discards half.",
          },
          expectedOutput: "found at 3 in 2 steps",
        },
        table: {
          title: {
            ar: "قرار: أي سؤال تسأله عن أي حل؟ (Decision: which question to ask about any solution?)",
            en: "Decision: which question to ask about any solution?",
          },
          headers: {
            ar: ["السؤال", "ماذا يكشف", "مثال"],
            en: ["Question", "What it reveals", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هل هو صحيح دائما؟",
                "حدود الحل وحالاته الحدية",
                "قائمة فارغة أو عنصر واحد",
              ],
              cellsEn: [
                "Is it always correct?",
                "Solution limits and edge cases",
                "Empty list or single item",
              ],
            },
            {
              cellsAr: [
                "كم يكلف وقتا وذاكرة؟",
                "قابلية التوسع مع نمو البيانات",
                "ألف عنصر اليوم ومليون غدا",
              ],
              cellsEn: [
                "What time and memory cost?",
                "Scalability as data grows",
                "A thousand items today, a million tomorrow",
              ],
            },
            {
              cellsAr: [
                "ما التمثيل الأنسب؟",
                "سرعة العمليات المتكررة",
                "مرتب للبحث، مجزأ للإدراج",
              ],
              cellsEn: [
                "Which representation fits?",
                "Speed of repeated operations",
                "Sorted for search, hashed for insert",
              ],
            },
            {
              cellsAr: [
                "ما المقايضة المقبولة؟",
                "تبرير هندسي موثق",
                "ذاكرة أكثر مقابل رد أسرع",
              ],
              cellsEn: [
                "Which trade-off is acceptable?",
                "Documented engineering justification",
                "More memory for faster response",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الخوارزمية قبل الشيفرة",
            en: "Note: algorithm before code",
          },
          body: {
            ar: "صمم الخطوات وكلفتها على ورقة أولا؛ الشيفرة ترجمة لاحقة لفكرة واضحة، لا مكان لاكتشاف الفكرة بالتجربة العمياء.",
            en: "Design steps and cost on paper first; code is a later translation of a clear idea, not where ideas are discovered by blind trial.",
          },
        },
      },
      {
        title: {
          ar: "طبقات النظام من البت إلى التطبيق (System layers from bit to application)",
          en: "System layers from bit to application",
        },
        paragraphs: {
          ar: [
            "تخيل إرسال صورة لصديق: التطبيق يضغطها، نظام التشغيل يجدول العملية ويدير الذاكرة، المعالج ينفذ مليارات التعليمات، الشبكة تقسمها حزمًا، وبروتوكولات تضمن وصولها، وجهاز صديقك يعكس الرحلة. كل طبقة تتحدث مع جارتيها بواجهة وتجهل تفاصيل البعيدات. عطل في أي طبقة يظهر للمستخدم «التطبيق لا يعمل» لكن التشخيص يبدأ بتحديد الطبقة.",
            "هذا الكورس مرتب كالطبقات تقريبا: تمثيل بيانات ومنطق في الأسفل، ثم خوارزميات، فمعمارية وأنظمة تشغيل، فشبكات ولغات ومترجمات وأمن وقواعد بيانات، ثم نظرية وتاريخ وأخلاقيات وخارطة طريق. كل درس يبني على سابقه ويشير للكورس المتخصص الذي يعمقه.",
          ],
          en: [
            "Imagine sending a photo to a friend: the app compresses it, the operating system schedules the process and manages memory, the processor executes billions of instructions, the network splits it into packets, protocols guarantee arrival, and your friend's device reverses the journey. Each layer talks to its neighbors through an interface and ignores distant details. A fault in any layer looks like the app is broken, but diagnosis starts by locating the layer.",
            "This course is ordered roughly like the layers: data representation and logic at the bottom, then algorithms, architecture and operating systems, networks, languages, compilers, security, and databases, then theory, history, ethics, and a roadmap. Each lesson builds on the previous and points to the specialized course that deepens it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'layers = ["application", "programming language", "operating system",\n          "architecture (CPU/memory)", "logic gates", "bits (0/1)"]\nfor i, layer in enumerate(layers, 1):\n    print(i, layer)\nprint("each layer abstracts the one below it")',
          explanation: {
            ar: "طبقات النظام: كل طبقة تجريد فوق التي تحتها.",
            en: "System layers: each abstracts the one below.",
          },
          expectedOutput: `1 application
2 programming language
3 operating system
4 architecture (CPU/memory)
5 logic gates
6 bits (0/1)
each layer abstracts the one below it`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدد الطبقة قبل إصلاح العطل",
            en: "Tip: locate the layer before fixing",
          },
          body: {
            ar: "بطء تطبيق قد يكون خوارزمية أو ذاكرة أو شبكة أو قرصا؛ قياس الطبقة الصحيحة يوفر ساعات تخمين.",
            en: "A slow app may be algorithm, memory, network, or disk; measuring the right layer saves hours of guessing.",
          },
        },
      },
      {
        title: {
          ar: "علوم الحاسوب وجيرانها: حدود واضحة (Computer science and its neighbors)",
          en: "Computer science and its neighbors: clear boundaries",
        },
        paragraphs: {
          ar: [
            "البرمجة حرفة بناء البرامج، وعلوم الحاسوب علم الحوسبة الذي يغذيها بالنظرية والخوارزميات. تقنية المعلومات تشغل الأنظمة وتدعم المستخدمين، وهندسة البرمجيات تدير بناء منتجات كبيرة بفرق وعمليات وجودة، وهندسة الحاسوب تصمم العتاد. الحدود متداخلة في سوق العمل لكن فهمها يساعدك اختيار دراسة ومهنة.",
            "لا تحتاج حسم مهنتك اليوم؛ تحتاج أساسا مشتركا قويا: تمثيل ومنطق وخوارزميات وأنظمة. كل الفروع تتقاسم هذا الأساس، والانتقال بينها لاحقا أسهل بكثير لمن بناه. من يقفز لإطار عمل رائج بلا أساس يتعثر عند أول مشكلة غير مألوفة.",
          ],
          en: [
            "Programming is the craft of building programs; computer science is the science of computation feeding it theory and algorithms. IT operates systems and supports users, software engineering manages building large products with teams, process, and quality, and computer engineering designs hardware. Boundaries overlap in the job market, but understanding them helps choose study and career.",
            "You need not settle your career today; you need a strong shared foundation: representation, logic, algorithms, and systems. All branches share it, and moving between them later is far easier for whoever built it. Whoever jumps to a trendy framework without foundations stumbles at the first unfamiliar problem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'fields = {\n    "computer science": "what can be computed, at what cost",\n    "programming": "building programs that work",\n    "IT": "operating systems and supporting users",\n    "software engineering": "large products with teams and quality",\n}\nfor name, focus in fields.items():\n    print(f"{name:22s} {focus}")',
          explanation: {
            ar: "حدود المجالات المتجاورة باختصار.",
            en: "Boundaries of neighboring fields in brief.",
          },
          expectedOutput:
            `computer science       what can be computed, at what cost
programming            building programs that work
IT                     operating systems and supporting users
software engineering   large products with teams and quality`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إطار عمل ليس أساسا",
            en: "Warning: a framework is not a foundation",
          },
          body: {
            ar: "الأطر تتغير كل سنوات؛ الخوارزميات والأنظمة والمنطق تبقى. استثمر في الباقي واجعل الرائج طبقة فوقه.",
            en: "Frameworks change every few years; algorithms, systems, and logic endure. Invest in the enduring and make trends a layer above.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: علوم الحاسوب هي إتقان لغة برمجة",
          en: "Mistake: computer science is mastering a language",
        },
        body: {
          ar: "اللغة أداة؛ من يعرف لغة واحدة بلا خوارزميات وأنظمة كمن يعرف قاموسا بلا أفكار. تعلم المفاهيم وستتنقل بين اللغات بسهولة.",
          en: "A language is a tool; knowing one without algorithms and systems is like knowing a dictionary without ideas. Learn concepts and you will move between languages easily.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحاسوب أسرع دائما فلا تهم الخوارزمية",
          en: "Mistake: computers are fast so algorithms do not matter",
        },
        body: {
          ar: "خوارزمية تربيعية على مليون عنصر تريليون خطوة؛ أسرع معالج لا ينقذها. النمو يهزم السرعة الخام دائما.",
          en: "A quadratic algorithm on a million items is a trillion steps; the fastest processor cannot save it. Growth always beats raw speed.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: التجريد يعني تجاهل ما تحت",
          en: "Mistake: abstraction means ignoring what is below",
        },
        body: {
          ar: "التجريد يخفي التفاصيل للاستخدام اليومي، لكن عند الأداء والأعطال والأمن تعود الطبقات السفلى لتطالب بفهمها.",
          en: "Abstraction hides detail for daily use, but in performance, faults, and security the lower layers return demanding understanding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فكك مهمة يومية حاسوبيا (Exercise: decompose a daily task computationally)",
          en: "Exercise: decompose a daily task computationally",
        },
        prompt: {
          ar: "اختر مهمة (تنظيم صور، جدولة مذاكرة، ترتيب مكتبة) وفككها: مدخلات ومخرجات وخطوات وأنماط ومقايضة واحدة.",
          en: "Pick a task (organizing photos, scheduling study, arranging a library) and decompose it: inputs, outputs, steps, patterns, and one trade-off.",
        },
        requirements: {
          ar: [
            "مدخلات ومخرجات محددة كتابة.",
            "خطوات مرقمة قابلة لتنفيذ شخص آخر.",
          ],
          en: [
            "Written inputs and outputs.",
            "Numbered steps another person could execute.",
          ],
        },
        hint: {
          ar: "إذا احتاج المنفذ أن يسألك، فالخطوة ناقصة التجريد أو التفصيل.",
          en: "If the executor must ask you, a step lacks abstraction or detail.",
        },
        solution: {
          language: "python",
          code: 'task = "organize 500 photos"\ninputs = ["photo files", "dates", "faces"]\noutputs = ["folders by year-month", "duplicates report"]\nsteps = ["read metadata", "group by date", "flag duplicates", "move files"]\nprint(task)\nprint("inputs:", inputs)\nprint("outputs:", outputs)\nfor i, s in enumerate(steps, 1):\n    print(i, s)',
          explanation: {
            ar: "تفكيك مكتوب يحول مهمة غامضة لخوارزمية.",
            en: "Written decomposition turns a vague task into an algorithm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ارسم طبقات تطبيق تستخدمه (Exercise: draw the layers of an app you use)",
          en: "Exercise: draw the layers of an app you use",
        },
        prompt: {
          ar: "اختر تطبيق مراسلة أو خرائط واكتب طبقاته من البت إلى الشاشة، ومثال عطل في كل طبقة.",
          en: "Pick a messaging or maps app and write its layers from bit to screen, with one fault example per layer.",
        },
        requirements: {
          ar: [
            "خمس طبقات على الأقل بترتيب صحيح.",
            "عطل محتمل لكل طبقة وكيف يظهر.",
          ],
          en: [
            "At least five layers in correct order.",
            "A possible fault per layer and how it appears.",
          ],
        },
        hint: {
          ar: "ابدأ من إصبعك على الشاشة وانزل طبقة طبقة.",
          en: "Start from your finger on the screen and descend layer by layer.",
        },
        solution: {
          language: "python",
          code: 'layers = [\n    ("application", "bug: message button does nothing"),\n    ("operating system", "app killed for memory"),\n    ("network", "packets lost, message delayed"),\n    ("architecture", "overheating throttles CPU"),\n    ("bits", "corrupted storage flips data"),\n]\nfor layer, fault in layers:\n    print(f"{layer:18s} {fault}")',
          explanation: {
            ar: "خريطة طبقات بأعطالها تجعل التشخيص منهجيا.",
            en: "A layer map with faults makes diagnosis systematic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "علوم الحاسوب دراسة الحوسبة: إمكانها وكلفتها وصحتها.",
      "الخوارزمية فكرة، والبرنامج تحقيقها بلغة وجهاز.",
      "التجريد والطبقات ينظمان كل نظام حاسوبي.",
      "المقايضات صريحة ومبررة بالأرقام علامة المهندس.",
      "الأساس المشترك يفتح كل فروع المجال لاحقا.",
    ],
    takeawaysEn: [
      "Computer science studies computation: possibility, cost, correctness.",
      "An algorithm is the idea; a program is its realization.",
      "Abstraction and layers organize every computing system.",
      "Explicit, number-justified trade-offs mark the engineer.",
      "A shared foundation opens every branch later.",
    ],
    glossary: [
      {
        term: "حوسبة (Computation)",
        definition: {
          ar: "حوسبة: تحويل منهجي مدخلات لمخرجات.",
          en: "Systematic transformation of inputs to outputs.",
        },
      },
      {
        term: "خوارزمية (Algorithm)",
        definition: {
          ar: "خوارزمية: خطوات دقيقة لحل مشكلة.",
          en: "Precise steps solving a problem.",
        },
      },
      {
        term: "تجريد (Abstraction)",
        definition: {
          ar: "تجريد: إخفاء تفاصيل خلف واجهة.",
          en: "Hiding detail behind an interface.",
        },
      },
      {
        term: "مقايضة (Trade-off)",
        definition: {
          ar: "مقايضة: مكسب مقابل كلفة واعية.",
          en: "A gain against a conscious cost.",
        },
      },
      {
        term: "تفكير حاسوبي (Computational thinking)",
        definition: {
          ar: "تفكير حاسوبي: تفكيك وأنماط وخوارزميات.",
          en: "Decomposition, patterns, algorithms.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض علوم حاسوب: طبقات وخوارزمية أولى\nlayers = ["bits", "gates", "CPU", "OS", "language", "application"]\nprint(" -> ".join(layers))\ndata = [7, 3, 9, 1]\nprint("max of", data, "is", max(data), "found by scanning once")',
    quiz: [
      {
        questionAr:
          "تطبيق بطيء عند نمو البيانات من ألف لمليون عنصر رغم خادم قوي. أول سؤال حاسوبي؟",
        questionEn:
          "An app slows as data grows from a thousand to a million items despite a strong server. First computer-science question?",
        optionsAr: [
          "ما كلفة الخوارزمية والتمثيل مع النمو؟",
          "ما لون واجهة التطبيق؟",
          "هل الخادم جديد بما يكفي؟",
          "كم عدد مستخدمي التطبيق؟",
        ],
        optionsEn: [
          "What do the algorithm and representation cost as data grows?",
          "What color is the interface?",
          "Is the server new enough?",
          "How many users does the app have?",
        ],
        answer: 0,
        explanationAr: "النمو يكشف كلفة الخوارزمية؛ العتاد لا ينقذ نموًا سيئًا.",
        explanationEn:
          "Growth exposes algorithmic cost; hardware cannot rescue bad growth.",
      },
      {
        questionAr: "استدعاء دالة فرز دون معرفة خطواتها الداخلية مثال على؟",
        questionEn:
          "Calling a sort function without knowing its inner steps exemplifies?",
        optionsAr: ["التشفير", "التجريد", "الضغط", "التوازي"],
        optionsEn: ["Encryption", "Abstraction", "Compression", "Parallelism"],
        answer: 1,
        explanationAr: "واجهة واضحة تخفي التفاصيل: هذا التجريد.",
        explanationEn: "A clear interface hiding detail: that is abstraction.",
      },
      {
        questionAr: "الفرق الجوهري بين الخوارزمية والبرنامج؟",
        questionEn: "The essential difference between algorithm and program?",
        optionsAr: [
          "لا فرق بينهما",
          "البرنامج أسرع دائمًا",
          "الخوارزمية خطوات مستقلة، والبرنامج تحقيقها بلغة وجهاز",
          "الخوارزمية تعمل على الهواتف فقط",
        ],
        optionsEn: [
          "No difference",
          "Programs are always faster",
          "An algorithm is independent steps; a program realizes them in a language on a machine",
          "Algorithms run only on phones",
        ],
        answer: 2,
        explanationAr: "الفكرة تسبق التحقيق وتتنقل بين اللغات والأجهزة.",
        explanationEn:
          "The idea precedes realization and moves across languages and machines.",
      },
      {
        questionAr: "أي وصف أدق لعلوم الحاسوب؟",
        questionEn: "Which description of computer science is most accurate?",
        optionsAr: [
          "إصلاح الحواسيب المعطلة",
          "حفظ أوامر لغة برمجة واحدة",
          "استخدام برامج المكتب بمهارة",
          "دراسة ما يمكن حسابه وبأي كلفة وتمثيل ونظام",
        ],
        optionsEn: [
          "Repairing broken computers",
          "Memorizing one language's commands",
          "Using office software skillfully",
          "Studying what can be computed, at what cost, with which representation and system",
        ],
        answer: 3,
        explanationAr: "المجال علم الحوسبة لا استخدام أدواتها فقط.",
        explanationEn:
          "The field is the science of computation, not merely using its tools.",
      },
    ],
  },
  {
    slug: "binary-data-representation",
    titleAr:
      "تمثيل البيانات: البت والبايت والثنائي والسداسي عشر والمكمل الثنائي (Data representation)",
    titleEn:
      "Data representation: bits, bytes, binary, hex, and two's complement",
    summaryAr:
      "كل شيء في الحاسوب أرقام ثنائية: نصوص وصور وأصوات وتعليمات. ستتقن التحويل بين العشري والثنائي والسداسي عشر، والأعداد الصحيحة غير الموقعة والموقعة بالمكمل الثنائي، والفيض وحدود النطاق، ولماذا 255 و65535 و2 أس 32 أرقام تلاحقك في كل نظام.",
    summaryEn:
      "Everything in a computer is binary numbers: text, images, sound, and instructions. You will master conversion between decimal, binary, and hexadecimal, unsigned and signed integers in two's complement, overflow and range limits, and why 255, 65535, and 2 to the 32 haunt every system.",
    duration: "80 دقيقة",
    source: "https://www.unicode.org/standard/standard.html",
    prerequisitesAr: [
      "الدرس السابق: طبقات النظام والبت في القاع.",
      "حساب مدرسي: قوى العدد 2 والجمع والطرح.",
      "آلة حاسبة أو Python للتحقق من تحويلاتك اليدوية.",
    ],
    prerequisitesEn: [
      "Previous lesson: system layers with bits at the bottom.",
      "School arithmetic: powers of two, addition, subtraction.",
      "A calculator or Python to verify hand conversions.",
    ],
    objectivesAr: [
      "تحويل أعداد بين عشري وثنائي وسداسي عشر يدويا وبرمجيا.",
      "حساب نطاق n بت غير موقعة وموقعة بالمكمل الثنائي.",
      "تمثيل عدد سالب بالمكمل الثنائي وقراءته عكسيا.",
      "تشخيص فيض الأعداد الصحيحة وآثاره العملية.",
      "قراءة سداسي عشر في الألوان والعناوين والبايتات.",
    ],
    objectivesEn: [
      "Convert numbers between decimal, binary, and hex by hand and code.",
      "Compute ranges of n unsigned and two's-complement signed bits.",
      "Represent a negative number in two's complement and read it back.",
      "Diagnose integer overflow and its practical effects.",
      "Read hex in colors, addresses, and bytes.",
    ],
    explanationAr: [
      "البت (Bit) وحدة المعلومة: 0 أو 1، حالة مفتاح مغلق أو مفتوح، جهد منخفض أو عال. البايت (Byte) ثمانية بتات وحدة التخزين العملية. بـn بت تمثل 2 أس n قيمة مختلفة: بايت واحد 256 قيمة من 0 إلى 255، وبايتان 65536، وأربعة بايتات نحو 4.29 مليار. كل حد في الحوسبة تقريبا قوة للعدد 2 متنكرة.",
      "الثنائي نظام عد بأساس 2: كل خانة قوة للعدد 2. العدد 13 هو 1101 لأن 8+4+0+1. السداسي عشر (Hexadecimal) أساس 16 بأرقام 0-9 وA-F، وكل خانة سداسية أربع بتات بالضبط، فيختصر البايت لخانتين: 255 هي FF و13 هي 0D. لهذا تراه في ألوان CSS وعناوين الذاكرة وبصمات التجزئة.",
      "الأعداد السالبة تمثل بالمكمل الثنائي (Two's Complement): اقلب البتات وأضف 1. في 8 بتات، ‎-1 هي 11111111 و‎-128 هي 10000000، والنطاق من ‎-128 إلى 127. جماله أن الجمع يعمل بنفس الدائرة للموجب والسالب، والصفر واحد لا صفران. البت الأعلى بت إشارة: 1 يعني سالبا في الموقعة.",
      "الفيض (Overflow) تجاوز النطاق: 255+1 في بايت غير موقع يلف إلى 0، و127+1 في موقعة يعطي ‎-128. ليست أخطاء نظرية: عدادات وعدادات زمن وعدادات مشاهدات فيضت في أنظمة حقيقية. اختيار عرض العدد (8/16/32/64 بت) قرار تصميم يوازن ذاكرة ونطاقا وأمانا، ولغات كـPython تخفيه بأعداد لا نهائية الدقة بكلفة أداء.",
    ],
    explanationEn: [
      "A bit is the unit of information: 0 or 1, a switch off or on, low or high voltage. A byte is eight bits, the practical storage unit. With n bits you represent 2 to the n distinct values: one byte 256 values from 0 to 255, two bytes 65536, four bytes about 4.29 billion. Nearly every limit in computing is a power of two in disguise.",
      "Binary is base-2 counting: each digit is a power of two. The number 13 is 1101 because 8+4+0+1. Hexadecimal is base 16 with digits 0-9 and A-F; each hex digit is exactly four bits, so a byte compresses to two digits: 255 is FF and 13 is 0D. Hence you see it in CSS colors, memory addresses, and hash fingerprints.",
      "Negative numbers use two's complement: flip the bits and add 1. In 8 bits, -1 is 11111111 and -128 is 10000000, range -128 to 127. Its beauty: addition uses the same circuit for positive and negative, and zero is unique. The top bit is the sign bit: 1 means negative in signed values.",
      "Overflow is exceeding the range: 255+1 in an unsigned byte wraps to 0, and 127+1 signed gives -128. Not theoretical: counters, timers, and view counts have overflowed in real systems. Choosing integer width (8/16/32/64 bits) is a design decision balancing memory, range, and safety; languages like Python hide it with arbitrary-precision integers at a performance cost.",
    ],
    sections: [
      {
        title: {
          ar: "التحويل اليدوي: عشري وثنائي وسداسي عشر (Hand conversion)",
          en: "Hand conversion: decimal, binary, and hex",
        },
        paragraphs: {
          ar: [
            "لتحويل عشري لثنائي اقسم على 2 واجمع البواقي عكسيا، أو فكك لقوى 2: 45 = 32+8+4+1 فهو 101101. للسداسي عشر قسم الثنائي مجموعات أربع من اليمين: 0010 1101 هي 2D. تدرب حتى تصبح 0-15 ثنائيا وسداسيا تلقائية، فهي أبجدية قراءة البايتات.",
            "وحدات الحجم تتبع قوى 2 في الذاكرة: كيلوبايت 1024 بايت تقنيا (KiB) بينما أقراص التسويق تستخدم 1000، فتبدو سعة القرص «ناقصة». معرفة الفرق تنقذك من اتهام الشركة ومن أخطاء تقدير السعة.",
          ],
          en: [
            "To convert decimal to binary divide by 2 collecting remainders in reverse, or decompose into powers of two: 45 = 32+8+4+1 so 101101. For hex split binary into groups of four from the right: 0010 1101 is 2D. Practice until 0-15 in binary and hex is automatic; it is the alphabet of reading bytes.",
            "Size units follow powers of two in memory: a kibibyte is 1024 bytes technically while disk marketing uses 1000, so disk capacity looks missing. Knowing the difference saves accusing the vendor and misestimating capacity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for n in [13, 45, 255, 256]:\n    print(n, format(n, "08b"), format(n, "02X"))\nprint("45 in binary:", bin(45), "hex:", hex(45))\nprint("0x2D =", 0x2D)',
          explanation: {
            ar: "تحويلات Python تؤكد حسابك اليدوي.",
            en: "Python conversions confirm hand calculation.",
          },
          expectedOutput: `13 00001101 0D
45 00101101 2D
255 11111111 FF
256 100000000 100
45 in binary: 0b101101 hex: 0x2d
0x2D = 45`,
        },
        table: {
          title: {
            ar: "قرار: كم بتًا تحتاج؟ (Decision: how many bits do you need?)",
            en: "Decision: how many bits do you need?",
          },
          headers: {
            ar: ["الحاجة", "البتات", "النطاق"],
            en: ["Need", "Bits", "Range"],
          },
          rows: [
            {
              cellsAr: ["لون قناة RGB", "8", "0 إلى 255"],
              cellsEn: ["RGB color channel", "8", "0 to 255"],
            },
            {
              cellsAr: ["منفذ شبكة", "16", "0 إلى 65535"],
              cellsEn: ["Network port", "16", "0 to 65535"],
            },
            {
              cellsAr: ["عنوان IPv4", "32", "نحو 4.29 مليار"],
              cellsEn: ["IPv4 address", "32", "About 4.29 billion"],
            },
            {
              cellsAr: ["حرارة موقعة صغيرة", "8 موقعة", "‎-128 إلى 127"],
              cellsEn: ["Small signed temperature", "8 signed", "-128 to 127"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احفظ قوى 2 حتى 2 أس 16",
            en: "Tip: memorize powers of two to 2^16",
          },
          body: {
            ar: "1،2،4،8،16،32،64،128،256،512،1024... حتى 65536؛ ستقرأ النطاقات والأحجام والأقنعة بلا آلة.",
            en: "1,2,4,8,16,32,64,128,256,512,1024... to 65536; you will read ranges, sizes, and masks without a calculator.",
          },
        },
      },
      {
        title: {
          ar: "المكمل الثنائي والجمع الموحد (Two's complement and unified addition)",
          en: "Two's complement and unified addition",
        },
        paragraphs: {
          ar: [
            "لماذا لا بت إشارة منفصل؟ لأنه يعطي صفرين (+0 و‎-0) ويعقد الدوائر. المكمل الثنائي يجعل ‎-x هو ما إذا أضفته إلى x أعطى صفرا مع تجاهل الحمل الخارج: 5 هي 00000101، و‎-5 هي 11111011، وجمعهما 00000000 مع حمل يرمى. دائرة جمع واحدة تخدم الجميع.",
            "قراءة بايت موقعة: إن كان البت الأعلى 1 اطرح 256: البايت 11111011 قيمته غير الموقعة 251 فالموقعة 251-256 = ‎-5. نفس البتات تفسير مختلف: التمثيل وحده لا معنى له بلا اتفاق على النوع، درس يعود في النصوص والملفات والبروتوكولات.",
          ],
          en: [
            "Why not a separate sign bit? It yields two zeros (+0 and -0) and complicates circuits. Two's complement makes -x whatever added to x gives zero ignoring carry out: 5 is 00000101, -5 is 11111011, their sum 00000000 with discarded carry. One adder circuit serves all.",
            "Reading a signed byte: if the top bit is 1 subtract 256: byte 11111011 unsigned is 251, signed 251-256 = -5. Same bits, different interpretation: representation alone is meaningless without agreement on type, a lesson returning in text, files, and protocols.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def to_signed(byte):\n    return byte - 256 if byte >= 128 else byte\nfor b in [5, 127, 128, 251, 255]:\n    print(format(b, "08b"), "unsigned", b, "signed", to_signed(b))\nprint("-5 in 8 bits:", format(256 - 5, "08b"))',
          explanation: {
            ar: "نفس البتات قراءتان: موقعة وغير موقعة.",
            en: "Same bits, two readings: signed and unsigned.",
          },
          expectedOutput: `00000101 unsigned 5 signed 5
01111111 unsigned 127 signed 127
10000000 unsigned 128 signed -128
11111011 unsigned 251 signed -5
11111111 unsigned 255 signed -1
-5 in 8 bits: 11111011`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النوع اتفاق لا خاصية بتات",
            en: "Note: type is agreement, not a bit property",
          },
          body: {
            ar: "البايتات لا تحمل معناها؛ البرنامج المتفق على التفسير هو المعنى. اختلاف الاتفاق يفسد البيانات بصمت.",
            en: "Bytes do not carry their meaning; the program agreeing on interpretation is the meaning. Mismatched agreement silently corrupts data.",
          },
        },
      },
      {
        title: {
          ar: "الفيض في الواقع واختيار العرض (Overflow in reality and choosing width)",
          en: "Overflow in reality and choosing width",
        },
        paragraphs: {
          ar: [
            "عداد مشاهدات 32 بت موقعة يقف عند 2.147 مليار؛ منصات فيديو اضطرت للترقية إلى 64 بت. أنظمة زمن 32 بت ثوان منذ 1970 تفيض عام 2038. لعبة أو حساس أو محفظة بفيض غير متوقع قد تنقلب قيمتها سالبة. الدفاع: عرض كاف، وفحص حدود، واختبارات قيم قصوى، ولغات آمنة من الفيض الصامت حيث يلزم.",
            "عمليات البتات (AND/OR/XOR/إزاحة) أدوات يومية: أقنعة صلاحيات، أعلام حالة، ضغط قيم صغيرة. الإزاحة يسارا ضرب في 2 ويمينا قسمة. ستقابلها في الشبكات والأنظمة والتشفير، فتعود هنا بذاكرة عضلية.",
          ],
          en: [
            "A signed 32-bit view counter stops at 2.147 billion; video platforms had to upgrade to 64 bits. 32-bit time systems counting seconds since 1970 overflow in 2038. A game, sensor, or wallet with unexpected overflow can flip negative. Defense: sufficient width, boundary checks, extreme-value tests, and overflow-safe languages where needed.",
            "Bitwise operations (AND/OR/XOR/shift) are daily tools: permission masks, status flags, packing small values. Shift left multiplies by two, right divides. You will meet them in networks, systems, and cryptography, so build muscle memory here.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# 8-bit unsigned overflow wraps around\nvalue = 255\nvalue = (value + 1) % 256\nprint("255 + 1 in a byte =", value)\n# أعلام إذن معبأة في بتات: قراءة=4، كتابة=2، تنفيذ=1\nperm = 4 | 2\nprint("perm bits:", format(perm, "03b"), "can write:", bool(perm & 2))',
          explanation: {
            ar: "فيض بايت وأعلام صلاحيات معبأة في بتات.",
            en: "Byte overflow and permission flags packed in bits.",
          },
          expectedOutput: `255 + 1 in a byte = 0
perm bits: 110 can write: True`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فيض صامت أخطر من عطل صريح",
            en: "Warning: silent overflow beats loud failure in danger",
          },
          body: {
            ar: "برنامج يتوقف يلفت الانتباه؛ قيمة انقلبت سالبة بصمت قد تمر لأسابيع في تقارير وقرارات.",
            en: "A crashing program draws attention; a value silently flipped negative may pass for weeks in reports and decisions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: 1 كيلوبايت يساوي 1000 دائمًا",
          en: "Mistake: 1 kilobyte is always 1000",
        },
        body: {
          ar: "في الذاكرة 1024 (KiB) وفي تسويق الأقراص 1000؛ حدد الوحدة قبل مقارنة السعات.",
          en: "In memory 1024 (KiB), in disk marketing 1000; name the unit before comparing capacities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البت الأعلى جزء من القيمة دائمًا",
          en: "Mistake: the top bit is always part of the value",
        },
        body: {
          ar: "في الموقعة هو إشارة؛ قراءة ‎-1 كـ255 أو العكس خطأ تفسير كلاسيكي في البروتوكولات.",
          en: "In signed values it is the sign; reading -1 as 255 or vice versa is a classic protocol interpretation bug.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: أعداد Python لا تفيض فلا مشكلة",
          en: "Mistake: Python integers never overflow so no problem",
        },
        body: {
          ar: "Python استثناء بكلفة أداء؛ قواعد البيانات والشبكات واللغات الأخرى تفرض عروضا ثابتة عند الحدود.",
          en: "Python is an exception at performance cost; databases, networks, and other languages impose fixed widths at boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول تحويلات يدوي (Exercise: hand conversion table)",
          en: "Exercise: hand conversion table",
        },
        prompt: {
          ar: "حول يدويا ثم تحقق برمجيا: 100 و200 و1024 و4095 إلى ثنائي وسداسي عشر، واكتب خطواتك.",
          en: "Convert by hand then verify in code: 100, 200, 1024, 4095 to binary and hex, writing your steps.",
        },
        requirements: {
          ar: ["تحويل يدوي موثق لكل عدد.", "تحقق برمجي يطابق اليدوي."],
          en: [
            "Documented hand conversion per number.",
            "Code verification matching by hand.",
          ],
        },
        hint: {
          ar: "فكك لقوى 2 الأقرب أولا.",
          en: "Decompose into nearest powers of two first.",
        },
        solution: {
          language: "python",
          code: "for n in [100, 200, 1024, 4095]:\n    print(n, bin(n)[2:], hex(n)[2:].upper())\n# by hand: 100 = 64+32+4 -> 1100100 -> 64 hex",
          explanation: {
            ar: "اليدوي يبني الحدس والبرمجي يؤكد.",
            en: "Hand work builds intuition, code confirms.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة عداد بايت (Exercise: simulate a byte counter)",
          en: "Exercise: simulate a byte counter",
        },
        prompt: {
          ar: "حاك عدادا 8 بتات يزيد 10 كل مرة من 240، واطبع متى يفيض ويلف، ثم اقترح عرضا آمنا لعداد مشاهدات عالمي.",
          en: "Simulate an 8-bit counter increasing by 10 from 240, print when it overflows and wraps, then propose a safe width for a global view counter.",
        },
        requirements: {
          ar: ["محاكاة تطبع اللف صراحة.", "تبرير عرض 64 بت بالأرقام."],
          en: [
            "Simulation printing the wrap explicitly.",
            "Numeric justification for 64 bits.",
          ],
        },
        hint: {
          ar: "اللف يحدث عند تجاوز 255.",
          en: "Wrap happens beyond 255.",
        },
        solution: {
          language: "python",
          code: 'value = 240\nfor step in range(4):\n    value = (value + 10) % 256\n    print("step", step + 1, "counter:", value)\nprint("global views need 64 bits: up to", 2**63 - 1)',
          explanation: {
            ar: "محاكاة صغيرة تكشف فيضا كبير الأثر.",
            en: "A small simulation exposes high-impact overflow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "n بت تمثل 2 أس n قيمة؛ البايت 256 قيمة.",
      "كل خانة سداسية عشر أربع بتات؛ البايت خانتان.",
      "المكمل الثنائي: اقلب وأضف 1، وجمع موحد وصفر واحد.",
      "الفيض يلف القيم بصمت؛ اختر العرض وافحص الحدود.",
      "البتات بلا اتفاق تفسير لا معنى لها.",
    ],
    takeawaysEn: [
      "n bits represent 2^n values; a byte 256.",
      "Each hex digit is four bits; a byte is two.",
      "Two's complement: flip and add 1, unified addition, one zero.",
      "Overflow wraps silently; choose width and check bounds.",
      "Bits without interpretation agreement are meaningless.",
    ],
    glossary: [
      {
        term: "بت (Bit / Byte)",
        definition: {
          ar: "بت: 0 أو 1؛ بايت: ثمانية بتات.",
          en: "Bit: 0 or 1; byte: eight bits.",
        },
      },
      {
        term: "سداسي عشر (Hexadecimal)",
        definition: {
          ar: "سداسي عشر: أساس 16، خانة لكل 4 بتات.",
          en: "Base 16, one digit per 4 bits.",
        },
      },
      {
        term: "مكمل ثنائي (Two's complement)",
        definition: {
          ar: "مكمل ثنائي: تمثيل السالب بقلب وإضافة 1.",
          en: "Negative representation: flip and add 1.",
        },
      },
      {
        term: "فيض (Overflow)",
        definition: {
          ar: "فيض: تجاوز نطاق النوع ولف القيمة.",
          en: "Exceeding type range and wrapping.",
        },
      },
      {
        term: "غير موقعة (Unsigned / Signed)",
        definition: {
          ar: "غير موقعة: لا سالب؛ موقعة: بسالب وموجب.",
          en: "Unsigned: no negatives; signed: both.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض علوم حاسوب: بايت واحد، قراءات كثيرة\nb = 0b11111011\nprint("binary", format(b, "08b"), "hex", format(b, "02X"))\nprint("unsigned", b, "signed", b - 256)',
    quiz: [
      {
        questionAr: "عداد 8 بتات غير موقع قيمته 255 ثم زاد واحدًا. النتيجة؟",
        questionEn:
          "An unsigned 8-bit counter at 255 increments by one. Result?",
        optionsAr: [
          "يصبح 256",
          "يلف إلى 0 بالفيض",
          "يتوقف البرنامج حتمًا",
          "يصبح ‎-1",
        ],
        optionsEn: [
          "Becomes 256",
          "Wraps to 0 by overflow",
          "The program must crash",
          "Becomes -1",
        ],
        answer: 1,
        explanationAr: "لا مكان لقيمة 256 في بايت فتلف.",
        explanationEn: "No room for 256 in a byte, so it wraps.",
      },
      {
        questionAr: "العدد السداسي عشر FF يساوي عشريًا؟",
        questionEn: "Hex FF equals in decimal?",
        optionsAr: ["256", "15", "255", "127"],
        optionsEn: ["256", "15", "255", "127"],
        answer: 2,
        explanationAr: "F هي 15، و15×16+15 = 255.",
        explanationEn: "F is 15, and 15x16+15 = 255.",
      },
      {
        questionAr: "بايت موقعة 11111111 قيمتها؟",
        questionEn: "Signed byte 11111111 has value?",
        optionsAr: ["255", "‎-128", "0", "‎-1"],
        optionsEn: ["255", "-128", "0", "-1"],
        answer: 3,
        explanationAr: "بالمكمل الثنائي كل البتات 1 هي ‎-1.",
        explanationEn: "In two's complement all ones is -1.",
      },
      {
        questionAr: "كم قيمة مختلفة تمثل 16 بتًا؟",
        questionEn: "How many distinct values do 16 bits represent?",
        optionsAr: ["65536", "16000", "32768", "256"],
        optionsEn: ["65536", "16000", "32768", "256"],
        answer: 0,
        explanationAr: "2 أس 16 تساوي 65536.",
        explanationEn: "2 to the 16 equals 65536.",
      },
    ],
  },
  {
    slug: "floating-point-text-media-compression",
    titleAr:
      "الأعداد العشرية والنصوص والوسائط: عائم وUnicode وصور وضغط (Decimals, text, and media)",
    titleEn:
      "Decimals, text, and media: floating point, Unicode, images, and compression",
    summaryAr:
      "بعد الأعداد الصحيحة: كيف يمثل الحاسوب 0.1 والعربية والإيموجي وصورة وأغنية؟ معيار IEEE 754 للعائم ومفاجآته، وUnicode وUTF-8 وحروف العالم، وبكسلات وعينات صوت، وضغط بلا فقد وبفقد، ولماذا لا تقارن العائم بالمساواة ولا تعد حروف النص بطول بايتاته.",
    summaryEn:
      "After integers: how does a computer represent 0.1, Arabic, emoji, a photo, and a song? The IEEE 754 floating-point standard and its surprises, Unicode and UTF-8 for world scripts, pixels and audio samples, lossless and lossy compression, and why you never compare floats for equality nor count text characters by byte length.",
    duration: "85 دقيقة",
    source: "https://home.unicode.org/",
    prerequisitesAr: [
      "الدرس السابق: بتات وبايتات وأعداد صحيحة.",
      "كسور عشرية بسيطة وفكرة الترميز.",
      "نص عربي وإيموجي في هاتفك كأمثلة حية.",
    ],
    prerequisitesEn: [
      "Previous lesson: bits, bytes, and integers.",
      "Simple decimal fractions and the idea of encoding.",
      "Arabic text and emoji on your phone as live examples.",
    ],
    objectivesAr: [
      "شرح لماذا 0.1 + 0.2 لا يساوي 0.3 تماما في العائم.",
      "اختيار تمثيل مال صحيح: قروش صحيحة أو عشري ثابت.",
      "شرح Unicode وUTF-8 وفرق الحرف عن البايت.",
      "حساب حجم صورة وصوت خام من أبعادهما.",
      "التمييز بين ضغط بلا فقد وبفقد واختيار لكل وسيط.",
    ],
    objectivesEn: [
      "Explain why 0.1 + 0.2 is not exactly 0.3 in floating point.",
      "Choose correct money representation: integer cents or fixed decimal.",
      "Explain Unicode and UTF-8 and character versus byte.",
      "Compute raw image and audio size from dimensions.",
      "Distinguish lossless and lossy compression and choose per medium.",
    ],
    explanationAr: [
      "الأعداد العائمة (Floating Point) بمعيار IEEE 754 تمثل العدد إشارة وأسا وكسرا بثنائي، كترميز علمي. مشكلتها أن كسورا عشرية بسيطة كـ0.1 لا تمثل تماما بثنائي محدود، كما لا يمثل ثلث تماما بعشري محدود. فتتراكم أخطاء تقريب صغيرة: 0.1+0.2 يعطي 0.30000000000000004. ليست عيبا بل مقايضة: نطاق هائل وسرعة مقابل دقة تقريبية.",
      "القاعدة العملية: لا تقارن عائما بمساواة تامة بل بتسامح، ولا تمثل مالا بعائم أبدا؛ استخدم أصغر وحدة صحيحة (قروش) أو نوعا عشريا ثابتا. وفي العلم والرسوميات العائم ممتاز لأن الخطأ النسبي الضئيل مقبول. اختيار التمثيل حسب طبيعة البيانات لا عادة اللغة.",
      "النصوص: Unicode يعطي كل حرف في لغات العالم رقما (Code Point): العربية والإيموجي والرياضيات. UTF-8 يرمز الرقم ببايت إلى أربعة: ASCII بايت واحد، والعربية غالبا بايتان، والإيموجي أربعة. لذا طول النص بالحروف غير طوله بالبايتات، وقص البايتات عشوائيا قد يقطع حرفا. الترميز الخاطئ ينتج «حروفا مشوهة» رأيتها حتما.",
      "الصور شبكة بكسلات لكل منها لون RGB بثلاثة بايتات غالبا، والصوت عينات (Samples) آلافا في الثانية. الخام ضخم: صورة 4000×3000 نحو 36 ميغابايت. الضغط بلا فقد (PNG وZIP) يستعيد الأصل تماما باستغلال التكرار، وبفقد (JPEG وMP3) يرمي تفاصيل لا تلحظها الحواس فيصغر كثيرا ولا يعود الأصل. اختيارك حسب: أرشفة ووثائق بلا فقد، توزيع وسائط بفقد مدروس.",
    ],
    explanationEn: [
      "Floating point (IEEE 754) represents a number as sign, exponent, and fraction in binary, like scientific notation. Its catch: simple decimal fractions like 0.1 cannot be represented exactly in finite binary, as a third cannot in finite decimal. Small rounding errors accumulate: 0.1+0.2 gives 0.30000000000000004. Not a defect but a trade-off: huge range and speed for approximate precision.",
      "Practical rule: never compare floats for exact equality but with tolerance, and never represent money in float; use smallest integer units (cents) or a fixed decimal type. In science and graphics float is excellent because tiny relative error is acceptable. Choose representation by data nature, not language habit.",
      "Text: Unicode assigns every character in world scripts a number (code point): Arabic, emoji, mathematics. UTF-8 encodes it in one to four bytes: ASCII one byte, Arabic usually two, emoji four. So text length in characters differs from bytes, and slicing bytes randomly can cut a character. Wrong encoding produces the garbled text you have surely seen.",
      "Images are pixel grids each with RGB color, usually three bytes; audio is samples thousands per second. Raw is huge: a 4000x3000 photo about 36 megabytes. Lossless compression (PNG, ZIP) restores the original exactly by exploiting repetition; lossy (JPEG, MP3) discards detail senses barely notice, shrinking greatly with no return. Choose by purpose: archives and documents lossless, media distribution thoughtfully lossy.",
    ],
    sections: [
      {
        title: {
          ar: "العائم عمليا: تقريب ومال وتسامح (Floating point in practice)",
          en: "Floating point in practice: rounding, money, tolerance",
        },
        paragraphs: {
          ar: [
            "جرب بنفسك: اطبع 0.1+0.2 بدقة كاملة وسترى الذيل. الحلول: تقريب للعرض، مقارنة بتسامح (فرق أصغر من 1e-9)، وتمثيل مال بقروش صحيحة تجمع وتطرح بدقة تامة. بنوك ومتاجر لا تتسامح مع فلس ضائع في ملايين العمليات.",
            "أيضا العائم له قيم خاصة: لا نهاية عند القسمة على صفر في بعض اللغات، وNaN لنتائج غير معرفة كجذر سالب، وصفر موجب وسالب. معرفتها تمنع حيرة عند ظهورها في بيانات حقيقية.",
          ],
          en: [
            "Try it: print 0.1+0.2 at full precision and see the tail. Solutions: round for display, compare with tolerance (difference under 1e-9), and represent money in integer cents adding exactly. Banks and stores do not tolerate a lost cent across millions of operations.",
            "Float also has special values: infinity on division by zero in some languages, NaN for undefined results like square root of negative, and positive and negative zero. Knowing them prevents confusion in real data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print(0.1 + 0.2)\nprint(0.1 + 0.2 == 0.3)\nprint(abs((0.1 + 0.2) - 0.3) < 1e-9)\nprice_cents = 1999 + 1  # مال كسنتات صحيحة\nprint("total cents:", price_cents)',
          explanation: {
            ar: "تقريب العائم وتسامح المقارنة ومال صحيح.",
            en: "Float rounding, tolerant comparison, integer money.",
          },
          expectedOutput: `0.30000000000000004
False
True
total cents: 2000`,
        },
        table: {
          title: {
            ar: "قرار: أي تمثيل لأي عدد؟ (Decision: which representation for which number?)",
            en: "Decision: which representation for which number?",
          },
          headers: {
            ar: ["البيانات", "التمثيل", "السبب"],
            en: ["Data", "Representation", "Why"],
          },
          rows: [
            {
              cellsAr: ["أسعار وفواتير", "قروش صحيحة", "دقة تامة ومحاسبة"],
              cellsEn: [
                "Prices and invoices",
                "Integer cents",
                "Exactness and accounting",
              ],
            },
            {
              cellsAr: [
                "قياسات علمية",
                "عائم 64 بت",
                "نطاق هائل وخطأ نسبي مقبول",
              ],
              cellsEn: [
                "Scientific measures",
                "64-bit float",
                "Huge range, acceptable relative error",
              ],
            },
            {
              cellsAr: ["عدادات ومعرفات", "صحيح بعرض كاف", "لا كسور ولا تقريب"],
              cellsEn: [
                "Counters and IDs",
                "Sufficient-width integer",
                "No fractions or rounding",
              ],
            },
            {
              cellsAr: ["إحداثيات رسومية", "عائم 32 بت", "سرعة وذاكرة على GPU"],
              cellsEn: [
                "Graphics coordinates",
                "32-bit float",
                "GPU speed and memory",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المال لا يمثل بعائم أبدًا",
            en: "Warning: never represent money in float",
          },
          body: {
            ar: "فروق تقريب تتراكم وتصبح فروق محاسبية حقيقية؛ قروش صحيحة أو عشري ثابت دائمًا.",
            en: "Rounding differences accumulate into real accounting differences; integer cents or fixed decimal always.",
          },
        },
      },
      {
        title: {
          ar: "Unicode وUTF-8: حروف العالم في بايتات (Unicode and UTF-8)",
          en: "Unicode and UTF-8: world scripts in bytes",
        },
        paragraphs: {
          ar: [
            "حرف «س» رقمه U+0633 ويرمز UTF-8 ببايتين، والإيموجي 😀 أربعة بايتات، والحرف اللاتيني A بايت واحد. نص عربي من 100 حرف نحو 200 بايت. قواعد البيانات والواجهات والملفات يجب أن تتفق UTF-8 من الطرف للطرف وإلا تشوهت العربية، وهو خطأ شائع في أنظمة قديمة افترضت ASCII.",
            "أيضا بعض «الحروف» الظاهرة مركبة: حرف مع تشكيل أو إيموجي عائلة بسلسلة رموز. عد الحروف للمستخدم أعقد من عد الرموز، ومكتبات Unicode تعالج التجميعات. لا تخترع معالجة نصوص بايتية بنفسك أبدا.",
          ],
          en: [
            "The letter seen is U+0633 encoded in two UTF-8 bytes, the emoji in four, Latin A in one. Arabic text of 100 characters is about 200 bytes. Databases, interfaces, and files must agree UTF-8 end to end or Arabic garbles, a common bug in old systems assuming ASCII.",
            "Also some visible characters are composite: a letter with diacritic or a family emoji as a symbol sequence. Counting user-perceived characters is harder than counting code points, and Unicode libraries handle grapheme clusters. Never invent byte-wise text processing yourself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for text in ["A", "س", "😀", "سلام"]:\n    encoded = text.encode("utf-8")\n    print(text, "chars:", len(text), "bytes:", len(encoded), encoded.hex())',
          explanation: {
            ar: "حروف مقابل بايتات في UTF-8.",
            en: "Characters versus bytes in UTF-8.",
          },
          expectedOutput: `A chars: 1 bytes: 1 41
س chars: 1 bytes: 2 d8b3
😀 chars: 1 bytes: 4 f09f9880
سلام chars: 4 bytes: 8 d8b3d984d8a7d985`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: UTF-8 في كل مكان دائمًا",
            en: "Tip: UTF-8 everywhere, always",
          },
          body: {
            ar: "ملفات وقواعد بيانات وواجهات وصفحات: اتفاق واحد يمنع تشوه العربية والإيموجي من الأساس.",
            en: "Files, databases, interfaces, pages: one agreement prevents Arabic and emoji garbling at the root.",
          },
        },
      },
      {
        title: {
          ar: "وسائط خام وضغط: حساب واختيار (Raw media and compression)",
          en: "Raw media and compression: compute and choose",
        },
        paragraphs: {
          ar: [
            "احسب قبل أن ترسل: صورة 1920×1080 بثلاثة بايتات للبكسل نحو 6.2 ميغابايت خاما، وJPEG يضغطها لمئات الكيلوبايتات بفقد غير ملحوظ. صوت ستيريو 44100 عينة × بايتين × قناتين نحو 176 كيلوبايت للثانية، وMP3 بعشرها تقريبا. فهم الخام يجعل أحجام الملفات متوقعة لا سحرية.",
            "الضغط بلا فقد يستغل التكرار والأنماط: نصوص وشيفرة تنضغط بشدة، وعشوائي مشفر لا ينضغط أصلا. قاعدة: اضغط قبل التشفير لا بعده، لأن المشفر يبدو عشوائيا. وكل إعادة حفظ JPEG تفقد جودة إضافية؛ احتفظ بالأصل.",
          ],
          en: [
            "Compute before sending: a 1920x1080 image at three bytes per pixel is about 6.2 megabytes raw, JPEG compresses to hundreds of kilobytes with unnoticeable loss. Stereo audio at 44100 samples x two bytes x two channels is about 176 kilobytes per second, MP3 about a tenth. Understanding raw makes file sizes predictable, not magical.",
            "Lossless compression exploits repetition and patterns: text and code compress strongly, encrypted randomness barely at all. Rule: compress before encrypting, not after, because ciphertext looks random. And every JPEG re-save loses more quality; keep the original.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'width, height = 1920, 1080\nraw = width * height * 3\nprint("raw image bytes:", raw, "MB:", round(raw / 1_000_000, 1))\naudio = 44100 * 2 * 2\nprint("raw audio bytes per second:", audio)',
          explanation: {
            ar: "حجم صورة وصوت خام بالحساب المباشر.",
            en: "Raw image and audio size by direct calculation.",
          },
          expectedOutput: `raw image bytes: 6220800 MB: 6.2
raw audio bytes per second: 176400`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بفقد لا يعود أبدًا",
            en: "Note: lossy never comes back",
          },
          body: {
            ar: "JPEG وMP3 يرميان معلومة نهائيًا؛ للأرشيف والمصدر احتفظ بلا فقد ووزع نسخًا مضغوطة.",
            en: "JPEG and MP3 discard information permanently; for archives and masters keep lossless and distribute compressed copies.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة عائم بمساواة تامة",
          en: "Mistake: comparing floats for exact equality",
        },
        body: {
          ar: "استخدم تسامحا يناسب مقياس بياناتك، أو حول لصحيح إن كانت القيم متقطعة أصلا.",
          en: "Use tolerance fitting your data scale, or convert to integers if values are discrete anyway.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طول النص بالبايتات هو عدد حروفه",
          en: "Mistake: text byte length is its character count",
        },
        body: {
          ar: "العربية بايتان والإيموجي أربعة في UTF-8؛ حدود قواعد البيانات والواجهات يجب أن تحدد وحدتها.",
          en: "Arabic is two bytes and emoji four in UTF-8; database and interface limits must name their unit.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ضغط ملف مضغوط أو مشفر يصغره أكثر",
          en: "Mistake: compressing compressed or encrypted files shrinks more",
        },
        body: {
          ar: "لا تكرار متبقيا يستغل؛ قد يكبر الملف ببيانات وصفية. اضغط مرة واحدة قبل التشفير.",
          en: "No repetition remains to exploit; metadata may grow it. Compress once, before encryption.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فاتورة بلا أخطاء تقريب (Exercise: an invoice without rounding errors)",
          en: "Exercise: an invoice without rounding errors",
        },
        prompt: {
          ar: "احسب فاتورة ثلاث سلع بأسعار عشرية مرة بعائم ومرة بقروش، وقارن واشرح الفرق إن ظهر.",
          en: "Compute an invoice of three decimal-priced items once in float and once in cents, compare and explain any difference.",
        },
        requirements: {
          ar: [
            "حسابان متوازيان مطبوعان بدقة كاملة.",
            "استنتاج مكتوب أيهما تعتمد ولماذا.",
          ],
          en: [
            "Two parallel calculations printed at full precision.",
            "Written conclusion which to trust and why.",
          ],
        },
        hint: {
          ar: "اجرب أسعارا مثل 0.1 و0.2 و0.3.",
          en: "Try prices like 0.1, 0.2, 0.3.",
        },
        solution: {
          language: "python",
          code: 'items_float = [0.1, 0.2, 0.3]\nitems_cents = [10, 20, 30]\nprint("float total:", repr(sum(items_float)))\nprint("cents total:", sum(items_cents), "cents =", sum(items_cents) / 100)',
          explanation: {
            ar: "القروش تجمع بدقة تامة دائما.",
            en: "Cents always add exactly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قدر حجم وسائطك (Exercise: estimate your media sizes)",
          en: "Exercise: estimate your media sizes",
        },
        prompt: {
          ar: "احسب حجم صورة هاتفك خاما من أبعادها، ودقيقة صوت خام، وقارنهما بأحجام ملفات فعلية ونسبة الضغط.",
          en: "Compute your phone photo raw size from dimensions and one minute of raw audio, compare with actual file sizes and compression ratio.",
        },
        requirements: {
          ar: ["حساب خام موثق للصورة والصوت.", "نسبة ضغط فعلية من ملف حقيقي."],
          en: [
            "Documented raw calculation for image and audio.",
            "Actual compression ratio from a real file.",
          ],
        },
        hint: {
          ar: "أبعاد الصورة في خصائص الملف.",
          en: "Image dimensions are in file properties.",
        },
        solution: {
          language: "python",
          code: 'raw_photo = 4000 * 3000 * 3\nraw_minute = 44100 * 2 * 2 * 60\nprint("photo raw MB:", raw_photo / 1_000_000)\nprint("audio minute raw MB:", round(raw_minute / 1_000_000, 1))',
          explanation: {
            ar: "الخام المحسوب يجعل الضغط مفهوما.",
            en: "Computed raw makes compression understandable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العائم تقريبي بنطاق هائل؛ لا مساواة تامة ولا مال.",
      "Unicode أرقام حروف العالم وUTF-8 ترميزها المتغير.",
      "حرف عربي بايتان وإيموجي أربعة غالبا.",
      "الوسائط الخام ضخمة وتحسب من أبعادها.",
      "بلا فقد للأرشيف وبفقد مدروس للتوزيع.",
    ],
    takeawaysEn: [
      "Float is approximate with huge range; no exact equality, no money.",
      "Unicode numbers world characters; UTF-8 encodes variably.",
      "Arabic character two bytes, emoji four, usually.",
      "Raw media is huge and computed from dimensions.",
      "Lossless for archives, thoughtful lossy for distribution.",
    ],
    glossary: [
      {
        term: "عائم (Floating point)",
        definition: {
          ar: "عائم: إشارة وأس وكسر بمعيار IEEE 754.",
          en: "Sign, exponent, fraction per IEEE 754.",
        },
      },
      {
        term: "يونيكود (Unicode)",
        definition: {
          ar: "معيار ترقيم حروف لغات العالم.",
          en: "Standard numbering world-script characters.",
        },
      },
      {
        term: "ترميز UTF-8",
        definition: {
          ar: "ترميز Unicode ببايت لأربعة للحرف.",
          en: "Unicode encoding, one to four bytes per character.",
        },
      },
      {
        term: "بكسل (Pixel / Sample)",
        definition: {
          ar: "بكسل: نقطة صورة؛ عينة: قياس صوت لحظي.",
          en: "Pixel: image point; sample: instant audio measure.",
        },
      },
      {
        term: "ضغط بلا فقد / بفقد (Lossless / Lossy)",
        definition: {
          ar: "ضغط بلا فقد يستعيد الأصل؛ بفقد يرمي تفاصيل.",
          en: "Lossless restores original; lossy discards detail.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض علوم حاسوب: مفاجآت تمثيل\nprint("0.1 + 0.2 =", repr(0.1 + 0.2))\nword = "سلام"\nprint(word, len(word), "chars,", len(word.encode("utf-8")), "bytes")',
    quiz: [
      {
        questionAr: "سعر منتج 19.99 وخصم وحساب ضريبة في متجر. التمثيل الأسلم؟",
        questionEn:
          "A product price 19.99 with discount and tax in a store. Safest representation?",
        optionsAr: [
          "عائم 32 بت",
          "نص ثم تحويل عند العرض",
          "قروش صحيحة أو عشري ثابت",
          "عائم ومقارنة بمساواة",
        ],
        optionsEn: [
          "32-bit float",
          "Text converted at display",
          "Integer cents or fixed decimal",
          "Float with equality comparison",
        ],
        answer: 2,
        explanationAr: "المال يحتاج دقة تامة لا تقريب عائم.",
        explanationEn: "Money needs exactness, not float rounding.",
      },
      {
        questionAr: "نص عربي من 50 حرفًا خزن UTF-8 فصار نحو 100 بايت. التفسير؟",
        questionEn:
          "Arabic text of 50 characters stored as UTF-8 became about 100 bytes. Explanation?",
        optionsAr: [
          "تلف في الملف حتمًا",
          "العربية لا تدعمها الحواسيب",
          "ضغط فاشل ضاعف الحجم",
          "كل حرف عربي بايتان غالبًا في UTF-8",
        ],
        optionsEn: [
          "The file is certainly corrupt",
          "Computers do not support Arabic",
          "Failed compression doubled size",
          "Each Arabic character is usually two bytes in UTF-8",
        ],
        answer: 3,
        explanationAr: "ترميز متغير الطول: العربية بايتان.",
        explanationEn: "Variable-length encoding: Arabic takes two bytes.",
      },
      {
        questionAr: "أرشفة مستندات ممسوحة يجب استعادتها حرفيًا. الضغط؟",
        questionEn:
          "Archiving scanned documents that must restore exactly. Compression?",
        optionsAr: [
          "بلا فقد مثل PNG",
          "JPEG بجودة منخفضة",
          "MP3",
          "حذف الصفحات البيضاء فقط",
        ],
        optionsEn: [
          "Lossless such as PNG",
          "Low-quality JPEG",
          "MP3",
          "Deleting blank pages only",
        ],
        answer: 0,
        explanationAr: "الاستعادة التامة تتطلب بلا فقد.",
        explanationEn: "Exact restoration requires lossless.",
      },
      {
        questionAr: "لماذا 0.1 لا يمثل تمامًا في العائم الثنائي؟",
        questionEn: "Why is 0.1 not exact in binary floating point?",
        optionsAr: [
          "المعالج ضعيف الحساب",
          "كسور عشرية بسيطة قد تكون دورية لا نهائية بثنائي",
          "Python وحده يخطئ",
          "0.1 عدد غير حقيقي",
        ],
        optionsEn: [
          "The processor calculates poorly",
          "Simple decimal fractions can be infinite repeating in binary",
          "Only Python errs",
          "0.1 is not a real number",
        ],
        answer: 1,
        explanationAr: "كما الثلث دوري بعشري، العشر دوري بثنائي.",
        explanationEn:
          "As a third repeats in decimal, a tenth repeats in binary.",
      },
    ],
  },
];
