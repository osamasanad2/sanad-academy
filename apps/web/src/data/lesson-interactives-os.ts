import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Operating Systems lesson. */
export const operatingSystemsInteractives: Record<string, LessonInteractive> = {
  "operating-systems/os-mental-model-kernel": {
    title: {
      ar: "محاكاة: رحلة نداء نظام (System Call Journey)",
      en: "Simulation: the system call journey",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبع طلب قراءة ملف من التطبيق عبر البوابة المحروسة إلى القرص وعودة النتيجة.",
      en: "Play the simulation and follow a file-read request from the app through the guarded gate to disk and back.",
    },
    layout: "flow",
    nodes: [
      {
        id: "application",
        label: { ar: "التطبيق (Application)", en: "Application" },
        role: { ar: "يعمل بوضع المستخدم", en: "Runs in user mode" },
        detail: {
          ar: "برنامجك المقيد: يطلب ولا يأمر، ولا يلمس العتاد أو ذاكرة غيره.",
          en: "Your restricted program: it requests, never commands, touching neither hardware nor others' memory.",
        },
        examples: ["read()", "open()", "malloc"],
        hue: 210,
      },
      {
        id: "library",
        label: { ar: "المكتبة (Library)", en: "Library" },
        role: { ar: "تغليف وتخزين مؤقت", en: "Wrapping and buffering" },
        detail: {
          ar: "libc تجهز الوسائط ورقم النداء وتجمّع الطلبات الصغيرة قبل العبور.",
          en: "libc prepares arguments and call number, batching small requests before crossing.",
        },
        examples: ["glibc", "printf", "stdio"],
        hue: 190,
      },
      {
        id: "trap-gate",
        label: { ar: "بوابة النداء (Trap Gate)", en: "Trap Gate" },
        role: { ar: "تبديل الوضع", en: "Mode switch" },
        detail: {
          ar: "تعليمة trap تبدل المعالج لوضع النواة وتقفز لنقطة دخول ثابتة محروسة.",
          en: "The trap instruction switches the CPU to kernel mode and jumps to a fixed guarded entry.",
        },
        examples: ["syscall", "int 0x80", "SVC"],
        hue: 160,
      },
      {
        id: "kernel",
        label: { ar: "النواة (Kernel)", en: "Kernel" },
        role: {
          ar: "تحقق وتنفيذ ممتاز",
          en: "Validate and execute privileged",
        },
        detail: {
          ar: "تتحقق من الصلاحيات والوسائط ثم تنفذ بامتيازها الكامل.",
          en: "Validates permissions and arguments, then executes with full privilege.",
        },
        examples: ["VFS", "scheduler", "MM"],
        hue: 130,
      },
      {
        id: "disk",
        label: { ar: "القرص (Disk)", en: "Disk" },
        role: { ar: "العتاد الفعلي", en: "Actual hardware" },
        detail: {
          ar: "برنامج التشغيل يكتب الأوامر للجهاز وينتظر اكتمالها بمقاطعة.",
          en: "The driver issues device commands and awaits completion via interrupt.",
        },
        examples: ["SSD", "NVMe", "DMA"],
        hue: 95,
      },
    ],
    steps: [
      {
        title: { ar: "1 · الطلب يولد", en: "1 · Request born" },
        body: {
          ar: "يستدعي التطبيق read لقراءة ملف تقرير.",
          en: "The app calls read to fetch a report file.",
        },
        nodeIndex: 0,
        payload: "read(fd, buf)",
      },
      {
        title: { ar: "2 · تجهيز النداء", en: "2 · Call prepared" },
        body: {
          ar: "المكتبة تضع رقم النداء والوسائط في السجلات.",
          en: "The library loads call number and arguments into registers.",
        },
        nodeIndex: 1,
        payload: "syscall #0",
      },
      {
        title: { ar: "3 · عبور البوابة", en: "3 · Crossing the gate" },
        body: {
          ar: "trap يبدل الوضع؛ الآن الكود ممتاز ومحروس.",
          en: "The trap switches mode; code is now privileged and guarded.",
        },
        nodeIndex: 2,
        payload: "user → kernel",
      },
      {
        title: { ar: "4 · التحقق والتنفيذ", en: "4 · Validate and execute" },
        body: {
          ar: "النواة تتحقق من الواصف والصلاحية وتأمر القرص.",
          en: "The kernel checks descriptor and permission, commands the disk.",
        },
        nodeIndex: 3,
        payload: "permission ✓",
      },
      {
        title: { ar: "5 · عودة النتيجة", en: "5 · Result returns" },
        body: {
          ar: "تُنسخ البيانات لذاكرة التطبيق ويعود وضع المستخدم.",
          en: "Data is copied to the app's memory and user mode resumes.",
        },
        nodeIndex: 0,
        payload: "1024 bytes ✓",
      },
    ],
  },
  "operating-systems/hardware-for-os-interrupts": {
    title: {
      ar: "محاكاة: مقاطعة قرص وDMA (Disk Interrupt & DMA)",
      en: "Simulation: disk interrupt and DMA",
    },
    intro: {
      ar: "تتبع قراءة ملف كبير: النواة تأمر DMA، المعالج يعمل على غيرها، والمقاطعة تعلن الاكتمال.",
      en: "Follow a large file read: the kernel orders DMA, the CPU does other work, and an interrupt announces completion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "cpu",
        label: { ar: "المعالج (CPU)", en: "CPU" },
        role: { ar: "ينفذ ويبدّل", en: "Executes and switches" },
        detail: {
          ar: "ينفذ برامج، وعند المقاطعة يحفظ حالته ويقفز لمعالج النواة.",
          en: "Runs programs; on interrupt it saves state and jumps to the kernel handler.",
        },
        examples: ["cores", "registers", "timer"],
        hue: 210,
      },
      {
        id: "kernel",
        label: { ar: "النواة (Kernel)", en: "Kernel" },
        role: { ar: "تأمر وتدير", en: "Commands and manages" },
        detail: {
          ar: "تصدر أمر DMA، تحجب العملية المنتظرة، وتشغّل أخرى.",
          en: "Issues the DMA command, blocks the waiting process, runs another.",
        },
        examples: ["driver", "scheduler"],
        hue: 170,
      },
      {
        id: "dma-unit",
        label: { ar: "وحدة DMA", en: "DMA Unit" },
        role: { ar: "تنقل دون معالج", en: "Transfers without CPU" },
        detail: {
          ar: "تنسخ البيانات من القرص إلى RAM مباشرة بعناوين مقيدة بـIOMMU.",
          en: "Copies data disk-to-RAM directly, addresses constrained by IOMMU.",
        },
        examples: ["bus mastering", "IOMMU"],
        hue: 140,
      },
      {
        id: "disk",
        label: { ar: "القرص (Disk)", en: "Disk" },
        role: { ar: "يقرأ الوسائط", en: "Reads media" },
        detail: {
          ar: "يجلب الكتل من وسائط التخزين إلى ذاكرته الداخلية.",
          en: "Fetches blocks from storage media into its internal buffer.",
        },
        examples: ["SSD", "NVMe queue"],
        hue: 110,
      },
      {
        id: "ram",
        label: { ar: "الذاكرة (RAM)", en: "RAM" },
        role: { ar: "تستقبل البيانات", en: "Receives data" },
        detail: {
          ar: "تصل البيانات إلى مخزن النواة ثم تُنسخ لذاكرة العملية.",
          en: "Data lands in a kernel buffer, then copies to the process.",
        },
        examples: ["page cache", "buffer"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب القراءة", en: "1 · Read requested" },
        body: {
          ar: "عملية تطلب ملفًا كبيرًا عبر نداء نظام.",
          en: "A process requests a large file via system call.",
        },
        nodeIndex: 0,
        payload: "read 10MB",
      },
      {
        title: { ar: "2 · أمر DMA", en: "2 · DMA ordered" },
        body: {
          ar: "النواة تجهز العناوين وتأمر الوحدة بالنقل.",
          en: "The kernel sets addresses and orders the transfer.",
        },
        nodeIndex: 1,
        payload: "DMA start",
      },
      {
        title: { ar: "3 · معالج حر", en: "3 · CPU free" },
        body: {
          ar: "العملية تُحجب وأخرى تعمل؛ النقل يجري خلفيًا.",
          en: "The process blocks, another runs; transfer proceeds behind.",
        },
        nodeIndex: 0,
        payload: "other work",
      },
      {
        title: { ar: "4 · مقاطعة الاكتمال", en: "4 · Completion interrupt" },
        body: {
          ar: "DMA تنبه النواة: البيانات في RAM.",
          en: "DMA signals the kernel: data is in RAM.",
        },
        nodeIndex: 2,
        payload: "IRQ ✓",
      },
      {
        title: { ar: "5 · إيقاظ العملية", en: "5 · Process woken" },
        body: {
          ar: "النواة تنسخ البيانات وتعيد العملية لقائمة الجاهزية.",
          en: "The kernel copies data and returns the process to ready queue.",
        },
        nodeIndex: 1,
        payload: "read returns ✓",
      },
    ],
  },
  "operating-systems/processes-pcb-lifecycle": {
    title: {
      ar: "محاكاة: دورة حياة عملية (Process Lifecycle)",
      en: "Simulation: process lifecycle",
    },
    intro: {
      ar: "تتبع عملية محرر من الإنشاء إلى الإنهاء: جاهزية وتشغيل وحجب على قرص وإيقاظ.",
      en: "Follow an editor process from creation to termination: ready, running, disk-blocked, woken.",
    },
    layout: "flow",
    nodes: [
      {
        id: "new",
        label: { ar: "جديدة (New)", en: "New" },
        role: { ar: "تُنشأ وتُجهز", en: "Created and prepared" },
        detail: {
          ar: "النواة تخصص PCB ومساحة عناوين وتحمّل البرنامج.",
          en: "The kernel allocates a PCB and address space, loads the program.",
        },
        examples: ["fork", "exec"],
        hue: 210,
      },
      {
        id: "ready",
        label: { ar: "جاهزة (Ready)", en: "Ready" },
        role: { ar: "تنتظر المعالج", en: "Awaiting CPU" },
        detail: {
          ar: "في قائمة الجاهزية؛ كل مواردها حاضرة إلا المعالج.",
          en: "In the ready queue; all resources present except CPU.",
        },
        examples: ["ready queue"],
        hue: 170,
      },
      {
        id: "running",
        label: { ar: "جارية (Running)", en: "Running" },
        role: { ar: "تنفذ على نواة", en: "Executing on a core" },
        detail: {
          ar: "سجلاتها في المعالج وتعليماتها تتدفق.",
          en: "Its registers are in the CPU, instructions flowing.",
        },
        examples: ["on CPU"],
        hue: 140,
      },
      {
        id: "waiting",
        label: { ar: "منتظرة (Waiting)", en: "Waiting" },
        role: { ar: "محجوبة لحدث", en: "Blocked for event" },
        detail: {
          ar: "تنتظر قرصًا أو إدخالًا؛ المعالج يخدم غيرها.",
          en: "Awaiting disk or input; the CPU serves others.",
        },
        examples: ["disk", "keyboard"],
        hue: 110,
      },
      {
        id: "terminated",
        label: { ar: "منتهية (Terminated)", en: "Terminated" },
        role: { ar: "تنتظر الجمع", en: "Awaiting reaping" },
        detail: {
          ar: "حررت مواردها ويبقى سجل خروجها لأبيها.",
          en: "Resources freed; exit record remains for its parent.",
        },
        examples: ["exit code"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · الإنشاء", en: "1 · Creation" },
        body: {
          ar: "يُولد المحرر: PCB وذاكرة وملفات أولية.",
          en: "The editor is born: PCB, memory, initial files.",
        },
        nodeIndex: 0,
        payload: "PID 4210",
      },
      {
        title: { ar: "2 · جاهزة", en: "2 · Ready" },
        body: {
          ar: "تنضم لقائمة الجاهزية بانتظار نواة.",
          en: "It joins the ready queue awaiting a core.",
        },
        nodeIndex: 1,
        payload: "queued",
      },
      {
        title: { ar: "3 · تشغيل وحفظ", en: "3 · Running and saving" },
        body: {
          ar: "تكتب ثم تطلب حفظًا على قرص بطيء.",
          en: "It types, then requests saving to a slow disk.",
        },
        nodeIndex: 2,
        payload: "write()",
      },
      {
        title: { ar: "4 · حجب وإيقاظ", en: "4 · Block and wake" },
        body: {
          ar: "تُحجب أثناء القرص وتعود جاهزة عند الاكتمال.",
          en: "Blocked during disk work, back to ready on completion.",
        },
        nodeIndex: 3,
        payload: "IRQ wake",
      },
      {
        title: { ar: "5 · إنهاء وجمع", en: "5 · Terminate and reap" },
        body: {
          ar: "تُغلق، ويجمع الأب رمز خروجها فتختفي.",
          en: "It closes; the parent reaps its exit code and it vanishes.",
        },
        nodeIndex: 4,
        payload: "exit 0 ✓",
      },
    ],
  },
  "operating-systems/process-creation-ipc-signals": {
    title: {
      ar: "محاكاة: صدفة تنفذ خط أنابيب (Shell Pipeline)",
      en: "Simulation: shell runs a pipeline",
    },
    intro: {
      ar: "تتبع ls | grep: fork مرتين، أنبوب يصل المخرج بالمدخل، exec لكل أمر، وwait للجمع.",
      en: "Follow ls | grep: two forks, a pipe wiring output to input, exec per command, wait to reap.",
    },
    layout: "flow",
    nodes: [
      {
        id: "shell",
        label: { ar: "الصدفة (Shell)", en: "Shell" },
        role: { ar: "الأب المنسق", en: "Coordinating parent" },
        detail: {
          ar: "تفسر الأمر، تفرّع الأبناء، تجهز الأنابيب، وتنتظر النتائج.",
          en: "Parses the command, forks children, sets up pipes, awaits results.",
        },
        examples: ["bash", "fork", "wait"],
        hue: 210,
      },
      {
        id: "pipe",
        label: { ar: "الأنبوب (Pipe)", en: "Pipe" },
        role: { ar: "تيار بايتات", en: "Byte stream" },
        detail: {
          ar: "مخزن نواة محدود يصل مخرج عملية بمدخل أخرى مع حجب عند الامتلاء.",
          en: "Bounded kernel buffer wiring one output to another input, blocking when full.",
        },
        examples: ["64KB buffer", "EOF"],
        hue: 170,
      },
      {
        id: "ls-process",
        label: { ar: "عملية ls", en: "ls Process" },
        role: { ar: "تنتج أسماء", en: "Produces names" },
        detail: {
          ar: "بعد exec تكتب أسماء الملفات في الأنبوب بدل الطرفية.",
          en: "After exec writes filenames into the pipe instead of terminal.",
        },
        examples: ["stdout→pipe"],
        hue: 140,
      },
      {
        id: "grep-process",
        label: { ar: "عملية grep", en: "grep Process" },
        role: { ar: "ترشح الأسطر", en: "Filters lines" },
        detail: {
          ar: "تقرأ من الأنبوب وتطبع المطابق للطرفية.",
          en: "Reads from pipe, prints matches to terminal.",
        },
        examples: ["stdin←pipe"],
        hue: 110,
      },
      {
        id: "kernel",
        label: { ar: "النواة (Kernel)", en: "Kernel" },
        role: { ar: "تدير الواصفات", en: "Manages descriptors" },
        detail: {
          ar: "تنشئ الأنبوب، تنسخ الواصفات عند fork، وتوقظ المحجوبين.",
          en: "Creates pipe, copies descriptors on fork, wakes blocked parties.",
        },
        examples: ["fd table", "COW"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · fork أول", en: "1 · First fork" },
        body: {
          ar: "الصدفة تفرّع ابنًا لأمر ls.",
          en: "Shell forks a child for ls.",
        },
        nodeIndex: 0,
        payload: "fork()",
      },
      {
        title: { ar: "2 · توصيل الأنبوب", en: "2 · Pipe wired" },
        body: {
          ar: "مخرج الابن يُعاد توجيهه لطرف كتابة الأنبوب.",
          en: "Child output redirected to pipe write end.",
        },
        nodeIndex: 1,
        payload: "dup2",
      },
      {
        title: { ar: "3 · exec ls", en: "3 · exec ls" },
        body: {
          ar: "الابن يستبدل صورته بـls ويكتب الأسماء.",
          en: "Child replaces image with ls and writes names.",
        },
        nodeIndex: 2,
        payload: "file list",
      },
      {
        title: { ar: "4 · grep يرشح", en: "4 · grep filters" },
        body: {
          ar: "العملية الثانية تقرأ الأنبوب وتطبع المطابق.",
          en: "Second process reads pipe and prints matches.",
        },
        nodeIndex: 3,
        payload: "*.txt ✓",
      },
      {
        title: { ar: "5 · جمع الأبناء", en: "5 · Reaping" },
        body: {
          ar: "الصدفة wait تجمع رمزي الخروج وتعرض المحث.",
          en: "Shell waits, collects exit codes, shows prompt.",
        },
        nodeIndex: 0,
        payload: "exit 0 ✓",
      },
    ],
  },
  "operating-systems/threads-concurrency-models": {
    title: {
      ar: "محاكاة: خيوط تتقاسم عملية (Threads Sharing a Process)",
      en: "Simulation: threads sharing a process",
    },
    intro: {
      ar: "تتبع خادمًا بثلاثة خيوط عاملة تتقاسم ذاكرة وملفات، لكل مكدسها، على نواتين.",
      en: "Follow a server with three worker threads sharing memory and files, each with its stack, on two cores.",
    },
    layout: "tree",
    nodes: [
      {
        id: "process",
        label: { ar: "العملية (Process)", en: "Process" },
        role: { ar: "حاوية الموارد", en: "Resource container" },
        detail: {
          ar: "مساحة عناوين وملفات وهوية واحدة لكل الخيوط.",
          en: "One address space, files, and identity for all threads.",
        },
        examples: ["PID", "address space"],
        hue: 210,
      },
      {
        id: "shared-memory",
        label: { ar: "الذاكرة المشتركة", en: "Shared Memory" },
        role: { ar: "بيانات عامة", en: "Global data" },
        detail: {
          ar: "كومة ومتغيرات يراها كل خيط فورًا — قوة وخطر سباق.",
          en: "Heap and globals every thread sees instantly—power and race risk.",
        },
        examples: ["heap", "globals"],
        hue: 170,
      },
      {
        id: "worker-thread-1",
        label: { ar: "خيط عامل 1", en: "Worker Thread 1" },
        role: { ar: "مكدس خاص", en: "Private stack" },
        detail: {
          ar: "ينفذ طلبًا على نواة أولى بمكدس وسجلات خاصة.",
          en: "Executes a request on core one with private stack/registers.",
        },
        examples: ["stack A", "PC"],
        hue: 140,
      },
      {
        id: "worker-thread-2",
        label: { ar: "خيط عامل 2", en: "Worker Thread 2" },
        role: { ar: "متوازٍ فعليًا", en: "Truly parallel" },
        detail: {
          ar: "ينفذ طلبًا آخر في اللحظة نفسها على نواة ثانية.",
          en: "Executes another request simultaneously on core two.",
        },
        examples: ["stack B"],
        hue: 110,
      },
      {
        id: "worker-thread-3",
        label: { ar: "خيط عامل 3", en: "Worker Thread 3" },
        role: { ar: "منتظر قاعدة بيانات", en: "Awaiting database" },
        detail: {
          ar: "محجوب على إدخال/إخراج؛ نواته تخدم غيره.",
          en: "Blocked on I/O; its core serves others.",
        },
        examples: ["blocked"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلبات تصل", en: "1 · Requests arrive" },
        body: {
          ar: "ثلاثة طلبات توزع على عمال المجمع.",
          en: "Three requests dispatch to pool workers.",
        },
        nodeIndex: 0,
        payload: "3 requests",
      },
      {
        title: { ar: "2 · توازٍ على نواتين", en: "2 · Parallel on two cores" },
        body: {
          ar: "عاملان ينفذان في اللحظة نفسها فعلًا.",
          en: "Two workers execute truly simultaneously.",
        },
        nodeIndex: 2,
        payload: "core 1+2",
      },
      {
        title: { ar: "3 · مشاركة ذاكرة", en: "3 · Memory shared" },
        body: {
          ar: "عامل يقرأ ذاكرة تخزين مؤقت كتبها آخر فورًا.",
          en: "A worker reads cache data another just wrote, instantly.",
        },
        nodeIndex: 1,
        payload: "shared cache",
      },
      {
        title: { ar: "4 · حجب ثالث", en: "4 · Third blocks" },
        body: {
          ar: "عامل ينتظر قاعدة بيانات فتتحرر نواته.",
          en: "A worker awaits the database, freeing its core.",
        },
        nodeIndex: 4,
        payload: "I/O wait",
      },
      {
        title: {
          ar: "5 · إكمال وعودة للمجمع",
          en: "5 · Complete, return to pool",
        },
        body: {
          ar: "العمال ينهون ويعودون جاهزين لطلبات جديدة.",
          en: "Workers finish and return ready for new requests.",
        },
        nodeIndex: 0,
        payload: "pool ready ✓",
      },
    ],
  },
  "operating-systems/cpu-scheduling-algorithms": {
    title: {
      ar: "محاكاة: مجدول يوازن ثلاث عمليات (Scheduler Balancing)",
      en: "Simulation: scheduler balancing three processes",
    },
    intro: {
      ar: "محرر تفاعلي ومترجم حسابي ونسخ خلفي يتقاسمون معالجًا: تتبع قرارات MLFQ.",
      en: "An interactive editor, compute compiler, and background backup share a CPU: follow MLFQ decisions.",
    },
    layout: "flow",
    nodes: [
      {
        id: "ready-queue",
        label: { ar: "قائمة الجاهزية", en: "Ready Queue" },
        role: { ar: "تنتظر قرارًا", en: "Awaiting decision" },
        detail: {
          ar: "عمليات جاهزة بكل مواردها إلا المعالج، مرتبة بمستويات MLFQ.",
          en: "Ready processes with all resources except CPU, ordered by MLFQ levels.",
        },
        examples: ["MLFQ levels"],
        hue: 210,
      },
      {
        id: "scheduler",
        label: { ar: "المجدول (Scheduler)", en: "Scheduler" },
        role: { ar: "يختار التالية", en: "Chooses next" },
        detail: {
          ar: "يختار أعلى مستوى جاهز ويضبط مؤقت الشريحة.",
          en: "Picks highest ready level and sets quantum timer.",
        },
        examples: ["CFS", "quantum"],
        hue: 170,
      },
      {
        id: "editor",
        label: { ar: "المحرر (Editor)", en: "Editor" },
        role: { ar: "تفاعلي يحجب مبكرًا", en: "Interactive, blocks early" },
        detail: {
          ar: "يستجيب لضغطة ثم يحجب منتظرًا التالية فيبقى عالي الأولوية.",
          en: "Responds to a key then blocks awaiting next, staying high priority.",
        },
        examples: ["high priority"],
        hue: 140,
      },
      {
        id: "compiler",
        label: { ar: "المترجم (Compiler)", en: "Compiler" },
        role: { ar: "حسابي يستنفد الشريحة", en: "Compute, exhausts quantum" },
        detail: {
          ar: "يعمل شريحته كاملة فينزل مستوى لكنه يتقدم بثبات.",
          en: "Runs full quantum, sinks a level, but progresses steadily.",
        },
        examples: ["CPU-bound"],
        hue: 110,
      },
      {
        id: "backup",
        label: { ar: "النسخ الخلفي", en: "Backup" },
        role: { ar: "منخفض بشيخوخة", en: "Low with aging" },
        detail: {
          ar: "يعمل عند فراغ المعالج وترفعه الشيخوخة فلا يتجوع.",
          en: "Runs when CPU free; aging lifts it preventing starvation.",
        },
        examples: ["nice 10"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ضغطة مفتاح", en: "1 · Key press" },
        body: {
          ar: "المحرر يصبح جاهزًا عاليًا فيستبق المترجم.",
          en: "Editor becomes high-ready and preempts compiler.",
        },
        nodeIndex: 2,
        payload: "keystroke",
      },
      {
        title: { ar: "2 · استجابة وحجب", en: "2 · Respond and block" },
        body: {
          ar: "المحرر يرسم الحرف ويحجب منتظرًا ضغطة جديدة.",
          en: "Editor draws character and blocks for next key.",
        },
        nodeIndex: 2,
        payload: "drawn ✓",
      },
      {
        title: { ar: "3 · مترجم يتقدم", en: "3 · Compiler progresses" },
        body: {
          ar: "المترجم يستنفد شريحة وينزل مستوى MLFQ.",
          en: "Compiler exhausts quantum and sinks an MLFQ level.",
        },
        nodeIndex: 3,
        payload: "quantum used",
      },
      {
        title: { ar: "4 · نسخ يستغل فراغًا", en: "4 · Backup uses idle" },
        body: {
          ar: "لا جاهز أعلى؛ النسخ يعمل دون إزعاج أحد.",
          en: "No higher ready; backup runs disturbing nobody.",
        },
        nodeIndex: 4,
        payload: "background",
      },
      {
        title: { ar: "5 · رفع دوري", en: "5 · Periodic boost" },
        body: {
          ar: "رفع كل المستويات يمنع مجاعة أي عملية.",
          en: "Boosting all levels prevents any starvation.",
        },
        nodeIndex: 1,
        payload: "boost ✓",
      },
    ],
  },
  "operating-systems/synchronization-race-conditions": {
    title: {
      ar: "محاكاة: سباق عدّاد ثم إصلاحه بقفل (Counter Race & Lock)",
      en: "Simulation: counter race then lock fix",
    },
    intro: {
      ar: "شاهد تحديثًا يضيع بلا قفل، ثم قفلًا يجعل الزيادة ذرية فتصح النتيجة.",
      en: "Watch an update vanish unlocked, then a lock making increment atomic so the result is correct.",
    },
    layout: "flow",
    nodes: [
      {
        id: "thread-one",
        label: { ar: "خيط أول", en: "Thread One" },
        role: { ar: "يقرأ ويزيد ويكتب", en: "Reads, adds, writes" },
        detail: {
          ar: "زيادته ثلاث خطوات قد تتخللها خطوات غيره.",
          en: "Its increment is three steps others can interleave.",
        },
        examples: ["read 5"],
        hue: 210,
      },
      {
        id: "thread-two",
        label: { ar: "خيط ثانٍ", en: "Thread Two" },
        role: { ar: "منافس متزامن", en: "Concurrent rival" },
        detail: {
          ar: "يقرأ القيمة نفسها قبل كتابة الأول فيضيع تحديث.",
          en: "Reads same value before first writes, losing an update.",
        },
        examples: ["read 5"],
        hue: 170,
      },
      {
        id: "shared-counter",
        label: { ar: "العدّاد المشترك", en: "Shared Counter" },
        role: { ar: "بيانات متنازع عليها", en: "Contended data" },
        detail: {
          ar: "متغير واحد بلا حماية: آخر كاتب يفوز.",
          en: "One unprotected variable: last writer wins.",
        },
        examples: ["counter=5"],
        hue: 140,
      },
      {
        id: "mutex",
        label: { ar: "القفل (Mutex)", en: "Mutex" },
        role: { ar: "بوابة المنطقة الحرجة", en: "Critical-section gate" },
        detail: {
          ar: "خيط واحد داخل الزيادة؛ الآخر ينام في طابور.",
          en: "One thread inside increment; other sleeps in queue.",
        },
        examples: ["lock", "unlock"],
        hue: 110,
      },
      {
        id: "correct-result",
        label: { ar: "النتيجة الصحيحة", en: "Correct Result" },
        role: { ar: "لا تحديث ضائع", en: "No lost update" },
        detail: {
          ar: "زيادتان متسلسلتان بالقفل تعطيان 7 كما يجب.",
          en: "Two lock-serialized increments yield 7 as required.",
        },
        examples: ["counter=7 ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · قراءة مزدوجة", en: "1 · Double read" },
        body: {
          ar: "الخيطان يقرآن 5 في اللحظة نفسها تقريبًا.",
          en: "Both threads read 5 at nearly the same moment.",
        },
        nodeIndex: 2,
        payload: "both read 5",
      },
      {
        title: { ar: "2 · كتابة مزدوجة", en: "2 · Double write" },
        body: {
          ar: "كلاهما يكتب 6؛ زيادة كاملة ضاعت.",
          en: "Both write 6; a whole increment vanished.",
        },
        nodeIndex: 2,
        payload: "counter=6 ✗",
      },
      {
        title: { ar: "3 · قفل يحرس", en: "3 · Lock guards" },
        body: {
          ar: "الأول يقفل فيدخل وحده؛ الثاني ينام منتظرًا.",
          en: "First locks and enters alone; second sleeps waiting.",
        },
        nodeIndex: 3,
        payload: "locked",
      },
      {
        title: { ar: "4 · تسلسل آمن", en: "4 · Safe serialization" },
        body: {
          ar: "الأول يكتب 6 ويفتح، الثاني يقرأ 6 ويكتب 7.",
          en: "First writes 6 unlocks; second reads 6 writes 7.",
        },
        nodeIndex: 4,
        payload: "counter=7",
      },
      {
        title: { ar: "5 · ثابت محفوظ", en: "5 · Invariant kept" },
        body: {
          ar: "النتيجة صحيحة دائمًا مهما كان توقيت الجدولة.",
          en: "Result correct always regardless of scheduling timing.",
        },
        nodeIndex: 4,
        payload: "correct ✓",
      },
    ],
  },
  "operating-systems/deadlock-prevention-detection": {
    title: {
      ar: "محاكاة: جمود تحويلين ثم كسره (Transfer Deadlock & Fix)",
      en: "Simulation: two-transfer deadlock and its fix",
    },
    intro: {
      ar: "تحويلان متعاكسان يقفلان حسابين بترتيبين فيتجمدان، ثم ترتيب معرّف ثابت يحررهما.",
      en: "Opposite transfers lock two accounts in opposite orders and freeze; fixed ID ordering frees them.",
    },
    layout: "flow",
    nodes: [
      {
        id: "transfer-thread-a",
        label: { ar: "خيط تحويل أ", en: "Transfer Thread A" },
        role: { ar: "يمسك حساب 1", en: "Holds account 1" },
        detail: {
          ar: "قفل حساب 1 وينتظر حساب 2 لإكمال تحويله.",
          en: "Locked account 1, awaits account 2 to complete.",
        },
        examples: ["holds 1"],
        hue: 210,
      },
      {
        id: "transfer-thread-b",
        label: { ar: "خيط تحويل ب", en: "Transfer Thread B" },
        role: { ar: "يمسك حساب 2", en: "Holds account 2" },
        detail: {
          ar: "قفل حساب 2 وينتظر حساب 1 في الاتجاه المعاكس.",
          en: "Locked account 2, awaits account 1 in opposite direction.",
        },
        examples: ["holds 2"],
        hue: 170,
      },
      {
        id: "account-1",
        label: { ar: "حساب 1", en: "Account 1" },
        role: { ar: "مورد متنازع", en: "Contended resource" },
        detail: {
          ar: "قفل أحادي لا يُشارك أثناء التحديث.",
          en: "Single lock unshareable during update.",
        },
        examples: ["lock"],
        hue: 140,
      },
      {
        id: "account-2",
        label: { ar: "حساب 2", en: "Account 2" },
        role: { ar: "مورد متنازع", en: "Contended resource" },
        detail: {
          ar: "الطرف الثاني من حلقة الانتظار الدائرية.",
          en: "Second side of the circular waiting ring.",
        },
        examples: ["lock"],
        hue: 110,
      },
      {
        id: "global-ordering",
        label: { ar: "ترتيب عالمي", en: "Global Ordering" },
        role: { ar: "الحل الوقائي", en: "Preventive fix" },
        detail: {
          ar: "قفل دائمًا بمعرّف تصاعدي فلا تتشكل حلقة أصلًا.",
          en: "Always lock ascending ID so no ring ever forms.",
        },
        examples: ["sorted ids ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · قفلان متعاكسان", en: "1 · Opposite locks" },
        body: {
          ar: "كل خيط يقفل حساب مصدره أولًا.",
          en: "Each thread locks its source account first.",
        },
        nodeIndex: 0,
        payload: "A:1 B:2",
      },
      {
        title: { ar: "2 · انتظار دائري", en: "2 · Circular wait" },
        body: {
          ar: "كل ينتظر ما يمسكه الآخر؛ صفر تقدم.",
          en: "Each awaits what the other holds; zero progress.",
        },
        nodeIndex: 1,
        payload: "deadlock ✗",
      },
      {
        title: { ar: "3 · كشف بالتفريغ", en: "3 · Dump detection" },
        body: {
          ar: "تفريغ خيوط يرسم الحلقة بوضوح.",
          en: "Thread dump draws the ring clearly.",
        },
        nodeIndex: 0,
        payload: "cycle found",
      },
      {
        title: { ar: "4 · إعادة ترتيب", en: "4 · Reordering" },
        body: {
          ar: "الكود يقفل بمعرّف تصاعدي مهما كان الاتجاه.",
          en: "Code locks ascending ID regardless of direction.",
        },
        nodeIndex: 4,
        payload: "1 then 2",
      },
      {
        title: { ar: "5 · تحويلان ينجحان", en: "5 · Both transfers succeed" },
        body: {
          ar: "لا حلقة ممكنة؛ التحويلان يكتملان تباعًا.",
          en: "No ring possible; both transfers complete in turn.",
        },
        nodeIndex: 4,
        payload: "done ✓",
      },
    ],
  },
  "operating-systems/memory-management-address-spaces": {
    title: {
      ar: "محاكاة: ترجمة عنوان وحماية حد (Address Translation & Bounds)",
      en: "Simulation: address translation and bounds protection",
    },
    intro: {
      ar: "تتبع وصولات عملية: عنوان مشروع يترجم لقاعدة+إزاحة، ومتجاوز للحد يصطدم بحماية العتاد.",
      en: "Follow process accesses: a legal address translates base+offset; an over-limit one hits hardware protection.",
    },
    layout: "flow",
    nodes: [
      {
        id: "process",
        label: { ar: "العملية (Process)", en: "Process" },
        role: { ar: "ترى عناوين افتراضية", en: "Sees virtual addresses" },
        detail: {
          ar: "تظن ذاكرتها تبدأ من صفر ومتجاورة وخاصة بها.",
          en: "Believes its memory starts at zero, contiguous, private.",
        },
        examples: ["VA 0..49999"],
        hue: 210,
      },
      {
        id: "mmu",
        label: { ar: "وحدة إدارة الذاكرة", en: "MMU" },
        role: { ar: "تترجم وتفحص", en: "Translates and checks" },
        detail: {
          ar: "عتاد يضيف القاعدة ويفحص الحد عند كل وصول بلا برمجيات.",
          en: "Hardware adds base and checks limit on every access, no software.",
        },
        examples: ["base", "limit"],
        hue: 170,
      },
      {
        id: "process-ram-region",
        label: { ar: "ذاكرة العملية في RAM", en: "Process RAM Region" },
        role: { ar: "موقع مادي فعلي", en: "Actual physical location" },
        detail: {
          ar: "منطقة مادية قد تنتقل دون أن تشعر العملية.",
          en: "Physical region that may move without the process noticing.",
        },
        examples: ["PA 100000+"],
        hue: 140,
      },
      {
        id: "other-process-memory",
        label: { ar: "ذاكرة عملية أخرى", en: "Other Process Memory" },
        role: { ar: "محمية بالعزل", en: "Protected by isolation" },
        detail: {
          ar: "لا ترجمة مشروعة تصل هنا من العملية الأولى.",
          en: "No legal translation from the first process reaches here.",
        },
        examples: ["isolated"],
        hue: 110,
      },
      {
        id: "protection-exception",
        label: { ar: "استثناء حماية", en: "Protection Exception" },
        role: { ar: "خطأ تجزئة", en: "Segmentation fault" },
        detail: {
          ar: "تجاوز حد يوقف الوصول ويسلم النواة القرار.",
          en: "Limit violation stops access and hands decision to kernel.",
        },
        examples: ["SIGSEGV"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · وصول مشروع", en: "1 · Legal access" },
        body: {
          ar: "عنوان افتراضي 1200 داخل الحد.",
          en: "Virtual address 1200 within limit.",
        },
        nodeIndex: 0,
        payload: "VA 1200",
      },
      {
        title: { ar: "2 · ترجمة عتادية", en: "2 · Hardware translation" },
        body: {
          ar: "MMU تضيف قاعدة 100000 فيصبح ماديًا 101200.",
          en: "MMU adds base 100000 making physical 101200.",
        },
        nodeIndex: 1,
        payload: "PA 101200",
      },
      {
        title: { ar: "3 · بيانات تعود", en: "3 · Data returns" },
        body: {
          ar: "البيانات تصل العملية كأن ذاكرتها متجاورة خاصة.",
          en: "Data reaches the process as if memory were contiguous private.",
        },
        nodeIndex: 2,
        payload: "data ✓",
      },
      {
        title: { ar: "4 · تجاوز حد", en: "4 · Limit violation" },
        body: {
          ar: "عنوان 60000 يتجاوز حد 50000 فيُرفض عتاديًا.",
          en: "Address 60000 exceeds limit 50000, hardware-rejected.",
        },
        nodeIndex: 4,
        payload: "FAULT",
      },
      {
        title: { ar: "5 · عزل محفوظ", en: "5 · Isolation kept" },
        body: {
          ar: "ذاكرة الجارة لم تُلمس؛ النواة تنهي أو تنبه.",
          en: "Neighbour memory untouched; kernel terminates or signals.",
        },
        nodeIndex: 3,
        payload: "isolated ✓",
      },
    ],
  },
  "operating-systems/paging-tlb-page-tables": {
    title: {
      ar: "محاكاة: ترجمة صفحة عبر TLB (Page Translation via TLB)",
      en: "Simulation: page translation via TLB",
    },
    intro: {
      ar: "وصول ذاكرة يخفق TLB أولًا فيمشي جدولًا متعدد المستويات، ثم يصيب فورًا عند التكرار.",
      en: "A memory access misses TLB first, walks a multilevel table, then hits instantly on repeat.",
    },
    layout: "flow",
    nodes: [
      {
        id: "cpu",
        label: { ar: "المعالج (CPU)", en: "CPU" },
        role: { ar: "يطلب عنوانًا افتراضيًا", en: "Requests virtual address" },
        detail: {
          ar: "ينفذ تعليمة تحتاج بيانات من عنوان افتراضي.",
          en: "Executes an instruction needing data at a virtual address.",
        },
        examples: ["VA"],
        hue: 210,
      },
      {
        id: "tlb",
        label: { ar: "TLB", en: "TLB" },
        role: { ar: "ذاكرة ترجمات ساخنة", en: "Hot translation cache" },
        detail: {
          ar: "يفحص ترجمة الصفحة: إصابة فورية أو إخفاق لمشي جدول.",
          en: "Checks page translation: instant hit or miss to page walk.",
        },
        examples: ["hit", "miss"],
        hue: 170,
      },
      {
        id: "page-table",
        label: { ar: "جدول الصفحات", en: "Page Table" },
        role: { ar: "شجرة ترجمة", en: "Translation tree" },
        detail: {
          ar: "مستويات تقود من رقم صفحة لإطار وأذونات.",
          en: "Levels lead from page number to frame and permissions.",
        },
        examples: ["multilevel"],
        hue: 140,
      },
      {
        id: "ram-frame",
        label: { ar: "إطار RAM", en: "RAM Frame" },
        role: { ar: "البيانات الفعلية", en: "Actual data" },
        detail: {
          ar: "صفحة ساكنة إطارًا ماديًا بأذونات محروسة.",
          en: "Page residing in a physical frame with guarded permissions.",
        },
        examples: ["frame 40"],
        hue: 110,
      },
      {
        id: "cache",
        label: { ar: "ذاكرة مؤقتة Cache", en: "Cache" },
        role: { ar: "بيانات ساخنة", en: "Hot data" },
        detail: {
          ar: "خط البيانات قد يكون في Cache فيصل بلا RAM.",
          en: "Data line may be in cache, arriving without RAM.",
        },
        examples: ["L1", "L2"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب افتراضي", en: "1 · Virtual request" },
        body: {
          ar: "المعالج يطلب عنوانًا افتراضيًا لبيانات.",
          en: "CPU requests a virtual data address.",
        },
        nodeIndex: 0,
        payload: "VA page 9",
      },
      {
        title: { ar: "2 · إخفاق TLB", en: "2 · TLB miss" },
        body: {
          ar: "الترجمة غير مخزنة؛ يبدأ مشي الجدول.",
          en: "Translation uncached; page walk begins.",
        },
        nodeIndex: 1,
        payload: "miss",
      },
      {
        title: { ar: "3 · مشي مستويات", en: "3 · Level walk" },
        body: {
          ar: "جداول متداخلة تقود لإطار 40 وأذونات قراءة.",
          en: "Nested tables lead to frame 40, read permission.",
        },
        nodeIndex: 2,
        payload: "frame 40",
      },
      {
        title: { ar: "4 · تعبئة ووصول", en: "4 · Refill and access" },
        body: {
          ar: "TLB يخزن الترجمة والبيانات تصل من RAM.",
          en: "TLB stores translation; data arrives from RAM.",
        },
        nodeIndex: 3,
        payload: "data",
      },
      {
        title: { ar: "5 · إصابة فورية", en: "5 · Instant hit" },
        body: {
          ar: "وصول تالٍ لنفس الصفحة يترجم فورًا من TLB.",
          en: "Next access to same page translates instantly from TLB.",
        },
        nodeIndex: 1,
        payload: "hit ✓",
      },
    ],
  },
  "operating-systems/virtual-memory-page-replacement": {
    title: {
      ar: "محاكاة: طرد صفحة باردة لصفحة ساخنة (Evicting Cold for Hot)",
      en: "Simulation: evicting a cold page for a hot one",
    },
    intro: {
      ar: "إطارات ممتلئة وصفحة جديدة تُلمس: LRU يطرد أقدم لمس ويقرأ الجديدة من قرص.",
      en: "Frames full and a new page touched: LRU evicts oldest-touched and reads the new from disk.",
    },
    layout: "flow",
    nodes: [
      {
        id: "process",
        label: { ar: "العملية (Process)", en: "Process" },
        role: { ar: "تلمس صفحة غائبة", en: "Touches absent page" },
        detail: {
          ar: "وصول لصفحة غير حاضرة يطلق خطأ صفحة كبيرًا.",
          en: "Access to a non-resident page raises a major fault.",
        },
        examples: ["page fault"],
        hue: 210,
      },
      {
        id: "kernel",
        label: { ar: "النواة (Kernel)", en: "Kernel" },
        role: { ar: "تختار ضحية", en: "Chooses victim" },
        detail: {
          ar: "تبحث إطارًا حرًا أو تطرد أقدم لمس بـLRU تقريبي.",
          en: "Seeks free frame or evicts oldest-touched via approximate LRU.",
        },
        examples: ["LRU", "Clock"],
        hue: 170,
      },
      {
        id: "cold-page",
        label: { ar: "صفحة باردة", en: "Cold Page" },
        role: { ar: "ضحية الطرد", en: "Eviction victim" },
        detail: {
          ar: "لم تُلمس منذ زمن؛ إن متسخة تُكتب لتبديل أولًا.",
          en: "Untouched for ages; if dirty, written to swap first.",
        },
        examples: ["evict"],
        hue: 140,
      },
      {
        id: "disk-/-swap",
        label: { ar: "القرص / التبديل", en: "Disk / Swap" },
        role: { ar: "مخزن بارد", en: "Cold store" },
        detail: {
          ar: "يحمل الصفحات الغائبة حتى تُطلب من جديد.",
          en: "Holds absent pages until requested again.",
        },
        examples: ["swap", "file"],
        hue: 110,
      },
      {
        id: "ram-frame",
        label: { ar: "إطار RAM", en: "RAM Frame" },
        role: { ar: "سكن الصفحة الجديدة", en: "New page's home" },
        detail: {
          ar: "الصفحة المطلوبة تسكن الإطار المحرر وتُربط بالجدول.",
          en: "Requested page occupies freed frame, mapped in table.",
        },
        examples: ["resident ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · لمس غائبة", en: "1 · Absent touch" },
        body: {
          ar: "العملية تصل صفحة غير حاضرة فتتوقف بخطأ.",
          en: "Process accesses non-resident page and faults.",
        },
        nodeIndex: 0,
        payload: "major fault",
      },
      {
        title: { ar: "2 · اختيار ضحية", en: "2 · Victim chosen" },
        body: {
          ar: "النواة تختار أقدم صفحة لمسًا للطرد.",
          en: "Kernel picks oldest-touched page to evict.",
        },
        nodeIndex: 1,
        payload: "LRU victim",
      },
      {
        title: { ar: "3 · كتابة متسخة", en: "3 · Dirty writeback" },
        body: {
          ar: "الضحية المعدلة تُكتب للتبديل قبل تحرير إطارها.",
          en: "Modified victim written to swap before frame frees.",
        },
        nodeIndex: 2,
        payload: "swap out",
      },
      {
        title: { ar: "4 · قراءة مطلوبة", en: "4 · Requested read" },
        body: {
          ar: "الصفحة الجديدة تُقرأ من قرص للإطار المحرر.",
          en: "New page read from disk into freed frame.",
        },
        nodeIndex: 3,
        payload: "swap in",
      },
      {
        title: { ar: "5 · استئناف", en: "5 · Resume" },
        body: {
          ar: "الجدول يربط والعملية تعيد التعليمة وتنجح.",
          en: "Table maps; process retries instruction and succeeds.",
        },
        nodeIndex: 4,
        payload: "resident ✓",
      },
    ],
  },
  "operating-systems/file-systems-inodes-directories": {
    title: {
      ar: "محاكاة: ترجمة مسار لعقدة وكتل (Path to Inode and Blocks)",
      en: "Simulation: path to inode and blocks",
    },
    intro: {
      ar: "فتح /home/user/report.txt يمشي دلائل بفحص صلاحيات حتى عقدة وكتل بيانات.",
      en: "Opening /home/user/report.txt walks directories with permission checks to inode and data blocks.",
    },
    layout: "flow",
    nodes: [
      {
        id: "path",
        label: { ar: "المسار (Path)", en: "Path" },
        role: { ar: "اسم بشري متسلسل", en: "Human sequential name" },
        detail: {
          ar: "سلسلة أسماء دلائل تنتهي باسم ملف.",
          en: "Chain of directory names ending in a filename.",
        },
        examples: ["/home/user/report.txt"],
        hue: 210,
      },
      {
        id: "root-directory",
        label: { ar: "دليل الجذر", en: "Root Directory" },
        role: { ar: "خريطة اسم لعقدة", en: "Name-to-inode map" },
        detail: {
          ar: "يبحث home فيعطي رقم عقدتها بعد فحص تنفيذ.",
          en: "Looks up home, returns its inode after execute check.",
        },
        examples: ["home → inode 100"],
        hue: 170,
      },
      {
        id: "user-directory",
        label: { ar: "دليل المستخدم", en: "User Directory" },
        role: { ar: "بحث متسلسل", en: "Sequential lookup" },
        detail: {
          ar: "يبحث report.txt فيعطي عقدة الملف.",
          en: "Looks up report.txt, returns the file's inode.",
        },
        examples: ["report.txt → 123456"],
        hue: 140,
      },
      {
        id: "inode",
        label: { ar: "العقدة (Inode)", en: "Inode" },
        role: { ar: "وصف ومؤشرات", en: "Metadata and pointers" },
        detail: {
          ar: "مالك وصلاحيات وحجم ومؤشرات كتل بيانات.",
          en: "Owner, permissions, size, data-block pointers.",
        },
        examples: ["640", "12KB"],
        hue: 110,
      },
      {
        id: "data-blocks",
        label: { ar: "كتل البيانات", en: "Data Blocks" },
        role: { ar: "المحتوى الفعلي", en: "Actual content" },
        detail: {
          ar: "بايتات الملف على قرص تقرأ عبر واصف مفتوح.",
          en: "File bytes on disk read via an open descriptor.",
        },
        examples: ["blocks", "fd 3"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · فتح مسار", en: "1 · Open path" },
        body: {
          ar: "عملية تطلب فتح المسار الكامل للقراءة.",
          en: "Process requests opening the full path for reading.",
        },
        nodeIndex: 0,
        payload: "open()",
      },
      {
        title: { ar: "2 · بحث جذر", en: "2 · Root lookup" },
        body: {
          ar: "دليل الجذر يترجم home لعقدة بفحص تنفيذ.",
          en: "Root directory translates home to inode with execute check.",
        },
        nodeIndex: 1,
        payload: "inode 100",
      },
      {
        title: { ar: "3 · بحث مستخدم", en: "3 · User lookup" },
        body: {
          ar: "دليل المستخدم يترجم اسم الملف لعقدته.",
          en: "User directory translates filename to its inode.",
        },
        nodeIndex: 2,
        payload: "inode 123456",
      },
      {
        title: { ar: "4 · فحص صلاحية", en: "4 · Permission check" },
        body: {
          ar: "عقدة 640 تسمح لمالكها بالقراءة فيُمنح واصف.",
          en: "Inode 640 allows owner read; descriptor granted.",
        },
        nodeIndex: 3,
        payload: "fd 3",
      },
      {
        title: { ar: "5 · قراءة كتل", en: "5 · Read blocks" },
        body: {
          ar: "قراءات تتبع مؤشرات العقدة لكتل البيانات.",
          en: "Reads follow inode pointers to data blocks.",
        },
        nodeIndex: 4,
        payload: "bytes ✓",
      },
    ],
  },
  "operating-systems/file-allocation-journaling-consistency": {
    title: {
      ar: "محاكاة: تدوين ينجو من انقطاع (Journal Survives Power Loss)",
      en: "Simulation: journal survives power loss",
    },
    intro: {
      ar: "إنشاء ملف يسجل نية ثم ينقطع التيار قبل التطبيق؛ إقلاع يعيد تنفيذ السجل باتساق.",
      en: "File creation logs intent, power cuts before applying; boot replays the journal consistently.",
    },
    layout: "flow",
    nodes: [
      {
        id: "create-request",
        label: { ar: "طلب إنشاء ملف", en: "Create Request" },
        role: { ar: "تعديل ثلاث بنى", en: "Modifies three structures" },
        detail: {
          ar: "دليل وعقدة وخريطة حرة يجب أن تتفق كلها.",
          en: "Directory, inode, and free map must all agree.",
        },
        examples: ["dir", "inode", "bitmap"],
        hue: 210,
      },
      {
        id: "journal",
        label: { ar: "سجل التدوين", en: "Journal" },
        role: { ar: "نية مؤكدة أولًا", en: "Intent committed first" },
        detail: {
          ar: "نية كاملة تكتب متسلسلة وتزامن قبل أي تطبيق.",
          en: "Full intent written sequentially and synced before applying.",
        },
        examples: ["intent", "commit"],
        hue: 170,
      },
      {
        id: "power-loss",
        label: { ar: "انقطاع طاقة", en: "Power Loss" },
        role: { ar: "توقف مفاجئ", en: "Sudden stop" },
        detail: {
          ar: "تيار ينقطع قبل تطبيق التغيير على مواقعه.",
          en: "Power cuts before change applies to home locations.",
        },
        examples: ["crash"],
        hue: 140,
      },
      {
        id: "boot-recovery",
        label: { ar: "إقلاع واسترداد", en: "Boot Recovery" },
        role: { ar: "إعادة تنفيذ سجل", en: "Journal replay" },
        detail: {
          ar: "نوايا مؤكدة تعاد، ناقصة تلغى، بلا فحص كامل.",
          en: "Committed intents replay, incomplete discard, no full scan.",
        },
        examples: ["replay"],
        hue: 110,
      },
      {
        id: "consistent-filesystem",
        label: { ar: "نظام متسق", en: "Consistent Filesystem" },
        role: { ar: "بنية سليمة", en: "Sound structure" },
        detail: {
          ar: "ملف موجود كامل الوصف أو غائب كليًا، لا نصف حالة.",
          en: "File fully present or wholly absent, never half-state.",
        },
        examples: ["consistent ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · نية تسجل", en: "1 · Intent logged" },
        body: {
          ar: "تغييرات إنشاء تكتب في سجل وتزامن.",
          en: "Creation changes written to journal and synced.",
        },
        nodeIndex: 1,
        payload: "intent ✓",
      },
      {
        title: { ar: "2 · انقطاع", en: "2 · Power cut" },
        body: {
          ar: "تيار ينقطع قبل تطبيق على دليل وعقدة.",
          en: "Power cuts before applying to directory and inode.",
        },
        nodeIndex: 2,
        payload: "crash",
      },
      {
        title: { ar: "3 · إقلاع يفحص سجلًا", en: "3 · Boot checks journal" },
        body: {
          ar: "نظام ملفات يجد نية مؤكدة غير مطبقة.",
          en: "Filesystem finds committed unapplied intent.",
        },
        nodeIndex: 3,
        payload: "found intent",
      },
      {
        title: { ar: "4 · إعادة تنفيذ", en: "4 · Replay" },
        body: {
          ar: "تطبق النية كاملة على مواقعها الأصلية.",
          en: "Intent applies fully to home locations.",
        },
        nodeIndex: 3,
        payload: "replaying",
      },
      {
        title: { ar: "5 · اتساق كامل", en: "5 · Full consistency" },
        body: {
          ar: "ملف ظاهر بوصف وكتل متفقة؛ نظام يفتح طبيعيًا.",
          en: "File visible with agreeing metadata and blocks; mounts normally.",
        },
        nodeIndex: 4,
        payload: "consistent ✓",
      },
    ],
  },
  "operating-systems/io-devices-drivers-interrupts": {
    title: {
      ar: "محاكاة: قراءة قرص بمقاطعة وDMA (Disk Read with DMA & IRQ)",
      en: "Simulation: disk read with DMA and IRQ",
    },
    intro: {
      ar: "طلب قراءة يجدول ويدمج، DMA ينقل، مقاطعة توقظ خيطًا، وبيانات تصل عبر تخزين مؤقت.",
      en: "A read request is scheduled and merged, DMA transfers, an interrupt wakes the thread, data arrives via cache.",
    },
    layout: "flow",
    nodes: [
      {
        id: "application",
        label: { ar: "التطبيق (Application)", en: "Application" },
        role: { ar: "يطلب قراءة ملف", en: "Requests file read" },
        detail: {
          ar: "يستدعي read فيحجب أو يسجل طلبًا غير متزامن.",
          en: "Calls read, blocking or registering an async request.",
        },
        examples: ["read()"],
        hue: 210,
      },
      {
        id: "block-layer",
        label: { ar: "طبقة الكتل", en: "Block Layer" },
        role: { ar: "جدولة ودمج", en: "Schedule and merge" },
        detail: {
          ar: "تدمج طلبات متجاورة وترتب بعدالة بين عمليات.",
          en: "Merges adjacent requests, orders fairly among processes.",
        },
        examples: ["merge", "fairness"],
        hue: 170,
      },
      {
        id: "driver",
        label: { ar: "برنامج التشغيل", en: "Driver" },
        role: { ar: "أوامر عتاد خاصة", en: "Specific hardware commands" },
        detail: {
          ar: "يضع أمر NVMe في طابور جهاز ويجهز عناوين DMA.",
          en: "Places NVMe command in device queue, sets DMA addresses.",
        },
        examples: ["NVMe queue"],
        hue: 140,
      },
      {
        id: "disk-and-dma",
        label: { ar: "القرص وDMA", en: "Disk and DMA" },
        role: { ar: "نقل بلا معالج", en: "Transfer without CPU" },
        detail: {
          ar: "بيانات تنتقل لذاكرة بينما معالج يعمل على غيرها.",
          en: "Data moves to memory while CPU does other work.",
        },
        examples: ["DMA", "IRQ"],
        hue: 110,
      },
      {
        id: "page-cache",
        label: { ar: "تخزين مؤقت", en: "Page Cache" },
        role: { ar: "نسخة ساخنة", en: "Hot copy" },
        detail: {
          ar: "بيانات تحتفظ لقراءات قادمة وتنسخ لتطبيق.",
          en: "Data retained for future reads, copied to application.",
        },
        examples: ["cache hit next"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب قراءة", en: "1 · Read request" },
        body: {
          ar: "تطبيق يقرأ ملفًا غير مخزن مؤقتًا.",
          en: "App reads an uncached file.",
        },
        nodeIndex: 0,
        payload: "read()",
      },
      {
        title: { ar: "2 · دمج وجدولة", en: "2 · Merge and schedule" },
        body: {
          ar: "طبقة كتل تدمج طلبات مجاورة لطلب جهاز واحد.",
          en: "Block layer merges adjacent requests into one device request.",
        },
        nodeIndex: 1,
        payload: "merged",
      },
      {
        title: { ar: "3 · أمر جهاز", en: "3 · Device command" },
        body: {
          ar: "برنامج تشغيل يأمر NVMe ويجهز DMA.",
          en: "Driver commands NVMe and prepares DMA.",
        },
        nodeIndex: 2,
        payload: "NVMe cmd",
      },
      {
        title: { ar: "4 · نقل ومقاطعة", en: "4 · Transfer and interrupt" },
        body: {
          ar: "DMA يملأ ذاكرة ومقاطعة تعلن اكتمالًا.",
          en: "DMA fills memory; interrupt announces completion.",
        },
        nodeIndex: 3,
        payload: "IRQ ✓",
      },
      {
        title: { ar: "5 · إيقاظ وتخزين", en: "5 · Wake and cache" },
        body: {
          ar: "خيط يستيقظ ببيانات ونسخة تبقى ساخنة لقادم.",
          en: "Thread wakes with data; a copy stays hot for next time.",
        },
        nodeIndex: 4,
        payload: "bytes ✓",
      },
    ],
  },
  "operating-systems/storage-ssd-hdd-raid": {
    title: {
      ar: "محاكاة: موت قرص وإعادة بناء RAID (Disk Death & RAID Rebuild)",
      en: "Simulation: disk death and RAID rebuild",
    },
    intro: {
      ar: "قرص يموت في مصفوفة مرآة فتستمر خدمة، وبديل يعيد بناء تكرار بينما نسخ احتياطي يحمي حذفًا.",
      en: "A disk dies in a mirror array, service continues, a replacement rebuilds redundancy while backup guards deletion.",
    },
    layout: "flow",
    nodes: [
      {
        id: "service",
        label: { ar: "الخدمة (Service)", en: "Service" },
        role: { ar: "تقرأ وتكتب بلا توقف", en: "Reads/writes uninterrupted" },
        detail: {
          ar: "تستمر من نسخة ناجية أثناء موت قرص وإعادة بناء.",
          en: "Continues from surviving copy during disk death and rebuild.",
        },
        examples: ["available"],
        hue: 210,
      },
      {
        id: "dead-disk",
        label: { ar: "قرص ميت", en: "Dead Disk" },
        role: { ar: "فشل عتاد", en: "Hardware failure" },
        detail: {
          ar: "قرص يتوقف؛ مصفوفة متدهورة لكن عاملة بتكرار ناقص.",
          en: "Disk stops; array degraded but running with reduced redundancy.",
        },
        examples: ["failed"],
        hue: 170,
      },
      {
        id: "mirror-copy",
        label: { ar: "نسخة مرآة", en: "Mirror Copy" },
        role: { ar: "بيانات ناجية", en: "Surviving data" },
        detail: {
          ar: "مرآة تحمل بيانات كاملة تخدم كل طلبات.",
          en: "Mirror holds complete data serving all requests.",
        },
        examples: ["RAID1/10"],
        hue: 140,
      },
      {
        id: "replacement-disk",
        label: { ar: "قرص بديل", en: "Replacement Disk" },
        role: { ar: "إعادة بناء", en: "Rebuild" },
        detail: {
          ar: "ينسخ بيانات ناجية حتى يعود تكرار كامل.",
          en: "Copies surviving data until full redundancy returns.",
        },
        examples: ["rebuild %"],
        hue: 110,
      },
      {
        id: "separate-backup",
        label: { ar: "نسخ احتياطي منفصل", en: "Separate Backup" },
        role: { ar: "حماية حذف وفساد", en: "Deletion/corruption guard" },
        detail: {
          ar: "نسخ مؤرخة خارج مصفوفة تنقذ من حذف وفدية وحريق.",
          en: "Dated copies outside array save from deletion, ransomware, fire.",
        },
        examples: ["3-2-1"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · موت قرص", en: "1 · Disk death" },
        body: {
          ar: "قرص يفشل فجأة وتنبيه يطلق استبدالًا.",
          en: "Disk fails suddenly; alert triggers replacement.",
        },
        nodeIndex: 1,
        payload: "disk failed",
      },
      {
        title: { ar: "2 · خدمة تستمر", en: "2 · Service continues" },
        body: {
          ar: "مرآة تخدم طلبات؛ مصفوفة متدهورة لا متوقفة.",
          en: "Mirror serves requests; array degraded, not down.",
        },
        nodeIndex: 2,
        payload: "degraded",
      },
      {
        title: { ar: "3 · بديل يركب", en: "3 · Replacement installed" },
        body: {
          ar: "قرص جديد يدخل مصفوفة ويبدأ نسخ تكرار.",
          en: "New disk joins array; redundancy copying begins.",
        },
        nodeIndex: 3,
        payload: "rebuilding",
      },
      {
        title: { ar: "4 · تكرار يعود", en: "4 · Redundancy returns" },
        body: {
          ar: "إعادة بناء تكتمل ونجاة قرص تالية تعود.",
          en: "Rebuild completes; next-disk survival restored.",
        },
        nodeIndex: 3,
        payload: "redundant ✓",
      },
      {
        title: { ar: "5 · حذف ينقذه نسخ", en: "5 · Backup saves deletion" },
        body: {
          ar: "حذف عرضي لا تعيده مرآة؛ نسخ مؤرخ يستعيد.",
          en: "Accidental deletion mirror cannot undo; dated backup restores.",
        },
        nodeIndex: 4,
        payload: "restored ✓",
      },
    ],
  },
  "operating-systems/os-security-protection": {
    title: {
      ar: "محاكاة: اختراق محصور بصندوق رمل (Breach Contained by Sandbox)",
      en: "Simulation: breach contained by sandbox",
    },
    intro: {
      ar: "محلل ملفات مخترق يحاول قراءة مفاتيح واتصال شبكة ونداء خطر، فتصده طبقات عزل تباعًا.",
      en: "A compromised file parser tries reading keys, network connection, and a dangerous call; isolation layers stop it in turn.",
    },
    layout: "flow",
    nodes: [
      {
        id: "untrusted-process",
        label: { ar: "عملية غير موثوقة", en: "Untrusted Process" },
        role: { ar: "محلل ملفات مخترق", en: "Compromised parser" },
        detail: {
          ar: "كود مهاجم داخل معالج صور مرفوعة.",
          en: "Attacker code inside an uploaded-image processor.",
        },
        examples: ["exploited"],
        hue: 210,
      },
      {
        id: "file-namespace",
        label: { ar: "مساحة أسماء ملفات", en: "File Namespace" },
        role: { ar: "ترى مجلد عمل فقط", en: "Sees only work directory" },
        detail: {
          ar: "مفاتيح وإعدادات خارج مجلد عمل غير مرئية أصلًا.",
          en: "Keys and config outside work directory are simply invisible.",
        },
        examples: ["private mount"],
        hue: 170,
      },
      {
        id: "network-disabled",
        label: { ar: "شبكة معطلة", en: "Network Disabled" },
        role: { ar: "لا اتصال خارجي", en: "No outbound connection" },
        detail: {
          ar: "لا واجهة شبكة لسرقة بيانات أو قيادة وتحكم.",
          en: "No network interface for data theft or command-and-control.",
        },
        examples: ["net ns empty"],
        hue: 140,
      },
      {
        id: "seccomp",
        label: { ar: "seccomp", en: "seccomp" },
        role: { ar: "نداءات مسموحة قليلة", en: "Few allowed calls" },
        detail: {
          ar: "قراءة وكتابة وخروج فقط؛ نداءات خطرة مرفوضة.",
          en: "Read, write, exit only; dangerous calls rejected.",
        },
        examples: ["allowlist"],
        hue: 110,
      },
      {
        id: "resource-limits",
        label: { ar: "حدود موارد", en: "Resource Limits" },
        role: { ar: "معالج وذاكرة وزمن", en: "CPU, memory, time" },
        detail: {
          ar: "cgroups تقتل أو تخنق استنزافًا وتعدينًا خفيًا.",
          en: "cgroups kill or throttle exhaustion and hidden mining.",
        },
        examples: ["cgroup"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · استغلال محلل", en: "1 · Parser exploited" },
        body: {
          ar: "ملف خبيث يستغل محلل صور ويتحكم بعملية.",
          en: "Malicious file exploits image parser, controlling process.",
        },
        nodeIndex: 0,
        payload: "compromised",
      },
      {
        title: { ar: "2 · مفاتيح غير مرئية", en: "2 · Keys invisible" },
        body: {
          ar: "محاولة قراءة مفاتيح تفشل: غير موجودة بمساحتها.",
          en: "Key-read attempt fails: nonexistent in its namespace.",
        },
        nodeIndex: 1,
        payload: "not found",
      },
      {
        title: { ar: "3 · شبكة مقطوعة", en: "3 · Network cut" },
        body: {
          ar: "اتصال خارجي يفشل لغياب واجهة شبكة.",
          en: "Outbound connection fails for lack of network interface.",
        },
        nodeIndex: 2,
        payload: "no route",
      },
      {
        title: { ar: "4 · نداء مرفوض", en: "4 · Call rejected" },
        body: {
          ar: "نداء نظام خطر خارج قائمة سماح seccomp يُقتل.",
          en: "Dangerous syscall outside seccomp allowlist is killed.",
        },
        nodeIndex: 3,
        payload: "blocked",
      },
      {
        title: { ar: "5 · احتواء كامل", en: "5 · Full containment" },
        body: {
          ar: "عملية تنتهي بحد زمن؛ جهاز وبيانات أخرى سليمة.",
          en: "Process ends at time limit; machine and other data intact.",
        },
        nodeIndex: 4,
        payload: "contained ✓",
      },
    ],
  },
  "operating-systems/virtualization-containers-hypervisors": {
    title: {
      ar: "محاكاة: حاويات داخل آلة مستأجر (Containers in a Tenant VM)",
      en: "Simulation: containers in a tenant VM",
    },
    intro: {
      ar: "مضيف يشغل آلات مستأجرين معزولة، وكل آلة حاويات كثيفة بنواتها الخاصة.",
      en: "A host runs isolated tenant VMs, each with dense containers on its own kernel.",
    },
    layout: "tree",
    nodes: [
      {
        id: "hardware-and-hypervisor",
        label: { ar: "العتاد والمشرف", en: "Hardware and Hypervisor" },
        role: { ar: "يقسم جهازًا لآلات", en: "Divides machine into VMs" },
        detail: {
          ar: "مشرف نوع 1 يقدم عتادًا افتراضيًا ويفصل مستأجرين.",
          en: "Type-1 hypervisor presents virtual hardware, separates tenants.",
        },
        examples: ["VT-x", "type-1"],
        hue: 210,
      },
      {
        id: "tenant-a-vm",
        label: { ar: "آلة مستأجر أ", en: "Tenant A VM" },
        role: { ar: "نواة ضيف منفصلة", en: "Separate guest kernel" },
        detail: {
          ar: "نظام ضيف كامل لا يرى مستأجرين آخرين.",
          en: "Full guest OS seeing no other tenants.",
        },
        examples: ["guest kernel"],
        hue: 170,
      },
      {
        id: "tenant-a-containers",
        label: { ar: "حاويات مستأجر أ", en: "Tenant A Containers" },
        role: { ar: "كثافة داخل آلة", en: "Density inside VM" },
        detail: {
          ar: "خدمات كثيرة سريعة إقلاع بنواة ضيف مشتركة بينها.",
          en: "Many fast-boot services sharing the guest kernel among themselves.",
        },
        examples: ["namespaces"],
        hue: 140,
      },
      {
        id: "tenant-b-vm",
        label: { ar: "آلة مستأجر ب", en: "Tenant B VM" },
        role: { ar: "عزل عتاد افتراضي", en: "Virtual hardware isolation" },
        detail: {
          ar: "ثغرة حاوية عند أ لا تعبر لآلة ب.",
          en: "A container flaw at A does not cross to B's VM.",
        },
        examples: ["isolated"],
        hue: 110,
      },
      {
        id: "resource-limits",
        label: { ar: "حدود موارد", en: "Resource Limits" },
        role: { ar: "عدالة مضيف", en: "Host fairness" },
        detail: {
          ar: "حجز وحدود تمنع مستأجرًا صاخبًا من خنق آخرين.",
          en: "Reservations and limits stop a noisy tenant choking others.",
        },
        examples: ["cgroups", "shares"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مشرف يقسم عتادًا",
          en: "1 · Hypervisor divides hardware",
        },
        body: {
          ar: "آلات افتراضية تنشأ بمعالج وذاكرة وقرص افتراضي.",
          en: "VMs created with virtual CPU, memory, disk.",
        },
        nodeIndex: 0,
        payload: "2 VMs",
      },
      {
        title: { ar: "2 · ضيف يقلع بنواته", en: "2 · Guest boots own kernel" },
        body: {
          ar: "كل مستأجر نظام كامل معزول عن الآخر.",
          en: "Each tenant a full OS isolated from the other.",
        },
        nodeIndex: 1,
        payload: "guest boot",
      },
      {
        title: { ar: "3 · حاويات كثيفة", en: "3 · Dense containers" },
        body: {
          ar: "خدمات مستأجر تنطلق بميلي ثوانٍ داخل آلته.",
          en: "Tenant services launch in milliseconds inside its VM.",
        },
        nodeIndex: 2,
        payload: "10 containers",
      },
      {
        title: { ar: "4 · حدود تمنع صخبًا", en: "4 · Limits stop noise" },
        body: {
          ar: "مستأجر ذروة يخنق بحدوده لا جيرانه.",
          en: "Peaking tenant throttled by its limits, not neighbours.",
        },
        nodeIndex: 4,
        payload: "fair shares",
      },
      {
        title: {
          ar: "5 · عزل وكثافة معًا",
          en: "5 · Isolation and density together",
        },
        body: {
          ar: "هجين يجمع أمان نواة منفصلة وسرعة حاويات.",
          en: "Hybrid combines separate-kernel safety and container speed.",
        },
        nodeIndex: 0,
        payload: "hybrid ✓",
      },
    ],
  },
  "operating-systems/boot-process-init-services": {
    title: {
      ar: "محاكاة: إقلاع من طاقة لدخول (Boot to Login)",
      en: "Simulation: boot to login",
    },
    intro: {
      ar: "سلسلة إقلاع كاملة: برنامج ثابت ومحمل ونواة وsystemd وخدمات حتى دخول.",
      en: "Full boot chain: firmware, bootloader, kernel, systemd, and services to login.",
    },
    layout: "flow",
    nodes: [
      {
        id: "uefi-firmware",
        label: { ar: "برنامج ثابت UEFI", en: "UEFI Firmware" },
        role: {
          ar: "يهيئ عتادًا ويفحص توقيعًا",
          en: "Initializes hardware, verifies signatures",
        },
        detail: {
          ar: "يهيئ ذاكرة وأجهزة ويحمل محمل إقلاع موثوقًا.",
          en: "Initializes memory and devices, loads a trusted bootloader.",
        },
        examples: ["Secure Boot"],
        hue: 210,
      },
      {
        id: "grub-bootloader",
        label: { ar: "محمل إقلاع GRUB", en: "GRUB Bootloader" },
        role: { ar: "يحمل نواة وinitramfs", en: "Loads kernel and initramfs" },
        detail: {
          ar: "يختار نواة ويمرر وسائط إقلاع لها.",
          en: "Chooses a kernel and passes boot arguments.",
        },
        examples: ["menu", "kernel args"],
        hue: 170,
      },
      {
        id: "kernel",
        label: { ar: "النواة (Kernel)", en: "Kernel" },
        role: { ar: "تهيئ وتركب جذرًا", en: "Initializes and mounts root" },
        detail: {
          ar: "تفك ضغط، تهيئ جدولة وأجهزة، تركب جذرًا حقيقيًا.",
          en: "Decompresses, initializes scheduling and devices, mounts real root.",
        },
        examples: ["drivers", "root mount"],
        hue: 140,
      },
      {
        id: "systemd-pid-1",
        label: { ar: "systemd PID 1", en: "systemd PID 1" },
        role: { ar: "يدير وحدات متوازيًا", en: "Manages units in parallel" },
        detail: {
          ar: "يحل تبعيات ويشغل خدمات لهدف متعدد مستخدمين.",
          en: "Resolves dependencies, starts services to multi-user target.",
        },
        examples: ["units", "journal"],
        hue: 110,
      },
      {
        id: "user-login",
        label: { ar: "دخول مستخدم", en: "User Login" },
        role: { ar: "نظام جاهز", en: "System ready" },
        detail: {
          ar: "خدمات شبكة ودخول جاهزة لجلسة مستخدم.",
          en: "Network and login services ready for a user session.",
        },
        examples: ["login ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طاقة وفحص", en: "1 · Power and check" },
        body: {
          ar: "برنامج ثابت يهيئ عتادًا ويتحقق توقيعات.",
          en: "Firmware initializes hardware and verifies signatures.",
        },
        nodeIndex: 0,
        payload: "UEFI",
      },
      {
        title: { ar: "2 · محمل يحمل نواة", en: "2 · Bootloader loads kernel" },
        body: {
          ar: "GRUB يحمل نواة وinitramfs لذاكرة.",
          en: "GRUB loads kernel and initramfs into memory.",
        },
        nodeIndex: 1,
        payload: "kernel image",
      },
      {
        title: { ar: "3 · نواة تركب جذرًا", en: "3 · Kernel mounts root" },
        body: {
          ar: "برامج تشغيل initramfs تفتح قرص جذر وتركبه.",
          en: "Initramfs drivers open root disk and mount it.",
        },
        nodeIndex: 2,
        payload: "root mounted",
      },
      {
        title: { ar: "4 · خدمات تتوازى", en: "4 · Services in parallel" },
        body: {
          ar: "systemd يشغل شبكة وسجلات وخدمات بتبعيات.",
          en: "systemd starts network, logging, and services by dependency.",
        },
        nodeIndex: 3,
        payload: "units starting",
      },
      {
        title: { ar: "5 · دخول جاهز", en: "5 · Login ready" },
        body: {
          ar: "هدف يكتمل ومحث دخول يظهر لمستخدم.",
          en: "Target completes and login prompt appears.",
        },
        nodeIndex: 4,
        payload: "login ✓",
      },
    ],
  },
  "operating-systems/performance-observability-tuning": {
    title: {
      ar: "محاكاة: تشخيص بطء بطريقة USE (USE Diagnosis)",
      en: "Simulation: slowness diagnosis with USE",
    },
    intro: {
      ar: "خادم بطيء يفحص معالجًا وذاكرة وقرصًا وشبكة فيظهر قرص مشبع وحده.",
      en: "A slow server checks CPU, memory, disk, and network; only the disk is saturated.",
    },
    layout: "flow",
    nodes: [
      {
        id: "cpu",
        label: { ar: "المعالج (CPU)", en: "CPU" },
        role: { ar: "استخدام منخفض", en: "Low utilization" },
        detail: {
          ar: "25% مشغول وطابور جاهز فارغ؛ ليس اختناقًا.",
          en: "25% busy, ready queue empty; not the bottleneck.",
        },
        examples: ["25%"],
        hue: 210,
      },
      {
        id: "memory",
        label: { ar: "الذاكرة (Memory)", en: "Memory" },
        role: { ar: "متاح عالٍ بلا تبديل", en: "High available, no swap" },
        detail: {
          ar: "ضغط PSI منخفض ولا أخطاء كبيرة متدفقة.",
          en: "Low PSI pressure, no streaming major faults.",
        },
        examples: ["available high"],
        hue: 170,
      },
      {
        id: "disk",
        label: { ar: "القرص (Disk)", en: "Disk" },
        role: { ar: "مشبع بزمن متصاعد", en: "Saturated, rising latency" },
        detail: {
          ar: "util 100% وawait عالٍ وعمليات D منتظرة.",
          en: "100% util, high await, D processes waiting.",
        },
        examples: ["await 80ms"],
        hue: 140,
      },
      {
        id: "network",
        label: { ar: "الشبكة (Network)", en: "Network" },
        role: { ar: "بلا أخطاء أو إعادة", en: "No errors or retransmits" },
        detail: {
          ar: "واجهة سليمة وزمن شبكة طبيعي.",
          en: "Interface healthy, normal network latency.",
        },
        examples: ["clean"],
        hue: 110,
      },
      {
        id: "measured-cure",
        label: { ar: "علاج مقاس", en: "Measured Cure" },
        role: { ar: "تخزين وفهارس وتجميع", en: "Cache, indexes, batching" },
        detail: {
          ar: "تقليل قراءات عشوائية ثم قياس قبل/بعد.",
          en: "Reduce random reads, then before/after measurement.",
        },
        examples: ["p95 improves ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · فحص معالج", en: "1 · Check CPU" },
        body: {
          ar: "استخدام منخفض وطابور فارغ يستبعد معالجًا.",
          en: "Low use and empty queue rule out CPU.",
        },
        nodeIndex: 0,
        payload: "CPU ok",
      },
      {
        title: { ar: "2 · فحص ذاكرة", en: "2 · Check memory" },
        body: {
          ar: "متاح عالٍ وبلا تبديل يستبعد ذاكرة.",
          en: "High available and no swap rule out memory.",
        },
        nodeIndex: 1,
        payload: "memory ok",
      },
      {
        title: { ar: "3 · قرص مشبع", en: "3 · Disk saturated" },
        body: {
          ar: "زمن انتظار وعمليات D تتهمان قرصًا.",
          en: "Await and D processes indict the disk.",
        },
        nodeIndex: 2,
        payload: "disk saturated",
      },
      {
        title: { ar: "4 · شبكة سليمة", en: "4 · Network healthy" },
        body: {
          ar: "لا أخطاء واجهة أو إعادة إرسال شاذة.",
          en: "No interface errors or abnormal retransmissions.",
        },
        nodeIndex: 3,
        payload: "network ok",
      },
      {
        title: { ar: "5 · علاج وقياس", en: "5 · Cure and measure" },
        body: {
          ar: "فهارس وتخزين يقللان قراءات؛ p95 يتحسن مقاسًا.",
          en: "Indexes and cache cut reads; p95 improves measurably.",
        },
        nodeIndex: 4,
        payload: "p95 ↓ ✓",
      },
    ],
  },
  "operating-systems/os-design-case-studies": {
    title: {
      ar: "محاكاة: عطل برنامج تشغيل بمعماريتين (Driver Failure, Two Architectures)",
      en: "Simulation: driver failure in two architectures",
    },
    intro: {
      ar: "برنامج تشغيل شبكة معطوب بأحادية يسقط نظامًا، وبمصغرة ينهار وحده ويعاد تشغيله.",
      en: "A buggy network driver in a monolith downs the system; in a microkernel it crashes alone and restarts.",
    },
    layout: "flow",
    nodes: [
      {
        id: "buggy-driver",
        label: { ar: "برنامج تشغيل معطوب", en: "Buggy Driver" },
        role: { ar: "خطأ ذاكرة", en: "Memory bug" },
        detail: {
          ar: "كتابة خارج حدود تفسد بيانات مجاورة.",
          en: "Out-of-bounds write corrupts neighbouring data.",
        },
        examples: ["bug"],
        hue: 210,
      },
      {
        id: "monolithic-kernel",
        label: { ar: "نواة أحادية", en: "Monolithic Kernel" },
        role: { ar: "مساحة واحدة ممتازة", en: "One privileged space" },
        detail: {
          ar: "فساد يصل جدولة وذاكرة فيسقط نظام كامل.",
          en: "Corruption reaches scheduling and memory, downing whole system.",
        },
        examples: ["panic"],
        hue: 170,
      },
      {
        id: "microkernel",
        label: { ar: "نواة مصغرة", en: "Microkernel" },
        role: { ar: "حدود رسائل وعزل", en: "Message boundaries and isolation" },
        detail: {
          ar: "خدمات منفصلة لا ترى ذاكرة بعضها.",
          en: "Separate services cannot see each other's memory.",
        },
        examples: ["IPC"],
        hue: 140,
      },
      {
        id: "driver-process",
        label: { ar: "عملية برنامج تشغيل", en: "Driver Process" },
        role: { ar: "تنهار وحدها", en: "Crashes alone" },
        detail: {
          ar: "انهيار محصور بعملية خدمة شبكة فقط.",
          en: "Crash confined to the network service process only.",
        },
        examples: ["restart"],
        hue: 110,
      },
      {
        id: "system-continues",
        label: { ar: "نظام مستمر", en: "System Continues" },
        role: { ar: "خدمة تعود", en: "Service returns" },
        detail: {
          ar: "مشرف يعيد تشغيل برنامج تشغيل وتعود شبكة.",
          en: "Supervisor restarts driver and network returns.",
        },
        examples: ["recovered ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · خطأ برنامج تشغيل", en: "1 · Driver bug" },
        body: {
          ar: "كتابة فاسدة تحدث أثناء معالجة حزمة.",
          en: "Corrupting write occurs while processing a packet.",
        },
        nodeIndex: 0,
        payload: "bug triggers",
      },
      {
        title: { ar: "2 · أحادية تنهار", en: "2 · Monolith collapses" },
        body: {
          ar: "فساد نواة مشتركة يطلق هلع نظام كامل.",
          en: "Shared-kernel corruption triggers full system panic.",
        },
        nodeIndex: 1,
        payload: "panic ✗",
      },
      {
        title: { ar: "3 · مصغرة تعزل", en: "3 · Microkernel isolates" },
        body: {
          ar: "نفس خطأ بمصغرة محصور بعملية برنامج تشغيل.",
          en: "Same bug in microkernel confined to driver process.",
        },
        nodeIndex: 3,
        payload: "contained",
      },
      {
        title: { ar: "4 · إعادة تشغيل خدمة", en: "4 · Service restart" },
        body: {
          ar: "مشرف يعيد برنامج تشغيل بلا إقلاع نظام.",
          en: "Supervisor restarts driver without system reboot.",
        },
        nodeIndex: 3,
        payload: "restarting",
      },
      {
        title: { ar: "5 · شبكة تعود", en: "5 · Network returns" },
        body: {
          ar: "خدمة تستأنف وبقية نظام لم يتوقف أصلًا.",
          en: "Service resumes; rest of system never stopped.",
        },
        nodeIndex: 4,
        payload: "recovered ✓",
      },
    ],
  },
  "operating-systems/capstone-mini-os-simulator": {
    title: {
      ar: "محاكاة: محاكي مصغر متكامل (Integrated Mini-OS)",
      en: "Simulation: integrated mini-OS",
    },
    intro: {
      ar: "سيناريو متكامل: جدولة بلا مجاعة، ذاكرة بأخطاء محسوبة، ملف بصلاحية، وإساءة محصورة.",
      en: "Integrated scenario: scheduling without starvation, memory with counted faults, permitted file, contained abuse.",
    },
    layout: "flow",
    nodes: [
      {
        id: "scheduler",
        label: { ar: "المجدول (Scheduler)", en: "Scheduler" },
        role: { ar: "دوران بلا مجاعة", en: "Round Robin, no starvation" },
        detail: {
          ar: "قصيرات تنتهي مبكرًا وطويلة تتقدم بشرائح عادلة.",
          en: "Short jobs finish early, long progresses in fair slices.",
        },
        examples: ["quantum"],
        hue: 210,
      },
      {
        id: "virtual-memory",
        label: { ar: "الذاكرة الافتراضية", en: "Virtual Memory" },
        role: { ar: "صفحات واستبدال", en: "Paging and replacement" },
        detail: {
          ar: "أخطاء LRU وClock تعد وتقارن بنتائج متوقعة.",
          en: "LRU and Clock faults counted against expected results.",
        },
        examples: ["LRU", "Clock"],
        hue: 170,
      },
      {
        id: "filesystem",
        label: { ar: "نظام الملفات", en: "Filesystem" },
        role: { ar: "عقد وصلاحيات", en: "Inodes and permissions" },
        detail: {
          ar: "قراءة مسموحة لمالك ورفض كتابة بلا صلاحية.",
          en: "Owner read allowed, unpermitted write denied.",
        },
        examples: ["inode", "640"],
        hue: 140,
      },
      {
        id: "synchronization",
        label: { ar: "المزامنة (Sync)", en: "Synchronization" },
        role: { ar: "منتج-مستهلك آمن", en: "Safe producer-consumer" },
        detail: {
          ar: "ضغط بلا فقد أو تكرار أو جمود أقفال.",
          en: "Pressure without loss, duplication, or lock deadlock.",
        },
        examples: ["lock", "semaphore"],
        hue: 110,
      },
      {
        id: "protection-and-performance",
        label: { ar: "الحماية والأداء", en: "Protection and Performance" },
        role: { ar: "إساءة محصورة وقياس", en: "Contained abuse, measured" },
        detail: {
          ar: "تجاوز حد يرفض وسياسات تقارن بقياس قبل/بعد.",
          en: "Bound violation rejected; policies compared before/after.",
        },
        examples: ["rubric 100 ✓"],
        hue: 80,
      },
    ],
    steps: [
      {
        title: { ar: "1 · جدولة عادلة", en: "1 · Fair scheduling" },
        body: {
          ar: "قصيرة تنتهي قبل طويلة وطويلة لا تتجوع.",
          en: "Short finishes before long; long does not starve.",
        },
        nodeIndex: 0,
        payload: "B before A",
      },
      {
        title: {
          ar: "2 · أخطاء ذاكرة محسوبة",
          en: "2 · Counted memory faults",
        },
        body: {
          ar: "سلسلة مراجع تعطي أخطاء LRU متوقعة تمامًا.",
          en: "Reference string yields exactly expected LRU faults.",
        },
        nodeIndex: 1,
        payload: "faults = 7",
      },
      {
        title: { ar: "3 · ملف بصلاحية", en: "3 · Permitted file" },
        body: {
          ar: "مالك يقرأ ملفه وكتابة غريب ترفض.",
          en: "Owner reads file; stranger write denied.",
        },
        nodeIndex: 2,
        payload: "read ✓ write ✗",
      },
      {
        title: { ar: "4 · مزامنة تحت ضغط", en: "4 · Sync under pressure" },
        body: {
          ar: "منتج ومستهلك يكملان بلا فقد أو جمود.",
          en: "Producer and consumer complete without loss or deadlock.",
        },
        nodeIndex: 3,
        payload: "no loss",
      },
      {
        title: { ar: "5 · روبرك يكتمل", en: "5 · Rubric complete" },
        body: {
          ar: "محاور سبعة تقيم بمئة نقطة وبوابات أمن وصحة.",
          en: "Seven axes assessed at 100 points with security/correctness gates.",
        },
        nodeIndex: 4,
        payload: "100 rubric ✓",
      },
    ],
  },
};
