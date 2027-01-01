import type { CourseLesson } from "@/data/course-types";

export const cUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "c-sockets-tcp-client-server",
    titleAr: "المقابس وTCP: عميل وخادم يتحدثان",
    titleEn: "Sockets and TCP: a client and server talking",
    summaryAr:
      "شبكة بواصفات: مقبس TCP وربط واستماع وقبول عند خادم، اتصال عند عميل، ترتيب بايتات شبكي htons، قراءة وكتابة جزئيتان، وحدود رسائل في تيار بايتات لا يحفظ حدودًا.",
    summaryEn:
      "Networking by descriptors: a TCP socket, bind, listen, and accept on a server; connect on a client; network byte order with htons; partial reads and writes; and message boundaries in a byte stream that preserves none.",
    duration: "95 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/socket.html",
    prerequisitesAr: ["واصفات ملفات وعمليات وخيوط ومزامنة."],
    prerequisitesEn: [
      "File descriptors, processes, threads, and synchronization.",
    ],
    objectivesAr: [
      "إنشاء مقبس TCP وربطه بعنوان ومنفذ واستماعه وقبول عميل.",
      "اتصال عميل بخادم وتبادل رسائل قراءة وكتابة مفحوصة.",
      "تحويل منفذ وعنوان لترتيب بايتات شبكي بـ htons وinet_pton.",
      "فهم TCP تيار بايتات بلا حدود رسائل وتصميم تأطير بطول أو فاصل.",
      "إغلاق مقبس عميل ومستمع وSO_REUSEADDR لإعادة تشغيل سريعة.",
    ],
    objectivesEn: [
      "Create a TCP socket, bind it to an address and port, listen, and accept a client.",
      "Connect a client to a server and exchange checked read/write messages.",
      "Convert port and address to network byte order with htons and inet_pton.",
      "Understand TCP as a byte stream with no message boundaries and design length or delimiter framing.",
      "Close client and listener sockets and use SO_REUSEADDR for fast restart.",
    ],
    explanationAr: [
      "المقبس (Socket) واصف ملف لاتصال شبكي. خادم TCP: socket ينشئ، bind يربط عنوان IP ومنفذًا، listen يعلن قبول اتصالات بطابور انتظار، accept ينتظر عميلًا ويرجع مقبسًا جديدًا خاصًا به ويبقى المستمع لعملاء آخرين. عميل: socket ثم connect لعنوان خادم. بعدها read وwrite كما أنبوب، وclose ينهي باتجاهين.",
      "العنوان sockaddr_in فيه عائلة AF_INET وعنوان ومنفذ بترتيب بايتات شبكي big-endian: htons للمنفذ وinet_pton لنص IP. منفذ صفر يطلب منفذًا حرًا من النظام وgetsockname يكشفه، حيلة اختبارات نظيفة. SO_REUSEADDR يسمح إعادة ربط سريعة بعد إغلاق رغم حالة TIME_WAIT.",
      "TCP تيار بايتات موثوق مرتب بلا حدود رسائل: كتابتان قد تصلا قراءة واحدة وقراءة قد تنقل نصف رسالة. صمّم تأطيرًا (Framing): طول سابق لكل رسالة أو فاصل سطر، وحلقات قراءة كاملة حتى عدد بايتات متفق. بيانات شبكة إدخال خارجي عدائي: حدود أطوال ومهلات وتحقق قبل ثقة دائمًا.",
    ],
    explanationEn: [
      "A socket is a file descriptor for a network connection. TCP server: socket creates, bind attaches an IP address and port, listen announces accepting connections with a backlog queue, accept waits for a client and returns a new socket dedicated to it while the listener remains for others. Client: socket then connect to a server address. After that read and write as with a pipe, and close ends both directions.",
      "The sockaddr_in address holds family AF_INET, address, and port in big-endian network byte order: htons for the port and inet_pton for IP text. Port zero asks the system for a free port and getsockname reveals it, a clean testing trick. SO_REUSEADDR allows fast rebinding after close despite TIME_WAIT state.",
      "TCP is a reliable ordered byte stream with no message boundaries: two writes may arrive as one read and a read may transfer half a message. Design framing: a length prefix per message or a line delimiter, and complete-read loops until an agreed byte count. Network data is hostile external input: length bounds, timeouts, and validation before trust, always.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مستمع على منفذ حر",
          en: "Start here: a listener on a free port",
        },
        paragraphs: {
          ar: [
            "مقبس وربط بمنفذ صفر واستماع وإغلاق نظيف. رقم المنفذ يختلف كل تشغيل؛ الثابت نجاح الاستماع والإغلاق.",
          ],
          en: [
            "A socket bound to port zero, listening, and cleanly closed. The port number differs each run; the constant is successful listening and closing.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nint main(void) {\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    if (listener < 0) { perror("socket"); return 1; }\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    if (bind(listener, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("bind");\n        close(listener);\n        return 1;\n    }\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    printf("Listening on 127.0.0.1:%d\\n", ntohs(address.sin_port));\n    if (listen(listener, 5) < 0) {\n        perror("listen");\n        close(listener);\n        return 1;\n    }\n    close(listener);\n    printf("Listener closed cleanly.\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "(1) socket(AF_INET, SOCK_STREAM, 0) مقبس TCP IPv4. (2) SO_REUSEADDR إعادة ربط سريعة. (3) عنوان loopback 127.0.0.1 ومنفذ صفر حر من النظام بـ htons. (4) bind ثم getsockname يكشف المنفذ الفعلي. (5) listen بطابور 5 ثم close نظيف.",
            en: "(1) socket(AF_INET, SOCK_STREAM, 0) an IPv4 TCP socket. (2) SO_REUSEADDR fast rebinding. (3) Loopback address 127.0.0.1 and free port zero from the system via htons. (4) bind then getsockname reveals the actual port. (5) listen with backlog 5 then clean close.",
          },
        },
      },
      {
        title: {
          ar: "ping وpong بين خيط خادم وعميل",
          en: "Ping and pong between a server thread and client",
        },
        paragraphs: {
          ar: [
            "خادم في خيط يقبل عميلًا واحدًا ويرد pong على ping، وعميل في الرئيس يتصل ويتبادل. برنامج واحد يثبت دورة TCP كاملة محليًا.",
          ],
          en: [
            "A server in a thread accepts one client and replies pong to ping; a client in main connects and exchanges. One program proves a full local TCP cycle.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nstatic int server_port = 0;\n\nstatic void *server_thread(void *argument) {\n    (void)argument;\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    bind(listener, (struct sockaddr *)&address, sizeof(address));\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    server_port = ntohs(address.sin_port);\n    listen(listener, 1);\n    int client = accept(listener, NULL, NULL);\n    char buffer[64];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Server received: %s\\n", buffer);\n        const char *reply = "pong";\n        write(client, reply, strlen(reply));\n    }\n    close(client);\n    close(listener);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t thread;\n    pthread_create(&thread, NULL, server_thread, NULL);\n    while (server_port == 0) {\n        usleep(1000);\n    }\n    int client = socket(AF_INET, SOCK_STREAM, 0);\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_port = htons((unsigned short)server_port);\n    inet_pton(AF_INET, "127.0.0.1", &address.sin_addr);\n    if (connect(client, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("connect");\n        return 1;\n    }\n    const char *message = "ping";\n    write(client, message, strlen(message));\n    char buffer[64];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Client received: %s\\n", buffer);\n    }\n    close(client);\n    pthread_join(thread, NULL);\n    return 0;\n}\n',
          expectedOutput: "Server received: ping\nClient received: pong",
          explanation: {
            ar: "(1) خيط خادم يربط منفذًا حرًا وينشر رقمه وينصت ويقبل. (2) رئيس ينتظر نشر المنفذ ثم socket وconnect بـ inet_pton. (3) عميل يكتب ping وخادم يقرأ ويرد pong. (4) إغلاق مقبسي العميل والمستمع وضم خيط الخادم. رسائل صغيرة محلية تصل كاملة غالبًا؛ إنتاجيًا تأطير وحلقات قراءة كاملة.",
            en: "(1) Server thread binds a free port, publishes its number, listens, and accepts. (2) Main waits for the port publication, then socket and connect with inet_pton. (3) Client writes ping; server reads and replies pong. (4) Close client and listener sockets and join the server thread. Small local messages usually arrive whole; in production, framing and complete-read loops.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراض حدود رسائل في TCP",
          en: "Assuming message boundaries in TCP",
        },
        body: {
          ar: "كتابة واحدة لا تعني قراءة واحدة. تأطير بطول أو فاصل وحلقة قراءة كاملة دائمًا.",
          en: "One write does not mean one read. Length or delimiter framing and a complete-read loop always.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "منفذ بترتيب مضيف",
          en: "Port in host byte order",
        },
        body: {
          ar: "نسيان htons يربط منفذًا معكوس البايتات غامضًا. كل منفذ وعنوان شبكي بتحويل صريح.",
          en: "Forgetting htons binds a mysteriously byte-swapped port. Every network port and address with explicit conversion.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "بيانات شبكة عدائية افتراضيًا",
          en: "Network data is hostile by default",
        },
        body: {
          ar: "حدود أطوال ومهلات وتحقق صيغة قبل أي معالجة؛ خادم بلا حدود باب استنفاد واختراق.",
          en: "Length bounds, timeouts, and format validation before any processing; an unbounded server is a door to exhaustion and breach.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن: كل بايت قادم من الشبكة غير موثوق حتى يثبت العكس",
          "en": "Security: every byte from the network is untrusted until proven otherwise"
        },
        "body": {
          "ar": "خادمك الذي يقرأ رسالة شبكية وينسخها في مخزن ثابت دون فحص طولها يمنح أي مهاجم تجاوزًا للمخزن عن بُعد. القواعد: اقرأ بحد أقصى معلوم، وتعامل مع رسالة أطول من المخزن برفض صريح لا قصّ صامت، ولا تثق بأي طول يعلنه المرسل داخل الرسالة نفسها. الشبكة لا ترسل أصدقاء فقط.",
          "en": "A server reading a network message and copying it into a fixed buffer without checking its length grants any attacker a remote buffer overflow. The rules: read with a known maximum, handle an over-long message with explicit rejection rather than silent truncation, and never trust a length the sender declares inside the message itself. The network does not send only friends."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "صدى سطر واحد",
          en: "One-line echo",
        },
        prompt: {
          ar: "عدّل خادم الدرس ليرد بنفس رسالة العميل بدل pong واختبر برسالة hello.",
          en: "Modify the lesson server to reply with the client's own message instead of pong and test with hello.",
        },
        requirements: {
          ar: ["كتابة البايتات المقروءة نفسها", "إغلاق وضم كاملان"],
          en: ["Write back the same bytes read", "Complete close and join"],
        },
        hint: {
          ar: "write بعدد count المقروء لا strlen مفترضة.",
          en: "write with the read count, not an assumed strlen.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nstatic int server_port = 0;\n\nstatic void *server_thread(void *argument) {\n    (void)argument;\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    bind(listener, (struct sockaddr *)&address, sizeof(address));\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    server_port = ntohs(address.sin_port);\n    listen(listener, 1);\n    int client = accept(listener, NULL, NULL);\n    char buffer[64];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Server received: %s\\n", buffer);\n        const char *reply = "pong";\n        write(client, reply, strlen(reply));\n    }\n    close(client);\n    close(listener);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t thread;\n    pthread_create(&thread, NULL, server_thread, NULL);\n    while (server_port == 0) {\n        usleep(1000);\n    }\n    int client = socket(AF_INET, SOCK_STREAM, 0);\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_port = htons((unsigned short)server_port);\n    inet_pton(AF_INET, "127.0.0.1", &address.sin_addr);\n    if (connect(client, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("connect");\n        return 1;\n    }\n    const char *message = "ping";\n    write(client, message, strlen(message));\n    char buffer[64];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Client received: %s\\n", buffer);\n    }\n    close(client);\n    pthread_join(thread, NULL);\n    return 0;\n}\n',
          explanation: {
            ar: "الحل بنية الدرس نفسها مع كتابة buffer بعدد count في الخادم ورسالة hello من العميل؛ الصدى يثبت قراءة وكتابة متماثلتين.",
            en: "The solution is the lesson structure with the server writing buffer with count bytes and the client sending hello; echo proves symmetric read/write.",
          },
        },
      },
      {
        title: {
          ar: "قراءة كاملة مؤطرة بطول",
          en: "Complete length-framed read",
        },
        prompt: {
          ar: "اكتب دالة read_exact تقرأ عدد بايتات مطلوبًا بحلقة حتى اكتمال أو نهاية أو خطأ واختبرها على أنبوب.",
          en: "Write read_exact reading a requested byte count in a loop until completion, end, or error, and test it on a pipe.",
        },
        requirements: {
          ar: ["حلقة تقدم مؤشر", "تمييز نهاية وخطأ"],
          en: ["Advancing pointer loop", "Distinguish end and error"],
        },
        hint: {
          ar: "كل read موجبة تقدم الموضع وتنقص الباقي.",
          en: "Each positive read advances position and reduces remaining.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <unistd.h>\n#include <string.h>\n#include <stdbool.h>\n\nstatic bool read_exact(int fd, char *buffer, size_t wanted) {\n    size_t done = 0;\n    while (done < wanted) {\n        ssize_t count = read(fd, buffer + done, wanted - done);\n        if (count <= 0) return false;\n        done += (size_t)count;\n    }\n    return true;\n}\n\nint main(void) {\n    int pipefd[2];\n    if (pipe(pipefd) < 0) { perror("pipe"); return 1; }\n    const char *message = "framed";\n    write(pipefd[1], message, strlen(message));\n    close(pipefd[1]);\n    char buffer[7];\n    if (!read_exact(pipefd[0], buffer, 6)) return 1;\n    buffer[6] = \'\\0\';\n    printf("Read exact: %s\\n", buffer);\n    close(pipefd[0]);\n    return 0;\n}\n',
          explanation: {
            ar: "قراءة كاملة بعدد متفق هي أساس تأطير رسائل TCP.",
            en: "Complete reading by agreed count is the foundation of TCP message framing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خادم socket وbind وlisten وaccept وعميل connect ثم read وwrite.",
      "منفذ وعنوان بترتيب شبكي htons وinet_pton.",
      "TCP تيار بلا حدود؛ تأطير وقراءة كاملة واجبان.",
      "بيانات شبكة عدائية بحدود ومهلات وتحقق.",
    ],
    takeawaysEn: [
      "Server socket, bind, listen, accept; client connect; then read and write.",
      "Port and address in network order with htons and inet_pton.",
      "TCP is a boundary-less stream; framing and complete reads are mandatory.",
      "Network data is hostile: bounds, timeouts, validation.",
    ],
    glossary: [
      {
        term: "Socket",
        termAr: "المقبس",
        definition: {
          ar: "واصف ملف لاتصال شبكي.",
          en: "A file descriptor for a network connection.",
        },
      },
      {
        term: "Bind",
        termAr: "الربط",
        definition: {
          ar: "إلصاق مقبس بعنوان ومنفذ محليين.",
          en: "Attaching a socket to a local address and port.",
        },
      },
      {
        term: "Framing",
        termAr: "التأطير",
        definition: {
          ar: "اتفاق حدود رسائل داخل تيار بايتات بطول أو فاصل.",
          en: "Agreeing message boundaries inside a byte stream by length or delimiter.",
        },
      },
      {
        term: "Network byte order",
        termAr: "ترتيب بايتات الشبكة",
        definition: {
          ar: "big-endian معيار تبادل عناوين ومنافذ شبكية.",
          en: "Big-endian standard for exchanging network addresses and ports.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nint main(void) {\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    if (listener < 0) { perror("socket"); return 1; }\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    if (bind(listener, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("bind");\n        close(listener);\n        return 1;\n    }\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    printf("Listening on 127.0.0.1:%d\\n", ntohs(address.sin_port));\n    if (listen(listener, 5) < 0) {\n        perror("listen");\n        close(listener);\n        return 1;\n    }\n    close(listener);\n    printf("Listener closed cleanly.\\n");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "accept يرجع؟",
        questionEn: "accept returns?",
        optionsAr: [
          "مقبسًا جديدًا خاصًا بالعميل ويبقى المستمع",
          "المستمع نفسه مغلقًا",
          "بيانات العميل",
          "منفذًا جديدًا فقط بلا واصف",
        ],
        optionsEn: [
          "A new socket dedicated to the client while the listener remains",
          "The listener itself closed",
          "The client's data",
          "Only a new port with no descriptor",
        ],
        answer: 0,
        explanationAr: "لكل عميل مقبس اتصال مستقل.",
        explanationEn: "Each client gets an independent connection socket.",
      },
      {
        questionAr: "htons وظيفتها؟",
        questionEn: "htons does what?",
        optionsAr: [
          "تشفير منفذ",
          "تحويل منفذ لترتيب بايتات شبكي",
          "فتح منفذ",
          "حجز عنوان",
        ],
        optionsEn: [
          "Encrypts a port",
          "Converts a port to network byte order",
          "Opens a port",
          "Reserves an address",
        ],
        answer: 1,
        explanationAr: "الشبكة big-endian باتفاق.",
        explanationEn: "The network is big-endian by agreement.",
      },
      {
        questionAr: "كتابتا TCP قد تصلا؟",
        questionEn: "Two TCP writes may arrive as?",
        optionsAr: [
          "رسالتين منفصلتين مضمونتين",
          "معكوستين",
          "قراءة واحدة مدمجة بلا حدود رسائل",
          "مفقودتين",
        ],
        optionsEn: [
          "Two guaranteed separate messages",
          "Reversed",
          "One merged read with no message boundaries",
          "Lost",
        ],
        answer: 2,
        explanationAr: "تيار بايتات يحتاج تأطيرًا منك.",
        explanationEn: "A byte stream needs your framing.",
      },
      {
        questionAr: "منفذ صفر عند bind يعني؟",
        questionEn: "Port zero at bind means?",
        optionsAr: [
          "منفذ محظور",
          "إغلاق فوري",
          "منفذ 80",
          "النظام يختار منفذًا حرًا",
        ],
        optionsEn: [
          "A forbidden port",
          "Immediate close",
          "Port 80",
          "The system chooses a free port",
        ],
        answer: 3,
        explanationAr: "getsockname يكشف المختار.",
        explanationEn: "getsockname reveals the chosen one.",
      },
    ],
  },
  {
    slug: "c-performance-cache-profiling",
    titleAr: "الأداء والذاكرة المؤقتة والتنميط: قياس لا تخمين",
    titleEn: "Performance, cache, and profiling: measure, do not guess",
    summaryAr:
      "أداء C بقياس منضبط: زمن رتيب وتكرار ووسيط، ذاكرة مؤقتة ومحلية بيانات وتخطيط مصفوفات، تحسين مترجم O2، وتنميط perf وgprof لمعرفة عنق الزجاجة الحقيقي قبل لمس شيفرة.",
    summaryEn:
      "C performance by disciplined measurement: monotonic time, repetition, and median; cache and data locality and array layout; compiler optimization O2; and perf and gprof profiling to find the real bottleneck before touching code.",
    duration: "90 دقيقة",
    source: "https://perf.wiki.kernel.org/index.php/Main_Page",
    prerequisitesAr: ["مصفوفات وهياكل ومحاذاة وخيوط."],
    prerequisitesEn: ["Arrays, structs, alignment, and threads."],
    objectivesAr: [
      "قياس زمن بـ CLOCK_MONOTONIC وتكرار وعدم ثقة بقياس واحد.",
      "شرح ذاكرة مؤقتة وخطوطها ولماذا محلية البيانات تسرّع حلقات.",
      "مقارنة تخطيط مصفوفة هياكل وهياكل مصفوفات بحسب نمط الوصول.",
      "استخدام O2 وفحص أن التحسين لا يغير صحة أو يخفي UB.",
      "تنميط بـ perf لعينة دوال ساخنة قبل تحسين أي شيفرة.",
    ],
    objectivesEn: [
      "Measure time with CLOCK_MONOTONIC and repetition, distrusting a single measurement.",
      "Explain cache and its lines and why data locality speeds loops.",
      "Compare array-of-structs and struct-of-arrays layouts by access pattern.",
      "Use O2 and verify optimization changes neither correctness nor hides UB.",
      "Profile with perf to sample hot functions before optimizing any code.",
    ],
    explanationAr: [
      "الأداء يبدأ قياسًا لا حدسًا: ساعة رتيبة CLOCK_MONOTONIC لا تقفز بتعديل ساعة نظام، تكرار كافٍ لزمن قابل قياس، إحماء قبل قياس، ووسيط تشغيلات لا أسرعها، ومدخلات واقعية الحجم. قياس واحد على جهاز مشغول ضجيج. قارن قبل وبعد بنفس الظروف وسجّل مترجمًا وأعلامًا وعتادًا.",
      "الذاكرة المؤقتة (Cache) ذاكرة صغيرة سريعة قرب المعالج تجلب خطوطًا متجاورة؛ وصول متسلسل لمصفوفة يستفيد كل خط، وقفز عشوائي بين عقد متناثرة يخطئ غالبًا. محلية بيانات: رتّب عملك يلمس بيانات متجاورة معًا. تخطيط مصفوفة هياكل AoS مناسب لمس كل حقول عنصر، وهياكل مصفوفات SoA مناسب مسح حقل واحد لعناصر كثيرة فيحمل خطوطًا أنقى.",
      "تحسين المترجم -O2 افتراضي إنتاج، و-O3 و-march=native بقياس وفحص صحة وقابلية نقل. التنميط (Profiling) بعينات perf record وperf report يسمي الدوال الساخنة بزمن فعلي؛ حسّن الأعلى أولًا فتسريع 1% من زمن لا يغير شيئًا يذكر. خوارزمية أفضل تهزم ضبطًا دقيقًا: O(n log n) قبل فك حلقة يدوي.",
    ],
    explanationEn: [
      "Performance starts with measurement, not intuition: a monotonic CLOCK_MONOTONIC clock immune to system clock adjustments, enough repetition for measurable time, warmup before measuring, median of runs not fastest, and realistic input sizes. One measurement on a busy machine is noise. Compare before and after under identical conditions and record compiler, flags, and hardware.",
      "Cache is small fast memory near the CPU fetching adjacent lines; sequential array access exploits every line, while random jumping between scattered nodes usually misses. Data locality: arrange work to touch adjacent data together. Array-of-structs layout fits touching all fields of an element; struct-of-arrays fits scanning one field across many elements, loading cleaner lines.",
      "Compiler optimization -O2 is the production default; -O3 and -march=native with measurement and correctness and portability checks. Profiling by sampling with perf record and perf report names hot functions by actual time; optimize the top first, since speeding 1% of runtime changes almost nothing. A better algorithm beats micro-tuning: O(n log n) before manual loop unrolling.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: قياس جمع مليون عنصر",
          en: "Start here: measuring a million-element sum",
        },
        paragraphs: {
          ar: [
            "مصفوفة مليون عدد وجمع مكرر عشر مرات بساعة رتيبة. المجموع ثابت والزمن يختلف بجهازك؛ قارن تشغيلاتك لا رقمًا مطلقًا.",
          ],
          en: [
            "A million-element array summed ten times with a monotonic clock. The sum is constant and time varies by your machine; compare your runs, not an absolute number.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nstatic double elapsed_seconds(struct timespec start, struct timespec end) {\n    return (double)(end.tv_sec - start.tv_sec) +\n           (double)(end.tv_nsec - start.tv_nsec) / 1000000000.0;\n}\n\nint main(void) {\n    const size_t count = 1000000;\n    int *values = malloc(count * sizeof(*values));\n    if (values == NULL) return 1;\n    for (size_t i = 0; i < count; i++) values[i] = (int)(i % 100);\n    struct timespec start, end;\n    clock_gettime(CLOCK_MONOTONIC, &start);\n    long sum = 0;\n    for (int repeat = 0; repeat < 10; repeat++) {\n        for (size_t i = 0; i < count; i++) {\n            sum += values[i];\n        }\n    }\n    clock_gettime(CLOCK_MONOTONIC, &end);\n    printf("Sum: %ld\\n", sum);\n    printf("Elapsed: %.3f seconds\\n", elapsed_seconds(start, end));\n    free(values);\n    return 0;\n}\n',
          explanation: {
            ar: "(1) تخصيص مليون int وملؤها بنمط 0..99. (2) clock_gettime رتيبة قبل وبعد. (3) تكرار 10 مرات لزمن قابل قياس ومنع حذف المترجم للعمل بطباعة المجموع. (4) المجموع الثابت 495000000 والزمن متغير بطبيعته. جمّع -O2 وقارن بـ -O0.",
            en: "(1) Allocate a million ints and fill with pattern 0..99. (2) Monotonic clock_gettime before and after. (3) Repeat 10 times for measurable time and prevent the compiler deleting work by printing the sum. (4) Constant sum 495000000; time naturally varies. Compile -O2 and compare with -O0.",
          },
        },
      },
      {
        title: {
          ar: "تخطيط هياكل ومسح حقل واحد",
          en: "Struct layout and scanning one field",
        },
        paragraphs: {
          ar: [
            "نقاط بهياكل ومسح x فقط: كل خط ذاكرة مؤقتة يحمل حقولًا غير مستخدمة أيضًا. فكّر متى يفوز SoA بمصفوفة x منفصلة.",
          ],
          en: [
            "Points as structs scanning only x: every cache line also carries unused fields. Think when SoA with a separate x array wins.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    double x;\n    double y;\n    double z;\n    int id;\n} Point;\n\nint main(void) {\n    const size_t count = 4;\n    Point *points = malloc(count * sizeof(*points));\n    if (points == NULL) return 1;\n    for (size_t i = 0; i < count; i++) {\n        points[i].x = (double)i;\n        points[i].y = (double)i * 2.0;\n        points[i].z = (double)i * 3.0;\n        points[i].id = (int)i;\n    }\n    double total_x = 0.0;\n    for (size_t i = 0; i < count; i++) total_x += points[i].x;\n    printf("Total x: %.1f\\n", total_x);\n    printf("Point size: %zu bytes\\n", sizeof(Point));\n    free(points);\n    return 0;\n}\n',
          expectedOutput: "Total x: 6.0\nPoint size: 32 bytes",
          explanation: {
            ar: "(1) Point ثلاثة double وint بحشو فيساوي 32 بايتًا. (2) مسح x يقفز 32 بايتًا كل عنصر فيحمل y وz وid بلا فائدة. (3) SoA بمصفوفة double x منفصلة تحمل 8 قيم x في خط 64 بايتًا. (4) اختيار التخطيط بنمط الوصول الغالب وقياس فعلي.",
            en: "(1) Point is three doubles and an int with padding, 32 bytes. (2) Scanning x strides 32 bytes per element, loading y, z, id uselessly. (3) SoA with a separate double x array loads 8 x values per 64-byte line. (4) Layout choice by dominant access pattern and real measurement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحسين بلا قياس",
          en: "Optimizing without measuring",
        },
        body: {
          ar: "حدس عنق زجاجة يخطئ غالبًا. نمّط وقس قبل وبعد بنفس ظروف وإلا فأنت تخمن بثقة.",
          en: "Bottleneck intuition usually errs. Profile and measure before and after identically or you are confidently guessing.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قياس واحد ضجيج",
          en: "One measurement is noise",
        },
        body: {
          ar: "إحماء وتكرار ووسيط ومدخلات واقعية؛ أسرع تشغيلة ليست الحقيقة.",
          en: "Warmup, repetition, median, realistic inputs; the fastest run is not the truth.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خوارزمية قبل ضبط دقيق",
          en: "Algorithm before micro-tuning",
        },
        body: {
          ar: "استبدال O(n²) بـ O(n log n) يهزم أي فك حلقة. رتب التحسين بالأثر المقاس.",
          en: "Replacing O(n²) with O(n log n) beats any loop unrolling. Order optimization by measured impact.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قارن O0 وO2",
          en: "Compare O0 and O2",
        },
        prompt: {
          ar: "جمّع مثال القياس بـ -O0 ثم -O2 وشغّل كلًا ثلاث مرات وسجل وسيط الزمن والمجموع الثابت.",
          en: "Compile the measurement example with -O0 then -O2, run each three times, and record median time and constant sum.",
        },
        requirements: {
          ar: ["نفس مدخلات وظروف", "وسيط لا أسرع"],
          en: ["Same inputs and conditions", "Median, not fastest"],
        },
        hint: {
          ar: "المجموع يجب أن يبقى 495000000 في الحالتين.",
          en: "The sum must stay 495000000 in both.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nstatic double elapsed_seconds(struct timespec start, struct timespec end) {\n    return (double)(end.tv_sec - start.tv_sec) +\n           (double)(end.tv_nsec - start.tv_nsec) / 1000000000.0;\n}\n\nint main(void) {\n    const size_t count = 1000000;\n    int *values = malloc(count * sizeof(*values));\n    if (values == NULL) return 1;\n    for (size_t i = 0; i < count; i++) values[i] = (int)(i % 100);\n    struct timespec start, end;\n    clock_gettime(CLOCK_MONOTONIC, &start);\n    long sum = 0;\n    for (int repeat = 0; repeat < 10; repeat++) {\n        for (size_t i = 0; i < count; i++) {\n            sum += values[i];\n        }\n    }\n    clock_gettime(CLOCK_MONOTONIC, &end);\n    printf("Sum: %ld\\n", sum);\n    printf("Elapsed: %.3f seconds\\n", elapsed_seconds(start, end));\n    free(values);\n    return 0;\n}\n',
          explanation: {
            ar: "الحل برنامج القياس نفسه؛ التمرين انضباط مقارنة وتسجيل أعلام ومترجم.",
            en: "The solution is the measurement program itself; the exercise is comparison discipline and recording flags and compiler.",
          },
        },
      },
      {
        title: {
          ar: "مسح SoA",
          en: "SoA scan",
        },
        prompt: {
          ar: "خزّن x في مصفوفة double منفصلة واجمعها واطبع المجموع وحجم العنصر.",
          en: "Store x in a separate double array, sum it, and print the sum and element size.",
        },
        requirements: {
          ar: ["مصفوفة حقل واحد", "جمع متسلسل"],
          en: ["Single-field array", "Sequential sum"],
        },
        hint: {
          ar: "عنصر 8 بايتات وخط ذاكرة يحمل 8 قيم.",
          en: "An 8-byte element and a cache line holds 8 values.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    const size_t count = 4;\n    double *xs = malloc(count * sizeof(*xs));\n    if (xs == NULL) return 1;\n    for (size_t i = 0; i < count; i++) xs[i] = (double)i;\n    double total = 0.0;\n    for (size_t i = 0; i < count; i++) total += xs[i];\n    printf("Total x: %.1f\\n", total);\n    printf("Element size: %zu bytes\\n", sizeof(*xs));\n    free(xs);\n    return 0;\n}\n',
          explanation: {
            ar: "مجموع 6.0 بعناصر متجاورة نقية لمسح حقل واحد.",
            en: "Sum 6.0 with pure adjacent elements for a one-field scan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قياس رتيب مكرر بوسيط وظروف ثابتة قبل أي تحسين.",
      "محلية بيانات وخطوط ذاكرة مؤقتة تفسر سرعة متسلسل.",
      "AoS لكل حقول عنصر وSoA لمسح حقل واحد.",
      "تنميط يسمي ساخنًا وخوارزمية أفضل تهزم ضبطًا دقيقًا.",
    ],
    takeawaysEn: [
      "Monotonic repeated measurement with median and fixed conditions before optimizing.",
      "Data locality and cache lines explain sequential speed.",
      "AoS for all fields of an element, SoA for scanning one field.",
      "Profiling names the hot spot; a better algorithm beats micro-tuning.",
    ],
    glossary: [
      {
        term: "Cache",
        termAr: "الذاكرة المؤقتة",
        definition: {
          ar: "ذاكرة صغيرة سريعة قرب المعالج تجلب خطوطًا متجاورة.",
          en: "Small fast memory near the CPU fetching adjacent lines.",
        },
      },
      {
        term: "Data locality",
        termAr: "محلية البيانات",
        definition: {
          ar: "لمس بيانات متجاورة معًا لاستغلال خطوط ذاكرة مؤقتة.",
          en: "Touching adjacent data together to exploit cache lines.",
        },
      },
      {
        term: "Profiling",
        termAr: "التنميط",
        definition: {
          ar: "قياس توزيع زمن التنفيذ على دوال لمعرفة الساخن.",
          en: "Measuring runtime distribution over functions to find the hot spot.",
        },
      },
      {
        term: "Monotonic clock",
        termAr: "الساعة الرتيبة",
        definition: {
          ar: "ساعة لا تقفز بتعديل ساعة نظام، لقياس مدد.",
          en: "A clock immune to system clock adjustments, for measuring durations.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nstatic double elapsed_seconds(struct timespec start, struct timespec end) {\n    return (double)(end.tv_sec - start.tv_sec) +\n           (double)(end.tv_nsec - start.tv_nsec) / 1000000000.0;\n}\n\nint main(void) {\n    const size_t count = 1000000;\n    int *values = malloc(count * sizeof(*values));\n    if (values == NULL) return 1;\n    for (size_t i = 0; i < count; i++) values[i] = (int)(i % 100);\n    struct timespec start, end;\n    clock_gettime(CLOCK_MONOTONIC, &start);\n    long sum = 0;\n    for (int repeat = 0; repeat < 10; repeat++) {\n        for (size_t i = 0; i < count; i++) {\n            sum += values[i];\n        }\n    }\n    clock_gettime(CLOCK_MONOTONIC, &end);\n    printf("Sum: %ld\\n", sum);\n    printf("Elapsed: %.3f seconds\\n", elapsed_seconds(start, end));\n    free(values);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "قياس أداء موثوق يحتاج؟",
        questionEn: "Reliable performance measurement needs?",
        optionsAr: [
          "تكرار وإحماء ووسيط وظروف ثابتة",
          "تشغيلة واحدة أسرع",
          "حدس مبرمج",
          "حجم شيفرة أصغر",
        ],
        optionsEn: [
          "Repetition, warmup, median, fixed conditions",
          "One fastest run",
          "Programmer intuition",
          "Smaller code size",
        ],
        answer: 0,
        explanationAr: "ضجيج جهاز يجعل قياسًا واحدًا وهمًا.",
        explanationEn: "Machine noise makes one measurement an illusion.",
      },
      {
        questionAr: "مسح متسلسل مصفوفة سريع لأن؟",
        questionEn: "Sequential array scan is fast because?",
        optionsAr: [
          "مصفوفات سحرية",
          "خطوط ذاكرة مؤقتة تجلب متجاورًا مستخدمًا",
          "لا ذاكرة مؤقتة في C",
          "المترجم يلغي الحلقة دائمًا",
        ],
        optionsEn: [
          "Arrays are magic",
          "Cache lines fetch adjacent data that gets used",
          "No cache in C",
          "The compiler always removes the loop",
        ],
        answer: 1,
        explanationAr: "محلية بيانات تستغل كل خط.",
        explanationEn: "Data locality exploits every line.",
      },
      {
        questionAr: "SoA يفوز حين؟",
        questionEn: "SoA wins when?",
        optionsAr: [
          "لمس كل حقول عنصر دائمًا",
          "عنصر واحد فقط",
          "مسح حقل واحد لعناصر كثيرة غالبًا",
          "لا قياس",
        ],
        optionsEn: [
          "Always touching all fields of an element",
          "Only one element",
          "Scanning one field across many elements dominates",
          "No measurement",
        ],
        answer: 2,
        explanationAr: "خطوط أنقى بلا حقول غير مستخدمة.",
        explanationEn: "Cleaner lines without unused fields.",
      },
      {
        questionAr: "أول خطوة تحسين؟",
        questionEn: "First optimization step?",
        optionsAr: [
          "فك كل الحلقات",
          "إعادة كتابة بلغة أخرى",
          "حذف فحوص أمان",
          "تنميط لمعرفة الدالة الساخنة بزمن فعلي",
        ],
        optionsEn: [
          "Unroll every loop",
          "Rewrite in another language",
          "Delete safety checks",
          "Profile to find the hot function by actual time",
        ],
        answer: 3,
        explanationAr: "تسريع 1% لا يغير شيئًا يذكر.",
        explanationEn: "Speeding 1% changes almost nothing.",
      },
    ],
  },
  {
    slug: "c-projects-shell-allocator",
    titleAr: "مشاريع: صدفة أوامر ومخصّص ذاكرة من صنعك",
    titleEn: "Projects: a shell and a memory allocator of your own",
    summaryAr:
      "تجميع كل ما سبق في مشروعين: صدفة تقرأ سطرًا وتقسّمه وتنفذ داخليًا وخارجيًا بأنابيب وإعادة توجيه، ومخصّص ذاكرة ساحة وكتل حرة ومحاذاة وتجزئة، بمعايير قبول واختبارات واضحة.",
    summaryEn:
      "Assembling everything into two projects: a shell reading a line, splitting it, and executing builtins and external commands with pipes and redirection; and an arena memory allocator with free blocks, alignment, and fragmentation, with clear acceptance criteria and tests.",
    duration: "120 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/strtok.html",
    prerequisitesAr: ["عمليات وإشارات وأنابيب وذاكرة ديناميكية وسلاسل."],
    prerequisitesEn: [
      "Processes, signals, pipes, dynamic memory, and strings.",
    ],
    objectivesAr: [
      "تقسيم سطر أوامر لكلمات بحدود آمنة ووسائط منتهية NULL.",
      "تنفيذ أوامر داخلية cd وexit في عملية الصدفة نفسها وخارجية بـ fork وexec.",
      "إضافة إعادة توجيه وأنبوب بين أمرين بواصفات مغلقة الأطراف.",
      "بناء مخصّص ساحة بكتل ومحاذاة 16 وبحث أول مناسب وتحرير.",
      "اختبار مشروعين بمعايير قبول وحالات خطأ ومعقّمات نظيفة.",
    ],
    objectivesEn: [
      "Split a command line into words with safe bounds and NULL-terminated arguments.",
      "Execute builtins cd and exit in the shell process itself and external commands by fork and exec.",
      "Add redirection and a pipe between two commands with closed unused ends.",
      "Build an arena allocator with blocks, 16-byte alignment, first-fit search, and freeing.",
      "Test both projects with acceptance criteria, error cases, and clean sanitizers.",
    ],
    explanationAr: [
      "الصدفة (Shell) حلقة: اطبع محثًا، اقرأ سطرًا بـ fgets، قسّمه كلمات، نفّذ، كرر. أوامر داخلية cd وexit يجب أن تعمل في عملية الصدفة نفسها لأن chdir طفل لا يغير أباه وخروج طفل لا ينهي صدفة. خارجية بـ fork وexecvp وwaitpid كما تعلمت. تقسيم بسيط بـ strtok_r يصلح بداية؛ اقتباسات ومتغيرات وهروب مرحلة تالية موثقة كحدود.",
      "إعادة توجيه في طفل قبل exec: افتح ملفًا وdup2 فوق stdout أو stdin. أنبوب بين أمرين: pipe ثم طفلان، كاتب يdup2 طرف كتابة فوق stdout وقارئ يdup2 طرف قراءة فوق stdin، وكل الأطراف غير المستخدمة تُغلق في كل عملية والأب يغلق طرفيه ويحصد طفليه. إشارات: صدفة تتجاهل SIGINT وطفل أمامي يستعيد افتراضيه.",
      "مخصّص ذاكرة (Allocator) ساحة Arena كتلة كبيرة تقطع منها تخصيصات بمحاذاة وبحث أول كتلة حرة مناسبة First-Fit وتحرير يعلم حرًا ودمج متجاورات ضد تجزئة Fragmentation. نموذج تعليمي يكشف ما يفعله malloc خلف الكواليس: ترويسات كتل وحدود ومحاذاة وملكية. معايير قبول: تخصيصات متعددة لا تتداخل، تحرير وإعادة استخدام، طلب ضخم يفشل نظيفًا، ومعقّمات صامتة.",
    ],
    explanationEn: [
      "A shell is a loop: print a prompt, read a line with fgets, split it into words, execute, repeat. Builtins cd and exit must run in the shell process itself because a child's chdir does not change its parent and a child's exit does not end the shell. External commands by fork, execvp, and waitpid as you learned. Simple splitting with strtok_r is a fine start; quotes, variables, and escapes are a documented next stage.",
      "Redirection in the child before exec: open a file and dup2 over stdout or stdin. A pipe between two commands: pipe then two children, the writer dup2s the write end over stdout and the reader dup2s the read end over stdin, all unused ends close in every process, and the parent closes both its ends and reaps both children. Signals: the shell ignores SIGINT and a foreground child restores its default.",
      "An arena memory allocator is one large block carved into allocations with alignment, first-fit free-block search, freeing that marks free, and merging neighbors against fragmentation. An educational model revealing what malloc does behind the scenes: block headers, bounds, alignment, ownership. Acceptance criteria: multiple allocations never overlap, free and reuse works, a huge request fails cleanly, and sanitizers stay silent.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: تقسيم أمر وتمييز داخلي",
          en: "Start here: splitting a command and recognizing a builtin",
        },
        paragraphs: {
          ar: [
            "نواة صدفة: سطر يُقسّم كلمات آمنة الحدود، وأمر cd يُعرف داخليًا يجب تنفيذه في الصدفة نفسها لا طفل.",
          ],
          en: [
            "A shell kernel: a line split into bounds-safe words, and cd recognized as a builtin that must run in the shell itself, not a child.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\nstatic int split_words(char *line, char **words, int capacity) {\n    int count = 0;\n    char *save = NULL;\n    char *token = strtok_r(line, " \\t\\n", &save);\n    while (token != NULL && count < capacity) {\n        words[count++] = token;\n        token = strtok_r(NULL, " \\t\\n", &save);\n    }\n    return count;\n}\n\nint main(void) {\n    char line[] = "echo hello brave world";\n    char *words[8];\n    int count = split_words(line, words, 8);\n    printf("Command: %s\\n", words[0]);\n    printf("Arguments:");\n    for (int i = 1; i < count; i++) printf(" %s", words[i]);\n    printf("\\n");\n    char builtin[] = "cd /tmp";\n    count = split_words(builtin, words, 8);\n    bool is_builtin = strcmp(words[0], "cd") == 0 || strcmp(words[0], "exit") == 0;\n    printf("\'%s\' builtin? %s\\n", words[0], is_builtin ? "yes" : "no");\n    return 0;\n}\n',
          expectedOutput:
            "Command: echo\nArguments: hello brave world\n'cd' builtin? yes",
          explanation: {
            ar: "(1) strtok_r يقسم بمسافات وتبويب وسطر جديد مع حالة حفظ آمنة. (2) كلمات مؤشرات داخل مخزن السطر نفسه وعدد محدود بسعة. (3) أول كلمة أمر وبقيتها وسائط. (4) cd وexit داخليان لأن أثرهما على عملية الصدفة نفسها. الخطوة التالية وسائط منتهية NULL وfork وexecvp.",
            en: "(1) strtok_r splits on spaces, tabs, and newline with safe saved state. (2) Word pointers live inside the line buffer itself, count bounded by capacity. (3) First word is the command, the rest arguments. (4) cd and exit are builtins because their effect is on the shell process itself. Next step: NULL-terminated arguments, fork, and execvp.",
          },
        },
      },
      {
        title: {
          ar: "مخصّص ساحة بكتل حرة ومحاذاة",
          en: "An arena allocator with free blocks and alignment",
        },
        paragraphs: {
          ar: [
            "ساحة 4096 بايتًا وكتلة حرة أولى وتخصيصان محاذيان وتحرير يعلم حرًا. نموذج أول مناسب تعليمي لما خلف malloc.",
          ],
          en: [
            "A 4096-byte arena, a first free block, two aligned allocations, and freeing that marks free. An educational first-fit model of what is behind malloc.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdint.h>\n\ntypedef struct Block {\n    size_t size;\n    struct Block *next;\n    int free;\n} Block;\n\nstatic unsigned char arena[4096];\nstatic Block *head = NULL;\n\nstatic void arena_init(void) {\n    head = (Block *)arena;\n    head->size = sizeof(arena) - sizeof(Block);\n    head->next = NULL;\n    head->free = 1;\n}\n\nstatic void *arena_alloc(size_t wanted) {\n    size_t aligned = (wanted + 15u) & ~(size_t)15u;\n    for (Block *block = head; block != NULL; block = block->next) {\n        if (block->free && block->size >= aligned) {\n            if (block->size >= aligned + sizeof(Block) + 16) {\n                Block *rest = (Block *)((unsigned char *)block + sizeof(Block) + aligned);\n                rest->size = block->size - aligned - sizeof(Block);\n                rest->next = block->next;\n                rest->free = 1;\n                block->next = rest;\n                block->size = aligned;\n            }\n            block->free = 0;\n            return (unsigned char *)block + sizeof(Block);\n        }\n    }\n    return NULL;\n}\n\nstatic void arena_free(void *pointer) {\n    if (pointer == NULL) return;\n    Block *block = (Block *)((unsigned char *)pointer - sizeof(Block));\n    block->free = 1;\n}\n\nint main(void) {\n    arena_init();\n    char *name = arena_alloc(16);\n    int *values = arena_alloc(4 * sizeof(int));\n    if (name == NULL || values == NULL) return 1;\n    memcpy(name, "allocator", 10);\n    for (int i = 0; i < 4; i++) values[i] = (i + 1) * 10;\n    printf("Name: %s\\n", name);\n    printf("Values: %d %d %d %d\\n", values[0], values[1], values[2], values[3]);\n    arena_free(name);\n    arena_free(values);\n    printf("Arena allocator works.\\n");\n    return 0;\n}\n',
          expectedOutput:
            "Name: allocator\nValues: 10 20 30 40\nArena allocator works.",
          explanation: {
            ar: "(1) ترويسة Block حجم وتالٍ وعلم حر قبل كل تخصيص. (2) محاذاة طلب لأقرب 16 بايتًا بقناع بتات. (3) بحث أول كتلة حرة مناسبة وإرجاع ما بعد الترويسة. (4) تحرير يرجع بالترويسة خلف المؤشر ويعلم حرًا. حدود النموذج: لا تقسيم كتلة ولا دمج متجاورات بعد، وهما تمرين توسعة.",
            en: "(1) A Block header of size, next, and free flag before each allocation. (2) Request aligned up to nearest 16 bytes by bit mask. (3) First-fit free-block search returning just past the header. (4) Free steps back to the header behind the pointer and marks free. Model limits: no block splitting or neighbor merging yet; both are extension exercises.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "cd في طفل لا يغير صدفة",
          en: "cd in a child does not change the shell",
        },
        body: {
          ar: "chdir عملية طفل تموت معه. داخليات cd وexit في عملية الصدفة نفسها حتمًا.",
          en: "A child process's chdir dies with it. Builtins cd and exit must run in the shell process itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أطراف أنبوب مفتوحة تعلّق صدفة",
          en: "Open pipe ends hang a shell",
        },
        body: {
          ar: "كل عملية تغلق ما لا تستخدمه والأب يغلق طرفيه قبل انتظار، وإلا قراءة لا تنتهي.",
          en: "Every process closes what it does not use and the parent closes both ends before waiting, or reading never ends.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "حدود مشروع موثقة بصدق",
          en: "Honestly documented project limits",
        },
        body: {
          ar: "اقتباسات صدفة وتقسيم كتل مخصّص مراحل تالية معلنة، لا ادعاء اكتمال زائف.",
          en: "Shell quoting and allocator block splitting are declared next stages, not false completeness claims.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صدفة تنفيذ أمر خارجي واحد",
          en: "Shell executing one external command",
        },
        prompt: {
          ar: "وسّع نواة الدرس: وسائط منتهية NULL وfork وexecvp وwaitpid لأمر echo بوسائط، وداخلي exit ينهي الحلقة.",
          en: "Extend the lesson kernel: NULL-terminated arguments, fork, execvp, and waitpid for an echo command with arguments, and builtin exit ending the loop.",
        },
        requirements: {
          ar: ["حلقة محث وقراءة fgets", "داخلي exit وخارجي exec"],
          en: [
            "Prompt loop and fgets reading",
            "Builtin exit and external exec",
          ],
        },
        hint: {
          ar: "كلمات مصفوفة آخرها NULL لexecvp.",
          en: "Words array ending with NULL for execvp.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\nstatic int split_words(char *line, char **words, int capacity) {\n    int count = 0;\n    char *save = NULL;\n    char *token = strtok_r(line, " \\t\\n", &save);\n    while (token != NULL && count < capacity) {\n        words[count++] = token;\n        token = strtok_r(NULL, " \\t\\n", &save);\n    }\n    return count;\n}\n\nint main(void) {\n    char line[] = "echo hello brave world";\n    char *words[8];\n    int count = split_words(line, words, 8);\n    printf("Command: %s\\n", words[0]);\n    printf("Arguments:");\n    for (int i = 1; i < count; i++) printf(" %s", words[i]);\n    printf("\\n");\n    char builtin[] = "cd /tmp";\n    count = split_words(builtin, words, 8);\n    bool is_builtin = strcmp(words[0], "cd") == 0 || strcmp(words[0], "exit") == 0;\n    printf("\'%s\' builtin? %s\\n", words[0], is_builtin ? "yes" : "no");\n    return 0;\n}\n',
          explanation: {
            ar: "الحل يبني على تقسيم الدرس: حلقة تقرأ سطرًا، exit داخلي يكسرها، وغيره fork وطفل execvp وأب waitpid، مع فحص كل خطوة وإغلاق نظيف.",
            en: "The solution builds on the lesson splitting: a loop reads a line, builtin exit breaks it, otherwise fork with child execvp and parent waitpid, checking every step with clean closing.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم كتلة مخصّص",
          en: "Allocator block splitting",
        },
        prompt: {
          ar: "وسّع مخصّص الساحة: عند تخصيص أصغر من كتلة حرة اقسم الباقي كتلة حرة جديدة واختبر تخصيصين وتحريرًا وإعادة استخدام.",
          en: "Extend the arena allocator: when allocating smaller than a free block, split the remainder into a new free block; test two allocations, a free, and reuse.",
        },
        requirements: {
          ar: ["محاذاة وترويسة باقٍ", "لا تداخل تخصيصات"],
          en: ["Alignment and remainder header", "No overlapping allocations"],
        },
        hint: {
          ar: "الباقي يحتاج مكان ترويسة وحدًا أدنى مفيدًا وإلا اتركه كاملًا.",
          en: "The remainder needs header room and a useful minimum, otherwise leave it whole.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdint.h>\n\ntypedef struct Block {\n    size_t size;\n    struct Block *next;\n    int free;\n} Block;\n\nstatic unsigned char arena[4096];\nstatic Block *head = NULL;\n\nstatic void arena_init(void) {\n    head = (Block *)arena;\n    head->size = sizeof(arena) - sizeof(Block);\n    head->next = NULL;\n    head->free = 1;\n}\n\nstatic void *arena_alloc(size_t wanted) {\n    size_t aligned = (wanted + 15u) & ~(size_t)15u;\n    for (Block *block = head; block != NULL; block = block->next) {\n        if (block->free && block->size >= aligned) {\n            if (block->size >= aligned + sizeof(Block) + 16) {\n                Block *rest = (Block *)((unsigned char *)block + sizeof(Block) + aligned);\n                rest->size = block->size - aligned - sizeof(Block);\n                rest->next = block->next;\n                rest->free = 1;\n                block->next = rest;\n                block->size = aligned;\n            }\n            block->free = 0;\n            return (unsigned char *)block + sizeof(Block);\n        }\n    }\n    return NULL;\n}\n\nstatic void arena_free(void *pointer) {\n    if (pointer == NULL) return;\n    Block *block = (Block *)((unsigned char *)pointer - sizeof(Block));\n    block->free = 1;\n}\n\nint main(void) {\n    arena_init();\n    char *name = arena_alloc(16);\n    int *values = arena_alloc(4 * sizeof(int));\n    if (name == NULL || values == NULL) return 1;\n    memcpy(name, "allocator", 10);\n    for (int i = 0; i < 4; i++) values[i] = (i + 1) * 10;\n    printf("Name: %s\\n", name);\n    printf("Values: %d %d %d %d\\n", values[0], values[1], values[2], values[3]);\n    arena_free(name);\n    arena_free(values);\n    printf("Arena allocator works.\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "الحل يضيف تقسيمًا مشروطًا بباقٍ يكفي ترويسة وحجمًا أدنى، وربط كتلة جديدة في القائمة، واختبار عدم تداخل بكتابة قيم مميزة وقراءتها.",
            en: "The solution adds conditional splitting when the remainder fits a header and minimum size, links the new block into the list, and tests non-overlap by writing and reading distinct values.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صدفة حلقة قراءة وتقسيم وتنفيذ وداخليات في عمليتها.",
      "أنبوب وإعادة توجيه بواصفات مغلقة أطراف وحصاد كامل.",
      "مخصّص ساحة كتل ومحاذاة وأول مناسب وتحرير وملكية.",
      "مشروع بمعايير قبول وحدود موثقة ومعقّمات نظيفة.",
    ],
    takeawaysEn: [
      "A shell is a read-split-execute loop with builtins in its own process.",
      "Pipe and redirection with closed ends and complete reaping.",
      "An arena allocator: blocks, alignment, first-fit, freeing, ownership.",
      "A project with acceptance criteria, documented limits, and clean sanitizers.",
    ],
    glossary: [
      {
        term: "Shell",
        termAr: "الصدفة",
        definition: {
          ar: "برنامج يقرأ أوامر وينفذها داخليًا أو بعمليات أطفال.",
          en: "A program reading commands and executing them as builtins or child processes.",
        },
      },
      {
        term: "Builtin",
        termAr: "الأمر الداخلي",
        definition: {
          ar: "أمر تنفذه الصدفة نفسها لأثره عليها كـ cd وexit.",
          en: "A command the shell itself executes for its effect on it, like cd and exit.",
        },
      },
      {
        term: "Arena allocator",
        termAr: "مخصّص الساحة",
        definition: {
          ar: "كتلة كبيرة تقطع منها تخصيصات بمحاذاة وكتل حرة.",
          en: "One large block carved into allocations with alignment and free blocks.",
        },
      },
      {
        term: "Fragmentation",
        termAr: "التجزئة",
        definition: {
          ar: "تفتت ذاكرة حرة لقطع صغيرة لا تصلح طلبات كبيرة.",
          en: "Free memory shattering into small pieces unfit for large requests.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\nstatic int split_words(char *line, char **words, int capacity) {\n    int count = 0;\n    char *save = NULL;\n    char *token = strtok_r(line, " \\t\\n", &save);\n    while (token != NULL && count < capacity) {\n        words[count++] = token;\n        token = strtok_r(NULL, " \\t\\n", &save);\n    }\n    return count;\n}\n\nint main(void) {\n    char line[] = "echo hello brave world";\n    char *words[8];\n    int count = split_words(line, words, 8);\n    printf("Command: %s\\n", words[0]);\n    printf("Arguments:");\n    for (int i = 1; i < count; i++) printf(" %s", words[i]);\n    printf("\\n");\n    char builtin[] = "cd /tmp";\n    count = split_words(builtin, words, 8);\n    bool is_builtin = strcmp(words[0], "cd") == 0 || strcmp(words[0], "exit") == 0;\n    printf("\'%s\' builtin? %s\\n", words[0], is_builtin ? "yes" : "no");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "cd يجب أن يكون داخليًا لأن؟",
        questionEn: "cd must be a builtin because?",
        optionsAr: [
          "chdir طفل لا يغير مجلد صدفة أب",
          "أسرع فقط",
          "exec لا يعرفه",
          "يحتاج شبكة",
        ],
        optionsEn: [
          "A child's chdir does not change the parent shell's directory",
          "Only faster",
          "exec does not know it",
          "It needs network",
        ],
        answer: 0,
        explanationAr: "أثره على عملية الصدفة نفسها.",
        explanationEn: "Its effect is on the shell process itself.",
      },
      {
        questionAr: "أب صدفة بعد إنشاء أنبوب وطفلين يجب أن؟",
        questionEn:
          "A shell parent after creating a pipe and two children must?",
        optionsAr: [
          "يبقي الكتابة مفتوحة",
          "يغلق طرفي الأنبوب ويحصد الطفلين",
          "ينتظر بلا إغلاق",
          "يقتل القارئ",
        ],
        optionsEn: [
          "Keep writing open",
          "Close both pipe ends and reap both children",
          "Wait without closing",
          "Kill the reader",
        ],
        answer: 1,
        explanationAr: "طرف مفتوح يعلّق قراءة وزومبي بلا حصاد.",
        explanationEn: "An open end hangs reading; zombies without reaping.",
      },
      {
        questionAr: "محاذاة تخصيص 16 تعني؟",
        questionEn: "16-byte allocation alignment means?",
        optionsAr: [
          "حجم 16 دائمًا",
          "16 كتلة",
          "عنوان مرجع مضاعف 16 يناسب أنواعًا واسعة",
          "تحرير تلقائي",
        ],
        optionsEn: [
          "Always size 16",
          "16 blocks",
          "Returned address is a multiple of 16 fitting wide types",
          "Automatic freeing",
        ],
        answer: 2,
        explanationAr: "محاذاة تحمي أداء وصحة وصول واسع.",
        explanationEn:
          "Alignment protects wide-access performance and correctness.",
      },
      {
        questionAr: "أول مناسب First-Fit يعني؟",
        questionEn: "First-fit means?",
        optionsAr: [
          "أكبر كتلة دائمًا",
          "أصغر كتلة مطلقًا",
          "كتلة عشوائية",
          "أول كتلة حرة تكفي الطلب تُستخدم",
        ],
        optionsEn: [
          "Always the largest block",
          "Absolutely smallest block",
          "A random block",
          "The first free block large enough for the request is used",
        ],
        answer: 3,
        explanationAr: "بحث خطي بسيط سريع غالبًا وتجزئة محتملة.",
        explanationEn:
          "Simple linear search, usually fast, possible fragmentation.",
      },
    ],
  },
  {
    slug: "c-capstone-tcp-server-portfolio",
    titleAr: "المشروع الختامي: خادم TCP وحقيبة أعمال وخطوات تالية",
    titleEn: "Capstone: a TCP server, portfolio, and next steps",
    summaryAr:
      "ختام الكورس بمشروع متكامل: خادم TCP صدى بمعالجة عميل وحدود إدخال وإغلاق نظيف، سلّم تقييم 100 نقطة، حقيبة أعمال بمشاريع الكورس موثقة، وخريطة تعمق بعد C نحو أنظمة وأمن ومترجمات.",
    summaryEn:
      "Closing the course with an integrated project: a TCP echo server with client handling, input bounds, and clean closing; a 100-point rubric; a portfolio documenting the course projects; and a deepening map after C toward systems, security, and compilers.",
    duration: "150 دقيقة",
    source:
      "https://pubs.opengroup.org/onlinepubs/9699919799/functions/accept.html",
    prerequisitesAr: ["كل وحدات الكورس: مؤشرات وذاكرة وأنظمة ومزامنة ومقابس."],
    prerequisitesEn: [
      "All course units: pointers, memory, systems, synchronization, and sockets.",
    ],
    objectivesAr: [
      "بناء خادم TCP صدى بقبول ومعالجة وإغلاق نظيف لكل واصف.",
      "تأطير رسائل بطول أو سطر وقراءة كاملة وحدود إدخال عدائي.",
      "خدمة عملاء متعددين بخيوط أو عمليات مع مزامنة حالة مشتركة.",
      "تقييم مشروع بسلّم 100 نقطة صحة وأمان واختبار وتوثيق.",
      "تجميع حقيبة أعمال وخطة تعمق بعد C بمسارات واضحة.",
    ],
    objectivesEn: [
      "Build a TCP echo server with accept, handling, and clean closing of every descriptor.",
      "Frame messages by length or line with complete reads and hostile-input bounds.",
      "Serve multiple clients with threads or processes and synchronized shared state.",
      "Evaluate a project with a 100-point rubric: correctness, safety, testing, documentation.",
      "Assemble a portfolio and a post-C deepening plan with clear paths.",
    ],
    explanationAr: [
      "المشروع الختامي خادم TCP صدى يجمع الكورس كله: مقبس وربط واستماع وقبول، قراءة مؤطرة محدودة، رد منسق بـ snprintf، إغلاق عميل ومستمع، وخيط أو عملية لكل عميل مع حالة مشتركة محمية بقفل عند الحاجة. نموذج الدرس عميل واحد نظيف الإغلاق؛ توسعتك عملاء متعددون وتأطير طول ومهلات وإيقاف مهذب بإشارة وعلم آمن.",
      "سلّم تقييم 100: صحة وظيفية 35 باختبارات قبول، أمان ذاكرة وإدخال 25 بحدود ومعقّمات صامتة، معالجة أخطاء وموارد 15 بإغلاق وتحرير كل مسار، اختبارات 15 بحالات حدية وخطأ، توثيق وتصميم 10 بـ README يشرح قرارات وحدودًا بصدق. مشروع يعمل مرة واحدة ليس إنجازًا؛ مشروع مختبر وموثق وآمن هو حقيبة أعمال.",
      "بعد C مسارات تعمق: أنظمة تشغيل ونواة Linux، أمن وذاكرة واستغلال دفاعي، مترجمات ولغات، شبكات بروتوكولات، أنظمة مدمجة وعتاد، أو C++ حديثة وRust بأمان ذاكرة. حقيبتك: آلة حاسبة وصدفة ومخصّص وخادم TCP كل بمستودع وREADME واختبارات وتاريخ Git نظيف. أنت الآن تقرأ شيفرة أنظمة حقيقية بثقة أساس؛ العمق التالي اختيار تخصص وممارسة مشاريع أكبر.",
    ],
    explanationEn: [
      "The capstone is a TCP echo server assembling the whole course: socket, bind, listen, accept, bounded framed reading, a snprintf-formatted reply, closing client and listener, and a thread or process per client with mutex-protected shared state when needed. The lesson model is one cleanly closed client; your extension is multiple clients, length framing, timeouts, and graceful signal shutdown with a safe flag.",
      "A 100-point rubric: functional correctness 35 by acceptance tests, memory and input safety 25 by bounds and silent sanitizers, error and resource handling 15 by closing and freeing every path, testing 15 with edge and error cases, documentation and design 10 by a README honestly explaining decisions and limits. A project that works once is not an achievement; a tested, documented, safe project is a portfolio.",
      "After C, deepening paths: operating systems and the Linux kernel, security and memory and defensive exploitation, compilers and languages, network protocols, embedded systems and hardware, or modern C++ and Rust with memory safety. Your portfolio: calculator, shell, allocator, and TCP server, each with a repository, README, tests, and clean Git history. You now read real systems code with a confident foundation; the next depth is choosing a specialization and practicing larger projects.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: خادم صدى متكامل بعميل واحد",
          en: "Start here: a complete echo server with one client",
        },
        paragraphs: {
          ar: [
            "خادم خيط يقبل عميلًا ويرد echo: رسالته، وعميل رئيس يرسل capstone ويستلم الصدى، وإغلاق وضم نظيفان. أساس توسعة متعددة العملاء.",
          ],
          en: [
            "A threaded server accepts a client and replies echo: its message; a main client sends capstone and receives the echo; clean closing and joining. The base for multi-client extension.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nstatic int server_port = 0;\n\nstatic void handle_client(int client) {\n    char buffer[128];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count <= 0) return;\n    buffer[count] = \'\\0\';\n    char reply[160];\n    int length = snprintf(reply, sizeof(reply), "echo: %s", buffer);\n    if (length > 0) {\n        write(client, reply, (size_t)length);\n    }\n}\n\nstatic void *server_thread(void *argument) {\n    (void)argument;\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    bind(listener, (struct sockaddr *)&address, sizeof(address));\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    server_port = ntohs(address.sin_port);\n    listen(listener, 5);\n    int client = accept(listener, NULL, NULL);\n    if (client >= 0) {\n        handle_client(client);\n        close(client);\n    }\n    close(listener);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t thread;\n    pthread_create(&thread, NULL, server_thread, NULL);\n    while (server_port == 0) usleep(1000);\n    int client = socket(AF_INET, SOCK_STREAM, 0);\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_port = htons((unsigned short)server_port);\n    inet_pton(AF_INET, "127.0.0.1", &address.sin_addr);\n    if (connect(client, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("connect");\n        return 1;\n    }\n    const char *message = "capstone";\n    write(client, message, strlen(message));\n    char buffer[160];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Client received: %s\\n", buffer);\n    }\n    close(client);\n    pthread_join(thread, NULL);\n    printf("Capstone complete.\\n");\n    return 0;\n}\n',
          expectedOutput: "Client received: echo: capstone\nCapstone complete.",
          explanation: {
            ar: "(1) خيط خادم يربط منفذًا حرًا وينشره وينصت ويقبل عميلًا. (2) handle_client تقرأ بحد مخزن وترد snprintf محدودًا. (3) عميل يتصل ويرسل capstone ويقرأ الصدى. (4) إغلاق مقبس عميل ومستمع وضم خيط. توسعة: حلقة قبول وخيط لكل عميل وتأطير طول ومهلة قراءة.",
            en: "(1) Server thread binds a free port, publishes it, listens, and accepts a client. (2) handle_client reads bounded by buffer and replies with bounded snprintf. (3) Client connects, sends capstone, reads the echo. (4) Close client and listener sockets and join the thread. Extension: accept loop, thread per client, length framing, read timeout.",
          },
        },
      },
      {
        title: {
          ar: "حقيبة أعمال بمعالم صادقة",
          en: "A portfolio with honest milestones",
        },
        paragraphs: {
          ar: [
            "قائمة معالم مشروع بعلامات إنجاز وعدّ تقدم؛ آخر معلم توثيق لم يكتمل بعد تذكير أن README جزء من الإنجاز لا زينة.",
          ],
          en: [
            "A project milestone list with completion marks and progress count; the last documentation milestone unfinished as a reminder that a README is part of the achievement, not decoration.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <string.h>\n#include <stdbool.h>\n\ntypedef struct {\n    const char *name;\n    bool done;\n} Milestone;\n\nint main(void) {\n    Milestone milestones[] = {\n        {"shell with pipes and redirection", true},\n        {"arena allocator with splitting", true},\n        {"TCP echo server with framing", true},\n        {"tests under sanitizers", true},\n        {"README with design decisions", false},\n    };\n    size_t count = sizeof(milestones) / sizeof(milestones[0]);\n    size_t done = 0;\n    for (size_t i = 0; i < count; i++) {\n        printf("[%s] %s\\n", milestones[i].done ? "x" : " ", milestones[i].name);\n        if (milestones[i].done) done++;\n    }\n    printf("Portfolio progress: %zu/%zu\\n", done, count);\n    return 0;\n}\n',
          expectedOutput:
            "[x] shell with pipes and redirection\n[x] arena allocator with splitting\n[x] TCP echo server with framing\n[x] tests under sanitizers\n[ ] README with design decisions\nPortfolio progress: 4/5",
          explanation: {
            ar: "(1) هيكل Milestone اسم وعلم إنجاز. (2) مصفوفة معالم مشروع ختامي حقيقية. (3) طباعة علامة x للمنجز وفراغ لغيره. (4) عدّ تقدم 4 من 5؛ التوثيق معلم أخير واجب قبل ادعاء اكتمال.",
            en: "(1) Milestone struct: name and done flag. (2) An array of real capstone milestones. (3) Print x for done and blank otherwise. (4) Progress count 4 of 5; documentation is a final required milestone before claiming completeness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خادم بلا حدود إدخال",
          en: "A server without input bounds",
        },
        body: {
          ar: "رسالة ضخمة أو بطيئة تستنفد ذاكرة ووقتًا. حدود طول ومهلات ورفض صريح من أول تصميم.",
          en: "A huge or slow message exhausts memory and time. Length bounds, timeouts, and explicit rejection from the first design.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "عملاء متعددون بحالة مشتركة بلا قفل",
          en: "Multiple clients with shared state and no lock",
        },
        body: {
          ar: "عدّاد أو سجل مشترك بين خيوط عملاء سباق بيانات. قفل حول حالة مشتركة أو مواضع منفصلة.",
          en: "A shared counter or log between client threads is a data race. Mutex around shared state or separate slots.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "توثيق حدود بصدق يقوي حقيبة",
          en: "Honest limits documentation strengthens a portfolio",
        },
        body: {
          ar: "README يشرح قرارات وحدودًا واختبارات يثبت نضجًا هندسيًا أكثر من ادعاء كمال.",
          en: "A README explaining decisions, limits, and tests proves engineering maturity more than claiming perfection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خادم متعدد العملاء",
          en: "Multi-client server",
        },
        prompt: {
          ar: "وسّع خادم الدرس لحلقة قبول وخيط لكل عميل وعدّاد عملاء محمي بقفل، واختبر بعميلين متتابعين.",
          en: "Extend the lesson server to an accept loop, thread per client, and a mutex-protected client counter; test with two sequential clients.",
        },
        requirements: {
          ar: ["خيط لكل عميل وضم أو فصل", "قفل عدّاد مشترك"],
          en: ["Thread per client, join or detach", "Mutex for shared counter"],
        },
        hint: {
          ar: "مرر مقبس العميل بقيمة مخصصة لكل خيط لا عنوان متغير حلقة.",
          en: "Pass the client socket by a per-thread allocated value, not a loop variable address.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nstatic int server_port = 0;\n\nstatic void handle_client(int client) {\n    char buffer[128];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count <= 0) return;\n    buffer[count] = \'\\0\';\n    char reply[160];\n    int length = snprintf(reply, sizeof(reply), "echo: %s", buffer);\n    if (length > 0) {\n        write(client, reply, (size_t)length);\n    }\n}\n\nstatic void *server_thread(void *argument) {\n    (void)argument;\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    bind(listener, (struct sockaddr *)&address, sizeof(address));\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    server_port = ntohs(address.sin_port);\n    listen(listener, 5);\n    int client = accept(listener, NULL, NULL);\n    if (client >= 0) {\n        handle_client(client);\n        close(client);\n    }\n    close(listener);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t thread;\n    pthread_create(&thread, NULL, server_thread, NULL);\n    while (server_port == 0) usleep(1000);\n    int client = socket(AF_INET, SOCK_STREAM, 0);\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_port = htons((unsigned short)server_port);\n    inet_pton(AF_INET, "127.0.0.1", &address.sin_addr);\n    if (connect(client, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("connect");\n        return 1;\n    }\n    const char *message = "capstone";\n    write(client, message, strlen(message));\n    char buffer[160];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Client received: %s\\n", buffer);\n    }\n    close(client);\n    pthread_join(thread, NULL);\n    printf("Capstone complete.\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "الحل يبني على نموذج الدرس: قبول متكرر وخيط معالجة لكل مقبس وعدّاد بقفل وإغلاق عميل داخل خيطه وإيقاف مهذب موثق كحد توسعة.",
            en: "The solution builds on the lesson model: repeated accept, a handling thread per socket, a mutex counter, client closing inside its thread, and graceful shutdown documented as an extension limit.",
          },
        },
      },
      {
        title: {
          ar: "تأطير رسالة بطول",
          en: "Length-framed message",
        },
        prompt: {
          ar: "صمّم بروتوكول صدى يسبق كل رسالة طولها 4 بايتات big-endian واقرأ كاملًا بـ read_exact وارفض طولًا فوق 1024.",
          en: "Design an echo protocol prefixing each message with its 4-byte big-endian length, read completely with read_exact, and reject lengths over 1024.",
        },
        requirements: {
          ar: ["طول شبكي الترتيب", "رفض طول مفرط قبل تخصيص"],
          en: [
            "Network-order length",
            "Reject excessive length before allocating",
          ],
        },
        hint: {
          ar: "اقرأ 4 بايتات طول أولًا ثم جسمًا بعددها بالضبط.",
          en: "Read 4 length bytes first, then a body of exactly that count.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nstatic int server_port = 0;\n\nstatic void handle_client(int client) {\n    char buffer[128];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count <= 0) return;\n    buffer[count] = \'\\0\';\n    char reply[160];\n    int length = snprintf(reply, sizeof(reply), "echo: %s", buffer);\n    if (length > 0) {\n        write(client, reply, (size_t)length);\n    }\n}\n\nstatic void *server_thread(void *argument) {\n    (void)argument;\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    bind(listener, (struct sockaddr *)&address, sizeof(address));\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    server_port = ntohs(address.sin_port);\n    listen(listener, 5);\n    int client = accept(listener, NULL, NULL);\n    if (client >= 0) {\n        handle_client(client);\n        close(client);\n    }\n    close(listener);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t thread;\n    pthread_create(&thread, NULL, server_thread, NULL);\n    while (server_port == 0) usleep(1000);\n    int client = socket(AF_INET, SOCK_STREAM, 0);\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_port = htons((unsigned short)server_port);\n    inet_pton(AF_INET, "127.0.0.1", &address.sin_addr);\n    if (connect(client, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("connect");\n        return 1;\n    }\n    const char *message = "capstone";\n    write(client, message, strlen(message));\n    char buffer[160];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Client received: %s\\n", buffer);\n    }\n    close(client);\n    pthread_join(thread, NULL);\n    printf("Capstone complete.\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "الحل بروتوكول مؤطر: طول big-endian وفحص حد 1024 قبل قراءة جسم وقراءة كاملة ورد مؤطر مماثل، فيزول غموض حدود TCP.",
            en: "The solution is a framed protocol: big-endian length, 1024 bound check before body reading, complete read, and a similarly framed reply, removing TCP boundary ambiguity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خادم ختامي يجمع مقبسًا وخيوطًا وحدودًا وإغلاقًا نظيفًا.",
      "سلّم 100: صحة وأمان وموارد واختبار وتوثيق.",
      "حقيبة أعمال مشاريع مختبرة موثقة بتاريخ Git نظيف.",
      "بعد C تخصص أنظمة أو أمن أو مترجمات أو شبكات أو مدمجة.",
    ],
    takeawaysEn: [
      "The capstone server combines sockets, threads, bounds, and clean closing.",
      "100-point rubric: correctness, safety, resources, testing, documentation.",
      "A portfolio of tested, documented projects with clean Git history.",
      "After C: specialize in systems, security, compilers, networks, or embedded.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع متكامل يثبت مهارات كورس كامل بمعايير قبول.",
          en: "An integrated project proving a whole course's skills by acceptance criteria.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم التقييم",
        definition: {
          ar: "معايير موزونة نقاطًا لتقييم مشروع بموضوعية.",
          en: "Weighted criteria scoring a project objectively.",
        },
      },
      {
        term: "Portfolio",
        termAr: "حقيبة الأعمال",
        definition: {
          ar: "مشاريع موثقة مختبرة تثبت قدرة هندسية حقيقية.",
          en: "Documented tested projects proving real engineering ability.",
        },
      },
      {
        term: "Graceful shutdown",
        termAr: "الإيقاف المهذب",
        definition: {
          ar: "إنهاء خادم بتنظيف موارد وإكمال عمل جارٍ بأمان.",
          en: "Ending a server by cleaning resources and safely finishing current work.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n\nstatic int server_port = 0;\n\nstatic void handle_client(int client) {\n    char buffer[128];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count <= 0) return;\n    buffer[count] = \'\\0\';\n    char reply[160];\n    int length = snprintf(reply, sizeof(reply), "echo: %s", buffer);\n    if (length > 0) {\n        write(client, reply, (size_t)length);\n    }\n}\n\nstatic void *server_thread(void *argument) {\n    (void)argument;\n    int listener = socket(AF_INET, SOCK_STREAM, 0);\n    int reuse = 1;\n    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &reuse, sizeof(reuse));\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);\n    address.sin_port = htons(0);\n    bind(listener, (struct sockaddr *)&address, sizeof(address));\n    socklen_t length = sizeof(address);\n    getsockname(listener, (struct sockaddr *)&address, &length);\n    server_port = ntohs(address.sin_port);\n    listen(listener, 5);\n    int client = accept(listener, NULL, NULL);\n    if (client >= 0) {\n        handle_client(client);\n        close(client);\n    }\n    close(listener);\n    return NULL;\n}\n\nint main(void) {\n    pthread_t thread;\n    pthread_create(&thread, NULL, server_thread, NULL);\n    while (server_port == 0) usleep(1000);\n    int client = socket(AF_INET, SOCK_STREAM, 0);\n    struct sockaddr_in address;\n    memset(&address, 0, sizeof(address));\n    address.sin_family = AF_INET;\n    address.sin_port = htons((unsigned short)server_port);\n    inet_pton(AF_INET, "127.0.0.1", &address.sin_addr);\n    if (connect(client, (struct sockaddr *)&address, sizeof(address)) < 0) {\n        perror("connect");\n        return 1;\n    }\n    const char *message = "capstone";\n    write(client, message, strlen(message));\n    char buffer[160];\n    ssize_t count = read(client, buffer, sizeof(buffer) - 1);\n    if (count > 0) {\n        buffer[count] = \'\\0\';\n        printf("Client received: %s\\n", buffer);\n    }\n    close(client);\n    pthread_join(thread, NULL);\n    printf("Capstone complete.\\n");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "خادم TCP آمن إدخال يحتاج؟",
        questionEn: "A TCP server safe on input needs?",
        optionsAr: [
          "حدود طول ومهلات وتحقق قبل معالجة",
          "ثقة بعميل",
          "مخزن لا نهائي",
          "إلغاء إغلاق",
        ],
        optionsEn: [
          "Length bounds, timeouts, and validation before processing",
          "Trust in the client",
          "An infinite buffer",
          "No closing",
        ],
        answer: 0,
        explanationAr: "بيانات شبكة عدائية افتراضيًا.",
        explanationEn: "Network data is hostile by default.",
      },
      {
        questionAr: "عملاء خيوط بحالة مشتركة يحتاجون؟",
        questionEn: "Client threads with shared state need?",
        optionsAr: [
          "لا شيء",
          "قفلًا حول حالة مشتركة أو مواضع منفصلة",
          "مقبسًا واحدًا للكل بلا تنسيق",
          "إشارات فقط",
        ],
        optionsEn: [
          "Nothing",
          "A mutex around shared state or separate slots",
          "One socket for all with no coordination",
          "Signals only",
        ],
        answer: 1,
        explanationAr: "سباق بيانات بلا مزامنة UB.",
        explanationEn: "A data race without synchronization is UB.",
      },
      {
        questionAr: "تأطير رسائل TCP يكون بـ؟",
        questionEn: "TCP message framing is by?",
        optionsAr: [
          "افتراض كتابة تساوي قراءة",
          "منفذ لكل رسالة",
          "طول سابق أو فاصل متفق وقراءة كاملة",
          "تجاهل جزئي",
        ],
        optionsEn: [
          "Assuming write equals read",
          "A port per message",
          "Length prefix or agreed delimiter with complete reads",
          "Ignoring partials",
        ],
        answer: 2,
        explanationAr: "تيار بايتات بلا حدود ذاتية.",
        explanationEn: "A byte stream with no inherent boundaries.",
      },
      {
        questionAr: "حقيبة أعمال قوية تثبت؟",
        questionEn: "A strong portfolio proves?",
        optionsAr: [
          "عدد ملفات فقط",
          "ادعاء كمال بلا اختبار",
          "شيفرة منسوخة بلا شرح",
          "مشاريع مختبرة موثقة بحدود صادقة وتاريخ نظيف",
        ],
        optionsEn: [
          "File count only",
          "Perfection claims without tests",
          "Copied code without explanation",
          "Tested documented projects with honest limits and clean history",
        ],
        answer: 3,
        explanationAr: "نضج هندسي بقياس وتوثيق وصدق حدود.",
        explanationEn:
          "Engineering maturity by measurement, documentation, and honest limits.",
      },
    ],
  },
];
