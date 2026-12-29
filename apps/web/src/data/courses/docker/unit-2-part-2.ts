import type { CourseLesson } from "@/data/course-types";

export const dockerUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "container-networks-dns",
    titleAr:
      "شبكات الحاويات (Container Networks): أسماء تتكلم ومنافذ لا تُنشر عبثًا",
    titleEn: "Container networks: names that talk, ports not published in vain",
    summaryAr:
      "تربط حاوياتك بشبكة خاصة تتكلم فيها بالأسماء كـdb وcache دون نشر منافذ للعالم، وتفهم DNS الداخلي وفخ localhost داخل الحاوية وشبكة bridge الافتراضية.",
    summaryEn:
      "Connect containers on a private network talking by names like db and cache without publishing ports to the world; understand internal DNS, the localhost trap inside containers, and default bridge.",
    duration: "70 دقيقة",
    source: "https://docs.docker.com/engine/network/",
    prerequisitesAr: ["الدروس السابقة: خدمات وحجوم ومنافذ منشورة."],
    prerequisitesEn: ["Previous: services, volumes, published ports."],
    objectivesAr: [
      "إنشاء شبكة حاويات خاصة وربط خدمات بها.",
      "الاتصال باسم الحاوية عبر DNS داخلي.",
      "شرح فخ localhost داخل الحاوية.",
      "تمييز نشر منفذ عن اتصال داخلي.",
      "فحص شبكة وأعضائها وعناوينها.",
    ],
    objectivesEn: [
      "Create private container network, attach services.",
      "Connect by container name via internal DNS.",
      "Explain localhost trap inside container.",
      "Distinguish port publishing from internal connection.",
      "Inspect network, members, addresses.",
    ],
    explanationAr: [
      "شبكة الحاويات (Network) غرفة خاصة تضع فيها حاويات تتكلم معًا: تطبيق وقاعدة وذاكرة. داخل الغرفة كل حاوية تُنادى باسمها بفضل DNS داخلي يترجم الاسم لعنوانها، فتتصل الشيفرة بـdb:5432 لا برقم IP يتغير كل إعادة إنشاء.",
      "فخ localhost: داخل الحاوية localhost يعني الحاوية نفسها لا حاسوبك ولا حاوية أخرى. تطبيق يتصل بـlocalhost:5432 داخل حاويته يطرق بابه هو فيفشل، والصواب اسم حاوية القاعدة على شبكة مشتركة. هذا أشهر خطأ اتصال في عالم الحاويات إطلاقًا.",
      "نشر المنفذ للعالم الخارجي فقط: متصفحك يحتاج بابًا منشورًا لخادم الويب، لكن قاعدة بيانات يكلمها التطبيق داخليًا لا تحتاج نشرًا أصلًا. كل منفذ لا تنشره باب مغلق أمام الإنترنت مجانًا؛ انشر أقل ما يمكن.",
      "شبكة bridge الافتراضية تصل الحاويات بالإنترنت وتسمح باتصال بالأرقام لا الأسماء غالبًا، بينما شبكة معرفة منك (User-Defined Bridge) تمنح DNS بالأسماء وعزلًا بين مشاريعك. أنشئ شبكة لكل مشروع دائمًا عادة مهنية بسيطة.",
    ],
    explanationEn: [
      "A container network is a private room where containers talk: app, database, cache. Inside, each container is called by name thanks to internal DNS translating name to address, so code connects to db:5432 not an IP changing each recreation.",
      "Localhost trap: inside a container localhost means itself, not your computer nor another container. An app connecting localhost:5432 inside knocks its own door and fails; correct is database container name on shared network. This is the most famous connection error in containers.",
      "Port publishing is for outside world only: your browser needs published door to web server, but database spoken to internally needs no publishing at all. Every unpublished port is a door closed to internet for free; publish the minimum.",
      "Default bridge connects containers to internet and allows IP connection, usually not names; a user-defined bridge grants name DNS and isolation between projects. Always create a network per project—a simple professional habit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — غرفة بثلاثة أسماء",
          en: "Start here: easy example first — a room with three names",
        },
        paragraphs: {
          ar: [
            "أنشئ شبكة مشروع وضع فيها قاعدة وذاكرة وخادمًا، ثم من داخل الخادم نادِ القاعدة باسمها. أسماء تتكلم دون أي منفذ منشور للخدمتين الداخليتين.",
          ],
          en: [
            "Create project network, place database, cache, server in it, then from inside server call database by name. Names talk with no published ports for internal services.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker network create sanad-net\ndocker run -d --name db --network sanad-net --env-file .env -v sanad-db-data:/var/lib/postgresql/data postgres:17\ndocker run -d --name cache --network sanad-net redis:7.4\ndocker run -d --name web --network sanad-net -p 127.0.0.1:8080:80 nginx:1.27",
          explanation: {
            ar: "سطرًا سطرًا: (1) إنشاء شبكة sanad-net خاصة بمشروعك. (2) قاعدة باسم db على الشبكة بلا منفذ منشور لأن التطبيق وحده يكلمها داخليًا. (3) ذاكرة باسم cache على الشبكة بلا نشر أيضًا. (4) خادم ويب باسم web على الشبكة ومنفذه وحده منشور محليًا لمتصفحك. جرّب: لاحظ غياب -p عن الخدمتين الداخليتين قصدًا أمنيًا.",
            en: "Line by line: (1) create sanad-net project network. (2) database named db on network, no published port because only app talks internally. (3) cache named cache on network, also unpublished. (4) web server named web on network, only its port published locally for browser. Try: notice missing -p on internal services—deliberate security.",
          },
          expectedOutput:
            "a7b8c9d0e1f2... (network ID)\n# db, cache, web running on sanad-net",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاسم عنوان داخل الشبكة",
            en: "Note: name is address inside network",
          },
          body: {
            ar: "db وcache أسماء حاويات وعناوين DNS معًا داخل sanad-net؛ خارجها لا معنى لهما.",
            en: "db and cache are container names and DNS addresses together inside sanad-net; outside they mean nothing.",
          },
        },
      },
      {
        title: { ar: "اختبر الاتصال بالأسماء", en: "Test connection by names" },
        paragraphs: {
          ar: [
            "من داخل حاوية web اطرق بابي db وcache بأدوات فحص، وجرّب localhost لترى الفخ بعينك: يرد عليك web نفسه لا القاعدة.",
          ],
          en: [
            "From inside web container knock on db and cache doors with check tools, try localhost to see trap yourself: web itself answers, not database.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker exec web ping -c1 db\ndocker exec cache redis-cli ping\ndocker network inspect sanad-net",
          explanation: {
            ar: "سطرًا سطرًا: (1) exec داخل web ينفّذ ping مرة واحدة لاسم db فيترجمه DNS الداخلي لعنوان القاعدة ويرد. (2) فحص Redis من داخل حاويته يرد PONG. (3) inspect الشبكة يعرض أعضاءها وعناوينهم الداخلية. جرّب: docker exec web ping -c1 localhost ولاحظ أنه يرد من web نفسه دليل الفخ.",
            en: "Line by line: (1) exec inside web pings name db once; internal DNS translates to database address, replies. (2) Redis check inside its container replies PONG. (3) network inspect lists members and internal addresses. Try: docker exec web ping -c1 localhost; it replies from web itself, trap proof.",
          },
          expectedOutput:
            "64 bytes from db.sanad-net (172.18.0.2): icmp_seq=1 time=0.1 ms\nPONG",
        },
        table: {
          title: {
            ar: "قرار: أنشر المنفذ أم أكتفي بالشبكة؟",
            en: "Decision: publish port or network only?",
          },
          headers: {
            ar: ["من يكلم الخدمة؟", "النشر", "لماذا"],
            en: ["Who talks to service?", "Publish?", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "متصفح مستخدم خارجي",
                "انشر محليًا أو عامًا بقصد",
                "باب وحيد مقصود",
              ],
              cellsEn: [
                "External user browser",
                "Publish locally/publicly deliberately",
                "Single intended door",
              ],
            },
            {
              cellsAr: [
                "تطبيق على نفس الشبكة",
                "لا تنشر",
                "اسم داخلي يكفي وأأمن",
              ],
              cellsEn: [
                "App on same network",
                "Do not publish",
                "Internal name suffices, safer",
              ],
            },
            {
              cellsAr: [
                "أداة على حاسوبك للتصحيح",
                "انشر 127.0.0.1 مؤقتًا",
                "وصولك فقط",
              ],
              cellsEn: [
                "Tool on your computer debugging",
                "Publish 127.0.0.1 temporarily",
                "Only you reach",
              ],
            },
            {
              cellsAr: [
                "خدمة مشروع آخر",
                "شبكة مشتركة مقصودة أو API",
                "عزل افتراضي بين مشاريع",
              ],
              cellsEn: [
                "Other project service",
                "Deliberate shared network or API",
                "Default isolation between projects",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: localhost داخل الحاوية هي نفسها",
            en: "Warning: localhost inside container is itself",
          },
          body: {
            ar: "شيفرة تتصل بـlocalhost لقاعدة في حاوية أخرى ستفشل دائمًا؛ استخدم اسم الحاوية على شبكة مشتركة.",
            en: "Code connecting localhost to database in another container always fails; use container name on shared network.",
          },
        },
      },
      {
        title: {
          ar: "عزل المشاريع وتنظيف الشبكات",
          en: "Project isolation and network cleanup",
        },
        paragraphs: {
          ar: [
            "شبكة لكل مشروع تعزل أسماءه وخدماته عن غيره: db في مشروعك غير db في مشروع جارك. احذف شبكة بعد إزالة حاوياتها، واعرض شبكاتك لتعرف خريطتك.",
          ],
          en: [
            "Network per project isolates its names/services from others: your db is not neighbor project's db. Remove network after its containers, list networks to know your map.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker network ls\ndocker network inspect sanad-net --format '{{range .Containers}}{{.Name}} {{end}}'",
          explanation: {
            ar: "سطرًا سطرًا: (1) ls يعرض كل الشبكات: افتراضية bridge وhost وnone وشبكتك sanad-net. (2) inspect بقالب يطبع أسماء الحاويات الأعضاء فقط. جرّب: أنشئ شبكة مشروع ثانٍ وحاوية db فيها ولاحظ تعايش الاسمين بعزل كامل.",
            en: "Line by line: (1) ls lists all networks: default bridge/host/none and your sanad-net. (2) inspect template prints member container names only. Try: create second project network with db container; names coexist fully isolated.",
          },
          expectedOutput:
            "NETWORK ID  NAME       DRIVER\nabc123      bridge     bridge\ndef456      sanad-net  bridge\ndb cache web",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أسماء خدمة قصيرة ثابتة",
            en: "Tip: short stable service names",
          },
          body: {
            ar: "db وcache وweb أسماء تتكلم بها الشيفرة؛ ثبّتها ولا تغيّرها كل إعادة إنشاء كأسماء عشوائية.",
            en: "db, cache, web are names code speaks; keep them stable, never random per recreation.",
          },
        },
      },
      {
        title: {
          ar: "شبكة خاصة بأسماء خدمات ومنافذ داخلية غير منشورة",
          en: "Private network with service names and unpublished internal ports",
        },
        paragraphs: {
          ar: [
            "شبكة حاويات مخصصة تمنح أسماء DNS داخلية: تطبيق يصل قاعدة باسم db لا عنوان IP متغير، وخدمات معزولة عن شبكات أخرى. في الكود شبكة وخدمتان وطلب باسم؛ منفذ قاعدة داخلي غير منشور لمضيف فلا وصول خارجي. شبكة افتراضية قديمة بلا أسماء مريحة، فمخصصة دائمًا لمشروع. وعزل شبكات بيئات ومشاريع يمنع وصولًا عرضيًا بين تطبيقات مضيف واحد.",
            "ومنفذ منشور بوابة مقصودة فقط لخدمات واجهة، وربط محلي لتطوير. وفحص شبكة يعرض حاويات متصلة وعناوينها عند تشخيص اسم لا يحل. وحاوية بلا شبكة لمهام معزولة قصوى. تصميم شبكة حاويات أمن ووضوح: كل خدمة تصل ما تحتاجه باسم ثابت، ولا شيء مكشوف بلا سبب معلن.",
          ],
          en: [
            "A custom container network grants internal DNS names: an app reaches a database by the name db, not a changing IP address, and services are isolated from other networks. In the code, a network, two services, and a request by name; the database port is internal unpublished to the host, so no external access. The old default network lacks convenient names, so custom always for a project. Isolating environment and project networks prevents accidental access between applications on one host.",
            "A published port is an intentional gateway only for interface services, with local binding for development. Inspecting a network shows connected containers and addresses when diagnosing an unresolved name. A container with no network for maximum-isolation tasks. Container network design is security and clarity: each service reaches what it needs by a stable name, and nothing is exposed without a declared reason.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker network create store-net\ndocker run -d --name db --network store-net postgres:16\n# no published port: internal only\ndocker run -d --name app --network store-net -p 8000:8000 store:1.0\n# app connects to host \"db\" port 5432 by DNS name",
          explanation: {
            ar: "شبكة مخصصة باسم قاعدة داخلي ومنفذ تطبيق منشور وحده، فعزل وأسماء ثابتة بلا كشف قاعدة.",
            en: "A custom network with an internal database name and only the app port published, so isolation and stable names without exposing the database.",
          },
          expectedOutput: "app reaches db:5432 by name; only 8000 published",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: localhost لقاعدة بحاوية أخرى",
          en: "Mistake: localhost for database in another container",
        },
        body: {
          ar: "يعني الحاوية نفسها؛ اسم القاعدة على شبكة مشتركة.",
          en: "Means itself; database name on shared network.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر منفذ قاعدة للعالم بلا حاجة",
          en: "Mistake: publishing database port needlessly",
        },
        body: {
          ar: "داخليًا بالاسم يكفي؛ النشر باب هجوم مجاني.",
          en: "Internal name suffices; publishing is free attack door.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة افتراضية وتوقع أسماء",
          en: "Mistake: default bridge expecting names",
        },
        body: {
          ar: "أنشئ شبكة معرفة لتحصل DNS بالأسماء.",
          en: "Create user-defined network for name DNS.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ثلاث خدمات تتكلم",
          en: "Exercise: three talking services",
        },
        prompt: {
          ar: "أنشئ شبكة وضع db وcache وweb فيها بلا نشر إلا web محليًا، واختبر ping بالاسمين من web.",
          en: "Create network with db/cache/web, publish only web locally, test ping both names from web.",
        },
        requirements: {
          ar: ["رد ping من db وcache.", "لا منفذ منشور لقاعدة/ذاكرة."],
          en: [
            "Ping replies from db/cache.",
            "No published database/cache port.",
          ],
        },
        hint: {
          ar: "--network نفسه للثلاثة.",
          en: "Same --network for all three.",
        },
        solution: {
          language: "bash",
          code: "docker network create sanad-net\ndocker run -d --name db --network sanad-net --env-file .env postgres:17\ndocker run -d --name cache --network sanad-net redis:7.4\ndocker run -d --name web --network sanad-net -p 127.0.0.1:8080:80 nginx:1.27\ndocker exec web ping -c1 db && docker exec web ping -c1 cache",
          explanation: {
            ar: "أسماء داخلية تتكلم وباب خارجي واحد.",
            en: "Internal names talk, one external door.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص فخ localhost",
          en: "Exercise: diagnose localhost trap",
        },
        prompt: {
          ar: "تطبيق بحاوية يفشل اتصاله بـlocalhost:5432 وقاعدته بحاوية db على شبكة مشتركة. اشرح واصلح سلسلة الاتصال.",
          en: "App container fails connecting localhost:5432, database in db container shared network. Explain and fix connection string.",
        },
        requirements: {
          ar: ["تفسير localhost داخل الحاوية.", "سلسلة باسم db."],
          en: ["Explain localhost inside container.", "String with db name."],
        },
        hint: {
          ar: "localhost = أنا نفسي داخل الصندوق.",
          en: "localhost = myself inside box.",
        },
        solution: {
          language: "text",
          code: "Inside app container, localhost is the app itself, not the database.\nFix: postgres://user:pass@db:5432/sanad_shop  (db = container name on shared network)",
          explanation: {
            ar: "الاسم عنوان داخلي ثابت لا يتغير بإعادة إنشاء.",
            en: "Name is stable internal address across recreation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شبكة مشروع غرفة خاصة بأسماء DNS.",
      "localhost داخل الحاوية هي نفسها.",
      "انشر أقل منافذ ممكنة للخارج.",
      "شبكة معرفة تمنح أسماء وعزلًا.",
      "أسماء خدمة قصيرة ثابتة تتكلم بها الشيفرة.",
    ],
    takeawaysEn: [
      "Project network is private room with DNS names.",
      "Localhost inside container is itself.",
      "Publish minimum ports outward.",
      "User-defined network grants names/isolation.",
      "Short stable service names code speaks.",
    ],
    glossary: [
      {
        term: "Network",
        definition: {
          ar: "شبكة حاويات خاصة بمشروع.",
          en: "Private project container network.",
        },
      },
      {
        term: "DNS",
        definition: {
          ar: "ترجمة اسم لعنوان داخلي.",
          en: "Name-to-address translation.",
        },
      },
      {
        term: "Bridge",
        definition: {
          ar: "شبكة افتراضية تصل بالخارج.",
          en: "Default network to outside.",
        },
      },
      {
        term: "Service name",
        definition: {
          ar: "اسم حاوية عنوان داخلي.",
          en: "Container name as internal address.",
        },
      },
      {
        term: "Isolation",
        definition: {
          ar: "عزل مشاريع عن بعضها.",
          en: "Projects separated from each other.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: private network by names\ndocker network create sanad-net\ndocker run -d --name db --network sanad-net --env-file .env postgres:17\ndocker run -d --name web --network sanad-net -p 127.0.0.1:8080:80 nginx:1.27",
    quiz: [
      {
        questionAr:
          "تطبيق يتصل بـlocalhost:5432 داخل حاويته وقاعدته بحاوية أخرى. النتيجة؟",
        questionEn:
          "App connects localhost:5432 inside its container, database elsewhere. Result?",
        optionsAr: [
          "ينجح دائمًا",
          "ينجح ببطء",
          "ينشر المنفذ",
          "يفشل: localhost هو التطبيق نفسه",
        ],
        optionsEn: [
          "Always succeeds",
          "Succeeds slowly",
          "Publishes port",
          "Fails: localhost is app itself",
        ],
        answer: 3,
        explanationAr: "استخدم اسم حاوية القاعدة على شبكة مشتركة.",
        explanationEn: "Use database container name on shared network.",
      },
      {
        questionAr: "قاعدة يكلمها تطبيقك داخليًا فقط. تنشر منفذها؟",
        questionEn: "Database spoken to internally only. Publish its port?",
        optionsAr: [
          "لا؛ اسم داخلي يكفي وأأمن",
          "نعم للعالم",
          "نعم بلا ربط",
          "أحيانًا عشوائيًا",
        ],
        optionsEn: [
          "No; internal name suffices, safer",
          "Yes to world",
          "Yes unbound",
          "Sometimes randomly",
        ],
        answer: 0,
        explanationAr: "كل نشر باب هجوم إضافي بلا حاجة.",
        explanationEn: "Each publish is needless attack door.",
      },
      {
        questionAr: "أسماء الحاويات لا تترجم على bridge الافتراضية. الحل؟",
        questionEn: "Container names do not resolve on default bridge. Fix?",
        optionsAr: [
          "منفذ أكبر",
          "شبكة معرفة منك User-Defined",
          "وسم جديد",
          "حذف الصور",
        ],
        optionsEn: [
          "Bigger port",
          "User-defined network",
          "New tag",
          "Delete images",
        ],
        answer: 1,
        explanationAr: "الشبكة المعرفة تمنح DNS بالأسماء.",
        explanationEn: "User-defined grants name DNS.",
      },
      {
        questionAr:
          "عنوان IP قاعدة تغير بعد إعادة إنشاء وشيفرتك برقم ثابت انكسرت. الوقاية؟",
        questionEn:
          "Database IP changed after recreation, hard-coded IP broke. Prevention?",
        optionsAr: [
          "ثبّت IP يدويًا دائمًا",
          "انشر كل المنافذ",
          "اتصل باسم الحاوية عبر DNS الداخلي",
          "أعد التثبيت",
        ],
        optionsEn: [
          "Always fix IP manually",
          "Publish all ports",
          "Connect by container name via internal DNS",
          "Reinstall",
        ],
        answer: 2,
        explanationAr: "الاسم ثابت والرقم يتغير.",
        explanationEn: "Name stable, number changes.",
      },
    ],
  },
  {
    slug: "compose-first-stack",
    titleAr: "Docker Compose: كل خدماتك في ملف واحد (One File, Whole Stack)",
    titleEn: "Docker Compose: all your services in one file",
    summaryAr:
      "تستبدل أوامر run الطويلة المتكررة بملف compose.yaml يصف خدماتك وشبكتها وحجومها، وتشغّل الكل بأمر up وتوقفه بـdown وتقرأ سجلاته مجمعة.",
    summaryEn:
      "Replace long repeated run commands with a compose.yaml describing services, network, and volumes; start all with up, stop with down, read combined logs.",
    duration: "75 دقيقة",
    source: "https://docs.docker.com/compose/",
    prerequisitesAr: ["الدروس السابقة: شبكات وحجوم وخدمات بأوامر منفصلة."],
    prerequisitesEn: ["Previous: networks, volumes, separate commands."],
    objectivesAr: [
      "كتابة compose.yaml بخدمتين وشبكة وحجم.",
      "تشغيل الكل وإيقافه بأوامر Compose.",
      "قراءة حالة وسجلات الخدمات مجمعة.",
      "استخدام متغيرات بيئة وملف .env في Compose.",
      "حذف المكدس دون حذف بياناته قصدًا.",
    ],
    objectivesEn: [
      "Write compose.yaml with two services, network, volume.",
      "Start/stop all with Compose commands.",
      "Read combined service state/logs.",
      "Use env vars and .env in Compose.",
      "Remove stack without deleting data deliberately.",
    ],
    explanationAr: [
      "Compose أداة تصف مكدس خدماتك (Stack) في ملف YAML واحد: كل خدمة صورتها ومنافذها وحجومها وبيئتها وشبكتها. بدل خمسة أوامر run طويلة تنساها، ملف واحد في Git يراجعه فريقك ويشغّله أي عضو بأمر واحد متماثل.",
      "YAML صيغة نصية بمسافات بادئة تعني التبعية: services تحتها أسماء خدمات، وتحت كل خدمة خصائصها. مسافة خاطئة تكسر الملف، فاستخدم مسافتين ثابتتين ولا علامات جدولة أبدًا. أسماء الخدمات في الملف هي أسماء DNS على شبكة المشروع تلقائيًا.",
      "Compose ينشئ شبكة مشروع وحجومًا مسماة تلقائيًا ويربط الخدمات بها، ويسبق أسماء الحاويات باسم المشروع. أمر up -d يشغّل الكل خلفية، وps يعرض الحالة، وlogs -f يتابع الكل، وdown يوقف ويحذف الحاويات والشبكة ويبقي الحجوم إلا طلبت حذفها صراحة بـ-v الخطر.",
      "متغيرات في compose.yaml بصيغة ${VAR} تُقرأ من ملف .env بجانبه أو بيئة الطرفية، فتبقى الأسرار خارج الملف الموصوف في Git. وbuild بدل image يبني خدمتك من Dockerfile محلي، فيجمع Compose بناءك وتشغيل خدماتك الجاهزة معًا.",
    ],
    explanationEn: [
      "Compose describes your service stack in one YAML file: each service's image, ports, volumes, environment, network. Instead of five long run commands you forget, one file in Git your team reviews and any member runs identically with one command.",
      "YAML is text format where indentation means nesting: services holds service names, under each its properties. Wrong indentation breaks file; use consistent two spaces, never tabs. Service names in file are DNS names on project network automatically.",
      "Compose auto-creates project network and named volumes, attaches services, prefixes container names with project. up -d starts all detached, ps shows state, logs -f follows all, down stops/removes containers/network keeping volumes unless explicit dangerous -v.",
      "Variables in compose.yaml as ${VAR} read from adjacent .env or shell environment, keeping secrets out of Git-described file. build instead of image builds your service from local Dockerfile, combining your build with ready services together.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خدمتان في ملف",
          en: "Start here: easy example first — two services in a file",
        },
        paragraphs: {
          ar: [
            "ويب وقاعدة في compose.yaml واحد: اقرأ كل سطر واربطه بما تعلمته من أوامر run؛ Compose ترجمة وصفية لأوامرك لا سحر جديد.",
          ],
          en: [
            "Web and database in one compose.yaml: read each line mapping to run commands you learned; Compose is descriptive translation of your commands, no new magic.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'services:\n  web:\n    image: nginx:1.27\n    ports:\n      - "127.0.0.1:8080:80"\n  db:\n    image: postgres:17\n    environment:\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}\n      POSTGRES_DB: sanad_shop\n    volumes:\n      - db-data:/var/lib/postgresql/data\nvolumes:\n  db-data:',
          explanation: {
            ar: "سطرًا سطرًا: (1) services بداية قائمة الخدمات. (2) web اسم خدمة وعنوان DNS. (3) صورتها المثبتة. (4) ports قائمة منافذ منشورة. (5) منفذ محلي 8080 إلى 80 بين علامتي تنصيص حتى لا يفسر YAML الرقم. (6) db خدمة قاعدة بلا منفذ منشور. (7) صورتها. (8) environment متغيراتها. (9) كلمة مرور من متغير خارجي لا مكتوبة هنا. (10) اسم قاعدة. (11) volumes حجومها. (12) حجم db-data بمسار بيانات القاعدة. (13) volumes العليا تعلن الحجوم المسماة. (14) db-data حجم يديره Compose. جرّب: غيّر منفذ web الأيسر وأعد up.",
            en: "Line by line: (1) services starts service list. (2) web service name and DNS address. (3) its pinned image. (4) ports published list. (5) local 8080 to 80 quoted so YAML does not interpret number. (6) db database service, no published port. (7) its image. (8) environment variables. (9) password from external variable, not written here. (10) database name. (11) its volumes. (12) db-data volume at database data path. (13) top-level volumes declares named volumes. (14) db-data Compose-managed volume. Try: change web left port, up again.",
          },
          expectedOutput: "# compose.yaml saved; .env holds POSTGRES_PASSWORD",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اسم الملف compose.yaml",
            en: "Note: file named compose.yaml",
          },
          body: {
            ar: "الاسم الحديث compose.yaml وdocker-compose.yml القديم يعمل أيضًا؛ اختر الحديث في مشاريعك الجديدة.",
            en: "Modern name compose.yaml; old docker-compose.yml also works; choose modern in new projects.",
          },
        },
      },
      {
        title: { ar: "شغّل وراقب وأوقف", en: "Start, watch, stop" },
        paragraphs: {
          ar: [
            "ثلاثة أوامر تدير المكدس كله: up للتشغيل، وps وlogs للمراقبة، وdown للإيقاف النظيف مع بقاء البيانات في الحجم.",
          ],
          en: [
            "Three commands manage whole stack: up to start, ps/logs to watch, down for clean stop with data staying in volume.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker compose up -d\ndocker compose ps\ndocker compose logs -f --tail 20\ndocker compose down",
          explanation: {
            ar: "سطرًا سطرًا: (1) up -d يبني عند الحاجة وينشئ شبكة وحجمًا ويشغّل الخدمتين خلفية. (2) ps يعرض خدمتي المشروع وحالتهما ومنافذهما. (3) logs -f يتابع سجلات الكل مسبوقة باسم الخدمة و--tail 20 آخر الأسطر. (4) down يوقف ويحذف الحاويات والشبكة ويبقي حجم db-data ببياناته. جرّب: up بعد down وستجد بيانات القاعدة باقية.",
            en: "Line by line: (1) up -d builds if needed, creates network/volume, starts both detached. (2) ps lists project services, state, ports. (3) logs -f follows all logs prefixed by service name, --tail 20 last lines. (4) down stops/removes containers/network, keeps db-data volume with data. Try: up after down; database data remains.",
          },
          expectedOutput:
            "[+] Running 3/3\n Network sanad_default  Created\n Container sanad-web-1  Started\n Container sanad-db-1   Started",
        },
        table: {
          title: {
            ar: "قرار: أي أمر Compose الآن؟",
            en: "Decision: which Compose command now?",
          },
          headers: {
            ar: ["الحاجة", "الأمر", "ملاحظة"],
            en: ["Need", "Command", "Note"],
          },
          rows: [
            {
              cellsAr: ["تشغيل الكل", "docker compose up -d", "خلفية"],
              cellsEn: ["Start all", "docker compose up -d", "Detached"],
            },
            {
              cellsAr: [
                "إعادة بناء خدمتي بعد تعديل",
                "docker compose up -d --build",
                "يبني ثم يشغّل",
              ],
              cellsEn: [
                "Rebuild my service after edit",
                "docker compose up -d --build",
                "Builds then starts",
              ],
            },
            {
              cellsAr: [
                "إيقاف مع بقاء بيانات",
                "docker compose down",
                "حجوم تبقى",
              ],
              cellsEn: [
                "Stop keeping data",
                "docker compose down",
                "Volumes stay",
              ],
            },
            {
              cellsAr: [
                "مسح كل شيء ببياناته",
                "docker compose down -v",
                "خطر: يحذف الحجوم",
              ],
              cellsEn: [
                "Erase everything with data",
                "docker compose down -v",
                "Danger: deletes volumes",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: down -v يمسح بياناتك",
            en: "Warning: down -v erases your data",
          },
          body: {
            ar: "حرف v واحد يحذف حجوم المشروع ببيانات قواعدها؛ لا تكتبه إلا قصدًا كاملًا ونسخًا احتياطيًا.",
            en: "One letter v deletes project volumes with database data; type it only with full intent and backup.",
          },
        },
      },
      {
        title: {
          ar: "تحقق من الملف قبل التشغيل",
          en: "Validate file before running",
        },
        paragraphs: {
          ar: [
            "أمر config يعرض الملف بعد حل المتغيرات ودمج الإعدادات، فيكشف أخطاء YAML ومتغيرات مفقودة قبل تشغيل نصف مكدس. عادة دقيقة توفر ساعة تخمين.",
          ],
          en: [
            "config command shows file after variable resolution and merging, revealing YAML errors and missing variables before half-stack starts. A minute habit saving an hour guessing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'docker compose config\ndocker compose exec db psql -U postgres -d sanad_shop -c "SELECT 1;"',
          explanation: {
            ar: "سطرًا سطرًا: (1) config يطبع الإعداد النهائي المحلول للمراجعة، وانتبه ألا تشارك مخرجاته علنًا إن فيها أسرار محلولة. (2) exec داخل خدمة db باسمها في Compose ينفّذ استعلام فحص يعيد 1 دليل قاعدة حية. جرّب: احذف متغيرًا من .env وشغّل config لترى تحذيره.",
            en: "Line by line: (1) config prints final resolved configuration for review; do not share output publicly if resolved secrets inside. (2) exec inside db service by Compose name runs check query returning 1, proof database alive. Try: remove variable from .env, run config, see warning.",
          },
          expectedOutput:
            "name: sanad\nservices:\n  db:\n    image: postgres:17\n ?column?\n----------\n        1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مخرجات config قد تفضح أسرارًا",
            en: "Security: config output may expose secrets",
          },
          body: {
            ar: "config يحل المتغيرات لقيمها الحقيقية؛ لا تلصقه في قضية عامة أو محادثة فريق واسعة.",
            en: "config resolves variables to real values; never paste it in public issue or wide team chat.",
          },
        },
      },
      {
        title: {
          ar: "ملف Compose واحد يصف مكدسًا كاملًا قابل إعادة",
          en: "One Compose file describing a whole reproducible stack",
        },
        paragraphs: {
          ar: [
            "Docker Compose يصف خدمات وشبكات وأحجامًا وبيئة في ملف YAML واحد مرقم إصدارات، فيقوم مكدس كامل بأمر واحد على أي جهاز فريق. في الكود خدمتا تطبيق وقاعدة بحجم وبيئة ومنفذ؛ أسماء خدمات DNS داخلية تلقائيًا. ملف Compose توثيق تشغيل حي يراجع ككود، بدل أوامر طويلة في ذاكرة شخص. وملف بيئة منفصل لأسرار محلية لا يدخل مستودعًا.",
            "وأوامر دورة: رفع ببناء، وسجلات خدمة، وحالة، وإيقاف مع إبقاء أحجام أو حذفها بوعي. وتجاوزات بيئة تطوير وإنتاج بملفات إضافية تدمج، بلا نسخ مكدس كامل. وفحص صحة خدمة واعتماد مشروط بصحة لا مجرد بدء حاوية قاعدة لم تجهز. Compose مثالي تطوير وخادم واحد صغير، وحدوده تقود Kubernetes عند توسع وتنسيق معقد.",
          ],
          en: [
            "Docker Compose describes services, networks, volumes, and environment in one versioned YAML file, so a whole stack rises in one command on any team machine. In the code, app and database services with volume, environment, and port; service names are automatic internal DNS. A Compose file is living run documentation reviewed as code, instead of long commands in one person's memory. A separate environment file for local secrets does not enter a repository.",
            "Lifecycle commands: up with build, service logs, status, and down keeping volumes or deleting them consciously. Development and production environment overrides in additional merged files, without copying the whole stack. A service health check and dependency conditioned on health, not merely a database container started unready. Compose is ideal for development and a small single server, and its limits lead to Kubernetes at complex scale and orchestration.",
          ],
        },
        code: {
          language: "yaml",
          snippet: "services:\n  app:\n    build: .\n    ports:\n      - \"8000:8000\"\n    environment:\n      DATABASE_URL: postgres://app:secret@db:5432/store\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: secret\n      POSTGRES_DB: store\n    volumes:\n      - store-data:/var/lib/postgresql/data\n    healthcheck:\n      test: [\"CMD\", \"pg_isready\", \"-U\", \"app\"]\n      interval: 5s\n      retries: 5\nvolumes:\n  store-data:\n# docker compose up -d --build",
          explanation: {
            ar: "ملف Compose بخدمتين وحجم وصحة قاعدة واعتماد مشروط يقوم مكدسًا كاملًا بأمر واحد قابل إعادة فريق.",
            en: "A Compose file with two services, volume, database health, and conditioned dependency raises a whole stack in one team-reproducible command.",
          },
          expectedOutput: "docker compose up -d --build",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: علامات جدولة في YAML", en: "Mistake: tabs in YAML" },
        body: {
          ar: "مسافات فقط بثبات؛ الجدولة تكسر التحليل.",
          en: "Spaces only consistently; tabs break parsing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: down -v عادة يومية",
          en: "Mistake: down -v as daily habit",
        },
        body: {
          ar: "يمسح بيانات الحجوم؛ down وحده للإيقاف.",
          en: "Erases volume data; plain down to stop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر مكتوب في compose.yaml",
          en: "Mistake: secret written in compose.yaml",
        },
        body: {
          ar: "متغير ${VAR} من .env خارج Git.",
          en: "${VAR} from .env outside Git.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: مكدسك الأول", en: "Exercise: your first stack" },
        prompt: {
          ar: "اكتب compose.yaml بخدمتي web وdb وحجم ومتغير سر، شغّله، تحقق بصفحة واستعلام، أوقفه بـdown وأعد تشغيله مؤكدًا بقاء البيانات.",
          en: "Write compose.yaml web/db, volume, secret variable; run, verify page/query, down, restart confirming data remains.",
        },
        requirements: {
          ar: ["بيانات باقية بعد down/up.", "لا سر في الملف."],
          en: ["Data remains after down/up.", "No secret in file."],
        },
        hint: { ar: "down بلا -v.", en: "down without -v." },
        solution: {
          language: "bash",
          code: "docker compose config\ndocker compose up -d\ndocker compose ps\ncurl http://localhost:8080\ndocker compose down && docker compose up -d",
          explanation: {
            ar: "وصف واحد يشغّل ويوقف ويعيد ببيانات باقية.",
            en: "One description starts/stops/restarts with data intact.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أضف خدمة ثالثة",
          en: "Exercise: add a third service",
        },
        prompt: {
          ar: "أضف cache من redis:7.4 لملفك بلا منفذ منشور وشغّل الكل واختبر ping من داخلها.",
          en: "Add cache redis:7.4 to file, no published port, run all, test ping inside it.",
        },
        requirements: {
          ar: ["ثلاث خدمات Up.", "cache بلا منفذ عالمي."],
          en: ["Three services Up.", "cache no global port."],
        },
        hint: {
          ar: "خدمة جديدة تحت services بنفس المسافات.",
          en: "New service under services, same indentation.",
        },
        solution: {
          language: "yaml",
          code: "  cache:\n    image: redis:7.4\n    restart: unless-stopped",
          explanation: {
            ar: "ثلاثة أسطر تضيف خدمة للشبكة والوصف.",
            en: "Three lines add service to network/description.",
          },
        },
      },
    ],
    takeawaysAr: [
      "compose.yaml وصف مكدس كامل في Git.",
      "أسماء الخدمات عناوين DNS تلقائيًا.",
      "up يشغّل وdown يوقف ويبقي الحجوم.",
      "down -v يمسح البيانات قصدًا فقط.",
      "أسرار بمتغيرات من .env لا في الملف.",
    ],
    takeawaysEn: [
      "compose.yaml describes whole stack in Git.",
      "Service names are DNS addresses automatically.",
      "up starts, down stops keeping volumes.",
      "down -v erases data, intent only.",
      "Secrets via variables from .env, not file.",
    ],
    glossary: [
      {
        term: "Compose",
        definition: {
          ar: "أداة وصف وتشغيل مكدس خدمات.",
          en: "Tool describing/running service stack.",
        },
      },
      {
        term: "Stack",
        definition: {
          ar: "مكدس خدمات مشروع معًا.",
          en: "Project services together.",
        },
      },
      {
        term: "Service",
        definition: {
          ar: "خدمة في ملف Compose.",
          en: "Service in Compose file.",
        },
      },
      {
        term: "YAML",
        definition: {
          ar: "صيغة وصف بمسافات بادئة.",
          en: "Indentation description format.",
        },
      },
      {
        term: "Project",
        definition: {
          ar: "مشروع Compose بشبكته وحجومه.",
          en: "Compose project with network/volumes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: Compose stack\n# services: web (nginx) + db (postgres) + volume db-data\ndocker compose up -d\ndocker compose ps",
    quiz: [
      {
        questionAr: "docker compose down ثم up وبيانات القاعدة باقية. لماذا؟",
        questionEn: "compose down then up, database data remains. Why?",
        optionsAr: [
          "down يبقي الحجوم ما لم -v",
          "البيانات في الصورة",
          "المتصفح خزنها",
          "الشبكة حفظتها",
        ],
        optionsEn: [
          "down keeps volumes unless -v",
          "Data in image",
          "Browser stored it",
          "Network saved it",
        ],
        answer: 0,
        explanationAr: "الحجم يعيش بعد حذف الحاويات.",
        explanationEn: "Volume outlives container removal.",
      },
      {
        questionAr: "ملف YAML يفشل تحليله ومسافاته تبدو صحيحة. مشتبه أول؟",
        questionEn: "YAML parse fails, indentation looks right. First suspect?",
        optionsAr: [
          "اسم الخدمة قصير",
          "علامات جدولة مخفية",
          "المنفذ رقمي",
          "الصورة كبيرة",
        ],
        optionsEn: [
          "Service name short",
          "Hidden tabs",
          "Port numeric",
          "Image large",
        ],
        answer: 1,
        explanationAr: "YAML يرفض الجدولة للمسافة البادئة.",
        explanationEn: "YAML rejects tabs for indentation.",
      },
      {
        questionAr: "كلمة مرور في compose.yaml المرفوع لـGit. الإصلاح؟",
        questionEn: "Password in compose.yaml pushed to Git. Fix?",
        optionsAr: [
          "إخفاء الملف",
          "وسم جديد",
          "${VAR} من .env وتدوير المسربة",
          "منفذ محلي",
        ],
        optionsEn: [
          "Hide file",
          "New tag",
          "${VAR} from .env and rotate leaked",
          "Local port",
        ],
        answer: 2,
        explanationAr: "السر خارج الوصف والمسرب يُبدّل.",
        explanationEn: "Secret outside description; leaked rotated.",
      },
      {
        questionAr: "خدمة db في Compose بلا ports وتطبيقك يصلها. كيف؟",
        questionEn: "db service no ports, app reaches it. How?",
        optionsAr: [
          "سحر",
          "منفذ خفي عالمي",
          "localhost",
          "شبكة مشروع واسم db عنوان DNS داخلي",
        ],
        optionsEn: [
          "Magic",
          "Hidden global port",
          "localhost",
          "Project network, db name internal DNS",
        ],
        answer: 3,
        explanationAr: "داخليًا بالاسم لا بالنشر.",
        explanationEn: "Internally by name, not publishing.",
      },
    ],
  },
  {
    slug: "compose-multi-service-app",
    titleAr:
      "تطبيق متعدد الخدمات بـCompose (Multi-Service App): بناء واعتماديات وصحة وملفات بيئة",
    titleEn:
      "Multi-service app with Compose: build, dependencies, health, env files",
    summaryAr:
      "تجمع كل الوحدة: تطبيقك المبني من Dockerfile مع قاعدة وذاكرة، وdepends_on بفحص صحة (Healthcheck) لا مجرد بدء، وملفات بيئة وتجاوز تطوير، ومشروع وحدة ختامي.",
    summaryEn:
      "Combine the unit: your Dockerfile-built app with database and cache, depends_on with healthcheck not just start, env files and dev override, and a unit capstone project.",
    duration: "80 دقيقة",
    source: "https://docs.docker.com/compose/how-tos/startup-order/",
    prerequisitesAr: [
      "الدرس السابق: أول مكدس Compose.",
      "Dockerfile تطبيقك من دروس البناء.",
    ],
    prerequisitesEn: [
      "Previous: first Compose stack.",
      "Your app Dockerfile from build lessons.",
    ],
    objectivesAr: [
      "بناء خدمة تطبيق من Dockerfile داخل Compose.",
      "ترتيب بدء بفحص صحة لا تخمين نوم.",
      "فصل إعدادات تطوير بملف تجاوز.",
      "إعادة تشغيل خدمة واحدة دون الكل.",
      "إنجاز مشروع وحدة متعدد الخدمات.",
    ],
    objectivesEn: [
      "Build app service from Dockerfile in Compose.",
      "Order startup by healthcheck, not sleep guessing.",
      "Separate dev settings with override file.",
      "Restart one service without all.",
      "Complete multi-service unit project.",
    ],
    explanationAr: [
      "depends_on وحده يرتب بدء الحاويات لا جاهزية الخدمات: قاعدة بدأت حاويتها قد تحتاج ثوانٍ لقبول اتصالات فينهار تطبيقك المستعجل. فحص الصحة (Healthcheck) سؤال دوري «هل ترد فعلًا؟» وشرط service_healthy يجعل التطبيق ينتظر جواب نعم حقيقيًا.",
      "تطبيق متين يعيد محاولة الاتصال بقاعدته بتراجع متدرج (Retry with Backoff) حتى لو وُجد فحص صحة، لأن القاعدة قد تعيد تشغيلها لاحقًا أثناء العمل. فحص الصحة يرتب البدء وإعادة المحاولة تحمي الاستمرار؛ كلاهما لا يغني عن الآخر.",
      "ملف تجاوز (Override) compose.override.yaml يعدّل إعدادات تطوير محلية — ربط مجلد شيفرة ومنافذ تصحيح — ويُدمج تلقائيًا فوق الأساسي، بينما يبقى الأساسي نظيفًا للإنتاج. فصل بيئات بملفات لا بنسخ مكدسات متباعدة تنسى تحديثها.",
      "إدارة يومية دقيقة: compose restart web لخدمة واحدة، وlogs -f web لسجلها، وexec web sh لداخلها، وup -d --build web لإعادة بنائها وتشغيلها فقط. مكدس كامل لا يعني إعادة تشغيل العالم عند كل تعديل صغير.",
    ],
    explanationEn: [
      "depends_on alone orders container start, not service readiness: a started database may need seconds to accept connections, crashing your hasty app. A healthcheck periodically asks 'do you truly answer?' and service_healthy condition makes app wait for real yes.",
      "A robust app retries database connection with backoff even with healthcheck, because database may restart later during operation. Healthcheck orders startup; retry protects continuity; neither replaces the other.",
      "An override file compose.override.yaml adjusts local dev settings—code bind mount, debug ports—auto-merged over base, while base stays production-clean. Separate environments by files, not copied stacks drifting apart forgotten.",
      "Precise daily management: compose restart web for one service, logs -f web its log, exec web sh inside, up -d --build web to rebuild/run only it. Whole stack does not mean restarting world at every small edit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تطبيق وقاعدة وذاكرة",
          en: "Start here: easy example first — app, database, cache",
        },
        paragraphs: {
          ar: [
            "مكدس مشروعك الكامل: تطبيق يُبنى محليًا ينتظر قاعدة صحية ويكلم ذاكرة بالاسم، ومنفذه وحده منشور محليًا. اقرأه كقصة خدمات ثلاث.",
          ],
          en: [
            "Your full project stack: locally built app waits for healthy database, talks cache by name, only its port published locally. Read it as three-service story.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'services:\n  app:\n    build: .\n    ports:\n      - "127.0.0.1:8000:8000"\n    environment:\n      DATABASE_URL: postgres://postgres:${POSTGRES_PASSWORD}@db:5432/sanad_shop\n      REDIS_URL: redis://cache:6379/0\n    depends_on:\n      db:\n        condition: service_healthy\n      cache:\n        condition: service_started\n  db:\n    image: postgres:17\n    environment:\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}\n      POSTGRES_DB: sanad_shop\n    volumes:\n      - db-data:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U postgres -d sanad_shop"]\n      interval: 5s\n      timeout: 3s\n      retries: 10\n  cache:\n    image: redis:7.4\nvolumes:\n  db-data:',
          explanation: {
            ar: "سطرًا سطرًا: (1) services. (2) app خدمة تطبيقك. (3) build . يبنيها من Dockerfile مجلدك. (4-5) منفذها وحده منشور محليًا. (6) environment عناوين اتصالها. (7) DATABASE_URL باسم db داخلي وكلمة من متغير. (8) REDIS_URL باسم cache. (9) depends_on ترتيب اعتماد. (10-11) ينتظر db صحية فعلًا. (12-13) وcache بدأت فقط لأنها سريعة الجاهزية. (14) db قاعدة. (15) صورتها. (16-18) بيئتها بكلمة واسم قاعدة. (19-20) حجم بياناتها. (21) healthcheck فحص صحتها. (22) pg_isready يسأل القاعدة جاهزيتها. (23-25) كل 5 ثوانٍ مهلة 3 و10 محاولات. (26-27) cache ذاكرة جاهزة. (28-29) حجم مسمى معلن. جرّب: أوقف db وراقب app يعيد المحاولة إن شيفرتك متينة.",
            en: "Line by line: (1) services. (2) app your application. (3) build . builds from your Dockerfile. (4-5) only its port published locally. (6) environment connection addresses. (7) DATABASE_URL internal db name, password variable. (8) REDIS_URL cache name. (9) depends_on ordering. (10-11) waits db truly healthy. (12-13) cache merely started, fast ready. (14) db database. (15) its image. (16-18) environment password/db name. (19-20) data volume. (21) healthcheck. (22) pg_isready asks readiness. (23-25) every 5s, 3s timeout, 10 retries. (26-27) cache ready service. (28-29) named volume declared. Try: stop db, watch app retry if code robust.",
          },
          expectedOutput:
            "[+] Running 4/4\n Container sanad-db-1    Healthy\n Container sanad-cache-1 Started\n Container sanad-app-1   Started",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Healthy قبل Started للتطبيق",
            en: "Note: Healthy before app Started",
          },
          body: {
            ar: "ترتيب المخرجات دليل عمل فحص الصحة: قاعدة صحية أولًا ثم تطبيق يبدأ واثقًا.",
            en: "Output order proves healthcheck working: database healthy first, then app starts confident.",
          },
        },
      },
      {
        title: {
          ar: "تجاوز تطوير بلا تلويث الإنتاج",
          en: "Dev override without polluting production",
        },
        paragraphs: {
          ar: [
            "ملف override يربط شيفرتك حية ويفتح منفذ تصحيح محليًا في تطويرك فقط، والملف الأساسي يبقى صورة مبنية نظيفة. دمج تلقائي عند up في مجلدك.",
          ],
          en: [
            "Override file bind-mounts code live and opens local debug port in your development only; base file stays clean built image. Auto-merged at up in your folder.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# compose.override.yaml (local development only)\nservices:\n  app:\n    volumes:\n      - .:/app\n    environment:\n      APP_ENV: development",
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق يحدد الغرض محليًا. (2) services. (3) app الخدمة المعدّلة. (4) volumes ربط إضافي. (5) مجلدك الحالي فوق /app داخل الحاوية فتعديلاتك حية. (6) environment تعديل. (7) وضع تطوير بدل إنتاج. جرّب: docker compose config ولاحظ الدمج النهائي، واحذر مشاركة مخرجاته بأسرار محلولة.",
            en: "Line by line: (1) comment scoping local purpose. (2) services. (3) app modified service. (4) extra volumes. (5) current folder over /app inside, edits live. (6) environment change. (7) development mode not production. Try: docker compose config to see final merge; beware sharing output with resolved secrets.",
          },
          expectedOutput:
            "# merged: app volumes include .:/app, APP_ENV=development",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش إعداد البيئة؟",
            en: "Decision: where does environment config live?",
          },
          headers: {
            ar: ["الإعداد", "المكان", "لماذا"],
            en: ["Setting", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمات ومنافذ إنتاج",
                "compose.yaml الأساسي",
                "وصف نظيف في Git",
              ],
              cellsEn: [
                "Production services/ports",
                "Base compose.yaml",
                "Clean description in Git",
              ],
            },
            {
              cellsAr: [
                "ربط شيفرة ومنفذ تصحيح",
                "compose.override.yaml",
                "تطوير محلي فقط",
              ],
              cellsEn: [
                "Code mount/debug port",
                "compose.override.yaml",
                "Local development only",
              ],
            },
            {
              cellsAr: [
                "أسرار وكلمات مرور",
                ".env خارج Git",
                "لا وصف ولا تجاوز يحملها",
              ],
              cellsEn: [
                "Secrets/passwords",
                ".env outside Git",
                "Neither base nor override carries",
              ],
            },
            {
              cellsAr: [
                "إعداد خادم بعينه",
                "متغيرات بيئة الخادم",
                "يختلف بكل مضيف",
              ],
              cellsEn: [
                "Specific server setting",
                "Server env variables",
                "Differs per host",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: override على خادم إنتاج",
            en: "Warning: override on production server",
          },
          body: {
            ar: "ملف تجاوز منسي على خادم قد يربط شيفرة خام ويفتح تصحيحًا؛ انشر بالأساسي صراحة -f compose.yaml.",
            en: "Forgotten override on server may mount raw code/open debug; deploy explicitly -f compose.yaml.",
          },
        },
      },
      {
        title: {
          ar: "إدارة خدمة واحدة بدقة",
          en: "Managing one service precisely",
        },
        paragraphs: {
          ar: [
            "عدّلت تطبيقك؟ أعد بناءه وتشغيله وحده واتبع سجله، وقاعدتك وذاكرتك لا تشعران بشيء. دقة جراحية بدل إعادة تشغيل العالم.",
          ],
          en: [
            "Edited your app? Rebuild/run it alone and follow its log; database/cache feel nothing. Surgical precision instead of restarting world.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker compose up -d --build app\ndocker compose logs -f --tail 20 app\ndocker compose exec app sh -c 'echo $DATABASE_URL | sed s/:.*@/:***@/'",
          explanation: {
            ar: "سطرًا سطرًا: (1) up --build app يعيد بناء خدمة التطبيق وتشغيلها فقط. (2) logs app يتابع سجلها وحده. (3) exec داخلها يطبع عنوان القاعدة مع إخفاء كلمة المرور بـsed حتى لا تتسرب لشاشتك المشتركة. جرّب: restart cache وحده ولاحظ بقاء app وdb.",
            en: "Line by line: (1) up --build app rebuilds/runs app service only. (2) logs app follows its log alone. (3) exec inside prints database URL masking password with sed so it does not leak to shared screen. Try: restart cache alone; app/db remain.",
          },
          expectedOutput: "postgres://postgres:***@db:5432/sanad_shop",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اخفِ الأسرار حتى في فحصك",
            en: "Tip: mask secrets even in your checks",
          },
          body: {
            ar: "طباعة عنوان اتصال كامل في محادثة أو لقطة شاشة تسرب كلمة مرور؛ اخفها دائمًا كما في المثال.",
            en: "Printing full connection URL in chat/screenshot leaks password; always mask as example.",
          },
        },
      },
      {
        title: {
          ar: "مكدس متعدد بذاكرة وطابور وصحة كل خدمة",
          en: "Multi-service stack with cache, queue, and each service's health",
        },
        paragraphs: {
          ar: [
            "تطبيق متعدد خدمات Compose: واجهة وتطبيق وقاعدة وRedis ذاكرة وطابور وعامل خلفي، كل خدمة صورة ومسؤولية وفحص صحة وبيئة من ملف. في الكود مكدس مختصر باعتماديات صحة؛ عامل يشارك صورة تطبيق بأمر مختلف فيقل بناء وتكرار. وأسرار بملف بيئة محلي ومتغيرات مطلوبة تفشل مبكرًا إن غابت بدل تشغيل نصف مكسور.",
            "وسجلات مجمعة باسم خدمة ومتابعة انتقائية عند تشخيص، وموارد وحدود لكل خدمة حتى لا تخنق خدمة جيرانها. وملفات تجاوز تطوير بربط كود وإعادة تحميل، وإنتاج بصور مبنية مسبقًا ومنافذ دنيا. واختبار مكدس كامل بطلب رحلة مستخدم بعد رفع، لا صحة حاويات فقط. Compose ناضج بيئة فريق متطابقة تقلل يعمل على جهازي.",
          ],
          en: [
            "A multi-service Compose application: interface, app, database, Redis cache, queue, and background worker, each service an image, responsibility, health check, and environment from a file. In the code, a shortened stack with health dependencies; a worker shares the app image with a different command, reducing build and duplication. Secrets in a local environment file and required variables failing early if absent instead of half-broken running.",
            "Aggregated logs by service name with selective following in diagnosis, and resources and limits per service so one service does not choke its neighbors. Development override files with code bind and reload, and production with prebuilt images and minimal ports. Testing the whole stack with a user-journey request after up, not container health only. Mature Compose is an identical team environment reducing works-on-my-machine.",
          ],
        },
        code: {
          language: "yaml",
          snippet: "services:\n  app:\n    build: .\n    command: python app.py\n    env_file: .env\n    ports: [\"8000:8000\"]\n    depends_on:\n      db: {condition: service_healthy}\n      cache: {condition: service_started}\n  worker:\n    build: .\n    command: python worker.py\n    env_file: .env\n    depends_on: [db, cache]\n  db:\n    image: postgres:16\n    volumes: [store-data:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD\", \"pg_isready\"]\n      interval: 5s\n      retries: 5\n  cache:\n    image: redis:7-alpine\nvolumes:\n  store-data:",
          explanation: {
            ar: "مكدس تطبيق وعامل وقاعدة وذاكرة بصحة واعتماديات وملف بيئة، وصورة واحدة بأمرين لتطبيق وعامل.",
            en: "A stack of app, worker, database, and cache with health, dependencies, and environment file, and one image with two commands for app and worker.",
          },
          expectedOutput: "app + worker + db + cache up with health-gated dependencies",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: depends_on بلا فحص صحة",
          en: "Mistake: depends_on without healthcheck",
        },
        body: {
          ar: "يبدأ التطبيق قبل جاهزية القاعدة فينهار؛ service_healthy.",
          en: "App starts before database ready, crashes; service_healthy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوم ثابت sleep في الشيفرة",
          en: "Mistake: fixed sleep in code",
        },
        body: {
          ar: "هش وبطيء؛ فحص صحة وإعادة محاولة بتراجع.",
          en: "Fragile/slow; healthcheck plus retry backoff.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: override منسي بالإنتاج",
          en: "Mistake: forgotten override in production",
        },
        body: {
          ar: "انشر بـ-f compose.yaml صراحة.",
          en: "Deploy explicitly -f compose.yaml.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مكدس صحي كامل",
          en: "Exercise: full healthy stack",
        },
        prompt: {
          ar: "ابنِ مكدس app وdb وcache بفحص صحة قاعدة ومنفذ تطبيق محلي فقط، وتحقق بترتيب Healthy ثم Started وصفحة تعمل.",
          en: "Build app/db/cache stack with database healthcheck, only app local port; verify Healthy then Started order and working page.",
        },
        requirements: {
          ar: ["قاعدة Healthy قبل تطبيق.", "لا منفذ منشور لقاعدة/ذاكرة."],
          en: [
            "Database Healthy before app.",
            "No published database/cache port.",
          ],
        },
        hint: {
          ar: "condition: service_healthy.",
          en: "condition: service_healthy.",
        },
        solution: {
          language: "bash",
          code: "docker compose up -d --build\ndocker compose ps\ncurl http://localhost:8000",
          explanation: {
            ar: "ps يعرض healthy بجانب db دليل جاهزية حقيقية.",
            en: "ps shows healthy beside db, real readiness proof.",
          },
        },
      },
      {
        title: {
          ar: "تمرين مشروع الوحدة: متجر ثلاثي",
          en: "Exercise unit project: three-service store",
        },
        prompt: {
          ar: "مشروع وحدة: تطبيق متجر مبني متعدد المراحل غير جذري، قاعدة بحجم وفحص صحة، ذاكرة، أسرار بمتغيرات، override تطوير، وREADME أوامر تشغيل وإيقاف ونسخ حجم.",
          en: "Unit project: multi-stage non-root store app, database volume+healthcheck, cache, secret variables, dev override, README run/stop/volume-backup commands.",
        },
        requirements: {
          ar: [
            "كل خدمة بوسم مثبت أو بناء محلي.",
            "بيانات تنجو down/up ونسخة حجم مجربة.",
          ],
          en: [
            "Each service pinned tag or local build.",
            "Data survives down/up, tested volume backup.",
          ],
        },
        hint: {
          ar: "اجمع دروس الوحدة بترتيبها.",
          en: "Combine unit lessons in order.",
        },
        solution: {
          language: "bash",
          code: "docker compose config > /dev/null && echo config-ok\ndocker compose up -d --build\ndocker compose ps\ncurl http://localhost:8000",
          explanation: {
            ar: "تحقق وصف ثم تشغيل ثم حالة ثم صفحة: بوابة وحدة كاملة.",
            en: "Validate, start, state, page: complete unit gate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "depends_on ترتيب بدء وفحص الصحة جاهزية.",
      "تطبيق متين يعيد محاولة اتصال بتراجع.",
      "override للتطوير والأساسي للإنتاج.",
      "أدر خدمة واحدة بدقة لا العالم كله.",
      "أسماء خدمات عناوين وأسرار بمتغيرات.",
    ],
    takeawaysEn: [
      "depends_on orders start; healthcheck proves readiness.",
      "Robust app retries connection with backoff.",
      "Override for dev, base for production.",
      "Manage one service precisely, not world.",
      "Service names addresses, secrets variables.",
    ],
    glossary: [
      {
        term: "Healthcheck",
        definition: {
          ar: "فحص دوري لجاهزية خدمة فعلًا.",
          en: "Periodic true-readiness check.",
        },
      },
      {
        term: "depends_on",
        definition: {
          ar: "ترتيب اعتماد بدء الخدمات.",
          en: "Service start dependency order.",
        },
      },
      {
        term: "Override",
        definition: {
          ar: "ملف يعدّل الأساسي لبيئة محلية.",
          en: "File adjusting base for local env.",
        },
      },
      {
        term: "Retry backoff",
        definition: {
          ar: "إعادة محاولة بانتظار متزايد.",
          en: "Retry with growing wait.",
        },
      },
      {
        term: "service_healthy",
        definition: {
          ar: "شرط انتظار صحة خدمة.",
          en: "Wait-for-healthy condition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: healthy multi-service stack\ndocker compose up -d --build\ndocker compose ps",
    quiz: [
      {
        questionAr: "تطبيق ينهار لأن القاعدة بدأت ولم تجهز. الإصلاح البنيوي؟",
        questionEn:
          "App crashes because database started not ready. Structural fix?",
        optionsAr: [
          "sleep ثابت طويل",
          "healthcheck مع service_healthy وإعادة محاولة",
          "منفذ أكبر",
          "حذف depends_on",
        ],
        optionsEn: [
          "Long fixed sleep",
          "Healthcheck service_healthy plus retry",
          "Bigger port",
          "Delete depends_on",
        ],
        answer: 1,
        explanationAr: "جاهزية حقيقية ومتانة إعادة محاولة معًا.",
        explanationEn: "True readiness plus retry robustness together.",
      },
      {
        questionAr: "override تطوير وصل خادم إنتاج فربط شيفرة خام. الوقاية؟",
        questionEn:
          "Dev override reached production mounting raw code. Prevention?",
        optionsAr: [
          "وسم جديد",
          "إعادة تشغيل",
          "نشر صريح -f compose.yaml",
          "حجم أكبر",
        ],
        optionsEn: [
          "New tag",
          "Restart",
          "Explicit deploy -f compose.yaml",
          "Bigger volume",
        ],
        answer: 2,
        explanationAr: "الأساسي وحده للإنتاج صراحة.",
        explanationEn: "Base alone for production explicitly.",
      },
      {
        questionAr: "عدّلت app فقط وتريد إعادة بنائه دون مساس db. الأمر؟",
        questionEn: "Edited app only, rebuild without touching db. Command?",
        optionsAr: [
          "compose down -v",
          "حذف كل الصور",
          "prune --volumes",
          "compose up -d --build app",
        ],
        optionsEn: [
          "compose down -v",
          "Delete all images",
          "prune --volumes",
          "compose up -d --build app",
        ],
        answer: 3,
        explanationAr: "خدمة واحدة بدقة جراحية.",
        explanationEn: "One service surgically.",
      },
      {
        questionAr:
          "قاعدة أعيد تشغيلها أثناء عمل تطبيق بلا إعادة محاولة. النتيجة؟",
        questionEn:
          "Database restarted during app operation, no retry. Result?",
        optionsAr: [
          "اتصالات تنكسر حتى إعادة تشغيل تطبيق",
          "يتعافى وحده حتمًا",
          "فحص صحة يكفي وحده",
          "الذاكرة تعوض",
        ],
        optionsEn: [
          "Connections break until app restart",
          "Surely self-heals",
          "Healthcheck alone suffices",
          "Cache compensates",
        ],
        answer: 0,
        explanationAr: "فحص الصحة للبدء وإعادة المحاولة للاستمرار.",
        explanationEn: "Healthcheck startup, retry continuity.",
      },
    ],
  },
];
