import type { CourseLesson } from "@/data/course-types";

export const ctUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "searching-and-sorting-thinking",
    titleAr:
      "البحث والفرز بوصفهما تفكيرًا: خطي وثنائي وترتيب (Searching and Sorting as Thinking)",
    titleEn: "Searching and Sorting as Thinking: Linear, Binary, and Ordering",
    summaryAr:
      "البحث (Searching) والفرز (Sorting) نموذجان مصغران لكل تفكير حوسبي: بحث خطي (Linear Search) يفحص كل عنصر، وبحث ثنائي (Binary Search) يقسم نطاقًا مرتبًا نصفين، وفرز يدفع كلفة مرة ليختصر بحثًا متكررًا. ستقارن الخطوات بالأرقام لا بالانطباع.",
    summaryEn:
      "Searching and sorting are miniature models of all computational thinking: linear search checks every item, binary search halves a sorted range, and sorting pays a cost once to shorten repeated searching. You will compare steps with numbers, not impressions.",
    duration: "90 دقيقة",
    source: "https://www.khanacademy.org/computing/computer-science/algorithms",
    prerequisitesAr: [
      "حلقات واختيار داخل تكرار.",
      "تمثيل البيانات وكلفة العمليات المتكررة.",
    ],
    prerequisitesEn: [
      "Loops and selection inside iteration.",
      "Data representation and frequent-operation cost.",
    ],
    objectivesAr: [
      "تنفيذ بحث خطي وعدّ خطواته في أسوأ حال.",
      "تنفيذ بحث ثنائي على قائمة مرتبة وتتبع نطاقه.",
      "شرح شرط الترتيب المسبق للبحث الثنائي.",
      "مقارنة كلفة الفرز مرة مقابل بحث متكرر.",
      "اختيار طريقة بحث بحسب حجم البيانات وتكرارها.",
    ],
    objectivesEn: [
      "Implement linear search and count worst-case steps.",
      "Implement binary search on a sorted list and trace its range.",
      "Explain binary search's sorted precondition.",
      "Compare sorting cost once versus repeated searching.",
      "Choose a search method by data size and frequency.",
    ],
    explanationAr: [
      "البحث الخطي (Linear Search) يفحص العناصر واحدًا واحدًا حتى يجد الهدف أو تنتهي القائمة: بسيط ويعمل على أي ترتيب، لكن أسوأ حال يفحص الكل. في قائمة مليون عنصر قد يعني مليون خطوة لبحث واحد.",
      "البحث الثنائي (Binary Search) يشترط قائمة مرتبة: قارن بالمنتصف، فإن كان الهدف أصغر استبعد النصف الأيمن كله، وإن أكبر استبعد الأيسر. كل خطوة تنصّف النطاق، فمليون عنصر يحتاج نحو عشرين خطوة فقط.",
      "الفرز (Sorting) استثمار: تدفع كلفة ترتيب مرة واحدة لتجعل كل بحث لاحق ثنائيًا سريعًا. إن بحثت مرة واحدة فالخطي أرخص، وإن بحثت آلاف المرات فالفرز يربح. القرار حسابي يعتمد على تكرار العملية، لا قاعدة مطلقة.",
      "لاحظ فكرة أعمق: استبعاد نصف الاحتمالات كل خطوة أقوى من فحص احتمال واحد. هذا مبدأ تقسيم المشكلة الذي سيعود في دروس الاستراتيجيات والخوارزميات المتقدمة.",
    ],
    explanationEn: [
      "Linear search checks items one by one until finding the target or exhausting the list: simple and works in any order, but worst case checks everything. In a million-item list that may mean a million steps for one search.",
      "Binary search requires a sorted list: compare with the middle; if the target is smaller discard the whole right half, if larger discard the left. Each step halves the range, so a million items need only about twenty steps.",
      "Sorting is an investment: pay ordering cost once to make every later search fast binary. Searching once, linear is cheaper; searching thousands of times, sorting wins. The decision is arithmetic depending on operation frequency, not an absolute rule.",
      "Notice a deeper idea: discarding half the possibilities each step beats checking one possibility. This problem-dividing principle returns in strategy lessons and advanced algorithms.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بحث خطي في أسماء قليلة (Start here: an easy example first)",
          en: "Start here: an easy example first — linear search in a few names",
        },
        paragraphs: {
          ar: [
            "قائمة أسماء غير مرتبة نبحث فيها عن Mona: نفحص Sara ثم Ali ثم Mona فنجدها في الخطوة الثالثة. المثال يطبع كل فحص لترى الخطوات بنفسك.",
            "شرح سطرًا سطرًا: (1) قائمة الأسماء غير المرتبة مدخلات البحث. (2) الهدف المطلوب العثور عليه مخزن في target. (3) حلقة تمر بالأسماء مع مواضعها بدءًا من صفر. (4) يطبع كل اسم يُفحص لعدّ الخطوات. (5) قرار: هل هذا هو الهدف؟ (6) عند العثور يطبع الموضع. (7) break توقف الحلقة فورًا فلا فحص زائد.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "An unsorted name list searched for Mona: check Sara, then Ali, then Mona, found at step three. The example prints each check so you see the steps yourself.",
            "Line by line: (1) The unsorted name list is search input. (2) The target to find is stored in target. (3) A loop visits names with positions starting at zero. (4) Prints each checked name to count steps. (5) Decision: is this the target? (6) On finding, prints the position. (7) break stops the loop immediately, no extra checks.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'names = ["Sara", "Ali", "Mona", "Omar"]\ntarget = "Mona"\nfor i, name in enumerate(names):\n    print("checking", name)\n    if name == target:\n        print("found at index", i)\n        break',
          explanation: {
            ar: "فحص متسلسل مع خروج مبكر عند العثور.",
            en: "Sequential checking with early exit on finding.",
          },
          expectedOutput:
            "checking Sara\nchecking Ali\nchecking Mona\nfound at index 2",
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
          ar: "بحث ثنائي ينصّف النطاق كل خطوة (Binary search halves the range each step)",
          en: "Binary search halves the range each step",
        },
        paragraphs: {
          ar: [
            "قائمة مرتبة من ثمانية أعداد نبحث فيها عن 42: المنتصف 30 أصغر فاستبعد النصف الأيسر، والمنتصف الجديد 50 أكبر فاستبعد الأيمن، ثم 42 نفسه. ثلاث خطوات بدل ثماني في أسوأ خطي.",
            "تتبّع النطاق بحدّين lo وhi: كل خطوة تحرك حدًا واحدًا بعد المنتصف. إن تجاوز lo حد hi فالهدف غائب بيقين، لا بتخمين.",
          ],
          en: [
            "A sorted list of eight numbers searched for 42: middle 30 is smaller, discard the left half; new middle 50 is larger, discard the right; then 42 itself. Three steps instead of eight worst-case linear.",
            "Trace the range with lo and hi bounds: each step moves one bound past the middle. If lo passes hi, the target is certainly absent, not guessed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [5, 12, 20, 30, 42, 50, 68, 90]\ntarget = 42\nlo, hi = 0, len(numbers) - 1\nsteps = 0\nwhile lo <= hi:\n    steps += 1\n    mid = (lo + hi) // 2\n    print("step", steps, "checking", numbers[mid])\n    if numbers[mid] == target:\n        print("found at", mid, "in", steps, "steps")\n        break\n    elif numbers[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
          explanation: {
            ar: "تنصيف متكرر حتى العثور في ثلاث خطوات.",
            en: "Repeated halving until found in three steps.",
          },
          expectedOutput:
            "step 1 checking 30\nstep 2 checking 50\nstep 3 checking 42\nfound at 4 in 3 steps",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بحث ثنائي على قائمة غير مرتبة كذب واثق (Binary search on unsorted data lies confidently)",
            en: "Warning: binary search on unsorted data lies confidently",
          },
          body: {
            ar: "الشرط المسبق ترتيب مؤكد؛ بدونه قد يستبعد البحث نصفًا فيه الهدف ويعلن غيابه كذبًا.",
            en: "The precondition is confirmed sorting; without it search may discard the half containing the target and falsely declare absence.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: خطي أم ثنائي أم فرز أولًا؟ (Decision guide)",
          en: "Decision guide: Linear, binary, or sort first?",
        },
        paragraphs: {
          ar: ["قرار بحث يعتمد على الترتيب والحجم وتكرار البحث."],
          en: ["Search decision depends on order, size, and search frequency."],
        },
        table: {
          title: {
            ar: "خطي أم ثنائي أم فرز أولًا؟",
            en: "Linear, binary, or sort first?",
          },
          headers: {
            ar: ["حالك", "الاختيار", "سبب"],
            en: ["Your situation", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة صغيرة وبحث واحد",
                "خطي (Linear)",
                "بساطة بلا إعداد",
              ],
              cellsEn: [
                "Small list, one search",
                "Linear",
                "Simplicity, no setup",
              ],
            },
            {
              cellsAr: ["قائمة مرتبة ضخمة", "ثنائي (Binary)", "تنصيف كل خطوة"],
              cellsEn: ["Huge sorted list", "Binary", "Halving each step"],
            },
            {
              cellsAr: [
                "بحث متكرر آلاف المرات",
                "فرز ثم ثنائي",
                "كلفة مرة وربح متكرر",
              ],
              cellsEn: [
                "Searching thousands of times",
                "Sort then binary",
                "Cost once, repeated gain",
              ],
            },
            {
              cellsAr: [
                "بيانات تتغير باستمرار",
                "خطي أو بنية بحث",
                "الترتيب يفسد مع كل إدراج",
              ],
              cellsEn: [
                "Constantly changing data",
                "Linear or search structure",
                "Order breaks with each insertion",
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
          ar: "خطأ شائع: ثنائي بلا ترتيب",
          en: "Common mistake: binary without sorting",
        },
        body: {
          ar: "استبعاد نصف غير مرتب قد يحذف الهدف؛ تحقق من الشرط المسبق أو افرز أولًا.",
          en: "Discarding an unsorted half may delete the target; verify the precondition or sort first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: حدّان لا يتقدمان",
          en: "Common mistake: bounds not advancing",
        },
        body: {
          ar: "تحريك lo إلى mid لا mid+1 قد يدور للأبد عند عنصر واحد؛ تجاوز المنتصف دائمًا.",
          en: "Moving lo to mid instead of mid+1 may spin forever on one item; always pass the middle.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: فرز لبحث واحد صغير",
          en: "Common mistake: sorting for one small search",
        },
        body: {
          ar: "كلفة الفرز تفوق ربح بحث وحيد في قائمة قصيرة؛ احسب التكرار قبل الاستثمار.",
          en: "Sorting cost exceeds one search's gain in a short list; compute frequency before investing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بحث خطي بعدّ خطوات",
          en: "Exercise 1: linear search counting steps",
        },
        prompt: {
          ar: "ابحث خطيًا عن قيمة غائبة واطبع عدد الخطوات، وفسّر لماذا هو أسوأ حال.",
          en: "Linearly search for an absent value, print step count, and explain why it is worst case.",
        },
        requirements: {
          ar: ["خطوات معدودة ومطبوعة.", "غياب معلن بيقين بعد فحص الكل."],
          en: [
            "Steps counted and printed.",
            "Absence declared certainly after checking all.",
          ],
        },
        hint: {
          ar: "العلم found يبقى False عند الغياب.",
          en: "The found flag stays False on absence.",
        },
        solution: {
          language: "python",
          code: 'numbers = [8, 3, 15, 6, 20]\ntarget = 99\nsteps = 0\nfound = False\nfor n in numbers:\n    steps += 1\n    if n == target:\n        found = True\n        break\nprint("found:", found, "steps:", steps)',
          explanation: {
            ar: "غياب الهدف أسوأ حال خطي: فحص القائمة كلها.",
            en: "Absent target is linear worst case: scanning the whole list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ثنائي على أسماء مرتبة",
          en: "Exercise 2: binary on sorted names",
        },
        prompt: {
          ar: "ابحث ثنائيًا عن اسم في قائمة مرتبة أبجديًا واطبع خطوات الفحص.",
          en: "Binary-search a name in an alphabetically sorted list and print check steps.",
        },
        requirements: {
          ar: ["قائمة مرتبة مؤكدة.", "نطاق يتنصّف كل خطوة."],
          en: ["Confirmed sorted list.", "Range halving each step."],
        },
        hint: {
          ar: "مقارنة النصوص في Python أبجدية.",
          en: "Python text comparison is alphabetical.",
        },
        solution: {
          language: "python",
          code: 'names = ["Ali", "Lina", "Mona", "Omar", "Sara", "Yusuf"]\ntarget = "Sara"\nlo, hi = 0, len(names) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    print("checking", names[mid])\n    if names[mid] == target:\n        print("found at", mid)\n        break\n    elif names[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
          explanation: {
            ar: "تنصيف أبجدي يعمل لأن الترتيب شرط محقق.",
            en: "Alphabetical halving works because sorting precondition holds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخطي بسيط وأسوأ حال يفحص الكل.",
      "الثنائي ينصّف النطاق ويشترط ترتيبًا مؤكدًا.",
      "الفرز استثمار يربح مع تكرار البحث.",
      "استبعاد نصف الاحتمالات أقوى من فحص واحد.",
      "قرار البحث حسابي: حجم وتكرار وترتيب.",
    ],
    takeawaysEn: [
      "Linear is simple; worst case checks everything.",
      "Binary halves the range and requires confirmed sorting.",
      "Sorting is an investment winning with repeated search.",
      "Discarding half the possibilities beats checking one.",
      "Search choice is arithmetic: size, frequency, order.",
    ],
    glossary: [
      {
        term: "البحث الخطي (Linear Search)",
        definition: {
          ar: "فحص العناصر واحدًا واحدًا حتى العثور أو الانتهاء.",
          en: "Checking items one by one until found or exhausted.",
        },
      },
      {
        term: "البحث الثنائي (Binary Search)",
        definition: {
          ar: "تنصيف نطاق مرتب بمقارنة المنتصف كل خطوة.",
          en: "Halving a sorted range by middle comparison each step.",
        },
      },
      {
        term: "الفرز (Sorting)",
        definition: {
          ar: "ترتيب العناصر لتسهيل عمليات لاحقة.",
          en: "Ordering items to ease later operations.",
        },
      },
      {
        term: "الشرط المسبق (Precondition)",
        definition: {
          ar: "ما يجب صحته قبل تنفيذ الخوارزمية.",
          en: "What must hold before the algorithm executes.",
        },
      },
      {
        term: "أسوأ حال (Worst Case)",
        definition: {
          ar: "أكبر عدد خطوات قد تحتاجه الخوارزمية.",
          en: "The largest step count the algorithm may need.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — تنصيف الاحتمالات قوة\nsize = 1000000\nsteps = 0\nwhile size > 1:\n    size //= 2\n    steps += 1\nprint("halving steps for a million:", steps)',
    quiz: [
      {
        questionAr:
          "قائمة مرتبة فيها مليون سجل وبحث متكرر يوميًا. الطريقة الأرشد؟",
        questionEn:
          "A sorted list of a million records searched daily. Wisest method?",
        optionsAr: [
          "بحث خطي دائمًا",
          "بحث ثنائي بنحو عشرين خطوة بدل فحص متسلسل ضخم",
          "طباعة القائمة كلها",
          "حذف نصف السجلات",
        ],
        optionsEn: [
          "Always linear search",
          "Binary search in about twenty steps instead of a huge sequential scan",
          "Print the whole list",
          "Delete half the records",
        ],
        answer: 1,
        explanationAr: "تنصيف النطاق يتفوق جذريًا عند الحجم الكبير.",
        explanationEn: "Range halving wins radically at large size.",
      },
      {
        questionAr:
          "بحث ثنائي أعلن غياب اسم موجود فعلًا في قائمة غير مرتبة. التفسير؟",
        questionEn:
          "Binary search declared a present name absent in an unsorted list. Explanation?",
        optionsAr: [
          "الاسم مخفي",
          "الحاسوب بطيء",
          "انتهاك الشرط المسبق: استُبعد نصف فيه الهدف",
          "القائمة قصيرة",
        ],
        optionsEn: [
          "Name is hidden",
          "Computer is slow",
          "Precondition violated: the half containing the target was discarded",
          "List is short",
        ],
        answer: 2,
        explanationAr: "الثنائي يصح فقط على ترتيب مؤكد.",
        explanationEn: "Binary is valid only on confirmed order.",
      },
      {
        questionAr:
          "بحث واحد في قائمة عشرين عنصرًا غير مرتبة. الاختيار الاقتصادي؟",
        questionEn:
          "One search in an unsorted twenty-item list. Economical choice?",
        optionsAr: [
          "فرز ثم ثنائي حتمًا",
          "بناء قاعدة بيانات",
          "تجاهل البحث",
          "بحث خطي بلا كلفة فرز لا تتكرر فائدته",
        ],
        optionsEn: [
          "Sort then binary necessarily",
          "Build a database",
          "Ignore the search",
          "Linear search without sorting cost whose benefit never repeats",
        ],
        answer: 3,
        explanationAr: "الاستثمار يحتاج تكرارًا يبرره.",
        explanationEn: "Investment needs repetition to justify it.",
      },
      {
        questionAr:
          "حلقة بحث ثنائي تدور للأبد عند عنصر واحد متبقٍ. السبب الأرجح؟",
        questionEn:
          "A binary loop spins forever with one item left. Most likely cause?",
        optionsAr: [
          "تحريك الحد إلى المنتصف نفسه لا تجاوزه فلا يتقدم النطاق",
          "القائمة مرتبة",
          "الهدف موجود",
          "الخطوات كثيرة",
        ],
        optionsEn: [
          "Moving the bound to the middle itself, not past it, so the range never advances",
          "List is sorted",
          "Target exists",
          "Too many steps",
        ],
        answer: 0,
        explanationAr: "كل خطوة يجب أن تصغّر النطاق فعلًا.",
        explanationEn: "Each step must actually shrink the range.",
      },
    ],
  },
  {
    slug: "efficiency-and-big-o",
    titleAr:
      "الكفاءة وBig-O: كيف تنمو الكلفة مع حجم المشكلة (Efficiency and Big-O)",
    titleEn: "Efficiency and Big-O: How Cost Grows with Problem Size",
    summaryAr:
      "الكفاءة (Efficiency) ليست سرعة جهازك اليوم بل نمو عدد الخطوات مع حجم البيانات، وترميز Big-O يصف هذا النمو: ثابت ولوغاريتمي وخطي وتربيعي. ستتعلم قياس الخطوات، ومقارنة خوارزميات بالأرقام، ومتى تهم الكفاءة ومتى تهم البساطة.",
    summaryEn:
      "Efficiency is not your machine's speed today but how step count grows with data size, and Big-O notation describes that growth: constant, logarithmic, linear, quadratic. You will learn measuring steps, comparing algorithms with numbers, and when efficiency matters versus simplicity.",
    duration: "90 دقيقة",
    source: "https://www.khanacademy.org/computing/computer-science/algorithms",
    prerequisitesAr: [
      "بحث خطي وثنائي وعدّ خطوات أسوأ حال.",
      "حلقات متداخلة وأنماط ذاكرة.",
    ],
    prerequisitesEn: [
      "Linear and binary search with worst-case step counting.",
      "Nested loops and memory patterns.",
    ],
    objectivesAr: [
      "تعريف Big-O بوصفه نموًا لا زمنًا مطلقًا.",
      "تمييز O(1) وO(log n) وO(n) وO(n²) بأمثلة.",
      "عدّ خطوات خوارزمية عند أحجام متزايدة.",
      "إدراك خطر الحلقات المتداخلة على البيانات الكبيرة.",
      "موازنة الكفاءة مع البساطة وقابلية الصيانة.",
    ],
    objectivesEn: [
      "Define Big-O as growth, not absolute time.",
      "Distinguish O(1), O(log n), O(n), O(n²) with examples.",
      "Count algorithm steps at growing sizes.",
      "Realize nested-loop danger on large data.",
      "Balance efficiency with simplicity and maintainability.",
    ],
    explanationAr: [
      "ترميز Big-O يصف كيف ينمو عدد الخطوات حين يكبر حجم البيانات n، متجاهلًا ثوابت الجهاز واللغة: O(1) ثابت مهما كبرت البيانات كبحث قاموس، وO(log n) ينمو ببطء كبحث ثنائي، وO(n) يتناسب مع الحجم كفحص قائمة، وO(n²) ينفجر كحلقتين متداخلتين.",
      "الأرقام تحسم: عند n تساوي ألفًا، الخطي ألف خطوة والتربيعي مليون. عند مليون، الخطي مليون والتربيعي تريليون لا ينتهي عمليًا. خوارزمية «تعمل» على بيانات تجريبية صغيرة قد تنهار في إنتاج حقيقي.",
      "قياس الخطوات بعدّاد داخل الشيفرة أصدق من قياس الثواني على جهازك، لأنه يعزل الخوارزمية عن سرعة العتاد وضجيج النظام. جرّب أحجامًا متضاعفة ولاحظ نمط النمو بنفسك.",
      "لكن الكفاءة ليست كل شيء: خوارزمية بسيطة واضحة على بيانات صغيرة ثابتة أفضل من معقدة سريعة لا يفهمها أحد. اسأل عن الحجم المتوقع وتكرار التشغيل، ثم قرر أين تستثمر تعقيدك.",
    ],
    explanationEn: [
      "Big-O notation describes how step count grows as data size n grows, ignoring machine and language constants: O(1) constant however large, like dictionary lookup; O(log n) grows slowly, like binary search; O(n) proportional to size, like list scanning; O(n²) explodes, like nested loops.",
      "Numbers decide: at n of a thousand, linear is a thousand steps and quadratic a million. At a million, linear is a million and quadratic a trillion that never practically ends. An algorithm that works on small test data may collapse in real production.",
      "Counting steps with an in-code counter is truer than measuring seconds on your machine, isolating the algorithm from hardware speed and system noise. Try doubling sizes and observe the growth pattern yourself.",
      "But efficiency is not everything: a simple clear algorithm on small fixed data beats a complex fast one nobody understands. Ask expected size and run frequency, then decide where to invest complexity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فحص قائمة: خطوات بقدر العناصر (Start here: an easy example first)",
          en: "Start here: an easy example first — scanning a list: steps equal items",
        },
        paragraphs: {
          ar: [
            "مجموع قائمة يفحص كل عنصر مرة: أربعة عناصر تعني أربع خطوات، ومئة تعني مئة. هذا نمو خطي O(n) في أبسط صوره، والعدّاد يثبته.",
            "شرح سطرًا سطرًا: (1) قائمة أربعة أعداد مدخلات الخوارزمية. (2) عدّاد خطوات يبدأ صفرًا للقياس الصادق. (3) مجمّع المجموع يبدأ صفرًا. (4) حلقة تمر على كل عنصر مرة واحدة. (5) كل مرور خطوة معدودة. (6) وكل مرور يضيف العنصر للمجموع. (7) يطبع النتيجة وعدد الخطوات معًا للمقارنة.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Summing a list checks each item once: four items mean four steps, a hundred mean a hundred. This is linear O(n) growth in simplest form, and the counter proves it.",
            "Line by line: (1) Four-number list is algorithm input. (2) Step counter starts at zero for honest measurement. (3) Sum accumulator starts at zero. (4) Loop visits each item once. (5) Each visit is a counted step. (6) Each visit adds the item to the sum. (7) Prints result and step count together for comparison.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [10, 20, 30, 40]\nsteps = 0\ntotal = 0\nfor n in numbers:\n    steps += 1\n    total += n\nprint("total:", total, "steps:", steps)',
          explanation: {
            ar: "خطوات تساوي العناصر: نمو خطي O(n).",
            en: "Steps equal items: linear O(n) growth.",
          },
          expectedOutput: "total: 100 steps: 4",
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
          ar: "حلقتان متداخلتان: نمو تربيعي ينفجر (Nested loops: exploding quadratic growth)",
          en: "Nested loops: exploding quadratic growth",
        },
        paragraphs: {
          ar: [
            "مقارنة كل عنصر بكل عنصر آخر حلقتان متداخلتان: عشرة عناصر مئة خطوة، ومئة عنصر عشرة آلاف، وألف عنصر مليون. النمو التربيعي O(n²) يبدو بريئًا في التجربة الصغيرة وقاتلًا في الإنتاج.",
            "قبل كتابة حلقة داخل حلقة اسأل: هل توجد بنية بيانات تختصر؟ عضوية مجموعة O(1) بدل فحص قائمة O(n) داخل حلقة تحوّل تربيعيًا إلى خطي. التمثيل الصحيح علاج كفاءة أول.",
          ],
          en: [
            "Comparing each item with every other is nested loops: ten items a hundred steps, a hundred items ten thousand, a thousand a million. Quadratic O(n²) growth looks innocent in small tests and lethal in production.",
            "Before writing a loop inside a loop ask: is there a data structure that shortens? Set membership O(1) instead of list scanning O(n) inside a loop turns quadratic into linear. Right representation is the first efficiency cure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for size in [10, 100, 1000]:\n    linear = size\n    quadratic = size * size\n    print("n =", size, "linear steps:", linear, "quadratic steps:", quadratic)',
          explanation: {
            ar: "مقارنة نمو خطي وتربيعي عند أحجام متزايدة.",
            en: "Comparing linear and quadratic growth at increasing sizes.",
          },
          expectedOutput:
            "n = 10 linear steps: 10 quadratic steps: 100\nn = 100 linear steps: 100 quadratic steps: 10000\nn = 1000 linear steps: 1000 quadratic steps: 1000000",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ضاعف الحجم وراقب النمو (Double the size, watch growth)",
            en: "Tip: double the size, watch the growth",
          },
          body: {
            ar: "إن تضاعفت الخطوات مع مضاعفة الحجم فالنمو خطي، وإن تربّعت فتربيعي؛ تجربة دقائق تكشف ما تخفيه الثواني.",
            en: "If steps double when size doubles, growth is linear; if they quadruple, quadratic; minutes of experiment reveal what seconds hide.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: أصناف نمو Big-O الشائعة (Decision guide)",
          en: "Decision guide: Common Big-O growth classes",
        },
        paragraphs: {
          ar: ["رتّب خوارزميتك في صنفها قبل أن يكبر حجم بياناتك عليك."],
          en: ["Classify your algorithm before your data size grows on you."],
        },
        table: {
          title: {
            ar: "أصناف نمو Big-O الشائعة",
            en: "Common Big-O growth classes",
          },
          headers: {
            ar: ["الصنف", "مثال", "عند مليون عنصر"],
            en: ["Class", "Example", "At a million items"],
          },
          rows: [
            {
              cellsAr: ["O(1) ثابت", "بحث قاموس بمفتاح", "خطوة تقريبًا"],
              cellsEn: [
                "O(1) constant",
                "Dictionary key lookup",
                "About one step",
              ],
            },
            {
              cellsAr: ["O(log n) لوغاريتمي", "بحث ثنائي مرتب", "نحو 20 خطوة"],
              cellsEn: [
                "O(log n) logarithmic",
                "Sorted binary search",
                "About 20 steps",
              ],
            },
            {
              cellsAr: ["O(n) خطي", "فحص قائمة كاملة", "مليون خطوة"],
              cellsEn: ["O(n) linear", "Full list scan", "A million steps"],
            },
            {
              cellsAr: ["O(n²) تربيعي", "حلقتان متداخلتان", "تريليون خطوة"],
              cellsEn: ["O(n²) quadratic", "Nested loops", "A trillion steps"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: قياس ثوانٍ على جهاز واحد",
          en: "Common mistake: measuring seconds on one machine",
        },
        body: {
          ar: "سرعة جهازك تخفي نمو الخوارزمية؛ عدّ الخطوات عند أحجام متضاعفة.",
          en: "Your machine's speed hides algorithm growth; count steps at doubling sizes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تحسين مبكر معقّد",
          en: "Common mistake: premature complex optimization",
        },
        body: {
          ar: "بيانات صغيرة ثابتة لا تحتاج خوارزمية عبقرية؛ البساطة الواضحة قيمة هندسية.",
          en: "Small fixed data needs no genius algorithm; clear simplicity is engineering value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: حلقة متداخلة بلا سؤال",
          en: "Common mistake: nested loop without questioning",
        },
        body: {
          ar: "فحص قائمة داخل حلقة تربيعي خفي؛ مجموعة عضوية قد تختصره لخطي.",
          en: "List scanning inside a loop is hidden quadratic; a membership set may shorten it to linear.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّ خطوات بحثين",
          en: "Exercise 1: count two searches' steps",
        },
        prompt: {
          ar: "قارن خطوات بحث خطي وثنائي على قائمة مرتبة من 100 عدد لهدف أخير.",
          en: "Compare linear and binary step counts on a sorted 100-number list for the last target.",
        },
        requirements: {
          ar: ["عدّاد خطوات لكل بحث.", "مقارنة مطبوعة بالأرقام."],
          en: ["Step counter per search.", "Numeric comparison printed."],
        },
        hint: {
          ar: "الهدف الأخير أسوأ حال خطي.",
          en: "Last target is linear worst case.",
        },
        solution: {
          language: "python",
          code: 'numbers = list(range(1, 101))\ntarget = 100\nlinear_steps = 0\nfor n in numbers:\n    linear_steps += 1\n    if n == target:\n        break\nlo, hi, binary_steps = 0, len(numbers) - 1, 0\nwhile lo <= hi:\n    binary_steps += 1\n    mid = (lo + hi) // 2\n    if numbers[mid] == target:\n        break\n    elif numbers[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nprint("linear:", linear_steps, "binary:", binary_steps)',
          explanation: {
            ar: "أرقام تثبت فرق النمو لا انطباعات.",
            en: "Numbers proving growth difference, not impressions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: من تربيعي إلى خطي بمجموعة",
          en: "Exercise 2: quadratic to linear with a set",
        },
        prompt: {
          ar: "ابحث عن عناصر مشتركة بين قائمتين بمجموعة بدل حلقتين متداخلتين.",
          en: "Find common items between two lists using a set instead of nested loops.",
        },
        requirements: {
          ar: ["مجموعة عضوية O(1).", "نتيجة مشتركة مطبوعة مرتبة."],
          en: ["O(1) membership set.", "Sorted common result printed."],
        },
        hint: {
          ar: "حوّل القائمة الثانية مجموعة أولًا.",
          en: "Convert the second list to a set first.",
        },
        solution: {
          language: "python",
          code: 'a = [1, 2, 3, 4, 5]\nb = [4, 5, 6, 7]\nset_b = set(b)\ncommon = [x for x in a if x in set_b]\nprint("common:", common)',
          explanation: {
            ar: "تمثيل صحيح حوّل تربيعيًا محتملًا إلى خطي.",
            en: "Right representation turned potential quadratic into linear.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Big-O نمو خطوات مع الحجم لا زمن جهاز.",
      "ثابت ولوغاريتمي وخطي وتربيعي أصناف تحسم قرارات.",
      "عدّ الخطوات عند أحجام متضاعفة أصدق قياس.",
      "حلقة متداخلة سؤال كفاءة إلزامي.",
      "بساطة واضحة تتفوق على تعقيد بلا حاجة حجم.",
    ],
    takeawaysEn: [
      "Big-O is step growth with size, not machine time.",
      "Constant, logarithmic, linear, quadratic classes decide choices.",
      "Counting steps at doubling sizes is the truest measure.",
      "A nested loop is a mandatory efficiency question.",
      "Clear simplicity beats complexity without size need.",
    ],
    glossary: [
      {
        term: "Big-O",
        definition: {
          ar: "ترميز يصف نمو الخطوات مع حجم البيانات.",
          en: "Notation describing step growth with data size.",
        },
      },
      {
        term: "الكفاءة (Efficiency)",
        definition: {
          ar: "قلة موارد الخوارزمية وقتًا وذاكرة مع النمو.",
          en: "Algorithm resource frugality in time and memory as size grows.",
        },
      },
      {
        term: "النمو الخطي O(n)",
        definition: {
          ar: "خطوات تتناسب مع حجم البيانات.",
          en: "Steps proportional to data size.",
        },
      },
      {
        term: "النمو التربيعي O(n²)",
        definition: {
          ar: "خطوات بمربع الحجم تنفجر سريعًا.",
          en: "Steps at size squared, exploding quickly.",
        },
      },
      {
        term: "النمو اللوغاريتمي O(log n)",
        definition: {
          ar: "خطوات تنمو ببطء شديد كتنصيف النطاق.",
          en: "Steps growing very slowly, like range halving.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — النمو يحسم عند الحجم الكبير\nfor n in [10, 100, 1000]:\n    print(n, "linear", n, "quadratic", n * n)',
    quiz: [
      {
        questionAr:
          "خوارزمية تعمل بسرعة على 50 سجلًا تجريبيًا وتنهار على مليون سجل إنتاجي. التفسير الأرجح؟",
        questionEn:
          "An algorithm is fast on 50 test records and collapses on a million production records. Likely explanation?",
        optionsAr: [
          "الجهاز تعب",
          "السجلات أثقل وزنًا",
          "نمو تربيعي O(n²) أخفاه الحجم الصغير",
          "لا تفسير",
        ],
        optionsEn: [
          "Machine tired",
          "Records weigh more",
          "Quadratic O(n²) growth hidden by small size",
          "No explanation",
        ],
        answer: 2,
        explanationAr: "النمو يظهر عند الحجم الحقيقي لا التجريبي.",
        explanationEn: "Growth appears at real size, not test size.",
      },
      {
        questionAr: "بحث قاموس بمفتاح في مليون عنصر خطواته تقريبًا؟",
        questionEn:
          "Dictionary key lookup among a million items takes about how many steps?",
        optionsAr: [
          "مليون خطوة",
          "عشرون خطوة",
          "تريليون خطوة",
          "خطوة ثابتة تقريبًا O(1) مهما كبر الحجم",
        ],
        optionsEn: [
          "A million steps",
          "Twenty steps",
          "A trillion steps",
          "About one constant step O(1) however large",
        ],
        answer: 3,
        explanationAr: "المفتاح يقفز مباشرة لقيمته.",
        explanationEn: "The key jumps directly to its value.",
      },
      {
        questionAr: "فحص عضوية قائمة داخل حلقة على قائمة أخرى. الصنف والعلاج؟",
        questionEn:
          "List membership scanning inside a loop over another list. Class and cure?",
        optionsAr: [
          "تربيعي O(n²)؛ مجموعة عضوية تختصره لخطي",
          "ثابت O(1) بلا علاج",
          "لوغاريتمي دائمًا",
          "لا مشكلة",
        ],
        optionsEn: [
          "Quadratic O(n²); a membership set shortens it to linear",
          "Constant O(1), no cure needed",
          "Always logarithmic",
          "No problem",
        ],
        answer: 0,
        explanationAr: "تمثيل صحيح يغيّر صنف النمو نفسه.",
        explanationEn: "Right representation changes the growth class itself.",
      },
      {
        questionAr:
          "بيانات ثابتة عشرون عنصرًا وخوارزمية بسيطة واضحة مقابل معقدة أسرع نظريًا. القرار؟",
        questionEn:
          "Fixed twenty items, simple clear algorithm versus theoretically faster complex one. Decision?",
        optionsAr: [
          "المعقدة دائمًا",
          "البسيطة الواضحة؛ لا حجم يبرر التعقيد",
          "حذف الميزة",
          "شراء خادم",
        ],
        optionsEn: [
          "Always the complex one",
          "The simple clear one; no size justifies complexity",
          "Delete the feature",
          "Buy a server",
        ],
        answer: 1,
        explanationAr: "الكفاءة تُشترى عند حاجة حجم حقيقية.",
        explanationEn: "Efficiency is bought at real size need.",
      },
    ],
  },
  {
    slug: "debugging-systematically",
    titleAr:
      "التصحيح المنهجي: من العرَض إلى السبب الجذري (Systematic Debugging)",
    titleEn: "Systematic Debugging: From Symptom to Root Cause",
    summaryAr:
      "التصحيح (Debugging) ليس تخمينًا عشوائيًا بل منهج: إعادة إنتاج (Reproduce) موثوقة، وتضييق نطاق (Isolate) بالتنصيف، وفرضية قابلة للاختبار، وإصلاح سبب جذري (Root Cause) لا عرَض، واختبار منع تكرار. مهارة تنتقل من الشيفرة إلى أي نظام معطل.",
    summaryEn:
      "Debugging is not random guessing but method: reliable reproduction, isolation by halving, a testable hypothesis, fixing the root cause not the symptom, and a regression-prevention test. A skill transferring from code to any broken system.",
    duration: "90 دقيقة",
    source: "https://cs50.harvard.edu/x/",
    prerequisitesAr: [
      "تتبع يدوي وجدول قيم وحالات حدية.",
      "شروط مركبة وجدول حقيقة.",
    ],
    prerequisitesEn: [
      "Manual tracing, value tables, and edge cases.",
      "Compound conditions and truth tables.",
    ],
    objectivesAr: [
      "إعادة إنتاج عطل بخطوات ثابتة ومدخلات محددة.",
      "تضييق نطاق العطل بتنصيف الاحتمالات.",
      "صياغة فرضية واحدة قابلة للاختبار كل مرة.",
      "التمييز بين إصلاح عرَض وسبب جذري.",
      "كتابة اختبار يمنع عودة العطل نفسه.",
    ],
    objectivesEn: [
      "Reproduce a fault with fixed steps and defined inputs.",
      "Narrow fault scope by halving possibilities.",
      "Form one testable hypothesis at a time.",
      "Distinguish symptom fix from root-cause fix.",
      "Write a test preventing the same fault's return.",
    ],
    explanationAr: [
      "إعادة الإنتاج (Reproduce) أول خطوة: خطوات ثابتة ومدخلات محددة تُظهر العطل كل مرة. عطل لا يُعاد إنتاجه لا يُصلح بيقين؛ سجّل البيئة والبيانات والتوقيت حتى يصبح ظهوره منتظمًا.",
      "تضييق النطاق (Isolate) بتنصيف الاحتمالات: عطّل نصف النظام أو افحص منتصف خط الأنابيب، فإن ظهر العطل فهو في النصف الباقي. تنصيف متكرر يحوّل ألف احتمال إلى احتمال واحد بخطوات لوغاريتمية، كالبحث الثنائي تمامًا.",
      "فرضية واحدة قابلة للاختبار كل مرة: «الخصم يفشل لأن الشرط أكبر من لا فأكثر» تُختبر بقيمة 90 تمامًا. تغيير ثلاثة أشياء معًا ونجاح الإصلاح يتركك لا تعرف أيها كان السبب، فيعود العطل متنكرًا.",
      "إصلاح السبب الجذري (Root Cause) لا العرَض: إعادة تشغيل خادم يمتلئ قرصه تعالج عرضًا، وتنظيف سجلات بلا حد دوران يعالج سببًا. ثم اختبار منع تكرار (Regression Test) يحرس الإصلاح من عودة صامتة مستقبلًا.",
    ],
    explanationEn: [
      "Reproduction is step one: fixed steps and defined inputs showing the fault every time. A fault that cannot be reproduced cannot be certainly fixed; record environment, data, and timing until its appearance becomes regular.",
      "Isolation by halving possibilities: disable half the system or inspect the pipeline middle; if the fault appears, it lives in the remaining half. Repeated halving turns a thousand possibilities into one in logarithmic steps, exactly like binary search.",
      "One testable hypothesis at a time: the discount fails because the condition is greater-than not or-more, tested with exactly 90. Changing three things together and succeeding leaves you ignorant of the cause, so the fault returns disguised.",
      "Fix the root cause, not the symptom: restarting a server whose disk fills treats a symptom; rotating unbounded logs treats a cause. Then a regression test guards the fix against silent future return.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عطل حدي يُعاد إنتاجه بقيمة واحدة (Start here: an easy example first)",
          en: "Start here: an easy example first — a boundary fault reproduced with one value",
        },
        paragraphs: {
          ar: [
            "خصم متفوق يفشل عند معدل 90 تمامًا: إعادة إنتاج بقيمة حدية واحدة تكشف أن الشرط أكبر من فقط. المثال يطبع النتيجة الخاطئة ثم المصححة.",
            "شرح سطرًا سطرًا: (1) قيمة حدية مقصودة: 90 تمامًا تعيد إنتاج العطل. (2) الشرط الخاطئ أكبر من فقط يستبعد المستحق. (3) الشرط المصحح فأكثر يشمل الحد نفسه.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "An excellent discount fails at exactly 90: reproduction with one boundary value reveals the condition is greater-than only. The example prints the wrong result then the corrected one.",
            "Line by line: (1) Deliberate boundary value: exactly 90 reproduces the fault. (2) Wrong greater-than-only condition excludes the deserving. (3) Corrected or-more condition includes the boundary itself.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'average = 90\nprint("buggy eligible:", average > 90)\nprint("fixed eligible:", average >= 90)',
          explanation: {
            ar: "قيمة حدية واحدة كشفت سببًا جذريًا كاملًا.",
            en: "One boundary value revealed the whole root cause.",
          },
          expectedOutput: "buggy eligible: False\nfixed eligible: True",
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
          ar: "تنصيف خط أنابيب بيانات لعزل العطل (Halving a data pipeline to isolate a fault)",
          en: "Halving a data pipeline to isolate a fault",
        },
        paragraphs: {
          ar: [
            "تقرير مبيعات يخرج ناقصًا: افحص منتصف الخط، هل البيانات الخام كاملة؟ نعم. هل التجميع صحيح؟ لا. العطل في النصف الثاني. ثم نصّف التجميع نفسه: عدّ أم جمع؟ الجمع يفقد فئة واحدة. ثلاث فحوص عزلت عطلًا في نظام كبير.",
            "سجّل كل فرضية ونتيجتها أثناء العزل؛ ذاكرة مكتوبة تمنع إعادة فحص احتمالات مستبعدة وتحوّل التصحيح من حدس متوتر إلى منهج هادئ قابل للمشاركة.",
          ],
          en: [
            "A sales report comes out incomplete: check the pipeline middle, is raw data complete? Yes. Is aggregation correct? No. The fault is in the second half. Halve aggregation itself: counting or summing? Summing loses one category. Three checks isolated a fault in a large system.",
            "Record each hypothesis and its result during isolation; written memory prevents rechecking excluded possibilities and turns debugging from tense intuition into calm shareable method.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stages = ["raw data", "cleaning", "aggregation", "report"]\nchecks = ["complete", "complete", "loses one category", "incomplete"]\nfor stage, result in zip(stages, checks):\n    print(stage, "=>", result)\nprint("root cause stage: aggregation")',
          explanation: {
            ar: "فحص مراحل متسلسل يعزل مرحلة العطل.",
            en: "Sequential stage checking isolates the fault stage.",
          },
          expectedOutput:
            "raw data => complete\ncleaning => complete\naggregation => loses one category\nreport => incomplete\nroot cause stage: aggregation",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: غيّر شيئًا واحدًا كل مرة (Change one thing at a time)",
            en: "Note: change one thing at a time",
          },
          body: {
            ar: "إصلاح بثلاثة تغييرات متزامنة نجاح مجهول السبب؛ عزل المتغير شرط معرفة لا ترف منهجي.",
            en: "A fix with three simultaneous changes is success of unknown cause; variable isolation is a knowledge condition, not methodological luxury.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: منهج تصحيح من خمس خطوات (Decision guide)",
          en: "Decision guide: Five-step debugging method",
        },
        paragraphs: {
          ar: ["ترتيب ثابت يحوّل عطلًا مخيفًا إلى إجراء هادئ قابل للتكرار."],
          en: [
            "A fixed order turning a frightening fault into a calm repeatable procedure.",
          ],
        },
        table: {
          title: {
            ar: "منهج تصحيح من خمس خطوات",
            en: "Five-step debugging method",
          },
          headers: {
            ar: ["الخطوة", "الإجراء", "سؤال الحسم"],
            en: ["Step", "Action", "Deciding question"],
          },
          rows: [
            {
              cellsAr: [
                "إعادة إنتاج (Reproduce)",
                "خطوات ومدخلات ثابتة",
                "هل يظهر كل مرة؟",
              ],
              cellsEn: [
                "Reproduce",
                "Fixed steps and inputs",
                "Does it appear every time?",
              ],
            },
            {
              cellsAr: ["عزل (Isolate)", "تنصيف الاحتمالات", "في أي نصف يعيش؟"],
              cellsEn: [
                "Isolate",
                "Halve possibilities",
                "In which half does it live?",
              ],
            },
            {
              cellsAr: [
                "فرضية (Hypothesis)",
                "سبب واحد قابل للاختبار",
                "ما التجربة الحاسمة؟",
              ],
              cellsEn: [
                "Hypothesis",
                "One testable cause",
                "What is the deciding experiment?",
              ],
            },
            {
              cellsAr: [
                "إصلاح وحارس (Fix & Guard)",
                "سبب جذري واختبار منع تكرار",
                "هل يعود صامتًا؟",
              ],
              cellsEn: [
                "Fix and guard",
                "Root cause and regression test",
                "Can it return silently?",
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
          ar: "خطأ شائع: تغييرات متزامنة كثيرة",
          en: "Common mistake: many simultaneous changes",
        },
        body: {
          ar: "نجاح مجهول السبب يعيد العطل متنكرًا؛ متغير واحد كل تجربة.",
          en: "Success of unknown cause returns the fault disguised; one variable per experiment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: إصلاح عرَض متكرر",
          en: "Common mistake: repeatedly fixing a symptom",
        },
        body: {
          ar: "إعادة تشغيل دورية بلا سبب جذري دين متراكم؛ اسأل لماذا حتى تصل لآلية.",
          en: "Periodic restarts without root cause are accumulating debt; ask why until reaching a mechanism.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: إصلاح بلا اختبار حارس",
          en: "Common mistake: fix without a guard test",
        },
        body: {
          ar: "عطل أُصلح اليوم يعود غدًا بتعديل آخر؛ اختبار منع تكرار يحرسه.",
          en: "A fault fixed today returns tomorrow via another change; a regression test guards it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عزل عطل متوسط",
          en: "Exercise 1: isolate an average fault",
        },
        prompt: {
          ar: "متوسط درجات يخرج أقل من المتوقع. افحص مراحل: بيانات ومجموع وقسمة، وحدد مرحلة العطل بفرضية مختبرة.",
          en: "A grade average comes out lower than expected. Check stages: data, sum, division; locate the fault stage with a tested hypothesis.",
        },
        requirements: {
          ar: ["فحص مرحلي مطبوع.", "سبب جذري مسمى ومصلح."],
          en: ["Stage checks printed.", "Root cause named and fixed."],
        },
        hint: {
          ar: "قارن المقام بعدد العناصر الفعلي.",
          en: "Compare the denominator with actual item count.",
        },
        solution: {
          language: "python",
          code: 'grades = [80, 90, 100]\ntotal = sum(grades)\nprint("data:", grades)\nprint("sum:", total)\nprint("buggy average:", total / (len(grades) + 1))\nprint("fixed average:", total / len(grades))',
          explanation: {
            ar: "قسمة على عدد زائد واحد سبب جذري معزول ومصلح.",
            en: "Division by count-plus-one isolated as root cause and fixed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار منع تكرار",
          en: "Exercise 2: regression test",
        },
        prompt: {
          ar: "اكتب اختبارات صغيرة لقاعدة خصم متفوق: قيم 90 و89 وغير طالب، تطبع ناجح أو فاشل.",
          en: "Write small tests for the excellent discount rule: values 90, 89, and non-student, printing pass or fail.",
        },
        requirements: {
          ar: ["ثلاث حالات مختبرة آليًا.", "فشل أي حالة يظهر صراحة."],
          en: [
            "Three cases tested automatically.",
            "Any case failure shown explicitly.",
          ],
        },
        hint: {
          ar: "كل اختبار مدخلات ونتيجة متوقعة.",
          en: "Each test is inputs plus expected result.",
        },
        solution: {
          language: "python",
          code: 'def discount(is_student, average):\n    if is_student and average >= 90:\n        return 30\n    if is_student:\n        return 10\n    return 0\n\ntests = [((True, 90), 30), ((True, 89), 10), ((False, 99), 0)]\nfor (args, expected) in tests:\n    result = discount(*args)\n    print(args, "expected", expected, "got", result, "pass" if result == expected else "FAIL")',
          explanation: {
            ar: "حارس آلي يمنع عودة عطل الحد صامتًا.",
            en: "An automatic guard preventing silent boundary-fault return.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أعد إنتاج العطل قبل أي إصلاح.",
      "نصّف الاحتمالات لعزل موضع العطل.",
      "فرضية واحدة قابلة للاختبار كل مرة.",
      "أصلح السبب الجذري لا العرَض المتكرر.",
      "اختبار منع تكرار يحرس كل إصلاح.",
    ],
    takeawaysEn: [
      "Reproduce the fault before any fix.",
      "Halve possibilities to isolate fault location.",
      "One testable hypothesis at a time.",
      "Fix the root cause, not the recurring symptom.",
      "A regression test guards every fix.",
    ],
    glossary: [
      {
        term: "التصحيح (Debugging)",
        definition: {
          ar: "منهج عزل سبب عطل وإصلاحه بيقين.",
          en: "Method for isolating and certainly fixing a fault's cause.",
        },
      },
      {
        term: "إعادة الإنتاج (Reproduction)",
        definition: {
          ar: "إظهار العطل بخطوات ومدخلات ثابتة.",
          en: "Showing the fault with fixed steps and inputs.",
        },
      },
      {
        term: "العزل (Isolation)",
        definition: {
          ar: "تضييق نطاق العطل بتنصيف الاحتمالات.",
          en: "Narrowing fault scope by halving possibilities.",
        },
      },
      {
        term: "السبب الجذري (Root Cause)",
        definition: {
          ar: "الآلية الأصلية المنتجة للعطل لا عرضه.",
          en: "The original mechanism producing the fault, not its symptom.",
        },
      },
      {
        term: "اختبار منع التكرار (Regression Test)",
        definition: {
          ar: "اختبار يحرس إصلاحًا من عودة العطل.",
          en: "A test guarding a fix against fault return.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — تصحيح منهجي لا تخمين\nprint("reproduce -> isolate -> hypothesize -> fix root -> guard")',
    quiz: [
      {
        questionAr: "عطل يظهر أحيانًا ولا تعرف خطوات إظهاره. أول إجراء منهجي؟",
        questionEn:
          "A fault appears sometimes and you do not know steps to show it. First methodical action?",
        optionsAr: [
          "تغيير شيفرة عشوائيًا",
          "إعادة تشغيل كل شيء",
          "تجاهله حتى يكبر",
          "تسجيل البيئة والبيانات والتوقيت حتى إعادة إنتاج موثوقة",
        ],
        optionsEn: [
          "Change code randomly",
          "Restart everything",
          "Ignore it until it grows",
          "Record environment, data, and timing until reliable reproduction",
        ],
        answer: 3,
        explanationAr: "لا إصلاح يقيني بلا إعادة إنتاج.",
        explanationEn: "No certain fix without reproduction.",
      },
      {
        questionAr: "غيّرت ثلاثة إعدادات معًا فاختفى العطل. المشكلة المعرفية؟",
        questionEn:
          "You changed three settings together and the fault vanished. The knowledge problem?",
        optionsAr: [
          "لا تعرف أي تغيير كان السبب فيعود العطل متنكرًا",
          "الإصلاح أسرع من اللازم",
          "الإعدادات كثيرة",
          "لا مشكلة",
        ],
        optionsEn: [
          "You do not know which change was the cause, so the fault returns disguised",
          "Fix too fast",
          "Too many settings",
          "No problem",
        ],
        answer: 0,
        explanationAr: "متغير واحد كل تجربة شرط معرفة السبب.",
        explanationEn:
          "One variable per experiment is the cause-knowledge condition.",
      },
      {
        questionAr: "خادم يمتلئ قرصه كل أسبوع فيُعاد تشغيله. تصنيف الإجراء؟",
        questionEn:
          "A server disk fills weekly and is restarted. Classify the action?",
        optionsAr: [
          "إصلاح جذري كامل",
          "معالجة عرَض؛ السبب الجذري سجلات بلا دوران أو نمو غير مراقب",
          "اختبار منع تكرار",
          "عزل احتمالات",
        ],
        optionsEn: [
          "Complete root fix",
          "Symptom treatment; root cause is unrotated logs or unmonitored growth",
          "Regression test",
          "Possibility isolation",
        ],
        answer: 1,
        explanationAr: "تكرار العرَض إعلان سبب جذري لم يُعالج.",
        explanationEn: "Symptom recurrence declares an untreated root cause.",
      },
      {
        questionAr: "فائدة اختبار منع التكرار بعد إصلاح عطل حدي؟",
        questionEn:
          "Benefit of a regression test after fixing a boundary fault?",
        optionsAr: [
          "يسرّع الشيفرة",
          "يحذف الحاجة للفهم",
          "يكشف عودة العطل صامتًا عند أي تعديل مستقبلي",
          "يجمّل التقرير",
        ],
        optionsEn: [
          "Speeds the code",
          "Removes need to understand",
          "Reveals silent fault return at any future change",
          "Beautifies the report",
        ],
        answer: 2,
        explanationAr: "الحارس الآلي ذاكرة منهجية لا تنسى.",
        explanationEn:
          "The automatic guard is methodical memory that never forgets.",
      },
    ],
  },
];
