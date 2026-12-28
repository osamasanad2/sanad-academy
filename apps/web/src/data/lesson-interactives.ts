import type { LocalizedText } from "@/data/course-types";
import { legacyLessonInteractives } from "@/data/lesson-interactives-legacy";

/**
 * Interactive lesson visuals registry.
 * Key: `${courseSlug}/${lessonSlug}`.
 * Add an entry here to give any lesson an animated, clickable explainer —
 * no schema change in the course data itself is required.
 */

export type InteractiveNode = {
  id: string;
  /** Short label shown on the node, Arabic first with the English term. */
  label: LocalizedText;
  /** One-line role shown under the label. */
  role: LocalizedText;
  /** Full explanation shown when the node is selected. */
  detail: LocalizedText;
  /** Example chips (protocols, paths, commands...). */
  examples: string[];
  /** Accent hue used for the node gradient. */
  hue: number;
  /** Device pictogram for topology layouts. */
  icon?: "pc" | "switch" | "router" | "cloud" | "server";
};

export type InteractiveStep = {
  title: LocalizedText;
  body: LocalizedText;
  /** Index of the node highlighted during this step, or -1 for none. */
  nodeIndex: number;
  /** Payload label travelling through the diagram during this step. */
  payload?: string;
};

export type LessonInteractive = {
  title: LocalizedText;
  intro: LocalizedText;
  /** "stack" = layered model, "flow" = left-to-right journey, "tree" = hierarchy. */
  layout: "stack" | "flow" | "tree" | "topology";
  nodes: InteractiveNode[];
  steps: InteractiveStep[];
};

