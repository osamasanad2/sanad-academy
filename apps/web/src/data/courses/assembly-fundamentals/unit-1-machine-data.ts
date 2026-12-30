import type { CourseLesson } from "@/data/course-types";

export const assemblyUnit1Lessons: CourseLesson[] = [
  {
    slug: "assembly-from-zero-fetch-decode-execute",
    titleAr:
      "لغة التجميع (Assembly) من الصفر: كيف ينفذ المعالج تعليمة وأول نجاح بجمع سجلين",
    titleEn:
      "Assembly from zero: how the CPU executes an instruction and a first register-add success",
    summaryAr:
      "مدخل فهم آلة: دورة جلب وفك وتنفيذ، وسجل RIP، وأول دالة تجميع تجمع رقمين وتعيد 42.",
    summaryEn:
      "A machine-understanding entry: fetch-decode-execute, the RIP register, and a first assembly function adding two numbers to return 42.",
    duration: "75 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: [
      "لا خلفية تجميع سابقة؛ يكفي أن تعرف أن البرنامج تعليمات تنفذ بالترتيب.",
      "موضع الكورس: علوم الحاسوب، بعد معمارية الحاسوب وقبل المترجمات والأمن؛ يخدم C والهندسة العكسية الدفاعية.",
    ],
    prerequisitesEn: [
      "No prior assembly; knowing a program is instructions executed in order is enough.",
      "Placement: computer science, after computer architecture and before compilers and security; it serves C and defensive reverse engineering.",
    ],
    objectivesAr: [
      "شرح دورة جلب وفك وتنفيذ ودور RIP.",
      "التمييز بين لغة تجميع وشيفرة آلة ومجمّع ورابط.",
      "قراءة سطر objdump: عنوان وبايتات وتعليمة.",
      "كتابة دالة add2 وتجميعها مع C وتشغيلها.",
    ],
    objectivesEn: [
      "Explain fetch-decode-execute and RIP's role.",
      "Distinguish assembly, machine code, assembler, and linker.",
      "Read an objdump line: address, bytes, instruction.",
      "Write add2, assemble it with C, and run it.",
    ],
    explanationAr: [
      "المعالج لا يفهم C ولا Python؛ يفهم شيفرة آلة (Machine Code): بايتات مرمزة في الذاكرة. لغة التجميع (Assembly) كتابة بشرية مقروءة لتلك البايتات، والمجمّع (Assembler) يترجمها إليها تقريبًا تعليمة بتعليمة.",
      "دورة التنفيذ: يجلب المعالج التعليمة من العنوان في سجل RIP (مؤشر التعليمة)، ويفك ترميزها ليعرف العملية والمعاملات، ثم ينفذها ويتقدم RIP إلى التعليمة التالية ما لم تقفز تعليمة قفز به إلى مكان آخر.",
      "السجلات (Registers) ذاكرة صغيرة فائقة السرعة داخل المعالج نفسه. في x86-64 سجلات عامة 64 بت مثل rax وrdi وrsi. اتفاقية الاستدعاء في لينكس: أول وسيطين في rdi وrsi والقيمة المرجعة في rax، وسنفصلها لاحقًا.",
      "أول نجاح: دالة add2 تستقبل 40 و2 في rdi وrsi، وتحسب مجموعهما في rax بـlea، ثم ret تعيد التحكم. برنامج C صغير يناديها ويطبع 42. جرّبناها فعليًا بـgcc على x86-64.",
    ],
    explanationEn: [
      "The CPU understands neither C nor Python; it understands machine code: encoded bytes in memory. Assembly is the human-readable spelling of those bytes, and an assembler translates it almost instruction by instruction.",
      "Execution cycle: the CPU fetches the instruction at the address in RIP (instruction pointer), decodes operation and operands, executes it, and advances RIP to the next instruction unless a jump redirects it.",
      "Registers are tiny ultra-fast storage inside the CPU itself. x86-64 has 64-bit general registers such as rax, rdi, rsi. The Linux calling convention puts the first two arguments in rdi and rsi and the return value in rax; details come later.",
      "First success: add2 receives 40 and 2 in rdi and rsi, computes their sum into rax with lea, then ret returns control. A small C program calls it and prints 42. We actually assembled and ran this with gcc on x86-64.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "دالة تجميع من تعليمتين يناديها برنامج C.",
            "شرح الأسطر: (1) global يجعل add2 مرئية للرابط. (2) وسم add2 عنوان بداية الدالة. (3) lea تحسب rdi+rsi وتضع الناتج في rax دون لمس الذاكرة. (4) ret تعود إلى المنادي. (5) في C إعلان الدالة ثم طباعة ناتج add2(40,2).",
          ],
          en: [
            "A two-instruction assembly function called from C.",
            "Line by line: (1) global makes add2 visible to the linker. (2) The add2 label is the function start address. (3) lea computes rdi+rsi into rax without touching memory. (4) ret returns to the caller. (5) In C, declare the function and print add2(40,2).",
          ],
        },
        code: {
          language: "asm",
          snippet:
            '    .global add2\n    .text\nadd2:\n    lea (%rdi,%rsi), %rax\n    ret\n\n/* main.c */\n#include <stdio.h>\nlong add2(long, long);\nint main(void) { printf("%ld\\n", add2(40, 2)); return 0; }\n/* gcc -o addtest main.c add.s && ./addtest */',
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "42",
        },
      },
      {
        title: {
          ar: "ماذا رأى المعالج فعلًا؟ قراءة objdump",
          en: "What did the CPU actually see? Reading objdump",
        },
        paragraphs: {
          ar: [
            "أداة objdump تفك شيفرة الآلة في الملف التنفيذي وتعرض كل تعليمة بعنوانها وبايتاتها. هذا مخرج حقيقي من برنامج hello في درس نداءات النظام لاحقًا.",
            "اقرأ السطر: العنوان 1000، ثم البايتات 48 c7 c0 01 00 00 00 (سبعة بايتات لتعليمة واحدة! طول تعليمات x86 متغير)، ثم التعليمة mov rax,0x1. وsyscall بايتتان 0f 05 فقط.",
          ],
          en: [
            "objdump disassembles the executable, showing each instruction with address and bytes. This is real output from the hello program in the later syscalls lesson.",
            "Read the line: address 1000, bytes 48 c7 c0 01 00 00 00 (seven bytes for one instruction; x86 instruction length varies), then mov rax,0x1. syscall is just two bytes 0f 05.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "0000000000001000 <_start>:\n    1000:\t48 c7 c0 01 00 00 00 \tmov    rax,0x1\n    1007:\t48 c7 c7 01 00 00 00 \tmov    rdi,0x1\n    101c:\t0f 05                \tsyscall",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput:
            "mov rax,1 at 0x1000 (7 bytes); syscall at 0x101c (2 bytes)",
        },
      },
      {
        title: {
          ar: "من المصدر إلى التنفيذ: مجمّع ورابط ومحمّل",
          en: "From source to execution: assembler, linker, loader",
        },
        paragraphs: {
          ar: [
            "المجمّع يحوّل .s إلى ملف كائن .o فيه شيفرة آلة وجدول رموز ومواضع تحتاج إصلاح عناوين (Relocations). الرابط يجمع الكائنات والمكتبات في تنفيذي ويحسم العناوين. عند التشغيل يحمّل نظام التشغيل الأقسام في ذاكرة افتراضية ويبدأ من نقطة الدخول.",
            "لهذا قد ينجح التجميع ويفشل الربط: خطأ undefined reference يعني رمزًا معلنًا بلا تعريف، لا خطأ صياغة. ميّز مرحلة الخطأ قبل إصلاحه.",
          ],
          en: [
            "The assembler turns .s into an object .o with machine code, a symbol table, and relocations needing address fixups. The linker combines objects and libraries into an executable and resolves addresses. At run time the OS loads sections into virtual memory and starts at the entry point.",
            "That is why assembling can succeed while linking fails: undefined reference means a declared symbol with no definition, not a syntax error. Identify the failing stage before fixing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcc -c add.s -o add.o        # assemble only\nnm add.o                     # symbols: T add2\ngcc -o addtest main.c add.o  # link\n./addtest",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "0000000000000000 T add2\n42",
        },
        table: {
          title: {
            ar: "مراحل البناء",
            en: "Build stages",
          },
          headers: {
            ar: ["المرحلة", "المدخل", "المخرج", "خطأ نموذجي"],
            en: ["Stage", "Input", "Output", "Typical error"],
          },
          rows: [
            {
              cellsAr: ["مجمّع", "add.s", "add.o", "صياغة تعليمة"],
              cellsEn: ["Assembler", "add.s", "add.o", "Instruction syntax"],
            },
            {
              cellsAr: [
                "رابط",
                "add.o + main.o",
                "addtest",
                "undefined reference",
              ],
              cellsEn: [
                "Linker",
                "add.o + main.o",
                "addtest",
                "undefined reference",
              ],
            },
            {
              cellsAr: [
                "محمّل نظام",
                "addtest",
                "عملية في الذاكرة",
                "صلاحية تنفيذ",
              ],
              cellsEn: [
                "OS loader",
                "addtest",
                "Process in memory",
                "Execute permission",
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
          ar: "التجميع ليست لغة واحدة عالمية",
          en: "Assembly is not one universal language",
        },
        body: {
          ar: "تجميع x86-64 لا يعمل على ARM والعكس؛ كل معمارية (ISA) لها تعليماتها وسجلاتها.",
          en: "x86-64 assembly does not run on ARM and vice versa; each ISA has its own instructions and registers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الوسم ليس متغيرًا",
          en: "A label is not a variable",
        },
        body: {
          ar: "الوسم اسم لعنوان في الذاكرة؛ قيمته عنوان لا محتوى، والوصول للمحتوى يحتاج أقواس عنونة.",
          en: "A label names an address; its value is the address, not contents; contents need addressing brackets.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: غيّر الوسيطين",
          en: "Exercise 1: change the arguments",
        },
        prompt: {
          ar: "نادِ add2(100, 23) وتوقع المخرجات قبل التشغيل.",
          en: "Change the call to add2(100, 23) and predict output before running.",
        },
        requirements: {
          ar: ["توقع مكتوب ثم تحقق بالتشغيل."],
          en: ["Written prediction, then verify by running."],
        },
        hint: {
          ar: "123 لأن 100+23.",
          en: "123 because 100+23.",
        },
        solution: {
          language: "c",
          code: 'printf("%ld\\n", add2(100, 23));',
          explanation: {
            ar: "يطبع 123.",
            en: "Prints 123.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اقرأ بايتات",
          en: "Exercise 2: read bytes",
        },
        prompt: {
          ar: "في سطر objdump أعلاه: كم بايتًا طول تعليمة mov rdi,1 وما عنوان التعليمة التالية؟",
          en: "In the objdump above, how long is mov rdi,1 and what is the next address?",
        },
        requirements: {
          ar: ["استخدم العنوانين 1007 و100e."],
          en: ["Use addresses 1007 and 100e."],
        },
        hint: {
          ar: "الفرق بين العنوانين.",
          en: "Difference of the two addresses.",
        },
        solution: {
          language: "text",
          code: "0x100e - 0x1007 = 7 bytes; next at 0x100e",
          explanation: {
            ar: "سبعة بايتات.",
            en: "Seven bytes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعالج ينفذ بايتات شيفرة آلة بدورة جلب وفك وتنفيذ يقودها RIP.",
      "التجميع كتابة مقروءة للبايتات، والمجمّع والرابط مرحلتان مختلفتان.",
      "أول دالة: وسائط في rdi/rsi وناتج في rax وret للعودة.",
    ],
    takeawaysEn: [
      "The CPU executes machine-code bytes in a fetch-decode-execute cycle driven by RIP.",
      "Assembly is readable spelling of bytes; assembler and linker are distinct stages.",
      "First function: arguments in rdi/rsi, result in rax, ret to return.",
    ],
    glossary: [
      {
        term: "ISA",
        termAr: "معمارية مجموعة التعليمات",
        definition: {
          ar: "عقد التعليمات والسجلات الذي يراه البرنامج.",
          en: "The instruction/register contract software sees.",
        },
      },
      {
        term: "Register",
        termAr: "سجل",
        definition: {
          ar: "ذاكرة صغيرة سريعة داخل المعالج.",
          en: "Tiny fast storage inside the CPU.",
        },
      },
      {
        term: "Assembler",
        termAr: "مجمّع",
        definition: {
          ar: "يحوّل التجميع إلى ملف كائن بشيفرة آلة.",
          en: "Turns assembly into an object file with machine code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — first assembly success (gcc, x86-64)\n# add.s:  lea (%rdi,%rsi), %rax / ret\n# main.c: printf("%ld\\n", add2(40, 2));\n# gcc -o addtest main.c add.s && ./addtest  ->  42',
    quiz: [
      {
        questionAr: "من أين يجلب المعالج التعليمة التالية عادة؟",
        questionEn: "Where does the CPU fetch the next instruction from?",
        optionsAr: [
          "من عنوان في RIP",
          "من قمة المكدس دائمًا",
          "من أول الذاكرة",
          "من سجل rax",
        ],
        optionsEn: [
          "Address in RIP",
          "Always stack top",
          "Start of memory",
          "Register rax",
        ],
        answer: 0,
        explanationAr: "RIP مؤشر التعليمة.",
        explanationEn: "RIP is the instruction pointer.",
      },
      {
        questionAr: "خطأ undefined reference يحدث في أي مرحلة؟",
        questionEn: "undefined reference occurs at which stage?",
        optionsAr: ["التجميع", "الربط", "التحميل", "الطباعة"],
        optionsEn: ["Assembling", "Linking", "Loading", "Printing"],
        answer: 1,
        explanationAr: "رمز معلن بلا تعريف يحسمه الرابط.",
        explanationEn: "Declared symbol without definition is a linker issue.",
      },
      {
        questionAr: "في add2 أين وجدت الدالة الوسيط الأول؟",
        questionEn: "In add2, where was the first argument?",
        optionsAr: ["rip", "rax", "rdi", "rsp"],
        optionsEn: ["rip", "rax", "rdi", "rsp"],
        answer: 2,
        explanationAr: "اتفاقية System V: الأول rdi.",
        explanationEn: "System V: first in rdi.",
      },
      {
        questionAr: "تعليمة من 7 بايتات وأخرى من بايتين في x86 تعني؟",
        questionEn: "A 7-byte and a 2-byte x86 instruction mean?",
        optionsAr: [
          "ذاكرة تالفة",
          "وضع 16 بت",
          "خطأ في objdump",
          "طول تعليمات x86 متغير",
        ],
        optionsEn: [
          "Corrupt memory",
          "16-bit mode",
          "objdump error",
          "x86 instruction length varies",
        ],
        answer: 3,
        explanationAr: "x86 متغير الطول بخلاف ARM64 الثابت.",
        explanationEn: "x86 is variable-length, unlike fixed ARM64.",
      },
    ],
  },
  {
    slug: "data-representation-bits-hex-twos-complement",
    titleAr:
      "تمثيل البيانات: بتات وست عشري ومتمم ثنائي وترتيب بايتات وتوسيع إشارة",
    titleEn:
      "Data representation: bits, hex, two's complement, endianness, and sign extension",
    summaryAr:
      "كل قيمة بايتات: قراءة hex، وسالب بمتمم ثنائي، وlittle-endian، وmovzx مقابل movsx.",
    summaryEn:
      "Every value is bytes: reading hex, negatives in two's complement, little-endian order, movzx versus movsx.",
    duration: "70 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: [
      "الدرس الأول: سجلات وتعليمات.",
      "حساب ثنائي أساسي يكفي؛ نبنيه هنا.",
    ],
    prerequisitesEn: [
      "Lesson 1: registers and instructions.",
      "Basic binary arithmetic suffices; we build it here.",
    ],
    objectivesAr: [
      "تحويل بين ثنائي وست عشري وعشري بسرعة.",
      "تمثيل السالب بمتمم ثنائي وفهم التجاوز.",
      "شرح little-endian عند قراءة الذاكرة.",
      "اختيار movzx أو movsx حسب الإشارة.",
    ],
    objectivesEn: [
      "Convert binary, hex, decimal quickly.",
      "Represent negatives in two's complement and understand overflow.",
      "Explain little-endian when reading memory.",
      "Choose movzx or movsx by signedness.",
    ],
    explanationAr: [
      "البت 0 أو 1، والبايت 8 بتات (256 قيمة)، والكلمة في x86-64: word=2 وdword=4 وqword=8 بايتات. الست عشري يختصر كل 4 بتات في رقم واحد: 0xF=1111، فبايت كامل رقمان ست عشريان.",
      "الأعداد السالبة بمتمم ثنائي (Two's Complement): اقلب البتات وزد 1. في 8 بتات: ‎-1 = 0xFF و-128 = 0x80 وأكبر موجب 127=0x7F. جمع 100+100 في بايت يعطي 200=0xC8 وهو ‎-56 موقعًا: تجاوز (Overflow) لأن الناتج خرج عن مدى الموقع.",
      "x86-64 وARM64 عادة little-endian: البايت الأقل أهمية في العنوان الأصغر. القيمة 0x11223344 في الذاكرة بايتاتها 44 33 22 11. قراءة تفريغ ذاكرة دون معرفة الترتيب تقلب المعنى.",
      "توسيع قيمة صغيرة إلى سجل أكبر: movzx يملأ بالأصفار (لغير الموقع) وmovsx يكرر بت الإشارة (للموقع). بايت 0xFF: بـmovzx يصبح 255 وبـmovsx يصبح ‎-1 في 64 بت. الخطأ هنا مصدر أخطاء حقيقية في C عند خلط char الموقع وغير الموقع.",
    ],
    explanationEn: [
      "A bit is 0 or 1, a byte 8 bits (256 values); x86-64 sizes: word=2, dword=4, qword=8 bytes. Hex compresses each 4 bits into one digit: 0xF=1111, so a byte is two hex digits.",
      "Negatives use two's complement: invert bits and add 1. In 8 bits: -1=0xFF, -128=0x80, largest positive 127=0x7F. Adding 100+100 in a byte gives 200=0xC8, which is -56 signed: overflow beyond the signed range.",
      "x86-64 and usually ARM64 are little-endian: least significant byte at the lowest address. Value 0x11223344 lies in memory as bytes 44 33 22 11. Reading a memory dump without byte order inverts meaning.",
      "Widening a small value: movzx zero-fills (unsigned), movsx replicates the sign bit (signed). Byte 0xFF becomes 255 with movzx and -1 with movsx in 64 bits. Getting this wrong causes real C bugs mixing signed and unsigned char.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "بايت واحد بثلاث قراءات.",
            "شرح: (1) 0xC8 ثنائيًا 11001000. (2) غير موقع: 200. (3) موقع بمتمم ثنائي: 200-256 = ‎-56. (4) حرف ASCII: ‏0x41 = 'A'.",
          ],
          en: [
            "One byte, three readings.",
            "Explanation: (1) 0xC8 is binary 11001000. (2) Unsigned: 200. (3) Signed two's complement: 200-256=-56. (4) ASCII: 0x41='A'.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "b = 0xC8\nprint(b, bin(b))\nprint(b - 256)          # signed 8-bit reading\nprint(chr(0x41), hex(255))",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "200 0b11001000\n-56\nA 0xff",
        },
      },
      {
        title: {
          ar: "ترتيب البايتات في الذاكرة",
          en: "Byte order in memory",
        },
        paragraphs: {
          ar: [
            "خزّن 0x11223344 في أربعة بايتات واقرأها بايتًا بايتًا: ترى 44 أولًا. لهذا تبدو عناوين وسلاسل في تفريغ الذاكرة مقلوبة لمن يتوقع ترتيب الكتابة البشري.",
            'النصوص لا تتأثر: بايتات "Hi" هي 48 69 بترتيب القراءة، لأن كل حرف بايت مستقل لا أجزاء عدد واحد.',
          ],
          en: [
            "Store 0x11223344 in four bytes and read byte by byte: 44 comes first. That is why addresses and strings in dumps look reversed to anyone expecting human writing order.",
            'Text is unaffected: bytes of "Hi" are 48 69 in reading order, since each character is an independent byte, not parts of one number.',
          ],
        },
        code: {
          language: "python",
          snippet:
            "import struct\nprint(struct.pack('<I', 0x11223344).hex(' '))  # little-endian\nprint(struct.pack('>I', 0x11223344).hex(' '))  # big-endian",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "44 33 22 11\n11 22 33 44",
        },
      },
      {
        title: {
          ar: "movzx وmovsx عمليًا",
          en: "movzx and movsx in practice",
        },
        paragraphs: {
          ar: [
            "حمّل بايتًا موقعًا وغير موقع بالتعليمة الصحيحة. القاعدة: نوع المصدر في لغة عالية المستوى يقرر التعليمة؛ المترجم يختار، وقارئ التجميع يستنتج النوع من اختياره.",
          ],
          en: [
            "Load a signed and unsigned byte with the right instruction. Rule: the source type in the high-level language decides; the compiler chooses, and an assembly reader infers the type from that choice.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "movzx eax, byte ptr [rdi]   ; unsigned char -> 0..255\nmovsx rax, byte ptr [rsi]   ; signed char   -> -128..127\n; byte 0xFF: first gives 255, second gives -1",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "0xFF -> movzx: 255 | movsx: -1",
        },
        table: {
          title: {
            ar: "أحجام x86-64",
            en: "x86-64 sizes",
          },
          headers: {
            ar: ["الاسم", "بايتات", "بتات", "مثال"],
            en: ["Name", "Bytes", "Bits", "Example"],
          },
          rows: [
            {
              cellsAr: ["byte", "1", "8", "char"],
              cellsEn: ["byte", "1", "8", "char"],
            },
            {
              cellsAr: ["word", "2", "16", "short"],
              cellsEn: ["word", "2", "16", "short"],
            },
            {
              cellsAr: ["dword", "4", "32", "int"],
              cellsEn: ["dword", "4", "32", "int"],
            },
            {
              cellsAr: ["qword", "8", "64", "long / pointer"],
              cellsEn: ["qword", "8", "64", "long / pointer"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "‎-1 ليست 0x81",
          en: "-1 is not 0x81",
        },
        body: {
          ar: "تمثيل الإشارة والمقدار ليس ما يستخدمه المعالج؛ متمم ثنائي يجعل ‎-1 كلها واحدات في أي عرض.",
          en: "Sign-magnitude is not what the CPU uses; two's complement makes -1 all ones at any width.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاوز الموقع وغير الموقع مختلفان",
          en: "Signed and unsigned overflow differ",
        },
        body: {
          ar: "255+1 في بايت غير موقع يلف إلى 0 (حمل)، و127+1 موقعًا يفيض إلى ‎-128؛ علما CF وOF يفرقان.",
          en: "255+1 wraps to 0 unsigned (carry); 127+1 overflows to -128 signed; CF and OF distinguish.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حول",
          en: "Exercise 1: convert",
        },
        prompt: {
          ar: "ما قيمة 0x2A عشريًا وثنائيًا؟",
          en: "What is 0x2A in decimal and binary?",
        },
        requirements: {
          ar: ["2A = 2*16+10."],
          en: ["2A = 2*16+10."],
        },
        hint: {
          ar: "احسب كل رقم ست عشري 4 بتات.",
          en: "Each hex digit is 4 bits.",
        },
        solution: {
          language: "text",
          code: "0x2A = 42 = 0b00101010",
          explanation: {
            ar: "42.",
            en: "42.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر التوسيع",
          en: "Exercise 2: pick extension",
        },
        prompt: {
          ar: "بايت يمثل حرارة ‎-5 موقعًا يوسع إلى 64 بت: movzx أم movsx؟",
          en: "A byte holding signed temperature -5 widens to 64 bits: movzx or movsx?",
        },
        requirements: {
          ar: ["الإشارة يجب أن تبقى."],
          en: ["The sign must survive."],
        },
        hint: {
          ar: "موقع يعني movsx.",
          en: "Signed means movsx.",
        },
        solution: {
          language: "asm",
          code: "movsx rax, byte ptr [rdi]",
          explanation: {
            ar: "movsx يحفظ ‎-5.",
            en: "movsx preserves -5.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الست عشري لغة قراءة البايتات: رقمان لكل بايت.",
      "متمم ثنائي: ‎-1 كلها واحدات، والتجاوز خروج عن المدى.",
      "little-endian وmovzx/movsx قراران يظهران في كل تفريغ ذاكرة.",
    ],
    takeawaysEn: [
      "Hex is the byte-reading language: two digits per byte.",
      "Two's complement: -1 is all ones; overflow leaves the range.",
      "Little-endian and movzx/movsx appear in every memory dump.",
    ],
    glossary: [
      {
        term: "Two's complement",
        termAr: "متمم ثنائي",
        definition: {
          ar: "تمثيل السالب بقلب البتات وزيادة 1.",
          en: "Negatives by inverting bits and adding 1.",
        },
      },
      {
        term: "Endianness",
        termAr: "ترتيب البايتات",
        definition: {
          ar: "أي بايت من العدد يخزن أولًا.",
          en: "Which byte of a number is stored first.",
        },
      },
      {
        term: "Sign extension",
        termAr: "توسيع الإشارة",
        definition: {
          ar: "تكرار بت الإشارة عند توسيع قيمة موقعة.",
          en: "Replicating the sign bit when widening signed values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — byte readings\nb = 0xC8\nprint(b, b - 256, chr(0x41))  # 200 -56 A",
    quiz: [
      {
        questionAr: "قيمة ‎-1 في بايت واحد؟",
        questionEn: "Value of -1 in one byte?",
        optionsAr: ["0xFF", "0x01", "0x80", "0x81"],
        optionsEn: ["0xFF", "0x01", "0x80", "0x81"],
        answer: 0,
        explanationAr: "متمم ثنائي: كلها واحدات.",
        explanationEn: "Two's complement: all ones.",
      },
      {
        questionAr: "0x11223344 في ذاكرة little-endian أول بايت؟",
        questionEn: "First byte of 0x11223344 in little-endian memory?",
        optionsAr: ["0x22", "0x44", "0x33", "0x11"],
        optionsEn: ["0x22", "0x44", "0x33", "0x11"],
        answer: 1,
        explanationAr: "الأقل أهمية أولًا.",
        explanationEn: "Least significant first.",
      },
      {
        questionAr: "بايت 0xFF بـmovzx إلى eax يعطي؟",
        questionEn: "Byte 0xFF with movzx to eax gives?",
        optionsAr: ["0xFF00", "-1", "255", "0"],
        optionsEn: ["0xFF00", "-1", "255", "0"],
        answer: 2,
        explanationAr: "توسيع بالأصفار.",
        explanationEn: "Zero extension.",
      },
      {
        questionAr: "127+1 في بايت موقع؟",
        questionEn: "127+1 in a signed byte?",
        optionsAr: ["0", "خطأ تجميع", "128", "-128 فيض"],
        optionsEn: ["0", "Assembly error", "128", "-128 overflow"],
        answer: 3,
        explanationAr: "خرج عن مدى الموقع.",
        explanationEn: "Beyond signed range.",
      },
    ],
  },
  {
    slug: "x86-64-registers-and-sizes",
    titleAr: "سجلات x86-64: الأسماء والأحجام الفرعية والسجلات الخاصة",
    titleEn: "x86-64 registers: names, sub-registers, and special registers",
    summaryAr:
      "rax إلى r15 وأجزاؤها eax/ax/al، وكتابة eax تصفر الأعلى، وrsp وrbp وrip وrflags.",
    summaryEn:
      "rax to r15 and their parts eax/ax/al, writing eax zero-extends, plus rsp, rbp, rip, rflags.",
    duration: "65 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: [
      "تمثيل بيانات وأحجام بايت/كلمة.",
      "دالة add2 من الدرس الأول.",
    ],
    prerequisitesEn: ["Data representation and sizes.", "add2 from lesson 1."],
    objectivesAr: [
      "تسمية السجلات الستة عشر العامة.",
      "استخدام الأحجام الفرعية بلا أخطاء.",
      "تذكر أن كتابة 32 بت تصفر النصف الأعلى.",
      "تمييز rsp/rbp/rip/rflags عن العامة.",
    ],
    objectivesEn: [
      "Name the sixteen general registers.",
      "Use sub-register sizes safely.",
      "Remember 32-bit writes zero the upper half.",
      "Distinguish rsp/rbp/rip/rflags from general ones.",
    ],
    explanationAr: [
      "ستة عشر سجلًا عامًا 64 بت: rax rbx rcx rdx rsi rdi rbp rsp وr8 إلى r15. أسماء تاريخية: rax للمتراكم والناتج، rcx للعداد، rsi/rdi مصدر ووجهة ووسائط، rsp مؤشر المكدس، rbp مؤشر الإطار غالبًا.",
      "لكل سجل أجزاء: rax كاملًا، eax أدنى 32 بت، ax أدنى 16، al أدنى 8 (وah البايت الثاني في السجلات القديمة). كتابة eax تصفر أعلى 32 بت من rax تلقائيًا؛ كتابة ax أو al تترك الباقي كما هو. لهذا يفضل المترجم تعليمات 32 بت عند الإمكان: أقصر وتصفر مجانًا.",
      "سجلات خاصة: rip مؤشر التعليمة (لا يكتب مباشرة؛ القفز يغيره)، rflags أعلام نتيجة آخر عملية (ZF صفر، SF إشارة، CF حمل، OF فيض)، وسجلات مقاطع وتحكم لا نلمسها في برامج المستخدم.",
      "سجلات متجهية xmm/ymm/zmm (128/256/512 بت) للحساب المتوازي والفاصلة العائمة؛ نمر بها في درس الأداء. الآن يكفي معرفة وجودها وأن وسائط double تمر في xmm0 فصاعدًا.",
    ],
    explanationEn: [
      "Sixteen 64-bit general registers: rax rbx rcx rdx rsi rdi rbp rsp and r8-r15. Historical names: rax accumulator/result, rcx counter, rsi/rdi source/destination and arguments, rsp stack pointer, rbp usually frame pointer.",
      "Each has parts: rax full, eax low 32 bits, ax low 16, al low 8 (ah second byte in legacy registers). Writing eax zeroes rax's upper 32 bits automatically; writing ax or al leaves the rest. Compilers prefer 32-bit instructions when possible: shorter and free zeroing.",
      "Special registers: rip instruction pointer (not written directly; jumps change it), rflags result flags of the last operation (ZF zero, SF sign, CF carry, OF overflow), plus segment/control registers untouched by user programs.",
      "Vector registers xmm/ymm/zmm (128/256/512 bits) for parallel and floating-point math; covered in the performance lesson. For now: they exist, and double arguments pass in xmm0 onward.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أثر كتابة الأحجام الفرعية.",
            "شرح: (1) rax يصبح 0x1122334455667788. (2) كتابة eax تصفر الأعلى فيصبح rax ‏0x00000000AABBCCDD. (3) كتابة al تغير أدنى بايت فقط فيصبح ...CC00.",
          ],
          en: [
            "Effect of sub-register writes.",
            "Explanation: (1) rax becomes 0x1122334455667788. (2) Writing eax zeroes the top: rax=0x00000000AABBCCDD. (3) Writing al changes only the low byte: ...CC00.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "mov rax, 0x1122334455667788\nmov eax, 0xAABBCCDD   ; rax = 0x00000000AABBCCDD\nmov al, 0             ; rax = 0x00000000AABBCC00",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "rax ends as 0x00000000AABBCC00",
        },
      },
      {
        title: {
          ar: "لماذا xor eax,eax لتصفير سجل؟",
          en: "Why xor eax,eax to zero a register?",
        },
        paragraphs: {
          ar: [
            "تراها في كل مخرجات مترجم: xor eax,eax أقصر بايتات من mov rax,0 وتصفر السجل كاملًا بفضل قاعدة 32 بت. قراءتها كتصفير لا كعملية منطقية مهارة قراءة أساسية.",
            "كذلك test eax,eax لفحص الصفر دون تغيير القيمة، وlea للحساب دون أعلام. أنماط المترجم لغة يجب تعلم مفرداتها.",
          ],
          en: [
            "You see it in all compiler output: xor eax,eax is shorter than mov rax,0 and zeroes the whole register thanks to the 32-bit rule. Reading it as zeroing, not logic, is a core reading skill.",
            "Likewise test eax,eax checks zero without changing the value, and lea computes without flags. Compiler idioms are vocabulary to learn.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "xor eax, eax    ; rax = 0  (2 bytes)\ntest eax, eax   ; set ZF if eax == 0, value unchanged\nlea rax, [rdi+rsi] ; rax = rdi+rsi, flags untouched",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "zero, test, add-without-flags",
        },
      },
      {
        title: {
          ar: "خريطة السجلات",
          en: "Register map",
        },
        paragraphs: {
          ar: [
            "احفظ الأدوار لا الأسماء فقط: وسائط وناتج ومكدس وإطار وعداد. التفاصيل الاتفاقية في درس النداءات.",
          ],
          en: [
            "Memorise roles, not just names: arguments, result, stack, frame, counter. Convention details in the calls lesson.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "rax result | rdi,rsi,rdx,rcx,r8,r9 args 1-6\nrsp stack  | rbp frame (usually) | rip next instruction\nrbx,r12-r15 callee-saved | others caller-saved",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "16 general + rip + rflags",
        },
        table: {
          title: {
            ar: "أجزاء rax",
            en: "Parts of rax",
          },
          headers: {
            ar: ["الاسم", "بتات", "كتابتها تصفر الأعلى؟"],
            en: ["Name", "Bits", "Write zeroes upper?"],
          },
          rows: [
            { cellsAr: ["rax", "64", "—"], cellsEn: ["rax", "64", "—"] },
            { cellsAr: ["eax", "32", "نعم"], cellsEn: ["eax", "32", "Yes"] },
            { cellsAr: ["ax", "16", "لا"], cellsEn: ["ax", "16", "No"] },
            { cellsAr: ["al", "8", "لا"], cellsEn: ["al", "8", "No"] },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة al لا تصفر rax",
          en: "Writing al does not zero rax",
        },
        body: {
          ar: "تبقى البايتات العليا القديمة؛ خطأ كلاسيكي عند تحميل بايت في سجل متسخ. استخدم movzx.",
          en: "Old upper bytes remain; a classic bug loading a byte into a dirty register. Use movzx.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "rsp ليس سجلًا حرًا",
          en: "rsp is not a free register",
        },
        body: {
          ar: "العبث بـrsp يكسر المكدس والعودة؛ كل تغيير يجب أن يقابله إصلاح قبل ret.",
          en: "Tampering with rsp breaks stack and return; every change must be undone before ret.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: توقع rax",
          en: "Exercise 1: predict rax",
        },
        prompt: {
          ar: "بعد mov rax,-1 ثم mov eax,5 ما قيمة rax؟",
          en: "After mov rax,-1 then mov eax,5, what is rax?",
        },
        requirements: {
          ar: ["كتابة 32 بت تصفر الأعلى."],
          en: ["32-bit write zeroes upper."],
        },
        hint: {
          ar: "الأعلى يصبح صفرًا.",
          en: "Upper becomes zero.",
        },
        solution: {
          language: "text",
          code: "rax = 5",
          explanation: {
            ar: "5 لا ‎-1 جزئي.",
            en: "5, no partial -1.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صفر بأقصر طريقة",
          en: "Exercise 2: shortest zero",
        },
        prompt: {
          ar: "اكتب تعليمة تصفر rdx كاملًا بأسلوب المترجم.",
          en: "Zero rdx fully in compiler style.",
        },
        requirements: {
          ar: ["xor مع النفس 32 بت."],
          en: ["xor with itself, 32-bit."],
        },
        hint: {
          ar: "xor edx,edx.",
          en: "xor edx,edx.",
        },
        solution: {
          language: "asm",
          code: "xor edx, edx",
          explanation: {
            ar: "rdx = 0.",
            en: "rdx = 0.",
          },
        },
      },
    ],
    takeawaysAr: [
      "16 سجلًا عامًا بأدوار اتفاقية تحفظ.",
      "كتابة 32 بت تصفر الأعلى؛ الأصغر لا.",
      "rip وrflags خاصان: قفز وأعلام.",
    ],
    takeawaysEn: [
      "16 general registers with convention roles to memorise.",
      "32-bit writes zero the upper half; smaller do not.",
      "rip and rflags are special: jumps and flags.",
    ],
    glossary: [
      {
        term: "Sub-register",
        termAr: "سجل فرعي",
        definition: {
          ar: "جزء أصغر من سجل كـeax من rax.",
          en: "Smaller part of a register, eax of rax.",
        },
      },
      {
        term: "RFLAGS",
        termAr: "سجل الأعلام",
        definition: {
          ar: "بتات نتيجة كـZF وCF وOF.",
          en: "Result bits such as ZF, CF, OF.",
        },
      },
      {
        term: "Zero extension",
        termAr: "توسيع بالأصفار",
        definition: {
          ar: "ملء البتات العليا أصفارًا.",
          en: "Filling upper bits with zeros.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — register sizes\n# mov rax,0x1122334455667788 ; mov eax,0xAABBCCDD\n# rax = 0x00000000AABBCCDD  (32-bit write zeroes upper)",
    quiz: [
      {
        questionAr: "كتابة eax تفعل ماذا بأعلى rax؟",
        questionEn: "Writing eax does what to upper rax?",
        optionsAr: ["تصفره", "تقلبه", "تكرر الإشارة", "تتركه"],
        optionsEn: ["Zeroes it", "Inverts it", "Sign-extends", "Leaves it"],
        answer: 0,
        explanationAr: "قاعدة x86-64.",
        explanationEn: "x86-64 rule.",
      },
      {
        questionAr: "أي سجل مؤشر المكدس؟",
        questionEn: "Which is the stack pointer?",
        optionsAr: ["rip", "rsp", "rcx", "rbp"],
        optionsEn: ["rip", "rsp", "rcx", "rbp"],
        answer: 1,
        explanationAr: "rsp.",
        explanationEn: "rsp.",
      },
      {
        questionAr: "xor eax,eax في مخرجات مترجم تعني؟",
        questionEn: "xor eax,eax in compiler output means?",
        optionsAr: ["مقارنة نص", "عملية منطقية معقدة", "تصفير rax", "قفز"],
        optionsEn: ["String compare", "Complex logic", "Zero rax", "Jump"],
        answer: 2,
        explanationAr: "نمط تصفير قصير.",
        explanationEn: "Short zeroing idiom.",
      },
      {
        questionAr: "وسائط double تمر أين؟",
        questionEn: "Where do double arguments pass?",
        optionsAr: ["المكدس دائمًا", "rax", "rdi", "xmm0 فصاعدًا"],
        optionsEn: ["Always stack", "rax", "rdi", "xmm0 onward"],
        answer: 3,
        explanationAr: "سجلات متجهية للفاصلة.",
        explanationEn: "Vector registers for floating point.",
      },
    ],
  },
  {
    slug: "arm64-compared-to-x86-64",
    titleAr: "ARM64 مقارنة بـx86-64: سجلات وحمل وتخزين وتعليمات ثابتة الطول",
    titleEn:
      "ARM64 compared with x86-64: registers, load-store, and fixed-length instructions",
    summaryAr:
      "x0-x30 وw، ومعمارية load-store، و4 بايتات لكل تعليمة، واتفاقية AAPCS64، على هواتف وخوادم وApple Silicon.",
    summaryEn:
      "x0-x30 and w, load-store architecture, 4 bytes per instruction, AAPCS64 convention, on phones, servers, and Apple Silicon.",
    duration: "65 دقيقة",
    source: "https://developer.arm.com/documentation/102374/latest/",
    prerequisitesAr: ["سجلات x86-64 وأحجامها.", "تمثيل بيانات وlittle-endian."],
    prerequisitesEn: [
      "x86-64 registers and sizes.",
      "Data representation and little-endian.",
    ],
    objectivesAr: [
      "تسمية سجلات ARM64 وأدوارها.",
      "شرح load-store مقابل معاملات ذاكرة x86.",
      "مقارنة طول التعليمة وآثاره.",
      "قراءة دالة ARM64 صغيرة وترجمتها ذهنيًا.",
    ],
    objectivesEn: [
      "Name ARM64 registers and roles.",
      "Explain load-store versus x86 memory operands.",
      "Compare instruction length and its effects.",
      "Read a small ARM64 function and translate it mentally.",
    ],
    explanationAr: [
      "ARM64 (AArch64) معمارية هواتفك وApple Silicon وخوادم سحابية متزايدة. 31 سجلًا عامًا x0 إلى x30 بعرض 64 بت، وw0-w30 أدنى 32 بت (وكتابتها تصفر الأعلى كما في x86). x29 مؤشر إطار وx30 سجل ربط (Link Register) يحمل عنوان العودة، وsp منفصل، ولا يوجد rip قابل للقراءة كسجل عام.",
      "فرق جوهري: load-store. العمليات الحسابية في ARM على سجلات فقط؛ الذاكرة تلمسها ldr وstr صراحة. في x86 تستطيع add rax,[rbx] جمعًا من الذاكرة مباشرة. كود ARM أطول سطورًا لكن كل تعليمة أبسط وأكثر انتظامًا.",
      "كل تعليمة ARM64 أربعة بايتات ثابتة ومحاذاة، مقابل 1-15 بايتًا في x86. الفك أبسط والتنبؤ بالعناوين أسهل، وثمنه كثافة شيفرة أقل قليلًا. لهذا يصعب مزامنة فك x86 من منتصف تيار بايتات ولا يصعب في ARM64.",
      "اتفاقية AAPCS64: وسائط x0-x7، ناتج x0، وx19-x28 محفوظة من المستدعى، وret تعود إلى x30. ملحوظة صدق: أمثلة ARM هنا للقراءة والتتبع؛ لم نجمعها على هذه الآلة x86-64، فالمخرجات المتوقعة تتبع يدوي لا تشغيل فعلي.",
    ],
    explanationEn: [
      "ARM64 (AArch64) powers phones, Apple Silicon, and growing cloud servers. 31 general registers x0-x30 at 64 bits, w0-w30 low 32 bits (writes zero the upper, as x86). x29 frame pointer, x30 link register holding return address, separate sp, and no readable rip as a general register.",
      "Key difference: load-store. ARM arithmetic operates on registers only; memory is touched explicitly by ldr and str. x86 allows add rax,[rbx] straight from memory. ARM code has more lines but each instruction is simpler and regular.",
      "Every ARM64 instruction is fixed 4 bytes and aligned, versus 1-15 bytes in x86. Decoding is simpler and addresses predictable, at slightly lower code density. Resynchronising x86 disassembly mid-stream is hard; ARM64 is not.",
      "AAPCS64 convention: arguments x0-x7, result x0, x19-x28 callee-saved, ret returns to x30. Honesty note: ARM examples here are for reading and tracing; we did not assemble them on this x86-64 machine, so expected outputs are manual traces, not actual runs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "نفس add2 بلغة ARM64.",
            "شرح: (1) add تجمع x0 وx1 في x0 (الناتج مكانه أول وسيط). (2) ret تعود لعنوان x30. سطران يقابلان lea/ret في x86.",
          ],
          en: [
            "The same add2 in ARM64.",
            "Explanation: (1) add sums x0 and x1 into x0 (result where first argument was). (2) ret returns to address in x30. Two lines matching x86 lea/ret.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "add2:\n    add x0, x0, x1\n    ret\n// add2(40, 2) -> x0 = 42 (manual trace)",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "x0 = 42 (traced, not run here)",
        },
      },
      {
        title: {
          ar: "load-store عمليًا: جمع من الذاكرة",
          en: "Load-store in practice: adding from memory",
        },
        paragraphs: {
          ar: [
            "جمع عنصر مصفوفة: x86 في تعليمة، ARM في تحميل ثم جمع. لاحظ [x0, x1, lsl #3] عنوانة بمقياس 8 لعناصر 64 بت، تقابل [rdi+rsi*8] في x86.",
          ],
          en: [
            "Adding an array element: x86 in one instruction, ARM load then add. Note [x0, x1, lsl #3] scaled addressing for 64-bit elements, matching x86 [rdi+rsi*8].",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "// x86-64:  add rax, [rdi + rsi*8]\n// ARM64:\n    ldr x2, [x0, x1, lsl #3]   // load a[i]\n    add x3, x3, x2             // sum += a[i]",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "same semantics, explicit load in ARM",
        },
      },
      {
        title: {
          ar: "مقارنة منظمة",
          en: "Structured comparison",
        },
        paragraphs: {
          ar: [
            "لا أفضلية مطلقة: x86 كثافة وتوافق تاريخي هائل، وARM انتظام وكفاءة طاقة. المهندس يقرأ الاثنين وينقل المفاهيم: سجلات ومكدس ونداءات وأعلام موجودة في كليهما بأسماء مختلفة.",
          ],
          en: [
            "No absolute winner: x86 has density and huge legacy compatibility; ARM regularity and energy efficiency. An engineer reads both and transfers concepts: registers, stack, calls, flags exist in both under different names.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "x86-64: variable length, memory operands, 16 regs, ret pops stack\nARM64 : fixed 4 bytes, load-store, 31 regs, ret uses x30",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "concepts transfer; spelling differs",
        },
        table: {
          title: {
            ar: "مقارنة ISA",
            en: "ISA comparison",
          },
          headers: {
            ar: ["البند", "x86-64", "ARM64"],
            en: ["Item", "x86-64", "ARM64"],
          },
          rows: [
            {
              cellsAr: ["طول تعليمة", "متغير 1-15", "ثابت 4"],
              cellsEn: ["Instruction length", "Variable 1-15", "Fixed 4"],
            },
            {
              cellsAr: ["سجلات عامة", "16", "31"],
              cellsEn: ["General registers", "16", "31"],
            },
            {
              cellsAr: ["عملية على ذاكرة", "مباشرة", "ldr/str فقط"],
              cellsEn: ["Memory arithmetic", "Direct", "ldr/str only"],
            },
            {
              cellsAr: ["عنوان عودة", "مكدس", "x30"],
              cellsEn: ["Return address", "Stack", "x30"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "x30 يضيع عند نداء متداخل",
          en: "x30 is lost on nested calls",
        },
        body: {
          ar: "دالة تنادي أخرى يجب أن تحفظ x30 على المكدس أولًا وإلا فقدت عنوان عودتها؛ خطأ ARM كلاسيكي.",
          en: "A function calling another must save x30 on the stack first or lose its return address; a classic ARM bug.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "لا تنسخ تجميعًا بين معماريتين",
          en: "Do not copy assembly across ISAs",
        },
        body: {
          ar: "المفاهيم تنتقل والصياغة لا؛ أعد كتابة الدالة باتفاقية الهدف.",
          en: "Concepts transfer, spelling does not; rewrite for the target convention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ترجم",
          en: "Exercise 1: translate",
        },
        prompt: {
          ar: "ترجم sub rax,rdi في x86 إلى ARM64 بافتراض الناتج x0 والوسيط x1.",
          en: "Translate x86 sub rax,rdi to ARM64 assuming result x0, argument x1.",
        },
        requirements: {
          ar: ["sub x0, x0, x1."],
          en: ["sub x0, x0, x1."],
        },
        hint: {
          ar: "ثلاثة معاملات صريحة في ARM.",
          en: "Three explicit operands in ARM.",
        },
        solution: {
          language: "asm",
          code: "sub x0, x0, x1",
          explanation: {
            ar: "طرح بلا تدمير ضمني.",
            en: "Subtract without implicit destruction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: لماذا ثابت الطول؟",
          en: "Exercise 2: why fixed length?",
        },
        prompt: {
          ar: "اذكر فائدتين لتعليمات 4 بايتات ثابتة.",
          en: "Give two benefits of fixed 4-byte instructions.",
        },
        requirements: {
          ar: ["فك أبسط وعناوين متوقعة."],
          en: ["Simpler decode, predictable addresses."],
        },
        hint: {
          ar: "فكر في فك متوازٍ ومزامنة فك.",
          en: "Think parallel decode and disassembly resync.",
        },
        solution: {
          language: "text",
          code: "Simpler parallel decode; instruction boundaries always at multiples of 4",
          explanation: {
            ar: "فائدتان صحيحتان.",
            en: "Two valid benefits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ARM64: ‏31 سجلًا وload-store وتعليمات 4 بايتات.",
      "x30 عنوان عودة يجب حفظه عند التداخل.",
      "المفاهيم واحدة والصياغة تختلف بين ISA وأخرى.",
    ],
    takeawaysEn: [
      "ARM64: 31 registers, load-store, 4-byte instructions.",
      "x30 return address must be saved when nesting.",
      "Concepts are shared; spelling differs per ISA.",
    ],
    glossary: [
      {
        term: "Load-store",
        termAr: "حمل وتخزين",
        definition: {
          ar: "عمليات على سجلات والذاكرة بـldr/str فقط.",
          en: "Register operations; memory only via ldr/str.",
        },
      },
      {
        term: "Link register",
        termAr: "سجل الربط",
        definition: {
          ar: "x30 يحمل عنوان العودة في ARM64.",
          en: "x30 holds return address in ARM64.",
        },
      },
      {
        term: "AAPCS64",
        termAr: "اتفاقية ARM64",
        definition: {
          ar: "وسائط x0-x7 وناتج x0.",
          en: "Arguments x0-x7, result x0.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — ARM64 add2 (manual trace)\n# add x0, x0, x1 / ret  -> add2(40,2) = 42",
    quiz: [
      {
        questionAr: "كم بايتًا تعليمة ARM64؟",
        questionEn: "How many bytes is an ARM64 instruction?",
        optionsAr: ["4 ثابتة", "8", "2", "1-15"],
        optionsEn: ["Fixed 4", "8", "2", "1-15"],
        answer: 0,
        explanationAr: "طول ثابت.",
        explanationEn: "Fixed length.",
      },
      {
        questionAr: "جمع قيمة من الذاكرة في ARM64 يحتاج؟",
        questionEn: "Adding a memory value in ARM64 needs?",
        optionsAr: ["add مباشرة", "ldr ثم add", "قفز", "syscall"],
        optionsEn: ["Direct add", "ldr then add", "Jump", "syscall"],
        answer: 1,
        explanationAr: "load-store.",
        explanationEn: "Load-store.",
      },
      {
        questionAr: "عنوان العودة في ARM64 في؟",
        questionEn: "Return address in ARM64 is in?",
        optionsAr: ["sp", "المكدس دائمًا", "x30", "x0"],
        optionsEn: ["sp", "Always stack", "x30", "x0"],
        answer: 2,
        explanationAr: "سجل الربط.",
        explanationEn: "Link register.",
      },
      {
        questionAr: "أول وسيط AAPCS64؟",
        questionEn: "First AAPCS64 argument?",
        optionsAr: ["rdi", "x29", "x1", "x0"],
        optionsEn: ["rdi", "x29", "x1", "x0"],
        answer: 3,
        explanationAr: "x0 وسيط وناتج.",
        explanationEn: "x0 argument and result.",
      },
    ],
  },
  {
    slug: "instructions-arithmetic-logic-flags",
    titleAr: "التعليمات الأساسية: نقل وحساب ومنطق وإزاحات وأعلام",
    titleEn: "Core instructions: move, arithmetic, logic, shifts, and flags",
    summaryAr:
      "mov وlea وadd/sub/imul وand/or/xor/shl/shr/sar، وأعلام ZF/SF/CF/OF التي تقود القفز.",
    summaryEn:
      "mov, lea, add/sub/imul, and/or/xor/shl/shr/sar, and ZF/SF/CF/OF flags driving jumps.",
    duration: "70 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: ["سجلات وأحجام.", "متمم ثنائي وتجاوز."],
    prerequisitesEn: ["Registers and sizes.", "Two's complement and overflow."],
    objectivesAr: [
      "استخدام mov وlea بلا خلط.",
      "تنفيذ حساب ومنطق وإزاحات بثقة.",
      "قراءة أعلام بعد عملية.",
      "التمييز بين shr وsar للسالب.",
    ],
    objectivesEn: [
      "Use mov and lea without confusion.",
      "Perform arithmetic, logic, shifts confidently.",
      "Read flags after an operation.",
      "Distinguish shr and sar for negatives.",
    ],
    explanationAr: [
      "mov تنسخ قيمة: mov rax,rdi أو mov rax,5 أو mov rax,[rdi] من الذاكرة. لا توجد mov من ذاكرة إلى ذاكرة مباشرة في x86؛ مر بسجل. lea تحسب عنوانًا دون لمس محتواه: lea rax,[rdi+rsi*8] حساب صرف، ولهذا يستخدمها المترجم جمعًا وضربًا صغيرًا.",
      "حساب: add وsub وinc/dec وneg وimul (ضرب موقع) وidiv (قسمة موقع بطيئة نسبيًا، حاصل في rax وباقٍ في rdx). منطق: and للتقنيع، or لضبط بتات، xor للقلب والتصفير، not للقلب الكامل.",
      "إزاحات: shl يسارًا يضرب في قوى 2، وshr يمينًا منطقيًا يملأ أصفارًا (لغير الموقع)، وsar يمينًا حسابيًا يكرر الإشارة (للموقع: ‎-16 sar 2 = ‎-4 بينما shr يعطي عددًا موجبًا ضخمًا).",
      "كل عملية حسابية تقريبًا تحدّث rflags: ZF إذا الناتج صفر، SF بت إشارة الناتج، CF حمل خارج العرض (فيض غير موقع)، OF فيض موقع. lea وmov لا يلمسان الأعلام. القفز الشرطي التالي يقرأ هذه الأعلام، فافهمها الآن.",
    ],
    explanationEn: [
      "mov copies a value: mov rax,rdi, mov rax,5, mov rax,[rdi] from memory. No direct memory-to-memory mov in x86; go through a register. lea computes an address without touching contents: lea rax,[rdi+rsi*8] is pure arithmetic, so compilers use it for adds and small multiplies.",
      "Arithmetic: add, sub, inc/dec, neg, imul (signed multiply), idiv (relatively slow signed divide, quotient rax remainder rdx). Logic: and masking, or setting bits, xor toggling and zeroing, not full inversion.",
      "Shifts: shl left multiplies by powers of two; shr logical right zero-fills (unsigned); sar arithmetic right replicates sign (signed: -16 sar 2 = -4 while shr gives a huge positive).",
      "Almost every arithmetic operation updates rflags: ZF result zero, SF sign bit, CF carry out (unsigned overflow), OF signed overflow. lea and mov do not touch flags. Conditional jumps read these flags, so learn them now.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "حساب (a+b)*4 بسجلين.",
            "شرح: (1) انسخ a إلى rax. (2) أضف b. (3) إزاحة يسار 2 تضرب في 4. إذا a=10 وb=5 فالناتج 60.",
          ],
          en: [
            "Computing (a+b)*4 in registers.",
            "Explanation: (1) Copy a to rax. (2) Add b. (3) Shift left 2 multiplies by 4. With a=10, b=5 result 60.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "mov rax, rdi   ; a\nadd rax, rsi   ; a + b\nshl rax, 2     ; (a + b) * 4\nret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "(10+5)*4 = 60",
        },
      },
      {
        title: {
          ar: "تقنيع بتات بـand وor وxor",
          en: "Bit masking with and, or, xor",
        },
        paragraphs: {
          ar: [
            "استخراج أدنى بايت، وضبط بت، وقلب بت: عمليات كل بروتوكول وملف ثنائي. and مع 0xFF يبقي بايتًا، or مع 0x08 يضبط البت 3، xor معه يقلبه.",
          ],
          en: [
            "Extract low byte, set a bit, toggle a bit: operations in every protocol and binary file. and 0xFF keeps a byte, or 0x08 sets bit 3, xor toggles it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 0x1234\nprint(hex(x & 0xFF))   # low byte\nprint(hex(x | 0x08))   # set bit 3\nprint(hex(x ^ 0x08))   # toggle bit 3 (was 0)",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "0x34\n0x123c\n0x123c",
        },
      },
      {
        title: {
          ar: "أعلام بعد طرح",
          en: "Flags after subtraction",
        },
        paragraphs: {
          ar: [
            "cmp a,b تحسب a-b وترمي الناتج وتبقي الأعلام. إذا a=5 وb=5 فـZF=1. إذا a=3 وb=5 فالناتج سالب SF=1 وCF=1 (استلاف غير موقع). الدرس التالي يبني القفز على هذا.",
          ],
          en: [
            "cmp a,b computes a-b, discards result, keeps flags. a=5,b=5 gives ZF=1. a=3,b=5 gives negative SF=1 and CF=1 (unsigned borrow). Next lesson builds jumps on this.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "cmp rdi, rsi   ; flags from rdi - rsi\n; ZF=1 iff equal | CF=1 iff rdi < rsi unsigned\n; SF/OF together decide signed less-than",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "flags ready for je/jb/jl",
        },
        table: {
          title: {
            ar: "الأعلام الأربعة",
            en: "The four flags",
          },
          headers: {
            ar: ["العلم", "يضبط عندما"],
            en: ["Flag", "Set when"],
          },
          rows: [
            {
              cellsAr: ["ZF", "الناتج صفر"],
              cellsEn: ["ZF", "Result is zero"],
            },
            {
              cellsAr: ["SF", "بت إشارة الناتج 1"],
              cellsEn: ["SF", "Result sign bit is 1"],
            },
            {
              cellsAr: ["CF", "حمل/استلاف غير موقع"],
              cellsEn: ["CF", "Unsigned carry/borrow"],
            },
            { cellsAr: ["OF", "فيض موقع"], cellsEn: ["OF", "Signed overflow"] },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "lea لا تقرأ الذاكرة",
          en: "lea does not read memory",
        },
        body: {
          ar: "lea rax,[rdi] تضع العنوان نفسه لا المحتوى؛ الخلط مع mov خطأ شائع جدًا.",
          en: "lea rax,[rdi] loads the address itself, not contents; confusing with mov is very common.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "shr على سالب يدمر الإشارة",
          en: "shr on a negative destroys sign",
        },
        body: {
          ar: "للقسمة الموقعة على قوى 2 استخدم sar؛ shr لغير الموقع فقط.",
          en: "For signed division by powers of two use sar; shr is unsigned only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ضرب في 10 بـlea",
          en: "Exercise 1: multiply by 10 with lea",
        },
        prompt: {
          ar: "احسب rdi*10 في rax بتعليمتين بلا imul.",
          en: "Compute rdi*10 in rax in two instructions without imul.",
        },
        requirements: {
          ar: ["lea rax,[rdi+rdi*4] ثم أضف نفسه."],
          en: ["lea rax,[rdi+rdi*4] then add itself."],
        },
        hint: {
          ar: "‏5x ثم ضعفها.",
          en: "5x then double.",
        },
        solution: {
          language: "asm",
          code: "lea rax, [rdi + rdi*4]  ; 5x\nadd rax, rax            ; 10x",
          explanation: {
            ar: "10x بلا ضرب.",
            en: "10x without multiply.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فحص بت",
          en: "Exercise 2: test a bit",
        },
        prompt: {
          ar: "افحص البت 3 في rdi دون تغييره.",
          en: "Test bit 3 of rdi without changing it.",
        },
        requirements: {
          ar: ["test rdi,8."],
          en: ["test rdi,8."],
        },
        hint: {
          ar: "test هي and ترمي الناتج.",
          en: "test is and discarding result.",
        },
        solution: {
          language: "asm",
          code: "test rdi, 8   ; ZF=1 if bit 3 is 0",
          explanation: {
            ar: "أعلام جاهزة لـjz/jnz.",
            en: "Flags ready for jz/jnz.",
          },
        },
      },
    ],
    takeawaysAr: [
      "mov تنسخ وlea تحسب عنوانًا بلا ذاكرة ولا أعلام.",
      "إزاحات: shl ضرب وsar قسمة موقعة وshr غير موقعة.",
      "الأعلام ZF/SF/CF/OF جسر الحساب إلى القفز.",
    ],
    takeawaysEn: [
      "mov copies; lea computes addresses with no memory or flags.",
      "Shifts: shl multiply, sar signed divide, shr unsigned.",
      "ZF/SF/CF/OF bridge arithmetic to jumps.",
    ],
    glossary: [
      {
        term: "LEA",
        termAr: "تحميل عنوان فعال",
        definition: {
          ar: "حساب عنوان دون قراءة محتواه.",
          en: "Compute an address without reading contents.",
        },
      },
      {
        term: "Mask",
        termAr: "قناع بتات",
        definition: {
          ar: "قيمة and لاستخراج بتات مختارة.",
          en: "Value ANDed to extract chosen bits.",
        },
      },
      {
        term: "Flag",
        termAr: "علم",
        definition: {
          ar: "بت نتيجة في rflags كـZF.",
          en: "Result bit in rflags such as ZF.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — (a+b)*4\n# mov rax,rdi / add rax,rsi / shl rax,2 / ret -> 60 for 10,5",
    quiz: [
      {
        questionAr: "lea rax,[rdi] تضع في rax؟",
        questionEn: "lea rax,[rdi] puts in rax?",
        optionsAr: ["العنوان rdi نفسه", "صفر", "أعلام", "محتوى الذاكرة"],
        optionsEn: [
          "The address rdi itself",
          "Zero",
          "Flags",
          "Memory contents",
        ],
        answer: 0,
        explanationAr: "حساب عنوان فقط.",
        explanationEn: "Address computation only.",
      },
      {
        questionAr: "‎-16 sar 2 يساوي؟",
        questionEn: "-16 sar 2 equals?",
        optionsAr: ["عدد موجب ضخم", "-4", "-64", "0"],
        optionsEn: ["Huge positive", "-4", "-64", "0"],
        answer: 1,
        explanationAr: "إزاحة حسابية تحفظ الإشارة.",
        explanationEn: "Arithmetic shift keeps sign.",
      },
      {
        questionAr: "ZF يضبط عندما؟",
        questionEn: "ZF is set when?",
        optionsAr: ["قفز", "حمل", "الناتج صفر", "فيض"],
        optionsEn: ["Jump", "Carry", "Result zero", "Overflow"],
        answer: 2,
        explanationAr: "علم الصفر.",
        explanationEn: "Zero flag.",
      },
      {
        questionAr: "mov من ذاكرة إلى ذاكرة في x86؟",
        questionEn: "Memory-to-memory mov in x86?",
        optionsAr: [
          "بـlea",
          "بـpush فقط",
          "مباشرة دائمًا",
          "غير موجودة؛ مر بسجل",
        ],
        optionsEn: [
          "Via lea",
          "Only push",
          "Always direct",
          "Does not exist; use register",
        ],
        answer: 3,
        explanationAr: "قيد معماري معروف.",
        explanationEn: "Known architectural limit.",
      },
    ],
  },
  {
    slug: "memory-addressing-modes",
    titleAr: "الذاكرة وأنماط العنونة: قاعدة وفهرس ومقياس وإزاحة وRIP-relative",
    titleEn:
      "Memory and addressing modes: base, index, scale, displacement, RIP-relative",
    summaryAr:
      "صيغة [base+index*scale+disp] الكاملة، وأحجام المعاملات، وعنونة نسبية لـRIP لشيفرة مستقلة الموضع.",
    summaryEn:
      "The full [base+index*scale+disp] form, operand sizes, and RIP-relative addressing for position-independent code.",
    duration: "70 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: ["تعليمات أساسية وlea.", "مصفوفات ومؤشرات بمفهوم عام."],
    prerequisitesEn: [
      "Core instructions and lea.",
      "Arrays and pointers conceptually.",
    ],
    objectivesAr: [
      "بناء عنوان مصفوفة وبنية بصيغة كاملة.",
      "تحديد حجم معامل ذاكرة صراحة.",
      "استخدام عنونة RIP-relative للثوابت.",
      "تجنب عناوين مطلقة في شيفرة حديثة.",
    ],
    objectivesEn: [
      "Build array and struct addresses in full form.",
      "Specify memory operand size explicitly.",
      "Use RIP-relative addressing for constants.",
      "Avoid absolute addresses in modern code.",
    ],
    explanationAr: [
      "عنوان ذاكرة x86-64 صيغة واحدة غنية: [قاعدة + فهرس*مقياس + إزاحة] حيث المقياس 1 أو 2 أو 4 أو 8. عنصر a[i] من عناصر 8 بايتات: [rdi + rsi*8]. حقل بنية عند إزاحة 16: [rdi+16]. جدول قفز أو مصفوفة ثنائية تجمع الكل.",
      "حجم الوصول يجب أن يعرف: mov rax,[rdi] يقرأ 8 بايتات لأن rax كذلك، لكن mov [rdi],5 غامض الحجم فيحتاج qword ptr [rdi] صراحة في صياغة Intel. قراءة حجم خاطئ تفسد بيانات مجاورة بصمت.",
      "عنونة RIP-relative: lea rsi,[rip+msg] أو بصياغة GAS ‏lea msg(%rip),%rsi تحسب عنوان ثابت نسبة لمكان التعليمة. هذا أساس شيفرة مستقلة الموضع (PIC/PIE) التي تعمل أينما حمّلها النظام مع ASLR، ولهذا تراها في كل مخرجات مترجم حديثة بدل عناوين مطلقة.",
      "أقسام الذاكرة: .text شيفرة للقراءة والتنفيذ، .rodata ثوابت للقراءة، .data متغيرات مهيأة، .bss مصفرة، ثم كومة ومكدس. الكتابة في .rodata أو تنفيذ .data يمنعهما نظام التشغيل بصلاحيات صفحات: أساس أمني نعود إليه.",
    ],
    explanationEn: [
      "An x86-64 memory address is one rich form: [base + index*scale + displacement], scale 1, 2, 4, or 8. Element a[i] of 8-byte items: [rdi + rsi*8]. Struct field at offset 16: [rdi+16]. Jump tables and 2D arrays combine all parts.",
      "Access size must be known: mov rax,[rdi] reads 8 bytes because rax does, but mov [rdi],5 is ambiguous and needs qword ptr [rdi] explicitly in Intel syntax. Wrong-size access silently corrupts neighbouring data.",
      "RIP-relative addressing: lea rsi,[rip+msg] (GAS: lea msg(%rip),%rsi) computes a constant's address relative to the instruction. This underpins position-independent code (PIC/PIE) running wherever ASLR loads it, hence its presence in all modern compiler output instead of absolute addresses.",
      "Memory sections: .text read-execute code, .rodata read-only constants, .data initialised variables, .bss zeroed, then heap and stack. Writing .rodata or executing .data is blocked by page permissions: a security foundation we revisit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "قراءة a[i] وكتابة حقل بنية.",
            "شرح: (1) rdi قاعدة مصفوفة وrsi فهرس ومقياس 8 لحجم عنصر long. (2) كتابة qword صريحة الحجم عند إزاحة حقل 16.",
          ],
          en: [
            "Reading a[i] and writing a struct field.",
            "Explanation: (1) rdi array base, rsi index, scale 8 for long size. (2) Explicit qword write at field offset 16.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "mov rax, [rdi + rsi*8]   ; rax = a[i]\nmov qword ptr [rdx + 16], rax  ; s->field_at_16 = rax",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "element loaded, field stored",
        },
      },
      {
        title: {
          ar: "RIP-relative في برنامج حقيقي",
          en: "RIP-relative in a real program",
        },
        paragraphs: {
          ar: [
            "من تفريغ hello الفعلي: lea rsi,[rip+0xfeb] مع تعليق # 2000 <msg>. العنوان محسوب نسبة لنهاية التعليمة، فيعمل البرنامج في أي موضع تحميل.",
          ],
          en: [
            "From the real hello disassembly: lea rsi,[rip+0xfeb] commented # 2000 <msg>. Address computed relative to instruction end, so the program runs at any load position.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "100e: 48 8d 35 eb 0f 00 00  lea rsi,[rip+0xfeb]  # 2000 <msg>",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "rsi = address of msg, position-independent",
        },
      },
      {
        title: {
          ar: "أقسام وصلاحيات",
          en: "Sections and permissions",
        },
        paragraphs: {
          ar: [
            "صلاحيات الصفحات خط دفاع: شيفرة لا تكتب وبيانات لا تنفذ (W^X). محاولة كتابة ثابت نصي في C سلوك غير معرف وغالبًا segfault لأن .rodata للقراءة فقط.",
          ],
          en: [
            "Page permissions are a defence line: code not writable, data not executable (W^X). Writing a C string literal is undefined behaviour and usually segfaults because .rodata is read-only.",
          ],
        },
        code: {
          language: "bash",
          snippet: "readelf -S ./hello | grep -E 'text|rodata|data|bss'",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: ".text AX | .rodata A | .data WA | .bss WA",
        },
        table: {
          title: {
            ar: "أقسام",
            en: "Sections",
          },
          headers: {
            ar: ["القسم", "محتوى", "صلاحية"],
            en: ["Section", "Contents", "Permission"],
          },
          rows: [
            {
              cellsAr: [".text", "شيفرة", "قراءة+تنفيذ"],
              cellsEn: [".text", "Code", "Read+execute"],
            },
            {
              cellsAr: [".rodata", "ثوابت", "قراءة"],
              cellsEn: [".rodata", "Constants", "Read"],
            },
            {
              cellsAr: [".data", "مهيأة", "قراءة+كتابة"],
              cellsEn: [".data", "Initialised", "Read+write"],
            },
            {
              cellsAr: [".bss", "مصفرة", "قراءة+كتابة"],
              cellsEn: [".bss", "Zeroed", "Read+write"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حجم غامض عند الكتابة بثابت",
          en: "Ambiguous size writing a constant",
        },
        body: {
          ar: "mov [rdi],5 يرفضه المجمّع أو يخمن؛ اكتب qword ptr صراحة.",
          en: "mov [rdi],5 is rejected or guessed; write qword ptr explicitly.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "عنوان مطلق يكسر PIE",
          en: "Absolute addresses break PIE",
        },
        body: {
          ar: "شيفرة بعناوين ثابتة تتعارض مع ASLR وPIE؛ استخدم RIP-relative للثوابت.",
          en: "Fixed-address code fights ASLR and PIE; use RIP-relative for constants.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عنوان عنصر",
          en: "Exercise 1: element address",
        },
        prompt: {
          ar: "مصفوفة int (4 بايتات) قاعدتها rdi وفهرسها rsi: اكتب قراءة a[i] في eax.",
          en: "int array (4 bytes) base rdi index rsi: read a[i] into eax.",
        },
        requirements: {
          ar: ["مقياس 4."],
          en: ["Scale 4."],
        },
        hint: {
          ar: "حجم العنصر هو المقياس.",
          en: "Element size is the scale.",
        },
        solution: {
          language: "asm",
          code: "mov eax, [rdi + rsi*4]",
          explanation: {
            ar: "int محمل.",
            en: "int loaded.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عنوان ثابت",
          en: "Exercise 2: constant address",
        },
        prompt: {
          ar: "حمّل عنوان وسم msg في rsi بأسلوب مستقل الموضع (Intel).",
          en: "Load label msg address into rsi position-independently (Intel).",
        },
        requirements: {
          ar: ["lea مع rip."],
          en: ["lea with rip."],
        },
        hint: {
          ar: "lea rsi,[rip+msg].",
          en: "lea rsi,[rip+msg].",
        },
        solution: {
          language: "asm",
          code: "lea rsi, [rip + msg]",
          explanation: {
            ar: "عنوان نسبي.",
            en: "Relative address.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عنوان كامل: قاعدة+فهرس*مقياس+إزاحة.",
      "حجم الوصول صريح عند الغموض.",
      "RIP-relative أساس PIE وASLR.",
    ],
    takeawaysEn: [
      "Full address: base+index*scale+displacement.",
      "Explicit access size when ambiguous.",
      "RIP-relative underpins PIE and ASLR.",
    ],
    glossary: [
      {
        term: "Displacement",
        termAr: "إزاحة",
        definition: {
          ar: "ثابت يضاف لعنوان قاعدة.",
          en: "Constant added to a base address.",
        },
      },
      {
        term: "Scale",
        termAr: "مقياس",
        definition: {
          ar: "ضرب الفهرس في 1/2/4/8.",
          en: "Index multiplier 1/2/4/8.",
        },
      },
      {
        term: "PIC/PIE",
        termAr: "شيفرة مستقلة الموضع",
        definition: {
          ar: "تعمل في أي عنوان تحميل.",
          en: "Runs at any load address.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — addressing\n# mov rax,[rdi+rsi*8]  ; a[i] of longs\n# lea rsi,[rip+msg]    ; position-independent constant",
    quiz: [
      {
        questionAr: "مقياس عنصر long في [rdi+rsi*?]؟",
        questionEn: "Scale for long element in [rdi+rsi*?]?",
        optionsAr: ["8", "16", "1", "4"],
        optionsEn: ["8", "16", "1", "4"],
        answer: 0,
        explanationAr: "حجم العنصر 8.",
        explanationEn: "Element size 8.",
      },
      {
        questionAr: "mov [rdi],5 مشكلتها؟",
        questionEn: "Problem with mov [rdi],5?",
        optionsAr: ["بطيئة", "حجم غامض", "قفز", "أعلام"],
        optionsEn: ["Slow", "Ambiguous size", "Jump", "Flags"],
        answer: 1,
        explanationAr: "يلزم qword ptr.",
        explanationEn: "Needs qword ptr.",
      },
      {
        questionAr: "RIP-relative يخدم؟",
        questionEn: "RIP-relative serves?",
        optionsAr: ["فاصلة عائمة", "سرعة فقط", "PIE وASLR", "ضغط شيفرة"],
        optionsEn: [
          "Floating point",
          "Speed only",
          "PIE and ASLR",
          "Code compression",
        ],
        answer: 2,
        explanationAr: "استقلال موضع.",
        explanationEn: "Position independence.",
      },
      {
        questionAr: "الكتابة في .rodata؟",
        questionEn: "Writing .rodata?",
        optionsAr: [
          "بطيئة فقط",
          "توسع القسم",
          "مسموحة",
          "تمنعها صلاحيات الصفحة",
        ],
        optionsEn: [
          "Only slow",
          "Grows section",
          "Allowed",
          "Blocked by page permissions",
        ],
        answer: 3,
        explanationAr: "قراءة فقط.",
        explanationEn: "Read-only.",
      },
    ],
  },
];
