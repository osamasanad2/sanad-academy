import type { CourseLesson } from "@/data/course-types";

export const ctUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-computational-thinking",
    titleAr:
      "ما التفكير الحوسبي؟ مهارة حل المشكلات قبل الشيفرة (What is Computational Thinking?)",
    titleEn: "What is Computational Thinking? Problem Solving Before Code",
    summaryAr:
      "مدخل الكورس وعائلة علوم الحاسوب: التفكير الحوسبي (Computational Thinking) طريقة منظمة لفهم أي مشكلة وتحويلها إلى خطوات واضحة قابلة للتنفيذ والفحص، سواء نفّذها إنسان أو حاسوب. ستتعلم ركائزه الأربع: التفكيك (Decomposition) والتعرف على الأنماط (Pattern Recognition) والتجريد (Abstraction) وتصميم الخوارزمية (Algorithm Design)، ولماذا يسبق كتابة أي شيفرة.",
    summaryEn:
      "Entry to the course and the computer science family: computational thinking is a disciplined way to understand any problem and turn it into clear, executable, checkable steps, whether a human or a computer carries them out. You will learn its four pillars—decomposition, pattern recognition, abstraction, and algorithm design—and why it comes before writing any code.",
    duration: "75 دقيقة",
    source: "https://www.cs.cmu.edu/~15110-s13/Wing06-ct.pdf",
    prerequisitesAr: [
      "لا خبرة برمجة مطلوبة؛ أمثلة Python قصيرة تُشرح سطرًا سطرًا.",
      "فضول لحل مشكلات يومية ودراسية بطريقة منظمة.",
      "هذا الكورس يسبق كورسي الخوارزميات وهياكل البيانات ويهيئ لهما.",
    ],
    prerequisitesEn: [
      "No programming experience required; short Python examples are explained line by line.",
      "Curiosity about solving everyday and study problems systematically.",
      "This course precedes Algorithms and Data Structures and prepares you for them.",
    ],
    objectivesAr: [
      "تعريف التفكير الحوسبي وتمييزه عن البرمجة واستخدام الحاسوب.",
      "شرح الركائز الأربع بمثال يومي واحد.",
      "تطبيق الركائز على مشكلة صغيرة من أولها لآخرها.",
      "تحديد متى تحتاج المشكلة تفكيرًا حوسبيًا ومتى تكفي خبرة مباشرة.",
      "رسم خطة حل قبل لمس لوحة المفاتيح.",
    ],
    objectivesEn: [
      "Define computational thinking and distinguish it from programming and computer use.",
      "Explain the four pillars with one everyday example.",
      "Apply the pillars to a small problem end to end.",
      "Decide when a problem needs computational thinking and when direct experience suffices.",
      "Sketch a solution plan before touching the keyboard.",
    ],
    explanationAr: [
      "التفكير الحوسبي (Computational Thinking) ليس برمجة ولا استخدام تطبيقات؛ هو صياغة المشكلة بحيث يمكن حلها بخطوات دقيقة قابلة للتنفيذ والتحقق. صاغته جانيت وينغ (Jeannette Wing) عام 2006 مهارة أساسية لكل إنسان لا للمبرمجين فقط، لأن مشكلات الجدولة والتنظيم والقرار تتكرر في كل مهنة.",
      "ركائزه الأربع تعمل معًا: التفكيك (Decomposition) يقسم المشكلة الكبيرة أجزاء صغيرة، والتعرف على الأنماط (Pattern Recognition) يلاحظ ما تكرر من قبل، والتجريد (Abstraction) يبقي الجوهر ويخفي التفاصيل غير المؤثرة، وتصميم الخوارزمية (Algorithm Design) يرتب الخطوات ترتيبًا ينفّذ ويُفحص.",
      "مثال: تنظيم رحلة مدرسية. فكّكها إلى نقل وطعام وإشراف وميزانية، ولاحظ نمط رحلات سابقة ناجحة، وجرّد قائمة الطلاب إلى أعداد وفئات عمرية، ثم اكتب خطوات الحجز والدفع والانطلاق بترتيب ومواعيد. لم تكتب شيفرة بعد، لكنك حللت نصف المشكلة.",
      "قيمة المهارة أنها تنتقل: من يتقنها يتعلم البرمجة أسرع، ويشخّص الأعطال أهدأ، ويتحدث مع المهندسين بلغة دقيقة. الحاسوب ينفّذ بسرعة هائلة لكنه لا يفهم مشكلتك؛ فهمها وصياغتها عملك أنت، وهذا الكورس يدربك عليه درسًا درسًا حتى مشروع ختامي كامل.",
    ],
    explanationEn: [
      "Computational thinking is neither programming nor using apps; it is formulating a problem so it can be solved by precise, executable, verifiable steps. Jeannette Wing framed it in 2006 as a fundamental skill for everyone, not only programmers, because scheduling, organizing, and decision problems recur in every profession.",
      "Its four pillars work together: decomposition splits a large problem into small parts, pattern recognition notices what has repeated before, abstraction keeps the essence and hides irrelevant detail, and algorithm design orders steps so they can be executed and checked.",
      "Example: organizing a school trip. Decompose it into transport, food, supervision, and budget; notice the pattern of past successful trips; abstract the student list into counts and age groups; then write booking, payment, and departure steps in order with times. You have written no code yet, but solved half the problem.",
      "The skill transfers: mastering it speeds up learning programming, calms fault diagnosis, and lets you speak precisely with engineers. A computer executes at enormous speed but does not understand your problem; understanding and formulating it is your job, and this course trains you lesson by lesson to a full capstone.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قائمة مهام تُفكَّر قبل أن تُنفَّذ (Start here: an easy example first)",
          en: "Start here: an easy example first — a task list thought through before execution",
        },
        paragraphs: {
          ar: [
            "ابدأ بأبسط صورة: ثلاث مهام يومية في قائمة. قبل تنفيذ أي منها نسأل عن كل واحدة: ما أجزاؤها؟ هل تشبه مهمة سابقة؟ ما جوهرها؟ ما خطواتها؟ المثال يطبع المهام فقط، والتفكير يحدث في رأسك أثناء قراءتها.",
            "شرح سطرًا سطرًا: (1) ينشئ قائمة (List) اسمها tasks فيها ثلاث مهام نصية؛ علامة = تعني «خزّن القيمة في الاسم». (2) حلقة (Loop) تمر على كل مهمة واحدة واحدة وتضعها مؤقتًا في الاسم task. (3) يطبع كلمة think first ثم المهمة الحالية؛ المسافة البادئة تعني أن السطر داخل الحلقة فيتكرر ثلاث مرات.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Start with the simplest picture: three daily tasks in a list. Before doing any of them we ask of each: what are its parts? Does it resemble a past task? What is its essence? What are its steps? The example only prints the tasks; the thinking happens in your head as you read.",
            "Line by line: (1) Creates a list named tasks holding three text tasks; = means store the value in the name. (2) A loop visits each task one by one, temporarily naming it task. (3) Prints think first then the current task; indentation means the line is inside the loop, so it repeats three times.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tasks = ["water plants", "sort mail", "plan trip"]\nfor task in tasks:\n    print("think first:", task)',
          explanation: {
            ar: "ثلاث مهام، ولكل مهمة وقفة تفكير قبل التنفيذ.",
            en: "Three tasks, each with a thinking pause before execution.",
          },
          expectedOutput:
            "think first: water plants\nthink first: sort mail\nthink first: plan trip",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "الركائز الأربع على مشكلة واحدة: رحلة مدرسية (Four pillars on one problem)",
          en: "The four pillars on one problem: a school trip",
        },
        paragraphs: {
          ar: [
            "طبّق الركائز بترتيبها على الرحلة: التفكيك يعطي أجزاء قابلة للإسناد والمتابعة، والأنماط تستعير ما نجح سابقًا فلا تبدأ من الصفر، والتجريد يحوّل أسماء الطلاب إلى أعداد تحجز بها مقاعد ووجبات، والخوارزمية ترتب الحجز قبل الدفع قبل الانطلاق لأن الترتيب هنا شرط نجاح لا ذوق.",
            "لاحظ أن كل ركيزة تجيب سؤالًا مختلفًا: ممَّ تتكون؟ أين رأيت مثلها؟ ما الذي يهم فعلًا؟ وبأي ترتيب أنفّذ؟ من يخلط الأسئلة يقفز للحل ثم يكتشف أنه حل مشكلة غير مشكلته.",
          ],
          en: [
            "Apply the pillars in order to the trip: decomposition yields assignable, trackable parts; patterns borrow what worked before so you never start from zero; abstraction turns student names into counts for booking seats and meals; the algorithm orders booking before payment before departure, because order here is a success condition, not taste.",
            "Notice each pillar answers a different question: what is it made of? Where have I seen its like? What truly matters? In what order do I execute? Mixing the questions makes you jump to a solution, then discover you solved the wrong problem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pillars = {\n    "decomposition": "transport, food, supervision, budget",\n    "patterns": "reuse last year\'s successful trip plan",\n    "abstraction": "40 students -> 1 bus, 40 meals",\n    "algorithm": "book -> pay -> depart",\n}\nfor name, action in pillars.items():\n    print(name, "=>", action)',
          explanation: {
            ar: "كل ركيزة سؤال وإجراء على المشكلة نفسها.",
            en: "Each pillar is a question and an action on the same problem.",
          },
          expectedOutput:
            "decomposition => transport, food, supervision, budget\npatterns => reuse last year's successful trip plan\nabstraction => 40 students -> 1 bus, 40 meals\nalgorithm => book -> pay -> depart",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الحاسوب ليس شرطًا (No computer required)",
            en: "Note: no computer required",
          },
          body: {
            ar: "يمكن ممارسة التفكير الحوسبي بورقة وقلم؛ الشيفرة لاحقًا ترجمة لخطة واضحة، لا بديل عنها.",
            en: "Computational thinking works with paper and pencil; code later translates a clear plan, never replaces it.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: أي ركيزة أبدأ بها؟ (Decision guide)",
          en: "Decision guide: Which pillar do I start with?",
        },
        paragraphs: {
          ar: [
            "اختر الركيزة بحسب ما يربكك الآن في المشكلة، لا بترتيب ثابت مقدس.",
          ],
          en: [
            "Choose the pillar by what confuses you now in the problem, not by a sacred fixed order.",
          ],
        },
        table: {
          title: {
            ar: "أي ركيزة أبدأ بها؟",
            en: "Which pillar do I start with?",
          },
          headers: {
            ar: ["حالك الآن", "الركيزة", "أول إجراء"],
            en: ["Your situation", "Pillar", "First action"],
          },
          rows: [
            {
              cellsAr: [
                "المشكلة ضخمة ومبهمة",
                "التفكيك (Decomposition)",
                "اكتب أجزاءها في قائمة",
              ],
              cellsEn: [
                "The problem is huge and vague",
                "Decomposition",
                "List its parts",
              ],
            },
            {
              cellsAr: [
                "تشبه شيئًا حللته قبلًا",
                "الأنماط (Patterns)",
                "استعد الحل القديم وعدّله",
              ],
              cellsEn: [
                "It resembles something solved before",
                "Patterns",
                "Recall the old solution and adapt it",
              ],
            },
            {
              cellsAr: [
                "التفاصيل تغرقك",
                "التجريد (Abstraction)",
                "احذف ما لا يغيّر القرار",
              ],
              cellsEn: [
                "Details are drowning you",
                "Abstraction",
                "Remove what does not change the decision",
              ],
            },
            {
              cellsAr: [
                "تعرف الأجزاء ولا تعرف الترتيب",
                "الخوارزمية (Algorithm)",
                "رقّم الخطوات واختبرها ذهنيًا",
              ],
              cellsEn: [
                "You know the parts, not the order",
                "Algorithm",
                "Number the steps and test them mentally",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: القفز إلى الشيفرة",
          en: "Common mistake: jumping to code",
        },
        body: {
          ar: "كتابة شيفرة قبل فهم المشكلة تنتج حلًا سريعًا لمشكلة خاطئة؛ عشر دقائق تفكير توفر ساعات إصلاح.",
          en: "Coding before understanding produces a fast solution to the wrong problem; ten minutes of thinking save hours of repair.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: التفكير الحوسبي = برمجة",
          en: "Common mistake: computational thinking = programming",
        },
        body: {
          ar: "البرمجة إحدى وسائل التنفيذ؛ المهارة نفسها تعمل في الطب والتعليم والإدارة بلا حاسوب.",
          en: "Programming is one execution medium; the skill itself works in medicine, education, and management without a computer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تجريد يحذف الجوهر",
          en: "Common mistake: abstraction deleting the essence",
        },
        body: {
          ar: "إخفاء تفصيل مؤثر كحساسية طعام في الرحلة ليس تجريدًا بل إهمال؛ التجريد يخفي غير المؤثر فقط.",
          en: "Hiding an influential detail like a food allergy on the trip is neglect, not abstraction; abstraction hides only the irrelevant.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فكّك صباحك",
          en: "Exercise 1: decompose your morning",
        },
        prompt: {
          ar: "اكتب برنامجًا يطبع أجزاء روتين صباحي ناجح بترتيبها، ثم حدد أي جزء نمط متكرر وأي تفصيل يمكن تجريده.",
          en: "Write a program printing the parts of a successful morning routine in order, then mark which part is a repeating pattern and which detail can be abstracted.",
        },
        requirements: {
          ar: ["قائمة أجزاء مرتبة تُطبع مرقمة.", "تعليق يسمي النمط والتجريد."],
          en: [
            "Ordered parts list printed numbered.",
            "A comment naming the pattern and abstraction.",
          ],
        },
        hint: {
          ar: "ابدأ من الاستيقاظ وانته بالمغادرة.",
          en: "Start at waking, end at leaving.",
        },
        solution: {
          language: "python",
          code: 'routine = ["wake", "wash", "breakfast", "pack bag", "leave"]\nfor i, step in enumerate(routine, 1):\n    print(i, step)\n# pattern: same order daily; abstraction: exact minutes do not matter',
          explanation: {
            ar: "روتين مفكك ومرقم، والنمط والتجريد مسميان صراحة.",
            en: "Decomposed, numbered routine with pattern and abstraction named explicitly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ركائز على مشكلة دراسة",
          en: "Exercise 2: pillars on a study problem",
        },
        prompt: {
          ar: "عندك اختبار بعد أسبوع وثلاث مواد. اطبع خطة بالركائز الأربع: أجزاء، نمط سابق، تجريد، خطوات مرتبة.",
          en: "You have an exam in a week and three subjects. Print a four-pillar plan: parts, past pattern, abstraction, ordered steps.",
        },
        requirements: {
          ar: ["أربعة أسطر، سطر لكل ركيزة.", "خطوات مرتبة بمواعيد نسبية."],
          en: [
            "Four lines, one per pillar.",
            "Ordered steps with relative times.",
          ],
        },
        hint: {
          ar: "اسأل أسئلة الركائز الأربعة بالترتيب.",
          en: "Ask the four pillar questions in order.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    "decompose: math, physics, english chapters",\n    "pattern: short daily sessions beat one long night",\n    "abstract: chapters -> weak / medium / strong",\n    "algorithm: weak first -> practice -> mock exam",\n]\nfor line in plan:\n    print(line)',
          explanation: {
            ar: "خطة كاملة بالركائز الأربع قبل أي تنفيذ.",
            en: "A complete four-pillar plan before any execution.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التفكير الحوسبي صياغة مشكلة بخطوات قابلة للتنفيذ والفحص.",
      "الركائز: تفكيك، أنماط، تجريد، خوارزمية.",
      "كل ركيزة تجيب سؤالًا مختلفًا عن المشكلة.",
      "المهارة تعمل بلا حاسوب وتنتقل لكل مهنة.",
      "فكّر وصمّم أولًا، ثم نفّذ بأي وسيلة.",
    ],
    takeawaysEn: [
      "Computational thinking formulates a problem as executable, checkable steps.",
      "The pillars: decomposition, patterns, abstraction, algorithm.",
      "Each pillar answers a different question about the problem.",
      "The skill works without a computer and transfers to every profession.",
      "Think and design first, then execute by any medium.",
    ],
    glossary: [
      {
        term: "التفكير الحوسبي (Computational Thinking)",
        definition: {
          ar: "صياغة المشكلات بخطوات دقيقة قابلة للتنفيذ والتحقق.",
          en: "Formulating problems as precise, executable, verifiable steps.",
        },
      },
      {
        term: "التفكيك (Decomposition)",
        definition: {
          ar: "تقسيم مشكلة كبيرة إلى أجزاء صغيرة قابلة للحل.",
          en: "Splitting a large problem into small solvable parts.",
        },
      },
      {
        term: "التعرف على الأنماط (Pattern Recognition)",
        definition: {
          ar: "ملاحظة التكرار والتشابه لاستعارة حلول سابقة.",
          en: "Noticing repetition and similarity to reuse past solutions.",
        },
      },
      {
        term: "التجريد (Abstraction)",
        definition: {
          ar: "إبقاء الجوهر وإخفاء التفاصيل غير المؤثرة.",
          en: "Keeping the essence and hiding irrelevant detail.",
        },
      },
      {
        term: "الخوارزمية (Algorithm)",
        definition: {
          ar: "خطوات مرتبة دقيقة تحل مشكلة وتنتهي بنتيجة.",
          en: "Ordered precise steps that solve a problem and end with a result.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — التفكير الحوسبي: فكّر قبل أن تنفّذ\npillars = ["decompose", "patterns", "abstract", "algorithm"]\nfor pillar in pillars:\n    print("pillar:", pillar)',
    quiz: [
      {
        questionAr:
          "مدير يريد تقليل انتظار العملاء ويبدأ بشراء برنامج جديد فورًا. ما الخطوة الأرشد أولًا؟",
        questionEn:
          "A manager wants shorter customer waits and immediately buys new software. Wisest first step?",
        optionsAr: [
          "تفكيك عملية الانتظار وقياس أين يضيع الوقت قبل اختيار أداة",
          "شراء أغلى برنامج متاح",
          "تدريب الموظفين على البرنامج قبل وصوله",
          "إلغاء خدمة العملاء كلها",
        ],
        optionsEn: [
          "Decompose the waiting process and measure where time is lost before choosing a tool",
          "Buy the most expensive software available",
          "Train staff on the software before it arrives",
          "Cancel customer service entirely",
        ],
        answer: 0,
        explanationAr: "فهم المشكلة وتفكيكها يسبق اختيار وسيلة التنفيذ.",
        explanationEn:
          "Understanding and decomposing the problem precede choosing an execution tool.",
      },
      {
        questionAr:
          "طالب يحل مسائل رياضيات جديدة بملاحظة أنها تشبه مسائل حلها سابقًا مع تغيير الأرقام. أي ركيزة يستخدم؟",
        questionEn:
          "A student solves new math problems by noticing they resemble previously solved ones with changed numbers. Which pillar?",
        optionsAr: [
          "التجريد فقط",
          "التعرف على الأنماط (Pattern Recognition)",
          "التفكيك فقط",
          "الحفظ دون فهم",
        ],
        optionsEn: [
          "Abstraction only",
          "Pattern recognition",
          "Decomposition only",
          "Memorization without understanding",
        ],
        answer: 1,
        explanationAr: "استعارة بنية حل سابق هي التعرف على الأنماط.",
        explanationEn:
          "Reusing the structure of a past solution is pattern recognition.",
      },
      {
        questionAr:
          "خريطة مترو تخفي شكل الشوارع الحقيقي وتُظهر المحطات والخطوط فقط. هذا مثال على؟",
        questionEn:
          "A metro map hides real street shapes and shows only stations and lines. This exemplifies?",
        optionsAr: [
          "التفكيك إلى أجزاء",
          "خوارزمية فرز",
          "التجريد (Abstraction): إبقاء ما يهم المسافر وحذف الباقي",
          "خطأ في رسم الخريطة",
        ],
        optionsEn: [
          "Decomposition into parts",
          "A sorting algorithm",
          "Abstraction: keeping what matters to the rider, removing the rest",
          "A map-drawing error",
        ],
        answer: 2,
        explanationAr:
          "الخريطة تجريد ناجح لأنها تحذف غير المؤثر في قرار الركوب.",
        explanationEn:
          "The map is successful abstraction because it removes what does not affect the riding decision.",
      },
      {
        questionAr: "أي وصف يميّز التفكير الحوسبي عن البرمجة؟",
        questionEn:
          "Which description distinguishes computational thinking from programming?",
        optionsAr: [
          "هو كتابة شيفرة بلغة معينة",
          "هو استخدام تطبيقات جاهزة بسرعة",
          "هو إصلاح أعطال الحاسوب فقط",
          "هو صياغة المشكلة وخطوات حلها، والبرمجة وسيلة تنفيذ واحدة من وسائل",
        ],
        optionsEn: [
          "It is writing code in a specific language",
          "It is using ready apps quickly",
          "It is only fixing computer faults",
          "It formulates the problem and its solution steps; programming is one execution medium among others",
        ],
        answer: 3,
        explanationAr: "الصياغة قبل التنفيذ، والتنفيذ قد يكون بشريًا أو آليًا.",
        explanationEn:
          "Formulation precedes execution, which may be human or machine.",
      },
    ],
  },
  {
    slug: "framing-the-problem",
    titleAr: "فهم المشكلة وصياغتها: مدخلات ومخرجات وقيود (Framing the Problem)",
    titleEn: "Framing the Problem: Inputs, Outputs, and Constraints",
    summaryAr:
      "أخطر خطأ في حل المشكلات حلّ المشكلة الخاطئة بإتقان. ستتعلم صياغة أي مشكلة بثلاثة أسئلة: ما المدخلات (Inputs)؟ ما المخرجات المطلوبة (Outputs)؟ ما القيود (Constraints) من وقت وميزانية وقواعد؟ مع أمثلة وحالات حدية (Edge Cases) تكشف غموض الصياغة قبل التنفيذ.",
    summaryEn:
      "The most dangerous problem-solving error is solving the wrong problem perfectly. You will learn to frame any problem with three questions: what are the inputs, what outputs are required, and what constraints of time, budget, and rules apply—plus edge cases that expose framing ambiguity before execution.",
    duration: "80 دقيقة",
    source: "https://cs50.harvard.edu/x/",
    prerequisitesAr: [
      "الدرس الأول: الركائز الأربع للتفكير الحوسبي.",
      "لا برمجة سابقة مطلوبة؛ أمثلة Python تُشرح سطرًا سطرًا.",
    ],
    prerequisitesEn: [
      "Lesson one: the four pillars of computational thinking.",
      "No prior programming required; Python examples are explained line by line.",
    ],
    objectivesAr: [
      "صياغة مشكلة بمدخلات ومخرجات وقيود مكتوبة.",
      "التمييز بين المشكلة الحقيقية وأعراضها.",
      "اكتشاف الحالات الحدية التي تختبر الصياغة.",
      "طرح أسئلة توضيحية قبل قبول أي مهمة.",
      "تحويل طلب غامض إلى مواصفة قابلة للفحص.",
    ],
    objectivesEn: [
      "Frame a problem with written inputs, outputs, and constraints.",
      "Distinguish the real problem from its symptoms.",
      "Discover edge cases that test the framing.",
      "Ask clarifying questions before accepting any task.",
      "Turn a vague request into a checkable specification.",
    ],
    explanationAr: [
      "الصياغة (Framing) تحويل طلب غامض مثل «حسّن الموقع» إلى مواصفة: مدخلات معروفة، ومخرجات قابلة للقياس، وقيود صريحة. بلا صياغة، كل حل «صحيح» و«خاطئ» في آن، لأن معيار النجاح غير موجود أصلًا.",
      "المدخلات (Inputs) ما يصلك فعلًا لا ما تتمناه: بيانات ناقصة أحيانًا ومتناقضة أحيانًا. والمخرجات (Outputs) ما يجب أن يخرج بصيغة محددة: رقم؟ قائمة مرتبة؟ قرار نعم/لا؟ والقيود (Constraints) حدود لا يجوز كسرها: وقت وميزانية وقانون وسلامة.",
      "الحالات الحدية (Edge Cases) صديقة الصياغة: قائمة فارغة، قيمة صفر، اسم مكرر، يوم عطلة. كل حالة حدية تسأل: هل قصدت هذا؟ إجابتها تعدّل المواصفة قبل أن تكلفك إصلاحًا بعد التنفيذ.",
      "اسأل أيضًا: مشكلة من؟ ولماذا الآن؟ وما الذي يحدث إن لم نحلها؟ أحيانًا العرَض «الموقع بطيء» ومشكلته الحقيقية صور ضخمة أو استعلام واحد. الصياغة الجيدة نصف الحل، وأحيانًا تكشف أن الحل لا يحتاج شيفرة أصلًا.",
    ],
    explanationEn: [
      "Framing turns a vague request like improve the website into a specification: known inputs, measurable outputs, explicit constraints. Without framing, every solution is simultaneously right and wrong, because no success criterion exists.",
      "Inputs are what actually reaches you, not what you wish for: sometimes incomplete, sometimes contradictory data. Outputs are what must emerge in a defined form: a number? A sorted list? A yes/no decision? Constraints are limits that must not break: time, budget, law, safety.",
      "Edge cases are framing's friends: an empty list, a zero value, a duplicate name, a holiday. Each asks: did you mean this? Its answer amends the specification before it costs you a post-execution repair.",
      "Also ask: whose problem? Why now? What happens if we do not solve it? Sometimes the symptom is the site is slow while the real problem is huge images or one query. Good framing is half the solution, and sometimes reveals no code is needed at all.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — متوسط درجات: مدخل ومخرج واضحان (Start here: an easy example first)",
          en: "Start here: an easy example first — average grade: clear input and output",
        },
        paragraphs: {
          ar: [
            "مشكلة صغيرة مصاغة جيدًا: المدخلات قائمة درجات، والمخرجات متوسط واحد، والقيد أن القائمة غير فارغة. المثال يحسب ويطبع، ولاحظ أن وضوح الصياغة جعل الحل سطرين.",
            "شرح سطرًا سطرًا: (1) المدخلات: قائمة ثلاث درجات مخزنة في grades. (2) sum تجمع الدرجات وlen تعدّها، والقسمة / تعطي المتوسط. (3) يطبع النتيجة بصيغة المخرجات المتفق عليها: كلمة ثم رقم.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A small well-framed problem: input is a list of grades, output is one average, constraint is a non-empty list. The example computes and prints; notice clear framing made the solution two lines.",
            "Line by line: (1) Input: a list of three grades stored in grades. (2) sum adds the grades, len counts them, and / divides for the average. (3) Prints the result in the agreed output form: a word then a number.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'grades = [80, 90, 100]\naverage = sum(grades) / len(grades)\nprint("average:", average)',
          explanation: {
            ar: "صياغة واضحة، حل قصير، نتيجة قابلة للفحص.",
            en: "Clear framing, short solution, checkable result.",
          },
          expectedOutput: "average: 90.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "حين تخفي الصياغة الغامضة قرارات: «الأفضل» تعني ماذا؟ (When vague framing hides decisions)",
          en: "When vague framing hides decisions: what does best mean?",
        },
        paragraphs: {
          ar: [
            "طلب «اختر أفضل طالب للجائزة» يخفي قرارًا: أعلى معدل؟ الأكثر تحسنًا؟ الأنشط؟ كل تعريف يعطي فائزًا مختلفًا. الصياغة الاحترافية تسمّي معيار الاختيار وقاعدة كسر التعادل وحالة غياب مرشحين، قبل أي حساب.",
            "اكتب المواصفة في ثلاثة أسطر: مدخلات، مخرجات، قيود وحالات حدية. إن عجزت عن كتابة سطر، فهذا موضع سؤالك التالي لصاحب الطلب، لا موضع تخمينك الصامت.",
          ],
          en: [
            "Choose the best student for the prize hides a decision: highest average? Most improved? Most active? Each definition gives a different winner. Professional framing names the selection criterion, tie-breaking rule, and no-candidate case before any calculation.",
            "Write the specification in three lines: inputs, outputs, constraints and edge cases. If you cannot write a line, that is where your next question to the requester goes, not your silent guess.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'students = [("Sara", 95), ("Omar", 95), ("Lina", 88)]\nbest_score = max(score for name, score in students)\nwinners = [name for name, score in students if score == best_score]\nprint("criterion: highest average; tie -> all winners")\nprint("winners:", winners)',
          explanation: {
            ar: "معيار معلن وقاعدة تعادل صريحة قبل الحساب.",
            en: "Declared criterion and explicit tie rule before computing.",
          },
          expectedOutput:
            "criterion: highest average; tie -> all winners\nwinners: ['Sara', 'Omar']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التخمين الصامت دينٌ يُسدد لاحقًا (Silent guessing is debt)",
            en: "Warning: silent guessing is debt repaid later",
          },
          body: {
            ar: "كل افتراض لم تسأل عنه سيظهر خلافًا عند التسليم؛ اسأل مبكرًا ووثّق الإجابة في المواصفة.",
            en: "Every assumption you did not ask about surfaces as a dispute at delivery; ask early and document the answer in the specification.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: أسئلة الصياغة قبل قبول المهمة (Decision guide)",
          en: "Decision guide: Framing questions before accepting a task",
        },
        paragraphs: {
          ar: ["خمسة أسئلة قصيرة تمنع أسابيع من العمل على مشكلة خاطئة."],
          en: [
            "Five short questions prevent weeks of work on the wrong problem.",
          ],
        },
        table: {
          title: {
            ar: "أسئلة الصياغة قبل قبول المهمة",
            en: "Framing questions before accepting a task",
          },
          headers: {
            ar: ["السؤال", "ماذا يكشف", "مثال"],
            en: ["Question", "What it reveals", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "ما المدخلات بالضبط؟",
                "شكل البيانات ونقصها",
                "درجات بلا أسماء؟",
              ],
              cellsEn: [
                "What exactly are the inputs?",
                "Data shape and gaps",
                "Grades without names?",
              ],
            },
            {
              cellsAr: [
                "ما المخرجات وبأي صيغة؟",
                "معيار النجاح",
                "قائمة مرتبة أم رقم واحد؟",
              ],
              cellsEn: [
                "What outputs, in what form?",
                "Success criterion",
                "Sorted list or single number?",
              ],
            },
            {
              cellsAr: [
                "ما القيود غير القابلة للكسر؟",
                "حدود الحل",
                "ميزانية وموعد وقانون",
              ],
              cellsEn: [
                "Which constraints must not break?",
                "Solution boundaries",
                "Budget, deadline, law",
              ],
            },
            {
              cellsAr: [
                "ما الحالات الحدية؟",
                "غموض المواصفة",
                "قائمة فارغة أو تعادل",
              ],
              cellsEn: [
                "What are the edge cases?",
                "Specification ambiguity",
                "Empty list or a tie",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: حل العرَض لا المشكلة",
          en: "Common mistake: solving the symptom",
        },
        body: {
          ar: "تسريع موقع بصور ضخمة بترقية خادم يعالج عرضًا؛ اسأل «لماذا؟» حتى تصل لسبب قابل للإصلاح.",
          en: "Speeding a site with huge images by upgrading the server treats a symptom; ask why until you reach a fixable cause.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: مخرجات بلا صيغة",
          en: "Common mistake: outputs without form",
        },
        body: {
          ar: "«تقرير عن المبيعات» ليست مخرجات؛ «جدول شهري بمجموع كل منتج» مخرجات قابلة للفحص.",
          en: "A sales report is not an output; a monthly table totaling each product is a checkable output.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تجاهل القائمة الفارغة",
          en: "Common mistake: ignoring the empty list",
        },
        body: {
          ar: "متوسط قائمة فارغة قسمة على صفر تنهار؛ الحالة الحدية تُحسم في الصياغة لا عند الانهيار.",
          en: "Averaging an empty list divides by zero and crashes; edge cases are settled in framing, not at the crash.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صِغ ثم احسب",
          en: "Exercise 1: frame then compute",
        },
        prompt: {
          ar: "اكتب مواصفة من ثلاثة أسطر لحساب أرخص منتج، ثم نفّذها مع حالة تعادل.",
          en: "Write a three-line specification for finding the cheapest product, then implement it with a tie case.",
        },
        requirements: {
          ar: [
            "مواصفة مكتوبة في تعليقات.",
            "تنفيذ يطبع كل الفائزين عند التعادل.",
          ],
          en: [
            "Specification written in comments.",
            "Implementation printing all winners on a tie.",
          ],
        },
        hint: {
          ar: "اسأل: ماذا لو تساوى سعران؟",
          en: "Ask: what if two prices tie?",
        },
        solution: {
          language: "python",
          code: '# inputs: (name, price) list; outputs: cheapest names; constraint: ties all win\nproducts = [("pen", 5), ("notebook", 5), ("bag", 40)]\ncheapest = min(price for name, price in products)\nprint([name for name, price in products if price == cheapest])',
          explanation: {
            ar: "مواصفة قبل شيفرة، وتعادل محسوم صراحة.",
            en: "Specification before code, tie settled explicitly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حالة حدية آمنة",
          en: "Exercise 2: safe edge case",
        },
        prompt: {
          ar: "عدّل مثال المتوسط ليتعامل مع قائمة فارغة برسالة واضحة بدل الانهيار.",
          en: "Modify the average example to handle an empty list with a clear message instead of crashing.",
        },
        requirements: {
          ar: ["فحص الفراغ قبل القسمة.", "رسالة مفهومة للمستخدم."],
          en: [
            "Check emptiness before dividing.",
            "Understandable user message.",
          ],
        },
        hint: {
          ar: "القائمة الفارغة تُعدّ قيمة منطقية خاطئة في Python.",
          en: "An empty list is falsy in Python.",
        },
        solution: {
          language: "python",
          code: 'grades = []\nif grades:\n    print("average:", sum(grades) / len(grades))\nelse:\n    print("no grades yet")',
          explanation: {
            ar: "الحالة الحدية جزء من الحل لا مفاجأة.",
            en: "The edge case is part of the solution, not a surprise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصياغة: مدخلات ومخرجات وقيود مكتوبة.",
      "بلا معيار نجاح لا يوجد حل صحيح.",
      "الحالات الحدية تكشف غموض المواصفة مبكرًا.",
      "اسأل ووثّق بدل التخمين الصامت.",
      "حل المشكلة الحقيقية لا عرضها.",
    ],
    takeawaysEn: [
      "Framing: written inputs, outputs, and constraints.",
      "Without a success criterion there is no correct solution.",
      "Edge cases expose specification ambiguity early.",
      "Ask and document instead of silently guessing.",
      "Solve the real problem, not its symptom.",
    ],
    glossary: [
      {
        term: "الصياغة (Framing)",
        definition: {
          ar: "تحويل طلب غامض إلى مواصفة قابلة للفحص.",
          en: "Turning a vague request into a checkable specification.",
        },
      },
      {
        term: "المدخلات (Inputs)",
        definition: {
          ar: "البيانات التي يبدأ منها الحل فعلًا.",
          en: "The data the solution actually starts from.",
        },
      },
      {
        term: "المخرجات (Outputs)",
        definition: {
          ar: "النتيجة المطلوبة بصيغة محددة.",
          en: "The required result in a defined form.",
        },
      },
      {
        term: "القيود (Constraints)",
        definition: {
          ar: "حدود لا يجوز للحل كسرها.",
          en: "Limits the solution must not break.",
        },
      },
      {
        term: "الحالة الحدية (Edge Case)",
        definition: {
          ar: "مدخل طرفي يختبر وضوح المواصفة.",
          en: "An extreme input testing specification clarity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — صياغة المشكلة قبل حلها\nspec = {"inputs": "grades list", "outputs": "one average", "constraint": "non-empty"}\nfor key, value in spec.items():\n    print(key, "=>", value)',
    quiz: [
      {
        questionAr: "طلب: «اجعل التطبيق أسرع». أول رد احترافي؟",
        questionEn:
          "Request: make the app faster. First professional response?",
        optionsAr: [
          "إعادة كتابة التطبيق كله",
          "السؤال عن مقياس السرعة الحالي والمستهدف وأي شاشة تعاني",
          "شراء خادم أكبر فورًا",
          "حذف نصف المزايا عشوائيًا",
        ],
        optionsEn: [
          "Rewrite the whole app",
          "Ask about current and target speed metrics and which screen suffers",
          "Buy a bigger server immediately",
          "Delete half the features randomly",
        ],
        answer: 1,
        explanationAr: "بلا مقياس وهدف لا يمكن إثبات التحسن.",
        explanationEn:
          "Without a metric and target, improvement cannot be proven.",
      },
      {
        questionAr:
          "برنامج متوسط درجات ينهار أول يوم في الفصل الدراسي. السبب الأرجح؟",
        questionEn:
          "A grade-average program crashes on the first day of term. Most likely cause?",
        optionsAr: [
          "الحاسوب بطيء",
          "الدرجات مرتفعة جدًا",
          "قائمة فارغة لم تُحسم حالتها الحدية في الصياغة",
          "اسم البرنامج طويل",
        ],
        optionsEn: [
          "The computer is slow",
          "Grades are too high",
          "An empty list whose edge case was not settled in framing",
          "The program name is long",
        ],
        answer: 2,
        explanationAr: "لا درجات بعد تعني قسمة على صفر إن لم تُفحص.",
        explanationEn: "No grades yet means division by zero if unchecked.",
      },
      {
        questionAr: "أي عنصر ليس قيدًا (Constraint)؟",
        questionEn: "Which item is not a constraint?",
        optionsAr: [
          "موعد تسليم نهائي",
          "ميزانية قصوى",
          "قانون حماية بيانات",
          "لون زر تفضّله شخصيًا بلا أي أثر على النجاح",
        ],
        optionsEn: [
          "A final deadline",
          "A maximum budget",
          "A data-protection law",
          "A button color you personally prefer with no effect on success",
        ],
        answer: 3,
        explanationAr: "القيد حد لا يجوز كسره؛ الذوق الشخصي ليس قيدًا.",
        explanationEn:
          "A constraint must not break; personal taste is not one.",
      },
      {
        questionAr:
          "«اختر أفضل موظف» أعطى نتيجتين مختلفتين من فريقين. الخلل الأصلي؟",
        questionEn:
          "Choose the best employee gave two different results from two teams. The root flaw?",
        optionsAr: [
          "معيار «الأفضل» غير معرّف في الصياغة",
          "الفريقان لا يجيدان الحساب",
          "الموظفون متساوون تمامًا",
          "الحاسوب أخطأ",
        ],
        optionsEn: [
          "The best criterion was undefined in the framing",
          "Both teams cannot calculate",
          "Employees are exactly equal",
          "The computer erred",
        ],
        answer: 0,
        explanationAr: "تعريف المعيار جزء من المشكلة لا تفصيل لاحق.",
        explanationEn:
          "Defining the criterion is part of the problem, not a later detail.",
      },
    ],
  },
  {
    slug: "decomposition",
    titleAr:
      "التفكيك: تقسيم المشكلة الكبيرة إلى أجزاء قابلة للحل (Decomposition)",
    titleEn: "Decomposition: Splitting Big Problems into Solvable Parts",
    summaryAr:
      "المشكلة الكبيرة لا تُحل دفعة واحدة بل تُفكك (Decomposition) إلى أجزاء صغيرة لكل منها مدخلات ومخرجات ومسؤول واختبار. ستتعلم التفكيك من الأعلى إلى الأسفل (Top-Down)، وحدود الأجزاء النظيفة، ومتى تتوقف عن التقسيم، بمثال بناء تطبيق مكتبة صغير.",
    summaryEn:
      "A big problem is not solved at once but decomposed into small parts, each with inputs, outputs, an owner, and a test. You will learn top-down decomposition, clean part boundaries, and when to stop splitting, through building a small library application.",
    duration: "85 دقيقة",
    source: "https://www.csunplugged.org/en/",
    prerequisitesAr: [
      "صياغة المشكلة بمدخلات ومخرجات وقيود.",
      "الركائز الأربع للتفكير الحوسبي.",
    ],
    prerequisitesEn: [
      "Framing a problem with inputs, outputs, and constraints.",
      "The four pillars of computational thinking.",
    ],
    objectivesAr: [
      "تفكيك مشكلة كبيرة إلى أجزاء ذات حدود واضحة.",
      "تطبيق التفكيك من الأعلى إلى الأسفل بمستويات.",
      "تحديد واجهة كل جزء: ما يأخذه وما يعطيه.",
      "معرفة متى يتوقف التقسيم ويبدأ التنفيذ.",
      "إسناد الأجزاء وترتيب اعتمادياتها.",
    ],
    objectivesEn: [
      "Decompose a big problem into parts with clear boundaries.",
      "Apply top-down decomposition in levels.",
      "Define each part's interface: what it takes and gives.",
      "Know when splitting stops and execution begins.",
      "Assign parts and order their dependencies.",
    ],
    explanationAr: [
      "التفكيك (Decomposition) تحويل «ابنِ تطبيق مكتبة» المخيف إلى أجزاء مطمئنة: كتب وأعضاء وإعارة وبحث وتقارير. كل جزء مشكلة صغيرة تُصاغ وتُحل وتُختبر وحدها، ثم تُركّب الأجزاء عبر واجهات (Interfaces) متفق عليها.",
      "التفكيك من الأعلى إلى الأسفل (Top-Down) يبدأ بالهدف الكلي ثم يقسمه، ويقسم كل جزء بدوره حتى تصل لأجزاء تُنفَّذ في جلسة واحدة وتُختبر بلا انتظار الباقي. العمق الزائد تفكيكًا مضيعة؛ توقف حين يصبح الجزء واضحًا بما يكفي للتنفيذ والفحص.",
      "الحدود النظيفة تعني أن الجزء يخفي داخله ويعرض واجهة صغيرة: جزء الإعارة يأخذ رقم كتاب ورقم عضو ويعطي تاريخ استحقاق أو رفضًا مسببًا. من يغيّر داخل الجزء لا يكسر جيرانه ما دامت الواجهة ثابتة.",
      "رسم الاعتماديات (Dependencies) يرتب العمل: لا إعارة قبل وجود كتب وأعضاء. الأجزاء المستقلة تُنفَّذ بالتوازي وتُسند لأشخاص مختلفين. هكذا يتحول مشروع ضخم إلى قائمة مهام صغيرة قابلة للتقدم اليومي المرئي.",
    ],
    explanationEn: [
      "Decomposition turns the frightening build a library app into reassuring parts: books, members, lending, search, reports. Each part is a small problem framed, solved, and tested alone, then parts assemble through agreed interfaces.",
      "Top-down decomposition starts from the whole goal, splits it, and splits each part in turn until parts fit in one work session and test without waiting for the rest. Excessive depth wastes effort; stop when a part is clear enough to execute and check.",
      "Clean boundaries mean a part hides its interior and exposes a small interface: lending takes a book id and member id and returns a due date or a reasoned refusal. Changing a part's interior does not break neighbors while the interface stays fixed.",
      "Drawing dependencies orders the work: no lending before books and members exist. Independent parts run in parallel and assign to different people. Thus a huge project becomes a list of small tasks with visible daily progress.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تطبيق مكتبة في أربعة أجزاء (Start here: an easy example first)",
          en: "Start here: an easy example first — a library app in four parts",
        },
        paragraphs: {
          ar: [
            "أبسط تفكيك: قائمة أجزاء تطبيق مكتبة. كل سطر جزء سيُصاغ لاحقًا بمدخلاته ومخرجاته، لكن مجرد التسمية حوّل مشروعًا غامضًا إلى خطة.",
            "شرح سطرًا سطرًا: (1) قائمة الأجزاء الأربعة التي يتكون منها التطبيق. (2) حلقة تمر على كل جزء باسمه. (3) تطبع كل جزء سطرًا؛ هذه خطة عمل أولية قابلة للإسناد.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "The simplest decomposition: a list of library app parts. Each line is a part to be framed later with its inputs and outputs, but naming alone turned a vague project into a plan.",
            "Line by line: (1) The list of the app's four parts. (2) A loop visits each part by name. (3) Prints each part on a line; this is an initial assignable work plan.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'parts = ["books", "members", "lending", "search"]\nfor part in parts:\n    print("part:", part)',
          explanation: {
            ar: "تسمية الأجزاء أول خطوة من الغموض إلى الخطة.",
            en: "Naming the parts is the first step from vagueness to plan.",
          },
          expectedOutput:
            "part: books\npart: members\npart: lending\npart: search",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "من الأعلى إلى الأسفل: جزء الإعارة يتفكك بدوره (Top-down: lending decomposes further)",
          en: "Top-down: the lending part decomposes further",
        },
        paragraphs: {
          ar: [
            "جزء الإعارة نفسه يتفكك: التحقق من توفر الكتاب، والتحقق من حد العضو، وحساب تاريخ الاستحقاق، وتسجيل العملية. كل خطوة فرعية تُختبر وحدها: كتاب معار يُرفض، وعضو بلغ الحد يُرفض، وتاريخ صحيح يُحسب.",
            "لاحظ الاعتماديات: التسجيل يعتمد على نجاح التحققين. رسم هذا الترتيب قبل التنفيذ يمنع بناء خطوات على افتراضات لم تتحقق، ويكشف ما يمكن تنفيذه بالتوازي.",
          ],
          en: [
            "Lending itself decomposes: check book availability, check member limit, compute due date, record the transaction. Each sub-step tests alone: a lent book is refused, a member at the limit is refused, a correct date is computed.",
            "Notice dependencies: recording depends on both checks passing. Drawing this order before execution prevents building steps on unverified assumptions and reveals what can run in parallel.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def lend(book_available, member_books, limit=3):\n    if not book_available:\n        return "refused: book is out"\n    if member_books >= limit:\n        return "refused: member at limit"\n    return "lent: due in 14 days"\n\nprint(lend(True, 1))\nprint(lend(False, 0))\nprint(lend(True, 3))',
          explanation: {
            ar: "واجهة صغيرة وثلاث حالات مختبرة: نجاح ورفضان.",
            en: "A small interface and three tested cases: success and two refusals.",
          },
          expectedOutput:
            "lent: due in 14 days\nrefused: book is out\nrefused: member at limit",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جزء واحد، مسؤولية واحدة (One part, one responsibility)",
            en: "Tip: one part, one responsibility",
          },
          body: {
            ar: "إن احتاج وصف الجزء كلمة «و» ثلاث مرات فهو غالبًا جزآن؛ افصلهما بواجهة واضحة.",
            en: "If describing a part needs and three times, it is probably two parts; separate them with a clear interface.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: هل توقفت عن التفكيك في الوقت المناسب؟ (Decision guide)",
          en: "Decision guide: Did you stop decomposing at the right time?",
        },
        paragraphs: {
          ar: [
            "التفكيك وسيلة لا غاية؛ قارن حجم الجزء بقدرتك على تنفيذه واختباره.",
          ],
          en: [
            "Decomposition is a means, not an end; compare part size with your ability to execute and test it.",
          ],
        },
        table: {
          title: {
            ar: "هل توقفت عن التفكيك في الوقت المناسب؟",
            en: "Did you stop decomposing at the right time?",
          },
          headers: {
            ar: ["حجم الجزء", "الحكم", "الإجراء"],
            en: ["Part size", "Verdict", "Action"],
          },
          rows: [
            {
              cellsAr: ["يُنفَّذ ويُختبر في جلسة واحدة", "مناسب", "ابدأ التنفيذ"],
              cellsEn: [
                "Executed and tested in one session",
                "Right size",
                "Start executing",
              ],
            },
            {
              cellsAr: [
                "يحتاج أسابيع ووصفه غامض",
                "كبير جدًا",
                "فكّكه مستوى آخر",
              ],
              cellsEn: [
                "Needs weeks, vague description",
                "Too big",
                "Decompose one more level",
              ],
            },
            {
              cellsAr: ["سطر واحد تافه بلا واجهة", "صغير جدًا", "ادمجه مع جاره"],
              cellsEn: [
                "One trivial line, no interface",
                "Too small",
                "Merge it with its neighbor",
              ],
            },
            {
              cellsAr: ["يعتمد على كل شيء", "حدود سيئة", "أعد رسم الواجهات"],
              cellsEn: [
                "Depends on everything",
                "Bad boundaries",
                "Redraw the interfaces",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تفكيك بلا واجهات",
          en: "Common mistake: decomposition without interfaces",
        },
        body: {
          ar: "أجزاء لا تعرف ما تأخذ وتعطي تتصادم عند التركيب؛ عرّف واجهة كل جزء قبل تنفيذه.",
          en: "Parts that do not know what they take and give collide at assembly; define each interface before executing it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: أجزاء متداخلة المسؤولية",
          en: "Common mistake: overlapping responsibilities",
        },
        body: {
          ar: "جزآن يعدّلان البيانات نفسها يخلقان تناقضًا؛ مسؤولية واحدة لكل جزء ومالك واحد لكل معلومة.",
          en: "Two parts modifying the same data create inconsistency; one responsibility per part, one owner per fact.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تفكيك لا ينتهي",
          en: "Common mistake: endless decomposition",
        },
        body: {
          ar: "تقسيم حتى الذرات يؤجل التنفيذ بلا قيمة؛ توقف عند جزء واضح قابل للاختبار.",
          en: "Splitting to atoms postpones execution without value; stop at a clear testable part.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فكّك حفل تخرج",
          en: "Exercise 1: decompose a graduation ceremony",
        },
        prompt: {
          ar: "اكتب أجزاء تنظيم حفل تخرج مع اعتماديتين على الأقل بينها.",
          en: "Write the parts of organizing a graduation ceremony with at least two dependencies between them.",
        },
        requirements: {
          ar: ["خمسة أجزاء على الأقل.", "اعتماديتان مذكورتان صراحة."],
          en: ["At least five parts.", "Two dependencies stated explicitly."],
        },
        hint: {
          ar: "اسأل عن كل جزء: ما الذي يجب أن يسبقه؟",
          en: "Ask of each part: what must precede it?",
        },
        solution: {
          language: "python",
          code: 'parts = ["venue", "invitations", "program", "photography", "catering"]\nfor part in parts:\n    print(part)\nprint("dependency: invitations need venue date")\nprint("dependency: program needs speaker confirmation")',
          explanation: {
            ar: "أجزاء مسماة واعتماديات مرسومة قبل التنفيذ.",
            en: "Named parts and dependencies drawn before execution.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: واجهة جزء بحث",
          en: "Exercise 2: search part interface",
        },
        prompt: {
          ar: "نفّذ جزء بحث مكتبة: يأخذ قائمة عناوين وكلمة، ويعطي العناوين المحتوية عليها.",
          en: "Implement a library search part: takes a title list and a word, returns titles containing it.",
        },
        requirements: {
          ar: [
            "واجهة واضحة: مدخلان ومخرج قائمة.",
            "حالة بلا نتائج تعطي قائمة فارغة.",
          ],
          en: [
            "Clear interface: two inputs, list output.",
            "No-result case returns an empty list.",
          ],
        },
        hint: {
          ar: "حوّل الكلمة والعنوان لحروف صغيرة قبل المقارنة.",
          en: "Lowercase both word and title before comparing.",
        },
        solution: {
          language: "python",
          code: 'def search(titles, word):\n    return [t for t in titles if word.lower() in t.lower()]\n\nprint(search(["Python Basics", "Data Science", "Python Advanced"], "python"))\nprint(search(["History"], "python"))',
          explanation: {
            ar: "جزء مستقل بواجهة صغيرة وحالة حدية آمنة.",
            en: "Independent part with a small interface and safe edge case.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشكلة الكبيرة أجزاء صغيرة بواجهات واضحة.",
      "من الأعلى إلى الأسفل حتى جزء يُنفَّذ ويُختبر.",
      "مسؤولية واحدة لكل جزء ومالك لكل معلومة.",
      "الاعتماديات ترتب العمل وتكشف التوازي.",
      "توقف عن التقسيم حين يتضح الجزء.",
    ],
    takeawaysEn: [
      "A big problem is small parts with clear interfaces.",
      "Top-down until a part executes and tests in one session.",
      "One responsibility per part, one owner per fact.",
      "Dependencies order work and reveal parallelism.",
      "Stop splitting when the part is clear.",
    ],
    glossary: [
      {
        term: "التفكيك (Decomposition)",
        definition: {
          ar: "تقسيم مشكلة إلى أجزاء أصغر قابلة للحل.",
          en: "Splitting a problem into smaller solvable parts.",
        },
      },
      {
        term: "من الأعلى إلى الأسفل (Top-Down)",
        definition: {
          ar: "بدء بالهدف الكلي ثم تقسيمه مستويات.",
          en: "Starting from the whole goal and splitting in levels.",
        },
      },
      {
        term: "الواجهة (Interface)",
        definition: {
          ar: "ما يأخذه الجزء وما يعطيه لجيرانه.",
          en: "What a part takes and gives to its neighbors.",
        },
      },
      {
        term: "الاعتمادية (Dependency)",
        definition: {
          ar: "جزء لا يبدأ قبل اكتمال جزء آخر.",
          en: "A part that cannot start before another completes.",
        },
      },
      {
        term: "المسؤولية الواحدة (Single Responsibility)",
        definition: {
          ar: "كل جزء مسؤول عن أمر واحد واضح.",
          en: "Each part is responsible for one clear thing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — التفكيك: أجزاء صغيرة بواجهات واضحة\nparts = {"books": "catalog", "members": "people", "lending": "transactions"}\nfor name, job in parts.items():\n    print(name, "owns", job)',
    quiz: [
      {
        questionAr: "مشروع تطبيق توصيل ضخم وموعد قريب. أول خطوة تفكيك سليمة؟",
        questionEn:
          "A huge delivery-app project with a near deadline. Sound first decomposition step?",
        optionsAr: [
          "كتابة كل الشيفرة في ملف واحد",
          "البدء بأسهل شاشة بصريًا فقط",
          "تقسيمه إلى طلبات وسائقين ودفع وتتبع بواجهات واعتماديات مرسومة",
          "تأجيل المشروع كله",
        ],
        optionsEn: [
          "Write all code in one file",
          "Start with the visually easiest screen only",
          "Split into orders, drivers, payment, tracking with interfaces and drawn dependencies",
          "Postpone the whole project",
        ],
        answer: 2,
        explanationAr: "أجزاء بواجهات واعتماديات تحوّل الضخامة إلى خطة.",
        explanationEn:
          "Parts with interfaces and dependencies turn hugeness into a plan.",
      },
      {
        questionAr:
          "جزء «الإعارة» يغيّر بيانات الأعضاء والكتب والتقارير معًا. التشخيص؟",
        questionEn:
          "The lending part modifies member, book, and report data together. Diagnosis?",
        optionsAr: [
          "تفكيك مثالي",
          "جزء صغير جدًا",
          "واجهة ممتازة",
          "مسؤوليات متداخلة وحدود سيئة تحتاج إعادة رسم",
        ],
        optionsEn: [
          "Perfect decomposition",
          "Part too small",
          "Excellent interface",
          "Overlapping responsibilities and bad boundaries needing redraw",
        ],
        answer: 3,
        explanationAr: "مسؤولية واحدة لكل جزء؛ التداخل يكسر التركيب.",
        explanationEn: "One responsibility per part; overlap breaks assembly.",
      },
      {
        questionAr: "متى تتوقف عن تفكيك جزء؟",
        questionEn: "When do you stop decomposing a part?",
        optionsAr: [
          "حين يُنفَّذ ويُختبر وحده في جلسة عمل واحدة بوضوح",
          "حين يصبح سطرًا واحدًا دائمًا",
          "لا تتوقف أبدًا",
          "حين يتعب الفريق فقط",
        ],
        optionsEn: [
          "When it executes and tests alone clearly in one work session",
          "When it becomes one line always",
          "Never stop",
          "Only when the team tires",
        ],
        answer: 0,
        explanationAr: "الوضوح وقابلية الاختبار معيار التوقف.",
        explanationEn: "Clarity and testability are the stopping criterion.",
      },
      {
        questionAr: "جزآن مستقلان بلا اعتماديات بينهما. فائدة ذلك؟",
        questionEn:
          "Two independent parts with no dependencies between them. The benefit?",
        optionsAr: [
          "يجب دمجهما حتمًا",
          "يُنفَّذان بالتوازي ويُسندان لشخصين مختلفين",
          "يبطئان المشروع دائمًا",
          "لا فائدة إطلاقًا",
        ],
        optionsEn: [
          "They must be merged",
          "They execute in parallel and assign to two different people",
          "They always slow the project",
          "No benefit at all",
        ],
        answer: 1,
        explanationAr: "الاستقلال يتيح التوازي وتوزيع العمل.",
        explanationEn:
          "Independence enables parallelism and work distribution.",
      },
    ],
  },
];