const osi: LessonInteractive = {
  title: {
    ar: "استكشف الطبقات تفاعليًا (Interactive Layers Explorer)",
    en: "Explore the layers interactively",
  },
  intro: {
    ar: "انقر أي طبقة لترى عملها، ثم شغّل رحلة البيانات لترى التغليف (Encapsulation) خطوة بخطوة من التطبيق حتى السلك ثم فك التغليف (Decapsulation) عند المستقبِل.",
    en: "Click any layer to see its job, then play the data journey to watch encapsulation step by step from the app to the wire and decapsulation at the receiver.",
  },
  layout: "stack",
  nodes: [
    {
      id: "application",
      label: { ar: "7 · التطبيق (Application)", en: "7 · Application" },
      role: { ar: "واجهة البرامج مع الشبكة", en: "Programs talk to the network" },
      detail: {
        ar: "هنا تعيش البروتوكولات التي يستخدمها المتصفح والبريد مباشرة. الطبقة لا تعرض واجهة المستخدم نفسها، بل الخدمات الشبكية التي يطلبها البرنامج مثل جلب صفحة أو إرسال رسالة.",
        en: "The protocols your browser and mail client use live here. This layer is not the user interface itself, but the network services programs request, such as fetching a page or sending a message.",
      },
      examples: ["HTTP/HTTPS", "DNS", "SMTP", "FTP", "SSH"],
      hue: 265,
    },
    {
      id: "presentation",
      label: { ar: "6 · العرض (Presentation)", en: "6 · Presentation" },
      role: { ar: "الترجمة والتشفير والضغط", en: "Translation, encryption, compression" },
      detail: {
        ar: "تحوّل البيانات إلى صيغة يفهمها الطرف الآخر: ترميز النصوص، تشفير TLS، وضغط المحتوى. في نموذج TCP/IP تُدمج هذه الطبقة مع طبقة التطبيق.",
        en: "Converts data into a format the other side understands: text encoding, TLS encryption, and compression. In TCP/IP this layer merges into Application.",
      },
      examples: ["TLS", "UTF-8", "JPEG", "gzip"],
      hue: 240,
    },
    {
      id: "session",
      label: { ar: "5 · الجلسة (Session)", en: "5 · Session" },
      role: { ar: "فتح الحوار وإدارته وإغلاقه", en: "Opens, manages, closes the dialogue" },
      detail: {
        ar: "تنظّم الحوار بين الطرفين: من يتكلم ومتى، ونقاط الحفظ للاستئناف بعد انقطاع. في TCP/IP تُدمج أيضًا مع طبقة التطبيق.",
        en: "Organises the dialogue between both sides: who speaks when, and checkpoints to resume after a drop. In TCP/IP it also merges into Application.",
      },
      examples: ["RPC", "NetBIOS", "SIP"],
      hue: 215,
    },
    {
      id: "transport",
      label: { ar: "4 · النقل (Transport)", en: "4 · Transport" },
      role: { ar: "التسليم من برنامج إلى برنامج", en: "Program-to-program delivery" },
      detail: {
        ar: "تقسّم البيانات إلى مقاطع (Segments)، وترقّمها، وتستخدم المنافذ (Ports) لتصل إلى البرنامج الصحيح. TCP يضمن الوصول والترتيب، وUDP يفضّل السرعة دون ضمانات.",
        en: "Splits data into segments, numbers them, and uses ports so data reaches the right program. TCP guarantees delivery and order; UDP favours speed without guarantees.",
      },
      examples: ["TCP", "UDP", "Ports 80/443/53"],
      hue: 190,
    },
    {
      id: "network",
      label: { ar: "3 · الشبكة (Network)", en: "3 · Network" },
      role: { ar: "العنونة والتوجيه بين الشبكات", en: "Addressing and routing between networks" },
      detail: {
        ar: "تغلّف المقاطع في حزم (Packets) تحمل عنوان IP للمصدر والوجهة، وتختار الموجّهات (Routers) أفضل مسار عبر الشبكات حتى تصل الحزمة إلى شبكة المستقبِل.",
        en: "Wraps segments into packets carrying source and destination IP addresses, and routers pick the best path across networks until the packet reaches the receiver's network.",
      },
      examples: ["IPv4 / IPv6", "ICMP", "Routers"],
      hue: 160,
    },
    {
      id: "datalink",
      label: { ar: "2 · ربط البيانات (Data Link)", en: "2 · Data Link" },
      role: { ar: "التسليم داخل الشبكة المحلية", en: "Delivery inside the local network" },
      detail: {
        ar: "تغلّف الحزم في إطارات (Frames) تحمل عنوان MAC، وتدير الوصول إلى الوسط المحلي واكتشاف الأخطاء. المحوّل (Switch) يعمل في هذه الطبقة.",
        en: "Wraps packets into frames carrying MAC addresses, manages access to the local medium, and detects errors. The switch works at this layer.",
      },
      examples: ["Ethernet", "Wi-Fi 802.11", "MAC", "Switch"],
      hue: 130,
    },
    {
      id: "physical",
      label: { ar: "1 · الفيزيائية (Physical)", en: "1 · Physical" },
      role: { ar: "البِتّات على السلك أو الهواء", en: "Bits on the wire or the air" },
      detail: {
        ar: "تحوّل الإطارات إلى إشارات كهربائية أو ضوئية أو لاسلكية: بِتّات (Bits) تسافر فعليًا عبر الكابل أو الألياف أو الهواء حتى الطرف الآخر.",
        en: "Turns frames into electrical, optical, or radio signals: bits that physically travel over cable, fibre, or air to the other side.",
      },
      examples: ["Cables", "Fibre", "Radio waves"],
      hue: 95,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الطلب يولد في التطبيق", en: "1 · The request is born in the app" },
      body: {
        ar: "تكتب عنوان موقع في المتصفح، فيُنشئ طلب HTTP. البيانات الآن مجرد رسالة مفهومة للبرنامج.",
        en: "You type a site address and the browser creates an HTTP request. Right now the data is just a message the program understands.",
      },
      nodeIndex: 0,
      payload: "HTTP request",
    },
    {
      title: { ar: "2 · التشفير والجلسة", en: "2 · Encryption and session" },
      body: {
        ar: "يُشفَّر الطلب بـTLS ويُدار الحوار مع الخادم، فلا يستطيع أي وسيط قراءة محتواه.",
        en: "TLS encrypts the request and the dialogue with the server is managed, so no intermediary can read its content.",
      },
      nodeIndex: 1,
      payload: "TLS record",
    },
    {
      title: { ar: "3 · التقطيع والترقيم", en: "3 · Segmentation and numbering" },
      body: {
        ar: "يقسّم TCP البيانات إلى مقاطع مرقّمة ويضيف منفذ الوجهة 443 ليعرف الخادم أي برنامج يستقبلها.",
        en: "TCP splits the data into numbered segments and adds destination port 443 so the server knows which program receives it.",
      },
      nodeIndex: 3,
      payload: "TCP segment",
    },
    {
      title: { ar: "4 · العنونة والتوجيه", en: "4 · Addressing and routing" },
      body: {
        ar: "يُغلَّف المقطع في حزمة IP تحمل عنوانك وعنوان الخادم، وتبدأ الموجّهات بتمريرها شبكةً بعد شبكة.",
        en: "The segment is wrapped in an IP packet with your address and the server's, and routers start forwarding it network by network.",
      },
      nodeIndex: 4,
      payload: "IP packet",
    },
    {
      title: { ar: "5 · الإطار المحلي", en: "5 · The local frame" },
      body: {
        ar: "داخل شبكتك المحلية تُغلَّف الحزمة في إطار Ethernet يحمل عنوان MAC لبوابتك الافتراضية.",
        en: "Inside your local network the packet is wrapped in an Ethernet frame carrying your default gateway's MAC address.",
      },
      nodeIndex: 5,
      payload: "Ethernet frame",
    },
    {
      title: { ar: "6 · بِتّات على السلك", en: "6 · Bits on the wire" },
      body: {
        ar: "يتحول الإطار إلى إشارات تسافر عبر الكابل أو الهواء. اكتمل التغليف (Encapsulation).",
        en: "The frame becomes signals travelling over cable or air. Encapsulation is complete.",
      },
      nodeIndex: 6,
      payload: "10110100…",
    },
    {
      title: { ar: "7 · فك التغليف عند الخادم", en: "7 · Decapsulation at the server" },
      body: {
        ar: "يصعد الخادم بالبيانات طبقةً طبقة: يزيل كل غلاف ويتحقق منه حتى يصل طلب HTTP الأصلي إلى برنامج الويب.",
        en: "The server climbs layer by layer, removing and checking each wrapper until the original HTTP request reaches the web program.",
      },
      nodeIndex: 0,
      payload: "HTTP request ✓",
    },
  ],
};

