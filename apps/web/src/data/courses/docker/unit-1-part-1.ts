import type { CourseLesson } from "@/data/course-types";

export const dockerUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-container-app-server",
    titleAr:
      "ما التطبيق والخادم والحاوية؟ (Application, Server, Container) بلغة بسيطة من الصفر",
    titleEn:
      "What are an application, a server, and a container? Plain words from zero",
    summaryAr:
      "نبدأ من الصفر تمامًا: التطبيق (Application) برنامج يفعل مهمة، والخادم (Server) حاسوب أو برنامج يرد على طلبات، والحاوية (Container) صندوق معزول يشغّل التطبيق بكل ما يحتاجه. تفهم مشكلة «يعمل على جهازي» ولماذا تحلّها الحاويات قبل أي أمر.",
    summaryEn:
      "From absolute zero: an application is a program doing a job, a server is a computer or program answering requests, and a container is an isolated box running the app with everything it needs. You understand the 'works on my machine' problem before any command.",
    duration: "55 دقيقة",
    source: "https://docs.docker.com/get-started/docker-overview/",
    prerequisitesAr: [
      "لا متطلبات: لا تحتاج خبرة برمجة سابقة، فقط حاسوب وفضول.",
      "موضع الكورس: أول كورسات DevOps، قبل CI/CD وKubernetes.",
    ],
    prerequisitesEn: [
      "No prerequisites: no prior programming needed, just a computer and curiosity.",
      "Course placement: first DevOps course, before CI/CD and Kubernetes.",
    ],
    objectivesAr: [
      "تعريف التطبيق والخادم والعميل بكلماتك.",
      "شرح مشكلة «يعمل على جهازي» وسببها.",
      "تعريف الحاوية والصورة والفرق بينهما.",
      "مقارنة الحاوية بالآلة الافتراضية بمعايير عملية.",
      "رسم رحلة طلب من متصفح إلى حاوية والعودة.",
    ],
    objectivesEn: [
      "Define application, server, and client in your own words.",
      "Explain the 'works on my machine' problem and its cause.",
      "Define container and image and tell them apart.",
      "Compare containers with virtual machines practically.",
      "Trace a request from browser to container and back.",
    ],
    explanationAr: [
      "التطبيق (Application) برنامج كتبه إنسان ليؤدي مهمة: متجر إلكتروني، أو تطبيق محادثة، أو صفحة تعرض صورًا. كل تطبيق يحتاج أشياء حوله ليعمل: لغة برمجة بإصدار معين، ومكتبات (Libraries) جاهزة يستعين بها، وملفات إعدادات. إن نقص شيء أو اختلف إصداره، توقف التطبيق أو تصرّف بغرابة.",
      "الخادم (Server) كلمة لها معنيان: حاسوب يعمل طوال الوقت ليرد على الناس، أو البرنامج الذي يرد نفسه. والعميل (Client) هو الطالب: متصفحك عميل يطلب صفحة، والخادم يرسلها. حين يقول مطور «نشرت التطبيق على الخادم» فهو وضع برنامجه على حاسوب بعيد يعمل دائمًا ليصل إليه الجميع.",
      "المشكلة الشهيرة: التطبيق يعمل على حاسوب المطور وينكسر على الخادم، لأن إصدار اللغة أو المكتبة مختلف. الحل الذي تقدمه الحاويات (Containers): ضع التطبيق وكل ما يحتاجه داخل صندوق واحد معزول، فيعمل الصندوق نفسه بالطريقة نفسها على أي حاسوب. Docker هو أشهر أداة لبناء هذه الصناديق وتشغيلها.",
      "الصورة (Image) هي قالب الصندوق الجامد: ملف فيه التطبيق واحتياجاته، لا يعمل ولا يتغير. والحاوية (Container) هي نسخة حية تعمل من ذلك القالب. كما أن وصفة الكعكة ليست كعكة: من صورة واحدة تشغّل حاويات كثيرة، وحذف حاوية لا يمس الصورة. هذا الفرق أهم مصطلحين في الكورس كله.",
    ],
    explanationEn: [
      "An application is a program a human wrote to do a job: an online store, a chat app, a page showing photos. Every app needs things around it to run: a programming language at a specific version, ready-made libraries it uses, and configuration files. If something is missing or a version differs, the app stops or behaves strangely.",
      "Server has two meanings: a computer running all the time to answer people, or the answering program itself. The client is the requester: your browser is a client asking for a page, and the server sends it. When a developer says 'I deployed to the server', they put their program on a remote always-on computer everyone can reach.",
      "The famous problem: the app works on the developer's computer and breaks on the server, because a language or library version differs. Containers solve it: put the app and everything it needs in one isolated box, and the same box runs the same way on any computer. Docker is the most popular tool for building and running these boxes.",
      "An image is the frozen template of the box: a file holding the app and its needs; it does not run and does not change. A container is a live running copy of that template. As a cake recipe is not a cake: one image runs many containers, and deleting a container never touches the image. These are the two most important terms in the course.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — رحلة طلب واحد",
          en: "Start here: an easy example first — one request's journey",
        },
        paragraphs: {
          ar: [
            "قبل أي تثبيت، تتبّع بأصبعك رحلة طلب واحد: أنت تفتح متجرًا في متصفحك، فيسافر الطلب عبر الإنترنت إلى خادم، وهناك حاوية فيها تطبيق المتجر ترد بالصفحة. اقرأ الأسطر الأربعة التالية كقصة مرقمة.",
            "لاحظ أن الحاوية لم تُذكر إلا في الخطوة الثالثة: الحاويات لا تغيّر الإنترنت ولا المتصفح، بل تغيّر فقط كيف يعيش التطبيق على الخادم. هذا التركيز يمنع نصف الالتباس الشائع.",
          ],
          en: [
            "Before installing anything, trace one request with your finger: you open a store in your browser, the request travels over the internet to a server, and there a container holding the store app replies with the page. Read the four lines as a numbered story.",
            "Notice the container appears only in step three: containers do not change the internet or the browser, only how the app lives on the server. This focus prevents half the common confusion.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "1) Browser (client)  ->  GET /products\n2) Internet          ->  request travels to the server\n3) Server            ->  container runs the store app\n4) Browser           <-  page arrives: products list",
          explanation: {
            ar: "سطرًا سطرًا: (1) المتصفح عميل يطلب صفحة المنتجات، وكلمة GET تعني «اجلب». (2) الطلب يسافر عبر الشبكة كما تسافر رسالة. (3) على الخادم حاوية تعمل فيها نسخة التطبيق فتجهّز الرد. (4) الرد يعود ويُعرض. غيّر بنفسك: تخيّل الطلب «أضف إلى السلة» وستبقى الخطوات نفسها ويتغير محتوى الرد فقط.",
            en: "Line by line: (1) the browser, a client, asks for the products page; GET means 'fetch'. (2) the request travels the network like a letter. (3) on the server a container runs the app copy and prepares the reply. (4) the reply returns and is displayed. Try changing it: imagine the request is 'add to cart'—the steps stay, only the reply content changes.",
          },
          expectedOutput: "Products page shown in the browser",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الخادم ليس سحرًا",
            en: "Note: a server is not magic",
          },
          body: {
            ar: "الخادم حاسوب عادي غالبًا بنظام Linux يعمل بلا شاشة ولا توقف. حاسوبك نفسه يستطيع أن يكون خادمًا لتجربة اليوم، وهذا ما ستفعله طوال الكورس.",
            en: "A server is usually an ordinary computer running Linux, headless and always on. Your own computer can be a server for today's experiments, which is what you will do all course long.",
          },
        },
      },
      {
        title: {
          ar: "لماذا ينكسر التطبيق عند الانتقال؟",
          en: "Why does an app break when it moves?",
        },
        paragraphs: {
          ar: [
            "التطبيق لا يعيش وحده: يعتمد على إصدار لغة ومكتبات وملفات نظام. هذه الاعتماديات (Dependencies) إن اختلفت بين حاسوبين اختلف السلوك، وأشهر جملة في المهنة: «لكنها تعمل على جهازي!»",
            "الحاوية تحزم الاعتماديات مع التطبيق في صورة واحدة تُختبر مرة وتعمل في كل مكان، فتتحول البيئة من مفاجأة إلى جزء من المنتج نفسه.",
          ],
          en: [
            "An app does not live alone: it depends on a language version, libraries, and system files. If these dependencies differ between two computers, behavior differs—hence the profession's most famous sentence: 'But it works on my machine!'",
            "A container packs the dependencies with the app into one image tested once and running everywhere, turning the environment from a surprise into part of the product itself.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Developer laptop : Python 3.12 + library X v2  -> app works\nOld server       : Python 3.9  + library X v1  -> app crashes\nWith a container : image carries Python 3.12 + X v2 everywhere",
          explanation: {
            ar: "سطرًا سطرًا: (1) على حاسوب المطور الإصدارات حديثة فيعمل التطبيق. (2) على الخادم إصدارات أقدم فينهار. (3) الصورة تحمل الإصدارات الصحيحة معها أينما ذهبت، فلا يهم ما على الخادم أصلًا.",
            en: "Line by line: (1) on the developer laptop versions are new and the app works. (2) on the server versions are old and it crashes. (3) the image carries the right versions wherever it goes, so what is on the server no longer matters.",
          },
          expectedOutput: "Same image, same behavior on laptop and server",
        },
        table: {
          title: {
            ar: "قرار: حاوية أم آلة افتراضية أم تثبيت مباشر؟",
            en: "Decision: container, virtual machine, or direct install?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تشغيل تطبيق باحتياجاته على أي خادم",
                "حاوية",
                "خفيفة وسريعة وقابلة للنقل",
              ],
              cellsEn: [
                "Run an app with its needs on any server",
                "Container",
                "Light, fast, portable",
              ],
            },
            {
              cellsAr: [
                "نظام تشغيل كامل مختلف بنواة خاصة",
                "آلة افتراضية (Virtual Machine)",
                "عزل أقوى بثمن أثقل",
              ],
              cellsEn: [
                "A whole different OS with its own kernel",
                "Virtual machine",
                "Stronger isolation, heavier cost",
              ],
            },
            {
              cellsAr: [
                "أداة نظام واحدة على خادمك الشخصي",
                "تثبيت مباشر",
                "بساطة بلا طبقات",
              ],
              cellsEn: [
                "One system tool on your own server",
                "Direct install",
                "Simplicity, no layers",
              ],
            },
            {
              cellsAr: [
                "تجربة إصدارات متعددة جنبًا إلى جنب",
                "حاويات متعددة",
                "كل نسخة في صندوقها",
              ],
              cellsEn: [
                "Try several versions side by side",
                "Multiple containers",
                "Each version in its own box",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: تشبيه الشحن", en: "Tip: the shipping analogy" },
          body: {
            ar: "اسم «حاوية» من حاويات الشحن: صندوق قياسي تحمله أي سفينة أو شاحنة دون أن تعرف محتواه. صورة Docker صندوق قياسي يحمله أي خادم.",
            en: "The name comes from shipping containers: a standard box any ship or truck carries without knowing its contents. A Docker image is a standard box any server carries.",
          },
        },
      },
      {
        title: {
          ar: "ما الذي يعزل الحاوية فعلًا؟",
          en: "What actually isolates a container?",
        },
        paragraphs: {
          ar: [
            "الحاويات على حاسوب واحد تتشارك نواة نظام التشغيل (Kernel) — قلب النظام الذي يدير العتاد — لكن كل حاوية ترى ملفاتها وعملياتها وشبكتها الخاصة كأنها وحدها. لذلك تبدأ في ثوانٍ وتستهلك قليلًا، بخلاف الآلة الافتراضية التي تشغّل نظامًا كاملًا فوق نظام.",
            "العزل ليس جدارًا مطلقًا: حاوية مخترقة بصلاحيات عالية خطر على المضيف، ولهذا يخصص الكورس درسًا كاملًا للأمن لاحقًا. الآن يكفي أن تعرف أن العزل خفيف وسريع وليس سجنًا منيعًا.",
          ],
          en: [
            "Containers on one computer share the operating system kernel—the core managing hardware—but each sees its own files, processes, and network as if alone. That is why they start in seconds and use little, unlike a virtual machine running a whole OS on top of an OS.",
            "Isolation is not an absolute wall: a compromised container with high privileges endangers the host, which is why the course dedicates a full lesson to security later. For now: isolation is light and fast, not an impregnable prison.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Host computer (one kernel)\n|-- Container A: store app   (own files, own network view)\n|-- Container B: database    (own files, own network view)\n`-- Container C: cache       (own files, own network view)",
          explanation: {
            ar: "سطرًا سطرًا: (1) حاسوب واحد مضيف (Host) بنواة واحدة. (2-4) ثلاث حاويات تتشارك النواة وتفترق في الملفات والشبكة. جرّب ذهنيًا: أوقف حاوية المتجر، تبقى قاعدة البيانات تعمل؛ هذا الاستقلال هو قلب الفكرة.",
            en: "Line by line: (1) one host computer with one kernel. (2-4) three containers sharing the kernel, separate in files and network. Try mentally: stop the store container and the database keeps running; that independence is the heart of the idea.",
          },
          expectedOutput: "Three isolated apps sharing one host kernel",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: الحاوية ليست آلة افتراضية صغيرة",
            en: "Warning: a container is not a small VM",
          },
          body: {
            ar: "من يظن الحاوية حاسوبًا كاملًا سيحاول تثبيت خدمات نظام داخلها ويصاب بالإحباط. الحاوية تشغّل تطبيقًا واحدًا عادة، لا نظامًا كاملًا.",
            en: "Whoever thinks a container is a whole computer will try installing system services inside and get frustrated. A container usually runs one application, not a whole system.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين الصورة والحاوية",
          en: "Mistake: confusing image and container",
        },
        body: {
          ar: "الصورة قالب جامد والحاوية نسخة حية؛ تعديل حاوية لا يعدّل صورتها، وحذفها لا يحذف الصورة.",
          en: "The image is a frozen template, the container a live copy; editing a container never edits its image, and deleting it never deletes the image.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن أن الحاوية تحفظ بياناتك للأبد",
          en: "Mistake: assuming a container keeps your data forever",
        },
        body: {
          ar: "ملفات الحاوية تختفي بحذفها؛ البيانات الدائمة لها حل خاص اسمه الحجوم (Volumes) في درس لاحق.",
          en: "A container's files vanish when it is deleted; permanent data has a dedicated solution called volumes, in a later lesson.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل كل شيء في حاوية واحدة عملاقة",
          en: "Mistake: running everything in one giant container",
        },
        body: {
          ar: "تطبيق وقاعدة وذاكرة في صندوق واحد يفقد العزل وسهولة التحديث؛ صندوق لكل خدمة.",
          en: "App, database, and cache in one box loses isolation and easy updates; one box per service.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم رحلة طلبك",
          en: "Exercise: draw your request journey",
        },
        prompt: {
          ar: "اختر موقعًا تستخدمه يوميًا واكتب رحلة طلب واحد في أربعة أسطر مرقمة: العميل، الشبكة، الخادم والحاوية، الرد.",
          en: "Pick a site you use daily and write one request journey in four numbered lines: client, network, server and container, reply.",
        },
        requirements: {
          ar: ["تسمية العميل والخادم صراحة.", "ذكر أين تعيش الحاوية."],
          en: [
            "Name client and server explicitly.",
            "Say where the container lives.",
          ],
        },
        hint: {
          ar: "ابدأ من متصفحك أو هاتفك.",
          en: "Start from your browser or phone.",
        },
        solution: {
          language: "text",
          code: "1) Phone app (client) -> GET /messages\n2) Internet -> request reaches the chat server\n3) Server -> container runs the chat app, reads database\n4) Phone <- new messages appear",
          explanation: {
            ar: "أربعة أسطر تكفي لرسم أي خدمة ويب تقريبًا.",
            en: "Four lines suffice to sketch almost any web service.",
          },
        },
      },
      {
        title: { ar: "تمرين: صنّف أمثلة", en: "Exercise: classify examples" },
        prompt: {
          ar: "صنّف: ملف تثبيت لعبة على قرصك، اللعبة وهي تعمل، وصفة طبخ مكتوبة، كعكة على الطاولة — أيها صورة وأيها حاوية بتشبيه الكورس؟",
          en: "Classify: a game installer file on your disk, the game while running, a written recipe, a cake on the table—which is image and which container in the course analogy?",
        },
        requirements: {
          ar: ["تعليل كل تصنيف بجملة."],
          en: ["Justify each classification in one sentence."],
        },
        hint: {
          ar: "الجامد قالب، والحي نسخة تعمل.",
          en: "Frozen is template, live is running copy.",
        },
        solution: {
          language: "text",
          code: "Installer file = image (frozen template)\nRunning game   = container (live copy)\nRecipe         = image\nCake           = container",
          explanation: {
            ar: "القالب لا يعمل والنسخة الحية تعمل وتتغير.",
            en: "The template does not run; the live copy runs and changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التطبيق برنامج، والخادم من يرد، والعميل من يطلب.",
      "مشكلة «يعمل على جهازي» سببها اختلاف الاعتماديات.",
      "الصورة قالب جامد والحاوية نسخة حية تعمل منه.",
      "الحاويات تتشارك النواة وتعزل الملفات والشبكة.",
      "صندوق لكل خدمة، والبيانات الدائمة لها حل لاحق.",
    ],
    takeawaysEn: [
      "An app is a program, a server answers, a client asks.",
      "'Works on my machine' is caused by differing dependencies.",
      "Image is the frozen template; container is the live copy.",
      "Containers share the kernel, isolate files and network.",
      "One box per service; permanent data comes later.",
    ],
    glossary: [
      {
        term: "Application",
        definition: {
          ar: "تطبيق: برنامج يؤدي مهمة.",
          en: "A program doing a job.",
        },
      },
      {
        term: "Server",
        definition: {
          ar: "خادم: حاسوب أو برنامج يرد على طلبات.",
          en: "Computer or program answering requests.",
        },
      },
      {
        term: "Client",
        definition: {
          ar: "عميل: من يطلب الخدمة كمتصفحك.",
          en: "Whoever requests, like your browser.",
        },
      },
      {
        term: "Image",
        definition: {
          ar: "صورة: قالب جامد فيه التطبيق واحتياجاته.",
          en: "Frozen template with app and needs.",
        },
      },
      {
        term: "Container",
        definition: {
          ar: "حاوية: نسخة حية تعمل من صورة.",
          en: "Live running copy of an image.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: the whole idea in four lines\n# Image     = frozen template (recipe)\n# Container = live running copy (cake)\n# Next lesson: install Docker and run your first container",
    quiz: [
      {
        questionAr:
          "متجر يعمل على حاسوب المطور وينكسر على الخادم لاختلاف إصدار مكتبة. الحل الجذري؟",
        questionEn:
          "A store works on the developer laptop and breaks on the server over a library version. The root fix?",
        optionsAr: [
          "حزم التطبيق واعتمادياته في صورة حاوية",
          "إعادة تشغيل الخادم يوميًا",
          "شراء خادم أسرع",
          "حذف المكتبة من التطبيق",
        ],
        optionsEn: [
          "Pack app and dependencies into a container image",
          "Restart the server daily",
          "Buy a faster server",
          "Remove the library from the app",
        ],
        answer: 0,
        explanationAr: "الصورة تحمل الإصدارات الصحيحة معها فتختفي فروق البيئة.",
        explanationEn:
          "The image carries the right versions, so environment differences vanish.",
      },
      {
        questionAr: "من صورة واحدة شغّلت ثلاث حاويات ثم حذفت واحدة. ماذا حدث؟",
        questionEn:
          "From one image you ran three containers then deleted one. What happened?",
        optionsAr: [
          "حُذفت الصورة أيضًا",
          "بقيت الصورة والحاويتان تعملان",
          "توقفت الحاويتان الباقيتان",
          "اندمجت الحاويات في واحدة",
        ],
        optionsEn: [
          "The image was deleted too",
          "Image and the other two containers remain",
          "The other two stopped",
          "Containers merged into one",
        ],
        answer: 1,
        explanationAr: "كل حاوية نسخة مستقلة؛ حذفها لا يمس الصورة ولا أخواتها.",
        explanationEn:
          "Each container is independent; deleting it touches neither image nor siblings.",
      },
      {
        questionAr: "لماذا تبدأ الحاوية في ثوانٍ بينما الآلة الافتراضية أبطأ؟",
        questionEn:
          "Why does a container start in seconds while a VM is slower?",
        optionsAr: [
          "لأنها أصغر اسمًا",
          "لأنها تعمل بلا ذاكرة",
          "لأنها تتشارك نواة المضيف ولا تُقلع نظامًا كاملًا",
          "لأنها لا تحتاج تطبيقًا",
        ],
        optionsEn: [
          "Its name is smaller",
          "It uses no memory",
          "It shares the host kernel and boots no whole OS",
          "It needs no application",
        ],
        answer: 2,
        explanationAr: "تشارك النواة يعني بدء عملية لا إقلاع نظام تشغيل.",
        explanationEn:
          "Sharing the kernel means starting a process, not booting an OS.",
      },
      {
        questionAr: "أين تعيش حاوية تطبيق المتجر في رحلة الطلب؟",
        questionEn:
          "Where does the store app container live in the request journey?",
        optionsAr: [
          "داخل متصفح الزائر",
          "في كابل الإنترنت",
          "على هاتف الزائر",
          "على الخادم الذي يرد على الطلبات",
        ],
        optionsEn: [
          "Inside the visitor's browser",
          "In the internet cable",
          "On the visitor's phone",
          "On the server answering requests",
        ],
        answer: 3,
        explanationAr: "الحاوية تعمل على الخادم؛ المتصفح عميل يطلب ويعرض فقط.",
        explanationEn:
          "The container runs on the server; the browser only asks and displays.",
      },
    ],
  },
  {
    slug: "install-docker-first-check",
    titleAr:
      "تثبيت Docker (Install Docker) والتحقق الأول: المحرك والعميل والطرفية",
    titleEn:
      "Installing Docker and your first check: engine, client, and terminal",
    summaryAr:
      "تثبّت Docker Desktop على Windows أو Mac أو Docker Engine على Linux من المصدر الرسمي فقط، وتفهم الطرفية (Terminal) والأمر، وتتحقق أن المحرك يعمل قبل أول حاوية.",
    summaryEn:
      "Install Docker Desktop on Windows/Mac or Docker Engine on Linux from the official source only, understand the terminal and a command, and verify the engine works before your first container.",
    duration: "60 دقيقة",
    source: "https://docs.docker.com/get-started/get-docker/",
    prerequisitesAr: [
      "الدرس السابق: التطبيق والخادم والحاوية والصورة.",
      "صلاحية تثبيت برامج على حاسوبك ومساحة قرص حرة.",
    ],
    prerequisitesEn: [
      "Previous: application, server, container, image.",
      "Permission to install software and free disk space.",
    ],
    objectivesAr: [
      "اختيار طريقة التثبيت الصحيحة لنظامك.",
      "التمييز بين عميل Docker ومحركه.",
      "فتح الطرفية وكتابة أمر وقراءة مخرجاته.",
      "التحقق من الإصدار وحالة المحرك.",
      "تشخيص أشهر أخطاء التثبيت الأولى.",
    ],
    objectivesEn: [
      "Choose the right install method for your OS.",
      "Distinguish Docker client from engine.",
      "Open a terminal, type a command, read output.",
      "Verify version and engine status.",
      "Diagnose the most common first install errors.",
    ],
    explanationAr: [
      "الطرفية (Terminal) نافذة تكتب فيها أوامر نصية للحاسوب بدل النقر. الأمر (Command) كلمة أولى هي اسم البرنامج ثم خيارات تبدأ بشرطة. كل عملنا في الكورس أوامر قصيرة في الطرفية، وستقرأ مخرجاتها سطرًا سطرًا حتى تصبح مألوفة.",
      "Docker قطعتان: العميل (Client) هو أمر docker الذي تكتبه، والمحرك (Engine/Daemon) خدمة تعمل في الخلفية تبني الصور وتشغّل الحاويات. العميل يرسل طلبك للمحرك؛ إن كان المحرك متوقفًا رأيت خطأ اتصال رغم صحة الأمر. على Windows وMac يجمعهما Docker Desktop، وعلى Linux تثبّت المحرك مباشرة.",
      "التثبيت من docs.docker.com فقط: سكربتات «تثبيت بنقرة» من مدونات مجهولة خطر أمني ونسخ قديمة. على Windows تحتاج WSL2 غالبًا — طبقة تشغّل Linux داخل Windows لأن الحاويات تقنية Linux أصلًا — والمثبّت الرسمي يرشدك خطوة بخطوة.",
      "التحقق بثلاثة أسئلة: ما الإصدار؟ هل المحرك يرد؟ هل يستطيع سحب صورة تجريبية؟ أمر docker version يعرض العميل والمحرك معًا، وغياب قسم المحرك يعني أنه لا يعمل بعد. لا تتقدم لأول حاوية قبل نجاح التحقق، فكل خطأ لاحق سيكون غامضًا.",
    ],
    explanationEn: [
      "The terminal is a window where you type text commands instead of clicking. A command starts with the program name, then options beginning with a dash. All our work is short terminal commands whose output you will read line by line until familiar.",
      "Docker is two pieces: the client is the docker command you type; the engine (daemon) is a background service building images and running containers. The client sends your request to the engine; if the engine is stopped you get a connection error despite a correct command. Docker Desktop bundles both on Windows/Mac; on Linux you install the engine directly.",
      "Install only from docs.docker.com: one-click scripts from unknown blogs are a security risk and outdated. On Windows you usually need WSL2—a layer running Linux inside Windows, since containers are a Linux technology—and the official installer guides you step by step.",
      "Verify with three questions: what version? does the engine answer? can it pull a test image? docker version shows client and engine together; a missing engine section means it is not running yet. Do not advance to your first container before verification succeeds, or every later error stays mysterious.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول أمر",
          en: "Start here: easy example first — your first command",
        },
        paragraphs: {
          ar: [
            "افتح الطرفية واكتب الأمر التالي حرفيًا ثم اضغط Enter. هذا كل شيء: سطر واحد يخبرك أن Docker موجود وإصداره.",
          ],
          en: [
            "Open the terminal, type the following command exactly, and press Enter. That is all: one line telling you Docker exists and its version.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker --version",
          explanation: {
            ar: "سطرًا سطرًا: (1) كلمة docker اسم البرنامج (العميل). و--version خيار يطلب رقم الإصدار بدل تنفيذ مهمة. شرطتان قبل الكلمة عادة الخيارات الطويلة. جرّب تغييرًا واحدًا: اكتب docker --help وسترى قائمة كل الأوامر التي سنتعلمها.",
            en: "Line by line: (1) docker is the program name (the client). --version is an option asking for the version number instead of doing a task. Two dashes mark long options. Try one change: docker --help lists every command we will learn.",
          },
          expectedOutput: "Docker version 27.x.x, build xxxxxxx",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختلاف الأرقام طبيعي",
            en: "Note: different numbers are normal",
          },
          body: {
            ar: "رقم إصدارك سيختلف عن المثال؛ المهم ظهور سطر يبدأ بـDocker version لا رسالة «command not found».",
            en: "Your version number will differ; what matters is a line starting with Docker version, not 'command not found'.",
          },
        },
      },
      {
        title: { ar: "التثبيت بحسب نظامك", en: "Installing for your system" },
        paragraphs: {
          ar: [
            "Windows وMac: نزّل Docker Desktop من الموقع الرسمي وثبّته ثم شغّله وانتظر أيقونة الحوت تستقر. Linux: اتبع صفحة التثبيت الرسمية لتوزيعتك (Ubuntu/Debian/Fedora) ثم أضف مستخدمك لمجموعة docker وأعد تسجيل الدخول.",
            "مجموعة docker على Linux تمنح صلاحية مخاطبة المحرك دون sudo كل مرة؛ وهي عمليًا صلاحية قوية تعادل مدير النظام، فلا تضف إليها إلا حسابك الموثوق.",
          ],
          en: [
            "Windows/Mac: download Docker Desktop from the official site, install, launch, and wait for the whale icon to settle. Linux: follow the official install page for your distribution, add your user to the docker group, and log in again.",
            "The docker group on Linux lets you talk to the engine without sudo each time; it is effectively powerful, near-admin privilege, so add only your trusted account.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Linux (after official install): allow your user, then re-login\nsudo usermod -aG docker $USER\n# then verify both halves:\ndocker version",
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق يبدأ بـ# لا ينفَّذ. (2) sudo يعني «نفّذ كمدير»، وusermod يعدّل المستخدم، و-aG docker يضيفه لمجموعة docker، و$USER اسم حسابك تلقائيًا. (3) تعليق. (4) docker version يعرض العميل والمحرك معًا.",
            en: "Line by line: (1) a comment starting with # does not run. (2) sudo means 'run as admin', usermod edits the user, -aG docker adds to the docker group, $USER is your account name automatically. (3) comment. (4) docker version shows client and engine together.",
          },
          expectedOutput:
            "Client: Docker Engine - Community\n Version: 27.x.x\nServer: Docker Engine - Community\n Version: 27.x.x",
        },
        table: {
          title: {
            ar: "قرار: أي تثبيت لنظامي؟",
            en: "Decision: which install for my system?",
          },
          headers: {
            ar: ["نظامك", "التثبيت", "ملاحظة"],
            en: ["Your system", "Install", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "Windows 10/11",
                "Docker Desktop + WSL2",
                "المثبّت يرشدك",
              ],
              cellsEn: [
                "Windows 10/11",
                "Docker Desktop + WSL2",
                "Installer guides you",
              ],
            },
            {
              cellsAr: [
                "Mac Intel أو Apple Silicon",
                "Docker Desktop لمعمارك",
                "اختر الشريحة الصحيحة",
              ],
              cellsEn: [
                "Mac Intel or Apple Silicon",
                "Docker Desktop for your chip",
                "Pick the right chip",
              ],
            },
            {
              cellsAr: [
                "Ubuntu/Debian/Fedora",
                "Docker Engine من المستودع الرسمي",
                "أضف مستخدمك للمجموعة",
              ],
              cellsEn: [
                "Ubuntu/Debian/Fedora",
                "Docker Engine from official repo",
                "Add user to group",
              ],
            },
            {
              cellsAr: [
                "خادم Linux إنتاجي",
                "Docker Engine فقط بلا واجهة",
                "لا Desktop على الخوادم",
              ],
              cellsEn: [
                "Production Linux server",
                "Engine only, no GUI",
                "No Desktop on servers",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مصدر رسمي فقط",
            en: "Security: official source only",
          },
          body: {
            ar: "محرك Docker صلاحيته عالية؛ تثبيته من مصدر مجهول تسليم لحاسوبك. docs.docker.com وحده.",
            en: "The Docker engine is highly privileged; installing from an unknown source hands over your computer. docs.docker.com only.",
          },
        },
      },
      {
        title: {
          ar: "حين لا يعمل: قراءة الخطأ بهدوء",
          en: "When it fails: reading errors calmly",
        },
        paragraphs: {
          ar: [
            "ثلاثة أخطاء تغطي معظم البدايات: «command not found» يعني غير مثبّت أو الطرفية قديمة، و«Cannot connect to the Docker daemon» يعني المحرك متوقف فشغّل Desktop أو الخدمة، و«permission denied» على Linux يعني مجموعتك لم تُفعّل بعد فأعد تسجيل الدخول.",
            "اقرأ رسالة الخطأ كاملة قبل البحث: غالبًا تسمي السبب والحل في سطرها الأخير. عادة قراءة الأخطاء مهارة نصف المهنة.",
          ],
          en: [
            "Three errors cover most beginnings: 'command not found' means not installed or a stale terminal; 'Cannot connect to the Docker daemon' means the engine is stopped—start Desktop or the service; 'permission denied' on Linux means your group is not active yet—log in again.",
            "Read the whole error before searching: it often names cause and fix in its last line. Reading errors is half the profession.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker info --format '{{.ServerVersion}}'\ndocker run hello-world",
          explanation: {
            ar: "سطرًا سطرًا: (1) docker info يسأل المحرك عن حالته، و--format يطبع رقم إصدار المحرك فقط. (2) docker run hello-world يشغّل صورة اختبار صغيرة تسحبها الأداة تلقائيًا وتطبع رسالة نجاح. إن نجح السطران فبيئتك جاهزة للدرس التالي.",
            en: "Line by line: (1) docker info asks the engine its state; --format prints only the engine version. (2) docker run hello-world runs a tiny test image pulled automatically and prints a success message. If both succeed, your environment is ready.",
          },
          expectedOutput:
            "27.x.x\nHello from Docker!\nThis message shows that your installation appears to be working correctly.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد فتح الطرفية",
            en: "Tip: reopen the terminal",
          },
          body: {
            ar: "بعد أي تثبيت أو تغيير مجموعة، أغلق الطرفية وافتحها؛ الجلسات القديمة لا ترى التغييرات.",
            en: "After any install or group change, close and reopen the terminal; old sessions do not see changes.",
          },
        },
      },
      {
        title: {
          ar: "فحص ثلاثي: عميل ومحرك وحاوية اختبار",
          en: "Triple check: client, engine, and a test container",
        },
        paragraphs: {
          ar: [
            "تثبيت Docker لا يثبت بأمر واحد بلا خطأ بل بثلاثة فحوص: إصدار عميل يرد، ومحرك يعمل ويعرض معلومات نظام، وحاوية اختبار صغيرة تشتغل وتطبع رسالة. في الكود أوامر فحص متسلسلة بمخرجات متوقعة؛ فشل أي خطوة يوجه تشخيصًا: عميل بلا محرك خدمة متوقفة، ومحرك بلا صلاحية مجموعة مستخدم، وشبكة تمنع سحب صورة اختبار. سجل إصدارك ونظامك قبل طلب مساعدة، فأخطاء Docker تختلف بمنصة.",
            "وعلى ويندوز وماك يعمل Docker Desktop بآلة افتراضية لينكس خفيفة لأن حاويات لينكس تحتاج نواة لينكس، وعلى لينكس محرك مباشر. وموارد آلة افتراضية من معالج وذاكرة وقرص تضبط بحسب مشروع، فحاويات كثيرة بذاكرة قليلة تنهار بصمت. وحدث Docker دوريًا لأمن وإصلاحات، واقرأ تغييرات كاسرة قبل تحديث إنتاج. بيئة مثبتة مفحوصة أساس كل دروس قادمة.",
          ],
          en: [
            "Installing Docker is not proven by one error-free command but by three checks: a client version responding, an engine running showing system information, and a small test container running and printing a message. The code shows sequential check commands with expected outputs; any step failing directs diagnosis: client without engine means a stopped service, engine without permission means a user group, and network preventing test image pull. Record your version and system before asking for help, because Docker errors differ by platform.",
            "On Windows and Mac, Docker Desktop runs a lightweight Linux virtual machine because Linux containers need a Linux kernel, and on Linux a direct engine. Virtual machine resources of CPU, memory, and disk are tuned by project, because many containers with little memory collapse silently. Update Docker periodically for security and fixes, and read breaking changes before a production update. An installed verified environment is the foundation of all coming lessons.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker --version\n# Docker version 27.x, build ...\ndocker info --format '{{.ServerVersion}} {{.OSType}}'\n# 27.x linux\ndocker run --rm hello-world\n# Hello from Docker! ...",
          explanation: {
            ar: "فحص عميل ومحرك وحاوية اختبار يثبت تثبيتًا عاملًا من طرف لأمر حتى تشغيل حقيقي، لا مجرد ملفات منسوخة.",
            en: "Checking client, engine, and a test container proves a working installation from command to real running, not just copied files.",
          },
          expectedOutput: "Docker version 27.x, build ...\n27.x linux\nHello from Docker! ...",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تثبيت من مدونة عشوائية",
          en: "Mistake: installing from a random blog",
        },
        body: {
          ar: "نسخ قديمة وسكربتات خطرة؛ المصدر الرسمي فقط.",
          en: "Old versions and dangerous scripts; official source only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين العميل والمحرك",
          en: "Mistake: confusing client and engine",
        },
        body: {
          ar: "الأمر يعمل والمحرك متوقف فيظهر خطأ اتصال؛ شغّل المحرك أولًا.",
          en: "The command works but engine stopped gives connection error; start engine first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: sudo docker دائمًا على Linux",
          en: "Mistake: always sudo docker on Linux",
        },
        body: {
          ar: "يخفي مشكلة المجموعة ويخلق ملفات بصلاحيات مدير؛ أصلح المجموعة.",
          en: "Hides the group problem and creates admin-owned files; fix the group.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: تحقق كامل", en: "Exercise: full verification" },
        prompt: {
          ar: "نفّذ docker --version ثم docker version ثم docker run hello-world واحفظ المخرجات في ملف نصي.",
          en: "Run docker --version, docker version, docker run hello-world and save outputs to a text file.",
        },
        requirements: {
          ar: ["ظهور قسمي Client وServer.", "رسالة Hello from Docker."],
          en: [
            "Client and Server sections shown.",
            "Hello from Docker message.",
          ],
        },
        hint: {
          ar: "إن غاب Server فالمحرك متوقف.",
          en: "If Server is missing, engine is stopped.",
        },
        solution: {
          language: "bash",
          code: "docker --version\ndocker version\ndocker run hello-world",
          explanation: {
            ar: "ثلاثة أوامر تثبت العميل والمحرك والسحب والتشغيل.",
            en: "Three commands prove client, engine, pull, and run.",
          },
        },
      },
      {
        title: { ar: "تمرين: شخّص خطأ", en: "Exercise: diagnose an error" },
        prompt: {
          ar: "زميل يرى Cannot connect to the Docker daemon. اكتب السبب وخطوتي إصلاح بحسب نظامه.",
          en: "A colleague sees Cannot connect to the Docker daemon. Write cause and two fixes by OS.",
        },
        requirements: {
          ar: ["تمييز Windows/Mac عن Linux."],
          en: ["Distinguish Windows/Mac from Linux."],
        },
        hint: {
          ar: "المشكلة في المحرك لا الأمر.",
          en: "Problem is engine, not command.",
        },
        solution: {
          language: "text",
          code: "Cause: engine (daemon) not running.\nWindows/Mac: start Docker Desktop, wait for whale.\nLinux: sudo systemctl start docker",
          explanation: {
            ar: "العميل سليم والمحرك متوقف.",
            en: "Client fine, engine stopped.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الطرفية أوامر نصية: برنامج ثم خيارات بشرطة.",
      "العميل يطلب والمحرك ينفّذ في الخلفية.",
      "التثبيت من docs.docker.com فقط.",
      "docker version بقسميه دليل الجاهزية.",
      "رسالة الخطأ تسمي السبب غالبًا؛ اقرأها كاملة.",
    ],
    takeawaysEn: [
      "Terminal means text commands: program then dashed options.",
      "Client asks, engine executes in background.",
      "Install from docs.docker.com only.",
      "docker version with both sections proves readiness.",
      "Errors usually name the cause; read them fully.",
    ],
    glossary: [
      {
        term: "Terminal",
        definition: {
          ar: "طرفية: نافذة الأوامر النصية.",
          en: "Window for text commands.",
        },
      },
      {
        term: "Command",
        definition: {
          ar: "أمر: برنامج وخياراته.",
          en: "Program plus its options.",
        },
      },
      {
        term: "Client",
        definition: {
          ar: "عميل Docker: أمر docker الذي تكتبه.",
          en: "The docker command you type.",
        },
      },
      {
        term: "Engine / Daemon",
        definition: {
          ar: "محرك: خدمة خلفية تشغّل الحاويات.",
          en: "Background service running containers.",
        },
      },
      {
        term: "WSL2",
        definition: {
          ar: "طبقة Linux داخل Windows.",
          en: "Linux layer inside Windows.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: verify your install\ndocker --version\ndocker version\ndocker run hello-world",
    quiz: [
      {
        questionAr:
          "أمر docker يعمل لكن تظهر Cannot connect to the Docker daemon. السبب؟",
        questionEn:
          "docker command runs but shows Cannot connect to the Docker daemon. Cause?",
        optionsAr: [
          "الصورة محذوفة",
          "المحرك متوقف والعميل لا يجده",
          "الإنترنت مقطوع حتمًا",
          "الطرفية صغيرة",
        ],
        optionsEn: [
          "Image deleted",
          "Engine stopped, client cannot reach it",
          "Internet surely down",
          "Terminal too small",
        ],
        answer: 1,
        explanationAr: "العميل يخاطب محركًا متوقفًا؛ شغّل Desktop أو الخدمة.",
        explanationEn:
          "Client talks to a stopped engine; start Desktop or the service.",
      },
      {
        questionAr: "أين تثبّت Docker بأمان؟",
        questionEn: "Where do you install Docker safely?",
        optionsAr: [
          "أي مدونة بنقرة واحدة",
          "رابط في تعليق",
          "docs.docker.com الرسمي",
          "ملف من صديق",
        ],
        optionsEn: [
          "Any one-click blog",
          "A link in a comment",
          "Official docs.docker.com",
          "A file from a friend",
        ],
        answer: 2,
        explanationAr: "المحرك عالي الصلاحية؛ المصدر الرسمي فقط.",
        explanationEn: "Engine is highly privileged; official source only.",
      },
      {
        questionAr: "في docker version ظهر Client فقط دون Server. معناه؟",
        questionEn: "docker version shows Client only, no Server. Meaning?",
        optionsAr: [
          "كل شيء ممتاز",
          "الصورة جاهزة",
          "الحاوية تعمل",
          "المحرك لا يعمل بعد",
        ],
        optionsEn: [
          "All perfect",
          "Image ready",
          "Container running",
          "Engine not running yet",
        ],
        answer: 3,
        explanationAr: "غياب قسم المحرك يعني أنه لا يرد.",
        explanationEn: "Missing engine section means it does not answer.",
      },
      {
        questionAr: "لماذا يحتاج Windows إلى WSL2 غالبًا؟",
        questionEn: "Why does Windows usually need WSL2?",
        optionsAr: [
          "لأن الحاويات تقنية Linux تحتاج نواة Linux",
          "لتكبير الشاشة",
          "لتشغيل الألعاب",
          "لا يحتاجه أبدًا",
        ],
        optionsEn: [
          "Containers are Linux tech needing a Linux kernel",
          "To enlarge screen",
          "To run games",
          "Never needed",
        ],
        answer: 0,
        explanationAr: "الحاويات تتشارك نواة Linux؛ WSL2 يوفرها داخل Windows.",
        explanationEn:
          "Containers share a Linux kernel; WSL2 provides it inside Windows.",
      },
    ],
  },
  {
    slug: "first-container-hello-nginx",
    titleAr:
      "أول حاوية حقيقية (First Container): hello-world ثم خادم ويب Nginx ومنفذ (Port)",
    titleEn:
      "Your first real container: hello-world, then an Nginx web server and ports",
    summaryAr:
      "تشغّل أول حاوية، ثم خادم ويب Nginx حقيقيًا وتفتحه في متصفحك. تفهم المنفذ (Port) كرقم باب، ونشر المنفذ (Publish) كجسر بين حاسوبك والحاوية، والإيقاف النظيف.",
    summaryEn:
      "Run your first container, then a real Nginx web server opened in your browser. Understand ports as door numbers, publishing as a bridge between your computer and the container, and clean stopping.",
    duration: "65 دقيقة",
    source:
      "https://docs.docker.com/get-started/docker-concepts/running-containers/",
    prerequisitesAr: [
      "الدرس السابق: Docker مثبّت ومتحقق منه.",
      "متصفح ويب لفتح صفحة محلية.",
    ],
    prerequisitesEn: [
      "Previous: Docker installed and verified.",
      "A web browser for a local page.",
    ],
    objectivesAr: [
      "تشغيل حاوية من صورة جاهزة بأمر واحد.",
      "شرح ما يفعله docker run خطوة خطوة.",
      "تعريف المنفذ ونشره من الحاوية لحاسوبك.",
      "تشغيل Nginx وفتحه في المتصفح.",
      "إيقاف الحاوية وحذفها بأمان.",
    ],
    objectivesEn: [
      "Run a container from a ready image in one command.",
      "Explain what docker run does step by step.",
      "Define ports and publishing from container to host.",
      "Run Nginx and open it in the browser.",
      "Stop and remove the container safely.",
    ],
    explanationAr: [
      "أمر docker run يفعل أربع خطوات خلف الكواليس: يبحث عن الصورة على حاسوبك، فإن لم يجدها سحبها (Pull) من مستودع الصور العام Docker Hub، ثم أنشأ حاوية منها، ثم شغّل التطبيق داخلها. أول مرة بطيئة بسبب السحب، وبعدها فورية لأن الصورة محفوظة محليًا.",
      "المنفذ (Port) رقم باب على الحاسوب: المتصفح يطرق باب 80 لمواقع الويب عادة، وقاعدة البيانات بابًا آخر. داخل الحاوية يستمع Nginx على باب 80، لكن هذا الباب داخل صندوقها المعزول؛ لنشره (Publish) نربط بابًا على حاسوبك بباب الحاوية فيصل متصفحك إليه.",
      "localhost اسم يعني «هذا الحاسوب نفسه». حين تكتب localhost:8080 في المتصفح فأنت تطرق الباب 8080 على حاسوبك، وDocker يمرر الطلب لباب 80 داخل حاوية Nginx. الرقم الأيسر باب حاسوبك والأيمن باب الحاوية، وخلطهما أشهر خطأ مبتدئين.",
      "الحاوية تعمل ما دام تطبيقها يعمل: hello-world يطبع رسالة وينتهي فتتوقف حاويته، وNginx خادم يبقى يعمل حتى توقفه. فهم «الحاوية = تطبيق يعمل» يفسر لماذا تختفي حاويات من قائمة العاملة: تطبيقها انتهى لا أنها انكسرت بالضرورة.",
    ],
    explanationEn: [
      "docker run does four things behind the scenes: looks for the image locally, pulls it from the public Docker Hub registry if missing, creates a container from it, and starts the app inside. First time is slow due to pulling; later instant because the image is cached locally.",
      "A port is a door number on a computer: browsers knock on door 80 for websites, databases use another. Inside the container Nginx listens on door 80, but that door is inside its isolated box; publishing links a door on your computer to the container's door so your browser reaches it.",
      "localhost means 'this very computer'. Typing localhost:8080 knocks on door 8080 of your computer, and Docker forwards to door 80 inside the Nginx container. Left number is your computer's door, right is the container's; swapping them is the classic beginner mistake.",
      "A container runs while its app runs: hello-world prints and exits so its container stops; Nginx is a server staying up until you stop it. 'Container = running app' explains why containers vanish from the running list: their app ended, not necessarily broke.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حاوية تطبع وتمضي",
          en: "Start here: easy example first — a container that prints and leaves",
        },
        paragraphs: {
          ar: [
            "أبسط حاوية في العالم: صورة hello-world تطبع رسالة نجاح وتنتهي. شغّلها واقرأ مخرجاتها؛ كل سطر فيها شرح لما حدث.",
          ],
          en: [
            "The simplest container in the world: hello-world prints a success message and ends. Run it and read its output; every line explains what happened.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker run hello-world",
          explanation: {
            ar: "سطرًا سطرًا: (1) docker اسم البرنامج، وrun فعل «شغّل حاوية»، وhello-world اسم الصورة. لا خيارات ولا منافذ لأن التطبيق يطبع فقط. جرّب تغييرًا: شغّله مرة ثانية ولاحظ غياب سطور السحب لأن الصورة أصبحت محلية.",
            en: "Line by line: (1) docker is the program, run means 'start a container', hello-world is the image name. No options or ports because the app only prints. Try a change: run it again and notice pull lines gone—the image is local now.",
          },
          expectedOutput:
            "Hello from Docker!\nThis message shows that your installation appears to be working correctly.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: انتهت الحاوية ولم تنكسر",
            en: "Note: the container ended, not broke",
          },
          body: {
            ar: "بعد الطباعة انتهى التطبيق فتوقفت الحاوية طبيعيًا. الخوادم فقط تبقى عاملة لأن تطبيقها لا ينتهي.",
            en: "After printing, the app ended so the container stopped naturally. Only servers stay up because their app never ends.",
          },
        },
      },
      {
        title: {
          ar: "خادم ويب حقيقي في متصفحك",
          en: "A real web server in your browser",
        },
        paragraphs: {
          ar: [
            "Nginx خادم ويب مشهور يقدم صفحات. نشغّله في الخلفية (Detached) باسم واضح وننشر منفذه، ثم نفتح localhost:8080 في المتصفح لنرى صفحة الترحيب.",
            "خيار -d يعني «شغّل في الخلفية وحرّر الطرفية»، و--name يسمي الحاوية اسمًا بشريًا بدل رقم عشوائي، و-p ينشر المنفذ. ثلاثة خيارات سترافقك في كل الكورس.",
          ],
          en: [
            "Nginx is a famous web server serving pages. We run it detached in the background with a clear name, publish its port, then open localhost:8080 to see the welcome page.",
            "-d means 'run in background and free the terminal', --name gives a human name instead of random, -p publishes the port. Three options accompanying you all course.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker run -d --name sanad-web -p 8080:80 nginx:1.27\n# open in your browser: http://localhost:8080\ndocker ps",
          explanation: {
            ar: "سطرًا سطرًا: (1) run يشغّل، -d في الخلفية، --name sanad-web اسم الحاوية، -p 8080:80 يربط باب حاسوبك 8080 بباب الحاوية 80، وnginx:1.27 الصورة وإصدارها بعد النقطتين. (2) تعليق يرشدك للمتصفح. (3) docker ps يعرض الحاويات العاملة لتتأكد.",
            en: "Line by line: (1) run starts, -d backgrounds, --name sanad-web names it, -p 8080:80 links your door 8080 to container door 80, nginx:1.27 is image and version after the colon. (2) comment guiding to browser. (3) docker ps lists running containers to confirm.",
          },
          expectedOutput:
            "a1b2c3d4e5f6... (container ID)\nCONTAINER ID  IMAGE       STATUS        PORTS                  NAMES\nabc123def456  nginx:1.27  Up 5 seconds  0.0.0.0:8080->80/tcp   sanad-web",
        },
        table: {
          title: {
            ar: "قرار: أي رقم منفذ أختار؟",
            en: "Decision: which port number do I choose?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "باب حاسوبك مشغول بخادم آخر",
                "غيّر الأيسر: 8081:80",
                "الأيمن ثابت داخل الحاوية",
              ],
              cellsEn: [
                "Your door busy with another server",
                "Change left: 8081:80",
                "Right is fixed inside container",
              ],
            },
            {
              cellsAr: [
                "تجربة محلية آمنة",
                "127.0.0.1:8080:80",
                "لا يصلها إلا حاسوبك",
              ],
              cellsEn: [
                "Safe local experiment",
                "127.0.0.1:8080:80",
                "Only your computer reaches it",
              ],
            },
            {
              cellsAr: [
                "موقع عام على خادم",
                "80:80 أو 443:443 مع جدار حماية",
                "أبواب الويب القياسية",
              ],
              cellsEn: [
                "Public site on a server",
                "80:80 or 443:443 with firewall",
                "Standard web doors",
              ],
            },
            {
              cellsAr: [
                "خدمة داخلية بين حاويات",
                "لا تنشر أصلًا",
                "الشبكة الداخلية تكفي",
              ],
              cellsEn: [
                "Internal service between containers",
                "Do not publish at all",
                "Internal network suffices",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: النشر يفتح بابًا للعالم",
            en: "Security: publishing opens a door to the world",
          },
          body: {
            ar: "-p 8080:80 على خادم عام يعني أي شخص بالإنترنت يستطيع الطرق. محليًا اربط بـ127.0.0.1 إن لم تقصد المشاركة.",
            en: "-p 8080:80 on a public server means anyone on the internet can knock. Locally bind 127.0.0.1 unless you mean to share.",
          },
        },
      },
      {
        title: { ar: "الإيقاف والحذف النظيف", en: "Clean stop and removal" },
        paragraphs: {
          ar: [
            "إيقاف الحاوية (Stop) يطلب من تطبيقها الانتهاء بأدب ثم يوقفها، وحذفها (Remove) يزيل صندوقها المتوقف. الصورة تبقى لتشغيل نسخة جديدة متى شئت؛ هذا الفصل بين القالب والنسخة عمليًا.",
          ],
          en: [
            "Stopping asks the app to finish politely then halts it; removing deletes the stopped box. The image stays to run a fresh copy anytime; template versus copy in practice.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker stop sanad-web\ndocker rm sanad-web\ndocker ps -a",
          explanation: {
            ar: "سطرًا سطرًا: (1) stop يوقف حاوية sanad-web بأدب. (2) rm يحذف الحاوية المتوقفة. (3) ps -a يعرض كل الحاويات حتى المتوقفة؛ غياب sanad-web دليل الحذف. جرّب: شغّل Nginx من جديد بنفس أمر الدرس وستعمل فورًا لأن الصورة محلية.",
            en: "Line by line: (1) stop politely halts sanad-web. (2) rm deletes the stopped container. (3) ps -a lists all containers even stopped; sanad-web absent proves deletion. Try: run Nginx again with the lesson command—instant, image is local.",
          },
          expectedOutput:
            "sanad-web\nsanad-web\nCONTAINER ID  IMAGE  STATUS  NAMES  (sanad-web is gone)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الاسم البشري صديقك",
            en: "Tip: human names are your friend",
          },
          body: {
            ar: "--name يجعل كل أوامرك لاحقًا بأسماء تتذكرها بدل أرقام طويلة تنسخها خطأ.",
            en: "--name makes later commands use names you remember instead of long IDs you mistype.",
          },
        },
      },
      {
        title: {
          ar: "منفذ مضيف لمنفذ حاوية: جسر لا يفتح وحده",
          en: "Host port to container port: a bridge that does not open itself",
        },
        paragraphs: {
          ar: [
            "حاوية Nginx تستمع داخلها على منفذ ثمانين، لكن متصفحك على مضيف لا يصلها حتى تنشر منفذًا بربط منفذ مضيف بمنفذ حاوية. في الكود تشغيل Nginx منشورًا على 8080 وطلب curl يثبت ردًا؛ تغيير رقم مضيف يحل تعارض منفذ مشغول دون لمس حاوية. وحاوية بلا نشر تعمل معزولة، وهو أمان افتراضي: خدمات داخلية كقاعدة بيانات لا تنشر للعالم عبثًا.",
            "واسم حاوية مقروء يسهل سجلات وإيقافًا بدل معرف عشوائي، وخيار إزالة تلقائية لتجارب مؤقتة ينظف بعد خروج. وصورة بوسم إصدار محدد لا latest غامض يتغير تحتك. وافحص حاويات عاملة ومنافذها المنشورة بأمر قائمة قبل تخمين سبب عدم رد. أول خادم ويب بحاوية يلخص وعد Docker: بيئة جاهزة بأمر واحد قابلة حذف بلا أثر على نظامك.",
          ],
          en: [
            "An Nginx container listens inside on port eighty, but your browser on the host cannot reach it until you publish a port mapping a host port to a container port. The code runs Nginx published on 8080 with a curl request proving a response; changing the host number solves a busy-port conflict without touching the container. A container without publishing runs isolated, which is default safety: internal services like a database are not published to the world in vain.",
            "A readable container name eases logs and stopping instead of a random id, and an auto-remove option for temporary trials cleans up after exit. An image with a specific version tag, not vague latest changing under you. Check running containers and their published ports with a list command before guessing why there is no response. A first web server in a container summarizes Docker's promise: a ready environment in one command, deletable without trace on your system.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker run -d --name web -p 8080:80 nginx:1.27\n# -d background, host 8080 -> container 80\ncurl -I http://localhost:8080\n# HTTP/1.1 200 OK\n# Server: nginx/1.27.x\ndocker ps --format '{{.Names}} {{.Ports}}'\n# web 0.0.0.0:8080->80/tcp",
          explanation: {
            ar: "نشر منفذ مضيف 8080 لمنفذ حاوية 80 يجعل Nginx يرد على curl، وقائمة حاويات تؤكد ربطًا واسمًا.",
            en: "Publishing host port 8080 to container port 80 makes Nginx answer curl, and the container list confirms mapping and name.",
          },
          expectedOutput: "HTTP/1.1 200 OK\nServer: nginx/1.27.x\nweb 0.0.0.0:8080->80/tcp",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس رقمي المنفذ",
          en: "Mistake: swapping port numbers",
        },
        body: {
          ar: "الأيسر باب حاسوبك والأيمن باب الحاوية؛ 80:8080 يطرق بابًا لا يستمع عليه Nginx.",
          en: "Left is your door, right the container's; 80:8080 knocks where Nginx does not listen.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان -d فيعلق الطرفية",
          en: "Mistake: forgetting -d and terminal hangs",
        },
        body: {
          ar: "الخادم في الواجهة يحجز الطرفية؛ Ctrl+C يوقفه، و-d يشغّله خلفية.",
          en: "Foreground server holds terminal; Ctrl+C stops it, -d backgrounds it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اسم حاوية مكرر",
          en: "Mistake: duplicate container name",
        },
        body: {
          ar: "الاسم مستخدم بحاوية قديمة؛ احذفها أو اختر اسمًا آخر.",
          en: "Name taken by an old container; remove it or choose another.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خادمك الثاني",
          en: "Exercise: your second server",
        },
        prompt: {
          ar: "شغّل Nginx باسم my-web على منفذ حاسوبك 8081 وافتحه في المتصفح ثم أوقفه واحذفه.",
          en: "Run Nginx named my-web on your port 8081, open in browser, then stop and remove it.",
        },
        requirements: {
          ar: ["صفحة ترحيب Nginx ظاهرة.", "ps -a بلا my-web بعد الحذف."],
          en: [
            "Nginx welcome page visible.",
            "ps -a without my-web after removal.",
          ],
        },
        hint: {
          ar: "غيّر الاسم والرقم الأيسر فقط.",
          en: "Change only name and left number.",
        },
        solution: {
          language: "bash",
          code: "docker run -d --name my-web -p 8081:80 nginx:1.27\n# browser: http://localhost:8081\ndocker stop my-web && docker rm my-web",
          explanation: {
            ar: "نفس النمط باسم ومنفذ مختلفين.",
            en: "Same pattern, different name and port.",
          },
        },
      },
      {
        title: { ar: "تمرين: اشرح لصديق", en: "Exercise: explain to a friend" },
        prompt: {
          ar: "اشرح بجملتين: ماذا يفعل -p 8080:80؟ ولماذا لا يكفي أن Nginx يستمع على 80 داخل الحاوية؟",
          en: "Explain in two sentences: what does -p 8080:80 do, and why is Nginx listening on 80 inside not enough?",
        },
        requirements: {
          ar: ["ذكر العزل والجسر."],
          en: ["Mention isolation and the bridge."],
        },
        hint: {
          ar: "باب داخل صندوق مغلق يحتاج جسرًا.",
          en: "A door inside a closed box needs a bridge.",
        },
        solution: {
          language: "text",
          code: "Nginx listens on port 80 inside its isolated box, unreachable from my browser.\n-p 8080:80 builds a bridge: my computer's door 8080 forwards to the container's 80.",
          explanation: {
            ar: "العزل يغلق والمنفذ المنشور يفتح جسرًا مقصودًا.",
            en: "Isolation closes; published port opens a deliberate bridge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "docker run: بحث، سحب عند الحاجة، إنشاء، تشغيل.",
      "المنفذ رقم باب، والنشر جسر بين حاسوبك والحاوية.",
      "الأيسر بابك والأيمن باب الحاوية في -p.",
      "-d خلفية و--name اسم بشري.",
      "الحاوية تعمل ما دام تطبيقها يعمل.",
    ],
    takeawaysEn: [
      "docker run: find, pull if needed, create, start.",
      "A port is a door number; publishing bridges host and container.",
      "Left is your door, right the container's in -p.",
      "-d backgrounds, --name gives a human name.",
      "A container runs while its app runs.",
    ],
    glossary: [
      {
        term: "Pull",
        definition: {
          ar: "سحب: تنزيل صورة من مستودع.",
          en: "Downloading an image from a registry.",
        },
      },
      {
        term: "Port",
        definition: {
          ar: "منفذ: رقم باب على الحاسوب.",
          en: "Door number on a computer.",
        },
      },
      {
        term: "Publish",
        definition: {
          ar: "نشر منفذ: ربط باب المضيف بباب الحاوية.",
          en: "Linking host door to container door.",
        },
      },
      {
        term: "Detached",
        definition: {
          ar: "منفصل: يعمل في الخلفية بـ-d.",
          en: "Running in background with -d.",
        },
      },
      {
        term: "localhost",
        definition: { ar: "هذا الحاسوب نفسه.", en: "This very computer." },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: first web server\ndocker run -d --name sanad-web -p 8080:80 nginx:1.27\ndocker ps\n# browser: http://localhost:8080",
    quiz: [
      {
        questionAr: "شغّلت -p 8080:80 ولا تفتح الصفحة على localhost:80. لماذا؟",
        questionEn: "You ran -p 8080:80 and localhost:80 does not open. Why?",
        optionsAr: [
          "Nginx معطّل",
          "المتصفح قديم",
          "باب حاسوبك 8080 لا 80؛ افتح localhost:8080",
          "الصورة محذوفة",
        ],
        optionsEn: [
          "Nginx broken",
          "Browser old",
          "Your door is 8080 not 80; open localhost:8080",
          "Image deleted",
        ],
        answer: 2,
        explanationAr: "الأيسر باب حاسوبك وهو عنوان المتصفح.",
        explanationEn: "Left number is your door and the browser address.",
      },
      {
        questionAr: "حاوية hello-world اختفت من docker ps. تفسيرها؟",
        questionEn:
          "hello-world container vanished from docker ps. Explanation?",
        optionsAr: [
          "انكسرت حتمًا",
          "حُذفت الصورة",
          "المحرك توقف",
          "تطبيقها انتهى فتوقفت طبيعيًا",
        ],
        optionsEn: [
          "Surely broke",
          "Image deleted",
          "Engine stopped",
          "Its app ended so it stopped naturally",
        ],
        answer: 3,
        explanationAr: "الحاوية تعمل ما دام تطبيقها يعمل.",
        explanationEn: "Container runs while its app runs.",
      },
      {
        questionAr: "أول docker run بطيء والثاني فوري. السبب؟",
        questionEn: "First docker run slow, second instant. Cause?",
        optionsAr: [
          "الصورة سُحبت أول مرة ثم حُفظت محليًا",
          "الحاسوب سخن",
          "المنفذ تغير",
          "الاسم أقصر",
        ],
        optionsEn: [
          "Image pulled first time then cached locally",
          "Computer warmed up",
          "Port changed",
          "Name shorter",
        ],
        answer: 0,
        explanationAr: "السحب مرة واحدة ثم نسخة محلية.",
        explanationEn: "Pull once, then local copy.",
      },
      {
        questionAr: "على خادم عام، -p 8080:80 يعني؟",
        questionEn: "On a public server, -p 8080:80 means?",
        optionsAr: [
          "لا أحد يصل",
          "أي شخص بالإنترنت يستطيع الطرق على 8080",
          "أنت فقط تصل",
          "الحاوية وحدها تصل",
        ],
        optionsEn: [
          "Nobody reaches",
          "Anyone on internet can knock on 8080",
          "Only you reach",
          "Only container reaches",
        ],
        answer: 1,
        explanationAr: "النشر بلا ربط محلي يفتح الباب للعالم.",
        explanationEn: "Publishing without local bind opens to the world.",
      },
    ],
  },
  {
    slug: "container-lifecycle-commands",
    titleAr:
      "دورة حياة الحاوية (Container Lifecycle): إنشاء وتشغيل وإيقاف وسجلات (Logs) ودخول (Exec)",
    titleEn: "Container lifecycle: create, start, stop, logs, and exec",
    summaryAr:
      "تتقن أوامر كل يوم: ps لعرض الحاويات، وlogs لقراءة ما يقوله التطبيق، وexec للدخول داخل حاوية عاملة، وinspect للتفاصيل، وحالات الحاوية من الإنشاء حتى الحذف.",
    summaryEn:
      "Master everyday commands: ps to list containers, logs to read what the app says, exec to enter a running container, inspect for details, and container states from creation to removal.",
    duration: "65 دقيقة",
    source: "https://docs.docker.com/reference/cli/docker/container/",
    prerequisitesAr: ["الدرس السابق: شغّلت Nginx ونشرت منفذًا."],
    prerequisitesEn: ["Previous: ran Nginx and published a port."],
    objectivesAr: [
      "عرض الحاويات العاملة والمتوقفة وقراءة أعمدتها.",
      "قراءة سجلات حاوية ومتابعتها حية.",
      "الدخول لصدفة داخل حاوية عاملة بأمان.",
      "فحص تفاصيل حاوية بـinspect وانتقاء حقل.",
      "تمييز حالات الحاوية ومعنى رمز الخروج.",
    ],
    objectivesEn: [
      "List running/stopped containers and read columns.",
      "Read and follow container logs live.",
      "Enter a shell in a running container safely.",
      "Inspect container details and extract a field.",
      "Distinguish container states and exit codes.",
    ],
    explanationAr: [
      "للحاوية حالات: أُنشئت (Created) ولم تبدأ، تعمل (Running)، متوقفة (Exited) بعد انتهاء تطبيقها مع رمز خروج (Exit Code) يخبرك نجح أم فشل: صفر نجاح، وغيره فشل. قراءة الحالة ورمز الخروج أول خطوة تشخيص دائمًا.",
      "السجلات (Logs) ما يطبعه التطبيق على مخرجاته القياسية؛ Docker يجمعها ويعرضها بـdocker logs. التطبيق الجيد يطبع أحداثه وأخطاءه هناك بدل ملفات مخفية، فتقرأ قصته من مكان واحد. خيار -f يتابع حيًا كأنك تنظر من نافذة.",
      "exec ينفّذ أمرًا إضافيًا داخل حاوية عاملة: صدفة تفاعلية لاستكشاف ملفاتها، أو أمر فحص واحد. هو أداة تشخيص لا طريقة تشغيل: تغييراتك اليدوية داخل الحاوية تختفي بإعادة إنشائها، فلا تبنِ نظامًا على تعديلات يدوية.",
      "inspect يعرض كل تفاصيل الحاوية بصيغة JSON: صورتها ومنافذها وحجومها وشبكتها وحالتها. لا تقرأه كاملًا؛ انتقي حقلًا بقالب --format. وstats يعرض استهلاك المعالج والذاكرة حيًا حين تشك أن حاوية تخنق المضيف.",
    ],
    explanationEn: [
      "Containers have states: created not started, running, exited after its app ends with an exit code telling success or failure: zero success, non-zero failure. Reading state and exit code is always the first diagnosis step.",
      "Logs are what the app prints to standard output; Docker collects and shows them with docker logs. A good app prints events and errors there instead of hidden files, so you read its story in one place. -f follows live like looking through a window.",
      "exec runs an extra command inside a running container: an interactive shell to explore files, or a one-off check. It is a diagnosis tool, not an operating method: manual changes vanish on recreation, so never build a system on hand edits.",
      "inspect shows all container details as JSON: image, ports, volumes, network, state. Do not read it all; extract a field with --format. stats shows live CPU/memory when you suspect a container chokes the host.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — من يعمل الآن؟",
          en: "Start here: easy example first — who is running now?",
        },
        paragraphs: {
          ar: [
            "شغّل Nginx كما في الدرس السابق ثم اسأل Docker: من يعمل؟ أمر واحد وجدول واضح.",
          ],
          en: [
            "Run Nginx as before, then ask Docker: who is running? One command, clear table.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker run -d --name sanad-web -p 8080:80 nginx:1.27\ndocker ps",
          explanation: {
            ar: "سطرًا سطرًا: (1) تشغيل خلفي باسم ومنفذ منشور كما تعلمت. (2) ps يعرض العاملة فقط: الرقم والصورة ومدة العمل والمنافذ والاسم. جرّب تغييرًا: docker ps -a يعرض المتوقفة أيضًا وسترى hello-world القديمة بحالة Exited (0).",
            en: "Line by line: (1) detached run with name and published port as learned. (2) ps lists running only: ID, image, uptime, ports, name. Try: docker ps -a also shows stopped; old hello-world appears Exited (0).",
          },
          expectedOutput:
            "CONTAINER ID  IMAGE       STATUS        PORTS                  NAMES\nabc123def456  nginx:1.27  Up 3 seconds  0.0.0.0:8080->80/tcp   sanad-web",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Exited (0) نجاح",
            en: "Note: Exited (0) is success",
          },
          body: {
            ar: "رمز الخروج صفر يعني التطبيق أنهى عمله بنجاح؛ 1 أو 137 أو 127 قصص فشل مختلفة سنقرؤها في درس التشخيص.",
            en: "Exit code zero means the app finished successfully; 1, 137, 127 are different failure stories read in the debugging lesson.",
          },
        },
      },
      {
        title: {
          ar: "السجلات: ماذا يقول تطبيقك؟",
          en: "Logs: what is your app saying?",
        },
        paragraphs: {
          ar: [
            "افتح صفحة Nginx في المتصفح مرة، ثم اقرأ سجلات الحاوية: سترى سطر طلبك بوقته وعنوانه. هكذا تتحقق أن الطلبات تصل فعلًا لا تخمينًا.",
          ],
          en: [
            "Open the Nginx page once, then read container logs: you will see your request line with time and address. That is how you verify requests truly arrive, not by guessing.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker logs sanad-web\ndocker logs -f --tail 20 sanad-web",
          explanation: {
            ar: "سطرًا سطرًا: (1) logs يعرض كل ما طبعه Nginx منذ بدئه: بدء الخادم وطلبات الصفحات. (2) -f يتابع حيًا و--tail 20 يبدأ بآخر عشرين سطرًا؛ Ctrl+C يخرج من المتابعة دون إيقاف الحاوية. جرّب: حدّث الصفحة أثناء المتابعة وشاهد سطرًا جديدًا يولد.",
            en: "Line by line: (1) logs shows all Nginx printed since start: server start and page requests. (2) -f follows live, --tail 20 starts with last twenty lines; Ctrl+C exits following without stopping container. Try: refresh page while following and watch a new line born.",
          },
          expectedOutput:
            '172.17.0.1 - - [28/Dec/2026:10:00:00 +0000] "GET / HTTP/1.1" 200 615',
        },
        table: {
          title: {
            ar: "قرار: أي أمر تشخيص أولًا؟",
            en: "Decision: which diagnosis command first?",
          },
          headers: {
            ar: ["السؤال", "الأمر", "لماذا"],
            en: ["Question", "Command", "Why"],
          },
          rows: [
            {
              cellsAr: ["هل تعمل أصلًا؟", "docker ps -a", "الحالة ورمز الخروج"],
              cellsEn: [
                "Is it even running?",
                "docker ps -a",
                "State and exit code",
              ],
            },
            {
              cellsAr: ["ماذا قال التطبيق؟", "docker logs", "أحداثه وأخطاؤه"],
              cellsEn: [
                "What did app say?",
                "docker logs",
                "Events and errors",
              ],
            },
            {
              cellsAr: [
                "ما إعداداتها الفعلية؟",
                "docker inspect",
                "منافذ وحجوم وشبكة",
              ],
              cellsEn: [
                "Actual settings?",
                "docker inspect",
                "Ports, volumes, network",
              ],
            },
            {
              cellsAr: ["هل تخنق المضيف؟", "docker stats", "معالج وذاكرة حيًا"],
              cellsEn: [
                "Choking the host?",
                "docker stats",
                "Live CPU and memory",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: --tail صديق السجلات الطويلة",
            en: "Tip: --tail for long logs",
          },
          body: {
            ar: "سجلات خادم قديم آلاف الأسطر؛ ابدأ بآخر 50 دائمًا ثم توسع عند الحاجة.",
            en: "An old server's logs are thousands of lines; start with last 50, expand if needed.",
          },
        },
      },
      {
        title: {
          ar: "الدخول داخل الحاوية وفحصها",
          en: "Entering and inspecting the container",
        },
        paragraphs: {
          ar: [
            "ادخل صدفة الحاوية لترى ملفاتها من الداخل: نظام ملفات صغير فيه Nginx وصفحته. اخرج بـexit وستبقى الحاوية تعمل لأن صدفتك ضيف لا التطبيق الرئيسي.",
          ],
          en: [
            "Enter the container shell to see its files from inside: a small filesystem with Nginx and its page. Exit with exit; container keeps running because your shell is a guest, not the main app.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker exec -it sanad-web sh\n# inside the container:\nls /usr/share/nginx/html\ncat /usr/share/nginx/html/index.html | head -5\nexit",
          explanation: {
            ar: "سطرًا سطرًا: (1) exec ينفّذ داخل sanad-web، و-it يجعلها تفاعلية بصدفة sh. (2) تعليق. (3) ls يعرض ملفات مجلد الصفحة. (4) cat يطبع الصفحة وhead -5 أول خمسة أسطر. (5) exit يخرج من الصدفة والحاوية تبقى تعمل. جرّب قبل الخروج: hostname وسترى رقم الحاوية لا اسم حاسوبك.",
            en: "Line by line: (1) exec runs inside sanad-web, -it makes interactive shell sh. (2) comment. (3) ls lists page folder. (4) cat prints page, head -5 first five lines. (5) exit leaves shell, container keeps running. Try before exiting: hostname shows container ID, not your computer name.",
          },
          expectedOutput:
            "50x.html  index.html\n<!DOCTYPE html>\n<html>\n<head>\n<title>Welcome to nginx!</title>",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: تعديلات exec مؤقتة",
            en: "Warning: exec edits are temporary",
          },
          body: {
            ar: "عدّلت ملفًا داخل حاوية عاملة؟ سيختفي عند إعادة إنشائها من الصورة. التعديل الدائم مكانه الصورة أو الحجم.",
            en: "Edited a file in a running container? It vanishes on recreation from image. Permanent change belongs in image or volume.",
          },
        },
      },
      {
        title: {
          ar: "حالة حاوية ورمز خروج يرويان قصة توقف",
          en: "Container state and exit code telling a stop story",
        },
        paragraphs: {
          ar: [
            "دورة حياة حاوية: إنشاء وتشغيل وإيقاف وإزالة، وحاوية متوقفة تبقى بسجلاتها ونظام ملفاتها حتى تحذف. قائمة كل حاويات تري متوقفة وحالتها ورمز خروجها؛ صفر نجاح طبيعي، وغير صفر خطأ يبحث في سجلات. في الكود فحص حالة وسجلات ودخول تنفيذي؛ دخول حاوية عاملة لتشخيص لا لتعديل إنتاج يدويًا يضيع عند إعادة إنشاء. تغيير دائم في صورة أو إعداد لا داخل حاوية حية.",
            "وإيقاف مهذب يرسل إشارة إنهاء تنتظر تنظيف تطبيق، وقتل فوري آخر ملاذ قد يفسد كتابة جارية. وإعادة تشغيل حاوية متوقفة تحتفظ إعدادها وبيانات طبقتها القابلة كتابة، أما إزالة فتحذف طبقة. وسياسة إعادة تشغيل تلقائية لخدمات دائمة تعيدها بعد انهيار أو إقلاع مضيف. فهم دورة حياة يمنع ذعر حاوية اختفت من قائمة عاملة وهي متوقفة بسجل يشرح سببها.",
          ],
          en: [
            "Container lifecycle: create, run, stop, remove, and a stopped container remains with its logs and filesystem until deleted. Listing all containers shows stopped ones, their state, and exit code; zero is natural success, nonzero is an error searched in logs. The code checks state, logs, and exec entry; entering a running container is for diagnosis, not manual production modification lost on recreation. Permanent change lives in image or configuration, not inside a live container.",
            "A polite stop sends a termination signal awaiting application cleanup, and immediate kill is a last resort possibly corrupting ongoing writes. Restarting a stopped container keeps its configuration and writable-layer data, while removal deletes the layer. An automatic restart policy for permanent services brings them back after crash or host boot. Understanding lifecycle prevents panic over a container vanished from the running list while stopped with a log explaining its cause.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker ps -a --format '{{.Names}} {{.Status}}'\n# web Exited (0) 2 minutes ago\ndocker logs --tail 20 web\n# ... last log lines explain the stop\ndocker exec -it web sh\n# inside the running container: ls, env, exit",
          explanation: {
            ar: "قائمة شاملة بحالة ورمز خروج وسجلات أخيرة ودخول تشخيصي تروي سبب توقف قبل أي حذف أو إعادة.",
            en: "A full list with state and exit code, last logs, and diagnostic entry tell the stop cause before any deletion or restart.",
          },
          expectedOutput: "web Exited (0) 2 minutes ago\n... last log lines explain the stop",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ps فارغ فيُظن Docker معطّلًا",
          en: "Mistake: empty ps means Docker broken",
        },
        body: {
          ar: "ps يعرض العاملة فقط؛ المتوقفة في ps -a.",
          en: "ps shows running only; stopped are in ps -a.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Ctrl+C أثناء logs -f يوقف الحاوية ظنًا",
          en: "Mistake: thinking Ctrl+C in logs -f stops container",
        },
        body: {
          ar: "يوقف المتابعة فقط؛ الحاوية تستمر.",
          en: "Stops following only; container continues.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء إصلاحات يدوية داخل حاوية",
          en: "Mistake: hand-fixing inside container",
        },
        body: {
          ar: "تختفي بإعادة الإنشاء؛ أصلح الصورة أو الإعدادات.",
          en: "Vanish on recreation; fix image or config.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: جولة تشخيص", en: "Exercise: diagnosis tour" },
        prompt: {
          ar: "على sanad-web: اعرض حالتها، وآخر 10 سطور سجل، وادخل صدفتها واعرض hostname، ثم اخرج وتأكد أنها ما زالت تعمل.",
          en: "On sanad-web: show state, last 10 log lines, enter shell show hostname, exit and confirm still running.",
        },
        requirements: {
          ar: ["أربعة أوامر بترتيب منطقي."],
          en: ["Four commands in logical order."],
        },
        hint: { ar: "ps ثم logs ثم exec ثم ps.", en: "ps, logs, exec, ps." },
        solution: {
          language: "bash",
          code: "docker ps -a\ndocker logs --tail 10 sanad-web\ndocker exec -it sanad-web sh -c hostname\ndocker ps",
          explanation: {
            ar: "حالة وسجل وداخل وتأكيد استمرار.",
            en: "State, log, inside, confirm continuity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انتقي حقلًا من inspect",
          en: "Exercise: extract an inspect field",
        },
        prompt: {
          ar: "استخدم inspect مع --format لطباعة عنوان IP لحاوية sanad-web فقط.",
          en: "Use inspect with --format to print only sanad-web IP address.",
        },
        requirements: {
          ar: ["مخرجات سطر واحد عنوان IP."],
          en: ["One-line IP output."],
        },
        hint: {
          ar: "الحقل داخل NetworkSettings.Networks.",
          en: "Field inside NetworkSettings.Networks.",
        },
        solution: {
          language: "bash",
          code: "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' sanad-web",
          explanation: {
            ar: "قالب ينتقي العنوان من JSON الضخم.",
            en: "Template extracts address from huge JSON.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالات: أُنشئت، تعمل، خرجت برمز خروج.",
      "ps للعاملة وps -a للكل.",
      "logs قصة التطبيق و-f متابعة حية.",
      "exec دخول تشخيصي مؤقت الأثر.",
      "inspect تفاصيل كاملة تُنتقى بقالب.",
    ],
    takeawaysEn: [
      "States: created, running, exited with code.",
      "ps running, ps -a all.",
      "logs is app story, -f follows live.",
      "exec is diagnostic entry, temporary effect.",
      "inspect full details, extract by template.",
    ],
    glossary: [
      {
        term: "Logs",
        definition: {
          ar: "سجلات: ما يطبعه التطبيق.",
          en: "What the app prints.",
        },
      },
      {
        term: "Exec",
        definition: {
          ar: "تنفيذ أمر داخل حاوية عاملة.",
          en: "Running a command in a running container.",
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
        term: "Inspect",
        definition: {
          ar: "فحص تفاصيل الحاوية JSON.",
          en: "Container details as JSON.",
        },
      },
      {
        term: "State",
        definition: {
          ar: "حالة الحاوية: تعمل أو خرجت.",
          en: "Running or exited.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: lifecycle commands\ndocker ps -a\ndocker logs --tail 20 sanad-web\ndocker exec -it sanad-web sh",
    quiz: [
      {
        questionAr: "حاوية بحالة Exited (0) بعد مهمة طباعة. الحكم؟",
        questionEn: "Container Exited (0) after a print task. Verdict?",
        optionsAr: ["فشلت", "المحرك مات", "الصورة تالفة", "نجحت وأنهت عملها"],
        optionsEn: [
          "Failed",
          "Engine died",
          "Image corrupt",
          "Succeeded and finished",
        ],
        answer: 3,
        explanationAr: "صفر رمز نجاح؛ الانتهاء طبيعي لمهمة قصيرة.",
        explanationEn: "Zero is success; ending is natural for short task.",
      },
      {
        questionAr: "تريد معرفة هل تصل طلبات الصفحة فعلًا. أول أمر؟",
        questionEn:
          "Want to know if page requests truly arrive. First command?",
        optionsAr: ["docker logs", "docker rm", "docker build", "docker pull"],
        optionsEn: ["docker logs", "docker rm", "docker build", "docker pull"],
        answer: 0,
        explanationAr: "السجلات تسجل كل طلب بوقته.",
        explanationEn: "Logs record every request with time.",
      },
      {
        questionAr:
          "عدّلت ملفًا بـexec داخل حاوية ثم أعدت إنشاءها فاختفى التعديل. لماذا؟",
        questionEn: "Edited via exec, recreated container, edit gone. Why?",
        optionsAr: [
          "Docker يخفي الملفات",
          "الحاوية الجديدة من الصورة الأصلية بلا تعديلات يدوية",
          "الصدفة حذفته",
          "المنفذ تغير",
        ],
        optionsEn: [
          "Docker hides files",
          "New container from original image without hand edits",
          "Shell deleted it",
          "Port changed",
        ],
        answer: 1,
        explanationAr: "التعديل اليدوي لا يدخل الصورة.",
        explanationEn: "Hand edits never enter the image.",
      },
      {
        questionAr: "docker ps فارغ لكن ps -a يعرض حاويات Exited. المعنى؟",
        questionEn:
          "docker ps empty but ps -a shows Exited containers. Meaning?",
        optionsAr: [
          "Docker معطّل",
          "الصور حذفت",
          "لا حاويات عاملة الآن ومتوقفة موجودة",
          "الشبكة مقطوعة",
        ],
        optionsEn: [
          "Docker broken",
          "Images deleted",
          "None running now, stopped exist",
          "Network down",
        ],
        answer: 2,
        explanationAr: "ps للعاملة فقط.",
        explanationEn: "ps is running only.",
      },
    ],
  },
];
