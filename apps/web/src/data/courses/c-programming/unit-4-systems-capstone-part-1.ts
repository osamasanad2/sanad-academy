import type { CourseLesson } from "@/data/course-types";

export const cUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "c-posix-syscalls-file-descriptors",
    titleAr: "POSIX ونداءات النظام وواصفات الملفات",
    titleEn: "POSIX, system calls, and file descriptors",
    summaryAr:
      "تحت المكتبة القياسية: نداء نظام يطلب خدمة نواة، واصف ملف رقم صغير لكل مورد مفتوح، open وread وwrite وclose بفحص كامل، وإعادة توجيه بـ dup2 كما تفعل الصدفة.",
    summaryEn:
      "Beneath the standard library: a system call requesting a kernel service, a file descriptor as a small number for every open resource, open/read/write/close fully checked, and redirection with dup2 as the shell does.",
    duration: "90 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/open.html",
    prerequisitesAr: ["الملفات ومعالجة الأخطاء وerrno."],
    prerequisitesEn: ["Files, error handling, and errno."],
    objectivesAr: [
      "شرح نداء النظام وحدود فضاء المستخدم والنواة.",
      "فتح وقراءة وكتابة وإغلاق بواصفات ملفات وفحص كل إرجاع.",
      "التمييز بين FILE* مكتبة مخزنة مؤقتًا وواصف خام غير مخزن.",
      "إعادة توجيه stdout لملف بـ dup2 وفهم آلية الصدفة.",
      "معالجة قراءة جزئية وكتابة جزئية بحلقات حتى الاكتمال.",
    ],
    objectivesEn: [
      "Explain a system call and the user-space/kernel boundary.",
      "Open, read, write, and close with file descriptors, checking every return.",
      "Distinguish buffered library FILE* from a raw unbuffered descriptor.",
      "Redirect stdout to a file with dup2 and understand the shell's mechanism.",
      "Handle partial reads and writes with loops until completion.",
    ],
    explanationAr: [
      "برنامجك يعيش في فضاء مستخدم (User Space) لا يلمس العتاد مباشرة؛ حين يحتاج ملفًا أو شبكة أو عملية يطلب من نواة نظام التشغيل (Kernel) بنداء نظام (System Call). POSIX معيار واجهات Unix يضمن open وread وwrite وfork وsocket على Linux وmacOS وغيرهما. المكتبة القياسية FILE* طبقة تخزين مؤقت فوق واصفات خام.",
      "واصف الملف (File Descriptor) عدد صحيح صغير يمثل موردًا مفتوحًا في جدول العملية: 0 إدخال قياسي و1 إخراج و2 خطأ، وأول فتح غالبًا 3. open بأعلام O_RDONLY أو O_WRONLY|O_CREAT|O_TRUNC وصلاحيات 0644 عند الإنشاء، وread وwrite يرجعان عدد البايتات الفعلي وقد يكون جزئيًا؛ حلقة حتى الاكتمال أو صفر نهاية أو سالب خطأ مع EINTR إعادة محاولة. close يحرر الواصف؛ تسرب واصفات يستنفد حد العملية.",
      "dup2 ينسخ واصفًا فوق آخر: dup2(file_fd, STDOUT_FILENO) يجعل كل طباعة لاحقة تذهب للملف، وهي آلية إعادة توجيه الصدفة `> file` نفسها. فهم الواصفات يفتح باب العمليات والأنابيب والمقابس: كلها واصفات تُقرأ وتُكتب بنفس read وwrite.",
    ],
    explanationEn: [
      "Your program lives in user space and never touches hardware directly; when it needs a file, network, or process it asks the operating system kernel with a system call. POSIX is the Unix interface standard guaranteeing open, read, write, fork, and socket on Linux, macOS, and others. The standard library FILE* is a buffering layer over raw descriptors.",
      "A file descriptor is a small integer representing an open resource in the process table: 0 standard input, 1 output, 2 error, and the first open is usually 3. open takes flags O_RDONLY or O_WRONLY|O_CREAT|O_TRUNC and permissions 0644 on creation; read and write return the actual byte count, which may be partial — loop until completion, zero end, or negative error with EINTR retry. close releases the descriptor; leaking descriptors exhausts the process limit.",
      "dup2 copies one descriptor over another: dup2(file_fd, STDOUT_FILENO) makes all later printing go to the file, the very mechanism of shell redirection `> file`. Understanding descriptors opens processes, pipes, and sockets: all are descriptors read and written with the same read and write.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: كتابة وقراءة بنداءات نظام",
          en: "Start here: writing and reading by system calls",
        },
        paragraphs: {
          ar: [
            "open وwrite وclose ثم open وread وclose، كل إرجاع مفحوص. قارن بـ FILE* في درس الملفات: هنا لا تخزين مؤقت، كل write طلب نواة مباشر.",
          ],
          en: [
            "open, write, close, then open, read, close, every return checked. Compare with FILE* in the files lesson: here no buffering, every write is a direct kernel request.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <fcntl.h>\n#include <unistd.h>\n#include <string.h>\n\nint main(void) {\n    int fd = open("syscall-notes.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);\n    if (fd < 0) {\n        perror("open");\n        return 1;\n    }\n    const char *message = "Hello from a syscall\\n";\n    ssize_t written = write(fd, message, strlen(message));\n    if (written < 0) {\n        perror("write");\n        close(fd);\n        return 1;\n    }\n    close(fd);\n\n    fd = open("syscall-notes.txt", O_RDONLY);\n    if (fd < 0) {\n        perror("open");\n        return 1;\n    }\n    char buffer[64];\n    ssize_t count = read(fd, buffer, sizeof(buffer) - 1);\n    if (count < 0) {\n        perror("read");\n        close(fd);\n        return 1;\n    }\n    buffer[count] = \'\\0\';\n    printf("Read %zd bytes: %s", count, buffer);\n    close(fd);\n    return 0;\n}\n',
          expectedOutput: "Read 21 bytes: Hello from a syscall\n",
          explanation: {
            ar: "(1) `open(..., O_WRONLY | O_CREAT | O_TRUNC, 0644)` إنشاء أو تفريغ بصلاحيات قراءة للجميع وكتابة للمالك. (2) write يرجع البايتات المكتوبة فعلًا فنفحص سالبه. (3) إعادة فتح O_RDONLY وقراءة حتى 63 بايتًا. (4) ختم المخزن بـ \\0 عند count للطباعة النصية. (5) close لكل فتح في كل مسار.",
            en: "(1) `open(..., O_WRONLY | O_CREAT | O_TRUNC, 0644)` create or truncate with owner-write, everyone-read permissions. (2) write returns bytes actually written; we check for negative. (3) Reopen O_RDONLY and read up to 63 bytes. (4) Terminate the buffer with \\0 at count for text printing. (5) close for every open on every path.",
          },
        },
      },
      {
        title: {
          ar: "واصفات قياسية وإعادة توجيه dup2",
          en: "Standard descriptors and dup2 redirection",
        },
        paragraphs: {
          ar: [
            "أرقام الواصفات القياسية، وفتح ملف، ثم dup2 يجعل stdout الملف نفسه. السطر الأخير لن تراه على الشاشة؛ افتح dup-demo.txt لتجده.",
          ],
          en: [
            "Standard descriptor numbers, opening a file, then dup2 making stdout the file itself. You will not see the last line on screen; open dup-demo.txt to find it.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <unistd.h>\n#include <fcntl.h>\n\nint main(void) {\n    printf("stdin fd: %d\\n", STDIN_FILENO);\n    printf("stdout fd: %d\\n", STDOUT_FILENO);\n    printf("stderr fd: %d\\n", STDERR_FILENO);\n    int fd = open("dup-demo.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);\n    if (fd < 0) {\n        perror("open");\n        return 1;\n    }\n    printf("Opened file fd: %d\\n", fd);\n    fflush(stdout);\n    if (dup2(fd, STDOUT_FILENO) < 0) {\n        perror("dup2");\n        close(fd);\n        return 1;\n    }\n    printf("This line goes to the file, not the screen.\\n");\n    fflush(stdout);\n    close(fd);\n    return 0;\n}\n',
          expectedOutput:
            "stdin fd: 0\nstdout fd: 1\nstderr fd: 2\nOpened file fd: 3\n",
          explanation: {
            ar: "(1) الثوابت STDIN_FILENO وSTDOUT_FILENO وSTDERR_FILENO أرقام 0 و1 و2. (2) أول open يأخذ أصغر واصف حر وهو 3 غالبًا. (3) dup2(fd, 1) يستبدل وجهة الإخراج القياسي بالملف. (4) printf التالية وfflush تذهبان للملف؛ لهذا المخرجات الحرفية تنتهي قبلها.",
            en: "(1) Constants STDIN_FILENO, STDOUT_FILENO, STDERR_FILENO are numbers 0, 1, 2. (2) The first open takes the smallest free descriptor, usually 3. (3) dup2(fd, 1) replaces standard output's destination with the file. (4) The next printf and fflush go to the file; hence literal output ends before it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قراءة وكتابة جزئيتان طبيعيتان",
          en: "Partial reads and writes are normal",
        },
        body: {
          ar: "read وwrite قد ينقلان أقل مما طلبت خاصة مع أنابيب ومقابس. حلقة حتى الاكتمال أو نهاية أو خطأ.",
          en: "read and write may transfer less than requested, especially with pipes and sockets. Loop until completion, end, or error.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تسرب الواصفات يستنفد الحد",
          en: "Descriptor leaks exhaust the limit",
        },
        body: {
          ar: "كل open بلا close يحجز خانة جدول؛ برنامج طويل يصل حد العملية فيفشل فتح جديد.",
          en: "Every open without close holds a table slot; a long program hits the process limit and new opens fail.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "EINTR تعني أعد المحاولة",
          en: "EINTR means retry",
        },
        body: {
          ar: "إشارة قاطعت النداء قبل نقل بيانات؛ errno يساوي EINTR فأعد المحاولة بدل إعلان فشل.",
          en: "A signal interrupted the call before data transfer; errno equals EINTR, so retry instead of declaring failure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "انسخ ملفًا بواصفات",
          en: "Copy a file with descriptors",
        },
        prompt: {
          ar: "انسخ syscall-notes.txt إلى copy.txt بحلقة read وwrite وفحص كامل.",
          en: "Copy syscall-notes.txt to copy.txt with a read/write loop and full checking.",
        },
        requirements: {
          ar: ["حلقة حتى read صفر", "إغلاق الواصفين"],
          en: ["Loop until read returns zero", "Close both descriptors"],
        },
        hint: {
          ar: "كل قراءة موجبة تُكتب كاملة بحلقة كتابة داخلية عند الحاجة.",
          en: "Each positive read is fully written, with an inner write loop if needed.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <fcntl.h>\n#include <unistd.h>\n\nint main(void) {\n    int in = open("syscall-notes.txt", O_RDONLY);\n    if (in < 0) { perror("open in"); return 1; }\n    int out = open("copy.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);\n    if (out < 0) { perror("open out"); close(in); return 1; }\n    char buffer[64];\n    ssize_t count;\n    long total = 0;\n    while ((count = read(in, buffer, sizeof(buffer))) > 0) {\n        ssize_t done = 0;\n        while (done < count) {\n            ssize_t written = write(out, buffer + done, (size_t)(count - done));\n            if (written < 0) { perror("write"); close(in); close(out); return 1; }\n            done += written;\n        }\n        total += count;\n    }\n    if (count < 0) perror("read");\n    close(in);\n    close(out);\n    printf("Copied %ld bytes\\n", total);\n    return count < 0 ? 1 : 0;\n}\n',
          explanation: {
            ar: "حلقة قراءة خارجية وكتابة كاملة داخلية تعالج الجزئي بأمان.",
            en: "Outer read loop and complete inner write handle partial transfers safely.",
          },
        },
      },
      {
        title: {
          ar: "أعد توجيه خطأ لملف",
          en: "Redirect errors to a file",
        },
        prompt: {
          ar: "افتح errors.txt وdup2 فوق STDERR_FILENO واكتب رسالة خطأ بـ fprintf(stderr).",
          en: "Open errors.txt, dup2 over STDERR_FILENO, and write an error message with fprintf(stderr).",
        },
        requirements: {
          ar: ["dup2 للواصف 2", "فحص كل خطوة"],
          en: ["dup2 to descriptor 2", "Check every step"],
        },
        hint: {
          ar: "بعد dup2 كل stderr يذهب للملف.",
          en: "After dup2 all stderr goes to the file.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <fcntl.h>\n#include <unistd.h>\n\nint main(void) {\n    int fd = open("errors.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);\n    if (fd < 0) { perror("open"); return 1; }\n    if (dup2(fd, STDERR_FILENO) < 0) { perror("dup2"); close(fd); return 1; }\n    fprintf(stderr, "This error is logged to a file.\\n");\n    close(fd);\n    printf("Done. Check errors.txt\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "stdout يبقى للشاشة وstderr وحده للملف.",
            en: "stdout stays on screen; stderr alone goes to the file.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نداء نظام طلب خدمة نواة من فضاء مستخدم، وPOSIX معياره.",
      "واصف رقم مورد مفتوح؛ 0 و1 و2 قياسية وأول فتح غالبًا 3.",
      "قراءة وكتابة جزئيتان بحلقات وفحص وEINTR إعادة محاولة.",
      "dup2 آلية إعادة توجيه الصدفة نفسها.",
    ],
    takeawaysEn: [
      "A system call requests a kernel service from user space; POSIX is its standard.",
      "A descriptor is an open-resource number; 0, 1, 2 standard, first open usually 3.",
      "Partial reads and writes need loops and checks; EINTR means retry.",
      "dup2 is the shell redirection mechanism itself.",
    ],
    glossary: [
      {
        term: "System call",
        termAr: "نداء النظام",
        definition: {
          ar: "طلب برنامج خدمة من نواة نظام التشغيل.",
          en: "A program requesting a service from the OS kernel.",
        },
      },
      {
        term: "File descriptor",
        termAr: "واصف الملف",
        definition: {
          ar: "رقم صغير يمثل موردًا مفتوحًا في العملية.",
          en: "A small number representing an open resource in the process.",
        },
      },
      {
        term: "Kernel",
        termAr: "النواة",
        definition: {
          ar: "قلب نظام التشغيل المدير للعتاد والموارد.",
          en: "The OS core managing hardware and resources.",
        },
      },
      {
        term: "POSIX",
        termAr: "معيار واجهات Unix",
        definition: {
          ar: "معيار واجهات أنظمة Unix وLinux المحمولة.",
          en: "The portable Unix and Linux interface standard.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <fcntl.h>\n#include <unistd.h>\n#include <string.h>\n\nint main(void) {\n    int fd = open("syscall-notes.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);\n    if (fd < 0) {\n        perror("open");\n        return 1;\n    }\n    const char *message = "Hello from a syscall\\n";\n    ssize_t written = write(fd, message, strlen(message));\n    if (written < 0) {\n        perror("write");\n        close(fd);\n        return 1;\n    }\n    close(fd);\n\n    fd = open("syscall-notes.txt", O_RDONLY);\n    if (fd < 0) {\n        perror("open");\n        return 1;\n    }\n    char buffer[64];\n    ssize_t count = read(fd, buffer, sizeof(buffer) - 1);\n    if (count < 0) {\n        perror("read");\n        close(fd);\n        return 1;\n    }\n    buffer[count] = \'\\0\';\n    printf("Read %zd bytes: %s", count, buffer);\n    close(fd);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "واصف الإخراج القياسي رقمه؟",
        questionEn: "Standard output descriptor number?",
        optionsAr: ["1", "0", "2", "3"],
        optionsEn: ["1", "0", "2", "3"],
        answer: 0,
        explanationAr: "0 إدخال و1 إخراج و2 خطأ.",
        explanationEn: "0 input, 1 output, 2 error.",
      },
      {
        questionAr: "read رجعت أقل مما طلبت؛ معنى ذلك؟",
        questionEn: "read returned less than requested; meaning?",
        optionsAr: [
          "خطأ حتمي",
          "نقل جزئي طبيعي؛ كرر حتى اكتمال أو نهاية",
          "نهاية ملف حتمًا",
          "تلف واصف",
        ],
        optionsEn: [
          "Certain error",
          "Normal partial transfer; repeat until completion or end",
          "Certainly end of file",
          "Corrupt descriptor",
        ],
        answer: 1,
        explanationAr: "خاصة مع أنابيب ومقابس الجزئي متوقع.",
        explanationEn:
          "Especially with pipes and sockets, partial is expected.",
      },
      {
        questionAr: "dup2(fd, STDOUT_FILENO) تفعل؟",
        questionEn: "dup2(fd, STDOUT_FILENO) does what?",
        optionsAr: [
          "تنسخ ملفًا",
          "تغلق stdout نهائيًا",
          "تجعل الإخراج القياسي يذهب لوجهة fd",
          "تفتح ملفًا جديدًا",
        ],
        optionsEn: [
          "Copies a file",
          "Closes stdout permanently",
          "Makes standard output go to fd's destination",
          "Opens a new file",
        ],
        answer: 2,
        explanationAr: "آلية إعادة توجيه الصدفة.",
        explanationEn: "The shell redirection mechanism.",
      },
      {
        questionAr: "errno يساوي EINTR بعد read يعني؟",
        questionEn: "errno equals EINTR after read means?",
        optionsAr: [
          "نهاية ملف",
          "واصف مغلق",
          "ذاكرة ممتلئة",
          "إشارة قاطعت النداء؛ أعد المحاولة",
        ],
        optionsEn: [
          "End of file",
          "Closed descriptor",
          "Memory full",
          "A signal interrupted the call; retry",
        ],
        answer: 3,
        explanationAr: "لا بيانات نُقلت والنداء قابل لإعادة.",
        explanationEn: "No data transferred and the call is retryable.",
      },
    ],
  },
  {
    slug: "c-processes-fork-exec-wait",
    titleAr: "العمليات: fork وexec وwait وحالات الخروج",
    titleEn: "Processes: fork, exec, wait, and exit statuses",
    summaryAr:
      "عملية تنسخ نفسها بـ fork ثم تستبدل صورتها بـ exec وتُنتظر بـ waitpid: معرفات PID ووالد، ذاكرة منسوخة عند الكتابة، زومبي وحصاد، وحالة خروج تصل للأب بدقة.",
    summaryEn:
      "A process copies itself with fork, replaces its image with exec, and is awaited with waitpid: PIDs and parent, copy-on-write memory, zombies and reaping, and an exit status reaching the parent exactly.",
    duration: "90 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/fork.html",
    prerequisitesAr: ["POSIX وواصفات ملفات ومعالجة أخطاء."],
    prerequisitesEn: ["POSIX, file descriptors, and error handling."],
    objectivesAr: [
      "استخدام fork والتمييز بين مسار أب وطفل بقيمة الإرجاع.",
      "شرح نسخ الذاكرة عند الكتابة واستقلال متغيرات العمليتين.",
      "استبدال صورة عملية بـ execvp ومعالجة فشله فقط عند الرجوع.",
      "انتظار طفل بـ waitpid وفك حالة خروجه بـ WIFEXITED وWEXITSTATUS.",
      "تجنب زومبي بحصاد كل طفل وعدم ترك يتامى بلا خطة.",
    ],
    objectivesEn: [
      "Use fork and distinguish parent and child paths by return value.",
      "Explain copy-on-write memory and the two processes' variable independence.",
      "Replace a process image with execvp, handling failure only on return.",
      "Wait for a child with waitpid and decode its exit with WIFEXITED and WEXITSTATUS.",
      "Avoid zombies by reaping every child and leaving no orphans unplanned.",
    ],
    explanationAr: [
      "العملية (Process) برنامج قيد تنفيذ بذاكرة وواصفات وحالة خاصة. fork ينسخ العملية الحالية لطفل يبدأ من السطر نفسه: يرجع صفرًا في الطفل ومعرف الطفل PID في الأب وسالبًا عند الفشل. ذاكرة الطفل نسخة منطقية بتقنية نسخ عند الكتابة (Copy-on-Write): صفحات مشتركة حتى يكتب أحدهما فتُنسخ الصفحة؛ متغيرات العمليتين مستقلة تمامًا بعدها.",
      "exec يستبدل صورة العملية الحالية ببرنامج جديد في العملية نفسها: نفس PID وواصفات مفتوحة غالبًا، ذاكرة وشيفرة جديدتان. نجاحه لا يرجع أبدًا؛ رجوعه يعني فشلًا فاطبع perror واخرج بـ _exit في الطفل حتى لا تفرغ مخازن أب مكررة. نمط الصدفة: fork ثم في الطفل إعادة توجيه وexec وفي الأب wait.",
      "waitpid ينتظر طفلًا ويحصد حالته: WIFEXITED خروج طبيعي وWEXITSTATUS رقمه، وWIFSIGNALED قتل بإشارة. طفل انتهى ولم يُحصد يبقى زومبي (Zombie) خانة جدول حتى ينتظره أبوه؛ حصاد كل طفل واجب. أب مات قبل أطفاله يتبناهم init أو أقرب قريب فرعي فيحصدهم.",
    ],
    explanationEn: [
      "A process is a running program with its own memory, descriptors, and state. fork copies the current process into a child starting at the same line: it returns zero in the child, the child's PID in the parent, and negative on failure. The child's memory is a logical copy via copy-on-write: pages shared until either writes, then the page copies; the two processes' variables are fully independent afterward.",
      "exec replaces the current process image with a new program in the same process: same PID and usually open descriptors, new memory and code. Success never returns; returning means failure, so print perror and exit with _exit in the child to avoid flushing duplicated parent buffers. The shell pattern: fork, then in the child redirect and exec, in the parent wait.",
      "waitpid waits for a child and reaps its status: WIFEXITED normal exit and WEXITSTATUS its code, WIFSIGNALED killed by a signal. A finished unreaped child stays a zombie table entry until its parent waits; reaping every child is a duty. A parent dying before its children leaves them adopted by init or the nearest subreaper, which reaps them.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أب وطفل وحالة خروج",
          en: "Start here: parent, child, and exit status",
        },
        paragraphs: {
          ar: [
            "fork واحد ومساران: طفل يطبع معرفيه ويخرج بـ 7، وأب ينتظر ويقرأ الرقم. أرقام PID تختلف كل تشغيل؛ الثابت هو كود الخروج 7.",
          ],
          en: [
            "One fork, two paths: the child prints its IDs and exits with 7, the parent waits and reads the code. PID numbers differ each run; the constant is exit code 7.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n\nint main(void) {\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror("fork");\n        return 1;\n    }\n    if (pid == 0) {\n        printf("Child: my pid is %d, parent is %d\\n",\n               (int)getpid(), (int)getppid());\n        _exit(7);\n    }\n    int status = 0;\n    if (waitpid(pid, &status, 0) < 0) {\n        perror("waitpid");\n        return 1;\n    }\n    if (WIFEXITED(status)) {\n        printf("Parent: child exited with code %d\\n", WEXITSTATUS(status));\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "(1) `fork()` يرجع صفرًا في الطفل وPID الطفل في الأب. (2) الطفل يطبع getpid وgetppid ويخرج _exit(7) دون تفريغ مخازن مكررة. (3) الأب waitpid ينتظر ويحصد فلا زومبي. (4) WIFEXITED وWEXITSTATUS يفكان كود 7. المخرجات الحرفية لآخر سطر ثابتة وأرقام PID متغيرة بطبيعتها.",
            en: "(1) `fork()` returns zero in the child and the child's PID in the parent. (2) The child prints getpid and getppid and exits _exit(7) without flushing duplicated buffers. (3) The parent waitpid waits and reaps, so no zombie. (4) WIFEXITED and WEXITSTATUS decode code 7. The last line's literal output is constant; PID numbers naturally vary.",
          },
        },
      },
      {
        title: {
          ar: "exec يستبدل الصورة: echo من طفل",
          en: "exec replaces the image: echo from a child",
        },
        paragraphs: {
          ar: [
            "طفل يستبدل نفسه ببرنامج echo عبر execvp باحثًا في PATH، وأب ينتظر نجاحه. إن رجع execvp فهو فشل يُبلَّغ ويخرج 127.",
          ],
          en: [
            "A child replaces itself with the echo program via execvp searching PATH, and the parent waits for its success. If execvp returns it is a failure, reported with exit 127.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n\nint main(void) {\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror("fork");\n        return 1;\n    }\n    if (pid == 0) {\n        char *args[] = {"echo", "Hello from exec", NULL};\n        execvp(args[0], args);\n        perror("execvp");\n        _exit(127);\n    }\n    int status = 0;\n    waitpid(pid, &status, 0);\n    printf("Parent: exec child finished with code %d\\n",\n           WIFEXITED(status) ? WEXITSTATUS(status) : -1);\n    return 0;\n}\n',
          expectedOutput:
            "Hello from exec\nParent: exec child finished with code 0",
          explanation: {
            ar: "(1) مصفوفة وسائط args منتهية بـ NULL وأولها اسم البرنامج. (2) execvp يبحث في PATH ويستبدل صورة الطفل بـ echo. (3) سطرا perror و_exit بعد execvp يعملان فقط عند فشله. (4) الأب يحصد كود صفر.",
            en: "(1) An args array terminated by NULL, first element the program name. (2) execvp searches PATH and replaces the child's image with echo. (3) The perror and _exit lines after execvp run only on its failure. (4) The parent reaps code zero.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "زومبي بلا حصاد",
          en: "Zombies without reaping",
        },
        body: {
          ar: "كل fork يقابله wait في الأب أو معالج SIGCHLD؛ زومبيات متراكمة تستنفد جدول العمليات.",
          en: "Every fork has a matching wait in the parent or a SIGCHLD handler; accumulated zombies exhaust the process table.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "exit في طفل بعد fork يكرر مخازن",
          en: "exit in a child after fork duplicates buffers",
        },
        body: {
          ar: "مخزن stdout المنسوخ قد يُفرغ مرتين فيطبع مكررًا. في طفل قبل exec استخدم _exit.",
          en: "A copied stdout buffer may flush twice, printing duplicates. In a child before exec use _exit.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "متغيرات الطفل مستقلة",
          en: "Child variables are independent",
        },
        body: {
          ar: "تعديل متغير في طفل لا يمس أباه؛ التواصل بأنابيب أو ذاكرة مشتركة صريحة.",
          en: "Modifying a variable in the child never touches the parent; communication is by pipes or explicit shared memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "طفلان وحصادان",
          en: "Two children, two reaps",
        },
        prompt: {
          ar: "أنشئ طفلين يخرجان بـ 1 و2 واحصدهما واطبع الكودين بترتيب الحصاد.",
          en: "Create two children exiting with 1 and 2, reap both, and print the codes in reap order.",
        },
        requirements: {
          ar: ["fork مرتين", "waitpid لكل طفل"],
          en: ["fork twice", "waitpid for each child"],
        },
        hint: {
          ar: "خزن PID كل طفل وانتظره تحديدًا.",
          en: "Store each child's PID and wait for it specifically.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n\nint main(void) {\n    pid_t children[2];\n    for (int i = 0; i < 2; i++) {\n        pid_t pid = fork();\n        if (pid < 0) { perror("fork"); return 1; }\n        if (pid == 0) _exit(i + 1);\n        children[i] = pid;\n    }\n    for (int i = 0; i < 2; i++) {\n        int status = 0;\n        waitpid(children[i], &status, 0);\n        printf("Child %d code %d\\n", i, WEXITSTATUS(status));\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "حصاد محدد بكل PID يعطي كودين مرتبين بلا زومبي.",
            en: "Reaping each specific PID gives ordered codes with no zombies.",
          },
        },
      },
      {
        title: {
          ar: "شغّل ls من طفل",
          en: "Run ls from a child",
        },
        prompt: {
          ar: "fork ثم execvp لبرنامج true وانتظر واطبع كود خروجه.",
          en: "fork, execvp the true program, wait, and print its exit code.",
        },
        requirements: {
          ar: ["وسائط منتهية NULL", "فشل exec يخرج 127"],
          en: ["NULL-terminated args", "exec failure exits 127"],
        },
        hint: {
          ar: "true ينجح دائمًا بكود صفر.",
          en: "true always succeeds with code zero.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n\nint main(void) {\n    pid_t pid = fork();\n    if (pid < 0) { perror("fork"); return 1; }\n    if (pid == 0) {\n        char *args[] = {"true", NULL};\n        execvp(args[0], args);\n        perror("execvp");\n        _exit(127);\n    }\n    int status = 0;\n    waitpid(pid, &status, 0);\n    printf("Code: %d\\n", WEXITSTATUS(status));\n    return 0;\n}\n',
          explanation: {
            ar: "نمط الصدفة كاملًا في أسطر قليلة.",
            en: "The full shell pattern in a few lines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "fork صفر في طفل وPID في أب وذاكرة نسخ عند كتابة.",
      "exec يستبدل الصورة ولا يرجع عند النجاح.",
      "waitpid يحصد ويفك حالة خروج بلا زومبي.",
      "طفل قبل exec يخرج بـ _exit ضد تكرار مخازن.",
    ],
    takeawaysEn: [
      "fork is zero in the child, PID in the parent, copy-on-write memory.",
      "exec replaces the image and never returns on success.",
      "waitpid reaps and decodes exit status with no zombies.",
      "A child before exec exits with _exit against duplicated buffers.",
    ],
    glossary: [
      {
        term: "Process",
        termAr: "العملية",
        definition: {
          ar: "برنامج قيد تنفيذ بذاكرة وواصفات وحالة خاصة.",
          en: "A running program with its own memory, descriptors, and state.",
        },
      },
      {
        term: "PID",
        termAr: "معرف العملية",
        definition: {
          ar: "رقم فريد يعرّف عملية في النظام.",
          en: "A unique number identifying a process in the system.",
        },
      },
      {
        term: "Copy-on-write",
        termAr: "النسخ عند الكتابة",
        definition: {
          ar: "مشاركة صفحات ذاكرة حتى كتابة فتُنسخ الصفحة.",
          en: "Sharing memory pages until a write copies the page.",
        },
      },
      {
        term: "Zombie",
        termAr: "الزومبي",
        definition: {
          ar: "طفل منتهٍ لم يحصد أبوه حالته بعد.",
          en: "A finished child whose parent has not reaped its status yet.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n\nint main(void) {\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror("fork");\n        return 1;\n    }\n    if (pid == 0) {\n        printf("Child: my pid is %d, parent is %d\\n",\n               (int)getpid(), (int)getppid());\n        _exit(7);\n    }\n    int status = 0;\n    if (waitpid(pid, &status, 0) < 0) {\n        perror("waitpid");\n        return 1;\n    }\n    if (WIFEXITED(status)) {\n        printf("Parent: child exited with code %d\\n", WEXITSTATUS(status));\n    }\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "fork يرجع صفرًا في؟",
        questionEn: "fork returns zero in?",
        optionsAr: ["الطفل", "الأب", "النواة", "لا أحد"],
        optionsEn: ["The child", "The parent", "The kernel", "Nobody"],
        answer: 0,
        explanationAr: "الأب يستلم PID الطفل.",
        explanationEn: "The parent receives the child's PID.",
      },
      {
        questionAr: "exec ناجح يرجع متى؟",
        questionEn: "Successful exec returns when?",
        optionsAr: [
          "فورًا بصفر",
          "أبدًا؛ الصورة استُبدلت",
          "بعد ثانية",
          "عند خروج البرنامج الجديد للأب",
        ],
        optionsEn: [
          "Immediately with zero",
          "Never; the image was replaced",
          "After a second",
          "When the new program exits to the parent",
        ],
        answer: 1,
        explanationAr: "رجوع exec يعني فشله حتمًا.",
        explanationEn: "exec returning means it certainly failed.",
      },
      {
        questionAr: "زومبي يزول بـ؟",
        questionEn: "A zombie disappears by?",
        optionsAr: [
          "قتل إضافي",
          "مرور وقت وحده",
          "حصاد الأب بـ wait",
          "إغلاق واصف",
        ],
        optionsEn: [
          "Extra killing",
          "Time alone",
          "Parent reaping with wait",
          "Closing a descriptor",
        ],
        answer: 2,
        explanationAr: "الحالة محفوظة حتى يقرأها الأب.",
        explanationEn: "Status is kept until the parent reads it.",
      },
      {
        questionAr: "تعديل متغير في طفل يؤثر في أب؟",
        questionEn: "Modifying a variable in the child affects the parent?",
        optionsAr: [
          "نعم دائمًا",
          "فقط للعامة",
          "فقط للمؤشرات",
          "لا؛ ذاكرتان مستقلتان بعد fork",
        ],
        optionsEn: [
          "Yes always",
          "Only globals",
          "Only pointers",
          "No; two independent memories after fork",
        ],
        answer: 3,
        explanationAr: "التواصل يحتاج قناة صريحة كأنبوب.",
        explanationEn: "Communication needs an explicit channel like a pipe.",
      },
    ],
  },
  {
    slug: "c-signals-pipes-ipc",
    titleAr: "الإشارات والأنابيب: تواصل بين العمليات IPC",
    titleEn: "Signals and pipes: inter-process communication IPC",
    summaryAr:
      "عمليات تتحدث: أنبوب بواصفي قراءة وكتابة ووراثة عبر fork وإغلاق أطراف غير مستخدمة، وإشارات بمعالج آمن sig_atomic_t وsigaction، وحدود ما يجوز داخل معالج إشارة.",
    summaryEn:
      "Processes talking: a pipe with read and write descriptors inherited across fork and unused ends closed; signals with a safe sig_atomic_t handler and sigaction; and limits on what is allowed inside a signal handler.",
    duration: "90 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/pipe.html",
    prerequisitesAr: ["العمليات fork وexec وواصفات الملفات."],
    prerequisitesEn: ["Processes fork/exec and file descriptors."],
    objectivesAr: [
      "إنشاء أنبوب وتمرير رسالة من طفل لأب بواصفات موروثة.",
      "إغلاق أطراف أنبوب غير مستخدمة في كل عملية لتجنب تعليق قراءة.",
      "تثبيت معالج إشارة بـ sigaction وعلم sig_atomic_t آمن.",
      "معرفة دوال آمنة داخل معالج إشارة ولماذا printf ليست منها.",
      "التمييز بين إشارات تُمسك وSIGKILL وSIGSTOP لا يُمسكان.",
    ],
    objectivesEn: [
      "Create a pipe and pass a message from child to parent with inherited descriptors.",
      "Close unused pipe ends in each process to avoid hanging reads.",
      "Install a signal handler with sigaction and a safe sig_atomic_t flag.",
      "Know async-signal-safe functions and why printf is not one.",
      "Distinguish catchable signals from SIGKILL and SIGSTOP which cannot be caught.",
    ],
    explanationAr: [
      "الأنبوب (Pipe) قناة بايتات أحادية الاتجاه بواصفين: pipefd[0] قراءة وpipefd[1] كتابة. يُنشأ قبل fork فيرثه الطفل، فيكتب طرف ويقرأ آخر. إغلاق الطرف غير المستخدم في كل عملية إلزامي: قراءة تنتظر نهاية كتابة مفتوحة في عمليتك نفسها تعلّق للأبد رغم موت الكاتب الحقيقي. نهاية البيانات read ترجع صفرًا حين تُغلق كل أطراف الكتابة.",
      "الإشارة (Signal) إشعار غير متزامن لعملية: SIGINT من Ctrl+C وSIGTERM طلب إنهاء مهذب وSIGUSR1 للمستخدم وSIGCHLD موت طفل. sigaction يثبت معالجًا بموثوقية، والمعالج قد يقاطع أي سطر في أي لحظة؛ داخله فقط عمليات آمنة إشاريًا: تعيين علم volatile sig_atomic_t أو write لواصف. printf وmalloc داخل معالج خطر إعادة دخول وفساد.",
      "SIGKILL وSIGSTOP لا يُمسكان ولا يُتجاهلان؛ هما عصا النظام الأخيرة. نمط احترافي: معالج يضع علمًا، وحلقة رئيسة تلاحظ العلم وتنظف بأمان خارج المعالج. IPC أوسع من أنابيب وإشارات: مقابس وذاكرة مشتركة وطوابير رسائل، وكلها حدود ثقة تتحقق من بيانات الطرف الآخر.",
    ],
    explanationEn: [
      "A pipe is a one-way byte channel with two descriptors: pipefd[0] read and pipefd[1] write. Created before fork, the child inherits it, so one side writes and the other reads. Closing the unused end in each process is mandatory: a read waiting on a write end open in your own process hangs forever despite the real writer dying. End of data is read returning zero when all write ends close.",
      "A signal is an asynchronous notification to a process: SIGINT from Ctrl+C, SIGTERM a polite termination request, SIGUSR1 for the user, SIGCHLD a child death. sigaction installs a handler reliably, and the handler may interrupt any line at any moment; inside it only async-signal-safe operations: setting a volatile sig_atomic_t flag or write to a descriptor. printf and malloc inside a handler risk reentrancy corruption.",
      "SIGKILL and SIGSTOP cannot be caught or ignored; they are the system's last resort. The professional pattern: the handler sets a flag, and the main loop notices it and cleans up safely outside the handler. IPC is wider than pipes and signals: sockets, shared memory, and message queues, all trust boundaries validating the other side's data.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: رسالة عبر أنبوب",
          en: "Start here: a message through a pipe",
        },
        paragraphs: {
          ar: [
            "أنبوب قبل fork، طفل يكتب ويغلق، أب يقرأ ويحصد. لاحظ إغلاق كل طرف غير مستخدم في العمليتين.",
          ],
          en: [
            "A pipe before fork, child writes and closes, parent reads and reaps. Notice closing every unused end in both processes.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n#include <string.h>\n\nint main(void) {\n    int pipefd[2];\n    if (pipe(pipefd) < 0) {\n        perror("pipe");\n        return 1;\n    }\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror("fork");\n        return 1;\n    }\n    if (pid == 0) {\n        close(pipefd[0]);\n        const char *message = "Hello through a pipe";\n        if (write(pipefd[1], message, strlen(message)) < 0) {\n            perror("write");\n            _exit(1);\n        }\n        close(pipefd[1]);\n        _exit(0);\n    }\n    close(pipefd[1]);\n    char buffer[64];\n    ssize_t count = read(pipefd[0], buffer, sizeof(buffer) - 1);\n    if (count < 0) {\n        perror("read");\n        return 1;\n    }\n    buffer[count] = \'\\0\';\n    printf("Parent received: %s\\n", buffer);\n    close(pipefd[0]);\n    int status = 0;\n    waitpid(pid, &status, 0);\n    return 0;\n}\n',
          expectedOutput: "Parent received: Hello through a pipe",
          explanation: {
            ar: "(1) `pipe(pipefd)` ينشئ واصفي قراءة وكتابة. (2) fork يرث الطفل الواصفين. (3) الطفل يغلق القراءة ويكتب ويغلق الكتابة ويخرج _exit. (4) الأب يغلق الكتابة فيقرأ حتى الرسالة، وإغلاق كتابة الطفل يجعل نهاية البيانات ممكنة. (5) waitpid يحصد الطفل.",
            en: "(1) `pipe(pipefd)` creates read and write descriptors. (2) fork lets the child inherit both. (3) The child closes reading, writes, closes writing, exits _exit. (4) The parent closes writing and reads the message; the child's write close makes end-of-data possible. (5) waitpid reaps the child.",
          },
        },
      },
      {
        title: {
          ar: "إشارة بعلم آمن",
          en: "A signal with a safe flag",
        },
        paragraphs: {
          ar: [
            "معالج SIGUSR1 يضع علمًا فقط، وraise ترسل الإشارة للعملية نفسها، والرئيس يقرأ العلم بأمان خارج المعالج.",
          ],
          en: [
            "A SIGUSR1 handler only sets a flag, raise sends the signal to the process itself, and main reads the flag safely outside the handler.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <signal.h>\n#include <unistd.h>\n#include <string.h>\n\nstatic volatile sig_atomic_t got_signal = 0;\n\nstatic void handle_usr1(int signal_number) {\n    (void)signal_number;\n    got_signal = 1;\n}\n\nint main(void) {\n    struct sigaction action;\n    memset(&action, 0, sizeof(action));\n    action.sa_handler = handle_usr1;\n    sigemptyset(&action.sa_mask);\n    if (sigaction(SIGUSR1, &action, NULL) < 0) {\n        perror("sigaction");\n        return 1;\n    }\n    if (raise(SIGUSR1) != 0) {\n        perror("raise");\n        return 1;\n    }\n    printf("Signal received? %s\\n", got_signal ? "yes" : "no");\n    return 0;\n}\n',
          expectedOutput: "Signal received? yes",
          explanation: {
            ar: "(1) `volatile sig_atomic_t got_signal` نوع آمن للوصول من معالج. (2) المعالج يعيّن العلم فقط، لا printf ولا malloc. (3) sigaction يثبت المعالج بقناع فارغ. (4) raise ترسل SIGUSR1 لنفس العملية فيعمل المعالج. (5) الرئيس يلاحظ العلم ويطبع بأمان.",
            en: "(1) `volatile sig_atomic_t got_signal` a type safe for handler access. (2) The handler only sets the flag, no printf or malloc. (3) sigaction installs the handler with an empty mask. (4) raise sends SIGUSR1 to the same process, running the handler. (5) Main notices the flag and prints safely.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "طرف كتابة مفتوح يعلّق القراءة",
          en: "An open write end hangs the read",
        },
        body: {
          ar: "نسيان إغلاق طرف غير مستخدم يجعل read تنتظر نهاية لن تأتي. أغلق في كل عملية ما لا تستخدمه.",
          en: "Forgetting to close an unused end makes read wait for an end that never comes. Close what you do not use in each process.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "printf داخل معالج إشارة",
          en: "printf inside a signal handler",
        },
        body: {
          ar: "ليست آمنة إشاريًا وقد تفسد مخازن عند مقاطعة طباعة أخرى. علم فقط داخل المعالج.",
          en: "Not async-signal-safe and may corrupt buffers when interrupting another print. Flag only inside the handler.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "SIGKILL لا تُمسك",
          en: "SIGKILL cannot be caught",
        },
        body: {
          ar: "لا معالج ولا تجاهل لـ SIGKILL وSIGSTOP؛ نظّف استباقيًا ولا تعتمد على مهلة أخيرة.",
          en: "No handler or ignore for SIGKILL and SIGSTOP; clean up proactively and never rely on a last moment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عدّ بايتات عبر أنبوب",
          en: "Count bytes through a pipe",
        },
        prompt: {
          ar: "طفل يكتب كلمة programming وأب يقرأ ويطبع عدد البايتات المستلمة.",
          en: "A child writes the word programming and the parent reads and prints the received byte count.",
        },
        requirements: {
          ar: ["إغلاق أطراف غير مستخدمة", "حصاد الطفل"],
          en: ["Close unused ends", "Reap the child"],
        },
        hint: {
          ar: "strlen الكلمة 11 بايتًا.",
          en: "The word length is 11 bytes.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n#include <string.h>\n\nint main(void) {\n    int pipefd[2];\n    if (pipe(pipefd) < 0) { perror("pipe"); return 1; }\n    pid_t pid = fork();\n    if (pid < 0) { perror("fork"); return 1; }\n    if (pid == 0) {\n        close(pipefd[0]);\n        const char *word = "programming";\n        if (write(pipefd[1], word, strlen(word)) < 0) _exit(1);\n        close(pipefd[1]);\n        _exit(0);\n    }\n    close(pipefd[1]);\n    char buffer[64];\n    ssize_t count = read(pipefd[0], buffer, sizeof(buffer));\n    close(pipefd[0]);\n    int status = 0;\n    waitpid(pid, &status, 0);\n    printf("Received %zd bytes\\n", count);\n    return 0;\n}\n',
          explanation: {
            ar: "الأب يستلم 11 بايتًا ويحصد الطفل نظيفًا.",
            en: "The parent receives 11 bytes and reaps the child cleanly.",
          },
        },
      },
      {
        title: {
          ar: "معالج SIGINT بعلم",
          en: "SIGINT handler with a flag",
        },
        prompt: {
          ar: "ثبت معالج SIGINT يضع علمًا وارفع الإشارة واطبع ملاحظة العلم دون طباعة داخل المعالج.",
          en: "Install a SIGINT handler setting a flag, raise it, and print noticing the flag without printing inside the handler.",
        },
        requirements: {
          ar: ["sig_atomic_t", "sigaction"],
          en: ["sig_atomic_t", "sigaction"],
        },
        hint: {
          ar: "النمط نفسه مع SIGINT بدل SIGUSR1.",
          en: "Same pattern with SIGINT instead of SIGUSR1.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <signal.h>\n#include <string.h>\n\nstatic volatile sig_atomic_t interrupted = 0;\nstatic void handle_int(int n) { (void)n; interrupted = 1; }\n\nint main(void) {\n    struct sigaction action;\n    memset(&action, 0, sizeof(action));\n    action.sa_handler = handle_int;\n    sigemptyset(&action.sa_mask);\n    if (sigaction(SIGINT, &action, NULL) < 0) { perror("sigaction"); return 1; }\n    raise(SIGINT);\n    printf("Interrupted flag: %d\\n", (int)interrupted);\n    return 0;\n}\n',
          explanation: {
            ar: "العلم يُلاحظ في الرئيس بأمان بعد المعالج.",
            en: "The flag is noticed safely in main after the handler.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أنبوب واصفا قراءة وكتابة يورثان عبر fork وأطراف غير مستخدمة تُغلق.",
      "إشارة مقاطعة غير متزامنة؛ معالجها علم sig_atomic_t فقط.",
      "SIGKILL وSIGSTOP لا يُمسكان.",
      "IPC حدود ثقة تتحقق من بيانات الطرف الآخر.",
    ],
    takeawaysEn: [
      "A pipe is read/write descriptors inherited across fork; unused ends close.",
      "A signal is an asynchronous interrupt; its handler only sets a sig_atomic_t flag.",
      "SIGKILL and SIGSTOP cannot be caught.",
      "IPC is a trust boundary validating the other side's data.",
    ],
    glossary: [
      {
        term: "Pipe",
        termAr: "الأنبوب",
        definition: {
          ar: "قناة بايتات أحادية الاتجاه بواصفي قراءة وكتابة.",
          en: "A one-way byte channel with read and write descriptors.",
        },
      },
      {
        term: "Signal",
        termAr: "الإشارة",
        definition: {
          ar: "إشعار غير متزامن يقاطع عملية لحدث.",
          en: "An asynchronous notification interrupting a process for an event.",
        },
      },
      {
        term: "IPC",
        termAr: "تواصل بين العمليات",
        definition: {
          ar: "قنوات تبادل بيانات وتنسيق بين عمليات.",
          en: "Channels exchanging data and coordination between processes.",
        },
      },
      {
        term: "Async-signal-safe",
        termAr: "آمن إشاريًا",
        definition: {
          ar: "عملية يجوز تنفيذها داخل معالج إشارة بأمان.",
          en: "An operation safe to perform inside a signal handler.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <unistd.h>\n#include <sys/wait.h>\n#include <string.h>\n\nint main(void) {\n    int pipefd[2];\n    if (pipe(pipefd) < 0) {\n        perror("pipe");\n        return 1;\n    }\n    pid_t pid = fork();\n    if (pid < 0) {\n        perror("fork");\n        return 1;\n    }\n    if (pid == 0) {\n        close(pipefd[0]);\n        const char *message = "Hello through a pipe";\n        if (write(pipefd[1], message, strlen(message)) < 0) {\n            perror("write");\n            _exit(1);\n        }\n        close(pipefd[1]);\n        _exit(0);\n    }\n    close(pipefd[1]);\n    char buffer[64];\n    ssize_t count = read(pipefd[0], buffer, sizeof(buffer) - 1);\n    if (count < 0) {\n        perror("read");\n        return 1;\n    }\n    buffer[count] = \'\\0\';\n    printf("Parent received: %s\\n", buffer);\n    close(pipefd[0]);\n    int status = 0;\n    waitpid(pid, &status, 0);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "pipefd[0] وpipefd[1] هما؟",
        questionEn: "pipefd[0] and pipefd[1] are?",
        optionsAr: [
          "قراءة وكتابة بالترتيب",
          "كتابة وقراءة",
          "كلاهما قراءة",
          "خطأ وإخراج",
        ],
        optionsEn: [
          "Read and write respectively",
          "Write and read",
          "Both read",
          "Error and output",
        ],
        answer: 0,
        explanationAr: "صفر للقراءة وواحد للكتابة باتفاق POSIX.",
        explanationEn: "Zero for reading, one for writing by POSIX convention.",
      },
      {
        questionAr: "نسيان إغلاق طرف كتابة في قارئ يسبب؟",
        questionEn: "Forgetting to close a write end in the reader causes?",
        optionsAr: [
          "تسريع قراءة",
          "تعليق read بانتظار نهاية لن تأتي",
          "خطأ تجميع",
          "حذف بيانات",
        ],
        optionsEn: [
          "Faster reading",
          "read hanging waiting for an end that never comes",
          "Compile error",
          "Data deletion",
        ],
        answer: 1,
        explanationAr: "نهاية البيانات عند إغلاق كل أطراف الكتابة.",
        explanationEn: "End of data when all write ends close.",
      },
      {
        questionAr: "داخل معالج إشارة يجوز؟",
        questionEn: "Inside a signal handler you may?",
        optionsAr: [
          "printf بحرية",
          "malloc وfree",
          "تعيين علم sig_atomic_t أو write",
          "فتح ملفات",
        ],
        optionsEn: [
          "printf freely",
          "malloc and free",
          "Set a sig_atomic_t flag or write",
          "Open files",
        ],
        answer: 2,
        explanationAr: "فقط عمليات آمنة إشاريًا.",
        explanationEn: "Only async-signal-safe operations.",
      },
      {
        questionAr: "أي إشارة لا تُمسك؟",
        questionEn: "Which signal cannot be caught?",
        optionsAr: ["SIGINT", "SIGTERM", "SIGUSR1", "SIGKILL"],
        optionsEn: ["SIGINT", "SIGTERM", "SIGUSR1", "SIGKILL"],
        answer: 3,
        explanationAr: "SIGKILL وSIGSTOP عصا النظام الأخيرة.",
        explanationEn: "SIGKILL and SIGSTOP are the system's last resort.",
      },
    ],
  },
  {
    slug: "c-threads-pthreads",
    titleAr: "الخيوط بـ pthreads: توازٍ داخل عملية واحدة",
    titleEn: "Threads with pthreads: parallelism inside one process",
    summaryAr:
      "خيوط تتشارك ذاكرة عملية واحدة: إنشاء pthread_create وانتظار pthread_join وتمرير وسائط ونتائج، تقسيم عمل على نطاقات، وسباق بيانات ينتظرك إن شاركت بلا مزامنة في الدرس التالي.",
    summaryEn:
      "Threads sharing one process's memory: creating with pthread_create, waiting with pthread_join, passing arguments and results, splitting work over ranges, and the data race awaiting you if you share without synchronization in the next lesson.",
    duration: "90 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_create.html",
    prerequisitesAr: ["العمليات والمؤشرات ومؤشرات الدوال."],
    prerequisitesEn: ["Processes, pointers, and function pointers."],
    objectivesAr: [
      "إنشاء خيوط pthread_create وانتظارها pthread_join وفحص أخطائها.",
      "تمرير وسيط void* واسترجاع نتيجة خيط بأمان عمر.",
      "تقسيم عمل حسابي على خيوط بنطاقات مستقلة بلا مشاركة كتابة.",
      "التمييز بين خيط وعملية في الذاكرة والكلفة والعزل.",
      "معرفة سباق البيانات ولماذا مشاركة كتابة بلا مزامنة سلوك غير معرّف.",
    ],
    objectivesEn: [
      "Create threads with pthread_create, wait with pthread_join, and check errors.",
      "Pass a void* argument and retrieve a thread result with safe lifetime.",
      "Split computational work over threads with independent ranges and no shared writing.",
      "Distinguish thread from process in memory, cost, and isolation.",
      "Know data races and why unsynchronized shared writing is undefined behavior.",
    ],
    explanationAr: [
      "الخيط (Thread) مسار تنفيذ داخل عملية؛ خيوط العملية تتشارك ذاكرتها وواصفاتها ولكل خيط مكدّسه ومسجلاته. pthread_create يبدأ خيطًا بدالة تستقبل void* وترجع void*، وpthread_join ينتظر انتهاءه ويستلم نتيجته كـ wait للعمليات. الربط بـ -pthread. إنشاء خيط أرخص من عملية ومشاركته أسهل، لكن خطأ خيط يفسد العملية كلها بلا عزل.",
      "تمرير وسيط: عنوان هيكل نطاق لكل خيط يبقى حيًا حتى join، أو قيمة صغيرة محولة عبر void* بحذر. لا تمرر عنوان متغير حلقة يتغير قبل قراءة الخيط له؛ لكل خيط بياناته الخاصة. تقسيم عمل لنطاقات مستقلة كتابةً يجعل التوازي آمنًا بلا أقفال: كل خيط يكتب نتيجته في موضعه وحده والرئيس يجمع بعد join.",
      "سباق البيانات (Data Race): خيطان يصلان لموضع ذاكرة نفسه بلا مزامنة وأحدهما يكتب؛ سلوك غير معرّف في C حتى لو بدا يعمل. عدّاد مشترك ++ من خيوط كثيرة يفقد زيادات صامتًا. الدرس التالي مزامنة بقفل ومتغير شرط وذريات؛ قاعدة اليوم: شارك قراءة فقط أو اكتب في مواضع منفصلة حتى تتعلم المزامنة.",
    ],
    explanationEn: [
      "A thread is an execution path inside a process; a process's threads share its memory and descriptors, each with its own stack and registers. pthread_create starts a thread with a function taking void* and returning void*, and pthread_join waits for it and receives its result, like wait for processes. Link with -pthread. Creating a thread is cheaper than a process and sharing easier, but one thread's bug corrupts the whole process with no isolation.",
      "Passing an argument: address of a range struct per thread staying alive until join, or a small value cast through void* carefully. Never pass the address of a loop variable that changes before the thread reads it; each thread gets its own data. Splitting work into write-independent ranges makes parallelism safe without locks: each thread writes its result in its own slot and main combines after join.",
      "A data race: two threads accessing the same memory location without synchronization, one writing; undefined behavior in C even if it seems to work. A shared counter ++ from many threads silently loses increments. Next lesson is synchronization with mutexes, condition variables, and atomics; today's rule: share read-only or write to separate slots until you learn synchronization.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ثلاثة عمال ونتائجهم",
          en: "Start here: three workers and their results",
        },
        paragraphs: {
          ar: [
            "ثلاثة خيوط تطبع وتعيد نتيجة، ورئيس يضمها بالترتيب. ترتيب طباعة العمال قد يتبدل بين تشغيلات؛ نتائج الضم ثابتة الترتيب.",
          ],
          en: [
            "Three threads print and return a result; main joins them in order. Worker print order may vary between runs; join results are fixed order.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <pthread.h>\n\nstatic void *worker(void *argument) {\n    long id = (long)argument;\n    printf("Worker %ld running\\n", id);\n    return (void *)(id * 10);\n}\n\nint main(void) {\n    pthread_t threads[3];\n    for (long i = 1; i <= 3; i++) {\n        if (pthread_create(&threads[i - 1], NULL, worker, (void *)i) != 0) {\n            fprintf(stderr, "pthread_create failed\\n");\n            return 1;\n        }\n    }\n    for (int i = 0; i < 3; i++) {\n        void *result = NULL;\n        pthread_join(threads[i], &result);\n        printf("Joined worker %d result %ld\\n", i + 1, (long)result);\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "(1) دالة worker تستقبل void* تحوله لرقم معرف. (2) pthread_create يبدأ كل خيط فورًا؛ ترتيب طباعتهم غير مضمون. (3) الإرجاع قيمة محولة void* نتيجة. (4) pthread_join بالترتيب ينتظر كل خيط ويطبع نتيجته ثابتًا. التجميع بـ gcc main.c -pthread.",
            en: "(1) The worker function receives void* cast to an ID number. (2) pthread_create starts each thread immediately; their print order is not guaranteed. (3) The return is a value cast to void* as result. (4) pthread_join in order waits for each thread and prints its result fixedly. Compile with gcc main.c -pthread.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم جمع على خيطين بلا سباق",
          en: "Splitting a sum over two threads without races",
        },
        paragraphs: {
          ar: [
            "نطاقان مستقلان كتابةً: كل خيط يجمع نصفه في موضعه، والرئيس يجمع بعد الضم. توازٍ آمن بتصميم لا بأقفال.",
          ],
          en: [
            "Two write-independent ranges: each thread sums its half into its own slot, and main combines after joining. Safe parallelism by design, not locks.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <pthread.h>\n\ntypedef struct {\n    int start;\n    int end;\n    long sum;\n} Range;\n\nstatic void *sum_range(void *argument) {\n    Range *range = argument;\n    long total = 0;\n    for (int i = range->start; i <= range->end; i++) {\n        total += i;\n    }\n    range->sum = total;\n    return NULL;\n}\n\nint main(void) {\n    Range ranges[2] = {{1, 50, 0}, {51, 100, 0}};\n    pthread_t threads[2];\n    for (int i = 0; i < 2; i++) {\n        pthread_create(&threads[i], NULL, sum_range, &ranges[i]);\n    }\n    for (int i = 0; i < 2; i++) pthread_join(threads[i], NULL);\n    printf("Sum 1..100 = %ld\\n", ranges[0].sum + ranges[1].sum);\n    return 0;\n}\n',
          expectedOutput: "Sum 1..100 = 5050",
          explanation: {
            ar: "(1) هيكل Range بداية ونهاية ومجموع لكل خيط نسخته. (2) كل خيط يقرأ نطاقه ويكتب مجموعه وحده فلا موضع مشترك كتابة. (3) عنوانا ranges[i] يبقيان حيين حتى join. (4) الجمع النهائي 1275 + 3775 = 5050 بعد انتهاء الخيطين حتمًا بالضم.",
            en: "(1) Range struct: start, end, sum, a copy per thread. (2) Each thread reads its range and writes only its sum, so no shared write location. (3) Addresses ranges[i] stay alive until join. (4) Final sum 1275 + 3775 = 5050 after both threads certainly finish by joining.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عنوان متغير حلقة وسيطًا",
          en: "Loop variable address as argument",
        },
        body: {
          ar: "كل الخيوط قد تقرأ القيمة الأخيرة نفسها. بيانات خاصة لكل خيط تبقى حية حتى join.",
          en: "All threads may read the same final value. Per-thread data staying alive until join.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عدّاد مشترك بلا مزامنة",
          en: "Shared counter without synchronization",
        },
        body: {
          ar: "++ ليست ذرية؛ زيادات تضيع وسباق بيانات UB. مواضع منفصلة اليوم وأقفال في الدرس التالي.",
          en: "++ is not atomic; increments are lost and a data race is UB. Separate slots today, locks next lesson.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسيان -pthread عند الربط",
          en: "Forgetting -pthread at link",
        },
        body: {
          ar: "أخطاء undefined reference لدوال pthread. أضف -pthread تجميعًا وربطًا.",
          en: "Undefined reference errors for pthread functions. Add -pthread to compile and link.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مربع كل رقم بخيط",
          en: "Square each number by thread",
        },
        prompt: {
          ar: "أنشئ خيطين يحسب كل منهما مربع رقم في هيكل نطاقه واطبع النتيجتين بعد الضم.",
          en: "Create two threads each squaring a number in its range struct and print both results after joining.",
        },
        requirements: {
          ar: ["بيانات خاصة لكل خيط", "ضم قبل طباعة"],
          en: ["Per-thread data", "Join before printing"],
        },
        hint: {
          ar: "هيكل فيه مدخل ونتيجة لكل خيط.",
          en: "A struct with input and result per thread.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <pthread.h>\n\ntypedef struct { int input; int result; } Job;\n\nstatic void *square(void *argument) {\n    Job *job = argument;\n    job->result = job->input * job->input;\n    return NULL;\n}\n\nint main(void) {\n    Job jobs[2] = {{6, 0}, {9, 0}};\n    pthread_t threads[2];\n    for (int i = 0; i < 2; i++) pthread_create(&threads[i], NULL, square, &jobs[i]);\n    for (int i = 0; i < 2; i++) pthread_join(threads[i], NULL);\n    printf("%d %d\\n", jobs[0].result, jobs[1].result);\n    return 0;\n}\n',
          explanation: {
            ar: "مربعا 6 و9 هما 36 و81 بلا موضع كتابة مشترك.",
            en: "Squares of 6 and 9 are 36 and 81 with no shared write location.",
          },
        },
      },
      {
        title: {
          ar: "عدّ خيوط منتهية بضم",
          en: "Count finished threads by joining",
        },
        prompt: {
          ar: "أنشئ 4 خيوط فارغة وضمها وعدّ نجاحات الضم واطبع العدد.",
          en: "Create 4 empty threads, join them, count successful joins, and print the count.",
        },
        requirements: {
          ar: ["فحص إرجاع create وjoin", "عدّاد رئيس فقط"],
          en: ["Check create and join returns", "Counter in main only"],
        },
        hint: {
          ar: "العد في الرئيس بعد كل ضم ناجح لا داخل خيوط.",
          en: "Count in main after each successful join, not inside threads.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <pthread.h>\n\nstatic void *noop(void *argument) { (void)argument; return NULL; }\n\nint main(void) {\n    pthread_t threads[4];\n    for (int i = 0; i < 4; i++) {\n        if (pthread_create(&threads[i], NULL, noop, NULL) != 0) return 1;\n    }\n    int joined = 0;\n    for (int i = 0; i < 4; i++) {\n        if (pthread_join(threads[i], NULL) == 0) joined++;\n    }\n    printf("Joined: %d\\n", joined);\n    return 0;\n}\n',
          explanation: {
            ar: "أربعة ضموم ناجحة بلا مشاركة كتابة إطلاقًا.",
            en: "Four successful joins with no shared writing at all.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خيوط تتشارك ذاكرة عملية ولكل مكدّسه؛ إنشاء وضم وربط -pthread.",
      "بيانات خاصة لكل خيط حية حتى join ونطاقات كتابة منفصلة.",
      "سباق بيانات UB؛ شارك قراءة أو مواضع منفصلة حتى المزامنة.",
      "خيط أرخص من عملية وأقل عزلًا منها.",
    ],
    takeawaysEn: [
      "Threads share process memory, each with its stack; create, join, link -pthread.",
      "Per-thread data alive until join and separate write ranges.",
      "A data race is UB; share read-only or separate slots until synchronization.",
      "A thread is cheaper than a process and less isolated.",
    ],
    glossary: [
      {
        term: "Thread",
        termAr: "الخيط",
        definition: {
          ar: "مسار تنفيذ داخل عملية يتشارك ذاكرتها.",
          en: "An execution path inside a process sharing its memory.",
        },
      },
      {
        term: "Join",
        termAr: "الضم",
        definition: {
          ar: "انتظار انتهاء خيط واستلام نتيجته.",
          en: "Waiting for a thread to finish and receiving its result.",
        },
      },
      {
        term: "Data race",
        termAr: "سباق البيانات",
        definition: {
          ar: "وصول خيطين لموضع نفسه بلا مزامنة وأحدهما يكتب.",
          en: "Two threads accessing one location unsynchronized, one writing.",
        },
      },
      {
        term: "Parallelism",
        termAr: "التوازي",
        definition: {
          ar: "تنفيذ أعمال متزامنة فعليًا على أنوية متعددة.",
          en: "Truly simultaneous execution on multiple cores.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <pthread.h>\n\nstatic void *worker(void *argument) {\n    long id = (long)argument;\n    printf("Worker %ld running\\n", id);\n    return (void *)(id * 10);\n}\n\nint main(void) {\n    pthread_t threads[3];\n    for (long i = 1; i <= 3; i++) {\n        if (pthread_create(&threads[i - 1], NULL, worker, (void *)i) != 0) {\n            fprintf(stderr, "pthread_create failed\\n");\n            return 1;\n        }\n    }\n    for (int i = 0; i < 3; i++) {\n        void *result = NULL;\n        pthread_join(threads[i], &result);\n        printf("Joined worker %d result %ld\\n", i + 1, (long)result);\n    }\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "خيوط عملية واحدة تتشارك؟",
        questionEn: "Threads of one process share?",
        optionsAr: [
          "الذاكرة والواصفات، ولكل مكدّسه",
          "لا شيء إطلاقًا",
          "مكدّسًا واحدًا فقط",
          "PID مختلفة حتمًا كعمليات منفصلة الذاكرة",
        ],
        optionsEn: [
          "Memory and descriptors, each with its stack",
          "Nothing at all",
          "Only one stack",
          "Different PIDs as separate-memory processes",
        ],
        answer: 0,
        explanationAr: "مشاركة ذاكرة هي قوة الخيوط وخطرها.",
        explanationEn: "Shared memory is threads' power and danger.",
      },
      {
        questionAr: "pthread_join يفعل؟",
        questionEn: "pthread_join does what?",
        optionsAr: [
          "ينشئ خيطًا",
          "ينتظر انتهاء خيط ويستلم نتيجته",
          "يقتل خيطًا",
          "يدمج ذاكرتين",
        ],
        optionsEn: [
          "Creates a thread",
          "Waits for a thread to finish and receives its result",
          "Kills a thread",
          "Merges two memories",
        ],
        answer: 1,
        explanationAr: "نظير wait للعمليات.",
        explanationEn: "The counterpart of wait for processes.",
      },
      {
        questionAr: "عدّاد مشترك ++ من خيوط بلا مزامنة؟",
        questionEn: "Shared counter ++ from threads without synchronization?",
        optionsAr: [
          "آمن دائمًا",
          "بطيء فقط",
          "سباق بيانات UB وزيادات ضائعة",
          "خطأ تجميع",
        ],
        optionsEn: [
          "Always safe",
          "Only slow",
          "Data race UB and lost increments",
          "Compile error",
        ],
        answer: 2,
        explanationAr: "++ قراءة وتعديل وكتابة غير ذرية.",
        explanationEn: "++ is non-atomic read-modify-write.",
      },
      {
        questionAr: "وسيط خيط آمن العمر؟",
        questionEn: "A thread argument with safe lifetime?",
        optionsAr: [
          "عنوان متغير حلقة يتغير",
          "متغير محلي يخرج نطاقه قبل قراءة الخيط",
          "NULL دائمًا",
          "بيانات خاصة تبقى حية حتى join",
        ],
        optionsEn: [
          "Address of a changing loop variable",
          "A local leaving scope before the thread reads it",
          "Always NULL",
          "Per-thread data staying alive until join",
        ],
        answer: 3,
        explanationAr: "العمر حتى الضم شرط سلامة.",
        explanationEn: "Lifetime until join is a safety condition.",
      },
    ],
  },
  {
    slug: "c-synchronization-mutex-condvar-atomics",
    titleAr: "المزامنة: قفل ومتغير شرط وذريات بلا جمود",
    titleEn:
      "Synchronization: mutex, condition variables, and atomics without deadlock",
    summaryAr:
      "مشاركة آمنة بين خيوط: قفل mutex يحمي مقطعًا حرجًا، متغير شرط لانتظار منتج ومستهلك دون دوران، ذريات C11 لعدّادات بسيطة، وجمود وترتيب أقفال يمنعه.",
    summaryEn:
      "Safe sharing between threads: a mutex protecting a critical section, a condition variable for producer-consumer waiting without spinning, C11 atomics for simple counters, and deadlock with the lock ordering that prevents it.",
    duration: "95 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/pthread_mutex_lock.html",
    prerequisitesAr: ["الخيوط وسباق البيانات."],
    prerequisitesEn: ["Threads and data races."],
    objectivesAr: [
      "حماية عدّاد مشترك بقفل حول المقطع الحرج فقط.",
      "شرح منتج ومستهلك بمتغير شرط وفحص شرط في حلقة while.",
      "استخدام ذريات C11 لعدّاد بسيط دون قفل.",
      "تشخيص جمود ترتيب أقفال ومنعه بترتيب عالمي ثابت.",
      "اختيار أداة مزامنة بحسب تعقيد الحالة المشتركة.",
    ],
    objectivesEn: [
      "Protect a shared counter with a mutex around only the critical section.",
      "Explain producer-consumer with a condition variable and condition checked in a while loop.",
      "Use C11 atomics for a simple counter without a lock.",
      "Diagnose lock-ordering deadlock and prevent it with a fixed global order.",
      "Choose a synchronization tool by shared-state complexity.",
    ],
    explanationAr: [
      "القفل (Mutex) ملكية حصرية: خيط واحد داخل المقطع الحرج (Critical Section) في لحظة، والباقي ينتظر. lock قبل لمس حالة مشتركة وunlock بعدها مباشرة؛ مقطع قصير يعني تنافسًا أقل. نسيان unlock جمود فوري، وقفل مكرر من الخيط نفسه لقفل عادي جمود ذاتي. دمّر القفل بعد انتهاء كل خيوطه.",
      "متغير الشرط (Condition Variable) انتظار كفء لحدث: مستهلك ينتظر pthread_cond_wait فيحرر القفل وينام، ومنتج يضيف عنصرًا ويشير pthread_cond_signal فيستيقظ مستهلك ويعيد امتلاك القفل. افحص الشرط في حلقة while لا if؛ استيقاظ زائف وسباق مستهلكين يجعلان الشرط قد تغير قبل فحصك. نمط منتج ومستهلك قلب طوابير عمل وخوادم.",
      "ذريات C11 `<stdatomic.h>` عمليات غير قابلة للانقسام على متغير واحد: atomic_fetch_add لعدّاد بلا قفل وكلفة أقل. تناسب عدّادات وأعلامًا بسيطة لا ثوابت مركبة متعددة الحقول؛ تلك تحتاج قفلًا. الجمود (Deadlock) انتظار دائري: خيط يمسك أ وينتظر ب وآخر العكس؛ منعه ترتيب أقفال عالمي ثابت يلتزمه الجميع أو قفل واحد أكبر عند بساطة كافية.",
    ],
    explanationEn: [
      "A mutex is exclusive ownership: one thread inside the critical section at a time, the rest wait. lock before touching shared state and unlock immediately after; a short section means less contention. Forgetting unlock is instant deadlock, and relocking a normal mutex from the same thread is self-deadlock. Destroy the mutex after all its threads finish.",
      "A condition variable is efficient waiting for an event: a consumer waits with pthread_cond_wait, releasing the mutex and sleeping; a producer adds an item and signals pthread_cond_signal, waking a consumer which reacquires the mutex. Check the condition in a while loop, not if; spurious wakeups and competing consumers may change the condition before your check. Producer-consumer is the heart of work queues and servers.",
      "C11 atomics `<stdatomic.h>` are indivisible operations on one variable: atomic_fetch_add for a lock-free counter at lower cost. They fit simple counters and flags, not multi-field compound invariants; those need a mutex. Deadlock is circular waiting: one thread holds A waiting for B, another the reverse; prevention is a fixed global lock order everyone follows, or one larger lock when simple enough.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: عدّاد محمي بقفل",
          en: "Start here: a mutex-protected counter",
        },
        paragraphs: {
          ar: [
            "أربعة خيوط تزيد عدّادًا مئة ألف مرة لكل منها؛ بلا قفل تضيع زيادات، وبالقفل النتيجة دقيقة 400000 كل تشغيل.",
          ],
          en: [
            "Four threads increment a counter a hundred thousand times each; without a lock increments are lost, with it the result is exactly 400000 every run.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <pthread.h>\n\nstatic long counter = 0;\nstatic pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\n\nstatic void *increment_many(void *argument) {\n    (void)argument;\n    for (int i = 0; i < 100000; i++) {\n        pthread_mutex_lock(&lock);\n        counter++;\n        pthread_mutex_unlock(&lock);\n    }\n    return NULL;\n}\n\nint main(void) {\n    pthread_t threads[4];\n    for (int i = 0; i < 4; i++) {\n        pthread_create(&threads[i], NULL, increment_many, NULL);\n    }\n    for (int i = 0; i < 4; i++) pthread_join(threads[i], NULL);\n    printf("Counter: %ld\\n", counter);\n    pthread_mutex_destroy(&lock);\n    return 0;\n}\n',
          expectedOutput: "Counter: 400000",
          explanation: {
            ar: "(1) قفل ثابت التهيئة وعدّاد مشترك عام. (2) كل زيادة داخل lock وunlock حول counter++ فقط. (3) أربعة خيوط وضم كامل قبل الطباعة. (4) تدمير القفل بعد انتهاء الخيوط. جرّب حذف القفل وشاهد نتيجة ناقصة متغيرة.",
            en: "(1) Statically initialized mutex and a shared global counter. (2) Each increment inside lock and unlock around counter++ only. (3) Four threads and full join before printing. (4) Destroy the mutex after threads finish. Try removing the lock and watch a smaller varying result.",
          },
        },
      },
      {
        title: {
          ar: "عدّاد ذري بلا قفل",
          en: "A lock-free atomic counter",
        },
        paragraphs: {
          ar: [
            "العمل نفسه بذريات C11: atomic_fetch_add عملية واحدة غير منقسمة، ونتيجة دقيقة بلا قفل صريح.",
          ],
          en: [
            "The same work with C11 atomics: atomic_fetch_add is one indivisible operation, exact result with no explicit lock.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <pthread.h>\n#include <stdatomic.h>\n\nstatic atomic_long atomic_counter = 0;\n\nstatic void *increment_atomic(void *argument) {\n    (void)argument;\n    for (int i = 0; i < 100000; i++) {\n        atomic_fetch_add(&atomic_counter, 1);\n    }\n    return NULL;\n}\n\nint main(void) {\n    pthread_t threads[4];\n    for (int i = 0; i < 4; i++) {\n        pthread_create(&threads[i], NULL, increment_atomic, NULL);\n    }\n    for (int i = 0; i < 4; i++) pthread_join(threads[i], NULL);\n    printf("Atomic counter: %ld\\n", atomic_load(&atomic_counter));\n    return 0;\n}\n',
          expectedOutput: "Atomic counter: 400000",
          explanation: {
            ar: "(1) `atomic_long` نوع ذري من stdatomic.h. (2) atomic_fetch_add يزيد ويرجع السابق ذريًا. (3) atomic_load يقرأ النهائي بأمان. (4) ذري لمتغير واحد؛ ثابت مركب متعدد الحقول يحتاج قفلًا.",
            en: "(1) `atomic_long` atomic type from stdatomic.h. (2) atomic_fetch_add increments and returns previous atomically. (3) atomic_load reads the final safely. (4) Atomic for one variable; a multi-field compound invariant needs a mutex.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شرط متغير شرط بـ if",
          en: "Condition variable condition with if",
        },
        body: {
          ar: "استيقاظ زائف أو مستهلك سبقك يجعل الشرط باطلًا عند عملك. افحص في while دائمًا.",
          en: "Spurious wakeup or a consumer ahead of you makes the condition false when you act. Always check in a while.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جمود ترتيب أقفال",
          en: "Lock-ordering deadlock",
        },
        body: {
          ar: "قفلان بترتيبين متعاكسين في مسارين جمود كلاسيكي. ترتيب عالمي ثابت يلتزمه كل مسار.",
          en: "Two locks in opposite orders on two paths is classic deadlock. A fixed global order every path follows.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "مقطع حرج قصير",
          en: "Short critical section",
        },
        body: {
          ar: "لا إدخال وإخراج ولا حساب طويل داخل قفل؛ حضّر خارجه وشارك داخله بأقل عمل.",
          en: "No I/O or long computation inside a lock; prepare outside and share inside with minimal work.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "منتج ومستهلك بعنصر واحد",
          en: "One-item producer-consumer",
        },
        prompt: {
          ar: "نفذ مخزن عنصر واحد بقفل ومتغيري شرط امتلاء وفراغ، منتج يضع 42 ومستهلك يأخذه ويطبعه.",
          en: "Implement a one-item buffer with a mutex and full/empty condition variables; producer puts 42, consumer takes and prints it.",
        },
        requirements: {
          ar: ["فحص شرط في while", "إشارة بعد كل تغيير"],
          en: ["Condition checked in while", "Signal after each change"],
        },
        hint: {
          ar: "منتج ينتظر فراغًا ومستهلك ينتظر امتلاءً.",
          en: "Producer waits for empty, consumer waits for full.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <pthread.h>\n#include <stdbool.h>\n\nstatic int slot = 0;\nstatic bool full = false;\nstatic pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\nstatic pthread_cond_t not_full = PTHREAD_COND_INITIALIZER;\nstatic pthread_cond_t not_empty = PTHREAD_COND_INITIALIZER;\n\nstatic void *producer(void *arg) {\n    (void)arg;\n    pthread_mutex_lock(&lock);\n    while (full) pthread_cond_wait(&not_full, &lock);\n    slot = 42;\n    full = true;\n    pthread_cond_signal(&not_empty);\n    pthread_mutex_unlock(&lock);\n    return NULL;\n}\n\nstatic void *consumer(void *arg) {\n    (void)arg;\n    pthread_mutex_lock(&lock);\n    while (!full) pthread_cond_wait(&not_empty, &lock);\n    printf("Consumed: %d\\n", slot);\n    full = false;\n    pthread_cond_signal(&not_full);\n    pthread_mutex_unlock(&lock);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t p, c;\n    pthread_create(&c, NULL, consumer, NULL);\n    pthread_create(&p, NULL, producer, NULL);\n    pthread_join(p, NULL);\n    pthread_join(c, NULL);\n    return 0;\n}\n',
          explanation: {
            ar: "انتظار شرطي بلا دوران مشغول ونتيجة حتمية 42.",
            en: "Conditional waiting with no busy spinning and a deterministic 42.",
          },
        },
      },
      {
        title: {
          ar: "علم إيقاف ذري",
          en: "Atomic stop flag",
        },
        prompt: {
          ar: "عرّف atomic_bool يضعه الرئيس وتقرأه دالة عامل في حلقة قصيرة واطبع ملاحظته.",
          en: "Define an atomic_bool set by main and read by a worker function in a short loop, printing its observation.",
        },
        requirements: {
          ar: ["atomic_store وatomic_load", "بلا قفل لعلم واحد"],
          en: ["atomic_store and atomic_load", "No lock for one flag"],
        },
        hint: {
          ar: "علم واحد ذري يكفي لإشارة إيقاف بسيطة.",
          en: "One atomic flag suffices for a simple stop signal.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdatomic.h>\n#include <stdbool.h>\n\nstatic atomic_bool stop_requested = false;\n\nint main(void) {\n    printf("Before: %s\\n", atomic_load(&stop_requested) ? "stop" : "run");\n    atomic_store(&stop_requested, true);\n    printf("After: %s\\n", atomic_load(&stop_requested) ? "stop" : "run");\n    return 0;\n}\n',
          explanation: {
            ar: "علم ذري آمن مشاركة بين خيوط بلا قفل.",
            en: "An atomic flag is safe to share between threads without a lock.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قفل حول مقطع حرج قصير وunlock مضمون في كل مسار.",
      "متغير شرط انتظار حدث وفحص شرط في while.",
      "ذريات لمتغير واحد وقفل لثابت مركب.",
      "جمود يُمنع بترتيب أقفال عالمي ثابت.",
    ],
    takeawaysEn: [
      "Mutex around a short critical section, unlock guaranteed on every path.",
      "Condition variable waits for an event; check the condition in a while.",
      "Atomics for one variable, mutex for a compound invariant.",
      "Deadlock is prevented by a fixed global lock order.",
    ],
    glossary: [
      {
        term: "Mutex",
        termAr: "القفل الحصري",
        definition: {
          ar: "ملكية حصرية لمقطع حرج لخيط واحد في لحظة.",
          en: "Exclusive ownership of a critical section by one thread at a time.",
        },
      },
      {
        term: "Critical section",
        termAr: "المقطع الحرج",
        definition: {
          ar: "شيفرة تلمس حالة مشتركة يجب حمايتها بمزامنة.",
          en: "Code touching shared state that synchronization must protect.",
        },
      },
      {
        term: "Condition variable",
        termAr: "متغير الشرط",
        definition: {
          ar: "انتظار كفء لحدث مع تحرير قفل وإشارة إيقاظ.",
          en: "Efficient event waiting releasing a mutex with a wakeup signal.",
        },
      },
      {
        term: "Deadlock",
        termAr: "الجمود",
        definition: {
          ar: "انتظار دائري بين خيوط لا يتقدم فيه أحد.",
          en: "Circular waiting between threads where none progresses.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <pthread.h>\n\nstatic long counter = 0;\nstatic pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;\n\nstatic void *increment_many(void *argument) {\n    (void)argument;\n    for (int i = 0; i < 100000; i++) {\n        pthread_mutex_lock(&lock);\n        counter++;\n        pthread_mutex_unlock(&lock);\n    }\n    return NULL;\n}\n\nint main(void) {\n    pthread_t threads[4];\n    for (int i = 0; i < 4; i++) {\n        pthread_create(&threads[i], NULL, increment_many, NULL);\n    }\n    for (int i = 0; i < 4; i++) pthread_join(threads[i], NULL);\n    printf("Counter: %ld\\n", counter);\n    pthread_mutex_destroy(&lock);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "عدّاد مشترك بأربعة خيوط بلا قفل يعطي؟",
        questionEn: "Shared counter with four threads and no lock gives?",
        optionsAr: [
          "نتيجة ناقصة متغيرة وسباق بيانات",
          "مجموعًا دقيقًا دائمًا",
          "خطأ تجميع",
          "جمودًا حتمًا",
        ],
        optionsEn: [
          "A smaller varying result and a data race",
          "Always an exact sum",
          "Compile error",
          "Certain deadlock",
        ],
        answer: 0,
        explanationAr: "++ غير ذرية وزيادات تضيع.",
        explanationEn: "++ is non-atomic and increments are lost.",
      },
      {
        questionAr: "فحص شرط متغير شرط يكون في؟",
        questionEn: "Condition variable condition check belongs in?",
        optionsAr: ["if واحدة", "حلقة while", "بلا فحص", "قبل القفل فقط"],
        optionsEn: [
          "A single if",
          "A while loop",
          "No check",
          "Only before the lock",
        ],
        answer: 1,
        explanationAr: "استيقاظ زائف وسباق يجعلان إعادة الفحص واجبة.",
        explanationEn: "Spurious wakeup and races make rechecking mandatory.",
      },
      {
        questionAr: "ذريات تناسب؟",
        questionEn: "Atomics fit?",
        optionsAr: [
          "ثابتًا مركبًا متعدد الحقول وحده",
          "ملفًا كاملًا",
          "عدّاد أو علم متغير واحد بسيط",
          "إلغاء كل مزامنة",
        ],
        optionsEn: [
          "A multi-field compound invariant alone",
          "A whole file",
          "A simple one-variable counter or flag",
          "Removing all synchronization",
        ],
        answer: 2,
        explanationAr: "المركب يحتاج قفلًا يحمي حقوله معًا.",
        explanationEn:
          "Compound state needs a mutex protecting its fields together.",
      },
      {
        questionAr: "منع جمود قفلين يكون بـ؟",
        questionEn: "Preventing two-lock deadlock is by?",
        optionsAr: [
          "قفل أسرع",
          "خيوط أقل دائمًا",
          "تجاهل قفل",
          "ترتيب أقفال عالمي ثابت في كل مسار",
        ],
        optionsEn: [
          "A faster lock",
          "Always fewer threads",
          "Ignoring a lock",
          "A fixed global lock order on every path",
        ],
        answer: 3,
        explanationAr: "لا انتظار دائري مع ترتيب واحد.",
        explanationEn: "No circular waiting with one order.",
      },
    ],
  },
];
