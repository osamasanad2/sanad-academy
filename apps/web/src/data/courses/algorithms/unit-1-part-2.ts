import type { CourseLesson } from "@/data/course-types";

export const algorithmsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "linear-search",
    titleAr: "البحث الخطي: افحص واحدًا واحدًا (Linear search)",
    titleEn: "Linear search: check one by one",
    summaryAr:
      "أبسط خوارزمية بحث (Search): مرّ على العناصر واحدًا واحدًا حتى تجد المطلوب أو تنتهي القائمة. ستتعلم إرجاع الموضع أو ‎-1‎ عند الغياب، والبحث عن كل التكرارات، ولماذا هذا O(n) ومتى يكون كافيًا تمامًا.",
    summaryEn:
      "The simplest search algorithm: pass over items one by one until you find the target or the list ends. You will learn returning the position or -1 when absent, finding all occurrences, why this is O(n), and when it is perfectly enough.",
    duration: "80 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدروس السابقة: خوارزمية وتتبّع وعدّ خطوات وBig-O.",
      "قائمة وحلقة وشرط ودالة في Python.",
    ],
    prerequisitesEn: [
      "Previous lessons: algorithms, tracing, counting steps, Big-O.",
      "Python lists, loops, conditions, and functions.",
    ],
    objectivesAr: [
      "شرح البحث الخطي بكلمات يومية وتتبّعه.",
      "إرجاع موضع العنصر أو ‎-1‎ عند غيابه.",
      "البحث عن كل مواضع قيمة مكررة.",
      "حساب أفضل وأسوأ حالة للبحث الخطي.",
      "الحكم متى يكفي البحث الخطي ومتى لا يكفي.",
    ],
    objectivesEn: [
      "Explain linear search in everyday words and trace it.",
      "Return an item's position or -1 when absent.",
      "Find all positions of a repeated value.",
      "Compute best and worst cases of linear search.",
      "Judge when linear search suffices and when it does not.",
    ],
    explanationAr: [
      "البحث (Search) سؤال يومي: أين مفاتيحي؟ هل هذا الاسم في القائمة؟ البحث الخطي (Linear Search) أبسط جواب: افحص العناصر واحدًا واحدًا بالترتيب، وتوقف عند أول تطابق، وإن انتهت القائمة دون تطابق فالعنصر غائب. لا يحتاج ترتيبًا مسبقًا ولا أي تجهيز، ويعمل على أي قائمة.",
      "الموضع يسمى الفهرس (Index) ويبدأ من صفر: أول عنصر فهرسه 0 وثانيه 1. عندما نجد الهدف نعيد فهرسه، وعند الغياب نعيد ‎-1‎ اتفاقًا شائعًا لأن ‎-1‎ ليس فهرسًا صالحًا في هذا الاتفاق، فيعرف المستدعي أن البحث فشل. توثيق هذا الاتفاق جزء من الخوارزمية.",
      "كلفة البحث الخطي: أفضل حالة خطوة واحدة إن كان الهدف أولًا، وأسوأ حالة n خطوة إن غاب أو كان أخيرًا، ومتوسط نحو n/2 عند وجوده. لذلك نقول إنه O(n). ذاكرته الإضافية O(1) لأنه يحتاج متغيرات قليلة فقط مهما كبرت القائمة.",
      "متى يكفي؟ قائمة صغيرة، أو بحث نادر، أو بيانات تتغير باستمرار فلا يستحق ترتيبها. متى لا يكفي؟ ملايين العناصر وبحث متكرر كل ثانية؛ عندها نرتّب ونستخدم البحث الثنائي في الدرس التالي، أو بنية تجزئة لاحقًا. اختيار الخوارزمية بحسب الحجم والتكرار، لا بحسب الحماس.",
    ],
    explanationEn: [
      "Search is an everyday question: where are my keys? Is this name in the list? Linear search is the simplest answer: examine items one by one in order, stop at the first match, and if the list ends without a match the item is absent. It needs no prior ordering or preparation and works on any list.",
      "The position is called the index and starts at zero: the first item has index 0, the second 1. When we find the target we return its index; when absent we return -1 by common convention, since -1 is not a valid index in this convention, so the caller knows the search failed. Documenting this convention is part of the algorithm.",
      "Linear search cost: best case one step if the target is first, worst case n steps if absent or last, average about n/2 when present. Hence we call it O(n). Its extra memory is O(1) because it needs only a few variables however large the list grows.",
      "When does it suffice? A small list, a rare search, or constantly changing data not worth ordering. When not? Millions of items searched every second; then we sort and use binary search in the next lesson, or a hash structure later. Algorithm choice follows size and frequency, not enthusiasm.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أين الاسم؟ (Start here: an easy example first)",
          en: "Start here: an easy example first — where is the name?",
        },
        paragraphs: {
          ar: [
            "قائمة أسماء غير مرتبة ونبحث عن «Noura». نفحص Sara فلا، Mohammed فلا، Ali فلا، Noura فنعم عند الفهرس 3. هذا هو البحث الخطي كله؛ الكود ترجمة حرفية لهذا الكلام.",
            'شرح سطرًا سطرًا: (1) names قائمة الأسماء. (2) target الاسم المطلوب. (3) for i, name in enumerate(names) تعني مرّ على كل اسم مع فهرسه i معًا؛ enumerate تعطينا الرقم والقيمة. (4) إن تطابق الاسم مع الهدف، (5) اطبع الموضع واكسر الحلقة بـbreak. جرّب target = "Omar" الغائب ولاحظ أن شيئًا لا يُطبع؛ سنعالج الغياب بعد قليل.',
          ],
          en: [
            "An unordered name list and we search for “Noura”. Check Sara, no; Mohammed, no; Ali, no; Noura, yes at index 3. That is all of linear search; the code is a literal translation of this speech.",
            'Line by line: (1) names is the name list. (2) target is the wanted name. (3) for i, name in enumerate(names) means pass over each name together with its index i; enumerate gives us number and value. (4) If the name matches the target, (5) print the position and break the loop. Try the absent target = "Omar" and notice nothing prints; we handle absence next.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'names = ["Sara", "Mohammed", "Ali", "Noura", "Layla"]\ntarget = "Noura"\nfor i, name in enumerate(names):\n    if name == target:\n        print(target, "found at index", i)\n        break',
          explanation: {
            ar: "بحث خطي عن اسم مع فهرسه باستخدام enumerate.",
            en: "Linear search for a name with its index using enumerate.",
          },
          expectedOutput: "Noura found at index 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: break توفر خطوات",
            en: "Tip: break saves steps",
          },
          body: {
            ar: "عند إيجاد الهدف توقف فورًا بـbreak أو return؛ فحص الباقي هدر إلا إن كنت تبحث عن كل التكرارات.",
            en: "When you find the target, stop immediately with break or return; examining the rest is waste unless you seek all occurrences.",
          },
        },
      },
      {
        title: {
          ar: "دالة بحث كاملة: موضع أو ‎-1‎ (A complete search function: position or -1)",
          en: "A complete search function: position or -1",
        },
        paragraphs: {
          ar: [
            "نغلّف البحث في دالة تعيد الفهرس عند الوجود و‎-1‎ عند الغياب، ونختبرها على موجود وغائب وفارغ وأول عنصر. لاحظ أن إعادة ‎-1‎ تأتي بعد انتهاء الحلقة كلها، لأننا لا نعرف الغياب إلا بعد فحص الجميع.",
            "ثابت الحلقة هنا: «الهدف ليس في العناصر التي فحصناها حتى الآن». عند انتهاء الحلقة فحصنا الكل، فالهدف غائب حقًا وإعادة ‎-1‎ صحيحة.",
          ],
          en: [
            "We wrap the search in a function returning the index when present and -1 when absent, testing it on present, absent, empty, and first item. Notice returning -1 comes after the whole loop ends, because we only know absence after examining everyone.",
            "The loop invariant here: “the target is not among items examined so far”. When the loop ends we examined all, so the target is truly absent and returning -1 is correct.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def linear_search(items, target):\n    for i, item in enumerate(items):\n        if item == target:\n            return i\n    return -1\n\nprint(linear_search([10, 20, 30], 20))\nprint(linear_search([10, 20, 30], 99))\nprint(linear_search([], 5))\nprint(linear_search([7, 8], 7))",
          explanation: {
            ar: "دالة بحث خطي باتفاق ‎-1‎ مختبرة على أربع حالات.",
            en: "A linear search function with the -1 convention tested on four cases.",
          },
          expectedOutput: "1\n-1\n-1\n0",
        },
        table: {
          title: {
            ar: "قرار: هل يكفي البحث الخطي؟ (Decision: does linear search suffice?)",
            en: "Decision: does linear search suffice?",
          },
          headers: {
            ar: ["الوضع", "الحكم", "لماذا"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة عشرات العناصر",
                "يكفي تمامًا",
                "خطوات قليلة وبساطة",
              ],
              cellsEn: [
                "A list of dozens",
                "Perfectly enough",
                "Few steps and simplicity",
              ],
            },
            {
              cellsAr: [
                "بحث نادر في بيانات متغيرة",
                "يكفي",
                "الترتيب أغلى من البحث",
              ],
              cellsEn: [
                "Rare search in changing data",
                "Enough",
                "Sorting costs more than searching",
              ],
            },
            {
              cellsAr: [
                "مليون عنصر وبحث كل ثانية",
                "لا يكفي",
                "مليون خطوة كل مرة",
              ],
              cellsEn: [
                "A million items, search every second",
                "Not enough",
                "A million steps each time",
              ],
            },
            {
              cellsAr: [
                "قائمة مرتبة أصلًا وكبيرة",
                "استخدم الثنائي",
                "استبعاد النصف كل خطوة",
              ],
              cellsEn: [
                "Already sorted and large",
                "Use binary search",
                "Discard half each step",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "البحث عن كل التكرارات (Finding all occurrences)",
          en: "Finding all occurrences",
        },
        paragraphs: {
          ar: [
            "أحيانًا لا يكفي أول تطابق: نريد كل مواضع درجة 90 مثلًا. عندها لا نكسر الحلقة، بل نجمع الفهارس في قائمة ونعيدها؛ قائمة فارغة تعني الغياب. الكلفة دائمًا n خطوة لأننا نفحص الكل حتمًا.",
            "لاحظ الفرق في الاتفاق: بحث الأول يعيد ‎-1‎ عند الغياب، وبحث الكل يعيد قائمة فارغة. وثّق اتفاقك دائمًا لمن يستخدم دالتك.",
          ],
          en: [
            "Sometimes the first match is not enough: we want every position of grade 90, for example. Then we do not break; we collect indexes in a list and return it; an empty list means absence. Cost is always n steps because we must examine all.",
            "Notice the convention difference: first-search returns -1 when absent, all-search returns an empty list. Always document your convention for whoever uses your function.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def find_all(items, target):\n    positions = []\n    for i, item in enumerate(items):\n        if item == target:\n            positions.append(i)\n    return positions\n\ngrades = [90, 70, 90, 85, 90]\nprint(find_all(grades, 90))\nprint(find_all(grades, 60))",
          explanation: {
            ar: "جمع كل مواضع قيمة مكررة دون توقف مبكر.",
            en: "Collecting all positions of a repeated value without early stopping.",
          },
          expectedOutput: "[0, 2, 4]\n[]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: in الجاهزة بحث خطي أيضًا",
            en: "Note: built-in in is also linear search",
          },
          body: {
            ar: "عبارة 90 in grades في Python تفحص واحدًا واحدًا خلف الكواليس؛ الأدوات الجاهزة لا تلغي كلفة الخوارزمية.",
            en: "The expression 90 in grades in Python examines one by one behind the scenes; built-in tools do not abolish algorithmic cost.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة ‎-1‎ داخل الحلقة مبكرًا",
          en: "Mistake: returning -1 inside the loop too early",
        },
        body: {
          ar: "الغياب لا يُعرف إلا بعد فحص الكل. إعادة ‎-1‎ عند أول عنصر غير مطابق تعني أنك بحثت في عنصر واحد فقط.",
          en: "Absence is known only after examining all. Returning -1 at the first non-match means you searched one item only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان أن الفهرس يبدأ من صفر",
          en: "Mistake: forgetting indexes start at zero",
        },
        body: {
          ar: "أول عنصر فهرسه 0 لا 1. عند عرض الموضع للمستخدم البشري قد تضيف 1 وتقول «العنصر رقم»، لكن الفهرس البرمجي يبدأ صفرًا.",
          en: "The first item's index is 0, not 1. For human display you may add 1 and say “item number”, but the programming index starts at zero.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: بحث خطي متكرر في بيانات ضخمة",
          en: "Mistake: repeated linear search in huge data",
        },
        body: {
          ar: "مليون خطوة مرة واحدة مقبولة، لكنها كل ثانية كارثة. الحجم × التكرار يقرر الحاجة لخوارزمية أسرع.",
          en: "A million steps once is acceptable; every second is a disaster. Size times frequency decides the need for a faster algorithm.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث عن منتج وسعره (Exercise: search a product and its price)",
          en: "Exercise: search a product and its price",
        },
        prompt: {
          ar: "قائمتان متوازيتان: أسماء منتجات وأسعارها بنفس الترتيب. اكتب دالة تعيد سعر منتج أو ‎-1‎ إن غاب، واختبرها على موجود وغائب.",
          en: "Two parallel lists: product names and prices in the same order. Write a function returning a product's price or -1 if absent, tested on present and absent.",
        },
        requirements: {
          ar: [
            "استخدم فهرس الاسم لقراءة السعر المقابل.",
            "اختباران بتوقع مكتوب.",
          ],
          en: [
            "Use the name's index to read the matching price.",
            "Two tests with written expectations.",
          ],
        },
        hint: {
          ar: "ابحث في الأسماء خطيًا، والفهرس الذي تجده هو مفتاح السعر.",
          en: "Search names linearly; the index you find is the key to the price.",
        },
        solution: {
          language: "python",
          code: 'products = ["pen", "book", "bag"]\nprices = [5, 40, 120]\n\ndef price_of(name):\n    for i, product in enumerate(products):\n        if product == name:\n            return prices[i]\n    return -1\n\nprint(price_of("book"))\nprint(price_of("phone"))',
          explanation: {
            ar: "فهرس الاسم يقرأ السعر المقابل: 40 ثم ‎-1‎ للغائب.",
            en: "The name's index reads the matching price: 40, then -1 for absent.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول درجة راسبة (Exercise: first failing grade)",
          en: "Exercise: first failing grade",
        },
        prompt: {
          ar: "اكتب دالة تعيد فهرس أول درجة أقل من 60 أو ‎-1‎ إن نجح الجميع، واختبرها على قائمة فيها رسوب وأخرى بلا رسوب.",
          en: "Write a function returning the index of the first grade below 60, or -1 if all passed, tested on a list with failure and one without.",
        },
        requirements: {
          ar: ["الشرط grade < 60.", "توقف عند أول رسوب."],
          en: ["Condition grade < 60.", "Stop at the first failure."],
        },
        hint: {
          ar: "نفس هيكل البحث الخطي لكن الشرط مقارنة لا مساواة.",
          en: "The same linear-search skeleton, but the condition is a comparison, not equality.",
        },
        solution: {
          language: "python",
          code: "def first_failing(grades):\n    for i, grade in enumerate(grades):\n        if grade < 60:\n            return i\n    return -1\n\nprint(first_failing([80, 55, 90]))\nprint(first_failing([80, 75, 90]))",
          explanation: {
            ar: "أول رسوب عند الفهرس 1، ولا رسوب يعيد ‎-1‎.",
            en: "First failure at index 1; no failure returns -1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البحث الخطي فحص واحدًا واحدًا حتى التطابق أو النهاية.",
      "الفهرس يبدأ من صفر، والغياب اتفاقه ‎-1‎ أو قائمة فارغة.",
      "أفضل حالة خطوة وأسوأها n، فالنمو O(n).",
      "لا يحتاج ترتيبًا ويعمل على أي قائمة.",
      "يكفي للصغير والنادر، ولا يكفي للضخم المتكرر.",
    ],
    takeawaysEn: [
      "Linear search examines one by one until match or end.",
      "Indexes start at zero; absence convention is -1 or empty list.",
      "Best case one step, worst n, so growth is O(n).",
      "It needs no ordering and works on any list.",
      "Enough for small and rare; not for huge and frequent.",
    ],
    glossary: [
      {
        term: "بحث خطي (Linear search)",
        definition: {
          ar: "بحث خطي: فحص العناصر واحدًا واحدًا بالترتيب.",
          en: "Examining items one by one in order.",
        },
      },
      {
        term: "فهرس (Index)",
        definition: {
          ar: "فهرس: موضع العنصر بدءًا من صفر.",
          en: "An item's position starting from zero.",
        },
      },
      {
        term: "هدف (Target)",
        definition: {
          ar: "هدف: القيمة التي نبحث عنها.",
          en: "The value we are searching for.",
        },
      },
      {
        term: "تكرار (Occurrence)",
        definition: {
          ar: "تكرار: كل موضع تظهر فيه القيمة.",
          en: "Each position where the value appears.",
        },
      },
      {
        term: "اتفاق (Convention)",
        definition: {
          ar: "اتفاق: معنى متفق عليه لقيمة مثل ‎-1‎.",
          en: "An agreed meaning for a value like -1.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: بحث خطي\n# Sanad Academy — Algorithms: linear search\ndef linear_search(items, target):\n    for i, item in enumerate(items):\n        if item == target:\n            return i\n    return -1\n\nnames = ["Sara", "Mohammed", "Ali", "Noura"]\nprint(linear_search(names, "Ali"))\nprint(linear_search(names, "Omar"))',
    quiz: [
      {
        questionAr: "بحث خطي عن هدف غائب في قائمة 200 عنصر. كم فحصًا؟",
        questionEn:
          "Linear search for an absent target in a 200-item list. How many examinations?",
        optionsAr: ["200 فحص", "فحص واحد", "100 فحص", "8 فحوص"],
        optionsEn: [
          "200 examinations",
          "One examination",
          "100 examinations",
          "8 examinations",
        ],
        answer: 0,
        explanationAr: "الغياب يعني فحص الكل: أسوأ حالة n.",
        explanationEn: "Absence means examining all: worst case n.",
      },
      {
        questionAr: "دالة بحث تعيد ‎-1‎ عند أول عنصر غير مطابق. ما الخطأ؟",
        questionEn:
          "A search function returns -1 at the first non-matching item. What is the bug?",
        optionsAr: [
          "‎-1‎ رقم سالب",
          "تعلن الغياب قبل فحص بقية العناصر",
          "الحلقة طويلة",
          "الفهرس يبدأ من صفر",
        ],
        optionsEn: [
          "-1 is negative",
          "It declares absence before examining the rest",
          "The loop is long",
          "Indexes start at zero",
        ],
        answer: 1,
        explanationAr: "الغياب يُعرف فقط بعد فحص الجميع؛ ‎-1‎ تأتي بعد الحلقة.",
        explanationEn:
          "Absence is known only after examining everyone; -1 comes after the loop.",
      },
      {
        questionAr: "متى يكون البحث الخطي اختيارًا ممتازًا؟",
        questionEn: "When is linear search an excellent choice?",
        optionsAr: [
          "مليون عنصر يُبحث كل ثانية",
          "قائمة مرتبة ضخمة ثابتة",
          "قائمة صغيرة أو بحث نادر في بيانات متغيرة",
          "دائمًا بلا استثناء",
        ],
        optionsEn: [
          "A million items searched every second",
          "A huge fixed sorted list",
          "A small list or rare search in changing data",
          "Always without exception",
        ],
        answer: 2,
        explanationAr:
          "بساطته وعدم حاجته لترتيب يتفوقان عندما يكون الحجم أو التكرار صغيرًا.",
        explanationEn:
          "Its simplicity and no ordering requirement win when size or frequency is small.",
      },
      {
        questionAr: "بحث عن كل مواضع قيمة مكررة: لماذا لا نستخدم break؟",
        questionEn: "Finding all positions of a repeated value: why no break?",
        optionsAr: [
          "break ممنوعة في Python",
          "القائمة قصيرة",
          "الفهرس يتغير",
          "لأن تكرارات لاحقة قد توجد بعد أول تطابق",
        ],
        optionsEn: [
          "break is forbidden in Python",
          "The list is short",
          "The index changes",
          "Because later occurrences may exist after the first match",
        ],
        answer: 3,
        explanationAr: "بحث الكل يجب أن يفحص كل العناصر حتمًا، فكلفته دائمًا n.",
        explanationEn:
          "All-search must examine every item, so its cost is always n.",
      },
    ],
  },
  {
    slug: "binary-search",
    titleAr: "البحث الثنائي: استبعد النصف كل مرة (Binary search)",
    titleEn: "Binary search: discard half every time",
    summaryAr:
      "في قائمة مرتبة (Sorted) لا حاجة لفحص كل عنصر: افحص المنتصف واستبعد نصفًا كاملًا كل خطوة. ستتعلم حدود lo وhi وثابت «الهدف داخل النطاق إن وُجد»، ولماذا هذا O(log n) يبحث في مليون عنصر بنحو 20 خطوة.",
    summaryEn:
      "In a sorted list there is no need to examine every item: check the middle and discard a whole half each step. You will learn the lo and hi bounds, the invariant “the target is inside the range if it exists”, and why O(log n) searches a million items in about 20 steps.",
    duration: "95 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدرس السابق: البحث الخطي وكلفته O(n).",
      "فكرة التنصيف من درس عدّ الخطوات.",
    ],
    prerequisitesEn: [
      "Previous lesson: linear search and its O(n) cost.",
      "The halving idea from the counting-steps lesson.",
    ],
    objectivesAr: [
      "شرح شرط الترتيب المسبق للبحث الثنائي.",
      "تتبّع lo وhi وmid على مثال صغير.",
      "صياغة ثابت النطاق واستخدامه لتصحيح الأخطاء.",
      "حساب خطوات البحث الثنائي عند أحجام كبيرة.",
      "استخدام bisect الجاهزة في Python بوعي.",
    ],
    objectivesEn: [
      "Explain the sorted precondition of binary search.",
      "Trace lo, hi, and mid on a small example.",
      "State the range invariant and use it to fix bugs.",
      "Compute binary-search steps at large sizes.",
      "Use Python's built-in bisect knowingly.",
    ],
    explanationAr: [
      "البحث الثنائي (Binary Search) يشترط قائمة مرتبة (Sorted) تصاعديًا أو تنازليًا. افحص العنصر الأوسط: إن كان الهدف أكبر منه، فالهدف في النصف الأيمن حتمًا لأن كل الأيسر أصغر؛ وإن كان أصغر، ففي النصف الأيسر. كل خطوة تستبعد نصف المرشحين، فتتقلص المسألة بسرعة مذهلة.",
      "نمثّل النطاق المتبقي بحدّين: lo أول فهرس مرشح وhi آخر فهرس مرشح، والمنتصف mid = (lo + hi) // 2. ثابت الحلقة: «إن وُجد الهدف فهو بين lo وhi». كل خطوة تضيّق النطاق مع الحفاظ على الثابت، وعندما يصبح lo أكبر من hi فرغ النطاق فالهدف غائب.",
      "الكلفة O(log n): مليون عنصر يحتاج نحو 20 خطوة، ومليار نحو 30. قارن بالبحث الخطي مليون خطوة. لكن الترتيب نفسه له كلفة تدفع مرة واحدة؛ يربح البحث الثنائي عندما نبحث مرات كثيرة في بيانات ثابتة نسبيًا، وهو مقايضة كلاسيكية: ادفع مقدمًا لتوفّر متكررًا.",
      "أخطاء هذا البحث مشهورة باسم أخطاء الواحد (Off-by-One): حدود خاطئة، أو mid لا يتقدم فيدور للأبد. علاجها الثابت والتتبّع على قائمة صغيرة وحالات حدّية: فارغة، عنصر واحد، هدف في الطرفين، هدف غائب بين قيمتين.",
    ],
    explanationEn: [
      "Binary search requires a sorted list, ascending or descending. Examine the middle item: if the target is larger, it must be in the right half because everything left is smaller; if smaller, in the left half. Each step discards half the candidates, shrinking the problem astonishingly fast.",
      "We represent the remaining range with two bounds: lo, the first candidate index, and hi, the last, with mid = (lo + hi) // 2. The loop invariant: “if the target exists, it is between lo and hi”. Each step narrows the range preserving the invariant, and when lo exceeds hi the range is empty and the target is absent.",
      "Cost is O(log n): a million items need about 20 steps, a billion about 30. Compare linear search's million steps. But sorting itself has a one-time cost; binary search wins when we search many times in relatively fixed data, a classic trade-off: pay upfront to save repeatedly.",
      "This search's bugs are famously off-by-one errors: wrong bounds, or mid not advancing so it loops forever. The cure is the invariant, tracing on a small list, and edge cases: empty, single item, target at both ends, target absent between two values.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دفتر الهاتف (Start here: an easy example first)",
          en: "Start here: an easy example first — the phone book",
        },
        paragraphs: {
          ar: [
            "أعداد مرتبة من 10 إلى 70 ونبحث عن 50. المنتصف 40 أصغر من 50 فنستبعد النصف الأيسر كله. المنتصف الجديد 60 أكبر فنستبعد الأيمن. يبقى 50 فنجده. ثلاث خطوات بدل فحص خمسة عناصر خطيًا حتى الوصول.",
            "شرح سطرًا سطرًا: (1) numbers قائمة مرتبة، والترتيب شرط لا زخرفة. (2) lo يبدأ 0 وhi يبدأ آخر فهرس len-1. (3) while lo <= hi تعني ما دام النطاق غير فارغ. (4) mid منتصف النطاق بقسمة صحيحة. (5) إن كان الأوسط هو الهدف اطبع وتوقف. (6) إن كان الأوسط أصغر، حرّك lo بعد المنتصف. (7) وإلا حرّك hi قبل المنتصف. لاحظ +1 و-1: المنتصف نفسه فُحص واستُبعد.",
          ],
          en: [
            "Sorted numbers from 10 to 70, searching for 50. The middle 40 is smaller than 50, so discard the whole left half. The new middle 60 is larger, discard the right. 50 remains and we find it. Three steps instead of examining five items linearly to reach it.",
            "Line by line: (1) numbers is a sorted list; sortedness is a requirement, not decoration. (2) lo starts 0 and hi starts at the last index len-1. (3) while lo <= hi means while the range is non-empty. (4) mid is the range middle by integer division. (5) If the middle is the target, print and stop. (6) If the middle is smaller, move lo past the middle. (7) Otherwise move hi before the middle. Notice +1 and -1: the middle itself was examined and discarded.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [10, 20, 30, 40, 50, 60, 70]\ntarget = 50\nlo, hi = 0, len(numbers) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if numbers[mid] == target:\n        print("found", target, "at index", mid)\n        break\n    elif numbers[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
          explanation: {
            ar: "بحث ثنائي يستبعد نصفًا كل خطوة في قائمة مرتبة.",
            en: "Binary search discarding half each step in a sorted list.",
          },
          expectedOutput: "found 50 at index 4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بلا ترتيب لا بحث ثنائي",
            en: "Warning: no sorting, no binary search",
          },
          body: {
            ar: "على قائمة غير مرتبة قد يستبعد البحث الثنائي النصف الذي فيه الهدف ويعلن الغياب كذبًا. تحقق من الترتيب أو رتّب أولًا.",
            en: "On an unsorted list binary search may discard the half containing the target and falsely declare absence. Verify sortedness or sort first.",
          },
        },
      },
      {
        title: {
          ar: "دالة كاملة مختبرة عند الحدود (A complete function tested at the boundaries)",
          en: "A complete function tested at the boundaries",
        },
        paragraphs: {
          ar: [
            "نغلّف البحث في دالة تعيد الفهرس أو ‎-1‎، ونختبر: موجودًا في الطرفين، غائبًا بين قيمتين، قائمة فارغة، عنصرًا واحدًا موجودًا وغائبًا. هذه الحالات تكشف أخطاء الواحد كلها تقريبًا.",
            "تتبّع الغائب 35 في [10,20,30,40,50]: mid=30 أصغر فيصبح lo=3، mid=40 أكبر فيصبح hi=2، الآن lo>hi فالنطاق فارغ ونعيد ‎-1‎. الثابت حُفظ طوال الوقت.",
          ],
          en: [
            "We wrap the search in a function returning the index or -1, testing: present at both ends, absent between two values, empty list, single item present and absent. These cases expose nearly all off-by-one bugs.",
            "Trace absent 35 in [10,20,30,40,50]: mid=30 is smaller so lo=3; mid=40 is larger so hi=2; now lo>hi, range empty, return -1. The invariant held throughout.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def binary_search(items, target):\n    lo, hi = 0, len(items) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([10, 20, 30, 40, 50], 10))\nprint(binary_search([10, 20, 30, 40, 50], 50))\nprint(binary_search([10, 20, 30, 40, 50], 35))\nprint(binary_search([], 5))\nprint(binary_search([7], 7), binary_search([7], 8))",
          explanation: {
            ar: "بحث ثنائي كامل مختبر على الحدود والغياب والفراغ.",
            en: "Complete binary search tested on boundaries, absence, and empty.",
          },
          expectedOutput: "0\n4\n-1\n-1\n0 -1",
        },
        table: {
          title: {
            ar: "قرار: خطي أم ثنائي؟ (Decision: linear or binary?)",
            en: "Decision: linear or binary?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قائمة غير مرتبة صغيرة", "خطي", "لا كلفة ترتيب"],
              cellsEn: ["Small unsorted list", "Linear", "No sorting cost"],
            },
            {
              cellsAr: ["مرتبة كبيرة وبحث متكرر", "ثنائي", "20 خطوة بدل مليون"],
              cellsEn: [
                "Large sorted, repeated search",
                "Binary",
                "20 steps instead of a million",
              ],
            },
            {
              cellsAr: [
                "بيانات تتغير كل لحظة",
                "خطي أو تجزئة",
                "إعادة الترتيب مكلفة",
              ],
              cellsEn: [
                "Data changing every moment",
                "Linear or hashing",
                "Re-sorting is costly",
              ],
            },
            {
              cellsAr: [
                "بحث واحد في قائمة غير مرتبة",
                "خطي",
                "الترتيب أغلى من بحث واحد",
              ],
              cellsEn: [
                "One search in unsorted list",
                "Linear",
                "Sorting costs more than one search",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "bisect الجاهزة وأول موضع للإدراج (Built-in bisect and insertion point)",
          en: "Built-in bisect and the insertion point",
        },
        paragraphs: {
          ar: [
            "مكتبة Python القياسية فيها bisect: دالة بحث ثنائي جاهزة مختبرة. bisect_left تعيد أول موضع يمكن إدراج القيمة فيه مع الحفاظ على الترتيب، وهو فهرسها إن وُجدت أو موضعها الصحيح إن غابت. استخدام الجاهز المختبر عادة المحترفين، بعد فهم الفكرة يدويًا كما فعلنا.",
            "في الكود نتحقق من الوجود بمقارنة العنصر عند الموضع المعاد، مع فحص أن الموضع داخل القائمة أولًا. هذا نمط شائع: bisect تجد الموضع، وأنت تقرر معنى الوجود.",
          ],
          en: [
            "Python's standard library has bisect: a ready tested binary search. bisect_left returns the first position where the value could be inserted keeping order, which is its index if present or its correct place if absent. Using tested built-ins is a professional habit, after understanding the idea by hand as we did.",
            "In the code we check presence by comparing the item at the returned position, first verifying the position is inside the list. A common pattern: bisect finds the position, you decide what presence means.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from bisect import bisect_left\n\nnumbers = [10, 20, 30, 40, 50]\nfor target in [30, 35, 60]:\n    pos = bisect_left(numbers, target)\n    found = pos < len(numbers) and numbers[pos] == target\n    print(target, "insert at", pos, "found:", found)',
          explanation: {
            ar: "bisect_left تجد موضع الإدراج ونقرر الوجود بالمقارنة.",
            en: "bisect_left finds the insertion point; we decide presence by comparison.",
          },
          expectedOutput:
            "30 insert at 2 found: True\n35 insert at 3 found: False\n60 insert at 5 found: False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افهم يدويًا ثم استخدم الجاهز",
            en: "Tip: understand by hand, then use the built-in",
          },
          body: {
            ar: "كتابة البحث الثنائي بنفسك مرة واحدة تعلّمك الثابت والحدود؛ بعدها استخدم bisect المختبرة في عملك الحقيقي.",
            en: "Writing binary search yourself once teaches the invariant and bounds; afterwards use tested bisect in real work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث ثنائي في قائمة غير مرتبة",
          en: "Mistake: binary search in an unsorted list",
        },
        body: {
          ar: "الاستبعاد يعتمد كليًا على الترتيب. بلا ترتيب قد يُستبعد الهدف ويُعلن غائبًا وهو موجود.",
          en: "Discarding depends entirely on sortedness. Without it the target may be discarded and declared absent while present.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: lo = mid بدل mid + 1",
          en: "Mistake: lo = mid instead of mid + 1",
        },
        body: {
          ar: "المنتصف فُحص واستُبعد؛ إبقاؤه قد يجمّد النطاق ويدور للأبد عندما يبقى عنصر واحد. دائمًا تجاوز المنتصف.",
          en: "The middle was examined and discarded; keeping it may freeze the range and loop forever with one item left. Always move past the middle.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ترتيب القائمة لبحث واحد فقط",
          en: "Mistake: sorting the list for a single search",
        },
        body: {
          ar: "الترتيب أغلى من بحث خطي واحد. يربح الثنائي عند تكرار البحث في بيانات مستقرة.",
          en: "Sorting costs more than one linear search. Binary wins when searching repeatedly in stable data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث ثنائي بعدّ الخطوات (Exercise: binary search counting steps)",
          en: "Exercise: binary search counting steps",
        },
        prompt: {
          ar: "عدّل دالة البحث الثنائي لتطبع عدد الخطوات، واختبرها على قائمة من 1000 عدد مرتب تبحث عن آخر عنصر وعن قيمة غائبة.",
          en: "Modify binary search to print its step count, testing on a sorted 1000-number list searching for the last item and an absent value.",
        },
        requirements: {
          ar: ["عدّاد يزيد كل دورة.", "توقّع: نحو 10 خطوات كحد أقصى."],
          en: [
            "Counter increasing each round.",
            "Expectation: about 10 steps at most.",
          ],
        },
        hint: {
          ar: "list(range(1000)) تصنع أعدادًا مرتبة من 0 إلى 999.",
          en: "list(range(1000)) makes sorted numbers from 0 to 999.",
        },
        solution: {
          language: "python",
          code: "def binary_search_steps(items, target):\n    lo, hi = 0, len(items) - 1\n    steps = 0\n    while lo <= hi:\n        steps = steps + 1\n        mid = (lo + hi) // 2\n        if items[mid] == target:\n            return mid, steps\n        elif items[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1, steps\n\nnumbers = list(range(1000))\nprint(binary_search_steps(numbers, 999))\nprint(binary_search_steps(numbers, 1001))",
          explanation: {
            ar: "ألف عنصر في نحو 10 خطوات: قوة التنصيف.",
            en: "A thousand items in about 10 steps: the power of halving.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول تكرار بـbisect (Exercise: first occurrence with bisect)",
          en: "Exercise: first occurrence with bisect",
        },
        prompt: {
          ar: "في قائمة مرتبة فيها تكرارات، استخدم bisect_left لإيجاد فهرس أول ظهور لقيمة، واختبر قيمة مكررة وغائبة.",
          en: "In a sorted list with duplicates, use bisect_left to find a value's first occurrence index, testing a duplicated and an absent value.",
        },
        requirements: {
          ar: ["تحقق من الوجود قبل إعلان الفهرس.", "أعد ‎-1‎ عند الغياب."],
          en: [
            "Verify presence before declaring the index.",
            "Return -1 when absent.",
          ],
        },
        hint: {
          ar: "bisect_left تعيد أول موضع ممكن، وهو أول تكرار إن وُجد.",
          en: "bisect_left returns the first possible position, which is the first occurrence if present.",
        },
        solution: {
          language: "python",
          code: "from bisect import bisect_left\n\ndef first_index(items, target):\n    pos = bisect_left(items, target)\n    if pos < len(items) and items[pos] == target:\n        return pos\n    return -1\n\ngrades = [60, 70, 70, 70, 90]\nprint(first_index(grades, 70))\nprint(first_index(grades, 80))",
          explanation: {
            ar: "أول 70 عند الفهرس 1، والغائبة 80 تعيد ‎-1‎.",
            en: "First 70 at index 1; absent 80 returns -1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البحث الثنائي يشترط قائمة مرتبة ويستبعد النصف كل خطوة.",
      "الثابت: الهدف بين lo وhi إن وُجد.",
      "الكلفة O(log n): مليون عنصر بنحو 20 خطوة.",
      "تجاوز المنتصف دائمًا بـ+1 و-1 ضد الدوران.",
      "افهم يدويًا ثم استخدم bisect المختبرة.",
    ],
    takeawaysEn: [
      "Binary search requires a sorted list and discards half each step.",
      "Invariant: the target is between lo and hi if it exists.",
      "Cost O(log n): a million items in about 20 steps.",
      "Always move past the middle with +1 and -1 against looping.",
      "Understand by hand, then use tested bisect.",
    ],
    glossary: [
      {
        term: "بحث ثنائي (Binary search)",
        definition: {
          ar: "بحث ثنائي: استبعاد نصف المرشحين كل خطوة في قائمة مرتبة.",
          en: "Discarding half the candidates each step in a sorted list.",
        },
      },
      {
        term: "مرتبة (Sorted)",
        definition: {
          ar: "مرتبة: عناصر بترتيب تصاعدي أو تنازلي معروف.",
          en: "Items in known ascending or descending order.",
        },
      },
      {
        term: "حدّان lo وhi (Bounds)",
        definition: {
          ar: "حدّان: أول وآخر فهرس مرشح في النطاق المتبقي.",
          en: "First and last candidate indexes of the remaining range.",
        },
      },
      {
        term: "خطأ الواحد (Off-by-one)",
        definition: {
          ar: "خطأ الواحد: حدّ خاطئ بمقدار واحد يفسد النتيجة.",
          en: "A bound wrong by one that corrupts the result.",
        },
      },
      {
        term: "موضع إدراج (Insertion point)",
        definition: {
          ar: "موضع إدراج: مكان القيمة الصحيح في الترتيب.",
          en: "The value's correct place in the order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — خوارزميات: بحث ثنائي\n# Sanad Academy — Algorithms: binary search\ndef binary_search(items, target):\n    lo, hi = 0, len(items) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nnumbers = [10, 20, 30, 40, 50, 60, 70]\nprint(binary_search(numbers, 50))\nprint(binary_search(numbers, 35))",
    quiz: [
      {
        questionAr:
          "بحث ثنائي في قائمة مرتبة من مليون عنصر: أقصى خطوات تقريبًا؟",
        questionEn:
          "Binary search in a sorted million-item list: maximum steps approximately?",
        optionsAr: ["نحو 20 خطوة", "مليون خطوة", "نحو 1000 خطوة", "خطوة واحدة"],
        optionsEn: [
          "About 20 steps",
          "A million steps",
          "About 1000 steps",
          "One step",
        ],
        answer: 0,
        explanationAr: "كل خطوة تنصّف؛ من مليون إلى واحد نحو 20 تنصيفًا.",
        explanationEn:
          "Each step halves; from a million to one is about 20 halvings.",
      },
      {
        questionAr:
          "قائمة غير مرتبة والبحث الثنائي أعلن غياب قيمة موجودة. السبب؟",
        questionEn:
          "An unsorted list and binary search declared a present value absent. Why?",
        optionsAr: [
          "القائمة طويلة",
          "استبعد النصف الذي فيه الهدف لأن الترتيب شرط الاستبعاد",
          "الهدف مكرر",
          "الفهرس يبدأ من صفر",
        ],
        optionsEn: [
          "The list is long",
          "It discarded the half containing the target because sortedness is the discarding condition",
          "The target is duplicated",
          "Indexes start at zero",
        ],
        answer: 1,
        explanationAr: "بلا ترتيب لا ضمان أن الهدف في النصف المُبقى.",
        explanationEn:
          "Without sortedness there is no guarantee the target is in the kept half.",
      },
      {
        questionAr: "في بحث ثنائي كتبت lo = mid بدل mid + 1. الخطر؟",
        questionEn:
          "In binary search you wrote lo = mid instead of mid + 1. The danger?",
        optionsAr: [
          "نتيجة أسرع",
          "ذاكرة أكبر",
          "قد لا يتقلص النطاق ويدور للأبد",
          "فهرس سالب",
        ],
        optionsEn: [
          "Faster result",
          "More memory",
          "The range may not shrink and loop forever",
          "Negative index",
        ],
        answer: 2,
        explanationAr:
          "المنتصف فُحص ويجب تجاوزه وإلا تجمّد النطاق عند عنصر واحد.",
        explanationEn:
          "The middle was examined and must be passed, else the range freezes at one item.",
      },
      {
        questionAr: "بحث واحد فقط في قائمة غير مرتبة من مليون عنصر. الأفضل؟",
        questionEn:
          "A single search in an unsorted million-item list. Best choice?",
        optionsAr: [
          "ترتيب ثم بحث ثنائي دائمًا",
          "بحث ثنائي دون ترتيب",
          "حذف نصف القائمة",
          "بحث خطي، لأن الترتيب أغلى من بحث واحد",
        ],
        optionsEn: [
          "Always sort then binary search",
          "Binary search without sorting",
          "Delete half the list",
          "Linear search, because sorting costs more than one search",
        ],
        answer: 3,
        explanationAr: "مقايضة الدفع مقدمًا تربح عند تكرار البحث فقط.",
        explanationEn:
          "The pay-upfront trade-off wins only when searching repeatedly.",
      },
    ],
  },
  {
    slug: "simple-sorts",
    titleAr: "الفرز البسيط: فقاعي واختيار وإدراج (Simple sorts)",
    titleEn: "Simple sorts: bubble, selection, and insertion",
    summaryAr:
      "الفرز (Sorting) ترتيب العناصر تصاعديًا أو تنازليًا، وهو تجهيز يجعل البحث والتحليل أسرع. ستتعلم ثلاث خوارزميات فرز بسيطة بتتبّع يدوي: الفقاعي والاختيار والإدراج، وكلفتها O(n²)، ومتى تتفوق البساطة رغم البطء النظري.",
    summaryEn:
      "Sorting arranges items in ascending or descending order, preparation that makes searching and analysis faster. You will learn three simple sorting algorithms with hand tracing: bubble, selection, and insertion, their O(n²) cost, and when simplicity wins despite theoretical slowness.",
    duration: "100 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدروس السابقة: بحث خطي وثنائي وعدّ خطوات.",
      "مبادلة قيمتين وحلقة داخل حلقة.",
    ],
    prerequisitesEn: [
      "Previous lessons: linear and binary search, counting steps.",
      "Swapping two values and a loop inside a loop.",
    ],
    objectivesAr: [
      "شرح الفرز ولماذا نرتّب البيانات أصلًا.",
      "تتبّع الفرز الفقاعي والاختيار والإدراج يدويًا.",
      "شرح لماذا كلفة الثلاثة O(n²) في أسوأ حالة.",
      "التمييز بين الاستقرار وعدم الاستقرار في الفرز.",
      "اختيار فرز بسيط مناسب لقائمة صغيرة أو شبه مرتبة.",
    ],
    objectivesEn: [
      "Explain sorting and why we order data at all.",
      "Hand-trace bubble, selection, and insertion sorts.",
      "Explain why all three cost O(n²) in the worst case.",
      "Distinguish stable from unstable sorting.",
      "Choose a simple sort for a small or nearly sorted list.",
    ],
    explanationAr: [
      "الفرز (Sorting) إعادة ترتيب العناصر بترتيب معروف، غالبًا تصاعديًا من الأصغر للأكبر. لماذا؟ لأن البيانات المرتبة تفتح أبوابًا: بحث ثنائي سريع، أكبر وأصغر فورًا من الطرفين، كشف التكرارات المتجاورة، ودمج القوائم. الفرز استثمار يسهّل كل عملية بعده.",
      "الفرز الفقاعي (Bubble Sort) يقارن كل جارين ويبادلهما إن كانا بترتيب خاطئ، فيطفو الأكبر لنهاية القائمة كفقاعة في كل مرور. فرز الاختيار (Selection Sort) يجد أصغر عنصر متبقٍّ ويضعه في موضعه التالي. فرز الإدراج (Insertion Sort) يأخذ كل عنصر ويدرجه في مكانه الصحيح بين ما رتّبناه قبله، كما ترتّب أوراق لعب في يدك.",
      "الثلاثة كلفتها O(n²) في أسوأ حالة لأنها تقارن أزواجًا كثيرة: مرور n مرة على n عنصرًا تقريبًا. عند 100 عنصر نحو 10 آلاف مقارنة مقبولة، وعند مليون نحو تريليون مرفوضة. في الدرسين التاليين فرز أسرع O(n log n) للبيانات الكبيرة.",
      "الاستقرار (Stability) أن يحتفظ العنصران المتساويان بترتيبهما الأصلي بعد الفرز، مهم عند فرز طلاب بالاسم ثم بالدرجة. الفقاعي والإدراج مستقران بصيغتهما المعتادة، والاختيار غير مستقر غالبًا. والإدراج يتألق على قائمة شبه مرتبة: عمله يقترب من O(n) لأن كل عنصر قريب من مكانه.",
    ],
    explanationEn: [
      "Sorting rearranges items in a known order, usually ascending from smallest to largest. Why? Because ordered data opens doors: fast binary search, largest and smallest instantly from the ends, spotting adjacent duplicates, merging lists. Sorting is an investment easing every operation after it.",
      "Bubble sort compares each pair of neighbors and swaps them if out of order, so the largest floats to the end like a bubble each pass. Selection sort finds the smallest remaining item and places it next. Insertion sort takes each item and inserts it into its correct place among those already sorted, as you arrange playing cards in your hand.",
      "All three cost O(n²) in the worst case because they compare many pairs: roughly n passes over n items. At 100 items about ten thousand comparisons is fine; at a million about a trillion is not. The next two lessons bring faster O(n log n) sorting for big data.",
      "Stability means equal items keep their original relative order after sorting, important when sorting students by name then by grade. Bubble and insertion are stable in their usual forms; selection is usually unstable. Insertion shines on nearly sorted lists: its work approaches O(n) because each item is near its place.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فقاعة تطفو (Start here: an easy example first)",
          en: "Start here: an easy example first — a bubble floats up",
        },
        paragraphs: {
          ar: [
            "قائمة [5, 2, 4, 1]. قارن 5 و2 فبادل: [2, 5, 4, 1]. قارن 5 و4 فبادل: [2, 4, 5, 1]. قارن 5 و1 فبادل: [2, 4, 1, 5]. الأكبر 5 وصل النهاية في مرور واحد. كرر على الباقي حتى لا مبادلات.",
            "شرح سطرًا سطرًا: (1) numbers قائمتنا. (2) الحلقة الخارجية تعدّ المرورات. (3) الحلقة الداخلية تقارن كل جارين j وj+1. (4) إن كان الأيسر أكبر من الأيمن، (5) بادلهما بعبارة Python الأنيقة a, b = b, a. (6) اطبع القائمة بعد كل مرور لترى الفقاعة تطفو. لاحظ أننا ننسخ القائمة بـlist(numbers) حتى لا نغيّر الأصلية.",
          ],
          en: [
            "List [5, 2, 4, 1]. Compare 5 and 2, swap: [2, 5, 4, 1]. Compare 5 and 4, swap: [2, 4, 5, 1]. Compare 5 and 1, swap: [2, 4, 1, 5]. The largest, 5, reached the end in one pass. Repeat on the rest until no swaps.",
            "Line by line: (1) numbers is our list. (2) The outer loop counts passes. (3) The inner loop compares each neighbor pair j and j+1. (4) If the left is larger than the right, (5) swap them with Python's elegant a, b = b, a. (6) Print the list after each pass to watch the bubble float. Notice we copy the list with list(numbers) so the original stays unchanged.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [5, 2, 4, 1]\nresult = list(numbers)\nn = len(result)\nfor i in range(n):\n    for j in range(n - 1 - i):\n        if result[j] > result[j + 1]:\n            result[j], result[j + 1] = result[j + 1], result[j]\n    print("after pass", i + 1, result)',
          explanation: {
            ar: "فرز فقاعي يطبع القائمة بعد كل مرور.",
            en: "Bubble sort printing the list after each pass.",
          },
          expectedOutput:
            "after pass 1 [2, 4, 1, 5]\nafter pass 2 [2, 1, 4, 5]\nafter pass 3 [1, 2, 4, 5]\nafter pass 4 [1, 2, 4, 5]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقف مبكر عند غياب المبادلات",
            en: "Tip: stop early when no swaps occur",
          },
          body: {
            ar: "إن مرّ مرور كامل دون أي مبادلة فالقائمة مرتبة؛ أضف علمًا (Flag) واكسر الحلقة. على قائمة مرتبة يصبح الفقاعي O(n) بهذا التحسين.",
            en: "If a full pass makes no swaps the list is sorted; add a flag and break. On a sorted list bubble becomes O(n) with this improvement.",
          },
        },
      },
      {
        title: {
          ar: "فرز الاختيار: الأصغر أولًا كل مرة (Selection sort: smallest first each time)",
          en: "Selection sort: smallest first each time",
        },
        paragraphs: {
          ar: [
            "في كل دورة ابحث عن أصغر عنصر في الجزء غير المرتب وبادله مع أول موضع فيه. بعد الدورة الأولى أصغر عنصر في مكانه النهائي، وبعد الثانية ثاني أصغر، وهكذا. مبادلاته قليلة: واحدة في كل دورة كحد أقصى، لكن مقارناته كثيرة دائمًا.",
            "تتبّع [5, 2, 4, 1]: الأصغر 1 يبادل 5 فتصبح [1, 2, 4, 5]، ثم أصغر الباقي 2 في مكانه، ثم 4 و5 في مكانهما. لاحظ أن الاختيار لا يستفيد من قائمة شبه مرتبة؛ يفحص الكل دائمًا.",
          ],
          en: [
            "Each round find the smallest item in the unsorted part and swap it with that part's first position. After round one the smallest is in its final place, after round two the second smallest, and so on. Its swaps are few: at most one per round, but comparisons are always many.",
            "Trace [5, 2, 4, 1]: smallest 1 swaps with 5 giving [1, 2, 4, 5]; then smallest of the rest, 2, is in place; then 4 and 5 are in place. Notice selection gains nothing from a nearly sorted list; it always examines all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def selection_sort(items):\n    result = list(items)\n    n = len(result)\n    for i in range(n):\n        min_index = i\n        for j in range(i + 1, n):\n            if result[j] < result[min_index]:\n                min_index = j\n        result[i], result[min_index] = result[min_index], result[i]\n        print("after round", i + 1, result)\n    return result\n\nprint(selection_sort([5, 2, 4, 1]))',
          explanation: {
            ar: "فرز اختيار يضع الأصغر المتبقي في مكانه كل دورة.",
            en: "Selection sort placing the smallest remaining item each round.",
          },
          expectedOutput:
            "after round 1 [1, 2, 4, 5]\nafter round 2 [1, 2, 4, 5]\nafter round 3 [1, 2, 4, 5]\nafter round 4 [1, 2, 4, 5]\n[1, 2, 4, 5]",
        },
        table: {
          title: {
            ar: "قرار: أي فرز بسيط أختار؟ (Decision: which simple sort?)",
            en: "Decision: which simple sort?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قائمة شبه مرتبة", "الإدراج", "عمل يقترب من O(n)"],
              cellsEn: [
                "Nearly sorted list",
                "Insertion",
                "Work approaches O(n)",
              ],
            },
            {
              cellsAr: [
                "مبادلات مكلفة جدًا",
                "الاختيار",
                "مبادلة واحدة كل دورة",
              ],
              cellsEn: ["Very costly swaps", "Selection", "One swap per round"],
            },
            {
              cellsAr: [
                "تعليم وتتبّع بصري",
                "الفقاعي",
                "جارا يقارنان ويطفو الأكبر",
              ],
              cellsEn: [
                "Teaching and visual tracing",
                "Bubble",
                "Neighbors compare, largest floats",
              ],
            },
            {
              cellsAr: ["مليون عنصر", "لا واحد منها", "تحتاج O(n log n)"],
              cellsEn: [
                "A million items",
                "None of them",
                "You need O(n log n)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فرز الإدراج: كما ترتّب أوراق اللعب (Insertion sort: like arranging playing cards)",
          en: "Insertion sort: like arranging playing cards",
        },
        paragraphs: {
          ar: [
            "امسك ورقة جديدة وأدرجها بين الأوراق المرتبة في يدك: أزح الأكبر منها يمينًا حتى تجد مكانها. هذا الإدراج حرفيًا. على قائمة شبه مرتبة إزاحات قليلة فيقترب من O(n)، وعلى معكوسة الترتيب إزاحات قصوى O(n²).",
            "في الكود: key هو العنصر الحالي المرفوع، وj يتحرك يسارًا مزيحًا الأكبر منه، ثم نضع key في الفراغ. تتبّع [5, 2, 4, 1] بيدك قبل التشغيل وقارن بالمخرجات.",
          ],
          en: [
            "Hold a new card and insert it among the sorted cards in your hand: shift larger ones right until you find its place. That is insertion literally. On a nearly sorted list shifts are few, approaching O(n); on reverse-sorted, shifts are maximal, O(n²).",
            "In code: key is the current lifted item, j moves left shifting larger items, then we place key in the gap. Trace [5, 2, 4, 1] by hand before running and compare with the output.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def insertion_sort(items):\n    result = list(items)\n    for i in range(1, len(result)):\n        key = result[i]\n        j = i - 1\n        while j >= 0 and result[j] > key:\n            result[j + 1] = result[j]\n            j = j - 1\n        result[j + 1] = key\n        print("after inserting", key, result)\n    return result\n\nprint(insertion_sort([5, 2, 4, 1]))',
          explanation: {
            ar: "فرز إدراج يزيح الأكبر ويضع العنصر في مكانه.",
            en: "Insertion sort shifting larger items and placing each item.",
          },
          expectedOutput:
            "after inserting 2 [2, 5, 4, 1]\nafter inserting 4 [2, 4, 5, 1]\nafter inserting 1 [1, 2, 4, 5]\n[1, 2, 4, 5]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: sorted الجاهزة أسرع",
            en: "Note: built-in sorted is faster",
          },
          body: {
            ar: "دالة sorted في Python فرز احترافي O(n log n) مستقر. نتعلم البسيط لفهم الفكرة والكلفة، ونستخدم الجاهز في العمل الحقيقي.",
            en: "Python's sorted is a professional stable O(n log n) sort. We learn the simple ones to understand idea and cost, and use the built-in in real work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز بسيط على بيانات ضخمة",
          en: "Mistake: simple sort on huge data",
        },
        body: {
          ar: "O(n²) عند مليون عنصر تريليون مقارنة. البسيط للصغير وشبه المرتب والتعليم، والكبير يحتاج O(n log n).",
          en: "O(n²) at a million items is a trillion comparisons. Simple sorts are for small, nearly sorted, and teaching; big data needs O(n log n).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير القائمة الأصلية دون قصد",
          en: "Mistake: mutating the original list unintentionally",
        },
        body: {
          ar: "الفرز في المكان يغيّر قائمة المستدعي. انسخ بـlist(items) إن أردت الحفاظ على الأصل، ووثّق سلوكك.",
          en: "In-place sorting changes the caller's list. Copy with list(items) to preserve the original, and document your behavior.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نسيان الاستقرار عند فرز متعدد المفاتيح",
          en: "Mistake: forgetting stability in multi-key sorting",
        },
        body: {
          ar: "فرز بالاسم ثم بالدرجة يحتاج استقرارًا ليبقى ترتيب الأسماء داخل الدرجة الواحدة. اختر فرزًا مستقرًا.",
          en: "Sorting by name then grade needs stability to keep name order within one grade. Choose a stable sort.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فقاعي بتوقف مبكر (Exercise: bubble with early stop)",
          en: "Exercise: bubble with early stop",
        },
        prompt: {
          ar: "أضف علم مبادلة للفرز الفقاعي يكسر الحلقة عند مرور بلا مبادلات، واختبره على قائمة مرتبة أصلًا واطبع عدد المرورات.",
          en: "Add a swap flag to bubble sort breaking when a pass has no swaps, testing on an already sorted list and printing pass count.",
        },
        requirements: {
          ar: ["علم swapped يعاد ضبطه كل مرور.", "مرور واحد فقط على المرتبة."],
          en: [
            "A swapped flag reset each pass.",
            "Only one pass on the sorted list.",
          ],
        },
        hint: {
          ar: "إن لم يتبادل جاران أبدًا فكل جار بترتيب صحيح.",
          en: "If no neighbors ever swap, every pair is in correct order.",
        },
        solution: {
          language: "python",
          code: "def bubble_sort(items):\n    result = list(items)\n    n = len(result)\n    passes = 0\n    for i in range(n):\n        swapped = False\n        passes = passes + 1\n        for j in range(n - 1 - i):\n            if result[j] > result[j + 1]:\n                result[j], result[j + 1] = result[j + 1], result[j]\n                swapped = True\n        if not swapped:\n            break\n    return result, passes\n\nprint(bubble_sort([1, 2, 3, 4]))\nprint(bubble_sort([4, 3, 2, 1]))",
          explanation: {
            ar: "المرتبة مرور واحد؛ والمعكوسة مرورات كاملة.",
            en: "Sorted takes one pass; reversed takes full passes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إدراج تنازلي (Exercise: descending insertion)",
          en: "Exercise: descending insertion",
        },
        prompt: {
          ar: "عدّل فرز الإدراج ليرتّب تنازليًا من الأكبر للأصغر، واختبره على [3, 1, 4, 2].",
          en: "Modify insertion sort to order descending, largest to smallest, testing on [3, 1, 4, 2].",
        },
        requirements: {
          ar: ["اقلب مقارنة الإزاحة فقط.", "توقّع [4, 3, 2, 1]."],
          en: ["Flip only the shifting comparison.", "Expect [4, 3, 2, 1]."],
        },
        hint: {
          ar: "أزح الأصغر من key يمينًا بدل الأكبر.",
          en: "Shift items smaller than key right instead of larger ones.",
        },
        solution: {
          language: "python",
          code: "def insertion_sort_desc(items):\n    result = list(items)\n    for i in range(1, len(result)):\n        key = result[i]\n        j = i - 1\n        while j >= 0 and result[j] < key:\n            result[j + 1] = result[j]\n            j = j - 1\n        result[j + 1] = key\n    return result\n\nprint(insertion_sort_desc([3, 1, 4, 2]))",
          explanation: {
            ar: "قلب المقارنة يقلب اتجاه الترتيب كله.",
            en: "Flipping the comparison flips the whole ordering direction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفرز استثمار يسهّل البحث والتحليل بعده.",
      "فقاعي يطفو بالأكبر، اختيار يضع الأصغر، إدراج يدرج في المكان.",
      "الثلاثة O(n²) أسوأ حالة، للصغير وشبه المرتب.",
      "الاستقرار يحفظ ترتيب المتساويات الأصلي.",
      "افهم البسيط واستخدم sorted الجاهزة في العمل.",
    ],
    takeawaysEn: [
      "Sorting is an investment easing search and analysis after it.",
      "Bubble floats the largest, selection places the smallest, insertion inserts in place.",
      "All three are O(n²) worst case, for small and nearly sorted.",
      "Stability preserves equal items' original order.",
      "Understand the simple ones; use built-in sorted at work.",
    ],
    glossary: [
      {
        term: "فرز (Sorting)",
        definition: {
          ar: "فرز: إعادة ترتيب العناصر بترتيب معروف.",
          en: "Rearranging items in a known order.",
        },
      },
      {
        term: "مبادلة (Swap)",
        definition: {
          ar: "مبادلة: تبادل موضعي عنصرين.",
          en: "Exchanging two items' positions.",
        },
      },
      {
        term: "استقرار (Stability)",
        definition: {
          ar: "استقرار: احتفاظ المتساويات بترتيبها الأصلي.",
          en: "Equal items keeping original relative order.",
        },
      },
      {
        term: "مرور (Pass)",
        definition: {
          ar: "مرور: جولة كاملة على القائمة في الفرز.",
          en: "One full sweep over the list in sorting.",
        },
      },
      {
        term: "شبه مرتبة (Nearly sorted)",
        definition: {
          ar: "شبه مرتبة: قائمة قريبة من ترتيبها النهائي.",
          en: "A list close to its final order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — خوارزميات: فرز بسيط\n# Sanad Academy — Algorithms: simple sorts\ndef insertion_sort(items):\n    result = list(items)\n    for i in range(1, len(result)):\n        key = result[i]\n        j = i - 1\n        while j >= 0 and result[j] > key:\n            result[j + 1] = result[j]\n            j = j - 1\n        result[j + 1] = key\n    return result\n\nprint(insertion_sort([5, 2, 4, 1]))\nprint(sorted([5, 2, 4, 1]))",
    quiz: [
      {
        questionAr: "قائمة شبه مرتبة من 1000 عنصر تحتاج فرزًا بسيطًا. الأفضل؟",
        questionEn: "A nearly sorted 1000-item list needs a simple sort. Best?",
        optionsAr: [
          "الإدراج، لأن عمله يقترب من O(n)",
          "الاختيار، لأنه يفحص الكل دائمًا",
          "الفقاعي بلا توقف مبكر",
          "لا فرز يناسبها",
        ],
        optionsEn: [
          "Insertion, because its work approaches O(n)",
          "Selection, because it always examines all",
          "Bubble without early stop",
          "No sort fits it",
        ],
        answer: 0,
        explanationAr: "كل عنصر قريب من مكانه فإزاحات الإدراج قليلة.",
        explanationEn:
          "Each item is near its place, so insertion shifts are few.",
      },
      {
        questionAr: "لماذا كلفة الفرز الفقاعي O(n²) في أسوأ حالة؟",
        questionEn: "Why is bubble sort O(n²) in the worst case?",
        optionsAr: [
          "يستخدم ذاكرة كبيرة",
          "مرورات n تقارن في كل منها نحو n جارًا",
          "يبادل مرة واحدة",
          "يقرأ العنصر الأول فقط",
        ],
        optionsEn: [
          "It uses large memory",
          "n passes each comparing about n neighbors",
          "It swaps once",
          "It reads only the first item",
        ],
        answer: 1,
        explanationAr: "حلقة داخل حلقة على n عنصرًا تعني نحو n² مقارنة.",
        explanationEn:
          "A loop inside a loop over n items means about n² comparisons.",
      },
      {
        questionAr:
          "فرزت طلابًا بالاسم ثم بالدرجة واختل ترتيب الأسماء داخل الدرجة الواحدة. المشكلة؟",
        questionEn:
          "You sorted students by name then grade and name order within a grade broke. The problem?",
        optionsAr: [
          "القائمة طويلة",
          "الدرجات مكررة ممنوعة",
          "الفرز الثاني غير مستقر",
          "الفهرس يبدأ من صفر",
        ],
        optionsEn: [
          "The list is long",
          "Duplicate grades are forbidden",
          "The second sort is unstable",
          "Indexes start at zero",
        ],
        answer: 2,
        explanationAr: "الاستقرار يحفظ الترتيب السابق للمتساويات؛ غيابه يخلطه.",
        explanationEn:
          "Stability preserves prior order of equals; its absence scrambles it.",
      },
      {
        questionAr: "مليون عنصر يحتاج فرزًا. الحكم الصحيح؟",
        questionEn: "A million items need sorting. The correct verdict?",
        optionsAr: [
          "الفقاعي لأنه بسيط",
          "الاختيار لمبادلاته القليلة",
          "أي فرز يعمل بالسرعة نفسها",
          "لا فرز بسيط؛ تحتاج O(n log n) كـsorted الجاهزة",
        ],
        optionsEn: [
          "Bubble because it is simple",
          "Selection for its few swaps",
          "Any sort runs at the same speed",
          "No simple sort; you need O(n log n) like built-in sorted",
        ],
        answer: 3,
        explanationAr: "O(n²) عند مليون تريليون مقارنة؛ الشكل يقرر.",
        explanationEn:
          "O(n²) at a million is a trillion comparisons; shape decides.",
      },
    ],
  },
];
