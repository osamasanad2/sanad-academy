import type { CourseLesson } from "@/data/course-types";

export const archUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "von-neumann-fetch-decode-execute",
    titleAr:
      "معمارية فون نيومان ودورة الجلب والفك والتنفيذ (Von Neumann & Fetch-Decode-Execute)",
    titleEn: "Von Neumann Architecture and the Fetch-Decode-Execute Cycle",
    summaryAr:
      "البرنامج المخزن في الذاكرة فكرة غيّرت العالم: تعليمات وبيانات في ذاكرة واحدة، وعداد برنامج يشير للتالية، ودورة جلب وفك وتنفيذ لا تتوقف. ستحاكي معالجًا مصغرًا ينفذ برنامجًا حقيقيًا.",
    summaryEn:
      "The stored program changed the world: instructions and data in one memory, a program counter pointing to the next, and an endless fetch-decode-execute cycle. You will simulate a miniature processor running a real program.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: ["السجلات وALU والساعة من الوحدة الأولى."],
    prerequisitesEn: ["Registers, ALU, and clock from unit one."],
    objectivesAr: [
      "شرح فكرة البرنامج المخزن ومزاياها ومخاطرها.",
      "تتبع دورة جلب وفك وتنفيذ تعليمة تعليمة.",
      "شرح دور عداد البرنامج وسجل التعليمة.",
      "التمييز بين فون نيومان وهارفارد وعنق الزجاجة.",
      "محاكاة معالج مصغر بذاكرة وسجلات.",
    ],
    objectivesEn: [
      "Explain the stored-program idea, benefits, and risks.",
      "Trace fetch-decode-execute instruction by instruction.",
      "Explain program counter and instruction register roles.",
      "Distinguish von Neumann, Harvard, and the bottleneck.",
      "Simulate a miniature processor with memory and registers.",
    ],
    explanationAr: [
      "قبل البرنامج المخزن (Stored Program) كان تغيير مهمة الحاسوب يعني إعادة توصيل أسلاكه. فون نيومان وضع التعليمات في الذاكرة كالبيانات: البرنامج أعداد تُجلب وتُفسر، فيتغير السلوك بتغيير الذاكرة لا العتاد، ويصبح المترجم ونظام التشغيل ممكنين.",
      "الدورة الأبدية: عداد البرنامج (Program Counter, PC) يحمل عنوان التعليمة التالية، تُجلب إلى سجل التعليمة (Instruction Register)، تُفك إلى عملية ومعاملات، تُنفذ في ALU أو الذاكرة، ويتقدم PC أو يقفز عند تفرع. كل برنامج في حياتك يعمل بهذه الدورة مليارات المرات.",
      "عنق زجاجة فون نيومان: ناقل واحد للتعليمات والبيانات يحد النقل بين المعالج والذاكرة. معمارية هارفارد تفصلهما، والشرائح الحديثة هجينة: مخبئية تعليمات وبيانات منفصلة قرب المعالج وذاكرة موحدة بعيدًا.",
    ],
    explanationEn: [
      "Before the stored program, changing a computer's task meant rewiring it. Von Neumann put instructions in memory like data: the program is numbers fetched and interpreted, so behavior changes by changing memory, not hardware, making compilers and operating systems possible.",
      "The eternal cycle: the program counter (PC) holds the next instruction's address, it is fetched into the instruction register, decoded into operation and operands, executed in the ALU or memory, and PC advances or jumps on a branch. Every program in your life runs this cycle billions of times.",
      "The von Neumann bottleneck: one bus for instructions and data limits processor-memory transfer. Harvard architecture separates them; modern chips are hybrid: separate instruction and data caches near the processor, unified memory farther away.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) الذاكرة تحمل تعليمات كبيانات: عملية وقيمة. (2) المجمع acc وعداد البرنامج pc يبدآن صفرًا. (3) طالما توجد تعليمة تالية كرر الدورة. (4) اجلب التعليمة من عنوان pc. (5) تقدم pc للتعليمة التالية قبل التنفيذ. (6) نفذ الجمع في المجمع. (7) اطبع عند تعليمة الطباعة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Memory holds instructions as data: operation and value. (2) Accumulator acc and program counter pc start at zero. (3) While a next instruction exists, repeat the cycle. (4) Fetch the instruction at address pc. (5) Advance pc to the next instruction before executing. (6) Execute the addition into the accumulator. (7) Print on the print instruction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "memory = [('add', 3), ('add', 4), ('print', 0)]\nacc, pc = 0, 0\nwhile pc < len(memory):\n    op, arg = memory[pc]\n    pc += 1\n    if op == 'add': acc += arg\n    if op == 'print': print('acc =', acc)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "acc = 7",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "عداد البرنامج والتفرع",
          en: "Program counter and branching",
        },
        paragraphs: {
          ar: [
            "في التنفيذ المستقيم يتقدم PC بمقدار حجم التعليمة. تعليمة قفز تكتب عنوانًا جديدًا في PC، وتفرع شرطي يكتبه إن تحقق شرط من أعلام ALU. بهذا تولد الحلقات والشروط والدوال من دورة واحدة بسيطة.",
            "استدعاء دالة يحفظ PC الحالي في مكدس (Stack) ثم يقفز، والعودة تستعيده. فهم PC يفسر عناوين العودة وتتبع الأعطال واختراقات تجاوز المخزن تاريخيًا.",
          ],
          en: [
            "In straight-line execution PC advances by instruction size. A jump writes a new address into PC; a conditional branch writes it if an ALU flag condition holds. Loops, conditions, and functions are born from one simple cycle.",
            "A function call saves current PC on the stack then jumps; return restores it. Understanding PC explains return addresses, crash traces, and historical buffer-overflow hijacks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "program = [('set', 3), ('dec', 0), ('jnz', 1), ('print', 0)]\nacc, pc = 0, 0\nwhile pc < len(program):\n    op, arg = program[pc]; pc += 1\n    if op == 'set': acc = arg\n    elif op == 'dec': acc -= 1\n    elif op == 'jnz' and acc != 0: pc = arg\n    elif op == 'print': print('done, acc =', acc)",
          explanation: {
            ar: "حلقة عد تنازلي بتفرع شرطي يعيد PC.",
            en: "A countdown loop with a conditional branch resetting PC.",
          },
          expectedOutput: "done, acc = 0",
        },
      },
      {
        title: {
          ar: "فون نيومان وهارفارد والهجين",
          en: "Von Neumann, Harvard, and hybrid",
        },
        paragraphs: {
          ar: [
            "هارفارد بذاكرتين منفصلتين تجلب تعليمة وبيانات معًا وتناسب المتحكمات المدمجة، لكنها تمنع تنفيذ بيانات كتعليمات. فون نيومان مرنة لكنها تسمح بثغرات حقن الشيفرة إن غابت الحمايات. الحديث هجين بمخبئيات منفصلة وذاكرة موحدة وبت تنفيذ يمنع تشغيل البيانات.",
            "عنق الزجاجة الحقيقي اليوم سرعة الذاكرة لا الناقل وحده، وتعالجه المخبئيات والجلب المسبق في وحدة الذاكرة.",
          ],
          en: [
            "Harvard with separate memories fetches instruction and data together and suits embedded controllers, but forbids executing data as instructions. Von Neumann is flexible but allows code-injection flaws without protections. Modern designs are hybrid: split caches, unified memory, and execute-never bits stopping data execution.",
            "Today's real bottleneck is memory speed, not the bus alone, treated by caches and prefetching in the memory unit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for name, buses in [('von Neumann', 1), ('Harvard', 2), ('modern hybrid', 'split cache')]:\n    print(name, '->', buses)",
          explanation: {
            ar: "ثلاثة تنظيمات لذاكرة التعليمات والبيانات.",
            en: "Three organizations for instruction and data memory.",
          },
          expectedOutput:
            "von Neumann -> 1\nHarvard -> 2\nmodern hybrid -> split cache",
        },
        table: {
          title: {
            ar: "قرار: أي تنظيم ذاكرة؟",
            en: "Decision: which memory organization?",
          },
          headers: {
            ar: ["السياق", "التنظيم", "لماذا"],
            en: ["Context", "Organization", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حاسوب عام",
                "هجين حديث",
                "مرونة البرنامج المخزن وسرعة مخبئيات منفصلة",
              ],
              cellsEn: [
                "General computer",
                "Modern hybrid",
                "Stored-program flexibility plus split-cache speed",
              ],
            },
            {
              cellsAr: [
                "متحكم مدمج صغير",
                "هارفارد",
                "جلب متزامن وبساطة وحماية",
              ],
              cellsEn: [
                "Small embedded controller",
                "Harvard",
                "Simultaneous fetch, simplicity, protection",
              ],
            },
            {
              cellsAr: [
                "تعليم ومحاكاة",
                "فون نيومان",
                "بساطة الفكرة ووضوح الدورة",
              ],
              cellsEn: [
                "Teaching and simulation",
                "Von Neumann",
                "Simple idea, clear cycle",
              ],
            },
            {
              cellsAr: [
                "أمن عالٍ",
                "هارفارد أو بت تنفيذ",
                "منع تشغيل البيانات كشيفرة",
              ],
              cellsEn: [
                "High security",
                "Harvard or execute-never bit",
                "Prevent data executing as code",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "محاكاة معالج كامل مصغر",
          en: "Simulating a complete miniature processor",
        },
        paragraphs: {
          ar: [
            "معالجنا المصغر: ذاكرة وسجلان وPC وتعليمات تحميل وجمع وحفظ وقفز شرطي وإيقاف. كتابته بمئة سطر Python تمرين جامعي كلاسيكي يكشف أن المعالج الحقيقي نفس الفكرة بمليارات الترانزستورات وتفاصيل أداء.",
            "مشروع هذه الوحدة يوسع المحاكاة: تعليمات أكثر وذاكرة بيانات ومكدس استدعاء واختبارات برامج صغيرة من جمع مصفوفة إلى مضروب عدد.",
          ],
          en: [
            "Our miniature processor: memory, two registers, PC, and load, add, store, conditional jump, halt instructions. Writing it in a hundred Python lines is a classic university exercise revealing the real processor as the same idea with billions of transistors and performance detail.",
            "This unit's project extends the simulation: more instructions, data memory, a call stack, and tests from array sum to factorial.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "mem = [10, 20, 30]\nacc = 0\nfor addr in range(3):\n    acc += mem[addr]\nprint('sum =', acc)",
          explanation: {
            ar: "جمع مصفوفة من الذاكرة كما تفعله حلقة معالج.",
            en: "Summing an array from memory as a processor loop does.",
          },
          expectedOutput: "sum = 60",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التعليمة عدد أيضًا",
            en: "Note: an instruction is also a number",
          },
          body: {
            ar: "نفس البتات تعليمة في سياق الجلب وبيانات في سياق القراءة؛ السياق يقرر.",
            en: "The same bits are an instruction when fetched and data when read; context decides.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: PC يحمل التعليمة نفسها",
          en: "Pitfall: PC holds the instruction itself",
        },
        body: {
          ar: "PC يحمل عنوانها؛ سجل التعليمة يحملها بعد الجلب.",
          en: "PC holds its address; the instruction register holds it after fetch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنفيذ بلا تقدم PC",
          en: "Pitfall: executing without advancing PC",
        },
        body: {
          ar: "نسيان التقدم أو القفز يعني حلقة لا نهائية على نفس التعليمة.",
          en: "Forgetting advance or jump loops forever on one instruction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات تُنفذ بأمان دائمًا",
          en: "Pitfall: data executing is always safe",
        },
        body: {
          ar: "تنفيذ بيانات مدخلة ثغرة كلاسيكية تمنعها حمايات الذاكرة.",
          en: "Executing input data is a classic flaw memory protections prevent.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تتبع يدوي",
          en: "Exercise 1: manual trace",
        },
        prompt: {
          ar: "تتبع برنامج المثال السهل جدولًا: pc والتعليمة وacc كل دورة.",
          en: "Trace the easy-example program in a table: pc, instruction, acc each cycle.",
        },
        requirements: {
          ar: ["سطر لكل دورة جلب.", "تحقق بالتشغيل بعد التتبع."],
          en: ["One row per fetch cycle.", "Verify by running after tracing."],
        },
        solution: {
          language: "python",
          code: "memory = [('add', 3), ('add', 4), ('print', 0)]\nacc, pc = 0, 0\nwhile pc < len(memory):\n    op, arg = memory[pc]; pc += 1\n    if op == 'add': acc += arg\n    print(pc, op, arg, acc)",
          explanation: {
            ar: "التتبع المطبوع يطابق جدولك اليدوي.",
            en: "Printed trace matching your manual table.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تعليمة ضرب",
          en: "Exercise 2: multiply instruction",
        },
        prompt: {
          ar: "أضف تعليمة mul إلى المحاكاة وبرنامجًا يحسب 6×7 بالجمع المتكرر ثم بالضرب.",
          en: "Add a mul instruction and a program computing 6×7 by repeated addition then by multiply.",
        },
        requirements: {
          ar: ["قارن عدد التعليمات المنفذة.", "اطبع النتيجتين."],
          en: ["Compare executed instruction counts.", "Print both results."],
        },
        solution: {
          language: "python",
          code: "acc, steps = 0, 0\nfor _ in range(7):\n    acc += 6; steps += 1\nprint(acc, steps, 6 * 7)",
          explanation: {
            ar: "تعليمة متخصصة تختصر خطوات كثيرة.",
            en: "A specialized instruction collapses many steps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البرنامج المخزن: تعليمات في الذاكرة كالبيانات.",
      "الدورة: جلب وفك وتنفيذ وتقدم أو قفز.",
      "PC عنوان التالية وسجل التعليمة يحمل الحالية.",
      "الحديث هجين: مخبئيات منفصلة وذاكرة موحدة.",
    ],
    takeawaysEn: [
      "Stored program: instructions in memory like data.",
      "The cycle: fetch, decode, execute, advance or jump.",
      "PC is the next address; IR holds the current instruction.",
      "Modern is hybrid: split caches, unified memory.",
    ],
    glossary: [
      {
        term: "Stored Program",
        termAr: "برنامج مخزن",
        definition: {
          ar: "تعليمات في الذاكرة قابلة للتغيير كالبيانات.",
          en: "Instructions in memory, changeable like data.",
        },
      },
      {
        term: "Program Counter",
        termAr: "عداد البرنامج",
        definition: {
          ar: "سجل عنوان التعليمة التالية.",
          en: "Register holding the next instruction address.",
        },
      },
      {
        term: "Fetch-Decode-Execute",
        termAr: "جلب-فك-تنفيذ",
        definition: {
          ar: "دورة عمل المعالج الأساسية.",
          en: "The processor's basic work cycle.",
        },
      },
      {
        term: "Von Neumann Bottleneck",
        termAr: "عنق زجاجة فون نيومان",
        definition: {
          ar: "حد النقل المشترك بين المعالج والذاكرة.",
          en: "Shared transfer limit between processor and memory.",
        },
      },
      {
        term: "Harvard Architecture",
        termAr: "معمارية هارفارد",
        definition: {
          ar: "ذاكرتان منفصلتان للتعليمات والبيانات.",
          en: "Separate instruction and data memories.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "memory = [('add', 3), ('add', 4), ('print', 0)]\nacc, pc = 0, 0\nwhile pc < len(memory):\n    op, arg = memory[pc]\n    pc += 1\n    if op == 'add': acc += arg\n    if op == 'print': print('acc =', acc)",
    quiz: [
      {
        questionAr: "ماذا يحمل عداد البرنامج؟",
        questionEn: "What does the program counter hold?",
        optionsAr: [
          "نتيجة الجمع",
          "التعليمة الحالية كاملة",
          "عنوان الشاشة",
          "عنوان التعليمة التالية",
        ],
        optionsEn: [
          "The addition result",
          "The full current instruction",
          "The screen address",
          "Address of the next instruction",
        ],
        answer: 3,
        explanationAr: "الجلب يقرأ الذاكرة عند هذا العنوان.",
        explanationEn: "Fetch reads memory at this address.",
      },
      {
        questionAr: "فائدة البرنامج المخزن الكبرى؟",
        questionEn: "The stored program's great benefit?",
        optionsAr: [
          "تغيير السلوك بتغيير الذاكرة لا العتاد",
          "إلغاء الذاكرة",
          "إلغاء الكهرباء",
          "تسريع الشاشة",
        ],
        optionsEn: [
          "Changing behavior by changing memory, not hardware",
          "Eliminating memory",
          "Eliminating electricity",
          "Speeding the screen",
        ],
        answer: 0,
        explanationAr: "به وُلدت المترجمات وأنظمة التشغيل.",
        explanationEn: "Compilers and operating systems were born from it.",
      },
      {
        questionAr: "تفرع شرطي يفعل ماذا؟",
        questionEn: "A conditional branch does what?",
        optionsAr: [
          "يمسح الذاكرة",
          "يكتب عنوانًا جديدًا في PC إن تحقق الشرط",
          "يوقف الساعة",
          "يضاعف التردد",
        ],
        optionsEn: [
          "Erases memory",
          "Writes a new address into PC if the condition holds",
          "Stops the clock",
          "Doubles frequency",
        ],
        answer: 1,
        explanationAr: "به تولد الحلقات والشروط.",
        explanationEn: "Loops and conditions are born from it.",
      },
      {
        questionAr: "الشرائح الحديثة تنظيمها؟",
        questionEn: "Modern chips' organization?",
        optionsAr: [
          "فون نيومان نقية بلا مخبئية",
          "هارفارد نقية دائمًا",
          "هجين: مخبئيات منفصلة وذاكرة موحدة",
          "بلا ذاكرة",
        ],
        optionsEn: [
          "Pure von Neumann, no cache",
          "Always pure Harvard",
          "Hybrid: split caches, unified memory",
          "No memory",
        ],
        answer: 2,
        explanationAr: "يجمع مرونة وسرعة وحماية.",
        explanationEn: "Combining flexibility, speed, and protection.",
      },
    ],
  },
  {
    slug: "isa-registers-addressing",
    titleAr:
      "معمارية مجموعة التعليمات والسجلات وأنماط العنونة (ISA, Registers & Addressing)",
    titleEn: "ISA, Registers, and Addressing Modes",
    summaryAr:
      "عقد المعالج مع البرامج: تعليمات وسجلات وأنماط عنونة. ستقارن RISC وCISC، وتفهم لماذا السجلات أسرع من الذاكرة، وكيف تُحسب عناوين المصفوفات والبنى.",
    summaryEn:
      "The processor's contract with programs: instructions, registers, and addressing modes. You will compare RISC and CISC, see why registers beat memory, and how array and struct addresses are computed.",
    duration: "90 دقيقة",
    source: "https://riscv.org/technical/specifications/",
    prerequisitesAr: ["دورة الجلب والفك والتنفيذ من الدرس السابق."],
    prerequisitesEn: ["Fetch-decode-execute from the previous lesson."],
    objectivesAr: [
      "تعريف ISA كعقد بين العتاد والبرمجيات.",
      "مقارنة RISC وCISC بمعايير موضوعية.",
      "شرح ملف السجلات وسجل الصفر والمكدس.",
      "استخدام أنماط العنونة: فوري وسجل وإزاحة وقاعدة وفهرس.",
      "حساب عنوان عنصر مصفوفة وحقل بنية.",
    ],
    objectivesEn: [
      "Define the ISA as hardware-software contract.",
      "Compare RISC and CISC objectively.",
      "Explain the register file, zero register, and stack.",
      "Use addressing modes: immediate, register, offset, base+index.",
      "Compute array element and struct field addresses.",
    ],
    explanationAr: [
      "معمارية مجموعة التعليمات (ISA) عقد: ما التعليمات والسجلات وأنواع البيانات وأنماط العنونة التي يعد بها العتاد. البرنامج المترجم لـISA يعمل على كل تنفيذ لها، لذا ISA قرار لعقود: x86 وARM وRISC-V المفتوحة. التنفيذات تتنافس سرعة وطاقة تحت نفس العقد.",
      "RISC تعليمات بسيطة ثابتة الطول تحمل/تحفظ فقط تلمس الذاكرة، وسجلات كثيرة؛ CISC تعليمات غنية متغيرة الطول تلمس الذاكرة مباشرة. الحديث يترجم CISC داخليًا لعمليات بسيطة، فالفارق العملي اليوم أقل من الجدل التاريخي، والبساطة تكسب في الطاقة والتحقق.",
      "السجلات أسرع تخزين وأقربه: RISC-V فيه 32 سجلًا عامًا منها x0 صفر دائمًا، وسجل مكدس sp وعنوان عودة ra باتفاق برمجي. أنماط العنونة تحسب عنوان الذاكرة: فوري قيمة داخل التعليمة، وإزاحة عن قاعدة، وقاعدة زائد فهرس مضروبًا في حجم العنصر للمصفوفات.",
    ],
    explanationEn: [
      "The ISA is a contract: which instructions, registers, data types, and addressing modes the hardware promises. A program compiled for an ISA runs on every implementation of it, so an ISA is a decades-long decision: x86, ARM, and open RISC-V. Implementations compete on speed and energy under the same contract.",
      "RISC has simple fixed-length instructions where only load/store touch memory, with many registers; CISC has rich variable-length instructions touching memory directly. Modern CISC decodes internally to simple operations, so today's practical gap is smaller than the historical debate, and simplicity wins on energy and verification.",
      "Registers are the fastest, closest storage: RISC-V has 32 general registers including x0 always zero, plus stack pointer sp and return address ra by software convention. Addressing modes compute memory addresses: immediate value inside the instruction, offset from a base, and base plus index scaled by element size for arrays.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) ملف سجلات مصغر: صفر دائم وسجلان للمعاملات. (2) اجمع السجلين واكتب النتيجة في الأول. (3) اطبع ملف السجلات كاملًا للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A miniature register file: permanent zero and two argument registers. (2) Add the registers and write the result into the first. (3) Print the whole register file to verify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "registers = {'x0': 0, 'a0': 7, 'a1': 5}\nregisters['a0'] = registers['a0'] + registers['a1']\nprint(registers)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "{'x0': 0, 'a0': 12, 'a1': 5}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "لماذا سجلات كثيرة؟",
          en: "Why many registers?",
        },
        paragraphs: {
          ar: [
            "كل وصول للذاكرة يكلف عشرات الدورات مقابل دورة للسجل، فالمترجم يبقي القيم الساخنة في السجلات ويُسرب الفائض للمكدس (Register Spilling). سجلات أكثر تعني تسريبًا أقل لكن تعليمات أطول لترميز أرقامها وملف سجلات أبطأ وأكبر طاقة؛ 32 توازن شائع.",
            "اتفاقيات الاستدعاء تقسم السجلات: محفوظة عبر الاستدعاء يجب أن تعيدها الدالة كما كانت، ومؤقتة قد تفسد. هذا الاتفاق عقد بين مترجمات ومكتبات لا يفرضه العتاد.",
          ],
          en: [
            "Each memory access costs tens of cycles versus one for a register, so compilers keep hot values in registers and spill overflow to the stack. More registers mean less spilling but longer instruction encodings and a slower, hungrier register file; 32 is a common balance.",
            "Calling conventions divide registers: callee-saved must be restored by functions, caller-saved may be clobbered. This convention is a contract among compilers and libraries, not hardware-imposed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "regs = {f'x{i}': 0 for i in range(32)}\nregs['x10'] = 42\nprint(len(regs), regs['x0'], regs['x10'])",
          explanation: {
            ar: "اثنان وثلاثون سجلًا وصفر دائم في x0.",
            en: "Thirty-two registers with permanent zero in x0.",
          },
          expectedOutput: "32 0 42",
        },
      },
      {
        title: {
          ar: "أنماط العنونة وحساب العناوين",
          en: "Addressing modes and address computation",
        },
        paragraphs: {
          ar: [
            "عنوان عنصر مصفوفة = قاعدة + فهرس × حجم العنصر. بنية (Struct) حقولها بإزاحات ثابتة عن القاعدة مع محاذاة (Alignment) تترك فجوات لتبدأ الحقول على حدود حجمها. فهم ذلك يفسر كلفة ترتيب الحقول وأخطاء تجاوز الحدود.",
            "النمط الفوري يضع ثابتًا صغيرًا داخل التعليمة فيوفر تحميلًا، والثوابت الكبيرة تُبنى بتعليمتين. النمط النسبي لـPC يجعل الشيفرة قابلة للنقل في الذاكرة.",
          ],
          en: [
            "Array element address = base + index × element size. Struct fields sit at fixed offsets from the base with alignment padding so fields start on size boundaries. This explains field-ordering costs and out-of-bounds bugs.",
            "Immediate mode embeds a small constant in the instruction saving a load; large constants take two instructions. PC-relative mode makes code position-independent in memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "base, index, size = 0x1000, 5, 8\nprint(hex(base + index * size))\nfields = {'id': 0, 'score': 8, 'active': 16}\nprint({k: hex(base + v) for k, v in fields.items()})",
          explanation: {
            ar: "عنوان عنصر مصفوفة وحقول بنية بإزاحاتها.",
            en: "Array element address and struct fields by offset.",
          },
          expectedOutput:
            "0x1028\n{'id': '0x1000', 'score': '0x1008', 'active': '0x1010'}",
        },
        table: {
          title: {
            ar: "قرار: أي نمط عنونة؟",
            en: "Decision: which addressing mode?",
          },
          headers: {
            ar: ["الحالة", "النمط", "مثال"],
            en: ["Case", "Mode", "Example"],
          },
          rows: [
            {
              cellsAr: ["ثابت صغير", "فوري", "أضف 1 للعداد"],
              cellsEn: [
                "Small constant",
                "Immediate",
                "Increment counter by 1",
              ],
            },
            {
              cellsAr: ["قيمة ساخنة", "سجل", "مجموع جارٍ في حلقة"],
              cellsEn: ["Hot value", "Register", "Running sum in a loop"],
            },
            {
              cellsAr: ["حقل بنية", "قاعدة + إزاحة", "score عند +8"],
              cellsEn: ["Struct field", "Base + offset", "score at +8"],
            },
            {
              cellsAr: [
                "عنصر مصفوفة",
                "قاعدة + فهرس × حجم",
                "a[i] لعناصر 8 بايتات",
              ],
              cellsEn: [
                "Array element",
                "Base + index × size",
                "a[i] with 8-byte elements",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ترميز التعليمات",
          en: "Instruction encoding",
        },
        paragraphs: {
          ar: [
            "تعليمة RISC-V من 32 بتًا: كود عملية وسجلات مصدر وهدف وقيمة فورية في حقول ثابتة المواضع، فيفكها العتاد بسرعة وبساطة. CISC متغيرة الطول أكثف شيفرة لكن فكها أعقد وأبطأ طاقة.",
            "كثافة الشيفرة تهم الذاكرة المخبئية للتعليمات، لذا توجد امتدادات مضغوطة 16 بتًا في RISC-V وARM Thumb. كل بت ترميز مقايضة بين تعبير وحجم وسرعة فك.",
          ],
          en: [
            "A RISC-V instruction is 32 bits: opcode, source and destination registers, and immediate in fixed-position fields, decoded fast and simply. Variable-length CISC is denser code but costlier to decode in energy.",
            "Code density matters to the instruction cache, hence 16-bit compressed extensions in RISC-V and ARM Thumb. Every encoding bit trades expressiveness, size, and decode speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def encode_addi(rd, rs1, imm):\n    return (imm << 20) | (rs1 << 15) | (0 << 12) | (rd << 7) | 0x13\nprint(hex(encode_addi(10, 0, 7)))",
          explanation: {
            ar: "ترميز تعليمة addi حقيقية في حقولها الثابتة.",
            en: "Encoding a real addi instruction in its fixed fields.",
          },
          expectedOutput: "0x700513",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ISA ليست تنفيذًا",
            en: "Note: ISA is not implementation",
          },
          body: {
            ar: "معالجان بنفس ISA قد يختلفان سرعة عشر مرات؛ العقد واحد والبناء مختلف.",
            en: "Two processors with the same ISA can differ tenfold in speed; one contract, different construction.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل القيم في الذاكرة",
          en: "Pitfall: all values in memory",
        },
        body: {
          ar: "السجلات أسرع بعشرات المرات؛ المترجم يبقي الساخن فيها.",
          en: "Registers are tens of times faster; compilers keep hot values there.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان ضرب الفهرس بالحجم",
          en: "Pitfall: forgetting to scale the index",
        },
        body: {
          ar: "عنوان a[i] يضرب i في حجم العنصر لا يضيفه خامًا.",
          en: "a[i] address multiplies i by element size, not adds it raw.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتابة في سجل الصفر",
          en: "Pitfall: writing the zero register",
        },
        body: {
          ar: "x0 يبقى صفرًا دائمًا والكتابة فيه تُهمل قصدًا.",
          en: "x0 stays zero always; writes to it are intentionally discarded.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عناوين مصفوفة",
          en: "Exercise 1: array addresses",
        },
        prompt: {
          ar: "احسب عناوين a[0] إلى a[4] لقاعدة 0x2000 وعناصر 4 بايتات.",
          en: "Compute addresses a[0] to a[4] for base 0x2000 and 4-byte elements.",
        },
        requirements: {
          ar: ["صيغة قاعدة + فهرس × حجم.", "عرض ست عشري."],
          en: ["Base + index × size formula.", "Hex display."],
        },
        solution: {
          language: "python",
          code: "base = 0x2000\nfor i in range(5):\n    print(i, hex(base + i * 4))",
          explanation: {
            ar: "عناوين متباعدة بحجم العنصر تمامًا.",
            en: "Addresses spaced exactly by element size.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محاذاة بنية",
          en: "Exercise 2: struct alignment",
        },
        prompt: {
          ar: "احسب إزاحات بنية فيها char ثم double ثم int مع محاذاة كل حقل لحجمه.",
          en: "Compute offsets of a struct with char, double, int aligning each field to its size.",
        },
        requirements: {
          ar: ["فجوات محاذاة ظاهرة.", "حجم كلي مضاعف لأكبر محاذاة."],
          en: [
            "Visible alignment padding.",
            "Total size a multiple of largest alignment.",
          ],
        },
        solution: {
          language: "python",
          code: "fields = [('c', 1), ('d', 8), ('i', 4)]\noffset = 0\nfor name, size in fields:\n    offset = (offset + size - 1) // size * size\n    print(name, offset)\n    offset += size\nprint('total', (offset + 7) // 8 * 8)",
          explanation: {
            ar: "ترتيب الحقول يغير الحجم بسبب الفجوات.",
            en: "Field order changes size through padding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ISA عقد عقود بين العتاد والبرمجيات.",
      "السجلات أسرع تخزين و32 توازن شائع.",
      "أنماط العنونة تحسب عناوين المصفوفات والبنى.",
      "الترميز الثابت يفك بسرعة وبساطة.",
    ],
    takeawaysEn: [
      "The ISA is a decades-long hardware-software contract.",
      "Registers are fastest storage; 32 is a common balance.",
      "Addressing modes compute array and struct addresses.",
      "Fixed encoding decodes fast and simply.",
    ],
    glossary: [
      {
        term: "ISA",
        termAr: "معمارية مجموعة التعليمات",
        definition: {
          ar: "عقد التعليمات والسجلات والعنونة.",
          en: "Contract of instructions, registers, addressing.",
        },
      },
      {
        term: "Register File",
        termAr: "ملف السجلات",
        definition: {
          ar: "مصفوفة سجلات المعالج العامة.",
          en: "Array of the processor's general registers.",
        },
      },
      {
        term: "Addressing Mode",
        termAr: "نمط عنونة",
        definition: {
          ar: "طريقة حساب عنوان المعامل.",
          en: "How an operand address is computed.",
        },
      },
      {
        term: "Alignment",
        termAr: "محاذاة",
        definition: {
          ar: "بدء البيانات على حدود حجمها.",
          en: "Starting data on its size boundary.",
        },
      },
      {
        term: "Spilling",
        termAr: "تسريب للذاكرة",
        definition: {
          ar: "حفظ سجل فائض في المكدس.",
          en: "Saving an excess register to the stack.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "registers = {'x0': 0, 'a0': 7, 'a1': 5}\nregisters['a0'] = registers['a0'] + registers['a1']\nprint(registers)",
    quiz: [
      {
        questionAr: "برنامج مترجم لـRISC-V يعمل على؟",
        questionEn: "A program compiled for RISC-V runs on?",
        optionsAr: [
          "كل تنفيذ متوافق مع RISC-V",
          "شريحة واحدة فقط",
          "x86 مباشرة",
          "أي معالج بلا ترجمة",
        ],
        optionsEn: [
          "Every RISC-V-compatible implementation",
          "One chip only",
          "x86 directly",
          "Any processor untranslated",
        ],
        answer: 0,
        explanationAr: "ISA عقد والتنفيذات متعددة.",
        explanationEn: "The ISA is the contract; implementations are many.",
      },
      {
        questionAr: "عنوان a[3] لقاعدة 1000 وعناصر 8 بايتات؟",
        questionEn: "Address of a[3], base 1000, 8-byte elements?",
        optionsAr: ["1003", "1024", "1008", "1032"],
        optionsEn: ["1003", "1024", "1008", "1032"],
        answer: 1,
        explanationAr: "1000 + 3×8 = 1024.",
        explanationEn: "1000 + 3×8 = 1024.",
      },
      {
        questionAr: "لماذا x0 صفر دائمًا؟",
        questionEn: "Why is x0 always zero?",
        optionsAr: [
          "لأنه معطّل",
          "لتوفير الكهرباء فقط",
          "يبسّط تعليمات كثيرة كالنسخ والتصفير",
          "لأنه سجل شاشة",
        ],
        optionsEn: [
          "It is broken",
          "Only to save power",
          "It simplifies many instructions like copy and clear",
          "It is a screen register",
        ],
        answer: 2,
        explanationAr: "صفر جاهز دائمًا يختصر الترميز.",
        explanationEn: "A ready zero shortens encodings.",
      },
      {
        questionAr: "تسريب السجلات يحدث عند؟",
        questionEn: "Register spilling happens when?",
        optionsAr: [
          "تمتلئ الشاشة",
          "ينطفئ المعالج",
          "تتوقف الساعة",
          "تزيد القيم الساخنة عن السجلات المتاحة",
        ],
        optionsEn: [
          "The screen fills",
          "The processor powers off",
          "The clock stops",
          "Hot values exceed available registers",
        ],
        answer: 3,
        explanationAr: "الفائض يحفظ في المكدس ويستعاد لاحقًا.",
        explanationEn: "Overflow is saved to the stack and restored later.",
      },
    ],
  },
  {
    slug: "assembly-language-hands-on",
    titleAr: "لغة التجميع عمليًا: RISC-V من أول تعليمة (Assembly Hands-On)",
    titleEn: "Assembly Language Hands-On: RISC-V from the First Instruction",
    summaryAr:
      "اكتب برامج تجميع حقيقية: نقل وجمع وتحميل وحفظ وتفرع وحلقات ودوال ومكدس. ستقرأ مخرجات مترجم وتفهم ما يفعله كودك عالي المستوى فعلًا في العتاد.",
    summaryEn:
      "Write real assembly programs: move, add, load, store, branch, loops, functions, and stack. You will read compiler output and understand what your high-level code actually does in hardware.",
    duration: "100 دقيقة",
    source: "https://riscv.org/technical/specifications/",
    prerequisitesAr: ["ISA والسجلات وأنماط العنونة من الدرس السابق."],
    prerequisitesEn: [
      "ISA, registers, and addressing from the previous lesson.",
    ],
    objectivesAr: [
      "كتابة تعليمات نقل وجمع وطرح فورية.",
      "تحميل وحفظ قيم من الذاكرة وإليها.",
      "بناء حلقة وشرط بالتفرعات والمقارنات.",
      "كتابة دالة بمكدس وعنوان عودة.",
      "قراءة تجميع مولّد من كود C بسيط.",
    ],
    objectivesEn: [
      "Write move, add, subtract immediate instructions.",
      "Load and store values to and from memory.",
      "Build loops and conditions with branches and comparisons.",
      "Write a function with stack and return address.",
      "Read assembly generated from simple C code.",
    ],
    explanationAr: [
      "لغة التجميع (Assembly) أسماء مقروءة لتعليمات ISA: كل سطر تعليمة واحدة بمعاملات صريحة. لا متغيرات ولا تعبيرات مركبة: أنت تدير السجلات والذاكرة بنفسك، ولهذا هي أفضل عدسة لفهم كلفة الكود.",
      "الأنماط الأساسية: li تحميل فوري، mv نسخ سجل، add/sub حساب، ld/sd تحميل وحفظ، beq/bne/blt تفرع شرطي، jal قفز مع حفظ عودة، ret عودة. الحلقة عدّاد وتفرع راجع، والشرط مقارنة وتفرع متجاوز.",
      "الدالة تستلم معاملات في a0-a7 وتعيد في a0، وتحفظ عنوان العودة ra والسجلات المحفوظة على المكدس إن استدعت غيرها. قراءة تجميع المترجم مهارة تشخيص أداء وأمن لا غنى عنها.",
    ],
    explanationEn: [
      "Assembly is readable names for ISA instructions: one instruction per line with explicit operands. No variables, no compound expressions: you manage registers and memory yourself, making it the best lens on code cost.",
      "Core patterns: li load immediate, mv copy register, add/sub arithmetic, ld/sd load/store, beq/bne/blt conditional branch, jal jump-and-link, ret return. A loop is a counter and a backward branch; a condition is a compare and a skipping branch.",
      "A function receives arguments in a0-a7, returns in a0, and saves return address ra and saved registers on the stack if it calls others. Reading compiler assembly is an indispensable performance and security diagnostic skill.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) برنامج تجميع من ثلاث تعليمات كنصوص. (2) قاموس يحاكي ملف السجلات. (3) نفذ كل تعليمة سطرًا سطرًا. (4) li تضع قيمة فورية في سجل. (5) add تجمع سجلين وتكتب الهدف. (6) اطبع السجلات بعد التنفيذ.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A three-instruction assembly program as text. (2) A dictionary simulating the register file. (3) Execute each instruction line by line. (4) li puts an immediate value in a register. (5) add adds two registers into the destination. (6) Print registers after execution.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "asm = ['li a0, 7', 'li a1, 5', 'add a0, a0, a1']\nregs = {}\nfor line in asm:\n    parts = line.replace(',', ' ').split()\n    if parts[0] == 'li': regs[parts[1]] = int(parts[2])\n    if parts[0] == 'add': regs[parts[1]] = regs[parts[2]] + regs[parts[3]]\nprint(regs)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "{'a0': 12, 'a1': 5}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "حلقة جمع مصفوفة بالتجميع",
          en: "Array-sum loop in assembly",
        },
        paragraphs: {
          ar: [
            "جمع مصفوفة: مؤشر يمشي، عدّاد ينقص، تحميل عنصر، جمع في المجموع، تفرع راجع حتى الصفر. خمس تعليمات في الحلقة هي كل ما يفعله المعالج لملايين العناصر، وكلفتها تحميلات ذاكرة غالبًا لا جمع.",
            "فك الحلقة (Loop Unrolling) يعالج عناصر عدة في دورة ليخفي زمن التحميل ويشغل وحدات متوازية، وهو ما يفعله المترجم تلقائيًا عند التحسين.",
          ],
          en: [
            "Summing an array: a walking pointer, a decrementing counter, an element load, an add into the total, a backward branch until zero. Five loop instructions are all the processor does for millions of elements, and their cost is mostly memory loads, not addition.",
            "Loop unrolling processes several elements per iteration to hide load latency and feed parallel units—what optimizing compilers do automatically.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "data = [10, 20, 30, 40]\ntotal, i = 0, 0\nwhile i < len(data):\n    total += data[i]\n    i += 1\nprint(total, i)",
          explanation: {
            ar: "نفس منطق حلقة التجميع بلغة عالية للمقارنة.",
            en: "The assembly loop's logic in a high-level language for comparison.",
          },
          expectedOutput: "100 4",
        },
      },
      {
        title: {
          ar: "الدوال والمكدس",
          en: "Functions and the stack",
        },
        paragraphs: {
          ar: [
            "استدعاء jal يحفظ عنوان التعليمة التالية في ra ويقفز؛ ret يقفز إلى ra. دالة تستدعي أخرى تحفظ ra على المكدس أولًا وإلا ضاع عنوان عودتها. المكدس ينمو للأسفل: sp ينقص عند الحجز ويزيد عند التحرير.",
            "إطار المكدس (Stack Frame) يحمل متغيرات الدالة المحلية وسجلاتها المحفوظة. تجاوز مخزن يكتب فوق عنوان العودة فيخطف التنفيذ، لذا حمايات ككناري المكدس وبت عدم التنفيذ.",
          ],
          en: [
            "jal saves the next instruction address in ra and jumps; ret jumps to ra. A function calling another first saves ra on the stack or loses its return address. The stack grows downward: sp decreases on allocation, increases on release.",
            "The stack frame holds locals and saved registers. A buffer overflow overwriting the return address hijacks execution, hence protections like stack canaries and no-execute bits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "stack = []\ndef call(addr):\n    stack.append(addr)\n    print('push return', addr)\ndef ret():\n    print('return to', stack.pop())\ncall(0x104); call(0x208); ret(); ret()",
          explanation: {
            ar: "مكدس عناوين عودة لاستدعاءين متداخلين.",
            en: "Return-address stack for two nested calls.",
          },
          expectedOutput:
            "push return 260\npush return 520\nreturn to 520\nreturn to 260",
        },
        table: {
          title: {
            ar: "قرار: متى تنزل للتجميع؟",
            en: "Decision: when to drop to assembly?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Case", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تشخيص أداء",
                "قراءة تجميع المترجم",
                "ترى الكلفة الحقيقية",
              ],
              cellsEn: [
                "Performance diagnosis",
                "Read compiler assembly",
                "See the real cost",
              ],
            },
            {
              cellsAr: [
                "نواة نظام تشغيل",
                "تجميع موضعي",
                "تعليمات خاصة لا تعرضها اللغة",
              ],
              cellsEn: [
                "OS kernel",
                "Inline assembly",
                "Special instructions the language hides",
              ],
            },
            {
              cellsAr: [
                "خوارزمية عادية",
                "لغة عالية بمترجم محسن",
                "أسرع تطويرًا وغالبًا بنفس السرعة",
              ],
              cellsEn: [
                "Ordinary algorithm",
                "High-level optimizing compiler",
                "Faster to develop, usually as fast",
              ],
            },
            {
              cellsAr: [
                "تحليل أمني",
                "تفكيك وقراءة تجميع",
                "تفهم ما ينفذ فعلًا",
              ],
              cellsEn: [
                "Security analysis",
                "Disassemble and read",
                "Understand what truly executes",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قراءة مخرجات المترجم",
          en: "Reading compiler output",
        },
        paragraphs: {
          ar: [
            "دالة C بسيطة a+b تترجم لتعليمات قليلة: معاملات في سجلات، جمع، عودة. بتحسين أعلى تختفي استدعاءات بالتضمين (Inlining) وتُعاد صياغة الحساب. قراءة التجميع تكشف إن كان المترجم فهم نيتك أم دفع كلفة خفية كتحميلات زائدة.",
            "أدوات مثل Compiler Explorer تعرض التجميع لحظيًا. اجعلها عادة عند أي سؤال أداء قبل التخمين.",
          ],
          en: [
            "A simple C a+b function compiles to few instructions: arguments in registers, an add, a return. With more optimization, calls vanish by inlining and arithmetic is reshaped. Reading assembly reveals whether the compiler understood your intent or paid hidden costs like extra loads.",
            "Tools like Compiler Explorer show assembly live. Make it a habit for any performance question before guessing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "c_code = 'int add(int a, int b) { return a + b; }'\nasm = ['add a0, a0, a1', 'ret']\nprint(c_code)\nfor line in asm: print(' ', line)",
          explanation: {
            ar: "دالة C وتعليمتا تجميعها الأساسيتان.",
            en: "A C function and its two core assembly instructions.",
          },
          expectedOutput:
            "int add(int a, int b) { return a + b; }\n  add a0, a0, a1\n  ret",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التجميع ليس أسرع تلقائيًا",
            en: "Note: assembly is not automatically faster",
          },
          body: {
            ar: "المترجمات الحديثة تتفوق على معظم البشر في جدولة التعليمات؛ قيمة التجميع الفهم والتشخيص.",
            en: "Modern compilers beat most humans at instruction scheduling; assembly's value is understanding and diagnosis.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حفظ ra",
          en: "Pitfall: forgetting to save ra",
        },
        body: {
          ar: "استدعاء متداخل بلا حفظ يضيّع عنوان العودة.",
          en: "A nested call without saving loses the return address.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفرع بلا تحديث عدّاد",
          en: "Pitfall: branch without counter update",
        },
        body: {
          ar: "حلقة لا نهائية كلاسيكية في التجميع.",
          en: "The classic infinite loop in assembly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط عنوان وقيمة",
          en: "Pitfall: confusing address and value",
        },
        body: {
          ar: "ld تحمل من العنوان؛ الخلط يقرأ ذاكرة خاطئة.",
          en: "ld loads from the address; confusion reads wrong memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مضروب بالتجميع محاكاة",
          en: "Exercise 1: factorial by assembly simulation",
        },
        prompt: {
          ar: "حاكِ حلقة تجميع تحسب مضروب 5 بسجلات وعدّاد وتفرع.",
          en: "Simulate an assembly loop computing factorial 5 with registers, counter, and branch.",
        },
        requirements: {
          ar: ["مجموع ضرب يبدأ 1.", "اطبع كل دورة."],
          en: ["Product starts at 1.", "Print each iteration."],
        },
        solution: {
          language: "python",
          code: "acc, n = 1, 5\nwhile n > 1:\n    acc *= n\n    n -= 1\n    print(acc, n)\nprint('5! =', acc)",
          explanation: {
            ar: "منطق الحلقة نفسه الذي تكتبه بالتجميع.",
            en: "The same loop logic you would write in assembly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أكبر عنصر",
          en: "Exercise 2: maximum element",
        },
        prompt: {
          ar: "اكتب محاكاة سجلات تجد أكبر عنصر في قائمة بتفرع شرطي.",
          en: "Write a register simulation finding the maximum with a conditional branch.",
        },
        requirements: {
          ar: ["سجل أكبر وسجل مؤشر.", "تحديث فقط عند تجاوز."],
          en: [
            "Max register and index register.",
            "Update only when exceeded.",
          ],
        },
        solution: {
          language: "python",
          code: "data = [4, 9, 2, 7]\nbest = data[0]\nfor x in data[1:]:\n    if x > best: best = x\nprint(best)",
          explanation: {
            ar: "مقارنة وتفرع متجاوز لكل عنصر.",
            en: "Compare and skip-branch per element.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل سطر تجميع تعليمة واحدة بمعاملات صريحة.",
      "الحلقة عدّاد وتفرع راجع، والشرط مقارنة وتجاوز.",
      "الدوال معاملات بسجلات وعودة بمكدس وra.",
      "قراءة تجميع المترجم مهارة أداء وأمن أساسية.",
    ],
    takeawaysEn: [
      "Each assembly line is one instruction with explicit operands.",
      "A loop is counter plus backward branch; a condition is compare plus skip.",
      "Functions: register arguments, stack and ra for return.",
      "Reading compiler assembly is a core performance and security skill.",
    ],
    glossary: [
      {
        term: "Assembly",
        termAr: "لغة التجميع",
        definition: {
          ar: "أسماء مقروءة لتعليمات ISA.",
          en: "Readable names for ISA instructions.",
        },
      },
      {
        term: "Stack",
        termAr: "مكدس",
        definition: {
          ar: "ذاكرة استدعاءات تنمو وتتقلص بإطار لكل دالة.",
          en: "Call memory growing and shrinking with a frame per function.",
        },
      },
      {
        term: "Return Address",
        termAr: "عنوان العودة",
        definition: {
          ar: "مكان استئناف المستدعي بعد الدالة.",
          en: "Where the caller resumes after the function.",
        },
      },
      {
        term: "Inlining",
        termAr: "تضمين",
        definition: {
          ar: "استبدال استدعاء بجسم الدالة في مكانه.",
          en: "Replacing a call with the function body in place.",
        },
      },
      {
        term: "Branch",
        termAr: "تفرع",
        definition: {
          ar: "قفز مشروط يغير عداد البرنامج.",
          en: "Conditional jump changing the program counter.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "asm = ['li a0, 7', 'li a1, 5', 'add a0, a0, a1']\nregs = {}\nfor line in asm:\n    parts = line.replace(',', ' ').split()\n    if parts[0] == 'li': regs[parts[1]] = int(parts[2])\n    if parts[0] == 'add': regs[parts[1]] = regs[parts[2]] + regs[parts[3]]\nprint(regs)",
    quiz: [
      {
        questionAr: "تعليمة jal تفعل؟",
        questionEn: "jal does what?",
        optionsAr: [
          "تحمل من الذاكرة",
          "تقفز وتحفظ عنوان العودة في ra",
          "تجمع سجلين",
          "توقف المعالج",
        ],
        optionsEn: [
          "Loads from memory",
          "Jumps and saves return address in ra",
          "Adds registers",
          "Halts the processor",
        ],
        answer: 1,
        explanationAr: "به تُستدعى الدوال.",
        explanationEn: "Functions are called with it.",
      },
      {
        questionAr: "معاملات الدالة الأولى تسكن؟",
        questionEn: "First function arguments live in?",
        optionsAr: ["القرص", "الشاشة", "سجلات a0 إلى a7", "سجل الصفر"],
        optionsEn: ["Disk", "Screen", "Registers a0 to a7", "Zero register"],
        answer: 2,
        explanationAr: "اتفاق استدعاء RISC-V.",
        explanationEn: "The RISC-V calling convention.",
      },
      {
        questionAr: "حلقة تجميع تتكون أساسًا من؟",
        questionEn: "An assembly loop mainly consists of?",
        optionsAr: ["مكدس فقط", "تحميل فقط", "لا شيء", "عدّاد وتفرع راجع مشروط"],
        optionsEn: [
          "Stack only",
          "Load only",
          "Nothing",
          "Counter and conditional backward branch",
        ],
        answer: 3,
        explanationAr: "التفرع يعيد PC لبداية الحلقة حتى ينتهي العدّاد.",
        explanationEn: "Branch resets PC to loop start until the counter ends.",
      },
      {
        questionAr: "خطر تجاوز مخزن المكدس؟",
        questionEn: "Stack buffer overflow danger?",
        optionsAr: [
          "الكتابة فوق عنوان العودة وخطف التنفيذ",
          "بطء الشاشة",
          "امتلاء القرص",
          "حرارة المعالج",
        ],
        optionsEn: [
          "Overwriting the return address and hijacking execution",
          "Slow screen",
          "Full disk",
          "Hot processor",
        ],
        answer: 0,
        explanationAr: "لذا كناري المكدس وبت عدم التنفيذ.",
        explanationEn: "Hence stack canaries and no-execute bits.",
      },
    ],
  },
  {
    slug: "datapath-control-unit",
    titleAr: "مسار البيانات ووحدة التحكم (Datapath & Control Unit)",
    titleEn: "Datapath and Control Unit",
    summaryAr:
      "كيف تتحول التعليمة إلى إشارات كهربائية؟ مسار بيانات من سجلات وALU ومضاعفات وذاكرة، ووحدة تحكم تولّد إشاراته من كود العملية. ستصمم تحكم تعليمات كاملة جدولًا.",
    summaryEn:
      "How does an instruction become electrical signals? A datapath of registers, ALU, multiplexers, and memory, with a control unit generating its signals from the opcode. You will design full instruction control as a table.",
    duration: "95 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: ["التجميع والسجلات وALU من الدروس السابقة."],
    prerequisitesEn: ["Assembly, registers, and ALU from previous lessons."],
    objectivesAr: [
      "رسم مسار بيانات دورة واحدة كاملًا.",
      "توليد إشارات تحكم لكل نوع تعليمة.",
      "التمييز بين تحكم سلكي ودقيق البرمجة.",
      "حساب زمن دورة مسار البيانات الأطول.",
      "شرح لماذا الدورة الواحدة بطيئة التردد.",
    ],
    objectivesEn: [
      "Draw a complete single-cycle datapath.",
      "Generate control signals per instruction type.",
      "Distinguish hardwired from microprogrammed control.",
      "Compute the longest datapath cycle time.",
      "Explain why single-cycle limits frequency.",
    ],
    explanationAr: [
      "مسار البيانات (Datapath) الطرق التي تسلكها البيانات: PC وذاكرة تعليمات وملف سجلات وALU وذاكرة بيانات ومضاعفات اختيار. وحدة التحكم (Control Unit) تقرأ كود العملية وتولّد إشارات: اكتب سجلًا؟ اقرأ ذاكرة؟ أي عملية ALU؟ أي مصدر للنتيجة؟",
      "في تصميم الدورة الواحدة تنفذ كل تعليمة في دورة ساعة واحدة، فتُفرض الدورة بأطول تعليمة (تحميل من الذاكرة) وتضيع سرعة البسيطة. متعدد الدورات يقسم العمل مراحل، وخط الأنابيب يشغّل مراحل تعليمات مختلفة معًا وهو الدرس التالي.",
      "التحكم السلكي منطق بوابات سريع للتعليمات البسيطة، ودقيق البرمجة (Microcode) برنامج داخلي صغير للتعليمات المعقدة قابل للإصلاح بتحديث. الحديث يجمعهما بحسب الحاجة.",
    ],
    explanationEn: [
      "The datapath is the roads data travels: PC, instruction memory, register file, ALU, data memory, and selection multiplexers. The control unit reads the opcode and generates signals: write a register? read memory? which ALU operation? which result source?",
      "In single-cycle design every instruction completes in one clock cycle, so the cycle is set by the longest instruction (a memory load) and simple ones waste speed. Multi-cycle splits work into stages; pipelining overlaps stages of different instructions—the next lesson.",
      "Hardwired control is fast gate logic for simple instructions; microcode is a small internal program for complex ones, patchable by update. Modern designs combine both as needed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) جدول تحكم: لكل تعليمة إشاراتها. (2) add تكتب سجلًا ولا تقرأ ذاكرة. (3) ld تحسب عنوانًا بالجمع وتقرأ ذاكرة وتكتب سجلًا. (4) اطبع الجدول للمراجعة.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A control table: signals per instruction. (2) add writes a register, reads no memory. (3) ld computes address by addition, reads memory, writes register. (4) Print the table for review.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "control = {'add': {'alu': 'add', 'reg_write': 1, 'mem_read': 0},\n           'ld': {'alu': 'add', 'reg_write': 1, 'mem_read': 1}}\nfor op, signals in control.items():\n    print(op, signals)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "add {'alu': 'add', 'reg_write': 1, 'mem_read': 0}\nld {'alu': 'add', 'reg_write': 1, 'mem_read': 1}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "رحلة تعليمة تحميل",
          en: "Journey of a load instruction",
        },
        paragraphs: {
          ar: [
            "ld a0, 8(sp): PC يجلب التعليمة، ملف السجلات يقرأ sp، ALU تجمع الإزاحة 8، ذاكرة البيانات تقرأ العنوان، مضاعف يختار قيمة الذاكرة لا نتيجة ALU، وتُكتب في a0 عند حافة الساعة. خمس محطات في دورة واحدة تحدد زمنها.",
            "تعليمة add أقصر طريقًا لكنها تنتظر نفس الدورة في التصميم الأحادي، وهدر واضح يعالجه خط الأنابيب.",
          ],
          en: [
            "ld a0, 8(sp): PC fetches, register file reads sp, ALU adds offset 8, data memory reads the address, a mux selects the memory value over the ALU result, and it writes a0 at the clock edge. Five stations in one cycle set its time.",
            "An add instruction has a shorter path but waits the same cycle in single-cycle design—clear waste pipelining treats.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "stations = ['fetch', 'register read', 'ALU address', 'memory read', 'write-back']\nfor i, s in enumerate(stations, 1):\n    print(i, s)",
          explanation: {
            ar: "محطات تعليمة التحميل الخمس بالترتيب.",
            en: "The five load-instruction stations in order.",
          },
          expectedOutput:
            "1 fetch\n2 register read\n3 ALU address\n4 memory read\n5 write-back",
        },
      },
      {
        title: {
          ar: "جدول إشارات التحكم",
          en: "Control signal table",
        },
        paragraphs: {
          ar: [
            "لكل تعليمة بصمة إشارات: كتابة سجل، قراءة/كتابة ذاكرة، مصدر ALU الثاني (سجل أم فوري)، عملية ALU، مصدر النتيجة، تفرع. تصميم الجدول كاملًا بلا تعارض هو قلب تصميم المعالج، وخطأ إشارة واحدة يفسد تعليمة كاملة.",
            "التحقق يختبر كل تعليمة بمعاملات حدية ويقارن بسلوك مرجعي، وهو ما تفعله فرق التحقق بملايين الاختبارات قبل التصنيع.",
          ],
          en: [
            "Each instruction has a signal fingerprint: register write, memory read/write, ALU second source (register or immediate), ALU operation, result source, branch. Designing the full table without conflicts is the heart of processor design; one wrong signal breaks a whole instruction.",
            "Verification tests every instruction with boundary operands against a reference model—what verification teams do with millions of tests before manufacturing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "table = {\n 'add': (1, 0, 0, 'add'),\n 'ld': (1, 1, 0, 'add'),\n 'sd': (0, 0, 1, 'add'),\n 'beq': (0, 0, 0, 'sub'),\n}\nfor op, sig in table.items():\n    print(op, 'regW memR memW alu =', sig)",
          explanation: {
            ar: "بصمات إشارات أربع تعليمات أساسية.",
            en: "Signal fingerprints of four core instructions.",
          },
          expectedOutput:
            "add regW memR memW alu = (1, 0, 0, 'add')\nld regW memR memW alu = (1, 1, 0, 'add')\nsd regW memR memW alu = (0, 0, 1, 'add')\nbeq regW memR memW alu = (0, 0, 0, 'sub')",
        },
        table: {
          title: {
            ar: "قرار: أي أسلوب تحكم؟",
            en: "Decision: which control style?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تعليمات بسيطة سريعة",
                "سلكي",
                "بوابات مباشرة بلا خطوات",
              ],
              cellsEn: [
                "Simple fast instructions",
                "Hardwired",
                "Direct gates, no steps",
              ],
            },
            {
              cellsAr: [
                "تعليمات معقدة نادرة",
                "دقيق البرمجة",
                "مرونة وإصلاح بتحديث",
              ],
              cellsEn: [
                "Complex rare instructions",
                "Microcode",
                "Flexibility and patchability",
              ],
            },
            {
              cellsAr: ["أداء أقصى", "خط أنابيب سلكي", "مراحل متداخلة سريعة"],
              cellsEn: [
                "Maximum performance",
                "Pipelined hardwired",
                "Fast overlapped stages",
              ],
            },
            {
              cellsAr: [
                "تعليم وتصميم أولي",
                "جدول تحكم صريح",
                "وضوح قبل التحسين",
              ],
              cellsEn: [
                "Teaching and first design",
                "Explicit control table",
                "Clarity before optimization",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "زمن الدورة والمسار الحرج",
          en: "Cycle time and critical path",
        },
        paragraphs: {
          ar: [
            "زمن دورة الأحادي مجموع تأخرات أطول تعليمة: جلب وقراءة سجل وALU وذاكرة وكتابة. تقصيره بذاكرة أسرع أو تقسيم مراحل. متعدد الدورات يعيد استخدام العتاد بمراحل أقصر دورة لكن دورات أكثر لكل تعليمة.",
            "المقايضة بين زمن الدورة وعدد الدورات لكل تعليمة هي معادلة الأداء القادمة: لا يكفي تردد عالٍ ولا دورات قليلة وحدهما.",
          ],
          en: [
            "Single-cycle time sums the longest instruction's delays: fetch, register read, ALU, memory, write. Shorten it with faster memory or stage splitting. Multi-cycle reuses hardware with shorter cycles but more cycles per instruction.",
            "The trade-off between cycle time and cycles per instruction is the coming performance equation: neither high frequency nor few cycles alone suffices.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "delays = {'fetch': 200, 'reg': 100, 'alu': 200, 'mem': 200, 'write': 100}\ntotal = sum(delays.values())\nprint(total, 'ps ->', round(1000 / total, 2), 'GHz')",
          explanation: {
            ar: "مجموع تأخرات المسار الحرج يفرض أقصى تردد.",
            en: "Critical-path delay sum sets maximum frequency.",
          },
          expectedOutput: "800 ps -> 1.25 GHz",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وحدة التحكم مترجم كهربائي",
            en: "Note: the control unit is an electrical translator",
          },
          body: {
            ar: "تحول بتات التعليمة إلى إشارات تفتح المسارات الصحيحة في التوقيت الصحيح.",
            en: "It turns instruction bits into signals opening the right paths at the right time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إشارة كتابة مفتوحة دائمًا",
          en: "Pitfall: write signal always on",
        },
        body: {
          ar: "كتابة سجل غير مقصودة تفسد قيمًا حية.",
          en: "Unintended register writes corrupt live values.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دورة بأقصر تعليمة",
          en: "Pitfall: cycle set by shortest instruction",
        },
        body: {
          ar: "الأحادي يفرضه الأطول وإلا فشلت التحميلات.",
          en: "Single-cycle is set by the longest or loads fail.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصدر نتيجة خاطئ",
          en: "Pitfall: wrong result source",
        },
        body: {
          ar: "مضاعف يختار ALU بدل الذاكرة يعطي عنوانًا لا قيمة.",
          en: "A mux choosing ALU over memory yields address, not value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جدول تحكم موسع",
          en: "Exercise 1: extended control table",
        },
        prompt: {
          ar: "أضف تعليمتي sub وjal إلى جدول الإشارات وبرر كل إشارة.",
          en: "Add sub and jal to the signal table and justify each signal.",
        },
        requirements: {
          ar: ["ست تعليمات كاملة.", "تعليق يبرر كل صف."],
          en: ["Six complete instructions.", "A comment justifying each row."],
        },
        solution: {
          language: "python",
          code: "table = {'add': (1,0,0), 'sub': (1,0,0), 'ld': (1,1,0), 'sd': (0,0,1), 'beq': (0,0,0), 'jal': (1,0,0)}\nfor op, s in table.items(): print(op, s)",
          explanation: {
            ar: "jal تكتب عنوان العودة في سجل فتفعّل كتابة السجل.",
            en: "jal writes the return address to a register, enabling register write.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مسار حرج",
          en: "Exercise 2: critical path",
        },
        prompt: {
          ar: "احسب زمن دورة إن تسارعت الذاكرة 50 بيكوثانية وإن أضيفت مرحلة تقسيم.",
          en: "Compute cycle time if memory speeds by 50ps and if a stage split is added.",
        },
        requirements: {
          ar: ["قارن الترددين.", "اذكر كلفة التقسيم."],
          en: ["Compare frequencies.", "State the split's cost."],
        },
        solution: {
          language: "python",
          code: "base = 800\nprint(round(1000/base,2), round(1000/(base-50),2), 'GHz')",
          explanation: {
            ar: "تسريع محطة واحدة يرفع التردد بقدر حصتها من المسار.",
            en: "Speeding one station raises frequency by its share of the path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مسار البيانات طرق ووحدة التحكم إشاراتها.",
      "لكل تعليمة بصمة إشارات بلا تعارض.",
      "الأحادي تفرضه أطول تعليمة فيضيع سرعة.",
      "التقسيم مراحل يمهّد لخط الأنابيب.",
    ],
    takeawaysEn: [
      "Datapath is roads; control unit is its signals.",
      "Each instruction has a conflict-free signal fingerprint.",
      "Single-cycle is set by the longest instruction, wasting speed.",
      "Stage splitting prepares pipelining.",
    ],
    glossary: [
      {
        term: "Datapath",
        termAr: "مسار البيانات",
        definition: {
          ar: "مكونات وطرق انتقال البيانات في المعالج.",
          en: "Components and routes data travels in the processor.",
        },
      },
      {
        term: "Control Unit",
        termAr: "وحدة التحكم",
        definition: {
          ar: "تولّد إشارات التحكم من التعليمة.",
          en: "Generates control signals from the instruction.",
        },
      },
      {
        term: "Microcode",
        termAr: "شيفرة دقيقة",
        definition: {
          ar: "برنامج داخلي لتنفيذ تعليمات معقدة.",
          en: "Internal program executing complex instructions.",
        },
      },
      {
        term: "Critical Path",
        termAr: "مسار حرج",
        definition: {
          ar: "أطول تأخر يفرض زمن الدورة.",
          en: "Longest delay setting cycle time.",
        },
      },
      {
        term: "Single-Cycle",
        termAr: "دورة واحدة",
        definition: {
          ar: "تعليمة كاملة في دورة ساعة واحدة.",
          en: "Whole instruction in one clock cycle.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "control = {'add': {'alu': 'add', 'reg_write': 1, 'mem_read': 0},\n           'ld': {'alu': 'add', 'reg_write': 1, 'mem_read': 1}}\nfor op, signals in control.items():\n    print(op, signals)",
    quiz: [
      {
        questionAr: "وحدة التحكم تقرأ ماذا لتولّد إشاراتها؟",
        questionEn: "The control unit reads what to generate signals?",
        optionsAr: ["الشاشة", "القرص", "كود عملية التعليمة", "درجة الحرارة"],
        optionsEn: ["Screen", "Disk", "The instruction opcode", "Temperature"],
        answer: 2,
        explanationAr: "بتات العملية تحدد بصمة الإشارات.",
        explanationEn: "Opcode bits determine the signal fingerprint.",
      },
      {
        questionAr: "لماذا الأحادي بطيء التردد؟",
        questionEn: "Why is single-cycle slow-clocked?",
        optionsAr: [
          "لأنه بلا ساعة",
          "لأنه بلا سجلات",
          "لأنه يستخدم ذاكرة فقط",
          "لأن الدورة بأطول تعليمة كالتحميل",
        ],
        optionsEn: [
          "It has no clock",
          "It has no registers",
          "It uses memory only",
          "Because the cycle fits the longest instruction like load",
        ],
        answer: 3,
        explanationAr: "البسيطة تنتظر زمن المعقدة.",
        explanationEn: "Simple ones wait the complex one's time.",
      },
      {
        questionAr: "مضاعف مصدر النتيجة يختار بين؟",
        questionEn: "Result-source mux chooses between?",
        optionsAr: ["نتيجة ALU وقيمة الذاكرة", "شاشتين", "ساعتين", "قرصين"],
        optionsEn: [
          "ALU result and memory value",
          "Two screens",
          "Two clocks",
          "Two disks",
        ],
        answer: 0,
        explanationAr: "add تأخذ ALU وld تأخذ الذاكرة.",
        explanationEn: "add takes ALU; ld takes memory.",
      },
      {
        questionAr: "ميزة دقيق البرمجة؟",
        questionEn: "Microcode advantage?",
        optionsAr: [
          "سرعة بوابات قصوى",
          "مرونة تعليمات معقدة وقابلية إصلاح",
          "إلغاء الذاكرة",
          "إلغاء الساعة",
        ],
        optionsEn: [
          "Maximum gate speed",
          "Complex-instruction flexibility and patchability",
          "Eliminating memory",
          "Eliminating the clock",
        ],
        answer: 1,
        explanationAr: "يُحدَّث دون إعادة تصنيع.",
        explanationEn: "Updated without remanufacturing.",
      },
    ],
  },
];
