import type { CourseLesson } from "@/data/course-types";

export const algorithmsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-an-algorithm",
    titleAr:
      "ما الخوارزمية؟ خطوات واضحة من مدخلات إلى مخرجات (What is an algorithm?)",
    titleEn: "What is an algorithm? Clear steps from input to output",
    summaryAr:
      "نبدأ من الصفر تمامًا: الخوارزمية (Algorithm) ليست سحرًا ولا معادلة مخيفة، بل خطوات واضحة مرتبة تحوّل ما عندك (المدخلات) إلى ما تريده (المخرجات)، مثل وصفة طبخ دقيقة. ستكتب أول خوارزمية خطوة بخطوة وتشغّلها بلغة Python وتغيّر أرقامها بنفسك.",
    summaryEn:
      "We start from absolute zero: an algorithm is not magic or a scary formula, but clear ordered steps that turn what you have (the input) into what you want (the output), like a precise cooking recipe. You will write your first algorithm step by step, run it in Python, and change its numbers yourself.",
    duration: "75 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "لا شيء إطلاقًا: هذا الدرس مصمم لمن لم يكتب سطر برمجة في حياته.",
      "حاسوب أو هاتف لتجربة الأمثلة القصيرة وتغيير أرقامها.",
    ],
    prerequisitesEn: [
      "Nothing at all: this lesson is designed for someone who has never written a line of code.",
      "A computer or phone to try the short examples and change their numbers.",
    ],
    objectivesAr: [
      "تعريف الخوارزمية بكلماتك اليومية دون مصطلحات.",
      "التمييز بين المدخلات والخطوات والمخرجات في أي مثال.",
      "شرح الفرق بين الخوارزمية والبرنامج.",
      "تتبّع خوارزمية إيجاد الأكبر يدويًا خطوة بخطوة.",
      "تشغيل مثال Python صغير وتغيير قيمة واحدة وملاحظة الفرق.",
    ],
    objectivesEn: [
      "Define an algorithm in your own everyday words.",
      "Distinguish input, steps, and output in any example.",
      "Explain the difference between an algorithm and a program.",
      "Trace the find-the-largest algorithm by hand, step by step.",
      "Run a small Python example, change one value, and observe the difference.",
    ],
    explanationAr: [
      "تخيّل وصفة لصنع كوب شاي: اغلِ الماء، ضع كيس الشاي، انتظر ثلاث دقائق، أضف السكر. هذه خطوات واضحة بترتيب محدد، ولو نفّذها أي شخص سيحصل على نتيجة مشابهة. الخوارزمية (Algorithm) هي هذا بالضبط: خطوات دقيقة مرتبة لحل مشكلة أو إنجاز مهمة. اسمها من اسم العالم محمد بن موسى الخوارزمي الذي كتب عن طرق الحساب قبل أكثر من ألف عام.",
      "كل خوارزمية لها ثلاثة أجزاء. المدخلات (Input): ما نبدأ به، مثل قائمة درجات طلاب. الخطوات (Steps): ما نفعله بالترتيب، مثل مقارنة كل درجة بأكبر درجة رأيناها حتى الآن. المخرجات (Output): النتيجة النهائية، مثل أكبر درجة. إذا غاب أي جزء أو كان غامضًا، فالوصفة ناقصة.",
      "الخوارزمية هي الفكرة، والبرنامج (Program) هو كتابتها بلغة يفهمها الحاسوب مثل Python. خوارزمية «إيجاد الأكبر» واحدة، لكن يمكن كتابتها بـPython أو JavaScript أو على ورقة وقلم، وستبقى الفكرة نفسها. لهذا نتعلم الخوارزميات: الفكرة تنتقل معك بين اللغات والأجهزة، أما اللغة فتتغير.",
      "الخوارزمية الجيدة لها صفات بسيطة: كل خطوة واضحة لا تحتاج تخمينًا، وعدد الخطوات منتهٍ أي تتوقف في النهاية ولا تدور للأبد، وتنتج النتيجة الصحيحة لكل مدخلات مسموحة. في هذا الكورس سنبني خوارزميات للبحث والفرز والرسوم البيانية واتخاذ القرار، وسنسأل دائمًا سؤالين: هل هي صحيحة؟ وكم خطوة تحتاج عندما تكبر البيانات؟",
    ],
    explanationEn: [
      "Imagine a recipe for a cup of tea: boil the water, add the tea bag, wait three minutes, add sugar. Clear steps in a fixed order; anyone following them gets a similar result. An algorithm is exactly that: precise ordered steps for solving a problem or completing a task. Its name comes from Muhammad ibn Musa al-Khwarizmi, who wrote about methods of calculation over a thousand years ago.",
      "Every algorithm has three parts. The input is what we start with, such as a list of student grades. The steps are what we do in order, such as comparing each grade with the largest seen so far. The output is the final result, such as the largest grade. If any part is missing or vague, the recipe is incomplete.",
      "The algorithm is the idea; a program is writing it in a language the computer understands, such as Python. The find-the-largest algorithm is one idea, but it can be written in Python, JavaScript, or on paper, and the idea stays the same. That is why we learn algorithms: the idea travels with you across languages and devices, while languages change.",
      "A good algorithm has simple properties: each step is clear and needs no guessing, the number of steps is finite so it eventually stops instead of looping forever, and it produces the correct result for every allowed input. In this course we will build algorithms for searching, sorting, graphs, and decision-making, always asking two questions: is it correct, and how many steps does it need as the data grows?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أكبر درجة (Start here: an easy example first)",
          en: "Start here: an easy example first — the largest grade",
        },
        paragraphs: {
          ar: [
            "عندنا درجات خمسة طلاب ونريد أكبر درجة. الفكرة اليومية: امسك أول درجة وقل «هذه الأكبر حتى الآن»، ثم انظر كل درجة تالية: إن كانت أكبر، حدّث ذاكرتك. في النهاية ذاكرتك تحمل الجواب. هذا كل شيء؛ لا معادلات.",
            "شرح سطرًا سطرًا: (1) grades قائمة (List) أي مجموعة قيم بين قوسين مربعين، واسمها على اليسار وعلامة = تعني «خزّن القيم في هذا الاسم». (2) largest يبدأ بأول درجة، وgrades[0] تعني العنصر الأول لأن العدّ في البرمجة يبدأ من صفر. (3) for تعني «كرّر ما يلي لكل درجة في القائمة» وgrade اسم مؤقت للدرجة الحالية. (4) if تسأل: هل الدرجة الحالية أكبر من أكبر ما رأينا؟ (5) إن نعم، حدّث largest. (6) print تعرض النتيجة. جرّب تغيير 92 إلى 99 وشاهد النتيجة تتغير.",
          ],
          en: [
            "We have five students' grades and want the largest. The everyday idea: hold the first grade and say “this is the largest so far”, then look at each next grade: if it is larger, update your memory. At the end your memory holds the answer. That is all; no formulas.",
            "Line by line: (1) grades is a list, a collection of values in square brackets; its name is on the left and = means “store these values under this name”. (2) largest starts as the first grade, and grades[0] means the first item because counting in programming starts at zero. (3) for means “repeat the following for each grade in the list”, and grade is a temporary name for the current grade. (4) if asks: is the current grade larger than the largest seen? (5) If yes, update largest. (6) print shows the result. Try changing 92 to 99 and watch the result change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'grades = [70, 85, 92, 64, 88]\nlargest = grades[0]\nfor grade in grades:\n    if grade > largest:\n        largest = grade\nprint("largest grade:", largest)',
          explanation: {
            ar: "أول خوارزمية: امسك الأكبر حتى الآن وقارن كل درجة به.",
            en: "Your first algorithm: hold the largest so far and compare each grade with it.",
          },
          expectedOutput: "largest grade: 92",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تتبّع بيدك قبل التشغيل",
            en: "Tip: trace by hand before running",
          },
          body: {
            ar: "اكتب على ورقة قيمة largest بعد كل درجة: 70 ثم 85 ثم 92 ثم تبقى 92 ثم تبقى 92. التتبّع اليدوي (Tracing) مهارة سترافقك في كل درس.",
            en: "Write largest on paper after each grade: 70, then 85, then 92, then still 92, still 92. Hand tracing is a skill that will accompany you in every lesson.",
          },
        },
      },
      {
        title: {
          ar: "المدخلات والخطوات والمخرجات في أمثلة يومية (Input, steps, and output in daily examples)",
          en: "Input, steps, and output in daily examples",
        },
        paragraphs: {
          ar: [
            "خوارزمية ليست حكرًا على الحاسوب. ترتيب كتب على رف، البحث عن اسم في دفتر، حساب مجموع مشتريات: كلها خطوات. عندما تصف مهمة بهذه الأجزاء الثلاثة تصبح قابلة للتنفيذ والتحسين، سواء نفّذها إنسان أو حاسوب.",
            "لاحظ أن الخطوة الغامضة تفسد الخوارزمية: «أضف سكرًا مناسبًا» غامضة، أما «أضف ملعقتين» فواضحة. في البرمجة كل خطوة يجب أن تكون بهذا الوضوح، لأن الحاسوب ينفّذ حرفيًا ولا يخمّن قصدك.",
          ],
          en: [
            "Algorithms are not exclusive to computers. Arranging books on a shelf, finding a name in a notebook, totaling a shopping bill: all are steps. When you describe a task in these three parts it becomes executable and improvable, whether a human or a computer runs it.",
            "Notice that a vague step ruins an algorithm: “add suitable sugar” is vague, while “add two spoons” is clear. In programming every step must be that clear, because the computer executes literally and never guesses your intent.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'prices = [12, 30, 8]\ntotal = 0\nfor price in prices:\n    total = total + price\nprint("total:", total)\nprint("items:", len(prices))',
          explanation: {
            ar: "مجموع المشتريات: مدخلات أسعار، خطوات جمع، مخرجات مجموع وعدد.",
            en: "Shopping total: prices in, adding steps, total and count out.",
          },
          expectedOutput: "total: 50\nitems: 3",
        },
        table: {
          title: {
            ar: "قرار: هل هذه خوارزمية جيدة؟ (Decision: is this a good algorithm?)",
            en: "Decision: is this a good algorithm?",
          },
          headers: {
            ar: ["السؤال", "إن كان الجواب لا", "مثال"],
            en: ["Question", "If the answer is no", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هل كل خطوة واضحة؟",
                "المنفّذ سيخمّن ويختلف",
                "«أضف سكرًا مناسبًا»",
              ],
              cellsEn: [
                "Is every step clear?",
                "The executor guesses and results differ",
                "“Add suitable sugar”",
              ],
            },
            {
              cellsAr: [
                "هل تتوقف دائمًا؟",
                "قد تدور للأبد",
                "ابحث حتى تجد، بلا نهاية للقائمة",
              ],
              cellsEn: [
                "Does it always stop?",
                "It may loop forever",
                "Search until found, with no end of list",
              ],
            },
            {
              cellsAr: [
                "هل النتيجة صحيحة لكل مدخلات؟",
                "تنجح أحيانًا وتفشل أحيانًا",
                "أكبر درجة تفترض قائمة غير فارغة",
              ],
              cellsEn: [
                "Correct for every input?",
                "Works sometimes, fails sometimes",
                "Largest grade assumes a non-empty list",
              ],
            },
            {
              cellsAr: [
                "هل عدد الخطوات معقول؟",
                "صحيحة لكن بطيئة جدًا",
                "تجربة كل ترتيب ممكن لمدن كثيرة",
              ],
              cellsEn: [
                "Is the step count reasonable?",
                "Correct but far too slow",
                "Trying every ordering of many cities",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الفكرة إلى البرنامج: نفس الخوارزمية بثلاث صور (From idea to program: one algorithm, three forms)",
          en: "From idea to program: one algorithm in three forms",
        },
        paragraphs: {
          ar: [
            "خوارزمية الأكبر يمكن قولها بالعربية: «ابدأ بأول عنصر، وقارن كل عنصر تالٍ، وحدّث عند الأكبر». ويمكن رسمها، ويمكن كتابتها بـPython. الصور الثلاث تحمل الفكرة نفسها؛ البرنامج مجرد ترجمة دقيقة للفكرة.",
            "في الكود التالي نعيد استخدام الفكرة على أسماء وأطوالها: len(name) تعطي عدد حروف الاسم. لاحظ أننا لم نغيّر الخوارزمية، غيّرنا فقط ما نقارنه. هذه قوة الفكرة الواحدة.",
          ],
          en: [
            "The largest algorithm can be said in words: “start with the first item, compare each next item, update when larger”. It can be drawn, and it can be written in Python. All three forms carry the same idea; the program is just a precise translation of the idea.",
            "In the next code we reuse the idea on names and their lengths: len(name) gives the number of letters in a name. Notice we did not change the algorithm, only what we compare. That is the power of one idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'names = ["Sara", "Mohammed", "Ali", "Noura"]\nlongest = names[0]\nfor name in names:\n    if len(name) > len(longest):\n        longest = name\nprint("longest name:", longest)',
          explanation: {
            ar: "نفس خوارزمية الأكبر على أطوال الأسماء بدل الدرجات.",
            en: "The same largest algorithm on name lengths instead of grades.",
          },
          expectedOutput: "longest name: Mohammed",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لغة البرمجة أداة لا هدف",
            en: "Note: the language is a tool, not the goal",
          },
          body: {
            ar: "نستخدم Python في هذا الكورس لأنها قريبة من الإنجليزية وسهلة القراءة، لكن كل خوارزمية ستتعلمها تعمل في أي لغة. ركّز على الفكرة والخطوات.",
            en: "We use Python in this course because it reads close to English, but every algorithm you learn works in any language. Focus on the idea and the steps.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخوارزمية معادلة رياضية مخيفة",
          en: "Mistake: an algorithm is a scary math formula",
        },
        body: {
          ar: "الخوارزمية خطوات يومية أولًا: وصفة، ترتيب، بحث. الرياضيات تأتي لاحقًا بلطف لقياس عدد الخطوات، لا لتعقيد الفكرة.",
          en: "An algorithm is everyday steps first: a recipe, arranging, searching. Math comes later, gently, to measure step counts, not to complicate the idea.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إذا اشتغلت مرة فهي صحيحة",
          en: "Mistake: if it worked once, it is correct",
        },
        body: {
          ar: "قد تنجح على مثال وتفشل على قائمة فارغة أو عنصر واحد. الخوارزمية الصحيحة تعمل لكل مدخلات مسموحة، وسنتدرب على اختبار الحالات الحدّية في الدرس الثالث.",
          en: "It may succeed on one example and fail on an empty list or a single item. A correct algorithm works for every allowed input, and we will practice edge-case testing in lesson three.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: الحاسوب سيفهم قصدي",
          en: "Mistake: the computer will understand my intent",
        },
        body: {
          ar: "الحاسوب ينفّذ حرفيًا. خطوة غامضة أو ناقصة تنتج نتيجة خاطئة بصمت. الوضوح الكامل في كل خطوة هو جوهر كتابة الخوارزميات.",
          en: "The computer executes literally. A vague or missing step silently produces a wrong result. Complete clarity in every step is the essence of writing algorithms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أصغر درجة (Exercise: the smallest grade)",
          en: "Exercise: the smallest grade",
        },
        prompt: {
          ar: "عدّل خوارزمية الأكبر لتصبح خوارزمية أصغر درجة، على القائمة نفسها.",
          en: "Modify the largest algorithm into a smallest-grade algorithm on the same list.",
        },
        requirements: {
          ar: ["غيّر اتجاه المقارنة فقط.", "اطبع النتيجة وتأكد أنها 64."],
          en: [
            "Change only the comparison direction.",
            "Print the result and confirm it is 64.",
          ],
        },
        hint: {
          ar: "اسأل نفسك: متى أريد تحديث ذاكرتي؟ عندما أرى درجة أصغر.",
          en: "Ask yourself: when do I update my memory? When I see a smaller grade.",
        },
        solution: {
          language: "python",
          code: 'grades = [70, 85, 92, 64, 88]\nsmallest = grades[0]\nfor grade in grades:\n    if grade < smallest:\n        smallest = grade\nprint("smallest grade:", smallest)',
          explanation: {
            ar: "نفس الفكرة مع قلب المقارنة من أكبر إلى أصغر.",
            en: "The same idea with the comparison flipped from larger to smaller.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ الناجحين (Exercise: count the passing students)",
          en: "Exercise: count the passing students",
        },
        prompt: {
          ar: "اكتب خوارزمية تعدّ كم درجة تساوي 60 أو أكثر في القائمة، واطبع العدد.",
          en: "Write an algorithm counting how many grades are 60 or more, and print the count.",
        },
        requirements: {
          ar: ["ابدأ عدّادًا من صفر.", "زده بواحد عند كل درجة ناجحة."],
          en: [
            "Start a counter at zero.",
            "Increase it by one for each passing grade.",
          ],
        },
        hint: {
          ar: "العدّاد ذاكرة مثل largest لكنه يجمع بدل أن يقارن.",
          en: "The counter is a memory like largest, but it accumulates instead of comparing.",
        },
        solution: {
          language: "python",
          code: 'grades = [70, 45, 92, 64, 58, 88]\ncount = 0\nfor grade in grades:\n    if grade >= 60:\n        count = count + 1\nprint("passing:", count)',
          explanation: {
            ar: "عدّاد يزيد عند تحقق الشرط؛ النتيجة 4.",
            en: "A counter increasing when the condition holds; the result is 4.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخوارزمية خطوات واضحة مرتبة من مدخلات إلى مخرجات.",
      "الفكرة تسبق البرنامج وتنتقل بين اللغات والأجهزة.",
      "كل خطوة واضحة، والخوارزمية تتوقف، والنتيجة صحيحة لكل مدخلات.",
      "التتبّع اليدوي على ورقة يكشف فهمك قبل التشغيل.",
      "غيّر قيمة واحدة في كل مثال ولاحظ الفرق لتتعلم بسرعة.",
    ],
    takeawaysEn: [
      "An algorithm is clear ordered steps from input to output.",
      "The idea precedes the program and travels across languages.",
      "Every step is clear, the algorithm stops, and the result is correct for all inputs.",
      "Hand tracing on paper reveals your understanding before running.",
      "Change one value in each example and observe the difference to learn fast.",
    ],
    glossary: [
      {
        term: "خوارزمية (Algorithm)",
        definition: {
          ar: "خوارزمية: خطوات دقيقة مرتبة لحل مشكلة.",
          en: "Precise ordered steps that solve a problem.",
        },
      },
      {
        term: "مدخلات (Input)",
        definition: {
          ar: "مدخلات: ما تبدأ به الخوارزمية من بيانات.",
          en: "The data an algorithm starts with.",
        },
      },
      {
        term: "مخرجات (Output)",
        definition: {
          ar: "مخرجات: النتيجة النهائية التي تنتجها الخوارزمية.",
          en: "The final result an algorithm produces.",
        },
      },
      {
        term: "برنامج (Program)",
        definition: {
          ar: "برنامج: كتابة الخوارزمية بلغة يفهمها الحاسوب.",
          en: "An algorithm written in a language the computer understands.",
        },
      },
      {
        term: "تتبّع (Tracing)",
        definition: {
          ar: "تتبّع: تنفيذ الخطوات يدويًا وتسجيل القيم.",
          en: "Executing steps by hand and recording values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: أول خوارزمية\n# Sanad Academy — Algorithms: your first algorithm\ngrades = [70, 85, 92, 64, 88]\nlargest = grades[0]\nfor grade in grades:\n    if grade > largest:\n        largest = grade\nprint("largest grade:", largest)',
    quiz: [
      {
        questionAr:
          "وصفة تقول «أضف سكرًا مناسبًا ثم اخلط جيدًا». ما مشكلتها كخوارزمية؟",
        questionEn:
          "A recipe says “add suitable sugar, then mix well”. What is its problem as an algorithm?",
        optionsAr: [
          "خطواتها غامضة وتحتاج تخمينًا",
          "لا تحتوي أرقامًا",
          "طويلة جدًا",
          "مكتوبة بالعربية",
        ],
        optionsEn: [
          "Steps are vague and need guessing",
          "It contains no numbers",
          "It is too long",
          "It is written in Arabic",
        ],
        answer: 0,
        explanationAr:
          "الخطوة الغامضة تجعل كل منفّذ يصل لنتيجة مختلفة؛ الخوارزمية تحتاج وضوحًا كاملًا.",
        explanationEn:
          "A vague step makes each executor reach a different result; an algorithm needs complete clarity.",
      },
      {
        questionAr: "في خوارزمية أكبر درجة، ما المخرجات؟",
        questionEn: "In the largest-grade algorithm, what is the output?",
        optionsAr: [
          "قائمة الدرجات",
          "أكبر درجة في القائمة",
          "عدد الطلاب",
          "كل الدرجات مرتبة",
        ],
        optionsEn: [
          "The list of grades",
          "The largest grade in the list",
          "The number of students",
          "All grades sorted",
        ],
        answer: 1,
        explanationAr:
          "المدخلات هي القائمة، والخطوات المقارنة، والمخرجات أكبر درجة واحدة.",
        explanationEn:
          "The input is the list, the steps are comparisons, and the output is one largest grade.",
      },
      {
        questionAr:
          "كتبت خوارزمية الأكبر بـPython ثم بـJavaScript. ما الذي بقي ثابتًا؟",
        questionEn:
          "You wrote the largest algorithm in Python, then in JavaScript. What stayed the same?",
        optionsAr: [
          "أسماء المتغيرات حرفيًا",
          "سرعة التنفيذ تمامًا",
          "فكرة الخطوات نفسها",
          "شكل الأقواس",
        ],
        optionsEn: [
          "Variable names literally",
          "Execution speed exactly",
          "The idea of the steps themselves",
          "The shape of brackets",
        ],
        answer: 2,
        explanationAr: "الخوارزمية فكرة مستقلة عن اللغة؛ البرنامج ترجمة لها.",
        explanationEn:
          "The algorithm is an idea independent of language; the program is its translation.",
      },
      {
        questionAr:
          "خوارزمية بحث تقول «كرّر الفحص حتى تجد الاسم» دون تحديد نهاية القائمة، والاسم غير موجود. ماذا يحدث؟",
        questionEn:
          "A search algorithm says “keep checking until you find the name” with no end of list, and the name is absent. What happens?",
        optionsAr: [
          "تجد الاسم فورًا",
          "تطبع صفرًا",
          "تتوقف بعد خطوة",
          "قد لا تتوقف أبدًا",
        ],
        optionsEn: [
          "It finds the name instantly",
          "It prints zero",
          "It stops after one step",
          "It may never stop",
        ],
        answer: 3,
        explanationAr:
          "الخوارزمية الجيدة منتهية الخطوات؛ غياب شرط توقف يعني دورانًا لا نهائيًا.",
        explanationEn:
          "A good algorithm has finite steps; a missing stop condition means endless looping.",
      },
    ],
  },
  {
    slug: "pseudocode-and-tracing",
    titleAr:
      "كتابة الخوارزمية وتتبّعها: شيفرة زائفة ومتغيرات وحلقات (Pseudocode & tracing)",
    titleEn: "Writing and tracing algorithms: pseudocode, variables, and loops",
    summaryAr:
      "قبل كتابة أي برنامج، نكتب الفكرة بكلمات بسيطة منظمة تسمى الشيفرة الزائفة (Pseudocode)، ثم نتتبّعها على ورقة بقيم حقيقية. ستتعلم المتغير والحلقة والشرط بلغة يومية، وتحوّل وصفة كلامية إلى كود يعمل.",
    summaryEn:
      "Before writing any program, we write the idea in simple organized words called pseudocode, then trace it on paper with real values. You will learn variable, loop, and condition in everyday language, and turn a spoken recipe into working code.",
    duration: "80 دقيقة",
    source: "https://docs.python.org/3/tutorial/",
    prerequisitesAr: [
      "الدرس السابق: ما الخوارزمية ومدخلاتها ومخرجاتها.",
      "لا حاجة لخبرة برمجة سابقة؛ كل رمز سيُشرح عند أول ظهوره.",
    ],
    prerequisitesEn: [
      "Previous lesson: what an algorithm is, its input and output.",
      "No prior programming needed; every symbol is explained at first appearance.",
    ],
    objectivesAr: [
      "كتابة شيفرة زائفة واضحة لأي مهمة بسيطة.",
      "شرح المتغير بوصفه صندوقًا له اسم وقيمة تتغير.",
      "استخدام الحلقة والشرط في كلمات قبل الكود.",
      "بناء جدول تتبّع وتسجيل القيم خطوة بخطوة.",
      "تحويل الشيفرة الزائفة إلى Python سطرًا بسطر.",
    ],
    objectivesEn: [
      "Write clear pseudocode for any simple task.",
      "Explain a variable as a named box whose value changes.",
      "Use loop and condition in words before code.",
      "Build a trace table recording values step by step.",
      "Convert pseudocode to Python line by line.",
    ],
    explanationAr: [
      "الشيفرة الزائفة (Pseudocode) كتابة الخطوات بكلمات قريبة من كلامنا لكن بترتيب صارم، مثل: «لكل درجة: إن كانت أكبر من الأكبر، حدّث الأكبر». لا قواعد لغة برمجة فيها، فتركّز على الفكرة وحدها. المحترفون يكتبونها قبل الكود لأن إصلاح فكرة على ورقة أرخص من إصلاح برنامج كامل.",
      "المتغير (Variable) صندوق له اسم يحمل قيمة قد تتغير: largest صندوق يحمل 70 ثم 85 ثم 92. علامة = في البرمجة لا تعني «يساوي رياضيًا» بل «ضع القيمة في الصندوق»، فعبارة total = total + price تعني: خذ قيمة total الحالية، أضف price، وضع الناتج في total من جديد.",
      "ثلاث أدوات تبني كل خوارزمية تقريبًا: التسلسل (Sequence) أي تنفيذ الخطوات بالترتيب، والشرط (Condition) أي اختيار طريق بحسب سؤال نعم/لا مثل if، والحلقة (Loop) أي تكرار خطوات مثل for لكل عنصر أو while ما دام شرط متحققًا. كل ما في هذا الكورس تركيبات من هذه الثلاث.",
      "التتبّع (Tracing) تنفيذ الخوارزمية يدويًا بقيم صغيرة وتسجيل كل متغير بعد كل خطوة في جدول. هو أسرع طريقة لاكتشاف الخطأ قبل التشغيل، ومهارة المقابلات والاختبارات الأولى. قاعدة ذهبية: إن لم تستطع تتبّع خوارزميتك على ورقة بمثال صغير، فهي غير واضحة بعد في ذهنك.",
    ],
    explanationEn: [
      "Pseudocode is writing steps in words close to speech but with strict order, such as: “for each grade: if it is larger than the largest, update the largest”. It has no programming-language rules, so you focus on the idea alone. Professionals write it before code because fixing an idea on paper is cheaper than fixing a whole program.",
      "A variable is a named box holding a value that may change: largest holds 70, then 85, then 92. The = sign in programming does not mean mathematical equality but “put the value in the box”, so total = total + price means: take the current total, add price, and put the result back into total.",
      "Three tools build almost every algorithm: sequence, executing steps in order; condition, choosing a path by a yes/no question such as if; and loop, repeating steps such as for each item or while a condition holds. Everything in this course is combinations of these three.",
      "Tracing is executing the algorithm by hand with small values and recording every variable after each step in a table. It is the fastest way to find errors before running, and a core interview and exam skill. Golden rule: if you cannot trace your algorithm on paper with a small example, it is not yet clear in your mind.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — من الكلمات إلى الكود (Start here: an easy example first)",
          en: "Start here: an easy example first — from words to code",
        },
        paragraphs: {
          ar: [
            "المهمة: عدّ كم كلمة أطول من 3 حروف. الشيفرة الزائفة: «ابدأ العدّاد صفرًا؛ لكل كلمة: إن كان طولها أكبر من 3، زد العدّاد واحدًا؛ اطبع العدّاد». الآن نحوّل كل سطر كلامي إلى سطر كود يقابله.",
            "شرح سطرًا سطرًا: (1) words قائمة كلمات نصية بين علامتي تنصيص. (2) count صندوق يبدأ بصفر. (3) for word in words تعني خذ كل كلمة بالترتيب وضعها مؤقتًا في word. (4) len(word) عدد حروف الكلمة، والسؤال: هل هو أكبر من 3؟ (5) count = count + 1 تعني زد الصندوق واحدًا. (6) بعد انتهاء الحلقة اطبع العدّاد. لاحظ المسافة البادئة (Indentation): الأسطر المزاحة تنتمي لما قبلها.",
          ],
          en: [
            "The task: count how many words are longer than 3 letters. Pseudocode: “start the counter at zero; for each word: if its length is greater than 3, increase the counter by one; print the counter”. Now we convert each spoken line into a matching code line.",
            "Line by line: (1) words is a list of text words in quotes. (2) count is a box starting at zero. (3) for word in words means take each word in order and temporarily put it in word. (4) len(word) is the word's letter count, and the question: is it greater than 3? (5) count = count + 1 means increase the box by one. (6) After the loop ends, print the counter. Notice indentation: indented lines belong to the line above them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'words = ["cat", "elephant", "dog", "giraffe"]\ncount = 0\nfor word in words:\n    if len(word) > 3:\n        count = count + 1\nprint("long words:", count)',
          explanation: {
            ar: "شيفرة زائفة كلامية تحولت سطرًا بسطر إلى Python.",
            en: "Spoken pseudocode converted line by line into Python.",
          },
          expectedOutput: "long words: 2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب الكلمات أولًا دائمًا",
            en: "Tip: always write the words first",
          },
          body: {
            ar: "عند أي مهمة جديدة اكتب ثلاث جمل: ما المدخلات؟ ما الخطوات؟ ما المخرجات؟ ثم حوّلها. من يقفز للكود مباشرة يضيع في التفاصيل.",
            en: "For any new task write three sentences: what is the input, what are the steps, what is the output? Then convert. Jumping straight to code loses you in detail.",
          },
        },
      },
      {
        title: {
          ar: "جدول التتبّع: رؤية القيم وهي تتغير (The trace table: watching values change)",
          en: "The trace table: watching values change",
        },
        paragraphs: {
          ar: [
            "نتتبّع مثال الكلمات: count يبدأ 0. كلمة cat طولها 3 فلا يزيد. elephant طولها 8 فيصبح 1. dog طولها 3 فلا يزيد. giraffe طولها 7 فيصبح 2. النتيجة 2 تطابق المخرجات، فالخوارزمية مفهومة ومُتحقق منها قبل أي تشغيل.",
            "في الكود التالي نطبع قيمة العدّاد بعد كل كلمة لنرى التتبّع حيًا. الطباعة المؤقتة للفحص تسمى التصحيح بالطباعة (Print Debugging) وهي أبسط أدوات اكتشاف الأخطاء.",
          ],
          en: [
            "Trace the words example: count starts 0. cat has length 3, no increase. elephant has length 8, count becomes 1. dog has length 3, no increase. giraffe has length 7, count becomes 2. The result 2 matches the output, so the algorithm is understood and verified before any run.",
            "In the next code we print the counter after each word to see the trace live. Temporary printing for inspection is called print debugging, the simplest error-finding tool.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'words = ["cat", "elephant", "dog", "giraffe"]\ncount = 0\nfor word in words:\n    if len(word) > 3:\n        count = count + 1\n    print(word, "-> count =", count)',
          explanation: {
            ar: "طباعة التتبّع بعد كل كلمة تكشف تغير العدّاد.",
            en: "Printing the trace after each word reveals the counter changing.",
          },
          expectedOutput:
            "cat -> count = 0\nelephant -> count = 1\ndog -> count = 1\ngiraffe -> count = 2",
        },
        table: {
          title: {
            ar: "قرار: أي أداة أستخدم؟ (Decision: which tool do I use?)",
            en: "Decision: which tool do I use?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال"],
            en: ["Need", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "خطوات بترتيب ثابت",
                "التسلسل",
                "اغلِ الماء ثم أضف الشاي",
              ],
              cellsEn: [
                "Steps in fixed order",
                "Sequence",
                "Boil water, then add tea",
              ],
            },
            {
              cellsAr: [
                "اختيار بحسب سؤال",
                "الشرط if",
                "إن نجح الطالب اطبع ناجح",
              ],
              cellsEn: [
                "Choice by a question",
                "Condition (if)",
                "If the student passed, print pass",
              ],
            },
            {
              cellsAr: [
                "تكرار على كل عنصر",
                "الحلقة for",
                "لكل درجة في القائمة",
              ],
              cellsEn: [
                "Repeat over every item",
                "Loop (for)",
                "For each grade in the list",
              ],
            },
            {
              cellsAr: [
                "تكرار ما دام شرط متحقق",
                "الحلقة while",
                "ما دام الماء لم يغلِ انتظر",
              ],
              cellsEn: [
                "Repeat while a condition holds",
                "Loop (while)",
                "While water has not boiled, wait",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حلقة while: كرّر ما دام الشرط متحققًا (The while loop: repeat while the condition holds)",
          en: "The while loop: repeat while the condition holds",
        },
        paragraphs: {
          ar: [
            "أحيانًا لا نعرف عدد التكرارات مسبقًا: نضاعف رقمًا حتى يتجاوز 100. هنا نستخدم while: كرّر ما دام الشرط صحيحًا. الخطر أن الشرط إن لم يتغير أبدًا دارت الحلقة للأبد، فتأكد أن كل دورة تقرّبك من التوقف.",
            "تتبّع سريع: n يبدأ 3، ثم 6، 12، 24، 48، 96، 192 فيتوقف لأن 192 أكبر من 100. سبع مضاعفات. لاحظ أننا نعدّ الدورات بمتغير steps.",
          ],
          en: [
            "Sometimes we do not know the repetition count in advance: double a number until it exceeds 100. Here we use while: repeat while the condition is true. The danger is a condition that never changes, looping forever, so ensure each round brings you closer to stopping.",
            "Quick trace: n starts 3, then 6, 12, 24, 48, 96, 192, then stops because 192 exceeds 100. Six doublings. Notice we count rounds with a steps variable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'n = 3\nsteps = 0\nwhile n <= 100:\n    n = n * 2\n    steps = steps + 1\nprint("final:", n, "after", steps, "doublings")',
          explanation: {
            ar: "حلقة while تضاعف حتى تجاوز الحد وتعدّ الدورات.",
            en: "A while loop doubling past the limit while counting rounds.",
          },
          expectedOutput: "final: 192 after 6 doublings",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حلقة لا تنتهي",
            en: "Warning: a loop that never ends",
          },
          body: {
            ar: "إن نسيت تغيير n داخل while فلن يتغير الشرط وستدور الحلقة للأبد. اسأل دائمًا: ما الذي يتغير في كل دورة ويقرّبني من التوقف؟",
            en: "If you forget to change n inside while, the condition never changes and the loop runs forever. Always ask: what changes each round and brings me closer to stopping?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: = تعني يساوي رياضيًا",
          en: "Mistake: = means mathematical equality",
        },
        body: {
          ar: "في البرمجة = تعني «ضع في الصندوق». عبارة x = x + 1 صحيحة برمجيًا وتعني زد x واحدًا، رغم أنها مستحيلة رياضيًا.",
          en: "In programming = means “put in the box”. x = x + 1 is valid code meaning increase x by one, though mathematically impossible.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: القفز للكود قبل الفكرة",
          en: "Mistake: jumping to code before the idea",
        },
        body: {
          ar: "من يكتب الكود قبل وضوح الخطوات يصحح عشوائيًا. اكتب الشيفرة الزائفة وتتبّعها بمثال صغير أولًا.",
          en: "Writing code before steps are clear leads to random fixing. Write pseudocode and trace it with a small example first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تتبّع بأمثلة كبيرة",
          en: "Mistake: tracing with huge examples",
        },
        body: {
          ar: "التتبّع اليدوي يكون بقيم صغيرة: 3 إلى 5 عناصر تكشف المنطق. الأمثلة الكبيرة للتشغيل بعد الفهم.",
          en: "Hand tracing uses small values: 3 to 5 items reveal the logic. Large examples are for running after understanding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شيفرة زائفة لمتوسط الدرجات (Exercise: pseudocode for the grade average)",
          en: "Exercise: pseudocode for the grade average",
        },
        prompt: {
          ar: "اكتب شيفرة زائفة ثم كودًا يحسب متوسط الدرجات [80, 90, 70] ويطبعه.",
          en: "Write pseudocode, then code, computing the average of grades [80, 90, 70] and printing it.",
        },
        requirements: {
          ar: ["اجمع الدرجات في متغير total.", "اقسم على عددها بـlen."],
          en: [
            "Sum grades into a total variable.",
            "Divide by their count using len.",
          ],
        },
        hint: {
          ar: "المتوسط = المجموع ÷ العدد، وكلاهما تعرفه من الدرس السابق.",
          en: "Average = total divided by count, both known from the previous lesson.",
        },
        solution: {
          language: "python",
          code: 'grades = [80, 90, 70]\ntotal = 0\nfor grade in grades:\n    total = total + grade\naverage = total / len(grades)\nprint("average:", average)',
          explanation: {
            ar: "جمع بحلقة ثم قسمة على العدد؛ المتوسط 80.0.",
            en: "Sum with a loop, then divide by count; the average is 80.0.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تتبّع وعدّ الزوجي (Exercise: trace and count evens)",
          en: "Exercise: trace and count evens",
        },
        prompt: {
          ar: "اكتب كودًا يعدّ الأعداد الزوجية في [1, 2, 3, 4, 5, 6] ويطبع العدّاد بعد كل عدد.",
          en: "Write code counting even numbers in [1, 2, 3, 4, 5, 6], printing the counter after each number.",
        },
        requirements: {
          ar: [
            "العدد الزوجي باقي قسمته على 2 يساوي صفرًا: n % 2 == 0.",
            "اطبع التتبّع داخل الحلقة.",
          ],
          en: [
            "An even number has remainder zero when divided by 2: n % 2 == 0.",
            "Print the trace inside the loop.",
          ],
        },
        hint: {
          ar: "علامة % تعطي باقي القسمة، و== تسأل هل يتساويان؟",
          en: "The % sign gives the division remainder, and == asks whether two values are equal.",
        },
        solution: {
          language: "python",
          code: 'numbers = [1, 2, 3, 4, 5, 6]\ncount = 0\nfor n in numbers:\n    if n % 2 == 0:\n        count = count + 1\n    print(n, "-> count =", count)',
          explanation: {
            ar: "تتبّع حي يريك العدّاد يزيد عند 2 و4 و6 فقط.",
            en: "A live trace showing the counter rising only at 2, 4, and 6.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشيفرة الزائفة فكرة منظمة بالكلمات قبل أي كود.",
      "المتغير صندوق مسمّى، و= تعني ضع القيمة فيه.",
      "التسلسل والشرط والحلقة تبني كل خوارزمية تقريبًا.",
      "جدول التتبّع بقيم صغيرة يكشف الأخطاء مبكرًا.",
      "كل دورة while يجب أن تقرّبك من التوقف.",
    ],
    takeawaysEn: [
      "Pseudocode is the idea organized in words before any code.",
      "A variable is a named box, and = means put the value in it.",
      "Sequence, condition, and loop build almost every algorithm.",
      "A trace table with small values reveals errors early.",
      "Every while round must bring you closer to stopping.",
    ],
    glossary: [
      {
        term: "شيفرة زائفة (Pseudocode)",
        definition: {
          ar: "شيفرة زائفة: خطوات بالكلمات المنظمة قبل الكود.",
          en: "Steps in organized words before code.",
        },
      },
      {
        term: "متغير (Variable)",
        definition: {
          ar: "متغير: صندوق مسمّى يحمل قيمة تتغير.",
          en: "A named box holding a changing value.",
        },
      },
      {
        term: "حلقة (Loop)",
        definition: {
          ar: "حلقة: تكرار خطوات على عناصر أو بشرط.",
          en: "Repeating steps over items or by a condition.",
        },
      },
      {
        term: "شرط (Condition)",
        definition: {
          ar: "شرط: سؤال نعم/لا يختار الطريق.",
          en: "A yes/no question choosing the path.",
        },
      },
      {
        term: "مسافة بادئة (Indentation)",
        definition: {
          ar: "مسافة بادئة: إزاحة الأسطر لبيان انتمائها.",
          en: "Indenting lines to show what they belong to.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: شيفرة زائفة وتتبّع\n# Sanad Academy — Algorithms: pseudocode and tracing\nwords = ["cat", "elephant", "dog", "giraffe"]\ncount = 0\nfor word in words:\n    if len(word) > 3:\n        count = count + 1\n    print(word, "-> count =", count)\nprint("long words:", count)',
    quiz: [
      {
        questionAr: "ما فائدة الشيفرة الزائفة قبل الكود؟",
        questionEn: "What is the benefit of pseudocode before code?",
        optionsAr: [
          "تركيز على الفكرة وإصلاحها رخيصًا على ورقة",
          "تجعل البرنامج أسرع",
          "تلغي الحاجة للاختبار",
          "تكتب الكود تلقائيًا",
        ],
        optionsEn: [
          "Focus on the idea and fix it cheaply on paper",
          "It makes the program faster",
          "It removes the need for testing",
          "It writes code automatically",
        ],
        answer: 0,
        explanationAr:
          "الشيفرة الزائفة تفصل الفكرة عن قواعد اللغة، فيسهل تصحيح المنطق مبكرًا.",
        explanationEn:
          "Pseudocode separates the idea from language rules, making logic easy to fix early.",
      },
      {
        questionAr: "بعد تنفيذ x = 5 ثم x = x + 3، ما قيمة x؟",
        questionEn: "After x = 5 then x = x + 3, what is x?",
        optionsAr: ["5", "8", "3", "خطأ لأن المعادلة مستحيلة"],
        optionsEn: [
          "5",
          "8",
          "3",
          "An error because the equation is impossible",
        ],
        answer: 1,
        explanationAr: "= تعني ضع في الصندوق: خذ 5، أضف 3، ضع 8 في x.",
        explanationEn: "= means put in the box: take 5, add 3, put 8 in x.",
      },
      {
        questionAr:
          "حلقة while شرطها n <= 100 ولا يتغير n داخلها. ماذا يحدث إن بدأ n بـ3؟",
        questionEn:
          "A while loop with condition n <= 100 never changes n inside. What happens if n starts at 3?",
        optionsAr: ["تتوقف فورًا", "تطبع 100", "تدور للأبد", "تزيد n تلقائيًا"],
        optionsEn: [
          "It stops immediately",
          "It prints 100",
          "It loops forever",
          "It increases n automatically",
        ],
        answer: 2,
        explanationAr: "الشرط يبقى صحيحًا دائمًا لأن n لا يتغير، فلا توقف أبدًا.",
        explanationEn:
          "The condition stays true forever because n never changes, so it never stops.",
      },
      {
        questionAr:
          'تتبّعت خوارزمية عدّ الكلمات الطويلة على ["cat", "elephant"] فكان count بعد الكلمتين؟',
        questionEn:
          'You traced the long-word counter on ["cat", "elephant"]; what is count after both words?',
        optionsAr: ["0", "2", "3", "1"],
        optionsEn: ["0", "2", "3", "1"],
        answer: 3,
        explanationAr:
          "cat طولها 3 فلا تزيد، وelephant طولها 8 فتزيد مرة واحدة.",
        explanationEn:
          "cat has length 3 so no increase; elephant has length 8 so one increase.",
      },
    ],
  },
  {
    slug: "correctness-and-edge-cases",
    titleAr:
      "هل خوارزميتي صحيحة؟ حالات حدّية واختبار وثابت الحلقة (Correctness & edge cases)",
    titleEn:
      "Is my algorithm correct? Edge cases, testing, and loop invariants",
    summaryAr:
      "خوارزمية تعمل على مثال واحد قد تنهار على قائمة فارغة أو عنصر وحيد أو قيم مكررة. ستتعلم التفكير في الحالات الحدّية (Edge Cases) وكتابة اختبارات صغيرة، وفكرة ثابت الحلقة (Loop Invariant) بلغة بسيطة: ما الذي يبقى صحيحًا في كل دورة؟",
    summaryEn:
      "An algorithm that works on one example may collapse on an empty list, a single item, or duplicates. You will learn to think about edge cases, write small tests, and grasp the loop invariant in simple words: what stays true in every round?",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرسان السابقان: الخوارزمية والشيفرة الزائفة والتتبّع.",
      "معرفة قائمة Python والحلقة والشرط من الدرس السابق.",
    ],
    prerequisitesEn: [
      "Previous two lessons: algorithms, pseudocode, and tracing.",
      "Python lists, loops, and conditions from the previous lesson.",
    ],
    objectivesAr: [
      "تحديد الحالات الحدّية لأي خوارزمية قبل كتابتها.",
      "كتابة اختبارات صغيرة بتوقعات واضحة.",
      "شرح ثابت الحلقة بمثال الأكبر حتى الآن.",
      "التمييز بين خطأ يظهر وخطأ صامت في النتيجة.",
      "إصلاح خوارزمية تنهار على القائمة الفارغة.",
    ],
    objectivesEn: [
      "Identify edge cases for any algorithm before writing it.",
      "Write small tests with clear expectations.",
      "Explain the loop invariant using the largest-so-far example.",
      "Distinguish a crashing error from a silent wrong result.",
      "Fix an algorithm that collapses on an empty list.",
    ],
    explanationAr: [
      "الحالة الحدّية (Edge Case) مدخلات عند حدود المسموح: قائمة فارغة، عنصر واحد، كل العناصر متساوية، أكبر قيمة في أول موضع أو آخره، أعداد سالبة. معظم أخطاء البرامج الحقيقية تختبئ هنا، لأن المبرمج يختبر المثال «الطبيعي» فقط وينسى الحدود.",
      "الاختبار (Test) مثال صغير تعرف جوابه مسبقًا وتقارنه بمخرجات الخوارزمية. اختبار جيد واحد لكل حالة حدّية أهم من عشرة أمثلة طبيعية متشابهة. عندما يفشل اختبار، صغّر المثال حتى تجد أصغر حالة تكشف الخطأ؛ هذا يسمى مثالًا مضادًا (Counterexample).",
      "ثابت الحلقة (Loop Invariant) جملة تبقى صحيحة قبل كل دورة وبعدها. في خوارزمية الأكبر: «largest هو أكبر عنصر رأيناه حتى الآن». قبل الحلقة رأينا العنصر الأول فالجملة صحيحة، وكل دورة تحافظ عليها، وعند انتهاء الحلقة رأينا الكل فتصبح largest أكبر عنصر في القائمة كلها. هكذا نبرهن الصحة دون تجربة كل المدخلات الممكنة.",
      "الخطأ نوعان: انهيار ظاهر مثل محاولة قراءة grades[0] من قائمة فارغة فيتوقف البرنامج برسالة، وخطأ صامت يعطي نتيجة خاطئة دون أي تنبيه، وهو الأخطر. الاختبارات والحالات الحدّية وثابت الحلقة أدواتك الثلاث ضد النوعين.",
    ],
    explanationEn: [
      "An edge case is input at the boundary of what is allowed: an empty list, a single item, all items equal, the largest value first or last, negative numbers. Most real program bugs hide here, because programmers test only the “normal” example and forget the boundaries.",
      "A test is a small example whose answer you know in advance, compared against the algorithm's output. One good test per edge case matters more than ten similar normal examples. When a test fails, shrink the example until you find the smallest case exposing the bug; that is a counterexample.",
      "A loop invariant is a statement that stays true before and after every round. In the largest algorithm: “largest is the biggest item seen so far”. Before the loop we have seen the first item, so it holds; each round preserves it; when the loop ends we have seen everything, so largest is the biggest in the whole list. This proves correctness without trying every possible input.",
      "Errors come in two kinds: a visible crash, such as reading grades[0] from an empty list, stopping the program with a message; and a silent error giving a wrong result with no warning, which is more dangerous. Tests, edge cases, and the loop invariant are your three tools against both.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختبار صغير يكشف كل شيء (Start here: an easy example first)",
          en: "Start here: an easy example first — a small test reveals everything",
        },
        paragraphs: {
          ar: [
            "نحوّل خوارزمية الأكبر إلى دالة (Function): كتلة مسماة نعطيها مدخلات فتعيد مخرجات بـreturn. ثم نختبرها على حالات نعرف جوابها: قائمة طبيعية، عنصر واحد، كلها متساوية، الأكبر في النهاية.",
            "شرح سطرًا سطرًا: (1) def تعرّف دالة اسمها largest_of وتستقبل numbers. (2) largest يبدأ بأول عنصر. (3) الحلقة تمر على كل عنصر. (4) التحديث عند الأكبر. (5) return تعيد النتيجة لمن استدعى الدالة. (6) print تختبر الدالة على قائمة وتطبع جوابها؛ قارنه بتوقعك. الأسطر الأخيرة اختبارات: توقّع 92 ثم 7 ثم 5 ثم 99.",
          ],
          en: [
            "We turn the largest algorithm into a function: a named block we give input and it returns output with return. Then we test it on cases whose answers we know: a normal list, one item, all equal, largest at the end.",
            "Line by line: (1) def defines a function named largest_of receiving numbers. (2) largest starts at the first item. (3) The loop passes over every item. (4) Update when larger. (5) return gives the result back to the caller. (6) print tests the function on a list and prints its answer; compare with your expectation. The last lines are tests: expect 92, then 7, then 5, then 99.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def largest_of(numbers):\n    largest = numbers[0]\n    for n in numbers:\n        if n > largest:\n            largest = n\n    return largest\n\nprint(largest_of([70, 85, 92]))\nprint(largest_of([7]))\nprint(largest_of([5, 5, 5]))\nprint(largest_of([1, 2, 99]))",
          explanation: {
            ar: "دالة الأكبر مختبرة على أربع حالات حدّية وطبيعية.",
            en: "The largest function tested on four normal and edge cases.",
          },
          expectedOutput: "92\n7\n5\n99",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب التوقع قبل التشغيل",
            en: "Tip: write the expectation before running",
          },
          body: {
            ar: "قبل تشغيل أي اختبار اكتب الجواب المتوقع على ورقة. إن طابق المخرجات فثقتك مبررة؛ وإن اختلف فقد وجدت خطأ أو سوء فهم، وكلاهما مكسب.",
            en: "Before running any test, write the expected answer on paper. If it matches the output your confidence is earned; if it differs you found a bug or a misunderstanding, both wins.",
          },
        },
      },
      {
        title: {
          ar: "القائمة الفارغة: عندما تنهار الخوارزمية (The empty list: when the algorithm collapses)",
          en: "The empty list: when the algorithm collapses",
        },
        paragraphs: {
          ar: [
            "ماذا لو كانت القائمة فارغة؟ numbers[0] لا يوجد، فينهار البرنامج. الحل أن نقرر مسبقًا: ماذا يجب أن يحدث؟ نعيد None أي «لا قيمة» علامة على غياب الجواب، ونتحقق من الفراغ قبل أي قراءة. القرار الواعي أفضل من الانهيار المفاجئ.",
            "لاحظ أن هذا قرار تصميم: تطبيق درجات قد يعرض «لا درجات بعد» بدل رقم. الخوارزمية الجيدة توثّق سلوكها عند الحدود ولا تتركها للصدفة.",
          ],
          en: [
            "What if the list is empty? numbers[0] does not exist, so the program crashes. The fix is deciding in advance: what should happen? Return None, meaning “no value”, as a sign there is no answer, checking emptiness before any reading. A conscious decision beats a sudden crash.",
            "Notice this is a design decision: a grades app might show “no grades yet” instead of a number. A good algorithm documents its boundary behavior instead of leaving it to chance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def largest_of(numbers):\n    if len(numbers) == 0:\n        return None\n    largest = numbers[0]\n    for n in numbers:\n        if n > largest:\n            largest = n\n    return largest\n\nprint(largest_of([]))\nprint(largest_of([40, 15, 40]))",
          explanation: {
            ar: "فحص الفراغ أولًا يعيد None بدل الانهيار.",
            en: "Checking emptiness first returns None instead of crashing.",
          },
          expectedOutput: "None\n40",
        },
        table: {
          title: {
            ar: "قرار: ما الحالات الحدّية التي أختبرها؟ (Decision: which edge cases do I test?)",
            en: "Decision: which edge cases do I test?",
          },
          headers: {
            ar: ["الحالة", "لماذا خطيرة", "مثال"],
            en: ["Case", "Why it is dangerous", "Example"],
          },
          rows: [
            {
              cellsAr: ["قائمة فارغة", "قراءة عنصر غير موجود", "[]"],
              cellsEn: ["Empty list", "Reading a nonexistent item", "[]"],
            },
            {
              cellsAr: ["عنصر واحد", "الحلقة لا تحدّث أبدًا", "[7]"],
              cellsEn: ["Single item", "The loop never updates", "[7]"],
            },
            {
              cellsAr: [
                "كلها متساوية أو مكررة",
                "مقارنة صارمة قد تخطئ",
                "[5, 5, 5]",
              ],
              cellsEn: [
                "All equal or duplicated",
                "Strict comparison may err",
                "[5, 5, 5]",
              ],
            },
            {
              cellsAr: [
                "الجواب في أول/آخر موضع",
                "توقف مبكر خاطئ",
                "[99, 1, 2] و[1, 2, 99]",
              ],
              cellsEn: [
                "Answer first/last",
                "Wrong early stopping",
                "[99, 1, 2] and [1, 2, 99]",
              ],
            },
            {
              cellsAr: ["قيم سالبة أو صفر", "افتراض الإيجابية", "[0, -3, -1]"],
              cellsEn: [
                "Negative or zero values",
                "Assuming positivity",
                "[0, -3, -1]",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ثابت الحلقة: جملة تبقى صحيحة دائمًا (The loop invariant: a statement that stays true)",
          en: "The loop invariant: a statement that stays true",
        },
        paragraphs: {
          ar: [
            "في كل دورة من خوارزمية الأكبر تبقى الجملة «largest أكبر ما رأينا حتى الآن» صحيحة. نطبعها حية: بعد كل عنصر نعرض ما رأيناه وقيمة largest، فترى الثابت بعينك.",
            "قوة الثابت أنه يبرهن الصحة لكل القوائم دفعة واحدة، لا لمثال واحد. عندما تصمم خوارزمية جديدة اسأل: ما الجملة التي تبقى صحيحة في كل دورة؟ إن وجدتها، فهمت خوارزميتك حقًا.",
          ],
          en: [
            "In every round of the largest algorithm the statement “largest is the biggest seen so far” stays true. We print it live: after each item we show what we have seen and the value of largest, so you see the invariant with your eyes.",
            "The invariant's power is proving correctness for all lists at once, not one example. When designing a new algorithm ask: what statement stays true in every round? If you find it, you truly understand your algorithm.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [70, 85, 92, 64]\nlargest = numbers[0]\nseen = []\nfor n in numbers:\n    seen.append(n)\n    if n > largest:\n        largest = n\n    print("seen:", seen, "largest so far:", largest)',
          explanation: {
            ar: "الثابت حيًا: largest دائمًا أكبر ما شوهد حتى الآن.",
            en: "The invariant live: largest is always the biggest seen so far.",
          },
          expectedOutput:
            "seen: [70] largest so far: 70\nseen: [70, 85] largest so far: 85\nseen: [70, 85, 92] largest so far: 92\nseen: [70, 85, 92, 64] largest so far: 92",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: append تضيف لنهاية القائمة",
            en: "Note: append adds to the end of the list",
          },
          body: {
            ar: "seen.append(n) تضيف العنصر الحالي لنهاية قائمة ما رأيناه، فنرى نموّها دورة بعد دورة.",
            en: "seen.append(n) adds the current item to the end of the seen list, so we watch it grow round by round.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار المثال الطبيعي فقط",
          en: "Mistake: testing only the normal example",
        },
        body: {
          ar: "المثال الطبيعي ينجح غالبًا حتى مع خوارزمية معطوبة. اختبر الفراغ والواحد والتكرار والحدود أولًا.",
          en: "The normal example usually passes even with a broken algorithm. Test empty, single, duplicates, and boundaries first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار الانهيار أسوأ من النتيجة الخاطئة",
          en: "Mistake: thinking a crash is worse than a wrong result",
        },
        body: {
          ar: "الانهيار يصرخ فيُصلَح؛ النتيجة الخاطئة الصامتة قد تصل للمستخدم وتفسد قرارات. الاختبارات تحمي من الصامت.",
          en: "A crash screams and gets fixed; a silent wrong result may reach users and corrupt decisions. Tests protect against the silent kind.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: إصلاح الخطأ بتجربة عشوائية",
          en: "Mistake: fixing bugs by random trial",
        },
        body: {
          ar: "صغّر المثال الفاشل حتى أصغر حالة، وتتبّعها يدويًا، وسترى الخطأ بعينك بدل التخمين.",
          en: "Shrink the failing example to the smallest case and trace it by hand; you will see the bug instead of guessing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة الأصغر مع الفراغ (Exercise: smallest function with empty case)",
          en: "Exercise: smallest function with empty case",
        },
        prompt: {
          ar: "اكتب دالة smallest_of تعيد None للقائمة الفارغة، واختبرها على [] و[9] و[4, 2, 8].",
          en: "Write smallest_of returning None for an empty list, and test it on [], [9], and [4, 2, 8].",
        },
        requirements: {
          ar: ["فحص الفراغ أولًا.", "ثلاثة اختبارات بتوقعات مكتوبة."],
          en: [
            "Check emptiness first.",
            "Three tests with written expectations.",
          ],
        },
        hint: {
          ar: "انسخ بنية largest_of واقلب المقارنة.",
          en: "Copy the largest_of structure and flip the comparison.",
        },
        solution: {
          language: "python",
          code: "def smallest_of(numbers):\n    if len(numbers) == 0:\n        return None\n    smallest = numbers[0]\n    for n in numbers:\n        if n < smallest:\n            smallest = n\n    return smallest\n\nprint(smallest_of([]))\nprint(smallest_of([9]))\nprint(smallest_of([4, 2, 8]))",
          explanation: {
            ar: "نفس البنية الآمنة: None ثم 9 ثم 2.",
            en: "The same safe structure: None, then 9, then 2.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ثابت عدّاد الناجحين (Exercise: invariant of the passing counter)",
          en: "Exercise: invariant of the passing counter",
        },
        prompt: {
          ar: "اكتب عدّاد ناجحين (درجة >= 60) يطبع بعد كل درجة جملة الثابت: كم ناجحًا رأينا حتى الآن، واختبره على قائمة فيها حدود 60 تمامًا.",
          en: "Write a passing counter (grade >= 60) printing after each grade the invariant sentence: how many passing seen so far, tested on a list containing exactly 60.",
        },
        requirements: {
          ar: ["ضمّن الدرجة 60 في الاختبار.", "اطبع الثابت كل دورة."],
          en: [
            "Include grade 60 in the test.",
            "Print the invariant each round.",
          ],
        },
        hint: {
          ar: "الثابت: count يساوي عدد الناجحين فيما رأيناه حتى الآن.",
          en: "Invariant: count equals the number of passing grades seen so far.",
        },
        solution: {
          language: "python",
          code: 'grades = [45, 60, 92, 59]\ncount = 0\nfor grade in grades:\n    if grade >= 60:\n        count = count + 1\n    print("after", grade, "passing so far:", count)',
          explanation: {
            ar: "الحد 60 ناجح لأن الشرط >= لا > فقط.",
            en: "The boundary 60 passes because the condition is >=, not just >.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالات الحدّية: فارغ، واحد، مكرر، حدود، سالب.",
      "اختبار صغير بتوقع مكتوب لكل حالة حدّية.",
      "ثابت الحلقة جملة صحيحة في كل دورة تبرهن الصحة.",
      "الخطأ الصامت أخطر من الانهيار الظاهر.",
      "صغّر المثال الفاشل حتى ترى الخطأ بعينك.",
    ],
    takeawaysEn: [
      "Edge cases: empty, single, duplicates, boundaries, negatives.",
      "A small test with a written expectation per edge case.",
      "The loop invariant stays true every round and proves correctness.",
      "A silent error is more dangerous than a visible crash.",
      "Shrink the failing example until you see the bug.",
    ],
    glossary: [
      {
        term: "حالة حدّية (Edge case)",
        definition: {
          ar: "حالة حدّية: مدخلات عند حدود المسموح.",
          en: "Input at the boundary of what is allowed.",
        },
      },
      {
        term: "اختبار (Test)",
        definition: {
          ar: "اختبار: مثال صغير بجواب معروف مسبقًا.",
          en: "A small example with a known answer.",
        },
      },
      {
        term: "ثابت الحلقة (Loop invariant)",
        definition: {
          ar: "ثابت الحلقة: جملة صحيحة في كل دورة.",
          en: "A statement true in every round.",
        },
      },
      {
        term: "مثال مضاد (Counterexample)",
        definition: {
          ar: "مثال مضاد: أصغر حالة تكشف الخطأ.",
          en: "The smallest case exposing the bug.",
        },
      },
      {
        term: "دالة (Function)",
        definition: {
          ar: "دالة: كتلة مسماة تستقبل مدخلات وتعيد مخرجات.",
          en: "A named block taking input and returning output.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — خوارزميات: صحة وحالات حدّية\n# Sanad Academy — Algorithms: correctness and edge cases\ndef largest_of(numbers):\n    if len(numbers) == 0:\n        return None\n    largest = numbers[0]\n    for n in numbers:\n        if n > largest:\n            largest = n\n    return largest\n\nprint(largest_of([]))\nprint(largest_of([7]))\nprint(largest_of([70, 85, 92]))",
    quiz: [
      {
        questionAr:
          "خوارزمية أكبر درجة تنهار على قائمة فارغة. ما الإصلاح الأفضل؟",
        questionEn:
          "The largest-grade algorithm crashes on an empty list. Best fix?",
        optionsAr: [
          "فحص الفراغ أولًا وإعادة None أو رسالة واضحة",
          "تجاهل القوائم الفارغة",
          "إضافة درجة وهمية صفر",
          "تشغيلها مرتين",
        ],
        optionsEn: [
          "Check emptiness first and return None or a clear message",
          "Ignore empty lists",
          "Add a fake zero grade",
          "Run it twice",
        ],
        answer: 0,
        explanationAr: "قرار واعٍ عند الحد أفضل من انهيار مفاجئ أو نتيجة وهمية.",
        explanationEn:
          "A conscious boundary decision beats a sudden crash or a fake result.",
      },
      {
        questionAr: "أي اختبار أهم لخوارزمية عدّ الناجحين بشرط >= 60؟",
        questionEn:
          "Which test matters most for counting passing grades with >= 60?",
        optionsAr: [
          "قائمة كلها 100",
          "قائمة فيها الدرجة 60 تمامًا",
          "قائمة طويلة عشوائية",
          "قائمة أسماء",
        ],
        optionsEn: [
          "A list of all 100s",
          "A list containing exactly grade 60",
          "A long random list",
          "A list of names",
        ],
        answer: 1,
        explanationAr: "الحد نفسه يكشف خطأ > بدل >=، وهو أشهر أخطاء الحدود.",
        explanationEn:
          "The boundary itself reveals the > instead of >= bug, the classic boundary error.",
      },
      {
        questionAr: "ما ثابت الحلقة في خوارزمية الأكبر؟",
        questionEn: "What is the loop invariant in the largest algorithm?",
        optionsAr: [
          "largest هو أكبر عنصر في القائمة كلها دائمًا",
          "الحلقة تدور 5 مرات",
          "largest هو أكبر عنصر رأيناه حتى الآن",
          "القائمة مرتبة",
        ],
        optionsEn: [
          "largest is always the biggest in the whole list",
          "The loop runs 5 times",
          "largest is the biggest item seen so far",
          "The list is sorted",
        ],
        answer: 2,
        explanationAr:
          "قبل انتهاء الحلقة لم نرَ الكل بعد؛ الثابت يتحدث عما رأيناه فقط.",
        explanationEn:
          "Before the loop ends we have not seen everything; the invariant speaks only of what we have seen.",
      },
      {
        questionAr:
          "خوارزمية تعطي نتيجة خاطئة دون أي رسالة خطأ. لماذا هذا أخطر من الانهيار؟",
        questionEn:
          "An algorithm gives a wrong result with no error message. Why is this more dangerous than crashing?",
        optionsAr: [
          "الانهيار أسرع",
          "الرسائل تستهلك ذاكرة",
          "لا فرق بينهما",
          "قد تصل النتيجة الخاطئة للمستخدم وتفسد قراراته بصمت",
        ],
        optionsEn: [
          "Crashing is faster",
          "Messages consume memory",
          "There is no difference",
          "The wrong result may reach users and silently corrupt decisions",
        ],
        answer: 3,
        explanationAr: "الانهيار ظاهر فيُصلَح؛ الصامت يمر دون أن ينتبه أحد.",
        explanationEn:
          "A crash is visible and gets fixed; the silent error passes unnoticed.",
      },
    ],
  },
  {
    slug: "counting-steps-big-o",
    titleAr: "عدّ الخطوات بلطف: نمو العمل ورمز Big-O (Counting steps & Big-O)",
    titleEn: "Counting steps gently: growth of work and Big-O notation",
    summaryAr:
      "خوارزميتان صحيحتان قد تختلفان في السرعة اختلافًا هائلًا عندما تكبر البيانات. سنتعلم عدّ الخطوات بأمثلة صغيرة، ثم رمز Big-O (الترتيب الكبير) بوصفه لغة بسيطة لوصف النمو: ثابت، لوغاريتمي، خطي، تربيعي، دون رياضيات مخيفة.",
    summaryEn:
      "Two correct algorithms can differ enormously in speed as data grows. We will learn to count steps with small examples, then Big-O notation as a simple language for growth: constant, logarithmic, linear, quadratic, without scary math.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدروس السابقة: خوارزمية وتتبّع وحالات حدّية.",
      "قدرة على عدّ مرات تنفيذ سطر في حلقة صغيرة.",
    ],
    prerequisitesEn: [
      "Previous lessons: algorithms, tracing, and edge cases.",
      "Ability to count how often a line runs in a small loop.",
    ],
    objectivesAr: [
      "عدّ خطوات خوارزمية على قيم صغيرة لـn.",
      "شرح Big-O بكلمات يومية دون براهين.",
      "التمييز بين O(1) وO(log n) وO(n) وO(n log n) وO(n²).",
      "التمييز بين أفضل حالة وأسوأ حالة ومتوسطها.",
      "اختيار خوارزمية بحسب حجم البيانات المتوقع.",
    ],
    objectivesEn: [
      "Count an algorithm's steps for small values of n.",
      "Explain Big-O in everyday words without proofs.",
      "Distinguish O(1), O(log n), O(n), O(n log n), and O(n²).",
      "Distinguish best, worst, and average cases.",
      "Choose an algorithm by expected data size.",
    ],
    explanationAr: [
      "تخيّل البحث عن اسم في دفتر هاتف مرتب: تفتح المنتصف وتستبعد نصفًا كل مرة، فتصل في خطوات قليلة حتى لو كان الدفتر ضخمًا. وقارن بقراءة كل اسم من الأول. كلاهما صحيح، لكن عدد الخطوات ينمو بشكل مختلف تمامًا عندما يكبر الدفتر. هذا النمو هو ما نقيسه.",
      "نرمز لعدد العناصر بـn. إن كانت الخطوات ثابتة مهما كبرت n فهذا O(1) مثل قراءة أول عنصر. وإن تضاعفت الخطوات كلما تضاعفت n فهذا O(n) الخطي مثل فحص كل عنصر مرة. وإن زادت الخطوات خطوة واحدة كلما تضاعفت n فهذا O(log n) اللوغاريتمي مثل بحث دفتر الهاتف. وإن تضاعفت أربع مرات عند مضاعفة n فهذا O(n²) التربيعي مثل مقارنة كل عنصر بكل عنصر.",
      "رمز Big-O يصف شكل النمو فقط ويتجاهل الثوابت الصغيرة: خوارزمية تفحص كل عنصر مرتين ما تزال O(n)، لأن مضاعفة n تضاعف عملها. نهتم بالشكل لأن البيانات تكبر: عند n صغيرة كل شيء سريع، وعند مليون عنصر يقرر الشكل وحده إن كان البرنامج يعمل في ثانية أو سنة.",
      "لكل خوارزمية أفضل حالة (Best Case) كوجود الهدف أول عنصر، وأسوأ حالة (Worst Case) كغيابه تمامًا، ومتوسط (Average Case). غالبًا نهتم بالأسوأ لأنه ضمان: «لن يتجاوز العمل هذا الحد مهما حدث». وهناك أيضًا ذاكرة إضافية (Space) نقيس نموها بالطريقة نفسها.",
    ],
    explanationEn: [
      "Imagine searching a sorted phone book: open the middle and discard half each time, arriving in few steps even if the book is huge. Compare reading every name from the start. Both are correct, but step counts grow completely differently as the book grows. That growth is what we measure.",
      "We denote the number of items by n. If steps stay constant however large n grows, that is O(1), like reading the first item. If steps double when n doubles, that is linear O(n), like examining each item once. If steps grow by one when n doubles, that is logarithmic O(log n), like the phone-book search. If steps quadruple when n doubles, that is quadratic O(n²), like comparing every item with every item.",
      "Big-O describes only the shape of growth and ignores small constants: an algorithm examining each item twice is still O(n), because doubling n doubles its work. We care about shape because data grows: at small n everything is fast, and at a million items shape alone decides whether the program runs in a second or a year.",
      "Every algorithm has a best case, like the target being first; a worst case, like it being absent; and an average case. We usually care about the worst because it is a guarantee: “work will never exceed this bound”. There is also extra memory, space, measured the same way.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّ الخطوات بنفسك (Start here: an easy example first)",
          en: "Start here: an easy example first — count the steps yourself",
        },
        paragraphs: {
          ar: [
            "نعدّ كم مرة نفحص عنصرًا عند البحث عن قيمة في قائمة. إن وجدناها مبكرًا توقفنا، وإن غابت فحصنا الكل. العدّاد steps يجعل «عدد الخطوات» رقمًا تراه بعينك بدل كلام نظري.",
            "شرح سطرًا سطرًا: (1) numbers قائمة من 5 أعداد. (2) target القيمة المطلوبة 30. (3) steps عدّاد يبدأ صفرًا. (4) الحلقة تمر على كل عدد. (5) كل فحص يزيد العدّاد واحدًا. (6) إن وجدنا الهدف نطبع ونكسر الحلقة بـbreak أي نخرج فورًا. جرّب target = 99 الغائبة ولاحظ أن الخطوات تصبح 5.",
          ],
          en: [
            "We count how many times we examine an item while searching a list. If found early we stop; if absent we examine all. The steps counter makes “number of steps” a number you see instead of theory.",
            "Line by line: (1) numbers is a list of 5 numbers. (2) target is the wanted value 30. (3) steps is a counter starting at zero. (4) The loop passes over each number. (5) Each examination increases the counter by one. (6) If we find the target we print and break out of the loop immediately. Try the absent target = 99 and notice steps become 5.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [10, 20, 30, 40, 50]\ntarget = 30\nsteps = 0\nfor n in numbers:\n    steps = steps + 1\n    if n == target:\n        print("found", target, "in", steps, "steps")\n        break',
          explanation: {
            ar: "عدّاد خطوات يجعل كلفة البحث مرئية.",
            en: "A step counter making search cost visible.",
          },
          expectedOutput: "found 30 in 3 steps",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر n ولاحظ النمو",
            en: "Tip: change n and watch growth",
          },
          body: {
            ar: "ضاعف حجم القائمة ولاحظ الخطوات: إن تضاعفت فالنمو خطي، وإن زادت خطوة واحدة فلوغاريتمي، وإن تضاعفت أربع مرات فتربيعي. هذه التجربة هي Big-O عمليًا.",
            en: "Double the list size and watch steps: doubling means linear, plus one means logarithmic, quadrupling means quadratic. This experiment is Big-O in practice.",
          },
        },
      },
      {
        title: {
          ar: "أشكال النمو الخمسة التي ستراها دائمًا (The five growth shapes you will always see)",
          en: "The five growth shapes you will always see",
        },
        paragraphs: {
          ar: [
            "عند n تساوي مليونًا: O(1) خطوة، O(log n) نحو 20 خطوة، O(n) مليون خطوة، O(n log n) نحو 20 مليونًا، O(n²) تريليون خطوة لا ينتهي عمليًا. لهذا اختيار الخوارزمية أهم من سرعة الحاسوب: حاسوب أسرع عشر مرات لا ينقذ نموًا تربيعيًا على بيانات كبيرة.",
            "الكود التالي يطبع هذه الأعداد لتقارنها بعينك. لاحظ أننا لا نقيس زمنًا بالثواني بل نعدّ خطوات، لأن الزمن يختلف بين الأجهزة أما شكل النمو فثابت للخوارزمية.",
          ],
          en: [
            "At n equal to a million: O(1) is one step, O(log n) about 20 steps, O(n) a million, O(n log n) about 20 million, O(n²) a trillion steps that practically never finishes. That is why algorithm choice matters more than computer speed: a ten-times-faster computer cannot rescue quadratic growth on big data.",
            "The next code prints these numbers to compare with your eyes. Notice we count steps, not seconds, because time varies between machines while growth shape is fixed for the algorithm.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nn = 1000000\nprint("O(1)      ", 1)\nprint("O(log n)  ", round(math.log2(n)))\nprint("O(n)      ", n)\nprint("O(n log n)", n * round(math.log2(n)))\nprint("O(n^2)    ", n * n)',
          explanation: {
            ar: "مقارنة خطوات أشكال النمو عند مليون عنصر.",
            en: "Comparing growth-shape steps at a million items.",
          },
          expectedOutput:
            "O(1)       1\nO(log n)   20\nO(n)       1000000\nO(n log n) 20000000\nO(n^2)     1000000000000",
        },
        table: {
          title: {
            ar: "قرار: أي نمو يناسب مهمتي؟ (Decision: which growth fits my task?)",
            en: "Decision: which growth fits my task?",
          },
          headers: {
            ar: ["المهمة", "النمو النموذجي", "لماذا"],
            en: ["Task", "Typical growth", "Why"],
          },
          rows: [
            {
              cellsAr: ["قراءة عنصر بموضعه", "O(1)", "لا يعتمد على الحجم"],
              cellsEn: [
                "Read an item by position",
                "O(1)",
                "Independent of size",
              ],
            },
            {
              cellsAr: [
                "بحث في قائمة مرتبة",
                "O(log n)",
                "استبعاد النصف كل مرة",
              ],
              cellsEn: [
                "Search a sorted list",
                "O(log n)",
                "Discard half each time",
              ],
            },
            {
              cellsAr: ["فحص كل عنصر مرة", "O(n)", "كل عنصر يحتاج نظرة"],
              cellsEn: [
                "Examine each item once",
                "O(n)",
                "Every item needs a look",
              ],
            },
            {
              cellsAr: ["فرز جيد", "O(n log n)", "تقسيم ودمج متوازن"],
              cellsEn: [
                "Good sorting",
                "O(n log n)",
                "Balanced split and merge",
              ],
            },
            {
              cellsAr: ["مقارنة كل زوج", "O(n²)", "كل عنصر مع كل عنصر"],
              cellsEn: [
                "Compare every pair",
                "O(n²)",
                "Every item with every item",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أفضل حالة وأسوأ حالة والذاكرة (Best case, worst case, and memory)",
          en: "Best case, worst case, and memory",
        },
        paragraphs: {
          ar: [
            "بحثنا الخطي: أفضل حالة خطوة واحدة إن كان الهدف أولًا، وأسوأ حالة n خطوة إن غاب أو كان أخيرًا، ومتوسط نحو n/2. عندما نقول «البحث الخطي O(n)» نقصد الأسوأ عادة، لأنه الضمان الذي تبني عليه قراراتك.",
            "الذاكرة أيضًا تنمو: نسخ قائمة جديدة بحجم n ذاكرة O(n)، أما متغيران فقط فذاكرة O(1). بعض الخوارزميات سريعة لكنها جائعة للذاكرة، والمقايضة بين الوقت والذاكرة قرار هندسي واعٍ.",
          ],
          en: [
            "Our linear search: best case one step if the target is first, worst case n steps if absent or last, average about n/2. When we say “linear search is O(n)” we usually mean the worst, because it is the guarantee you build decisions on.",
            "Memory also grows: copying a new list of size n is O(n) space, while two variables are O(1). Some algorithms are fast but memory-hungry, and the time-versus-memory trade-off is a conscious engineering decision.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [10, 20, 30, 40, 50]\nfor target in [10, 50, 99]:\n    steps = 0\n    for n in numbers:\n        steps = steps + 1\n        if n == target:\n            break\n    print("target", target, "steps", steps)',
          explanation: {
            ar: "أفضل حالة وأسوأ حالة وغياب الهدف بأرقام حقيقية.",
            en: "Best case, worst case, and absent target in real numbers.",
          },
          expectedOutput:
            "target 10 steps 1\ntarget 50 steps 5\ntarget 99 steps 5",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الثوابت تهم أحيانًا",
            en: "Note: constants sometimes matter",
          },
          body: {
            ar: "Big-O يتجاهل الثوابت، لكن عند n صغيرة قد تكون خوارزمية O(n²) البسيطة أسرع عمليًا من O(n log n) المعقدة. الشكل يقرر عند الكبر، والقياس الفعلي يقرر عند الصغر.",
            en: "Big-O ignores constants, but at small n a simple O(n²) may beat a complex O(n log n) in practice. Shape decides at scale; actual measurement decides when small.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: O(n) تعني بطيئًا دائمًا",
          en: "Mistake: O(n) always means slow",
        },
        body: {
          ar: "عند n صغيرة كل النمو سريع، وO(n) على مليون عنصر مليون خطوة تنتهي بلمحة. الحكم بحسب الحجم المتوقع.",
          en: "At small n all growth is fast, and O(n) on a million items is a million steps finishing in a blink. Judge by expected size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس الثواني بدل عدّ الخطوات",
          en: "Mistake: measuring seconds instead of counting steps",
        },
        body: {
          ar: "الثواني تختلف بين جهاز وآخر وحسب الحمل. عدّ الخطوات وشكل النمو صفة الخوارزمية نفسها.",
          en: "Seconds vary by machine and load. Step counts and growth shape belong to the algorithm itself.",
        },
      },
      {
        kind: "note",
        title: { ar: "خطأ: نسيان الذاكرة", en: "Mistake: forgetting memory" },
        body: {
          ar: "خوارزمية سريعة تنسخ البيانات مرات قد تستنفد الذاكرة. اسأل دائمًا عن نمو الوقت والذاكرة معًا.",
          en: "A fast algorithm copying data repeatedly may exhaust memory. Always ask about time and space growth together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطوات حلقة مزدوجة (Exercise: steps of a double loop)",
          en: "Exercise: steps of a double loop",
        },
        prompt: {
          ar: "اكتب حلقة داخل حلقة على قائمة من 4 عناصر تعدّ مرات تنفيذ الجسم الداخلي، ثم توقّع العدد لقائمة من 8 دون تشغيل.",
          en: "Write a loop inside a loop over a 4-item list counting inner-body executions, then predict the count for 8 items without running.",
        },
        requirements: {
          ar: ["عدّاد داخل الحلقة الداخلية.", "توقّع مكتوب قبل أي تشغيل ثانٍ."],
          en: [
            "Counter inside the inner loop.",
            "Written prediction before any second run.",
          ],
        },
        hint: {
          ar: "كل عنصر خارجي يقابل كل عنصر داخلي: 4×4.",
          en: "Each outer item meets each inner item: 4×4.",
        },
        solution: {
          language: "python",
          code: 'items = ["a", "b", "c", "d"]\nsteps = 0\nfor x in items:\n    for y in items:\n        steps = steps + 1\nprint("inner steps:", steps)',
          explanation: {
            ar: "16 خطوة؛ وعند 8 عناصر تصبح 64: نمو تربيعي O(n²).",
            en: "16 steps; at 8 items it becomes 64: quadratic O(n²) growth.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمو التنصيف (Exercise: halving growth)",
          en: "Exercise: halving growth",
        },
        prompt: {
          ar: "اكتب كودًا ينصّف n=1000 بقسمة صحيحة حتى يصل 1 ويعدّ الخطوات، واشرح لماذا هذا O(log n).",
          en: "Write code halving n=1000 by integer division until it reaches 1, counting steps, and explain why this is O(log n).",
        },
        requirements: {
          ar: ["استخدم // للقسمة الصحيحة.", "اطبع الخطوات النهائية."],
          en: ["Use // for integer division.", "Print the final step count."],
        },
        hint: {
          ar: "كل خطوة تستبعد النصف، فمضاعفة n تضيف خطوة واحدة فقط.",
          en: "Each step discards half, so doubling n adds only one step.",
        },
        solution: {
          language: "python",
          code: 'n = 1000\nsteps = 0\nwhile n > 1:\n    n = n // 2\n    steps = steps + 1\nprint("halvings to reach 1:", steps)',
          explanation: {
            ar: "10 تنصيفات لألف؛ ولمليون نحو 20 فقط: نمو لوغاريتمي.",
            en: "10 halvings for a thousand; about 20 for a million: logarithmic growth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عدّ الخطوات قبل أي رمز: النمو رقم تراه.",
      "Big-O شكل النمو عند كبر n، متجاهلًا الثوابت.",
      "O(1) وO(log n) وO(n) وO(n log n) وO(n²) أشكالك الخمسة.",
      "أسوأ حالة هي الضمان الذي تبني عليه القرار.",
      "الوقت والذاكرة ينموان معًا في المقايضة.",
    ],
    takeawaysEn: [
      "Count steps before any notation: growth is a number you see.",
      "Big-O is the growth shape as n grows, ignoring constants.",
      "O(1), O(log n), O(n), O(n log n), O(n²) are your five shapes.",
      "The worst case is the guarantee decisions rest on.",
      "Time and memory grow together in the trade-off.",
    ],
    glossary: [
      {
        term: "Big-O (الترتيب الكبير)",
        definition: {
          ar: "Big-O: وصف شكل نمو الخطوات مع كبر البيانات.",
          en: "Describing the growth shape of steps as data grows.",
        },
      },
      {
        term: "نمو خطي (Linear growth)",
        definition: {
          ar: "نمو خطي: الخطوات تتضاعف مع تضاعف البيانات.",
          en: "Steps double when data doubles.",
        },
      },
      {
        term: "نمو لوغاريتمي (Logarithmic growth)",
        definition: {
          ar: "نمو لوغاريتمي: خطوة إضافية عند مضاعفة البيانات.",
          en: "One extra step when data doubles.",
        },
      },
      {
        term: "أسوأ حالة (Worst case)",
        definition: {
          ar: "أسوأ حالة: أكبر عمل ممكن لأي مدخلات.",
          en: "The most work possible for any input.",
        },
      },
      {
        term: "ذاكرة إضافية (Space)",
        definition: {
          ar: "ذاكرة إضافية: نمو الذاكرة التي تحتاجها الخوارزمية.",
          en: "Growth of memory the algorithm needs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: عدّ الخطوات وBig-O\n# Sanad Academy — Algorithms: counting steps and Big-O\nnumbers = [10, 20, 30, 40, 50]\nfor target in [10, 50, 99]:\n    steps = 0\n    for n in numbers:\n        steps = steps + 1\n        if n == target:\n            break\n    print("target", target, "steps", steps)',
    quiz: [
      {
        questionAr: "خوارزمية تفحص كل عنصر مرتين. ما نموها؟",
        questionEn:
          "An algorithm examines each item twice. What is its growth?",
        optionsAr: [
          "O(n) لأن مضاعفة n تضاعف العمل",
          "O(n²)",
          "O(1)",
          "O(log n)",
        ],
        optionsEn: [
          "O(n) because doubling n doubles the work",
          "O(n²)",
          "O(1)",
          "O(log n)",
        ],
        answer: 0,
        explanationAr: "Big-O يتجاهل الثوابت مثل مرتين؛ الشكل خطي.",
        explanationEn:
          "Big-O ignores constants like twice; the shape is linear.",
      },
      {
        questionAr: "عند n=مليون، أي نمو يعني نحو 20 خطوة فقط؟",
        questionEn:
          "At n = one million, which growth means about 20 steps only?",
        optionsAr: ["O(n)", "O(log n)", "O(n²)", "O(n log n)"],
        optionsEn: ["O(n)", "O(log n)", "O(n²)", "O(n log n)"],
        answer: 1,
        explanationAr: "التنصيف المتكرر يصل من مليون إلى واحد في نحو 20 خطوة.",
        explanationEn:
          "Repeated halving goes from a million to one in about 20 steps.",
      },
      {
        questionAr: "بحث خطي عن هدف غائب في قائمة من 500 عنصر. كم خطوة؟",
        questionEn:
          "Linear search for an absent target in a 500-item list. How many steps?",
        optionsAr: [
          "خطوة واحدة",
          "250 خطوة دائمًا",
          "500 خطوة، وهي أسوأ حالة",
          "9 خطوات",
        ],
        optionsEn: [
          "One step",
          "Always 250 steps",
          "500 steps, the worst case",
          "9 steps",
        ],
        answer: 2,
        explanationAr: "الغياب يعني فحص الكل: أسوأ حالة O(n).",
        explanationEn: "Absence means examining all: worst case O(n).",
      },
      {
        questionAr:
          "لماذا لا ينقذ حاسوب أسرع عشر مرات خوارزمية O(n²) على مليون عنصر؟",
        questionEn:
          "Why can't a ten-times-faster computer rescue O(n²) on a million items?",
        optionsAr: [
          "الحاسوب السريع يخطئ أكثر",
          "الذاكرة تنفد دائمًا",
          "O(n²) لا تعمل على الحواسيب السريعة",
          "تريليون خطوة مقسومة على عشرة تبقى هائلة؛ الشكل يهزم السرعة",
        ],
        optionsEn: [
          "Fast computers err more",
          "Memory always runs out",
          "O(n²) does not run on fast computers",
          "A trillion steps divided by ten stays enormous; shape beats speed",
        ],
        answer: 3,
        explanationAr:
          "النمو التربيعي عند مليون يعني تريليون خطوة؛ عشرة أضعاف سرعة لا تغير الحكم.",
        explanationEn:
          "Quadratic growth at a million means a trillion steps; tenfold speed does not change the verdict.",
      },
    ],
  },
];
