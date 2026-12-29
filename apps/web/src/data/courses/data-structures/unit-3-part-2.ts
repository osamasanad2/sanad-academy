import type { CourseLesson } from "@/data/course-types";

export const dataStructuresUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "heap-applications-top-k",
    titleAr:
      "تطبيقات الكومة: أكبر K وجدولة وفرز كومة (Heap Applications: Top-K, Scheduling, Heapsort)",
    titleEn: "Heap applications: top-K, scheduling, and heapsort",
    summaryAr:
      "كومة صغيرة بحجم K تلتقط أكبر K من تدفق ضخم بذاكرة محدودة، وجدولة بمواعيد تخرج الأقرب، وفرز كومة (Heapsort) بسحب متتالٍ، ودمج قوائم مرتبة بكومة.",
    summaryEn:
      "A small size-K heap captures top-K from a huge stream with bounded memory; deadline scheduling exits soonest; heapsort sorts by successive popping; merging sorted lists uses a heap.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/library/heapq.html",
    prerequisitesAr: [
      "الدرس السابق: الكومات وطوابير الأولوية: الأهم يخرج أولًا (Heaps and Priority Queues).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Heaps and priority queues: most important exits first.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "التقاط أكبر K بكومة دنيا حجمها K.",
      "جدولة مهام بمواعيد وأولويات متغيرة.",
      "فرز كومة بسحب متتالٍ وكلفته.",
      "دمج قوائم مرتبة بكومة رؤوس.",
      "معرفة حذف كسول عند تحديث أولوية.",
    ],
    objectivesEn: [
      "Capture top-K with a size-K min-heap.",
      "Schedule tasks by deadlines and changing priorities.",
      "Heapsort by successive popping and its cost.",
      "Merge sorted lists with a heap of heads.",
      "Know lazy deletion when priorities update.",
    ],
    explanationAr: [
      "أكبر 10 درجات من مليون: فرز الكل O(n log n) وذاكرة كاملة، لكن كومة دنيا بحجم 10 فقط تحتفظ بأفضل عشرة حتى الآن وقمتها أصغرهم عتبة دخول: قيمة جديدة أكبر من القمة تستبدلها، وأصغر منها تُرفض. ذاكرة O(K) ووقت O(n log K) وتدفق لا يحتاج حفظًا.",
      "جدولة بمواعيد: مهام بأقرب موعد نهائي تخرج أولًا بكومة دنيا مواعيد. تحديث أولوية مهمة موجودة صعب في كومة بلا مؤشر موضع، فالحل حذف كسول (Lazy Deletion): ادفع نسخة جديدة بأولوية محدثة وعلّم القديمة ملغاة، وعند سحبها تجاهلها. Dijkstra بكومة يستعمل الحيلة نفسها لمسافات محدثة.",
      "فرز كومة (Heapsort): heapify قائمة O(n) ثم اسحب القمة متتاليًا O(n log n) فيخرج مرتبًا. ذاكرة إضافية صغيرة في نسخته المصفوفية، لكنه غير مستقر (Unstable): متساويات قد تتبدل ترتيبها الأصلي. فرز Python الجاهز Timsort مستقر وأسرع عمليًا غالبًا؛ كومة للتعلم والأولوية لا لفرز يومي.",
      "دمج K قائمة مرتبة: كومة تحمل رأس كل قائمة الحالي، اسحب أصغر رأس وادفع تالي قائمته. كل عنصر يدخل ويخرج مرة: O(n log K). سجلات خوادم مرتبة زمنيًا ونتائج بحث موزعة تندمج هكذا.",
    ],
    explanationEn: [
      "Top 10 grades from a million: sorting all is O(n log n) with full memory, but a size-10 min-heap keeps the best ten so far, its top the smallest of them as entry threshold: a new value larger than top replaces it, smaller is rejected. Memory O(K), time O(n log K), and the stream needs no storing.",
      "Deadline scheduling: soonest-deadline tasks exit first via a min-heap of deadlines. Updating an existing task's priority is hard in a heap without position pointers, so lazy deletion: push a new copy with updated priority, mark the old cancelled, and ignore it when popped. Heap Dijkstra uses the same trick for updated distances.",
      "Heapsort: heapify a list O(n), then pop the top successively O(n log n) emerging sorted. Small extra memory in its array form, but unstable: equals may swap original order. Python's ready Timsort is stable and usually faster in practice; heaps are for learning and priority, not daily sorting.",
      "Merging K sorted lists: a heap holds each list's current head; pop the smallest head and push its list's next. Each element enters and exits once: O(n log K). Time-sorted server logs and distributed search results merge this way.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أكبر ثلاث درجات (Start here: top three grades)",
          en: "Start here: an easy example first—top three grades",
        },
        paragraphs: {
          ar: [
            "درجات متدفقة وكومة دنيا حجمها 3 تحتفظ بأكبر ثلاث حتى الآن.",
            "شرح سطرًا سطرًا: (1) استيراد heapq. (2) قائمة درجات. (3) كومة فارغة. (4) for تمر على كل درجة. (5) إن الكومة أقل من 3 ادفع مباشرة. (6) الدفع. (7) elif الدرجة أكبر من قمة الكومة أصغر المحفوظة. (8) heapreplace تسحب القمة وتدفع الجديدة خطوة واحدة. (9) نعرض المحفوظة مرتبة بـsorted. درجة صغيرة لا تتجاوز العتبة تُرفض بلا ذاكرة.",
          ],
          en: [
            "Streaming grades and a size-3 min-heap keeping the largest three so far.",
            "Line by line: (1) Import heapq. (2) Grades list. (3) Empty heap. (4) for visits each grade. (5) If heap under 3, push directly. (6) The push. (7) elif grade exceeds heap top, smallest kept. (8) heapreplace pops top and pushes new in one step. (9) Show kept sorted via sorted. A small grade not passing threshold is rejected without memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import heapq\ngrades = [70, 95, 60, 88, 92, 75]\nheap = []\nfor grade in grades:\n    if len(heap) < 3:\n        heapq.heappush(heap, grade)\n    elif grade > heap[0]:\n        heapq.heapreplace(heap, grade)\nprint(sorted(heap))",
          explanation: {
            ar: "أكبر ثلاث بكومة حجم K.",
            en: "Top three via size-K heap.",
          },
          expectedOutput: "[88, 92, 95]",
        },
        table: {
          title: {
            ar: "قرار: أكبر K كيف؟ (Decision: top-K how?)",
            en: "Decision: top-K how?",
          },
          headers: {
            ar: ["الحالة", "الطريقة", "الكلفة"],
            en: ["Case", "Method", "Cost"],
          },
          rows: [
            {
              cellsAr: ["تدفق ضخم وK صغير", "كومة دنيا حجم K", "ذاكرة O(K)"],
              cellsEn: [
                "Huge stream, small K",
                "Size-K min-heap",
                "O(K) memory",
              ],
            },
            {
              cellsAr: ["قائمة صغيرة كاملة", "فرز وخذ آخر K", "بساطة"],
              cellsEn: [
                "Small complete list",
                "Sort and take last K",
                "Simplicity",
              ],
            },
            {
              cellsAr: [
                "أصغر K",
                "كومة عظمى حجم K أو nlargest معكوس",
                "عتبة قمة قصوى",
              ],
              cellsEn: [
                "Smallest K",
                "Size-K max-heap or reversed",
                "Extreme top threshold",
              ],
            },
            {
              cellsAr: ["K قريب من n", "فرز كلي", "كومة لا توفر"],
              cellsEn: ["K near n", "Full sort", "Heap saves nothing"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: nlargest جاهزة",
            en: "Tip: nlargest is ready-made",
          },
          body: {
            ar: "heapq.nlargest(3, grades) تلتقط أكبر ثلاث بسطر واحد. افهم آلية كومة K ثم استعمل الجاهز.",
            en: "heapq.nlargest(3, grades) captures top three in one line. Understand the size-K mechanism, then use the ready tool.",
          },
        },
      },
      {
        title: {
          ar: "جدولة مواعيد وحذف كسول (Deadline scheduling and lazy deletion)",
          en: "Deadline scheduling and lazy deletion",
        },
        paragraphs: {
          ar: [
            "مهام بمواعيد، ومهمة حدّث موعدها فدفعنا نسخة جديدة وتجاهلنا قديمة عند سحبها.",
            "شرح سطرًا سطرًا: (1) استيراد heapq. (2) كومة مهام زوج موعد واسم. (3) دفع report موعد 5. (4) دفع email موعد 3. (5) تحديث report لموعد 2 بدفع نسخة جديدة؛ القديمة 5 باقية ملغاة ضمنيًا لأن نسخة أحدث خرجت قبلها. (6) مجموعة منجزة فارغة. (7) كرّر ما دام الكومة غير فارغة. (8) اسحب موعدًا ومهمة. (9) إن المهمة منجزة فهي نسخة قديمة تخطَّها بـcontinue. (10) علّمها منجزة. (11) اعرض تنفيذها بموعدها الأحدث. حذف كسول يتجنب بحث موضع داخل كومة.",
          ],
          en: [
            "Tasks with deadlines; one task's deadline updated, so we push a new copy and ignore the old when popped.",
            "Line by line: (1) Import heapq. (2) Task heap of deadline-name pairs. (3) Push report deadline 5. (4) Push email deadline 3. (5) Update report to deadline 2 by pushing a new copy; old 5 remains implicitly cancelled because a newer copy exits before it. (6) Empty done set. (7) Repeat while heap non-empty. (8) Pop deadline and task. (9) If task done, it is an old copy; skip with continue. (10) Mark done. (11) Show execution at its newest deadline. Lazy deletion avoids searching a position inside the heap.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\nheap = []\nheapq.heappush(heap, (5, "report"))\nheapq.heappush(heap, (3, "email"))\nheapq.heappush(heap, (2, "report"))\ndone = set()\nwhile heap:\n    deadline, task = heapq.heappop(heap)\n    if task in done:\n        continue\n    done.add(task)\n    print(deadline, task)',
          explanation: {
            ar: "تحديث أولوية بحذف كسول.",
            en: "Priority update by lazy deletion.",
          },
          expectedOutput: "2 report\n3 email",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: نسخ كسولة تتراكم",
            en: "Warning: lazy copies accumulate",
          },
          body: {
            ar: "تحديثات كثيرة تنفخ الكومة بنسخ ملغاة. عند تضخمها أعد بناءها من الحية فقط heapify.",
            en: "Many updates bloat the heap with cancelled copies. When swollen, rebuild from live entries only via heapify.",
          },
        },
      },
      {
        title: {
          ar: "دمج قائمتين مرتبتين بكومة رؤوس (Merging two sorted lists with a head heap)",
          en: "Merging two sorted lists with a head heap",
        },
        paragraphs: {
          ar: [
            "قائمتان مرتبتان تندمجان بسحب أصغر رأس ودفع تالي قائمته حتى تنتهيا.",
            "شرح سطرًا سطرًا: (1) استيراد heapq. (2) قائمتان مرتبتان في قائمة قوائم. (3) كومة رؤوس فارغة. (4) for تمر على القائمتين برقمها i وقائمتها؛ enumerate يعطي رقمًا وعنصرًا. (5) ادفع زوج قيمة رأس ورقم قائمة وموضع صفر. (6) نتيجة فارغة. (7) كرّر ما دام الكومة غير فارغة. (8) اسحب أصغر قيمة ورقم قائمتها وموضعها. (9) أضف القيمة للنتيجة. (10) موضع تالٍ في قائمتها. (11) إن داخل حدود القائمة ادفع قيمته. (12) اعرض مدمجة مرتبة. تعميم K قائمة بنفس الآلية.",
          ],
          en: [
            "Two sorted lists merge by popping the smallest head and pushing its list's next until both end.",
            "Line by line: (1) Import heapq. (2) Two sorted lists in a list of lists. (3) Empty head heap. (4) for visits lists with index i and list; enumerate gives number and item. (5) Push triple head value, list number, position zero. (6) Empty result. (7) Repeat while heap non-empty. (8) Pop smallest value, its list number and position. (9) Append value to result. (10) Next position in its list. (11) If within list bounds, push its value. (12) Show merged sorted. Generalizing to K lists uses the same mechanism.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import heapq\nlists = [[1, 4, 9], [2, 3, 10]]\nheap = []\nfor i, lst in enumerate(lists):\n    heapq.heappush(heap, (lst[0], i, 0))\nresult = []\nwhile heap:\n    value, i, pos = heapq.heappop(heap)\n    result.append(value)\n    next_pos = pos + 1\n    if next_pos < len(lists[i]):\n        heapq.heappush(heap, (lists[i][next_pos], i, next_pos))\nprint(result)",
          explanation: {
            ar: "دمج مرتب بكومة رؤوس.",
            en: "Sorted merge via head heap.",
          },
          expectedOutput: "[1, 2, 3, 4, 9, 10]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فرز كومة غير مستقر",
            en: "Note: heapsort is unstable",
          },
          body: {
            ar: "متساويات قد تتبدل ترتيبها الأصلي في فرز كومة. إن ترتيب متساويات يهم كسجلات بتاريخ، فرز مستقر أنسب.",
            en: "Equals may swap original order in heapsort. If equal order matters, like dated records, a stable sort fits better.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز تدفق ضخم لأكبر K صغير",
          en: "Mistake: sorting a huge stream for small top-K",
        },
        body: {
          ar: "ذاكرة ووقت مهدرين. كومة حجم K عتبة قمة.",
          en: "Wasted memory and time. Size-K heap with top threshold.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث أولوية ببحث كومة",
          en: "Mistake: updating priority by searching heap",
        },
        body: {
          ar: "بحث O(n) وإعادة هيكلة معقدة. دفع نسخة وحذف كسول.",
          en: "O(n) search and complex restructuring. Push a copy, lazy-delete.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كومة عظمى لأكبر K",
          en: "Mistake: max-heap for top-K",
        },
        body: {
          ar: "قمة عظمى أكبر المحفوظة لا عتبة أصغرهم. أكبر K كومة دنيا حجم K.",
          en: "Max top is largest kept, not smallest threshold. Top-K uses size-K min-heap.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أكبر اثنين جاهزًا",
          en: "Exercise: top two ready-made",
        },
        prompt: {
          ar: "استعمل nlargest لالتقاط أكبر درجتين واعرضهما.",
          en: "Use nlargest to capture top two grades and show them.",
        },
        requirements: {
          ar: ["heapq.nlargest(2, grades)."],
          en: ["heapq.nlargest(2, grades)."],
        },
        hint: {
          ar: "جاهز يخفي آلية كومة K.",
          en: "Ready tool hides size-K mechanism.",
        },
        solution: {
          language: "python",
          code: "import heapq\ngrades = [70, 95, 60, 88]\nprint(heapq.nlargest(2, grades))",
          explanation: {
            ar: "أكبر اثنين بأداة جاهزة.",
            en: "Top two with ready tool.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز بسحب كومة",
          en: "Exercise: sort by heap popping",
        },
        prompt: {
          ar: "حوّل أرقامًا لكومة واسحبها كلها في قائمة مرتبة واعرضها.",
          en: "Heapify numbers and pop all into a sorted list; show it.",
        },
        requirements: {
          ar: ["heapify ثم pop متتالٍ."],
          en: ["heapify then successive pop."],
        },
        hint: {
          ar: "سحب دنيا تصاعدي.",
          en: "Min popping is ascending.",
        },
        solution: {
          language: "python",
          code: "import heapq\nnumbers = [5, 1, 4, 2]\nheapq.heapify(numbers)\nresult = []\nwhile numbers:\n    result.append(heapq.heappop(numbers))\nprint(result)",
          explanation: {
            ar: "فرز كومة بسحب متتالٍ.",
            en: "Heapsort by successive popping.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أكبر K بكومة دنيا حجم K وقمة عتبة.",
      "جدولة مواعيد كومة أقرب موعد أولًا.",
      "تحديث أولوية دفع نسخة وحذف كسول عند سحب.",
      "فرز كومة سحب متتالٍ O(n log n) غير مستقر.",
      "دمج K مرتبة كومة رؤوس O(n log K).",
    ],
    takeawaysEn: [
      "Top-K via size-K min-heap, top as threshold.",
      "Deadline scheduling: soonest deadline heap first.",
      "Priority update: push copy, lazy-delete on pop.",
      "Heapsort successive popping O(n log n), unstable.",
      "Merging K sorted lists: head heap O(n log K).",
    ],
    glossary: [
      {
        term: "Top-K",
        definition: {
          ar: "أكبر K عناصر من مجموعة أو تدفق.",
          en: "Largest K elements of a set or stream.",
        },
      },
      {
        term: "Lazy deletion",
        definition: {
          ar: "حذف كسول: تجاهل نسخ قديمة عند سحبها.",
          en: "Ignoring old copies when popped.",
        },
      },
      {
        term: "Heapsort",
        definition: {
          ar: "فرز كومة بسحب قمة متتالٍ.",
          en: "Sorting by successive heap popping.",
        },
      },
      {
        term: "Stable sort",
        definition: {
          ar: "فرز مستقر يحفظ ترتيب متساويات أصليًا.",
          en: "Sort preserving equals' original order.",
        },
      },
      {
        term: "K-way merge",
        definition: {
          ar: "دمج K قائمة مرتبة بكومة رؤوس.",
          en: "Merging K sorted lists via head heap.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — top-K stream demo\nimport heapq\nheap = []\nfor grade in [70, 95, 60, 88, 92, 75, 99]:\n    if len(heap) < 3:\n        heapq.heappush(heap, grade)\n    elif grade > heap[0]:\n        heapq.heapreplace(heap, grade)\nprint("top3:", sorted(heap))',
    quiz: [
      {
        questionAr: "أكبر 10 من مليون تدفقًا: هيكل؟",
        questionEn: "Top 10 from a million stream: structure?",
        optionsAr: [
          "كومة عظمى كاملة",
          "فرز كلي حتمًا",
          "كومة دنيا حجم 10",
          "شجرة بحث",
        ],
        optionsEn: [
          "Full max-heap",
          "Necessarily full sort",
          "Size-10 min-heap",
          "Search tree",
        ],
        answer: 2,
        explanationAr: "قمة دنيا عتبة دخول أفضل عشرة.",
        explanationEn: "Min top is best-ten entry threshold.",
      },
      {
        questionAr: "تحديث أولوية مهمة داخل كومة عمليًا؟",
        questionEn: "Updating a task priority inside a heap practically?",
        optionsAr: [
          "بحث وتعديل موضع",
          "حذف كومة",
          "فرز كومة",
          "دفع نسخة وحذف كسول",
        ],
        optionsEn: [
          "Search and edit position",
          "Delete heap",
          "Sort heap",
          "Push copy and lazy-delete",
        ],
        answer: 3,
        explanationAr: "نسخة جديدة تخرج وقديمة تتجاهل.",
        explanationEn: "New copy exits, old ignored.",
      },
      {
        questionAr: "فرز كومة خاصيته؟",
        questionEn: "Heapsort property?",
        optionsAr: [
          "O(n log n) غير مستقر",
          "مستقر دائمًا",
          "O(n) دائمًا",
          "يحتاج ذاكرة مضاعفة حتمًا",
        ],
        optionsEn: [
          "O(n log n) unstable",
          "Always stable",
          "Always O(n)",
          "Necessarily double memory",
        ],
        answer: 0,
        explanationAr: "سحب متتالٍ سريع ومتساويات قد تتبدل.",
        explanationEn: "Successive popping fast; equals may swap.",
      },
      {
        questionAr: "دمج 100 قائمة مرتبة: كومة تحمل؟",
        questionEn: "Merging 100 sorted lists: heap holds?",
        optionsAr: [
          "كل العناصر",
          "رأس كل قائمة الحالي",
          "أكبر عنصر فقط",
          "قائمة واحدة",
        ],
        optionsEn: [
          "All elements",
          "Each list's current head",
          "Only largest element",
          "One list",
        ],
        answer: 1,
        explanationAr: "أصغر رأس يخرج وتاليه يدخل.",
        explanationEn: "Smallest head exits, its next enters.",
      },
    ],
  },
  {
    slug: "choosing-data-structure",
    titleAr:
      "اختيار هيكل البيانات: قرار مهندس لا حفظ قائمة (Choosing a Data Structure: An Engineer's Decision)",
    titleEn: "Choosing a data structure: an engineer's decision",
    summaryAr:
      "تجميع الكورس في قرار: حدد العمليات وتكرارها وحجم البيانات وقيود الذاكرة والترتيب، ثم اختر هيكلًا وبرر بمقايضات وقِس بمعيار (Benchmark) بدل تخمين.",
    summaryEn:
      "Gathering the course into a decision: define operations, frequency, data size, memory and order constraints, then choose a structure, justify by trade-offs, and measure by benchmark instead of guessing.",
    duration: "90 دقيقة",
    source: "https://algs4.cs.princeton.edu/home/",
    prerequisitesAr: [
      "الدرس السابق: تطبيقات الكومة: أكبر K وجدولة وفرز كومة (Heap Applications: Top-K, Scheduling, Heapsort).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Heap applications: top-K, scheduling, and heapsort.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "صياغة أسئلة اختيار قبل تسمية هيكل.",
      "مطابقة عمليات شائعة بهياكلها الأنسب.",
      "تمييز نوع مجرد عن تحقيق وكلفة خفية.",
      "قياس أداء بمعيار عادل وبيانات واقعية.",
      "تجنب تحسين مبكر وتعقيد بلا حاجة.",
    ],
    objectivesEn: [
      "Formulate choice questions before naming a structure.",
      "Match common operations to best-fit structures.",
      "Distinguish abstract type from implementation and hidden costs.",
      "Benchmark fairly with realistic data.",
      "Avoid premature optimization and needless complexity.",
    ],
    explanationAr: [
      "سؤال «ما أفضل هيكل؟» ناقص دائمًا. أسئلة كاملة: ما العمليات؟ كم تتكرر كل؟ كم حجم البيانات ونموها؟ هل ترتيب أو نطاق أو أولوية أو عضوية أو اتصال؟ قيود ذاكرة وزمن؟ إجاباتها تسمي الهيكل تقريبًا بنفسها.",
      "خريطة قرار سريعة: ترتيب وصول وفهرس قائمة، وآخر داخل مكدس، وأقدم طابور، وبحث بمفتاح قاموس، وعضوية وتفرد مجموعة، وترتيب ونطاق BST متوازنة، وبادئة تراي، وأهم تالٍ كومة، وعلاقات ومسارات رسم، واتصال ديناميكي Union-Find. هياكل تتركب: قاموس لقوائم، وكومة مع مجموعة ملغاة، ورسم بقائمة مجاورة قاموسية.",
      "كلف خفية: ذاكرة أسهم عقد، ونسخ نمو، وتصادمات، وعدم استقرار فرز، وعمق تكرار، وترتيب غير مضمون مجموعة. ونوع مجرد وعد سلوك قد تحققه هياكل بكلف مختلفة: طابور أولوية كومة أو BST، وخريطة تجزئة أو شجرة. اختر وعدًا أولًا ثم تحقيقًا بقيودك.",
      "قِس قبل أن تحسّن: معيار (Benchmark) ببيانات بحجم واقعي وتوزيع واقعي وتكرار قياس، وقارن بديلين بسيطين أولًا. تحسين مبكر (Premature Optimization) تعقيد يسرق وقت صحّة ووضوح. أبسط هيكل يفي بعملياتك مقاسًا هو الهندسة الجيدة.",
    ],
    explanationEn: [
      "“What is the best structure?” is always incomplete. Complete questions: What operations? How often each? Data size and growth? Order, range, priority, membership, or connectivity? Memory and time constraints? Their answers almost name the structure themselves.",
      "Quick decision map: arrival order and index a list; last-in a stack; oldest a queue; key lookup a dict; membership and uniqueness a set; order and range a balanced BST; prefix a trie; next-most-important a heap; relations and paths a graph; dynamic connectivity union-find. Structures compose: dict of lists, heap with cancelled set, graph as dict adjacency.",
      "Hidden costs: node arrow memory, growth copying, collisions, sort instability, recursion depth, unguaranteed set order. An abstract type is a behavior promise implementable at different costs: priority queue by heap or BST, map by hash or tree. Choose the promise first, then implementation by your constraints.",
      "Measure before optimizing: benchmark with realistic size and distribution, repeated measurement, comparing two simple alternatives first. Premature optimization is complexity stealing correctness and clarity time. The simplest structure measurably meeting your operations is good engineering.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سؤال يسمي هيكله (Start here: a question names its structure)",
          en: "Start here: an easy example first—a question names its structure",
        },
        paragraphs: {
          ar: [
            "ثلاث حاجات وثلاثة هياكل في قاموس قرار مصغر: اقرأ الحاجة واختر قبل رؤية الجواب.",
            "شرح سطرًا سطرًا: (1) decisions قاموس حاجة لهيكل. (2) for تمر على أزواج حاجة وهيكل بـitems. (3) نعرض كل حاجة وهيكلها. لاحظ أن كل حاجة عملية متكررة: تراجع آخر، وبحث اسم، وأهم مهمة. العملية تسمي الهيكل.",
          ],
          en: [
            "Three needs and three structures in a miniature decision dict: read the need and choose before seeing the answer.",
            "Line by line: (1) decisions maps need to structure. (2) for visits need-structure pairs via items. (3) Show each need and structure. Note each need is a frequent operation: last undo, name lookup, most important task. The operation names the structure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'decisions = {"undo last action": "stack", "find by name": "dict", "most urgent task": "heap"}\nfor need, structure in decisions.items():\n    print(need, "->", structure)',
          explanation: {
            ar: "عملية متكررة تسمي هيكلها.",
            en: "Frequent operation names its structure.",
          },
          expectedOutput:
            "undo last action -> stack\nfind by name -> dict\nmost urgent task -> heap",
        },
        table: {
          title: {
            ar: "قرار: خريطة هياكل الكورس (Decision: course structure map)",
            en: "Decision: course structure map",
          },
          headers: {
            ar: ["العملية الحاكمة", "الهيكل", "كلفتها"],
            en: ["Governing operation", "Structure", "Its cost"],
          },
          rows: [
            {
              cellsAr: ["فهرس وترتيب وصول", "قائمة", "قراءة O(1) بحث O(n)"],
              cellsEn: [
                "Index and arrival order",
                "List",
                "Read O(1), search O(n)",
              ],
            },
            {
              cellsAr: ["بحث بمفتاح وعضوية", "قاموس ومجموعة", "O(1) متوسط"],
              cellsEn: [
                "Key lookup and membership",
                "Dict and set",
                "Average O(1)",
              ],
            },
            {
              cellsAr: ["ترتيب ونطاق وأصغر", "BST متوازنة", "O(log n)"],
              cellsEn: ["Order, range, smallest", "Balanced BST", "O(log n)"],
            },
            {
              cellsAr: [
                "أهم تالٍ وبادئة وعلاقات",
                "كومة وتراي ورسم",
                "بحسب العملية",
              ],
              cellsEn: [
                "Next important, prefix, relations",
                "Heap, trie, graph",
                "By operation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب عملياتك قبل شيفرتك",
            en: "Tip: write operations before code",
          },
          body: {
            ar: "قائمة عمليات وتكرارها على ورقة قبل اختيار هيكل تمنع اختيارًا بالعادة أو الموضة.",
            en: "A list of operations and frequencies on paper before choosing prevents habit-or-fashion choices.",
          },
        },
      },
      {
        title: {
          ar: "تركيب هياكل: فهرس وسوم مقالات (Composing structures: article tag index)",
          en: "Composing structures: article tag index",
        },
        paragraphs: {
          ar: [
            "قاموس وسم لقائمة مقالات: بحث وسم سريع وترتيب مقالاته محفوظ. هيكلان يتعاونان.",
            "شرح سطرًا سطرًا: (1) index قاموس فارغ. (2) مقالات أزواج عنوان ووسم. (3) for تمر على كل زوج. (4) setdefault تعيد قائمة الوسم موجودة أو تصنع فارغة، ثم append تضيف العنوان. (5) نعرض مقالات وسم python. قاموس للوصول وقائمة للترتيب؛ تركيب هياكل هو تصميم واقعي.",
          ],
          en: [
            "Dict of tag to article list: fast tag lookup with article order preserved. Two structures cooperate.",
            "Line by line: (1) index empty dict. (2) Articles as title-tag pairs. (3) for visits each pair. (4) setdefault returns the tag's list if present or makes an empty one, then append adds the title. (5) Show python-tag articles. Dict for access, list for order; composing structures is real design.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'index = {}\narticles = [("Intro", "python"), ("Trees", "data"), ("Dicts", "python")]\nfor title, tag in articles:\n    index.setdefault(tag, []).append(title)\nprint(index["python"])',
          explanation: {
            ar: "قاموس قوائم فهرس وسوم.",
            en: "Dict-of-lists tag index.",
          },
          expectedOutput: "['Intro', 'Dicts']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: تركيب بلا اتساق",
            en: "Warning: composition without consistency",
          },
          body: {
            ar: "هيكلان يحملان الحقيقة نفسها قد يختلفان عند تحديث أحدهما. حدد مصدر حقيقة واحدًا وحدّث المركب في مكان واحد.",
            en: "Two structures holding the same truth may diverge when one updates. Fix one source of truth and update the composite in one place.",
          },
        },
      },
      {
        title: {
          ar: "قياس بسيط قبل حكم (Simple measurement before judgment)",
          en: "Simple measurement before judgment",
        },
        paragraphs: {
          ar: [
            "بحث عضوية في قائمة مقابل مجموعة على بيانات أكبر: نقيس زمنًا تقريبيًا بأداة timeit الجاهزة.",
            "شرح سطرًا سطرًا: (1) استيراد timeit قياس. (2) قائمة أرقام حتى 9999 بـrange وlist. (3) مجموعة منها بـset. (4) قياس بحث 9999 في قائمة ألف مرة؛ lambda دالة صغيرة بلا اسم تؤجل التنفيذ للقياس. (5) قياس بحثه في مجموعة. (6) نعرض زمنين؛ مجموعة أسرع بمراحل عادة. أرقام تختلف بجهازك؛ النسبة والاتجاه درس لا رقم محفوظ.",
          ],
          en: [
            "Membership search in list versus set on larger data: measure approximate time with ready timeit.",
            "Line by line: (1) Import timeit measurement. (2) Number list to 9999 via range and list. (3) A set of it via set. (4) Time searching 9999 in list a thousand times; lambda is a small unnamed function deferring execution for measurement. (5) Time searching it in set. (6) Show both times; set is usually orders faster. Numbers vary by machine; ratio and direction are the lesson, not a memorized figure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import timeit\nnumbers_list = list(range(10000))\nnumbers_set = set(numbers_list)\nlist_time = timeit.timeit(lambda: 9999 in numbers_list, number=1000)\nset_time = timeit.timeit(lambda: 9999 in numbers_set, number=1000)\nprint("list slower:", list_time > set_time)',
          explanation: {
            ar: "قياس عضوية قائمة مقابل مجموعة.",
            en: "Membership timing list versus set.",
          },
          expectedOutput: "list slower: True",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات واقعية للقياس",
            en: "Note: realistic data for measurement",
          },
          body: {
            ar: "قياس على 10 عناصر أو توزيع مثالي يضلل. حجم وتوزيع وتكرار عمليات كالواقع، وكرر القياس وخذ وسيطًا.",
            en: "Measuring on 10 items or ideal distribution misleads. Realistic size, distribution, and operation frequency; repeat and take median.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار بالموضة",
          en: "Mistake: choosing by fashion",
        },
        body: {
          ar: "هيكل رائج بلا عملية تناسبه تعقيد مجاني. عملياتك أولًا.",
          en: "A trendy structure with no fitting operation is free complexity. Your operations first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين قبل قياس",
          en: "Mistake: optimizing before measuring",
        },
        body: {
          ar: "قد تحسن جزءًا لا يستهلك وقتًا. قِس عنق الزجاجة الحقيقي أولًا.",
          en: "You may optimize a part consuming no time. Measure the real bottleneck first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان نمو البيانات",
          en: "Mistake: forgetting data growth",
        },
        body: {
          ar: "هيكل يكفي ألفًا قد ينهار عند مليون. صمم لنمو متوقع واختبر عنده.",
          en: "A structure fine for a thousand may collapse at a million. Design for expected growth and test there.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر وبرر بجدول",
          en: "Exercise: choose and justify in a table",
        },
        prompt: {
          ar: "ثلاث حاجات في قاموس: عضوية معرف، وترتيب وصول، وبادئة كلمة؛ اعرض هيكل كل.",
          en: "Three needs in a dict: ID membership, arrival order, word prefix; show each structure.",
        },
        requirements: {
          ar: ["مجموعة وقائمة وتراي."],
          en: ["Set, list, and trie."],
        },
        hint: {
          ar: "عملية حاكمة لكل حاجة.",
          en: "A governing operation per need.",
        },
        solution: {
          language: "python",
          code: 'choices = {"seen id?": "set", "arrival order": "queue", "word prefix": "trie"}\nfor need, structure in choices.items():\n    print(need, "->", structure)',
          explanation: {
            ar: "قرارات هياكل بعملياتها.",
            en: "Structure decisions by operations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فهرس مؤلفين",
          en: "Exercise: author index",
        },
        prompt: {
          ar: "كتب بمؤلفين في قاموس قوائم واعرض كتب مؤلف واحد.",
          en: "Books by authors in a dict of lists; show one author's books.",
        },
        requirements: {
          ar: ["setdefault ثم append."],
          en: ["setdefault then append."],
        },
        hint: {
          ar: "قاموس وصول وقائمة ترتيب.",
          en: "Dict access, list order.",
        },
        solution: {
          language: "python",
          code: 'index = {}\nbooks = [("Algorithms", "Sara"), ("Trees", "Omar"), ("Graphs", "Sara")]\nfor title, author in books:\n    index.setdefault(author, []).append(title)\nprint(index["Sara"])',
          explanation: {
            ar: "فهرس مؤلفين مركب.",
            en: "Composite author index.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا أفضل هيكل مطلقًا؛ عمليات وتكرار وحجم يقررون.",
      "خريطة قرار: قائمة ومكدس وطابور وقاموس ومجموعة وشجرة وكومة ورسم.",
      "هياكل تتركب باتساق مصدر حقيقة واحد.",
      "كلف خفية ذاكرة وتصادم وعمق وترتيب غير مضمون.",
      "قِس بواقعية قبل تحسين، وأبسط كافٍ هو الأفضل.",
    ],
    takeawaysEn: [
      "No absolute best structure; operations, frequency, size decide.",
      "Decision map: list, stack, queue, dict, set, tree, heap, graph.",
      "Structures compose with one source of truth consistency.",
      "Hidden costs: memory, collisions, depth, unguaranteed order.",
      "Measure realistically before optimizing; simplest sufficient is best.",
    ],
    glossary: [
      {
        term: "Trade-off",
        definition: {
          ar: "مقايضة مكسب مقابل كلفة في قرار هيكل.",
          en: "Gain versus cost in a structure decision.",
        },
      },
      {
        term: "Benchmark",
        definition: {
          ar: "معيار قياس أداء ببيانات واقعية متكررة.",
          en: "Performance measurement with repeated realistic data.",
        },
      },
      {
        term: "Premature optimization",
        definition: {
          ar: "تحسين مبكر قبل قياس عنق زجاجة.",
          en: "Optimizing before measuring the bottleneck.",
        },
      },
      {
        term: "Composition",
        definition: {
          ar: "تركيب هياكل متعاونة بمصدر حقيقة واحد.",
          en: "Cooperating structures with one source of truth.",
        },
      },
      {
        term: "Abstract data type",
        definition: {
          ar: "وعد سلوك يتحقق بهياكل متعددة الكلف.",
          en: "Behavior promise with multiple-cost implementations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — decision map demo\ndecisions = {\n    "undo": "stack",\n    "oldest first": "queue",\n    "find by key": "dict",\n    "seen before?": "set",\n    "sorted range": "balanced BST",\n    "most urgent": "heap",\n    "relations": "graph",\n}\nfor need, structure in decisions.items():\n    print(need, "->", structure)',
    quiz: [
      {
        questionAr: "أول سؤال قبل اختيار هيكل؟",
        questionEn: "First question before choosing a structure?",
        optionsAr: [
          "ما الرائج؟",
          "ما الأسرع مطلقًا؟",
          "ما الأحدث؟",
          "ما العمليات وتكرارها وحجم البيانات؟",
        ],
        optionsEn: [
          "What is trendy?",
          "What is absolutely fastest?",
          "What is newest?",
          "What operations, frequency, and data size?",
        ],
        answer: 3,
        explanationAr: "العمليات والقيود تسمي الهيكل.",
        explanationEn: "Operations and constraints name the structure.",
      },
      {
        questionAr: "بحث بمفتاح وترتيب ونطاق معًا: الأنسب؟",
        questionEn: "Key lookup with order and range together: best fit?",
        optionsAr: ["BST متوازنة", "مجموعة", "مكدس", "طابور"],
        optionsEn: ["Balanced BST", "Set", "Stack", "Queue"],
        answer: 0,
        explanationAr: "ترتيب بنيوي ونطاق عمل الشجرة.",
        explanationEn: "Structural order and range are the tree's job.",
      },
      {
        questionAr: "تحسين أداء سليم يبدأ بـ؟",
        questionEn: "Sound performance optimization starts with?",
        optionsAr: [
          "إعادة كتابة كاملة",
          "قياس واقعي لعنق زجاجة",
          "هيكل معقد",
          "حذف اختبارات",
        ],
        optionsEn: [
          "Full rewrite",
          "Realistic bottleneck measurement",
          "Complex structure",
          "Deleting tests",
        ],
        answer: 1,
        explanationAr: "قياس قبل حكم وتحسين.",
        explanationEn: "Measure before judging and optimizing.",
      },
      {
        questionAr: "قاموس قوائم فهرس وسوم مثال على؟",
        questionEn: "Dict-of-lists tag index exemplifies?",
        optionsAr: ["دورة", "انحراف", "تركيب هياكل متعاونة", "تصادم"],
        optionsEn: [
          "A cycle",
          "Skew",
          "Composing cooperating structures",
          "Collision",
        ],
        answer: 2,
        explanationAr: "وصول قاموس وترتيب قائمة معًا.",
        explanationEn: "Dict access with list order together.",
      },
    ],
  },
  {
    slug: "data-structures-capstone",
    titleAr:
      "المشروع الختامي: مكتبة ذكية بهياكل متعاونة (Capstone: A Smart Library with Cooperating Structures)",
    titleEn: "Capstone: a smart library with cooperating structures",
    summaryAr:
      "مشروع ختامي بسلّم 100 نقطة: مكتبة كتب بقاموس فهرس ومجموعة وسوم ومكدس تراجع وطابور طلبات وكومة مواعيد إرجاع ورسم توصيات، مع اختبارات وقياس وتبرير قرارات.",
    summaryEn:
      "A 100-point capstone: a book library with dict index, tag set, undo stack, request queue, due-date heap, and recommendation graph, with tests, measurement, and justified decisions.",
    duration: "180 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "الدرس السابق: اختيار هيكل البيانات: قرار مهندس لا حفظ قائمة (Choosing a Data Structure: An Engineer's Decision).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Choosing a data structure: an engineer's decision.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تصميم مكتبة بهياكل متعاونة ومصدر حقيقة واحد.",
      "تنفيذ بحث ووسوم وتراجع وطلبات ومواعيد وتوصيات.",
      "كتابة اختبارات حالات حدّية وتكرار وغياب.",
      "قياس عمليات حاكمة وتبرير كل هيكل.",
      "عرض مشروع بسلّم تقييم 100 نقطة وشهادة.",
    ],
    objectivesEn: [
      "Design a library with cooperating structures and one source of truth.",
      "Implement lookup, tags, undo, requests, due dates, recommendations.",
      "Write edge-case, duplicate, and absence tests.",
      "Benchmark governing operations and justify each structure.",
      "Present a project with a 100-point rubric and certificate.",
    ],
    explanationAr: [
      "مشروعك مكتبة ذكية صغيرة لكن كاملة القرارات: كتب بمعرف فريد في قاموس فهرس بحث فوري، ووسوم كل كتاب مجموعة تفرد وعضوية، وإجراءات أمين مكتبة مكدس تراجع، وطلبات قراء طابور عدالة وصول، ومواعيد إرجاع كومة أقرب موعد، وتوصيات رسم كتب مرتبطة بوسوم أو قراء مشتركين وبحث عرض لأقرب توصية.",
      "مصدر حقيقة واحد: قاموس الكتب أصل، وبقية الهياكل فهارس مشتقة تحدّث في دوال واحدة عند إضافة وحذف وتعديل، حتى لا تختلف الحقيقة بين فهرس وآخر. كل عملية عامة توثق كلفتها: بحث O(1) متوسط، وطلب طابور O(1)، وأقرب موعد كومة O(log n)، وتوصية BFS O(V+E).",
      "سلّم التقييم 100 نقطة: تصميم وتبرير هياكل 20، وتنفيذ عمليات أساسية 25، واتساق فهارس ومصدر حقيقة 15، واختبارات حدّية وتكرار وغياب 20، وقياس أداء واقعي 10، وعرض وتوثيق وقرارات مقايضة 10. اجتياز بوابات الوحدات 60% وامتحان نهائي وشهادة إتمام عند إكمال المشروع وتقييمه الذاتي بصدق.",
      "ابدأ بنسخة مصغرة تعمل: كتابان وبحث وطلب وموعد، ثم وسّع هيكلًا هيكلًا مع اختبار بعد كل إضافة. مشروع يعمل صغيرًا ويكبر خير من تصميم ضخم لا يعمل. في أقسام هذا الدرس نموذج مصغر كامل تدرسه ثم تبني نسختك ببياناتك وميزة إضافية من اختيارك.",
    ],
    explanationEn: [
      "Your project is a small smart library complete in decisions: books by unique ID in a dict index for instant lookup, each book's tags a set for uniqueness and membership, librarian actions an undo stack, reader requests a fairness queue, due dates a soonest heap, and recommendations a graph of books linked by shared tags or readers with breadth search for nearest recommendation.",
      "One source of truth: the books dict is the original; other structures are derived indexes updated in single functions on add, delete, and edit, so truth never diverges between indexes. Each public operation documents its cost: lookup average O(1), queue request O(1), soonest due heap O(log n), recommendation BFS O(V+E).",
      "The 100-point rubric: structure design and justification 20, core operations implementation 25, index consistency and source of truth 15, edge/duplicate/absence tests 20, realistic performance measurement 10, presentation, documentation, and trade-off decisions 10. Unit gates at 60%, a final exam, and a completion certificate on finishing the project with honest self-assessment.",
      "Start with a working miniature: two books, lookup, request, due date; then expand structure by structure with a test after each addition. A small working project that grows beats a huge design that never works. This lesson's sections hold a complete miniature model to study, then build your version with your data and one extra feature of your choice.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نواة مكتبة مصغرة (Start here: miniature library core)",
          en: "Start here: an easy example first—miniature library core",
        },
        paragraphs: {
          ar: [
            "قاموس كتب ومجموعة وسوم وبحث بمعرف: نواة المشروع في خمسة أسطر.",
            "شرح سطرًا سطرًا: (1) books قاموس معرف لعنوان. (2) tags مجموعة وسوم بلا تكرار. (3) بحث معرف 101 يعرض عنوانه فوريًا. (4) عضوية وسم python في المجموعة True. (5) عدد الكتب بـlen. هذه نواة تتوسع: طابور طلبات وكومة مواعيد ومكدس تراجع ورسم توصيات حول القاموس نفسه.",
          ],
          en: [
            "Books dict, tag set, and ID lookup: the project core in five lines.",
            "Line by line: (1) books maps ID to title. (2) tags is a duplicate-free tag set. (3) ID 101 lookup shows its title instantly. (4) Tag python membership in set is True. (5) Book count via len. This core expands: request queue, due heap, undo stack, and recommendation graph around the same dict.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'books = {101: "Algorithms", 102: "Trees"}\ntags = {"python", "data"}\nprint(books[101])\nprint("python" in tags)\nprint(len(books))',
          explanation: {
            ar: "نواة قاموس ومجموعة لمكتبة.",
            en: "Dict and set library core.",
          },
          expectedOutput: "Algorithms\nTrue\n2",
        },
        table: {
          title: {
            ar: "قرار: سلّم تقييم المشروع 100 نقطة (Decision: capstone rubric, 100 points)",
            en: "Decision: capstone rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل إنجاز"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["تصميم وتبرير هياكل", "20", "جدول عملية لهيكل وكلفة"],
              cellsEn: [
                "Structure design and justification",
                "20",
                "Operation-to-structure cost table",
              ],
            },
            {
              cellsAr: [
                "عمليات أساسية",
                "25",
                "بحث وطلب وموعد وتراجع وتوصية تعمل",
              ],
              cellsEn: [
                "Core operations",
                "25",
                "Working lookup, request, due, undo, recommendation",
              ],
            },
            {
              cellsAr: ["اتساق فهارس", "15", "مصدر حقيقة وتحديث موحد"],
              cellsEn: [
                "Index consistency",
                "15",
                "Source of truth, unified updates",
              ],
            },
            {
              cellsAr: [
                "اختبارات وقياس وعرض",
                "40",
                "حدّية وتكرار وغياب ومعيار وتوثيق",
              ],
              cellsEn: [
                "Tests, measurement, presentation",
                "40",
                "Edge, duplicate, absence, benchmark, docs",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نسخة تعمل ثم توسع",
            en: "Tip: working version, then expand",
          },
          body: {
            ar: "أنهِ نواة بحث وطلب وموعد تعمل واختبرها، ثم أضف تراجعًا وتوصيات. تقدم مرئي يحمي المشروع من تصميم لا ينتهي.",
            en: "Finish a working lookup-request-due core and test it, then add undo and recommendations. Visible progress protects the project from endless design.",
          },
        },
      },
      {
        title: {
          ar: "طلبات ومواعيد وتراجع متعاونة (Cooperating requests, due dates, and undo)",
          en: "Cooperating requests, due dates, and undo",
        },
        paragraphs: {
          ar: [
            "طابور طلبات قراء وكومة مواعيد إرجاع ومكدس تراجع في نموذج واحد صغير.",
            "شرح سطرًا سطرًا: (1) استيراد deque وheapq. (2) طابور طلبات قارئين. (3) خدمة أقدم طلب بـpopleft. (4) كومة مواعيد زوج موعد وكتاب. (5) دفع موعد 7 لكتاب Trees. (6) دفع موعد 3 لكتاب Algorithms فيصعد قمة أقرب. (7) سحب أقرب موعد وعرضه. (8) مكدس إجراءات فيه إضافة كتاب. (9) تراجع يسحب آخر إجراء. ثلاثة هياكل ثلاث قواعد خروج مختلفة بوعي.",
          ],
          en: [
            "Reader request queue, due-date heap, and undo stack in one small model.",
            "Line by line: (1) Import deque and heapq. (2) Two-reader request queue. (3) Serve oldest request via popleft. (4) Due heap of deadline-book pairs. (5) Push deadline 7 for Trees. (6) Push deadline 3 for Algorithms, bubbling to soonest top. (7) Pop and show soonest due. (8) Action stack holding add-book. (9) Undo pops last action. Three structures, three consciously different exit rules.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\nimport heapq\nrequests = deque(["Sara", "Omar"])\nprint("serve:", requests.popleft())\ndue = []\nheapq.heappush(due, (7, "Trees"))\nheapq.heappush(due, (3, "Algorithms"))\nprint("due first:", heapq.heappop(due))\nactions = ["add book 102"]\nprint("undo:", actions.pop())',
          explanation: {
            ar: "طابور وكومة ومكدس بقواعد خروج مختلفة.",
            en: "Queue, heap, and stack with different exit rules.",
          },
          expectedOutput:
            "serve: Sara\ndue first: (3, 'Algorithms')\nundo: add book 102",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: اتساق عند حذف كتاب",
            en: "Warning: consistency on book deletion",
          },
          body: {
            ar: "حذف كتاب من قاموس يترك وسومه وطلباته ومواعيد نسخًا يتيمة إن لم تحدث كل فهرس. دالة حذف واحدة تنظف الكل أو حذف كسول موثق.",
            en: "Deleting a book from the dict leaves its tags, requests, and due entries orphaned unless every index updates. One delete function cleans all, or documented lazy deletion.",
          },
        },
      },
      {
        title: {
          ar: "توصيات رسم واختبار حدّي (Recommendation graph and edge test)",
          en: "Recommendation graph and edge test",
        },
        paragraphs: {
          ar: [
            "رسم كتب مرتبطة وBFS لأقرب توصية، واختبار بحث غائب بلا خطأ.",
            "شرح سطرًا سطرًا: (1) استيراد deque. (2) رسم توصيات: Algorithms جاراها Trees وGraphs. (3) طابور BFS يبدأ بـAlgorithms. (4) مُزارة فيها البداية. (5) ترتيب زيارة فارغ. (6) كرّر ما دام الطابور غير فارغ. (7) خذ مقدمة كتابًا حاليًا. (8) أضفه لترتيب الزيارة. (9) for تمر على جيرانه. (10) إن جار غير مُزار. (11) علّمه مُزارًا. (12) ادفعه خلف طابور. (13) اعرض ترتيب توصيات قرب. (14) اختبار غائب: get ببديل unknown بلا KeyError.",
          ],
          en: [
            "Linked-books graph and BFS for nearest recommendation, plus an absent-lookup test without error.",
            "Line by line: (1) Import deque. (2) Recommendation graph: Algorithms neighbors Trees and Graphs. (3) BFS queue starting Algorithms. (4) Visited containing start. (5) Empty visit order. (6) Repeat while queue non-empty. (7) Take front as current book. (8) Append to visit order. (9) for visits its neighbors. (10) If neighbor unvisited. (11) Mark visited. (12) Enqueue behind. (13) Show closeness recommendation order. (14) Absence test: get with unknown fallback, no KeyError.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\ngraph = {"Algorithms": ["Trees", "Graphs"], "Trees": ["Algorithms"], "Graphs": ["Algorithms"]}\nqueue = deque(["Algorithms"])\nvisited = {"Algorithms"}\norder = []\nwhile queue:\n    book = queue.popleft()\n    order.append(book)\n    for neighbor in graph[book]:\n        if neighbor not in visited:\n            visited.add(neighbor)\n            queue.append(neighbor)\nprint(order)\nbooks = {101: "Algorithms"}\nprint(books.get(999, "unknown"))',
          explanation: {
            ar: "توصية BFS واختبار غياب آمن.",
            en: "BFS recommendation and safe absence test.",
          },
          expectedOutput: "['Algorithms', 'Trees', 'Graphs']\nunknown",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عرض المشروع",
            en: "Note: presenting the project",
          },
          body: {
            ar: "اعرض جدول عملية لهيكل وكلفة، ونموذجًا يعمل، واختبارات حدّية، وقياسًا واحدًا واقعيًا، ومقايضة واحدة قبلتها بوعي. هذا عرض مهندس لا مجرد شيفرة.",
            en: "Present an operation-to-structure cost table, a working model, edge tests, one realistic benchmark, and one consciously accepted trade-off. That is an engineer's presentation, not mere code.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهارس تختلف حقيقتها",
          en: "Mistake: indexes diverging in truth",
        },
        body: {
          ar: "تحديث قاموس دون وسوم وطلبات يصنع مكتبة متناقضة. دوال تحديث موحدة ومصدر حقيقة واحد.",
          en: "Updating dict without tags and requests makes a contradictory library. Unified update functions, one source of truth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع ضخم لا يعمل",
          en: "Mistake: huge project that never works",
        },
        body: {
          ar: "ابدأ نواة تعمل ووسّع بهيكل واختبار كل مرة. تقدم صغير مرئي.",
          en: "Start with a working core; expand one structure and test at a time. Small visible progress.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا اختبارات حدّية",
          en: "Mistake: no edge-case tests",
        },
        body: {
          ar: "فراغ وتكرار وغياب وحذف أخير حالات تنكسر عندها المشاريع. اختبرها صراحة.",
          en: "Empty, duplicate, absence, and last deletion are where projects break. Test them explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف كتابًا باتساق",
          en: "Exercise: add a book consistently",
        },
        prompt: {
          ar: "قاموس كتب وفهرس وسوم: أضف كتابًا بوسمه في الهيكلين واعرض بحثه ووسمه.",
          en: "Books dict and tag index: add a book with its tag in both structures; show its lookup and tag list.",
        },
        requirements: {
          ar: ["حدّث قاموسًا وفهرس وسوم معًا."],
          en: ["Update dict and tag index together."],
        },
        hint: {
          ar: "دالة إضافة واحدة تمنع اختلافًا.",
          en: "One add function prevents divergence.",
        },
        solution: {
          language: "python",
          code: 'books = {101: "Algorithms"}\ntag_index = {"data": [101]}\nbooks[102] = "Trees"\ntag_index.setdefault("data", []).append(102)\nprint(books[102])\nprint(tag_index["data"])',
          explanation: {
            ar: "إضافة متسقة بهيكلين.",
            en: "Consistent addition across two structures.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار تكرار وغياب",
          en: "Exercise: duplicate and absence test",
        },
        prompt: {
          ar: "مجموعة معرفات: إضافة مكرر لا تغير عددًا، وبحث غائب يعيد unknown.",
          en: "ID set: duplicate addition keeps count; absent lookup returns unknown.",
        },
        requirements: {
          ar: ["افحص len بعد تكرار."],
          en: ["Check len after duplicate."],
        },
        hint: {
          ar: "تفرد مجموعة وget آمن.",
          en: "Set uniqueness and safe get.",
        },
        solution: {
          language: "python",
          code: 'ids = {101, 102}\nids.add(101)\nprint(len(ids))\nbooks = {101: "Algorithms"}\nprint(books.get(999, "unknown"))',
          explanation: {
            ar: "تكرار وغياب بلا خطأ.",
            en: "Duplicate and absence without error.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكتبة ذكية هياكل متعاونة بمصدر حقيقة واحد.",
      "قاموس بحث ومجموعة وسوم ومكدس تراجع وطابور طلبات وكومة مواعيد ورسم توصيات.",
      "سلّم 100: تصميم 20 وعمليات 25 واتساق 15 واختبارات وقياس وعرض 40.",
      "نواة تعمل صغيرة ثم توسع بهيكل واختبار كل مرة.",
      "تبرير عملية لهيكل وكلفة وقياس واقعي عرض مهندس.",
    ],
    takeawaysEn: [
      "A smart library is cooperating structures with one source of truth.",
      "Dict lookup, tag set, undo stack, request queue, due heap, recommendation graph.",
      "Rubric 100: design 20, operations 25, consistency 15, tests/measurement/presentation 40.",
      "Small working core, then expand one structure and test at a time.",
      "Operation-to-structure justification, cost, and realistic benchmark are an engineer's presentation.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات الكورس كاملة.",
          en: "Final project gathering whole-course skills.",
        },
      },
      {
        term: "Source of truth",
        definition: {
          ar: "مصدر حقيقة واحد تتفرع منه فهارس مشتقة.",
          en: "One original from which derived indexes branch.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم بنقاط ومعايير معلنة.",
          en: "Scoring scale with declared criteria.",
        },
      },
      {
        term: "Index consistency",
        definition: {
          ar: "اتساق فهارس مع مصدر حقيقتها عند تحديث.",
          en: "Indexes agreeing with their source on update.",
        },
      },
      {
        term: "Edge-case test",
        definition: {
          ar: "اختبار حالة حدّية فراغ وتكرار وغياب.",
          en: "Testing empty, duplicate, absence cases.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — smart library miniature\nfrom collections import deque\nimport heapq\nbooks = {101: "Algorithms", 102: "Trees", 103: "Graphs"}\nrequests = deque(["Sara", "Omar"])\ndue = [(7, "Trees"), (3, "Algorithms")]\nheapq.heapify(due)\nprint("book 102:", books[102])\nprint("serve:", requests.popleft())\nprint("due first:", heapq.heappop(due))\nprint("unknown:", books.get(999, "unknown"))',
    quiz: [
      {
        questionAr: "بحث كتاب بمعرف فوريًا في مكتبة: هيكل؟",
        questionEn: "Instant book lookup by ID in the library: structure?",
        optionsAr: ["قاموس فهرس", "قائمة وفحص", "مكدس", "رسم"],
        optionsEn: ["Dict index", "List scan", "Stack", "Graph"],
        answer: 0,
        explanationAr: "مفتاح لخانة بقفزة تجزئة.",
        explanationEn: "Key to slot by hash jump.",
      },
      {
        questionAr: "طلبات قراء بعدالة وصول: هيكل؟",
        questionEn: "Reader requests with arrival fairness: structure?",
        optionsAr: ["كومة", "طابور FIFO", "مجموعة", "تراي"],
        optionsEn: ["Heap", "FIFO queue", "Set", "Trie"],
        answer: 1,
        explanationAr: "أقدم طلب يخدم أولًا.",
        explanationEn: "Oldest request served first.",
      },
      {
        questionAr: "أقرب موعد إرجاع دائمًا: هيكل؟",
        questionEn: "Always soonest due date: structure?",
        optionsAr: ["طابور عادل", "قائمة مرتبطة", "كومة دنيا مواعيد", "مصفوفة"],
        optionsEn: ["Fair queue", "Linked list", "Due-date min-heap", "Array"],
        answer: 2,
        explanationAr: "قمة كومة أصغر موعد.",
        explanationEn: "Heap top is smallest deadline.",
      },
      {
        questionAr: "فهارس مكتبة تختلف بعد تحديث: علاج تصميمي؟",
        questionEn: "Library indexes diverge after update: design cure?",
        optionsAr: [
          "هياكل أكثر",
          "حذف اختبارات",
          "فرز يومي فقط",
          "مصدر حقيقة واحد ودوال تحديث موحدة",
        ],
        optionsEn: [
          "More structures",
          "Delete tests",
          "Daily sorting only",
          "One source of truth and unified update functions",
        ],
        answer: 3,
        explanationAr: "اتساق يصمم لا يرقع.",
        explanationEn: "Consistency is designed, not patched.",
      },
    ],
  },
];