const packetJourney: LessonInteractive = {
  title: {
    ar: "رحلة البيانات عبر الشبكة (Data Journey Simulation)",
    en: "The data journey across the network",
  },
  intro: {
    ar: "شغّل المحاكاة وتتبّع حزمة واحدة من جهازك حتى الخادم: كل محطة تضيف غلافها أو تقرأه، وهذا هو جوهر عمل الشبكات.",
    en: "Play the simulation and follow one packet from your device to the server: each station adds or reads its wrapper — the heart of how networks work.",
  },
  layout: "topology",
  nodes: [
    {
      id: "device",
      icon: "pc",
      label: { ar: "جهازك (Your Device)", en: "Your Device" },
      role: { ar: "حيث تولد البيانات", en: "Where data is born" },
      detail: {
        ar: "يُنشئ التطبيق البيانات ويغلّفها نظام التشغيل بعناوين المنافذ وIP وMAC قبل خروجها من بطاقة الشبكة.",
        en: "The app creates the data and the OS wraps it with port, IP, and MAC addresses before it leaves the network card.",
      },
      examples: ["192.168.1.10", "MAC AA:BB:CC"],
      hue: 265,
    },
    {
      id: "switch",
      icon: "switch",
      label: { ar: "المحوّل (Switch)", en: "Switch" },
      role: { ar: "يوزّع داخل الشبكة المحلية", en: "Distributes inside the LAN" },
      detail: {
        ar: "يقرأ عنوان MAC في الإطار ويرسله إلى المنفذ الصحيح فقط، فلا تصل بياناتك إلى كل الأجهزة.",
        en: "Reads the MAC address in the frame and sends it only to the right port, so your data does not reach every device.",
      },
      examples: ["Layer 2", "MAC table"],
      hue: 215,
    },
    {
      id: "router",
      icon: "router",
      label: { ar: "الموجّه (Router)", en: "Router" },
      role: { ar: "بوابتك إلى الإنترنت", en: "Your gateway to the internet" },
      detail: {
        ar: "يقرأ عنوان IP للوجهة، ويترجم عنوانك الخاص إلى عنوان عام (NAT)، ثم يمرّر الحزمة إلى شبكة مزوّد الخدمة.",
        en: "Reads the destination IP, translates your private address to a public one (NAT), then forwards the packet to the ISP network.",
      },
      examples: ["NAT", "192.168.1.1"],
      hue: 175,
    },
    {
      id: "isp",
      icon: "cloud",
      label: { ar: "مزود الخدمة (ISP)", en: "ISP" },
      role: { ar: "شبكات وسيطة متسلسلة", en: "A chain of transit networks" },
      detail: {
        ar: "تتنقل الحزمة عبر موجّهات كثيرة، وكل موجّه يختار الخطوة التالية الأقرب إلى الوجهة دون أن يعرف الرحلة كاملة.",
        en: "The packet hops across many routers; each picks the next step closer to the destination without knowing the whole journey.",
      },
      examples: ["BGP", "Hops"],
      hue: 140,
    },
    {
      id: "server",
      icon: "server",
      label: { ar: "الخادم (Server)", en: "Server" },
      role: { ar: "يفك الأغلفة ويرد", en: "Unwraps and replies" },
      detail: {
        ar: "يفك الخادم الأغلفة طبقةً طبقة، يعالج الطلب، ثم يرسل الرد في رحلة عكسية تحمل عنوانك وجهةً لها.",
        en: "The server unwraps layer by layer, processes the request, then sends the reply on the reverse journey addressed back to you.",
      },
      examples: ["HTTPS 443", "Response"],
      hue: 100,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الانطلاق من جهازك", en: "1 · Leaving your device" },
      body: {
        ar: "تخرج الحزمة من بطاقة الشبكة داخل إطار موجّه إلى الموجّه، لأن الخادم خارج شبكتك المحلية.",
        en: "The packet leaves the network card inside a frame addressed to the router, because the server is outside your LAN.",
      },
      nodeIndex: 0,
      payload: "Packet →",
    },
    {
      title: { ar: "2 · المحوّل يسلّم محليًا", en: "2 · The switch delivers locally" },
      body: {
        ar: "يعرف المحوّل من جدول MAC أي منفذ يقود إلى الموجّه، فيرسل الإطار إليه وحده.",
        en: "The switch knows from its MAC table which port leads to the router and sends the frame only there.",
      },
      nodeIndex: 1,
      payload: "Frame →",
    },
    {
      title: { ar: "3 · الموجّه يترجم ويمرّر", en: "3 · The router translates and forwards" },
      body: {
        ar: "يستبدل NAT عنوانك الخاص بعنوان عام، وتصبح الحزمة جاهزة للسفر في الإنترنت.",
        en: "NAT swaps your private address for a public one, and the packet is ready to travel the internet.",
      },
      nodeIndex: 2,
      payload: "NAT ✓",
    },
    {
      title: { ar: "4 · قفزات عبر الشبكات", en: "4 · Hopping across networks" },
      body: {
        ar: "كل موجّه وسيط يقرأ عنوان الوجهة ويمرّر الحزمة خطوة أقرب، حتى تصل إلى شبكة الخادم.",
        en: "Each transit router reads the destination and forwards the packet one step closer, until it reaches the server's network.",
      },
      nodeIndex: 3,
      payload: "Hop · Hop · Hop",
    },
    {
      title: { ar: "5 · الوصول والرد", en: "5 · Arrival and reply" },
      body: {
        ar: "يعالج الخادم طلبك ويرسل الرد، فيعود عبر الطريق نفسه تقريبًا حتى يظهر في متصفحك خلال أجزاء من الثانية.",
        en: "The server processes your request and replies; the response travels back and appears in your browser within fractions of a second.",
      },
      nodeIndex: 4,
      payload: "200 OK ✓",
    },
  ],
};

