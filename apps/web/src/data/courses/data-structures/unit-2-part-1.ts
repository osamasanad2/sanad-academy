import type { CourseLesson } from "@/data/course-types";

export const dataStructuresUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "queues-deques",
    titleAr:
      "الطوابير: أول داخل أول خارج، والطابور المزدوج (Queues: First In First Out, and Deques)",
    titleEn: "Queues: first in first out, and deques",
    summaryAr:
      "الطابور (Queue) صف انتظار عادل: إضافة في الخلف (Enqueue) وأخذ من المقدمة (Dequeue) بمبدأ FIFO. ستتعلم لماذا قائمة Python بطيئة هنا، وdeque السريعة من الطرفين، والطابور الدائري.",
    summaryEn:
      "A queue is a fair waiting line: enqueue at the back, dequeue from the front, by FIFO. You will learn why a Python list is slow here, the two-ended deque, and the circular queue.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3/library/collections.html",
    prerequisitesAr: [
      "الدرس السابق: المكدسات: آخر ما يدخل أول ما يخرج (Stacks: Last In, First Out).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Stacks: last in, first out.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف FIFO وعمليتي enqueue وdequeue.",
      "شرح بطء pop(0) في قائمة وإزاحتها.",
      "استعمال deque للإضافة والأخذ من الطرفين.",
      "فهم الطابور الدائري بمؤشرين في مصفوفة.",
      "تمييز طابور عادي عن طابور أولوية.",
    ],
    objectivesEn: [
      "Define FIFO and enqueue/dequeue.",
      "Explain list pop(0) slowness and shifting.",
      "Use deque to add and take from both ends.",
      "Understand the circular queue with two indexes in an array.",
      "Distinguish a plain queue from a priority queue.",
    ],
    explanationAr: [
      "صف عند مخبز: من وصل أولًا يُخدم أولًا. هذا FIFO: First In, First Out — أول داخل أول خارج، عكس المكدس. الطابور (Queue) له مقدمة (Front) للأخذ وخلف (Back) للإضافة: Enqueue إضافة في الخلف، وDequeue أخذ من المقدمة. عدالة الترتيب هي وعد الطابور.",
      "قائمة Python طابور سيئ: الأخذ من المقدمة pop(0) يزيح كل العناصر يسارًا O(n). الحل deque من مكتبة collections: هيكل مزدوج الطرفين (Double-Ended Queue) يضيف ويأخذ من الطرفين O(1) لأنه كتل مرتبطة لا رف واحد. append وpopleft زوج الطابور، وappendleft وpop زوج معكوس.",
      "الطابور الدائري (Circular Queue) تحقيق آخر: مصفوفة ثابتة ومؤشرا مقدمة وخلف يدوران حولها بباقي القسمة %. لا إزاحة ولا نمو؛ عند الامتلاء يرفض أو يكتب فوق الأقدم بحسب التصميم. تعيش الفكرة في مخازن الصوت والشبكات الدائرية.",
      "طابور الأولوية (Priority Queue) ليس طابورًا عادلًا: يخرج الأهم أو الأقرب موعدًا لا الأقدم. تحقيقه كومة (Heap) في درس لاحق. الخلط بينهما خطأ تصميم: اسأل هل الترتيب بالوصول أم بالأهمية؟",
    ],
    explanationEn: [
      "A bakery line: whoever arrived first is served first. This is FIFO: First In, First Out—the stack's opposite. A queue has a front for taking and a back for adding: enqueue adds at the back, dequeue takes from the front. Order fairness is the queue's promise.",
      "A Python list is a bad queue: taking from the front pop(0) shifts all elements left, O(n). The solution is deque from collections: a double-ended queue adding and taking at both ends in O(1) because it is linked blocks, not one shelf. append and popleft are the queue pair; appendleft and pop the reverse pair.",
      "The circular queue is another implementation: a fixed array with front and back indexes wrapping around via modulo %. No shifting, no growth; when full it rejects or overwrites the oldest by design. The idea lives in audio and network ring buffers.",
      "A priority queue is not a fair queue: the most important or soonest-due exits, not the oldest. Its implementation is a heap, in a later lesson. Confusing them is a design error: ask whether order is by arrival or importance.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صف مخبز (Start here: a bakery line)",
          en: "Start here: an easy example first—a bakery line",
        },
        paragraphs: {
          ar: [
            "ثلاثة زبائن في طابور deque، نخدم الأول ثم ننظر لمن يليه.",
            "شرح سطرًا سطرًا: (1) from collections import deque تعني اجلب أداة deque من مكتبة collections الجاهزة؛ import استيراد. (2) queue طابور فيه ثلاثة أسماء؛ أولهم Sara في المقدمة. (3) popleft تأخذ من المقدمة اليسرى Sara وتعيدها للعرض. (4) queue[0] تنظر للمقدمة الجديدة Omar دون أخذ. جرّب append لزبون رابع في الخلف.",
          ],
          en: [
            "Three customers in a deque queue; we serve the first and see who is next.",
            "Line by line: (1) from collections import deque means bring the deque tool from the ready collections library; import is bringing in. (2) queue holds three names; Sara first at the front. (3) popleft takes Sara from the left front and returns her for display. (4) queue[0] peeks at the new front Omar without taking. Try append for a fourth customer at the back.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\nqueue = deque(["Sara", "Omar", "Lina"])\nprint("serving:", queue.popleft())\nprint("next:", queue[0])',
          explanation: {
            ar: "خدمة من المقدمة ونظر للتالي.",
            en: "Serve from front, peek at next.",
          },
          expectedOutput: "serving: Sara\nnext: Omar",
        },
        table: {
          title: {
            ar: "قرار: أي تحقيق للطابور؟ (Decision: which queue implementation?)",
            en: "Decision: which queue implementation?",
          },
          headers: {
            ar: ["التحقيق", "أخذ من مقدمة", "ملاحظة"],
            en: ["Implementation", "Front take", "Note"],
          },
          rows: [
            {
              cellsAr: ["قائمة pop(0)", "O(n) إزاحة", "بطيء عند الكبر"],
              cellsEn: ["List pop(0)", "O(n) shifting", "Slow at scale"],
            },
            {
              cellsAr: ["deque popleft", "O(1)", "الاختيار اليومي"],
              cellsEn: ["deque popleft", "O(1)", "The daily choice"],
            },
            {
              cellsAr: ["دائري بمصفوفة", "O(1)", "سعة ثابتة ورفض امتلاء"],
              cellsEn: [
                "Circular array",
                "O(1)",
                "Fixed capacity, full rejection",
              ],
            },
            {
              cellsAr: ["قائمة مرتبطة بمؤشر ذيل", "O(1)", "تحقيق يدوي تعليمي"],
              cellsEn: [
                "Linked list with tail pointer",
                "O(1)",
                "Manual teaching implementation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: deque ليست قائمة",
            en: "Tip: deque is not a list",
          },
          body: {
            ar: "الوصول العشوائي لمنتصف deque بطيء نسبيًا؛ هي للطرفين. إن احتجت فهارس كثيرة فالقائمة أنسب.",
            en: "Random access to deque's middle is relatively slow; it is for the ends. If you need many indexes, a list fits better.",
          },
        },
      },
      {
        title: {
          ar: "مهام تُعالج بترتيب وصولها (Tasks processed in arrival order)",
          en: "Tasks processed in arrival order",
        },
        paragraphs: {
          ar: [
            "طابور طباعة: ملفات تصل وتُطبع بالأقدم. نضيف ملفًا أثناء المعالجة فينتظر دوره بعد الموجودين.",
            "شرح سطرًا سطرًا: (1) استيراد deque. (2) طابور ملفين. (3) append تضيف report في الخلف. (4) while تكرر ما دام الطابور غير فارغ؛ deque فارغة تُعد False. (5) popleft تأخذ الأقدم وتعرض طباعته. الترتيب مضمون: a ثم b ثم report مهما تأخرت المعالجة.",
          ],
          en: [
            "A print queue: files arrive and print oldest first. We add a file during processing; it waits after existing ones.",
            "Line by line: (1) Import deque. (2) A two-file queue. (3) append adds report at the back. (4) while repeats while the queue is non-empty; an empty deque counts as False. (5) popleft takes the oldest and shows its printing. Order is guaranteed: a, then b, then report however slow processing is.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\nprint_queue = deque(["a.pdf", "b.pdf"])\nprint_queue.append("report.pdf")\nwhile print_queue:\n    print("printing", print_queue.popleft())',
          explanation: {
            ar: "معالجة FIFO كاملة حتى الفراغ.",
            en: "Full FIFO processing until empty.",
          },
          expectedOutput: "printing a.pdf\nprinting b.pdf\nprinting report.pdf",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: طابور بلا مستهلك ينفجر",
            en: "Warning: a queue with no consumer explodes",
          },
          body: {
            ar: "إن وصلت مهام أسرع من معالجتها نما الطابور بلا حد وأكل الذاكرة. الأنظمة الحقيقية تضع حدًا وترفض أو تبطئ المنتج (Backpressure).",
            en: "If tasks arrive faster than processing, the queue grows unbounded eating memory. Real systems cap it and reject or slow the producer (backpressure).",
          },
        },
      },
      {
        title: {
          ar: "طابور دائري بمؤشرين (Circular queue with two indexes)",
          en: "Circular queue with two indexes",
        },
        paragraphs: {
          ar: [
            "مصفوفة أربع خانات ومؤشر مقدمة يدور: الأخذ يحرّك المؤشر لا العناصر، والخانة المحررة يعاد استعمالها.",
            "شرح سطرًا سطرًا: (1) buffer مصفوفة أربع قيم. (2) front مؤشر المقدمة يبدأ 0. (3) نعرض قيمة المقدمة a. (4) front يتقدم بباقي القسمة على 4؛ % تعني باقي القسمة، فبعد 3 يعود 0. (5) نعرض المقدمة الجديدة b. (6) نكتب e في خانة a المحررة في نهاية الدورة. لا عنصر تحرك؛ المؤشرات فقط.",
          ],
          en: [
            "A four-slot array with a wrapping front index: taking moves the index, not elements, and freed slots are reused.",
            "Line by line: (1) buffer is a four-value array. (2) front index starts 0. (3) Show front value a. (4) front advances modulo 4; % means division remainder, so after 3 it returns to 0. (5) Show new front b. (6) Write e into a's freed slot at the cycle's end. No element moved; only indexes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'buffer = ["a", "b", "c", "d"]\nfront = 0\nprint("take:", buffer[front])\nfront = (front + 1) % 4\nprint("next front:", buffer[front])\nbuffer[0] = "e"\nprint(buffer)',
          explanation: {
            ar: "مؤشر يدور وخانة يعاد استعمالها.",
            en: "A wrapping index and a reused slot.",
          },
          expectedOutput: "take: a\nnext front: b\n['e', 'b', 'c', 'd']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: BFS يستعمل طابورًا",
            en: "Note: BFS uses a queue",
          },
          body: {
            ar: "بحث العرض في الرسوم البيانية لاحقًا يزور الأقرب أولًا لأنه طابور FIFO؛ المكدس يعطي بحث العمق. الهيكل يقرر ترتيب الزيارة.",
            en: "Breadth-first graph search later visits nearest first because it is a FIFO queue; a stack gives depth-first. The structure decides visit order.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: pop(0) على قائمة كبيرة",
          en: "Mistake: pop(0) on a large list",
        },
        body: {
          ar: "إزاحة كل العناصر كل مرة O(n²) إجمالًا. استعمل deque.",
          en: "Shifting all elements each time is O(n²) overall. Use deque.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخذ من فارغ",
          en: "Mistake: taking from empty",
        },
        body: {
          ar: "popleft على فارغ خطأ. افحص الفراغ أو انتظر منتجًا بحسب التصميم.",
          en: "popleft on empty errors. Check emptiness or wait for a producer by design.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط عادل بأولوية",
          en: "Mistake: confusing fair with priority",
        },
        body: {
          ar: "أقدم أولًا طابور، وأهم أولًا كومة أولوية. حدد قاعدة الخروج قبل اختيار الهيكل.",
          en: "Oldest first is a queue; most important first is a priority heap. Fix the exit rule before choosing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طابور مكالمات",
          en: "Exercise: a call queue",
        },
        prompt: {
          ar: "ثلاث مكالمات في deque، أضف رابعة، واخدم اثنتين واعرض الباقي.",
          en: "Three calls in a deque, add a fourth, serve two, show the rest.",
        },
        requirements: {
          ar: ["append للخلف وpopleft للمقدمة."],
          en: ["append to back, popleft from front."],
        },
        hint: {
          ar: "المخدوم الأقدم دائمًا.",
          en: "The served is always the oldest.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\ncalls = deque(["call1", "call2", "call3"])\ncalls.append("call4")\nprint(calls.popleft())\nprint(calls.popleft())\nprint(list(calls))',
          explanation: {
            ar: "خدمة FIFO وعرض الباقي.",
            en: "FIFO serving and showing the rest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: deque من الطرفين",
          en: "Exercise: deque from both ends",
        },
        prompt: {
          ar: "ابدأ بـ[b]، أضف a يسارًا وc يمينًا، واعرض الناتج.",
          en: "Start with [b], add a left and c right, show the result.",
        },
        requirements: {
          ar: ["appendleft لليسار."],
          en: ["appendleft for the left."],
        },
        hint: {
          ar: "طرفان سريعان هي ميزة deque.",
          en: "Two fast ends are deque's advantage.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\nitems = deque(["b"])\nitems.appendleft("a")\nitems.append("c")\nprint(list(items))',
          explanation: {
            ar: "إضافة من الطرفين.",
            en: "Adding from both ends.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الطابور FIFO: إضافة خلف وأخذ مقدمة بعدالة وصول.",
      "deque تعطي طرفين O(1) وقائمة pop(0) إزاحة O(n).",
      "الدائري مؤشرات تدور في مصفوفة ثابتة بلا إزاحة.",
      "طابور أولوية أهم أولًا لا أقدم، وتحقيقه كومة.",
      "طابور بلا حد أو مستهلك خطر ذاكرة.",
    ],
    takeawaysEn: [
      "A queue is FIFO: back add, front take, arrival fairness.",
      "deque gives O(1) ends; list pop(0) shifts O(n).",
      "Circular: wrapping indexes in a fixed array, no shifting.",
      "Priority queue is most-important first, implemented by a heap.",
      "An unbounded or consumer-less queue is a memory risk.",
    ],
    glossary: [
      {
        term: "Queue",
        definition: {
          ar: "طابور: FIFO إضافة خلف وأخذ مقدمة.",
          en: "FIFO: back add, front take.",
        },
      },
      {
        term: "Enqueue / Dequeue",
        definition: {
          ar: "إضافة للخلف وأخذ من المقدمة.",
          en: "Add to back, take from front.",
        },
      },
      {
        term: "Deque",
        definition: {
          ar: "طابور مزدوج الطرفين سريع الطرفين.",
          en: "Double-ended queue, fast at both ends.",
        },
      },
      {
        term: "Circular buffer",
        definition: {
          ar: "مخزن دائري: مؤشرات تدور في مصفوفة ثابتة.",
          en: "Wrapping indexes in a fixed array.",
        },
      },
      {
        term: "Backpressure",
        definition: {
          ar: "ضغط راجع: إبطاء منتج عند امتلاء طابور.",
          en: "Slowing a producer when a queue fills.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — queue fairness demo\nfrom collections import deque\nqueue = deque(["Sara", "Omar", "Lina"])\nqueue.append("Yusuf")\nwhile queue:\n    print("serving", queue.popleft())',
    quiz: [
      {
        questionAr: "وصل a ثم b ثم c لطابور: ترتيب الخدمة؟",
        questionEn: "a, then b, then c arrived at a queue: service order?",
        optionsAr: ["c b a", "b a c", "عشوائي", "a b c"],
        optionsEn: ["c b a", "b a c", "Random", "a b c"],
        answer: 3,
        explanationAr: "أول داخل أول خارج.",
        explanationEn: "First in, first out.",
      },
      {
        questionAr: "لماذا pop(0) بطيئة على قائمة كبيرة؟",
        questionEn: "Why is pop(0) slow on a large list?",
        optionsAr: [
          "تزيح كل العناصر يسارًا",
          "تفحص الكل",
          "تنسخ النصوص",
          "ترتب القائمة",
        ],
        optionsEn: [
          "It shifts every element left",
          "It checks all",
          "It copies strings",
          "It sorts the list",
        ],
        answer: 0,
        explanationAr: "المقدمة المحذوفة تترك فراغًا يُملأ بالإزاحة.",
        explanationEn: "The removed front leaves a gap filled by shifting.",
      },
      {
        questionAr: "أي زوج عمليات طابور في deque؟",
        questionEn: "Which operation pair is a queue in deque?",
        optionsAr: [
          "append وpop",
          "append وpopleft",
          "appendleft وpop",
          "insert وremove",
        ],
        optionsEn: [
          "append and pop",
          "append and popleft",
          "appendleft and pop",
          "insert and remove",
        ],
        answer: 1,
        explanationAr: "إضافة خلف وأخذ مقدمة.",
        explanationEn: "Back add, front take.",
      },
      {
        questionAr: "مهام تخرج بالأهمية لا الوصول: الهيكل؟",
        questionEn: "Tasks exit by importance, not arrival: the structure?",
        optionsAr: ["طابور عادل", "مكدس", "طابور أولوية بكومة", "قائمة مرتبطة"],
        optionsEn: [
          "Fair queue",
          "Stack",
          "Priority queue with heap",
          "Linked list",
        ],
        answer: 2,
        explanationAr: "الأهم أولًا وعد الكومة.",
        explanationEn: "Most important first is the heap's promise.",
      },
    ],
  },
  {
    slug: "hash-tables-idea",
    titleAr:
      "جداول التجزئة: من المفتاح إلى الخانة مباشرة (Hash Tables: From Key to Slot Directly)",
    titleEn: "Hash tables: from key to slot directly",
    summaryAr:
      "جدول التجزئة (Hash Table) يحوّل المفتاح (Key) بدالة تجزئة (Hash Function) إلى رقم خانة، فيصل للقيمة (Value) بخطوات ثابتة تقريبًا. ستستعمل قاموس Python وتبني تجزئة مصغرة بيدك.",
    summaryEn:
      "A hash table turns a key via a hash function into a slot number, reaching the value in roughly constant steps. You will use a Python dict and build a miniature hash by hand.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "الدرس السابق: الطوابير: أول داخل أول خارج، والطابور المزدوج (Queues: First In First Out, and Deques).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Queues: first in first out, and deques.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف المفتاح والقيمة ودالة التجزئة والخانة.",
      "استعمال قاموس Python إضافة وبحثًا وتحديثًا.",
      "بناء دالة تجزئة مصغرة بباقي القسمة.",
      "شرح لماذا البحث متوسطه O(1).",
      "معرفة أن المفاتيح فريدة وغير قابلة للتعديل عمليًا.",
    ],
    objectivesEn: [
      "Define key, value, hash function, and slot.",
      "Use a Python dict to add, look up, and update.",
      "Build a miniature hash function with modulo.",
      "Explain why lookup averages O(1).",
      "Know keys are unique and effectively immutable.",
    ],
    explanationAr: [
      "جهات اتصالك: تبحث بالاسم لا بترتيب الإضافة. القاموس (Dictionary) يربط مفتاحًا (Key) كالاسم بقيمة (Value) كرقم الهاتف. البحث في قائمة أزواج خطي O(n)؛ جدول التجزئة (Hash Table) يجعله قفزة مباشرة: دالة تجزئة (Hash Function) تحوّل المفتاح إلى رقم، وباقي قسمته على عدد الخانات يعطي خانة (Bucket) التخزين.",
      "دالة تجزئة جيدة حتمية: المفتاح نفسه يعطي الرقم نفسه دائمًا، وموزعة: مفاتيح مختلفة تتفرق على خانات مختلفة غالبًا، وسريعة الحساب. عند البحث نعيد حساب تجزئة المفتاح ونذهب لخانته مباشرة؛ لا فحص لكل المفاتيح. متوسط الكلفة O(1) إن توزعت المفاتيح جيدًا.",
      "مفاتيح القاموس فريدة: إضافة مفتاح موجود تحدّث قيمته لا تكرره. ويجب أن تكون قابلة للتجزئة (Hashable): نصوص وأرقام وصفوف ثابتة تصلح، وقائمة قابلة للتعديل لا تصلح لأن تجزئتها ستتغير بتغيرها فيضيع موضعها. القيمة بالمقابل أي شيء.",
      "ترتيب القاموس في Python الحديث ترتيب الإدخال، لكنه ليس وعد بحث مرتب؛ لا بحث ثنائي ولا أصغر مفتاح بسرعة. التجزئة للوصول بالمفتاح فقط. من يحتاج ترتيبًا ومفاتيح مرتبة يحتاج شجرة بحث لاحقًا.",
    ],
    explanationEn: [
      "Your contacts: you search by name, not insertion order. A dictionary maps a key like a name to a value like a phone number. Searching a list of pairs is linear O(n); a hash table makes it a direct jump: a hash function turns the key into a number, and its remainder modulo the slot count gives the storage bucket.",
      "A good hash function is deterministic: the same key always gives the same number; distributing: different keys scatter across different slots usually; and fast to compute. On lookup we recompute the key's hash and go straight to its slot; no checking all keys. Average cost is O(1) if keys distribute well.",
      "Dictionary keys are unique: adding an existing key updates its value, never duplicates it. Keys must be hashable: strings, numbers, and fixed tuples qualify; a mutable list does not, because its hash would change as it changes, losing its place. Values, by contrast, can be anything.",
      "Modern Python dict order is insertion order, but that is no sorted-search promise; no binary search or fast smallest key. Hashing is for key access only. Whoever needs ordered keys needs a search tree later.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دفتر هاتف (Start here: a phone book)",
          en: "Start here: an easy example first—a phone book",
        },
        paragraphs: {
          ar: [
            "قاموس يربط اسمين برقمين، نبحث باسم ونضيف ثالثًا. الأقواس المعقوفة {} للقاموس، والنقطتان بين مفتاح وقيمة.",
            'شرح سطرًا سطرًا: (1) phones قاموس: Sara مفتاح وقيمتها الرقم، والفاصلة تفصل الأزواج. (2) phones["Sara"] بحث بالمفتاح يعطي رقمها مباشرة. (3) إسناد مفتاح جديد Lina يضيف زوجًا. (4) نعرض عدد الأزواج بـlen. جرّب تغيير رقم Sara بإسناد مفتاحها نفسه ولاحظ أن العدد لا يزيد.',
          ],
          en: [
            "A dictionary mapping two names to numbers; we look up a name and add a third. Curly braces {} make a dict, colon between key and value.",
            'Line by line: (1) phones is a dict: Sara is a key, her number the value, comma separates pairs. (2) phones["Sara"] looks up by key, giving her number directly. (3) Assigning new key Lina adds a pair. (4) Show pair count with len. Try changing Sara\'s number by assigning her same key and note the count does not grow.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'phones = {"Sara": "0100", "Omar": "0101"}\nprint(phones["Sara"])\nphones["Lina"] = "0102"\nprint(len(phones))',
          explanation: {
            ar: "قاموس بحث بالمفتاح وإضافة زوج.",
            en: "Dict key lookup and pair addition.",
          },
          expectedOutput: "0100\n3",
        },
        table: {
          title: {
            ar: "قرار: قائمة أزواج أم قاموس؟ (Decision: pair list or dict?)",
            en: "Decision: pair list or dict?",
          },
          headers: {
            ar: ["الحاجة", "الأنسب", "لماذا"],
            en: ["Need", "Best fit", "Why"],
          },
          rows: [
            {
              cellsAr: ["بحث بالاسم دائمًا", "قاموس", "O(1) متوسط"],
              cellsEn: ["Constant name lookup", "Dict", "Average O(1)"],
            },
            {
              cellsAr: ["ترتيب وصول فقط", "قائمة", "بساطة ومرور"],
              cellsEn: [
                "Arrival order only",
                "List",
                "Simplicity and traversal",
              ],
            },
            {
              cellsAr: ["مفاتيح مرتبة وأصغر", "شجرة لاحقًا", "ترتيب بنيوي"],
              cellsEn: [
                "Sorted keys and smallest",
                "Tree, later",
                "Structural order",
              ],
            },
            {
              cellsAr: ["قيم بلا مفاتيح", "قائمة أو مجموعة", "لا ربط مطلوب"],
              cellsEn: [
                "Values without keys",
                "List or set",
                "No mapping needed",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: get بدل خطأ",
            en: "Tip: get instead of error",
          },
          body: {
            ar: 'بحث مفتاح غائب بـ[] يرفع KeyError. phones.get("Nour", "unknown") يعيد بديلًا آمنًا عند الغياب.',
            en: 'Looking up a missing key with [] raises KeyError. phones.get("Nour", "unknown") returns a safe fallback when absent.',
          },
        },
      },
      {
        title: {
          ar: "دالة تجزئة مصغرة بيدك (A miniature hash function by hand)",
          en: "A miniature hash function by hand",
        },
        paragraphs: {
          ar: [
            "نحوّل اسمًا لرقم بجمع رموز حروفه ثم باقي القسمة على 5 خانات. هكذا تبدأ فكرة التجزئة.",
            "شرح سطرًا سطرًا: (1) دالة slot تأخذ name؛ def تعريف دالة وreturn تعيد نتيجة. (2) total مجموع يبدأ صفرًا. (3) for تمر على حروف الاسم. (4) ord تعطي الرقم الرقمي للحرف، نضيفه للمجموع. (5) return total % 5 يعيد باقي القسمة على 5: رقم خانة من 0 إلى 4. (6-7) نعرض خانتي اسمين. دالة حقيقية أذكى توزيعًا، لكن المبدأ هذا.",
          ],
          en: [
            "We turn a name into a number by summing its character codes, then modulo 5 slots. This is where hashing begins.",
            "Line by line: (1) Function slot takes name; def defines a function and return gives back a result. (2) total sum starts zero. (3) for visits the name's characters. (4) ord gives a character's numeric code; we add it to the sum. (5) return total % 5 gives remainder modulo 5: a slot number 0 to 4. (6-7) Show two names' slots. A real function distributes smarter, but the principle is this.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def slot(name):\n    total = 0\n    for ch in name:\n        total += ord(ch)\n    return total % 5\nprint("Sara ->", slot("Sara"))\nprint("Omar ->", slot("Omar"))',
          explanation: {
            ar: "تجزئة مصغرة: جمع رموز وباقي قسمة.",
            en: "Miniature hash: sum codes, take remainder.",
          },
          expectedOutput: "Sara -> 1\nOmar -> 4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: تجزئة بسيطة تتكتل",
            en: "Warning: a simple hash clusters",
          },
          body: {
            ar: "جمع الحروف يجعل Sara وaras في خانة واحدة لأنهما حروف نفسها بترتيب مختلف. الدوال الحقيقية تخلط المواضع بعناية.",
            en: "Summing characters puts Sara and aras in one slot, same letters reordered. Real functions mix positions carefully.",
          },
        },
      },
      {
        title: {
          ar: "عدّ تكرار الكلمات بقاموس (Counting word frequency with a dict)",
          en: "Counting word frequency with a dict",
        },
        paragraphs: {
          ar: [
            "أشهر استعمال قاموس: عدّ كم مرة ظهرت كل كلمة. مفتاح الكلمة وقيمته عدّادها.",
            "شرح سطرًا سطرًا: (1) قائمة كلمات فيها تكرار. (2) counts قاموس فارغ. (3) for تمر على كل كلمة. (4) counts.get(word, 0) يعيد عدّادها الحالي أو صفرًا إن أول ظهور، نزيد واحدًا ونحفظه تحت مفتاحها. (5) نعرض القاموس كاملًا. بحث وتحديث كل كلمة O(1) متوسطًا، فالكل O(n).",
          ],
          en: [
            "The dict's most famous use: count how often each word appeared. The word is the key, its counter the value.",
            "Line by line: (1) A word list with repeats. (2) counts is an empty dict. (3) for visits each word. (4) counts.get(word, 0) returns its current counter or zero if first seen; add one and store under its key. (5) Show the whole dict. Each word's lookup and update average O(1), so the total is O(n).",
          ],
        },
        code: {
          language: "python",
          snippet:
            'words = ["data", "list", "data", "tree", "list", "data"]\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)',
          explanation: {
            ar: "عدّ تكرار بمفتاح وعدّاد.",
            en: "Frequency counting with key and counter.",
          },
          expectedOutput: "{'data': 3, 'list': 2, 'tree': 1}",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المفتاح فريد دائمًا",
            en: "Note: keys are always unique",
          },
          body: {
            ar: "لا مفتاحان متساويان في قاموس؛ الثاني يحدّث الأول. من يحتاج قيمًا متعددة لمفتاح يجعل القيمة قائمة.",
            en: "No two equal keys in a dict; the second updates the first. Whoever needs multiple values per key makes the value a list.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث مفتاح غائب بـ[]",
          en: "Mistake: missing-key lookup with []",
        },
        body: {
          ar: "يرفع KeyError ويوقف البرنامج. استعمل get ببديل أو افحص in أولًا.",
          en: "Raises KeyError and stops the program. Use get with a fallback or check in first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح قائمة",
          en: "Mistake: a list as key",
        },
        body: {
          ar: "القائمة غير قابلة للتجزئة لأنها تتغير. استعمل نصًا أو صفًا ثابتًا tuple.",
          en: "A list is unhashable because it changes. Use a string or fixed tuple.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع ترتيب مرتب",
          en: "Mistake: expecting sorted order",
        },
        body: {
          ar: "ترتيب القاموس إدخالي لا أبجدي. رتّب المفاتيح صراحة عند الحاجة sorted(phones).",
          en: "Dict order is insertion, not alphabetical. Sort keys explicitly when needed: sorted(phones).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أسعار منتجات",
          en: "Exercise: product prices",
        },
        prompt: {
          ar: "قاموس منتجين بسعرين، حدّث سعر أحدهما وأضف ثالثًا واعرض الكل.",
          en: "A dict of two products with prices; update one's price, add a third, show all.",
        },
        requirements: {
          ar: ["التحديث بإسناد المفتاح نفسه."],
          en: ["Update by assigning the same key."],
        },
        hint: {
          ar: "مفتاح موجود يحدّث لا يكرر.",
          en: "An existing key updates, never duplicates.",
        },
        solution: {
          language: "python",
          code: 'prices = {"pen": 5, "book": 40}\nprices["pen"] = 6\nprices["bag"] = 120\nprint(prices)',
          explanation: {
            ar: "تحديث وإضافة في قاموس.",
            en: "Dict update and addition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث آمن",
          en: "Exercise: safe lookup",
        },
        prompt: {
          ar: "ابحث عن اسم موجود وآخر غائب بـget وبديل unknown واعرضهما.",
          en: "Look up a present name and an absent one with get and fallback unknown; show both.",
        },
        requirements: {
          ar: ["لا تستعمل [] للغائب."],
          en: ["Do not use [] for the absent one."],
        },
        hint: {
          ar: "get تعيد البديل عند الغياب.",
          en: "get returns the fallback when absent.",
        },
        solution: {
          language: "python",
          code: 'phones = {"Sara": "0100"}\nprint(phones.get("Sara", "unknown"))\nprint(phones.get("Nour", "unknown"))',
          explanation: {
            ar: "بحث آمن بلا خطأ.",
            en: "Safe lookup without error.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجزئة تحوّل مفتاحًا لخانة بقفزة مباشرة.",
      "قاموس Python جدول تجزئة: بحث متوسط O(1).",
      "المفاتيح فريدة وقابلة للتجزئة، والقيم أي شيء.",
      "عدّ التكرار أشهر تطبيقات القاموس.",
      "لا ترتيب مرتب في التجزئة؛ ذاك للشجرة.",
    ],
    takeawaysEn: [
      "Hashing turns a key into a slot by direct jump.",
      "A Python dict is a hash table: average O(1) lookup.",
      "Keys are unique and hashable; values are anything.",
      "Frequency counting is the dict's famous application.",
      "No sorted order in hashing; that is the tree's job.",
    ],
    glossary: [
      {
        term: "Hash table",
        definition: {
          ar: "جدول تجزئة: مفتاح لخانة بدالة تجزئة.",
          en: "Key to slot via hash function.",
        },
      },
      {
        term: "Key / Value",
        definition: {
          ar: "مفتاح بحث وقيمة مرتبطة به.",
          en: "Lookup key and its associated value.",
        },
      },
      {
        term: "Hash function",
        definition: {
          ar: "دالة تجزئة: مفتاح إلى رقم موزع.",
          en: "Key to a distributed number.",
        },
      },
      {
        term: "Bucket",
        definition: {
          ar: "خانة: موضع تخزين في الجدول.",
          en: "A storage slot in the table.",
        },
      },
      {
        term: "Hashable",
        definition: {
          ar: "قابل للتجزئة: ثابت لا تتغير تجزئته.",
          en: "Stable; its hash never changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — dict lookup demo\nphones = {"Sara": "0100", "Omar": "0101", "Lina": "0102"}\nfor name in ["Omar", "Nour"]:\n    print(name, phones.get(name, "unknown"))\nprint("contacts:", len(phones))',
    quiz: [
      {
        questionAr: "بحث اسم في قاموس مليون جهة: متوسط الكلفة؟",
        questionEn:
          "Looking up a name in a million-contact dict: average cost?",
        optionsAr: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
        optionsEn: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
        answer: 0,
        explanationAr: "تجزئة تقفز للخانة مباشرة.",
        explanationEn: "Hashing jumps straight to the slot.",
      },
      {
        questionAr: "إسناد مفتاح موجود في قاموس؟",
        questionEn: "Assigning an existing dict key?",
        optionsAr: ["يكرره", "يحدّث قيمته", "خطأ", "يحذفه"],
        optionsEn: [
          "Duplicates it",
          "Updates its value",
          "An error",
          "Deletes it",
        ],
        answer: 1,
        explanationAr: "المفاتيح فريدة؛ الثاني تحديث.",
        explanationEn: "Keys are unique; the second is an update.",
      },
      {
        questionAr: "لماذا لا تصلح قائمة مفتاحًا؟",
        questionEn: "Why can a list not be a key?",
        optionsAr: [
          "طويلة",
          "فيها أرقام",
          "قابلة للتعديل فتتغير تجزئتها",
          "بطيئة",
        ],
        optionsEn: [
          "Too long",
          "Contains numbers",
          "Mutable, so its hash would change",
          "Slow",
        ],
        answer: 2,
        explanationAr: "موضع التخزين يعتمد على تجزئة ثابتة.",
        explanationEn: "Storage place depends on a stable hash.",
      },
      {
        questionAr: "تحتاج أصغر مفتاح بسرعة دائمًا: الأنسب؟",
        questionEn: "Need the smallest key fast, always: best fit?",
        optionsAr: ["قاموس", "مكدس", "طابور", "شجرة بحث مرتبة"],
        optionsEn: ["Dict", "Stack", "Queue", "Sorted search tree"],
        answer: 3,
        explanationAr: "الترتيب البنيوي عمل الشجرة لا التجزئة.",
        explanationEn: "Structural order is the tree's job, not hashing's.",
      },
    ],
  },
  {
    slug: "hash-collisions-resizing-sets",
    titleAr:
      "تصادمات التجزئة والنمو والمجموعات (Hash Collisions, Resizing, and Sets)",
    titleEn: "Hash collisions, resizing, and sets",
    summaryAr:
      "مفتاحان قد يقعان في خانة واحدة: تصادم (Collision). ستتعلم التسلسل (Chaining) والعنونة المفتوحة وعامل الحمل (Load Factor) وإعادة التجزئة، والمجموعة (Set) كجدول مفاتيح بلا قيم.",
    summaryEn:
      "Two keys may land in one slot: a collision. You will learn chaining, open addressing, load factor and rehashing, and the set as a key table without values.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "الدرس السابق: جداول التجزئة: من المفتاح إلى الخانة مباشرة (Hash Tables: From Key to Slot Directly).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Hash tables: from key to slot directly.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف التصادم وسبب حتميته أحيانًا.",
      "شرح التسلسل والعنونة المفتوحة حلين.",
      "حساب عامل الحمل وسبب إعادة التجزئة.",
      "استعمال مجموعة set لعضوية وتفرد وعمليات.",
      "معرفة أسوأ حالة تجزئة وهجوم إغراقها.",
    ],
    objectivesEn: [
      "Define collision and why it is sometimes inevitable.",
      "Explain chaining and open addressing as solutions.",
      "Compute load factor and why rehashing happens.",
      "Use a set for membership, uniqueness, and operations.",
      "Know hash worst case and hash-flooding attack.",
    ],
    explanationAr: [
      "خانات محدودة ومفاتيح لا نهائية: مفتاحان مختلفان سيقعان أحيانًا في خانة واحدة حتمًا، وهذا تصادم (Collision). ليس خطأ في الدالة بالضرورة؛ هو رياضيات. التصميم الجيد لا يمنع التصادم بل يديره بكفاءة حتى يبقى البحث قريبًا من O(1).",
      "حل التسلسل (Chaining): كل خانة قائمة مرتبطة صغيرة بمفاتيحها المتصادمة، والبحث يمشي قائمة خانته فقط. وحل العنونة المفتوحة (Open Addressing): عند امتلاء الخانة جرّب التالية وفق قاعدة حتى فراغ، والبحث يتبع القاعدة نفسها. Python تستعمل عنونة مفتوحة متطورة لقاموسها ومجموعتها.",
      "عامل الحمل (Load Factor) = عدد العناصر ÷ عدد الخانات. كلما ارتفع ازدحمت الخانات وكثرت التصادمات وبطؤ البحث. عند عتبة — غالبًا حول 0.7 إلى 1 — يعيد الجدول التجزئة (Rehashing): خانات أكثر تقريبًا ضعفًا وإعادة توزيع كل مفتاح. كلفة نادرة مستهلَكة كالقائمة الديناميكية.",
      "المجموعة (Set) جدول تجزئة مفاتيح بلا قيم: عضوية سريعة وتفرد تلقائي وعمليات اتحاد وتقاطع وفرق. «هل رأينا هذا المعرف من قبل؟» سؤال مجموعة كلاسيكي. وترتيبها غير مضمون؛ لا تعتمد عليه.",
    ],
    explanationEn: [
      "Limited slots, unlimited keys: two different keys will sometimes land in one slot inevitably—a collision. Not necessarily a function flaw; it is mathematics. Good design does not prevent collisions but manages them efficiently so lookup stays near O(1).",
      "Chaining solution: each slot holds a small linked list of its colliding keys; lookup walks only its slot's list. Open addressing: when a slot is full, probe the next by a rule until empty; lookup follows the same rule. Python uses sophisticated open addressing for its dict and set.",
      "Load factor = element count ÷ slot count. As it rises, slots crowd, collisions multiply, lookup slows. At a threshold—often around 0.7 to 1—the table rehashes: roughly double the slots and redistribute every key. A rare amortized cost, like the dynamic array.",
      "A set is a hash table of keys without values: fast membership, automatic uniqueness, union/intersection/difference operations. “Have we seen this ID before?” is the classic set question. Its order is not guaranteed; do not rely on it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مجموعة وسوم (Start here: a tag set)",
          en: "Start here: an easy example first—a tag set",
        },
        paragraphs: {
          ar: [
            "وسوم مقال في مجموعة: تكرار يختفي، وعضوية تُفحص بسؤال in.",
            "شرح سطرًا سطرًا: (1) tags مجموعة بأقواس {} وفيها python مكررة. (2) نعرض عددها: التكرار حُذف فالعدد 2. (3) in تسأل هل python عضو؟ الجواب True. (4) add تضيف web. (5) نعرض المجموعة؛ ترتيب العرض غير مضمون فلا تبنِ عليه. جرّب إضافة python ثانية ولاحظ العدد ثابتًا.",
          ],
          en: [
            "Article tags in a set: duplicates vanish, membership is checked with in.",
            "Line by line: (1) tags is a set with {} containing python twice. (2) Show its count: the duplicate vanished, count is 2. (3) in asks whether python is a member; answer True. (4) add inserts web. (5) Show the set; display order is not guaranteed, so build nothing on it. Try adding python again and note the count stays.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tags = {"python", "data", "python"}\nprint(len(tags))\nprint("python" in tags)\ntags.add("web")\nprint(sorted(tags))',
          explanation: {
            ar: "مجموعة تفرد وعضوية وإضافة.",
            en: "Set uniqueness, membership, addition.",
          },
          expectedOutput: "2\nTrue\n['data', 'python', 'web']",
        },
        table: {
          title: {
            ar: "قرار: حل تصادم أيهما؟ (Decision: which collision solution?)",
            en: "Decision: which collision solution?",
          },
          headers: {
            ar: ["الحل", "الفكرة", "ملاحظة"],
            en: ["Solution", "Idea", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "تسلسل",
                "قائمة صغيرة بكل خانة",
                "بسيط ويتحمل حملًا عاليًا",
              ],
              cellsEn: [
                "Chaining",
                "Small list per slot",
                "Simple, tolerates high load",
              ],
            },
            {
              cellsAr: [
                "عنونة مفتوحة",
                "تجربة خانات تالية",
                "ذاكرة مدمجة وحساسية ازدحام",
              ],
              cellsEn: [
                "Open addressing",
                "Probe next slots",
                "Compact memory, crowding-sensitive",
              ],
            },
            {
              cellsAr: ["خانات أكثر", "عامل حمل منخفض", "ذاكرة مقابل سرعة"],
              cellsEn: ["More slots", "Low load factor", "Memory for speed"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عضوية في مجموعة لا قائمة",
            en: "Tip: membership in a set, not a list",
          },
          body: {
            ar: "فحص in على قائمة كبيرة O(n) كل مرة؛ على مجموعة O(1) متوسطًا. حوّل لقائمة لمجموعة إن كثرت أسئلة العضوية.",
            en: "in on a large list is O(n) each time; on a set average O(1). Convert to a set when membership questions abound.",
          },
        },
      },
      {
        title: {
          ar: "تصادم مصغر بالتسلسل (Miniature collision by chaining)",
          en: "Miniature collision by chaining",
        },
        paragraphs: {
          ar: [
            "ثلاث خانات ومفاتيح تقع بعضها معًا: كل خانة قائمة صغيرة، والبحث داخل قائمة خانته فقط.",
            "شرح سطرًا سطرًا: (1) buckets قائمة ثلاث قوائم فارغة؛ [[] for _ in range(3)] تعني اصنع قائمة فارغة ثلاث مرات. (2) دالة خانة بجمع الحروف وباقي 3. (3) for تمر على أسماء. (4) نضيف كل اسم لقائمة خانته بـappend. (5) نعرض الخانات؛ أسماء متصادمة تجتمع في قائمة واحدة. البحث عن اسم يفحص قائمة خانته القصيرة لا الكل.",
          ],
          en: [
            "Three slots and keys landing together: each slot a small list, lookup only within its slot's list.",
            "Line by line: (1) buckets is a list of three empty lists; [[] for _ in range(3)] means make an empty list three times. (2) Slot function by character sum modulo 3. (3) for visits names. (4) Append each name to its slot's list. (5) Show the buckets; colliding names share one list. Looking up a name checks its short slot list, not everything.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'buckets = [[] for _ in range(3)]\ndef slot(name):\n    return sum(ord(ch) for ch in name) % 3\nfor name in ["Sara", "Omar", "Lina", "Yusuf"]:\n    buckets[slot(name)].append(name)\nprint(buckets)',
          explanation: {
            ar: "تسلسل: خانات تحمل قوائم متصادمة.",
            en: "Chaining: slots hold colliding lists.",
          },
          expectedOutput: "[['Omar', 'Yusuf'], ['Sara', 'Lina'], []]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: أسوأ حالة O(n)",
            en: "Warning: worst case O(n)",
          },
          body: {
            ar: "لو وقعت كل المفاتيح في خانة واحدة صار البحث مشي قائمة كاملة. دوال جيدة وعامل حمل منخفض يجعلان هذا نادرًا لا مستحيلًا.",
            en: "If all keys land in one slot, lookup walks a full list. Good functions and low load make this rare, not impossible.",
          },
        },
      },
      {
        title: {
          ar: "عمليات المجموعات وعامل الحمل (Set operations and load factor)",
          en: "Set operations and load factor",
        },
        paragraphs: {
          ar: [
            "اتحاد وتقاطع وفرق بين مجموعتي مهارات، وحساب عامل حمل جدول مصغر.",
            "شرح سطرًا سطرًا: (1) مهاراتي مجموعة. (2) مهارات وظيفة مجموعة. (3) & تقاطع: المشترك بينهما. (4) - فرق: ما ينقصني من متطلبات الوظيفة. (5) عامل حمل: 7 عناصر على 10 خانات = 0.7. عند تجاوز عتبة كهذه يعيد الجدول التجزئة لخانات أكثر.",
          ],
          en: [
            "Union, intersection, and difference between two skill sets, and a miniature table's load factor.",
            "Line by line: (1) My skills set. (2) Job skills set. (3) & intersection: the common part. (4) - difference: job requirements I lack. (5) Load factor: 7 elements over 10 slots = 0.7. Past such a threshold the table rehashes into more slots.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'mine = {"python", "sql", "git"}\njob = {"python", "sql", "docker"}\nprint("common:", sorted(mine & job))\nprint("missing:", sorted(job - mine))\nprint("load factor:", 7 / 10)',
          explanation: {
            ar: "تقاطع وفرق وعامل حمل.",
            en: "Intersection, difference, load factor.",
          },
          expectedOutput:
            "common: ['python', 'sql']\nmissing: ['docker']\nload factor: 0.7",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: إغراق التجزئة",
            en: "Security: hash flooding",
          },
          body: {
            ar: "مهاجم يرسل مفاتيح مصممة للتصادم في خانة واحدة فيحوّل بحثك O(n) ويعطل الخدمة. لغات حديثة تعشّي بذرة التجزئة دفاعًا؛ لا تبنِ تجزئة أمنية بنفسك.",
            en: "An attacker sends keys crafted to collide in one slot, turning lookup O(n) and denying service. Modern languages randomize the hash seed as defense; never build security hashing yourself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد ترتيب مجموعة",
          en: "Mistake: relying on set order",
        },
        body: {
          ar: "ترتيب المجموعة داخلي متغير. رتّب صراحة sorted عند العرض أو المقارنة.",
          en: "Set order is internal and variable. Sort explicitly with sorted for display or comparison.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عضوية متكررة في قائمة",
          en: "Mistake: repeated membership in a list",
        },
        body: {
          ar: "كل in قائمة O(n)؛ ألف سؤال يعني مليون فحص. مجموعة تحلها.",
          en: "Each list in is O(n); a thousand questions mean a million checks. A set solves it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظنّ O(1) مضمونة دائمًا",
          en: "Mistake: thinking O(1) is always guaranteed",
        },
        body: {
          ar: "هي متوسط بتوزيع جيد وحمل منخفض؛ أسوأ حالة تصادم كامل O(n).",
          en: "It is an average with good distribution and low load; worst case full collision is O(n).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أسماء فريدة",
          en: "Exercise: unique names",
        },
        prompt: {
          ar: "قائمة أسماء مكررة: اعرض عدد الفريد منها وقائمته مرتبة.",
          en: "A list of repeated names: show the unique count and sorted unique list.",
        },
        requirements: {
          ar: ["حوّل لمجموعة بـset."],
          en: ["Convert to a set with set."],
        },
        hint: {
          ar: "set(list) يزيل التكرار.",
          en: "set(list) removes duplicates.",
        },
        solution: {
          language: "python",
          code: 'names = ["Sara", "Omar", "Sara", "Lina", "Omar"]\nunique = set(names)\nprint(len(unique))\nprint(sorted(unique))',
          explanation: {
            ar: "تفرد بمجموعة وترتيب عرض.",
            en: "Uniqueness via set, sorted display.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هل رأينا المعرف؟",
          en: "Exercise: have we seen this ID?",
        },
        prompt: {
          ar: "معرفات واردة، اطبع new أو seen بحسب عضوية مجموعة تتحدث.",
          en: "Incoming IDs; print new or seen by membership in an updating set.",
        },
        requirements: {
          ar: ["افحص قبل الإضافة."],
          en: ["Check before adding."],
        },
        hint: {
          ar: "عضوية ثم إضافة إن جديد.",
          en: "Membership, then add if new.",
        },
        solution: {
          language: "python",
          code: 'seen = set()\nfor user_id in [101, 102, 101, 103]:\n    if user_id in seen:\n        print(user_id, "seen")\n    else:\n        print(user_id, "new")\n        seen.add(user_id)',
          explanation: {
            ar: "كشف تكرار بعضوية سريعة.",
            en: "Duplicate detection by fast membership.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصادم حتمي أحيانًا ويُدار لا يُمنع.",
      "تسلسل قوائم خانات، وعنونة مفتوحة تجربة تالية.",
      "عامل الحمل ازدحام، وتجاوزه إعادة تجزئة موسعة.",
      "المجموعة مفاتيح بلا قيم: عضوية وتفرد وعمليات.",
      "أسوأ تجزئة O(n) وهجوم إغراقها خطر أمني.",
    ],
    takeawaysEn: [
      "Collisions are sometimes inevitable; manage, not prevent.",
      "Chaining is slot lists; open addressing probes next.",
      "Load factor is crowding; exceeding it rehashes bigger.",
      "A set is keys without values: membership, uniqueness, operations.",
      "Worst hashing is O(n); hash flooding is a security risk.",
    ],
    glossary: [
      {
        term: "Collision",
        definition: {
          ar: "تصادم: مفتاحان في خانة واحدة.",
          en: "Two keys in one slot.",
        },
      },
      {
        term: "Chaining",
        definition: {
          ar: "تسلسل: قائمة صغيرة بكل خانة.",
          en: "Small list per slot.",
        },
      },
      {
        term: "Open addressing",
        definition: {
          ar: "عنونة مفتوحة: تجربة خانات تالية.",
          en: "Probing next slots.",
        },
      },
      {
        term: "Load factor",
        definition: {
          ar: "عامل حمل: عناصر مقسومة على خانات.",
          en: "Elements divided by slots.",
        },
      },
      {
        term: "Set",
        definition: {
          ar: "مجموعة: مفاتيح فريدة بلا قيم.",
          en: "Unique keys without values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — set membership demo\nseen = set()\nfor user_id in [101, 102, 101, 103, 102]:\n    print(user_id, "seen" if user_id in seen else "new")\n    seen.add(user_id)\nprint("unique:", len(seen))',
    quiz: [
      {
        questionAr: "مفتاحان مختلفان في خانة واحدة يسمى؟",
        questionEn: "Two different keys in one slot is called?",
        optionsAr: ["فيض", "تصادم", "عكس", "حمل"],
        optionsEn: ["Overflow", "Collision", "Reversal", "Load"],
        answer: 1,
        explanationAr: "تصادم تجزئة يُدار بالتسلسل أو العنونة.",
        explanationEn: "A hash collision, managed by chaining or addressing.",
      },
      {
        questionAr: "عامل حمل 9 عناصر و10 خانات؟",
        questionEn: "Load factor of 9 elements, 10 slots?",
        optionsAr: ["0.1", "9", "0.9", "90"],
        optionsEn: ["0.1", "9", "0.9", "90"],
        answer: 2,
        explanationAr: "9 ÷ 10 = 0.9 ازدحام عالٍ.",
        explanationEn: "9 ÷ 10 = 0.9, high crowding.",
      },
      {
        questionAr: "سؤال «هل رأينا هذا المعرف؟» آلاف المرات: الأنسب؟",
        questionEn: "“Have we seen this ID?” thousands of times: best fit?",
        optionsAr: ["قائمة وفحص in", "مكدس", "قائمة مرتبطة", "مجموعة set"],
        optionsEn: ["List with in checks", "Stack", "Linked list", "A set"],
        answer: 3,
        explanationAr: "عضوية مجموعة O(1) متوسطًا.",
        explanationEn: "Set membership averages O(1).",
      },
      {
        questionAr: "متى يعيد الجدول التجزئة؟",
        questionEn: "When does a table rehash?",
        optionsAr: ["تجاوز عامل الحمل عتبة", "كل إضافة", "عند القراءة", "أبدًا"],
        optionsEn: [
          "Load factor passes a threshold",
          "Every addition",
          "On reading",
          "Never",
        ],
        answer: 0,
        explanationAr: "ازدحام يستدعي خانات أكثر وتوزيعًا جديدًا.",
        explanationEn: "Crowding calls for more slots and redistribution.",
      },
    ],
  },
  {
    slug: "trees-vocabulary-binary-trees",
    titleAr:
      "الأشجار: جذور وأبناء وأوراق، والشجرة الثنائية (Trees: Roots, Children, Leaves, Binary Trees)",
    titleEn: "Trees: roots, children, leaves, and binary trees",
    summaryAr:
      "الشجرة (Tree) هيكل هرمي: جذر (Root) في الأعلى وأبناء (Children) يتفرعون وأوراق (Leaves) في النهاية، كشجرة عائلة ومجلدات ملفات. ستتعلم العمق والارتفاع وتبني شجرة ثنائية (Binary Tree) بعقد.",
    summaryEn:
      "A tree is a hierarchy: a root at top, children branching, leaves at the end, like a family tree and file folders. You will learn depth and height and build a binary tree from nodes.",
    duration: "90 دقيقة",
    source: "https://algs4.cs.princeton.edu/32bst/",
    prerequisitesAr: [
      "الدرس السابق: تصادمات التجزئة والنمو والمجموعات (Hash Collisions, Resizing, and Sets).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Hash collisions, resizing, and sets.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف الجذر والأب والابن والورقة والشقيق.",
      "حساب عمق عقدة وارتفاع شجرة.",
      "بناء شجرة ثنائية بعقد يسار ويمين.",
      "تمييز شجرة عامة وثنائية وكاملة.",
      "ربط الأشجار بمجلدات وقوائم وDOM.",
    ],
    objectivesEn: [
      "Define root, parent, child, leaf, sibling.",
      "Compute node depth and tree height.",
      "Build a binary tree with left/right nodes.",
      "Distinguish general, binary, and complete trees.",
      "Connect trees to folders, menus, and the DOM.",
    ],
    explanationAr: [
      "شجرة العائلة ومجلدات الحاسوب هرمية: عنصر أعلى يتفرع لعناصر تحته. الشجرة (Tree) عقد متصلة بأسهم أب-ابن بلا دورات: جذر (Root) واحد في الأعلى لا أب له، وكل عقدة أخرى لها أب (Parent) واحد، وأبناء (Children) قد يكونون صفرًا فتسمى ورقة (Leaf)، وأبناء الأب نفسه أشقاء (Siblings).",
      "عمق (Depth) عقدة عدد الأسهم من الجذر إليها؛ الجذر عمقه 0. وارتفاع (Height) شجرة أطول طريق من جذر لورقة. الارتفاع يقرر كلفة النزول بحثًا: شجرة متوازنة واسعة ارتفاعها صغير، وسلسلة منحرفة ارتفاعها n. كل دروس الأشجار التالية صراع لإبقاء الارتفاع صغيرًا.",
      "الشجرة الثنائية (Binary Tree) كل عقدة فيها ابنان على الأكثر: يسار (Left) ويمين (Right)، والموضع يهم حتى لو غاب أحدهما. والكاملة (Complete) تمتلئ مستوياتها من اليسار بلا فجوات، وهي شكل الكومة لاحقًا. وشجرة البحث الثنائية تضيف قاعدة ترتيب في الدرس بعد التالي.",
      "أين الأشجار؟ مجلدات ملفات، وعناصر صفحة ويب DOM، وقوائم تنقل، وبنية جملة، وشجرة قرارات، وفهارس قواعد بيانات. كل هرمية في البرمجة شجرة متنكرة، وكل نزول فيها قرار يسار أو يمين أو أي ابن.",
    ],
    explanationEn: [
      "Family trees and computer folders are hierarchies: a top element branching to elements below. A tree is nodes connected by parent-child arrows with no cycles: one root at top with no parent, every other node exactly one parent, children possibly zero making it a leaf, and same-parent nodes are siblings.",
      "A node's depth is arrows from root to it; root depth is 0. A tree's height is the longest root-to-leaf path. Height decides descent search cost: a balanced wide tree has small height; a skewed chain has height n. All coming tree lessons fight to keep height small.",
      "In a binary tree each node has at most two children: left and right, and position matters even if one is absent. A complete tree fills levels left-to-right without gaps—the heap's shape later. A binary search tree adds an ordering rule in the lesson after next.",
      "Where are trees? File folders, web page DOM elements, navigation menus, sentence structure, decision trees, database indexes. Every hierarchy in programming is a tree in disguise, and every descent is a left/right/which-child decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — شجرة عائلة مصغرة (Start here: a miniature family tree)",
          en: "Start here: an easy example first—a miniature family tree",
        },
        paragraphs: {
          ar: [
            "جذر وابناه في قاموس متداخل بسيط قبل عقد الأسهم: اقرأ الهرمية بعينك أولًا.",
            "شرح سطرًا سطرًا: (1) family قاموس: الجذر Grandma وقيمته قائمة ابنيه. (2) نعرض الجذر بأول مفتاح؛ list(family) مفاتيحه و[0] أولها. (3) نعرض الأبناء بقيمة الجذر. الهرمية هنا بيانات متداخلة؛ بعد قليل عقد وأسهم تصلح للبحث والعمليات.",
          ],
          en: [
            "A root and its two children in a simple nested dict before arrow nodes: read the hierarchy with your eyes first.",
            "Line by line: (1) family is a dict: root Grandma, its value the list of her two children. (2) Show the root as first key; list(family) is its keys and [0] the first. (3) Show children via the root's value. Hierarchy here is nested data; shortly, nodes and arrows fit for search and operations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'family = {"Grandma": ["Sara", "Omar"]}\nprint("root:", list(family)[0])\nprint("children:", family["Grandma"])',
          explanation: {
            ar: "هرمية جذر وأبناء بقاموس متداخل.",
            en: "Root-children hierarchy in a nested dict.",
          },
          expectedOutput: "root: Grandma\nchildren: ['Sara', 'Omar']",
        },
        table: {
          title: {
            ar: "قرار: أي شجرة لأي هرمية؟ (Decision: which tree for which hierarchy?)",
            en: "Decision: which tree for which hierarchy?",
          },
          headers: {
            ar: ["الحاجة", "الشجرة", "لماذا"],
            en: ["Need", "Tree", "Why"],
          },
          rows: [
            {
              cellsAr: ["مجلدات بأبناء كثيرين", "عامة", "أبناء بلا حد"],
              cellsEn: [
                "Folders with many children",
                "General",
                "Unbounded children",
              ],
            },
            {
              cellsAr: [
                "بحث مرتب سريع",
                "بحث ثنائية",
                "قاعدة يسار أصغر يمين أكبر",
              ],
              cellsEn: [
                "Fast ordered search",
                "Binary search",
                "Left smaller, right larger rule",
              ],
            },
            {
              cellsAr: ["أولوية قصوى دائمًا", "كومة كاملة", "قمة هي الأهم"],
              cellsEn: [
                "Always top priority",
                "Complete heap",
                "Top is most important",
              ],
            },
            {
              cellsAr: ["بادئات كلمات", "تراي لاحقًا", "حرف بكل عقدة"],
              cellsEn: ["Word prefixes", "Trie, later", "A character per node"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم الشجرة مقلوبة",
            en: "Tip: draw the tree upside down",
          },
          body: {
            ar: "جذر في الأعلى وأوراق في الأسفل كما في الرسوم البرمجية، عكس شجرة الطبيعة. كل الشروح تتبع هذا الرسم.",
            en: "Root on top, leaves below as in programming diagrams, opposite nature's tree. All explanations follow this drawing.",
          },
        },
      },
      {
        title: {
          ar: "شجرة ثنائية بعقد وأسهم (Binary tree with nodes and arrows)",
          en: "Binary tree with nodes and arrows",
        },
        paragraphs: {
          ar: [
            "عقدة لها قيمة ويسار ويمين، جذر 10 وابناه 5 و15. نقرأ اليسار واليمين عبر الأسهم.",
            "شرح سطرًا سطرًا: (1) قالب عقدة شجرة. (2) تجهيز بقيمة. (3) حفظ القيمة. (4) يسار فارغ None افتراضيًا. (5) يمين فارغ. (6) جذر 10. (7) يساره عقدة 5. (8) يمينه عقدة 15. (9) نعرض الجذر ويساره ويمينه. لاحظ أن 5 أصغر يسارًا و15 أكبر يمينًا؛ بذرة قاعدة بحث قادمة.",
          ],
          en: [
            "A node with value, left, and right; root 10 with children 5 and 15. We read left and right through arrows.",
            "Line by line: (1) Tree node mold. (2) Setup with a value. (3) Store the value. (4) Left empty None by default. (5) Right empty. (6) Root 10. (7) Its left is node 5. (8) Its right is node 15. (9) Show root, left, right. Note 5 smaller on left, 15 larger on right—the seed of a coming search rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nprint(root.value, root.left.value, root.right.value)",
          explanation: {
            ar: "جذر وابنان يسار ويمين.",
            en: "Root with left and right children.",
          },
          expectedOutput: "10 5 15",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: الشجرة بلا دورات",
            en: "Warning: a tree has no cycles",
          },
          body: {
            ar: "سهم يعود لجدّ يصنع رسمًا بيانيًا لا شجرة، والنزول قد لا ينتهي. كل عقدة أب واحد وطريق واحد من الجذر.",
            en: "An arrow back to an ancestor makes a graph, not a tree, and descent may never end. Each node has one parent and one root path.",
          },
        },
      },
      {
        title: {
          ar: "عمق وارتفاع بعيّنة (Depth and height by example)",
          en: "Depth and height by example",
        },
        paragraphs: {
          ar: [
            "شجرة صغيرة نحسب ارتفاعها يدويًا بمستوياتها: جذر ومستوى أبناء ومستوى حفيد.",
            "شرح سطرًا سطرًا: (1) مستويات الشجرة قائمة قوائم: كل قائمة مستوى. (2) نعرض عدد المستويات بـlen. (3) الارتفاع بعدّ الأسهم = المستويات - 1. تعريفات تختلف: بعضهم يعدّ العقد لا الأسهم؛ صرّح بتعريفك دائمًا عند المقارنة. المهم أن الارتفاع الصغير نزول سريع.",
          ],
          en: [
            "A small tree whose height we compute by levels: root, children level, grandchild level.",
            "Line by line: (1) Tree levels as a list of lists: each list one level. (2) Show level count with len. (3) Height in arrows = levels - 1. Definitions vary: some count nodes not arrows; always declare yours when comparing. What matters: small height means fast descent.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'levels = [[10], [5, 15], [3]]\nprint("levels:", len(levels))\nprint("height in arrows:", len(levels) - 1)',
          explanation: {
            ar: "مستويات وارتفاع بعدّ الأسهم.",
            en: "Levels and height in arrows.",
          },
          expectedOutput: "levels: 3\nheight in arrows: 2",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: متوازنة أم سلسلة؟",
            en: "Note: balanced or chain?",
          },
          body: {
            ar: "مليون عقدة متوازنة ارتفاعها نحو 20، وسلسلة منحرفة ارتفاعها مليون. الشكل لا العدد يقرر سرعة النزول.",
            en: "A million balanced nodes have height about 20; a skewed chain height a million. Shape, not count, decides descent speed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط عمق وارتفاع",
          en: "Mistake: confusing depth and height",
        },
        body: {
          ar: "العمق من الجذر لعقدة، والارتفاع أطول طريق لورقة. صرّح بعدّك أسهمًا أم عقدًا.",
          en: "Depth is root to a node; height is longest path to a leaf. Declare whether you count arrows or nodes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظنّ كل شجرة ثنائية مرتبة",
          en: "Mistake: thinking every binary tree is ordered",
        },
        body: {
          ar: "الثنائية شكل ابنين فقط؛ الترتيب قاعدة إضافية في شجرة البحث. بلا قاعدة لا بحث سريع.",
          en: "Binary is only two-child shape; ordering is an extra search-tree rule. Without it, no fast search.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دورة أسهم",
          en: "Mistake: an arrow cycle",
        },
        body: {
          ar: "ابن يشير لجدّه يكسر الشجرة ويعلّق النزول. أب واحد وطريق واحد.",
          en: "A child pointing to its ancestor breaks the tree and hangs descent. One parent, one path.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ شجرة أسماء",
          en: "Exercise: build a name tree",
        },
        prompt: {
          ar: "جذر Sara ويسارها Omar ويمينها Lina، واعرض الثلاثة.",
          en: "Root Sara, left Omar, right Lina; show all three.",
        },
        requirements: {
          ar: ["استعمل قالب عقدة الشجرة."],
          en: ["Use the tree node mold."],
        },
        hint: {
          ar: "يسار ويمين سهمان منفصلان.",
          en: "Left and right are separate arrows.",
        },
        solution: {
          language: "python",
          code: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node("Sara")\nroot.left = Node("Omar")\nroot.right = Node("Lina")\nprint(root.value, root.left.value, root.right.value)',
          explanation: {
            ar: "شجرة أسماء ثنائية.",
            en: "A binary name tree.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هل ورقة؟",
          en: "Exercise: is it a leaf?",
        },
        prompt: {
          ar: "عقدة بلا ابنين: افحص يسارها ويمينها واعرض True إن ورقة.",
          en: "A node with no children: check left and right, show True if a leaf.",
        },
        requirements: {
          ar: ["الورقة يسارها ويمينها None."],
          en: ["A leaf has left and right None."],
        },
        hint: {
          ar: "is None سؤال الفراغ.",
          en: "is None asks emptiness.",
        },
        solution: {
          language: "python",
          code: "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nnode = Node(7)\nprint(node.left is None and node.right is None)",
          explanation: {
            ar: "فحص ورقة بسهمين فارغين.",
            en: "Leaf check via two empty arrows.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشجرة هرمية جذر وأبناء بلا دورات، أب واحد لكل عقدة.",
      "العمق من الجذر، والارتفاع أطول طريق لورقة ويقرر سرعة النزول.",
      "الثنائية ابنان يسار ويمين، والكاملة ممتلئة بلا فجوات.",
      "متوازنة واسعة ارتفاعها صغير، ومنحرفة سلسلة ارتفاعها n.",
      "مجلدات وDOM وقرارات أشجار متنكرة.",
    ],
    takeawaysEn: [
      "A tree is root-children hierarchy without cycles, one parent per node.",
      "Depth from root; height is longest leaf path and decides descent speed.",
      "Binary means left/right children; complete fills without gaps.",
      "Balanced wide height is small; skewed chain height is n.",
      "Folders, DOM, and decisions are trees in disguise.",
    ],
    glossary: [
      {
        term: "Root / Leaf",
        definition: {
          ar: "جذر بلا أب وورقة بلا أبناء.",
          en: "Root has no parent; leaf no children.",
        },
      },
      {
        term: "Parent / Child",
        definition: {
          ar: "أب فوق وابن تحت بسهم.",
          en: "Parent above, child below by arrow.",
        },
      },
      {
        term: "Depth / Height",
        definition: {
          ar: "عمق من جذر وارتفاع أطول طريق لورقة.",
          en: "Depth from root; height longest leaf path.",
        },
      },
      {
        term: "Binary tree",
        definition: {
          ar: "شجرة ثنائية: ابنان يسار ويمين على الأكثر.",
          en: "At most left and right children.",
        },
      },
      {
        term: "Complete tree",
        definition: {
          ar: "شجرة كاملة: مستويات ممتلئة من اليسار.",
          en: "Levels filled from the left.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — binary tree demo\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\nroot = Node(10)\nroot.left = Node(5)\nroot.right = Node(15)\nroot.left.left = Node(3)\nprint("root", root.value)\nprint("left", root.left.value, "right", root.right.value)\nprint("left-left", root.left.left.value)',
    quiz: [
      {
        questionAr: "عقدة بلا أبناء تسمى؟",
        questionEn: "A node with no children is called?",
        optionsAr: ["جذر", "شقيق", "ورقة", "حارس"],
        optionsEn: ["Root", "Sibling", "Leaf", "Sentinel"],
        answer: 2,
        explanationAr: "الورقة نهاية فرع.",
        explanationEn: "A leaf ends a branch.",
      },
      {
        questionAr: "مليون عقدة متوازنة: ارتفاعها التقريبي؟",
        questionEn: "A million balanced nodes: approximate height?",
        optionsAr: ["مليون", "1000", "1", "نحو 20"],
        optionsEn: ["A million", "1000", "1", "About 20"],
        answer: 3,
        explanationAr: "كل مستوى يضاعف السعة تقريبًا.",
        explanationEn: "Each level roughly doubles capacity.",
      },
      {
        questionAr: "شجرة ثنائية تعني حتمًا؟",
        questionEn: "A binary tree necessarily means?",
        optionsAr: ["ابنان على الأكثر لكل عقدة", "مرتبة", "كاملة", "متوازنة"],
        optionsEn: [
          "At most two children per node",
          "Ordered",
          "Complete",
          "Balanced",
        ],
        answer: 0,
        explanationAr: "الشكل فقط؛ الترتيب والتوازن قواعد إضافية.",
        explanationEn: "Shape only; order and balance are extra rules.",
      },
      {
        questionAr: "سهم ابن يعود لجدّه يجعل الهيكل؟",
        questionEn: "A child arrow back to its ancestor makes the structure?",
        optionsAr: ["شجرة أسرع", "رسمًا بيانيًا بدورة لا شجرة", "قائمة", "كومة"],
        optionsEn: [
          "A faster tree",
          "A graph with a cycle, not a tree",
          "A list",
          "A heap",
        ],
        answer: 1,
        explanationAr: "الدورات تنفي الشجرة.",
        explanationEn: "Cycles negate treeness.",
      },
    ],
  },
];
