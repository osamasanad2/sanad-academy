import type { CourseLesson } from "@/data/course-types";

export const operatingSystemsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "os-mental-model-kernel",
    titleAr:
      "النموذج الذهني لنظام التشغيل والنواة (Operating System & Kernel): مدير الموارد وحارس العتاد",
    titleEn:
      "The operating system and kernel mental model: resource manager and hardware guardian",
    summaryAr:
      "ما الذي يفعله نظام التشغيل فعلًا كل ميلي ثانية؟ نبني النموذج الذهني الكامل: النواة (Kernel) وسيطًا وحيدًا بين البرامج والعتاد، وضعا المستخدم والنواة (User/Kernel Mode)، نداءات النظام (System Calls) بوابةً محروسة، ووظائف الإدارة الأربع: المعالج والذاكرة والملفات والأجهزة، مع أنواع الأنظمة من الدفعي إلى الزمن الحقيقي والمضمّن.",
    summaryEn:
      "What does an operating system actually do every millisecond? We build the full mental model: the kernel as sole mediator between programs and hardware, user and kernel modes, system calls as the guarded gate, and the four management jobs—CPU, memory, files, devices—plus system types from batch to real-time and embedded.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "يفترض أساسيات برمجة بلغة ما وفكرة أن البرنامج تعليمات تنفذها وحدة معالجة مركزية (CPU).",
      "مفيد: تجربة سطر أوامر Linux، لكنها ليست شرطًا؛ نشرح كل مصطلح عند ظهوره.",
    ],
    prerequisitesEn: [
      "Basic programming in some language and the idea that a program is instructions a CPU executes.",
      "Linux command-line experience helps but is not required; every term is explained on first use.",
    ],
    objectivesAr: [
      "تعريف نظام التشغيل بوصفه مدير موارد وواجهة تجريد فوق العتاد.",
      "التمييز بين وضع المستخدم ووضع النواة ولماذا يحمي الفصل النظام كله.",
      "تتبع نداء نظام من طلب برنامج حتى عودة النتيجة.",
      "تصنيف أنظمة التشغيل: دفعي وتفاعلي وزمن حقيقي ومضمّن وموزّع.",
      "ربط كل وظيفة إدارة بموردها: معالج وذاكرة وملفات وأجهزة وحماية.",
    ],
    objectivesEn: [
      "Define an OS as resource manager and abstraction layer over hardware.",
      "Distinguish user mode from kernel mode and why the split protects the whole system.",
      "Trace a system call from a program's request to the returned result.",
      "Classify operating systems: batch, interactive, real-time, embedded, distributed.",
      "Map each management job to its resource: CPU, memory, files, devices, protection.",
    ],
    explanationAr: [
      "تخيل مئة برنامج تريد المعالج والذاكرة والقرص والشبكة في اللحظة نفسها. دون منسّق، سيكتب كل برنامج فوق ذاكرة غيره، ويحتكر المعالج، ويفسد القرص. نظام التشغيل (Operating System) هو هذا المنسّق: برنامج خاص يعمل بامتياز كامل، يمنح كل برنامج وهمًا مريحًا — معالجًا خاصًا وذاكرة خاصة وملفات مرتبة — بينما يدير خلف الستار التنافس الحقيقي على موارد محدودة. التجريد (Abstraction) والتعددية (Multiplexing) والحماية (Protection) هي أدواره الثلاثة الكبرى.",
      "قلب النظام هو النواة (Kernel): الجزء الذي يعمل في وضع النواة (Kernel Mode) بصلاحية تنفيذ أي تعليمة والوصول لأي ذاكرة أو جهاز. البرامج العادية تعمل في وضع المستخدم (User Mode) مقيدة: لا تستطيع لمس العتاد مباشرة ولا ذاكرة غيرها. هذا الفصل مدعوم بالعتاد نفسه — بتّ امتياز في المعالج — فإذا حاول برنامج تنفيذ تعليمة محظورة، يقاطعه المعالج ويسلّم التحكم للنواة التي قد تنهيه. هكذا لا يستطيع تطبيق معطوب أو خبيث إسقاط الجهاز كله.",
      "كيف يطلب البرنامج خدمة إذن؟ عبر نداء النظام (System Call): واجهة رسمية محددة — افتح ملفًا، اقرأ، أنشئ عملية، خصّص ذاكرة — يعبر بها البرنامج إلى النواة عبر تعليمة خاصة (Trap)، فتتحقق النواة من الصلاحيات والوسائط، تنفذ العمل بامتيازها، ثم تعود بالنتيجة إلى وضع المستخدم. مكتبات مثل libc تغلف هذه النداءات بدوال مألوفة كـprintf وmalloc، لكن البوابة الحقيقية واحدة ومحروسة.",
      "تتنوع الأنظمة بحسب الهدف: أنظمة دفعية (Batch) لمهام بلا تفاعل، تفاعلية متعددة المستخدمين كـLinux وWindows، زمن حقيقي (Real-Time) بمواعيد نهائية صارمة للطائرات والمصانع، مضمّنة (Embedded) لأجهزة صغيرة، وموزعة تنسق أجهزة كثيرة كأنها واحد. رغم التنوع، الأسئلة واحدة: من يأخذ المعالج؟ أين تسكن البيانات؟ من يصل إلى ماذا؟ وكم ننتظر؟ بقية الكورس تجيب عنها واحدًا واحدًا بعمق.",
    ],
    explanationEn: [
      "Imagine a hundred programs wanting the CPU, memory, disk, and network at once. Without a coordinator, each would overwrite others' memory, hog the CPU, and corrupt the disk. The operating system is that coordinator: a privileged program giving each program a comfortable illusion—its own CPU, its own memory, tidy files—while managing the real contention for limited resources behind the curtain. Abstraction, multiplexing, and protection are its three great roles.",
      "The heart is the kernel: the part running in kernel mode with permission to execute any instruction and touch any memory or device. Ordinary programs run in restricted user mode: no direct hardware access, no touching others' memory. Hardware enforces the split—a privilege bit in the CPU—so if a program attempts a forbidden instruction, the CPU traps and hands control to the kernel, which may terminate it. A buggy or malicious app cannot take down the whole machine.",
      "How does a program request a service? Through a system call: a defined official interface—open a file, read, create a process, allocate memory—crossing into the kernel via a trap instruction. The kernel checks permissions and arguments, does the work with its privilege, and returns the result to user mode. Libraries like libc wrap these calls in familiar functions such as printf and malloc, but the real gate is single and guarded.",
      "Systems vary by purpose: batch for unattended jobs, interactive multi-user like Linux and Windows, real-time with hard deadlines for aircraft and factories, embedded for small devices, distributed coordinating many machines as one. Yet the questions are the same: who gets the CPU, where does data live, who may access what, and how long do we wait? The rest of this course answers each in depth.",
    ],
    sections: [
      {
        title: {
          ar: "طبقات النظام: من العتاد إلى التطبيق",
          en: "System layers: from hardware to application",
        },
        paragraphs: {
          ar: [
            "رتب الصورة طبقات: عتاد في الأسفل (معالج وذاكرة وأقراص وبطاقات)، فوقه النواة وبرامج تشغيل الأجهزة (Device Drivers)، ثم مكتبات النظام وخدماته (Shell ومدير نوافذ وخدمات شبكة)، ثم تطبيقاتك في الأعلى. كل طبقة تتحدث مع التي تحتها فقط، فلا يحتاج المتصفح معرفة نوع قرصك؛ يطلب «احفظ ملفًا» وتتولى الطبقات الباقي.",
            "هذا التجريد هو ما يجعل البرامج قابلة للنقل: نفس نداء open يعمل على قرص مغناطيسي أو SSD أو قرص شبكي، لأن النواة تخفي الفروق خلف واجهة موحدة. الثمن هو طبقات وسيطة تكلف زمنًا، ولهذا يصمم مهندسو الأنظمة الواجهات بعناية: بسيطة بما يكفي للأمان، وقوية بما يكفي للأداء.",
          ],
          en: [
            "Picture layers: hardware at the bottom (CPU, memory, disks, cards), above it the kernel and device drivers, then system libraries and services (shell, window manager, network services), then your applications on top. Each layer talks only to the one below, so the browser need not know your disk type; it asks 'save a file' and the layers handle the rest.",
            "This abstraction makes programs portable: the same open call works on a magnetic disk, SSD, or network drive because the kernel hides differences behind a uniform interface. The price is intermediate layers costing time, so systems engineers design interfaces carefully: simple enough for safety, powerful enough for performance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Simulate the layered journey of a save request\nlayers = ["app: save report.txt", "libc: open() wrapper", "kernel: check permission", "driver: write blocks", "SSD: store bytes"]\nfor i, layer in enumerate(layers, 1):\n    print(i, layer)',
          explanation: {
            ar: "رحلة طلب حفظ عبر الطبقات من التطبيق إلى القرص.",
            en: "A save request's journey through layers from app to disk.",
          },
          expectedOutput: "1 app: save report.txt\n2 libc: open() wrapper\n3 kernel: check permission\n4 driver: write blocks\n5 SSD: store bytes",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا المكون؟",
            en: "Decision: where does this component live?",
          },
          headers: {
            ar: ["المكون", "الطبقة", "السبب"],
            en: ["Component", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: ["متصفح ويب", "تطبيق (User Mode)", "لا يحتاج امتيازًا"],
              cellsEn: [
                "Web browser",
                "Application (user mode)",
                "Needs no privilege",
              ],
            },
            {
              cellsAr: [
                "جدولة المعالج",
                "النواة (Kernel)",
                "قرار موارد عالمي محمي",
              ],
              cellsEn: [
                "CPU scheduling",
                "Kernel",
                "Protected global resource decision",
              ],
            },
            {
              cellsAr: [
                "برنامج تشغيل بطاقة شبكة",
                "النواة غالبًا",
                "وصول مباشر للعتاد",
              ],
              cellsEn: [
                "Network card driver",
                "Usually kernel",
                "Direct hardware access",
              ],
            },
            {
              cellsAr: [
                "واجهة سطح المكتب",
                "خدمة مستخدم",
                "تعطلها لا يسقط النظام",
              ],
              cellsEn: [
                "Desktop UI",
                "User service",
                "Its crash must not down the system",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نداء النظام خطوة بخطوة",
          en: "A system call step by step",
        },
        paragraphs: {
          ar: [
            "عندما يستدعي برنامجك read()، تضع المكتبة رقم النداء ووسائطه في سجلات المعالج وتنفذ تعليمة trap. يبدل المعالج إلى وضع النواة ويقفز إلى نقطة دخول ثابتة، فتتحقق النواة: هل الواصف صالح؟ هل الذاكرة الهدف ملك للبرنامج؟ ثم تنفذ القراءة — وقد تنتظر القرص وتشغّل برنامجًا آخر أثناء الانتظار — ثم تضع النتيجة وتعود لوضع المستخدم عند التعليمة التالية.",
            "عدد النداءات محدود ومدروس: في Linux نحو 450 نداءً يغطي العمليات والملفات والذاكرة والشبكة والزمن. كل نداء سطح هجوم محتمل، لذا تتحقق النواة من كل وسيط كأنه قادم من خصم — لأن برنامجًا خبيثًا يستطيع استدعاء النداء مباشرة متجاوزًا المكتبات.",
          ],
          en: [
            "When your program calls read(), the library places the call number and arguments in CPU registers and executes a trap. The CPU switches to kernel mode and jumps to a fixed entry point; the kernel validates: is the descriptor valid, is the target buffer owned by the program? Then it performs the read—perhaps waiting for disk while running another program—places the result, and returns to user mode at the next instruction.",
            "The call count is limited and deliberate: Linux has roughly 450 covering processes, files, memory, network, and time. Each is a potential attack surface, so the kernel validates every argument as if from an adversary—because a malicious program can invoke the call directly, bypassing libraries.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Observe system calls of a tiny command on Linux (read-only tracing)\nstrace -e trace=openat,read,write ls /tmp 2>&1 | head -5",
          explanation: {
            ar: "أداة strace تُظهر نداءات النظام الحقيقية لأي برنامج.",
            en: "strace reveals a program's real system calls.",
          },
          expectedOutput: 'openat(AT_FDCWD, "/tmp", O_RDONLY) = 3',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: strace عدستك الأولى عند تعطل برنامج",
            en: "Tip: strace is your first lens when a program misbehaves",
          },
          body: {
            ar: "برنامج يتجمد أو يفشل بصمت؟ تتبع نداءاته يريك آخر ما طلبه من النواة وأين علق بالضبط.",
            en: "A program hangs or fails silently? Tracing its calls shows the last thing it asked the kernel and exactly where it stuck.",
          },
        },
      },
      {
        title: {
          ar: "وظائف الإدارة الأربع والحماية",
          en: "The four management jobs and protection",
        },
        paragraphs: {
          ar: [
            "إدارة المعالج تقرر من يعمل ومتى (الجدولة)، وإدارة الذاكرة تقسم RAM وتحميها، وإدارة الملفات تنظم التخزين الدائم بأسماء وصلاحيات، وإدارة الأجهزة تتحدث مع العتاد المتنوع عبر برامج تشغيل. فوقها الحماية والأمن: هوية مستخدم لكل عملية، وصلاحيات لكل مورد، وتدقيق للأحداث.",
            "كل وظيفة توازن بين أهداف متصارعة: عدالة مقابل سرعة استجابة في الجدولة، مشاركة مقابل عزل في الذاكرة، متانة مقابل سرعة في الملفات. فهم هذه المقايضات هو روح هندسة الأنظمة، وسنراها تتكرر في كل درس قادم بصور مختلفة.",
          ],
          en: [
            "CPU management decides who runs when (scheduling), memory management divides and protects RAM, file management organizes persistent storage with names and permissions, and device management talks to varied hardware via drivers. Above them, protection and security: a user identity per process, permissions per resource, and event auditing.",
            "Each job balances conflicting goals: fairness versus responsiveness in scheduling, sharing versus isolation in memory, durability versus speed in files. Understanding these trade-offs is the soul of systems engineering, recurring in every coming lesson in different forms.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'jobs = {"CPU": "scheduling", "Memory": "paging+protection", "Files": "names+permissions", "Devices": "drivers+interrupts"}\nfor resource, job in jobs.items():\n    print(f"{resource:8s} -> {job}")',
          explanation: {
            ar: "خريطة الموارد إلى وظائف إدارتها.",
            en: "Mapping resources to their management jobs.",
          },
          expectedOutput: "CPU      -> scheduling\nMemory   -> paging+protection\nFiles    -> names+permissions\nDevices  -> drivers+interrupts",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النواة ليست نظام التشغيل كله",
            en: "Note: the kernel is not the whole OS",
          },
          body: {
            ar: "الصدفة والخدمات والمكتبات أجزاء من النظام تعمل في وضع المستخدم؛ النواة هي القلب الممتاز فقط.",
            en: "Shell, services, and libraries are parts of the system running in user mode; the kernel is only the privileged heart.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الظن أن التطبيق يصل إلى العتاد مباشرة",
          en: "Mistake: thinking apps touch hardware directly",
        },
        body: {
          ar: "في الأنظمة الحديثة كل وصول للعتاد يمر بالنواة وبرامج تشغيلها؛ الاستثناءات النادرة محروسة بصلاحيات خاصة.",
          en: "In modern systems all hardware access passes through the kernel and its drivers; rare exceptions are guarded by special privileges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين النواة والتوزيعة",
          en: "Mistake: confusing kernel with distribution",
        },
        body: {
          ar: "Linux نواة؛ Ubuntu وFedora توزيعات تجمع النواة مع خدمات وأدوات وواجهات.",
          en: "Linux is a kernel; Ubuntu and Fedora are distributions bundling it with services, tools, and interfaces.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اعتبار وضع المستخدم حماية كافية وحده",
          en: "Mistake: treating user mode as sufficient protection alone",
        },
        body: {
          ar: "الفصل بالامتياز أساس، لكن ثغرة واحدة في النواة أو برنامج تشغيل تهدمه؛ لهذا تحديثات النواة أمنية بامتياز.",
          en: "Privilege separation is the foundation, but one kernel or driver flaw breaks it; hence kernel updates are security-critical.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف المكونات",
          en: "Exercise: classify the components",
        },
        prompt: {
          ar: "صنّف: متصفح، مجدول معالج، برنامج تشغيل طابعة، مدير نوافذ، نظام ملفات، مشغل فيديو — إلى نواة أو وضع مستخدم مع تعليل.",
          en: "Classify: browser, CPU scheduler, printer driver, window manager, file system, video player—into kernel or user mode with justification.",
        },
        requirements: {
          ar: ["تصنيف الستة كلها.", "تعليل بمعيار الامتياز والحماية."],
          en: [
            "Classify all six.",
            "Justify by privilege and protection criteria.",
          ],
        },
        hint: {
          ar: "اسأل: هل يحتاج وصولًا مباشرًا للعتاد أو قرارًا عالميًا محميًا؟",
          en: "Ask: does it need direct hardware access or a protected global decision?",
        },
        solution: {
          language: "python",
          code: 'items = {"browser":"user","scheduler":"kernel","printer driver":"kernel*","window manager":"user","file system":"kernel","video player":"user"}\nfor k,v in items.items(): print(k,"->",v)\n# * some drivers run in user space in microkernel designs',
          explanation: {
            ar: "المعيار هو الحاجة للامتياز لا الأهمية.",
            en: "The criterion is need for privilege, not importance.",
          },
        },
      },
      {
        title: { ar: "تمرين: تتبع نداء", en: "Exercise: trace a call" },
        prompt: {
          ar: "اشرح رحلة كتابة برنامج سطرًا في ملف: من fprintf حتى بايتات على القرص، مع ذكر لحظتي تبديل الوضع.",
          en: "Explain a program writing a line to a file: from fprintf to bytes on disk, naming both mode switches.",
        },
        requirements: {
          ar: ["ذكر التخزين المؤقت في المكتبة.", "ذكر trap والتحقق والعودة."],
          en: [
            "Mention library buffering.",
            "Mention trap, validation, and return.",
          ],
        },
        hint: {
          ar: "fprintf قد لا يستدعي النواة فورًا؛ متى يحدث write فعليًا؟",
          en: "fprintf may not call the kernel immediately; when does write actually happen?",
        },
        solution: {
          language: "bash",
          code: 'strace -e trace=write python3 -c "print(\'hello\')" 2>&1 | head -3\n# write(1, "hello\\n", 6) = 6  <- the guarded crossing',
          explanation: {
            ar: "المكتبة تجمّع، وwrite يعبر البوابة مرة واحدة.",
            en: "The library buffers; write crosses the gate once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام التشغيل مدير موارد ومجرد وحامٍ في آن واحد.",
      "النواة وحدها تعمل بامتياز كامل؛ البرامج مقيدة بوضع المستخدم.",
      "نداءات النظام بوابة محروسة وحيدة لطلب خدمات النواة.",
      "الوظائف الأربع: معالج وذاكرة وملفات وأجهزة، فوقها الحماية.",
      "كل قرار نظامي مقايضة بين عدالة وأداء وعزل ومتانة.",
    ],
    takeawaysEn: [
      "The OS is resource manager, abstractor, and protector at once.",
      "Only the kernel runs fully privileged; programs are confined to user mode.",
      "System calls are the single guarded gate for kernel services.",
      "Four jobs: CPU, memory, files, devices, with protection above.",
      "Every systems decision trades fairness, performance, isolation, durability.",
    ],
    glossary: [
      {
        term: "النواة (Kernel)",
        definition: {
          ar: "الجزء الممتاز من نظام التشغيل العامل بوضع النواة.",
          en: "The privileged part of the OS running in kernel mode.",
        },
      },
      {
        term: "وضع المستخدم (User Mode)",
        definition: {
          ar: "وضع مقيد تعمل فيه التطبيقات دون وصول مباشر للعتاد.",
          en: "Restricted mode where applications run without direct hardware access.",
        },
      },
      {
        term: "نداء النظام (System Call)",
        definition: {
          ar: "واجهة رسمية يطلب بها البرنامج خدمة من النواة.",
          en: "The official interface by which a program requests kernel service.",
        },
      },
      {
        term: "التجريد (Abstraction)",
        definition: {
          ar: "إخفاء فروق العتاد خلف واجهة موحدة بسيطة.",
          en: "Hiding hardware differences behind a uniform simple interface.",
        },
      },
      {
        term: "برنامج التشغيل (Device Driver)",
        definition: {
          ar: "كود النواة المتحدث مع جهاز بعينه.",
          en: "Kernel code that talks to a specific device.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# The kernel as gatekeeper: every request is checked\ndef syscall(name, allowed):\n    return f\"{name}: {'served' if allowed else 'EPERM denied'}\"\nprint(syscall('read own file', True))\nprint(syscall('read kernel memory', False))",
    quiz: [
      {
        questionAr: "برنامج يحاول الكتابة مباشرة في ذاكرة النواة. ماذا يحدث؟",
        questionEn:
          "A program tries writing directly into kernel memory. What happens?",
        optionsAr: [
          "يحدث Trap ويتدخل نظام التشغيل وقد ينهي البرنامج",
          "ينجح إن كان سريعًا",
          "تتجاهل الذاكرة الكتابة بصمت",
          "يعيد الجهاز التشغيل دائمًا",
        ],
        optionsEn: [
          "A trap occurs; the OS intervenes and may kill the program",
          "It succeeds if fast",
          "Memory silently ignores the write",
          "The machine always reboots",
        ],
        answer: 0,
        explanationAr:
          "حماية العتاد بالامتياز تحوّل المحاولة إلى مقاطعة للنواة.",
        explanationEn:
          "Hardware privilege protection turns the attempt into a kernel trap.",
      },
      {
        questionAr: "أي وصف أدق لنداء النظام؟",
        questionEn: "Which description of a system call is most accurate?",
        optionsAr: [
          "دالة مكتبة عادية",
          "بوابة محروسة تعبر بالبرنامج إلى وضع النواة لطلب خدمة",
          "تعليمة حسابية سريعة",
          "نوع من الملفات",
        ],
        optionsEn: [
          "An ordinary library function",
          "A guarded gate crossing into kernel mode to request service",
          "A fast arithmetic instruction",
          "A kind of file",
        ],
        answer: 1,
        explanationAr: "النداء يبدل الوضع ويخضع لتحقق النواة.",
        explanationEn:
          "The call switches mode and undergoes kernel validation.",
      },
      {
        questionAr: "نظام يتحكم في مكابح قطار بمواعيد نهائية صارمة. نوعه؟",
        questionEn:
          "A system controlling train brakes with hard deadlines. Its type?",
        optionsAr: [
          "دفعي",
          "تفاعلي مكتبي",
          "زمن حقيقي (Real-Time)",
          "موزع اجتماعي",
        ],
        optionsEn: [
          "Batch",
          "Desktop interactive",
          "Real-time",
          "Social distributed",
        ],
        answer: 2,
        explanationAr: "المواعيد النهائية الصارمة تعريف أنظمة الزمن الحقيقي.",
        explanationEn: "Hard deadlines define real-time systems.",
      },
      {
        questionAr: "لماذا لا تصل التطبيقات إلى القرص مباشرة؟",
        questionEn: "Why don't applications access the disk directly?",
        optionsAr: [
          "لأن القرص بطيء",
          "لأن المبرمجين يفضلون ذلك",
          "لأن الذاكرة أكبر",
          "لحماية البيانات وتنسيق التنافس وتجريد الفروق",
        ],
        optionsEn: [
          "Because disks are slow",
          "Because programmers prefer it",
          "Because memory is bigger",
          "To protect data, coordinate contention, and abstract differences",
        ],
        answer: 3,
        explanationAr: "الحماية والتنسيق والتجريد أسباب الوساطة.",
        explanationEn:
          "Protection, coordination, and abstraction justify mediation.",
      },
    ],
  },
  {
    slug: "hardware-for-os-interrupts",
    titleAr:
      "العتاد الذي يعتمد عليه نظام التشغيل (Hardware for OS): معالج ومقاطعات وذاكرة وDMA",
    titleEn:
      "Hardware the OS relies on: CPU, interrupts, memory hierarchy, and DMA",
    summaryAr:
      "النواة لا تعمل في فراغ: تعتمد على امتياز المعالج وسجلاته ومؤقته، والمقاطعات (Interrupts) التي تنبهها لاكتمال الأجهزة، وهرم الذاكرة من السجلات إلى القرص، والوصول المباشر للذاكرة (DMA) الذي ينقل البيانات دون إشغال المعالج. فهم هذا العتاد يفسر قرارات النواة كلها.",
    summaryEn:
      "The kernel does not work in a vacuum: it relies on CPU privilege, registers and timer, interrupts announcing device completion, the memory hierarchy from registers to disk, and DMA moving data without occupying the CPU. Understanding this hardware explains every kernel decision.",
    duration: "55 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "الدرس السابق: النواة ووضعا الامتياز ونداءات النظام.",
      "فكرة عامة عن السجلات والذاكرة المؤقتة (Cache) مفيدة.",
    ],
    prerequisitesEn: [
      "Previous lesson: kernel, privilege modes, system calls.",
      "A general idea of registers and cache helps.",
    ],
    objectivesAr: [
      "شرح دورة جلب-فك-تنفيذ والسجلات وعداد البرنامج.",
      "التمييز بين المقاطعة والاستثناء ونداء النظام.",
      "قراءة هرم الذاكرة وربط السرعة بالسعة والتكلفة.",
      "شرح DMA ولماذا يحرر المعالج من نقل البايتات.",
      "فهم المؤقت (Timer) أساسًا لاستباقية الجدولة.",
    ],
    objectivesEn: [
      "Explain fetch-decode-execute, registers, and the program counter.",
      "Distinguish interrupt, exception, and system call.",
      "Read the memory hierarchy linking speed, capacity, and cost.",
      "Explain DMA and why it frees the CPU from moving bytes.",
      "Understand the timer as the basis of preemptive scheduling.",
    ],
    explanationAr: [
      "المعالج آلة دورات: يجلب تعليمة من الذاكرة عند عداد البرنامج (Program Counter)، يفك ترميزها، ينفذها مستخدمًا سجلات (Registers) فائقة السرعة، ثم ينتقل للتالية. المعالجات الحديثة خطوط أنابيب (Pipelines) ونوى متعددة (Cores) تنفذ تعليمات كثيرة بالتوازي، لكن النموذج الذهني يبقى: تيار تعليمات وحالة صغيرة سريعة في السجلات. عند تبديل البرامج، تحفظ النواة هذه الحالة وتستعيد غيرها.",
      "كيف تعرف النواة أن القرص انتهى أو أن مفتاحًا ضُغط دون أن تسأل باستمرار؟ المقاطعات (Interrupts): إشارات عتادية توقف التيار الحالي، تحفظ الحالة، وتقفز إلى معالج مقاطعة (Interrupt Handler) في النواة يتعامل مع الحدث ثم يستأنف ما توقف. الاستثناءات (Exceptions) أخواتها من داخل التيار: قسمة على صفر أو وصول ذاكرة محظور. ونداء النظام مقاطعة برمجية مقصودة. ثلاثتها بوابات دخول للنواة.",
      "الذاكرة هرم: سجلات بزمن وصول شبه صفري وسعة بايتات، ذاكرة مؤقتة (Cache) L1/L2/L3 بسعة ميغابايتات، RAM بسعة غيغابايتات وزمن ~100 نانوثانية، ثم SSD وقرص أبطأ بآلاف المرات. مبدأ المحلية (Locality) — البرامج تعيد استخدام بيانات قريبة زمنيًا ومكانيًا — يجعل الهرم يعمل: معظم الوصولات تضرب المستويات السريعة. تصميم النواة يحترم هذا: بيانات ساخنة صغيرة متقاربة، وتجنب قفزات عشوائية في الذاكرة.",
      "نقل البيانات بين القرص والذاكرة بايتًا بايتًا عبر المعالج هدر؛ لذا الوصول المباشر للذاكرة (DMA): تأمر النواة وحدة DMA بالنقل من القرص إلى عنوان ذاكرة محدد، فيعمل المعالج على مهام أخرى، وعند الاكتمال تقاطع الوحدة النواة. والمؤقت (Timer) مقاطعة دورية كل بضعة ميلي ثانية تمنح النواة فرصة استباق برنامج يحتكر المعالج — دون مؤقت لا جدولة استباقية ولا نظام تفاعلي.",
    ],
    explanationEn: [
      "The CPU is a cycle machine: fetch an instruction at the program counter, decode it, execute using ultra-fast registers, move to the next. Modern CPUs are pipelines with multiple cores executing many instructions in parallel, but the mental model holds: an instruction stream plus small fast state in registers. When switching programs, the kernel saves this state and restores another's.",
      "How does the kernel know a disk finished or a key was pressed without asking constantly? Interrupts: hardware signals that halt the current stream, save state, and jump to a kernel interrupt handler that deals with the event and resumes. Exceptions are their in-stream siblings: division by zero or forbidden memory access. A system call is a deliberate software interrupt. All three are kernel entry gates.",
      "Memory is a hierarchy: registers with near-zero access and byte capacity, L1/L2/L3 cache in megabytes, RAM in gigabytes at ~100ns, then SSD and disk thousands of times slower. Locality—programs reuse nearby data in time and space—makes the hierarchy work: most accesses hit fast levels. Kernel design respects this: small hot data kept together, avoiding random memory jumps.",
      "Moving data byte by byte through the CPU is waste; hence DMA: the kernel orders the DMA unit to transfer from disk to a memory address while the CPU does other work, and the unit interrupts on completion. The timer is a periodic interrupt every few milliseconds giving the kernel a chance to preempt a CPU-hogging program—without a timer, no preemptive scheduling and no interactive system.",
    ],
    sections: [
      {
        title: {
          ar: "المقاطعات مقابل الاستطلاع",
          en: "Interrupts versus polling",
        },
        paragraphs: {
          ar: [
            "البديل عن المقاطعات هو الاستطلاع (Polling): سؤال الجهاز دوريًا «انتهيت؟». يهدر معالجًا لكنه بسيط ومتوقع، ويناسب أجهزة فائقة السرعة حيث المقاطعة لكل حدث أغلى من السؤال. الأنظمة الحديثة تمزج: مقاطعة أولى ثم استطلاع قصير عند فيض الأحداث، كما في بطاقات الشبكة عالية السرعة (NAPI في Linux).",
            "معالج المقاطعة يعمل بامتياز وفي سياق مقيد: يجب أن يكون قصيرًا، فلا ينام ولا ينتظر؛ يقرّ بالحدث ويجدول العمل الثقيل لاحقًا في خيط نواة. معالج بطيء يعني مقاطعات ضائعة واستجابة متقطعة لكل النظام.",
          ],
          en: [
            "The alternative to interrupts is polling: asking the device repeatedly 'done yet?' It wastes CPU but is simple and predictable, suiting ultra-fast devices where an interrupt per event costs more than asking. Modern systems blend: first interrupt, then brief polling under event floods, as in high-speed network cards (Linux NAPI).",
            "An interrupt handler runs privileged in a restricted context: it must be short, never sleeping or waiting; it acknowledges the event and schedules heavy work later in a kernel thread. A slow handler means lost interrupts and stuttering response system-wide.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Polling wastes checks; interrupts notify once\nevents_at = {50, 120, 900}\nchecks = sum(1 for t in range(1000))\nprint('polling checks:', checks, '| interrupts:', len(events_at))",
          explanation: {
            ar: "الاستطلاع يفحص ألف مرة لثلاثة أحداث؛ المقاطعة تنبه ثلاثًا فقط.",
            en: "Polling checks a thousand times for three events; interrupts notify thrice.",
          },
          expectedOutput: "polling checks: 1000 | interrupts: 3",
        },
        table: {
          title: {
            ar: "قرار: مقاطعة أم استطلاع؟",
            en: "Decision: interrupt or polling?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["ضغطات مفاتيح نادرة", "مقاطعة", "لا هدر انتظار"],
              cellsEn: ["Rare key presses", "Interrupt", "No wasted waiting"],
            },
            {
              cellsAr: [
                "بطاقة شبكة 100Gbps مزدحمة",
                "مزج NAPI",
                "مقاطعة لكل حزمة تخنق المعالج",
              ],
              cellsEn: [
                "Busy 100Gbps NIC",
                "NAPI blend",
                "Interrupt per packet chokes CPU",
              ],
            },
            {
              cellsAr: [
                "جهاز زمن حقيقي بسيط",
                "استطلاع مجدول",
                "توقع زمني صارم",
              ],
              cellsEn: [
                "Simple real-time device",
                "Scheduled polling",
                "Strict timing predictability",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "هرم الذاكرة والمحلية",
          en: "Memory hierarchy and locality",
        },
        paragraphs: {
          ar: [
            "كل مستوى أسرع أصغر وأغلى. الذاكرة المؤقتة تنسخ خطوطًا (Cache Lines) بحجم 64 بايتًا عادة؛ فقراءة بايت تجلب جيرانه، وهذا يفسر لماذا التكرار المتسلسل على مصفوفة أسرع بمرات من القفز العشوائي. مشاركة خط بين نواتين تكتبان فيه تسبب ارتدادًا (False Sharing) يبطئ برامج متوازية بلا سبب ظاهر في الكود.",
            "النواة تستثمر المحلية: جدولة خيط على نفس النواة التي عمل عليها تبقي ذاكرته المؤقتة ساخنة (Cache Affinity)، وتخصيص ذاكرة قريبة من المعالج في أنظمة NUMA يقلل زمن الوصول. الأداء ليس خوارزميات فقط؛ إنه جغرافيا بيانات.",
          ],
          en: [
            "Each faster level is smaller and pricier. Cache copies lines, typically 64 bytes; reading one byte fetches its neighbours, explaining why sequential array scans beat random jumps manyfold. Two cores writing the same line cause false sharing that slows parallel programs with no visible cause in code.",
            "The kernel exploits locality: scheduling a thread on the core it last ran keeps its cache hot (affinity), and allocating memory near the CPU in NUMA systems cuts access time. Performance is not only algorithms; it is data geography.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Sequential access reuses cache lines; strided access wastes them\nline = 64; n = 6400\nseq_misses = n // line\nstride_misses = n  # every access a new line\nprint('sequential misses:', seq_misses, '| strided misses:', stride_misses)",
          explanation: {
            ar: "نفس البيانات، نمط وصول مختلف، فرق 64 ضعفًا في الإخفاقات.",
            en: "Same data, different access pattern, 64x miss difference.",
          },
          expectedOutput: "sequential misses: 100 | strided misses: 6400",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قِس قبل أن تلوم الخوارزمية",
            en: "Tip: measure before blaming the algorithm",
          },
          body: {
            ar: "بطء غامض في حلقة بسيطة غالبًا إخفاقات ذاكرة مؤقتة؛ أدوات مثل perf stat تُظهرها بالأرقام.",
            en: "Mysterious slowness in a simple loop is often cache misses; tools like perf stat show them numerically.",
          },
        },
      },
      {
        title: {
          ar: "DMA والمؤقت: محركا التعددية",
          en: "DMA and timer: engines of multiprogramming",
        },
        paragraphs: {
          ar: [
            "بفضل DMA يستطيع القرص ملء الذاكرة بينما المعالج يحسب؛ وبفضل المؤقت تستطيع النواة انتزاع المعالج من برنامج لا يتعاون. معًا يجعلان التعددية عملية: انتظار الإدخال/الإخراج لا يجمّد الجهاز، واحتكار المعالج لا يدوم. هاتان الآليتان العتاديتان شرطا كل نظام حديث متعدد المهام.",
            "لكن DMA سلاح ذو حدين أمنيًا: جهاز يستطيع الكتابة في أي ذاكرة يتجاوز حماية النواة، لذا وحدة IOMMU تقيد عناوين DMA المسموحة لكل جهاز، خاصة مع أجهزة خارجية قابلة للتوصيل السريع.",
          ],
          en: [
            "Thanks to DMA the disk fills memory while the CPU computes; thanks to the timer the kernel can seize the CPU from an uncooperative program. Together they make multiprogramming practical: I/O waits do not freeze the machine, and CPU hogging does not last. These two hardware mechanisms are prerequisites of every modern multitasking system.",
            "But DMA is a security double-edged sword: a device writing anywhere bypasses kernel protection, so the IOMMU restricts allowed DMA addresses per device, especially for hot-pluggable externals.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# CPU busy-time: programmed I/O vs DMA for 1 GB transfer\ncpu_ghz = 3_000_000_000\nbytes_total = 1_000_000_000\npio_cycles = bytes_total * 10          # CPU moves every byte\ndma_cycles = 1000                      # CPU only sets up transfer\nprint('PIO CPU seconds:', round(pio_cycles/cpu_ghz,2), '| DMA setup cycles:', dma_cycles)",
          explanation: {
            ar: "DMA يحرر المعالج من ثواني نقل إلى إعداد لحظي.",
            en: "DMA frees the CPU from seconds of copying to instant setup.",
          },
          expectedOutput: "PIO CPU seconds: 3.33 | DMA setup cycles: 1000",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مقاطعات مفرطة تخنق النظام",
            en: "Warning: interrupt storms choke the system",
          },
          body: {
            ar: "جهاز معطوب يطلق آلاف المقاطعات في الثانية يستهلك المعالج في المعالجات؛ راقب /proc/interrupts عند بطء غامض.",
            en: "A faulty device firing thousands of interrupts per second burns CPU in handlers; check /proc/interrupts for mysterious slowness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الظن أن RAM أسرع ما يكفي دائمًا",
          en: "Mistake: assuming RAM is fast enough",
        },
        body: {
          ar: "وصول RAM أبطأ من السجلات بمئات المرات؛ الذاكرة المؤقتة هي ما ينقذ الأداء فعليًا.",
          en: "RAM access is hundreds of times slower than registers; cache is what actually saves performance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج مقاطعة يقوم بعمل ثقيل",
          en: "Mistake: heavy work inside an interrupt handler",
        },
        body: {
          ar: "المعالج يجب أن يقرّ ويؤجل؛ العمل الطويل فيه يعطل أحداثًا أخرى ويكسر الاستجابة.",
          en: "Handlers must acknowledge and defer; long work blocks other events and breaks responsiveness.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تجاهل أمن DMA",
          en: "Mistake: ignoring DMA security",
        },
        body: {
          ar: "جهاز خارجي بلا IOMMU قد يقرأ ذاكرة النواة؛ فعّل حماية DMA في الإعدادات الحديثة.",
          en: "An external device without IOMMU may read kernel memory; enable DMA protection in modern firmware settings.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: صنّف الأحداث", en: "Exercise: classify events" },
        prompt: {
          ar: "صنّف: انتهاء قراءة قرص، قسمة على صفر، طلب فتح ملف، ضغطة مفتاح، انتهاء شريحة زمنية — إلى مقاطعة أو استثناء أو نداء نظام.",
          en: "Classify: disk read completion, division by zero, file-open request, key press, time-slice expiry—interrupt, exception, or system call.",
        },
        requirements: {
          ar: ["تصنيف الخمسة.", "ذكر مصدر كل حدث: عتاد أم تيار تعليمات."],
          en: [
            "Classify all five.",
            "Name each source: hardware or instruction stream.",
          ],
        },
        hint: {
          ar: "المؤقت عتاد؛ القسمة داخل التيار؛ الفتح مقصود برمجيًا.",
          en: "Timer is hardware; division is in-stream; open is deliberate software.",
        },
        solution: {
          language: "python",
          code: "events = {'disk done':'interrupt','div by zero':'exception','open file':'syscall','key press':'interrupt','slice expiry':'timer interrupt'}\nfor k,v in events.items(): print(k,'->',v)",
          explanation: {
            ar: "ثلاث بوابات دخول للنواة بمصادر مختلفة.",
            en: "Three kernel entry gates from different sources.",
          },
        },
      },
      {
        title: { ar: "تمرين: حساب هرم", en: "Exercise: hierarchy math" },
        prompt: {
          ar: "برنامج يصل ذاكرة مليون مرة: 90% تضرب Cache بزمن 1ns، و9% RAM بزمن 100ns، و1% SSD بزمن 100,000ns. احسب متوسط زمن الوصول وأين يتركز الزمن.",
          en: "A program accesses memory a million times: 90% cache hits at 1ns, 9% RAM at 100ns, 1% SSD at 100,000ns. Compute average access time and where time concentrates.",
        },
        requirements: {
          ar: ["متوسط مرجح صحيح.", "ملاحظة هيمنة النسبة الصغيرة البطيئة."],
          en: [
            "Correct weighted average.",
            "Note the small slow fraction dominates.",
          ],
        },
        hint: {
          ar: "اضرب كل نسبة في زمنها واجمع.",
          en: "Multiply each fraction by its time and sum.",
        },
        solution: {
          language: "python",
          code: "avg = 0.90*1 + 0.09*100 + 0.01*100000\nprint('average ns:', avg)  # SSD 1% contributes 1000 of 1009.9",
          explanation: {
            ar: "واحد بالمئة بطيء يهيمن على المتوسط كله.",
            en: "One slow percent dominates the whole average.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعالج تيار تعليمات وحالة سجلات تحفظها النواة عند التبديل.",
      "المقاطعات والاستثناءات ونداءات النظام بوابات دخول النواة الثلاث.",
      "هرم الذاكرة يعمل بفضل المحلية؛ نمط الوصول يصنع الأداء.",
      "DMA ينقل دون إشغال المعالج، وIOMMU يقيده أمنيًا.",
      "المؤقت أساس الاستباقية: لا احتكار دائم للمعالج.",
    ],
    takeawaysEn: [
      "The CPU is an instruction stream plus register state the kernel saves on switches.",
      "Interrupts, exceptions, and system calls are the three kernel entry gates.",
      "The memory hierarchy works via locality; access pattern makes performance.",
      "DMA transfers without occupying the CPU; the IOMMU constrains it securely.",
      "The timer enables preemption: no permanent CPU hogging.",
    ],
    glossary: [
      {
        term: "المقاطعة (Interrupt)",
        definition: {
          ar: "إشارة عتادية توقف التيار لمعالجة حدث جهاز.",
          en: "Hardware signal halting the stream to handle a device event.",
        },
      },
      {
        term: "الاستثناء (Exception)",
        definition: {
          ar: "حدث داخل تيار التعليمات كقسمة على صفر.",
          en: "In-stream event such as division by zero.",
        },
      },
      {
        term: "الذاكرة المؤقتة (Cache)",
        definition: {
          ar: "ذاكرة صغيرة سريعة تنسخ خطوطًا من RAM.",
          en: "Small fast memory copying lines from RAM.",
        },
      },
      {
        term: "الوصول المباشر للذاكرة (DMA)",
        definition: {
          ar: "نقل جهاز-ذاكرة دون مرور بايتات بالمعالج.",
          en: "Device-memory transfer without bytes passing through the CPU.",
        },
      },
      {
        term: "المحلية (Locality)",
        definition: {
          ar: "ميل البرامج لإعادة استخدام بيانات قريبة زمنيًا ومكانيًا.",
          en: "Programs' tendency to reuse nearby data in time and space.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Three gates into the kernel\ngates = {'interrupt':'disk finished','exception':'page fault','syscall':'read file'}\nfor gate, example in gates.items():\n    print(f'{gate:10s} e.g. {example}')",
    quiz: [
      {
        questionAr:
          "برنامج يحتكر المعالج في حلقة لا نهائية، ومع ذلك يستجيب النظام. السبب؟",
        questionEn:
          "A program hogs the CPU in an infinite loop, yet the system responds. Why?",
        optionsAr: [
          "المقاطعات المؤقتة تستبقه دوريًا",
          "البرنامج يتعاون سرًا",
          "الذاكرة المؤقتة توقفه",
          "القرص يتدخل",
        ],
        optionsEn: [
          "Timer interrupts preempt it periodically",
          "The program secretly cooperates",
          "Cache stops it",
          "The disk intervenes",
        ],
        answer: 0,
        explanationAr: "المؤقت يمنح النواة فرصة استباق منتظمة.",
        explanationEn: "The timer gives the kernel regular preemption chances.",
      },
      {
        questionAr: "قراءة قرص كبيرة لا تجمّد المعالج بفضل؟",
        questionEn: "A large disk read does not freeze the CPU thanks to?",
        optionsAr: [
          "الاستطلاع",
          "DMA مع مقاطعة اكتمال",
          "ذاكرة مؤقتة أكبر",
          "نداءات نظام أكثر",
        ],
        optionsEn: [
          "Polling",
          "DMA with completion interrupt",
          "Bigger cache",
          "More system calls",
        ],
        answer: 1,
        explanationAr: "DMA ينقل والمقاطعة تنبه عند الانتهاء.",
        explanationEn: "DMA transfers; the interrupt signals completion.",
      },
      {
        questionAr:
          "حلقة تقفز عشوائيًا في مصفوفة ضخمة أبطأ بكثير من مسح متسلسل. السبب الأرجح؟",
        questionEn:
          "Random jumps in a huge array are far slower than a sequential scan. Likely cause?",
        optionsAr: [
          "القسمة بطيئة",
          "المؤقت يقاطعها",
          "إخفاقات ذاكرة مؤقتة لفقدان المحلية المكانية",
          "الملفات مغلقة",
        ],
        optionsEn: [
          "Slow division",
          "Timer interrupts",
          "Cache misses from lost spatial locality",
          "Closed files",
        ],
        answer: 2,
        explanationAr: "الخطوط المؤقتة تكافئ التسلسل وتعاقب القفز.",
        explanationEn: "Cache lines reward sequence and punish jumping.",
      },
      {
        questionAr: "أي حدث استثناء لا مقاطعة؟",
        questionEn: "Which event is an exception, not an interrupt?",
        optionsAr: [
          "ضغطة مفتاح",
          "انتهاء شبكة",
          "انتهاء مؤقت",
          "وصول لذاكرة غير مخصصة",
        ],
        optionsEn: [
          "Key press",
          "Network completion",
          "Timer expiry",
          "Access to unallocated memory",
        ],
        answer: 3,
        explanationAr: "الاستثناء يولد داخل تيار التعليمات نفسه.",
        explanationEn: "Exceptions arise inside the instruction stream itself.",
      },
    ],
  },
  {
    slug: "processes-pcb-lifecycle",
    titleAr:
      "العمليات وكتلة التحكم ودورة الحياة (Processes & PCB): برنامج قيد التنفيذ",
    titleEn: "Processes and the PCB lifecycle: a program in execution",
    summaryAr:
      "العملية (Process) هي وحدة العزل والموارد في نظام التشغيل: برنامج قيد التنفيذ بذاكرته وملفاته وحالته. ندرس كتلة التحكم بالعملية (PCB)، وحالاتها من الإنشاء إلى الإنهاء، ومساحة عناوينها، وتبديل السياق (Context Switch) الذي يجعل مئات العمليات تتقاسم معالجًا واحدًا.",
    summaryEn:
      "The process is the OS unit of isolation and resources: a program in execution with its memory, files, and state. We study the process control block (PCB), states from creation to termination, its address space, and the context switch letting hundreds of processes share one CPU.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "النواة والمقاطعات والمؤقت من الدرسين السابقين.",
      "فكرة البرنامج ملفًا تنفيذيًا على القرص.",
    ],
    prerequisitesEn: [
      "Kernel, interrupts, and timer from previous lessons.",
      "The idea of a program as an executable file on disk.",
    ],
    objectivesAr: [
      "التمييز بين البرنامج والعملية.",
      "تعداد محتويات PCB ووظيفة كل جزء.",
      "تتبع حالات العملية وانتقالاتها المشروعة.",
      "وصف مساحة عناوين العملية أقسامًا.",
      "شرح تبديل السياق وتكلفته.",
    ],
    objectivesEn: [
      "Distinguish program from process.",
      "List PCB contents and each part's role.",
      "Trace process states and legal transitions.",
      "Describe a process address space section by section.",
      "Explain context switching and its cost.",
    ],
    explanationAr: [
      "البرنامج ملف ساكن على القرص؛ العملية (Process) برنامج قيد التنفيذ: تعليمات تُنفذ، وبيانات تتغير، وملفات مفتوحة، وحالة معالج لحظية. تشغيل نفس البرنامج مرتين يخلق عمليتين مستقلتين بذاكرتين منفصلتين لا ترى إحداهما الأخرى. هذا العزل هو ما يجعل تعطل تطبيق لا يفسد جاره، وهو أساس الأمان والاستقرار.",
      "لكل عملية كتلة تحكم (Process Control Block - PCB) في ذاكرة النواة: معرّفها PID، حالتها، عداد برنامجها وسجلاتها المحفوظة، جداول صفحات ذاكرتها، ملفاتها المفتوحة، أولويتها، وهوية مالكها. PCB هي «ملف العملية» الذي تستعين به النواة عند كل قرار: جدولة أو حماية أو إنهاء. عندما لا تعمل العملية، تعيش حالتها كاملة في PCB وذاكرتها.",
      "تتنقل العملية بين حالات: جديدة (New) عند الإنشاء، جاهزة (Ready) تنتظر المعالج، جارية (Running) على معالج، منتظرة/محجوبة (Waiting/Blocked) لحدث كقراءة قرص أو إدخال، ومنتهية (Terminated) بانتظار جمع نتيجتها. الانتقالات محكومة: الجارية قد تُستبق إلى جاهزة بالمؤقت، أو تحجب نفسها بطلب إدخال، والمنتظرة تعود جاهزة عند وقوع الحدث لا جارية مباشرة.",
      "مساحة عناوين العملية (Address Space) خريطة ذاكرتها الخاصة: نص البرنامج (Text)، بيانات ثابتة، كومة (Heap) تنمو للأسفل/الأعلى مع malloc، مكدس (Stack) لنداءات الدوال، ومنطقة نواة محمية في الأعلى عادة. التبديل بين العمليات (Context Switch) يحفظ سجلات الجارية في PCBها ويستعيد سجلات التالية ويبدل جداول الصفحات — عملية بميكروثوانٍ تكلف أيضًا برودة الذاكرة المؤقتة.",
    ],
    explanationEn: [
      "A program is a static file on disk; a process is a program in execution: instructions running, data changing, files open, instantaneous CPU state. Running the same program twice creates two independent processes with separate memories invisible to each other. This isolation keeps one app's crash from corrupting its neighbour—the basis of security and stability.",
      "Each process has a process control block (PCB) in kernel memory: its PID, state, saved program counter and registers, memory page tables, open files, priority, and owner identity. The PCB is the process's 'file' the kernel consults for every decision: scheduling, protection, termination. When not running, its entire state lives in the PCB and its memory.",
      "A process moves among states: new at creation, ready awaiting CPU, running on a CPU, waiting/blocked for an event like disk read or input, and terminated awaiting result collection. Transitions are governed: running may be preempted to ready by the timer or block itself on I/O; waiting returns to ready when the event occurs, never directly to running.",
      "A process address space is its private memory map: program text, static data, a heap growing with malloc, a stack for function calls, and a protected kernel region usually at top. A context switch saves the running process's registers into its PCB, restores the next one's, and swaps page tables—microseconds of work also costing cache coldness.",
    ],
    sections: [
      {
        title: {
          ar: "حالات العملية وانتقالاتها",
          en: "Process states and transitions",
        },
        paragraphs: {
          ar: [
            "في أي لحظة معظم العمليات ليست جارية: تنتظر إدخالًا أو شبكة أو مؤقتًا. هذا طبيعي وصحي؛ المعالج يخدم الجاهزات بالتناوب. عملية «عالقة» في حالة انتظار غير قابلة للمقاطعة (D في Linux) تنتظر عتادًا غالبًا، بينما النائمة القابلة للمقاطعة (S) تنتظر حدثًا عاديًا كإدخال مستخدم.",
            "قراءة ps وtop تصبح مفهومة الآن: الحالة R جارية/جاهزة، S نائمة، D انتظار قرص، Z زومبي منتهية تنتظر أباها، T موقوفة بإشارة. تشخيص بطء نظام يبدأ من توزيع الحالات لا من نسبة المعالج وحدها.",
          ],
          en: [
            "At any moment most processes are not running: they await input, network, or timers. That is normal and healthy; the CPU serves ready ones in turn. A process stuck in uninterruptible sleep (D in Linux) usually awaits hardware, while interruptible sleep (S) awaits ordinary events like user input.",
            "Reading ps and top now makes sense: R running/ready, S sleeping, D disk wait, Z zombie terminated awaiting parent, T stopped by signal. Diagnosing a slow system starts from state distribution, not CPU percentage alone.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ps -eo pid,stat,comm | head -8\n# STAT: R running, S sleeping, D disk wait, Z zombie",
          explanation: {
            ar: "حالات العمليات الحية على جهازك الآن.",
            en: "Live process states on your machine right now.",
          },
          expectedOutput: "PID STAT COMMAND",
        },
        table: {
          title: {
            ar: "قرار: ماذا تعني هذه الحالة؟",
            en: "Decision: what does this state mean?",
          },
          headers: {
            ar: ["الحالة", "المعنى", "إجراء"],
            en: ["State", "Meaning", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "R كثيرة",
                "تنافس على المعالج",
                "فحص الجدولة والأولويات",
              ],
              cellsEn: [
                "Many R",
                "CPU contention",
                "Check scheduling and priorities",
              ],
            },
            {
              cellsAr: [
                "D كثيرة",
                "اختناق قرص/شبكة تخزين",
                "فحص الإدخال/الإخراج والعتاد",
              ],
              cellsEn: [
                "Many D",
                "Disk/storage bottleneck",
                "Check I/O and hardware",
              ],
            },
            {
              cellsAr: [
                "Z متراكمة",
                "أب لا يجمع أبناءه",
                "إصلاح الأب أو إعادة تشغيله",
              ],
              cellsEn: [
                "Accumulating Z",
                "Parent not reaping children",
                "Fix or restart the parent",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مساحة العناوين من الداخل",
          en: "Inside the address space",
        },
        paragraphs: {
          ar: [
            "المكدس ينمو مع كل نداء دالة بإطار يحمل متغيرات محلية وعنوان عودة؛ تجاوزه يفيض (Stack Overflow). الكومة تنمو بطلبات تخصيص ديناميكية وتتحرر صراحة أو بجمع قمامة. بينهما فراغ افتراضي ضخم لا يكلف ذاكرة فعلية حتى يُلمس — بفضل الذاكرة الافتراضية التي ندرسها لاحقًا.",
            "أقسام النص والبيانات الثابتة قد تُشارك بين عمليات نفس البرنامج توفيرًا للذاكرة، بينما الكومة والمكدس خاصان دائمًا. حماية الصفحات تجعل قسم النص للقراءة والتنفيذ فقط، فلا يستطيع برنامج تعديل تعليماته أو تنفيذ بياناته — دفاع أمني أساسي (W^X).",
          ],
          en: [
            "The stack grows with each function call by a frame holding locals and return address; exceeding it overflows. The heap grows by dynamic allocation requests, freed explicitly or by garbage collection. Between them lies vast virtual space costing no physical memory until touched—thanks to virtual memory studied later.",
            "Text and static data sections may be shared among processes of the same program to save memory, while heap and stack are always private. Page protection makes text read-execute only, so a program cannot modify its instructions or execute its data—a core security defense (W^X).",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat /proc/self/maps | head -6\n# address range  perms  offset  device  inode  pathname",
          explanation: {
            ar: "خريطة ذاكرة عملية حقيقية من نواة Linux.",
            en: "A real process memory map from the Linux kernel.",
          },
          expectedOutput: "55..-55.. r--p 00000000",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: /proc نافذتك على PCB",
            en: "Tip: /proc is your window into the PCB",
          },
          body: {
            ar: "ملفات /proc/<pid>/status وmaps وfd تعرض حالة أي عملية وذاكرتها وملفاتها دون أدوات خاصة.",
            en: "Files /proc/<pid>/status, maps, and fd expose any process's state, memory, and files without special tools.",
          },
        },
      },
      {
        title: {
          ar: "تبديل السياق وتكلفته الخفية",
          en: "Context switch and its hidden cost",
        },
        paragraphs: {
          ar: [
            "التبديل نفسه حفظ واستعادة سجلات وتبديل جداول صفحات: بضعة ميكروثوانٍ. الكلفة الخفية أكبر: الذاكرة المؤقتة وTLB للعملية الجديدة باردتان، فأول وصولاتها بطيئة. لهذا تبديلات مفرطة — خيوط كثيرة تتنافس — تخفض الإنتاجية رغم أن المعالج «مشغول» 100%.",
            "تصميم الأنظمة يوازن: شرائح زمنية أطول تقلل التبديل لكنها تؤخر الاستجابة؛ تجميع العمل في دفعات يقلل النداءات والتبديلات. قياس vmstat لعمود cs (تبديلات/ثانية) يكشف العاصفة التبديلية عند بطء غامض.",
          ],
          en: [
            "The switch itself saves/restores registers and swaps page tables: a few microseconds. The hidden cost is larger: the new process's cache and TLB are cold, so its first accesses are slow. Excessive switching—many contending threads—cuts throughput even at 100% CPU 'busy'.",
            "Systems design balances: longer time slices reduce switching but delay responsiveness; batching work reduces calls and switches. Watching vmstat's cs column (switches/second) reveals switch storms behind mysterious slowness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Context-switch overhead estimate\nswitch_us = 5; switches_per_sec = 20000\noverhead_ms = switch_us * switches_per_sec / 1000\nprint('switch overhead per second (ms):', overhead_ms)",
          explanation: {
            ar: "عشرون ألف تبديل تستهلك عُشر الثانية قبل كلفة البرودة.",
            en: "Twenty thousand switches eat a tenth of a second before coldness cost.",
          },
          expectedOutput: "switch overhead per second (ms): 100.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معالج مشغول لا يعني عملًا مفيدًا",
            en: "Warning: busy CPU does not mean useful work",
          },
          body: {
            ar: "نسبة استخدام عالية مع إنتاجية منخفضة قد تعني تبديلات أو مقاطعات أو انتظار أقفال، لا حسابًا حقيقيًا.",
            en: "High utilization with low throughput may mean switching, interrupts, or lock waiting—not real computation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين البرنامج والعملية",
          en: "Mistake: confusing program with process",
        },
        body: {
          ar: "ملف واحد قد يولّد مئات العمليات؛ لكل عملية ذاكرة وحالة مستقلة.",
          en: "One file can spawn hundreds of processes; each has independent memory and state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار الزومبي عملية حية تستهلك معالجًا",
          en: "Mistake: treating zombies as live CPU consumers",
        },
        body: {
          ar: "الزومبي منتهية؛ يبقى سجل خروجها فقط حتى يجمعه الأب، ولا تستهلك معالجًا أو ذاكرة تذكر.",
          en: "Zombies are terminated; only their exit record remains until the parent reaps, consuming no notable CPU or memory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قتل عملية D بالقوة وتوقع استجابة فورية",
          en: "Mistake: force-killing a D-state process expecting instant response",
        },
        body: {
          ar: "الانتظار غير القابل للمقاطعة لا يستجيب للإشارات حتى ينتهي انتظار العتاد؛ عالج سبب الإدخال/الإخراج.",
          en: "Uninterruptible sleep ignores signals until hardware wait ends; fix the I/O cause.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: تتبع حالات", en: "Exercise: trace states" },
        prompt: {
          ar: "محرر نصوص: يبدأ، ينتظر ضغطة، يكتب حرفًا، يحفظ على قرص بطيء، ثم يُغلق. اذكر حالة العملية في كل مرحلة وسبب الانتقال.",
          en: "A text editor: starts, awaits a key, types a character, saves to a slow disk, then closes. Name its state at each stage and transition cause.",
        },
        requirements: {
          ar: ["خمس مراحل بحالات صحيحة.", "تمييز الحجب عن الاستباق."],
          en: [
            "Five stages with correct states.",
            "Distinguish blocking from preemption.",
          ],
        },
        hint: {
          ar: "انتظار الضغطة حجب؛ انتهاء الحفظ إيقاظ إلى جاهزة.",
          en: "Awaiting a key is blocking; save completion wakes to ready.",
        },
        solution: {
          language: "python",
          code: "trace = ['new','ready','running','waiting(key)','running','waiting(disk)','ready','running','terminated']\nprint(' -> '.join(trace))",
          explanation: {
            ar: "كل انتقال له سبب: حدث أو مؤقت أو طلب.",
            en: "Every transition has a cause: event, timer, or request.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة خريطة ذاكرة",
          en: "Exercise: read a memory map",
        },
        prompt: {
          ar: "شغّل cat /proc/self/maps وحدد أقسام النص والكومة والمكدس والمكتبات من أذوناتها ومساراتها.",
          en: "Run cat /proc/self/maps and identify text, heap, stack, and library regions from permissions and paths.",
        },
        requirements: {
          ar: ["تحديد أربعة أقسام.", "ربط الأذونات rwx بالوظيفة."],
          en: ["Identify four regions.", "Link rwx permissions to function."],
        },
        hint: {
          ar: "ابحث عن [heap] و[stack] ومسارات .so.",
          en: "Look for [heap], [stack], and .so paths.",
        },
        solution: {
          language: "bash",
          code: "grep -E 'heap|stack|\\.so' /proc/self/maps | head -5",
          explanation: {
            ar: "الأذونات تكشف: نص r-x، بيانات rw-، مكدس rw-.",
            en: "Permissions reveal: text r-x, data rw-, stack rw-.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العملية برنامج قيد التنفيذ بعزل وموارد خاصة.",
      "PCB ملف العملية في النواة: حالة وسجلات وذاكرة وملفات وهوية.",
      "الحالات: جديدة، جاهزة، جارية، منتظرة، منتهية بانتقالات محكومة.",
      "مساحة العناوين: نص وبيانات وكومة ومكدس ونواة محمية.",
      "تبديل السياق رخيص ظاهريًا ومكلف ببرودة الذاكرة المؤقتة.",
    ],
    takeawaysEn: [
      "A process is a program in execution with isolation and private resources.",
      "The PCB is the process's kernel file: state, registers, memory, files, identity.",
      "States: new, ready, running, waiting, terminated with governed transitions.",
      "Address space: text, data, heap, stack, protected kernel.",
      "Context switches are cheap visibly, costly via cache coldness.",
    ],
    glossary: [
      {
        term: "العملية (Process)",
        definition: {
          ar: "برنامج قيد التنفيذ بذاكرة وحالة وموارد خاصة.",
          en: "Program in execution with private memory, state, resources.",
        },
      },
      {
        term: "كتلة التحكم بالعملية (PCB)",
        definition: {
          ar: "بنية النواة الحاملة حالة العملية ومواردها.",
          en: "Kernel structure holding process state and resources.",
        },
      },
      {
        term: "مساحة العناوين (Address Space)",
        definition: {
          ar: "خريطة ذاكرة العملية الافتراضية الخاصة.",
          en: "The process's private virtual memory map.",
        },
      },
      {
        term: "تبديل السياق (Context Switch)",
        definition: {
          ar: "حفظ حالة عملية واستعادة أخرى على المعالج.",
          en: "Saving one process's state and restoring another's on CPU.",
        },
      },
      {
        term: "الزومبي (Zombie)",
        definition: {
          ar: "عملية منتهية تنتظر جمع أبيها لنتيجة خروجها.",
          en: "Terminated process awaiting parent reaping its exit status.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Process lifecycle in miniature\nstates = ['new','ready','running','waiting','ready','running','terminated']\nfor a,b in zip(states, states[1:]):\n    print(f'{a} -> {b}')",
    quiz: [
      {
        questionAr: "تشغيل نفس المحرر مرتين يخلق؟",
        questionEn: "Running the same editor twice creates?",
        optionsAr: [
          "عمليتين مستقلتين بذاكرتين منفصلتين",
          "عملية واحدة بذاكرة مشتركة",
          "برنامجين على القرص",
          "خيطين حتمًا",
        ],
        optionsEn: [
          "Two independent processes with separate memories",
          "One process with shared memory",
          "Two programs on disk",
          "Necessarily two threads",
        ],
        answer: 0,
        explanationAr: "كل تشغيل عملية مستقلة معزولة.",
        explanationEn: "Each launch is an independent isolated process.",
      },
      {
        questionAr: "عملية تنتظر قراءة قرص تنتقل من جارية إلى؟",
        questionEn: "A process awaiting a disk read moves from running to?",
        optionsAr: ["جاهزة", "منتظرة/محجوبة", "منتهية", "جديدة"],
        optionsEn: ["Ready", "Waiting/blocked", "Terminated", "New"],
        answer: 1,
        explanationAr: "طلب الإدخال/الإخراج يحجب العملية حتى الاكتمال.",
        explanationEn: "An I/O request blocks the process until completion.",
      },
      {
        questionAr: "أين تحفظ النواة سجلات عملية مستبقة؟",
        questionEn:
          "Where does the kernel save a preempted process's registers?",
        optionsAr: [
          "في ملف على القرص",
          "في ذاكرة عملية أخرى",
          "في كتلة تحكمها PCB",
          "لا تحفظها",
        ],
        optionsEn: [
          "In a disk file",
          "In another process's memory",
          "In its PCB",
          "It does not save them",
        ],
        answer: 2,
        explanationAr: "PCB تحمل الحالة المحفوظة كاملة.",
        explanationEn: "The PCB holds the full saved state.",
      },
      {
        questionAr: "عملية زومبي تعني؟",
        questionEn: "A zombie process means?",
        optionsAr: [
          "تعمل بسرعة قصوى",
          "محجوبة على قرص",
          "بلا ذاكرة إطلاقًا منذ البدء",
          "منتهية تنتظر جمع الأب لنتيجتها",
        ],
        optionsEn: [
          "Running at max speed",
          "Blocked on disk",
          "Never had memory",
          "Terminated, awaiting parent to reap its status",
        ],
        answer: 3,
        explanationAr: "يبقى سجل الخروج فقط حتى الجمع.",
        explanationEn: "Only the exit record remains until reaped.",
      },
    ],
  },
  {
    slug: "process-creation-ipc-signals",
    titleAr:
      "إنشاء العمليات والتواصل والإشارات (Fork, Exec, IPC & Signals): عائلات تتحدث",
    titleEn: "Process creation, IPC, and signals: families that talk",
    summaryAr:
      "كيف تولد العمليات وتتواصل وتموت بكرامة؟ fork تنسخ، exec تستبدل، wait تجمع، والأنابيب (Pipes) والمقابس (Sockets) والذاكرة المشتركة قنوات تواصل بين العمليات (IPC)، والإشارات (Signals) مقاطعات برمجية للتحكم والإنهاء. هذا قلب نموذج Unix الذي بنيت عليه الأنظمة الحديثة.",
    summaryEn:
      "How are processes born, how do they talk, and how do they die gracefully? fork copies, exec replaces, wait reaps; pipes, sockets, and shared memory are IPC channels; signals are software interrupts for control and termination. This is the heart of the Unix model under modern systems.",
    duration: "65 دقيقة",
    source: "https://man7.org/linux/man-pages/man2/fork.2.html",
    prerequisitesAr: [
      "العمليات وPCB وحالاتها من الدرس السابق.",
      "تجربة أوامر صدفة بأنابيب | مفيدة.",
    ],
    prerequisitesEn: [
      "Processes, PCB, and states from the previous lesson.",
      "Shell pipe experience helps.",
    ],
    objectivesAr: [
      "شرح fork ونسخ-عند-الكتابة (Copy-on-Write).",
      "تمييز exec عن fork ودور wait وexit.",
      "اختيار قناة IPC مناسبة: أنبوب ومقبس وذاكرة مشتركة وطابور رسائل.",
      "استخدام الإشارات بأمان وفهم SIGTERM مقابل SIGKILL.",
      "بناء خط أنابيب صدفة وفهم إعادة التوجيه.",
    ],
    objectivesEn: [
      "Explain fork and copy-on-write.",
      "Distinguish exec from fork and the roles of wait and exit.",
      "Choose fitting IPC: pipe, socket, shared memory, message queue.",
      "Use signals safely; SIGTERM versus SIGKILL.",
      "Build a shell pipeline and understand redirection.",
    ],
    explanationAr: [
      "في Unix تولد العملية بنسخ أبيها: fork() تنشئ ابنًا نسخة شبه مطابقة — نفس الذاكرة والملفات المفتوحة — يفرّق بينهما قيمة العودة فقط: صفر للابن ومعرّف الابن للأب. النسخ الفعلي للذاكرة مؤجل بنسخ-عند-الكتابة (Copy-on-Write): الصفحات مشتركة للقراءة حتى يكتب أحدهما فتُنسخ الصفحة المكتوبة فقط. هكذا fork رخيصة رغم ضخامة الذاكرة.",
      "غالبًا يتبع fork نداء exec() في الابن: يستبدل صورة العملية ببرنامج جديد كليًا مع بقاء المعرّف والملفات المفتوحة. هكذا تعمل الصدفة: fork ثم في الابن إعادة توجيه ثم exec للأمر. عند انتهاء الابن يصبح زومبي حتى يستدعي الأب wait() فيجمع رمز الخروج ويحرر السجل؛ أب مهمل يراكم زومبي، وأب ميت يتبنى أبناءه init.",
      "التواصل بين العمليات (IPC) قنوات متدرجة: الأنابيب (Pipes) تيار بايتات أحادي الاتجاه بين أقارب — أساس خطوط الصدفة؛ الأنابيب المسماة والملفات للمشاركة البسيطة؛ المقابس (Sockets) ثنائية الاتجاه محليًا وعبر الشبكة؛ الذاكرة المشتركة (Shared Memory) أسرعها بلا نسخ لكنها تحتاج مزامنة؛ طوابير الرسائل رسائل مهيكلة بحدود واضحة. الاختيار مقايضة سرعة وبساطة ونطاق.",
      "الإشارات (Signals) مقاطعات برمجية: SIGINT من Ctrl+C، SIGTERM طلب إنهاء مهذب يتيح التنظيف، SIGKILL إنهاء فوري لا يُعترض ولا يُتجاهل، SIGCHLD تنبيه الأب بانتهاء ابن، SIGPIPE كتابة لأنبوب مغلق. معالجات الإشارات تعمل في سياق مقيد: آمن فيها فقط نداءات قليلة آمنة-لإعادة-الدخول، والقاعدة العملية: علّم علمًا وعالج في الحلقة الرئيسية.",
    ],
    explanationEn: [
      "In Unix a process is born by copying its parent: fork() creates a near-identical child—same memory and open files—distinguished only by return value: zero to the child, child's PID to the parent. Actual memory copying is deferred via copy-on-write: pages shared read-only until one writes, copying only that page. Thus fork is cheap despite huge memory.",
      "Usually fork is followed by exec() in the child: replacing the process image with a wholly new program while keeping PID and open files. That is how the shell works: fork, then in the child redirect, then exec the command. When the child ends it becomes a zombie until the parent calls wait() collecting exit code and freeing the record; a negligent parent accumulates zombies, a dead parent's children are adopted by init.",
      "Inter-process communication channels form a spectrum: pipes are one-way byte streams between relatives—the basis of shell pipelines; named pipes and files for simple sharing; sockets are bidirectional locally and over networks; shared memory is fastest with no copying but needs synchronization; message queues give structured messages with clear boundaries. Choice trades speed, simplicity, and scope.",
      "Signals are software interrupts: SIGINT from Ctrl+C, SIGTERM a polite termination request allowing cleanup, SIGKILL instant uncatchable death, SIGCHLD notifying a parent of child exit, SIGPIPE writing to a closed pipe. Signal handlers run in restricted context: only few async-signal-safe calls are allowed; the practical rule: set a flag and handle in the main loop.",
    ],
    sections: [
      {
        title: {
          ar: "نمط fork-exec-wait في الصدفة",
          en: "The fork-exec-wait pattern in the shell",
        },
        paragraphs: {
          ar: [
            "كل أمر خارجي تنفذه الصدفة يمر بالثلاثية: fork لابن، في الابن تجهيز إعادة التوجيه والأنابيب ثم exec للبرنامج، والأب wait لانتظار النتيجة ورمز الخروج. الأوامر المدمجة كـcd استثناء لأنها يجب أن تغير حالة الصدفة نفسها.",
            "خط أنابيب ls | grep txt يخلق عمليتين وأنبوبًا: مخرج الأولى موصول بمدخل الثانية عبر واصفات ملفات يعاد توجيهها قبل exec. فهم الواصفات (0 إدخال، 1 إخراج، 2 أخطاء) يفسر كل إعادة توجيه في الصدفة.",
          ],
          en: [
            "Every external command the shell runs passes the trio: fork a child, in the child set up redirection and pipes then exec the program, and the parent waits for result and exit code. Built-ins like cd are exceptions because they must change the shell's own state.",
            "A pipeline ls | grep txt creates two processes and a pipe: the first's output wired to the second's input via file descriptors redirected before exec. Understanding descriptors (0 input, 1 output, 2 errors) explains all shell redirection.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import os\npid = os.fork()\nif pid == 0:\n    print('child pid', os.getpid())\n    os._exit(7)\n_, status = os.waitpid(pid, 0)\nprint('parent reaped exit', os.waitstatus_to_exitcode(status))",
          explanation: {
            ar: "fork وwait حقيقيان في Python على Linux.",
            en: "Real fork and wait in Python on Linux.",
          },
          expectedOutput: "child pid <pid>\nparent reaped exit 7",
        },
        table: {
          title: {
            ar: "قرار: أي قناة IPC؟",
            en: "Decision: which IPC channel?",
          },
          headers: {
            ar: ["الحاجة", "القناة", "السبب"],
            en: ["Need", "Channel", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تيار بايتات أب-ابن",
                "أنبوب (Pipe)",
                "بساطة ووراثة واصفات",
              ],
              cellsEn: [
                "Parent-child byte stream",
                "Pipe",
                "Simplicity, inherited descriptors",
              ],
            },
            {
              cellsAr: [
                "خدمة محلية/شبكية ثنائية الاتجاه",
                "مقبس (Socket)",
                "نطاق واتجاهان",
              ],
              cellsEn: [
                "Bidirectional local/network service",
                "Socket",
                "Scope and two directions",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة بأقل نسخ",
                "ذاكرة مشتركة",
                "سرعة مع مزامنة يدوية",
              ],
              cellsEn: [
                "Huge data, minimal copying",
                "Shared memory",
                "Speed with manual synchronization",
              ],
            },
            {
              cellsAr: [
                "رسائل مهيكلة بحدود",
                "طابور رسائل",
                "حدود رسائل واضحة",
              ],
              cellsEn: [
                "Structured bounded messages",
                "Message queue",
                "Clear message boundaries",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الإشارات: تحكم مهذب وقاسٍ",
          en: "Signals: polite and harsh control",
        },
        paragraphs: {
          ar: [
            "الإنهاء المهذب SIGTERM يمنح العملية فرصة حفظ وإغلاق ملفات وتحرير أقفال؛ تصعيد SIGKILL بعد مهلة للعنيدة فقط. قتل قاعدة بيانات بـSIGKILL روتينيًا وصفة لفساد واسترداد طويل. مديرو الخدمات كـsystemd يطبقون هذا التصعيد تلقائيًا بمهلات مضبوطة.",
            "بعض الإشارات معلوماتية: SIGUSR1/2 معرفة بالتطبيق لإعادة تحميل إعدادات أو تدوير سجلات، وSIGHUP تاريخيًا انفصال طرفية وصار إعادة تحميل. توثيق إشارات خدمتك جزء من واجهتها التشغيلية.",
          ],
          en: [
            "Polite SIGTERM lets a process save, close files, and release locks; escalate to SIGKILL after a grace period only for the stubborn. Routinely SIGKILLing a database invites corruption and long recovery. Service managers like systemd automate this escalation with configured timeouts.",
            "Some signals are informational: SIGUSR1/2 application-defined for config reload or log rotation, and SIGHUP historically terminal hangup, now reload. Documenting your service's signals is part of its operational interface.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'sleep 100 &\nPID=$!\nkill -TERM $PID   # polite: process may clean up\nwait $PID; echo "exit: $?"',
          explanation: {
            ar: "إنهاء مهذب وانتظار رمز الخروج.",
            en: "Polite termination and waiting for exit code.",
          },
          expectedOutput: "exit: 143",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معالج إشارة لا يفعل إلا القليل",
            en: "Warning: a signal handler must do almost nothing",
          },
          body: {
            ar: "طباعة وتخصيص ذاكرة داخل معالج قد يجمّد العملية؛ علّم علمًا ذريًا وعالج في الحلقة الرئيسية.",
            en: "Printing or allocating inside a handler can deadlock the process; set an atomic flag and handle in the main loop.",
          },
        },
      },
      {
        title: {
          ar: "أيتام وزومبي وتبنّي init",
          en: "Orphans, zombies, and init adoption",
        },
        paragraphs: {
          ar: [
            "ابن مات أبوه يصبح يتيمًا يتبناه init (PID 1) أو أقرب subreaper، فيجمعه عند موته فلا زومبي دائم. في الحاويات، عملية PID 1 مسؤولة عن جمع كل يتيم؛ تطبيق لا يجمع يراكم زومبي حتى تنفد المعرّفات — عطل حاويات كلاسيكي يحل بـtini أو init مصغر.",
            "الزومبي لا يستهلك إلا سجلًا، لكن تراكمه علامة خلل أبوي وينفد جدول العمليات. راقب عدد Z في ps وعالج الأب لا الزومبي؛ قتل الزومبي مستحيل لأنه ميت أصلًا.",
          ],
          en: [
            "A child whose parent dies becomes an orphan adopted by init (PID 1) or nearest subreaper, which reaps it at death preventing permanent zombies. In containers, PID 1 must reap every orphan; an app that does not accumulates zombies until PIDs exhaust—a classic container fault solved by tini or a mini init.",
            "A zombie consumes only a record, but accumulation signals parental defect and exhausts the process table. Watch Z counts in ps and fix the parent, not the zombie; killing a zombie is impossible—it is already dead.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ps -eo stat | grep -c '^Z'   # count zombies system-wide\nps -eo pid,ppid,stat,comm | awk '$3 ~ /Z/'",
          explanation: {
            ar: "عدّ الزومبي وتحديد آبائهم المهملين.",
            en: "Count zombies and identify negligent parents.",
          },
          expectedOutput: "0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: SIGCHLD مع waitpid غير حاجب",
            en: "Tip: SIGCHLD with non-blocking waitpid",
          },
          body: {
            ar: "خادم يفرّع أبناء كثيرين يجمعهم في معالج SIGCHLD بحلقة waitpid(-1, WNOHANG) حتى لا يضيع انتهاء.",
            en: "A server forking many children reaps them in a SIGCHLD handler looping waitpid(-1, WNOHANG) so no exit is missed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: fork في عملية متعددة الخيوط بلا حذر",
          en: "Mistake: careless fork in a multithreaded process",
        },
        body: {
          ar: "الابن يرث خيطًا واحدًا وأقفالًا قد تكون مقفلة من خيوط اختفت؛ exec فورًا أو استخدم posix_spawn.",
          en: "The child inherits one thread and possibly locks held by vanished threads; exec immediately or use posix_spawn.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SIGKILL كخيار أول",
          en: "Mistake: SIGKILL as first resort",
        },
        body: {
          ar: "يحرم العملية التنظيف ويخاطر بفساد بيانات؛ SIGTERM ثم مهلة ثم تصعيد.",
          en: "It denies cleanup and risks data corruption; SIGTERM, grace, then escalate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أنبوب ممتلئ يحجب الكاتب بلا قارئ",
          en: "Mistake: full pipe blocks writer with no reader",
        },
        body: {
          ar: "سعة الأنبوب محدودة؛ كاتب يملؤه وقارئ ميت أو بطيء يعني جمودًا صامتًا.",
          en: "Pipe capacity is limited; a writer filling it with a dead or slow reader means silent deadlock.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: خط أنابيب يدوي", en: "Exercise: manual pipeline" },
        prompt: {
          ar: "اكتب Python ينشئ أنبوبًا وfork: الابن يكتب رسالة والأب يقرؤها ويطبعها ويجمع الابن.",
          en: "Write Python creating a pipe and fork: child writes a message, parent reads, prints, and reaps the child.",
        },
        requirements: {
          ar: ["إغلاق الطرفين غير المستخدمين.", "waitpid في الأب."],
          en: ["Close unused ends.", "waitpid in parent."],
        },
        hint: {
          ar: "نسيان إغلاق طرف كتابة يمنع EOF فيعلق القارئ.",
          en: "Forgetting to close a write end prevents EOF, hanging the reader.",
        },
        solution: {
          language: "python",
          code: "import os\nr,w = os.pipe()\nif os.fork()==0:\n    os.close(r); os.write(w,b'hello parent'); os.close(w); os._exit(0)\nos.close(w); print(os.read(r,100).decode()); os.close(r); os.wait()",
          explanation: {
            ar: "إغلاق الأطراف الصحيح شرط EOF نظيف.",
            en: "Correct end-closing is required for clean EOF.",
          },
        },
      },
      {
        title: { ar: "تمرين: إنهاء مهذب", en: "Exercise: graceful shutdown" },
        prompt: {
          ar: "اكتب خادمًا صغيرًا يلتقط SIGTERM فيعلّم علمًا ويخرج من حلقته منظفًا ثم يطبع وداعًا.",
          en: "Write a small server catching SIGTERM, setting a flag, exiting its loop cleanly, and printing farewell.",
        },
        requirements: {
          ar: ["معالج يعلّم علمًا فقط.", "تنظيف خارج المعالج."],
          en: ["Handler only sets a flag.", "Cleanup outside handler."],
        },
        hint: {
          ar: "استخدم signal.signal وعلمًا عامًا وحلقة قصيرة النوم.",
          en: "Use signal.signal, a global flag, and a short-sleep loop.",
        },
        solution: {
          language: "python",
          code: "import signal, time, os, threading\nstop=False\nthreading.Timer(0.3, lambda: os.kill(os.getpid(), signal.SIGTERM)).start()\nsignal.signal(signal.SIGTERM, lambda *a: globals().__setitem__('stop', True))\nwhile not stop: time.sleep(0.1)\nprint('clean shutdown')",
          explanation: {
            ar: "العلم يفصل الإشارة عن التنظيف الآمن.",
            en: "The flag separates signal from safe cleanup.",
          },
        },
      },
    ],
    takeawaysAr: [
      "fork تنسخ بنسخ-عند-الكتابة، وexec تستبدل الصورة.",
      "wait تجمع الأبناء وتمنع الزومبي؛ init يتبنى الأيتام.",
      "IPC متدرج: أنابيب ومقابس وذاكرة مشتركة وطوابير.",
      "SIGTERM مهذب قابل للتنظيف، SIGKILL فوري لا يُعترض.",
      "معالجات الإشارات تعلّم أعلامًا فقط.",
    ],
    takeawaysEn: [
      "fork copies via copy-on-write; exec replaces the image.",
      "wait reaps children preventing zombies; init adopts orphans.",
      "IPC spectrum: pipes, sockets, shared memory, queues.",
      "SIGTERM is polite with cleanup; SIGKILL is instant and uncatchable.",
      "Signal handlers only set flags.",
    ],
    glossary: [
      {
        term: "التفرع (Fork)",
        definition: {
          ar: "إنشاء عملية ابن نسخة من الأب.",
          en: "Creating a child process as a copy of the parent.",
        },
      },
      {
        term: "الاستبدال (Exec)",
        definition: {
          ar: "استبدال صورة العملية ببرنامج جديد.",
          en: "Replacing the process image with a new program.",
        },
      },
      {
        term: "نسخ-عند-الكتابة (Copy-on-Write)",
        definition: {
          ar: "مشاركة صفحات حتى الكتابة فتُنسخ المكتوبة فقط.",
          en: "Sharing pages until write, copying only written ones.",
        },
      },
      {
        term: "الأنبوب (Pipe)",
        definition: {
          ar: "قناة بايتات أحادية الاتجاه بين عمليتين.",
          en: "One-way byte channel between two processes.",
        },
      },
      {
        term: "الإشارة (Signal)",
        definition: {
          ar: "مقاطعة برمجية للتحكم بالعملية أو إشعارها.",
          en: "Software interrupt to control or notify a process.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Shell pipeline = fork + pipe + exec, twice\npipeline = 'ls | grep txt | wc -l'\nprint(pipeline, '-> 3 processes, 2 pipes')",
    quiz: [
      {
        questionAr: "بعد fork ناجحة، قيمة العودة في الابن؟",
        questionEn: "After successful fork, the return value in the child?",
        optionsAr: ["صفر", "معرّف الأب", "معرّف الابن", "سالب واحد"],
        optionsEn: ["Zero", "Parent PID", "Child PID", "Minus one"],
        answer: 0,
        explanationAr: "صفر للابن ومعرّف الابن للأب.",
        explanationEn: "Zero to child, child PID to parent.",
      },
      {
        questionAr: "exec ناجحة تعني؟",
        questionEn: "Successful exec means?",
        optionsAr: [
          "عودة بقيمة صفر",
          "استبدال صورة العملية دون عودة عادة",
          "إنشاء ابن جديد",
          "إنهاء العملية",
        ],
        optionsEn: [
          "Return with zero",
          "Process image replaced, normally never returns",
          "New child created",
          "Process terminated",
        ],
        answer: 1,
        explanationAr: "exec تستبدل البرنامج مع بقاء المعرّف.",
        explanationEn: "exec replaces the program keeping the PID.",
      },
      {
        questionAr: "أسرع IPC لبيانات ضخمة محليًا؟",
        questionEn: "Fastest IPC for huge local data?",
        optionsAr: ["أنبوب", "ملف نصي", "ذاكرة مشتركة مع مزامنة", "إشارات"],
        optionsEn: [
          "Pipe",
          "Text file",
          "Shared memory with synchronization",
          "Signals",
        ],
        answer: 2,
        explanationAr: "بلا نسخ بايتات عبر النواة.",
        explanationEn: "No byte copying through the kernel.",
      },
      {
        questionAr: "إشارة لا يمكن اعتراضها أو تجاهلها؟",
        questionEn: "A signal that cannot be caught or ignored?",
        optionsAr: ["SIGTERM", "SIGINT", "SIGHUP", "SIGKILL"],
        optionsEn: ["SIGTERM", "SIGINT", "SIGHUP", "SIGKILL"],
        answer: 3,
        explanationAr: "SIGKILL وSIGSTOP وحدهما لا يُعترضان.",
        explanationEn: "Only SIGKILL and SIGSTOP are uncatchable.",
      },
    ],
  },
];
