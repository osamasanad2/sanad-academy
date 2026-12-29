import type { LessonInteractive } from "@/data/lesson-interactives";

/** Network Security lesson simulations: one interactive per lesson (first lesson included), keyed by `${courseSlug}/${lessonSlug}`. */
export const networkSecurityInteractives: Record<string, LessonInteractive> = {
  "network-security/network-security-foundations-lab": {
    title: {
      ar: "محاكاة: رحلة أول حزمة في مختبرك المعزول",
      en: "Simulation: your first packet's journey in the isolated lab",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "العميل (Client)",
          en: "Client",
        },
        role: {
          ar: "من يرسل؟",
          en: "Who sends?",
        },
        detail: {
          ar: "آلة Ubuntu بعنوان 10.10.10.10 ترسل حزم صدى من مختبرك المعزول فقط.",
          en: "Ubuntu machine 10.10.10.10 sends echo packets from your isolated lab only.",
        },
        examples: ["ping", "ICMP"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الشبكة الداخلية (Internal Network)",
          en: "Internal Network",
        },
        role: {
          ar: "أين تسافر؟",
          en: "Where does it travel?",
        },
        detail: {
          ar: "شبكة افتراضية معزولة لا تصل للإنترنت ولا لبيتك؛ العزل هو شرط التدريب الآمن.",
          en: "An isolated virtual network reaching neither internet nor home; isolation is the safe-practice condition.",
        },
        examples: ["Host-Only", "Internal"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الخادم (Server)",
          en: "Server",
        },
        role: {
          ar: "من يستقبل؟",
          en: "Who receives?",
        },
        detail: {
          ar: "خادم المختبر 10.10.10.20 يستقبل الحزمة ويرد عليها؛ هدف تملكه بالكامل.",
          en: "Lab server 10.10.10.20 receives and replies; a target you fully own.",
        },
        examples: ["10.10.10.20"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الرد والزمن (Reply & Time)",
          en: "Reply & Time",
        },
        role: {
          ar: "ماذا تعلمت؟",
          en: "What did you learn?",
        },
        detail: {
          ar: "زمن الرد وفقدان الحزم يخبرانك أن الطريق يعمل؛ الوصول لا يعني الأمان بعد.",
          en: "Reply time and packet loss tell you the path works; reachability is not yet security.",
        },
        examples: ["0% loss", "0.4 ms"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الخريطة والتوثيق (Map & Notes)",
          en: "Map & Notes",
        },
        role: {
          ar: "ما الخطوة التالية؟",
          en: "What next?",
        },
        detail: {
          ar: "توثق العناوين والأدوار؛ كل طبقة قادمة تُرسم على الخريطة نفسها.",
          en: "You document addresses and roles; every next layer draws on the same map.",
        },
        examples: ["lab-map.txt"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · العميل (Client)",
          en: "1 · Client",
        },
        body: {
          ar: "آلة Ubuntu بعنوان 10.10.10.10 ترسل حزم صدى من مختبرك المعزول فقط.",
          en: "Ubuntu machine 10.10.10.10 sends echo packets from your isolated lab only.",
        },
        nodeIndex: 0,
        payload: "Echo →",
      },
      {
        title: {
          ar: "2 · الشبكة الداخلية (Internal Network)",
          en: "2 · Internal Network",
        },
        body: {
          ar: "شبكة افتراضية معزولة لا تصل للإنترنت ولا لبيتك؛ العزل هو شرط التدريب الآمن.",
          en: "An isolated virtual network reaching neither internet nor home; isolation is the safe-practice condition.",
        },
        nodeIndex: 1,
        payload: "Packet →",
      },
      {
        title: {
          ar: "3 · الخادم (Server)",
          en: "3 · Server",
        },
        body: {
          ar: "خادم المختبر 10.10.10.20 يستقبل الحزمة ويرد عليها؛ هدف تملكه بالكامل.",
          en: "Lab server 10.10.10.20 receives and replies; a target you fully own.",
        },
        nodeIndex: 2,
        payload: "Reply ←",
      },
      {
        title: {
          ar: "4 · الرد والزمن (Reply & Time)",
          en: "4 · Reply & Time",
        },
        body: {
          ar: "زمن الرد وفقدان الحزم يخبرانك أن الطريق يعمل؛ الوصول لا يعني الأمان بعد.",
          en: "Reply time and packet loss tell you the path works; reachability is not yet security.",
        },
        nodeIndex: 3,
        payload: "4/4 ✓",
      },
      {
        title: {
          ar: "5 · الخريطة والتوثيق (Map & Notes)",
          en: "5 · Map & Notes",
        },
        body: {
          ar: "توثق العناوين والأدوار؛ كل طبقة قادمة تُرسم على الخريطة نفسها.",
          en: "You document addresses and roles; every next layer draws on the same map.",
        },
        nodeIndex: 4,
        payload: "Documented ✓",
      },
    ],
  },
  "network-security/osi-tcpip-attack-surface": {
    title: {
      ar: "محاكاة: رحلة حزمة عبر الطبقات وسطح هجومها",
      en: "Simulation: a packet across layers and their attack surface",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        role: {
          ar: "ماذا يُطلب؟",
          en: "What is requested?",
        },
        detail: {
          ar: "HTTP/DNS يطلبان المحتوى؛ حقن وتسميم هنا ودفاعهما تحقق وWAF وDNSSEC.",
          en: "HTTP/DNS request content; injection and poisoning live here, defended by validation, WAF, DNSSEC.",
        },
        examples: ["HTTP", "DNS"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "النقل (Transport)",
          en: "Transport",
        },
        role: {
          ar: "أي باب؟",
          en: "Which door?",
        },
        detail: {
          ar: "TCP/UDP يسلّمان للمنفذ؛ مسح وإغراق SYN هنا ودفاعهما جدار حالتي وحدود معدل.",
          en: "TCP/UDP deliver to the port; scanning and SYN floods live here, defended by stateful firewall and rate limits.",
        },
        examples: ["TCP 443", "UDP 53"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الإنترنت (Internet)",
          en: "Internet",
        },
        role: {
          ar: "أي شبكة؟",
          en: "Which network?",
        },
        detail: {
          ar: "IP يوجّه بين الشبكات؛ انتحال عنوان هنا ودفاعه ترشيح حافة مضاد للانتحال.",
          en: "IP routes between networks; address spoofing lives here, defended by anti-spoofing edge filtering.",
        },
        examples: ["IPv4", "IPv6"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الرابط (Link)",
          en: "Link",
        },
        role: {
          ar: "داخل المحلية؟",
          en: "Within the LAN?",
        },
        detail: {
          ar: "Ethernet/ARP ينقلان محليًا؛ انتحال ARP هنا ودفاعه DAI وتجسس DHCP.",
          en: "Ethernet/ARP move locally; ARP spoofing lives here, defended by DAI and DHCP snooping.",
        },
        examples: ["MAC", "ARP"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الكابل/الهواء (Physical)",
          en: "Physical",
        },
        role: {
          ar: "على ماذا يسافر؟",
          en: "On what medium?",
        },
        detail: {
          ar: "إشارات كهربائية أو لاسلكية؛ قطع وتنصت فيزيائي هنا ودفاعهما أمن فيزيائي وتشفير.",
          en: "Electrical or wireless signals; cuts and physical tapping live here, defended by physical security and encryption.",
        },
        examples: ["Cable", "Wi-Fi"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التطبيق (Application)",
          en: "1 · Application",
        },
        body: {
          ar: "HTTP/DNS يطلبان المحتوى؛ حقن وتسميم هنا ودفاعهما تحقق وWAF وDNSSEC.",
          en: "HTTP/DNS request content; injection and poisoning live here, defended by validation, WAF, DNSSEC.",
        },
        nodeIndex: 0,
        payload: "GET / →",
      },
      {
        title: {
          ar: "2 · النقل (Transport)",
          en: "2 · Transport",
        },
        body: {
          ar: "TCP/UDP يسلّمان للمنفذ؛ مسح وإغراق SYN هنا ودفاعهما جدار حالتي وحدود معدل.",
          en: "TCP/UDP deliver to the port; scanning and SYN floods live here, defended by stateful firewall and rate limits.",
        },
        nodeIndex: 1,
        payload: "SYN →",
      },
      {
        title: {
          ar: "3 · الإنترنت (Internet)",
          en: "3 · Internet",
        },
        body: {
          ar: "IP يوجّه بين الشبكات؛ انتحال عنوان هنا ودفاعه ترشيح حافة مضاد للانتحال.",
          en: "IP routes between networks; address spoofing lives here, defended by anti-spoofing edge filtering.",
        },
        nodeIndex: 2,
        payload: "IP packet →",
      },
      {
        title: {
          ar: "4 · الرابط (Link)",
          en: "4 · Link",
        },
        body: {
          ar: "Ethernet/ARP ينقلان محليًا؛ انتحال ARP هنا ودفاعه DAI وتجسس DHCP.",
          en: "Ethernet/ARP move locally; ARP spoofing lives here, defended by DAI and DHCP snooping.",
        },
        nodeIndex: 3,
        payload: "Frame →",
      },
      {
        title: {
          ar: "5 · الكابل/الهواء (Physical)",
          en: "5 · Physical",
        },
        body: {
          ar: "إشارات كهربائية أو لاسلكية؛ قطع وتنصت فيزيائي هنا ودفاعهما أمن فيزيائي وتشفير.",
          en: "Electrical or wireless signals; cuts and physical tapping live here, defended by physical security and encryption.",
        },
        nodeIndex: 4,
        payload: "Signal →",
      },
    ],
  },
  "network-security/addressing-subnetting-vlan-security": {
    title: {
      ar: "محاكاة: حزمة تعبر مناطق VLAN",
      en: "Simulation: a packet crossing VLAN zones",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "منفذ الموظف (Staff Port)",
          en: "Staff Port",
        },
        role: {
          ar: "من أين بدأت؟",
          en: "Where from?",
        },
        detail: {
          ar: "منفذ محول مسند VLAN 10؛ الجهاز لا يرى إلا منطقته محليًا.",
          en: "Switch port assigned VLAN 10; the device sees only its zone locally.",
        },
        examples: ["VLAN 10"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "المحول والوسم (Switch & Tag)",
          en: "Switch & Tag",
        },
        role: {
          ar: "كيف تُعرف المنطقة؟",
          en: "How is zone known?",
        },
        detail: {
          ar: "الجذع يوسم الحزمة برقم VLAN 802.1Q عند عبورها بين المحولات.",
          en: "The trunk tags the packet with its 802.1Q VLAN id between switches.",
        },
        examples: ["802.1Q"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "البوابة/الجدار (Gateway/Firewall)",
          en: "Gateway/Firewall",
        },
        role: {
          ar: "هل تعبر؟",
          en: "May it cross?",
        },
        detail: {
          ar: "بين المناطق يقرر الجدار بالقواعد: موظف لخادم ويب نعم، لضيوف لا.",
          en: "Between zones the firewall rules decide: staff to web server yes, to guests no.",
        },
        examples: ["Policy"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "منطقة الخوادم (Server Zone)",
          en: "Server Zone",
        },
        role: {
          ar: "إلى أين وصلت؟",
          en: "Where to?",
        },
        detail: {
          ar: "VLAN 20 فرعية ضيقة بعناوين ثابتة موثقة للخوادم.",
          en: "VLAN 20, a narrow subnet with documented static server addresses.",
        },
        examples: ["VLAN 20", "/27"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "السجل (Log)",
          en: "Log",
        },
        role: {
          ar: "من رأى العبور؟",
          en: "Who saw it?",
        },
        detail: {
          ar: "عبور المناطق يُسجل؛ العنوان وحده يخبر المحقق بالمنطقة والدور.",
          en: "Zone crossings are logged; the address alone tells the investigator zone and role.",
        },
        examples: ["Audit"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · منفذ الموظف (Staff Port)",
          en: "1 · Staff Port",
        },
        body: {
          ar: "منفذ محول مسند VLAN 10؛ الجهاز لا يرى إلا منطقته محليًا.",
          en: "Switch port assigned VLAN 10; the device sees only its zone locally.",
        },
        nodeIndex: 0,
        payload: "Frame →",
      },
      {
        title: {
          ar: "2 · المحول والوسم (Switch & Tag)",
          en: "2 · Switch & Tag",
        },
        body: {
          ar: "الجذع يوسم الحزمة برقم VLAN 802.1Q عند عبورها بين المحولات.",
          en: "The trunk tags the packet with its 802.1Q VLAN id between switches.",
        },
        nodeIndex: 1,
        payload: "Tagged →",
      },
      {
        title: {
          ar: "3 · البوابة/الجدار (Gateway/Firewall)",
          en: "3 · Gateway/Firewall",
        },
        body: {
          ar: "بين المناطق يقرر الجدار بالقواعد: موظف لخادم ويب نعم، لضيوف لا.",
          en: "Between zones the firewall rules decide: staff to web server yes, to guests no.",
        },
        nodeIndex: 2,
        payload: "Checked →",
      },
      {
        title: {
          ar: "4 · منطقة الخوادم (Server Zone)",
          en: "4 · Server Zone",
        },
        body: {
          ar: "VLAN 20 فرعية ضيقة بعناوين ثابتة موثقة للخوادم.",
          en: "VLAN 20, a narrow subnet with documented static server addresses.",
        },
        nodeIndex: 3,
        payload: "Delivered ✓",
      },
      {
        title: {
          ar: "5 · السجل (Log)",
          en: "5 · Log",
        },
        body: {
          ar: "عبور المناطق يُسجل؛ العنوان وحده يخبر المحقق بالمنطقة والدور.",
          en: "Zone crossings are logged; the address alone tells the investigator zone and role.",
        },
        nodeIndex: 4,
        payload: "Logged ✓",
      },
    ],
  },
  "network-security/wireshark-packet-analysis": {
    title: {
      ar: "محاكاة: حزمة تحت مجهر Wireshark",
      en: "Simulation: a packet under the Wireshark microscope",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الواجهة (Interface)",
          en: "Interface",
        },
        role: {
          ar: "من أين تلتقط؟",
          en: "Capture where?",
        },
        detail: {
          ar: "واجهة المختبر المعزول فقط؛ التحقق من الاسم والعنوان قبل البدء.",
          en: "The isolated lab interface only; verify name and address first.",
        },
        examples: ["eth0 lab"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الحزمة (Packet)",
          en: "Packet",
        },
        role: {
          ar: "ماذا وصل؟",
          en: "What arrived?",
        },
        detail: {
          ar: "سطر واحد بزمن ومصدر ووجهة وبروتوكول وطول ومعلومة.",
          en: "One line: time, source, destination, protocol, length, info.",
        },
        examples: ["No. Time Source"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الطبقات (Layers)",
          en: "Layers",
        },
        role: {
          ar: "ما داخلها؟",
          en: "What is inside?",
        },
        detail: {
          ar: "Ethernet ثم IP ثم TCP/UDP ثم التطبيق مفكوكة بالترتيب.",
          en: "Ethernet, IP, TCP/UDP, application unwrapped in order.",
        },
        examples: ["Frame", "IP", "TCP"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الفلتر (Filter)",
          en: "Filter",
        },
        role: {
          ar: "ما الذي يهم؟",
          en: "What matters?",
        },
        detail: {
          ar: "فلتر عرض يضيّق آلاف الحزم إلى المحادثة المطلوبة.",
          en: "A display filter narrows thousands of packets to the wanted conversation.",
        },
        examples: ["dns", "tcp.port==443"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الاستنتاج (Conclusion)",
          en: "Conclusion",
        },
        role: {
          ar: "ما القرار؟",
          en: "What decision?",
        },
        detail: {
          ar: "توثيق pcap بسؤال وملاحظة واستنتاج قابل للمراجعة.",
          en: "Document the pcap with question, note, reviewable conclusion.",
        },
        examples: ["pcap", "notes"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الواجهة (Interface)",
          en: "1 · Interface",
        },
        body: {
          ar: "واجهة المختبر المعزول فقط؛ التحقق من الاسم والعنوان قبل البدء.",
          en: "The isolated lab interface only; verify name and address first.",
        },
        nodeIndex: 0,
        payload: "Capture ▶",
      },
      {
        title: {
          ar: "2 · الحزمة (Packet)",
          en: "2 · Packet",
        },
        body: {
          ar: "سطر واحد بزمن ومصدر ووجهة وبروتوكول وطول ومعلومة.",
          en: "One line: time, source, destination, protocol, length, info.",
        },
        nodeIndex: 1,
        payload: "Packet →",
      },
      {
        title: {
          ar: "3 · الطبقات (Layers)",
          en: "3 · Layers",
        },
        body: {
          ar: "Ethernet ثم IP ثم TCP/UDP ثم التطبيق مفكوكة بالترتيب.",
          en: "Ethernet, IP, TCP/UDP, application unwrapped in order.",
        },
        nodeIndex: 2,
        payload: "Unwrap →",
      },
      {
        title: {
          ar: "4 · الفلتر (Filter)",
          en: "4 · Filter",
        },
        body: {
          ar: "فلتر عرض يضيّق آلاف الحزم إلى المحادثة المطلوبة.",
          en: "A display filter narrows thousands of packets to the wanted conversation.",
        },
        nodeIndex: 3,
        payload: "Filter →",
      },
      {
        title: {
          ar: "5 · الاستنتاج (Conclusion)",
          en: "5 · Conclusion",
        },
        body: {
          ar: "توثيق pcap بسؤال وملاحظة واستنتاج قابل للمراجعة.",
          en: "Document the pcap with question, note, reviewable conclusion.",
        },
        nodeIndex: 4,
        payload: "Saved ✓",
      },
    ],
  },
  "network-security/tcpdump-cli-capture": {
    title: {
      ar: "محاكاة: حزمة في سطر tcpdump",
      en: "Simulation: a packet in one tcpdump line",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الأمر والفلتر (Command & Filter)",
          en: "Command & Filter",
        },
        role: {
          ar: "ماذا تسمع؟",
          en: "What do you hear?",
        },
        detail: {
          ar: "واجهة وعدّ وفلتر BPF يحددون الالتقاط قبل بدئه داخل المختبر.",
          en: "Interface, count, and BPF filter bound the capture before it starts in the lab.",
        },
        examples: ["-i eth0", "-c 5"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "السطر (Line)",
          en: "Line",
        },
        role: {
          ar: "ماذا حدث؟",
          en: "What happened?",
        },
        detail: {
          ar: "زمن ومصدر ووجهة وأعلام وطول في سطر واحد مضغوط.",
          en: "Time, source, destination, flags, length in one compressed line.",
        },
        examples: ["[S]", "[P.]"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الحفظ (Save)",
          en: "Save",
        },
        role: {
          ar: "أين يذهب؟",
          en: "Where to?",
        },
        detail: {
          ar: "‎-w‎ يحفظ pcap خامًا للتحليل اللاحق دون إغراق الشاشة.",
          en: "-w saves raw pcap for later analysis without flooding the screen.",
        },
        examples: ["-w lab.pcap"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "القراءة (Read)",
          en: "Read",
        },
        role: {
          ar: "كيف يُراجع؟",
          en: "How reviewed?",
        },
        detail: {
          ar: "‎-r‎ مع ‎-n‎ يقرأ الملف أرقامًا بلا حركة جانبية.",
          en: "-r with -n reads the file numerically with no side traffic.",
        },
        examples: ["-r", "-n"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "التحليل الغني (Rich Analysis)",
          en: "Rich Analysis",
        },
        role: {
          ar: "أين يُفكك؟",
          en: "Where unwrapped?",
        },
        detail: {
          ar: "الملف نفسه يفتح في Wireshark بطبقات وفلاتر عرض كاملة.",
          en: "The same file opens in Wireshark with full layers and display filters.",
        },
        examples: ["Wireshark"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأمر والفلتر (Command & Filter)",
          en: "1 · Command & Filter",
        },
        body: {
          ar: "واجهة وعدّ وفلتر BPF يحددون الالتقاط قبل بدئه داخل المختبر.",
          en: "Interface, count, and BPF filter bound the capture before it starts in the lab.",
        },
        nodeIndex: 0,
        payload: "Listen ▶",
      },
      {
        title: {
          ar: "2 · السطر (Line)",
          en: "2 · Line",
        },
        body: {
          ar: "زمن ومصدر ووجهة وأعلام وطول في سطر واحد مضغوط.",
          en: "Time, source, destination, flags, length in one compressed line.",
        },
        nodeIndex: 1,
        payload: "Line →",
      },
      {
        title: {
          ar: "3 · الحفظ (Save)",
          en: "3 · Save",
        },
        body: {
          ar: "‎-w‎ يحفظ pcap خامًا للتحليل اللاحق دون إغراق الشاشة.",
          en: "-w saves raw pcap for later analysis without flooding the screen.",
        },
        nodeIndex: 2,
        payload: "Saved →",
      },
      {
        title: {
          ar: "4 · القراءة (Read)",
          en: "4 · Read",
        },
        body: {
          ar: "‎-r‎ مع ‎-n‎ يقرأ الملف أرقامًا بلا حركة جانبية.",
          en: "-r with -n reads the file numerically with no side traffic.",
        },
        nodeIndex: 3,
        payload: "Read →",
      },
      {
        title: {
          ar: "5 · التحليل الغني (Rich Analysis)",
          en: "5 · Rich Analysis",
        },
        body: {
          ar: "الملف نفسه يفتح في Wireshark بطبقات وفلاتر عرض كاملة.",
          en: "The same file opens in Wireshark with full layers and display filters.",
        },
        nodeIndex: 4,
        payload: "Analyzed ✓",
      },
    ],
  },
  "network-security/protocol-attacks-defense-threat-modeling": {
    title: {
      ar: "محاكاة: ادعاء ARP يمر بحمايات المحول",
      en: "Simulation: an ARP claim through switch protections",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الادعاء (Claim)",
          en: "Claim",
        },
        role: {
          ar: "من يدّعي؟",
          en: "Who claims?",
        },
        detail: {
          ar: "جهاز يدّعي أنه البوابة بMAC جديد؛ ARP الأصلي يصدق بلا سؤال.",
          en: "A device claims to be the gateway with a new MAC; classic ARP believes without asking.",
        },
        examples: ["ARP reply"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "جدول الربط (Binding Table)",
          en: "Binding Table",
        },
        role: {
          ar: "ما الموثوق؟",
          en: "What is trusted?",
        },
        detail: {
          ar: "DHCP Snooping بنى جدول IP-MAC-منفذ من معاملات شرعية.",
          en: "DHCP snooping built an IP-MAC-port table from legitimate transactions.",
        },
        examples: ["Snooping"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الفحص DAI (Inspection)",
          en: "Inspection",
        },
        role: {
          ar: "هل يطابق؟",
          en: "Does it match?",
        },
        detail: {
          ar: "DAI يقارن الادعاء بالجدول؛ اختلاف يعني إسقاطًا وتسجيلًا.",
          en: "DAI compares the claim to the table; mismatch means drop and log.",
        },
        examples: ["DAI"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "المنفذ (Port)",
          en: "Port",
        },
        role: {
          ar: "كم جهازًا؟",
          en: "How many devices?",
        },
        detail: {
          ar: "Port Security يحدد MAC لكل منفذ فيمنع التجويع والتنكر الجماعي.",
          en: "Port security limits MACs per port, blocking starvation and mass disguise.",
        },
        examples: ["Port Security"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "التنبيه (Alert)",
          en: "Alert",
        },
        role: {
          ar: "من يعلم؟",
          en: "Who learns?",
        },
        detail: {
          ar: "الإسقاط يُسجل ويُنبه؛ الحماية الصامتة بلا رؤية نصف حماية.",
          en: "Drops are logged and alerted; silent protection without visibility is half protection.",
        },
        examples: ["Syslog", "SIEM"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الادعاء (Claim)",
          en: "1 · Claim",
        },
        body: {
          ar: "جهاز يدّعي أنه البوابة بMAC جديد؛ ARP الأصلي يصدق بلا سؤال.",
          en: "A device claims to be the gateway with a new MAC; classic ARP believes without asking.",
        },
        nodeIndex: 0,
        payload: "Claim →",
      },
      {
        title: {
          ar: "2 · جدول الربط (Binding Table)",
          en: "2 · Binding Table",
        },
        body: {
          ar: "DHCP Snooping بنى جدول IP-MAC-منفذ من معاملات شرعية.",
          en: "DHCP snooping built an IP-MAC-port table from legitimate transactions.",
        },
        nodeIndex: 1,
        payload: "Check →",
      },
      {
        title: {
          ar: "3 · الفحص DAI (Inspection)",
          en: "3 · Inspection",
        },
        body: {
          ar: "DAI يقارن الادعاء بالجدول؛ اختلاف يعني إسقاطًا وتسجيلًا.",
          en: "DAI compares the claim to the table; mismatch means drop and log.",
        },
        nodeIndex: 2,
        payload: "Verdict →",
      },
      {
        title: {
          ar: "4 · المنفذ (Port)",
          en: "4 · Port",
        },
        body: {
          ar: "Port Security يحدد MAC لكل منفذ فيمنع التجويع والتنكر الجماعي.",
          en: "Port security limits MACs per port, blocking starvation and mass disguise.",
        },
        nodeIndex: 3,
        payload: "Limit →",
      },
      {
        title: {
          ar: "5 · التنبيه (Alert)",
          en: "5 · Alert",
        },
        body: {
          ar: "الإسقاط يُسجل ويُنبه؛ الحماية الصامتة بلا رؤية نصف حماية.",
          en: "Drops are logged and alerted; silent protection without visibility is half protection.",
        },
        nodeIndex: 4,
        payload: "Alert ✓",
      },
    ],
  },
  "network-security/firewall-fundamentals-stateful": {
    title: {
      ar: "محاكاة: حزمة أمام حارس الجدار",
      en: "Simulation: a packet before the firewall guard",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحزمة (Packet)",
          en: "Packet",
        },
        role: {
          ar: "من أين وإلى أين؟",
          en: "From where to where?",
        },
        detail: {
          ar: "مصدر ووجهة ومنفذ وبروتوكول واتجاه: خمسة أسئلة القرار.",
          en: "Source, destination, port, protocol, direction: five decision questions.",
        },
        examples: ["10.10.10.10", "443"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "القواعد (Rules)",
          en: "Rules",
        },
        role: {
          ar: "ما السياسة؟",
          en: "What policy?",
        },
        detail: {
          ar: "قواعد مرتبة أول تطابق يفوز؛ الأخص قبل الأعم.",
          en: "Ordered rules, first match wins; specific before general.",
        },
        examples: ["Allow", "Deny"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "هل هي متوقعة؟",
          en: "Is it expected?",
        },
        detail: {
          ar: "جدول الحالة يعرف إن كانت ردًا لطلب شرعي سابق.",
          en: "The state table knows if it replies to a prior legitimate request.",
        },
        examples: ["Established"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الحكم (Verdict)",
          en: "Verdict",
        },
        role: {
          ar: "تمر أم تُمنع؟",
          en: "Pass or blocked?",
        },
        detail: {
          ar: "سماح مسجل أو رفض أو إسقاط صامت بحسب المنطقة.",
          en: "Logged allow, reject, or silent drop by zone.",
        },
        examples: ["Allow", "Drop"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "السجل (Log)",
          en: "Log",
        },
        role: {
          ar: "من رأى؟",
          en: "Who saw?",
        },
        detail: {
          ar: "كل حكم مهم يُسجل للتدقيق والتحقيق لاحقًا.",
          en: "Every important verdict is logged for audit and investigation.",
        },
        examples: ["Syslog"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحزمة (Packet)",
          en: "1 · Packet",
        },
        body: {
          ar: "مصدر ووجهة ومنفذ وبروتوكول واتجاه: خمسة أسئلة القرار.",
          en: "Source, destination, port, protocol, direction: five decision questions.",
        },
        nodeIndex: 0,
        payload: "Arrive →",
      },
      {
        title: {
          ar: "2 · القواعد (Rules)",
          en: "2 · Rules",
        },
        body: {
          ar: "قواعد مرتبة أول تطابق يفوز؛ الأخص قبل الأعم.",
          en: "Ordered rules, first match wins; specific before general.",
        },
        nodeIndex: 1,
        payload: "Match →",
      },
      {
        title: {
          ar: "3 · الحالة (State)",
          en: "3 · State",
        },
        body: {
          ar: "جدول الحالة يعرف إن كانت ردًا لطلب شرعي سابق.",
          en: "The state table knows if it replies to a prior legitimate request.",
        },
        nodeIndex: 2,
        payload: "Check →",
      },
      {
        title: {
          ar: "4 · الحكم (Verdict)",
          en: "4 · Verdict",
        },
        body: {
          ar: "سماح مسجل أو رفض أو إسقاط صامت بحسب المنطقة.",
          en: "Logged allow, reject, or silent drop by zone.",
        },
        nodeIndex: 3,
        payload: "Verdict →",
      },
      {
        title: {
          ar: "5 · السجل (Log)",
          en: "5 · Log",
        },
        body: {
          ar: "كل حكم مهم يُسجل للتدقيق والتحقيق لاحقًا.",
          en: "Every important verdict is logged for audit and investigation.",
        },
        nodeIndex: 4,
        payload: "Logged ✓",
      },
    ],
  },
  "network-security/pfsense-lab-firewall": {
    title: {
      ar: "محاكاة: حزمة عبر بوابة pfSense",
      en: "Simulation: a packet through the pfSense gateway",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "واجهة الضيوف (Guest Interface)",
          en: "Guest Interface",
        },
        role: {
          ar: "من أين دخلت؟",
          en: "Where entered?",
        },
        detail: {
          ar: "الحركة تدخل واجهة منطقتها؛ هناك تُقرأ قواعدها.",
          en: "Traffic enters its zone interface; its rules are read there.",
        },
        examples: ["GUEST"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "القواعد والAliases",
          en: "Rules & Aliases",
        },
        role: {
          ar: "ما السياسة؟",
          en: "What policy?",
        },
        detail: {
          ar: "قواعد موثقة بأسماء مفهومة ورفض افتراضي في الأسفل.",
          en: "Documented named rules with default deny below.",
        },
        examples: ["Aliases"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "NAT والحالة (NAT & State)",
          en: "NAT & State",
        },
        role: {
          ar: "كيف تخرج وتعود؟",
          en: "How out and back?",
        },
        detail: {
          ar: "ترجمة عنوان وحالة اتصال تسمح للرد المتوقع فقط.",
          en: "Address translation plus state allowing only the expected reply.",
        },
        examples: ["NAT", "State"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الوجهة (Destination)",
          en: "Destination",
        },
        role: {
          ar: "إلى أين؟",
          en: "Where to?",
        },
        detail: {
          ar: "إنترنت معملي مسموح، خوادم داخلية ممنوعة للضيوف.",
          en: "Lab internet allowed; internal servers denied to guests.",
        },
        examples: ["DMZ", "LAN"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "السجل (Log)",
          en: "Log",
        },
        role: {
          ar: "ما الدليل؟",
          en: "What evidence?",
        },
        detail: {
          ar: "المنع والسماح المهم مسجلان بقاعدة وتوقيت.",
          en: "Important allows/blocks logged with rule and time.",
        },
        examples: ["Firewall Log"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · واجهة الضيوف (Guest Interface)",
          en: "1 · Guest Interface",
        },
        body: {
          ar: "الحركة تدخل واجهة منطقتها؛ هناك تُقرأ قواعدها.",
          en: "Traffic enters its zone interface; its rules are read there.",
        },
        nodeIndex: 0,
        payload: "Ingress →",
      },
      {
        title: {
          ar: "2 · القواعد والAliases",
          en: "2 · Rules & Aliases",
        },
        body: {
          ar: "قواعد موثقة بأسماء مفهومة ورفض افتراضي في الأسفل.",
          en: "Documented named rules with default deny below.",
        },
        nodeIndex: 1,
        payload: "Match →",
      },
      {
        title: {
          ar: "3 · NAT والحالة (NAT & State)",
          en: "3 · NAT & State",
        },
        body: {
          ar: "ترجمة عنوان وحالة اتصال تسمح للرد المتوقع فقط.",
          en: "Address translation plus state allowing only the expected reply.",
        },
        nodeIndex: 2,
        payload: "Translate →",
      },
      {
        title: {
          ar: "4 · الوجهة (Destination)",
          en: "4 · Destination",
        },
        body: {
          ar: "إنترنت معملي مسموح، خوادم داخلية ممنوعة للضيوف.",
          en: "Lab internet allowed; internal servers denied to guests.",
        },
        nodeIndex: 3,
        payload: "Route →",
      },
      {
        title: {
          ar: "5 · السجل (Log)",
          en: "5 · Log",
        },
        body: {
          ar: "المنع والسماح المهم مسجلان بقاعدة وتوقيت.",
          en: "Important allows/blocks logged with rule and time.",
        },
        nodeIndex: 4,
        payload: "Logged ✓",
      },
    ],
  },
  "network-security/ngfw-application-identity-inspection": {
    title: {
      ar: "محاكاة: حزمة 443 أمام NGFW",
      en: "Simulation: a 443 packet before the NGFW",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "التعريف (Identification)",
          en: "Identification",
        },
        role: {
          ar: "أي تطبيق؟",
          en: "Which app?",
        },
        detail: {
          ar: "App-ID يعرّف التطبيق بسلوكه رغم منفذ 443 المشترك.",
          en: "App-ID identifies the app by behavior despite shared 443.",
        },
        examples: ["App-ID"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الهوية (Identity)",
          en: "Identity",
        },
        role: {
          ar: "من المستخدم؟",
          en: "Which user?",
        },
        detail: {
          ar: "User-ID يربط الحركة بمجموعة دليل لا عنوان عابر.",
          en: "User-ID binds traffic to a directory group, not a transient address.",
        },
        examples: ["User-ID"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الفحص (Inspection)",
          en: "Inspection",
        },
        role: {
          ar: "ما المحتوى؟",
          en: "What content?",
        },
        detail: {
          ar: "IPS وفلترة URL ومكافحة برمجيات، وTLS بشفافية واستثناءات.",
          en: "IPS, URL filtering, anti-malware; TLS with transparency and exemptions.",
        },
        examples: ["IPS", "URL"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "السياسة (Policy)",
          en: "Policy",
        },
        role: {
          ar: "ما الحكم؟",
          en: "What verdict?",
        },
        detail: {
          ar: "سماح مفحوص أو حجب مسجل بحسب تطبيق وهوية وفئة.",
          en: "Inspected allow or logged block by app, identity, category.",
        },
        examples: ["Allow", "Block"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الضبط (Tuning)",
          en: "Tuning",
        },
        role: {
          ar: "هل أخطأ؟",
          en: "Did it err?",
        },
        detail: {
          ar: "إنذارات كاذبة تُراجع وتُضبط بلا إطفاء الحماية.",
          en: "False positives reviewed and tuned without disabling protection.",
        },
        examples: ["False +"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التعريف (Identification)",
          en: "1 · Identification",
        },
        body: {
          ar: "App-ID يعرّف التطبيق بسلوكه رغم منفذ 443 المشترك.",
          en: "App-ID identifies the app by behavior despite shared 443.",
        },
        nodeIndex: 0,
        payload: "Identify →",
      },
      {
        title: {
          ar: "2 · الهوية (Identity)",
          en: "2 · Identity",
        },
        body: {
          ar: "User-ID يربط الحركة بمجموعة دليل لا عنوان عابر.",
          en: "User-ID binds traffic to a directory group, not a transient address.",
        },
        nodeIndex: 1,
        payload: "Who →",
      },
      {
        title: {
          ar: "3 · الفحص (Inspection)",
          en: "3 · Inspection",
        },
        body: {
          ar: "IPS وفلترة URL ومكافحة برمجيات، وTLS بشفافية واستثناءات.",
          en: "IPS, URL filtering, anti-malware; TLS with transparency and exemptions.",
        },
        nodeIndex: 2,
        payload: "Inspect →",
      },
      {
        title: {
          ar: "4 · السياسة (Policy)",
          en: "4 · Policy",
        },
        body: {
          ar: "سماح مفحوص أو حجب مسجل بحسب تطبيق وهوية وفئة.",
          en: "Inspected allow or logged block by app, identity, category.",
        },
        nodeIndex: 3,
        payload: "Verdict →",
      },
      {
        title: {
          ar: "5 · الضبط (Tuning)",
          en: "5 · Tuning",
        },
        body: {
          ar: "إنذارات كاذبة تُراجع وتُضبط بلا إطفاء الحماية.",
          en: "False positives reviewed and tuned without disabling protection.",
        },
        nodeIndex: 4,
        payload: "Tune ✓",
      },
    ],
  },
  "network-security/segmentation-dmz-microsegmentation": {
    title: {
      ar: "محاكاة: مهاجم يحاول حركة جانبية",
      en: "Simulation: an attacker attempting lateral movement",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "جهاز ضيف (Guest Device)",
          en: "Guest Device",
        },
        role: {
          ar: "من أين بدأ؟",
          en: "Where from?",
        },
        detail: {
          ar: "جهاز زائر مصاب في منطقة ضيوف لا تثق بأحد داخليًا.",
          en: "Infected visitor device in a guest zone trusting no one internal.",
        },
        examples: ["Guests"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "بوابة المنطقة (Zone Gate)",
          en: "Zone Gate",
        },
        role: {
          ar: "هل يعبر؟",
          en: "May it cross?",
        },
        detail: {
          ar: "مصفوفة السياسة: ضيوف لخوادم رفض افتراضي مسجل.",
          en: "Policy matrix: guests to servers default deny, logged.",
        },
        examples: ["Default Deny"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "DMZ",
          en: "DMZ",
        },
        role: {
          ar: "ما المكشوف؟",
          en: "What is exposed?",
        },
        detail: {
          ar: "ويب مكشوف معزول بقنوات ضيقة لا يفتح الداخل.",
          en: "Exposed web isolated with narrow channels, not opening inside.",
        },
        examples: ["Web", "Mail"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "التجزئة الدقيقة (Microsegment)",
          en: "Microsegment",
        },
        role: {
          ar: "حول العبء؟",
          en: "Around workload?",
        },
        detail: {
          ar: "قاعدة البيانات تقبل من التطبيق فقط حتى داخل المنطقة.",
          en: "Database accepts app only even within the zone.",
        },
        examples: ["5432 app only"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "التنبيه (Alert)",
          en: "Alert",
        },
        role: {
          ar: "من علم؟",
          en: "Who learned?",
        },
        detail: {
          ar: "محاولة العبور مسجلة ومنبهة قبل أن تصبح حادثًا.",
          en: "Crossing attempt logged and alerted before becoming an incident.",
        },
        examples: ["SIEM"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جهاز ضيف (Guest Device)",
          en: "1 · Guest Device",
        },
        body: {
          ar: "جهاز زائر مصاب في منطقة ضيوف لا تثق بأحد داخليًا.",
          en: "Infected visitor device in a guest zone trusting no one internal.",
        },
        nodeIndex: 0,
        payload: "Start →",
      },
      {
        title: {
          ar: "2 · بوابة المنطقة (Zone Gate)",
          en: "2 · Zone Gate",
        },
        body: {
          ar: "مصفوفة السياسة: ضيوف لخوادم رفض افتراضي مسجل.",
          en: "Policy matrix: guests to servers default deny, logged.",
        },
        nodeIndex: 1,
        payload: "Blocked ✕",
      },
      {
        title: {
          ar: "3 · DMZ",
          en: "3 · DMZ",
        },
        body: {
          ar: "ويب مكشوف معزول بقنوات ضيقة لا يفتح الداخل.",
          en: "Exposed web isolated with narrow channels, not opening inside.",
        },
        nodeIndex: 2,
        payload: "Isolated →",
      },
      {
        title: {
          ar: "4 · التجزئة الدقيقة (Microsegment)",
          en: "4 · Microsegment",
        },
        body: {
          ar: "قاعدة البيانات تقبل من التطبيق فقط حتى داخل المنطقة.",
          en: "Database accepts app only even within the zone.",
        },
        nodeIndex: 3,
        payload: "Guarded →",
      },
      {
        title: {
          ar: "5 · التنبيه (Alert)",
          en: "5 · Alert",
        },
        body: {
          ar: "محاولة العبور مسجلة ومنبهة قبل أن تصبح حادثًا.",
          en: "Crossing attempt logged and alerted before becoming an incident.",
        },
        nodeIndex: 4,
        payload: "Alert ✓",
      },
    ],
  },
  "network-security/nac-8021x-identity-access": {
    title: {
      ar: "محاكاة: جهاز يطلب دخول الشبكة",
      en: "Simulation: a device requesting network entry",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الطالب (Supplicant)",
          en: "Supplicant",
        },
        role: {
          ar: "من أنت؟",
          en: "Who are you?",
        },
        detail: {
          ar: "برنامج الجهاز يقدم هوية وشهادة EAP-TLS للمحول.",
          en: "Device software presents identity and EAP-TLS certificate to the switch.",
        },
        examples: ["EAP-TLS"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "المصدّق (Authenticator)",
          en: "Authenticator",
        },
        role: {
          ar: "من يقرر؟",
          en: "Who decides?",
        },
        detail: {
          ar: "المحول يمرر الطلب لRADIUS والمنفذ مقفل أثناء القرار.",
          en: "Switch passes request to RADIUS while port stays locked.",
        },
        examples: ["802.1X"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "RADIUS",
          en: "RADIUS",
        },
        role: {
          ar: "هل تُقبل؟",
          en: "Accepted?",
        },
        detail: {
          ar: "يتحقق شهادة ودليلًا ويرد قبولًا بVLAN وسياسة أو رفضًا لعزل.",
          en: "Checks certificate/directory, replies accept with VLAN/policy or reject to quarantine.",
        },
        examples: ["Accept VLAN10"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "المنفذ وVLAN",
          en: "Port & VLAN",
        },
        role: {
          ar: "أين تفتح؟",
          en: "Where open?",
        },
        detail: {
          ar: "المنفذ يفتح في VLAN الهوية فقط لا الشبكة كلها.",
          en: "Port opens only in the identity's VLAN, not the whole network.",
        },
        examples: ["Dynamic VLAN"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "السجل والوضعية (Log & Posture)",
          en: "Log & Posture",
        },
        role: {
          ar: "هل تبقى موثوقًا؟",
          en: "Stay trusted?",
        },
        detail: {
          ar: "وضعية جهاز وسجل وصول يراقبان استمرار الثقة.",
          en: "Device posture and access logs monitor continuing trust.",
        },
        examples: ["NAC"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الطالب (Supplicant)",
          en: "1 · Supplicant",
        },
        body: {
          ar: "برنامج الجهاز يقدم هوية وشهادة EAP-TLS للمحول.",
          en: "Device software presents identity and EAP-TLS certificate to the switch.",
        },
        nodeIndex: 0,
        payload: "Identity →",
      },
      {
        title: {
          ar: "2 · المصدّق (Authenticator)",
          en: "2 · Authenticator",
        },
        body: {
          ar: "المحول يمرر الطلب لRADIUS والمنفذ مقفل أثناء القرار.",
          en: "Switch passes request to RADIUS while port stays locked.",
        },
        nodeIndex: 1,
        payload: "Ask →",
      },
      {
        title: {
          ar: "3 · RADIUS",
          en: "3 · RADIUS",
        },
        body: {
          ar: "يتحقق شهادة ودليلًا ويرد قبولًا بVLAN وسياسة أو رفضًا لعزل.",
          en: "Checks certificate/directory, replies accept with VLAN/policy or reject to quarantine.",
        },
        nodeIndex: 2,
        payload: "Decide →",
      },
      {
        title: {
          ar: "4 · المنفذ وVLAN",
          en: "4 · Port & VLAN",
        },
        body: {
          ar: "المنفذ يفتح في VLAN الهوية فقط لا الشبكة كلها.",
          en: "Port opens only in the identity's VLAN, not the whole network.",
        },
        nodeIndex: 3,
        payload: "Open →",
      },
      {
        title: {
          ar: "5 · السجل والوضعية (Log & Posture)",
          en: "5 · Log & Posture",
        },
        body: {
          ar: "وضعية جهاز وسجل وصول يراقبان استمرار الثقة.",
          en: "Device posture and access logs monitor continuing trust.",
        },
        nodeIndex: 4,
        payload: "Watch ✓",
      },
    ],
  },
  "network-security/wireless-security-wpa3-enterprise": {
    title: {
      ar: "محاكاة: جهاز ينضم لشبكة لاسلكية",
      en: "Simulation: a device joining wireless",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الإعلان (Beacon)",
          en: "Beacon",
        },
        role: {
          ar: "ما الشبكات؟",
          en: "What networks?",
        },
        detail: {
          ar: "نقطة الوصول تعلن SSID وقدرات أمنها؛ الاسم ليس سرًا.",
          en: "AP advertises SSID and security capabilities; name is not a secret.",
        },
        examples: ["SSID", "WPA3"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "المصادقة (Authentication)",
          en: "Authentication",
        },
        role: {
          ar: "من أنت؟",
          en: "Who are you?",
        },
        detail: {
          ar: "SAE لكلمة قوية أو 802.1X هوية فردية عبر RADIUS.",
          en: "SAE for strong passphrase or 802.1X individual identity via RADIUS.",
        },
        examples: ["SAE", "802.1X"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "المفاتيح (Keys)",
          en: "Keys",
        },
        role: {
          ar: "كيف يُشفر؟",
          en: "How encrypted?",
        },
        detail: {
          ar: "مفاتيح جلسة فريدة لكل جهاز؛ هواء مشترك ومحتوى خاص.",
          en: "Unique session keys per device; shared air, private content.",
        },
        examples: ["Session keys"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "VLAN والسياسة",
          en: "VLAN & Policy",
        },
        role: {
          ar: "أين تضع؟",
          en: "Where placed?",
        },
        detail: {
          ar: "موظف لداخلي محدد، ضيف لإنترنت معزول العملاء.",
          en: "Staff to defined internal; guest to client-isolated internet.",
        },
        examples: ["VLAN10", "VLAN30"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "المراقبة (Monitoring)",
          en: "Monitoring",
        },
        role: {
          ar: "هل مارقة؟",
          en: "Any rogue?",
        },
        detail: {
          ar: "مسح دوري يقارن BSSID بالجرد المعروف وينبه للغريب.",
          en: "Periodic survey compares BSSIDs to known inventory, alerts on strangers.",
        },
        examples: ["BSSID"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الإعلان (Beacon)",
          en: "1 · Beacon",
        },
        body: {
          ar: "نقطة الوصول تعلن SSID وقدرات أمنها؛ الاسم ليس سرًا.",
          en: "AP advertises SSID and security capabilities; name is not a secret.",
        },
        nodeIndex: 0,
        payload: "Beacon →",
      },
      {
        title: {
          ar: "2 · المصادقة (Authentication)",
          en: "2 · Authentication",
        },
        body: {
          ar: "SAE لكلمة قوية أو 802.1X هوية فردية عبر RADIUS.",
          en: "SAE for strong passphrase or 802.1X individual identity via RADIUS.",
        },
        nodeIndex: 1,
        payload: "Auth →",
      },
      {
        title: {
          ar: "3 · المفاتيح (Keys)",
          en: "3 · Keys",
        },
        body: {
          ar: "مفاتيح جلسة فريدة لكل جهاز؛ هواء مشترك ومحتوى خاص.",
          en: "Unique session keys per device; shared air, private content.",
        },
        nodeIndex: 2,
        payload: "Encrypt →",
      },
      {
        title: {
          ar: "4 · VLAN والسياسة",
          en: "4 · VLAN & Policy",
        },
        body: {
          ar: "موظف لداخلي محدد، ضيف لإنترنت معزول العملاء.",
          en: "Staff to defined internal; guest to client-isolated internet.",
        },
        nodeIndex: 3,
        payload: "Place →",
      },
      {
        title: {
          ar: "5 · المراقبة (Monitoring)",
          en: "5 · Monitoring",
        },
        body: {
          ar: "مسح دوري يقارن BSSID بالجرد المعروف وينبه للغريب.",
          en: "Periodic survey compares BSSIDs to known inventory, alerts on strangers.",
        },
        nodeIndex: 4,
        payload: "Watch ✓",
      },
    ],
  },
  "network-security/ids-ips-detection-foundations": {
    title: {
      ar: "محاكاة: حركة مريبة أمام حساس كشف",
      en: "Simulation: suspicious traffic before a detection sensor",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحركة (Traffic)",
          en: "Traffic",
        },
        role: {
          ar: "ماذا يمر؟",
          en: "What passes?",
        },
        detail: {
          ar: "نسخة SPAN أو مرور Inline يصل الحساس بحسب الموضع.",
          en: "SPAN copy or inline pass reaches sensor by placement.",
        },
        examples: ["SPAN", "Inline"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "المطابقة (Matching)",
          en: "Matching",
        },
        role: {
          ar: "معروف أم شاذ؟",
          en: "Known or anomalous?",
        },
        detail: {
          ar: "توقيع يطابق نمطًا معروفًا أو شذوذ ينحرف عن أساس.",
          en: "Signature matches known pattern or anomaly deviates from baseline.",
        },
        examples: ["Signature", "Anomaly"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "التنبيه (Alert)",
          en: "Alert",
        },
        role: {
          ar: "ما السياق؟",
          en: "What context?",
        },
        detail: {
          ar: "أصل ووجهة وقاعدة وخطورة في سطر قرار واحد.",
          en: "Asset, destination, rule, severity in one decision line.",
        },
        examples: ["sid", "priority"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الحكم (Verdict)",
          en: "Verdict",
        },
        role: {
          ar: "ينبه أم يمنع؟",
          en: "Alert or block?",
        },
        detail: {
          ar: "IDS ينبه فقط؛ IPS مضبوط يسقط الخبيث فورًا.",
          en: "IDS only alerts; tuned IPS drops malicious instantly.",
        },
        examples: ["IDS", "IPS"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "التحقيق والضبط",
          en: "Investigate & Tune",
        },
        role: {
          ar: "ماذا بعد؟",
          en: "What next?",
        },
        detail: {
          ar: "فرز بسياق وتوثيق قرار وضبط قاعدة بلا إعماء.",
          en: "Context triage, documented decision, rule tuning without blinding.",
        },
        examples: ["Triage"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحركة (Traffic)",
          en: "1 · Traffic",
        },
        body: {
          ar: "نسخة SPAN أو مرور Inline يصل الحساس بحسب الموضع.",
          en: "SPAN copy or inline pass reaches sensor by placement.",
        },
        nodeIndex: 0,
        payload: "Traffic →",
      },
      {
        title: {
          ar: "2 · المطابقة (Matching)",
          en: "2 · Matching",
        },
        body: {
          ar: "توقيع يطابق نمطًا معروفًا أو شذوذ ينحرف عن أساس.",
          en: "Signature matches known pattern or anomaly deviates from baseline.",
        },
        nodeIndex: 1,
        payload: "Match →",
      },
      {
        title: {
          ar: "3 · التنبيه (Alert)",
          en: "3 · Alert",
        },
        body: {
          ar: "أصل ووجهة وقاعدة وخطورة في سطر قرار واحد.",
          en: "Asset, destination, rule, severity in one decision line.",
        },
        nodeIndex: 2,
        payload: "Alert →",
      },
      {
        title: {
          ar: "4 · الحكم (Verdict)",
          en: "4 · Verdict",
        },
        body: {
          ar: "IDS ينبه فقط؛ IPS مضبوط يسقط الخبيث فورًا.",
          en: "IDS only alerts; tuned IPS drops malicious instantly.",
        },
        nodeIndex: 3,
        payload: "Verdict →",
      },
      {
        title: {
          ar: "5 · التحقيق والضبط",
          en: "5 · Investigate & Tune",
        },
        body: {
          ar: "فرز بسياق وتوثيق قرار وضبط قاعدة بلا إعماء.",
          en: "Context triage, documented decision, rule tuning without blinding.",
        },
        nodeIndex: 4,
        payload: "Learn ✓",
      },
    ],
  },
  "network-security/snort-rules-lab": {
    title: {
      ar: "محاكاة: حزمة أمام قاعدة Snort",
      en: "Simulation: a packet before a Snort rule",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الترويسة (Header)",
          en: "Header",
        },
        role: {
          ar: "من إلى من؟",
          en: "Who to whom?",
        },
        detail: {
          ar: "فعل وبروتوكول ومصدر ووجهة ومنافذ واتجاه يرشحون أولًا.",
          en: "Action, protocol, source, destination, ports, direction filter first.",
        },
        examples: ["alert icmp"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الخيارات (Options)",
          en: "Options",
        },
        role: {
          ar: "ما الشرط؟",
          en: "What condition?",
        },
        detail: {
          ar: "محتوى وعتبات ورسالة ومعرف يضيّقون القرار.",
          en: "Content, thresholds, message, id narrow the decision.",
        },
        examples: ["content", "sid"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "المطابقة (Match)",
          en: "Match",
        },
        role: {
          ar: "هل طابقت؟",
          en: "Matched?",
        },
        detail: {
          ar: "حزمة معملية مولدة تطابق الشرط الضيق أو تصمت القاعدة.",
          en: "Self-generated lab packet matches narrow condition or rule stays silent.",
        },
        examples: ["Match"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "التنبيه (Alert)",
          en: "Alert",
        },
        role: {
          ar: "ما الرسالة؟",
          en: "What message?",
        },
        detail: {
          ar: "رسالة واضحة بأصل وحدث ومعرف لفرز سريع.",
          en: "Clear message with asset, event, id for fast triage.",
        },
        examples: ["LAB ping"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الضبط (Tuning)",
          en: "Tuning",
        },
        role: {
          ar: "صاخبة؟",
          en: "Noisy?",
        },
        detail: {
          ar: "تنبيهات شرعية متكررة تضيّق شروطًا بتوثيق.",
          en: "Repeated legitimate alerts narrow conditions with documentation.",
        },
        examples: ["Narrow"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الترويسة (Header)",
          en: "1 · Header",
        },
        body: {
          ar: "فعل وبروتوكول ومصدر ووجهة ومنافذ واتجاه يرشحون أولًا.",
          en: "Action, protocol, source, destination, ports, direction filter first.",
        },
        nodeIndex: 0,
        payload: "Header →",
      },
      {
        title: {
          ar: "2 · الخيارات (Options)",
          en: "2 · Options",
        },
        body: {
          ar: "محتوى وعتبات ورسالة ومعرف يضيّقون القرار.",
          en: "Content, thresholds, message, id narrow the decision.",
        },
        nodeIndex: 1,
        payload: "Options →",
      },
      {
        title: {
          ar: "3 · المطابقة (Match)",
          en: "3 · Match",
        },
        body: {
          ar: "حزمة معملية مولدة تطابق الشرط الضيق أو تصمت القاعدة.",
          en: "Self-generated lab packet matches narrow condition or rule stays silent.",
        },
        nodeIndex: 2,
        payload: "Match →",
      },
      {
        title: {
          ar: "4 · التنبيه (Alert)",
          en: "4 · Alert",
        },
        body: {
          ar: "رسالة واضحة بأصل وحدث ومعرف لفرز سريع.",
          en: "Clear message with asset, event, id for fast triage.",
        },
        nodeIndex: 3,
        payload: "Alert →",
      },
      {
        title: {
          ar: "5 · الضبط (Tuning)",
          en: "5 · Tuning",
        },
        body: {
          ar: "تنبيهات شرعية متكررة تضيّق شروطًا بتوثيق.",
          en: "Repeated legitimate alerts narrow conditions with documentation.",
        },
        nodeIndex: 4,
        payload: "Tune ✓",
      },
    ],
  },
  "network-security/suricata-ids-ips-eve": {
    title: {
      ar: "محاكاة: حركة عبر حساس Suricata إلى EVE",
      en: "Simulation: traffic through Suricata sensor to EVE",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الالتقاط (Capture)",
          en: "Capture",
        },
        role: {
          ar: "ماذا يدخل؟",
          en: "What enters?",
        },
        detail: {
          ar: "واجهة أو pcap معملي يغذي محركًا متعدد الخيوط.",
          en: "Lab interface/pcap feeds a multi-threaded engine.",
        },
        examples: ["AF_PACKET", "pcap"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الفهم (Decode)",
          en: "Decode",
        },
        role: {
          ar: "أي بروتوكول؟",
          en: "Which protocol?",
        },
        detail: {
          ar: "فك تطبيق عميق: DNS وHTTP وTLS وتدفقات.",
          en: "Deep app decode: DNS, HTTP, TLS, flows.",
        },
        examples: ["App-layer"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "القواعد (Rules)",
          en: "Rules",
        },
        role: {
          ar: "ما يطابق؟",
          en: "What matches?",
        },
        detail: {
          ar: "قواعد مضبوطة بفئات تنبه أو تسقط بحسب النشر.",
          en: "Category-tuned rules alert or drop by deployment.",
        },
        examples: ["Signatures"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "EVE JSON",
          en: "EVE JSON",
        },
        role: {
          ar: "ما يخرج؟",
          en: "What exits?",
        },
        detail: {
          ar: "سطر JSON لكل حدث بزمن وأطراف ونوع وتفاصيل.",
          en: "One JSON line per event with time/endpoints/type/details.",
        },
        examples: ["eve.json"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الفرز والربط (Triage)",
          en: "Triage",
        },
        role: {
          ar: "من يقرأ؟",
          en: "Who reads?",
        },
        detail: {
          ar: "jq فرزًا سريعًا وSIEM ربطًا واسعًا بإشارات أخرى.",
          en: "jq for fast triage, SIEM for wide signal correlation.",
        },
        examples: ["jq", "SIEM"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الالتقاط (Capture)",
          en: "1 · Capture",
        },
        body: {
          ar: "واجهة أو pcap معملي يغذي محركًا متعدد الخيوط.",
          en: "Lab interface/pcap feeds a multi-threaded engine.",
        },
        nodeIndex: 0,
        payload: "Capture →",
      },
      {
        title: {
          ar: "2 · الفهم (Decode)",
          en: "2 · Decode",
        },
        body: {
          ar: "فك تطبيق عميق: DNS وHTTP وTLS وتدفقات.",
          en: "Deep app decode: DNS, HTTP, TLS, flows.",
        },
        nodeIndex: 1,
        payload: "Decode →",
      },
      {
        title: {
          ar: "3 · القواعد (Rules)",
          en: "3 · Rules",
        },
        body: {
          ar: "قواعد مضبوطة بفئات تنبه أو تسقط بحسب النشر.",
          en: "Category-tuned rules alert or drop by deployment.",
        },
        nodeIndex: 2,
        payload: "Match →",
      },
      {
        title: {
          ar: "4 · EVE JSON",
          en: "4 · EVE JSON",
        },
        body: {
          ar: "سطر JSON لكل حدث بزمن وأطراف ونوع وتفاصيل.",
          en: "One JSON line per event with time/endpoints/type/details.",
        },
        nodeIndex: 3,
        payload: "Emit →",
      },
      {
        title: {
          ar: "5 · الفرز والربط (Triage)",
          en: "5 · Triage",
        },
        body: {
          ar: "jq فرزًا سريعًا وSIEM ربطًا واسعًا بإشارات أخرى.",
          en: "jq for fast triage, SIEM for wide signal correlation.",
        },
        nodeIndex: 4,
        payload: "Read ✓",
      },
    ],
  },
  "network-security/zeek-network-monitoring-logs": {
    title: {
      ar: "محاكاة: محادثة تتحول سجلات Zeek",
      en: "Simulation: a conversation becoming Zeek logs",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحركة (Traffic)",
          en: "Traffic",
        },
        role: {
          ar: "ماذا يمر؟",
          en: "What passes?",
        },
        detail: {
          ar: "حساس يرى حركة مختبر أو إنتاج مصرحة بموضع مدروس.",
          en: "Sensor sees authorized lab/production traffic at considered placement.",
        },
        examples: ["Sensor"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الفهم (Protocol Analysis)",
          en: "Protocol Analysis",
        },
        role: {
          ar: "أي بروتوكول؟",
          en: "Which protocol?",
        },
        detail: {
          ar: "Zeek يفك DNS وHTTP وTLS وملفات بمعنى لا بايتات فقط.",
          en: "Zeek decodes DNS/HTTP/TLS/files by meaning, not bytes only.",
        },
        examples: ["DNS", "TLS"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "السجلات (Logs)",
          en: "Logs",
        },
        role: {
          ar: "أين تُكتب؟",
          en: "Where written?",
        },
        detail: {
          ar: "conn وdns وhttp وssl سطور منظمة بزمن وuid.",
          en: "conn/dns/http/ssl structured lines with time and uid.",
        },
        examples: ["conn.log"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "السؤال (Question)",
          en: "Question",
        },
        role: {
          ar: "ماذا تسأل؟",
          en: "What ask?",
        },
        detail: {
          ar: "سؤال تحقيق مكتوب يختار سجلًا وأعمدة وفلترًا.",
          en: "Written investigation question chooses log, columns, filter.",
        },
        examples: ["zeek-cut"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "القصة (Story)",
          en: "Story",
        },
        role: {
          ar: "ما الاستنتاج؟",
          en: "What conclusion?",
        },
        detail: {
          ar: "uid يجمع خيوط محادثة لقرار تحقيق موثق.",
          en: "uid gathers conversation threads into documented investigation decision.",
        },
        examples: ["uid"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحركة (Traffic)",
          en: "1 · Traffic",
        },
        body: {
          ar: "حساس يرى حركة مختبر أو إنتاج مصرحة بموضع مدروس.",
          en: "Sensor sees authorized lab/production traffic at considered placement.",
        },
        nodeIndex: 0,
        payload: "Traffic →",
      },
      {
        title: {
          ar: "2 · الفهم (Protocol Analysis)",
          en: "2 · Protocol Analysis",
        },
        body: {
          ar: "Zeek يفك DNS وHTTP وTLS وملفات بمعنى لا بايتات فقط.",
          en: "Zeek decodes DNS/HTTP/TLS/files by meaning, not bytes only.",
        },
        nodeIndex: 1,
        payload: "Decode →",
      },
      {
        title: {
          ar: "3 · السجلات (Logs)",
          en: "3 · Logs",
        },
        body: {
          ar: "conn وdns وhttp وssl سطور منظمة بزمن وuid.",
          en: "conn/dns/http/ssl structured lines with time and uid.",
        },
        nodeIndex: 2,
        payload: "Log →",
      },
      {
        title: {
          ar: "4 · السؤال (Question)",
          en: "4 · Question",
        },
        body: {
          ar: "سؤال تحقيق مكتوب يختار سجلًا وأعمدة وفلترًا.",
          en: "Written investigation question chooses log, columns, filter.",
        },
        nodeIndex: 3,
        payload: "Ask →",
      },
      {
        title: {
          ar: "5 · القصة (Story)",
          en: "5 · Story",
        },
        body: {
          ar: "uid يجمع خيوط محادثة لقرار تحقيق موثق.",
          en: "uid gathers conversation threads into documented investigation decision.",
        },
        nodeIndex: 4,
        payload: "Story ✓",
      },
    ],
  },
  "network-security/vpn-ipsec-site-to-site": {
    title: {
      ar: "محاكاة: حزمة تعبر نفق IPsec",
      en: "Simulation: a packet crossing an IPsec tunnel",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الداخلية (Inner Packet)",
          en: "Inner Packet",
        },
        role: {
          ar: "من أين؟",
          en: "From where?",
        },
        detail: {
          ar: "حزمة شبكة فرع أ لشبكة فرع ب بعناوين خاصة.",
          en: "Branch A subnet packet to branch B subnet with private addresses.",
        },
        examples: ["10.10.10.10"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "المفاوضة (IKE)",
          en: "IKE",
        },
        role: {
          ar: "هل تثق البوابتان؟",
          en: "Gateways trust?",
        },
        detail: {
          ar: "هوية شهادة وخوارزميات ومفاتيح جلسة متفق عليها.",
          en: "Certificate identity, algorithms, agreed session keys.",
        },
        examples: ["IKEv2"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "التغليف والتشفير (ESP)",
          en: "ESP",
        },
        role: {
          ar: "كيف تسافر؟",
          en: "How travel?",
        },
        detail: {
          ar: "حزمة داخلية مغلفة مشفرة بسلامة داخل ESP.",
          en: "Inner packet encapsulated, encrypted, integrity-protected in ESP.",
        },
        examples: ["ESP"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "العبور (Transit)",
          en: "Transit",
        },
        role: {
          ar: "عبر ماذا؟",
          en: "Across what?",
        },
        detail: {
          ar: "شبكة غير موثوقة ترى بوابتين وحجمًا لا محتوى داخليًا.",
          en: "Untrusted network sees gateways/size, not inner content.",
        },
        examples: ["Internet"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الفك والسياسة (Decrypt & Policy)",
          en: "Decrypt & Policy",
        },
        role: {
          ar: "أين تصل؟",
          en: "Where land?",
        },
        detail: {
          ar: "بوابة ب تفك وتتحقق ثم جدار منطقة يقرر وجهتها الداخلية.",
          en: "Gateway B decrypts/verifies, then zone firewall decides inner destination.",
        },
        examples: ["Firewall"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الداخلية (Inner Packet)",
          en: "1 · Inner Packet",
        },
        body: {
          ar: "حزمة شبكة فرع أ لشبكة فرع ب بعناوين خاصة.",
          en: "Branch A subnet packet to branch B subnet with private addresses.",
        },
        nodeIndex: 0,
        payload: "Inner →",
      },
      {
        title: {
          ar: "2 · المفاوضة (IKE)",
          en: "2 · IKE",
        },
        body: {
          ar: "هوية شهادة وخوارزميات ومفاتيح جلسة متفق عليها.",
          en: "Certificate identity, algorithms, agreed session keys.",
        },
        nodeIndex: 1,
        payload: "Negotiate →",
      },
      {
        title: {
          ar: "3 · التغليف والتشفير (ESP)",
          en: "3 · ESP",
        },
        body: {
          ar: "حزمة داخلية مغلفة مشفرة بسلامة داخل ESP.",
          en: "Inner packet encapsulated, encrypted, integrity-protected in ESP.",
        },
        nodeIndex: 2,
        payload: "Encrypt →",
      },
      {
        title: {
          ar: "4 · العبور (Transit)",
          en: "4 · Transit",
        },
        body: {
          ar: "شبكة غير موثوقة ترى بوابتين وحجمًا لا محتوى داخليًا.",
          en: "Untrusted network sees gateways/size, not inner content.",
        },
        nodeIndex: 3,
        payload: "Cross →",
      },
      {
        title: {
          ar: "5 · الفك والسياسة (Decrypt & Policy)",
          en: "5 · Decrypt & Policy",
        },
        body: {
          ar: "بوابة ب تفك وتتحقق ثم جدار منطقة يقرر وجهتها الداخلية.",
          en: "Gateway B decrypts/verifies, then zone firewall decides inner destination.",
        },
        nodeIndex: 4,
        payload: "Deliver ✓",
      },
    ],
  },
  "network-security/remote-access-wireguard-openvpn-ztna": {
    title: {
      ar: "محاكاة: موظف متنقل يصل تطبيق عمل",
      en: "Simulation: roaming employee reaching a work app",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الهوية (Identity)",
          en: "Identity",
        },
        role: {
          ar: "من أنت؟",
          en: "Who are you?",
        },
        detail: {
          ar: "حساب وMFA عامل ثانٍ يثبتان مستخدمًا لا كلمة مسروقة فقط.",
          en: "Account plus MFA second factor prove user, not just stolen password.",
        },
        examples: ["MFA"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الجهاز (Device)",
          en: "Device",
        },
        role: {
          ar: "أي جهاز؟",
          en: "Which device?",
        },
        detail: {
          ar: "شهادة جهاز وتشفير قرص وتحديثات وضعية موثوقة.",
          en: "Device certificate, disk encryption, patched posture.",
        },
        examples: ["Cert", "Posture"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "النفق/ZTNA",
          en: "Tunnel/ZTNA",
        },
        role: {
          ar: "أي طريق؟",
          en: "Which path?",
        },
        detail: {
          ar: "WireGuard/OpenVPN شبكة مضبوطة أو ZTNA تطبيق واحد.",
          en: "WireGuard/OpenVPN controlled network or ZTNA one app.",
        },
        examples: ["WireGuard", "ZTNA"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "السياسة (Policy)",
          en: "Policy",
        },
        role: {
          ar: "ما المسموح؟",
          en: "What allowed?",
        },
        detail: {
          ar: "أقل امتياز وانتهاء جلسة قصير وسجل وصول.",
          en: "Least privilege, short session expiry, access log.",
        },
        examples: ["8h expiry"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الإلغاء (Revocation)",
          en: "Revocation",
        },
        role: {
          ar: "كيف يغلق؟",
          en: "How closes?",
        },
        detail: {
          ar: "رحيل أو فقدان يلغي شهادة ومفاتيح وجلسات فورًا مجربًا.",
          en: "Leaving/loss revokes certificate/keys/sessions instantly, tested.",
        },
        examples: ["Revoke"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الهوية (Identity)",
          en: "1 · Identity",
        },
        body: {
          ar: "حساب وMFA عامل ثانٍ يثبتان مستخدمًا لا كلمة مسروقة فقط.",
          en: "Account plus MFA second factor prove user, not just stolen password.",
        },
        nodeIndex: 0,
        payload: "Identity →",
      },
      {
        title: {
          ar: "2 · الجهاز (Device)",
          en: "2 · Device",
        },
        body: {
          ar: "شهادة جهاز وتشفير قرص وتحديثات وضعية موثوقة.",
          en: "Device certificate, disk encryption, patched posture.",
        },
        nodeIndex: 1,
        payload: "Device →",
      },
      {
        title: {
          ar: "3 · النفق/ZTNA",
          en: "3 · Tunnel/ZTNA",
        },
        body: {
          ar: "WireGuard/OpenVPN شبكة مضبوطة أو ZTNA تطبيق واحد.",
          en: "WireGuard/OpenVPN controlled network or ZTNA one app.",
        },
        nodeIndex: 2,
        payload: "Path →",
      },
      {
        title: {
          ar: "4 · السياسة (Policy)",
          en: "4 · Policy",
        },
        body: {
          ar: "أقل امتياز وانتهاء جلسة قصير وسجل وصول.",
          en: "Least privilege, short session expiry, access log.",
        },
        nodeIndex: 3,
        payload: "Policy →",
      },
      {
        title: {
          ar: "5 · الإلغاء (Revocation)",
          en: "5 · Revocation",
        },
        body: {
          ar: "رحيل أو فقدان يلغي شهادة ومفاتيح وجلسات فورًا مجربًا.",
          en: "Leaving/loss revokes certificate/keys/sessions instantly, tested.",
        },
        nodeIndex: 4,
        payload: "Close ✓",
      },
    ],
  },
  "network-security/dns-email-security": {
    title: {
      ar: "محاكاة: استعلام DNS ورسالة بريد بهوية",
      en: "Simulation: a DNS query and an identity-bearing email",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الاستعلام (Query)",
          en: "Query",
        },
        role: {
          ar: "ما الاسم؟",
          en: "What name?",
        },
        detail: {
          ar: "جهاز يسأل محللًا مضبوطًا مشفرًا بسياسة مؤسسية.",
          en: "Device asks a controlled encrypted resolver by enterprise policy.",
        },
        examples: ["DoH/DoT"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "التحقق (Validation)",
          en: "Validation",
        },
        role: {
          ar: "هل الرد أصيل؟",
          en: "Answer authentic?",
        },
        detail: {
          ar: "DNSSEC توقيع يتحقق مصدرًا وسلامة قبل تصديق عنوان.",
          en: "DNSSEC signature verifies source/integrity before believing address.",
        },
        examples: ["DNSSEC"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الفلترة (Filtering)",
          en: "Filtering",
        },
        role: {
          ar: "هل النطاق آمن؟",
          en: "Domain safe?",
        },
        detail: {
          ar: "فئات خبيثة معروفة تُحجب وتسجل محاولة جهاز داخلي.",
          en: "Known malicious categories blocked; internal attempt logged.",
        },
        examples: ["RPZ"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "البريد (Email Auth)",
          en: "Email Auth",
        },
        role: {
          ar: "من المرسل؟",
          en: "Who sent?",
        },
        detail: {
          ar: "SPF مرسل وDKIM توقيع وDMARC سياسة تتحقق هوية نطاق.",
          en: "SPF sender, DKIM signature, DMARC policy verify domain identity.",
        },
        examples: ["SPF", "DKIM", "DMARC"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "التقارير (Reports)",
          en: "Reports",
        },
        role: {
          ar: "ما تعلمنا؟",
          en: "What learned?",
        },
        detail: {
          ar: "تقارير DMARC وسجلات DNS تكشف منسيًا ومنتحلًا وشاذًا.",
          en: "DMARC reports and DNS logs reveal forgotten, impersonators, anomaly.",
        },
        examples: ["Reports"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاستعلام (Query)",
          en: "1 · Query",
        },
        body: {
          ar: "جهاز يسأل محللًا مضبوطًا مشفرًا بسياسة مؤسسية.",
          en: "Device asks a controlled encrypted resolver by enterprise policy.",
        },
        nodeIndex: 0,
        payload: "Query →",
      },
      {
        title: {
          ar: "2 · التحقق (Validation)",
          en: "2 · Validation",
        },
        body: {
          ar: "DNSSEC توقيع يتحقق مصدرًا وسلامة قبل تصديق عنوان.",
          en: "DNSSEC signature verifies source/integrity before believing address.",
        },
        nodeIndex: 1,
        payload: "Verify →",
      },
      {
        title: {
          ar: "3 · الفلترة (Filtering)",
          en: "3 · Filtering",
        },
        body: {
          ar: "فئات خبيثة معروفة تُحجب وتسجل محاولة جهاز داخلي.",
          en: "Known malicious categories blocked; internal attempt logged.",
        },
        nodeIndex: 2,
        payload: "Filter →",
      },
      {
        title: {
          ar: "4 · البريد (Email Auth)",
          en: "4 · Email Auth",
        },
        body: {
          ar: "SPF مرسل وDKIM توقيع وDMARC سياسة تتحقق هوية نطاق.",
          en: "SPF sender, DKIM signature, DMARC policy verify domain identity.",
        },
        nodeIndex: 3,
        payload: "Auth →",
      },
      {
        title: {
          ar: "5 · التقارير (Reports)",
          en: "5 · Reports",
        },
        body: {
          ar: "تقارير DMARC وسجلات DNS تكشف منسيًا ومنتحلًا وشاذًا.",
          en: "DMARC reports and DNS logs reveal forgotten, impersonators, anomaly.",
        },
        nodeIndex: 4,
        payload: "Learn ✓",
      },
    ],
  },
  "network-security/ddos-mitigation-resilience": {
    title: {
      ar: "محاكاة: إغراق يقابل طبقات دفاع",
      en: "Simulation: a flood meeting defense layers",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الحافة (Edge)",
          en: "Edge",
        },
        role: {
          ar: "أين يُمتص؟",
          en: "Where absorbed?",
        },
        detail: {
          ar: "CDN/Anycast ومزود تخفيف يفتتان حجمًا قبل أنبوبك.",
          en: "CDN/Anycast and mitigation provider fragment volume before your pipe.",
        },
        examples: ["Anycast", "CDN"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "البروتوكول (Protocol)",
          en: "Protocol",
        },
        role: {
          ar: "ما الحالة؟",
          en: "What state?",
        },
        detail: {
          ar: "SYN cookies ومهلات تحمي جدول اتصالات نصف مفتوحة.",
          en: "SYN cookies/timeouts protect half-open state table.",
        },
        examples: ["SYN cookies"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        role: {
          ar: "أي طلب؟",
          en: "Which request?",
        },
        detail: {
          ar: "WAF وحد معدل وكاش يضبطون طلبات تبدو شرعية.",
          en: "WAF, rate limits, cache control seemingly legitimate requests.",
        },
        examples: ["WAF", "Rate"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الأصل (Origin)",
          en: "Origin",
        },
        role: {
          ar: "من يصل؟",
          en: "Who reaches?",
        },
        detail: {
          ar: "أصل يقبل حافة فقط ويتدهور رشيقًا لحفظ أساسي.",
          en: "Origin accepts edge only, degrades gracefully preserving core.",
        },
        examples: ["Edge-only"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الاستجابة (Response)",
          en: "Response",
        },
        role: {
          ar: "من يقود؟",
          en: "Who leads?",
        },
        detail: {
          ar: "قائد حادث واتصال صادق ومراجعة فجوات بعد إغراق.",
          en: "Incident lead, honest communication, gap review after flood.",
        },
        examples: ["Playbook"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحافة (Edge)",
          en: "1 · Edge",
        },
        body: {
          ar: "CDN/Anycast ومزود تخفيف يفتتان حجمًا قبل أنبوبك.",
          en: "CDN/Anycast and mitigation provider fragment volume before your pipe.",
        },
        nodeIndex: 0,
        payload: "Absorb →",
      },
      {
        title: {
          ar: "2 · البروتوكول (Protocol)",
          en: "2 · Protocol",
        },
        body: {
          ar: "SYN cookies ومهلات تحمي جدول اتصالات نصف مفتوحة.",
          en: "SYN cookies/timeouts protect half-open state table.",
        },
        nodeIndex: 1,
        payload: "Protect →",
      },
      {
        title: {
          ar: "3 · التطبيق (Application)",
          en: "3 · Application",
        },
        body: {
          ar: "WAF وحد معدل وكاش يضبطون طلبات تبدو شرعية.",
          en: "WAF, rate limits, cache control seemingly legitimate requests.",
        },
        nodeIndex: 2,
        payload: "Filter →",
      },
      {
        title: {
          ar: "4 · الأصل (Origin)",
          en: "4 · Origin",
        },
        body: {
          ar: "أصل يقبل حافة فقط ويتدهور رشيقًا لحفظ أساسي.",
          en: "Origin accepts edge only, degrades gracefully preserving core.",
        },
        nodeIndex: 3,
        payload: "Serve →",
      },
      {
        title: {
          ar: "5 · الاستجابة (Response)",
          en: "5 · Response",
        },
        body: {
          ar: "قائد حادث واتصال صادق ومراجعة فجوات بعد إغراق.",
          en: "Incident lead, honest communication, gap review after flood.",
        },
        nodeIndex: 4,
        payload: "Recover ✓",
      },
    ],
  },
  "network-security/network-monitoring-netflow-siem": {
    title: {
      ar: "محاكاة: إشارات شبكة إلى قرار SIEM",
      en: "Simulation: network signals to SIEM decision",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الأجهزة (Devices)",
          en: "Devices",
        },
        role: {
          ar: "من يتكلم؟",
          en: "Who speaks?",
        },
        detail: {
          ar: "جدار ومحول وخادم وحساس يولدون SNMP وSyslog وتدفقًا وسجلات.",
          en: "Firewall/switch/server/sensor generate SNMP, Syslog, flows, logs.",
        },
        examples: ["SNMP", "Syslog"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الجمع المركزي (Collection)",
          en: "Collection",
        },
        role: {
          ar: "أين تحفظ؟",
          en: "Where kept?",
        },
        detail: {
          ar: "سجلات مركزية محمية بوقت NTP متزامن واحتفاظ مدروس.",
          en: "Central protected logs with synced NTP time and considered retention.",
        },
        examples: ["NTP", "Retention"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "التطبيع (Normalization)",
          en: "Normalization",
        },
        role: {
          ar: "كيف تتوحد؟",
          en: "How unified?",
        },
        detail: {
          ar: "زمن وأصل وهوية وحقول موحدة عبر مصادر مختلفة.",
          en: "Unified time/asset/identity/fields across different sources.",
        },
        examples: ["Schema"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "الربط (Correlation)",
          en: "Correlation",
        },
        role: {
          ar: "ما القصة؟",
          en: "What story?",
        },
        detail: {
          ar: "قواعد تربط فشلًا ونجاحًا وتدفقًا ضخمًا بحادث واحد.",
          en: "Rules tie failure, success, huge flow into one incident.",
        },
        examples: ["Rules"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "القرار (Decision)",
          en: "Decision",
        },
        role: {
          ar: "من يفعل؟",
          en: "Who acts?",
        },
        detail: {
          ar: "تنبيه بمالك وبلاي بوك وعتبة يقود تحقيقًا موثقًا.",
          en: "Alert with owner/playbook/threshold drives documented investigation.",
        },
        examples: ["Playbook"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأجهزة (Devices)",
          en: "1 · Devices",
        },
        body: {
          ar: "جدار ومحول وخادم وحساس يولدون SNMP وSyslog وتدفقًا وسجلات.",
          en: "Firewall/switch/server/sensor generate SNMP, Syslog, flows, logs.",
        },
        nodeIndex: 0,
        payload: "Signal →",
      },
      {
        title: {
          ar: "2 · الجمع المركزي (Collection)",
          en: "2 · Collection",
        },
        body: {
          ar: "سجلات مركزية محمية بوقت NTP متزامن واحتفاظ مدروس.",
          en: "Central protected logs with synced NTP time and considered retention.",
        },
        nodeIndex: 1,
        payload: "Collect →",
      },
      {
        title: {
          ar: "3 · التطبيع (Normalization)",
          en: "3 · Normalization",
        },
        body: {
          ar: "زمن وأصل وهوية وحقول موحدة عبر مصادر مختلفة.",
          en: "Unified time/asset/identity/fields across different sources.",
        },
        nodeIndex: 2,
        payload: "Normalize →",
      },
      {
        title: {
          ar: "4 · الربط (Correlation)",
          en: "4 · Correlation",
        },
        body: {
          ar: "قواعد تربط فشلًا ونجاحًا وتدفقًا ضخمًا بحادث واحد.",
          en: "Rules tie failure, success, huge flow into one incident.",
        },
        nodeIndex: 3,
        payload: "Correlate →",
      },
      {
        title: {
          ar: "5 · القرار (Decision)",
          en: "5 · Decision",
        },
        body: {
          ar: "تنبيه بمالك وبلاي بوك وعتبة يقود تحقيقًا موثقًا.",
          en: "Alert with owner/playbook/threshold drives documented investigation.",
        },
        nodeIndex: 4,
        payload: "Act ✓",
      },
    ],
  },
  "network-security/switch-router-hardening": {
    title: {
      ar: "محاكاة: مهاجم أمام محول محصن",
      en: "Simulation: an attacker before a hardened switch",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "المنفذ (Port)",
          en: "Port",
        },
        role: {
          ar: "هل مفتوح؟",
          en: "Open?",
        },
        detail: {
          ar: "غير مستخدم مغلق لعزل؛ مستخدم بهوية 802.1X وحد MAC.",
          en: "Unused shutdown to quarantine; used with 802.1X identity and MAC limit.",
        },
        examples: ["Shutdown", "802.1X"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الإدارة (Management)",
          en: "Management",
        },
        role: {
          ar: "من يتحكم؟",
          en: "Who controls?",
        },
        detail: {
          ar: "SSH وAAA من شبكة إدارة فقط بسجل محاسبة كامل.",
          en: "SSH/AAA from management network only with full accounting log.",
        },
        examples: ["SSH", "AAA"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "البرمجية (Firmware)",
          en: "Firmware",
        },
        role: {
          ar: "هل محدثة؟",
          en: "Updated?",
        },
        detail: {
          ar: "تحديث مجدول يسد ثغرات معروفة بنسخة إعدادات قبل وبعد.",
          en: "Scheduled update closes known holes with before/after config backup.",
        },
        examples: ["Patched"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "حمايات L2",
          en: "Layer-2 Protections",
        },
        role: {
          ar: "هل ينتحل؟",
          en: "Spoofing?",
        },
        detail: {
          ar: "Snooping وDAI وPort Security تسقط ادعاءات كاذبة وتسجل.",
          en: "Snooping, DAI, port security drop false claims and log.",
        },
        examples: ["DAI"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "المراجعة (Review)",
          en: "Review",
        },
        role: {
          ar: "هل انحرف؟",
          en: "Drifted?",
        },
        detail: {
          ar: "مقارنة إعدادات بخط أساس وشرح كل فرق دوريًا.",
          en: "Config compared to baseline, each diff explained periodically.",
        },
        examples: ["Baseline"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المنفذ (Port)",
          en: "1 · Port",
        },
        body: {
          ar: "غير مستخدم مغلق لعزل؛ مستخدم بهوية 802.1X وحد MAC.",
          en: "Unused shutdown to quarantine; used with 802.1X identity and MAC limit.",
        },
        nodeIndex: 0,
        payload: "Port →",
      },
      {
        title: {
          ar: "2 · الإدارة (Management)",
          en: "2 · Management",
        },
        body: {
          ar: "SSH وAAA من شبكة إدارة فقط بسجل محاسبة كامل.",
          en: "SSH/AAA from management network only with full accounting log.",
        },
        nodeIndex: 1,
        payload: "Control →",
      },
      {
        title: {
          ar: "3 · البرمجية (Firmware)",
          en: "3 · Firmware",
        },
        body: {
          ar: "تحديث مجدول يسد ثغرات معروفة بنسخة إعدادات قبل وبعد.",
          en: "Scheduled update closes known holes with before/after config backup.",
        },
        nodeIndex: 2,
        payload: "Update →",
      },
      {
        title: {
          ar: "4 · حمايات L2",
          en: "4 · Layer-2 Protections",
        },
        body: {
          ar: "Snooping وDAI وPort Security تسقط ادعاءات كاذبة وتسجل.",
          en: "Snooping, DAI, port security drop false claims and log.",
        },
        nodeIndex: 3,
        payload: "Guard →",
      },
      {
        title: {
          ar: "5 · المراجعة (Review)",
          en: "5 · Review",
        },
        body: {
          ar: "مقارنة إعدادات بخط أساس وشرح كل فرق دوريًا.",
          en: "Config compared to baseline, each diff explained periodically.",
        },
        nodeIndex: 4,
        payload: "Review ✓",
      },
    ],
  },
  "network-security/network-incident-response": {
    title: {
      ar: "محاكاة: حادث شبكة من كشف لدرس",
      en: "Simulation: network incident from detection to lesson",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الكشف (Detection)",
          en: "Detection",
        },
        role: {
          ar: "ما الإشارة؟",
          en: "What signal?",
        },
        detail: {
          ar: "شذوذ NetFlow أو تنبيه Zeek/EVE يفتح تحقيقًا بسياق أصل.",
          en: "NetFlow anomaly or Zeek/EVE alert opens investigation with asset context.",
        },
        examples: ["Alert"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "التحقق (Analysis)",
          en: "Analysis",
        },
        role: {
          ar: "هل حقيقي؟",
          en: "Real?",
        },
        detail: {
          ar: "مالك وسجل تغيير وخيط uid يفرقون شرعيًا من حادث.",
          en: "Owner, change log, uid thread separate legitimate from incident.",
        },
        examples: ["Triage"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الاحتواء والحفظ",
          en: "Contain & Preserve",
        },
        role: {
          ar: "كيف يوقف؟",
          en: "How stop?",
        },
        detail: {
          ar: "عزل منطقة وحجب وجهة وإلغاء مفتاح مع حفظ سجلات وpcap ببصمة.",
          en: "Zone isolation, destination block, key revocation, preserving logs/pcap with hash.",
        },
        examples: ["Isolate", "Hash"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "استئصال واستعادة",
          en: "Eradicate & Recover",
        },
        role: {
          ar: "كيف ينظف؟",
          en: "How clean?",
        },
        detail: {
          ar: "إزالة سبب وبقاء واستعادة نظيفة مرحلية بمراقبة مشددة.",
          en: "Remove cause/persistence, staged clean recovery, heightened monitoring.",
        },
        examples: ["Clean backup"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "الدروس (Lessons)",
          en: "Lessons",
        },
        role: {
          ar: "ما يتغير؟",
          en: "What changes?",
        },
        detail: {
          ar: "ضوابط بمالكين ومواعيد تحدث نموذج تهديد وبلاي بوك وكشفًا.",
          en: "Controls with owners/dates update threat model, playbook, detection.",
        },
        examples: ["Controls"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الكشف (Detection)",
          en: "1 · Detection",
        },
        body: {
          ar: "شذوذ NetFlow أو تنبيه Zeek/EVE يفتح تحقيقًا بسياق أصل.",
          en: "NetFlow anomaly or Zeek/EVE alert opens investigation with asset context.",
        },
        nodeIndex: 0,
        payload: "Detect →",
      },
      {
        title: {
          ar: "2 · التحقق (Analysis)",
          en: "2 · Analysis",
        },
        body: {
          ar: "مالك وسجل تغيير وخيط uid يفرقون شرعيًا من حادث.",
          en: "Owner, change log, uid thread separate legitimate from incident.",
        },
        nodeIndex: 1,
        payload: "Verify →",
      },
      {
        title: {
          ar: "3 · الاحتواء والحفظ",
          en: "3 · Contain & Preserve",
        },
        body: {
          ar: "عزل منطقة وحجب وجهة وإلغاء مفتاح مع حفظ سجلات وpcap ببصمة.",
          en: "Zone isolation, destination block, key revocation, preserving logs/pcap with hash.",
        },
        nodeIndex: 2,
        payload: "Contain →",
      },
      {
        title: {
          ar: "4 · استئصال واستعادة",
          en: "4 · Eradicate & Recover",
        },
        body: {
          ar: "إزالة سبب وبقاء واستعادة نظيفة مرحلية بمراقبة مشددة.",
          en: "Remove cause/persistence, staged clean recovery, heightened monitoring.",
        },
        nodeIndex: 3,
        payload: "Recover →",
      },
      {
        title: {
          ar: "5 · الدروس (Lessons)",
          en: "5 · Lessons",
        },
        body: {
          ar: "ضوابط بمالكين ومواعيد تحدث نموذج تهديد وبلاي بوك وكشفًا.",
          en: "Controls with owners/dates update threat model, playbook, detection.",
        },
        nodeIndex: 4,
        payload: "Learn ✓",
      },
    ],
  },
  "network-security/network-security-capstone-architecture-audit": {
    title: {
      ar: "محاكاة: مشروع شبكة آمنة من خريطة لشهادة",
      en: "Simulation: secure network project from map to certificate",
    },
    intro: {
      ar: "شغّل المحاكاة وتتبّع العملية محطة محطة، وانقر أي محطة لترى دورها وما يخطئ فيها عادة وكيف تُحمى — كل ذلك داخل مختبر مصرح أو معزول فقط.",
      en: "Play the simulation and follow the process station by station; click any station to see its role, what usually goes wrong, and how it is protected—all inside an authorized or isolated lab only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stage-1",
        label: {
          ar: "الخريطة (Map)",
          en: "Map",
        },
        role: {
          ar: "ما الأصول والمناطق؟",
          en: "Assets/zones?",
        },
        detail: {
          ar: "أصول ومناطق وعناوين وVLAN ومصفوفة عبور قبل أدوات.",
          en: "Assets, zones, addresses, VLANs, crossing matrix before tools.",
        },
        examples: ["Zones"],
        hue: 210,
      },
      {
        id: "stage-2",
        label: {
          ar: "الضوابط (Controls)",
          en: "Controls",
        },
        role: {
          ar: "ما الطبقات؟",
          en: "What layers?",
        },
        detail: {
          ar: "جدار وNGFW وNAC وWPA3 وVPN وDNS وبريد وحافة DDoS.",
          en: "Firewall/NGFW/NAC/WPA3/VPN/DNS/email/DDoS edge.",
        },
        examples: ["Layers"],
        hue: 190,
      },
      {
        id: "stage-3",
        label: {
          ar: "الكشف والتشغيل",
          en: "Detection & Ops",
        },
        role: {
          ar: "من يرى ويفعل؟",
          en: "Who sees/acts?",
        },
        detail: {
          ar: "Suricata/Zeek وSIEM وبلاي بوك بمالكين وتنبيهات قابلة فعل.",
          en: "Suricata/Zeek, SIEM, playbook with owners/actionable alerts.",
        },
        examples: ["SIEM"],
        hue: 160,
      },
      {
        id: "stage-4",
        label: {
          ar: "التدقيق (Audit)",
          en: "Audit",
        },
        role: {
          ar: "هل يعمل؟",
          en: "Does it work?",
        },
        detail: {
          ar: "اختبارات قبول سماح ورفض وتنبيه وإلغاء واستعادة بدليل.",
          en: "Acceptance allow/deny/alert/revoke/restore tests with evidence.",
        },
        examples: ["Rubric 100"],
        hue: 120,
      },
      {
        id: "stage-5",
        label: {
          ar: "العرض والشهادة",
          en: "Present & Certify",
        },
        role: {
          ar: "ما الدليل؟",
          en: "What evidence?",
        },
        detail: {
          ar: "دفاع مقايضات ومخاطر متبقية ومشروع مهارة وشهادة إتمام تحضيري.",
          en: "Trade-off/residual-risk defense, skill project, preparatory completion certificate.",
        },
        examples: ["Capstone"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الخريطة (Map)",
          en: "1 · Map",
        },
        body: {
          ar: "أصول ومناطق وعناوين وVLAN ومصفوفة عبور قبل أدوات.",
          en: "Assets, zones, addresses, VLANs, crossing matrix before tools.",
        },
        nodeIndex: 0,
        payload: "Map →",
      },
      {
        title: {
          ar: "2 · الضوابط (Controls)",
          en: "2 · Controls",
        },
        body: {
          ar: "جدار وNGFW وNAC وWPA3 وVPN وDNS وبريد وحافة DDoS.",
          en: "Firewall/NGFW/NAC/WPA3/VPN/DNS/email/DDoS edge.",
        },
        nodeIndex: 1,
        payload: "Build →",
      },
      {
        title: {
          ar: "3 · الكشف والتشغيل",
          en: "3 · Detection & Ops",
        },
        body: {
          ar: "Suricata/Zeek وSIEM وبلاي بوك بمالكين وتنبيهات قابلة فعل.",
          en: "Suricata/Zeek, SIEM, playbook with owners/actionable alerts.",
        },
        nodeIndex: 2,
        payload: "Operate →",
      },
      {
        title: {
          ar: "4 · التدقيق (Audit)",
          en: "4 · Audit",
        },
        body: {
          ar: "اختبارات قبول سماح ورفض وتنبيه وإلغاء واستعادة بدليل.",
          en: "Acceptance allow/deny/alert/revoke/restore tests with evidence.",
        },
        nodeIndex: 3,
        payload: "Audit →",
      },
      {
        title: {
          ar: "5 · العرض والشهادة",
          en: "5 · Present & Certify",
        },
        body: {
          ar: "دفاع مقايضات ومخاطر متبقية ومشروع مهارة وشهادة إتمام تحضيري.",
          en: "Trade-off/residual-risk defense, skill project, preparatory completion certificate.",
        },
        nodeIndex: 4,
        payload: "Graduate ✓",
      },
    ],
  },
};
