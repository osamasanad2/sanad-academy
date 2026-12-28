import type { CourseLesson } from "@/data/course-types";

export const ctUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "algorithms-and-pseudocode",
    titleAr:
      "الخوارزميات وشبه الشيفرة: خطوات دقيقة تنتهي (Algorithms and Pseudocode)",
    titleEn: "Algorithms and Pseudocode: Precise Steps That Terminate",
    summaryAr:
      "الخوارزمية (Algorithm) وصفة خطوات دقيقة منتهية تحوّل مدخلات إلى مخرجات، وشبه الشيفرة (Pseudocode) كتابتها بلغة بشرية منظمة قبل أي لغة برمجة، ومخطط التدفق (Flowchart) رسمها. ستتعلم صفات الخوارزمية الجيدة واختبارها بتتبع يدوي (Trace).",
    summaryEn:
      "An algorithm is a recipe of precise terminating steps turning inputs into outputs; pseudocode writes it in organized human language before any programming language, and a flowchart draws it. You will learn good algorithm qualities and testing by manual trace.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/computing/computer-science/algorithms",
    prerequisitesAr: [
      "تمثيل المشكلة ببنية بيانات مناسبة.",
      "صياغة مدخلات ومخرجات وقيود.",
    ],
    prerequisitesEn: [
      "Representing problems with fitting data structures.",
      "Framing inputs, outputs, and constraints.",
    ],
    objectivesAr: [
      "تعريف الخوارزمية وصفاتها: دقة وانتهاء وصحة.",
      "كتابة شبه شيفرة واضحة قبل الشيفرة الحقيقية.",
      "رسم مخطط تدفق لخوارزمية قصيرة.",
      "تتبع تنفيذ خوارزمية يدويًا بجدول قيم.",
      "التمييز بين خوارزمية وبرنامج ولغة برمجة.",
    ],
    objectivesEn: [
      "Define algorithm and its qualities: precision, termination, correctness.",
      "Write clear pseudocode before real code.",
      "Draw a flowchart for a short algorithm.",
      "Trace an algorithm manually with a value table.",
      "Distinguish algorithm, program, and programming language.",
    ],
    explanationAr: [
      "الخوارزمية (Algorithm) خطوات دقيقة مرتبة منتهية: لكل خطوة معنى واحد لا لبس فيه، وتنتهي بعد عدد محدود من الخطوات بنتيجة. وصفة طبخ غامضة «أضف ملحًا مناسبًا» ليست خوارزمية حتى يُحدد المقدار والشرط.",
      "شبه الشيفرة (Pseudocode) كتابة الخوارزمية بلغة بشرية منظمة بلا قواعد لغة برمجة: «لكل طالب: إن كان معدله 90 فأكثر أضفه لقائمة الشرف». تركز على المنطق وتؤجل تفاصيل الأقواس والفواصل لمرحلة الترجمة.",
      "مخطط التدفق (Flowchart) رسم الخوارزمية أشكالًا وأسهمًا: بداية ونهاية، وعملية، وقرار بفرعين نعم/لا. الرسم يكشف فرعًا منسيًا وحلقة بلا مخرج قبل أن تتحول لأخطاء تنفيذ.",
      "التتبع اليدوي (Trace) تنفيذ الخوارزمية على ورقة بجدول قيم متغيرة خطوة خطوة. من يتتبع قبل التشغيل يصطاد الخطأ المنطقي رخيصًا؛ ومن يشغّل أولًا يدفع ثمن التخمين. الخوارزمية فكرة، والبرنامج ترجمتها بلغة، والحاسوب منفّذها.",
    ],
    explanationEn: [
      "An algorithm is precise, ordered, terminating steps: each step has one unambiguous meaning, and it ends after finitely many steps with a result. A vague recipe add suitable salt is not an algorithm until amount and condition are defined.",
      "Pseudocode writes the algorithm in organized human language without programming-language rules: for each student, if average is 90 or more, add to honor list. It focuses on logic and postpones brackets and commas to translation.",
      "A flowchart draws the algorithm as shapes and arrows: start and end, process, and a yes/no decision. Drawing reveals a forgotten branch and an exitless loop before they become runtime errors.",
      "A manual trace executes the algorithm on paper with a table of changing values step by step. Tracing before running catches logic errors cheaply; running first pays the guessing price. The algorithm is the idea, the program its translation into a language, the computer its executor.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أكبر عددين بخطوات دقيقة (Start here: an easy example first)",
          en: "Start here: an easy example first — the larger of two numbers in precise steps",
        },
        paragraphs: {
          ar: [
            "خوارزمية صغيرة: قارن عددين واطبع الأكبر. شبه شيفرتها: إن كان الأول أكبر اطبعه وإلا اطبع الثاني. المثال ترجمتها الحرفية إلى Python.",
            "شرح سطرًا سطرًا: (1) المدخل الأول مخزن في a. (2) المدخل الثاني مخزن في b. (3) قرار: هل a أكبر من b؟ علامة > تعني أكبر من. (4) فرع نعم: اطبع a بوصفه الأكبر. (5) وإلا: فرع لا، حين لا يتحقق الشرط. (6) اطبع b؛ أحد الفرعين فقط ينفّذ دائمًا.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A small algorithm: compare two numbers and print the larger. Its pseudocode: if the first is larger print it, else print the second. The example is its literal Python translation.",
            "Line by line: (1) First input stored in a. (2) Second input stored in b. (3) Decision: is a greater than b? The > sign means greater than. (4) Yes branch: print a as the larger. (5) Else: the no branch, when the condition fails. (6) Print b; exactly one branch always executes.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'a = 7\nb = 12\nif a > b:\n    print("larger:", a)\nelse:\n    print("larger:", b)',
          explanation: {
            ar: "قرار واحد بفرعين يغطيان كل الحالات.",
            en: "One decision with two branches covering all cases.",
          },
          expectedOutput: "larger: 12",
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
          ar: "قائمة الشرف: شبه شيفرة ثم ترجمة وتتبع (Honor list: pseudocode, translation, trace)",
          en: "Honor list: pseudocode, translation, and trace",
        },
        paragraphs: {
          ar: [
            "شبه الشيفرة: ابدأ بقائمة شرف فارغة، ولكل طالب إن كان معدله 90 فأكثر أضف اسمه، ثم اطبع القائمة. التتبع اليدوي: سارة 95 تُضاف، علي 82 يُتخطى، منى 90 تُضاف لأن الشرط «فأكثر» يشمل التساوي.",
            "لاحظ أن حالة التساوي 90 حُسمت في شبه الشيفرة بكلمة «فأكثر» قبل الشيفرة. أكثر أخطاء الحدود تولد من كلمات غامضة كـ«عالٍ» لم تُترجم لشرط دقيق.",
          ],
          en: [
            "Pseudocode: start with an empty honor list; for each student, if average is 90 or more, add the name; then print the list. Manual trace: Sara 95 added, Ali 82 skipped, Mona 90 added because or more includes equality.",
            "Notice the equality case 90 was settled in pseudocode by the words or more before code. Most boundary errors are born from vague words like high never translated into a precise condition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'students = [("Sara", 95), ("Ali", 82), ("Mona", 90)]\nhonor = []\nfor name, average in students:\n    if average >= 90:\n        honor.append(name)\nprint("honor list:", honor)',
          explanation: {
            ar: "شرط حدي دقيق يشمل 90 نفسها.",
            en: "A precise boundary condition including 90 itself.",
          },
          expectedOutput: "honor list: ['Sara', 'Mona']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تتبّع بثلاث قيم قبل التشغيل (Trace three values before running)",
            en: "Tip: trace three values before running",
          },
          body: {
            ar: "قيمة ناجحة وقيمة رافضة وقيمة حدية على الورقة تصطاد أكثر الأخطاء المنطقية قبل أي تشغيل.",
            en: "One passing, one failing, and one boundary value on paper catch most logic errors before any run.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: صفات خوارزمية جيدة (Decision guide)",
          en: "Decision guide: Qualities of a good algorithm",
        },
        paragraphs: {
          ar: ["افحص خوارزميتك بأربعة أسئلة قبل ترجمتها لأي لغة."],
          en: [
            "Check your algorithm with four questions before translating it to any language.",
          ],
        },
        table: {
          title: {
            ar: "صفات خوارزمية جيدة",
            en: "Qualities of a good algorithm",
          },
          headers: {
            ar: ["الصفة", "السؤال", "علامة الخطر"],
            en: ["Quality", "Question", "Danger sign"],
          },
          rows: [
            {
              cellsAr: [
                "الدقة (Precision)",
                "هل لكل خطوة معنى واحد؟",
                "كلمات مثل «مناسب» و«قريبًا»",
              ],
              cellsEn: [
                "Precision",
                "Does each step have one meaning?",
                "Words like suitable and soon",
              ],
            },
            {
              cellsAr: [
                "الانتهاء (Termination)",
                "هل تنتهي دائمًا؟",
                "حلقة بلا شرط خروج",
              ],
              cellsEn: [
                "Termination",
                "Does it always end?",
                "Loop with no exit condition",
              ],
            },
            {
              cellsAr: [
                "الصحة (Correctness)",
                "هل النتيجة مطابقة للمواصفة؟",
                "حالة حدية غير محسومة",
              ],
              cellsEn: [
                "Correctness",
                "Does the result match the specification?",
                "Unsettled edge case",
              ],
            },
            {
              cellsAr: [
                "الوضوح (Clarity)",
                "هل يفهمها غيرك وينفّذها؟",
                "خطوات مضغوطة غامضة",
              ],
              cellsEn: [
                "Clarity",
                "Can another person execute it?",
                "Compressed vague steps",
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
          ar: "خطأ شائع: خطوات غامضة",
          en: "Common mistake: vague steps",
        },
        body: {
          ar: "«راجع البيانات جيدًا» ليست خطوة؛ حدّد ما يُفحص وبأي شرط يُرفض.",
          en: "Review the data well is not a step; define what is checked and by what condition it is rejected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: حلقة لا تنتهي",
          en: "Common mistake: non-terminating loop",
        },
        body: {
          ar: "تكرار بلا تقدم نحو شرط الخروج يدور للأبد؛ كل حلقة تحتاج ما يقربها من النهاية.",
          en: "Repetition without progress toward the exit condition spins forever; every loop needs what brings it nearer the end.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: ترجمة قبل تصميم",
          en: "Common mistake: translating before designing",
        },
        body: {
          ar: "شيفرة بلا شبه شيفرة تخفي المنطق في التفاصيل؛ صمّم الفكرة أولًا بلغة بشرية.",
          en: "Code without pseudocode hides logic in details; design the idea first in human language.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شبه شيفرة عدّ الناجحين",
          en: "Exercise 1: pseudocode counting passes",
        },
        prompt: {
          ar: "اكتب شبه شيفرة في تعليقات ثم ترجمها: عدّ الدرجات 50 فأكثر في قائمة.",
          en: "Write pseudocode in comments then translate: count grades of 50 or more in a list.",
        },
        requirements: {
          ar: ["شبه شيفرة قبل الشيفرة.", "عدّاد يزيد بشرط حدي دقيق."],
          en: [
            "Pseudocode before code.",
            "Counter increasing on a precise boundary condition.",
          ],
        },
        hint: {
          ar: "50 نفسها ناجحة لأن الشرط فأكثر.",
          en: "50 itself passes because the condition is or more.",
        },
        solution: {
          language: "python",
          code: '# pseudocode: count = 0; for each grade: if grade >= 50: count += 1; print count\ngrades = [40, 50, 75, 49, 90]\ncount = 0\nfor grade in grades:\n    if grade >= 50:\n        count += 1\nprint("passed:", count)',
          explanation: {
            ar: "فكرة مصممة بشبه شيفرة ثم مترجمة حرفيًا.",
            en: "Idea designed in pseudocode then literally translated.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تتبع مجموع تراكمي",
          en: "Exercise 2: trace a running sum",
        },
        prompt: {
          ar: "تتبّع يدويًا ثم نفّذ: مجموع الأعداد 1 إلى 5 بحلقة واطبع المجموع بعد كل خطوة.",
          en: "Trace manually then implement: sum of 1 to 5 with a loop, printing the sum after each step.",
        },
        requirements: {
          ar: ["جدول تتبع في تعليق.", "مجموع مرحلي مطبوع كل خطوة."],
          en: [
            "Trace table in a comment.",
            "Intermediate sum printed each step.",
          ],
        },
        hint: {
          ar: "range(1, 6) تعطي 1 إلى 5.",
          en: "range(1, 6) gives 1 through 5.",
        },
        solution: {
          language: "python",
          code: '# trace: total 0 -> +1=1 -> +2=3 -> +3=6 -> +4=10 -> +5=15\ntotal = 0\nfor n in range(1, 6):\n    total += n\n    print("after", n, "total", total)',
          explanation: {
            ar: "تتبع ورقي يطابق تنفيذًا فعليًا خطوة خطوة.",
            en: "Paper trace matching actual execution step by step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخوارزمية خطوات دقيقة مرتبة منتهية.",
      "شبه الشيفرة تصمم المنطق بلغة بشرية منظمة.",
      "مخطط التدفق يكشف فروعًا منسية وحلقات بلا مخرج.",
      "التتبع اليدوي يصطاد الخطأ المنطقي رخيصًا.",
      "الخوارزمية فكرة والبرنامج ترجمتها.",
    ],
    takeawaysEn: [
      "An algorithm is precise, ordered, terminating steps.",
      "Pseudocode designs logic in organized human language.",
      "Flowcharts reveal forgotten branches and exitless loops.",
      "Manual tracing catches logic errors cheaply.",
      "The algorithm is the idea; the program its translation.",
    ],
    glossary: [
      {
        term: "الخوارزمية (Algorithm)",
        definition: {
          ar: "خطوات دقيقة منتهية تحوّل مدخلات لمخرجات.",
          en: "Precise terminating steps turning inputs into outputs.",
        },
      },
      {
        term: "شبه الشيفرة (Pseudocode)",
        definition: {
          ar: "وصف الخوارزمية بلغة بشرية منظمة قبل البرمجة.",
          en: "Describing the algorithm in organized human language before coding.",
        },
      },
      {
        term: "مخطط التدفق (Flowchart)",
        definition: {
          ar: "رسم خطوات الخوارزمية وقراراتها بأسهم.",
          en: "Drawing algorithm steps and decisions with arrows.",
        },
      },
      {
        term: "التتبع (Trace)",
        definition: {
          ar: "تنفيذ يدوي بجدول قيم خطوة خطوة.",
          en: "Manual execution with a value table step by step.",
        },
      },
      {
        term: "الانتهاء (Termination)",
        definition: {
          ar: "وصول الخوارزمية لنتيجة بعد خطوات محدودة.",
          en: "The algorithm reaching a result after finite steps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزمية دقيقة تنتهي دائمًا\nsteps = ["read inputs", "decide", "produce output"]\nfor i, step in enumerate(steps, 1):\n    print(i, step)',
    quiz: [
      {
        questionAr:
          "وصفة: «أضف ماءً حتى يبدو مناسبًا ثم اخبز حتى ينضج». لماذا ليست خوارزمية؟",
        questionEn:
          "Recipe: add water until it looks right, bake until done. Why is it not an algorithm?",
        optionsAr: [
          "لأنها عن الطبخ",
          "لأنها قصيرة",
          "خطوات غامضة بلا مقادير وشروط دقيقة قابلة للتنفيذ الموحد",
          "لأنها بلا حاسوب",
        ],
        optionsEn: [
          "Because it is about cooking",
          "Because it is short",
          "Vague steps without precise amounts and conditions for uniform execution",
          "Because it has no computer",
        ],
        answer: 2,
        explanationAr: "الدقة شرط الخوارزمية الأول.",
        explanationEn: "Precision is the algorithm's first condition.",
      },
      {
        questionAr: "حلقة تكرر «حاول مجددًا» دون أي تغيير في الحالة. الخطر؟",
        questionEn:
          "A loop repeats try again with no state change. The danger?",
        optionsAr: [
          "سرعة زائدة",
          "ذاكرة ممتلئة حتمًا",
          "لا خطر",
          "عدم الانتهاء: دوران أبدي بلا تقدم نحو الخروج",
        ],
        optionsEn: [
          "Excess speed",
          "Certainly full memory",
          "No danger",
          "Non-termination: eternal spinning without progress toward exit",
        ],
        answer: 3,
        explanationAr: "كل حلقة تحتاج تقدمًا يقربها من شرط الخروج.",
        explanationEn: "Every loop needs progress toward its exit condition.",
      },
      {
        questionAr: "فائدة شبه الشيفرة قبل لغة البرمجة؟",
        questionEn: "The benefit of pseudocode before a programming language?",
        optionsAr: [
          "تصميم المنطق وفحصه دون انشغال بتفاصيل قواعد اللغة",
          "تشغيل أسرع",
          "حذف الحاجة للاختبار",
          "استبدال المواصفة",
        ],
        optionsEn: [
          "Designing and checking logic without language-rule distractions",
          "Faster execution",
          "Removing the need to test",
          "Replacing the specification",
        ],
        answer: 0,
        explanationAr: "الفكرة أولًا، والترجمة لاحقًا.",
        explanationEn: "Idea first, translation later.",
      },
      {
        questionAr: "طالب معدله 90 وشرط الشرف «90 فأكثر» فاستُبعد. نوع الخطأ؟",
        questionEn:
          "A student averaging 90 was excluded from an honor condition of 90 or more. Error type?",
        optionsAr: [
          "خطأ تمثيل بيانات",
          "خطأ حدي: الشرط المنفّذ أكبر من فقط لا فأكثر",
          "خطأ تفكيك",
          "لا خطأ",
        ],
        optionsEn: [
          "Representation error",
          "Boundary error: implemented condition was greater-than only, not or-more",
          "Decomposition error",
          "No error",
        ],
        answer: 1,
        explanationAr: "التساوي حالة حدية تُحسم في الصياغة والتنفيذ معًا.",
        explanationEn:
          "Equality is an edge case settled in framing and implementation together.",
      },
    ],
  },
  {
    slug: "sequence-selection-iteration",
    titleAr:
      "التسلسل والاختيار والتكرار: لبنات كل خوارزمية (Sequence, Selection, Iteration)",
    titleEn:
      "Sequence, Selection, Iteration: Building Blocks of Every Algorithm",
    summaryAr:
      "أي خوارزمية تُبنى من ثلاث لبنات فقط: التسلسل (Sequence) خطوات متتابعة، والاختيار (Selection) قرار بفروع، والتكرار (Iteration) حلقة بشرط خروج. ستتعلم تركيبها متداخلة، والمتغيرات بوصفها ذاكرة الخوارزمية، وأنماط الحلقات الشائعة: عدّاد ومجموع وبحث.",
    summaryEn:
      "Every algorithm builds from only three blocks: sequence of consecutive steps, selection deciding branches, and iteration looping with an exit condition. You will learn nesting them, variables as algorithm memory, and common loop patterns: counter, accumulator, and search.",
    duration: "90 دقيقة",
    source: "https://cs50.harvard.edu/x/",
    prerequisitesAr: [
      "الخوارزمية وشبه الشيفرة والتتبع اليدوي.",
      "شرط حدي دقيق بفأكثر.",
    ],
    prerequisitesEn: [
      "Algorithms, pseudocode, and manual tracing.",
      "Precise boundary conditions with or-more.",
    ],
    objectivesAr: [
      "تمييز اللبنات الثلاث في أي خوارزمية.",
      "تركيب اختيار داخل تكرار وتكرار داخل تكرار.",
      "استخدام متغيرات عدّاد ومجموع وأفضل قيمة.",
      "اختيار حلقة معلومة العدد أو مشروطة بالحالة.",
      "تتبع قيم المتغيرات عبر التكرارات.",
    ],
    objectivesEn: [
      "Distinguish the three blocks in any algorithm.",
      "Nest selection inside iteration and iteration inside iteration.",
      "Use counter, accumulator, and best-value variables.",
      "Choose counted loops or condition loops.",
      "Trace variable values across iterations.",
    ],
    explanationAr: [
      "التسلسل (Sequence) تنفيذ خطوات بترتيبها: اقرأ ثم احسب ثم اطبع، وتبديل الترتيب قد يغيّر النتيجة أو يكسرها. والاختيار (Selection) قرار يفرّع الطريق بحسب شرط، والتكرار (Iteration) إعادة خطوات حتى يتحقق شرط خروج.",
      "المتغير (Variable) ذاكرة الخوارزمية المسماة: عدّاد (Counter) يزيد بواحد، ومجمّع (Accumulator) يضيف قيمًا، وأفضل قيمة (Best-so-far) تتحدث حين تجد أحسن. أنماط الحلقات الثلاثة هذه تحل نصف مسائل البيانات اليومية.",
      "حلقة معلومة العدد تناسب عناصر قائمة معروفة، وحلقة مشروطة تناسب انتظار حدث: كرر حتى ينجح الاتصال أو تنفد المحاولات. في الحلقة المشروطة ضع دائمًا حدًا أقصى للمحاولات حتى لا تدور للأبد.",
      "التداخل (Nesting) تركيب اللبنات: اختيار داخل تكرار يصفّي عناصر، وتكرار داخل تكرار يعالج جداول صفوف وأعمدة. كل مستوى تداخل يضاعف العمل؛ تتبّع القيم على الورقة قبل أن يبتلعك التعقيد.",
    ],
    explanationEn: [
      "Sequence executes steps in order: read, compute, print; swapping order may change or break the result. Selection branches the path by a condition, and iteration repeats steps until an exit condition holds.",
      "A variable is the algorithm's named memory: a counter increments by one, an accumulator adds values, and a best-so-far updates when it finds better. These three loop patterns solve half of daily data problems.",
      "A counted loop fits known list items; a condition loop fits waiting for an event: repeat until connection succeeds or attempts run out. In condition loops always set a maximum attempts bound so it never spins forever.",
      "Nesting composes the blocks: selection inside iteration filters items, iteration inside iteration processes row-column tables. Each nesting level multiplies work; trace values on paper before complexity swallows you.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّاد بسيط في حلقة (Start here: an easy example first)",
          en: "Start here: an easy example first — a simple counter in a loop",
        },
        paragraphs: {
          ar: [
            "تسلسل وتكرار في أبسط صورة: عدّاد يبدأ صفرًا ويزيد مع كل اسم، ثم يُطبع المجموع. لاحظ أن الطباعة بعد الحلقة لا داخلها، فتخرج مرة واحدة.",
            "شرح سطرًا سطرًا: (1) قائمة الأسماء الثلاثة مدخلات الخوارزمية. (2) العدّاد يبدأ صفرًا قبل أي تكرار. (3) حلقة تمر على كل اسم مرة واحدة. (4) كل مرور يزيد العدّاد بواحد؛ += تعني أضف واحفظ. (5) بعد انتهاء الحلقة يطبع المجموع النهائي مرة واحدة.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Sequence and iteration in simplest form: a counter starts at zero, increases with each name, then the total prints. Notice printing is after the loop, not inside, so it appears once.",
            "Line by line: (1) The three-name list is the algorithm input. (2) The counter starts at zero before any iteration. (3) A loop visits each name once. (4) Each visit increments the counter; += means add and store. (5) After the loop ends, prints the final total once.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'names = ["Sara", "Ali", "Mona"]\ncount = 0\nfor name in names:\n    count += 1\nprint("total names:", count)',
          explanation: {
            ar: "نمط العدّاد: ابدأ صفرًا وزد مع كل عنصر.",
            en: "Counter pattern: start at zero, increment per item.",
          },
          expectedOutput: "total names: 3",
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
          ar: "اختيار داخل تكرار: تصفية ومجموع وأفضل قيمة (Selection inside iteration)",
          en: "Selection inside iteration: filter, sum, and best value",
        },
        paragraphs: {
          ar: [
            "درجات فصل: نريد عدد الناجحين ومجموعهم وأعلى درجة في مرور واحد. ثلاث ذاكرات تعمل معًا داخل الحلقة: عدّاد ومجمّع وأفضل قيمة، واختيار يقرر دخول كل درجة في الحساب.",
            "مرور واحد بدل ثلاثة أسرع وأوضح حين تتشارك الشروط. لكن إن تعقدت الشروط فافصل المرورات؛ وضوح الخوارزمية يسبق اختصارها.",
          ],
          en: [
            "Class grades: we want pass count, their sum, and highest grade in one pass. Three memories work together inside the loop: counter, accumulator, best value, with selection deciding each grade's entry into the calculation.",
            "One pass instead of three is faster and clearer when conditions are shared. But if conditions complicate, separate the passes; algorithm clarity precedes brevity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'grades = [95, 40, 82, 90, 55]\npassed = 0\ntotal = 0\nbest = 0\nfor grade in grades:\n    if grade >= 50:\n        passed += 1\n        total += grade\n    if grade > best:\n        best = grade\nprint("passed:", passed, "sum:", total, "best:", best)',
          explanation: {
            ar: "ثلاثة أنماط حلقة في مرور واحد منظم.",
            en: "Three loop patterns in one organized pass.",
          },
          expectedOutput: "passed: 4 sum: 322 best: 95",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حلقة مشروطة بلا حد أقصى (Condition loop without a bound)",
            en: "Warning: a condition loop without a bound",
          },
          body: {
            ar: "كرر حتى ينجح الاتصال قد يدور للأبد؛ أضف دائمًا حد محاولات أقصى وخطة عند نفادها.",
            en: "Repeat until connection succeeds may spin forever; always add a maximum attempts bound and a plan when it runs out.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: اختر نمط الحلقة المناسب (Decision guide)",
          en: "Decision guide: Choose the fitting loop pattern",
        },
        paragraphs: {
          ar: ["سؤالك عن البيانات يحدد ذاكرة الحلقة التي تحتاجها."],
          en: [
            "Your question about the data determines the loop memory you need.",
          ],
        },
        table: {
          title: {
            ar: "اختر نمط الحلقة المناسب",
            en: "Choose the fitting loop pattern",
          },
          headers: {
            ar: ["سؤالك", "النمط", "الذاكرة"],
            en: ["Your question", "Pattern", "Memory"],
          },
          rows: [
            {
              cellsAr: [
                "كم عنصرًا يحقق الشرط؟",
                "عدّاد (Counter)",
                "عدد يزيد بواحد",
              ],
              cellsEn: [
                "How many items meet the condition?",
                "Counter",
                "Number incrementing by one",
              ],
            },
            {
              cellsAr: [
                "ما مجموع القيم؟",
                "مجمّع (Accumulator)",
                "مجموع تراكمي",
              ],
              cellsEn: [
                "What is the values' sum?",
                "Accumulator",
                "Running total",
              ],
            },
            {
              cellsAr: [
                "ما الأكبر أو الأصغر؟",
                "أفضل قيمة (Best-so-far)",
                "قيمة تتحدث عند الأفضل",
              ],
              cellsEn: [
                "What is largest or smallest?",
                "Best-so-far",
                "Value updating on better",
              ],
            },
            {
              cellsAr: [
                "هل يوجد عنصر كذا؟",
                "بحث (Search)",
                "علم نجاح وخروج مبكر",
              ],
              cellsEn: [
                "Does such an item exist?",
                "Search",
                "Success flag and early exit",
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
          ar: "خطأ شائع: طباعة داخل الحلقة بلا قصد",
          en: "Common mistake: unintended printing inside the loop",
        },
        body: {
          ar: "مسافة بادئة واحدة تنقل الطباعة داخل التكرار فتتكرر النتيجة؛ راجع بنية الأسطر.",
          en: "One indentation moves printing inside iteration, repeating output; review line structure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: عدّاد لا يُصفَّر",
          en: "Common mistake: counter not reset",
        },
        body: {
          ar: "بدء العدّاد من قيمة سابقة يفسد النتيجة؛ هيّئ الذاكرة قبل الحلقة دائمًا.",
          en: "Starting a counter from a previous value corrupts the result; always initialize memory before the loop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: أفضل قيمة تبدأ خطأ",
          en: "Common mistake: best value wrongly initialized",
        },
        body: {
          ar: "أعلى درجة تبدأ صفرًا تناسب درجات موجبة، لكن أصغر قيمة تبدأ صفرًا تعطي صفرًا كاذبًا؛ هيّئ من أول عنصر.",
          en: "Highest grade starting at zero fits positive grades, but smallest starting at zero gives a false zero; initialize from the first item.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أصغر قيمة بأمان",
          en: "Exercise 1: smallest value safely",
        },
        prompt: {
          ar: "ابحث عن أصغر سعر في قائمة مهيئًا من أول عنصر، مع حالة قائمة فارغة.",
          en: "Find the smallest price in a list initializing from the first item, with an empty-list case.",
        },
        requirements: {
          ar: ["تهيئة من أول عنصر.", "فراغ يعطي رسالة واضحة."],
          en: [
            "Initialization from first item.",
            "Emptiness gives a clear message.",
          ],
        },
        hint: {
          ar: "ابدأ من prices[0] لا من صفر.",
          en: "Start from prices[0], not zero.",
        },
        solution: {
          language: "python",
          code: 'prices = [40, 15, 25, 15, 60]\nif prices:\n    smallest = prices[0]\n    for price in prices:\n        if price < smallest:\n            smallest = price\n    print("smallest:", smallest)\nelse:\n    print("no prices")',
          explanation: {
            ar: "نمط أفضل قيمة مهيأ بصحة وحالة حدية آمنة.",
            en: "Best-value pattern correctly initialized with safe edge case.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محاولات محدودة",
          en: "Exercise 2: bounded attempts",
        },
        prompt: {
          ar: "حاكِ اتصالًا ينجح في المحاولة الثالثة بحلقة مشروطة وحد أقصى خمس محاولات.",
          en: "Simulate a connection succeeding on the third attempt with a condition loop bounded at five attempts.",
        },
        requirements: {
          ar: ["حد أقصى معلن للمحاولات.", "رسالة نجاح أو نفاد واضحة."],
          en: [
            "Declared maximum attempts.",
            "Clear success or exhaustion message.",
          ],
        },
        hint: {
          ar: "شرطان للخروج: نجاح أو نفاد حد.",
          en: "Two exits: success or bound exhaustion.",
        },
        solution: {
          language: "python",
          code: 'attempt = 0\nconnected = False\nwhile not connected and attempt < 5:\n    attempt += 1\n    print("attempt", attempt)\n    if attempt == 3:\n        connected = True\nprint("connected:" if connected else "gave up after", attempt, "attempts")',
          explanation: {
            ar: "حلقة مشروطة آمنة بحد أقصى وخطة نفاد.",
            en: "Safe condition loop with bound and exhaustion plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثلاث لبنات تبني كل خوارزمية: تسلسل واختيار وتكرار.",
      "المتغير ذاكرة الخوارزمية: عدّاد ومجمّع وأفضل قيمة.",
      "هيّئ الذاكرة قبل الحلقة دائمًا.",
      "حلقة مشروطة تحتاج حد محاولات أقصى.",
      "التداخل قوي ويضاعف العمل؛ تتبّع قبل التشغيل.",
    ],
    takeawaysEn: [
      "Three blocks build every algorithm: sequence, selection, iteration.",
      "Variables are algorithm memory: counter, accumulator, best value.",
      "Always initialize memory before the loop.",
      "Condition loops need a maximum attempts bound.",
      "Nesting is powerful and multiplies work; trace before running.",
    ],
    glossary: [
      {
        term: "التسلسل (Sequence)",
        definition: {
          ar: "خطوات تُنفَّذ بترتيبها المكتوب.",
          en: "Steps executed in written order.",
        },
      },
      {
        term: "الاختيار (Selection)",
        definition: {
          ar: "قرار يفرّع التنفيذ بحسب شرط.",
          en: "A decision branching execution by condition.",
        },
      },
      {
        term: "التكرار (Iteration)",
        definition: {
          ar: "إعادة خطوات حتى شرط خروج.",
          en: "Repeating steps until an exit condition.",
        },
      },
      {
        term: "العدّاد والمجمّع (Counter and Accumulator)",
        definition: {
          ar: "ذاكرة تعدّ العناصر أو تجمع القيم.",
          en: "Memory counting items or summing values.",
        },
      },
      {
        term: "التداخل (Nesting)",
        definition: {
          ar: "لبنة داخل لبنة كاختيار داخل تكرار.",
          en: "A block inside a block, like selection inside iteration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — تسلسل واختيار وتكرار\ntotal = 0\nfor n in [10, 20, 30]:\n    total += n\nprint("total:", total)',
    quiz: [
      {
        questionAr:
          "خوارزمية تقرأ درجات وتعدّ الناجحين وتطبع العدد. اللبنات المستخدمة؟",
        questionEn:
          "An algorithm reads grades, counts passes, prints the count. Blocks used?",
        optionsAr: [
          "تسلسل فقط",
          "اختيار فقط بلا تكرار",
          "لا لبنات",
          "تسلسل وتكرار واختيار داخل التكرار",
        ],
        optionsEn: [
          "Sequence only",
          "Selection only without iteration",
          "No blocks",
          "Sequence, iteration, and selection inside iteration",
        ],
        answer: 3,
        explanationAr:
          "مرور على الدرجات تكرار، وشرط النجاح اختيار، والترتيب تسلسل.",
        explanationEn:
          "Visiting grades is iteration, pass condition selection, ordering sequence.",
      },
      {
        questionAr: "بحث عن أصغر سعر بدأ بصفر فأعطى صفرًا دائمًا. الإصلاح؟",
        questionEn:
          "Smallest-price search starting at zero always gave zero. The fix?",
        optionsAr: [
          "التهيئة من أول عنصر فعلي في القائمة",
          "البدء بسالب مئة",
          "حذف الحلقة",
          "طباعة صفر",
        ],
        optionsEn: [
          "Initialize from the list's actual first item",
          "Start at negative hundred",
          "Delete the loop",
          "Print zero",
        ],
        answer: 0,
        explanationAr: "أفضل قيمة تُهيأ من البيانات لا من رقم مفترض.",
        explanationEn:
          "Best value initializes from data, not an assumed number.",
      },
      {
        questionAr:
          "حلقة «كرر حتى يرد الخادم» بلا حد محاولات في تطبيق إنتاجي. الحكم؟",
        questionEn:
          "A repeat until server responds loop with no attempt bound in production. Judgment?",
        optionsAr: [
          "ممتازة لأنها صبورة",
          "خطر دوران أبدي؛ يلزم حد أقصى وخطة نفاد",
          "أسرع حل",
          "لا حاجة لحد",
        ],
        optionsEn: [
          "Excellent because patient",
          "Eternal-spin risk; a maximum bound and exhaustion plan are required",
          "Fastest solution",
          "No bound needed",
        ],
        answer: 1,
        explanationAr: "الانتهاء المضمون صفة خوارزمية أساسية.",
        explanationEn: "Guaranteed termination is a core algorithm quality.",
      },
      {
        questionAr: "نتيجة تُطبع خمس مرات بدل مرة واحدة بعد حلقة. السبب الأرجح؟",
        questionEn:
          "A result prints five times instead of once after a loop. Most likely cause?",
        optionsAr: [
          "الحاسوب يكرر وحده",
          "القائمة مكررة حتمًا",
          "سطر الطباعة داخل الحلقة بمسافة بادئة زائدة",
          "العدّاد خاطئ",
        ],
        optionsEn: [
          "Computer repeats alone",
          "List certainly duplicated",
          "The print line is inside the loop with extra indentation",
          "Counter is wrong",
        ],
        answer: 2,
        explanationAr: "البنية والمسافة البادئة تحددان نطاق التكرار.",
        explanationEn: "Structure and indentation define iteration scope.",
      },
    ],
  },
  {
    slug: "logic-conditions-edge-cases",
    titleAr:
      "المنطق والشروط والحالات الحدية: قرارات لا تنكسر (Logic, Conditions, Edge Cases)",
    titleEn: "Logic, Conditions, and Edge Cases: Decisions That Do Not Break",
    summaryAr:
      "المنطق البولياني (Boolean Logic) بـ«و» و«أو» و«ليس» يبني قرارات مركبة دقيقة، وجدول الحقيقة (Truth Table) يفحصها كلها، والحالات الحدية (Edge Cases) تختبر حدودها. ستتعلم صياغة شروط أهلية وخصومات وصلاحيات بلا ثغرات.",
    summaryEn:
      "Boolean logic with AND, OR, and NOT builds precise compound decisions; a truth table checks them all, and edge cases test their boundaries. You will learn framing eligibility, discount, and permission conditions without loopholes.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    prerequisitesAr: [
      "اختيار بفروع وشرط حدي دقيق.",
      "تتبع يدوي بقيم ناجحة ورافضة وحدية.",
    ],
    prerequisitesEn: [
      "Selection with branches and precise boundary conditions.",
      "Manual tracing with passing, failing, and boundary values.",
    ],
    objectivesAr: [
      "تركيب شروط بـ AND وOR وNOT بصحة.",
      "بناء جدول حقيقة لشرط مركب وفحص كل صفوفه.",
      "اكتشاف حالات حدية عند كل حد رقمي وزمني.",
      "ترتيب الشروط من الأخص إلى الأعم بلا فرع ميت.",
      "صياغة قواعد أهلية وصلاحيات بلا ثغرات.",
    ],
    objectivesEn: [
      "Compose conditions with AND, OR, and NOT correctly.",
      "Build a truth table for a compound condition and check all rows.",
      "Discover edge cases at every numeric and time boundary.",
      "Order conditions specific-to-general with no dead branch.",
      "Frame eligibility and permission rules without loopholes.",
    ],
    explanationAr: [
      "الشرط (Condition) سؤال جوابه نعم أو لا: العمر 18 فأكثر؟ الرصيد يكفي؟ المنطق البولياني (Boolean Logic) يركّب الأسئلة: «و» (AND) تتطلب الكل، و«أو» (OR) يكفيها واحد، و«ليس» (NOT) تعكس الجواب. الخلط بين «و» و«أو» أشهر ثغرات الصلاحيات.",
      "جدول الحقيقة (Truth Table) يسرد كل تركيبات المدخلات ونتائجها: شرطان يعطيان أربعة صفوف، وثلاثة تعطي ثمانية. فحص الصفوف كلها يكشف تركيبة منسية قبل أن يكشفها مستخدم في إنتاج حقيقي.",
      "الحالة الحدية (Edge Case) تقع عند الحد نفسه: عمر 18 تمامًا، رصيد يساوي السعر، آخر يوم في العرض. اختبر دائمًا ثلاث قيم حول كل حد: قبله وعنده وبعده، فأكثر الأخطاء تسكن عند التساوي.",
      "ترتيب الفروع من الأخص إلى الأعم: خصم الطالب المتفوق قبل خصم الطالب العام، وإلا ابتلع الفرع العام الحالات الخاصة وصار الفرع الخاص ميتًا لا يُبلغ أبدًا. ووثّق كل قاعدة بمثال ناجح ورافض وحدي.",
    ],
    explanationEn: [
      "A condition is a yes/no question: age 18 or more? Balance sufficient? Boolean logic composes questions: AND requires all, OR needs one, NOT inverts the answer. Confusing AND with OR is the most famous permission loophole.",
      "A truth table lists every input combination and its result: two conditions give four rows, three give eight. Checking all rows reveals a forgotten combination before a real production user does.",
      "An edge case sits exactly at the boundary: age exactly 18, balance equal to price, the offer's last day. Always test three values around each boundary: before, at, and after; most errors live at equality.",
      "Order branches specific-to-general: excellent-student discount before general student discount, else the general branch swallows special cases and the special branch becomes dead, never reached. Document each rule with passing, failing, and boundary examples.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أهلية قيادة بشرطين معًا (Start here: an easy example first)",
          en: "Start here: an easy example first — driving eligibility with two conditions together",
        },
        paragraphs: {
          ar: [
            "قيادة تتطلب عمرًا 18 فأكثر ورخصة معًا: شرطان بـ«و» فلا يكفي أحدهما. المثال يختبر شخصًا يحقق الشرطين وآخر ينقصه العمر.",
            "شرح سطرًا سطرًا: (1) العمر الحالي مخزن في age. (2) امتلاك رخصة قيمة منطقية True تعني نعم. (3) and تتطلب الشرطين معًا؛ كلاهما صحيح فالنتيجة True. (4) تغيير العمر إلى 17 يكسر الشرط الأول. (5) النتيجة False رغم وجود الرخصة؛ «و» لا ترحم نقصًا.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Driving requires age 18 or more and a license together: two conditions with AND, so neither alone suffices. The example tests a person meeting both and another lacking age.",
            "Line by line: (1) Current age stored in age. (2) License possession is Boolean True meaning yes. (3) and requires both conditions; both true gives True. (4) Changing age to 17 breaks the first condition. (5) Result False despite the license; AND forgives nogap.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'age = 20\nhas_license = True\nprint("can drive:", age >= 18 and has_license)\nage = 17\nprint("can drive:", age >= 18 and has_license)',
          explanation: {
            ar: "AND تعني الكل معًا بلا استثناء.",
            en: "AND means all together without exception.",
          },
          expectedOutput: "can drive: True\ncan drive: False",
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
          ar: "خصم بفرعين: الأخص قبل الأعم وحدود مختبرة (Two-branch discount: specific first)",
          en: "Two-branch discount: specific before general, boundaries tested",
        },
        paragraphs: {
          ar: [
            "قاعدة متجر: طالب متفوق بمعدل 90 فأكثر خصم 30%، وطالب عام خصم 10%، وغيرهما لا خصم. ترتيب الفروع حاسم: لو فُحص الطالب العام أولًا لأخذ المتفوق 10% فقط وصار فرع 30% ميتًا.",
            "اختبر الحدود: معدل 90 تمامًا يستحق 30% لأن الشرط فأكثر، و89.9 يستحق 10%، وغير طالب بمعدل عالٍ لا خصم. ثلاث قيم حول الحد تثبت صحة القاعدة.",
          ],
          en: [
            "Store rule: excellent student averaging 90 or more gets 30% off, general student 10%, others none. Branch order is decisive: checking general student first would give the excellent only 10% and kill the 30% branch.",
            "Test boundaries: exactly 90 earns 30% because the condition is or-more, 89.9 earns 10%, and a non-student with high average gets none. Three values around the boundary prove the rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def discount(is_student, average):\n    if is_student and average >= 90:\n        return 30\n    if is_student:\n        return 10\n    return 0\n\nprint(discount(True, 90))\nprint(discount(True, 89.9))\nprint(discount(False, 99))",
          explanation: {
            ar: "فرع أخص أولًا وحدود مختبرة بثلاث قيم.",
            en: "Specific branch first, boundaries tested with three values.",
          },
          expectedOutput: "30\n10\n0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: OR في الصلاحيات ثغرة كلاسيكية (OR in permissions is a classic loophole)",
            en: "Warning: OR in permissions is a classic loophole",
          },
          body: {
            ar: "«مدير أو مالك السجل» قد تفتح بابًا أوسع مما قصدت؛ راجع كل OR في قواعد الوصول بجدول حقيقة.",
            en: "Manager or record owner may open a wider door than intended; review every OR in access rules with a truth table.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: جدول حقيقة AND وOR (Decision guide)",
          en: "Decision guide: Truth table for AND and OR",
        },
        paragraphs: {
          ar: ["أربعة صفوف تحسم معنى كل رابط منطقي بلا تخمين."],
          en: [
            "Four rows settle each logical connective's meaning without guessing.",
          ],
        },
        table: {
          title: {
            ar: "جدول حقيقة AND وOR",
            en: "Truth table for AND and OR",
          },
          headers: {
            ar: ["الشرط أ", "الشرط ب", "أ AND ب", "أ OR ب"],
            en: ["Condition A", "Condition B", "A AND B", "A OR B"],
          },
          rows: [
            {
              cellsAr: ["صحيح", "صحيح", "صحيح", "صحيح"],
              cellsEn: ["True", "True", "True", "True"],
            },
            {
              cellsAr: ["صحيح", "خطأ", "خطأ", "صحيح"],
              cellsEn: ["True", "False", "False", "True"],
            },
            {
              cellsAr: ["خطأ", "صحيح", "خطأ", "صحيح"],
              cellsEn: ["False", "True", "False", "True"],
            },
            {
              cellsAr: ["خطأ", "خطأ", "خطأ", "خطأ"],
              cellsEn: ["False", "False", "False", "False"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: خلط AND بـOR",
          en: "Common mistake: confusing AND with OR",
        },
        body: {
          ar: "أهلية بشرطين كُتبت بـOR فقبلت من يحقق واحدًا؛ اقرأ القاعدة بصوت عالٍ بلغة بشرية.",
          en: "Two-condition eligibility written with OR accepted whoever met one; read the rule aloud in human language.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: نسيان التساوي",
          en: "Common mistake: forgetting equality",
        },
        body: {
          ar: "شرط أكبر من 90 يستبعد صاحب 90 المستحق؛ حدّد فأكثر أو أكبر صراحة.",
          en: "Greater than 90 excludes the deserving 90 holder; state or-more versus greater explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: فرع عام يبتلع خاصًا",
          en: "Common mistake: general branch swallowing specific",
        },
        body: {
          ar: "فحص العام أولًا يجعل الخاص ميتًا؛ رتّب من الأخص إلى الأعم دائمًا.",
          en: "Checking general first kills the specific; always order specific-to-general.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أهلية منحة بثلاثة شروط",
          en: "Exercise 1: scholarship eligibility, three conditions",
        },
        prompt: {
          ar: "منحة تتطلب معدل 85 فأكثر وحضور 90% فأكثر وعدم رسوب سابق. نفّذ واختبر حالة حدية وحالة ناقصة.",
          en: "A scholarship requires average 85+, attendance 90%+, and no prior failure. Implement and test a boundary and a missing case.",
        },
        requirements: {
          ar: ["ثلاثة شروط بـAND وNOT.", "قيم حدية مختبرة."],
          en: ["Three conditions with AND and NOT.", "Boundary values tested."],
        },
        hint: {
          ar: "not تعكس قيمة الرسوب السابق.",
          en: "not inverts the prior-failure value.",
        },
        solution: {
          language: "python",
          code: "def eligible(average, attendance, failed_before):\n    return average >= 85 and attendance >= 90 and not failed_before\n\nprint(eligible(85, 90, False))\nprint(eligible(95, 95, True))\nprint(eligible(84.9, 100, False))",
          explanation: {
            ar: "قاعدة مركبة دقيقة وحدودها مختبرة.",
            en: "Precise compound rule with tested boundaries.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جدول حقيقة برمجي",
          en: "Exercise 2: programmatic truth table",
        },
        prompt: {
          ar: "اطبع جدول حقيقة AND وOR لكل تركيبات شرطين.",
          en: "Print the AND and OR truth table for all two-condition combinations.",
        },
        requirements: {
          ar: ["أربعة صفوف كاملة.", "عناوين أعمدة واضحة."],
          en: ["Four complete rows.", "Clear column headings."],
        },
        hint: {
          ar: "حلقتان متداخلتان تولدان التركيبات.",
          en: "Nested loops generate the combinations.",
        },
        solution: {
          language: "python",
          code: 'print("A B | AND OR")\nfor a in [True, False]:\n    for b in [True, False]:\n        print(a, b, "|", a and b, a or b)',
          explanation: {
            ar: "كل التركيبات مفحوصة بلا صف منسي.",
            en: "All combinations checked with no forgotten row.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AND تتطلب الكل وOR يكفيها واحد وNOT تعكس.",
      "جدول الحقيقة يفحص كل التركيبات بلا نسيان.",
      "اختبر قبل الحد وعنده وبعده دائمًا.",
      "رتّب الفروع من الأخص إلى الأعم.",
      "كل قاعدة بمثال ناجح ورافض وحدي.",
    ],
    takeawaysEn: [
      "AND requires all, OR needs one, NOT inverts.",
      "Truth tables check all combinations without forgetting.",
      "Always test before, at, and after each boundary.",
      "Order branches specific-to-general.",
      "Every rule with passing, failing, and boundary examples.",
    ],
    glossary: [
      {
        term: "المنطق البولياني (Boolean Logic)",
        definition: {
          ar: "تركيب شروط نعم/لا بـAND وOR وNOT.",
          en: "Composing yes/no conditions with AND, OR, NOT.",
        },
      },
      {
        term: "جدول الحقيقة (Truth Table)",
        definition: {
          ar: "سرد كل تركيبات الشروط ونتائجها.",
          en: "Listing all condition combinations and results.",
        },
      },
      {
        term: "الحالة الحدية (Edge Case)",
        definition: {
          ar: "قيمة عند الحد نفسه تختبر الشرط.",
          en: "A value exactly at the boundary testing the condition.",
        },
      },
      {
        term: "الفرع الميت (Dead Branch)",
        definition: {
          ar: "فرع لا يُبلغ أبدًا لابتلاع فرع أعم قبله.",
          en: "A branch never reached, swallowed by an earlier general one.",
        },
      },
      {
        term: "الشرط المركب (Compound Condition)",
        definition: {
          ar: "شرط مبني من شروط أبسط بروابط منطقية.",
          en: "A condition built from simpler ones with logical connectives.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — منطق دقيق وحدود مختبرة\nage = 18\nprint("adult:", age >= 18)',
    quiz: [
      {
        questionAr:
          "دخول منطقة آمنة يتطلب بطاقة وبصمة معًا، فكُتب الشرط بـOR. الخطر؟",
        questionEn:
          "Secure-area entry requires card and fingerprint together, but the condition used OR. The danger?",
        optionsAr: [
          "من يملك أحدهما فقط يدخل؛ ثغرة صلاحيات كلاسيكية",
          "لا أحد يدخل أبدًا",
          "الدخول أبطأ فقط",
          "لا خطر",
        ],
        optionsEn: [
          "Whoever holds only one enters; a classic permission loophole",
          "Nobody ever enters",
          "Entry is merely slower",
          "No danger",
        ],
        answer: 0,
        explanationAr: "AND للاشتراط الكلي وOR للبدائل.",
        explanationEn: "AND for total requirement, OR for alternatives.",
      },
      {
        questionAr:
          "خصم متفوق 30% لا يُمنح أبدًا رغم وجود مستحقين. السبب الأرجح؟",
        questionEn:
          "The 30% excellent discount is never granted despite eligible students. Most likely cause?",
        optionsAr: [
          "الطلاب لا يستحقون",
          "فرع الطالب العام يُفحص أولًا فيبتلع المتفوقين",
          "المتجر مغلق",
          "النسبة كبيرة",
        ],
        optionsEn: [
          "Students do not deserve it",
          "The general-student branch is checked first, swallowing excellent students",
          "Store is closed",
          "Percentage too large",
        ],
        answer: 1,
        explanationAr: "الأخص قبل الأعم وإلا مات الفرع الخاص.",
        explanationEn: "Specific before general, else the special branch dies.",
      },
      {
        questionAr: "اختبار شرط عمر 18 فأكثر بقيم 17 و18 و19 يسمى؟",
        questionEn:
          "Testing an age 18-or-more condition with 17, 18, 19 is called?",
        optionsAr: [
          "اختبار عشوائي",
          "تعميم نمط",
          "اختبار حدود: قبل الحد وعنده وبعده",
          "تفكيك مشكلة",
        ],
        optionsEn: [
          "Random testing",
          "Pattern generalization",
          "Boundary testing: before, at, and after the boundary",
          "Problem decomposition",
        ],
        answer: 2,
        explanationAr: "أكثر الأخطاء تسكن عند التساوي مع الحد.",
        explanationEn: "Most errors live at equality with the boundary.",
      },
      {
        questionAr: "شرطان في جدول حقيقة يعطيان كم صفًا؟",
        questionEn: "Two conditions in a truth table give how many rows?",
        optionsAr: [
          "صفان",
          "ثلاثة صفوف",
          "ثمانية صفوف",
          "أربعة صفوف لكل التركيبات",
        ],
        optionsEn: [
          "Two rows",
          "Three rows",
          "Eight rows",
          "Four rows for all combinations",
        ],
        answer: 3,
        explanationAr: "كل شرط قيمتان: 2×2 تساوي أربعة.",
        explanationEn: "Each condition two values: 2×2 equals four.",
      },
    ],
  },
];
