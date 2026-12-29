import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Containers & Docker lesson, keyed by lesson slug. */
export const dockerLessonInteractives: Record<string, LessonInteractive> = {
  "docker/what-is-container-app-server": {
    title: {
      ar: "محاكاة: ما التطبيق والخادم والحاوية؟ (Application, Server, Container) بلغة بسيطة من الصفر",
      en: "Simulation: What are an application, a server, and a container? Plain words from zero",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "المتصفح (Client)", en: "Browser client" },
        role: { ar: "يطلب الصفحة", en: "Asks for the page" },
        detail: {
          ar: "عميل يرسل طلبًا ويعرض الرد؛ لا حاويات هنا.",
          en: "A client sending a request and showing the reply; no containers here.",
        },
        examples: ["GET /products"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الإنترنت (Network)", en: "Internet" },
        role: { ar: "يحمل الطلب والرد", en: "Carries request and reply" },
        detail: {
          ar: "شبكة تنقل الطلب إلى الخادم وتعيد الرد.",
          en: "The network carrying the request to the server and the reply back.",
        },
        examples: ["HTTPS"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الخادم (Server)", en: "Server" },
        role: { ar: "حاسوب يعمل دائمًا", en: "Always-on computer" },
        detail: {
          ar: "مضيف بنواة واحدة يشغّل حاويات كثيرة معزولة.",
          en: "A host with one kernel running many isolated containers.",
        },
        examples: ["Linux host"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الحاوية (Container)", en: "Container" },
        role: { ar: "التطبيق يعمل معزولًا", en: "App running isolated" },
        detail: {
          ar: "نسخة حية من صورة فيها التطبيق واعتمادياته.",
          en: "A live copy of an image holding the app and its dependencies.",
        },
        examples: ["image -> container"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · يطلب الصفحة", en: "1 · Asks for the page" },
        body: {
          ar: "عميل يرسل طلبًا ويعرض الرد؛ لا حاويات هنا.",
          en: "A client sending a request and showing the reply; no containers here.",
        },
        nodeIndex: 0,
        payload: "GET /products",
      },
      {
        title: {
          ar: "2 · يحمل الطلب والرد",
          en: "2 · Carries request and reply",
        },
        body: {
          ar: "شبكة تنقل الطلب إلى الخادم وتعيد الرد.",
          en: "The network carrying the request to the server and the reply back.",
        },
        nodeIndex: 1,
        payload: "HTTPS",
      },
      {
        title: { ar: "3 · حاسوب يعمل دائمًا", en: "3 · Always-on computer" },
        body: {
          ar: "مضيف بنواة واحدة يشغّل حاويات كثيرة معزولة.",
          en: "A host with one kernel running many isolated containers.",
        },
        nodeIndex: 2,
        payload: "Linux host",
      },
      {
        title: {
          ar: "4 · التطبيق يعمل معزولًا",
          en: "4 · App running isolated",
        },
        body: {
          ar: "نسخة حية من صورة فيها التطبيق واعتمادياته.",
          en: "A live copy of an image holding the app and its dependencies.",
        },
        nodeIndex: 3,
        payload: "image -> container",
      },
    ],
  },
  "docker/install-docker-first-check": {
    title: {
      ar: "محاكاة: تثبيت Docker (Install Docker) والتحقق الأول",
      en: "Simulation: Installing Docker and your first check",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "أنت والطرفية (Terminal)", en: "You and terminal" },
        role: { ar: "تكتب الأمر", en: "Type the command" },
        detail: {
          ar: "تكتب docker في الطرفية وتضغط Enter.",
          en: "You type docker in the terminal and press Enter.",
        },
        examples: ["docker version"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "العميل (Client)", en: "Client" },
        role: { ar: "يرسل الطلب", en: "Sends the request" },
        detail: {
          ar: "برنامج docker يحوّل أمرك لطلب للمحرك.",
          en: "The docker program turns your command into an engine request.",
        },
        examples: ["CLI"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "المحرك (Engine)", en: "Engine" },
        role: { ar: "ينفّذ في الخلفية", en: "Executes in background" },
        detail: {
          ar: "خدمة تبني الصور وتشغّل الحاويات.",
          en: "Service building images and running containers.",
        },
        examples: ["daemon"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الحاوية (Container)", en: "Container" },
        role: { ar: "النتيجة الحية", en: "The live result" },
        detail: {
          ar: "نسخة تعمل من صورة على مضيفك.",
          en: "A running copy of an image on your host.",
        },
        examples: ["hello-world"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تكتب الأمر", en: "1 · Type the command" },
        body: {
          ar: "تكتب docker في الطرفية وتضغط Enter.",
          en: "You type docker in the terminal and press Enter.",
        },
        nodeIndex: 0,
        payload: "docker version",
      },
      {
        title: { ar: "2 · يرسل الطلب", en: "2 · Sends the request" },
        body: {
          ar: "برنامج docker يحوّل أمرك لطلب للمحرك.",
          en: "The docker program turns your command into an engine request.",
        },
        nodeIndex: 1,
        payload: "CLI",
      },
      {
        title: { ar: "3 · ينفّذ في الخلفية", en: "3 · Executes in background" },
        body: {
          ar: "خدمة تبني الصور وتشغّل الحاويات.",
          en: "Service building images and running containers.",
        },
        nodeIndex: 2,
        payload: "daemon",
      },
      {
        title: { ar: "4 · النتيجة الحية", en: "4 · The live result" },
        body: {
          ar: "نسخة تعمل من صورة على مضيفك.",
          en: "A running copy of an image on your host.",
        },
        nodeIndex: 3,
        payload: "hello-world",
      },
    ],
  },
  "docker/first-container-hello-nginx": {
    title: {
      ar: "محاكاة: أول حاوية حقيقية (First Container)",
      en: "Simulation: Your first real container",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "المتصفح (Browser)", en: "Browser" },
        role: { ar: "يطرق localhost:8080", en: "Knocks localhost:8080" },
        detail: {
          ar: "عميل يطلب صفحة من باب حاسوبك 8080.",
          en: "Client asking a page from your door 8080.",
        },
        examples: ["http://localhost:8080"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الجسر (Published port)", en: "Published port" },
        role: { ar: "8080 -> 80", en: "8080 -> 80" },
        detail: {
          ar: "Docker يمرر الطلب من بابك لباب الحاوية.",
          en: "Docker forwards from your door to container door.",
        },
        examples: ["-p 8080:80"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "حاوية Nginx (Container)", en: "Nginx container" },
        role: { ar: "خادم ويب يعمل", en: "Web server running" },
        detail: {
          ar: "نسخة حية من صورة nginx تستمع على 80.",
          en: "Live copy of nginx image listening on 80.",
        },
        examples: ["nginx:1.27"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الصفحة (Page)", en: "Page" },
        role: { ar: "رد يعود للمتصفح", en: "Reply returns" },
        detail: {
          ar: "صفحة الترحيب تظهر دليل نجاح كامل.",
          en: "Welcome page appears, proof of full success.",
        },
        examples: ["Welcome to nginx!"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · يطرق localhost:8080",
          en: "1 · Knocks localhost:8080",
        },
        body: {
          ar: "عميل يطلب صفحة من باب حاسوبك 8080.",
          en: "Client asking a page from your door 8080.",
        },
        nodeIndex: 0,
        payload: "http://localhost:8080",
      },
      {
        title: { ar: "2 · 8080 -> 80", en: "2 · 8080 -> 80" },
        body: {
          ar: "Docker يمرر الطلب من بابك لباب الحاوية.",
          en: "Docker forwards from your door to container door.",
        },
        nodeIndex: 1,
        payload: "-p 8080:80",
      },
      {
        title: { ar: "3 · خادم ويب يعمل", en: "3 · Web server running" },
        body: {
          ar: "نسخة حية من صورة nginx تستمع على 80.",
          en: "Live copy of nginx image listening on 80.",
        },
        nodeIndex: 2,
        payload: "nginx:1.27",
      },
      {
        title: { ar: "4 · رد يعود للمتصفح", en: "4 · Reply returns" },
        body: {
          ar: "صفحة الترحيب تظهر دليل نجاح كامل.",
          en: "Welcome page appears, proof of full success.",
        },
        nodeIndex: 3,
        payload: "Welcome to nginx!",
      },
    ],
  },
  "docker/container-lifecycle-commands": {
    title: {
      ar: "محاكاة: دورة حياة الحاوية (Container Lifecycle)",
      en: "Simulation: Container lifecycle",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الإنشاء (Created)", en: "Created" },
        role: { ar: "صندوق جاهز لم يبدأ", en: "Box ready not started" },
        detail: {
          ar: "حاوية أُنشئت من صورة ولم يبدأ تطبيقها.",
          en: "Container created from image, app not started.",
        },
        examples: ["docker create"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "التشغيل (Running)", en: "Running" },
        role: { ar: "التطبيق يعمل", en: "App running" },
        detail: {
          ar: "الحاوية حية وسجلاتها تتدفق وexec ممكن.",
          en: "Container alive, logs flowing, exec possible.",
        },
        examples: ["docker ps", "docker logs"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الخروج (Exited)", en: "Exited" },
        role: { ar: "انتهى التطبيق برمز", en: "App ended with code" },
        detail: {
          ar: "رمز صفر نجاح وغيره فشل يُشخّص بالسجلات.",
          en: "Zero success, else failure diagnosed via logs.",
        },
        examples: ["Exited (0)"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الحذف (Removed)", en: "Removed" },
        role: { ar: "الصندوق زال والصورة باقية", en: "Box gone, image stays" },
        detail: {
          ar: "حذف الحاوية لا يمس صورتها ولا حجومها.",
          en: "Removing container touches neither image nor volumes.",
        },
        examples: ["docker rm"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صندوق جاهز لم يبدأ",
          en: "1 · Box ready not started",
        },
        body: {
          ar: "حاوية أُنشئت من صورة ولم يبدأ تطبيقها.",
          en: "Container created from image, app not started.",
        },
        nodeIndex: 0,
        payload: "docker create",
      },
      {
        title: { ar: "2 · التطبيق يعمل", en: "2 · App running" },
        body: {
          ar: "الحاوية حية وسجلاتها تتدفق وexec ممكن.",
          en: "Container alive, logs flowing, exec possible.",
        },
        nodeIndex: 1,
        payload: "docker ps",
      },
      {
        title: { ar: "3 · انتهى التطبيق برمز", en: "3 · App ended with code" },
        body: {
          ar: "رمز صفر نجاح وغيره فشل يُشخّص بالسجلات.",
          en: "Zero success, else failure diagnosed via logs.",
        },
        nodeIndex: 2,
        payload: "Exited (0)",
      },
      {
        title: {
          ar: "4 · الصندوق زال والصورة باقية",
          en: "4 · Box gone, image stays",
        },
        body: {
          ar: "حذف الحاوية لا يمس صورتها ولا حجومها.",
          en: "Removing container touches neither image nor volumes.",
        },
        nodeIndex: 3,
        payload: "docker rm",
      },
    ],
  },
  "docker/images-tags-layers": {
    title: {
      ar: "محاكاة: الصور والوسوم والطبقات (Images, Tags, Layers)",
      en: "Simulation: Images, tags, and layers",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "المستودع (Registry)", en: "Registry" },
        role: { ar: "مكتبة صور عامة", en: "Public image library" },
        detail: {
          ar: "Docker Hub يخزن الصور ووسومها وبصماتها.",
          en: "Docker Hub stores images, tags, digests.",
        },
        examples: ["docker pull"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الوسم (Tag)", en: "Tag" },
        role: { ar: "اسم إصدار", en: "Version name" },
        detail: {
          ar: "1.27 يثبت إصدارًا وlatest يتحرك.",
          en: "1.27 pins a version; latest moves.",
        },
        examples: ["nginx:1.27"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الطبقات (Layers)", en: "Layers" },
        role: { ar: "متراكبة ومشتركة", en: "Stacked and shared" },
        detail: {
          ar: "كل طبقة ملف يُخزن ويُشارك بين الصور.",
          en: "Each layer a file cached and shared across images.",
        },
        examples: ["history"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الصورة المحلية (Local image)", en: "Local image" },
        role: { ar: "قالب جاهز للتشغيل", en: "Template ready to run" },
        detail: {
          ar: "على قرصك تنتظر أن تصبح حاويات.",
          en: "On your disk waiting to become containers.",
        },
        examples: ["docker images"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مكتبة صور عامة", en: "1 · Public image library" },
        body: {
          ar: "Docker Hub يخزن الصور ووسومها وبصماتها.",
          en: "Docker Hub stores images, tags, digests.",
        },
        nodeIndex: 0,
        payload: "docker pull",
      },
      {
        title: { ar: "2 · اسم إصدار", en: "2 · Version name" },
        body: {
          ar: "1.27 يثبت إصدارًا وlatest يتحرك.",
          en: "1.27 pins a version; latest moves.",
        },
        nodeIndex: 1,
        payload: "nginx:1.27",
      },
      {
        title: { ar: "3 · متراكبة ومشتركة", en: "3 · Stacked and shared" },
        body: {
          ar: "كل طبقة ملف يُخزن ويُشارك بين الصور.",
          en: "Each layer a file cached and shared across images.",
        },
        nodeIndex: 2,
        payload: "history",
      },
      {
        title: { ar: "4 · قالب جاهز للتشغيل", en: "4 · Template ready to run" },
        body: {
          ar: "على قرصك تنتظر أن تصبح حاويات.",
          en: "On your disk waiting to become containers.",
        },
        nodeIndex: 3,
        payload: "docker images",
      },
    ],
  },
  "docker/run-real-services-env-ports": {
    title: {
      ar: "محاكاة: تشغيل خدمات حقيقية (Real Services)",
      en: "Simulation: Running real services",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "ملف .env (Env file)", en: ".env file" },
        role: { ar: "إعدادات وأسرار محلية", en: "Local config and secrets" },
        detail: {
          ar: "خارج Git يغذي الحاوية وقت تشغيلها.",
          en: "Outside Git, feeds container at runtime.",
        },
        examples: ["--env-file"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "حاوية القاعدة (Database)", en: "Database container" },
        role: { ar: "PostgreSQL يعمل", en: "PostgreSQL running" },
        detail: {
          ar: "باب محلي 5432 وكلمة من البيئة.",
          en: "Local door 5432, password from env.",
        },
        examples: ["postgres:17"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "حاوية الذاكرة (Cache)", en: "Cache container" },
        role: { ar: "Redis يرد PONG", en: "Redis replies PONG" },
        detail: {
          ar: "باب محلي 6379 لبيانات سريعة مؤقتة.",
          en: "Local door 6379 for fast temporary data.",
        },
        examples: ["redis:7.4"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "تطبيقك (Your app)", en: "Your app" },
        role: { ar: "يستخدم الخدمتين", en: "Uses both services" },
        detail: {
          ar: "يتصل بالقاعدة والذاكرة كأنهما على حاسوبك.",
          en: "Connects to database/cache as if on your computer.",
        },
        examples: ["localhost"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · إعدادات وأسرار محلية",
          en: "1 · Local config and secrets",
        },
        body: {
          ar: "خارج Git يغذي الحاوية وقت تشغيلها.",
          en: "Outside Git, feeds container at runtime.",
        },
        nodeIndex: 0,
        payload: "--env-file",
      },
      {
        title: { ar: "2 · PostgreSQL يعمل", en: "2 · PostgreSQL running" },
        body: {
          ar: "باب محلي 5432 وكلمة من البيئة.",
          en: "Local door 5432, password from env.",
        },
        nodeIndex: 1,
        payload: "postgres:17",
      },
      {
        title: { ar: "3 · Redis يرد PONG", en: "3 · Redis replies PONG" },
        body: {
          ar: "باب محلي 6379 لبيانات سريعة مؤقتة.",
          en: "Local door 6379 for fast temporary data.",
        },
        nodeIndex: 2,
        payload: "redis:7.4",
      },
      {
        title: { ar: "4 · يستخدم الخدمتين", en: "4 · Uses both services" },
        body: {
          ar: "يتصل بالقاعدة والذاكرة كأنهما على حاسوبك.",
          en: "Connects to database/cache as if on your computer.",
        },
        nodeIndex: 3,
        payload: "localhost",
      },
    ],
  },
  "docker/troubleshoot-cleanup-safely": {
    title: {
      ar: "محاكاة: التشخيص والتنظيف الآمن (Troubleshooting & Safe Cleanup)",
      en: "Simulation: Troubleshooting and safe cleanup",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الحالة (State)", en: "State" },
        role: { ar: "ps -a ورمز الخروج", en: "ps -a and exit code" },
        detail: {
          ar: "هل تعمل أم خرجت وبأي رمز؟",
          en: "Running or exited with what code?",
        },
        examples: ["Exited (1)"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "السجل (Logs)", en: "Logs" },
        role: { ar: "ماذا قال التطبيق؟", en: "What did app say?" },
        detail: {
          ar: "آخر أسطر قبل الموت تسمي السبب غالبًا.",
          en: "Last lines before death usually name cause.",
        },
        examples: ["--tail 30"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "التفاصيل (Inspect)", en: "Inspect" },
        role: { ar: "إعدادات فعلية", en: "Actual settings" },
        detail: {
          ar: "منافذ وحجوم وشبكة كما هي لا كما ظننت.",
          en: "Ports/volumes/network as they are, not as assumed.",
        },
        examples: ["inspect"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الموارد (Resources)", en: "Resources" },
        role: { ar: "قرص وذاكرة المضيف", en: "Host disk and memory" },
        detail: {
          ar: "امتلاء القرص يقتل كل شيء بصمت.",
          en: "Full disk kills everything silently.",
        },
        examples: ["system df"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ps -a ورمز الخروج", en: "1 · ps -a and exit code" },
        body: {
          ar: "هل تعمل أم خرجت وبأي رمز؟",
          en: "Running or exited with what code?",
        },
        nodeIndex: 0,
        payload: "Exited (1)",
      },
      {
        title: { ar: "2 · ماذا قال التطبيق؟", en: "2 · What did app say?" },
        body: {
          ar: "آخر أسطر قبل الموت تسمي السبب غالبًا.",
          en: "Last lines before death usually name cause.",
        },
        nodeIndex: 1,
        payload: "--tail 30",
      },
      {
        title: { ar: "3 · إعدادات فعلية", en: "3 · Actual settings" },
        body: {
          ar: "منافذ وحجوم وشبكة كما هي لا كما ظننت.",
          en: "Ports/volumes/network as they are, not as assumed.",
        },
        nodeIndex: 2,
        payload: "inspect",
      },
      {
        title: { ar: "4 · قرص وذاكرة المضيف", en: "4 · Host disk and memory" },
        body: {
          ar: "امتلاء القرص يقتل كل شيء بصمت.",
          en: "Full disk kills everything silently.",
        },
        nodeIndex: 3,
        payload: "system df",
      },
    ],
  },
  "docker/first-dockerfile-build-own-app": {
    title: {
      ar: "محاكاة: أول Dockerfile",
      en: "Simulation: Your first Dockerfile",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "ملفاتك (Files)", en: "Your files" },
        role: { ar: "صفحة وDockerfile", en: "Page and Dockerfile" },
        detail: {
          ar: "مجلد مشروع صغير نظيف هو سياق البناء.",
          en: "Small clean project folder is build context.",
        },
        examples: ["index.html"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "البناء (Build)", en: "Build" },
        role: { ar: "وصفة تصبح طبقات", en: "Recipe becomes layers" },
        detail: {
          ar: "كل سطر Dockerfile طبقة في الصورة.",
          en: "Each Dockerfile line a layer in image.",
        },
        examples: ["docker build"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "صورتك (Your image)", en: "Your image" },
        role: { ar: "sanad-app:1.0", en: "sanad-app:1.0" },
        detail: {
          ar: "قالب جامد بوسمك ينتظر التشغيل.",
          en: "Frozen template with your tag awaiting run.",
        },
        examples: ["-t sanad-app:1.0"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "حاويتك (Your container)", en: "Your container" },
        role: { ar: "صفحة تصل المتصفح", en: "Page reaches browser" },
        detail: {
          ar: "نسخة حية تخدم صفحتك على 8000.",
          en: "Live copy serving your page on 8000.",
        },
        examples: ["curl localhost:8000"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · صفحة وDockerfile", en: "1 · Page and Dockerfile" },
        body: {
          ar: "مجلد مشروع صغير نظيف هو سياق البناء.",
          en: "Small clean project folder is build context.",
        },
        nodeIndex: 0,
        payload: "index.html",
      },
      {
        title: { ar: "2 · وصفة تصبح طبقات", en: "2 · Recipe becomes layers" },
        body: {
          ar: "كل سطر Dockerfile طبقة في الصورة.",
          en: "Each Dockerfile line a layer in image.",
        },
        nodeIndex: 1,
        payload: "docker build",
      },
      {
        title: { ar: "3 · sanad-app:1.0", en: "3 · sanad-app:1.0" },
        body: {
          ar: "قالب جامد بوسمك ينتظر التشغيل.",
          en: "Frozen template with your tag awaiting run.",
        },
        nodeIndex: 2,
        payload: "-t sanad-app:1.0",
      },
      {
        title: { ar: "4 · صفحة تصل المتصفح", en: "4 · Page reaches browser" },
        body: {
          ar: "نسخة حية تخدم صفحتك على 8000.",
          en: "Live copy serving your page on 8000.",
        },
        nodeIndex: 3,
        payload: "curl localhost:8000",
      },
    ],
  },
  "docker/dockerfile-instructions-cache-ignore": {
    title: {
      ar: "محاكاة: تعليمات Dockerfile بعمق (Instructions)",
      en: "Simulation: Dockerfile instructions in depth",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الاعتماديات (Dependencies)", en: "Dependencies" },
        role: { ar: "تثبت أولًا وتُخزن", en: "Installed first, cached" },
        detail: {
          ar: "طبقة بطيئة نادرة التغير تبقى CACHED.",
          en: "Slow rarely-changing layer stays CACHED.",
        },
        examples: ["requirements.txt"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الشيفرة (Code)", en: "Code" },
        role: { ar: "تنسخ أخيرًا", en: "Copied last" },
        detail: {
          ar: "تغيرها اليومي لا يبطل التثبيت.",
          en: "Daily change does not invalidate install.",
        },
        examples: ["COPY app.py ."],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الحارس (.dockerignore)", en: ".dockerignore guard" },
        role: { ar: "أسرار وضخم خارجًا", en: "Secrets/huge out" },
        detail: { ar: "سياق صغير آمن سريع.", en: "Small safe fast context." },
        examples: [".env excluded"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الصورة (Image)", en: "Image" },
        role: { ar: "سريعة البناء آمنة", en: "Fast-built, safe" },
        detail: {
          ar: "بناء ثانٍ بثوانٍ بلا أسرار مخبوزة.",
          en: "Second build in seconds, no baked secrets.",
        },
        examples: ["CACHED"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تثبت أولًا وتُخزن", en: "1 · Installed first, cached" },
        body: {
          ar: "طبقة بطيئة نادرة التغير تبقى CACHED.",
          en: "Slow rarely-changing layer stays CACHED.",
        },
        nodeIndex: 0,
        payload: "requirements.txt",
      },
      {
        title: { ar: "2 · تنسخ أخيرًا", en: "2 · Copied last" },
        body: {
          ar: "تغيرها اليومي لا يبطل التثبيت.",
          en: "Daily change does not invalidate install.",
        },
        nodeIndex: 1,
        payload: "COPY app.py .",
      },
      {
        title: { ar: "3 · أسرار وضخم خارجًا", en: "3 · Secrets/huge out" },
        body: { ar: "سياق صغير آمن سريع.", en: "Small safe fast context." },
        nodeIndex: 2,
        payload: ".env excluded",
      },
      {
        title: { ar: "4 · سريعة البناء آمنة", en: "4 · Fast-built, safe" },
        body: {
          ar: "بناء ثانٍ بثوانٍ بلا أسرار مخبوزة.",
          en: "Second build in seconds, no baked secrets.",
        },
        nodeIndex: 3,
        payload: "CACHED",
      },
    ],
  },
  "docker/multistage-small-images": {
    title: {
      ar: "محاكاة: البناء متعدد المراحل (Multi-Stage Build)",
      en: "Simulation: Multi-stage builds",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "ورشة البناء (Build stage)", en: "Build stage" },
        role: { ar: "أدوات ثقيلة مؤقتة", en: "Heavy temporary tools" },
        detail: {
          ar: "مترجمات واعتماديات تُبنى هنا ولا تسافر.",
          en: "Compilers/dependencies built here, never travel.",
        },
        examples: ["AS build"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الناتج (Output)", en: "Output" },
        role: { ar: "ما يحتاجه التشغيل فقط", en: "Only runtime needs" },
        detail: {
          ar: "مكتبات جاهزة وشيفرة تنسخ صراحة.",
          en: "Ready libraries/code copied explicitly.",
        },
        examples: ["COPY --from"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "علبة التشغيل (Runtime)", en: "Runtime stage" },
        role: { ar: "نظيفة صغيرة", en: "Clean and small" },
        detail: {
          ar: "أساس خفيف ومستخدم عادي وتطبيق.",
          en: "Light base, ordinary user, app.",
        },
        examples: ["USER nobody"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الصورة النهائية (Final image)", en: "Final image" },
        role: { ar: "سريعة النشر آمنة", en: "Fast deploy, safer" },
        detail: {
          ar: "آخر مرحلة فقط تصل الإنتاج.",
          en: "Last stage only reaches production.",
        },
        examples: ["148MB"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · أدوات ثقيلة مؤقتة", en: "1 · Heavy temporary tools" },
        body: {
          ar: "مترجمات واعتماديات تُبنى هنا ولا تسافر.",
          en: "Compilers/dependencies built here, never travel.",
        },
        nodeIndex: 0,
        payload: "AS build",
      },
      {
        title: {
          ar: "2 · ما يحتاجه التشغيل فقط",
          en: "2 · Only runtime needs",
        },
        body: {
          ar: "مكتبات جاهزة وشيفرة تنسخ صراحة.",
          en: "Ready libraries/code copied explicitly.",
        },
        nodeIndex: 1,
        payload: "COPY --from",
      },
      {
        title: { ar: "3 · نظيفة صغيرة", en: "3 · Clean and small" },
        body: {
          ar: "أساس خفيف ومستخدم عادي وتطبيق.",
          en: "Light base, ordinary user, app.",
        },
        nodeIndex: 2,
        payload: "USER nobody",
      },
      {
        title: { ar: "4 · سريعة النشر آمنة", en: "4 · Fast deploy, safer" },
        body: {
          ar: "آخر مرحلة فقط تصل الإنتاج.",
          en: "Last stage only reaches production.",
        },
        nodeIndex: 3,
        payload: "148MB",
      },
    ],
  },
  "docker/volumes-bind-mounts-data": {
    title: {
      ar: "محاكاة: الحجوم وربط المجلدات (Volumes & Bind Mounts)",
      en: "Simulation: Volumes and bind mounts",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الحاوية (Container)", en: "Container" },
        role: { ar: "قابلة للاستبدال", en: "Replaceable" },
        detail: {
          ar: "تحذف وتُعاد إنشاؤها من الصورة بلا خوف.",
          en: "Removed/recreated from image fearlessly.",
        },
        examples: ["docker rm"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الحجم (Volume)", en: "Volume" },
        role: { ar: "بيانات تعيش", en: "Data lives" },
        detail: {
          ar: "تخزين خارجي يربط بمجلد البيانات الداخلي.",
          en: "External storage mounted to inner data folder.",
        },
        examples: ["sanad-db-data"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "مجلدك (Bind mount)", en: "Bind mount" },
        role: { ar: "شيفرة حية", en: "Live code" },
        detail: {
          ar: "ملفات محررك تنعكس داخل الحاوية فورًا.",
          en: "Editor files mirrored instantly inside.",
        },
        examples: ["$PWD:/app"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "النسخة (Backup)", en: "Backup" },
        role: { ar: "خارج المضيف مجربة", en: "Off-host, tested" },
        detail: {
          ar: "ملف مضغوط مشفر استعادته مجربة.",
          en: "Encrypted compressed file, restore tested.",
        },
        examples: ["tar.gz"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · قابلة للاستبدال", en: "1 · Replaceable" },
        body: {
          ar: "تحذف وتُعاد إنشاؤها من الصورة بلا خوف.",
          en: "Removed/recreated from image fearlessly.",
        },
        nodeIndex: 0,
        payload: "docker rm",
      },
      {
        title: { ar: "2 · بيانات تعيش", en: "2 · Data lives" },
        body: {
          ar: "تخزين خارجي يربط بمجلد البيانات الداخلي.",
          en: "External storage mounted to inner data folder.",
        },
        nodeIndex: 1,
        payload: "sanad-db-data",
      },
      {
        title: { ar: "3 · شيفرة حية", en: "3 · Live code" },
        body: {
          ar: "ملفات محررك تنعكس داخل الحاوية فورًا.",
          en: "Editor files mirrored instantly inside.",
        },
        nodeIndex: 2,
        payload: "$PWD:/app",
      },
      {
        title: { ar: "4 · خارج المضيف مجربة", en: "4 · Off-host, tested" },
        body: {
          ar: "ملف مضغوط مشفر استعادته مجربة.",
          en: "Encrypted compressed file, restore tested.",
        },
        nodeIndex: 3,
        payload: "tar.gz",
      },
    ],
  },
  "docker/container-networks-dns": {
    title: {
      ar: "محاكاة: شبكات الحاويات (Container Networks)",
      en: "Simulation: Container networks",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الويب (web)", en: "web" },
        role: { ar: "باب خارجي وحيد", en: "Single external door" },
        detail: {
          ar: "منفذه منشور محليًا لمتصفحك فقط.",
          en: "Only its port published locally for browser.",
        },
        examples: ["8080->80"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الشبكة (sanad-net)", en: "sanad-net" },
        role: { ar: "غرفة أسماء خاصة", en: "Private name room" },
        detail: {
          ar: "DNS داخلي يترجم db وcache لعناوين.",
          en: "Internal DNS translates db/cache to addresses.",
        },
        examples: ["user-defined bridge"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "القاعدة (db)", en: "db" },
        role: { ar: "بلا منفذ منشور", en: "No published port" },
        detail: {
          ar: "تكلمها الخدمات الداخلية بالاسم فقط.",
          en: "Internal services talk by name only.",
        },
        examples: ["db:5432"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الذاكرة (cache)", en: "cache" },
        role: { ar: "بلا منفذ منشور", en: "No published port" },
        detail: {
          ar: "Redis داخلي باسم cache.",
          en: "Internal Redis named cache.",
        },
        examples: ["cache:6379"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · باب خارجي وحيد", en: "1 · Single external door" },
        body: {
          ar: "منفذه منشور محليًا لمتصفحك فقط.",
          en: "Only its port published locally for browser.",
        },
        nodeIndex: 0,
        payload: "8080->80",
      },
      {
        title: { ar: "2 · غرفة أسماء خاصة", en: "2 · Private name room" },
        body: {
          ar: "DNS داخلي يترجم db وcache لعناوين.",
          en: "Internal DNS translates db/cache to addresses.",
        },
        nodeIndex: 1,
        payload: "user-defined bridge",
      },
      {
        title: { ar: "3 · بلا منفذ منشور", en: "3 · No published port" },
        body: {
          ar: "تكلمها الخدمات الداخلية بالاسم فقط.",
          en: "Internal services talk by name only.",
        },
        nodeIndex: 2,
        payload: "db:5432",
      },
      {
        title: { ar: "4 · بلا منفذ منشور", en: "4 · No published port" },
        body: {
          ar: "Redis داخلي باسم cache.",
          en: "Internal Redis named cache.",
        },
        nodeIndex: 3,
        payload: "cache:6379",
      },
    ],
  },
  "docker/compose-first-stack": {
    title: { ar: "محاكاة: Docker Compose", en: "Simulation: Docker Compose" },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الملف (compose.yaml)", en: "compose.yaml" },
        role: { ar: "وصف المكدس كاملًا", en: "Whole stack description" },
        detail: {
          ar: "خدمات وشبكة وحجوم ومتغيرات في Git.",
          en: "Services/network/volumes/variables in Git.",
        },
        examples: ["services:"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "التشغيل (up)", en: "up" },
        role: { ar: "الكل بأمر واحد", en: "All in one command" },
        detail: {
          ar: "شبكة وحجوم وحاويات تنشأ مرتبة.",
          en: "Network/volumes/containers created ordered.",
        },
        examples: ["up -d"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الخدمات (Services)", en: "Services" },
        role: { ar: "أسماء تتكلم داخليًا", en: "Names talk internally" },
        detail: {
          ar: "web وdb وcache على شبكة مشروع.",
          en: "web/db/cache on project network.",
        },
        examples: ["db:5432"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الإيقاف (down)", en: "down" },
        role: { ar: "بيانات تبقى", en: "Data stays" },
        detail: {
          ar: "حاويات تزول وحجوم تبقى إلا -v.",
          en: "Containers go, volumes stay unless -v.",
        },
        examples: ["down"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وصف المكدس كاملًا",
          en: "1 · Whole stack description",
        },
        body: {
          ar: "خدمات وشبكة وحجوم ومتغيرات في Git.",
          en: "Services/network/volumes/variables in Git.",
        },
        nodeIndex: 0,
        payload: "services:",
      },
      {
        title: { ar: "2 · الكل بأمر واحد", en: "2 · All in one command" },
        body: {
          ar: "شبكة وحجوم وحاويات تنشأ مرتبة.",
          en: "Network/volumes/containers created ordered.",
        },
        nodeIndex: 1,
        payload: "up -d",
      },
      {
        title: {
          ar: "3 · أسماء تتكلم داخليًا",
          en: "3 · Names talk internally",
        },
        body: {
          ar: "web وdb وcache على شبكة مشروع.",
          en: "web/db/cache on project network.",
        },
        nodeIndex: 2,
        payload: "db:5432",
      },
      {
        title: { ar: "4 · بيانات تبقى", en: "4 · Data stays" },
        body: {
          ar: "حاويات تزول وحجوم تبقى إلا -v.",
          en: "Containers go, volumes stay unless -v.",
        },
        nodeIndex: 3,
        payload: "down",
      },
    ],
  },
  "docker/compose-multi-service-app": {
    title: {
      ar: "محاكاة: تطبيق متعدد الخدمات بـCompose (Multi-Service App)",
      en: "Simulation: Multi-service app with Compose",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "التطبيق (app)", en: "app" },
        role: { ar: "يبنى وينتظر صحة", en: "Builds, waits healthy" },
        detail: {
          ar: "خدمتك من Dockerfile بمنفذ محلي وحيد.",
          en: "Your service from Dockerfile, single local port.",
        },
        examples: ["build: ."],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "القاعدة (db)", en: "db" },
        role: { ar: "فحص صحة وحجم", en: "Healthcheck and volume" },
        detail: {
          ar: "pg_isready يعلن الجاهزية وبيانات بحجم.",
          en: "pg_isready declares readiness, data in volume.",
        },
        examples: ["service_healthy"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الذاكرة (cache)", en: "cache" },
        role: { ar: "اسم داخلي سريع", en: "Fast internal name" },
        detail: {
          ar: "Redis بلا منفذ منشور.",
          en: "Redis, no published port.",
        },
        examples: ["cache:6379"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "المكدس (Stack)", en: "Stack" },
        role: { ar: "وصف واحد يدير الكل", en: "One description manages all" },
        detail: {
          ar: "up وdown وlogs وexec بأسماء خدمات.",
          en: "up/down/logs/exec by service names.",
        },
        examples: ["compose ps"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · يبنى وينتظر صحة", en: "1 · Builds, waits healthy" },
        body: {
          ar: "خدمتك من Dockerfile بمنفذ محلي وحيد.",
          en: "Your service from Dockerfile, single local port.",
        },
        nodeIndex: 0,
        payload: "build: .",
      },
      {
        title: { ar: "2 · فحص صحة وحجم", en: "2 · Healthcheck and volume" },
        body: {
          ar: "pg_isready يعلن الجاهزية وبيانات بحجم.",
          en: "pg_isready declares readiness, data in volume.",
        },
        nodeIndex: 1,
        payload: "service_healthy",
      },
      {
        title: { ar: "3 · اسم داخلي سريع", en: "3 · Fast internal name" },
        body: { ar: "Redis بلا منفذ منشور.", en: "Redis, no published port." },
        nodeIndex: 2,
        payload: "cache:6379",
      },
      {
        title: {
          ar: "4 · وصف واحد يدير الكل",
          en: "4 · One description manages all",
        },
        body: {
          ar: "up وdown وlogs وexec بأسماء خدمات.",
          en: "up/down/logs/exec by service names.",
        },
        nodeIndex: 3,
        payload: "compose ps",
      },
    ],
  },
  "docker/registry-push-pull-versioning": {
    title: {
      ar: "محاكاة: مستودع الصور (Registry)",
      en: "Simulation: Image registry",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "حاسوبك (Build)", en: "Your computer" },
        role: { ar: "يبني ويوسم", en: "Builds and tags" },
        detail: {
          ar: "صورة محلية بوسم إصدار دلالي.",
          en: "Local image with semantic version tag.",
        },
        examples: ["shop:1.0.0"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الدفع (Push)", en: "Push" },
        role: { ar: "طبقات تصعد", en: "Layers upload" },
        detail: {
          ar: "غير الموجود فقط يرفع للمستودع.",
          en: "Only missing layers upload to registry.",
        },
        examples: ["docker push"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "المستودع (Registry)", en: "Registry" },
        role: { ar: "مكتبة إصدارات", en: "Version library" },
        detail: {
          ar: "إصدارات محفوظة عامة أو خاصة بقصد.",
          en: "Kept versions, public/private deliberately.",
        },
        examples: ["Docker Hub/GHCR"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الخادم (Server)", en: "Server" },
        role: { ar: "يسحب ويشغّل ويتراجع", en: "Pulls, runs, rolls back" },
        detail: {
          ar: "نفس البصمة وتراجع بوسم سابق.",
          en: "Same digest, rollback by previous tag.",
        },
        examples: ["docker pull"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · يبني ويوسم", en: "1 · Builds and tags" },
        body: {
          ar: "صورة محلية بوسم إصدار دلالي.",
          en: "Local image with semantic version tag.",
        },
        nodeIndex: 0,
        payload: "shop:1.0.0",
      },
      {
        title: { ar: "2 · طبقات تصعد", en: "2 · Layers upload" },
        body: {
          ar: "غير الموجود فقط يرفع للمستودع.",
          en: "Only missing layers upload to registry.",
        },
        nodeIndex: 1,
        payload: "docker push",
      },
      {
        title: { ar: "3 · مكتبة إصدارات", en: "3 · Version library" },
        body: {
          ar: "إصدارات محفوظة عامة أو خاصة بقصد.",
          en: "Kept versions, public/private deliberately.",
        },
        nodeIndex: 2,
        payload: "Docker Hub/GHCR",
      },
      {
        title: {
          ar: "4 · يسحب ويشغّل ويتراجع",
          en: "4 · Pulls, runs, rolls back",
        },
        body: {
          ar: "نفس البصمة وتراجع بوسم سابق.",
          en: "Same digest, rollback by previous tag.",
        },
        nodeIndex: 3,
        payload: "docker pull",
      },
    ],
  },
  "docker/container-security-hardening": {
    title: {
      ar: "محاكاة: أمن الحاويات (Container Security)",
      en: "Simulation: Container security",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "المستخدم (User)", en: "User" },
        role: { ar: "عادي لا جذري", en: "Ordinary, not root" },
        detail: {
          ar: "اختراق تطبيق بلا صلاحيات مدير.",
          en: "App compromise without admin powers.",
        },
        examples: ["USER nobody"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الملفات (Filesystem)", en: "Filesystem" },
        role: { ar: "قراءة فقط وtmpfs", en: "Read-only + tmpfs" },
        detail: {
          ar: "عبث مرفوض وكتابة ضرورية مؤقتة.",
          en: "Tampering refused, necessary temp writes.",
        },
        examples: ["--read-only"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "القدرات (Capabilities)", en: "Capabilities" },
        role: { ar: "مسقطة كلها", en: "All dropped" },
        detail: {
          ar: "لا تصعيد ولا هروب واسع.",
          en: "No escalation, no wide escape.",
        },
        examples: ["--cap-drop ALL"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الصورة (Image)", en: "Image" },
        role: { ar: "مفحوصة محدثة الأساس", en: "Scanned, base updated" },
        detail: {
          ar: "ثغرات معروفة تُصلح بإصدارات جديدة.",
          en: "Known vulns fixed by new versions.",
        },
        examples: ["scout cves"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · عادي لا جذري", en: "1 · Ordinary, not root" },
        body: {
          ar: "اختراق تطبيق بلا صلاحيات مدير.",
          en: "App compromise without admin powers.",
        },
        nodeIndex: 0,
        payload: "USER nobody",
      },
      {
        title: { ar: "2 · قراءة فقط وtmpfs", en: "2 · Read-only + tmpfs" },
        body: {
          ar: "عبث مرفوض وكتابة ضرورية مؤقتة.",
          en: "Tampering refused, necessary temp writes.",
        },
        nodeIndex: 1,
        payload: "--read-only",
      },
      {
        title: { ar: "3 · مسقطة كلها", en: "3 · All dropped" },
        body: {
          ar: "لا تصعيد ولا هروب واسع.",
          en: "No escalation, no wide escape.",
        },
        nodeIndex: 2,
        payload: "--cap-drop ALL",
      },
      {
        title: {
          ar: "4 · مفحوصة محدثة الأساس",
          en: "4 · Scanned, base updated",
        },
        body: {
          ar: "ثغرات معروفة تُصلح بإصدارات جديدة.",
          en: "Known vulns fixed by new versions.",
        },
        nodeIndex: 3,
        payload: "scout cves",
      },
    ],
  },
  "docker/health-resources-logging-restart": {
    title: {
      ar: "محاكاة: الصحة والموارد والسجلات (Health, Resources, Logging)",
      en: "Simulation: Health, resources, and logging",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الحدود (Limits)", en: "Limits" },
        role: { ar: "ذاكرة ومعالج بسقف", en: "Memory/CPU ceiling" },
        detail: {
          ar: "انفلات يموت وحده لا يخنق مضيفًا.",
          en: "Runaway dies alone, not choke host.",
        },
        examples: ["512m / 1.0 CPU"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "الصحة (Health)", en: "Health" },
        role: { ar: "جاهزية صادقة", en: "Honest readiness" },
        detail: {
          ar: "نقطة تفحص قاعدة وذاكرة بخفة.",
          en: "Endpoint lightly checks database/cache.",
        },
        examples: ["/health"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "السجلات (Logs)", en: "Logs" },
        role: { ar: "مدوّرة بسقف", en: "Rotated with cap" },
        detail: {
          ar: "حديث مفيد يبقى وقرص لا يمتلئ.",
          en: "Useful recent stays, disk never fills.",
        },
        examples: ["10m x 3"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الإيقاف (Shutdown)", en: "Shutdown" },
        role: { ar: "SIGTERM ومهلة", en: "SIGTERM and timeout" },
        detail: {
          ar: "طلبات تنتهي واتصالات تغلق مهذبًا.",
          en: "Requests finish, connections close politely.",
        },
        examples: ["stop --time 30"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · ذاكرة ومعالج بسقف", en: "1 · Memory/CPU ceiling" },
        body: {
          ar: "انفلات يموت وحده لا يخنق مضيفًا.",
          en: "Runaway dies alone, not choke host.",
        },
        nodeIndex: 0,
        payload: "512m / 1.0 CPU",
      },
      {
        title: { ar: "2 · جاهزية صادقة", en: "2 · Honest readiness" },
        body: {
          ar: "نقطة تفحص قاعدة وذاكرة بخفة.",
          en: "Endpoint lightly checks database/cache.",
        },
        nodeIndex: 1,
        payload: "/health",
      },
      {
        title: { ar: "3 · مدوّرة بسقف", en: "3 · Rotated with cap" },
        body: {
          ar: "حديث مفيد يبقى وقرص لا يمتلئ.",
          en: "Useful recent stays, disk never fills.",
        },
        nodeIndex: 2,
        payload: "10m x 3",
      },
      {
        title: { ar: "4 · SIGTERM ومهلة", en: "4 · SIGTERM and timeout" },
        body: {
          ar: "طلبات تنتهي واتصالات تغلق مهذبًا.",
          en: "Requests finish, connections close politely.",
        },
        nodeIndex: 3,
        payload: "stop --time 30",
      },
    ],
  },
  "docker/buildx-cache-ci-builds": {
    title: {
      ar: "محاكاة: Buildx وذاكرة بناء وCI (Buildx, Cache, CI)",
      en: "Simulation: Buildx, build cache, and CI",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الشيفرة (Code)", en: "Code" },
        role: { ar: "وسم إصدار يدفع", en: "Version tag pushed" },
        detail: {
          ar: "تغيير موثق يطلق خط بناء تلقائي.",
          en: "Documented change triggers automated build.",
        },
        examples: ["git tag v1.1.0"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "CI (Pipeline)", en: "CI pipeline" },
        role: { ar: "يبني ويفحص", en: "Builds and scans" },
        detail: {
          ar: "صلاحيات دنيا وإجراءات مثبتة وفحص ثغرات.",
          en: "Minimal permissions, pinned actions, scan.",
        },
        examples: ["build + scan"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "Buildx", en: "Buildx" },
        role: { ar: "معماريتان وذاكرة", en: "Two architectures, cache" },
        detail: {
          ar: "amd64 وarm64 بطبقات مخزنة بعيدة.",
          en: "amd64/arm64 with remote cached layers.",
        },
        examples: ["multi-platform"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "المستودع (Registry)", en: "Registry" },
        role: { ar: "وسم واحد نسختان", en: "One tag, two variants" },
        detail: {
          ar: "كل مضيف يسحب معماريته تلقائيًا.",
          en: "Each host pulls its architecture automatically.",
        },
        examples: ["manifest list"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · وسم إصدار يدفع", en: "1 · Version tag pushed" },
        body: {
          ar: "تغيير موثق يطلق خط بناء تلقائي.",
          en: "Documented change triggers automated build.",
        },
        nodeIndex: 0,
        payload: "git tag v1.1.0",
      },
      {
        title: { ar: "2 · يبني ويفحص", en: "2 · Builds and scans" },
        body: {
          ar: "صلاحيات دنيا وإجراءات مثبتة وفحص ثغرات.",
          en: "Minimal permissions, pinned actions, scan.",
        },
        nodeIndex: 1,
        payload: "build + scan",
      },
      {
        title: {
          ar: "3 · معماريتان وذاكرة",
          en: "3 · Two architectures, cache",
        },
        body: {
          ar: "amd64 وarm64 بطبقات مخزنة بعيدة.",
          en: "amd64/arm64 with remote cached layers.",
        },
        nodeIndex: 2,
        payload: "multi-platform",
      },
      {
        title: { ar: "4 · وسم واحد نسختان", en: "4 · One tag, two variants" },
        body: {
          ar: "كل مضيف يسحب معماريته تلقائيًا.",
          en: "Each host pulls its architecture automatically.",
        },
        nodeIndex: 3,
        payload: "manifest list",
      },
    ],
  },
  "docker/debug-production-containers": {
    title: {
      ar: "محاكاة: تشخيص حاويات إنتاج (Debugging Production)",
      en: "Simulation: Debugging production containers",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "الحالة (State)", en: "State" },
        role: { ar: "رمز خروج وoom وإعادات", en: "Exit code, oom, restarts" },
        detail: {
          ar: "بصمة موت توجه أول بحث.",
          en: "Death fingerprint directs first search.",
        },
        examples: ["Exited (137)"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "السجل (Logs)", en: "Logs" },
        role: { ar: "قصة تطبيق قبل موت", en: "App story before death" },
        detail: {
          ar: "آخر أسطر تسمي خطأ أو إعدادًا.",
          en: "Last lines name error/config.",
        },
        examples: ["--tail 50"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "الأحداث (Events)", en: "Events" },
        role: { ar: "خط زمني محرك", en: "Engine timeline" },
        detail: {
          ar: "بدء وموت وقتل وصحة مرتبة.",
          en: "Start/die/kill/health ordered.",
        },
        examples: ["docker events"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الاستعادة (Restore)", en: "Restore" },
        role: { ar: "تراجع معروف أولًا", en: "Known rollback first" },
        detail: {
          ar: "خدمة تعود ثم سبب جذري هادئ.",
          en: "Service returns, then calm root cause.",
        },
        examples: ["previous tag"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · رمز خروج وoom وإعادات",
          en: "1 · Exit code, oom, restarts",
        },
        body: {
          ar: "بصمة موت توجه أول بحث.",
          en: "Death fingerprint directs first search.",
        },
        nodeIndex: 0,
        payload: "Exited (137)",
      },
      {
        title: {
          ar: "2 · قصة تطبيق قبل موت",
          en: "2 · App story before death",
        },
        body: {
          ar: "آخر أسطر تسمي خطأ أو إعدادًا.",
          en: "Last lines name error/config.",
        },
        nodeIndex: 1,
        payload: "--tail 50",
      },
      {
        title: { ar: "3 · خط زمني محرك", en: "3 · Engine timeline" },
        body: {
          ar: "بدء وموت وقتل وصحة مرتبة.",
          en: "Start/die/kill/health ordered.",
        },
        nodeIndex: 2,
        payload: "docker events",
      },
      {
        title: { ar: "4 · تراجع معروف أولًا", en: "4 · Known rollback first" },
        body: {
          ar: "خدمة تعود ثم سبب جذري هادئ.",
          en: "Service returns, then calm root cause.",
        },
        nodeIndex: 3,
        payload: "previous tag",
      },
    ],
  },
  "docker/orchestration-deployment-checklist": {
    title: {
      ar: "محاكاة: من Compose إلى تنسيق (Orchestration)",
      en: "Simulation: From Compose to orchestration",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "Compose", en: "Compose" },
        role: { ar: "خادم واحد بسيط", en: "One simple server" },
        detail: {
          ar: "مكدس مفهوم بنسخ ومراقبة لمنتجات كثيرة.",
          en: "Understandable stack backup/monitoring many products.",
        },
        examples: ["one server"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "النسخ (Replicas)", en: "Replicas" },
        role: { ar: "تطبيق عديم حالة", en: "Stateless app" },
        detail: {
          ar: "نسخ تخدم أي طلب وحالة خارجية مشتركة.",
          en: "Replicas serve any request, shared external state.",
        },
        examples: ["scale"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "المنسّق (Orchestrator)", en: "Orchestrator" },
        role: { ar: "خوادم كثيرة آليًا", en: "Many servers automated" },
        detail: {
          ar: "موازنة وصحة ونشر متدحرج وتوسع.",
          en: "Balance/health/rolling/scaling.",
        },
        examples: ["Kubernetes"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "الإطلاق (Launch)", en: "Launch" },
        role: { ar: "قائمة بدليل", en: "Evidence checklist" },
        detail: {
          ar: "صحة وأمن ونسخ وتراجع ومراقبة.",
          en: "Health/security/backup/rollback/monitoring.",
        },
        examples: ["HTTPS"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · خادم واحد بسيط", en: "1 · One simple server" },
        body: {
          ar: "مكدس مفهوم بنسخ ومراقبة لمنتجات كثيرة.",
          en: "Understandable stack backup/monitoring many products.",
        },
        nodeIndex: 0,
        payload: "one server",
      },
      {
        title: { ar: "2 · تطبيق عديم حالة", en: "2 · Stateless app" },
        body: {
          ar: "نسخ تخدم أي طلب وحالة خارجية مشتركة.",
          en: "Replicas serve any request, shared external state.",
        },
        nodeIndex: 1,
        payload: "scale",
      },
      {
        title: { ar: "3 · خوادم كثيرة آليًا", en: "3 · Many servers automated" },
        body: {
          ar: "موازنة وصحة ونشر متدحرج وتوسع.",
          en: "Balance/health/rolling/scaling.",
        },
        nodeIndex: 2,
        payload: "Kubernetes",
      },
      {
        title: { ar: "4 · قائمة بدليل", en: "4 · Evidence checklist" },
        body: {
          ar: "صحة وأمن ونسخ وتراجع ومراقبة.",
          en: "Health/security/backup/rollback/monitoring.",
        },
        nodeIndex: 3,
        payload: "HTTPS",
      },
    ],
  },
  "docker/capstone-fullstack-compose": {
    title: {
      ar: "محاكاة: المشروع الختامي (Capstone)",
      en: "Simulation: Capstone",
    },
    intro: {
      ar: "تتبّع الرحلة عقدة عقدة وانقر كل عقدة لترى دورها ومثالها.",
      en: "Follow the journey node by node and click each node for its role and example.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: { ar: "البناء (Build)", en: "Build" },
        role: { ar: "صورة صغيرة غير جذرية", en: "Small non-root image" },
        detail: {
          ar: "متعدد مراحل مفحوص بوسم دلالي.",
          en: "Multi-stage scanned semantic tag.",
        },
        examples: ["1.0.0"],
        hue: 205,
      },
      {
        id: "node-2",
        label: { ar: "المكدس (Stack)", en: "Stack" },
        role: { ar: "تطبيق وقاعدة وذاكرة", en: "App/database/cache" },
        detail: {
          ar: "Compose صحي شبكة وحجوم وأسماء.",
          en: "Healthy Compose network/volumes/names.",
        },
        examples: ["healthy"],
        hue: 180,
      },
      {
        id: "node-3",
        label: { ar: "النشر (Publish)", en: "Publish" },
        role: { ar: "مستودع وCI وفحص", en: "Registry/CI/scan" },
        detail: {
          ar: "معماريتان وتراجع مجرب موثق.",
          en: "Two architectures, tested documented rollback.",
        },
        examples: ["push + scan"],
        hue: 150,
      },
      {
        id: "node-4",
        label: { ar: "التخرج (Graduate)", en: "Graduate" },
        role: { ar: "روبرك وأدلة وشهادة", en: "Rubric/evidence/certificate" },
        detail: {
          ar: "مشروع يعاد إنتاجه ويُصان بتوثيق.",
          en: "Reproducible maintainable documented project.",
        },
        examples: ["100 points"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صورة صغيرة غير جذرية",
          en: "1 · Small non-root image",
        },
        body: {
          ar: "متعدد مراحل مفحوص بوسم دلالي.",
          en: "Multi-stage scanned semantic tag.",
        },
        nodeIndex: 0,
        payload: "1.0.0",
      },
      {
        title: { ar: "2 · تطبيق وقاعدة وذاكرة", en: "2 · App/database/cache" },
        body: {
          ar: "Compose صحي شبكة وحجوم وأسماء.",
          en: "Healthy Compose network/volumes/names.",
        },
        nodeIndex: 1,
        payload: "healthy",
      },
      {
        title: { ar: "3 · مستودع وCI وفحص", en: "3 · Registry/CI/scan" },
        body: {
          ar: "معماريتان وتراجع مجرب موثق.",
          en: "Two architectures, tested documented rollback.",
        },
        nodeIndex: 2,
        payload: "push + scan",
      },
      {
        title: {
          ar: "4 · روبرك وأدلة وشهادة",
          en: "4 · Rubric/evidence/certificate",
        },
        body: {
          ar: "مشروع يعاد إنتاجه ويُصان بتوثيق.",
          en: "Reproducible maintainable documented project.",
        },
        nodeIndex: 3,
        payload: "100 points",
      },
    ],
  },
};
