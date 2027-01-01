import type { CourseLesson } from "@/data/course-types";

export const linuxUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "linux-mental-model-distros",
    titleAr: "النموذج الذهني للينكس: نواة وتوزيعات ولماذا يهيمن على الخوادم",
    titleEn:
      "The Linux mental model: kernel, distributions, and why it rules servers",
    summaryAr:
      "مدخل كورس Linux وسطر الأوامر في المسار الموجّه: ثاني كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات، وبوابة الأمن والسحابة وDevOps. لينكس ليس نظامًا واحدًا بل نواة (Kernel) واحدة تحيط بها توزيعات (Distributions) تختلف في مدير الحزم ودورة الإصدار والجمهور. نفكك هنا الطبقات: عتاد، نواة، مكتبات وأدوات GNU، نظام إقلاع وخدمات systemd، صدفة (Shell)، ثم تطبيقاتك — ونختار توزيعة بمعايير مهنية لا بالحماس.",
    summaryEn:
      "Entry to Linux and the Command Line in the guided path: second in the cybersecurity and networking domain after Networking Fundamentals, and the gateway to security, cloud, and DevOps. Linux is not one system but one kernel surrounded by distributions differing in package manager, release cycle, and audience. We unpack the layers—hardware, kernel, GNU libraries and tools, systemd init and services, shell, then your applications—and choose a distribution by professional criteria, not enthusiasm.",
    duration: "95 دقيقة",
    source: "https://www.kernel.org/doc/html/latest/",
    prerequisitesAr: [
      "موضع الكورس: مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات؛ نفترض استخدامًا يوميًا للحاسوب ولا خبرة لينكس.",
      "جهاز أو آلة افتراضية أو WSL لتجربة الأوامر من الدرس الأول؛ كل الأمثلة آمنة في مجلد تجريبي.",
      "فضول تشخيصي: كل «لا يعمل» ستصبح سؤالًا عن طبقة وملف وسجل.",
    ],
    prerequisitesEn: [
      "Course placement: cybersecurity and networking domain after Networking Fundamentals; daily computer use assumed, no Linux experience.",
      "A machine, VM, or WSL to try commands from lesson one; every example is safe in a practice folder.",
      "Diagnostic curiosity: every 'it doesn't work' becomes a question about a layer, a file, and a log.",
    ],
    objectivesAr: [
      "شرح الفرق بين النواة والتوزيعة والصدفة وسطح المكتب بأمثلة حقيقية.",
      "مقارنة عائلات التوزيعات Debian/Ubuntu وRHEL/Fedora وArch من حيث الحزم والدعم والاستقرار.",
      "قراءة هوية نظامك: التوزيعة وإصدار النواة والمعمارية ومدة التشغيل.",
      "اختيار توزيعة لمحطة عمل وخادم إنتاج وحاوية بمعايير معلنة.",
      "شرح لماذا يهيمن لينكس على الخوادم والسحابة والحاويات والهواتف.",
    ],
    objectivesEn: [
      "Explain kernel vs distribution vs shell vs desktop with real examples.",
      "Compare Debian/Ubuntu, RHEL/Fedora, and Arch families by packages, support, and stability.",
      "Read your system's identity: distribution, kernel version, architecture, uptime.",
      "Choose a distribution for workstation, production server, and container by stated criteria.",
      "Explain why Linux dominates servers, cloud, containers, and phones.",
    ],
    explanationAr: [
      "حين تقول «أستخدم لينكس» فأنت تقصد غالبًا توزيعة كاملة: نواة لينكس التي كتبها لينوس تورفالدس عام 1991 وتطورت جماعيًا، فوقها أدوات GNU الأساسية (bash وcoreutils)، ومدير حزم يجلب البرامج ويحدثها، ونظام systemd يدير الإقلاع والخدمات، وربما سطح مكتب. النواة وحدها لا تفتح لك محررًا؛ والتوزيعة وحدها بلا نواة لا تشغّل عتادًا. هذا الفصل يفسر لماذا تتشابه الأوامر بين التوزيعات وتختلف أوامر التثبيت.",
      "التوزيعات عائلات: Debian وأبناؤها Ubuntu وLinux Mint بمدير apt وحزم .deb ودعم طويل LTS؛ وRed Hat بعائلة RHEL وFedora وRocky/Alma بمدير dnf وحزم .rpm وحضور مؤسسي؛ وArch بإصدار متدحرج Rolling يصلح لمن يريد الأحدث ويتحمل الصيانة؛ وAlpine خفيفة تهيمن على الحاويات. الخادم الإنتاجي يريد استقرارًا وتحديثات أمنية طويلة، ومحطة المطور تريد حداثة معقولة، والحاوية تريد صغرًا — لا توزيعة «أفضل» مطلقًا.",
      "لماذا الخوادم لينكس؟ لأنه مفتوح المصدر بلا ترخيص لكل معالج، يعمل على كل معمارية من Raspberry Pi إلى الحواسيب الفائقة، قابل للأتمتة الكاملة من سطر الأوامر، وشفاف: كل إعداد ملف نصي وكل خدمة سجلها مفتوح. السحابة والحاويات وKubernetes وAndroid كلها مبنية عليه، فإتقانه ليس مهارة جانبية بل لغة البنية التحتية الحديثة — ولهذا يأتي قبل الأمن السيبراني مباشرة.",
      "طريقة العمل في هذا الكورس: كل درس أوامر حقيقية تشغّلها بنفسك، وملفات إعداد تقرؤها، وسجلات تفسرها. لا تحفظ قائمة أوامر؛ ابنِ نموذجًا: كل شيء ملف، كل برنامج عملية، كل إعداد نص، كل خطأ رسالة وسجل. بهذا النموذج تستطيع تشخيص نظام لم تره من قبل، وهو تعريف المهندس الحقيقي.",
    ],
    explanationEn: [
      "When you say 'I use Linux' you usually mean a whole distribution: the Linux kernel Linus Torvalds started in 1991 and the community grew, GNU core tools above it (bash, coreutils), a package manager fetching and updating software, systemd managing boot and services, and perhaps a desktop. The kernel alone opens no editor; a distribution without a kernel drives no hardware. This split explains why commands match across distributions while install commands differ.",
      "Distributions are families: Debian and children Ubuntu and Linux Mint with apt and .deb packages and long LTS support; Red Hat's RHEL, Fedora, Rocky/Alma with dnf and .rpm and enterprise presence; Arch rolling-release for those wanting newest and accepting maintenance; Alpine tiny, ruling containers. A production server wants stability and long security updates, a developer workstation reasonable freshness, a container smallness—no distribution is 'best' absolutely.",
      "Why are servers Linux? Open source with no per-CPU license, runs on every architecture from Raspberry Pi to supercomputers, fully automatable from the command line, and transparent: every setting a text file, every service's log open. Cloud, containers, Kubernetes, and Android are built on it, so mastering it is not a side skill but the language of modern infrastructure—which is why it sits right before cybersecurity.",
      "How we work in this course: every lesson real commands you run, config files you read, logs you interpret. Do not memorize command lists; build a model: everything is a file, every program a process, every setting text, every error a message and a log. With that model you can diagnose a system you have never seen—the definition of a real engineer.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Linux؟",
            "en": "From zero, no background 1: what is Linux?"
          },
          "paragraphs": {
            "ar": [
              "نظام تشغيل حر يشغّل أغلب خوادم العالم، وتتحكم فيه بأوامر نصية قوية من الطرفية.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Linux خطوة بخطوة",
            "en": "From zero 2: set up Linux tools step by step"
          },
          "paragraphs": {
            "ar": [
              "جرّب دون تثبيت عبر WSL على ويندوز أو آلة افتراضية، أو ثبّته بجانب نظامك. لا تحذف نظامك الحالي للتعلم.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Linux",
            "en": "From zero 3: your first practical success in Linux"
          },
          "paragraphs": {
            "ar": [
              "افتح الطرفية واكتب echo \"Hello, World!\" ثم pwd وls؛ نفّذت أول أوامرك ورأيت موقعك وملفاتك.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: الطرفية والملفات ثم الأذونات والمستخدمون ثم النصوص والعمليات ومعالجة الأخطاء ثم إدارة الخوادم المتقدمة. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "طبقات النظام من العتاد إلى تطبيقك",
          en: "System layers from hardware to your app",
        },
        paragraphs: {
          ar: [
            "النواة تدير المعالج والذاكرة والأقراص والشبكة وتقدمها للبرامج عبر استدعاءات نظام (System Calls). فوقها مكتبات وأدوات، وفوقها systemd أول عملية (PID 1) تشغّل الخدمات، وفوقها صدفتك وتطبيقاتك. عطل في طبقة لا يصلحه عبث بطبقة أخرى: تعريف عتاد مفقود مشكلة نواة، وخدمة لا تبدأ مشكلة systemd أو إعدادها، وأمر غير موجود مشكلة حزمة أو PATH.",
            "اقرأ هوية أي نظام بأربعة أسئلة: ما التوزيعة؟ ما النواة؟ ما المعمارية؟ منذ متى يعمل؟ الأوامر التالية تجيب على أي لينكس تقريبًا، وهي أول ما تفعله عند استلام خادم غريب.",
          ],
          en: [
            "The kernel manages CPU, memory, disks, and network, offering them to programs via system calls. Above it libraries and tools, above them systemd as PID 1 starting services, above that your shell and apps. A fault in one layer is not fixed by tinkering in another: a missing hardware driver is a kernel issue, a service not starting is systemd or its config, a missing command is a package or PATH issue.",
            "Read any system's identity with four questions: which distribution, which kernel, which architecture, how long running? The commands below answer on almost any Linux, and are the first thing you do receiving an unfamiliar server.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# من أنا؟ يعمل على كل Linux تقريبًا\ncat /etc/os-release     # اسم توزيعة ونسختها\nuname -srm              # اسم نواة وإصدارها ومعمارية\nuptime                  # منذ متى يعمل + متوسط حمل\nhostnamectl             # hostname, OS, kernel (systemd systems)",
          explanation: {
            ar: "أربعة أوامر ترسم هوية النظام قبل أي تشخيص.",
            en: "Four commands draw the system's identity before any diagnosis.",
          },
          expectedOutput:
            'PRETTY_NAME="Ubuntu 24.04.5 LTS"\nLinux 7.0.0-58-generic x86_64',
        },
        table: {
          title: {
            ar: "قرار: أي عائلة لأي مهمة؟",
            en: "Decision: which family for which job?",
          },
          headers: {
            ar: ["المهمة", "العائلة المناسبة", "السبب"],
            en: ["Job", "Fitting family", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خادم إنتاج لسنوات",
                "Ubuntu LTS / Debian / RHEL",
                "دعم أمني طويل واستقرار",
              ],
              cellsEn: [
                "Production server for years",
                "Ubuntu LTS / Debian / RHEL",
                "Long security support, stability",
              ],
            },
            {
              cellsAr: [
                "محطة مطور وتعلم",
                "Ubuntu / Fedora",
                "وثائق وحزم حديثة",
              ],
              cellsEn: [
                "Developer/learning workstation",
                "Ubuntu / Fedora",
                "Docs and current packages",
              ],
            },
            {
              cellsAr: [
                "حاوية صغيرة",
                "Alpine / Debian slim",
                "حجم صغير وسطح هجوم أقل",
              ],
              cellsEn: [
                "Small container",
                "Alpine / Debian slim",
                "Small size, less attack surface",
              ],
            },
            {
              cellsAr: [
                "مختبر أمن",
                "Kali (مختبر فقط)",
                "أدوات جاهزة، لا إنتاج",
              ],
              cellsEn: [
                "Security lab",
                "Kali (lab only)",
                "Ready tools, not production",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: GNU/Linux أم Linux؟",
            en: "Note: GNU/Linux or Linux?",
          },
          body: {
            ar: "النواة لينكس والأدوات الأساسية كثير منها GNU؛ الاسم الدقيق للنظام الكامل محل نقاش تاريخي، والمهندس يعرف الطبقتين ولا يتشاجر على التسمية.",
            en: "The kernel is Linux and many core tools are GNU; the full system's exact name is a historical debate—the engineer knows both layers and does not fight over naming.",
          },
        },
      },
      {
        title: {
          ar: "اختيار التوزيعة بمعايير لا بالعاطفة",
          en: "Choosing a distribution by criteria, not emotion",
        },
        paragraphs: {
          ar: [
            "اسأل أربعة أسئلة: ما مدة الدعم الأمني؟ هل فريقي يعرف عائلتها؟ هل البرمجيات التي أحتاجها متوفرة ومحدثة؟ ما حجم مجتمعها ووثائقها؟ خادم إنتاج يعيش سنوات يحتاج LTS ودعمًا طويلًا؛ محطة تعلم تحتاج وثائق عربية وإنجليزية ضخمة كأوبونتو؛ مختبر أمن قد يحتاج Kali بأدواته الجاهزة لكنه ليس خادم إنتاج.",
            "في هذا الكورس الأمثلة على Ubuntu/Debian بـapt مع مقابلات dnf حيث تختلف، لأن المفاهيم واحدة: حزم ومستودعات وتوقيعات وتحديثات. من فهم النموذج انتقل بين العائلات في يوم.",
          ],
          en: [
            "Ask four questions: how long is security support? Does my team know its family? Is the software I need available and current? How large are its community and docs? A production server living years needs LTS and long support; a learning workstation needs Ubuntu's huge documentation; a security lab may need Kali's ready tools but it is not a production server.",
            "Course examples use Ubuntu/Debian with apt plus dnf equivalents where they differ, because concepts are one: packages, repositories, signatures, updates. Whoever understands the model switches families in a day.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# أي عائلة أنا عليها؟ افحص مدير حزم\ncommand -v apt dnf pacman apk\n# Debian/Ubuntu -> apt | RHEL/Fedora -> dnf\n# Arch -> pacman | Alpine -> apk\nlsb_release -a 2>/dev/null || cat /etc/os-release",
          explanation: {
            ar: "مدير الحزم بصمة العائلة الأسرع.",
            en: "The package manager is the family's fastest fingerprint.",
          },
          expectedOutput: "/usr/bin/apt",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بـUbuntu LTS أو Debian",
            en: "Tip: start with Ubuntu LTS or Debian",
          },
          body: {
            ar: "للمتعلم العربي: وثائق ضخمة وحزم حديثة ودعم طويل؛ وانتقل لاحقًا بوعي لا بتشتت بين التوزيعات كل أسبوع.",
            en: "For the Arabic learner: huge docs, current packages, long support; switch later deliberately, not by distro-hopping weekly.",
          },
        },
      },
      {
        title: {
          ar: "سطر الأوامر ليس عقوبة بل واجهة الأتمتة",
          en: "The command line is not punishment but the automation interface",
        },
        paragraphs: {
          ar: [
            "الواجهة الرسومية ممتازة لجهاز واحد ومرة واحدة؛ سطر الأوامر يتفوق حين يتكرر العمل أو يبعد الخادم أو تحتاج سجلًا بما فعلت. كل نقرة لا تُسجل ولا تُعاد على مئة خادم؛ وكل أمر يُحفظ في سكربت ويُراجع في Git ويُعاد حرفيًا. لهذا يدير المهندسون آلاف الخوادم بلا شاشات أصلًا.",
            "الصدفة Bash هي مترجمك: تقرأ الأمر، توسع المتغيرات والنجوم، تشغّل البرنامج، وتربط مخرجاته بغيره عبر الأنابيب. إتقانها هو قلب هذا الكورس من الدرس الثالث إلى مشروع الخادم الختامي.",
          ],
          en: [
            "A GUI is great for one machine once; the command line wins when work repeats, the server is remote, or you need a record of what you did. Clicks are not logged or replayed on a hundred servers; commands are saved in scripts, reviewed in Git, replayed verbatim. That is how engineers run thousands of headless servers.",
            "The Bash shell is your interpreter: reads the command, expands variables and globs, runs the program, pipes its output to the next. Mastering it is this course's heart from lesson three to the capstone server project.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# صدفتك وأين تعيش أوامر\necho "$SHELL"            # صدفة دخولك، عادة /bin/bash\nbash --version | head -1\ntype ls cd echo          # مدمج أم مستعار أم برنامج خارجي؟\nwhich python3 git curl   # where do programs live on disk?',
          explanation: {
            ar: "type يفرّق بين أمر داخلي في الصدفة وبرنامج خارجي على القرص.",
            en: "type distinguishes a shell builtin from an external program on disk.",
          },
          expectedOutput:
            "/bin/bash\nGNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنسخ أوامر لا تفهمها بصلاحية root",
            en: "Warning: never paste commands you do not understand as root",
          },
          body: {
            ar: "سطر واحد من الإنترنت قد يحذف نظامك أو يفتح بابًا خلفيًا؛ اقرأ كل أمر وافهم كل علم (Flag) قبل Enter، خاصة مع sudo.",
            en: "One line from the internet can delete your system or open a backdoor; read every command and understand every flag before Enter, especially with sudo.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التنقل بين التوزيعات بدل تعلم الأساسيات",
          en: "Mistake: distro-hopping instead of learning fundamentals",
        },
        body: {
          ar: "الأوامر والملفات والصلاحيات واحدة تقريبًا؛ أسبوعان على توزيعة واحدة بعمق خير من ست توزيعات بسطحية.",
          en: "Commands, files, and permissions are nearly identical; two deep weeks on one distribution beat six shallow ones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار سطح المكتب هو النظام",
          en: "Mistake: treating the desktop as the system",
        },
        body: {
          ar: "GNOME أو KDE طبقة اختيارية؛ الخوادم بلا سطح مكتب أصلًا وتعمل بكامل قوتها.",
          en: "GNOME or KDE is an optional layer; servers have no desktop at all and run at full power.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تثبيت نظام من مصدر غير رسمي",
          en: "Mistake: installing from an unofficial source",
        },
        body: {
          ar: "حمّل صور ISO من الموقع الرسمي وتحقق من بصمة SHA256؛ صورة معدّلة قد تحمل بابًا خلفيًا من أول إقلاع.",
          en: "Download ISO images from the official site and verify the SHA256 checksum; a tampered image can carry a backdoor from first boot.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة هوية نظامك",
          en: "Exercise: your system's identity card",
        },
        prompt: {
          ar: "اجمع التوزيعة وإصدار النواة والمعمارية ومدة التشغيل والصدفة الافتراضية في خمسة أوامر، واكتب سطرًا يصف نظامك كمهندس يستلم خادمًا.",
          en: "Collect distribution, kernel version, architecture, uptime, and default shell in five commands, and write one line describing your system like an engineer receiving a server.",
        },
        requirements: {
          ar: [
            "أوامر حقيقية من جهازك لا من الدرس.",
            "تحديد عائلة التوزيعة ومدير حزمها.",
          ],
          en: [
            "Real commands from your machine, not the lesson.",
            "Identify the distribution family and its package manager.",
          ],
        },
        hint: {
          ar: "cat /etc/os-release وuname وuptime وecho $SHELL.",
          en: "cat /etc/os-release, uname, uptime, echo $SHELL.",
        },
        solution: {
          language: "bash",
          code: "grep -E '^(PRETTY_NAME|VERSION_ID)=' /etc/os-release\nuname -srm\nuptime -p\necho \"shell=$SHELL\"\ncommand -v apt dnf pacman apk",
          explanation: {
            ar: "خمسة أوامر تجيب: من أنت، بأي نواة، منذ متى، وبأي أدوات أديرك.",
            en: "Five commands answer: who are you, which kernel, since when, and with what tools do I manage you.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار توزيعة موثق",
          en: "Exercise: documented distribution decision",
        },
        prompt: {
          ar: "شركة صغيرة تريد خادم ويب يعيش 4 سنوات وفريقها يعرف Ubuntu. اختر التوزيعة والإصدار وبرر بثلاثة معايير، واذكر ما ترفضه ولماذا.",
          en: "A small company wants a web server living 4 years; its team knows Ubuntu. Choose distribution and release, justify with three criteria, and state what you reject and why.",
        },
        requirements: {
          ar: [
            "معايير: دعم، معرفة فريق، توفر حزم.",
            "رفض مبرر لبديل واحد على الأقل.",
          ],
          en: [
            "Criteria: support, team knowledge, package availability.",
            "Justified rejection of at least one alternative.",
          ],
        },
        hint: {
          ar: "LTS تعني دعمًا طويلًا؛ المتدحرج عكس الاستقرار.",
          en: "LTS means long-term support; rolling is stability's opposite.",
        },
        solution: {
          language: "bash",
          code: "# سجل قرار (اكتبه، لا تفكر به فقط)\ncat > decision.txt <<'EOF'\nChoice: Ubuntu Server LTS (current)\nWhy: 5+ years security updates; team knows apt;\n     nginx/PostgreSQL packages current and documented.\nRejected: Arch (rolling, maintenance burden on prod),\n          Kali (lab tooling, not a server base).\nEOF\ncat decision.txt",
          explanation: {
            ar: "قرار مكتوب بمعايير ورفض مبرر هو عمل مهندس؛ «أحبها» ليست مبررًا.",
            en: "A written decision with criteria and justified rejection is engineering; 'I like it' is not a justification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لينكس نواة، والتوزيعة نظام كامل حولها: أدوات وحزم وخدمات وربما سطح مكتب.",
      "العائلات تختلف بمدير الحزم ودورة الدعم، وتتفق في الأوامر والملفات والصلاحيات.",
      "الخادم يريد LTS واستقرارًا، والمحطة حداثة معقولة، والحاوية صغرًا.",
      "كل شيء ملف، كل برنامج عملية، كل إعداد نص، كل خطأ سجل — نموذج الكورس كله.",
      "سطر الأوامر واجهة الأتمتة والتكرار والسجل، لا عقوبة للمبتدئين.",
    ],
    takeawaysEn: [
      "Linux is a kernel; a distribution is the full system around it: tools, packages, services, maybe a desktop.",
      "Families differ by package manager and support cycle, agree on commands, files, permissions.",
      "Servers want LTS stability, workstations reasonable freshness, containers smallness.",
      "Everything is a file, every program a process, every setting text, every error a log—the whole course's model.",
      "The command line is the interface of automation, repetition, and record, not a beginner punishment.",
    ],
    glossary: [
      {
        term: "Kernel",
        definition: {
          ar: "نواة النظام: تدير العتاد والعمليات والذاكرة.",
          en: "System core managing hardware, processes, memory.",
        },
      },
      {
        term: "Distribution",
        definition: {
          ar: "توزيعة: نواة + أدوات + مدير حزم + إعدادات جاهزة.",
          en: "Kernel + tools + package manager + ready configuration.",
        },
      },
      {
        term: "Shell",
        definition: {
          ar: "صدفة: مترجم أوامرك، أشهرها Bash.",
          en: "Your command interpreter; Bash is the most common.",
        },
      },
      {
        term: "LTS",
        definition: {
          ar: "دعم طويل الأجل: تحديثات أمنية لسنوات.",
          en: "Long-term support: security updates for years.",
        },
      },
      {
        term: "Package manager",
        definition: {
          ar: "مدير حزم: يثبت البرامج ويحدثها من مستودعات موقعة.",
          en: "Installs and updates software from signed repositories.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض Linux: بطاقة هوية\ncat /etc/os-release | head -3\nuname -srm\nuptime\necho "shell=$SHELL"\ncommand -v apt dnf pacman apk',
    quiz: [
      {
        questionAr:
          "خادم إنتاج سيعيش 4 سنوات وفريقك يعرف apt. الاختيار المهني؟",
        questionEn:
          "A production server will live 4 years and your team knows apt. Professional choice?",
        optionsAr: [
          "Ubuntu Server LTS بدعم أمني طويل ومعرفة فريق قائمة",
          "Arch متدحرج لأنه الأحدث دائمًا",
          "Kali لأنه مليء بالأدوات",
          "أي توزيعة، لا فرق إطلاقًا",
        ],
        optionsEn: [
          "Ubuntu Server LTS with long security support and existing team knowledge",
          "Rolling Arch because it is always newest",
          "Kali because it is full of tools",
          "Any distribution, no difference at all",
        ],
        answer: 0,
        explanationAr:
          "العمر الطويل يحتاج LTS، ومعرفة الفريق بـapt تخفض المخاطر.",
        explanationEn: "Long life needs LTS; team apt knowledge lowers risk.",
      },
      {
        questionAr:
          "أمر غير موجود على خادم جديد رغم أنه يعمل على جهازك. أين تبحث أولًا؟",
        questionEn:
          "A command is missing on a new server though it works on your machine. Where first?",
        optionsAr: [
          "إعادة تثبيت النواة",
          "هل الحزمة مثبتة وهل مسارها في PATH",
          "تغيير سطح المكتب",
          "زيادة ذاكرة RAM",
        ],
        optionsEn: [
          "Reinstall the kernel",
          "Whether the package is installed and its path in PATH",
          "Change the desktop",
          "Add RAM",
        ],
        answer: 1,
        explanationAr: "الأمر برنامج على القرص؛ غيابه حزمة أو PATH لا نواة.",
        explanationEn:
          "A command is a program on disk; its absence is package or PATH, not kernel.",
      },
      {
        questionAr: "لماذا تهيمن توزيعات لينكس على الخوادم والسحابة؟",
        questionEn: "Why do Linux distributions dominate servers and cloud?",
        optionsAr: [
          "لأنها الأجمل رسوميًا",
          "لأنها لا تحتاج تحديثات أبدًا",
          "مفتوحة وقابلة للأتمتة الكاملة وشفافة الإعدادات والسجلات",
          "لأنها تعمل بلا شبكة فقط",
        ],
        optionsEn: [
          "Because they are prettiest graphically",
          "Because they never need updates",
          "Open, fully automatable, transparent settings and logs",
          "Because they only work offline",
        ],
        answer: 2,
        explanationAr:
          "الأتمتة والشفافية وغياب ترخيص لكل معالج هي الأسباب المهنية.",
        explanationEn:
          "Automation, transparency, and no per-CPU license are the professional reasons.",
      },
      {
        questionAr: "خدمة لا تبدأ بعد تعديل ملف إعدادها. أي طبقة تفحص أولًا؟",
        questionEn:
          "A service will not start after editing its config. Which layer first?",
        optionsAr: [
          "تعريف كرت الشاشة",
          "سطح المكتب",
          "إصدار النواة وحده",
          "إعداد الخدمة وسجل systemd لها",
        ],
        optionsEn: [
          "Graphics driver",
          "The desktop",
          "Kernel version alone",
          "The service's config and its systemd log",
        ],
        answer: 3,
        explanationAr: "الخدمة وإعدادها وسجلها طبقة واحدة؛ ابدأ حيث تغير شيء.",
        explanationEn:
          "Service, config, and log are one layer; start where something changed.",
      },
    ],
  },
  {
    slug: "filesystem-hierarchy",
    titleAr: "نظام الملفات وشجرة FHS: أين يعيش كل شيء ولماذا",
    titleEn: "The filesystem and FHS tree: where everything lives and why",
    summaryAr:
      "في لينكس كل شيء ملف: أقراص وأجهزة وعمليات ومقابس شبكة تظهر ملفات في شجرة واحدة تبدأ من الجذر /. معيار FHS يحدد أين يعيش كل شيء: /etc للإعدادات، /var للبيانات المتغيرة والسجلات، /home للمستخدمين، /usr للبرامج، /proc و/sys نوافذ حية على النواة. من يعرف الشجرة يجد أي إعداد أو سجل أو برنامج على أي توزيعة دون بحث عشوائي.",
    summaryEn:
      "In Linux everything is a file: disks, devices, processes, and network sockets appear as files in one tree starting at root /. The FHS standard defines where everything lives: /etc for configuration, /var for changing data and logs, /home for users, /usr for programs, /proc and /sys live windows into the kernel. Whoever knows the tree finds any config, log, or program on any distribution without random searching.",
    duration: "85 دقيقة",
    source: "https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html",
    prerequisitesAr: [
      "الدرس السابق: طبقات النظام وعائلات التوزيعات.",
      "راحة مع فكرة المجلدات والملفات من أي نظام تشغيل.",
      "سنقرأ الشجرة فقط هنا؛ الكتابة والحذف في الدرس التالي.",
    ],
    prerequisitesEn: [
      "Previous lesson: system layers and distribution families.",
      "Comfort with folders and files from any OS.",
      "We only read the tree here; writing and deleting next lesson.",
    ],
    objectivesAr: [
      "رسم شجرة FHS وشرح دور كل مجلد رئيسي في الجذر.",
      "التمييز بين الإعدادات والبيانات المتغيرة والبرامج وبيانات المستخدم.",
      "شرح /proc و/sys و/dev كنوافذ على النواة والعتاد لا ملفات عادية.",
      "التمييز بين المسار المطلق والنسبي و. و.. و~.",
      "تحديد أين تبحث عن إعداد خدمة وسجلها وبياناتها على نظام غريب.",
    ],
    objectivesEn: [
      "Draw the FHS tree and explain each top-level directory's role.",
      "Distinguish configuration, variable data, programs, and user data.",
      "Explain /proc, /sys, /dev as windows into kernel and hardware, not ordinary files.",
      "Distinguish absolute vs relative paths, ., .., and ~.",
      "Locate a service's config, log, and data on an unfamiliar system.",
    ],
    explanationAr: [
      "لا توجد أحرف أقراص C: وD: في لينكس؛ شجرة واحدة جذرها /، والأقراص تُركّب (Mount) على مجلدات داخلها. قرص النظام على /، وقرص بيانات قد يُركّب على /data، وUSB على /media أو /mnt. المسار إذن عنوان منطقي لا يكشف وحده على أي قرص فيزيائي يعيش الملف — ولهذا تستطيع نقل /home لقرص آخر دون تغيير أي مسار يراه المستخدم.",
      "معيار FHS عقد اجتماعي بين التوزيعات: /etc إعدادات النظام نصوصًا، /var بيانات تتغير أثناء التشغيل كالسجلات وقواعد البيانات والبريد، /home بيوت المستخدمين، /root بيت المدير، /usr برامج ومكتبات التوزيعة، /opt برامج خارجية كبيرة، /tmp مؤقتات تُمسح، /boot ملفات الإقلاع والنواة. حين تبحث عن إعداد nginx تعرف فورًا: /etc/nginx، وسجله /var/log/nginx، وبيانات موقعه غالبًا /var/www.",
      "ثلاثة مجلدات ليست على قرص أصلًا: /proc و/sys نظاما ملفات افتراضيان تولّدهما النواة لحظيًا — اقرأ /proc/cpuinfo ترى المعالج، و/proc/meminfo الذاكرة، وكل عملية لها مجلد /proc/<pid>. و/dev فيه ملفات الأجهزة: /dev/sda قرص، و/dev/null ثقب أسود يبتلع المخرجات، و/dev/zero مصدر أصفار. «كل شيء ملف» ليست شعارًا بل واجهة موحدة تقرأ بها العتاد والعمليات بأدوات الملفات نفسها.",
      "المسارات: المطلق يبدأ بـ/ من الجذر ويعمل من أي مكان، والنسبي يبدأ من مجلدك الحالي. النقطة . تعني الحالي، و.. الأب، و~ بيتك. أخطاء المبتدئين الكبرى مسارات نسبية في سكربتات تعمل من مجلد آخر؛ القاعدة المهنية: في السكربتات والخدمات مسارات مطلقة دائمًا.",
    ],
    explanationEn: [
      "There are no C: and D: drive letters in Linux; one tree rooted at /, with disks mounted onto directories inside it. The system disk on /, a data disk perhaps on /data, USB on /media or /mnt. A path is thus a logical address not revealing which physical disk holds the file—which is why /home can move to another disk without changing any path users see.",
      "FHS is a social contract between distributions: /etc system configuration as text, /var data changing during operation like logs, databases, mail, /home user homes, /root the admin's home, /usr distribution programs and libraries, /opt large external software, /tmp cleared temporaries, /boot boot files and kernel. Seeking nginx config you know instantly: /etc/nginx, its log /var/log/nginx, site data usually /var/www.",
      "Three directories are not on disk at all: /proc and /sys are virtual filesystems the kernel generates live—read /proc/cpuinfo for the CPU, /proc/meminfo for memory, every process has /proc/<pid>. /dev holds device files: /dev/sda a disk, /dev/null a black hole swallowing output, /dev/zero a source of zeros. 'Everything is a file' is not a slogan but a unified interface to read hardware and processes with file tools.",
      "Paths: absolute starts with / from root and works anywhere; relative starts from your current directory. Dot . means current, .. parent, ~ your home. Beginners' big errors are relative paths in scripts run from another directory; the professional rule: in scripts and services, always absolute paths.",
    ],
    sections: [
      {
        title: {
          ar: "جولة في الجذر بأعين مهندس",
          en: "A root tour with engineer's eyes",
        },
        paragraphs: {
          ar: [
            "افتح الجذر واقرأه كخريطة مسؤوليات لا كقائمة مجلدات: أين الإعداد؟ أين السجل؟ أين بيانات المستخدم؟ أين البرنامج؟ كل سؤال تشخيصي لاحقًا يبدأ من هذه الخريطة. لاحظ الروابط الرمزية الحديثة: /bin و/lib غالبًا روابط إلى /usr/bin و/usr/lib في التوزيعات الحديثة (UsrMerge).",
            "قاعدة عملية: لا تضع ملفاتك في /etc أو /usr؛ بيتك /home/<user> للعمل، و/opt أو /srv لخدماتك الخاصة، و/var/lib لبيانات خدمة. احترام الشجرة يجعل النسخ الاحتياطي والتحديث والترحيل ممكنة.",
          ],
          en: [
            "Open root and read it as a responsibility map, not a folder list: where is config, log, user data, program? Every later diagnostic question starts from this map. Note modern symlinks: /bin and /lib are often links to /usr/bin and /usr/lib (UsrMerge).",
            "Practical rule: do not put your files in /etc or /usr; your home /home/<user> for work, /opt or /srv for your own services, /var/lib for service data. Respecting the tree makes backup, update, and migration possible.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ارسم شجرة: مستوى أعلى بأدوار\nls -la /\nls /etc | head        # ملفات إعدادات\nls /var/log | head    # سجلات تعيش هنا\nls -ld /home/* /root /tmp /opt 2>/dev/null",
          explanation: {
            ar: "ls الجذر خريطة؛ كل مجلد مسؤولية مختلفة.",
            en: "Listing root is a map; each directory a different responsibility.",
          },
          expectedOutput:
            "drwxr-xr-x  etc\ndrwxr-xr-x  home\ndrwxr-xr-x  usr\ndrwxr-xr-x  var",
        },
        table: {
          title: {
            ar: "قرار: أين أبحث عن ماذا؟",
            en: "Decision: where do I look for what?",
          },
          headers: {
            ar: ["تبحث عن", "المكان", "مثال"],
            en: ["Looking for", "Place", "Example"],
          },
          rows: [
            {
              cellsAr: ["إعداد خدمة", "/etc", "/etc/nginx/nginx.conf"],
              cellsEn: ["Service config", "/etc", "/etc/nginx/nginx.conf"],
            },
            {
              cellsAr: ["سجل خدمة", "/var/log", "/var/log/nginx/error.log"],
              cellsEn: ["Service log", "/var/log", "/var/log/nginx/error.log"],
            },
            {
              cellsAr: ["بيانات مستخدم", "/home/<user>", "/home/sara/project"],
              cellsEn: ["User data", "/home/<user>", "/home/sara/project"],
            },
            {
              cellsAr: ["برنامج مثبت", "/usr/bin", "/usr/bin/python3"],
              cellsEn: ["Installed program", "/usr/bin", "/usr/bin/python3"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: /usr ليست اختصار user",
            en: "Note: /usr is not short for user",
          },
          body: {
            ar: "تاريخيًا Unix System Resources؛ برامج التوزيعة ومكتباتها، وبيانات المستخدم في /home.",
            en: "Historically Unix System Resources; distribution programs and libraries, user data in /home.",
          },
        },
      },
      {
        title: {
          ar: "النوافذ الحية: /proc و/sys و/dev",
          en: "Live windows: /proc, /sys, /dev",
        },
        paragraphs: {
          ar: [
            "حين تقرأ /proc/meminfo فأنت لا تقرأ ملفًا مخزنًا بل تسأل النواة لحظيًا؛ الحجم الظاهر صفر والمحتوى يتولد عند القراءة. كذلك /proc/<pid>/cmdline يعرض أمر أي عملية، و/sys يعرض العتاد وبرامج تشغيله بملفات صغيرة لكل خاصية. أدوات مثل ps وtop وfree في الحقيقة تقرأ /proc وتعرضه بشكل أجمل.",
            "/dev/null صديقك في السكربتات: وجّه إليه مخرجات لا تريدها. و/dev/urandom مصدر عشوائية. لكن الكتابة المباشرة على /dev/sda تعني الكتابة على القرص الخام وتدمير نظام الملفات — أجهزة الكتل لا تُلمس إلا بأدوات تعرف ما تفعل.",
          ],
          en: [
            "Reading /proc/meminfo you read no stored file; you ask the kernel live—apparent size zero, content generated on read. Likewise /proc/<pid>/cmdline shows any process's command, /sys exposes hardware and drivers as small files per property. Tools like ps, top, free actually read /proc and display it prettier.",
            "/dev/null is your scripting friend: redirect unwanted output there. /dev/urandom is a randomness source. But writing directly to /dev/sda means writing the raw disk and destroying the filesystem—block devices are touched only by tools that know what they do.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# اسأل نواة مباشرة\ngrep -m1 'model name' /proc/cpuinfo\ngrep -E 'MemTotal|MemAvailable' /proc/meminfo\ncat /proc/loadavg        # متوسطات حمل 1/5/15 دقيقة\nls -l /dev/null /dev/zero\n echo noise > /dev/null && echo swallowed-ok",
          explanation: {
            ar: "free وtop يقرآن هذه الملفات نفسها.",
            en: "free and top read these same files.",
          },
          expectedOutput: "MemTotal:        7997 MB (example)\nswallowed-ok",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: /dev أجهزة حقيقية لا مجلد عادي",
            en: "Warning: /dev is real devices, not an ordinary folder",
          },
          body: {
            ar: "أمر dd واحد على القرص الخطأ يمحو نظامًا كاملًا؛ تحقق من اسم الجهاز مرتين قبل أي كتابة على /dev.",
            en: "One dd to the wrong disk erases a whole system; verify the device name twice before any write to /dev.",
          },
        },
      },
      {
        title: {
          ar: "المسارات المطلقة والنسبية في العمل الحقيقي",
          en: "Absolute and relative paths in real work",
        },
        paragraphs: {
          ar: [
            "أنت دائمًا «في» مجلد حالي تطبعه pwd، والمسار النسبي يُفسر منه. السكربت الذي يعمل من بيتك ويفشل من cron غالبًا ضحية مسار نسبي: cron يبدأ من البيت لا من مجلد السكربت. الحل المهني مسارات مطلقة أو cd صريح في أول السكربت مع فحص نجاحه.",
            "الروابط الرمزية (Symlinks) ملفات تشير لغيرها: ls -l يظهر السهم والهدف. فهمها يفسر لماذا /bin رابط، ولماذا تعديل ملف عبر رابط يعدّل الأصل، ولماذا نسخ رابط قد ينسخ الرابط لا المحتوى حسب الأداة.",
          ],
          en: [
            "You are always 'in' a current directory printed by pwd; relative paths resolve from it. A script working from home but failing in cron is usually a relative-path victim: cron starts from home, not the script's folder. Professional fix: absolute paths or an explicit cd at the script's start with success checked.",
            "Symlinks are files pointing to others: ls -l shows arrow and target. Understanding them explains why /bin is a link, why editing through a link edits the original, and why copying a link may copy the link not content depending on tool.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مسارات عمليًا\npwd; whoami; echo ~\nls -ld . .. ~ /etc\nreadlink -f /bin      # أين يشير رابط حقًا؟\nrealpath ~/..         # canonical absolute path",
          explanation: {
            ar: "realpath يحسم أي مسار ملتبس إلى مطلق نظيف.",
            en: "realpath resolves any confusing path to a clean absolute one.",
          },
          expectedOutput: "/home/you\n/usr/bin",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مسارات مطلقة في السكربتات دائمًا",
            en: "Tip: absolute paths in scripts, always",
          },
          body: {
            ar: "السكربت لا يعرف من أين شغّلته؛ المطلق يعمل من cron وsystemd وأي مجلد.",
            en: "A script does not know where you launched it from; absolute works from cron, systemd, any folder.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وضع ملفات العمل في /root أو /etc",
          en: "Mistake: putting work files in /root or /etc",
        },
        body: {
          ar: "تختلط بملفات النظام وتضيع عند الترحيل وتحتاج صلاحيات؛ بيتك مكان عملك.",
          en: "They mix with system files, get lost in migration, need privileges; home is your workplace.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار /tmp تخزينًا دائمًا",
          en: "Mistake: treating /tmp as permanent storage",
        },
        body: {
          ar: "يُمسح عند الإقلاع أو دوريًا؛ ملف مهم في /tmp ملف ضائع مؤجلًا.",
          en: "Cleared at boot or periodically; an important file in /tmp is a delayed lost file.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: جعل /var/www قابلًا للكتابة من الجميع",
          en: "Mistake: making /var/www world-writable",
        },
        body: {
          ar: "صلاحية 777 على بيانات ويب دعوة لرفع أبواب خلفية؛ الملكية والصلاحيات الدقيقة درس قادم.",
          en: "777 on web data invites backdoor uploads; precise ownership and permissions are a coming lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة خدمة غريبة",
          en: "Exercise: map an unfamiliar service",
        },
        prompt: {
          ar: "اختر خدمة مثبتة (ssh أو nginx أو cron) وحدد ملف إعدادها ومجلد سجلاتها وبياناتها وبرنامجها التنفيذي بأوامر حقيقية.",
          en: "Pick an installed service (ssh, nginx, or cron) and locate its config, log directory, data, and executable with real commands.",
        },
        requirements: {
          ar: ["أربعة مواقع موثقة بأوامر.", "تمييز إعداد عن سجل عن بيانات."],
          en: [
            "Four locations documented with commands.",
            "Distinguish config, log, data.",
          ],
        },
        hint: {
          ar: "which للبرنامج، وls في /etc و/var/log.",
          en: "which for the program, ls in /etc and /var/log.",
        },
        solution: {
          language: "bash",
          code: "which sshd cron nginx 2>/dev/null\nls -ld /etc/ssh /var/log 2>/dev/null\nls /etc/ssh/ 2>/dev/null | head\nls -l /var/log | head",
          explanation: {
            ar: "FHS يجعلك تجد مكونات خدمة لم ترها من قبل في دقائق.",
            en: "FHS lets you find an unseen service's parts in minutes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اسأل النواة مباشرة",
          en: "Exercise: ask the kernel directly",
        },
        prompt: {
          ar: "من /proc فقط: اسم المعالج، الذاكرة الكلية والمتاحة، متوسط الحمل، وأمر عمليتك الحالية.",
          en: "From /proc only: CPU model, total and available memory, load average, and your current process's command.",
        },
        requirements: {
          ar: ["لا استخدام لـtop أو free.", "قراءة ملفات افتراضية وتفسيرها."],
          en: ["No top or free.", "Read and interpret virtual files."],
        },
        hint: {
          ar: "cpuinfo وmeminfo وloadavg و$$ رقم عمليتك.",
          en: "cpuinfo, meminfo, loadavg, $$ is your process number.",
        },
        solution: {
          language: "bash",
          code: "grep -m1 'model name' /proc/cpuinfo\ngrep -E 'MemTotal|MemAvailable' /proc/meminfo\ncat /proc/loadavg\ntr '\\0' ' ' < /proc/$$/cmdline; echo",
          explanation: {
            ar: "أدوات المراقبة واجهات جميلة فوق هذه الملفات نفسها.",
            en: "Monitoring tools are pretty interfaces over these same files.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شجرة واحدة من / والأقراص تُركّب على مجلدات داخلها.",
      "FHS عقد: /etc إعداد، /var متغير وسجلات، /home مستخدمون، /usr برامج.",
      "/proc و/sys نوافذ حية على النواة، و/dev ملفات أجهزة حقيقية.",
      "كل شيء ملف واجهة موحدة للعتاد والعمليات والبيانات.",
      "في السكربتات والخدمات: مسارات مطلقة دائمًا.",
    ],
    takeawaysEn: [
      "One tree from / with disks mounted on directories inside it.",
      "FHS contract: /etc config, /var variable and logs, /home users, /usr programs.",
      "/proc and /sys are live kernel windows; /dev holds real device files.",
      "Everything-is-a-file is a unified interface to hardware, processes, data.",
      "In scripts and services: absolute paths always.",
    ],
    glossary: [
      {
        term: "FHS",
        definition: {
          ar: "معيار ترتيب مجلدات لينكس المتفق عليه بين التوزيعات.",
          en: "Agreed Linux directory layout standard across distributions.",
        },
      },
      {
        term: "Mount",
        definition: {
          ar: "تركيب نظام ملفات قرص على مجلد في الشجرة.",
          en: "Attaching a disk's filesystem onto a tree directory.",
        },
      },
      {
        term: "Symlink",
        definition: {
          ar: "رابط رمزي: ملف يشير إلى ملف أو مجلد آخر.",
          en: "A file pointing to another file or directory.",
        },
      },
      {
        term: "Absolute path",
        definition: {
          ar: "مسار يبدأ من الجذر / ويعمل من أي مكان.",
          en: "Path starting at root /, works from anywhere.",
        },
      },
      {
        term: "/proc",
        definition: {
          ar: "نظام ملفات افتراضي يعرض النواة والعمليات لحظيًا.",
          en: "Virtual filesystem exposing kernel and processes live.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: خريطة شجرة\nls /\nls -ld /etc /var/log /home /usr/bin /tmp\ngrep -E 'MemTotal|MemAvailable' /proc/meminfo\nreadlink -f /bin",
    quiz: [
      {
        questionAr: "أين تبحث أولًا عن إعداد خدمة nginx وسجل أخطائها؟",
        questionEn: "Where first for nginx config and error log?",
        optionsAr: [
          "/home للإعداد و/tmp للسجل",
          "/etc/nginx للإعداد و/var/log/nginx للسجل",
          "/usr/bin لكليهما",
          "/proc/nginx لكليهما",
        ],
        optionsEn: [
          "/home for config, /tmp for log",
          "/etc/nginx for config, /var/log/nginx for log",
          "/usr/bin for both",
          "/proc/nginx for both",
        ],
        answer: 1,
        explanationAr: "FHS: إعداد في /etc وسجلات متغيرة في /var/log.",
        explanationEn: "FHS: config in /etc, variable logs in /var/log.",
      },
      {
        questionAr:
          "سكربت يعمل يدويًا ويفشل في cron لأنه لا يجد ملف بياناته. السبب الأرجح؟",
        questionEn:
          "A script works manually, fails in cron, cannot find its data file. Likeliest cause?",
        optionsAr: [
          "النواة ترفض cron",
          "الملف في /proc",
          "مسار نسبي يُفسر من مجلد بداية مختلف في cron",
          "الصدفة مختلفة اللون",
        ],
        optionsEn: [
          "Kernel rejects cron",
          "File is in /proc",
          "Relative path resolved from cron's different starting directory",
          "Shell color differs",
        ],
        answer: 2,
        explanationAr: "cron يبدأ من البيت؛ المسار المطلق يحسم المشكلة.",
        explanationEn: "Cron starts from home; absolute path settles it.",
      },
      {
        questionAr:
          "قرأت /proc/meminfo فتغير الرقم بين قراءتين رغم أن لا أحد كتب الملف. لماذا؟",
        questionEn:
          "/proc/meminfo changed between reads though nobody wrote it. Why?",
        optionsAr: [
          "فيروس يعدّله",
          "القرص تالف",
          "مستخدم آخر يحرره",
          "ملف افتراضي تولّده النواة لحظيًا عند القراءة",
        ],
        optionsEn: [
          "A virus edits it",
          "Disk is corrupt",
          "Another user edits it",
          "Virtual file the kernel generates live on read",
        ],
        answer: 3,
        explanationAr: "/proc نافذة حية على حالة النواة لا تخزين على قرص.",
        explanationEn:
          "/proc is a live window on kernel state, not disk storage.",
      },
      {
        questionAr:
          "قرص بيانات جديد تريد ظهوره في الشجرة دون تغيير مسارات المستخدمين. الآلية؟",
        questionEn:
          "A new data disk should appear in the tree without changing user paths. Mechanism?",
        optionsAr: [
          "تركيبه Mount على مجلد مثل /data أو /home",
          "حرف قرص جديد D:",
          "نسخه إلى /etc",
          "إعادة تسمية النواة",
        ],
        optionsEn: [
          "Mount it on a directory like /data or /home",
          "A new drive letter D:",
          "Copy it to /etc",
          "Rename the kernel",
        ],
        answer: 0,
        explanationAr: "التركيب يصل القرص بمجلد؛ المسارات المنطقية ثابتة.",
        explanationEn:
          "Mounting attaches disk to directory; logical paths stay.",
      },
    ],
  },
  {
    slug: "essential-commands",
    titleAr: "الأوامر الأساسية: تنقل وملفات ومساعدة دون خوف",
    titleEn: "Essential commands: navigation, files, and help without fear",
    summaryAr:
      "عشرون أمرًا تصنع 90% من عملك اليومي: pwd وcd وls للتنقل، mkdir وtouch وcp وmv وrm للملفات، cat وless وhead وtail للقراءة، man و--help للمساعدة. لكن المهارة الحقيقية ليست الحفظ بل فهم بنية الأمر: اسم وأعلام ووسائط، والنجوم توسعها الصدفة، وكل أمر يطبع أو يصمت ويعيد رمز خروج. نبني هنا عضلة آمنة: اعرض قبل أن تحذف، وجرّب في مجلد تدريب.",
    summaryEn:
      "Twenty commands make 90% of daily work: pwd, cd, ls to navigate; mkdir, touch, cp, mv, rm for files; cat, less, head, tail to read; man and --help for help. Real skill is not memorizing but understanding command structure—name, flags, arguments—globs expanded by the shell, every command printing or silent with an exit code. We build a safe muscle: list before you delete, practice in a training folder.",
    duration: "85 دقيقة",
    source: "https://www.gnu.org/software/coreutils/manual/coreutils.html",
    prerequisitesAr: [
      "الدرس السابق: شجرة FHS والمسارات المطلقة والنسبية.",
      "طرفية مفتوحة ومجلد تدريب آمن سننشئه معًا.",
      "لا صلاحيات مدير مطلوبة في هذا الدرس.",
    ],
    prerequisitesEn: [
      "Previous lesson: FHS tree and absolute/relative paths.",
      "An open terminal and a safe practice folder we create together.",
      "No admin privileges needed in this lesson.",
    ],
    objectivesAr: [
      "تشريح أي أمر: اسم وأعلام قصيرة وطويلة ووسائط ورمز خروج.",
      "التنقل والاستعراض بـpwd وcd وls بأعلامها المهنية.",
      "إنشاء ونسخ ونقل وحذف ملفات ومجلدات بأمان ووعي بالنجوم.",
      "قراءة الملفات بـcat وless وhead وtail وwc وfile.",
      "استخدام man و--help وtype لتعلم أي أمر جديد ذاتيًا.",
    ],
    objectivesEn: [
      "Dissect any command: name, short/long flags, arguments, exit code.",
      "Navigate and list with pwd, cd, ls and their professional flags.",
      "Create, copy, move, delete files and directories safely, glob-aware.",
      "Read files with cat, less, head, tail, wc, file.",
      "Use man, --help, type to learn any new command yourself.",
    ],
    explanationAr: [
      "بنية الأمر: اسم البرنامج، ثم أعلام (Flags) تبدأ بشرطة تعدّل السلوك، ثم وسائط (Arguments) هي موضوع العمل. ls -la /etc تعني: اعرض /etc بصيغة طويلة شاملة المخفي. الأعلام القصيرة تُدمج -la، والطويلة --all أوضح في السكربتات. كل أمر ينتهي برمز خروج: صفر نجاح، وغير صفر فشل بأنواعه — echo $? يطبع رمز آخر أمر، وهو أساس منطق السكربتات لاحقًا.",
      "النجوم والأقواس لا يفهمها البرنامج بل توسّعها الصدفة قبل تشغيله: ls *.txt تتحول لقائمة ملفات مطابقة، وmkdir -p project/{src,docs,tests} يوسع الأقواس لثلاثة مجلدات. فهم التوسيع يفسر مفاجآت: rm *.log في مجلد خطأ يحذف ما طابق هناك، وملف يبدأ بشرطة يحتاج -- لفصل الأعلام عن الوسائط. اعرض بالنجمة نفسها قبل الحذف بها.",
      "القراءة مهارة: cat لملف قصير، less لطويل تتصفحه وتخرج بـq وتبحث بـ/، head وtail للبداية والنهاية، tail -f لمتابعة سجل حي، wc -l لعد الأسطر، file لمعرفة نوع ملف بلا امتداد موثوق. الامتدادات في لينكس اتفاق اجتماعي لا حقيقة؛ file يقرأ بصمة المحتوى نفسه.",
      "المساعدة الذاتية تصنع المهندس: man ls صفحات دليل كاملة بأقسام، وls --help ملخص سريع، وtype يخبرك هل الاسم أمر داخلي أم برنامج أم alias، وwhich مكانه. من يتقن man لا يحتاج حفظ أعلام نادرة؛ يعرف أين يجدها في ثوانٍ على أي خادم بلا إنترنت.",
    ],
    explanationEn: [
      "Command structure: program name, then flags starting with dash modifying behavior, then arguments as the work's subject. ls -la /etc means list /etc long format including hidden. Short flags combine -la; long --all is clearer in scripts. Every command ends with an exit code: zero success, non-zero failure kinds—echo $? prints the last code, foundation of scripting logic later.",
      "Globs and braces are expanded by the shell before the program runs: ls *.txt becomes matching files; mkdir -p project/{src,docs,tests} expands braces to three directories. Understanding expansion explains surprises: rm *.log in the wrong folder deletes matches there; a file starting with dash needs -- to separate flags from arguments. List with the same glob before deleting with it.",
      "Reading is a skill: cat for short files, less for long (q to quit, / to search), head and tail for start and end, tail -f to follow a live log, wc -l to count lines, file to know a file's type without trusting extensions. Extensions in Linux are social convention, not truth; file reads the content's own signature.",
      "Self-help makes the engineer: man ls full manual pages in sections, ls --help quick summary, type tells whether a name is builtin, program, or alias, which its location. Whoever masters man needs no memorizing rare flags; they find them in seconds on any offline server.",
    ],
    sections: [
      {
        title: {
          ar: "تنقل واستعراض باحتراف",
          en: "Navigate and list professionally",
        },
        paragraphs: {
          ar: [
            "ls -lah يعرض الطويل والمخفي والأحجام المقروءة؛ الأعمدة: صلاحيات، مالك، مجموعة، حجم، تاريخ، اسم. الملفات المخفية تبدأ بنقطة .bashrc و.config — ليست سرية بل إعدادات لا تزحم العرض. cd - يعود للمجلد السابق، وcd وحده للبيت، وcd .. للأب.",
            "رتّب وصفِّ: ls -lt الأحدث أولًا لتعرف ما تغير، وls -S الأكبر أولًا عند ضيق القرص. هذه الأعلام الصغيرة توفر دقائق كل يوم وتكشف الشذوذ بسرعة.",
          ],
          en: [
            "ls -lah shows long, hidden, human sizes; columns: permissions, owner, group, size, date, name. Hidden files start with dot .bashrc, .config—not secret, just settings not cluttering listing. cd - returns to previous directory, cd alone home, cd .. parent.",
            "Sort and filter: ls -lt newest first to see what changed, ls -S largest first when disk is tight. These small flags save minutes daily and expose anomalies fast.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# منطقة تدريب آمنة + تنقل\nmkdir -p ~/linux-lab/{src,docs,logs}\ncd ~/linux-lab && pwd\ntouch src/main.py docs/readme.md logs/app.log\nls -R .            # شجرة عودية\nls -lah src/       # long, hidden, human sizes",
          explanation: {
            ar: "مجلد تدريب واحد يجعل كل التجارب آمنة وقابلة للحذف.",
            en: "One practice folder makes every experiment safe and deletable.",
          },
          expectedOutput: "/home/you/linux-lab\n./src:\nmain.py",
        },
        table: {
          title: {
            ar: "قرار: أي أداة قراءة؟",
            en: "Decision: which reading tool?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال"],
            en: ["Need", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["ملف قصير كامل", "cat", "cat /etc/hostname"],
              cellsEn: ["Short whole file", "cat", "cat /etc/hostname"],
            },
            {
              cellsAr: ["ملف طويل وبحث", "less", "less /var/log/syslog"],
              cellsEn: ["Long file + search", "less", "less /var/log/syslog"],
            },
            {
              cellsAr: ["آخر أخطاء سجل", "tail -n 50", "tail -n 50 app.log"],
              cellsEn: [
                "Latest log errors",
                "tail -n 50",
                "tail -n 50 app.log",
              ],
            },
            {
              cellsAr: ["متابعة حية", "tail -f", "tail -f app.log"],
              cellsEn: ["Live follow", "tail -f", "tail -f app.log"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: Tab يكمل، والسهم لأعلى يسترجع",
            en: "Tip: Tab completes, up-arrow recalls",
          },
          body: {
            ar: "إكمال Tab يمنع أخطاء الإملاء في المسارات الطويلة؛ اضغطه مرتين لعرض الاحتمالات.",
            en: "Tab completion prevents spelling errors in long paths; press twice to list possibilities.",
          },
        },
      },
      {
        title: {
          ar: "إنشاء ونسخ ونقل وحذف بوعي",
          en: "Create, copy, move, delete with awareness",
        },
        paragraphs: {
          ar: [
            "cp ينسخ وmv ينقل أو يعيد تسمية وrm يحذف نهائيًا بلا سلة مهملات في الطرفية. -r للنسخ والحذف المتكرر للمجلدات، و-i للسؤال قبل الكتابة فوق أو الحذف، و-v لعرض ما حدث. mv داخل نظام الملفات نفسه فوري لأنه يغير الاسم فقط، وبين أقراص ينسخ ثم يحذف.",
            "القاعدة الذهبية: قبل rm بنجمة اعرض ls بالنجمة نفسها، وقبل rm -rf اقرأ المسار حرفًا حرفًا وتأكد أنك لست في /. لا توجد تراجع؛ النسخ الاحتياطي درس لاحق لكن الحذر يبدأ الآن.",
          ],
          en: [
            "cp copies, mv moves or renames, rm deletes permanently—no trash in terminal. -r for recursive directory copy/delete, -i to ask before overwrite/delete, -v to show what happened. mv within one filesystem is instant (rename only); across disks it copies then deletes.",
            "Golden rule: before rm with a glob, list with the same glob; before rm -rf read the path letter by letter and confirm you are not in /. There is no undo; backup is a later lesson but caution starts now.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# عمليات ملف، مروية بـ-v\ncd ~/linux-lab\ncp -v docs/readme.md docs/readme.bak\nmv -v logs/app.log logs/app-2026.log\nls logs/\n# معاينة قبل أي حذف glob:\nls docs/*.bak\nrm -v docs/*.bak",
          explanation: {
            ar: "-v يجعل كل عملية معلنة وقابلة للمراجعة.",
            en: "-v makes every operation announced and reviewable.",
          },
          expectedOutput:
            "'docs/readme.md' -> 'docs/readme.bak'\nremoved 'docs/readme.bak'",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: rm -rf لا يرحم ولا يتراجع",
            en: "Warning: rm -rf is merciless and irreversible",
          },
          body: {
            ar: "مسافة زائدة في rm -rf / home قد تعني حذف الجذر؛ لا تشغّله بمتغير فارغ أبدًا، وسنحصّن السكربتات لاحقًا.",
            en: "An extra space in rm -rf / home can mean deleting root; never run it with an empty variable—we harden scripts later.",
          },
        },
      },
      {
        title: { ar: "قراءة ومساعدة ذاتية", en: "Reading and self-help" },
        paragraphs: {
          ar: [
            "tail -n 50 يعرض آخر خمسين سطر سجل، وtail -f يتابعه حيًا حتى Ctrl+C. head للبداية، وwc -lwc أسطر وكلمات وبايتات، وfile يكشف النوع الحقيقي. less أفضل من cat للطويل لأنه لا يغرق الطرفية ويتيح البحث.",
            "man له أقسام: man 1 أوامر، man 5 صيغ ملفات إعداد، man 8 أدوات إدارة. داخل man ابحث بـ/ واخرج بـq. و--help أسرع للملخص. هذه المهارة وحدها تفصل من يعتمد على الذاكرة ممن يعتمد على النظام نفسه.",
          ],
          en: [
            "tail -n 50 shows a log's last fifty lines; tail -f follows live until Ctrl+C. head for beginnings, wc -lwc lines/words/bytes, file reveals true type. less beats cat for long files: no flooding, searchable.",
            "man has sections: man 1 commands, man 5 config file formats, man 8 admin tools. Inside man search with /, quit with q. --help is faster for summary. This skill alone separates memory-dependent from system-dependent engineers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# اقرأ كمهندس\nprintf 'start\\nwarn disk 80%%\\nerror db down\\nok\\n' > ~/linux-lab/logs/app.log\ntail -n 2 ~/linux-lab/logs/app.log\nwc -l ~/linux-lab/logs/app.log\nfile ~/linux-lab/logs/app.log\nls --help | head -5",
          explanation: {
            ar: "آخر سطرين وعدد الأسطر ونوع الملف في ثوانٍ.",
            en: "Last two lines, line count, file type in seconds.",
          },
          expectedOutput:
            "error db down\nok\n4 /home/you/linux-lab/logs/app.log",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Ctrl+C يوقف، Ctrl+Z يعلّق",
            en: "Note: Ctrl+C stops, Ctrl+Z suspends",
          },
          body: {
            ar: "أشهر مخرجين من برنامج عالق؛ الإشارات والوظائف درس العمليات القادم.",
            en: "The two famous exits from a stuck program; signals and jobs in the processes lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: rm بنجمة دون معاينة ls",
          en: "Mistake: glob rm without ls preview",
        },
        body: {
          ar: "الصدفة توسع النجمة في مجلدك الحالي؛ معاينة بنفس النمط تنقذك من حذف جماعي خاطئ.",
          en: "Shell expands the glob in your current folder; previewing the same pattern saves you from wrong mass deletion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: cat لملف ثنائي أو ضخم",
          en: "Mistake: cat on a binary or huge file",
        },
        body: {
          ar: "يغرق الطرفية برموز أو ملايين الأسطر؛ file أولًا وless أو tail للكبير.",
          en: "Floods terminal with symbols or millions of lines; file first, less or tail for big.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تشغيل سكربت منزّل دون قراءته",
          en: "Mistake: running a downloaded script unread",
        },
        body: {
          ar: "./install.sh قد يفعل أي شيء بصلاحياتك؛ اقرأه بـless أولًا دائمًا.",
          en: "./install.sh can do anything with your privileges; always read it with less first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيكل مشروع كامل بأوامر",
          en: "Exercise: full project skeleton by commands",
        },
        prompt: {
          ar: "أنشئ ~/linux-lab/project فيه src وtests وdocs وملف README وmain.py وtest_main.py، واعرض الشجرة وعدد ملفاتها.",
          en: "Create ~/linux-lab/project with src, tests, docs, README, main.py, test_main.py; show the tree and file count.",
        },
        requirements: {
          ar: ["استخدام توسع الأقواس {}.", "عرض متكرر وعدّ ملفات."],
          en: ["Use brace expansion {}.", "Recursive listing and file count."],
        },
        hint: {
          ar: "mkdir -p مع {src,tests,docs} وtouch وfind أو ls -R.",
          en: "mkdir -p with {src,tests,docs}, touch, find or ls -R.",
        },
        solution: {
          language: "bash",
          code: "mkdir -p ~/linux-lab/project/{src,tests,docs}\ntouch ~/linux-lab/project/README.md\ntouch ~/linux-lab/project/src/main.py\ntouch ~/linux-lab/project/tests/test_main.py\nls -R ~/linux-lab/project\nfind ~/linux-lab/project -type f | wc -l",
          explanation: {
            ar: "هيكل مشروع في أربعة أوامر؛ الأقواس تختصر وتوثق النية.",
            en: "Project skeleton in four commands; braces shorten and document intent.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تعلّم أمرًا من man وحده",
          en: "Exercise: learn a command from man alone",
        },
        prompt: {
          ar: "باستخدام man أو --help فقط، اكتشف علم ls لفرز الحجم وعلم cp للحفاظ على الصلاحيات والتواريخ، وطبّقهما.",
          en: "Using only man or --help, find ls's size-sort flag and cp's preserve-permissions-and-dates flag, and apply both.",
        },
        requirements: {
          ar: ["توثيق العلم الذي وجدته ومصدره.", "تطبيق فعلي لا مجرد قراءة."],
          en: [
            "Document the flag found and its source.",
            "Actual application, not just reading.",
          ],
        },
        hint: {
          ar: "ابحث داخل man بـ/size و/preserve.",
          en: "Search inside man with /size and /preserve.",
        },
        solution: {
          language: "bash",
          code: "ls --help | grep -i size\ncp --help | grep -i preserve\nls -lS ~/linux-lab/project/src/\ncp -a ~/linux-lab/project/README.md ~/linux-lab/project/docs/",
          explanation: {
            ar: "ls -S فرز الحجم وcp -a حفظ الصلاحيات والتواريخ — من الدليل لا الذاكرة.",
            en: "ls -S size sort and cp -a preserve—from the manual, not memory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمر اسم وأعلام ووسائط ورمز خروج؛ صفر نجاح.",
      "الصدفة توسع النجوم والأقواس قبل تشغيل البرنامج.",
      "اعرض بالنجمة قبل الحذف بها؛ rm لا سلة ولا تراجع.",
      "cat قصير، less طويل، tail للسجلات و-f للمتابعة الحية.",
      "man و--help وtype مساعدة ذاتية على أي خادم بلا إنترنت.",
    ],
    takeawaysEn: [
      "A command is name, flags, arguments, exit code; zero is success.",
      "The shell expands globs and braces before the program runs.",
      "List with a glob before deleting with it; rm has no trash or undo.",
      "cat short, less long, tail for logs, -f for live follow.",
      "man, --help, type: self-help on any offline server.",
    ],
    glossary: [
      {
        term: "Flag",
        definition: {
          ar: "علم يبدأ بشرطة يعدّل سلوك الأمر.",
          en: "Dash-prefixed option modifying command behavior.",
        },
      },
      {
        term: "Glob",
        definition: {
          ar: "نمط نجمة توسّعه الصدفة لأسماء ملفات مطابقة.",
          en: "Star pattern the shell expands to matching filenames.",
        },
      },
      {
        term: "Exit code",
        definition: {
          ar: "رمز خروج: صفر نجاح وغيره فشل.",
          en: "Zero success, non-zero failure.",
        },
      },
      {
        term: "Man page",
        definition: {
          ar: "صفحة دليل رسمية لأمر أو ملف إعداد.",
          en: "Official manual page for a command or config file.",
        },
      },
      {
        term: "Hidden file",
        definition: {
          ar: "ملف يبدأ بنقطة لا يظهر في ls العادي.",
          en: "Dot-prefixed file hidden from plain ls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض Linux: أوامر أساسية\nmkdir -p ~/linux-lab/{src,docs,logs}\ncd ~/linux-lab && pwd && ls -R .\necho "exit=$?"',
    quiz: [
      {
        questionAr: "تريد حذف كل .bak في مجلد. الخطوة المهنية الأولى؟",
        questionEn:
          "You want to delete all .bak in a folder. First professional step?",
        optionsAr: [
          "rm -rf / فورًا",
          "إعادة تشغيل الجهاز",
          "ls *.bak لمعاينة ما ستوسعه الصدفة بالضبط",
          "chmod 777 للمجلد",
        ],
        optionsEn: [
          "rm -rf / immediately",
          "Reboot the machine",
          "ls *.bak to preview exactly what the shell will expand",
          "chmod 777 the folder",
        ],
        answer: 2,
        explanationAr: "المعاينة بنفس النمط تكشف الحذف الخاطئ قبل وقوعه.",
        explanationEn:
          "Previewing the same pattern exposes wrong deletion before it happens.",
      },
      {
        questionAr: "أمر انتهى ورمز خروجه 0. ماذا يعني؟",
        questionEn: "A command finished with exit code 0. Meaning?",
        optionsAr: [
          "لم يعمل أصلًا",
          "حذف ملفات",
          "يحتاج إعادة تشغيل",
          "نجاح حسب اتفاق يونكس",
        ],
        optionsEn: [
          "It never ran",
          "It deleted files",
          "Needs a reboot",
          "Success by Unix convention",
        ],
        answer: 3,
        explanationAr: "صفر نجاح؛ غير الصفر أنواع فشل يوثقها man الأمر.",
        explanationEn:
          "Zero is success; non-zero are failure kinds the man page documents.",
      },
      {
        questionAr: "سجل حي تريد مراقبة أخطائه لحظة بلحظة أثناء تجربة. الأداة؟",
        questionEn:
          "A live log whose errors you watch in real time during a test. Tool?",
        optionsAr: [
          "tail -f على ملف السجل",
          "cat مرة واحدة",
          "wc -l",
          "file على السجل",
        ],
        optionsEn: [
          "tail -f on the log file",
          "cat once",
          "wc -l",
          "file on the log",
        ],
        answer: 0,
        explanationAr: "tail -f يتبع الإضافات حية حتى Ctrl+C.",
        explanationEn: "tail -f follows appends live until Ctrl+C.",
      },
      {
        questionAr: "ملف اسمه data بلا امتداد ولا تعرف نوعه. الحسم؟",
        questionEn:
          "A file named data, no extension, unknown type. Decisive tool?",
        optionsAr: [
          "الامتداد وحده يكفي دائمًا",
          "file data يقرأ بصمة المحتوى",
          "ls -la يكشف المحتوى",
          "فتحه بـcat مهما كان",
        ],
        optionsEn: [
          "Extension alone always suffices",
          "file data reads the content signature",
          "ls -la reveals content",
          "cat it whatever it is",
        ],
        answer: 1,
        explanationAr: "الامتدادات اتفاق؛ file يفحص المحتوى نفسه.",
        explanationEn:
          "Extensions are convention; file inspects content itself.",
      },
    ],
  },
  {
    slug: "text-processing-pipes",
    titleAr: "معالجة النصوص والأنابيب: grep وsed وawk وفلسفة يونكس",
    titleEn:
      "Text processing and pipes: grep, sed, awk, and the Unix philosophy",
    summaryAr:
      "فلسفة يونكس: برامج صغيرة تفعل شيئًا واحدًا بإتقان وتتعاون عبر نصوص وأنابيب. grep يبحث، sort يرتّب، uniq يعدّ، cut وawk يقطعان أعمدة، sed يحرّر تدفقًا، وكلها تتصل بـ| وتعيد توجيه > و>> و2>. بهذه الأدوات تحلّل سجلًا من مليون سطر في سطر واحد، وتحوّل فوضى نصية إلى إجابة — مهارة يومية للمهندس والمحلل الأمني معًا.",
    summaryEn:
      "Unix philosophy: small programs doing one thing well, cooperating through text and pipes. grep searches, sort orders, uniq counts, cut and awk slice columns, sed edits streams, all connected by | and redirection >, >>, 2>. With these you analyze a million-line log in one line and turn text chaos into an answer—a daily skill for engineer and security analyst alike.",
    duration: "85 دقيقة",
    source: "https://www.gnu.org/software/grep/manual/grep.html",
    prerequisitesAr: [
      "الدرس السابق: أوامر أساسية وقراءة ملفات.",
      "ملف سجل تجريبي سنولّده داخل الدرس.",
      "فكرة المدخل والمخرج القياسيين ستُبنى هنا.",
    ],
    prerequisitesEn: [
      "Previous lesson: essential commands and reading files.",
      "A practice log file generated inside the lesson.",
      "Standard input/output idea built here.",
    ],
    objectivesAr: [
      "شرح stdin وstdout وstderr وإعادة التوجيه > و>> و2> و2>&1.",
      "تركيب أنابيب متعددة المراحل لتحليل سجل حقيقي.",
      "البحث بـgrep بأعلامه: -i و-n و-r و-v و-c والتعبيرات النمطية الأساسية.",
      "استخراج أعمدة وحساب مجاميع بـcut وawk وsort وuniq -c.",
      "تحرير تدفق بـsed وفهم متى تستخدم كل أداة ومتى تتوقف.",
    ],
    objectivesEn: [
      "Explain stdin, stdout, stderr and redirection >, >>, 2>, 2>&1.",
      "Compose multi-stage pipes to analyze a real log.",
      "Search with grep flags -i, -n, -r, -v, -c and basic regex.",
      "Extract columns and compute sums with cut, awk, sort, uniq -c.",
      "Edit streams with sed and know when each tool fits and when to stop.",
    ],
    explanationAr: [
      "كل برنامج له ثلاث قنوات: مدخل قياسي stdin (0) يقرأ منه، ومخرج قياسي stdout (1) يطبع نتائجه، ومخرج أخطاء stderr (2) يطبع شكواه منفصلًا حتى لا تلوث النتائج. الأنبوب | يوصل stdout برنامج بـstdin التالي، و> يكتب لملف ماحيًا، و>> يلحق، و2> يوجّه الأخطاء، و2>&1 يدمجها مع المخرج. فهم القنوات يفسر لماذا يظهر خطأ على الشاشة رغم توجيه المخرج لملف.",
      "grep صياد الأسطر: grep -i error يتجاهل حالة الأحرف، -n يرقّم الأسطر، -r يبحث متكررًا في مجلد، -v يعكس (ما لا يطابق)، -c يعدّ فقط. والتعبيرات النمطية توسع الصيد: ^ بداية سطر، $ نهايته، . أي حرف، * تكرار، [0-9] رقم. بحث في كود مشروع كامل عن دالة أو في سجلات عن نمط هجوم يبدأ دائمًا بـgrep.",
      "sort وuniq ثنائي العدّ: sort يرتّب، وuniq يدمج المتجاورات المتماثلة فقط لذا يحتاج ترتيبًا قبله، وuniq -c يعدّ التكرار، وsort -nr يرتّب عدديًا تنازليًا. السطر الشهير: استخراج عمود، ترتيب، عدّ، ترتيب تنازلي، أخذ الأعلى — يجيب «ما أكثر عناوين IP طلبًا؟» أو «ما أكثر الأخطاء تكرارًا؟» في ثوانٍ.",
      "awk لغة أعمدة وحساب: يقسم كل سطر حقولًا بفاصل، $1 الأول و$NF الأخير، ويجمع ويتوسط ويصفّي بشروط. sed محرر تدفق: s/قديم/جديد/ استبدال، وd حذف أسطر مطابقة. حدود الأدوات: نص معقد متداخل كـJSON يحتاج jq، وبيانات ضخمة منظمة تحتاج قاعدة بيانات؛ الأنابيب للتحليل السريع والتحويلات الواضحة، لا لبناء أنظمة هشة.",
    ],
    explanationEn: [
      "Every program has three channels: stdin (0) it reads, stdout (1) it prints results, stderr (2) it prints complaints separately so results stay clean. Pipe | connects one program's stdout to the next's stdin; > writes truncating, >> appends, 2> redirects errors, 2>&1 merges them into output. Understanding channels explains why an error appears on screen despite output redirected to a file.",
      "grep is the line hunter: grep -i error ignores case, -n numbers lines, -r searches recursively, -v inverts (non-matching), -c counts only. Regex widens the hunt: ^ line start, $ end, . any char, * repetition, [0-9] digit. Searching a whole codebase for a function or logs for an attack pattern always starts with grep.",
      "sort and uniq are the counting pair: sort orders; uniq merges only adjacent duplicates so needs sorting first; uniq -c counts repeats; sort -nr sorts numerically descending. The famous line—extract column, sort, count, sort descending, take top—answers 'which IPs request most?' or 'which errors repeat most?' in seconds.",
      "awk is a column-and-arithmetic language: splits each line into fields by separator, $1 first and $NF last, sums, averages, filters by conditions. sed is a stream editor: s/old/new/ substitution, d deletes matching lines. Tool limits: nested JSON needs jq, large structured data needs a database; pipes are for quick analysis and clear transforms, not fragile systems.",
    ],
    sections: [
      {
        title: {
          ar: "قنوات وأنابيب وتوجيه عمليًا",
          en: "Channels, pipes, redirection in practice",
        },
        paragraphs: {
          ar: [
            "جرّب الفصل: أمر ينجح وأمر يفشل، وجّه المخرج لملف ولاحظ بقاء الخطأ على الشاشة، ثم وجّهه 2> لملف أخطاء. في السكربتات المهنية تفصل السجل عن الخطأ دائمًا لتقرأ كلًا على حدة.",
            "الأنبوب يبني خط إنتاج: كل مرحلة صغيرة قابلة للاختبار وحدها. ابنِ خطك مرحلة مرحلة واعرض الناتج الوسيط قبل إضافة التالية — هكذا يُصحح خط طويل دون تخمين.",
          ],
          en: [
            "Try the separation: a succeeding and a failing command, redirect output to a file and watch the error stay on screen, then redirect it 2> to an error file. Professional scripts always separate log from error to read each alone.",
            "A pipe builds a production line: each stage small and testable alone. Build your line stage by stage, viewing intermediate output before adding the next—that is how long lines are debugged without guessing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قنوات وإعادة توجيه\ncd ~/linux-lab\nprintf 'alpha\\nbeta\\nalpha beta\\n' > logs/app.log\ngrep -c alpha logs/app.log          # عدّ أسطر مطابقة\nls logs/ missing-dir > out.txt 2> err.txt; echo \"exit=$?\"\ncat out.txt; echo ---; cat err.txt",
          explanation: {
            ar: "المخرج والأخطاء ملفان منفصلان ورمز خروج غير صفر.",
            en: "Output and errors are separate files; exit code non-zero.",
          },
          expectedOutput:
            "2\nexit=2\napp.log\n---\nls: cannot access 'missing-dir'",
        },
        table: {
          title: { ar: "قرار: أي أداة نص؟", en: "Decision: which text tool?" },
          headers: {
            ar: ["المهمة", "الأداة", "مثال"],
            en: ["Task", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["أسطر تطابق نمطًا", "grep", "grep -i error app.log"],
              cellsEn: [
                "Lines matching a pattern",
                "grep",
                "grep -i error app.log",
              ],
            },
            {
              cellsAr: [
                "عدّ تكرار قيم",
                "sort | uniq -c",
                "awk '{print $1}' | sort | uniq -c",
              ],
              cellsEn: [
                "Count value repeats",
                "sort | uniq -c",
                "awk '{print $1}' | sort | uniq -c",
              ],
            },
            {
              cellsAr: ["مجموع عمود", "awk", "awk '{s+=$2} END{print s}'"],
              cellsEn: ["Column sum", "awk", "awk '{s+=$2} END{print s}'"],
            },
            {
              cellsAr: ["استبدال نص", "sed", "sed 's/old/new/g' file"],
              cellsEn: ["Replace text", "sed", "sed 's/old/new/g' file"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: > يمحو و>> يلحق",
            en: "Note: > truncates, >> appends",
          },
          body: {
            ar: "خلطهما يمحو سجلًا كاملًا بضغطة؛ في السكربتات راجع كل > كأنها rm صغيرة.",
            en: "Confusing them erases a whole log in one keystroke; in scripts review every > like a small rm.",
          },
        },
      },
      {
        title: { ar: "تحليل سجل بسطر واحد", en: "Analyze a log in one line" },
        paragraphs: {
          ar: [
            "سجل وصول ويب: كل سطر IP ومسار وحالة. أكثر الصفحات طلبًا؟ أكثر الحالات؟ من يولّد أخطاء 404؟ كلها خطوط أنابيب من grep وawk وsort وuniq. هذه ليست حيلة عرض؛ هكذا يحقق المهندس في حادث إنتاج قبل فتح أي لوحة مراقبة.",
            "انتبه لحدود uniq: بلا sort قبله يعدّ المتجاورات فقط فيعطي أرقامًا كاذبة بثقة. وsort -n عددي لا أبجدي، وإلا جاء 100 قبل 99.",
          ],
          en: [
            "A web access log: each line IP, path, status. Most requested pages? Most common statuses? Who generates 404s? All are pipelines of grep, awk, sort, uniq. Not a party trick; this is how engineers investigate a production incident before opening any dashboard.",
            "Mind uniq's limit: without sort before it, it counts only adjacents, giving confidently wrong numbers. And sort -n is numeric not alphabetic, else 100 comes before 99.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ولّد سجل وصول صغيرًا واستجوبه\ncat > logs/access.log <<'EOF'\n10.0.0.5 GET /home 200\n10.0.0.7 GET /login 200\n10.0.0.5 GET /home 200\n10.0.0.9 GET /admin 404\n10.0.0.5 GET /api 500\n10.0.0.7 GET /home 200\nEOF\necho 'Top IPs:'; awk '{print $1}' logs/access.log | sort | uniq -c | sort -nr\necho 'Statuses:'; awk '{print $4}' logs/access.log | sort | uniq -c\necho 'Errors:'; grep -E ' (404|500)$' logs/access.log",
          explanation: {
            ar: "ثلاثة أسئلة إنتاجية، ثلاثة خطوط قصيرة.",
            en: "Three production questions, three short pipelines.",
          },
          expectedOutput:
            "Top IPs:\n      3 10.0.0.5\n      2 10.0.0.7\nStatuses:\n      4 200",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابنِ الأنبوب مرحلة مرحلة",
            en: "Tip: build the pipeline stage by stage",
          },
          body: {
            ar: "شغّل أول مرحلة واعرض، أضف الثانية واعرض؛ الخط الطويل الصحيح من أول مرة وهم.",
            en: "Run stage one and view, add stage two and view; a long line right first time is an illusion.",
          },
        },
      },
      {
        title: {
          ar: "awk للحساب وsed للتحرير",
          en: "awk for arithmetic, sed for editing",
        },
        paragraphs: {
          ar: [
            "awk يتجاوز القطع إلى الحساب: مجموع ومتوسط وشرط في سطر. ملف درجات أو مبيعات أو أحجام ملفات يتحول لإجابة دون فتح جدول بيانات. الفاصل -F, للفواصل، وNR رقم السطر لتخطي الترويسة.",
            "sed يستبدل في تدفق: sed 's/beta/BETA/' يعرض ولا يعدّل الأصل، و-i يعدّل في المكان — قوي وخطير؛ جرّب بلا -i أولًا واعرض الفرق، واحتفظ بنسخة عند تعديل إعدادات نظام.",
          ],
          en: [
            "awk goes beyond slicing to arithmetic: sum, average, condition in one line. A grades, sales, or file-size file becomes an answer without opening a spreadsheet. Separator -F, for commas, NR line number to skip header.",
            "sed substitutes in a stream: sed 's/beta/BETA/' displays without touching the original; -i edits in place—powerful and dangerous; try without -i first, view the difference, keep a copy when editing system configs.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حساب awk + تحرير تدفق sed\nprintf 'name,score\\nsara,90\\nomar,75\\n' > scores.csv\nawk -F, 'NR>1{sum+=$2} END{print \"average\", sum/(NR-1)}' scores.csv\nsed 's/beta/BETA/' logs/app.log\n# أصل بلا لمس حتى -i:\ngrep -c BETA logs/app.log || echo 'original unchanged'",
          explanation: {
            ar: "متوسط 82.5 محسوب، واستبدال معروض لا مطبق.",
            en: "Average 82.5 computed; substitution displayed, not applied.",
          },
          expectedOutput:
            "average 82.5\nalpha\nBETA\nalpha BETA\noriginal unchanged",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: sed -i على إعدادات بلا نسخة",
            en: "Warning: sed -i on configs without a copy",
          },
          body: {
            ar: "استبدال خاطئ واسع قد يكسر خدمة؛ انسخ الملف أولًا واعرض sed بلا -i قبل التطبيق.",
            en: "A wide wrong substitution can break a service; copy the file first and preview sed without -i before applying.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: uniq بلا sort قبله",
          en: "Mistake: uniq without sort before it",
        },
        body: {
          ar: "يعدّ المتجاورات فقط؛ النتيجة تبدو معقولة وهي كاذبة.",
          en: "Counts adjacents only; result looks plausible and is false.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: > بدل >> على سجل مهم",
          en: "Mistake: > instead of >> on an important log",
        },
        body: {
          ar: "يمحو التاريخ كله قبل كتابة سطرك؛ راجع اتجاه كل توجيه.",
          en: "Erases all history before writing your line; review every redirection direction.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: grep لكلمات سر في سجلات ومشاركتها",
          en: "Mistake: grepping passwords in logs and sharing them",
        },
        body: {
          ar: "نتائج تحليلك قد تحمل أسرارًا؛ نقِّ المخرجات قبل لصقها في تذكرة أو محادثة.",
          en: "Analysis output may carry secrets; sanitize before pasting into a ticket or chat.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحقيق سجل وصول",
          en: "Exercise: access-log investigation",
        },
        prompt: {
          ar: "من logs/access.log: أكثر IP طلبًا، عدد أخطاء 4xx/5xx، وكل المسارات التي أعادت 404.",
          en: "From logs/access.log: top requesting IP, count of 4xx/5xx errors, and all paths returning 404.",
        },
        requirements: {
          ar: ["ثلاثة خطوط أنابيب منفصلة.", "استخدام awk وgrep وsort/uniq."],
          en: ["Three separate pipelines.", "Use awk, grep, sort/uniq."],
        },
        hint: {
          ar: "الحالة العمود الرابع؛ الخطأ يبدأ بـ4 أو 5.",
          en: "Status is column four; errors start with 4 or 5.",
        },
        solution: {
          language: "bash",
          code: "awk '{print $1}' logs/access.log | sort | uniq -c | sort -nr | head -1\nawk '$4>=400{c++} END{print c+0}' logs/access.log\ngrep ' 404$' logs/access.log | awk '{print $3}'",
          explanation: {
            ar: "تحقيق إنتاجي مصغر بأدوات كل خادم.",
            en: "Mini production investigation with every server's tools.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير درجات بـawk",
          en: "Exercise: grades report with awk",
        },
        prompt: {
          ar: "من scores.csv: المتوسط، وأعلى درجة واسم صاحبها، وعدد الناجحين من 60 فأعلى.",
          en: "From scores.csv: average, highest score and its owner, and count passing at 60+.",
        },
        requirements: {
          ar: ["تخطي الترويسة بـNR>1.", "حساب واحد أو خطوات واضحة."],
          en: ["Skip header with NR>1.", "One computation or clear steps."],
        },
        hint: {
          ar: "تتبع max واسم صاحبه داخل awk.",
          en: "Track max and its owner inside awk.",
        },
        solution: {
          language: "bash",
          code: 'awk -F, \'NR>1{sum+=$2; if($2>max){max=$2; who=$1} if($2>=60)pass++} END{print "avg",sum/(NR-1),"max",who,max,"pass",pass}\' scores.csv',
          explanation: {
            ar: "awk لغة حساب كاملة في سطر واحد مقروء.",
            en: "awk is a full arithmetic language in one readable line.",
          },
        },
      },
    ],
    takeawaysAr: [
      "stdin وstdout وstderr قنوات منفصلة؛ الأنبوب يوصل والتوجيه يحفظ.",
      "grep يصيد الأسطر، وsort|uniq -c يعدّ التكرار بعد الترتيب.",
      "awk أعمدة وحساب، وsed تحرير تدفق يعرض قبل أن يطبق بـ-i.",
      "ابنِ الأنبوب مرحلة مرحلة واعرض الناتج الوسيط.",
      "JSON لـjq والبيانات المنظمة الضخمة لقواعد البيانات؛ الأنابيب للتحليل السريع.",
    ],
    takeawaysEn: [
      "stdin, stdout, stderr are separate channels; pipes connect, redirection saves.",
      "grep hunts lines; sort|uniq -c counts repeats after sorting.",
      "awk columns and arithmetic; sed stream editing previews before -i applies.",
      "Build pipelines stage by stage, viewing intermediate output.",
      "JSON for jq, large structured data for databases; pipes for quick analysis.",
    ],
    glossary: [
      {
        term: "Pipe",
        definition: {
          ar: "أنبوب | يوصل مخرج برنامج بمدخل التالي.",
          en: "| connects one program's output to the next's input.",
        },
      },
      {
        term: "stdin/stdout/stderr",
        definition: {
          ar: "قنوات الإدخال والمخرج والأخطاء القياسية.",
          en: "Standard input, output, error channels.",
        },
      },
      {
        term: "Regex",
        definition: {
          ar: "تعبير نمطي لوصف نمط نصي للبحث.",
          en: "Pattern language describing text to search.",
        },
      },
      {
        term: "awk",
        definition: {
          ar: "أداة أعمدة وحساب على نصوص مفصولة بحقول.",
          en: "Column and arithmetic tool over field-separated text.",
        },
      },
      {
        term: "sed",
        definition: {
          ar: "محرر تدفق للاستبدال والحذف أثناء المرور.",
          en: "Stream editor for substitution and deletion in flow.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: أنابيب\nprintf 'a\\nb\\na\\n' | sort | uniq -c | sort -nr\ngrep -c alpha ~/linux-lab/logs/app.log\nawk -F, 'NR>1{sum+=$2} END{print sum/(NR-1)}' ~/linux-lab/scores.csv",
    quiz: [
      {
        questionAr: "تريد أكثر عناوين IP طلبًا من سجل وصول. الخط الصحيح؟",
        questionEn:
          "You want top requesting IPs from an access log. Correct pipeline?",
        optionsAr: [
          "uniq وحده مباشرة",
          "cat السجل كاملًا وقراءته بصريًا",
          "sed لحذف كل شيء",
          "awk لاستخراج IP ثم sort ثم uniq -c ثم sort -nr",
        ],
        optionsEn: [
          "uniq alone directly",
          "cat the whole log and eyeball it",
          "sed delete everything",
          "awk extract IP, then sort, uniq -c, sort -nr",
        ],
        answer: 3,
        explanationAr:
          "الترتيب قبل uniq شرط العدّ الصحيح، ثم ترتيب عددي تنازلي.",
        explanationEn:
          "Sorting before uniq is required for correct counting, then numeric descending.",
      },
      {
        questionAr: "وجّهت مخرج أمر لملف لكن الخطأ ظهر على الشاشة. لماذا؟",
        questionEn:
          "You redirected output to a file but the error showed on screen. Why?",
        optionsAr: [
          "الأخطاء قناة stderr منفصلة تحتاج 2>",
          "الملف ممتلئ",
          "الأنبوب مكسور",
          "grep يمنع التوجيه",
        ],
        optionsEn: [
          "Errors are separate stderr channel needing 2>",
          "File is full",
          "Pipe is broken",
          "grep blocks redirection",
        ],
        answer: 0,
        explanationAr: "stdout وstderr قناتان؛ توجيه واحدة لا يوجّه الأخرى.",
        explanationEn:
          "stdout and stderr are two channels; redirecting one does not redirect the other.",
      },
      {
        questionAr:
          "sed 's/old/new/' file عرض النتيجة لكن الملف لم يتغير. السبب؟",
        questionEn:
          "sed 's/old/new/' file displayed result but file unchanged. Why?",
        optionsAr: [
          "الملف مقفل دائمًا",
          "sed يحرر التدفق للعرض؛ التعديل في المكان يحتاج -i",
          "old غير موجودة",
          "sed للقراءة فقط بطبيعته",
        ],
        optionsEn: [
          "File is permanently locked",
          "sed edits the stream for display; in-place needs -i",
          "old does not exist",
          "sed is read-only by nature",
        ],
        answer: 1,
        explanationAr: "العرض أولًا أمان؛ -i يطبق على الأصل.",
        explanationEn: "Preview first is safety; -i applies to the original.",
      },
      {
        questionAr: "متوسط عمود درجات في CSV مع ترويسة. الأداة الأنسب؟",
        questionEn: "Average of a grades column in CSV with header. Best tool?",
        optionsAr: [
          "grep وحده",
          "ls -la",
          "awk -F, مع تخطي NR>1 وجمع ومتوسط في END",
          "tail -f",
        ],
        optionsEn: [
          "grep alone",
          "ls -la",
          "awk -F, skipping NR>1, summing and averaging in END",
          "tail -f",
        ],
        answer: 2,
        explanationAr: "awk مصمم للأعمدة والحساب الشرطي.",
        explanationEn:
          "awk is designed for columns and conditional arithmetic.",
      },
    ],
  },
];
