import type { CourseLesson } from "@/data/course-types";

export const algorithmsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "two-pointers-sliding-window",
    titleAr:
      "مؤشران ونافذة منزلقة ومجاميع بادئة (Two pointers & sliding window)",
    titleEn: "Two pointers, sliding window, and prefix sums",
    summaryAr:
      "أنماط تحوّل حلولًا تربيعية لخطية: مؤشران يتحركان من الطرفين في قائمة مرتبة، ونافذة منزلقة (Sliding Window) تحمل مجموع مقطع متحرك، ومجاميع بادئة (Prefix Sums) تجيب عن مجموع أي مقطع بطرحتين. ستتعلم الأنماط الثلاثة بأمثلة صغيرة متتبعة.",
    summaryEn:
      "Patterns turning quadratic solutions linear: two pointers moving from both ends of a sorted list, a sliding window carrying a moving segment sum, and prefix sums answering any segment sum with two subtractions. You will learn all three patterns with small traced examples.",
    duration: "100 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدروس السابقة: بحث وفرز وتجزئة وعدّ خطوات.",
      "قائمة مرتبة وفهارس وحلقة while.",
    ],
    prerequisitesEn: [
      "Previous lessons: search, sorting, hashing, counting steps.",
      "Sorted lists, indexes, and while loops.",
    ],
    objectivesAr: [
      "حل زوج بمجموع هدف بمؤشرين في قائمة مرتبة.",
      "شرح لماذا حركة المؤشرين آمنة ولا تفقد حلًا.",
      "إيجاد أكبر مجموع نافذة ثابتة الحجم بمرور واحد.",
      "بناء مجاميع بادئة والإجابة عن مجموع مقطع.",
      "الحكم متى يناسب كل نمط من الثلاثة.",
    ],
    objectivesEn: [
      "Solve pair-with-target-sum with two pointers in a sorted list.",
      "Explain why pointer movement is safe and loses no solution.",
      "Find the largest fixed-size window sum in one pass.",
      "Build prefix sums and answer a segment sum.",
      "Judge when each of the three patterns fits.",
    ],
    explanationAr: [
      "المؤشران (Two Pointers) فهرسان يتحركان بتنسيق بدل حلقتين متداخلتين. في قائمة مرتبة نبحث عن عددين مجموعهما هدف: مؤشر عند الأصغر وآخر عند الأكبر. إن كان المجموع أصغر من الهدف حرّك الأيسر يمينًا لزيادة المجموع، وإن كان أكبر حرّك الأيمن يسارًا لإنقاصه. كل خطوة تستبعد عنصرًا نهائيًا، فالمجموع O(n).",
      "أمان الحركة من الترتيب: إن كان أصغر عنصر مع أكبر عنصر مجموعهما أصغر من الهدف، فالأصغر مع أي شريك آخر أصغر أيضًا، فيُستبعد نهائيًا. هذا الاستبعاد المبرر هو قلب النمط؛ بلا ترتيب لا ضمان، وعندها التجزئة من الدرس السابق هي الأداة.",
      "النافذة المنزلقة (Sliding Window) مقطع متصل بحجم ثابت أو متغير ينزلق على البيانات حاملًا معلومة محدثة: مجموع أكبر 3 أيام متتالية مثلًا. بدل جمع كل مقطع من الصفر، أضف الداخل واطرح الخارج عند كل انزلاق، فيصبح العمل O(n) بدل O(n×k).",
      "المجاميع البادئة (Prefix Sums) قائمة مساعدة فيها مجموع كل ما قبل كل موضع؛ مجموع أي مقطع من l إلى r يساوي بادئة r+1 ناقص بادئة l. تجهيز O(n) مرة واحدة ثم كل سؤال مقطع O(1). نمط ثالث لنفس الفكرة: ادفع تجهيزًا أو ذاكرة لتشتري سرعة متكررة.",
    ],
    explanationEn: [
      "Two pointers are two indexes moving in coordination instead of nested loops. In a sorted list seeking two numbers summing to a target: one pointer at the smallest, another at the largest. If the sum is below target move the left rightward to increase it; if above, move the right leftward to decrease it. Each step permanently discards an item, so total O(n).",
      "Movement safety comes from sortedness: if the smallest with the largest sums below target, the smallest with any other partner sums even less, so it is permanently discarded. This justified discarding is the pattern's heart; without sortedness there is no guarantee, and hashing from the previous lesson is the tool.",
      "A sliding window is a contiguous segment of fixed or variable size sliding over data carrying an updated fact: the largest sum of 3 consecutive days, for example. Instead of summing each segment from scratch, add the entering item and subtract the leaving one at each slide, making work O(n) instead of O(n×k).",
      "Prefix sums are a helper list holding the sum of everything before each position; any segment sum from l to r equals prefix[r+1] minus prefix[l]. O(n) preparation once, then each segment question O(1). A third pattern of the same idea: pay preparation or memory to buy repeated speed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مؤشران من الطرفين (Start here: an easy example first)",
          en: "Start here: an easy example first — two pointers from the ends",
        },
        paragraphs: {
          ar: [
            "أعداد مرتبة [1, 3, 4, 6, 8, 10] وهدف 12. الأيسر 1 والأيمن 10 مجموعهما 11 أصغر، حرّك الأيسر إلى 3. المجموع 13 أكبر، حرّك الأيمن إلى 8. المجموع 11 أصغر، حرّك الأيسر إلى 4. المجموع 12 وجدنا الزوج (4, 8) بأربع خطوات.",
            "شرح سطرًا سطرًا: (1) numbers مرتبة شرطًا للنمط. (2) left عند أول فهرس وright عند آخره. (3) while left < right ما دام مؤشران لم يتقابلا. (4) total مجموع الطرفين الحاليين. (5) إن ساوى الهدف اطبع واكسر. (6) إن كان أصغر حرّك left يمينًا لزيادة المجموع. (7) وإلا حرّك right يسارًا لإنقاصه.",
          ],
          en: [
            "Sorted numbers [1, 3, 4, 6, 8, 10], target 12. Left 1 and right 10 sum 11, too small, move left to 3. Sum 13, too big, move right to 8. Sum 11, too small, move left to 4. Sum 12: pair (4, 8) found in four steps.",
            "Line by line: (1) numbers is sorted, a pattern requirement. (2) left at the first index, right at the last. (3) while left < right while pointers have not met. (4) total is the current ends' sum. (5) If it equals target, print and break. (6) If smaller, move left rightward to increase the sum. (7) Otherwise move right leftward to decrease it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [1, 3, 4, 6, 8, 10]\ntarget = 12\nleft, right = 0, len(numbers) - 1\nwhile left < right:\n    total = numbers[left] + numbers[right]\n    print(numbers[left], "+", numbers[right], "=", total)\n    if total == target:\n        print("found pair", numbers[left], numbers[right])\n        break\n    elif total < target:\n        left = left + 1\n    else:\n        right = right - 1',
          explanation: {
            ar: "مؤشران من الطرفين يضيّقان البحث بمجموع الهدف.",
            en: "Two pointers from the ends narrowing by target sum.",
          },
          expectedOutput:
            "1 + 10 = 11\n3 + 10 = 13\n3 + 8 = 11\n4 + 8 = 12\nfound pair 4 8",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رتّب أولًا أو جزّئ",
            en: "Tip: sort first or hash",
          },
          body: {
            ar: "زوج بمجموع هدف: قائمة مرتبة مؤشران، وغير مرتبة تجزئة. الأداة تتبع شكل البيانات لا العادة.",
            en: "Pair with target sum: sorted list means two pointers, unsorted means hashing. The tool follows data shape, not habit.",
          },
        },
      },
      {
        title: {
          ar: "نافذة منزلقة: أكبر مجموع ثلاثة متتالية (Sliding window: largest sum of three consecutive)",
          en: "Sliding window: largest sum of three consecutive",
        },
        paragraphs: {
          ar: [
            "مبيعات أيام [4, 2, 7, 1, 9, 3] ونريد أكبر مجموع 3 أيام متتالية. أول نافذة 4+2+7=13. انزلق: اطرح الخارج 4 وأضف الداخل 1 فيصبح 10. انزلق: اطرح 2 وأضف 9 فيصبح 17. انزلق: اطرح 7 وأضف 3 فيصبح 13. الأكبر 17، وكل انزلاق عملية واحدة.",
            "لاحظ أننا لم نجمع أي نافذة من الصفر بعد الأولى؛ المعلومة تُحدّث لا تُعاد. هذا هو جوهر النافذة المنزلقة في مسائل المقاطع المتتالية.",
          ],
          en: [
            "Daily sales [4, 2, 7, 1, 9, 3], wanting the largest sum of 3 consecutive days. First window 4+2+7=13. Slide: subtract leaving 4, add entering 1, becomes 10. Slide: subtract 2, add 9, becomes 17. Slide: subtract 7, add 3, becomes 13. Largest is 17, and each slide is one operation.",
            "Notice we never summed any window from scratch after the first; the fact is updated, not recomputed. That is the sliding window's essence in consecutive-segment problems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sales = [4, 2, 7, 1, 9, 3]\nk = 3\nwindow = sum(sales[:k])\nbest = window\nprint("window", sales[:k], "sum", window)\nfor i in range(k, len(sales)):\n    window = window - sales[i - k] + sales[i]\n    best = max(best, window)\n    print("window", sales[i - k + 1:i + 1], "sum", window)\nprint("best", k, "day sum:", best)',
          explanation: {
            ar: "نافذة منزلقة تحدّث المجموع بطرح الخارج وإضافة الداخل.",
            en: "Sliding window updating the sum by subtracting leaving and adding entering.",
          },
          expectedOutput:
            "window [4, 2, 7] sum 13\nwindow [2, 7, 1] sum 10\nwindow [7, 1, 9] sum 17\nwindow [1, 9, 3] sum 13\nbest 3 day sum: 17",
        },
        table: {
          title: {
            ar: "قرار: أي نمط خطي أختار؟ (Decision: which linear pattern?)",
            en: "Decision: which linear pattern?",
          },
          headers: {
            ar: ["المسألة", "النمط", "الشرط"],
            en: ["Problem", "Pattern", "Requirement"],
          },
          rows: [
            {
              cellsAr: ["زوج بمجموع هدف", "مؤشران من الطرفين", "قائمة مرتبة"],
              cellsEn: [
                "Pair with target sum",
                "Two pointers from ends",
                "Sorted list",
              ],
            },
            {
              cellsAr: [
                "مقطع متتالٍ بحجم ثابت",
                "نافذة منزلقة",
                "تحديث بإضافة وطرح",
              ],
              cellsEn: [
                "Fixed-size consecutive segment",
                "Sliding window",
                "Update by add and subtract",
              ],
            },
            {
              cellsAr: [
                "أسئلة مجموع مقاطع كثيرة",
                "مجاميع بادئة",
                "تجهيز مرة وسؤال فوري",
              ],
              cellsEn: [
                "Many segment-sum questions",
                "Prefix sums",
                "Prepare once, instant questions",
              ],
            },
            {
              cellsAr: ["زوج في قائمة غير مرتبة", "تجزئة", "ذاكرة مكملات"],
              cellsEn: [
                "Pair in unsorted list",
                "Hashing",
                "Complement memory",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مجاميع بادئة: مجموع أي مقطع بطرحتين (Prefix sums: any segment sum in two subtractions)",
          en: "Prefix sums: any segment sum in two subtractions",
        },
        paragraphs: {
          ar: [
            "نبني بادئة تبدأ بصفر: كل عنصر فيها مجموع ما قبله من الأصلية. مجموع المقطع من l إلى r شاملًا يساوي prefix[r+1] - prefix[l]، لأننا نطرح كل ما قبل المقطع من مجموع كل ما حتى نهايته. أسئلة كثيرة على بيانات ثابتة تصبح فورية.",
            "تحقق بيدك: مبيعات [4, 2, 7, 1, 9, 3] بادئتها [0, 4, 6, 13, 14, 23, 26]. مجموع الأيام 2 إلى 4 أي [7, 1, 9] يساوي prefix[5]-prefix[2] = 23-6 = 17.",
          ],
          en: [
            "We build a prefix starting with zero: each entry is the sum of everything before it in the original. Segment sum from l to r inclusive equals prefix[r+1] - prefix[l], subtracting everything before the segment from the sum up to its end. Many questions on fixed data become instant.",
            "Verify by hand: sales [4, 2, 7, 1, 9, 3] has prefix [0, 4, 6, 13, 14, 23, 26]. Sum of days 2 to 4, that is [7, 1, 9], equals prefix[5]-prefix[2] = 23-6 = 17.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sales = [4, 2, 7, 1, 9, 3]\nprefix = [0]\nfor value in sales:\n    prefix.append(prefix[-1] + value)\nprint("prefix:", prefix)\n\ndef range_sum(l, r):\n    return prefix[r + 1] - prefix[l]\n\nprint("days 2..4 sum:", range_sum(2, 4))\nprint("days 0..5 sum:", range_sum(0, 5))\nprint("day 3 alone:", range_sum(3, 3))',
          explanation: {
            ar: "مجاميع بادئة تجيب عن مجموع أي مقطع بطرحتين.",
            en: "Prefix sums answering any segment sum with two subtractions.",
          },
          expectedOutput:
            "prefix: [0, 4, 6, 13, 14, 23, 26]\ndays 2..4 sum: 17\ndays 0..5 sum: 26\nday 3 alone: 1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الصفر البادئ يبسّط الحدود",
            en: "Note: the leading zero simplifies boundaries",
          },
          body: {
            ar: "بدء البادئة بصفر يجعل صيغة المقطع واحدة حتى عندما يبدأ من أول عنصر، بلا حالات خاصة.",
            en: "Starting the prefix with zero makes the segment formula uniform even when it starts at the first item, with no special cases.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤشران على قائمة غير مرتبة",
          en: "Mistake: two pointers on an unsorted list",
        },
        body: {
          ar: "استبعاد الطرف يعتمد على الترتيب؛ بلا ترتيب قد تستبعد عنصرًا من الحل. رتّب أولًا أو استخدم تجزئة.",
          en: "Discarding an end depends on sortedness; without it you may discard a solution item. Sort first or use hashing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع كل نافذة من الصفر",
          en: "Mistake: summing each window from scratch",
        },
        body: {
          ar: "ذلك يعيد العمل O(n×k). حدّث بطرح الخارج وإضافة الداخل لتبقى خطيًا.",
          en: "That repeats work to O(n×k). Update by subtracting leaving and adding entering to stay linear.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: حدود بادئة مرتبكة",
          en: "Mistake: confused prefix boundaries",
        },
        body: {
          ar: "المقطع l..r شاملًا صيغته prefix[r+1]-prefix[l]. اختبره على عنصر واحد ومقطع من البداية قبل الثقة.",
          en: "Inclusive segment l..r is prefix[r+1]-prefix[l]. Test it on a single item and a from-start segment before trusting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إزالة تكرارات مرتبة بمؤشرين (Exercise: remove sorted duplicates with two pointers)",
          en: "Exercise: remove sorted duplicates with two pointers",
        },
        prompt: {
          ar: "اكتب دالة تعيد قائمة مرتبة بلا تكرارات متجاورة بمؤشرين: واحد يقرأ وآخر يكتب آخر قيمة محفوظة، واختبرها على [1, 1, 2, 2, 3].",
          en: "Write a function returning a sorted list without adjacent duplicates using two pointers: one reads, one tracks the last kept value, tested on [1, 1, 2, 2, 3].",
        },
        requirements: {
          ar: ["أضف العنصر إن اختلف عن آخر محفوظ.", "اختبر فارغة وكلها مكررة."],
          en: [
            "Add the item if it differs from the last kept.",
            "Test empty and all-duplicated.",
          ],
        },
        hint: {
          ar: "في المرتبة التكرارات متجاورة، فمقارنة الجار تكفي.",
          en: "In a sorted list duplicates are adjacent, so neighbor comparison suffices.",
        },
        solution: {
          language: "python",
          code: "def dedupe_sorted(items):\n    result = []\n    for item in items:\n        if len(result) == 0 or result[-1] != item:\n            result.append(item)\n    return result\n\nprint(dedupe_sorted([1, 1, 2, 2, 3]))\nprint(dedupe_sorted([]))\nprint(dedupe_sorted([7, 7, 7]))",
          explanation: {
            ar: "مقارنة بآخر محفوظ تزيل التكرارات المتجاورة بمرور واحد.",
            en: "Comparing with the last kept removes adjacent duplicates in one pass.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نافذة أصغر مجموع (Exercise: smallest window sum)",
          en: "Exercise: smallest window sum",
        },
        prompt: {
          ar: "عدّل النافذة المنزلقة لإيجاد أصغر مجموع يومين متتاليين في [4, 2, 7, 1, 9, 3] واطبع النتيجة.",
          en: "Modify the sliding window to find the smallest sum of two consecutive days in [4, 2, 7, 1, 9, 3] and print it.",
        },
        requirements: {
          ar: ["k تساوي 2.", "تتبّع الأصغر بدل الأكبر."],
          en: ["k equals 2.", "Track the smallest instead of the largest."],
        },
        hint: {
          ar: "نفس التحديث بطرح الخارج وإضافة الداخل، والمقارنة min.",
          en: "The same update subtracting leaving and adding entering, comparing with min.",
        },
        solution: {
          language: "python",
          code: 'sales = [4, 2, 7, 1, 9, 3]\nk = 2\nwindow = sum(sales[:k])\nbest = window\nfor i in range(k, len(sales)):\n    window = window - sales[i - k] + sales[i]\n    best = min(best, window)\nprint("smallest", k, "day sum:", best)',
          explanation: {
            ar: "أصغر يومين متتاليين مجموعهما 6 من 2 و4 أو 3 و3 بلا تكرار يوم.",
            en: "The smallest two consecutive days sum to 6.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مؤشران من الطرفين يستبعدان بضمان الترتيب.",
      "النافذة المنزلقة تحدّث لا تعيد الجمع.",
      "المجاميع البادئة تجهيز مرة وسؤال مقطع فوري.",
      "الأنماط الثلاثة تحوّل تربيعيًا لخطي.",
      "الأداة تتبع شكل البيانات والسؤال.",
    ],
    takeawaysEn: [
      "Two pointers from the ends discard with sortedness guarantee.",
      "The sliding window updates, never re-sums.",
      "Prefix sums prepare once for instant segment questions.",
      "All three patterns turn quadratic into linear.",
      "The tool follows data shape and question.",
    ],
    glossary: [
      {
        term: "مؤشران (Two pointers)",
        definition: {
          ar: "مؤشران: فهرسان يتحركان بتنسيق بدل حلقتين.",
          en: "Two indexes moving in coordination instead of nested loops.",
        },
      },
      {
        term: "نافذة منزلقة (Sliding window)",
        definition: {
          ar: "نافذة منزلقة: مقطع متصل ينزلق حاملًا معلومة محدثة.",
          en: "A contiguous segment sliding with an updated fact.",
        },
      },
      {
        term: "مجاميع بادئة (Prefix sums)",
        definition: {
          ar: "مجاميع بادئة: مجموع ما قبل كل موضع لأسئلة مقاطع فورية.",
          en: "Sum before each position for instant segment questions.",
        },
      },
      {
        term: "مقطع (Segment)",
        definition: {
          ar: "مقطع: عناصر متتالية من موضع لآخر.",
          en: "Consecutive items from one position to another.",
        },
      },
      {
        term: "استبعاد مبرر (Justified discard)",
        definition: {
          ar: "استبعاد مبرر: إسقاط عنصر بضمان أنه ليس في أي حل.",
          en: "Dropping an item guaranteed to be in no solution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: مؤشران ونافذة منزلقة\n# Sanad Academy — Algorithms: two pointers and sliding window\nnumbers = [1, 3, 4, 6, 8, 10]\ntarget = 12\nleft, right = 0, len(numbers) - 1\nwhile left < right:\n    total = numbers[left] + numbers[right]\n    if total == target:\n        print("found", numbers[left], numbers[right])\n        break\n    elif total < target:\n        left = left + 1\n    else:\n        right = right - 1',
    quiz: [
      {
        questionAr:
          "مؤشران في مرتبة: مجموع الطرفين أصغر من الهدف. الحركة الصحيحة؟",
        questionEn:
          "Two pointers in a sorted list: ends sum below target. Correct move?",
        optionsAr: [
          "تحريك الأيسر يمينًا لزيادة المجموع",
          "تحريك الأيمن يسارًا",
          "إيقاف البحث",
          "تحريك الاثنين معًا",
        ],
        optionsEn: [
          "Move the left rightward to increase the sum",
          "Move the right leftward",
          "Stop searching",
          "Move both together",
        ],
        answer: 0,
        explanationAr: "الأيسر الأصغر مستبعد نهائيًا لأن أكبر شريك لم يكفِ معه.",
        explanationEn:
          "The smallest left is permanently discarded because even the largest partner was not enough with it.",
      },
      {
        questionAr: "نافذة منزلقة حجمها k على n عنصرًا: الكلفة؟",
        questionEn: "Sliding window of size k over n items: cost?",
        optionsAr: [
          "O(n×k) جمع كل نافذة",
          "O(n) تحديث واحد كل انزلاق",
          "O(k) فقط",
          "O(n²) دائمًا",
        ],
        optionsEn: [
          "O(n×k) summing each window",
          "O(n), one update per slide",
          "O(k) only",
          "Always O(n²)",
        ],
        answer: 1,
        explanationAr: "طرح الخارج وإضافة الداخل عملية ثابتة لكل موضع.",
        explanationEn:
          "Subtracting leaving and adding entering is constant work per position.",
      },
      {
        questionAr: "مجاميع بادئة جاهزة: كلفة سؤال مجموع مقطع واحد؟",
        questionEn: "Prefix sums ready: cost of one segment-sum question?",
        optionsAr: [
          "O(n) جمع المقطع",
          "O(log n) تنصيف",
          "O(1) طرحتان فقط",
          "O(n²) مقارنات",
        ],
        optionsEn: [
          "O(n) summing the segment",
          "O(log n) halving",
          "O(1), just two subtractions",
          "O(n²) comparisons",
        ],
        answer: 2,
        explanationAr: "التجهيز دفع الكلفة مقدمًا؛ السؤال طرحتان.",
        explanationEn:
          "Preparation paid the cost upfront; the question is two subtractions.",
      },
      {
        questionAr: "زوج بمجموع هدف في قائمة غير مرتبة ضخمة. الأداة؟",
        questionEn: "Pair with target sum in a huge unsorted list. The tool?",
        optionsAr: [
          "مؤشران دون ترتيب",
          "نافذة منزلقة",
          "مجاميع بادئة",
          "تجزئة المكملات بمرور واحد",
        ],
        optionsEn: [
          "Two pointers without sorting",
          "Sliding window",
          "Prefix sums",
          "Complement hashing in one pass",
        ],
        answer: 3,
        explanationAr:
          "المؤشران يحتاجان ترتيبًا؛ التجزئة تعمل على غير المرتبة فورًا.",
        explanationEn:
          "Two pointers need sortedness; hashing works on unsorted immediately.",
      },
    ],
  },
  {
    slug: "backtracking",
    titleAr: "التتبع العكسي: جرّب وتراجع وابحث في شجرة القرارات (Backtracking)",
    titleEn: "Backtracking: try, undo, and search the decision tree",
    summaryAr:
      "التتبع العكسي (Backtracking) بحث منهجي في الاحتمالات: اختر خطوة، تقدّم، فإن وصلت لطريق مسدود تراجع وجرّب غيرها. ستتعلم توليد المجموعات الجزئية والتبديلات، وتقليم (Pruning) الفروع المستحيلة مبكرًا، ولماذا ينفجر عدد الاحتمالات.",
    summaryEn:
      "Backtracking is systematic search through possibilities: choose a step, advance, and if you hit a dead end, undo and try another. You will learn generating subsets and permutations, pruning impossible branches early, and why the number of possibilities explodes.",
    duration: "105 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: أنماط خطية، وقبلها الاستدعاء الذاتي.",
      "دالة ذاتية بحالة أساس ومكدس استدعاءات.",
    ],
    prerequisitesEn: [
      "Previous lesson: linear patterns; before it, recursion.",
      "Recursive functions with a base case and call stack.",
    ],
    objectivesAr: [
      "شرح التتبع العكسي بمتاهة وقرارات متراجعة.",
      "توليد كل المجموعات الجزئية لقائمة صغيرة.",
      "توليد تبديلات عناصر مع منع التكرار.",
      "تقليم فرع مستحيل قبل استكشافه كاملًا.",
      "تقدير انفجار الاحتمالات وحجم شجرة القرارات.",
    ],
    objectivesEn: [
      "Explain backtracking with a maze and undone decisions.",
      "Generate all subsets of a small list.",
      "Generate permutations of items without repetition.",
      "Prune an impossible branch before exploring it fully.",
      "Estimate the explosion of possibilities and decision-tree size.",
    ],
    explanationAr: [
      "تخيّل متاهة: عند كل مفترق اختر طريقًا وامشِ، فإن وصلت لجدار عدت للمفترق وجرّبت طريقًا آخر، وإن وجدت المخرج انتهيت. التتبع العكسي (Backtracking) هذا بالضبط برمجيًا: بناء حل جزئي خطوة خطوة، وتجربة كل خيار، والتراجع (Undo) عن الخيار عند فشله لتجربة غيره، حتى حل كامل أو استنفاد الاحتمالات.",
      "شجرة القرارات (Decision Tree) خريطة الاحتمالات: كل عقدة قرار، وكل ورقة حل كامل أو طريق مسدود. مجموعات جزئية من n عنصرًا: لكل عنصر قراران، داخل أو خارج، فالمجموع 2^n. تبديلات n عنصرًا: n! ترتيبًا. هذه الأعداد تنفجر: 2^30 مليار، فالتتبع العكسي للمسائل الصغيرة أو المقلمة جيدًا.",
      "التقليم (Pruning) قطع فرع مستحيل مبكرًا قبل استكشافه: إن تجاوز مجموع جزئي الهدف وكل الأعداد موجبة، فلا إكمال يصلح، تراجع فورًا. تقليم جيد يحوّل بحثًا مستحيلًا لبحث ممكن، وهو فن تصميم التتبع العكسي الحقيقي.",
      "نمط الكود ثابت: دالة ذاتية تحمل الحل الجزئي، إن اكتمل سجّله وعد، وإلا جرّب كل خيار: اختر، نادِ ذاتيًا، ثم تراجع عن الاختيار. نسيان التراجع أشهر خطأ: يلوث الحل الجزئي للفروع التالية بنتائج وهمية.",
    ],
    explanationEn: [
      "Imagine a maze: at each junction choose a path and walk; if you hit a wall, return to the junction and try another path; if you find the exit, done. Backtracking is exactly this in code: build a partial solution step by step, try each choice, and undo the choice when it fails to try another, until a complete solution or exhausted possibilities.",
      "The decision tree maps possibilities: each node a decision, each leaf a complete solution or dead end. Subsets of n items: two choices per item, in or out, totaling 2^n. Permutations of n items: n! orderings. These numbers explode: 2^30 is a billion, so backtracking suits small or well-pruned problems.",
      "Pruning cuts an impossible branch early before exploring it: if a partial sum already exceeds the target and all numbers are positive, no completion can fix it, so backtrack immediately. Good pruning turns an impossible search into a possible one; it is the real art of backtracking design.",
      "The code pattern is fixed: a recursive function carrying the partial solution; if complete, record it and return; otherwise try each choice: choose, recurse, then undo the choice. Forgetting the undo is the most famous bug: it contaminates the partial solution for later branches with phantom results.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — كل المجموعات الجزئية (Start here: an easy example first)",
          en: "Start here: an easy example first — all subsets",
        },
        paragraphs: {
          ar: [
            "عنصران [a, b] مجموعاتهما الجزئية أربع: فارغة، [a]، [b]، [a, b]. القرار لكل عنصر: داخل أم خارج؟ شجرة قرارات بفرعين لكل عنصر وورقة عند اكتمال القرارات. ثلاثة عناصر ثماني مجموعات؛ النمو 2^n بعينك.",
            "شرح سطرًا سطرًا: (1) items العناصر. (2) دالة ذاتية تحمل موضع القرار index والحل الجزئي current. (3) إن قررنا كل العناصر اطبع الحل وعد. (4) خيار أول: أضف العنصر الحالي وانتقل للتالي. (5) تراجع: أزل العنصر الذي أضفناه بـpop. (6) خيار ثانٍ: تخطَّ العنصر وانتقل للتالي دونه. لاحظ ثنائية اختر وتراجع في كل فرع.",
          ],
          en: [
            "Two items [a, b] have four subsets: empty, [a], [b], [a, b]. The decision per item: in or out? A decision tree with two branches per item and a leaf when decisions complete. Three items, eight subsets; 2^n growth before your eyes.",
            "Line by line: (1) items are the elements. (2) A recursive function carries decision position index and partial solution current. (3) If we decided all items, print the solution and return. (4) First choice: add the current item and move to the next. (5) Undo: remove the added item with pop. (6) Second choice: skip the item and move on without it. Notice the choose-and-undo pair in every branch.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'items = ["a", "b", "c"]\n\ndef subsets(index, current):\n    if index == len(items):\n        print(current)\n        return\n    current.append(items[index])\n    subsets(index + 1, current)\n    current.pop()\n    subsets(index + 1, current)\n\nsubsets(0, [])',
          explanation: {
            ar: "مجموعات جزئية بقرار داخل/خارج وتراجع بـpop.",
            en: "Subsets by in/out decisions with pop undo.",
          },
          expectedOutput:
            "['a', 'b', 'c']\n['a', 'b']\n['a', 'c']\n['a']\n['b', 'c']\n['b']\n['c']\n[]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنسَ التراجع",
            en: "Warning: never forget the undo",
          },
          body: {
            ar: "حذف سطر pop يجعل العنصر يبقى في كل الفروع التالية، فتتلوث النتائج بصمت. كل اختيار يقابله تراجع بعد النداء الذاتي.",
            en: "Deleting the pop line keeps the item in all later branches, silently contaminating results. Every choice needs its undo after the recursive call.",
          },
        },
      },
      {
        title: {
          ar: "تبديلات: كل ترتيب ممكن (Permutations: every possible ordering)",
          en: "Permutations: every possible ordering",
        },
        paragraphs: {
          ar: [
            "ترتيبات [1, 2, 3] ستة: كل اختيار لموضع أول يتبعه ترتيبات الباقي. دالة تحمل الحل الجزئي ومجموعة مستخدمة تمنع تكرار العنصر في الترتيب الواحد. عددها n! ينفجر: 10 عناصر 3.6 مليون ترتيب، و15 عنصرًا تريليونات.",
            "نمط اختر وتراجع نفسه: أضف عنصرًا غير مستخدم وعلّمه مستخدمًا، نادِ ذاتيًا، ثم أزله وألغِ تعليمه. المجموعة used تجزئة عضوية فورية من درس سابق.",
          ],
          en: [
            "Orderings of [1, 2, 3] are six: each first-position choice followed by orderings of the rest. A function carries the partial solution and a used set preventing item repetition within one ordering. Their count n! explodes: 10 items 3.6 million orderings, 15 items trillions.",
            "The same choose-and-undo pattern: add an unused item and mark it used, recurse, then remove it and unmark. The used set is instant membership hashing from an earlier lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def permutations(items, current, used):\n    if len(current) == len(items):\n        print(current)\n        return\n    for item in items:\n        if item not in used:\n            current.append(item)\n            used.add(item)\n            permutations(items, current, used)\n            current.pop()\n            used.remove(item)\n\npermutations([1, 2, 3], [], set())",
          explanation: {
            ar: "تبديلات بمجموعة مستخدمة وتراجع مزدوج.",
            en: "Permutations with a used set and double undo.",
          },
          expectedOutput:
            "[1, 2, 3]\n[1, 3, 2]\n[2, 1, 3]\n[2, 3, 1]\n[3, 1, 2]\n[3, 2, 1]",
        },
        table: {
          title: {
            ar: "قرار: هل يناسب التتبع العكسي مسألتي؟ (Decision: does backtracking fit?)",
            en: "Decision: does backtracking fit my problem?",
          },
          headers: {
            ar: ["الوضع", "الحكم", "لماذا"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "احتمالات صغيرة أو مقلمة بقوة",
                "يناسب",
                "شجرة قرارات قابلة للاستكشاف",
              ],
              cellsEn: [
                "Small or strongly pruned possibilities",
                "Fits",
                "An explorable decision tree",
              ],
            },
            {
              cellsAr: [
                "كل الحلول مطلوبة فعلًا",
                "يناسب",
                "يعدّها منهجيًا دون فقدان",
              ],
              cellsEn: [
                "All solutions genuinely needed",
                "Fits",
                "Enumerates them systematically",
              ],
            },
            {
              cellsAr: ["n كبيرة بلا تقليم", "لا يناسب", "2^n أو n! انفجار"],
              cellsEn: [
                "Large n without pruning",
                "Does not fit",
                "2^n or n! explosion",
              ],
            },
            {
              cellsAr: [
                "بنية متداخلة متكررة لاحقًا",
                "برمجة ديناميكية لاحقًا",
                "حفظ النتائج بدل إعادة البحث",
              ],
              cellsEn: [
                "Repeated overlapping structure",
                "Dynamic programming later",
                "Save results instead of re-searching",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقليم: مجموع جزئي يتجاوز الهدف (Pruning: a partial sum exceeding the target)",
          en: "Pruning: a partial sum exceeding the target",
        },
        paragraphs: {
          ar: [
            "نبحث عن مجموعة جزئية مجموعها 10 من أعداد موجبة. إن تجاوز المجموع الجزئي 10 فكل إضافة تزيده، فالفرع ميت: تراجع فورًا دون استكشاف بقية عناصره. تقليم واحد بسيط يقطع فروعًا كاملة من الشجرة.",
            "عدّ النداءات مع التقليم ودونه في الكود لترى الفرق رقمًا. كلما كان شرط الاستحالة أبكر وأقوى، كان البحث أسرع.",
          ],
          en: [
            "We seek a subset summing to 10 from positive numbers. If the partial sum exceeds 10, every addition increases it, so the branch is dead: backtrack immediately without exploring its remaining items. One simple pruning cuts whole tree branches.",
            "Count calls with and without pruning in the code to see the difference as a number. The earlier and stronger the impossibility condition, the faster the search.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [3, 4, 5, 6, 7, 8]\ntarget = 10\ncalls = [0]\n\ndef search(index, current, total):\n    calls[0] = calls[0] + 1\n    if total == target:\n        print("found", current)\n        return\n    if index == len(numbers) or total > target:\n        return\n    current.append(numbers[index])\n    search(index + 1, current, total + numbers[index])\n    current.pop()\n    search(index + 1, current, total)\n\nsearch(0, [], 0)\nprint("calls with pruning:", calls[0])',
          explanation: {
            ar: "بحث مجموعة بمجموع هدف مع تقليم التجاوز.",
            en: "Subset-sum search with exceed pruning.",
          },
          expectedOutput: "found [3, 7]\nfound [4, 6]\ncalls with pruning: 67",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رتّب الخيارات الواعدة أولًا",
            en: "Tip: order promising choices first",
          },
          body: {
            ar: "إن كنت تريد حلًا واحدًا لا كل الحلول، جرّب الخيارات الأرجح أولًا لتصل مبكرًا وتتوقف. ترتيب الفروع قرار تصميم مؤثر.",
            en: "If you want one solution, not all, try the most promising choices first to arrive early and stop. Branch ordering is an influential design decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان التراجع بعد النداء",
          en: "Mistake: forgetting the undo after recursion",
        },
        body: {
          ar: "يبقى الاختيار في الحل الجزئي ويلوث كل الفروع التالية. كل append يقابله pop بعد النداء.",
          en: "The choice stays in the partial solution contaminating all later branches. Every append needs a pop after the call.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تتبع عكسي على n كبيرة بلا تقليم",
          en: "Mistake: backtracking on large n without pruning",
        },
        body: {
          ar: "2^30 مليار فرع لا ينتهي عمليًا. صغّر المسألة أو قوِّ التقليم أو غيّر النمط.",
          en: "2^30 is a billion branches that practically never finish. Shrink the problem, strengthen pruning, or change pattern.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: طباعة الحل الجزئي نفسه دون نسخ",
          en: "Mistake: storing the partial solution itself without copying",
        },
        body: {
          ar: "القائمة نفسها ستتغير بالتراجع، فتتغير حلولك المحفوظة. احفظ نسخة list(current) عند التسجيل.",
          en: "The same list will change with undoing, mutating your stored solutions. Store a copy, list(current), when recording.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموعات جزئية بمجموع زوجي (Exercise: even-sum subsets)",
          en: "Exercise: even-sum subsets",
        },
        prompt: {
          ar: "عدّل توليد المجموعات الجزئية ليطبع فقط المجموعات التي مجموعها زوجي من [1, 2, 3]، وعدّها.",
          en: "Modify subset generation to print only even-sum subsets of [1, 2, 3], and count them.",
        },
        requirements: {
          ar: ["افحص المجموع عند اكتمال القرارات.", "اطبع العدد في النهاية."],
          en: [
            "Check the sum when decisions complete.",
            "Print the count at the end.",
          ],
        },
        hint: {
          ar: "نفس شجرة داخل/خارج مع شرط تصفية عند الورقة.",
          en: "The same in/out tree with a filter condition at the leaf.",
        },
        solution: {
          language: "python",
          code: 'items = [1, 2, 3]\ncount = [0]\n\ndef subsets(index, current):\n    if index == len(items):\n        if sum(current) % 2 == 0:\n            print(current)\n            count[0] = count[0] + 1\n        return\n    current.append(items[index])\n    subsets(index + 1, current)\n    current.pop()\n    subsets(index + 1, current)\n\nsubsets(0, [])\nprint("even-sum subsets:", count[0])',
          explanation: {
            ar: "تصفية عند الورقة: أربع مجموعات زوجية المجموع.",
            en: "Filtering at the leaf: four even-sum subsets.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تبديلات حروف كلمة (Exercise: letter permutations)",
          en: "Exercise: letter permutations",
        },
        prompt: {
          ar: 'ولّد كل ترتيبات حروف "abc" كسلاسل نصية واطبعها وعددها، بمجموعة مستخدمة وتراجع.',
          en: 'Generate all orderings of the letters "abc" as strings, printing them and their count, with a used set and undo.',
        },
        requirements: {
          ar: ["اجمع الحروف بـjoin عند الاكتمال.", "العدد المتوقع 6."],
          en: ["Join letters with join at completion.", "Expected count is 6."],
        },
        hint: {
          ar: "نفس تبديلات الأعداد مع حروف وjoin للعرض.",
          en: "The same number permutations with letters and join for display.",
        },
        solution: {
          language: "python",
          code: 'def permutations(items, current, used):\n    if len(current) == len(items):\n        print("".join(current))\n        return\n    for item in items:\n        if item not in used:\n            current.append(item)\n            used.add(item)\n            permutations(items, current, used)\n            current.pop()\n            used.remove(item)\n\npermutations(["a", "b", "c"], [], set())',
          explanation: {
            ar: "ستة ترتيبات لحروف ثلاثة: 3! يساوي 6.",
            en: "Six orderings of three letters: 3! equals 6.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختر وتقدّم، فإن فشل الطريق تراجع وجرّب غيره.",
      "شجرة القرارات: 2^n مجموعات وn! تبديلات تنفجر.",
      "التقليم المبكر يقطع فروعًا مستحيلة كاملة.",
      "كل اختيار يقابله تراجع بعد النداء الذاتي.",
      "احفظ نسخة من الحل عند تسجيله لا القائمة نفسها.",
    ],
    takeawaysEn: [
      "Choose and advance; if the path fails, undo and try another.",
      "Decision tree: 2^n subsets and n! permutations explode.",
      "Early pruning cuts whole impossible branches.",
      "Every choice needs its undo after the recursive call.",
      "Store a copy of the solution, not the list itself.",
    ],
    glossary: [
      {
        term: "تتبع عكسي (Backtracking)",
        definition: {
          ar: "تتبع عكسي: تجربة خيارات والتراجع عن الفاشل منها.",
          en: "Trying choices and undoing the failing ones.",
        },
      },
      {
        term: "شجرة قرارات (Decision tree)",
        definition: {
          ar: "شجرة قرارات: خريطة كل الاحتمالات عقدًا وأوراقًا.",
          en: "A map of all possibilities as nodes and leaves.",
        },
      },
      {
        term: "تقليم (Pruning)",
        definition: {
          ar: "تقليم: قطع فرع مستحيل مبكرًا قبل استكشافه.",
          en: "Cutting an impossible branch early before exploring it.",
        },
      },
      {
        term: "تراجع (Undo)",
        definition: {
          ar: "تراجع: إلغاء اختيار بعد فشل فرعه.",
          en: "Cancelling a choice after its branch fails.",
        },
      },
      {
        term: "مجموعة جزئية (Subset)",
        definition: {
          ar: "مجموعة جزئية: اختيار أي عناصر من مجموعة أو لا شيء.",
          en: "Choosing any items from a set, or none.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: تتبع عكسي\n# Sanad Academy — Algorithms: backtracking\nitems = ["a", "b", "c"]\n\ndef subsets(index, current):\n    if index == len(items):\n        print(current)\n        return\n    current.append(items[index])\n    subsets(index + 1, current)\n    current.pop()\n    subsets(index + 1, current)\n\nsubsets(0, [])',
    quiz: [
      {
        questionAr: "مجموعات جزئية من 10 عناصر: كم مجموعة؟",
        questionEn: "Subsets of 10 items: how many?",
        optionsAr: ["1024 لأنها 2^10", "100", "10", "3628800"],
        optionsEn: ["1024 because it is 2^10", "100", "10", "3628800"],
        answer: 0,
        explanationAr: "قراران لكل عنصر: داخل أو خارج، فالمجموع 2^n.",
        explanationEn: "Two choices per item, in or out, totaling 2^n.",
      },
      {
        questionAr: "نسيت pop بعد نداء ذاتي في توليد مجموعات. الأثر؟",
        questionEn:
          "You forgot pop after a recursive call in subset generation. Effect?",
        optionsAr: [
          "نتائج أسرع صحيحة",
          "تلوث الحل الجزئي ونتائج وهمية في فروع لاحقة",
          "لا أثر",
          "انهيار فوري دائمًا",
        ],
        optionsEn: [
          "Faster correct results",
          "Contaminated partial solution and phantom results in later branches",
          "No effect",
          "Always immediate crash",
        ],
        answer: 1,
        explanationAr: "الاختيار يبقى في كل الفروع التالية فيفسدها بصمت.",
        explanationEn:
          "The choice remains in all later branches, silently corrupting them.",
      },
      {
        questionAr: "مجموع جزئي تجاوز الهدف وكل الأعداد موجبة. التصرف الصحيح؟",
        questionEn:
          "A partial sum exceeded the target and all numbers are positive. Correct action?",
        optionsAr: [
          "استكشاف كل إكمالاته",
          "إضافة أعداد أكبر",
          "تقليم الفرع والتراجع فورًا",
          "تجاهل الهدف",
        ],
        optionsEn: [
          "Explore all its completions",
          "Add larger numbers",
          "Prune the branch and backtrack immediately",
          "Ignore the target",
        ],
        answer: 2,
        explanationAr: "كل إكمال يزيد المجموع أكثر، فالفرع ميت يقينًا.",
        explanationEn:
          "Every completion increases the sum further, so the branch is certainly dead.",
      },
      {
        questionAr: "تبديلات 15 عنصرًا بتتبع عكسي خام. الحكم؟",
        questionEn: "Permutations of 15 items by raw backtracking. Verdict?",
        optionsAr: [
          "ينتهي بلمحة",
          "يحتاج ذاكرة فقط",
          "أسرع من الفرز",
          "مستحيل عمليًا: 15! تريليونات الترتيبات",
        ],
        optionsEn: [
          "Finishes in a blink",
          "Needs only memory",
          "Faster than sorting",
          "Practically impossible: 15! is trillions of orderings",
        ],
        answer: 3,
        explanationAr: "نمو العاملي ينفجر؛ يحتاج تقليمًا أو نمطًا آخر.",
        explanationEn:
          "Factorial growth explodes; it needs pruning or another pattern.",
      },
    ],
  },
  {
    slug: "heaps-priority-queues",
    titleAr: "كومة وأولوية: الأهم يخرج أولًا (Heaps & priority queues)",
    titleEn: "Heaps and priority queues: the most important leaves first",
    summaryAr:
      "طابور الأولوية (Priority Queue) يعطيك دائمًا العنصر الأهم أو الأصغر تاليًا دون فرز كامل كل مرة، وبنيته الكومة (Heap). ستتعلم heapq في Python، وإيجاد أكبر k عناصر، وجدولة مهام بالأولوية، تمهيدًا لخوارزميات الرسوم في الوحدة التالية.",
    summaryEn:
      "A priority queue always gives you the most important or smallest next item without fully sorting each time, and its structure is the heap. You will learn Python's heapq, finding the largest k items, and priority task scheduling, preparing for graph algorithms in the next unit.",
    duration: "95 دقيقة",
    source: "https://docs.python.org/3/tutorial/",
    prerequisitesAr: [
      "الدروس السابقة: فرز وتجزئة واستدعاء ذاتي.",
      "قائمة ودالة sorted وفكرة الشجرة من التتبع العكسي.",
    ],
    prerequisitesEn: [
      "Previous lessons: sorting, hashing, and recursion.",
      "Lists, sorted, and the tree idea from backtracking.",
    ],
    objectivesAr: [
      "شرح طابور الأولوية بتشبيه غرفة طوارئ.",
      "استخدام heapq للإدراج واستخراج الأصغر.",
      "إيجاد أكبر k عناصر دون فرز كامل.",
      "جدولة مهام بأولوية ووقت وصول.",
      "مقارنة الكومة بالفرز الكامل كلفة واستخدامًا.",
    ],
    objectivesEn: [
      "Explain a priority queue with an emergency-room analogy.",
      "Use heapq to insert and extract the smallest.",
      "Find the largest k items without full sorting.",
      "Schedule tasks by priority and arrival time.",
      "Compare heap with full sorting on cost and use.",
    ],
    explanationAr: [
      "غرفة الطوارئ لا تعالج بترتيب الوصول بل بالأخطر أولًا، وكل مريض جديد يدخل مكانه بحسب خطورته. طابور الأولوية (Priority Queue) هكذا: إدراج بأولوية، واستخراج دائمًا للأهم، هنا الأصغر قيمة. لا يعد بترتيب كامل لكل العناصر، فقط بأن التالي هو الأهم.",
      "الكومة (Heap) بنية شجرية تحقق ذلك بكفاءة: أصغر عنصر في الجذر دائمًا، وكل أب أصغر من أبنائه أو يساويهم، دون ترتيب كامل بين الفروع. الإدراج والاستخراج O(log n) لأن العنصر يصعد أو ينزل مستويات الشجرة، وقراءة الأصغر O(1). في Python مكتبة heapq تحوّل قائمة عادية لكومة صغرى (Min-Heap).",
      "أكبر k عناصر من بيانات ضخمة: احتفظ بكومة صغرى حجمها k فقط؛ كل عنصر جديد إن كان أكبر من أصغر المحفوظة استبدله. ذاكرة O(k) ووقت O(n log k) بدل فرز مليون عنصر كاملًا لسؤال عن عشرة. نمط عملي في لوحات الصدارة وأقرب النتائج.",
      "الكومة تمهيد مباشر للوحدة التالية: أقصر طريق في رسم بياني يحتاج استخراج أقرب عقدة غير محسومة مرارًا، وهو طابور أولوية بعينه. وجدولة المهام وأنظمة التشغيل ودمج قوائم مرتبة كثيرة كلها تطبيقات للفكرة نفسها: الأهم تاليًا دائمًا.",
    ],
    explanationEn: [
      "An emergency room treats not by arrival order but by severity first, and each new patient enters by their severity. A priority queue is like that: insert with priority, always extract the most important, here the smallest value. It does not promise full order of all items, only that the next is the most important.",
      "The heap is a tree structure achieving this efficiently: the smallest item is always at the root, and every parent is at most its children, with no full order between branches. Insert and extract are O(log n) because an item rises or sinks tree levels; reading the smallest is O(1). In Python, heapq turns an ordinary list into a min-heap.",
      "Largest k items from huge data: keep a min-heap of size k only; each new item, if larger than the smallest kept, replaces it. O(k) memory and O(n log k) time instead of fully sorting a million items to answer about ten. A practical pattern in leaderboards and nearest results.",
      "The heap is direct preparation for the next unit: shortest path in a graph needs repeatedly extracting the nearest unsettled node, which is exactly a priority queue. Task scheduling, operating systems, and merging many sorted lists are all applications of the same idea: most important next, always.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أخطر مريض أولًا (Start here: an easy example first)",
          en: "Start here: an easy example first — most severe patient first",
        },
        paragraphs: {
          ar: [
            "مرضى بأولويات: رقم أصغر يعني أخطر. ندخلهم بترتيب وصول مختلف، ثم نستخرج واحدًا واحدًا فيخرجون بترتيب الخطورة لا الوصول. heapq تدير الكومة داخل قائمة عادية بأدوات heappush للإدراج وheappop لاستخراج الأصغر.",
            "شرح سطرًا سطرًا: (1) import heapq يستورد مكتبة الكومة الجاهزة. (2) patients قائمة فارغة ستكون الكومة. (3) heappush تدخل زوج أولوية واسم؛ المقارنة بالأولوية أولًا. (4) while ما دامت القائمة غير فارغة. (5) heappop تستخرج الأصغر أولوية وتعيد ترتيب الكومة داخليًا. (6) نطبع المستخرج. لاحظ أن القائمة داخليًا ليست مرتبة كاملة، لكن الأصغر دائمًا في المقدمة.",
          ],
          en: [
            "Patients with priorities: smaller number means more severe. We insert them in varied arrival order, then extract one by one and they leave by severity, not arrival. heapq manages the heap inside an ordinary list with heappush to insert and heappop to extract the smallest.",
            "Line by line: (1) import heapq imports the ready heap library. (2) patients is an empty list that will be the heap. (3) heappush inserts a priority-name pair; comparison is by priority first. (4) while the list is non-empty. (5) heappop extracts the smallest priority and rearranges the heap internally. (6) Print the extracted. Notice the list internally is not fully sorted, but the smallest is always at the front.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\npatients = []\nheapq.heappush(patients, (3, "Sara"))\nheapq.heappush(patients, (1, "Omar"))\nheapq.heappush(patients, (2, "Layla"))\nwhile patients:\n    priority, name = heapq.heappop(patients)\n    print("treat", name, "priority", priority)',
          explanation: {
            ar: "طابور أولوية يخرج الأخطر أولًا بـheapq.",
            en: "A priority queue extracting most severe first with heapq.",
          },
          expectedOutput:
            "treat Omar priority 1\ntreat Layla priority 2\ntreat Sara priority 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كومة كبرى بنفي القيم",
            en: "Tip: max-heap by negating values",
          },
          body: {
            ar: "heapq كومة صغرى دائمًا؛ لاستخراج الأكبر أولًا خزّن القيمة سالبة واستعدها عند الاستخراج. حيلة قياسية في Python.",
            en: "heapq is always a min-heap; to extract largest first store values negated and restore them on extraction. A standard Python trick.",
          },
        },
      },
      {
        title: {
          ar: "أكبر k عناصر دون فرز كامل (Largest k without full sorting)",
          en: "Largest k without full sorting",
        },
        paragraphs: {
          ar: [
            "نريد أكبر 3 درجات من قائمة طويلة. كومة صغرى حجمها 3 تحمل الأفضل حتى الآن؛ أصغرها هو عتبة الدخول. كل درجة جديدة أكبر من العتبة تستبدل الأصغر، وغيرها تُرفض فورًا. في النهاية الكومة تحمل أكبر ثلاث.",
            "heapq.nlargest جاهزة تفعل هذا داخليًا، لكن بناءها يدويًا مرة يعلّمك النمط: ذاكرة صغيرة ثابتة ومسح واحد على بيانات ضخمة متدفقة.",
          ],
          en: [
            "We want the largest 3 grades from a long list. A min-heap of size 3 holds the best so far; its smallest is the entry threshold. Each new grade larger than the threshold replaces the smallest; others are rejected immediately. At the end the heap holds the largest three.",
            "heapq.nlargest does this internally ready-made, but building it manually once teaches the pattern: small fixed memory and one scan over huge streaming data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\ngrades = [70, 92, 65, 88, 95, 73, 91, 60]\nk = 3\nbest = []\nfor grade in grades:\n    if len(best) < k:\n        heapq.heappush(best, grade)\n    elif grade > best[0]:\n        heapq.heapreplace(best, grade)\n    print("after", grade, "best heap:", sorted(best))\nprint("largest", k, sorted(best, reverse=True))',
          explanation: {
            ar: "كومة صغرى بحجم k تحتفظ بأكبر k عناصر.",
            en: "A size-k min-heap keeping the largest k items.",
          },
          expectedOutput:
            "after 70 best heap: [70]\nafter 92 best heap: [70, 92]\nafter 65 best heap: [65, 70, 92]\nafter 88 best heap: [70, 88, 92]\nafter 95 best heap: [88, 92, 95]\nafter 73 best heap: [88, 92, 95]\nafter 91 best heap: [91, 92, 95]\nafter 60 best heap: [91, 92, 95]\nlargest 3 [95, 92, 91]",
        },
        table: {
          title: {
            ar: "قرار: كومة أم فرز كامل؟ (Decision: heap or full sort?)",
            en: "Decision: heap or full sort?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "الأهم تاليًا مرارًا مع إدراجات",
                "كومة أولوية",
                "إدراج واستخراج log n",
              ],
              cellsEn: [
                "Most important next repeatedly with inserts",
                "Priority heap",
                "Insert and extract in log n",
              ],
            },
            {
              cellsAr: [
                "ترتيب كامل لكل العناصر",
                "فرز كامل",
                "الكومة لا تعد بترتيب كامل",
              ],
              cellsEn: [
                "Full order of all items",
                "Full sort",
                "Heap promises no full order",
              ],
            },
            {
              cellsAr: [
                "أكبر k من بيانات ضخمة",
                "كومة حجم k",
                "ذاكرة صغيرة ومسح واحد",
              ],
              cellsEn: [
                "Largest k from huge data",
                "Size-k heap",
                "Small memory, one scan",
              ],
            },
            {
              cellsAr: [
                "أصغر عنصر مرة واحدة",
                "فحص خطي أو min",
                "لا حاجة لبنية كاملة",
              ],
              cellsEn: [
                "Smallest item once",
                "Linear scan or min",
                "No full structure needed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جدولة مهام بالأولوية والوقت (Scheduling tasks by priority and time)",
          en: "Scheduling tasks by priority and time",
        },
        paragraphs: {
          ar: [
            "مهام تصل بأوقات وأولويات ومدد؛ المجدول يستخرج الأعلى أولوية عند كل خطوة زمنية. زوج الأولوية ووقت الوصول واسم المهمة يمنع مقارنة الأسماء عند تساوي الأولوية، وهو نمط عملي مهم: مفتاح كاسر تعادل صريح.",
            "هذا محاكاة مصغرة لجدولة أنظمة التشغيل وطوابير المهام الخلفية: الأهم أولًا مع وصولات جديدة أثناء العمل، وهو ما لا يفعله فرز ثابت مرة واحدة.",
          ],
          en: [
            "Tasks arrive with times, priorities, and durations; the scheduler extracts the highest priority at each time step. A tuple of priority, arrival time, and task name prevents name comparison on priority ties, an important practical pattern: an explicit tie-breaker key.",
            "This is a miniature simulation of operating-system scheduling and background job queues: most important first with new arrivals during work, which a one-time fixed sort cannot do.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\n\ntasks = []\nheapq.heappush(tasks, (2, 0, "send email"))\nheapq.heappush(tasks, (1, 0, "fix outage"))\nheapq.heappush(tasks, (2, 1, "write report"))\nheapq.heappush(tasks, (1, 2, "answer support"))\nwhile tasks:\n    priority, arrival, name = heapq.heappop(tasks)\n    print("run:", name, "priority", priority, "arrived", arrival)',
          explanation: {
            ar: "جدولة مهام بأولوية وكاسر تعادل وقت الوصول.",
            en: "Task scheduling by priority with arrival-time tie-breaker.",
          },
          expectedOutput:
            "run: fix outage priority 1 arrived 0\nrun: answer support priority 1 arrived 2\nrun: send email priority 2 arrived 0\nrun: write report priority 2 arrived 1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كاسر التعادل يحمي من مقارنة غريبة",
            en: "Note: the tie-breaker prevents odd comparisons",
          },
          body: {
            ar: "عند تساوي الأولوية تقارن Python العنصر التالي في الزوج؛ وقت وصول رقمي آمن، أما كائنات لا تُقارن فقد تنهار المقارنة.",
            en: "On priority ties Python compares the next tuple element; a numeric arrival time is safe, while incomparable objects may crash the comparison.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع قائمة كومة مرتبة كاملة",
          en: "Mistake: expecting the heap list fully sorted",
        },
        body: {
          ar: "الكومة تضمن الأصغر في المقدمة وعلاقة أب بأبنائه فقط؛ بقية القائمة شبه مرتبة لا مرتبة كاملة.",
          en: "The heap guarantees the smallest at the front and parent-child relations only; the rest is semi-ordered, not fully sorted.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز كامل لسؤال أكبر k صغير",
          en: "Mistake: full sorting for a small largest-k question",
        },
        body: {
          ar: "فرز مليون عنصر لعشرة الأوائل هدر؛ كومة حجم k بمسح واحد وذاكرة صغيرة.",
          en: "Sorting a million items for the top ten is waste; a size-k heap scans once with small memory.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: زوج أولوية بلا كاسر تعادل آمن",
          en: "Mistake: priority tuple without a safe tie-breaker",
        },
        body: {
          ar: "تساوي الأولوية يجعل Python تقارن العنصر التالي؛ اجعله رقمًا متسلسلًا آمنًا دائمًا.",
          en: "Priority ties make Python compare the next element; always make it a safe sequence number.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أصغر k عناصر (Exercise: smallest k items)",
          en: "Exercise: smallest k items",
        },
        prompt: {
          ar: "استخدم heapq.nsmallest لإيجاد أصغر 3 أسعار من قائمة، ثم قارن نتيجتك بفرز كامل مقصوص.",
          en: "Use heapq.nsmallest to find the 3 smallest prices from a list, then compare with a full sort sliced.",
        },
        requirements: {
          ar: ["nsmallest(3, prices).", "sorted(prices)[:3] للتحقق."],
          en: ["nsmallest(3, prices).", "sorted(prices)[:3] to verify."],
        },
        hint: {
          ar: "الجاهزة تختار كومة أو فرزًا بحسب حجم k داخليًا.",
          en: "The built-in chooses heap or sort internally by k size.",
        },
        solution: {
          language: "python",
          code: "import heapq\n\nprices = [120, 45, 300, 45, 80, 15, 200]\nprint(heapq.nsmallest(3, prices))\nprint(sorted(prices)[:3])",
          explanation: {
            ar: "نتيجتان متطابقتان: أصغر ثلاثة أسعار مرتبة.",
            en: "Two identical results: the three smallest prices sorted.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كومة كبرى بالنفي (Exercise: max-heap by negation)",
          en: "Exercise: max-heap by negation",
        },
        prompt: {
          ar: "ابنِ كومة تخرج الأكبر أولًا بتخزين القيم سالبة، واختبرها على [5, 9, 1, 7] حتى الفراغ.",
          en: "Build a heap extracting largest first by storing negated values, testing on [5, 9, 1, 7] until empty.",
        },
        requirements: {
          ar: [
            "ادفع -value واستعد -popped.",
            "الترتيب المتوقع 9 ثم 7 ثم 5 ثم 1.",
          ],
          en: [
            "Push -value and restore -popped.",
            "Expected order 9, 7, 5, 1.",
          ],
        },
        hint: {
          ar: "نفي القيم يقلب معنى الأصغر إلى الأكبر الأصلي.",
          en: "Negating values flips smallest meaning to original largest.",
        },
        solution: {
          language: "python",
          code: "import heapq\n\nheap = []\nfor value in [5, 9, 1, 7]:\n    heapq.heappush(heap, -value)\nwhile heap:\n    print(-heapq.heappop(heap))",
          explanation: {
            ar: "نفي عند الدفع واستعادة عند الاستخراج: أكبر أولًا.",
            en: "Negate on push, restore on pop: largest first.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طابور الأولوية: الأهم يخرج أولًا دائمًا.",
      "الكومة شجرة أصغرها في الجذر، إدراج واستخراج log n.",
      "أكبر k بكومة صغرى حجمها k ومسح واحد.",
      "كاسر تعادل رقمي في أزواج الأولوية دائمًا.",
      "تمهيد مباشر لأقصر طريق في الرسوم.",
    ],
    takeawaysEn: [
      "Priority queue: the most important leaves first, always.",
      "The heap is a tree with smallest at the root; insert and extract log n.",
      "Largest k via a size-k min-heap in one scan.",
      "Always a numeric tie-breaker in priority tuples.",
      "Direct preparation for shortest paths in graphs.",
    ],
    glossary: [
      {
        term: "طابور أولوية (Priority queue)",
        definition: {
          ar: "طابور أولوية: إدراج بأولوية واستخراج الأهم أولًا.",
          en: "Insert with priority, extract most important first.",
        },
      },
      {
        term: "كومة (Heap)",
        definition: {
          ar: "كومة: شجرة أصغر عنصر في جذرها دائمًا.",
          en: "A tree whose smallest item is always at the root.",
        },
      },
      {
        term: "كومة صغرى (Min-heap)",
        definition: {
          ar: "كومة صغرى: كل أب أصغر من أبنائه أو يساويهم.",
          en: "Every parent at most its children.",
        },
      },
      {
        term: "كاسر تعادل (Tie-breaker)",
        definition: {
          ar: "كاسر تعادل: مفتاح ثانٍ يحسم تساوي الأولوية.",
          en: "A second key deciding priority ties.",
        },
      },
      {
        term: "عتبة (Threshold)",
        definition: {
          ar: "عتبة: أصغر المحفوظة الذي يجب تجاوزه للدخول.",
          en: "The smallest kept value a newcomer must beat.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: كومة وأولوية\n# Sanad Academy — Algorithms: heaps and priority queues\nimport heapq\n\ntasks = []\nheapq.heappush(tasks, (2, 0, "send email"))\nheapq.heappush(tasks, (1, 0, "fix outage"))\nheapq.heappush(tasks, (2, 1, "write report"))\nwhile tasks:\n    priority, arrival, name = heapq.heappop(tasks)\n    print("run:", name, "priority", priority)',
    quiz: [
      {
        questionAr: "كومة صغرى فيها مليون عنصر: كلفة استخراج الأصغر؟",
        questionEn:
          "A min-heap of a million items: cost of extracting the smallest?",
        optionsAr: [
          "O(log n) نحو 20 مستوى شجرة",
          "O(n) فحص الكل",
          "O(1) بلا إعادة ترتيب أبدًا",
          "O(n²) مقارنات",
        ],
        optionsEn: [
          "O(log n), about 20 tree levels",
          "O(n) examining all",
          "O(1) with never any rearrangement",
          "O(n²) comparisons",
        ],
        answer: 0,
        explanationAr:
          "الاستخراج يرفع آخر عنصر للجذر وينزله مستويات الشجرة لوغاريتميًا.",
        explanationEn:
          "Extraction lifts the last item to the root and sinks it logarithmically many levels.",
      },
      {
        questionAr: "أكبر 10 من مليون عنصر متدفق: الأداة الأنسب؟",
        questionEn: "Largest 10 from a million streaming items: best tool?",
        optionsAr: [
          "فرز المليون كاملًا",
          "كومة صغرى حجمها 10 بمسح واحد",
          "بحث ثنائي",
          "تتبع عكسي",
        ],
        optionsEn: [
          "Fully sorting the million",
          "A size-10 min-heap in one scan",
          "Binary search",
          "Backtracking",
        ],
        answer: 1,
        explanationAr: "ذاكرة O(k) ووقت O(n log k) بدل فرز كامل لسؤال صغير.",
        explanationEn:
          "O(k) memory and O(n log k) time instead of a full sort for a small question.",
      },
      {
        questionAr: "قائمة كومة داخليًا [1, 5, 3, 9]. هل هي مرتبة كاملة؟",
        questionEn: "A heap list internally [1, 5, 3, 9]. Is it fully sorted?",
        optionsAr: [
          "نعم مرتبة تصاعديًا",
          "مرتبة تنازليًا",
          "لا؛ الأصغر أولًا وعلاقة أب بأبناء فقط",
          "فارغة فعليًا",
        ],
        optionsEn: [
          "Yes, ascending sorted",
          "Descending sorted",
          "No; smallest first and parent-child relations only",
          "Effectively empty",
        ],
        answer: 2,
        explanationAr: "5 قبل 3 رغم ذلك كومة صحيحة لأن الأب 1 أصغر من ابنيه.",
        explanationEn:
          "5 before 3 yet a valid heap because parent 1 is smaller than both children.",
      },
      {
        questionAr:
          "زوجا أولوية متساويان وعنصرهما التالي كائنان لا يُقارنان. الخطر؟",
        questionEn:
          "Two equal-priority tuples whose next elements are incomparable objects. The danger?",
        optionsAr: [
          "ترتيب عشوائي آمن",
          "حذف العنصرين",
          "أولوية مضاعفة",
          "انهيار المقارنة عند كسر التعادل",
        ],
        optionsEn: [
          "Safe random order",
          "Both items deleted",
          "Doubled priority",
          "Comparison crash when breaking the tie",
        ],
        answer: 3,
        explanationAr:
          "Python تقارن العنصر التالي عند التعادل؛ كاسر تعادل رقمي يحمي.",
        explanationEn:
          "Python compares the next element on ties; a numeric tie-breaker protects.",
      },
    ],
  },
];