const fhs: LessonInteractive = {
  title: {
    ar: "استكشف شجرة الملفات تفاعليًا (Filesystem Tree Explorer)",
    en: "Explore the filesystem tree interactively",
  },
  intro: {
    ar: "انقر أي مجلد لتعرف ما يعيش فيه ولماذا، ثم تتبّع رحلة تشغيل أمر واحد عبر الشجرة من الجذر حتى التنفيذ.",
    en: "Click any directory to learn what lives there and why, then trace one command's journey through the tree from root to execution.",
  },
  layout: "tree",
  nodes: [
    {
      id: "root",
      label: { ar: "/ الجذر (Root)", en: "/ Root" },
      role: { ar: "بداية كل المسارات", en: "Start of every path" },
      detail: {
        ar: "كل شيء في لينكس شجرة واحدة تبدأ من /. لا توجد أحرف أقراص؛ حتى الأقراص الخارجية تُركّب (Mount) داخل هذه الشجرة.",
        en: "Everything in Linux is one tree starting at /. There are no drive letters; even external disks mount inside this tree.",
      },
      examples: ["/", "ls /"],
      hue: 265,
    },
    {
      id: "etc",
      label: { ar: "/etc الإعدادات (Configuration)", en: "/etc Configuration" },
      role: { ar: "ملفات إعداد النظام", en: "System configuration files" },
      detail: {
        ar: "إعدادات النظام والخدمات كنصوص قابلة للتحرير: الشبكة والمستخدمون والخدمات. تعديلها يحتاج غالبًا صلاحيات الجذر.",
        en: "System and service settings as editable text: networking, users, services. Editing usually needs root privileges.",
      },
      examples: ["/etc/passwd", "/etc/hosts"],
      hue: 230,
    },
    {
      id: "home",
      label: { ar: "/home المستخدمون (Home)", en: "/home Users" },
      role: { ar: "ملفات كل مستخدم الشخصية", en: "Each user's personal files" },
      detail: {
        ar: "لكل مستخدم مجلد شخصي يملكه ويتحكم فيه: مستنداته وإعداداته الخاصة، دون الحاجة لصلاحيات إدارية.",
        en: "Each user owns a personal directory: documents and personal settings, no admin rights needed.",
      },
      examples: ["/home/you", "~"],
      hue: 200,
    },
    {
      id: "usr",
      label: { ar: "/usr البرامج (Programs)", en: "/usr Programs" },
      role: { ar: "البرامج والمكتبات المثبتة", en: "Installed programs and libraries" },
      detail: {
        ar: "معظم البرامج المثبتة من مدير الحزم تعيش هنا: التنفيذيات في /usr/bin والمكتبات في /usr/lib والبيانات المشتركة في /usr/share.",
        en: "Most package-installed programs live here: executables in /usr/bin, libraries in /usr/lib, shared data in /usr/share.",
      },
      examples: ["/usr/bin", "/usr/lib"],
      hue: 170,
    },
    {
      id: "var",
      label: { ar: "/var البيانات المتغيرة (Variable)", en: "/var Variable data" },
      role: { ar: "السجلات وقواعد البيانات", en: "Logs and databases" },
      detail: {
        ar: "بيانات تنمو وتتغير أثناء التشغيل: سجلات النظام في /var/log، وبيانات الخدمات وقواعد البيانات، وذاكرة الحزم المؤقتة.",
        en: "Data that grows and changes while running: system logs in /var/log, service and database data, and package caches.",
      },
      examples: ["/var/log", "/var/lib"],
      hue: 140,
    },
    {
      id: "proc",
      label: { ar: "/proc النواة الحية (Kernel)", en: "/proc Live kernel" },
      role: { ar: "نافذة على حالة النظام", en: "A window into system state" },
      detail: {
        ar: "نظام ملفات افتراضي تولّده النواة لحظيًا: كل عملية لها مجلد برقمها، وملفات تعرض الذاكرة والمعالج. لا يستهلك مساحة على القرص.",
        en: "A virtual filesystem generated live by the kernel: every process has a numbered directory, and files expose memory and CPU. It uses no disk space.",
      },
      examples: ["/proc/cpuinfo", "/proc/meminfo"],
      hue: 110,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تكتب الأمر", en: "1 · You type the command" },
      body: {
        ar: "تكتب ls في الطرفية وأنت داخل مجلدك الشخصي /home. الصدفة (Shell) تبحث عن البرنامج في مسارات PATH.",
        en: "You type ls in the terminal from your /home directory. The shell searches for the program in the PATH directories.",
      },
      nodeIndex: 2,
      payload: "$ ls",
    },
    {
      title: { ar: "2 · العثور على البرنامج", en: "2 · Finding the program" },
      body: {
        ar: "يُوجد الملف التنفيذي في /usr/bin/ls، فتقرأ النواة تعليماته وتبدأ عملية جديدة.",
        en: "The executable is found at /usr/bin/ls; the kernel reads its instructions and starts a new process.",
      },
      nodeIndex: 3,
      payload: "/usr/bin/ls",
    },
    {
      title: { ar: "3 · قراءة الإعدادات", en: "3 · Reading configuration" },
      body: {
        ar: "قد يقرأ البرنامج إعدادات من /etc أو من مجلدك الشخصي لتحديد الألوان والسلوك.",
        en: "The program may read settings from /etc or your home directory to decide colours and behaviour.",
      },
      nodeIndex: 1,
      payload: "config",
    },
    {
      title: { ar: "4 · العملية تعيش في /proc", en: "4 · The process lives in /proc" },
      body: {
        ar: "أثناء التشغيل يظهر للعملية مجلد برقمها في /proc يعرض حالتها وملفاتها المفتوحة لحظة بلحظة.",
        en: "While running, the process gets a numbered directory in /proc showing its state and open files in real time.",
      },
      nodeIndex: 5,
      payload: "/proc/1234",
    },
    {
      title: { ar: "5 · النتيجة والسجل", en: "5 · Output and logging" },
      body: {
        ar: "تظهر النتيجة في الطرفية، وقد تُكتب أحداث مهمة في سجلات /var/log للرجوع إليها لاحقًا.",
        en: "The result appears in the terminal, and important events may be written to /var/log for later review.",
      },
      nodeIndex: 4,
      payload: "output ✓",
    },
  ],
};

