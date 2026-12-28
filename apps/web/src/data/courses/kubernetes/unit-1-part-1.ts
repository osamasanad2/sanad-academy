import type { CourseLesson } from "@/data/course-types";

export const kubernetesUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "containers-why-kubernetes",
    titleAr: "من الصفر: ما الحاوية (Container) ولماذا نحتاج Kubernetes؟",
    titleEn: "From zero: what is a container and why do we need Kubernetes?",
    summaryAr:
      "نبدأ من الصفر تمامًا بلغة بسيطة: برنامجك يحتاج مكتبات وإعدادات، والحاوية تحزمها معه في صندوق واحد يعمل في أي مكان. ثم ترى لماذا صندوق واحد على جهاز واحد لا يكفي عندما يكبر التطبيق، وهنا يأتي دور المنسّق (Orchestrator).",
    summaryEn:
      "We start from absolute zero in plain language: your program needs libraries and settings, and a container packs them with it into one box that runs anywhere. Then you see why one box on one machine is not enough as an app grows—and where the orchestrator comes in.",
    duration: "80 دقيقة",
    source: "https://kubernetes.io/docs/concepts/overview/",
    prerequisitesAr: [
      "لا متطلب سابق: هذا أول درس، ونشرح كل مصطلح عند أول ذكر.",
      "يفيدك معرفة بسيطة بسطر الأوامر (Terminal) فقط.",
    ],
    prerequisitesEn: [
      "No prerequisite: this is lesson one, and every term is explained at first use.",
      "Only basic familiarity with a terminal helps.",
    ],
    objectivesAr: [
      "شرح الحاوية والصورة (Image) والسجل (Registry) بلغة بسيطة.",
      "التمييز بين الحاوية والآلة الافتراضية (Virtual Machine).",
      "وصف مشكلات تشغيل حاويات كثيرة يدويًا: السقوط والتوسع والتحديث.",
      "شرح ما يفعله المنسّق (Orchestrator) وما لا يفعله.",
      "الحكم متى لا تحتاج Kubernetes أصلًا.",
    ],
    objectivesEn: [
      "Explain container, image, and registry in plain language.",
      "Distinguish a container from a virtual machine.",
      "Describe the problems of running many containers by hand: crashes, scaling, updates.",
      "Explain what an orchestrator does and does not do.",
      "Judge when you do not need Kubernetes at all.",
    ],
    explanationAr: [
      "تخيّل أنك طبخت وصفة في مطبخك فنجحت، ثم ذهبت لمطبخ صديقك فاختلفت الأدوات والمقادير ففشلت. هذا ما يحدث للبرامج: يعمل على جهازك ويفشل على الخادم لأن المكتبات (Libraries) والإصدارات مختلفة. الحاوية (Container) حلّ بسيط: صندوق يحمل برنامجك وكل ما يحتاجه من مكتبات وإعدادات، فيعمل الصندوق نفسه في أي مكان بنفس النتيجة.",
      "قبل تشغيل الصندوق تحتاج قالبًا تصنع منه نسخًا: الصورة (Image) هي القالب الجامد، والحاوية هي نسخة تعمل منه. كما أن قالب الكعك واحد والكعكات كثيرة، صورة واحدة تصنع حاويات كثيرة متطابقة. وتُحفظ الصور في سجل (Registry) مثل مخزن عام تسحب منه الفرق صورها، وأشهره Docker Hub.",
      "الحاوية ليست آلة افتراضية (Virtual Machine). الآلة الافتراضية تحاكي حاسوبًا كاملًا بنظام تشغيل كامل داخل الحاسوب، فهي ثقيلة وبطيئة البدء. الحاوية تشارك نواة نظام التشغيل (Kernel) مع الجهاز المضيف وتعزل برنامجك فقط، فهي خفيفة وتبدأ في ثوانٍ. الثمن: عزلها أضعف من الآلة الافتراضية، وسنعالج ذلك في درس الأمن.",
      "الآن كبر تطبيقك: عشرات الحاويات على أجهزة كثيرة. من يعيد تشغيل حاوية سقطت في الثالثة فجرًا؟ من يضيف نسخًا وقت الذروة؟ من يحدّث النسخ دون إيقاف الخدمة؟ هذا عمل المنسّق (Orchestrator)، وKubernetes أشهره: أنت تصف الحالة المطلوبة (Desired State) وهو يعمل باستمرار ليجعل الواقع يطابق وصفك. لكنه لا يكتب برنامجك ولا يصلح أخطاءه؛ هو مدير تشغيل لا مبرمج.",
    ],
    explanationEn: [
      "Imagine a recipe that works in your kitchen but fails at a friend's because tools and ingredients differ. Programs fail the same way: they run on your machine and break on the server because libraries and versions differ. A container is a simple fix: a box carrying your program plus everything it needs, so the same box runs anywhere with the same result.",
      "Before running a box you need a mold to copy from: the image is the frozen template, and a container is a running copy of it. Just as one cake mold makes many cakes, one image makes many identical containers. Images live in a registry, a shared warehouse teams pull from; Docker Hub is the best known.",
      "A container is not a virtual machine. A virtual machine emulates a whole computer with a full operating system inside, so it is heavy and slow to start. A container shares the host kernel and isolates only your program, so it is light and starts in seconds. The price is weaker isolation than a VM, which the security lesson addresses.",
      "Now your app grows: dozens of containers on many machines. Who restarts a container that crashed at 3 a.m.? Who adds copies at peak time? Who updates copies without downtime? That is the orchestrator's job, and Kubernetes is the best known: you describe the desired state and it continuously makes reality match. But it does not write or fix your program; it is an operations manager, not a programmer.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: حاوية واحدة تعمل",
          en: "Start here: one running container",
        },
        paragraphs: {
          ar: [
            "قبل أي نظرية، شغّل حاوية واحدة بنفسك. الأمر التالي يسحب صورة خادم ويب صغير اسمه nginx ويشغّله، ثم يطلب منه صفحة. تحتاج Docker مثبّتًا؛ إن لم يكن عندك فلا بأس، اقرأ النتيجة الآن وستثبّت كل شيء في الدرس التالي.",
            "غيّر كلمة واحدة بعد أن يعمل: استبدل hello-world بصورة أخرى ولاحظ أن الفكرة نفسها.",
          ],
          en: [
            "Before any theory, run one container yourself. The command below pulls a small web server image called nginx and runs it, then asks it for a page. You need Docker installed; if you do not have it, just read the result now—you install everything next lesson.",
            "Change one thing once it works: swap hello-world for another image and notice the idea is identical.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker run --rm hello-world",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) docker هو البرنامج الذي يدير الحاويات على جهازك. (2) run تعني: اصنع حاوية من صورة وشغّلها. (3) --rm تعني احذف الحاوية بعد انتهائها حتى لا تتراكم. (4) hello-world اسم الصورة؛ إن لم تكن عندك سيسحبها Docker من السجل تلقائيًا. لاحظ: لم تثبّت شيئًا داخل نظامك، كل شيء داخل الصندوق.",
            en: "Line by line: (1) docker is the program managing containers on your machine. (2) run means create a container from an image and start it. (3) --rm deletes the container when it finishes so they do not pile up. (4) hello-world is the image name; if you do not have it, Docker pulls it from the registry automatically. Notice you installed nothing into your system—everything is inside the box.",
          },
          expectedOutput:
            "Hello from Docker!\nThis message shows that your installation appears to be working correctly.",
        },
      },
      {
        title: {
          ar: "ماذا يحدث عندما تكبر؟ مشكلات يدوية",
          en: "What happens as you grow? Manual problems",
        },
        paragraphs: {
          ar: [
            "حاوية واحدة سهلة. لكن متجرًا إلكترونيًا فيه واجهة وخادم وقاعدة بيانات وطابور مهام، وكل جزء نسخ كثيرة على أجهزة كثيرة. التشغيل اليدوي يعني أن إنسانًا يراقب وينسخ ويعيد التشغيل، والإنسان ينام ويخطئ.",
            "المنسّق يحوّل هذه المهام إلى وصف مكتوب: «أريد 3 نسخ من الواجهة دائمًا». إن سقطت نسخة صنع غيرها، وإن زاد الحمل أضاف نسخًا بحسب قواعدك. هذا هو قلب Kubernetes كله، وبقية الكورس تفاصيل هذا الوصف.",
          ],
          en: [
            "One container is easy. But an online store has a frontend, a server, a database, and a job queue, each in many copies on many machines. Manual operation means a human watches, copies, and restarts—and humans sleep and err.",
            "The orchestrator turns these chores into a written description: “I always want 3 copies of the frontend.” If one falls it makes another; if load grows it adds copies by your rules. That is the heart of all Kubernetes; the rest of this course details that description.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Without an orchestrator, a human does this forever:\ndocker ps                 # which containers are alive?\ndocker restart store-web  # one crashed again...\ndocker run -d store-web   # add a copy for the sale peak\n# With Kubernetes you write once: replicas: 3",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يشرح المشكلة. (2) docker ps يعرض الحاويات العاملة لتفحصها بعينك. (3) إعادة تشغيل يدوية لحاوية سقطت. (4) تشغيل نسخة إضافية يدويًا وقت الذروة. (5) التعليق الأخير هو الفكرة: في Kubernetes تكتب العدد المطلوب مرة واحدة وهو يحافظ عليه.",
            en: "Line by line: (1) a comment stating the problem. (2) docker ps lists running containers for your eyes. (3) a manual restart of a crashed container. (4) manually starting an extra copy at peak. (5) the last comment is the idea: in Kubernetes you write the desired count once and it maintains it.",
          },
          expectedOutput:
            "CONTAINER ID   IMAGE       STATUS\n9f2c1a         store-web   Up 2 hours",
        },
        table: {
          title: {
            ar: "قرار: حاوية يدوية أم Kubernetes؟",
            en: "Decision: manual containers or Kubernetes?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["موقع صغير، خادم واحد", "Docker وحده", "بساطة بلا عبء"],
              cellsEn: [
                "Small site, one server",
                "Docker alone",
                "Simplicity, no burden",
              ],
            },
            {
              cellsAr: [
                "خدمات كثيرة وأجهزة كثيرة",
                "Kubernetes",
                "إصلاح وتوسع تلقائي",
              ],
              cellsEn: [
                "Many services, many machines",
                "Kubernetes",
                "Automatic healing and scaling",
              ],
            },
            {
              cellsAr: [
                "تحديثات بلا توقف مطلوبة",
                "Kubernetes",
                "تبديل تدريجي للنسخ",
              ],
              cellsEn: [
                "Zero-downtime updates required",
                "Kubernetes",
                "Gradual copy replacement",
              ],
            },
            {
              cellsAr: [
                "فريق صغير بلا خبرة تشغيل",
                "خدمة مُدارة أو Docker",
                "التعقيد له ثمن",
              ],
              cellsEn: [
                "Small team, no ops experience",
                "Managed service or Docker",
                "Complexity has a cost",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متى لا تحتاج Kubernetes؟",
          en: "When do you not need Kubernetes?",
        },
        paragraphs: {
          ar: [
            "الصدق أولًا: Kubernetes أداة قوية ومعقدة. موقع صغير بحاوية واحدة على خادم واحد يعمل بسعادة بدونه، وإدخاله يضيف عبئًا لا فائدة. تحتاجه عندما تتعدد الخدمات والأجهزة وتحتاج إصلاحًا ذاتيًا وتوسعًا وتحديثات بلا توقف.",
            "في هذا الكورس تتعلمه على جهازك بعنقود محلي صغير، وتبني متجرًا تجريبيًا درسًا بعد درس حتى مشروع ختامي كامل. لا تحتاج خبرة سابقة بالحاويات؛ كل مصطلح يُشرح عند أول ذكر.",
          ],
          en: [
            "Honesty first: Kubernetes is powerful and complex. A small site with one container on one server is happy without it, and adding it adds burden, not value. You need it when services and machines multiply and you need self-healing, scaling, and zero-downtime updates.",
            "In this course you learn it on your own machine with a small local cluster, building a practice store lesson by lesson to a full capstone. No prior container experience is needed; every term is explained at first use.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# A small site can honestly run like this:\ndocker run -d --restart unless-stopped -p 80:80 nginx:1.27-alpine",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق: موقع صغير لا يحتاج منسّقًا. (2) docker run يشغّل الحاوية، و-d يعني في الخلفية، و--restart unless-stopped يعني أعد تشغيلها إن سقطت، و-p 80:80 يفتح المنفذ 80 للزوار، وnginx:1.27-alpine الصورة بإصدار مثبّت. لاحظ أن إعادة التشغيل وحدها لا تعني توسعًا ولا توزيعًا على أجهزة.",
            en: "Line by line: (1) a comment: a small site needs no orchestrator. (2) docker run starts the container, -d means in the background, --restart unless-stopped restarts it if it crashes, -p 80:80 opens port 80 to visitors, and nginx:1.27-alpine is the pinned image. Note restart alone gives no scaling or multi-machine spread.",
          },
          expectedOutput: "a7b3e91c4d02",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فكّر بالوصف لا بالأوامر",
            en: "Tip: think in descriptions, not commands",
          },
          body: {
            ar: "أكبر نقلة ذهنية في الكورس: بدل أن تأمر «شغّل هذا الآن»، تصف «أريد هذا دائمًا» وتترك المنسّق يحقق الوصف. كل درس قادم قطعة من هذا الوصف.",
            en: "The biggest mental shift in this course: instead of commanding “run this now,” you describe “I always want this” and let the orchestrator fulfill it. Every coming lesson is a piece of that description.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحاوية آلة افتراضية صغيرة",
          en: "Mistake: a container is a small VM",
        },
        body: {
          ar: "الحاوية تشارك نواة المضيف ولا تحمل نظام تشغيل كاملًا؛ لهذا تبدأ بسرعة وعزلها أضعف.",
          en: "A container shares the host kernel and carries no full OS; that is why it starts fast and isolates less.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الصورة والحاوية شيء واحد",
          en: "Mistake: image and container are the same",
        },
        body: {
          ar: "الصورة قالب جامد والحاوية نسخة تعمل؛ تعديل حاوية لا يغيّر الصورة.",
          en: "The image is a frozen mold, the container a running copy; editing a container never changes the image.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: Kubernetes يصلح أخطاء برنامجي",
          en: "Mistake: Kubernetes fixes my program's bugs",
        },
        body: {
          ar: "المنسّق يعيد تشغيل ما يسقط، فإن كان برنامجك يسقط دائمًا أعاده دائمًا. الإصلاح في الشيفرة.",
          en: "The orchestrator restarts what crashes; if your program always crashes it restarts it forever. The fix is in the code.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شغّل حاويتين من صورة واحدة",
          en: "Exercise: run two containers from one image",
        },
        prompt: {
          ar: "شغّل حاوية hello-world مرتين ولاحظ أن كل مرة نسخة جديدة من القالب نفسه.",
          en: "Run the hello-world container twice and notice each run is a fresh copy of the same mold.",
        },
        requirements: {
          ar: [
            "استخدم --rm في المرتين.",
            "اكتب بجملة واحدة الفرق بين الصورة والحاوية.",
          ],
          en: [
            "Use --rm both times.",
            "Write in one sentence the difference between image and container.",
          ],
        },
        hint: {
          ar: "الأمر نفسه مرتين يكفي.",
          en: "The same command twice is enough.",
        },
        solution: {
          language: "bash",
          code: "docker run --rm hello-world\ndocker run --rm hello-world",
          explanation: {
            ar: "كل تشغيل يصنع حاوية جديدة من الصورة نفسها ثم يحذفها؛ الصورة باقية والحاويات عابرة.",
            en: "Each run creates a new container from the same image then deletes it; the image persists, containers are transient.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هل يحتاج مشروعك منسّقًا؟",
          en: "Exercise: does your project need an orchestrator?",
        },
        prompt: {
          ar: "صف مشروعًا تعرفه: كم خدمة؟ كم جهازًا؟ هل يتحمل توقفًا قصيرًا؟ ثم احكم: Docker وحده أم Kubernetes؟",
          en: "Describe a project you know: how many services, machines, and can it tolerate brief downtime? Then judge: Docker alone or Kubernetes?",
        },
        requirements: {
          ar: ["أجب عن الأسئلة الثلاثة كتابة.", "برّر حكمك بجملتين."],
          en: [
            "Answer the three questions in writing.",
            "Justify your judgment in two sentences.",
          ],
        },
        hint: {
          ar: "استخدم جدول القرار في الدرس.",
          en: "Use the lesson's decision table.",
        },
        solution: {
          language: "bash",
          code: "# services: 1  machines: 1  downtime ok: yes\n# verdict: Docker alone is enough for now",
          explanation: {
            ar: "حكم مبرر بالحالة لا بالحماس للأداة؛ هذا تفكير مهندس تشغيل.",
            en: "A verdict justified by the situation, not tool enthusiasm; that is operations thinking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحاوية صندوق يحمل البرنامج واحتياجاته فيعمل في أي مكان.",
      "الصورة قالب جامد والحاوية نسخة تعمل منه.",
      "الحاوية أخف من الآلة الافتراضية لأنها تشارك النواة.",
      "المنسّق يحافظ على الحالة المطلوبة: إصلاح وتوسع وتحديث.",
      "موقع صغير قد لا يحتاج Kubernetes أصلًا.",
    ],
    takeawaysEn: [
      "A container is a box carrying the program and its needs, running anywhere.",
      "The image is a frozen mold; the container is a running copy.",
      "Containers are lighter than VMs because they share the kernel.",
      "The orchestrator maintains desired state: healing, scaling, updating.",
      "A small site may not need Kubernetes at all.",
    ],
    glossary: [
      {
        term: "Container",
        definition: {
          ar: "حاوية: صندوق يعزل برنامجًا واحتياجاته ويشغّله.",
          en: "Box isolating and running a program with its needs.",
        },
      },
      {
        term: "Image",
        definition: {
          ar: "صورة: قالب جامد تُصنع منه الحاويات.",
          en: "Frozen template containers are made from.",
        },
      },
      {
        term: "Registry",
        definition: {
          ar: "سجل: مخزن صور تسحب منه الفرق.",
          en: "Image warehouse teams pull from.",
        },
      },
      {
        term: "Orchestrator",
        definition: {
          ar: "منسّق: مدير يحافظ على الحالة المطلوبة.",
          en: "Manager maintaining the desired state.",
        },
      },
      {
        term: "Desired state",
        definition: {
          ar: "حالة مطلوبة: وصفك لما يجب أن يكون دائمًا.",
          en: "Your description of what must always be.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: one container, plainly\ndocker run --rm hello-world\n# Image = mold. Container = running copy.\n# Orchestrator = keeps the desired state true.",
    quiz: [
      {
        questionAr:
          "برنامج يعمل على جهازك ويفشل على الخادم لاختلاف المكتبات. الحل الذي تقدمه الحاوية؟",
        questionEn:
          "A program works on your machine but fails on the server due to different libraries. The container's fix?",
        optionsAr: [
          "حزم البرنامج ومكتباته في صندوق واحد يعمل في أي مكان",
          "شراء خادم أسرع",
          "إعادة كتابة البرنامج بلغة أخرى",
          "إطفاء الخادم وإعادة تشغيله",
        ],
        optionsEn: [
          "Pack the program and its libraries in one box that runs anywhere",
          "Buy a faster server",
          "Rewrite the program in another language",
          "Reboot the server",
        ],
        answer: 0,
        explanationAr: "الصندوق يحمل بيئته معه فتختفي فروق الأجهزة.",
        explanationEn:
          "The box carries its environment, so machine differences vanish.",
      },
      {
        questionAr: "عندك صورة واحدة وتريد خمس نسخ تعمل. ماذا تفعل؟",
        questionEn:
          "You have one image and want five running copies. What do you do?",
        optionsAr: [
          "تنسخ الصورة خمس مرات بأسماء جديدة",
          "تشغّل خمس حاويات من الصورة نفسها",
          "تعدّل الصورة خمس مرات",
          "تشتري خمسة أجهزة أولًا",
        ],
        optionsEn: [
          "Copy the image five times with new names",
          "Run five containers from the same image",
          "Edit the image five times",
          "Buy five machines first",
        ],
        answer: 1,
        explanationAr: "القالب واحد والنسخ كثيرة؛ هذه فكرة الصورة والحاوية.",
        explanationEn:
          "One mold, many copies; that is the image/container idea.",
      },
      {
        questionAr:
          "حاوية تسقط كل دقيقة لخطأ في الشيفرة، والمنسّق يعيدها كل مرة. التشخيص؟",
        questionEn:
          "A container crashes every minute from a code bug and the orchestrator keeps restarting it. Diagnosis?",
        optionsAr: [
          "المنسّق معطّل",
          "الحاويات لا تصلح للويب",
          "المنسّق يعمل صحيحًا والعيب في البرنامج",
          "نحتاج أجهزة أكثر",
        ],
        optionsEn: [
          "The orchestrator is broken",
          "Containers do not suit the web",
          "The orchestrator works correctly; the defect is in the program",
          "We need more machines",
        ],
        answer: 2,
        explanationAr: "الإصلاح الذاتي لا يصلح منطق البرنامج؛ أصلح الشيفرة.",
        explanationEn: "Self-healing does not fix program logic; fix the code.",
      },
      {
        questionAr: "مدونة شخصية بحاوية واحدة على خادم واحد. أنصح صاحبها بـ؟",
        questionEn:
          "A personal blog, one container, one server. You advise its owner to?",
        optionsAr: [
          "Kubernetes بثلاثة أجهزة فورًا",
          "حذف المدونة",
          "آلة افتراضية لكل زائر",
          "Docker وحده مع إعادة تشغيل تلقائية",
        ],
        optionsEn: [
          "Kubernetes on three machines immediately",
          "Delete the blog",
          "A VM per visitor",
          "Docker alone with automatic restart",
        ],
        answer: 3,
        explanationAr: "التعقيد بلا حاجة عبء؛ الأداة على قدر المشكلة.",
        explanationEn:
          "Complexity without need is burden; match tool to problem.",
      },
    ],
  },
  {
    slug: "install-local-cluster-kubectl",
    titleAr: "تثبيت عنقود محلي (Local Cluster) وأداة kubectl: أول أوامرك",
    titleEn: "Installing a local cluster and kubectl: your first commands",
    summaryAr:
      "تثبّت على جهازك عنقودًا صغيرًا للتعلم بأداة kind أو minikube، وتثبّت kubectl وهي يدك التي تتكلم بها مع العنقود، وتتحقق أن كل شيء يعمل بأوامر حرفية النتائج.",
    summaryEn:
      "You install a small learning cluster on your machine with kind or minikube, install kubectl—the hand you speak to the cluster with—and verify everything works with commands whose output you can check literally.",
    duration: "90 دقيقة",
    source: "https://kubernetes.io/docs/tasks/tools/",
    prerequisitesAr: [
      "الدرس السابق: الحاوية والصورة والمنسّق.",
      "جهاز بذاكرة 4GB حرة على الأقل وDocker مثبّت.",
    ],
    prerequisitesEn: [
      "Previous lesson: container, image, orchestrator.",
      "A machine with at least 4GB free RAM and Docker installed.",
    ],
    objectivesAr: [
      "شرح العنقود (Cluster) والعقدة (Node) وسياق الاتصال (Context).",
      "إنشاء عنقود محلي بـkind والتحقق منه.",
      "استخدام kubectl: version وcluster-info وget nodes.",
      "قراءة مخرجات الأوامر حرفيًا وتشخيص فشل الاتصال.",
      "حذف العنقود وإعادة إنشائه بثقة.",
    ],
    objectivesEn: [
      "Explain cluster, node, and connection context.",
      "Create a local cluster with kind and verify it.",
      "Use kubectl: version, cluster-info, get nodes.",
      "Read command output literally and diagnose connection failure.",
      "Delete and recreate the cluster with confidence.",
    ],
    explanationAr: [
      "العنقود (Cluster) مجموعة أجهزة تعمل كجهاز واحد كبير يديره Kubernetes. كل جهاز في العنقود يسمى عقدة (Node). في الإنتاج العقد خوادم كثيرة، أما على جهازك فسنصنع عنقودًا صغيرًا داخل حاويات Docker بأداة kind، واسمها اختصار Kubernetes in Docker أي Kubernetes داخل Docker.",
      "أنت لا تتكلم مع العنقود مباشرة، بل عبر أداة سطر أوامر اسمها kubectl تُنطق «كيوب كنترول». هي رسولك: ترسل أوامرك إلى العنقود وتعرض ردوده. وتحتاج أن تعرف أين العنقود وكيف تثبت هويتك، وهذا محفوظ في ملف إعدادات (Kubeconfig) وفيه سياقات (Contexts) كل سياق عنوان عنقود وهوية.",
      "لماذا عنقود محلي للتعلم؟ لأنه مجاني وآمن للتجريب: اكسر ما شئت ثم احذفه وأعد إنشاءه في دقيقة. البديل minikube يصنع آلة افتراضية صغيرة، وkind أسرع وأخف لأنه يستخدم حاويات. في الكورس نستخدم kind، وكل ما تتعلمه يعمل على أي عنقود حقيقي لأن الأوامر نفسها.",
      "قاعدة ذهبية من اليوم الأول: تحقق قبل أن تبني. بعد الإنشاء نسأل العنقود ثلاثة أسئلة: ما إصدارك؟ أين تعمل؟ هل عقدك جاهزة؟ إن أجاب عنها فأنت جاهز لكل دروس الكورس، وإن فشل الاتصال فالمشكلة غالبًا سياق خاطئ أو عنقود لم يبدأ، وسنتعلم قراءة رسائل الخطأ بهدوء.",
    ],
    explanationEn: [
      "A cluster is a set of machines acting as one big machine managed by Kubernetes. Each machine in it is a node. In production nodes are many servers; on your machine we build a small cluster inside Docker containers with kind—short for Kubernetes in Docker.",
      "You do not talk to the cluster directly but through a command-line tool called kubectl, pronounced “kube-control.” It is your messenger: it sends your commands and shows replies. It must know where the cluster is and how to prove your identity; that lives in a kubeconfig file with contexts, each a cluster address plus identity.",
      "Why a local cluster for learning? It is free and safe to experiment on: break anything, delete it, recreate in a minute. The alternative minikube builds a small VM; kind is faster and lighter because it uses containers. This course uses kind, and everything you learn works on any real cluster because the commands are identical.",
      "A golden rule from day one: verify before you build. After creation we ask the cluster three questions: what version are you, where do you run, are your nodes ready? If it answers, you are ready for every lesson; if connection fails, the cause is usually a wrong context or an unstarted cluster, and we learn to read error messages calmly.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أنشئ عنقودك الأول",
          en: "Start here: create your first cluster",
        },
        paragraphs: {
          ar: [
            "ثبّت kind وkubectl من موقعهما الرسمي بحسب نظامك، ثم أنشئ عنقودًا اسمه sanad. الأمر واحد، وبعده تحقق فوري. إن رأيت كلمة Ready بجانب العقدة فقد نجحت.",
            "جرّب بعدها حذف العنقود وإعادة إنشائه مرة واحدة لتزول رهبة البداية؛ هذه عادة المتعلم الواثق.",
          ],
          en: [
            "Install kind and kubectl from their official sites for your OS, then create a cluster named sanad. One command, then immediate verification. If you see Ready beside the node, you succeeded.",
            "Then delete and recreate the cluster once to lose beginner fear; that is a confident learner's habit.",
          ],
        },
        code: {
          language: "bash",
          snippet: "kind create cluster --name sanad\nkubectl get nodes",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) kind أداة صنع العناقيد المحلية، وcreate cluster أنشئ عنقودًا، و--name sanad اسمه سند. ستنشئ الأداة حاوية تعمل كعقدة وتضبط ملف الإعدادات تلقائيًا. (2) kubectl رسولك، وget تعني اعرض، وnodes العقد. النتيجة سطر واحد: عقدة اسمها sanad-control-plane وحالتها Ready أي جاهزة تستقبل عملًا.",
            en: "Line by line: (1) kind builds local clusters; create cluster makes one; --name sanad names it. The tool creates a container acting as a node and configures your kubeconfig automatically. (2) kubectl is your messenger; get means show; nodes are the machines. The result is one line: a node named sanad-control-plane with status Ready, meaning it accepts work.",
          },
          expectedOutput:
            "NAME                  STATUS   ROLES           AGE   VERSION\nsanad-control-plane   Ready    control-plane   1m    v1.31.0",
        },
      },
      {
        title: {
          ar: "اسأل العنقود عن نفسه",
          en: "Ask the cluster about itself",
        },
        paragraphs: {
          ar: [
            "ثلاثة أوامر تشخيص تحفظها طوال حياتك المهنية: الإصدار، ومعلومات العنقود، والسياق الحالي. السياق مهم جدًا: قبل أي أمر خطير تأكد أنك تتكلم مع العنقود الصحيح لا عنقود الإنتاج.",
            "لاحظ أن kubectl version يعرض إصدارين: العميل على جهازك والخادم في العنقود، ويجب أن يكونا متقاربين.",
          ],
          en: [
            "Three diagnostic commands you keep for your whole career: version, cluster info, and current context. Context matters greatly: before any dangerous command, confirm you are talking to the right cluster, not production.",
            "Notice kubectl version shows two versions: the client on your machine and the server in the cluster; they should be close.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl version\nkubectl cluster-info\nkubectl config current-context",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) يعرض إصدار kubectl وإصدار خادم العنقود. (2) يعرض عنوان واجهة العنقود البرمجية (API) التي يتكلم معها رسولك. (3) يعرض اسم السياق الحالي، ويجب أن يكون kind-sanad؛ إن رأيت اسمًا آخر فأنت متصل بعنقود آخر، توقف وبدّل السياق.",
            en: "Line by line: (1) shows kubectl's version and the cluster server's version. (2) shows the address of the cluster API your messenger talks to. (3) shows the current context name, which must be kind-sanad; if you see another name you are connected elsewhere—stop and switch context.",
          },
          expectedOutput:
            "Client Version: v1.31.0\nServer Version: v1.31.0\nkind-sanad",
        },
        table: {
          title: {
            ar: "قرار: kind أم minikube أم عنقود سحابي؟",
            en: "Decision: kind, minikube, or a cloud cluster?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تعلم سريع خفيف", "kind", "حاويات لا آلة افتراضية"],
              cellsEn: ["Fast light learning", "kind", "Containers, no VM"],
            },
            {
              cellsAr: [
                "محاكاة أقرب لخادم حقيقي",
                "minikube",
                "آلة افتراضية كاملة",
              ],
              cellsEn: [
                "Closer to a real server",
                "minikube",
                "Full virtual machine",
              ],
            },
            {
              cellsAr: [
                "إنتاج بلا إدارة أجهزة",
                "عنقود مُدار سحابيًا",
                "المزود يدير العقد",
              ],
              cellsEn: [
                "Production without machine care",
                "Managed cloud cluster",
                "Provider manages nodes",
              ],
            },
            {
              cellsAr: [
                "جهاز ضعيف الذاكرة",
                "kind بعقدة واحدة",
                "أخف بصمة ممكنة",
              ],
              cellsEn: [
                "Low-memory machine",
                "kind, one node",
                "Lightest possible footprint",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عندما يفشل الاتصال",
          en: "When connection fails",
        },
        paragraphs: {
          ar: [
            "رسالة «connection refused» تعني غالبًا أن العنقود متوقف أو السياق يشير لعنقود محذوف. لا تخمن: افحص السياق، ثم اسرد العناقيد المحلية، ثم أعد الإنشاء إن لزم. التشخيص خطوات مرتبة لا حدس.",
            "احذف عنقود التعلم متى شئت بأمر واحد؛ لا بيانات مهمة فيه لأننا نبني كل شيء من ملفات محفوظة، وهذه عادة مهنية سنرسخها: العنقود قابل للاستبدال والملفات هي الأصل.",
          ],
          en: [
            "A “connection refused” message usually means the cluster is stopped or the context points to a deleted cluster. Do not guess: check the context, list local clusters, recreate if needed. Diagnosis is ordered steps, not intuition.",
            "Delete the learning cluster anytime with one command; it holds no important data because we build everything from saved files—a professional habit we will cement: the cluster is replaceable, the files are the source.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl config current-context\nkind get clusters\nkind delete cluster --name sanad\nkind create cluster --name sanad",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تأكد من السياق الحالي. (2) اسرد عناقيد kind الموجودة فعلًا على جهازك. (3) احذف عنقود sanad إن كان تالفًا. (4) أعد إنشاءه نظيفًا. أربع خطوات تحل أغلب مشكلات البداية دون بحث عشوائي.",
            en: "Line by line: (1) confirm the current context. (2) list kind clusters actually present on your machine. (3) delete the sanad cluster if damaged. (4) recreate it clean. Four steps solve most beginner problems without random searching.",
          },
          expectedOutput: "kind-sanad\nsanad",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: السياق قبل الأمر",
            en: "Security: context before command",
          },
          body: {
            ar: "أخطر خطأ مهني: تنفيذ أمر حذف وأنت متصل بعنقود الإنتاج ظنًا أنه المحلي. اجعل kubectl config current-context عادة قبل أي تغيير.",
            en: "The most dangerous professional mistake: running a delete while connected to production thinking it is local. Make kubectl config current-context a habit before any change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تثبيت kubectl ونسيان العنقود",
          en: "Mistake: installing kubectl but no cluster",
        },
        body: {
          ar: "kubectl رسول بلا عنوان؛ تحتاج عنقودًا يعمل وسياقًا يشير إليه.",
          en: "kubectl is a messenger without an address; you need a running cluster and a context pointing to it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل حالة Ready",
          en: "Mistake: ignoring the Ready status",
        },
        body: {
          ar: "عقدة ليست Ready لا تستقبل عملًا؛ انتظر أو شخّص قبل المتابعة.",
          en: "A node not Ready accepts no work; wait or diagnose before continuing.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: العمل على سياق مجهول",
          en: "Mistake: working on an unknown context",
        },
        body: {
          ar: "قد تحذف من إنتاج حقيقي؛ تحقق من السياق دائمًا.",
          en: "You might delete from real production; always check the context.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أنشئ وتحقق واحذف وأعد",
          en: "Exercise: create, verify, delete, recreate",
        },
        prompt: {
          ar: "أنشئ عنقود sanad وتحقق من العقدة والسياق، ثم احذفه وأعد إنشاءه وتحقق مجددًا.",
          en: "Create the sanad cluster, verify node and context, delete it, recreate, and verify again.",
        },
        requirements: {
          ar: [
            "سجّل المخرجات الحرفية في ملف ملاحظات.",
            "تأكد أن الحالة Ready في المرتين.",
          ],
          en: [
            "Record literal outputs in a notes file.",
            "Confirm Ready both times.",
          ],
        },
        hint: {
          ar: "الأوامر الأربعة في الدرس بالترتيب.",
          en: "The lesson's four commands in order.",
        },
        solution: {
          language: "bash",
          code: "kind create cluster --name sanad\nkubectl get nodes\nkubectl config current-context\nkind delete cluster --name sanad\nkind create cluster --name sanad\nkubectl get nodes",
          explanation: {
            ar: "دورة حياة كاملة للعنقود المحلي بيدك؛ لم يعد صندوقًا أسود.",
            en: "A full local-cluster lifecycle by your hand; it is no longer a black box.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص اتصالًا فاشلًا",
          en: "Exercise: diagnose a failed connection",
        },
        prompt: {
          ar: "احذف العنقود ثم نفّذ kubectl get nodes واقرأ الخطأ، ثم أصلح بإعادة الإنشاء واشرح سبب الخطأ بجملة.",
          en: "Delete the cluster, run kubectl get nodes, read the error, fix by recreating, and explain the cause in one sentence.",
        },
        requirements: {
          ar: ["انسخ رسالة الخطأ حرفيًا.", "اشرح: ماذا كان السياق يشير إليه؟"],
          en: [
            "Copy the error message literally.",
            "Explain what the context pointed to.",
          ],
        },
        hint: {
          ar: "الخطأ متوقع ومقصود هنا.",
          en: "The error is expected and intentional here.",
        },
        solution: {
          language: "bash",
          code: "kind delete cluster --name sanad\nkubectl get nodes   # connection refused: no cluster\nkind create cluster --name sanad\nkubectl get nodes",
          explanation: {
            ar: "رأيت الخطأ في بيئة آمنة فستعرفه في الحقيقية.",
            en: "You saw the error safely, so you will recognize it for real.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العنقود أجهزة تعمل كواحد، وكل جهاز عقدة.",
      "kind يصنع عنقود تعلم داخل حاويات Docker.",
      "kubectl رسولك إلى العنقود، والسياق عنوانه وهويتك.",
      "تحقق دائمًا: الإصدار والعقد الجاهزة والسياق.",
      "العنقود المحلي قابل للحذف وإعادة الصنع بلا خوف.",
    ],
    takeawaysEn: [
      "A cluster is machines acting as one; each machine is a node.",
      "kind builds a learning cluster inside Docker containers.",
      "kubectl is your messenger; the context is its address and your identity.",
      "Always verify: version, ready nodes, and context.",
      "The local cluster can be deleted and rebuilt without fear.",
    ],
    glossary: [
      {
        term: "Cluster",
        definition: {
          ar: "عنقود: أجهزة تعمل كجهاز واحد مُدار.",
          en: "Machines acting as one managed machine.",
        },
      },
      {
        term: "Node",
        definition: {
          ar: "عقدة: جهاز واحد داخل العنقود.",
          en: "One machine inside the cluster.",
        },
      },
      {
        term: "kubectl",
        definition: {
          ar: "أداة سطر الأوامر للكلام مع العنقود.",
          en: "Command-line tool to talk to the cluster.",
        },
      },
      {
        term: "Context",
        definition: {
          ar: "سياق: عنوان عنقود وهوية اتصال محفوظة.",
          en: "Saved cluster address and connection identity.",
        },
      },
      {
        term: "Kubeconfig",
        definition: {
          ar: "ملف إعدادات الاتصال بالعناقيد.",
          en: "File holding cluster connection settings.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: local cluster\nkind create cluster --name sanad\nkubectl get nodes\nkubectl config current-context",
    quiz: [
      {
        questionAr: "نفّذت kubectl get nodes فجاءك connection refused. أول فحص؟",
        questionEn:
          "kubectl get nodes returned connection refused. First check?",
        optionsAr: [
          "السياق الحالي وهل العنقود موجود أصلًا",
          "لون الطرفية",
          "سرعة الإنترنت",
          "حجم القرص",
        ],
        optionsEn: [
          "Current context and whether the cluster exists at all",
          "Terminal color",
          "Internet speed",
          "Disk size",
        ],
        answer: 0,
        explanationAr:
          "الرسول يطرق بابًا؛ تأكد أن العنوان صحيح وأن البيت موجود.",
        explanationEn:
          "The messenger knocks on a door; verify the address and that the house exists.",
      },
      {
        questionAr: "عقدة حالتها NotReady. معناها العملي؟",
        questionEn: "A node shows NotReady. Practical meaning?",
        optionsAr: [
          "تعمل بأقصى سرعة",
          "لا تستقبل عملًا جديدًا حتى تصلح",
          "حُذفت نهائيًا",
          "تحتاج إعادة تسمية",
        ],
        optionsEn: [
          "It runs at maximum speed",
          "It accepts no new work until fixed",
          "It is permanently deleted",
          "It needs renaming",
        ],
        answer: 1,
        explanationAr: "Ready شرط استقبال العمل؛ غيرها تشخيص قبل البناء.",
        explanationEn:
          "Ready gates receiving work; otherwise diagnose before building.",
      },
      {
        questionAr: "قبل أمر حذف على عنقود لا تعرفه، العادة المهنية؟",
        questionEn:
          "Before a delete command on an unfamiliar cluster, the professional habit?",
        optionsAr: [
          "الحذف بسرعة قبل التفكير",
          "إطفاء الجهاز",
          "فحص السياق الحالي والتأكد أنه المقصود",
          "تغيير كلمة المرور",
        ],
        optionsEn: [
          "Delete quickly before thinking",
          "Power off the machine",
          "Check the current context and confirm it is the intended one",
          "Change the password",
        ],
        answer: 2,
        explanationAr: "أخطر الحوادث حذف في العنقود الخاطئ.",
        explanationEn:
          "The worst incidents are deletions in the wrong cluster.",
      },
      {
        questionAr: "لماذا kind مناسب للتعلم؟",
        questionEn: "Why is kind suited to learning?",
        optionsAr: [
          "يحتاج خوادم سحابية مدفوعة",
          "يخفي كل الأوامر عنك",
          "يعمل بلا Docker ولا ذاكرة",
          "خفيف وسريع وقابل للحذف وإعادة الصنع",
        ],
        optionsEn: [
          "Needs paid cloud servers",
          "Hides all commands from you",
          "Runs with no Docker and no memory",
          "Light, fast, deletable and recreatable",
        ],
        answer: 3,
        explanationAr: "بيئة آمنة للكسر والتجريب بلا ثمن.",
        explanationEn: "A safe place to break and experiment for free.",
      },
    ],
  },
  {
    slug: "architecture-control-worker",
    titleAr:
      "معمارية Kubernetes: مستوى التحكم (Control Plane) والعقد العاملة (Worker Nodes)",
    titleEn: "Kubernetes architecture: control plane and worker nodes",
    summaryAr:
      "تفهم من يدير العنقود ومن ينفّذ العمل: مستوى تحكم يقرر ويحفظ الحالة، وعقد عاملة تشغّل حاوياتك، وحلقة مصالحة (Reconciliation Loop) لا تنام تقارن المطلوب بالواقع.",
    summaryEn:
      "You learn who manages the cluster and who does the work: a control plane that decides and stores state, worker nodes running your containers, and a tireless reconciliation loop comparing desired with actual.",
    duration: "85 دقيقة",
    source: "https://kubernetes.io/docs/concepts/architecture/",
    prerequisitesAr: [
      "عنقود محلي يعمل من الدرس السابق.",
      "مفهوم الحالة المطلوبة من الدرس الأول.",
    ],
    prerequisitesEn: [
      "A working local cluster from the previous lesson.",
      "The desired-state idea from lesson one.",
    ],
    objectivesAr: [
      "تمييز مكونات مستوى التحكم ووظيفة كل منها.",
      "شرح دور kubelet وحاويات العقدة العاملة.",
      "وصف حلقة المصالحة بمثال سقوط نسخة.",
      "شرح etcd ولماذا هو قلب الحالة.",
      "قراءة مكونات عنقودك المحلي بأمر واحد.",
    ],
    objectivesEn: [
      "Distinguish control-plane components and each one's job.",
      "Explain kubelet and worker-node containers.",
      "Describe the reconciliation loop with a crashed-copy example.",
      "Explain etcd and why it is the heart of state.",
      "Read your local cluster's components with one command.",
    ],
    explanationAr: [
      "تخيّل شركة توصيل: مكتب إدارة يقرر من يوصل ماذا، وسائقون ينفذون. مستوى التحكم (Control Plane) هو المكتب: يستقبل طلباتك ويقرر أين تعمل كل حاوية ويحفظ سجل الشركة. العقد العاملة (Worker Nodes) هي السائقون: أجهزة تشغّل حاوياتك فعلًا. في عنقودك المحلي الجهاز الواحد يقوم بالدورين معًا للتعلم.",
      "في المكتب أربعة موظفين: خادم الواجهة (API Server) هو الباب الوحيد الذي يكلمه الجميع، والمجدوِل (Scheduler) يختار العقدة المناسبة لكل عمل جديد، ومدير المتحكمات (Controller Manager) يراقب ويصلح، وetcd دفتر الشركة الذي يحفظ كل الحالات. لا أحد يتكلم مع الدفتر مباشرة إلا عبر الباب.",
      "على كل عقدة عاملة مشرف اسمه kubelet: يستلم أوامر المكتب ويشغّل الحاويات عبر محرك حاويات (Container Runtime) ويراقب صحتها ويبلغ المكتب. ووكيل شبكة اسمه kube-proxy يوجه حركة الشبكة إلى النسخ الصحيحة. أنت لا تأمر kubelet مباشرة أبدًا؛ تطلب من المكتب وهو يوزع.",
      "سر Kubernetes حلقة المصالحة (Reconciliation Loop): متحكمات تقارن باستمرار بين ما طلبته وما هو واقع، وتتصرف لسد الفرق. طلبت 3 نسخ وسقطت واحدة فالواقع 2، فيصنع المتحكم ثالثة. لا حدث لمرة واحدة بل مراقبة دائمة؛ لهذا يشفى العنقود ذاتيًا وأنت نائم.",
    ],
    explanationEn: [
      "Imagine a delivery company: a management office deciding who delivers what, and drivers executing. The control plane is the office: it receives your requests, decides where each container runs, and keeps the company record. Worker nodes are the drivers: machines actually running your containers. In your local cluster one machine plays both roles for learning.",
      "The office has four staff: the API server is the only door everyone talks through, the scheduler picks the right node for each new job, the controller manager watches and repairs, and etcd is the company ledger storing all state. Nobody talks to the ledger directly except through the door.",
      "On each worker node a supervisor called kubelet receives office orders, runs containers via a container runtime, watches their health, and reports back. A network agent, kube-proxy, routes traffic to the right copies. You never command kubelet directly; you ask the office and it distributes.",
      "Kubernetes' secret is the reconciliation loop: controllers continuously compare what you asked with what is real and act to close the gap. You asked 3 copies, one fell, reality is 2, so the controller makes a third. Not a one-time event but constant watching; that is why the cluster heals itself while you sleep.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: انظر داخل عنقودك",
          en: "Start here: look inside your cluster",
        },
        paragraphs: {
          ar: [
            "مكونات مستوى التحكم تعمل هي نفسها كحاويات داخل عنقودك في مساحة خاصة اسمها kube-system. اعرضها وسترى الأسماء التي شرحنا: apiserver وscheduler وcontroller-manager وetcd.",
            "لا تحذف شيئًا هنا؛ هذه غرفة المحرك. النظر فقط في هذا الدرس.",
          ],
          en: [
            "Control-plane components themselves run as containers inside your cluster in a special namespace called kube-system. List them and you will see the names we explained: apiserver, scheduler, controller-manager, etcd.",
            "Delete nothing here; this is the engine room. Looking only in this lesson.",
          ],
        },
        code: {
          language: "bash",
          snippet: "kubectl get pods -n kube-system",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) kubectl رسولك. (2) get pods اعرض الوحدات العاملة المسماة Pod وسنشرحها الدرس القادم. (3) ‎-n kube-system‎ يعني في مساحة النظام الخاصة لا مساحتك. النتيجة أسماء المكونات وحالتها Running أي تعمل. لاحظ أن المدير نفسه يعمل بنفس تقنية ما يديره.",
            en: "Line by line: (1) kubectl is your messenger. (2) get pods lists running units called Pods, explained next lesson. (3) -n kube-system means in the system's special namespace, not yours. The result names the components with status Running. Notice the manager itself runs on the same technology it manages.",
          },
          expectedOutput:
            "NAME                                      READY   STATUS\nkube-apiserver-sanad-control-plane        1/1     Running\netcd-sanad-control-plane                  1/1     Running\nkube-scheduler-sanad-control-plane        1/1     Running",
        },
      },
      {
        title: {
          ar: "رحلة طلب واحد",
          en: "Journey of one request",
        },
        paragraphs: {
          ar: [
            "عندما تطلب تشغيل نسخة، يمر طلبك بالباب فيتحقق من هويتك وصلاحيتك ويحفظ الطلب في الدفتر، ثم يختار المجدوِل عقدة، ثم يشغّل kubelet الحاوية ويبلغ عن صحتها. كل خطوة مسجلة وقابلة للفحص.",
            "إن تعطل مكوّن واحد لم ينهار كل شيء: الحاويات العاملة تستمر، لكن قرارات جديدة تتوقف حتى يعود المكتب. لهذا في الإنتاج مستوى التحكم مكرر على أجهزة كثيرة.",
          ],
          en: [
            "When you request a copy, your request passes the door, which checks identity and permission and saves it in the ledger; then the scheduler picks a node; then kubelet runs the container and reports health. Every step is recorded and inspectable.",
            "If one component fails, not everything collapses: running containers continue, but new decisions pause until the office returns. That is why production control planes are replicated across machines.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get componentstatuses 2>/dev/null || kubectl cluster-info\nkubectl get nodes -o wide",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اسأل عن صحة المكونات أو معلومات العنقود بديلًا. (2) اعرض العقد بتفاصيل أوسع ‎-o wide‎: العنوان والإصدار ونظام التشغيل. عادة الفحص قبل العمل: مكتب سليم وعقد جاهزة.",
            en: "Line by line: (1) ask component health, or cluster info as fallback. (2) list nodes with wider detail -o wide: address, version, OS. The pre-work check habit: healthy office, ready nodes.",
          },
          expectedOutput:
            "NAME                  STATUS   ROLES           VERSION\nsanad-control-plane   Ready    control-plane   v1.31.0",
        },
        table: {
          title: {
            ar: "قرار: من المسؤول عن ماذا؟",
            en: "Decision: who is responsible for what?",
          },
          headers: {
            ar: ["المهمة", "المسؤول", "ملاحظة"],
            en: ["Task", "Owner", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "استقبال الطلبات والتحقق",
                "API Server",
                "الباب الوحيد",
              ],
              cellsEn: [
                "Receiving and checking requests",
                "API Server",
                "The only door",
              ],
            },
            {
              cellsAr: [
                "اختيار عقدة لعمل جديد",
                "Scheduler",
                "بحسب الموارد والقواعد",
              ],
              cellsEn: [
                "Choosing a node for new work",
                "Scheduler",
                "By resources and rules",
              ],
            },
            {
              cellsAr: ["حفظ كل الحالات", "etcd", "دفتر العنقود"],
              cellsEn: ["Storing all state", "etcd", "The cluster ledger"],
            },
            {
              cellsAr: ["تشغيل الحاويات ومراقبتها", "kubelet", "على كل عقدة"],
              cellsEn: [
                "Running and watching containers",
                "kubelet",
                "On every node",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حلقة المصالحة بمثال حي",
          en: "The reconciliation loop, live",
        },
        paragraphs: {
          ar: [
            "سنرى الحلقة تعمل في درس النشر عندما نحذف نسخة فتعود وحدها. الآن افهم الفكرة: المتحكم لا ينفذ أمرك مرة وينسى، بل يحرس وصفك دائمًا. الفرق بين أمر ووصف هو الفرق بين طباخ تناديه كل مرة ومدير مطبخ يحافظ على القائمة.",
            "لذلك تعديل الوصف هو طريقتك في التغيير: غيّر العدد من 3 إلى 5 فيتحرك الواقع نحو وصفك الجديد دون أوامر إضافية.",
          ],
          en: [
            "You will see the loop live in the deployment lesson when we delete a copy and it returns alone. For now grasp the idea: the controller does not execute once and forget; it guards your description forever. The difference between a command and a description is a cook you call each time versus a kitchen manager maintaining the menu.",
            "So editing the description is how you change things: change the count from 3 to 5 and reality moves toward your new description with no extra commands.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# desired: 3   actual: 2   -> controller creates 1\n# desired: 5   actual: 3   -> controller creates 2\n# desired: 1   actual: 5   -> controller removes 4",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) المطلوب 3 والواقع 2 فيصنع المتحكم واحدة. (2) رفعت المطلوب إلى 5 فيصنع اثنتين. (3) خفضته إلى 1 فيزيل أربعًا. ثلاث حالات وقاعدة واحدة: سد الفرق بين الوصف والواقع دائمًا.",
            en: "Line by line: (1) desired 3, actual 2, controller creates one. (2) you raised desired to 5, it creates two. (3) you lowered to 1, it removes four. Three cases, one rule: always close the gap between description and reality.",
          },
          expectedOutput: "desired == actual  (loop keeps it true)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ملاحظة: عقدة واحدة للتعلم فقط",
            en: "Note: one node is for learning only",
          },
          body: {
            ar: "عنقودك المحلي عقدة واحدة تقوم بكل الأدوار. في الإنتاج مستوى التحكم مكرر والعقد كثيرة، لكن المفاهيم والأوامر نفسها تمامًا.",
            en: "Your local cluster is one node playing all roles. In production the control plane is replicated and nodes are many, but concepts and commands are identical.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الكلام مع etcd مباشرة",
          en: "Mistake: talking to etcd directly",
        },
        body: {
          ar: "كل شيء عبر API Server؛ تجاوزه يكسر التحقق والصلاحيات.",
          en: "Everything goes through the API server; bypassing it breaks checks and permissions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن أن المجدوِل يشغّل الحاويات",
          en: "Mistake: thinking the scheduler runs containers",
        },
        body: {
          ar: "المجدوِل يختار العقدة فقط، وkubelet يشغّل ويراقب.",
          en: "The scheduler only picks the node; kubelet runs and watches.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حذف مكونات kube-system للتجريب",
          en: "Mistake: deleting kube-system components to experiment",
        },
        body: {
          ar: "هذه غرفة المحرك؛ جرّب في مساحتك أنت.",
          en: "That is the engine room; experiment in your own namespace.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جولة في غرفة المحرك",
          en: "Exercise: engine-room tour",
        },
        prompt: {
          ar: "اعرض مكونات kube-system وحدد الأربعة الكبار واكتب وظيفة كل بجملة.",
          en: "List kube-system components, identify the big four, and write each one's job in a sentence.",
        },
        requirements: {
          ar: ["لا تحذف ولا تعدّل شيئًا.", "اربط كل اسم بوظيفته من الدرس."],
          en: [
            "Delete and modify nothing.",
            "Match each name to its lesson job.",
          ],
        },
        hint: {
          ar: "ابحث عن apiserver وetcd وscheduler وcontroller.",
          en: "Look for apiserver, etcd, scheduler, controller.",
        },
        solution: {
          language: "bash",
          code: "kubectl get pods -n kube-system\nkubectl get nodes -o wide",
          explanation: {
            ar: "رأيت المدير يعمل كحاويات داخل ما يديره.",
            en: "You saw the manager running as containers inside what it manages.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اشرح الحلقة لصديق",
          en: "Exercise: explain the loop to a friend",
        },
        prompt: {
          ar: "اكتب شرحًا من ثلاث جمل لحلقة المصالحة بمثال مطعم أو توصيل، دون مصطلحات إنجليزية إلا اسم الحلقة.",
          en: "Write a three-sentence explanation of the reconciliation loop with a restaurant or delivery example, no English terms except the loop's name.",
        },
        requirements: {
          ar: ["مثال من الحياة اليومية.", "اذكر المطلوب والواقع والفرق."],
          en: ["An everyday example.", "Mention desired, actual, and the gap."],
        },
        hint: {
          ar: "مدير يحافظ على عدد طاولات جاهزة.",
          en: "A manager keeping a number of tables ready.",
        },
        solution: {
          language: "bash",
          code: "# desired tables: 10, ready now: 8 -> prepare 2",
          explanation: {
            ar: "إن شرحت بلا مصطلحات فقد فهمت حقًا.",
            en: "If you explained without jargon, you truly understood.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستوى التحكم يقرر ويحفظ، والعقد العاملة تنفّذ.",
      "API Server الباب الوحيد وetcd دفتر الحالة.",
      "المجدوِل يختار العقدة وkubelet يشغّل ويراقب.",
      "حلقة المصالحة تسد الفرق بين المطلوب والواقع دائمًا.",
      "عنقود التعلم عقدة واحدة بكل الأدوار.",
    ],
    takeawaysEn: [
      "The control plane decides and stores; worker nodes execute.",
      "The API server is the only door; etcd is the state ledger.",
      "The scheduler picks the node; kubelet runs and watches.",
      "The reconciliation loop always closes the desired-actual gap.",
      "The learning cluster is one node with all roles.",
    ],
    glossary: [
      {
        term: "Control plane",
        definition: {
          ar: "مستوى التحكم: مكتب إدارة العنقود.",
          en: "The cluster management office.",
        },
      },
      {
        term: "Worker node",
        definition: {
          ar: "عقدة عاملة: جهاز يشغّل حاوياتك.",
          en: "Machine running your containers.",
        },
      },
      {
        term: "etcd",
        definition: {
          ar: "دفتر موزع يحفظ حالة العنقود كلها.",
          en: "Distributed ledger storing all cluster state.",
        },
      },
      {
        term: "Scheduler",
        definition: {
          ar: "مجدوِل: يختار العقدة لكل عمل جديد.",
          en: "Picks the node for each new job.",
        },
      },
      {
        term: "Reconciliation loop",
        definition: {
          ar: "حلقة مصالحة: مقارنة المطلوب بالواقع وسد الفرق.",
          en: "Comparing desired with actual and closing the gap.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: architecture\nkubectl get pods -n kube-system\nkubectl get nodes -o wide\n# Office decides, workers execute, loop reconciles.",
    quiz: [
      {
        questionAr: "طلبت 3 نسخ فعملت 2 بعد سقوط واحدة. من يصنع الثالثة؟",
        questionEn:
          "You asked 3 copies, 2 run after one fell. Who makes the third?",
        optionsAr: [
          "متحكم يراقب الفرق بين المطلوب والواقع",
          "أنت يدويًا حتمًا",
          "المجدوِل وحده بلا متحكم",
          "etcd بنفسه يشغّل حاوية",
        ],
        optionsEn: [
          "A controller watching the desired-actual gap",
          "You, manually, necessarily",
          "The scheduler alone, no controller",
          "etcd itself runs a container",
        ],
        answer: 0,
        explanationAr: "حلقة المصالحة تسد الفرق تلقائيًا.",
        explanationEn: "The reconciliation loop closes the gap automatically.",
      },
      {
        questionAr: "أين تُحفظ حالة العنقود كلها؟",
        questionEn: "Where is all cluster state stored?",
        optionsAr: [
          "في جهازك المحلي فقط",
          "في etcd عبر API Server",
          "داخل كل حاوية نسخة",
          "في اسم العنقود",
        ],
        optionsEn: [
          "Only on your local machine",
          "In etcd, through the API server",
          "A copy inside each container",
          "In the cluster name",
        ],
        answer: 1,
        explanationAr: "etcd الدفتر والباب الوحيد API Server.",
        explanationEn: "etcd is the ledger; the API server is the only door.",
      },
      {
        questionAr: "عمل جديد يحتاج عقدة فيها ذاكرة كافية. من يختار؟",
        questionEn: "New work needs a node with enough memory. Who chooses?",
        optionsAr: [
          "kubelet على عقدة عشوائية",
          "أنت دائمًا بالاسم",
          "المجدوِل Scheduler",
          "السجل Registry",
        ],
        optionsEn: [
          "kubelet on a random node",
          "You, always by name",
          "The scheduler",
          "The registry",
        ],
        answer: 2,
        explanationAr: "الاختيار وظيفة المجدوِل بحسب الموارد والقواعد.",
        explanationEn:
          "Choosing is the scheduler's job by resources and rules.",
      },
      {
        questionAr: "تعطل مستوى التحكم مؤقتًا. ماذا يحدث للحاويات العاملة؟",
        questionEn:
          "The control plane fails briefly. What happens to running containers?",
        optionsAr: [
          "تتوقف كلها فورًا",
          "تُحذف بياناتها",
          "تتحول لآلات افتراضية",
          "تستمر تعمل لكن قرارات جديدة تتوقف",
        ],
        optionsEn: [
          "They all stop immediately",
          "Their data is deleted",
          "They become virtual machines",
          "They keep running but new decisions pause",
        ],
        answer: 3,
        explanationAr: "المكتب مغلق مؤقتًا والسائقون يكملون جولاتهم.",
        explanationEn:
          "The office is briefly closed; drivers finish their rounds.",
      },
    ],
  },
  {
    slug: "first-pod-yaml",
    titleAr: "أول Pod: أصغر وحدة تشغيل وملف YAML سطرًا سطرًا",
    titleEn: "Your first Pod: the smallest running unit and YAML line by line",
    summaryAr:
      "تصنع أول وحدة تشغيل حقيقية: Pod يحمل حاوية ويب، بملف YAML نشرح كل سطر فيه بلغة بسيطة، وتطبّقه وتراه يعمل وتطلب منه صفحة ثم تحذفه.",
    summaryEn:
      "You create your first real running unit: a Pod holding a web container, with a YAML file explained line by line in plain language; you apply it, see it run, fetch a page from it, then delete it.",
    duration: "95 دقيقة",
    source: "https://kubernetes.io/docs/concepts/workloads/pods/",
    prerequisitesAr: [
      "عنقود محلي يعمل ومعمارية أساسية.",
      "لا خبرة YAML سابقة: نشرح الصيغة من الصفر.",
    ],
    prerequisitesEn: [
      "Working local cluster and basic architecture.",
      "No prior YAML: we explain the format from zero.",
    ],
    objectivesAr: [
      "شرح Pod وعلاقته بالحاوية.",
      "قراءة YAML: مفاتيح وقيم ومسافات بادئة وقوائم.",
      "كتابة ملف Pod كامل وتطبيقه بـkubectl apply.",
      "فحص Pod: get وdescribe وlogs وطلب صفحة منه.",
      "فهم أن Pod عابر لا يُصلح نفسه وحده.",
    ],
    objectivesEn: [
      "Explain a Pod and its relation to a container.",
      "Read YAML: keys, values, indentation, and lists.",
      "Write a complete Pod file and apply it with kubectl apply.",
      "Inspect a Pod: get, describe, logs, and fetch a page.",
      "Understand a Pod is transient and does not heal itself alone.",
    ],
    explanationAr: [
      "Kubernetes لا يشغّل حاويات مفردة مباشرة، بل يغلّفها في وحدة اسمها Pod. تخيّل Pod غرفة صغيرة فيها حاوية واحدة غالبًا، وقد تسكنها حاويات مساعدة تتشارك الشبكة والتخزين كزملاء غرفة. الغرفة هي وحدة الجدولة والحياة: تُصنع وتُحذف كاملة، وإن ماتت لا تعود بنفس الاسم والعنوان.",
      "تصف Pod في ملف YAML، وهي صيغة كتابة بسيطة: مفتاح ثم نقطتان ثم قيمة، والمسافات البادئة (Indentation) تعني «هذا داخل ذاك»، والشرطة تعني عنصرًا في قائمة. لا أقواس معقدة، لكن المسافات قانون صارم: استخدم مسافات لا زر Tab، وحافظ على المحاذاة.",
      "كل ملف كائن في Kubernetes له أربعة أجزاء تتكرر دائمًا: apiVersion أي إصدار الواجهة، وkind أي نوع الكائن، وmetadata أي بيانات تعريفية كالاسم، وspec أي المواصفات المطلوبة. احفظ هذا الهيكل وستقرأ أي ملف في الكورس مهما كبر.",
      "Pod وحده هش: إن سقطت عقدته أو حُذف لم يعد أحد يصنع بديله، لأن لا متحكم يحرسه. لذلك في الحياة الحقيقية لا تصنع Pod مباشرة غالبًا، بل تطلب من متحكم كـDeployment أن يحرس نسخًا منه، وهو درس قريب. اليوم نصنع Pod يدويًا لتفهم الأساس الذي يقف عليه كل شيء.",
    ],
    explanationEn: [
      "Kubernetes does not run bare containers directly; it wraps them in a unit called a Pod. Imagine a Pod as a small room usually holding one container, possibly helper roommates sharing network and storage. The room is the scheduling and life unit: created and deleted whole, and if it dies it never returns with the same name and address.",
      "You describe a Pod in a YAML file, a simple writing format: a key, a colon, a value; indentation means “this is inside that”; a dash means a list item. No complex brackets, but spaces are strict law: use spaces, never Tab, and keep alignment.",
      "Every object file in Kubernetes has four ever-repeating parts: apiVersion (interface version), kind (object type), metadata (identity data like the name), and spec (the desired specification). Memorize this skeleton and you can read any file in the course however large.",
      "A lone Pod is fragile: if its node falls or it is deleted, nobody makes a replacement, because no controller guards it. So in real life you rarely create Pods directly; you ask a controller like a Deployment to guard copies of it—a near lesson. Today we hand-make a Pod to understand the foundation everything stands on.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ملف Pod صغير كامل",
          en: "Start here: a small complete Pod file",
        },
        paragraphs: {
          ar: [
            "هذا أصغر ملف Pod مفيد: خادم ويب nginx في حاوية واحدة. انسخه كما هو إلى ملف اسمه pod.yaml. كل سطر مشروح تحت المثال، فلا تحفظ بل افهم.",
            "بعد أن يعمل، غيّر قيمة واحدة: اسم الصورة إلى nginx:1.26-alpine وطبّق مجددًا ولاحظ ماذا يقول Kubernetes عن تغيير Pod قائم.",
          ],
          en: [
            "This is the smallest useful Pod file: an nginx web server in one container. Copy it exactly into pod.yaml. Every line is explained under the example, so understand rather than memorize.",
            "Once it works, change one value: the image to nginx:1.26-alpine, apply again, and notice what Kubernetes says about changing an existing Pod.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: v1\nkind: Pod\nmetadata:\n  name: store-web\nspec:\n  containers:\n    - name: web\n      image: nginx:1.27-alpine\n      ports:\n        - containerPort: 80",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion: v1 إصدار واجهة هذا النوع. (2) kind: Pod نوع الكائن: غرفة تشغيل. (3) metadata بداية بيانات التعريف. (4) name: store-web اسم الغرفة، ومسافتان قبلها تعني أنها داخل metadata. (5) spec بداية المواصفات المطلوبة. (6) containers قائمة الحاويات داخل الغرفة. (7) شرطة تعني عنصرًا أول في القائمة واسمه web. (8) image الصورة التي تُصنع منها الحاوية بإصدار مثبّت. (9) ports قائمة المنافذ. (10) containerPort: 80 الحاوية تستمع على المنفذ 80.",
            en: "Line by line: (1) apiVersion: v1, this type's interface version. (2) kind: Pod, the object type: a running room. (3) metadata starts identity data. (4) name: store-web, the room's name; two spaces mean it is inside metadata. (5) spec starts the desired specification. (6) containers, the list of containers in the room. (7) the dash is the first list item, named web. (8) image, the pinned image the container is made from. (9) ports, the port list. (10) containerPort: 80, the container listens on port 80.",
          },
          expectedOutput: "pod/store-web created",
        },
      },
      {
        title: {
          ar: "طبّق وافحص واطلب صفحة",
          en: "Apply, inspect, fetch a page",
        },
        paragraphs: {
          ar: [
            "الأمر apply يعني: اقرأ الملف واجعل الواقع يطابقه. ثم get يعرض الحالة، وdescribe يعرض التفاصيل والأحداث، وlogs يعرض سجل الحاوية. هذه الثلاثية عدّة فحصك اليومية.",
            "لطلب صفحة من Pod دون كشفه للعالم، نمرر منفذًا مؤقتًا من جهازك إليه بـport-forward ثم نزوره بالمتصفح أو curl.",
          ],
          en: [
            "The apply command means: read the file and make reality match it. Then get shows status, describe shows details and events, logs shows the container log. This trio is your daily inspection kit.",
            "To fetch a page from the Pod without exposing it to the world, we forward a temporary port from your machine with port-forward, then visit it with a browser or curl.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl apply -f pod.yaml\nkubectl get pods\nkubectl logs store-web\nkubectl port-forward pod/store-web 8080:80\ncurl http://localhost:8080",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) طبّق ملف pod.yaml على العنقود. (2) اعرض الـPods وحالتها؛ انتظر Running. (3) اعرض سجل حاوية store-web لترى بدء nginx. (4) مرّر منفذ جهازك 8080 إلى منفذ الحاوية 80 مؤقتًا، واتركه يعمل في طرفية. (5) في طرفية ثانية اطلب الصفحة؛ سترى عنوان Welcome to nginx حرفيًا.",
            en: "Line by line: (1) apply pod.yaml to the cluster. (2) list Pods and status; wait for Running. (3) show store-web's container log to see nginx start. (4) forward your machine's 8080 to the container's 80 temporarily, leaving it running in one terminal. (5) in a second terminal fetch the page; you will see the Welcome to nginx title literally.",
          },
          expectedOutput:
            "pod/store-web created\nNAME        READY   STATUS    RESTARTS   AGE\nstore-web   1/1     Running   0          20s\n<title>Welcome to nginx!</title>",
        },
        table: {
          title: {
            ar: "قرار: Pod مباشر أم عبر متحكم؟",
            en: "Decision: direct Pod or via a controller?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تجربة سريعة وتعلم", "Pod مباشر", "بساطة فورية"],
              cellsEn: [
                "Quick experiment and learning",
                "Direct Pod",
                "Immediate simplicity",
              ],
            },
            {
              cellsAr: [
                "خدمة يجب أن تبقى حية",
                "Deployment يحرس Pods",
                "إصلاح ذاتي وتحديث",
              ],
              cellsEn: [
                "Service that must stay alive",
                "Deployment guarding Pods",
                "Self-healing and updates",
              ],
            },
            {
              cellsAr: ["مهمة تنتهي ثم تقف", "Job", "إتمام لا استمرار"],
              cellsEn: [
                "Task that finishes then stops",
                "Job",
                "Completion, not continuity",
              ],
            },
            {
              cellsAr: [
                "حاوية مساعدة بجانب رئيسية",
                "نفس Pod",
                "شبكة وتخزين مشتركان",
              ],
              cellsEn: [
                "Helper beside a main container",
                "Same Pod",
                "Shared network and storage",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "احذف وتأمل الهشاشة",
          en: "Delete and reflect on fragility",
        },
        paragraphs: {
          ar: [
            "احذف Pod ثم اعرض القائمة: فراغ. لا أحد أعاده لأن لا حارس له. هذا ليس عيبًا بل درس تصميم: الوحدات عابرة والمتحكمات تحرسها، وسنبني الحارس بعد درسين.",
            "احتفظ بملف pod.yaml في مستودعك؛ الملف هو الأصل القابل لإعادة الصنع، وPod نفسه نسخة عابرة منه.",
          ],
          en: [
            "Delete the Pod and list again: empty. Nobody restored it because it has no guardian. This is not a flaw but a design lesson: units are transient and controllers guard them; we build the guardian in two lessons.",
            "Keep pod.yaml in your repository; the file is the recreatable source, the Pod a transient copy of it.",
          ],
        },
        code: {
          language: "bash",
          snippet: "kubectl delete -f pod.yaml\nkubectl get pods",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) احذف ما وصفه الملف نفسه، وهي طريقة نظيفة لا تعتمد على تذكّر الأسماء. (2) اعرض الـPods فتجد رسالة لا موارد. الفراغ هنا هو الدرس: بلا متحكم لا إصلاح ذاتي.",
            en: "Line by line: (1) delete what the file described, a clean way not depending on remembering names. (2) list Pods and find no resources. The emptiness is the lesson: without a controller, no self-healing.",
          },
          expectedOutput:
            'pod "store-web" deleted\nNo resources found in default namespace.',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المسافات قانون YAML",
            en: "Tip: spaces are YAML law",
          },
          body: {
            ar: "أغلب أخطاء المبتدئين محاذاة خاطئة أو Tab. عند خطأ تحليل، انظر أولًا إلى المسافات البادئة حول السطر المذكور في الرسالة.",
            en: "Most beginner errors are wrong alignment or a Tab. On a parse error, first inspect indentation around the line named in the message.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Tab بدل المسافات في YAML",
          en: "Mistake: Tab instead of spaces in YAML",
        },
        body: {
          ar: "YAML يرفض Tab في المسافات البادئة؛ اضبط محررك على مسافتين.",
          en: "YAML rejects Tab indentation; set your editor to two spaces.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة بلا إصدار مثبّت",
          en: "Mistake: image with no pinned version",
        },
        body: {
          ar: "latest يتغير تحتك بلا علمك؛ ثبّت الإصدار دائمًا.",
          en: "latest changes under you silently; always pin the version.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ظن أن Pod المحذوف سيعود وحده",
          en: "Mistake: expecting a deleted Pod to return alone",
        },
        body: {
          ar: "بلا متحكم يحرسه لا عودة؛ الحارس درس قادم.",
          en: "With no guardian controller there is no return; the guardian is a coming lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Pod باسمك",
          en: "Exercise: a Pod with your name",
        },
        prompt: {
          ar: "انسخ ملف الدرس وغيّر الاسم إلى اسمك والصورة إلى nginx:1.27-alpine وطبّق وافحص ثم احذف بالملف.",
          en: "Copy the lesson file, change the name to yours and image to nginx:1.27-alpine, apply, inspect, then delete by file.",
        },
        requirements: {
          ar: ["الحالة Running قبل الحذف.", "سجّل مخرجات get حرفيًا."],
          en: [
            "Status Running before deletion.",
            "Record get output literally.",
          ],
        },
        hint: {
          ar: "غيّر قيمتين فقط لا الهيكل.",
          en: "Change two values only, not the skeleton.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f pod.yaml\nkubectl get pods\nkubectl describe pod store-web\nkubectl delete -f pod.yaml",
          explanation: {
            ar: "هيكل ثابت وقيم تتغير؛ هكذا تُقرأ كل ملفات الكورس.",
            en: "Fixed skeleton, changing values; so are all course files read.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكسر YAML وأصلحه",
          en: "Exercise: break YAML and fix it",
        },
        prompt: {
          ar: "أدخل Tab أو محاذاة خاطئة عمدًا وطبّق واقرأ رسالة الخطأ ثم أصلح وطبّق بنجاح.",
          en: "Deliberately add a Tab or wrong alignment, apply, read the error, fix it, and apply successfully.",
        },
        requirements: {
          ar: ["انسخ رسالة الخطأ حرفيًا.", "اشرح بجملة سبب الرفض."],
          en: [
            "Copy the error literally.",
            "Explain the rejection in one sentence.",
          ],
        },
        hint: {
          ar: "الرسالة تذكر السطر غالبًا.",
          en: "The message usually names the line.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f pod.yaml   # error: mapping values are not allowed\n# fix indentation to two spaces, then:\nkubectl apply -f pod.yaml",
          explanation: {
            ar: "رأيت خطأ المحاذاة آمنًا فستعرفه فورًا لاحقًا.",
            en: "You met the alignment error safely and will spot it instantly later.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Pod غرفة تشغيل تحمل حاوية أو أكثر تتشارك الشبكة.",
      "YAML مفاتيح وقيم ومسافات بادئة وقوائم بشرطة.",
      "كل كائن: apiVersion وkind وmetadata وspec.",
      "apply يجعل الواقع يطابق الملف، والملف هو الأصل.",
      "Pod وحده هش؛ المتحكمات تحرس النسخ.",
    ],
    takeawaysEn: [
      "A Pod is a running room holding one or more containers sharing network.",
      "YAML is keys, values, indentation, and dash lists.",
      "Every object: apiVersion, kind, metadata, spec.",
      "apply makes reality match the file; the file is the source.",
      "A lone Pod is fragile; controllers guard copies.",
    ],
    glossary: [
      {
        term: "Pod",
        definition: {
          ar: "وحدة تشغيل تحمل حاوية أو أكثر.",
          en: "Running unit holding one or more containers.",
        },
      },
      {
        term: "YAML",
        definition: {
          ar: "صيغة وصف بسيطة بمفاتيح ومسافات بادئة.",
          en: "Simple description format with keys and indentation.",
        },
      },
      {
        term: "metadata",
        definition: {
          ar: "بيانات تعريف الكائن كالاسم والوسوم.",
          en: "Object identity data like name and labels.",
        },
      },
      {
        term: "spec",
        definition: {
          ar: "المواصفات المطلوبة للكائن.",
          en: "The object's desired specification.",
        },
      },
      {
        term: "apply",
        definition: {
          ar: "أمر يجعل الواقع يطابق ملف الوصف.",
          en: "Command making reality match the description file.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: first Pod\napiVersion: v1\nkind: Pod\nmetadata:\n  name: store-web\nspec:\n  containers:\n    - name: web\n      image: nginx:1.27-alpine\n      ports:\n        - containerPort: 80",
    quiz: [
      {
        questionAr: "حذفت Pod يدويًا فلم يعد. التفسير الصحيح؟",
        questionEn:
          "You deleted a Pod by hand and it did not return. Correct explanation?",
        optionsAr: [
          "لا متحكم يحرسه ليصنع بديلًا",
          "العنقود معطّل حتمًا",
          "YAML لا يعمل مرتين",
          "الحاويات لا تُحذف أبدًا",
        ],
        optionsEn: [
          "No controller guards it to make a replacement",
          "The cluster is certainly broken",
          "YAML never works twice",
          "Containers are never deleted",
        ],
        answer: 0,
        explanationAr: "الإصلاح الذاتي عمل متحكم، وPod وحده بلا حارس.",
        explanationEn:
          "Self-healing is a controller's job; a lone Pod has no guardian.",
      },
      {
        questionAr: "في YAML، ماذا تعني المسافات البادئة قبل name؟",
        questionEn: "In YAML, what do the spaces before name mean?",
        optionsAr: [
          "زخرفة اختيارية",
          "أن name داخل القسم الذي فوقه",
          "تعليق مخفي",
          "خطأ دائمًا",
        ],
        optionsEn: [
          "Optional decoration",
          "name is inside the section above it",
          "A hidden comment",
          "Always an error",
        ],
        answer: 1,
        explanationAr: "المحاذاة هي البنية في YAML.",
        explanationEn: "Alignment is structure in YAML.",
      },
      {
        questionAr: "حاويتان يجب أن تتشاركا الشبكة والتخزين كزملاء. مكانهما؟",
        questionEn:
          "Two containers must share network and storage as roommates. Their place?",
        optionsAr: [
          "عنقودان منفصلان",
          "نفس الصورة حتمًا",
          "نفس Pod",
          "جهازك المحلي فقط",
        ],
        optionsEn: [
          "Two separate clusters",
          "Necessarily the same image",
          "The same Pod",
          "Only your local machine",
        ],
        answer: 2,
        explanationAr: "Pod وحدة المشاركة والجدولة معًا.",
        explanationEn: "The Pod is the sharing and scheduling unit together.",
      },
      {
        questionAr: "صورة nginx بلا إصدار في ملف إنتاج. الخطر؟",
        questionEn:
          "An nginx image with no version in a production file. The risk?",
        optionsAr: [
          "تصبح أسرع دائمًا",
          "تُحذف من السجل فورًا",
          "لا خطر إطلاقًا",
          "تتغير النسخة تحتك بلا علمك عند السحب",
        ],
        optionsEn: [
          "It always becomes faster",
          "It is deleted from the registry at once",
          "No risk at all",
          "The version changes under you silently on pull",
        ],
        answer: 3,
        explanationAr: "ثبّت الإصدار لتعرف ما يعمل فعلًا.",
        explanationEn: "Pin the version to know what actually runs.",
      },
    ],
  },
];
