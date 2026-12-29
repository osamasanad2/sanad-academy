import type { CourseLesson } from "@/data/course-types";

export const algorithmsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "recursion-from-zero",
    titleAr:
      "الاستدعاء الذاتي من الصفر: دالة تنادي نفسها (Recursion from zero)",
    titleEn: "Recursion from zero: a function calling itself",
    summaryAr:
      "الاستدعاء الذاتي (Recursion) أن تحل مشكلة كبيرة بنسخة أصغر من المشكلة نفسها، حتى تصل لحالة صغيرة جوابها معروف. ستتعلم حالة الأساس (Base Case) ومكدس الاستدعاءات (Call Stack) بتتبّع مرئي، ومتى تختار الحلقة بدلًا منه.",
    summaryEn:
      "Recursion solves a big problem using a smaller version of the same problem, until reaching a small case whose answer is known. You will learn the base case and the call stack with visual tracing, and when to choose a loop instead.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الوحدة الأولى: بحث وفرز بسيط وعدّ خطوات.",
      "دالة تستقبل مدخلات وتعيد مخرجات بـreturn.",
    ],
    prerequisitesEn: [
      "Unit one: search, simple sorting, counting steps.",
      "A function taking input and returning output with return.",
    ],
    objectivesAr: [
      "شرح الاستدعاء الذاتي بمثال يومي متداخل.",
      "تحديد حالة الأساس والخطوة المصغّرة في أي دالة ذاتية.",
      "تتبّع مكدس الاستدعاءات نزولًا وصعودًا.",
      "كتابة مجموع وعاملية وقوة بالاستدعاء الذاتي.",
      "الحكم متى تكون الحلقة أبسط وأأمن.",
    ],
    objectivesEn: [
      "Explain recursion with a nested everyday example.",
      "Identify the base case and shrinking step in any recursive function.",
      "Trace the call stack going down and coming back up.",
      "Write sum, factorial, and power recursively.",
      "Judge when a loop is simpler and safer.",
    ],
    explanationAr: [
      "تخيّل دمية روسية داخلها دمية أصغر داخلها أصغر حتى أصغر دمية لا تنفتح. الاستدعاء الذاتي (Recursion) كذلك: دالة تنادي نفسها على مشكلة أصغر، حتى تصل لأصغر مشكلة جوابها معروف مباشرة، ثم تتجمع الأجوبة صعودًا. مثال: مجموع الأعداد من 1 إلى n يساوي n زائد مجموع الأعداد إلى n-1.",
      "كل دالة ذاتية تحتاج ركنين: حالة الأساس (Base Case) أصغر مشكلة تُجاب فورًا دون نداء جديد، مثل مجموع 0 يساوي 0؛ والخطوة المصغّرة التي تقرّبك من الأساس كل نداء، مثل الانتقال من n إلى n-1. غياب الأساس أو عدم الاقتراب منه يعني نداءات لا تنتهي حتى تنهار الذاكرة.",
      "عند كل نداء يضع الحاسوب إطارًا (Frame) على مكدس الاستدعاءات (Call Stack): ورقة تذكّر أين توقف وما قيمه، وينتظر جواب النداء الأصغر. عند الأساس تبدأ الأجوبة بالعودة إطارًا بعد إطار. عمق المكدس يساوي عدد النداءات المتداخلة، وله حدّ؛ تجاوزه خطأ فيض المكدس (Stack Overflow).",
      "الاستدعاء الذاتي والحلقة وجهان لقدرة واحدة: كل ذاتي يمكن كتابته بحلقة غالبًا. الذاتي يتألق في المشاكل المتفرعة والمتداخلة كالأشجار والتقسيم، والحلقة أبسط وأأمن في التكرار الخطي البسيط. الاختيار بحسب وضوح الفكرة وعمق النداءات المتوقع.",
    ],
    explanationEn: [
      "Imagine a Russian doll containing a smaller doll containing a smaller one, until the smallest doll that does not open. Recursion is like that: a function calls itself on a smaller problem, until the smallest problem whose answer is known directly, then answers combine on the way back up. Example: the sum from 1 to n equals n plus the sum up to n-1.",
      "Every recursive function needs two pillars: the base case, the smallest problem answered immediately with no new call, such as sum of 0 equals 0; and the shrinking step bringing you closer to the base each call, such as moving from n to n-1. Missing the base or not approaching it means endless calls until memory collapses.",
      "At each call the computer pushes a frame onto the call stack: a note remembering where it stopped and its values, waiting for the smaller call's answer. At the base, answers return frame by frame. Stack depth equals nested calls and has a limit; exceeding it is a stack overflow error.",
      "Recursion and loops are two faces of one power: most recursion can be written as a loop. Recursion shines in branching, nested problems like trees and splitting; loops are simpler and safer for plain linear repetition. Choose by idea clarity and expected call depth.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مجموع متداخل (Start here: an easy example first)",
          en: "Start here: an easy example first — a nested sum",
        },
        paragraphs: {
          ar: [
            "مجموع 1+2+3+4 يمكن رؤيته هكذا: 4 + مجموع(3)، ومجموع(3) = 3 + مجموع(2)، وهكذا حتى مجموع(0)=0. كل نداء ينتظر جواب الأصغر منه ثم يضيف رقمه. تتبّع النزول ثم الصعود على ورقة.",
            "شرح سطرًا سطرًا: (1) def تعرّف دالة sum_to تستقبل n. (2) إن كان n صفرًا فهذه حالة الأساس. (3) أعد 0 فورًا دون نداء جديد. (4) وإلا أعد n زائد نتيجة نداء الدالة نفسها على n-1 الأصغر. (5) نطبع مجموع 4 فيكون 10. لاحظ أن الدالة تنادي نفسها باسمها داخل جسمها؛ هذا هو الاستدعاء الذاتي بعينه.",
          ],
          en: [
            "The sum 1+2+3+4 can be seen as: 4 + sum(3), and sum(3) = 3 + sum(2), and so on until sum(0)=0. Each call waits for the smaller one's answer, then adds its number. Trace the descent then the ascent on paper.",
            "Line by line: (1) def defines sum_to receiving n. (2) If n is zero, this is the base case. (3) Return 0 immediately with no new call. (4) Otherwise return n plus the result of calling the same function on the smaller n-1. (5) Print the sum to 4, which is 10. Notice the function calls itself by name inside its body; that is recursion itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint("sum 1..4 =", sum_to(4))\nprint("sum 1..10 =", sum_to(10))',
          explanation: {
            ar: "مجموع ذاتي: أساس عند صفر وخطوة مصغّرة n-1.",
            en: "Recursive sum: base at zero, shrinking step n-1.",
          },
          expectedOutput: "sum 1..4 = 10\nsum 1..10 = 55",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الأساس والمصغّرة قبل الكود",
            en: "Tip: name the base and the shrink before code",
          },
          body: {
            ar: "قبل كتابة أي دالة ذاتية أجب كتابة: ما أصغر مشكلة وجوابها؟ وكيف تصغر المشكلة كل نداء؟ إن عجزت، فالفكرة غير ناضجة بعد.",
            en: "Before writing any recursive function answer in writing: what is the smallest problem and its answer? How does the problem shrink each call? If you cannot, the idea is not ripe yet.",
          },
        },
      },
      {
        title: {
          ar: "مكدس الاستدعاءات حيًا: نزول وصعود (The call stack live: down and back up)",
          en: "The call stack live: down and back up",
        },
        paragraphs: {
          ar: [
            "نضيف طباعة بمسافة بادئة تكبر مع العمق لنرى النداءات تنزل إلى الأساس ثم تعود بالأجوبة. كل سطر «call» إطار جديد على المكدس، وكل «return» إطار يُرفع ويُسلّم جوابه لمن انتظره.",
            "العاملية (Factorial) مثال كلاسيكي: 4! تعني 4×3×2×1، وذاتيًا n! = n × (n-1)! وأساسها 0! = 1. لاحظ أن البنية نفسها كبنية المجموع؛ تغيّرت العملية فقط.",
          ],
          en: [
            "We add printing with indentation growing by depth to see calls descend to the base then return with answers. Each “call” line is a new stack frame; each “return” lifts a frame and hands its answer to whoever waited.",
            "Factorial is the classic example: 4! means 4×3×2×1, and recursively n! = n × (n-1)! with base 0! = 1. Notice the same structure as the sum; only the operation changed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def factorial(n, depth=0):\n    print("  " * depth + f"call factorial({n})")\n    if n == 0:\n        print("  " * depth + "base case: return 1")\n        return 1\n    result = n * factorial(n - 1, depth + 1)\n    print("  " * depth + f"return {result}")\n    return result\n\nprint("4! =", factorial(4))',
          explanation: {
            ar: "عاملية ذاتية تطبع النزول إلى الأساس والصعود بالأجوبة.",
            en: "Recursive factorial printing descent to the base and ascent with answers.",
          },
          expectedOutput:
            "call factorial(4)\n  call factorial(3)\n    call factorial(2)\n      call factorial(1)\n        call factorial(0)\n        base case: return 1\n      return 1\n    return 2\n  return 6\nreturn 24\n4! = 24",
        },
        table: {
          title: {
            ar: "قرار: استدعاء ذاتي أم حلقة؟ (Decision: recursion or loop?)",
            en: "Decision: recursion or loop?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مشكلة متفرعة أو متداخلة",
                "ذاتي",
                "الفكرة تطابق البنية",
              ],
              cellsEn: [
                "Branching or nested problem",
                "Recursion",
                "The idea matches the structure",
              ],
            },
            {
              cellsAr: ["تكرار خطي بسيط طويل", "حلقة", "لا خطر فيض مكدس"],
              cellsEn: [
                "Long simple linear repetition",
                "Loop",
                "No stack-overflow risk",
              ],
            },
            {
              cellsAr: ["تقسيم المشكلة نصفين", "ذاتي", "كل نصف نسخة أصغر"],
              cellsEn: [
                "Splitting the problem in half",
                "Recursion",
                "Each half is a smaller copy",
              ],
            },
            {
              cellsAr: ["عمق نداءات بملايين", "حلقة", "المكدس له حدّ"],
              cellsEn: [
                "Millions of call depth",
                "Loop",
                "The stack has a limit",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قوة ذاتية وعندما ينهار المكدس (Recursive power and when the stack collapses)",
          en: "Recursive power and when the stack collapses",
        },
        paragraphs: {
          ar: [
            "القوة power(2, 5) تعني 2 مضروبة في نفسها 5 مرات، وذاتيًا: 2 × power(2, 4) وأساسها الأس صفر يساوي 1. البنية واحدة مجددًا: أساس ومصغّرة وتجميع. من يرى البنية يكتب عشرات الدوال الذاتية بسهولة.",
            "لكن عمق النداءات له حدّ في Python نحو ألف إطار افتراضيًا؛ sum_to(100000) ستنهار بفيض مكدس بينما الحلقة تنجزها. الذاتي أداة وضوح لا أداة عمق لا نهائي.",
          ],
          en: [
            "Power(2, 5) means 2 multiplied by itself 5 times, and recursively: 2 × power(2, 4) with base exponent zero equals 1. The same structure again: base, shrink, combine. Whoever sees the structure writes dozens of recursive functions easily.",
            "But call depth has a limit in Python, about a thousand frames by default; sum_to(100000) would collapse with stack overflow while a loop finishes it. Recursion is a clarity tool, not an infinite-depth tool.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def power(base, exponent):\n    if exponent == 0:\n        return 1\n    return base * power(base, exponent - 1)\n\nprint("2^5 =", power(2, 5))\nprint("3^4 =", power(3, 4))\nprint("5^0 =", power(5, 0))',
          explanation: {
            ar: "قوة ذاتية بأساس الأس صفر ومصغّرة إنقاص الأس.",
            en: "Recursive power with exponent-zero base and decrement shrink.",
          },
          expectedOutput: "2^5 = 32\n3^4 = 81\n5^0 = 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أساس مفقود يعني انهيارًا",
            en: "Warning: a missing base means collapse",
          },
          body: {
            ar: "دالة تنادي نفسها دون حالة أساس أو دون الاقتراب منها تنادي حتى يفيض المكدس. اختبر الأساس أولًا دائمًا: أصغر مدخلات يجب أن تجيب فورًا.",
            en: "A function calling itself with no base case or never approaching it calls until the stack overflows. Always test the base first: smallest input must answer immediately.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حالة الأساس",
          en: "Mistake: forgetting the base case",
        },
        body: {
          ar: "بلا أساس لا توقف أبدًا. اكتب الأساس أول سطر في الدالة واختبره بأصغر مدخلات.",
          en: "Without a base there is never a stop. Write the base as the function's first line and test it with the smallest input.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطوة لا تصغّر المشكلة",
          en: "Mistake: a step that does not shrink the problem",
        },
        body: {
          ar: "نداء sum_to(n) بدل n-1 يدور للأبد رغم وجود الأساس، لأنه لا يقترب منه أبدًا.",
          en: "Calling sum_to(n) instead of n-1 loops forever despite the base existing, because it never approaches it.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ذاتي لعمق هائل",
          en: "Mistake: recursion for enormous depth",
        },
        body: {
          ar: "مئة ألف نداء متداخل يفيض المكدس. التكرار الخطي الطويل مكانه الحلقة.",
          en: "A hundred thousand nested calls overflow the stack. Long linear repetition belongs in a loop.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّ تنازلي ذاتي (Exercise: recursive countdown)",
          en: "Exercise: recursive countdown",
        },
        prompt: {
          ar: "اكتب دالة countdown(n) تطبع من n إلى 1 ثم «انطلق!»، بحالة أساس عند صفر، واختبرها على 3.",
          en: "Write countdown(n) printing from n down to 1 then “launch!”, with a base case at zero, tested on 3.",
        },
        requirements: {
          ar: [
            "الأساس n == 0 يطبع الانطلاق ويعود.",
            "اطبع n قبل النداء الأصغر.",
          ],
          en: [
            "Base n == 0 prints launch and returns.",
            "Print n before the smaller call.",
          ],
        },
        hint: {
          ar: "الطباعة قبل النداء تنزل، وبعده تصعد؛ جرّب الموضعين ولاحظ الفرق.",
          en: "Printing before the call descends; after it ascends. Try both positions and notice the difference.",
        },
        solution: {
          language: "python",
          code: 'def countdown(n):\n    if n == 0:\n        print("launch!")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)',
          explanation: {
            ar: "نزول بالطباعة قبل النداء حتى الأساس عند صفر.",
            en: "Descending by printing before the call until the zero base.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مجموع قائمة ذاتيًا (Exercise: recursive list sum)",
          en: "Exercise: recursive list sum",
        },
        prompt: {
          ar: "اكتب دالة list_sum(items) تعيد مجموع قائمة ذاتيًا: الأساس قائمة فارغة، والمصغّرة أول عنصر زائد مجموع الباقي items[1:].",
          en: "Write list_sum(items) returning a list's sum recursively: base empty list, shrink first item plus sum of the rest items[1:].",
        },
        requirements: {
          ar: ["items[0] أول عنصر وitems[1:] الباقي.", "اختبر فارغة وطبيعية."],
          en: [
            "items[0] is the first item, items[1:] the rest.",
            "Test empty and normal lists.",
          ],
        },
        hint: {
          ar: "المشكلة تصغر عنصرًا واحدًا كل نداء حتى الفراغ.",
          en: "The problem shrinks by one item each call until empty.",
        },
        solution: {
          language: "python",
          code: "def list_sum(items):\n    if len(items) == 0:\n        return 0\n    return items[0] + list_sum(items[1:])\n\nprint(list_sum([]))\nprint(list_sum([10, 20, 30]))",
          explanation: {
            ar: "أساس الفراغ ومصغّرة حذف الأول: النتيجة 0 ثم 60.",
            en: "Empty base and drop-first shrink: results 0 then 60.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الذاتي: مشكلة كبيرة بنسخة أصغر من نفسها.",
      "ركنان: حالة أساس وخطوة مصغّرة تقترب منها.",
      "مكدس الاستدعاءات ينزل بالإطارات ويصعد بالأجوبة.",
      "العمق له حدّ؛ الطويل الخطي مكانه الحلقة.",
      "سمِّ الأساس والمصغّرة كتابة قبل أي كود.",
    ],
    takeawaysEn: [
      "Recursion: a big problem via a smaller copy of itself.",
      "Two pillars: a base case and a shrinking step approaching it.",
      "The call stack descends with frames and ascends with answers.",
      "Depth has a limit; long linear work belongs in a loop.",
      "Name the base and shrink in writing before any code.",
    ],
    glossary: [
      {
        term: "استدعاء ذاتي (Recursion)",
        definition: {
          ar: "استدعاء ذاتي: دالة تنادي نفسها على مشكلة أصغر.",
          en: "A function calling itself on a smaller problem.",
        },
      },
      {
        term: "حالة الأساس (Base case)",
        definition: {
          ar: "حالة الأساس: أصغر مشكلة تُجاب فورًا.",
          en: "The smallest problem answered immediately.",
        },
      },
      {
        term: "مكدس الاستدعاءات (Call stack)",
        definition: {
          ar: "مكدس الاستدعاءات: إطارات النداءات المنتظرة أجوبتها.",
          en: "Frames of calls waiting for their answers.",
        },
      },
      {
        term: "إطار (Frame)",
        definition: {
          ar: "إطار: ورقة تذكّر نداء واحد بقيمه وموضعه.",
          en: "A note remembering one call's values and place.",
        },
      },
      {
        term: "فيض المكدس (Stack overflow)",
        definition: {
          ar: "فيض المكدس: تجاوز عمق النداءات حدّ الذاكرة.",
          en: "Call depth exceeding the memory limit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — خوارزميات: استدعاء ذاتي\n# Sanad Academy — Algorithms: recursion\ndef sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\ndef factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(sum_to(10))\nprint(factorial(5))",
    quiz: [
      {
        questionAr: "دالة ذاتية بلا حالة أساس. ماذا يحدث؟",
        questionEn: "A recursive function with no base case. What happens?",
        optionsAr: [
          "نداءات لا تنتهي حتى فيض المكدس",
          "تجيب صفرًا تلقائيًا",
          "تتحول لحلقة",
          "تتوقف بعد نداء واحد",
        ],
        optionsEn: [
          "Endless calls until stack overflow",
          "It answers zero automatically",
          "It becomes a loop",
          "It stops after one call",
        ],
        answer: 0,
        explanationAr: "الأساس هو شرط التوقف الوحيد؛ غيابه دوران حتى الانهيار.",
        explanationEn:
          "The base is the only stopping condition; its absence loops until collapse.",
      },
      {
        questionAr: "في sum_to(4) كم إطارًا على المكدس عند أعمق نقطة؟",
        questionEn:
          "In sum_to(4), how many frames are on the stack at the deepest point?",
        optionsAr: [
          "إطار واحد",
          "5 إطارات: من 4 إلى 0",
          "4 إطارات",
          "10 إطارات",
        ],
        optionsEn: [
          "One frame",
          "5 frames: from 4 down to 0",
          "4 frames",
          "10 frames",
        ],
        answer: 1,
        explanationAr: "النداءات: 4 و3 و2 و1 و0 الأساس، خمسة إطارات منتظرة.",
        explanationEn: "Calls: 4, 3, 2, 1, and base 0, five waiting frames.",
      },
      {
        questionAr: "متى تختار الحلقة بدل الاستدعاء الذاتي؟",
        questionEn: "When do you choose a loop over recursion?",
        optionsAr: [
          "مشكلة متفرعة كشجرة",
          "تقسيم نصفين",
          "تكرار خطي طويل بعمق هائل",
          "دائمًا بلا استثناء",
        ],
        optionsEn: [
          "A branching problem like a tree",
          "Splitting in half",
          "Long linear repetition with enormous depth",
          "Always without exception",
        ],
        answer: 2,
        explanationAr:
          "الحلقة لا تستهلك إطارات مكدس، فتصلح للعمق الكبير الخطي.",
        explanationEn:
          "A loop consumes no stack frames, suiting large linear depth.",
      },
      {
        questionAr: "خطوة مصغّرة تنادي sum_to(n) بدل n-1 مع وجود أساس. الحكم؟",
        questionEn:
          "A shrinking step calls sum_to(n) instead of n-1, base present. Verdict?",
        optionsAr: [
          "صحيح وأسرع",
          "يجيب فورًا",
          "يضاعف النتيجة",
          "لا يقترب من الأساس أبدًا فيدور للأبد",
        ],
        optionsEn: [
          "Correct and faster",
          "Answers immediately",
          "Doubles the result",
          "It never approaches the base, so it loops forever",
        ],
        answer: 3,
        explanationAr: "وجود الأساس لا يكفي؛ يجب الاقتراب منه كل نداء.",
        explanationEn:
          "The base existing is not enough; each call must approach it.",
      },
    ],
  },
  {
    slug: "divide-and-conquer-merge-sort",
    titleAr: "فرّق تسد وفرز الدمج: قسّم ثم ادمج (Divide & conquer, merge sort)",
    titleEn: "Divide and conquer and merge sort: split, then merge",
    summaryAr:
      "نمط فرّق تسد (Divide and Conquer): قسّم المشكلة نصفين، حلّ كل نصف ذاتيًا، ثم ادمج الحلين. تطبيقه الأشهر فرز الدمج (Merge Sort) بكلفة O(n log n) تهزم الفرز البسيط على البيانات الكبيرة، مع خطوة دمج ستتقنها بتتبّع يدوي.",
    summaryEn:
      "The divide-and-conquer pattern: split the problem in half, solve each half recursively, then merge the solutions. Its most famous application is merge sort at O(n log n), beating simple sorts on big data, with a merge step you will master by hand tracing.",
    duration: "105 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: الاستدعاء الذاتي وحالة الأساس والمكدس.",
      "فرز بسيط وكلفته O(n²) من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "Previous lesson: recursion, base case, and the stack.",
      "Simple sorting and its O(n²) cost from unit one.",
    ],
    objectivesAr: [
      "شرح نمط فرّق تسد بمراحله الثلاث.",
      "تنفيذ خطوة دمج قائمتين مرتبتين بمؤشرين.",
      "كتابة فرز الدمج ذاتيًا واختباره عند الحدود.",
      "شرح لماذا الكلفة O(n log n) بلغة المستويات.",
      "مقارنة فرز الدمج بالبسيط ذاكرة واستقرارًا.",
    ],
    objectivesEn: [
      "Explain divide and conquer in its three phases.",
      "Implement merging two sorted lists with two pointers.",
      "Write merge sort recursively and test its boundaries.",
      "Explain why cost is O(n log n) in levels language.",
      "Compare merge sort with simple sorts on memory and stability.",
    ],
    explanationAr: [
      "فرّق تسد (Divide and Conquer) نمط تصميم من ثلاث مراحل: قسّم (Divide) المشكلة لأجزاء أصغر، تغلّب (Conquer) على كل جزء ذاتيًا حتى الأساس، ادمج (Combine) الحلول الجزئية في حل كامل. البحث الثنائي تقسيم بلا دمج، وفرز الدمج تقسيم مع دمج، وكلاهما يستثمر الاستدعاء الذاتي.",
      "فرز الدمج (Merge Sort): قسّم القائمة نصفين حتى عناصر مفردة، وهي مرتبة بداهة، ثم ادمج كل زوج مرتب في قائمة مرتبة أكبر. قلب الخوارزمية خطوة الدمج (Merge): مؤشران على أول كل قائمة مرتبة، خذ الأصغر وحرّك مؤشره، كرر حتى تنفد إحداهما ثم ألحق الباقي. دمج قائمتين مجموعهما n يكلف n خطوة فقط.",
      "لماذا O(n log n)؟ التقسيم ينصّف حتى المفردات في نحو log n مستوى، وفي كل مستوى عمل الدمج الكلي n خطوة لأن كل عنصر يُلمس مرة في مستواه. إذن n خطوة في log n مستوى يساوي n log n. عند مليون عنصر نحو 20 مليون خطوة بدل تريليون الفرز البسيط.",
      "فرز الدمج مستقر ويضمن O(n log n) حتى في أسوأ حالة، لكنه يحتاج ذاكرة إضافية O(n) لقوائم الدمج. sorted في Python أذكى منه عمليًا لكنها بنفس عائلة الكلفة والاستقرار. فهم الدمج يفتح باب خوارزميات كثيرة: دمج ملفات، عدّ الانقلابات، وفرز خارجي على أقراص.",
    ],
    explanationEn: [
      "Divide and conquer is a design pattern in three phases: divide the problem into smaller parts, conquer each part recursively down to the base, and combine partial solutions into a full one. Binary search is division without combining; merge sort is division with combining; both invest recursion.",
      "Merge sort: split the list in halves until single items, trivially sorted, then merge each sorted pair into a bigger sorted list. The heart is the merge step: two pointers at the fronts of two sorted lists, take the smaller and advance its pointer, repeat until one runs out, then append the rest. Merging two lists totaling n costs only n steps.",
      "Why O(n log n)? Splitting halves down to singles in about log n levels, and at each level total merge work is n steps because each item is touched once at its level. So n steps across log n levels equals n log n. At a million items about 20 million steps instead of simple sorting's trillion.",
      "Merge sort is stable and guarantees O(n log n) even in the worst case, but needs O(n) extra memory for merge lists. Python's sorted is smarter in practice but of the same cost and stability family. Understanding merge opens many algorithms: file merging, inversion counting, external sorting on disks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دمج قائمتين مرتبتين (Start here: an easy example first)",
          en: "Start here: an easy example first — merging two sorted lists",
        },
        paragraphs: {
          ar: [
            "قائمتان مرتبتان [2, 5, 8] و[1, 4, 9]. قارن الأولين 2 و1 خذ 1. قارن 2 و4 خذ 2. قارن 5 و4 خذ 4. قارن 5 و9 خذ 5. قارن 8 و9 خذ 8. بقي 9 ألحقه. النتيجة مرتبة وبست خطوات فقط لستة عناصر.",
            "شرح سطرًا سطرًا: (1) left وright قائمتان مرتبتان شرطًا. (2) merged نتيجة فارغة، وi وj مؤشران يبدآن صفرًا. (3) while ما دام في القائمتين عناصر. (4) إن كان أول اليسار أصغر أو يساوي، خذه وحرّك i؛ المساواة لليسار تحفظ الاستقرار. (5) وإلا خذ أول اليمين وحرّك j. (6) ألحق ما تبقى من أي قائمة بـextend. (7) اطبع المدموجة.",
          ],
          en: [
            "Two sorted lists [2, 5, 8] and [1, 4, 9]. Compare fronts 2 and 1, take 1. Compare 2 and 4, take 2. Compare 5 and 4, take 4. Compare 5 and 9, take 5. Compare 8 and 9, take 8. Append the remaining 9. Sorted result in just six steps for six items.",
            "Line by line: (1) left and right are sorted lists, a requirement. (2) merged is an empty result; i and j are pointers starting at zero. (3) while both lists still have items. (4) If left's front is smaller or equal, take it and advance i; equality to the left preserves stability. (5) Otherwise take right's front and advance j. (6) Append whatever remains from either list with extend. (7) Print the merged list.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "left = [2, 5, 8]\nright = [1, 4, 9]\nmerged = []\ni = j = 0\nwhile i < len(left) and j < len(right):\n    if left[i] <= right[j]:\n        merged.append(left[i])\n        i = i + 1\n    else:\n        merged.append(right[j])\n        j = j + 1\nmerged.extend(left[i:])\nmerged.extend(right[j:])\nprint(merged)",
          explanation: {
            ar: "دمج بمؤشرين: خذ الأصغر من الأولين دائمًا.",
            en: "Merging with two pointers: always take the smaller front.",
          },
          expectedOutput: "[1, 2, 4, 5, 8, 9]",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: ثابت الدمج", en: "Tip: the merge invariant" },
          body: {
            ar: "في كل لحظة: merged مرتبة وتحمل أصغر العناصر المأخوذة، وكل ما تبقى أكبر من آخرها أو يساويه. بهذا الثابت تثق بالدمج دون تجربة كل الحالات.",
            en: "At every moment: merged is sorted and holds the smallest taken items, and everything remaining is at least its last item. With this invariant you trust merging without trying all cases.",
          },
        },
      },
      {
        title: {
          ar: "فرز الدمج كاملًا: تقسيم ذاتي ودمج (Full merge sort: recursive split and merge)",
          en: "Full merge sort: recursive split and merge",
        },
        paragraphs: {
          ar: [
            "الآن نغلّف: إن كانت القائمة عنصرًا أو فارغة فهي مرتبة، هذا الأساس. وإلا قسّم عند المنتصف، افرز كل نصف ذاتيًا، ثم ادمج النصفين المرتبين بخطوة الدمج السابقة. ثلاث مراحل فرّق تسد ظاهرة في الكود سطرًا سطرًا.",
            "اختبره على معكوسة ومكررة وفارغة ومفردة وشبه مرتبة. لاحظ أننا لا نغيّر القائمة الأصلية؛ كل دمج يبني قائمة جديدة، وهي كلفة الذاكرة O(n) التي تحدثنا عنها.",
          ],
          en: [
            "Now we wrap it: if the list has one item or is empty it is sorted, the base. Otherwise split at the middle, sort each half recursively, then merge the sorted halves with the previous merge step. The three divide-and-conquer phases are visible in code line by line.",
            "Test it on reversed, duplicated, empty, single, and nearly sorted lists. Notice we never mutate the original list; each merge builds a new list, the O(n) memory cost we discussed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def merge(left, right):\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i])\n            i = i + 1\n        else:\n            merged.append(right[j])\n            j = j + 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged\n\ndef merge_sort(items):\n    if len(items) <= 1:\n        return list(items)\n    mid = len(items) // 2\n    left = merge_sort(items[:mid])\n    right = merge_sort(items[mid:])\n    return merge(left, right)\n\nprint(merge_sort([5, 2, 4, 1]))\nprint(merge_sort([9, 7, 7, 3]))\nprint(merge_sort([]))\nprint(merge_sort([42]))",
          explanation: {
            ar: "فرز دمج كامل: أساس مفرد وتقسيم ودمج بمؤشرين.",
            en: "Complete merge sort: single base, split, two-pointer merge.",
          },
          expectedOutput: "[1, 2, 4, 5]\n[3, 7, 7, 9]\n[]\n[42]",
        },
        table: {
          title: {
            ar: "قرار: فرز دمج أم بسيط أم جاهز؟ (Decision: merge, simple, or built-in?)",
            en: "Decision: merge, simple, or built-in?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات كبيرة وضمان أسوأ حالة",
                "فرز الدمج",
                "O(n log n) دائمًا ومستقر",
              ],
              cellsEn: [
                "Big data, worst-case guarantee",
                "Merge sort",
                "Always O(n log n), stable",
              ],
            },
            {
              cellsAr: ["قائمة صغيرة شبه مرتبة", "الإدراج", "بساطة وعمل قليل"],
              cellsEn: [
                "Small nearly sorted list",
                "Insertion",
                "Simplicity and little work",
              ],
            },
            {
              cellsAr: [
                "عمل حقيقي في Python",
                "sorted الجاهزة",
                "مختبرة ومستقرة وسريعة",
              ],
              cellsEn: [
                "Real work in Python",
                "Built-in sorted",
                "Tested, stable, fast",
              ],
            },
            {
              cellsAr: [
                "ذاكرة ضيقة جدًا",
                "فرز في المكان لاحقًا",
                "الدمج يحتاج O(n) إضافية",
              ],
              cellsEn: [
                "Very tight memory",
                "In-place sort later",
                "Merge needs O(n) extra",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مستويات التقسيم: لماذا n log n؟ (Split levels: why n log n?)",
          en: "Split levels: why n log n?",
        },
        paragraphs: {
          ar: [
            "قائمة 8 عناصر: مستوى تقسيم 4+4، ثم 2+2+2+2، ثم مفردات. ثلاثة مستويات دمج، وفي كل مستوى تلمس الدمجات العناصر الثمانية كلها مرة واحدة. إذن 8×3=24 وحدة عمل، وهي n log n لأن log2(8)=3.",
            "الكود يطبع شجرة التقسيم بمسافات بادئة لترى المستويات. كل سطر نداء ذاتي على نصف أصغر حتى الأساس المفرد.",
          ],
          en: [
            "An 8-item list: split level 4+4, then 2+2+2+2, then singles. Three merge levels, and at each level merges touch all eight items once. So 8×3=24 work units, which is n log n because log2(8)=3.",
            "The code prints the split tree with indentation so you see the levels. Each line is a recursive call on a smaller half down to the single base.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def show_split(items, depth=0):\n    print("  " * depth + str(items))\n    if len(items) <= 1:\n        return\n    mid = len(items) // 2\n    show_split(items[:mid], depth + 1)\n    show_split(items[mid:], depth + 1)\n\nshow_split([5, 2, 4, 1, 8, 3, 7, 6])',
          explanation: {
            ar: "شجرة تقسيم فرز الدمج بمستوياتها الثلاثة.",
            en: "Merge sort's split tree with its three levels.",
          },
          expectedOutput:
            "[5, 2, 4, 1, 8, 3, 7, 6]\n  [5, 2, 4, 1]\n    [5, 2]\n      [5]\n      [2]\n    [4, 1]\n      [4]\n      [1]\n  [8, 3, 7, 6]\n    [8, 3]\n      [8]\n      [3]\n    [7, 6]\n      [7]\n      [6]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معادلة التكرار بلا خوف",
            en: "Note: the recurrence without fear",
          },
          body: {
            ar: "يصف العلماء كلفة الدمج بـT(n) = 2T(n/2) + n: نصفان ذاتيان زائد دمج خطي. حلّها n log n كما رأيت بالمستويات، دون برهان رسمي هنا.",
            en: "Scientists describe merge cost as T(n) = 2T(n/2) + n: two recursive halves plus linear merge. Its solution is n log n as you saw with levels, no formal proof here.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دمج قائمتين غير مرتبتين",
          en: "Mistake: merging two unsorted lists",
        },
        body: {
          ar: "خطوة الدمج تفترض ترتيب كل قائمة؛ بلا ترتيب لا ضمان أن الأصغر في المقدمة، فتخرج نتيجة غير مرتبة.",
          en: "The merge step assumes each list is sorted; without it the smallest may not be at the front, producing unsorted output.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان إلحاق الباقي بعد نفاد قائمة",
          en: "Mistake: forgetting to append the remainder",
        },
        body: {
          ar: "عند نفاد إحدى القائمتين تبقى عناصر في الأخرى مرتبة جاهزة؛ إهمال extend يفقد عناصر من النتيجة.",
          en: "When one list runs out, items remain in the other already sorted; skipping extend loses items from the result.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تجاهل كلفة الذاكرة",
          en: "Mistake: ignoring memory cost",
        },
        body: {
          ar: "فرز الدمج يبني قوائم جديدة بذاكرة O(n). في بيئة ذاكرة ضيقة قد يفضَّل فرز في المكان رغم مخاطره.",
          en: "Merge sort builds new lists with O(n) memory. In tight-memory settings an in-place sort may be preferred despite its risks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دمج تنازلي (Exercise: descending merge)",
          en: "Exercise: descending merge",
        },
        prompt: {
          ar: "عدّل خطوة الدمج لدمج قائمتين مرتبتين تنازليًا في نتيجة تنازلية، واختبرها على [9, 5, 2] و[8, 4, 1].",
          en: "Modify the merge step to merge two descending lists into a descending result, testing on [9, 5, 2] and [8, 4, 1].",
        },
        requirements: {
          ar: ["خذ الأكبر من الأولين كل مرة.", "توقّع [9, 8, 5, 4, 2, 1]."],
          en: [
            "Take the larger front each time.",
            "Expect [9, 8, 5, 4, 2, 1].",
          ],
        },
        hint: {
          ar: "اقلب مقارنة الأصغر إلى الأكبر مع بقاء البنية.",
          en: "Flip the smaller comparison to larger, keeping the structure.",
        },
        solution: {
          language: "python",
          code: "def merge_desc(left, right):\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] >= right[j]:\n            merged.append(left[i])\n            i = i + 1\n        else:\n            merged.append(right[j])\n            j = j + 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged\n\nprint(merge_desc([9, 5, 2], [8, 4, 1]))",
          explanation: {
            ar: "قلب المقارنة يدمج تنازليًا بنفس المؤشرين.",
            en: "Flipping the comparison merges descending with the same pointers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز دمج بعدّ المقارنات (Exercise: merge sort counting comparisons)",
          en: "Exercise: merge sort counting comparisons",
        },
        prompt: {
          ar: "أضف عدّاد مقارنات عالميًا لفرز الدمج واختبره على 16 عنصرًا معكوسًا، وقارن العدد بـn log n.",
          en: "Add a global comparison counter to merge sort, test on 16 reversed items, and compare the count with n log n.",
        },
        requirements: {
          ar: ["عدّ كل مقارنة في خطوة الدمج.", "16×4=64 حدّ تقريبي للمقارنة."],
          en: [
            "Count each comparison in the merge step.",
            "16×4=64 is the rough comparison bound.",
          ],
        },
        hint: {
          ar: "استخدم قائمة من عنصر واحد كعدّاد قابل للتعديل داخل الدوال.",
          en: "Use a one-item list as a mutable counter inside functions.",
        },
        solution: {
          language: "python",
          code: 'comparisons = [0]\n\ndef merge(left, right):\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        comparisons[0] = comparisons[0] + 1\n        if left[i] <= right[j]:\n            merged.append(left[i])\n            i = i + 1\n        else:\n            merged.append(right[j])\n            j = j + 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged\n\ndef merge_sort(items):\n    if len(items) <= 1:\n        return list(items)\n    mid = len(items) // 2\n    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))\n\nprint(merge_sort(list(range(16, 0, -1))))\nprint("comparisons:", comparisons[0])',
          explanation: {
            ar: "مقارنات أقل بكثير من 256 التي يهدد بها O(n²).",
            en: "Far fewer comparisons than the 256 threatened by O(n²).",
          },
        },
      },
    ],
    takeawaysAr: [
      "فرّق تسد: قسّم وتغلّب ذاتيًا وادمج.",
      "خطوة الدمج بمؤشرين تكلف n فقط لقائمتين مرتبتين.",
      "مستويات log n في عمل n تساوي O(n log n).",
      "مستقر ومضمون الأسوأ، بذاكرة إضافية O(n).",
      "الأساس مفرد أو فارغ، والباقي يُلحق بعد النفاد.",
    ],
    takeawaysEn: [
      "Divide and conquer: split, conquer recursively, combine.",
      "Two-pointer merge costs only n for two sorted lists.",
      "log n levels of n work equals O(n log n).",
      "Stable with guaranteed worst case, at O(n) extra memory.",
      "Base is single or empty; append the remainder after exhaustion.",
    ],
    glossary: [
      {
        term: "فرّق تسد (Divide and conquer)",
        definition: {
          ar: "فرّق تسد: تقسيم المشكلة وحل أجزائها ودمج الحلول.",
          en: "Splitting a problem, solving parts, combining solutions.",
        },
      },
      {
        term: "فرز الدمج (Merge sort)",
        definition: {
          ar: "فرز الدمج: تقسيم نصفين ودمج مرتب بكلفة n log n.",
          en: "Halving and sorted merging at n log n cost.",
        },
      },
      {
        term: "دمج (Merge)",
        definition: {
          ar: "دمج: ضم قائمتين مرتبتين في مرتبة واحدة بمؤشرين.",
          en: "Combining two sorted lists into one with two pointers.",
        },
      },
      {
        term: "مؤشر (Pointer)",
        definition: {
          ar: "مؤشر: فهرس يتحرك على عناصر قائمة.",
          en: "An index moving over a list's items.",
        },
      },
      {
        term: "مستوى (Level)",
        definition: {
          ar: "مستوى: طبقة تقسيم واحدة في شجرة النداءات.",
          en: "One split layer in the call tree.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — خوارزميات: فرز الدمج\n# Sanad Academy — Algorithms: merge sort\ndef merge(left, right):\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i])\n            i = i + 1\n        else:\n            merged.append(right[j])\n            j = j + 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged\n\ndef merge_sort(items):\n    if len(items) <= 1:\n        return list(items)\n    mid = len(items) // 2\n    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))\n\nprint(merge_sort([5, 2, 4, 1, 8, 3]))",
    quiz: [
      {
        questionAr: "دمج قائمتين مرتبتين مجموعهما 100 عنصر. أقصى خطوات تقريبًا؟",
        questionEn:
          "Merging two sorted lists totaling 100 items. Maximum steps approximately?",
        optionsAr: ["نحو 100 خطوة", "نحو 10000 خطوة", "7 خطوات", "خطوة واحدة"],
        optionsEn: [
          "About 100 steps",
          "About 10000 steps",
          "7 steps",
          "One step",
        ],
        answer: 0,
        explanationAr: "كل خطوة تأخذ عنصرًا واحدًا للمدموجة، فالدمج خطي O(n).",
        explanationEn:
          "Each step takes one item into the merged list, so merging is linear O(n).",
      },
      {
        questionAr: "لماذا كلفة فرز الدمج O(n log n)؟",
        questionEn: "Why is merge sort O(n log n)?",
        optionsAr: [
          "يقارن كل زوج",
          "مستويات تقسيم log n وفي كل مستوى عمل دمج n",
          "يستخدم ذاكرة كبيرة",
          "يفرز مرتين",
        ],
        optionsEn: [
          "It compares every pair",
          "log n split levels with n merge work at each level",
          "It uses large memory",
          "It sorts twice",
        ],
        answer: 1,
        explanationAr:
          "n عملًا في كل مستوى مضروبًا في log n مستوى يساوي n log n.",
        explanationEn: "n work per level times log n levels equals n log n.",
      },
      {
        questionAr:
          "نفدت القائمة اليسرى في الدمج وبقيت عناصر يمنى. التصرف الصحيح؟",
        questionEn:
          "The left list ran out during merging with right items remaining. Correct action?",
        optionsAr: [
          "حذف الباقي",
          "إعادة الدمج من البداية",
          "إلحاق الباقي كما هو لأنه مرتب أصلًا",
          "فرز الباقي فقاعيًا",
        ],
        optionsEn: [
          "Delete the remainder",
          "Restart merging",
          "Append the remainder as-is because it is already sorted",
          "Bubble-sort the remainder",
        ],
        answer: 2,
        explanationAr: "الباقي مرتب وكل عناصره أكبر من المدموجة أو تساويها.",
        explanationEn:
          "The remainder is sorted and all its items are at least the merged ones.",
      },
      {
        questionAr: "عيب فرز الدمج الرئيس مقابل فرز في المكان؟",
        questionEn: "Merge sort's main drawback versus an in-place sort?",
        optionsAr: [
          "غير مستقر",
          "أسوأ حالة تربيعية",
          "لا يعمل على المكررات",
          "ذاكرة إضافية O(n) لقوائم الدمج",
        ],
        optionsEn: [
          "Unstable",
          "Quadratic worst case",
          "Fails on duplicates",
          "O(n) extra memory for merge lists",
        ],
        answer: 3,
        explanationAr: "هو مستقر ومضمون n log n، لكنه يدفع ذاكرة إضافية خطية.",
        explanationEn:
          "It is stable with guaranteed n log n, but pays linear extra memory.",
      },
    ],
  },
  {
    slug: "quicksort-and-choosing-sorts",
    titleAr:
      "فرز سريع ومحور واختيار الفرز المناسب (Quicksort & choosing sorts)",
    titleEn: "Quicksort, pivots, and choosing the right sort",
    summaryAr:
      "الفرز السريع (Quicksort) يختار عنصرًا محوريًا (Pivot) ويقسم الباقي حوله: أصغر يسارًا وأكبر يمينًا، ثم يفرز الجانبين ذاتيًا. سريع عمليًا وفي المكان، لكن محورًا سيئًا يجعله تربيعيًا؛ ستتعلم التقسيم والتخفيف العشوائي وجدول اختيار الفرز.",
    summaryEn:
      "Quicksort picks a pivot item and partitions the rest around it: smaller left, larger right, then sorts both sides recursively. Fast in practice and in place, but a bad pivot makes it quadratic; you will learn partitioning, randomized defense, and a sort-choice table.",
    duration: "105 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدرس السابق: فرّق تسد وفرز الدمج وكلفته.",
      "الاستدعاء الذاتي وحالة الأساس.",
    ],
    prerequisitesEn: [
      "Previous lesson: divide and conquer, merge sort and its cost.",
      "Recursion and the base case.",
    ],
    objectivesAr: [
      "شرح المحور والتقسيم حوله بتتبّع يدوي.",
      "كتابة فرز سريع تعليمي واضح واختباره.",
      "شرح أسوأ حالة المحور السيئ وكيف يحدث.",
      "استخدام محور عشوائي أو وسيط ثلاثة للتخفيف.",
      "اختيار فرز مناسب بحسب الحجم والذاكرة والاستقرار.",
    ],
    objectivesEn: [
      "Explain the pivot and partitioning around it by hand tracing.",
      "Write a clear educational quicksort and test it.",
      "Explain the bad-pivot worst case and how it happens.",
      "Use a random pivot or median-of-three as defense.",
      "Choose a suitable sort by size, memory, and stability.",
    ],
    explanationAr: [
      "الفرز السريع (Quicksort) فرّق تسد بترتيب معكوس للدمج: العمل قبل التقسيم لا بعده. اختر عنصرًا محوريًا (Pivot)، وقسّم (Partition) الباقي: كل أصغر من المحور يسارًا وكل أكبر أو يساويه يمينًا، فيصبح المحور في مكانه النهائي الصحيح. ثم افرز الجانبين ذاتيًا؛ لا دمج لازم لأن الجانبين حول المحور أصلًا.",
      "جودة المحور تقرر كل شيء: محور قريب من الوسيط يقسم نصفين متوازنين فتكون الكلفة O(n log n) كالدمج. محور هو الأصغر أو الأكبر دائمًا يقسم جانبًا فارغًا وآخر n-1، فتتدهور الكلفة إلى O(n²). قائمة مرتبة مع محور أول عنصر هي الفخ الكلاسيكي.",
      "الدفاع العملي: محور عشوائي (Randomized Pivot) يجعل أسوأ حالة احتمالًا ضئيلًا لا فخًا مضمونًا، أو وسيط ثلاثة عناصر (أول وأوسط وآخر). بهذا يصبح الفرز السريع في المكان بذاكرة مكدس O(log n) غالبًا، وأسرع عمليًا من الدمج في كثير من الحالات لقلة النسخ.",
      "في العمل الحقيقي نادرًا تكتب فرزًا بنفسك: sorted في Python ومثيلاتها في اللغات مختبرة ومستقرة وسريعة. لكن فهم المحور والتقسيم يفيدك في اختيار العنصر الأصغر رقم k دون فرز كامل، وفي مقابلات العمل، وفي الحكم على مكتبات الفرز وحدودها.",
    ],
    explanationEn: [
      "Quicksort is divide and conquer in reverse order to merge: work before splitting, not after. Pick a pivot item and partition the rest: everything smaller than the pivot goes left, everything larger or equal goes right, so the pivot lands in its final correct place. Then sort both sides recursively; no merge is needed because the sides already surround the pivot.",
      "Pivot quality decides everything: a pivot near the median splits balanced halves for O(n log n) cost like merge. A pivot always smallest or largest splits an empty side and an n-1 side, degrading cost to O(n²). A sorted list with first-item pivot is the classic trap.",
      "Practical defense: a randomized pivot makes the worst case a tiny probability instead of a guaranteed trap, or median-of-three (first, middle, last). Then quicksort works in place with usually O(log n) stack memory, and is practically faster than merge in many cases due to less copying.",
      "In real work you rarely write a sort yourself: Python's sorted and its counterparts are tested, stable, and fast. But understanding pivot and partition helps you select the k-th smallest without full sorting, in job interviews, and in judging sorting libraries and their limits.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — محور يقسم (Start here: an easy example first)",
          en: "Start here: an easy example first — a pivot partitions",
        },
        paragraphs: {
          ar: [
            "قائمة [5, 2, 8, 1, 9, 3] والمحور أول عنصر 5. الأصغر منه: 2 و1 و3 يسارًا. الأكبر أو المساوي: 8 و9 يمينًا. النتيجة الجزئية [2, 1, 3, 5, 8, 9] والمحور 5 في مكانه النهائي لأن ثلاثة أصغر منه قبله. الآن افرز الجانبين بنفس الطريقة.",
            "شرح سطرًا سطرًا: (1) numbers قائمتنا. (2) pivot أول عنصر. (3) left كل عنصر أصغر من المحور، بصيغة قائمة مختصرة (List Comprehension) تقرأ: خذ x من الباقي إن كان أصغر. (4) right كل أكبر أو يساوي. (5) اطبع الجانبين والمحور بينهما. هذه النسخة التعليمية تبني قوائم جديدة للوضوح؛ النسخة الاحترافية تقسم في المكان.",
          ],
          en: [
            "List [5, 2, 8, 1, 9, 3] with pivot the first item, 5. Smaller than it: 2, 1, 3 to the left. Larger or equal: 8, 9 to the right. Partial result [2, 1, 3, 5, 8, 9] with pivot 5 in its final place because three smaller items precede it. Now sort both sides the same way.",
            "Line by line: (1) numbers is our list. (2) pivot is the first item. (3) left is every item smaller than the pivot, in list-comprehension form reading: take x from the rest if smaller. (4) right is every larger or equal. (5) Print both sides with the pivot between. This educational version builds new lists for clarity; the professional version partitions in place.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [5, 2, 8, 1, 9, 3]\npivot = numbers[0]\nleft = [x for x in numbers[1:] if x < pivot]\nright = [x for x in numbers[1:] if x >= pivot]\nprint("left:", left)\nprint("pivot:", pivot)\nprint("right:", right)',
          explanation: {
            ar: "تقسيم حول محور: أصغر يسارًا وأكبر يمينًا.",
            en: "Partitioning around a pivot: smaller left, larger right.",
          },
          expectedOutput: "left: [2, 1, 3]\npivot: 5\nright: [8, 9]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المحور في مكانه النهائي",
            en: "Tip: the pivot is in its final place",
          },
          body: {
            ar: "بعد التقسيم لا يتحرك المحور أبدًا؛ كل الأصغر قبله وكل الأكبر بعده. هذه ملاحظة الفرز السريع الجوهرية.",
            en: "After partitioning the pivot never moves; all smaller are before it and all larger after. This is quicksort's essential observation.",
          },
        },
      },
      {
        title: {
          ar: "فرز سريع كامل بمحور عشوائي (Full quicksort with a random pivot)",
          en: "Full quicksort with a random pivot",
        },
        paragraphs: {
          ar: [
            "نغلّف التقسيم ذاتيًا: أساس عنصر أو فارغ، وإلا اختر محورًا عشوائيًا من القائمة، قسّم حوله، افرز الجانبين، واجمع يسارًا ثم المحور ثم يمينًا. العشوائية تمنع فخ القائمة المرتبة مع محور أول عنصر.",
            "لاحظ أننا نستبعد نسخة واحدة من المحور من الجانبين باستخدام موضعه، حتى لا تضيع التكرارات المساوية له: الأصغر يسارًا والباقي عدا المحور نفسه يمينًا. اختبر مكررات وفارغة ومعكوسة.",
          ],
          en: [
            "We wrap partitioning recursively: base single or empty; otherwise pick a random pivot from the list, partition around it, sort both sides, and combine left, pivot, right. Randomness prevents the sorted-list trap with a first-item pivot.",
            "Notice we exclude one copy of the pivot from both sides using its position, so duplicates equal to it are not lost: smaller go left, the rest except the pivot itself go right. Test duplicates, empty, and reversed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\n\ndef quicksort(items):\n    if len(items) <= 1:\n        return list(items)\n    pivot_index = random.randrange(len(items))\n    pivot = items[pivot_index]\n    rest = items[:pivot_index] + items[pivot_index + 1:]\n    left = [x for x in rest if x < pivot]\n    right = [x for x in rest if x >= pivot]\n    return quicksort(left) + [pivot] + quicksort(right)\n\nrandom.seed(7)\nprint(quicksort([5, 2, 8, 1, 9, 3]))\nprint(quicksort([4, 4, 1, 4]))\nprint(quicksort([]))\nprint(quicksort([9, 7, 5, 3]))",
          explanation: {
            ar: "فرز سريع تعليمي بمحور عشوائي يحفظ التكرارات.",
            en: "Educational quicksort with a random pivot preserving duplicates.",
          },
          expectedOutput: "[1, 2, 3, 5, 8, 9]\n[1, 4, 4, 4]\n[]\n[3, 5, 7, 9]",
        },
        table: {
          title: {
            ar: "قرار: أي فرز أختار؟ (Decision: which sort do I choose?)",
            en: "Decision: which sort do I choose?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عمل حقيقي عام",
                "sorted الجاهزة",
                "مستقرة ومختبرة وسريعة",
              ],
              cellsEn: [
                "General real work",
                "Built-in sorted",
                "Stable, tested, fast",
              ],
            },
            {
              cellsAr: [
                "ضمان أسوأ حالة واستقرار",
                "فرز الدمج",
                "n log n دائمًا بذاكرة إضافية",
              ],
              cellsEn: [
                "Worst-case guarantee and stability",
                "Merge sort",
                "Always n log n with extra memory",
              ],
            },
            {
              cellsAr: [
                "ذاكرة ضيقة وسرعة عملية",
                "فرز سريع في المكان",
                "نسخ قليل ومحور عشوائي",
              ],
              cellsEn: [
                "Tight memory, practical speed",
                "In-place quicksort",
                "Little copying, random pivot",
              ],
            },
            {
              cellsAr: ["صغير أو شبه مرتب", "الإدراج", "بساطة وعمل قليل"],
              cellsEn: [
                "Small or nearly sorted",
                "Insertion",
                "Simplicity and little work",
              ],
            },
            {
              cellsAr: [
                "أصغر عنصر رقم k فقط",
                "تقسيم سريع لاحقًا",
                "لا حاجة لفرز كامل",
              ],
              cellsEn: [
                "Only the k-th smallest",
                "Quickselect later",
                "No full sort needed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فخ المحور السيئ بأرقام (The bad-pivot trap in numbers)",
          en: "The bad-pivot trap in numbers",
        },
        paragraphs: {
          ar: [
            "قائمة مرتبة [1..8] ومحور أول عنصر دائمًا: كل تقسيم جانب فارغ وآخر أصغر بواحد، فمقارنات 7+6+5+... تساوي 28 وهي n²/2 تقريبًا. نفس الخوارزمية على بيانات مخلوطة بمحور جيد تقارن أقل بكثير. البيانات والاختيار يصنعان الكلفة.",
            "الكود يعدّ مقارنات التقسيم في الحالتين: محور أول على مرتبة، ومحور أوسط على نفس القائمة. قارن الرقمين واشرح الفرق بفكرة توازن الجانبين.",
          ],
          en: [
            "Sorted list [1..8] with always-first pivot: each partition has an empty side and one smaller by one, so comparisons 7+6+5+... equal 28, about n²/2. The same algorithm on shuffled data with a good pivot compares far less. Data and choice make the cost.",
            "The code counts partition comparisons in both cases: first pivot on sorted, middle pivot on the same list. Compare the numbers and explain the difference by side balance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def quicksort_count(items, choose_middle):\n    if len(items) <= 1:\n        return list(items), 0\n    index = len(items) // 2 if choose_middle else 0\n    pivot = items[index]\n    rest = items[:index] + items[index + 1:]\n    left = [x for x in rest if x < pivot]\n    right = [x for x in rest if x >= pivot]\n    sorted_left, count_left = quicksort_count(left, choose_middle)\n    sorted_right, count_right = quicksort_count(right, choose_middle)\n    total = len(rest) + count_left + count_right\n    return sorted_left + [pivot] + sorted_right, total\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\nprint("first pivot:", quicksort_count(numbers, False))\nprint("middle pivot:", quicksort_count(numbers, True))',
          explanation: {
            ar: "عدّ مقارنات محور سيئ مقابل محور أوسط متوازن.",
            en: "Counting comparisons of a bad pivot versus a balanced middle pivot.",
          },
          expectedOutput:
            "first pivot: ([1, 2, 3, 4, 5, 6, 7, 8], 28)\nmiddle pivot: ([1, 2, 3, 4, 5, 6, 7, 8], 13)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيانات مرتبة فخ شائع",
            en: "Warning: sorted data is a common trap",
          },
          body: {
            ar: "بيانات العالم الحقيقي شبه مرتبة غالبًا؛ محور أول أو أخير عنصر يحوّل الفرز السريع لتربيعي عليها. العشوائي أو وسيط الثلاثة دفاعك.",
            en: "Real-world data is often nearly sorted; a first or last pivot turns quicksort quadratic on it. Random or median-of-three is your defense.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور أول عنصر دائمًا",
          en: "Mistake: always first-item pivot",
        },
        body: {
          ar: "على بيانات مرتبة أو شبه مرتبة يتدهور لتربيعي. اختر عشوائيًا أو وسيط ثلاثة.",
          en: "On sorted or nearly sorted data it degrades to quadratic. Choose randomly or median-of-three.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فقدان تكرارات المحور",
          en: "Mistake: losing pivot duplicates",
        },
        body: {
          ar: "استبعاد كل ما يساوي المحور يفقد عناصر. استبعد نسخة المحور واحدة فقط ووزّع الباقي.",
          en: "Excluding everything equal to the pivot loses items. Exclude one pivot copy only and distribute the rest.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: كتابة فرزك الخاص في إنتاج",
          en: "Mistake: writing your own sort in production",
        },
        body: {
          ar: "فرز المكتبة مختبر ومستقر ومحسّن. اكتب بنفسك للتعلم والمقابلات، واستخدم الجاهز في العمل.",
          en: "Library sorts are tested, stable, and optimized. Write your own for learning and interviews; use built-ins at work.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فرز سريع بمحور أوسط (Exercise: quicksort with middle pivot)",
          en: "Exercise: quicksort with middle pivot",
        },
        prompt: {
          ar: "اكتب فرزًا سريعًا يختار العنصر الأوسط محورًا دائمًا، واختبره على مرتبة ومعكوسة ومكررة.",
          en: "Write quicksort always choosing the middle item as pivot, testing on sorted, reversed, and duplicated lists.",
        },
        requirements: {
          ar: ["المحور items[len(items)//2].", "استبعد نسخته واحدة فقط."],
          en: ["Pivot is items[len(items)//2].", "Exclude only its one copy."],
        },
        hint: {
          ar: "الأوسط على مرتبة قريب من الوسيط فيتوازن الجانبان.",
          en: "The middle on sorted data is near the median, balancing sides.",
        },
        solution: {
          language: "python",
          code: "def quicksort(items):\n    if len(items) <= 1:\n        return list(items)\n    index = len(items) // 2\n    pivot = items[index]\n    rest = items[:index] + items[index + 1:]\n    left = [x for x in rest if x < pivot]\n    right = [x for x in rest if x >= pivot]\n    return quicksort(left) + [pivot] + quicksort(right)\n\nprint(quicksort([1, 2, 3, 4, 5]))\nprint(quicksort([5, 4, 3, 2, 1]))\nprint(quicksort([3, 3, 1, 3]))",
          explanation: {
            ar: "محور أوسط يوازن المرتبة والمعكوسة ويحفظ التكرارات.",
            en: "A middle pivot balances sorted and reversed and keeps duplicates.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز بمفتاح طول الكلمة (Exercise: sort by word length)",
          en: "Exercise: sort by word length",
        },
        prompt: {
          ar: "استخدم sorted الجاهزة بمفتاح len لفرز كلمات بحسب طولها، ثم بمفتاح مركب: الطول ثم أبجديًا، واشرح الاستقرار.",
          en: "Use built-in sorted with key=len to sort words by length, then with a composite key: length then alphabetically, explaining stability.",
        },
        requirements: {
          ar: ["key=len أولًا.", "مفتاح زوج (len, word) ثانيًا."],
          en: ["key=len first.", "Pair key (len, word) second."],
        },
        hint: {
          ar: "المفتاح يخبر الفرز بما يقارن بدل العنصر نفسه.",
          en: "The key tells sorting what to compare instead of the item itself.",
        },
        solution: {
          language: "python",
          code: 'words = ["banana", "fig", "apple", "kiwi", "pear"]\nprint(sorted(words, key=len))\nprint(sorted(words, key=lambda w: (len(w), w)))',
          explanation: {
            ar: "فرز بالطول ثم بالطول والأبجدية بمفتاح مركب.",
            en: "Sorting by length, then by length and alphabet with a composite key.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحور يقسم: أصغر يسارًا وأكبر يمينًا وفي مكانه النهائي.",
      "محور متوازن n log n، ومحور سيئ دائمًا n².",
      "العشوائي ووسيط الثلاثة دفاع ضد فخ المرتبة.",
      "في المكان وذاكرة قليلة، لكنه غير مستقر غالبًا.",
      "في العمل الحقيقي استخدم sorted الجاهزة.",
    ],
    takeawaysEn: [
      "The pivot partitions: smaller left, larger right, itself in final place.",
      "Balanced pivot n log n; always-bad pivot n².",
      "Random and median-of-three defend against the sorted trap.",
      "In place with little memory, but usually unstable.",
      "In real work use built-in sorted.",
    ],
    glossary: [
      {
        term: "فرز سريع (Quicksort)",
        definition: {
          ar: "فرز سريع: تقسيم حول محور وفرز الجانبين ذاتيًا.",
          en: "Partitioning around a pivot and sorting both sides recursively.",
        },
      },
      {
        term: "محور (Pivot)",
        definition: {
          ar: "محور: عنصر يقسم الباقي حوله أصغر وأكبر.",
          en: "An item splitting the rest into smaller and larger.",
        },
      },
      {
        term: "تقسيم (Partition)",
        definition: {
          ar: "تقسيم: توزيع العناصر حول المحور بترتيب جزئي.",
          en: "Distributing items around the pivot in partial order.",
        },
      },
      {
        term: "وسيط (Median)",
        definition: {
          ar: "وسيط: القيمة الوسطى التي تقسم البيانات نصفين.",
          en: "The middle value splitting data in half.",
        },
      },
      {
        term: "في المكان (In-place)",
        definition: {
          ar: "في المكان: عمل داخل القائمة نفسها بذاكرة إضافية قليلة.",
          en: "Working inside the list itself with little extra memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — خوارزميات: فرز سريع\n# Sanad Academy — Algorithms: quicksort\nimport random\n\ndef quicksort(items):\n    if len(items) <= 1:\n        return list(items)\n    index = random.randrange(len(items))\n    pivot = items[index]\n    rest = items[:index] + items[index + 1:]\n    left = [x for x in rest if x < pivot]\n    right = [x for x in rest if x >= pivot]\n    return quicksort(left) + [pivot] + quicksort(right)\n\nrandom.seed(3)\nprint(quicksort([5, 2, 8, 1, 9, 3]))",
    quiz: [
      {
        questionAr: "بعد تقسيم حول محور 5، أين يقع المحور؟",
        questionEn: "After partitioning around pivot 5, where is the pivot?",
        optionsAr: [
          "في مكانه النهائي الصحيح في الترتيب",
          "في أول القائمة دائمًا",
          "في آخر القائمة دائمًا",
          "يُحذف من النتيجة",
        ],
        optionsEn: [
          "In its final correct place in the order",
          "Always at the list start",
          "Always at the list end",
          "Removed from the result",
        ],
        answer: 0,
        explanationAr: "كل الأصغر قبله وكل الأكبر بعده، فموضعه نهائي.",
        explanationEn:
          "All smaller are before it and all larger after, so its place is final.",
      },
      {
        questionAr: "فرز سريع بمحور أول عنصر على قائمة مرتبة كبيرة. الكلفة؟",
        questionEn:
          "Quicksort with first-item pivot on a large sorted list. Cost?",
        optionsAr: [
          "O(n log n) مضمونة",
          "O(n²) لتقسيمات غير متوازنة",
          "O(n) دائمًا",
          "O(log n)",
        ],
        optionsEn: [
          "Guaranteed O(n log n)",
          "O(n²) from unbalanced partitions",
          "Always O(n)",
          "O(log n)",
        ],
        answer: 1,
        explanationAr: "كل تقسيم جانب فارغ وآخر n-1، فمجموع المقارنات تربيعي.",
        explanationEn:
          "Each partition has an empty side and an n-1 side, so comparisons sum quadratically.",
      },
      {
        questionAr: "دفاع عملي ضد فخ المحور السيئ؟",
        questionEn: "A practical defense against the bad-pivot trap?",
        optionsAr: [
          "فرز القائمة قبل الفرز",
          "حذف التكرارات",
          "محور عشوائي أو وسيط ثلاثة عناصر",
          "محور أصغر عنصر",
        ],
        optionsEn: [
          "Sort the list before sorting",
          "Delete duplicates",
          "Random pivot or median-of-three",
          "Smallest-item pivot",
        ],
        answer: 2,
        explanationAr:
          "العشوائية تجعل الأسوأ احتمالًا ضئيلًا لا فخًا مضمونًا بالبيانات.",
        explanationEn:
          "Randomness makes the worst case a tiny probability, not a data-guaranteed trap.",
      },
      {
        questionAr:
          "تحتاج فرزًا مستقرًا مضمون الأسوأ في عمل حقيقي Python. اختيارك؟",
        questionEn:
          "You need a stable sort with guaranteed worst case in real Python work. Your choice?",
        optionsAr: [
          "فرز سريع أكتبه بنفسي",
          "فرز فقاعي",
          "فرز اختيار",
          "sorted الجاهزة المستقرة المختبرة",
        ],
        optionsEn: [
          "Quicksort I write myself",
          "Bubble sort",
          "Selection sort",
          "Built-in sorted, stable and tested",
        ],
        answer: 3,
        explanationAr: "فرز المكتبة مستقر ومحسّن ومختبر على حالات لا تراها.",
        explanationEn:
          "The library sort is stable, optimized, and tested on cases you will not see.",
      },
    ],
  },
  {
    slug: "hashing-and-lookup",
    titleAr:
      "التجزئة والبحث الفوري: قاموس ومجموعة وعدّ التكرار (Hashing & lookup)",
    titleEn:
      "Hashing and instant lookup: dictionary, set, and frequency counting",
    summaryAr:
      "أحيانًا لا نبحث ولا نفرز: نريد جوابًا فوريًا «هل هذا موجود؟ ما قيمته؟». جدول التجزئة (Hash Table) خلف قاموس Python ومجموعته يعطي بحثًا بمتوسط O(1). ستتعلم الفكرة بلطف، وعدّ التكرار، وحل مسألة مجموع عددين الشهيرة.",
    summaryEn:
      "Sometimes we neither search nor sort: we want an instant answer to “is this present? what is its value?”. The hash table behind Python's dictionary and set gives average O(1) lookup. You will learn the idea gently, frequency counting, and solving the famous two-sum problem.",
    duration: "95 دقيقة",
    source: "https://docs.python.org/3/tutorial/",
    prerequisitesAr: [
      "الدروس السابقة: بحث خطي وثنائي وكلفتهما.",
      "قائمة وحلقة وشرط في Python.",
    ],
    prerequisitesEn: [
      "Previous lessons: linear and binary search and their costs.",
      "Python lists, loops, and conditions.",
    ],
    objectivesAr: [
      "شرح التجزئة بتشبيه خزائن مرقمة.",
      "استخدام قاموس ومجموعة للبحث والعضوية الفورية.",
      "عدّ تكرار العناصر بقاموس في مرور واحد.",
      "حل مجموع عددين بذاكرة تجزئة وشرح مقايضتها.",
      "ذكر حدود التجزئة: ترتيب وتصادمات وأسوأ حالة.",
    ],
    objectivesEn: [
      "Explain hashing with a numbered-lockers analogy.",
      "Use dictionary and set for instant lookup and membership.",
      "Count item frequencies with a dictionary in one pass.",
      "Solve two-sum with hash memory and explain its trade-off.",
      "State hashing limits: order, collisions, and worst case.",
    ],
    explanationAr: [
      "تخيّل خزائن مرقمة: بدل فحص كل خزانة، تحسب رقم خزانة غرضك من اسمه بقاعدة ثابتة وتذهب إليها مباشرة. التجزئة (Hashing) هكذا: دالة تجزئة (Hash Function) تحوّل المفتاح، كاسم أو رقم، إلى موضع في جدول. القاموس (Dictionary) يخزن مفتاحًا وقيمة، والمجموعة (Set) تخزن مفاتيح فقط لأسئلة العضوية: هل هذا موجود؟",
      "بحث التجزئة بمتوسط O(1): خطوات ثابتة تقريبًا مهما كبر الجدول، لأننا نقفز للموضع مباشرة. قد يقع مفتاحان في الموضع نفسه وهذا تصادم (Collision) تعالجه المكتبة داخليًا بسلاسل أو إعادة محاولة؛ مع دالة جيدة وجدول غير ممتلئ تبقى التصادمات قليلة والأداء فوريًا عمليًا.",
      "عدّ التكرار (Frequency Counting) تطبيق ذهبي: مرور واحد على البيانات وقاموس يعدّ كل عنصر، بكلفة O(n) وذاكرة بحجم العناصر المميزة. كلمات نص، درجات، منتجات مباعة: كلها أسئلة تكرار تجيبها التجزئة بأناقة بدل مقارنات زوجية تربيعية.",
      "حدودها: لا ترتيب مضمونًا للعناصر كما في قائمة مرتبة، فلا بحث ثنائي ولا أصغر تالٍ بسهولة، وذاكرة إضافية، وأسوأ حالة نظرية O(n) عند تصادمات كارثية نادرة. القاعدة: أسئلة وجود وقيمة وتكرار، تجزئة؛ أسئلة ترتيب ونطاق، قائمة مرتبة.",
    ],
    explanationEn: [
      "Imagine numbered lockers: instead of checking every locker, you compute your item's locker number from its name by a fixed rule and go straight there. Hashing is like that: a hash function turns the key, such as a name or number, into a table position. A dictionary stores key and value; a set stores keys only for membership questions: is this present?",
      "Hash lookup is average O(1): roughly constant steps however large the table grows, because we jump straight to the position. Two keys may land in the same position, a collision, which the library handles internally with chaining or retrying; with a good function and a not-full table collisions stay few and performance practically instant.",
      "Frequency counting is a golden application: one pass over the data and a dictionary counting each item, at O(n) cost and memory sized by distinct items. Text words, grades, sold products: all frequency questions hashing answers elegantly instead of quadratic pair comparisons.",
      "Its limits: no guaranteed item order as in a sorted list, so no binary search or easy next-larger, extra memory, and a theoretical O(n) worst case under rare catastrophic collisions. The rule: existence, value, and frequency questions, hashing; order and range questions, sorted list.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قاموس أسعار (Start here: an easy example first)",
          en: "Start here: an easy example first — a price dictionary",
        },
        paragraphs: {
          ar: [
            "قاموس يربط اسم منتج بسعره: نسأل عن سعر الكتاب فيجيب فورًا دون فحص القلم والحقيبة. ونسأل عن هاتف غائب بـget التي تعيد قيمة افتراضية بدل الانهيار. هذا البحث الفوري هو التجزئة في حياتك اليومية البرمجية.",
            'شرح سطرًا سطرًا: (1) prices قاموس بين قوسين معقوفين، كل عنصر مفتاح ثم نقطتان ثم قيمة. (2) prices["book"] قفزة مباشرة لقيمة المفتاح book. (3) get تسأل بأمان وتعيد «غير موجود» عند الغياب بدل خطأ. (4) in تسأل عن عضوية مفتاح وتجيب True أو False. جرّب إضافة منتج جديد بسطر prices["phone"] = 300.',
          ],
          en: [
            "A dictionary maps a product name to its price: ask for the book's price and it answers instantly without examining pen and bag. Ask about an absent phone with get, which returns a default instead of crashing. This instant lookup is hashing in your daily programming life.",
            'Line by line: (1) prices is a dictionary in curly braces, each entry a key, colon, then value. (2) prices["book"] jumps straight to key book\'s value. (3) get asks safely, returning “not found” when absent instead of an error. (4) in asks key membership, answering True or False. Try adding a new product with prices["phone"] = 300.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'prices = {"pen": 5, "book": 40, "bag": 120}\nprint("book price:", prices["book"])\nprint("phone price:", prices.get("phone", "not found"))\nprint("bag in prices:", "bag" in prices)',
          explanation: {
            ar: "قاموس أسعار: بحث فوري بالمفتاح وفحص عضوية آمن.",
            en: "Price dictionary: instant key lookup and safe membership check.",
          },
          expectedOutput:
            "book price: 40\nphone price: not found\nbag in prices: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: get بدل الانهيار",
            en: "Tip: get instead of crashing",
          },
          body: {
            ar: "عند احتمال غياب المفتاح استخدم get بقيمة افتراضية واضحة، أو افحص in أولًا. قراءة مفتاح غائب بالأقواس ترفع خطأ KeyError.",
            en: "When a key may be absent use get with a clear default, or check in first. Reading an absent key with brackets raises KeyError.",
          },
        },
      },
      {
        title: {
          ar: "عدّ التكرار في مرور واحد (Frequency counting in one pass)",
          en: "Frequency counting in one pass",
        },
        paragraphs: {
          ar: [
            "نعدّ كلمات جملة بقاموس: كل كلمة إما جديدة فيبدأ عدّها بواحد، أو معروفة فيزيد عدّها. مرور واحد O(n) بدل مقارنة كل كلمة بكل كلمة. ثم نجد الأكثر تكرارًا بفحص القاموس الصغير المميز فقط.",
            "نمط counts[word] = counts.get(word, 0) + 1 شائع جدًا: خذ العدّ الحالي أو صفرًا إن غاب، زد واحدًا، وخزّن. احفظ هذا النمط؛ ستراه في تحليل البيانات ومعالجة النصوص دائمًا.",
          ],
          en: [
            "We count a sentence's words with a dictionary: each word is either new, starting its count at one, or known, increasing its count. One O(n) pass instead of comparing every word with every word. Then find the most frequent by examining only the small distinct dictionary.",
            "The pattern counts[word] = counts.get(word, 0) + 1 is very common: take the current count or zero if absent, add one, store. Memorize this pattern; you will see it in data analysis and text processing constantly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'words = "the cat and the dog and the bird".split()\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)\nmost_common = max(counts, key=counts.get)\nprint("most common:", most_common, counts[most_common])',
          explanation: {
            ar: "عدّ تكرار كلمات بقاموس في مرور واحد وإيجاد الأكثر.",
            en: "Counting word frequencies with a dictionary in one pass, finding the most common.",
          },
          expectedOutput:
            "{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}\nmost common: the 3",
        },
        table: {
          title: {
            ar: "قرار: تجزئة أم قائمة مرتبة؟ (Decision: hashing or sorted list?)",
            en: "Decision: hashing or sorted list?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "لماذا"],
            en: ["Question", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل موجود؟ ما قيمته؟",
                "قاموس أو مجموعة",
                "بحث فوري O(1) متوسط",
              ],
              cellsEn: [
                "Is it present? Its value?",
                "Dictionary or set",
                "Instant average O(1) lookup",
              ],
            },
            {
              cellsAr: ["كم مرة تكرر؟", "قاموس عدّ", "مرور واحد O(n)"],
              cellsEn: [
                "How many times did it repeat?",
                "Counting dictionary",
                "One O(n) pass",
              ],
            },
            {
              cellsAr: [
                "أصغر عنصر أكبر من x؟",
                "قائمة مرتبة وبحث ثنائي",
                "التجزئة بلا ترتيب",
              ],
              cellsEn: [
                "Smallest item larger than x?",
                "Sorted list and binary search",
                "Hashing has no order",
              ],
            },
            {
              cellsAr: [
                "عناصر بين قيمتين؟",
                "قائمة مرتبة",
                "نطاق متصل في الترتيب",
              ],
              cellsEn: [
                "Items between two values?",
                "Sorted list",
                "A contiguous range in order",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مجموع عددين: ذاكرة بدل مقارنات زوجية (Two-sum: memory instead of pair comparisons)",
          en: "Two-sum: memory instead of pair comparisons",
        },
        paragraphs: {
          ar: [
            "مسألة مشهورة: هل يوجد عددان مجموعهما هدف معين؟ الحل الساذج يقارن كل زوج O(n²). الحل الذكي: مرّ مرة واحدة وخزّن ما رأيته في قاموس؛ لكل عدد x اسأل هل رأينا المكمل target - x من قبل؟ إن نعم وجدنا الزوج. وقت O(n) بذاكرة O(n): مقايضة ذاكرة مقابل وقت نموذجية.",
            "تتبّع [2, 7, 11, 15] وهدف 9: نرى 2 ونخزنه، ثم 7 مكمله 2 وقد رأيناه، فالزوج (2, 7) بموضعين 0 و1. لاحظ أننا نخزن بعد السؤال حتى لا نستخدم العنصر نفسه مرتين.",
          ],
          en: [
            "A famous problem: do two numbers sum to a given target? The naive solution compares every pair, O(n²). The smart one: pass once storing what you have seen in a dictionary; for each x ask whether we saw the complement target - x before. If yes, the pair is found. O(n) time with O(n) memory: a classic memory-for-time trade-off.",
            "Trace [2, 7, 11, 15] with target 9: see 2 and store it; then 7 whose complement 2 we have seen, so the pair is (2, 7) at positions 0 and 1. Notice we store after asking so an item is not used twice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def two_sum(numbers, target):\n    seen = {}\n    for i, x in enumerate(numbers):\n        complement = target - x\n        if complement in seen:\n            return seen[complement], i\n        seen[x] = i\n    return None\n\nprint(two_sum([2, 7, 11, 15], 9))\nprint(two_sum([1, 2, 3], 100))",
          explanation: {
            ar: "مجموع عددين بقاموس ذاكرة في مرور واحد.",
            en: "Two-sum with a memory dictionary in one pass.",
          },
          expectedOutput: "(0, 1)\nNone",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مجموعة للعضوية فقط",
            en: "Note: a set for membership only",
          },
          body: {
            ar: "إن احتجت سؤال الوجود فقط دون قيمة، فالمجموعة set أبسط: أضف بـadd واسأل بـin، وتزيل التكرارات تلقائيًا.",
            en: "If you need only existence without a value, a set is simpler: add with add, ask with in, and duplicates vanish automatically.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة مفتاح غائب بالأقواس",
          en: "Mistake: reading an absent key with brackets",
        },
        body: {
          ar: 'prices["phone"] الغائب يرفع KeyError ويوقف البرنامج. استخدم get أو افحص in عند احتمال الغياب.',
          en: 'Absent prices["phone"] raises KeyError and stops the program. Use get or check in when absence is possible.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع ترتيب من التجزئة",
          en: "Mistake: expecting order from hashing",
        },
        body: {
          ar: "القاموس والمجموعة لا يعدان بترتيب قيم؛ أسئلة النطاق والأصغر التالي مكانها قائمة مرتبة.",
          en: "Dictionary and set promise no value order; range and next-larger questions belong to a sorted list.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: استخدام العنصر نفسه مرتين في مجموع عددين",
          en: "Mistake: using the same item twice in two-sum",
        },
        body: {
          ar: "خزّن العنصر بعد سؤال مكمله، وإلا قد يطابق العنصر نفسه عندما يكون الهدف ضعفه.",
          en: "Store the item after asking for its complement, else an item may match itself when the target is its double.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كلمات مميزة بمجموعة (Exercise: distinct words with a set)",
          en: "Exercise: distinct words with a set",
        },
        prompt: {
          ar: "استخدم مجموعة لعدّ الكلمات المميزة في جملة فيها تكرارات، واطبع العدد والمجموعة مرتبة للعرض.",
          en: "Use a set to count distinct words in a sentence with repeats, printing the count and the set sorted for display.",
        },
        requirements: {
          ar: ["set(words) تزيل التكرارات.", "len تعطي عدد المميزة."],
          en: [
            "set(words) removes duplicates.",
            "len gives the distinct count.",
          ],
        },
        hint: {
          ar: "المجموعة تخزن كل قيمة مرة واحدة مهما تكررت إضافتها.",
          en: "A set stores each value once however often it is added.",
        },
        solution: {
          language: "python",
          code: 'words = "the cat and the dog and the bird".split()\ndistinct = set(words)\nprint("distinct count:", len(distinct))\nprint(sorted(distinct))',
          explanation: {
            ar: "مجموعة تلغي التكرارات: 5 كلمات مميزة من 8.",
            en: "A set eliminates duplicates: 5 distinct words from 8.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول عنصر مكرر (Exercise: first repeated item)",
          en: "Exercise: first repeated item",
        },
        prompt: {
          ar: "اكتب دالة تعيد أول عنصر يتكرر في قائمة أو None إن لم يتكرر شيء، بمجموعة ذاكرة في مرور واحد.",
          en: "Write a function returning the first repeated item in a list or None if nothing repeats, with a memory set in one pass.",
        },
        requirements: {
          ar: ["اسأل العضوية قبل الإضافة.", "اختبر مكررًا وبلا تكرار."],
          en: [
            "Ask membership before adding.",
            "Test repeated and no-repeat lists.",
          ],
        },
        hint: {
          ar: "إن كان العنصر في ذاكرتك فقد رأيته من قبل: هذا أول تكرار.",
          en: "If the item is in your memory you saw it before: that is the first repeat.",
        },
        solution: {
          language: "python",
          code: "def first_repeated(items):\n    seen = set()\n    for item in items:\n        if item in seen:\n            return item\n        seen.add(item)\n    return None\n\nprint(first_repeated([5, 2, 8, 2, 9]))\nprint(first_repeated([1, 2, 3]))",
          explanation: {
            ar: "ذاكرة مجموعة تكشف أول تكرار عند ثاني ظهوره.",
            en: "A memory set reveals the first repeat at its second appearance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجزئة قفزة مباشرة للموضع: بحث بمتوسط O(1).",
      "قاموس لمفتاح وقيمة، ومجموعة لعضوية فقط.",
      "عدّ التكرار مرور واحد وقاموس عدّ.",
      "مجموع عددين: ذاكرة O(n) تشتري وقت O(n).",
      "لا ترتيب في التجزئة؛ النطاق للقائمة المرتبة.",
    ],
    takeawaysEn: [
      "Hashing jumps straight to the position: average O(1) lookup.",
      "Dictionary for key-value, set for membership only.",
      "Frequency counting is one pass and a counting dictionary.",
      "Two-sum: O(n) memory buys O(n) time.",
      "No order in hashing; ranges belong to sorted lists.",
    ],
    glossary: [
      {
        term: "تجزئة (Hashing)",
        definition: {
          ar: "تجزئة: تحويل المفتاح لموضع جدول بقاعدة ثابتة.",
          en: "Turning a key into a table position by a fixed rule.",
        },
      },
      {
        term: "قاموس (Dictionary)",
        definition: {
          ar: "قاموس: تخزين مفتاح وقيمة ببحث فوري.",
          en: "Storing key and value with instant lookup.",
        },
      },
      {
        term: "مجموعة (Set)",
        definition: {
          ar: "مجموعة: مفاتيح فقط لأسئلة العضوية بلا تكرار.",
          en: "Keys only for membership questions, no duplicates.",
        },
      },
      {
        term: "تصادم (Collision)",
        definition: {
          ar: "تصادم: وقوع مفتاحين في موضع الجدول نفسه.",
          en: "Two keys landing in the same table position.",
        },
      },
      {
        term: "مكمل (Complement)",
        definition: {
          ar: "مكمل: ما يحتاجه العدد ليبلغ الهدف.",
          en: "What a number needs to reach the target.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: تجزئة وبحث فوري\n# Sanad Academy — Algorithms: hashing and lookup\nwords = "the cat and the dog and the bird".split()\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)\nprint("distinct:", len(set(words)))',
    quiz: [
      {
        questionAr: "بحث قاموس عن مفتاح في جدول مليون عنصر: الكلفة المتوسطة؟",
        questionEn:
          "Dictionary lookup of a key in a million-item table: average cost?",
        optionsAr: [
          "O(1) تقريبًا، قفزة مباشرة للموضع",
          "O(n) فحص الكل",
          "O(log n) تنصيف",
          "O(n²) مقارنات زوجية",
        ],
        optionsEn: [
          "About O(1), a direct jump to the position",
          "O(n) examining all",
          "O(log n) halving",
          "O(n²) pair comparisons",
        ],
        answer: 0,
        explanationAr: "دالة التجزئة تحسب الموضع مباشرة دون فحص الباقي.",
        explanationEn:
          "The hash function computes the position directly without examining the rest.",
      },
      {
        questionAr:
          "سؤال: أصغر عنصر أكبر من 50 في بيانات ضخمة متغيرة القيم. الأداة الأنسب؟",
        questionEn:
          "Question: smallest item larger than 50 in huge data. Best tool?",
        optionsAr: [
          "قاموس تجزئة",
          "قائمة مرتبة وبحث ثنائي، لأن التجزئة بلا ترتيب",
          "مجموعة عضوية",
          "عدّ تكرار",
        ],
        optionsEn: [
          "Hash dictionary",
          "Sorted list and binary search, because hashing has no order",
          "Membership set",
          "Frequency counting",
        ],
        answer: 1,
        explanationAr: "أسئلة الترتيب والنطاق تحتاج بنية مرتبة لا قفزة تجزئة.",
        explanationEn:
          "Order and range questions need an ordered structure, not a hash jump.",
      },
      {
        questionAr: "في مجموع عددين، لماذا نخزن العنصر بعد سؤال مكمله؟",
        questionEn:
          "In two-sum, why store the item after asking for its complement?",
        optionsAr: [
          "لتوفير الذاكرة",
          "لترتيب القائمة",
          "حتى لا يطابق العنصر نفسه مرتين",
          "لزيادة الخطوات",
        ],
        optionsEn: [
          "To save memory",
          "To sort the list",
          "So an item does not match itself twice",
          "To increase steps",
        ],
        answer: 2,
        explanationAr:
          "عند هدف يساوي ضعف عنصر وحيد، التخزين المبكر يخلق زوجًا وهميًا.",
        explanationEn:
          "When the target equals double a single item, early storing creates a phantom pair.",
      },
      {
        questionAr: "عدّ تكرار كلمات نص من مليون كلمة بقاموس: الكلفة؟",
        questionEn:
          "Counting word frequencies in a million-word text with a dictionary: cost?",
        optionsAr: [
          "O(n²) مقارنة كل زوج",
          "O(log n) تنصيف",
          "O(1) بلا مرور",
          "O(n) مرور واحد وذاكرة بحجم المميزة",
        ],
        optionsEn: [
          "O(n²) comparing every pair",
          "O(log n) halving",
          "O(1) with no pass",
          "O(n) one pass, memory sized by distinct words",
        ],
        answer: 3,
        explanationAr: "كل كلمة عملية قاموس فورية واحدة في مرور وحيد.",
        explanationEn:
          "Each word is one instant dictionary operation in a single pass.",
      },
    ],
  },
];