const pipes: LessonInteractive = {
  title: {
    ar: "محاكاة الأنابيب الحية (Live Pipeline Simulation)",
    en: "Live pipeline simulation",
  },
  intro: {
    ar: "تتبّع البيانات وهي تتدفق عبر الأنابيب (Pipes): كل أمر صغير يفعل شيئًا واحدًا بإتقان ويمرّر نتيجته إلى الأمر التالي.",
    en: "Watch data flow through pipes: each small command does one thing well and passes its output to the next.",
  },
  layout: "flow",
  nodes: [
    {
      id: "cat",
      label: { ar: "cat القراءة (Read)", en: "cat Read" },
      role: { ar: "يقرأ الملف كاملًا", en: "Reads the whole file" },
      detail: {
        ar: "يبدأ خط الأنابيب بقراءة ملف السجل كاملًا وتمرير كل سطر إلى الأمر التالي عبر الأنبوب |.",
        en: "The pipeline starts by reading the whole log file and passing every line through the pipe | to the next command.",
      },
      examples: ["cat access.log"],
      hue: 265,
    },
    {
      id: "grep",
      label: { ar: "grep التصفية (Filter)", en: "grep Filter" },
      role: { ar: "يبقي الأسطر المطابقة فقط", en: "Keeps only matching lines" },
      detail: {
        ar: "يمرّر grep الأسطر التي تحتوي كلمة ERROR فقط ويحذف الباقي، فتتقلص البيانات من آلاف الأسطر إلى عشرات.",
        en: "grep passes only lines containing ERROR and drops the rest, shrinking thousands of lines down to dozens.",
      },
      examples: ["grep ERROR"],
      hue: 220,
    },
    {
      id: "awk",
      label: { ar: "awk الاستخراج (Extract)", en: "awk Extract" },
      role: { ar: "يقتطع العمود المطلوب", en: "Cuts the needed column" },
      detail: {
        ar: "يستخرج awk عمود عنوان IP من كل سطر خطأ، فيتحول النص الحر إلى قائمة عناوين نظيفة.",
        en: "awk extracts the IP address column from each error line, turning free text into a clean list of addresses.",
      },
      examples: ["awk '{print $1}'"],
      hue: 180,
    },
    {
      id: "sort",
      label: { ar: "sort الترتيب (Sort)", en: "sort Sort" },
      role: { ar: "يجمع المتشابهات معًا", en: "Groups identical lines" },
      detail: {
        ar: "يرتّب sort العناوين أبجديًا فتتجاور النسخ المتكررة، تمهيدًا لعدّها في الخطوة التالية.",
        en: "sort orders the addresses so duplicates sit side by side, ready to be counted next.",
      },
      examples: ["sort"],
      hue: 145,
    },
    {
      id: "uniq",
      label: { ar: "uniq -c العدّ (Count)", en: "uniq -c Count" },
      role: { ar: "يعدّ كل عنوان", en: "Counts each address" },
      detail: {
        ar: "يعدّ uniq -c تكرار كل عنوان، فتعرف فورًا أي عنوان يسبب أكثر الأخطاء. سطر واحد حلّ مشكلة كاملة.",
        en: "uniq -c counts each address, instantly showing which one causes the most errors. One line solved a whole problem.",
      },
      examples: ["uniq -c | sort -nr"],
      hue: 105,
    },
  ],
  steps: [
    {
      title: { ar: "1 · آلاف الأسطر تدخل", en: "1 · Thousands of lines enter" },
      body: {
        ar: "يقرأ cat ملف السجل: 50,000 سطر من الطلبات الناجحة والفاشلة معًا.",
        en: "cat reads the log file: 50,000 lines of successful and failed requests mixed together.",
      },
      nodeIndex: 0,
      payload: "50,000 lines",
    },
    {
      title: { ar: "2 · التصفية على الأخطاء", en: "2 · Filtering to errors" },
      body: {
        ar: "يبقي grep 320 سطر خطأ فقط، ويختفي الباقي من التدفق.",
        en: "grep keeps only 320 error lines; the rest vanishes from the stream.",
      },
      nodeIndex: 1,
      payload: "320 lines",
    },
    {
      title: { ar: "3 · استخراج العناوين", en: "3 · Extracting addresses" },
      body: {
        ar: "يقتطع awk عنوان IP من كل سطر، فتصبح البيانات قائمة عناوين فقط.",
        en: "awk cuts the IP from each line, leaving a pure list of addresses.",
      },
      nodeIndex: 2,
      payload: "320 IPs",
    },
    {
      title: { ar: "4 · التجميع بالترتيب", en: "4 · Grouping by sorting" },
      body: {
        ar: "تتجاور العناوين المتكررة بعد الترتيب، جاهزة للعدّ.",
        en: "Duplicates now sit together after sorting, ready to count.",
      },
      nodeIndex: 3,
      payload: "sorted",
    },
    {
      title: { ar: "5 · الإجابة النهائية", en: "5 · The final answer" },
      body: {
        ar: "يعدّ uniq -c كل عنوان: العنوان الأعلى تسبب في 140 خطأ. وجدت المشكلة بسطر واحد.",
        en: "uniq -c counts each address: the top one caused 140 errors. You found the problem in one line.",
      },
      nodeIndex: 4,
      payload: "140 × 203.0.113.7 ✓",
    },
  ],
};

export const lessonInteractives: Record<string, LessonInteractive> = {
  "networking-fundamentals/osi-tcp-ip-layers": osi,
  "networking-fundamentals/networking-mental-model": packetJourney,
  "linux/filesystem-hierarchy": fhs,
  "linux/text-processing-pipes": pipes,
};

export function getLessonInteractive(
  courseSlug: string,
  lessonSlug: string,
): LessonInteractive | undefined {
  const key = `${courseSlug}/${lessonSlug}`;
  return lessonInteractives[key] ?? legacyLessonInteractives[key];
}
