import type { CourseLesson } from "@/data/course-types";

export const assemblyUnit3Lessons: CourseLesson[] = [
  {
    slug: "linux-syscalls-write-exit",
    titleAr: "نداءات نظام لينكس: write وexit بلا مكتبة C",
    titleEn: "Linux syscalls: write and exit without libc",
    summaryAr:
      "rax رقم النداء ووسائط rdi/rsi/rdx وتعليمة syscall، وبرنامج hello كامل بلا libc شغلناه فعليًا.",
    summaryEn:
      "rax syscall number, rdi/rsi/rdx arguments, syscall instruction, and a complete no-libc hello we actually ran.",
    duration: "75 دقيقة",
    source: "https://man7.org/linux/man-pages/man2/syscall.2.html",
    prerequisitesAr: ["اتفاقية استدعاء دوال.", "عنونة RIP-relative."],
    prerequisitesEn: [
      "Function calling convention.",
      "RIP-relative addressing.",
    ],
    objectivesAr: [
      "تنفيذ write وexit بنداء نظام.",
      "التمييز بين اتفاقية دالة ونداء نظام.",
      "معالجة قيمة مرجعة وخطأ سالب.",
      "معرفة سجلات تدمرها syscall.",
    ],
    objectivesEn: [
      "Perform write and exit via syscall.",
      "Distinguish function vs syscall conventions.",
      "Handle return value and negative errors.",
      "Know registers syscall destroys.",
    ],
    explanationAr: [
      "نداء النظام (Syscall) باب برنامج المستخدم إلى النواة: ملفات وشبكة وعمليات وذاكرة. تعليمة syscall تنقل التحكم للنواة بامتياز أعلى بعد فحص. رقم النداء في rax ووسائطه rdi, rsi, rdx, r10, r8, r9 (لاحظ r10 بدل rcx لأن syscall تدمر rcx وr11). الناتج في rax؛ خطأ قيمة بين ‎-4095 و‎-1 هي سالب errno.",
      "write رقمها 1: ‏write(fd, buf, count). ‏exit_group أو exit رقم 60 تنهي برمز. برنامج بلا libc يبدأ من _start لا main، ولا مكتبة تهيئ شيئًا، ووسائط سطر أوامر على المكدس عند الدخول.",
      "برنامج hello التالي جمعناه وشغلناه فعليًا بـgcc -nostdlib على x86-64 فطبع Hello, metal! وخرج برمز 0. لاحظ قسم .note.GNU-stack لمنع مكدس قابل للتنفيذ: تحذير الرابط الذي رأيناه عند غيابه درس أمني مجاني.",
      "في برامج عادية استخدم libc: printf وfopen تخفيان نداءات وتخزينًا مؤقتًا ومعالجة أخطاء. نداء مباشر لأدوات صغيرة وبرمجة نظم وفهم ما تحت المكتبة، لا لإعادة اختراع كل شيء.",
    ],
    explanationEn: [
      "A syscall is user program's door to the kernel: files, network, processes, memory. The syscall instruction transfers control to the kernel at higher privilege after checks. Number in rax, arguments rdi, rsi, rdx, r10, r8, r9 (note r10 not rcx, since syscall destroys rcx and r11). Result in rax; error is -4095..-1, negative errno.",
      "write is number 1: write(fd, buf, count). exit is 60, terminating with a code. A no-libc program starts at _start not main, nothing is initialised, and command-line arguments sit on the stack at entry.",
      "The hello below we actually assembled and ran with gcc -nostdlib on x86-64: printed Hello, metal! and exited 0. Note .note.GNU-stack preventing an executable stack: the linker warning we saw without it is a free security lesson.",
      "In normal programs use libc: printf and fopen hide syscalls, buffering, error handling. Direct syscalls suit tiny tools, systems programming, and understanding beneath the library, not reinventing everything.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "hello كامل بلا مكتبة، مجمع ومشغل فعليًا.",
            "شرح: (1) rax=1 رقم write. (2) rdi=1 مخرجات قياسية. (3) rsi عنوان نص RIP-relative. (4) rdx طول 14. (5) syscall تنفذ. (6) rax=60 وrdi=0 خروج ناجح.",
          ],
          en: [
            "Complete no-libc hello, actually assembled and run.",
            "Explanation: (1) rax=1 write number. (2) rdi=1 stdout. (3) rsi text address RIP-relative. (4) rdx length 14. (5) syscall executes. (6) rax=60, rdi=0 successful exit.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            '    .global _start\n    .text\n_start:\n    mov $1, %rax\n    mov $1, %rdi\n    lea msg(%rip), %rsi\n    mov $14, %rdx\n    syscall\n    mov $60, %rax\n    xor %rdi, %rdi\n    syscall\n    .section .rodata\nmsg: .ascii "Hello, metal!\\n"\n    .section .note.GNU-stack,"",@progbits\n/* gcc -nostdlib -o hello hello.s && ./hello */',
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "Hello, metal!",
        },
      },
      {
        title: {
          ar: "صياغة NASM لنفس البرنامج",
          en: "NASM syntax for the same program",
        },
        paragraphs: {
          ar: [
            "NASM صياغة Intel: وجهة أولًا وأقواس ذاكرة ووسوم بلا نقطة لأقسام. GAS الافتراضية AT&T: مصدر أولًا وعلامات % و$. المعنى واحد؛ اختر صياغة فريقك وكن متسقًا. لم نشغل نسخة NASM هنا لعدم توفر nasm على الآلة؛ نسخة GAS هي المشغلة فعليًا.",
          ],
          en: [
            "NASM uses Intel syntax: destination first, memory brackets, sections without dots. GAS default AT&T: source first, % and $ marks. Same meaning; pick your team's syntax consistently. We did not run the NASM version here as nasm is unavailable on this machine; the GAS version is the actually-run one.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            'global _start\nsection .text\n_start:\n    mov rax, 1\n    mov rdi, 1\n    lea rsi, [rel msg]\n    mov rdx, 14\n    syscall\n    mov rax, 60\n    xor rdi, rdi\n    syscall\nsection .rodata\nmsg: db "Hello, metal!", 10\n; nasm -f elf64 hello.asm && ld -o hello hello.o',
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "Hello, metal! (expected; NASM not run here)",
        },
      },
      {
        title: {
          ar: "أخطاء وناتج جزئي",
          en: "Errors and partial writes",
        },
        paragraphs: {
          ar: [
            "write قد تكتب أقل مما طلبت (أنبوب ممتلئ أو إشارة) فتعيد عددًا جزئيًا؛ كود صحيح يكرر حتى يكتمل أو خطأ. تجاهل قيمة مرجعة نداء نظام خطأ مهني، وفحص مدى ‎-4095..‎-1 يميز خطأ من ناتج شرعي.",
          ],
          en: [
            "write may write less than requested (full pipe or signal) returning a partial count; correct code loops until complete or error. Ignoring a syscall return is a professional bug; checking -4095..-1 range distinguishes error from legitimate result.",
          ],
        },
        code: {
          language: "c",
          snippet:
            "ssize_t n = write(1, buf, len);\nif (n < 0) { /* errno set by libc wrapper */ }\n/* loop while n < len for full write */",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "partial writes handled by looping",
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: اطبع رسالة بلا أي مكتبة، بنداء نظام واحد",
          "en": "Hands-on: print a message with no library, one system call"
        },
        "paragraphs": {
          "ar": [
            "نداء النظام (System Call) طلب رسمي من برنامجك إلى نواة نظام التشغيل (Kernel) لتنفيذ عمل لا يستطيع وحده: الكتابة على الشاشة، فتح ملف، الإنهاء. في لينكس على معمارية x86-64 تضع رقم النداء في rax ووسائطه في rdi وrsi وrdx ثم تنفّذ syscall. نداء الكتابة write رقمه 1، ونداء الإنهاء exit رقمه 60.",
            "سطرًا سطرًا: mov rax, 1 يختار نداء الكتابة. mov rdi, 1 يعني الوجهة هي المخرج القياسي، أي الشاشة عادة. lea rsi, [rel msg] عنوان نص الرسالة، وmov rdx, 13 طولها بالبايتات شاملًا سطرًا جديدًا. syscall ينفّذ الطلب فيظهر النص. ثم نكرر النمط للإنهاء: rax يساوي 60 وrdi يساوي 0 أي نجاح. لاحظ أن printf في لغة C ليست سحرًا؛ في نهايتها تصل إلى نداء write نفسه، لكن بعد تنسيق وتخزين مؤقت."
          ],
          "en": [
            "A system call is a formal request from your program to the operating system kernel to do work it cannot do alone: writing to the screen, opening a file, exiting. On Linux x86-64 you put the call number in rax and its arguments in rdi, rsi, and rdx, then execute syscall. The write call is number 1 and exit is number 60.",
            "Line by line: mov rax, 1 selects the write call. mov rdi, 1 means the destination is standard output, usually the screen. lea rsi, [rel msg] is the message text address, and mov rdx, 13 its length in bytes including a newline. syscall executes the request and the text appears. Then we repeat the pattern to exit: rax is 60 and rdi is 0 meaning success. Notice printf in C is not magic; it eventually reaches this same write call, after formatting and buffering."
          ]
        },
        "code": {
          "language": "asm",
          "snippet": "; طباعة رسالة بنداء نظام مباشر في لينكس\nsection .data\nmsg: db \"Hello, CPU!\", 10  ; النص + سطر جديد (13 بايتًا)\nsection .text\nglobal _start\n_start:\n    mov rax, 1            ; رقم نداء الكتابة write\n    mov rdi, 1            ; الوجهة: المخرج القياسي\n    lea rsi, [rel msg]    ; عنوان النص\n    mov rdx, 13           ; طول النص بالبايتات\n    syscall               ; نفّذ الطلب عند النواة\n    mov rax, 60           ; رقم نداء الإنهاء exit\n    xor edi, edi          ; رمز الخروج 0 = نجاح\n    syscall",
          "explanation": {
            "ar": "نداءان فقط: كتابة ثم إنهاء، وكل وسيط في سجلّه المتفق عليه قبل أمر syscall.",
            "en": "Just two calls: write then exit, each argument in its agreed register before the syscall instruction."
          },
          "expectedOutput": "Hello, CPU!"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "rcx وسيط رابع لنداء نظام",
          en: "rcx as fourth syscall argument",
        },
        body: {
          ar: "الرابع r10 لأن syscall تدمر rcx وr11؛ اتفاقية نواة تختلف عن دالة.",
          en: "Fourth is r10 since syscall destroys rcx/r11; kernel convention differs from functions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل ناتج write الجزئي",
          en: "Ignoring partial write result",
        },
        body: {
          ar: "بيانات ناقصة بصمت؛ كرر حتى اكتمال أو خطأ.",
          en: "Silently truncated data; loop until complete or error.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: رمز خروج",
          en: "Exercise 1: exit code",
        },
        prompt: {
          ar: "عدل hello ليخرج برمز 3 وتحقق بـecho $?.",
          en: "Modify hello to exit with code 3, verify with echo $?.",
        },
        requirements: {
          ar: ["rdi=3 قبل exit."],
          en: ["rdi=3 before exit."],
        },
        hint: {
          ar: "رمز خروج للصدفة.",
          en: "Exit code to shell.",
        },
        solution: {
          language: "asm",
          code: "mov $60, %rax\nmov $3, %rdi\nsyscall",
          explanation: {
            ar: "echo $? يطبع 3.",
            en: "echo $? prints 3.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: رقم نداء",
          en: "Exercise 2: syscall number",
        },
        prompt: {
          ar: "أين تجد رقم نداء read على x86-64 لينكس؟",
          en: "Where find read syscall number on x86-64 Linux?",
        },
        requirements: {
          ar: ["جدول نداءات أو unistd_64.h: صفر."],
          en: ["Syscall table or unistd_64.h: zero."],
        },
        hint: {
          ar: "مصدر رسمي لا ذاكرة.",
          en: "Official source, not memory.",
        },
        solution: {
          language: "text",
          code: "read = 0 (asm/unistd_64.h)",
          explanation: {
            ar: "صفر.",
            en: "Zero.",
          },
        },
      },
    ],
    takeawaysAr: [
      "syscall: رقم rax ووسائط rdi/rsi/rdx/r10 ورابع يختلف.",
      "hello بلا libc من _start وwrite/exit.",
      "ناتج جزئي وخطأ سالب يفحصان دائمًا.",
    ],
    takeawaysEn: [
      "syscall: number rax, args rdi/rsi/rdx/r10, fourth differs.",
      "No-libc hello from _start with write/exit.",
      "Partial results and negative errors always checked.",
    ],
    glossary: [
      {
        term: "Syscall",
        termAr: "نداء نظام",
        definition: {
          ar: "طلب خدمة نواة بتعليمة syscall.",
          en: "Kernel service request via syscall.",
        },
      },
      {
        term: "_start",
        termAr: "نقطة دخول",
        definition: {
          ar: "بداية تنفيذ بلا تهيئة libc.",
          en: "Execution start without libc init.",
        },
      },
      {
        term: "errno",
        termAr: "رقم خطأ",
        definition: {
          ar: "رمز سبب فشل نداء نظام.",
          en: "Syscall failure reason code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — no-libc hello (run with gcc -nostdlib)\n# mov $1,%rax / mov $1,%rdi / lea msg(%rip),%rsi / mov $14,%rdx / syscall",
    quiz: [
      {
        questionAr: "رقم write على x86-64 لينكس؟",
        questionEn: "write number on x86-64 Linux?",
        optionsAr: ["1", "60", "4", "0"],
        optionsEn: ["1", "60", "4", "0"],
        answer: 0,
        explanationAr: "write=1 وread=0.",
        explanationEn: "write=1, read=0.",
      },
      {
        questionAr: "وسيط رابع لنداء نظام؟",
        questionEn: "Fourth syscall argument?",
        optionsAr: ["rcx", "r10", "r8", "المكدس"],
        optionsEn: ["rcx", "r10", "r8", "Stack"],
        answer: 1,
        explanationAr: "syscall تدمر rcx.",
        explanationEn: "syscall destroys rcx.",
      },
      {
        questionAr: "بداية برنامج بلا libc؟",
        questionEn: "No-libc program start?",
        optionsAr: ["run", "main", "_start", "init"],
        optionsEn: ["run", "main", "_start", "init"],
        answer: 2,
        explanationAr: "لا تهيئة مكتبة.",
        explanationEn: "No library init.",
      },
      {
        questionAr: "ناتج write جزئي يعني؟",
        questionEn: "Partial write means?",
        optionsAr: ["تجاهل", "أعد من صفر", "خطأ دائمًا", "كرر لبقية البيانات"],
        optionsEn: [
          "Ignore",
          "Restart from zero",
          "Always error",
          "Loop for remaining data",
        ],
        answer: 3,
        explanationAr: "إكمال بكتابة متكررة.",
        explanationEn: "Complete by repeated writes.",
      },
    ],
  },
  {
    slug: "assembler-linker-tools-objdump-readelf",
    titleAr: "الأدوات: nasm وgcc وld وobjdump وreadelf وnm وقراءة ملف ELF",
    titleEn:
      "Tools: nasm, gcc, ld, objdump, readelf, nm, and reading an ELF file",
    summaryAr:
      "سلسلة أدوات كاملة من مصدر إلى تنفيذي، وفك تجميع، ورموز، وأقسام، وإعادة توطين.",
    summaryEn:
      "Full toolchain from source to executable, disassembly, symbols, sections, and relocations.",
    duration: "70 دقيقة",
    source: "https://sourceware.org/binutils/docs/binutils/",
    prerequisitesAr: ["hello بنداء نظام.", "مراحل مجمع ورابط بمدخل."],
    prerequisitesEn: ["Syscall hello.", "Assembler/linker stages intro."],
    objectivesAr: [
      "تجميع وربط بـGAS وNASM بوعي بالفرق.",
      "فك تجميع تنفيذي وقراءة رموزه.",
      "فحص أقسام ELF وصلاحياتها.",
      "تشخيص خطأ رابط من رسالته.",
    ],
    objectivesEn: [
      "Assemble and link with GAS and NASM knowing differences.",
      "Disassemble an executable and read symbols.",
      "Inspect ELF sections and permissions.",
      "Diagnose linker errors from messages.",
    ],
    explanationAr: [
      "سلسلة الأدوات: مجمع (as أو nasm) ينتج كائنًا، ورابط (ld أو gcc كواجهة) ينتج تنفيذيًا ELF، وأدوات فحص: objdump فك تجميع، readelf أقسام وترويسات، nm رموز، file نوع ملف، strings نصوص مضمنة. gcc واجهة تستدعي الكل بخيارات صحيحة؛ ld مباشرة لبرامج بلا libc.",
      "ملف ELF: ترويسة تعرف معمارية ونقطة دخول، وترويسات برنامج لأقسام تحمل في ذاكرة بصلاحيات، وترويسات أقسام للربط والتصحيح. تنفيذي حديث PIE يبدأ بعناوين صغيرة نسبية ويحمله النظام حيث يشاء مع ASLR.",
      "رموز: T نص عام وt محلي وU غير معرف ينتظر رابطًا وD بيانات. إعادة توطين (Relocation) مواضع يصلحها الرابط عند معرفة عناوين نهائية؛ objdump -dr يعرضها. خطأ multiple definition رمز معرف مرتين، وundefined reference معلن بلا تعريف.",
      "صدق أدوات: على آلة هذا الدرس gcc وobjdump متوفران وشغلناهما، وnasm وgdb غير مثبتين؛ أوامرهما معروضة بتوثيق رسمي وتجربتها على جهازك جزء من التمرين.",
    ],
    explanationEn: [
      "Toolchain: assembler (as or nasm) makes an object, linker (ld or gcc as driver) makes an ELF executable, inspection tools: objdump disassembly, readelf sections/headers, nm symbols, file type, strings embedded text. gcc driver invokes all with correct options; direct ld for no-libc programs.",
      "ELF file: header with architecture and entry point, program headers for segments loaded with permissions, section headers for linking/debugging. Modern PIE executables start at small relative addresses; OS loads them anywhere with ASLR.",
      "Symbols: T global text, t local, U undefined awaiting linker, D data. Relocations are spots the linker patches once final addresses known; objdump -dr shows them. multiple definition means symbol defined twice; undefined reference declared without definition.",
      "Tool honesty: on this lesson's machine gcc and objdump are available and we ran them; nasm and gdb are not installed; their commands come from official docs and trying them on your machine is part of the exercise.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "بناء وفحص hello خطوة خطوة.",
            "شرح: (1) تجميع وربط بلا libc. (2) نوع الملف. (3) فك تجميع Intel. (4) رموز.",
          ],
          en: [
            "Build and inspect hello step by step.",
            "Explanation: (1) Assemble/link no-libc. (2) File type. (3) Intel disassembly. (4) Symbols.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcc -nostdlib -o hello hello.s\nfile hello\nobjdump -d -M intel hello | head -20\nnm hello",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput:
            "ELF 64-bit LSB pie executable, x86-64\n0000000000001000 <_start>: mov rax,0x1 ...",
        },
      },
      {
        title: {
          ar: "أقسام وصلاحيات بـreadelf",
          en: "Sections and permissions with readelf",
        },
        paragraphs: {
          ar: [
            "readelf -S يعرض أقسامًا وأعلامها: A تخصيص وW كتابة وX تنفيذ. .text ‏AX و.rodata ‏A و.data ‏WA. أي قسم WX (كتابة وتنفيذ) علامة خطر أمني تستحق سؤالًا.",
          ],
          en: [
            "readelf -S shows sections and flags: A alloc, W write, X execute. .text AX, .rodata A, .data WA. Any WX section (write+execute) is a security red flag worth questioning.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "readelf -S hello | grep -E 'Name|text|rodata|data|GNU-stack'",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput:
            ".text AX | .rodata A | .note.GNU-stack (non-exec stack)",
        },
      },
      {
        title: {
          ar: "تشخيص أخطاء رابط",
          en: "Diagnosing linker errors",
        },
        paragraphs: {
          ar: [
            "undefined reference to add2: نسيت ملف كائن الدالة أو اسمها مختلف أو static. multiple definition: عرفت الدالة في ملفين. اقرأ اسم الرمز في الرسالة وابحث عنه بـnm في كائناتك قبل تغيير كود.",
          ],
          en: [
            "undefined reference to add2: forgot the function's object, name differs, or static. multiple definition: defined in two files. Read the symbol name and search objects with nm before changing code.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "nm add.o | grep add2     # T add2 = defined here\nnm main.o | grep add2    # U add2 = needed here",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "T defined, U undefined",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خلط صياغة GAS وNASM في ملف",
          en: "Mixing GAS and NASM syntax in one file",
        },
        body: {
          ar: "كل مجمع صياغته؛ حدد امتدادًا وأداة متسقة لفريقك.",
          en: "Each assembler its syntax; pick consistent extension/tool for your team.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قسم WX بلا سبب",
          en: "WX section without reason",
        },
        body: {
          ar: "كتابة وتنفيذ معًا تكسر W^X؛ ابحث عن سبب أو أصلح إعدادات رابط.",
          en: "Write+execute breaks W^X; find reason or fix linker settings.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: افحص تنفيذيًا",
          en: "Exercise 1: inspect an executable",
        },
        prompt: {
          ar: "شغل file وreadelf -h على /bin/ls واذكر معمارية ونوع PIE.",
          en: "Run file and readelf -h on /bin/ls; state architecture and PIE type.",
        },
        requirements: {
          ar: ["Type: DYN يعني PIE غالبًا."],
          en: ["Type DYN usually means PIE."],
        },
        hint: {
          ar: "أدوات قراءة فقط آمنة.",
          en: "Read-only tools are safe.",
        },
        solution: {
          language: "bash",
          code: "file /bin/ls && readelf -h /bin/ls | grep -E 'Class|Type|Machine'",
          explanation: {
            ar: "ELF64, DYN (PIE), x86-64 عادة.",
            en: "ELF64, DYN (PIE), usually x86-64.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: رمز مفقود",
          en: "Exercise 2: missing symbol",
        },
        prompt: {
          ar: "رسالة undefined reference to helper: خطوتا تشخيص؟",
          en: "undefined reference to helper: two diagnostic steps?",
        },
        requirements: {
          ar: ["nm بحثًا عن T helper وفحص أمر ربط."],
          en: ["nm search T helper, check link command."],
        },
        hint: {
          ar: "رمز ثم أمر بناء.",
          en: "Symbol then build command.",
        },
        solution: {
          language: "bash",
          code: "nm *.o | grep helper   # find T definition\n# check helper.o is on the link line",
          explanation: {
            ar: "تشخيص منظم.",
            en: "Systematic diagnosis.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مجمع كائن ورابط تنفيذي وأدوات فحص تقرأ ELF.",
      "رموز T/U وإعادة توطين تشخص أخطاء ربط.",
      "صلاحيات أقسام W^X خط دفاع يفحص.",
    ],
    takeawaysEn: [
      "Assembler object, linker executable, tools read ELF.",
      "T/U symbols and relocations diagnose link errors.",
      "Section W^X permissions are a checkable defence.",
    ],
    glossary: [
      {
        term: "ELF",
        termAr: "صيغة تنفيذي لينكس",
        definition: {
          ar: "ترويسات وأقسام وصلاحيات تحميل.",
          en: "Headers, sections, load permissions.",
        },
      },
      {
        term: "Relocation",
        termAr: "إعادة توطين",
        definition: {
          ar: "موضع يصلح الرابط عنوانه.",
          en: "Spot whose address linker patches.",
        },
      },
      {
        term: "PIE",
        termAr: "تنفيذي مستقل موضع",
        definition: {
          ar: "يحمل في أي عنوان مع ASLR.",
          en: "Loads anywhere with ASLR.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — inspect hello\n# gcc -nostdlib -o hello hello.s\n# objdump -d -M intel hello ; readelf -S hello ; nm hello",
    quiz: [
      {
        questionAr: "objdump -d يعرض؟",
        questionEn: "objdump -d shows?",
        optionsAr: ["فك تجميع شيفرة آلة", "شبكة", "ذاكرة حية", "مصدر C"],
        optionsEn: [
          "Disassembled machine code",
          "Network",
          "Live memory",
          "C source",
        ],
        answer: 0,
        explanationAr: "فك تجميع.",
        explanationEn: "Disassembly.",
      },
      {
        questionAr: "رمز U في nm يعني؟",
        questionEn: "U symbol in nm means?",
        optionsAr: ["معرف", "غير معرف يحتاج رابطًا", "محلي", "بيانات"],
        optionsEn: ["Defined", "Undefined, needs linker", "Local", "Data"],
        answer: 1,
        explanationAr: "ينتظر تعريفًا.",
        explanationEn: "Awaiting definition.",
      },
      {
        questionAr: "قسم .text أعلامه؟",
        questionEn: ".text flags?",
        optionsAr: ["لا شيء", "WA", "AX", "W فقط"],
        optionsEn: ["None", "WA", "AX", "W only"],
        answer: 2,
        explanationAr: "تخصيص وتنفيذ بلا كتابة.",
        explanationEn: "Alloc+execute, no write.",
      },
      {
        questionAr: "PIE يفيد مع؟",
        questionEn: "PIE helps with?",
        optionsAr: ["سرعة قرص", "ترجمة", "ضغط", "ASLR تحميل عشوائي"],
        optionsEn: [
          "Disk speed",
          "Translation",
          "Compression",
          "ASLR randomised loading",
        ],
        answer: 3,
        explanationAr: "موضع تحميل متغير.",
        explanationEn: "Variable load position.",
      },
    ],
  },
  {
    slug: "c-interop-reading-compiler-output",
    titleAr: "الربط بـC وقراءة مخرجات المترجم: -O0 مقابل -O2 وتجميع مضمن بحذر",
    titleEn:
      "C interop and reading compiler output: -O0 vs -O2 and cautious inline assembly",
    summaryAr:
      "دالة تجميع تنادى من C وC تنادى من تجميع، وقراءة -S، ولماذا التجميع المضمن آخر حل.",
    summaryEn:
      "Assembly called from C and C called from assembly, reading -S output, and why inline assembly is a last resort.",
    duration: "75 دقيقة",
    source: "https://gcc.gnu.org/onlinedocs/gcc/Extended-Asm.html",
    prerequisitesAr: ["اتفاقية System V كاملة.", "أدوات objdump وgcc -S."],
    prerequisitesEn: ["Full System V convention.", "objdump and gcc -S tools."],
    objectivesAr: [
      "ربط تجميع وC باتجاهين بأمان اتفاقية.",
      "قراءة مخرجات -O0 و-O2 ومقارنتها.",
      "تفسير تحويلات مترجم شائعة.",
      "الحكم على تجميع مضمن وقيوده.",
    ],
    objectivesEn: [
      "Link assembly and C both ways safely by convention.",
      "Read and compare -O0 and -O2 output.",
      "Interpret common compiler transformations.",
      "Judge inline assembly and its constraints.",
    ],
    explanationAr: [
      "ربط الاتجاهين عقد واحد: اتفاقية System V. دالة تجميع تعلن في C ببروتوتايب وتنادى عاديًا؛ ودالة C كـprintf تنادى من تجميع بوسائط سجلات ومحاذاة وal=0 لمتغيرة بلا عائم. لا سحر: رموز واتفاقية.",
      "gcc -S يولد تجميعًا من C: ‏-O0 حرفي بطيء بإطار ومحليات ذاكرة لتصحيح سهل، و-O2 سجلات وحذف ميت وإعادة ترتيب. قراءة -O2 مهارة تحقق أداء وأمن: هل حذف فحصًا؟ هل حول قسمة لضرب وإزاحة؟",
      "تحويلات تراها: ضرب ثابت صغير lea وإزاحات، وقسمة على ثابت ضرب سحري، وحلقة مؤشر نهاية، وذيل نداء قفزًا، وفحص حدود محذوف إن أثبت المترجم أمانه. لا تفترض شيفرة مصدرك تنفذ حرفيًا؛ السلوك معرّف لا التعليمات.",
      "تجميع مضمن (Inline Assembly) بقيود GCC: آخر حل لتعليمة خاصة كـcpuid أو rdtsc، لأنه يكسر تحسين مترجم وقابلية نقل ويحتاج قيودًا وclobbers صحيحة وإلا أخطاء صامتة. بدائل: intrinsics أو دالة تجميع منفصلة أو مكتبة.",
    ],
    explanationEn: [
      "Both directions are one contract: System V. An assembly function is declared in C by prototype and called normally; a C function like printf is called from assembly with register arguments, alignment, al=0 for variadic without floating. No magic: symbols and convention.",
      "gcc -S generates assembly from C: -O0 literal and slow with frame and memory locals for easy debugging; -O2 registers, dead-code removal, reordering. Reading -O2 verifies performance and security: did it drop a check? Turn division into multiply-shift?",
      "Transformations you will see: small constant multiply as lea/shifts, division by constant as magic multiply, end-pointer loops, tail call as jump, bounds check removed if proven safe. Never assume source executes literally; behaviour is defined, not instructions.",
      "Inline assembly with GCC constraints: last resort for special instructions like cpuid or rdtsc, since it breaks optimisation and portability and needs correct constraints/clobbers or silent bugs. Alternatives: intrinsics, separate assembly function, or library.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تجميع ينادي printf.",
            "شرح: (1) إطار ومحاذاة. (2) rdi عنوان صيغة RIP-relative. (3) rsi قيمة 42. (4) al=0 لا عائم متغير. (5) call printf.",
          ],
          en: [
            "Assembly calling printf.",
            "Explanation: (1) Frame and alignment. (2) rdi format address RIP-relative. (3) rsi value 42. (4) al=0 no variadic floating. (5) call printf.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            '    .global main\n    .text\nmain:\n    push rbp\n    mov rbp, rsp\n    lea fmt(%rip), %rdi\n    mov $42, %rsi\n    xor %eax, %eax\n    call printf\n    xor %eax, %eax\n    pop rbp\n    ret\n    .section .rodata\nfmt: .asciz "answer=%ld\\n"\n    .section .note.GNU-stack,"",@progbits',
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "answer=42",
        },
      },
      {
        title: {
          ar: "‏-O0 مقابل -O2 لدالة جمع",
          en: "-O0 vs -O2 for a sum function",
        },
        paragraphs: {
          ar: [
            "‏-O0 يخزن وسائط ومحليات في إطار ويعيد تحميلها؛ ‏-O2 نسخة مؤشر النهاية التي رأيناها. قارن عدد تعليمات ووصولات ذاكرة بنفسك بأمرين.",
          ],
          en: [
            "-O0 stores arguments and locals in a frame reloading them; -O2 is the end-pointer version we saw. Compare instruction and memory-access counts yourself with two commands.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcc -O0 -S -masm=intel sum.c -o sum_O0.s\ngcc -O2 -S -masm=intel sum.c -o sum_O2.s\nwc -l sum_O0.s sum_O2.s",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "O2 markedly shorter, no frame",
        },
      },
      {
        title: {
          ar: "تجميع مضمن بقيود صحيحة",
          en: "Inline assembly with correct constraints",
        },
        paragraphs: {
          ar: [
            "قراءة عداد طوابع زمنية مثال مشروع نادر. قيود =r مخرج وclobber ذاكرة عند الحاجة. إن لم تفهم كل قيد لا تكتب مضمنًا؛ استخدم intrinsic أو دالة منفصلة.",
          ],
          en: [
            "Reading timestamp counter is a rare legitimate case. Constraints =r output, memory clobber when needed. If you do not understand every constraint, do not write inline asm; use an intrinsic or separate function.",
          ],
        },
        code: {
          language: "c",
          snippet:
            "#include <x86intrin.h>\nunsigned long long t = __rdtsc();  /* intrinsic preferred */",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "timestamp read via intrinsic",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان al=0 قبل printf",
          en: "Forgetting al=0 before printf",
        },
        body: {
          ar: "printf تقرأ عدد سجلات عائمة من al؛ قيمة عشوائية قد تنهار أو تطبع قمامة.",
          en: "printf reads vector count from al; garbage may crash or print nonsense.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مضمن بلا clobbers صحيحة",
          en: "Inline asm without correct clobbers",
        },
        body: {
          ar: "المترجم يفترض سجلات لم تتغير فيولد شيفرة خاطئة بصمت.",
          en: "Compiler assumes registers unchanged, generating silently wrong code.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قارن مخرجات",
          en: "Exercise 1: compare outputs",
        },
        prompt: {
          ar: "ولد -O0 و-O2 لدالة ضرب في 10 واذكر تحويلًا واحدًا.",
          en: "Generate -O0/-O2 for multiply-by-10, name one transformation.",
        },
        requirements: {
          ar: ["lea وإزاحات بدل imul غالبًا."],
          en: ["lea/shifts instead of imul usually."],
        },
        hint: {
          ar: "ابحث عن lea.",
          en: "Look for lea.",
        },
        solution: {
          language: "bash",
          code: "gcc -O2 -S -masm=intel -o - mul.c | grep -E 'lea|imul|shl'",
          explanation: {
            ar: "lea [rdi+rdi*4] ثم add.",
            en: "lea [rdi+rdi*4] then add.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حكم مضمن",
          en: "Exercise 2: judge inline",
        },
        prompt: {
          ar: "فريق يقترح مضمنًا لجمع عادي أسرع: حكمك؟",
          en: "Team proposes inline asm for plain addition, faster: verdict?",
        },
        requirements: {
          ar: ["المترجم يعرف الجمع؛ مضمن يضر تحسينًا ونقلًا."],
          en: [
            "Compiler knows addition; inline harms optimisation/portability.",
          ],
        },
        hint: {
          ar: "قس أولًا وارفض بلا دليل.",
          en: "Measure first, reject without evidence.",
        },
        solution: {
          language: "text",
          code: "Reject: compiler emits optimal add; inline blocks optimisation",
          explanation: {
            ar: "حكم مهني.",
            en: "Professional verdict.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ربط C وتجميع عقد اتفاقية واحد باتجاهين.",
      "قراءة -O2 تحقق أداء وأمن لا فضول.",
      "مضمن آخر حل وبقيود كاملة أو لا.",
    ],
    takeawaysEn: [
      "C/assembly linking is one convention contract both ways.",
      "Reading -O2 verifies performance and security.",
      "Inline asm last resort, full constraints or none.",
    ],
    glossary: [
      {
        term: "Intrinsic",
        termAr: "دالة جوهرية",
        definition: {
          ar: "واجهة C لتعليمة خاصة يفهمها مترجم.",
          en: "C interface to special instruction compiler knows.",
        },
      },
      {
        term: "Clobber",
        termAr: "قائمة تدمير",
        definition: {
          ar: "سجلات يدمرها مضمن يعلنها للمترجم.",
          en: "Registers inline asm destroys, declared to compiler.",
        },
      },
      {
        term: "Tail call",
        termAr: "نداء ذيلي",
        definition: {
          ar: "نداء أخير يصبح قفزًا بلا إطار جديد.",
          en: "Final call becomes jump, no new frame.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — asm calls printf\n# lea fmt(%rip),%rdi / mov $42,%rsi / xor %eax,%eax / call printf",
    quiz: [
      {
        questionAr: "قبل printf من تجميع al يجب؟",
        questionEn: "Before printf from assembly, al must be?",
        optionsAr: ["0 بلا عائم", "42", "غير مهم", "1"],
        optionsEn: ["0 without floating", "42", "Irrelevant", "1"],
        answer: 0,
        explanationAr: "عدد سجلات xmm.",
        explanationEn: "xmm register count.",
      },
      {
        questionAr: "‏-O0 يتميز بـ؟",
        questionEn: "-O0 is characterised by?",
        optionsAr: [
          "سجلات فقط",
          "إطار ومحليات ذاكرة حرفية",
          "حذف دوال",
          "متجهات",
        ],
        optionsEn: [
          "Registers only",
          "Frame and literal memory locals",
          "Function deletion",
          "Vectors",
        ],
        answer: 1,
        explanationAr: "لتصحيح سهل.",
        explanationEn: "For easy debugging.",
      },
      {
        questionAr: "ضرب في 10 بـ-O2 غالبًا؟",
        questionEn: "Multiply by 10 at -O2 usually?",
        optionsAr: ["syscall", "idiv", "lea وإزاحات", "حلقة جمع"],
        optionsEn: ["syscall", "idiv", "lea and shifts", "Add loop"],
        answer: 2,
        explanationAr: "حساب عنوان رخيص.",
        explanationEn: "Cheap address arithmetic.",
      },
      {
        questionAr: "مضمن لجمع عادي؟",
        questionEn: "Inline asm for plain addition?",
        optionsAr: [
          "مطلوب",
          "آمن بلا قيود",
          "أسرع دائمًا",
          "مرفوض بلا قياس ودليل",
        ],
        optionsEn: [
          "Required",
          "Safe without constraints",
          "Always faster",
          "Rejected without measurement/evidence",
        ],
        answer: 3,
        explanationAr: "المترجم أمثل.",
        explanationEn: "Compiler optimal.",
      },
    ],
  },
  {
    slug: "debugging-defensive-security-assembly",
    titleAr: "التصحيح والأمان الدفاعي بالتجميع: gdb وsegfault وNX وكناري وASLR",
    titleEn:
      "Debugging and defensive security in assembly: gdb, segfaults, NX, canaries, ASLR",
    summaryAr:
      "تشخيص انهيار بسجلات وفك تجميع، ودفاعات حديثة تفهمها لتحمي كودك في مختبرات مصرحة فقط.",
    summaryEn:
      "Diagnosing crashes with registers and disassembly, and modern defences to protect your code, authorised labs only.",
    duration: "75 دقيقة",
    source: "https://sourceware.org/gdb/current/onlinedocs/gdb/",
    prerequisitesAr: ["إطارات مكدس وتجاوز محلية.", "أقسام ELF وصلاحيات."],
    prerequisitesEn: [
      "Stack frames and local overflow.",
      "ELF sections and permissions.",
    ],
    objectivesAr: [
      "تشخيص segfault من عنوان وسجلات.",
      "استخدام gdb بأساسيات نقطة توقف وخطوة.",
      "شرح NX وكناري وASLR/PIE وRELRO دفاعيًا.",
      "كتابة كود تجميع وC بحدود آمنة.",
    ],
    objectivesEn: [
      "Diagnose a segfault from address and registers.",
      "Use gdb basics: breakpoint and step.",
      "Explain NX, canary, ASLR/PIE, RELRO defensively.",
      "Write bounds-safe assembly and C code.",
    ],
    explanationAr: [
      "segfault إشارة SIGSEGV عند وصول ذاكرة غير مهيأة أو صلاحية خاطئة: مؤشر فارغ، خارج حدود بعيد، كتابة .rodata، تنفيذ بيانات، مكدس فائض. التشخيص: أين rip؟ ما عنوان الوصول؟ أي سجل يحمل مؤشرًا فاسدًا؟ فك تجميع حول rip وافحص سجلات ومكدسًا.",
      "gdb أساسيات: break main وrun وstepi تعليمة وinfo registers وx/i $pc تعليمة حالية وbt سلسلة نداءات وx/16gx $rsp مكدس. ترجمة بـ-g لرموز وأسطر. على آلة الدرس gdb غير مثبت؛ الأوامر بتوثيق رسمي وتجربتها تمرينك.",
      "دفاعات طبقات: NX/DEP بيانات لا تنفذ، كناري مكدس يكشف تجاوزًا قبل ret، ASLR مع PIE عناوين عشوائية، RELRO جدول إعادة توطين للقراءة بعد ربط، Fortify فحوص مكتبة، وحدود كود صريحة أولًا. كل طبقة ترفع كلفة خطأ ولا تلغي إصلاح سببه.",
      "حدود أخلاقية وقانونية صريحة: هذا فهم دفاعي لحماية كودك وأنظمتك ومختبرات مصرحة لك. لا تجرب على أنظمة غيرك دون إذن مكتوب؛ المهارة المهنية إصلاح ثغرة وإثبات إغلاقها باختبار.",
    ],
    explanationEn: [
      "A segfault is SIGSEGV on unmapped memory or wrong permission: null pointer, far out of bounds, writing .rodata, executing data, stack overflow. Diagnose: where is rip? What access address? Which register holds a corrupt pointer? Disassemble around rip, inspect registers and stack.",
      "gdb basics: break main, run, stepi one instruction, info registers, x/i $pc current instruction, bt call chain, x/16gx $rsp stack. Compile with -g for symbols/lines. gdb is not installed on this lesson's machine; commands from official docs, trying them is your exercise.",
      "Layered defences: NX/DEP data not executable, stack canary detects overflow before ret, ASLR with PIE randomises addresses, RELRO makes relocation table read-only after linking, Fortify library checks, explicit code bounds first. Each layer raises bug cost, none replaces fixing the cause.",
      "Explicit ethical/legal boundary: this is defensive understanding to protect your code, your systems, and labs authorised for you. Never test on others' systems without written permission; professional skill is fixing a flaw and proving closure with a test.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "انهيار مؤشر فارغ وتشخيصه.",
            "شرح: (1) rax صفر. (2) قراءة [rax] عنوان صفر غير مهيأ. (3) SIGSEGV وrip عند mov. الإصلاح فحص صفر قبل وصول لا معالج إشارة يخفي خطأ.",
          ],
          en: [
            "Null-pointer crash and diagnosis.",
            "Explanation: (1) rax zero. (2) Reading [rax] address zero unmapped. (3) SIGSEGV, rip at mov. Fix is a null check before access, not a signal handler hiding the bug.",
          ],
        },
        code: {
          language: "asm",
          snippet: "xor eax, eax\nmov rax, [rax]   ; SIGSEGV: read address 0",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "Segmentation fault (diagnosed: null dereference)",
        },
      },
      {
        title: {
          ar: "جلسة gdb أساسية",
          en: "Basic gdb session",
        },
        paragraphs: {
          ar: [
            "أوامر تشخيص يومية. ابنِ بـ-g -O0 للتعلم ثم قارن -O2 حيث متغيرات قد تحسّن بعيدًا.",
          ],
          en: [
            "Daily diagnosis commands. Build -g -O0 for learning, then compare -O2 where variables may be optimised away.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcc -g -O0 -o prog prog.c main.c\ngdb ./prog\n(gdb) break main\n(gdb) run\n(gdb) info registers\n(gdb) x/i $pc\n(gdb) stepi\n(gdb) bt",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput:
            "breakpoint, registers, current instruction, backtrace",
        },
      },
      {
        title: {
          ar: "فحص دفاعات تنفيذي",
          en: "Checking executable defences",
        },
        paragraphs: {
          ar: [
            "أدوات مثل checksec تعرض NX وكناري وPIE وRELRO؛ وreadelf يريك GNU_STACK غير تنفيذي وأقسامًا. اجعل فحص الدفاعات جزء بناء CI لا اكتشافًا بعد حادث.",
          ],
          en: [
            "Tools like checksec show NX, canary, PIE, RELRO; readelf shows non-executable GNU_STACK and sections. Make defence checks part of CI builds, not post-incident discovery.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "readelf -W -l ./hello | grep -A1 GNU_STACK\n# GNU_STACK ... RW  (not RWE) = non-executable stack",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "RW stack: NX in effect",
        },
        table: {
          title: {
            ar: "دفاعات طبقات",
            en: "Layered defences",
          },
          headers: {
            ar: ["الدفاع", "يمنع/يكشف"],
            en: ["Defence", "Prevents/detects"],
          },
          rows: [
            {
              cellsAr: ["NX/DEP", "تنفيذ بيانات"],
              cellsEn: ["NX/DEP", "Executing data"],
            },
            {
              cellsAr: ["كناري مكدس", "تجاوز محلية قبل ret"],
              cellsEn: ["Stack canary", "Local overflow before ret"],
            },
            {
              cellsAr: ["ASLR+PIE", "عناوين متوقعة"],
              cellsEn: ["ASLR+PIE", "Predictable addresses"],
            },
            {
              cellsAr: ["حدود كود", "سبب الثغرة نفسه"],
              cellsEn: ["Code bounds", "The flaw's cause itself"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "إخفاء segfault بمعالج إشارة",
          en: "Hiding segfault with a signal handler",
        },
        body: {
          ar: "السبب يبقى وبيانات تفسد؛ أصلح مؤشرًا وحدودًا واختبر.",
          en: "Cause remains, data corrupts; fix pointer/bounds and test.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تعطيل دفاعات لسرعة مزعومة",
          en: "Disabling defences for claimed speed",
        },
        body: {
          ar: "لا تعطل كناري أو NX بلا قياس ومراجعة أمن؛ كلفتهما ضئيلة غالبًا.",
          en: "Never disable canary/NX without measurement and security review; cost is usually tiny.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شخّص",
          en: "Exercise 1: diagnose",
        },
        prompt: {
          ar: "rip عند mov rax,[rdi] وrdi=0: سبب وإصلاح؟",
          en: "rip at mov rax,[rdi], rdi=0: cause and fix?",
        },
        requirements: {
          ar: ["فارغ؛ فحص قبل وصول."],
          en: ["Null; check before access."],
        },
        hint: {
          ar: "عنوان وصول صفر.",
          en: "Access address zero.",
        },
        solution: {
          language: "c",
          code: "if (!p) return -1;\nreturn *p;",
          explanation: {
            ar: "فحص فارغ أولًا.",
            en: "Null check first.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: افحص دفاعًا",
          en: "Exercise 2: check a defence",
        },
        prompt: {
          ar: "كيف تتحقق أن مكدس تنفيذيك غير قابل للتنفيذ؟",
          en: "How verify your executable stack is non-executable?",
        },
        requirements: {
          ar: ["readelf GNU_STACK بلا E."],
          en: ["readelf GNU_STACK without E."],
        },
        hint: {
          ar: "صلاحية RW لا RWE.",
          en: "RW not RWE.",
        },
        solution: {
          language: "bash",
          code: "readelf -W -l ./prog | grep GNU_STACK",
          explanation: {
            ar: "RW بلا E يعني NX.",
            en: "RW without E means NX.",
          },
        },
      },
    ],
    takeawaysAr: [
      "segfault يشخص بـrip وعنوان وصول وسجلات.",
      "دفاعات طبقات: NX وكناري وASLR وحدود أولًا.",
      "دفاعي فقط: كودك ومختبر مصرح.",
    ],
    takeawaysEn: [
      "Segfault diagnosed by rip, access address, registers.",
      "Layered defences: NX, canary, ASLR, bounds first.",
      "Defensive only: your code, authorised lab.",
    ],
    glossary: [
      {
        term: "NX/DEP",
        termAr: "منع تنفيذ بيانات",
        definition: {
          ar: "صفحات بيانات بلا صلاحية تنفيذ.",
          en: "Data pages without execute permission.",
        },
      },
      {
        term: "ASLR",
        termAr: "عشوائية عناوين",
        definition: {
          ar: "تحميل بعناوين متغيرة كل تشغيل.",
          en: "Load addresses randomised per run.",
        },
      },
      {
        term: "RELRO",
        termAr: "إعادة توطين للقراءة",
        definition: {
          ar: "جدول ربط يصبح قراءة بعد حسم.",
          en: "Link table read-only after resolution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — diagnose crash\n# gdb: break main / run / info registers / x/i $pc / bt",
    quiz: [
      {
        questionAr: "قراءة [rax] وrax=0 تعطي؟",
        questionEn: "Reading [rax] with rax=0 gives?",
        optionsAr: ["SIGSEGV", "قفزًا", "كناري", "صفرًا"],
        optionsEn: ["SIGSEGV", "Jump", "Canary", "Zero"],
        answer: 0,
        explanationAr: "عنوان صفر غير مهيأ.",
        explanationEn: "Address zero unmapped.",
      },
      {
        questionAr: "كناري مكدس يكشف؟",
        questionEn: "Stack canary detects?",
        optionsAr: ["بطء", "تجاوز محلية قبل ret", "تسرب ذاكرة", "فيض عدد"],
        optionsEn: [
          "Slowness",
          "Local overflow before ret",
          "Memory leak",
          "Integer overflow",
        ],
        answer: 1,
        explanationAr: "قيمة سرية تفسد بالتجاوز.",
        explanationEn: "Secret value corrupted by overflow.",
      },
      {
        questionAr: "ASLR يحتاج تنفيذيًا؟",
        questionEn: "ASLR needs executable to be?",
        optionsAr: ["بلا رموز", "ثابتًا", "PIE مستقل موضع", "مضغوطًا"],
        optionsEn: [
          "Symbol-free",
          "Fixed",
          "PIE position-independent",
          "Compressed",
        ],
        answer: 2,
        explanationAr: "تحميل أي عنوان.",
        explanationEn: "Load anywhere.",
      },
      {
        questionAr: "تجربة على نظام غيرك؟",
        questionEn: "Testing on someone else's system?",
        optionsAr: ["إن لم تضر", "ليلًا فقط", "لتعلم", "ممنوعة دون إذن مكتوب"],
        optionsEn: [
          "If harmless",
          "Only at night",
          "For learning",
          "Forbidden without written permission",
        ],
        answer: 3,
        explanationAr: "حد قانوني وأخلاقي.",
        explanationEn: "Legal/ethical boundary.",
      },
    ],
  },
  {
    slug: "simd-performance-reading-assembly",
    titleAr: "الأداء وقراءة التجميع: SIMD ومتجهات وذاكرة مخبئية وقياس لا تخمين",
    titleEn:
      "Performance and reading assembly: SIMD, vectors, cache, and measuring not guessing",
    summaryAr:
      "xmm وعمليات متوازية، ومحاذاة، ومحلية ذاكرة، وقاعدة قس قبل تحسين يدوي.",
    summaryEn:
      "xmm parallel operations, alignment, memory locality, and the rule: measure before hand-optimising.",
    duration: "70 دقيقة",
    source:
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html",
    prerequisitesAr: ["حلقات ومصفوفات.", "سجلات متجهية بمدخل."],
    prerequisitesEn: ["Loops and arrays.", "Vector registers intro."],
    objectivesAr: [
      "شرح SIMD ومتى يسرع فعلًا.",
      "قراءة تعليمات xmm في مخرجات مترجم.",
      "ربط محلية ذاكرة بأداء حلقة.",
      "قياس قبل وبعد بمنهج سليم.",
    ],
    objectivesEn: [
      "Explain SIMD and when it truly speeds up.",
      "Read xmm instructions in compiler output.",
      "Connect memory locality to loop performance.",
      "Measure before/after soundly.",
    ],
    explanationAr: [
      "SIMD تعليمة واحدة على بيانات متعددة: سجل xmm ‏128 بت يحمل أربعة float أو عددين long ويجمعها دفعة. ymm ‏256 وzmm ‏512 أوسع بمعالجات داعمة. مترجم -O3 -march=native يوجه حلقات بسيطة تلقائيًا غالبًا؛ دورك كتابة حلقة قابلة توجيه وقياس.",
      "تعليمات تراها: movaps/movups تحميل متجهي (محاذى/غير محاذى)، addps جمع float متوازٍ، paddq جمع صحيح، وخلطات shuffles لإعادة ترتيب. محاذاة بيانات 16/32 بايتًا تساعد؛ غير المحاذى الحديث سريع غالبًا لكن عبر حدود صفحات يكلف.",
      "ذاكرة مخبئية (Cache) غالبًا أهم من تعليمات: وصول متسلسل لمصفوفة يجلب خطوط 64 بايتًا تستغل كاملة، وقفز عشوائي يهدرها. حلقة تجميع عبقرية على بيانات مبعثرة تخسر أمام C بسيطة على بيانات مرتبة.",
      "قياس سليم: زمن متكرر ووسيط، وبيانات واقعية حجمًا، ومنع حذف مترجم بناتج يستخدم، ومقارنة على عتاد هدف. تحسين بلا قياس تخمين متنكر.",
    ],
    explanationEn: [
      "SIMD is one instruction on multiple data: an xmm 128-bit register holds four floats or two longs added at once. ymm 256 and zmm 512 wider on supporting CPUs. Compiler -O3 -march=native often auto-vectorises simple loops; your job is vectorisable loops and measurement.",
      "Instructions you will see: movaps/movups vector loads (aligned/unaligned), addps parallel float add, paddq integer add, shuffles reordering. Aligning data 16/32 bytes helps; modern unaligned is usually fast but crossing pages costs.",
      "Cache often matters more than instructions: sequential array access fetches 64-byte lines fully used; random jumps waste them. A brilliant assembly loop on scattered data loses to simple C on ordered data.",
      "Sound measurement: repeated timing with median, realistic data size, prevent compiler elimination by using results, compare on target hardware. Optimisation without measurement is disguised guessing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "جمع متجهين float.",
            "شرح: (1) حمل أربعة float من a. (2) اجمع أربعة من b متوازيًا. (3) خزن أربعة في c. تعليمة جمع واحدة لأربعة أعداد.",
          ],
          en: [
            "Adding two float vectors.",
            "Explanation: (1) Load four floats from a. (2) Add four from b in parallel. (3) Store four to c. One add instruction for four numbers.",
          ],
        },
        code: {
          language: "asm",
          snippet:
            "movups xmm0, [rdi]   ; a[0..3]\naddps xmm0, [rsi]    ; + b[0..3]\nmovups [rdx], xmm0   ; c[0..3]\nret",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "4 floats added in one addps",
        },
      },
      {
        title: {
          ar: "توجيه تلقائي من مترجم",
          en: "Compiler auto-vectorisation",
        },
        paragraphs: {
          ar: [
            "حلقة C بسيطة بـ-O3 -march=native قد تصبح تعليمات ymm. افحص مخرجات ولا تكتب SIMD يدويًا إلا بعد إثبات عنق زجاجة وقياس مكسب.",
          ],
          en: [
            "Simple C loop with -O3 -march=native may become ymm instructions. Inspect output; hand-write SIMD only after proving a bottleneck and measuring gain.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcc -O3 -march=native -S -masm=intel vec.c -o - | grep -E 'ymm|addps|vmov'",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "vector instructions if vectorised",
        },
      },
      {
        title: {
          ar: "قياس بلا خداع",
          en: "Measuring without self-deception",
        },
        paragraphs: {
          ar: [
            "كرر وخذ وسيطًا وامنع حذف ناتج. قارن نسخًا بنفس بيانات وعتاد، وسجل إعدادات مترجم مع نتيجة لتعاد.",
          ],
          en: [
            "Repeat, take median, prevent result elimination. Compare versions on same data/hardware, record compiler flags with results for reproducibility.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "for i in 1 2 3 4 5; do /usr/bin/time -f '%e' ./bench; done\n# report median, flags, data size, CPU",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "median of 5 runs reported",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "SIMD يدوي قبل قياس",
          en: "Hand SIMD before measuring",
        },
        body: {
          ar: "قد لا يكون عنق زجاجة وتخسر قابلية نقل؛ قس وافحص توجيه مترجم أولًا.",
          en: "May not be bottleneck and loses portability; measure and check auto-vectorisation first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بيانات صغيرة في قياس",
          en: "Tiny data in benchmarks",
        },
        body: {
          ar: "تقع في مخبئية وتخفي كلفة ذاكرة واقعية؛ قس بأحجام إنتاج.",
          en: "Fits cache hiding real memory cost; measure production sizes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: احسب عرضًا",
          en: "Exercise 1: compute width",
        },
        prompt: {
          ar: "كم double في ymm ‏256 بت؟",
          en: "How many doubles in 256-bit ymm?",
        },
        requirements: {
          ar: ["256/64=4."],
          en: ["256/64=4."],
        },
        hint: {
          ar: "اقسم عرضًا على حجم عنصر.",
          en: "Divide width by element size.",
        },
        solution: {
          language: "text",
          code: "4 doubles",
          explanation: {
            ar: "أربعة.",
            en: "Four.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محلية",
          en: "Exercise 2: locality",
        },
        prompt: {
          ar: "لماذا جمع مصفوفة متسلسل أسرع من قفز عشوائي بنفس عدد عناصر؟",
          en: "Why sequential array sum beats random jumps, same count?",
        },
        requirements: {
          ar: ["خطوط مخبئية تستغل كاملة."],
          en: ["Cache lines fully used."],
        },
        hint: {
          ar: "جلب مسبق وخطوط كاملة.",
          en: "Prefetch and full lines.",
        },
        solution: {
          language: "text",
          code: "Sequential access uses full 64-byte cache lines and prefetches",
          explanation: {
            ar: "محلية مكانية.",
            en: "Spatial locality.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SIMD توازي بيانات والمترجم يوجه غالبًا.",
      "مخبئية ومحلية قد تفوق تعليمات ذكية.",
      "قس بوسيط وبيانات واقعية قبل تحسين.",
    ],
    takeawaysEn: [
      "SIMD data parallelism; compiler often vectorises.",
      "Cache/locality can beat clever instructions.",
      "Measure with median and realistic data first.",
    ],
    glossary: [
      {
        term: "SIMD",
        termAr: "تعليمة واحدة بيانات متعددة",
        definition: {
          ar: "عملية متوازية على عناصر متجه.",
          en: "Parallel operation on vector elements.",
        },
      },
      {
        term: "Cache line",
        termAr: "خط مخبئية",
        definition: {
          ar: "وحدة جلب ذاكرة 64 بايتًا غالبًا.",
          en: "Memory fetch unit, usually 64 bytes.",
        },
      },
      {
        term: "Auto-vectorisation",
        termAr: "توجيه تلقائي",
        definition: {
          ar: "مترجم يحول حلقة لتعليمات متجهية.",
          en: "Compiler turning loop into vector instructions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — SIMD float add\n# movups xmm0,[rdi] / addps xmm0,[rsi] / movups [rdx],xmm0",
    quiz: [
      {
        questionAr: "xmm ‏128 بت يحمل float كم؟",
        questionEn: "How many floats in 128-bit xmm?",
        optionsAr: ["4", "8", "16", "2"],
        optionsEn: ["4", "8", "16", "2"],
        answer: 0,
        explanationAr: "128/32.",
        explanationEn: "128/32.",
      },
      {
        questionAr: "addps تجمع؟",
        questionEn: "addps adds?",
        optionsAr: ["عددًا واحدًا", "float متوازية", "عناوين", "نصوص"],
        optionsEn: ["One number", "Parallel floats", "Addresses", "Strings"],
        answer: 1,
        explanationAr: "SIMD عائم.",
        explanationEn: "Floating SIMD.",
      },
      {
        questionAr: "أهم غالبًا من تعليمة ذكية؟",
        questionEn: "Often more important than clever instruction?",
        optionsAr: ["حجم مصدر", "اسم متغير", "محلية ذاكرة ومخبئية", "تعليقات"],
        optionsEn: [
          "Source size",
          "Variable name",
          "Memory locality/cache",
          "Comments",
        ],
        answer: 2,
        explanationAr: "وصول متسلسل.",
        explanationEn: "Sequential access.",
      },
      {
        questionAr: "قبل تحسين يدوي؟",
        questionEn: "Before hand-optimising?",
        optionsAr: ["حذف اختبارات", "تعطيل دفاعات", "تخمين", "قياس عنق زجاجة"],
        optionsEn: [
          "Delete tests",
          "Disable defences",
          "Guess",
          "Measure bottleneck",
        ],
        answer: 3,
        explanationAr: "قياس أولًا.",
        explanationEn: "Measure first.",
      },
    ],
  },
  {
    slug: "capstone-assembly-library-cli",
    titleAr: "المشروع الختامي: مكتبة تجميع وبرنامج سطر أوامر مختبر ومقاس",
    titleEn:
      "Capstone: a tested, measured assembly library and command-line program",
    summaryAr:
      "بناء my_strlen وsum وmax وprint بنداء نظام، واختبارات C وMakefile وسلّم 100 نقطة وبوابات وحدات 60%.",
    summaryEn:
      "Build my_strlen, sum, max, and syscall print, with C tests, Makefile, 100-point rubric, and 60% unit gates.",
    duration: "180 دقيقة",
    source: "https://refspecs.linuxfoundation.org/elf/x86_64-abi-0.99.pdf",
    prerequisitesAr: [
      "كل وحدات الكورس وبواباتها 60% على الأقل.",
      "أدوات gcc وobjdump وMakefile أساسي.",
    ],
    prerequisitesEn: [
      "All course units with at least 60% gates.",
      "gcc, objdump, and basic Makefile.",
    ],
    objectivesAr: [
      "تنفيذ مكتبة تجميع باتفاقية صحيحة كاملة.",
      "اختبار حدود صفر وسالب وطويل آليًا.",
      "بناء CLI يطبع بنداء نظام أو printf بوعي.",
      "توثيق قياس ودفاعات وحدود مشروع.",
    ],
    objectivesEn: [
      "Implement an assembly library with fully correct convention.",
      "Automatically test zero, negative, long bounds.",
      "Build a CLI printing via syscall or printf deliberately.",
      "Document measurement, defences, and project limits.",
    ],
    explanationAr: [
      "مشروع ختامي يجمع الكورس: مكتبة libsanad_asm فيها my_strlen وsum_i64 وmax_i64 وcount_positive بالتجميع، وبرنامج CLI يقرأ أعدادًا من وسائط ويطبع مجموعها وأكبرها، واختبارات C آلية، وMakefile يبني ويختبر ويفحص دفاعات.",
      "متطلبات صارمة: اتفاقية System V كاملة (محفوظات ومحاذاة)، وحدود آمنة (n<=0 يعيد صفرًا أو خطأ موثقًا، نص فارغ طوله صفر)، وبلا تجميع مضمن، وقسم GNU-stack غير تنفيذي، وبناء بـ-Wall -Wextra للجزء C.",
      "اختبارات قبول: قيم معروفة (مجموع 10+20+12=42)، وحالات حدية، ومقارنة بمكتبة C مرجعية على بيانات عشوائية بذرة ثابتة، وفحص objdump أن دوال ورقية بلا إطار غير لازم، وقياس sum مقابل C ‏-O2 بوسيط خمس جولات وتفسير فرق بلا ادعاءات.",
      "سلّم 100: صحة وحدود 35، اتفاقية ومحاذاة 20، اختبارات آلية 20، أدوات وتوثيق بناء 10، أمان دفاعي وفحص دفاعات 10، قياس صادق 5. بوابات وحدات الكورس 60% ووسام إتقان 85% كمنصة سند. قدم مستودعًا بتاريخ Git ورسائل واضحة وREADME عربي/إنجليزي.",
    ],
    explanationEn: [
      "Capstone integrating the course: libsanad_asm with my_strlen, sum_i64, max_i64, count_positive in assembly; a CLI reading numbers from arguments printing sum and max; automated C tests; Makefile building, testing, checking defences.",
      "Strict requirements: full System V convention (saved registers, alignment), safe bounds (n<=0 returns zero or documented error, empty string length zero), no inline assembly, non-executable GNU-stack section, C part built -Wall -Wextra.",
      "Acceptance tests: known values (10+20+12=42), edge cases, comparison against reference C on seeded random data, objdump check that leaf functions lack needless frames, sum measured versus C -O2 median of five with explained difference, no inflated claims.",
      "100-point rubric: correctness/bounds 35, convention/alignment 20, automated tests 20, tools/build docs 10, defensive security/defence checks 10, honest measurement 5. Course unit gates 60%, mastery badge 85% per Sanad platform. Submit a Git repository with clear commits and Arabic/English README.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "هيكل مشروع وMakefile.",
            "شرح: (1) أهداف بناء واختبار وفحص. (2) أعلام تحذير للجزء C. (3) اختبار يشغل ثنائي اختبارات ويعيد رمز خروج.",
          ],
          en: [
            "Project skeleton and Makefile.",
            "Explanation: (1) Build, test, check targets. (2) Warning flags for C part. (3) Test runs test binary returning exit code.",
          ],
        },
        code: {
          language: "make",
          snippet:
            "CC=gcc\nCFLAGS=-Wall -Wextra -O2\nall: cli test_asm\ncli: main.c lib.o\n\t$(CC) $(CFLAGS) -o cli main.c lib.o\ntest_asm: test.c lib.o\n\t$(CC) $(CFLAGS) -o test_asm test.c lib.o\nlib.o: lib.s\n\t$(CC) -c lib.s -o lib.o\ntest: test_asm\n\t./test_asm\ncheck: cli\n\treadelf -W -l cli | grep GNU_STACK",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "make test -> all tests pass",
        },
      },
      {
        title: {
          ar: "اختبارات قبول آلية",
          en: "Automated acceptance tests",
        },
        paragraphs: {
          ar: [
            "اختبار C يقارن بقيم معروفة وحدود ويفشل بصوت عالٍ عند أي اختلاف. بلا اختبار آلي لا مشروع مهني مهما بدا يعمل يدويًا.",
          ],
          en: [
            "C test compares known values and bounds, failing loudly on any mismatch. Without automated tests there is no professional project, however well it seems to run manually.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <assert.h>\n#include <stdio.h>\nlong sum_i64(const long*, long);\nlong my_strlen(const char*);\nint main(void){\n  long a[]={10,20,12};\n  assert(sum_i64(a,3)==42);\n  assert(sum_i64(a,0)==0);\n  assert(my_strlen("")==0);\n  assert(my_strlen("Sanad")==5);\n  puts("all tests pass");\n}',
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "all tests pass",
        },
      },
      {
        title: {
          ar: "قياس وتوثيق صادق",
          en: "Honest measurement and documentation",
        },
        paragraphs: {
          ar: [
            "قارن sum تجميع بـC ‏-O2 على مليون عنصر، وسيط خمس جولات، واذكر عتادًا وأعلامًا. إن تساويا فهذا نجاح فهم لا فشل: المترجم ممتاز في حلقات بسيطة.",
          ],
          en: [
            "Compare assembly sum with C -O2 on a million elements, median of five, state hardware and flags. If equal, that is understanding succeeding, not failure: compilers excel at simple loops.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "make bench   # median of 5, 1e6 elements\n# README: CPU, gcc version, flags, median times, interpretation",
          explanation: {
            ar: "مثال كامل صغير؛ انسخه وجرّبه كما هو ثم غيّر قيمة واحدة ولاحظ الفرق.",
            en: "A small complete example; copy and run it as-is, then change one value and watch the difference.",
          },
          expectedOutput: "documented median comparison",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "يعمل عندي بلا اختبارات",
          en: "Works for me without tests",
        },
        body: {
          ar: "حدود غير مختبرة أخطاء مؤجلة؛ اختبار آلي شرط تسليم.",
          en: "Untested bounds are deferred bugs; automated tests are a delivery condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ادعاء سرعة بلا قياس",
          en: "Speed claim without measurement",
        },
        body: {
          ar: "أرقام بلا منهج وعتاد وأعلام تسويق لا هندسة.",
          en: "Numbers without method, hardware, flags are marketing not engineering.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أضف دالة",
          en: "Exercise 1: add a function",
        },
        prompt: {
          ar: "أضف count_negative للمكتبة مع اختبار حدي.",
          en: "Add count_negative to library with an edge test.",
        },
        requirements: {
          ar: ["حلقة cmp وjl وعد."],
          en: ["Loop cmp, jl, count."],
        },
        hint: {
          ar: "نمط count_positive معكوس شرط.",
          en: "count_positive pattern, flipped condition.",
        },
        solution: {
          language: "asm",
          code: "cmp qword ptr [rdi], 0\njge .next\ninc rax\n.next:",
          explanation: {
            ar: "عد سالبات.",
            en: "Counts negatives.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: راجع اتفاقية",
          en: "Exercise 2: audit convention",
        },
        prompt: {
          ar: "افحص مكتبتك: أي سجلات callee-saved تستخدم وهل تعاد؟",
          en: "Audit library: which callee-saved registers used and restored?",
        },
        requirements: {
          ar: ["ابحث rbx وr12-r15 في مصدر."],
          en: ["Search rbx, r12-r15 in source."],
        },
        hint: {
          ar: "قائمة تحقق مكتوبة.",
          en: "Written checklist.",
        },
        solution: {
          language: "bash",
          code: "grep -nE 'rbx|r12|r13|r14|r15' lib.s",
          explanation: {
            ar: "كل استخدام يقابله حفظ واستعادة.",
            en: "Every use matched by save/restore.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع كامل: مكتبة وCLI واختبارات وMakefile.",
      "اتفاقية وحدود ودفاعات شروط قبول لا زينة.",
      "قياس صادق ولو تساوى مع مترجم.",
    ],
    takeawaysEn: [
      "Complete project: library, CLI, tests, Makefile.",
      "Convention, bounds, defences are acceptance conditions.",
      "Honest measurement even if tied with compiler.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "مشروع جامع يقيم مهارات كورس كاملة.",
          en: "Integrating project assessing full course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم تقييم",
        definition: {
          ar: "نقاط موزعة بمعايير معلنة.",
          en: "Points distributed by declared criteria.",
        },
      },
      {
        term: "Acceptance test",
        termAr: "اختبار قبول",
        definition: {
          ar: "فحص آلي لشرط تسليم معلن.",
          en: "Automated check of declared delivery condition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — capstone\n# lib.s: my_strlen, sum_i64, max_i64, count_positive\n# make test -> all tests pass ; make check -> GNU_STACK RW",
    quiz: [
      {
        questionAr: "شرط تسليم مشروع؟",
        questionEn: "Project delivery condition?",
        optionsAr: [
          "اختبارات آلية حدود وقيم معروفة",
          "شيفرة قصيرة",
          "بلا توثيق",
          "يعمل مرة",
        ],
        optionsEn: [
          "Automated bounds and known-value tests",
          "Short code",
          "No docs",
          "Runs once",
        ],
        answer: 0,
        explanationAr: "قبول آلي.",
        explanationEn: "Automated acceptance.",
      },
      {
        questionAr: "sum تجميع يساوي C -O2 سرعة يعني؟",
        questionEn: "Assembly sum tying C -O2 means?",
        optionsAr: [
          "فشل",
          "مترجم ممتاز بحلقات بسيطة وفهم ناجح",
          "خطأ قياس حتمًا",
          "احذف مشروع",
        ],
        optionsEn: [
          "Failure",
          "Compiler excellent at simple loops; understanding succeeded",
          "Certain measurement error",
          "Delete project",
        ],
        answer: 1,
        explanationAr: "نتيجة صادقة متوقعة.",
        explanationEn: "Honest expected result.",
      },
      {
        questionAr: "بوابة وحدة منصة سند؟",
        questionEn: "Sanad unit gate?",
        optionsAr: ["100%", "40%", "60%", "85% للاجتياز"],
        optionsEn: ["100%", "40%", "60%", "85% to pass"],
        answer: 2,
        explanationAr: "60 اجتياز و85 إتقان.",
        explanationEn: "60 pass, 85 mastery.",
      },
      {
        questionAr: "قسم GNU-stack يجب أن يكون؟",
        questionEn: "GNU-stack section must be?",
        optionsAr: ["محذوفًا دائمًا", "WX", "تنفيذيًا", "غير تنفيذي RW"],
        optionsEn: ["Always deleted", "WX", "Executable", "Non-executable RW"],
        answer: 3,
        explanationAr: "NX للمكدس.",
        explanationEn: "Stack NX.",
      },
    ],
  },
];
