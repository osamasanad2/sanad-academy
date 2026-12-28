import type { CourseLesson } from "@/data/course-types";

export const linuxUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "linux-networking",
    titleAr: "شبكات لينكس عمليًا: ip وss وdig وجدار ناري أول",
    titleEn: "Linux networking in practice: ip, ss, dig, and a first firewall",
    summaryAr:
      "من كورس الشبكات تعرف الطبقات؛ هنا أدوات لينكس التي تراها بها: ip للواجهات والعناوين والمسارات، ss للمقابس والمنافذ المستمعة، dig وresolvectl لـDNS، curl لاختبار HTTP، وufw أو nftables لجدار ناري بسياسة رفض افتراضية. تشخيص شبكة خادم منهج طبقات بأوامر محددة لكل طبقة.",
    summaryEn:
      "From the networking course you know layers; here are the Linux tools seeing them: ip for interfaces, addresses, routes; ss for sockets and listening ports; dig and resolvectl for DNS; curl for HTTP testing; ufw or nftables for a default-deny firewall. Server network diagnosis is layer method with specific commands per layer.",
    duration: "80 دقيقة",
    source: "https://man7.org/linux/man-pages/man8/ip.8.html",
    prerequisitesAr: [
      "كورس أساسيات الشبكات: عنونة وDNS وTCP ومنافذ.",
      "دروس لينكس: صلاحيات وخدمات وسجلات.",
      "لن نغير إعداد شبكة حقيقيًا في التمارين؛ قراءة وتشخيص.",
    ],
    prerequisitesEn: [
      "Networking Fundamentals: addressing, DNS, TCP, ports.",
      "Linux lessons: permissions, services, logs.",
      "We change no real network config in exercises; read and diagnose.",
    ],
    objectivesAr: [
      "قراءة واجهات وعناوين ومسارات بـip addr وip route.",
      "فحص منافذ مستمعة واتصالات بـss وتفسير حالات TCP.",
      "تشخيص DNS بـdig وresolvectl وملف hosts بترتيب حل الأسماء.",
      "اختبار خدمة ويب بـcurl وترويسات ورموز حالة.",
      "سياسة جدار ناري رفض افتراضية وفتح منافذ مقصودة بـufw.",
    ],
    objectivesEn: [
      "Read interfaces, addresses, routes with ip addr and ip route.",
      "Inspect listening ports and connections with ss; interpret TCP states.",
      "Diagnose DNS with dig, resolvectl, hosts file in name-resolution order.",
      "Test a web service with curl, headers, status codes.",
      "Default-deny firewall policy and deliberate port opening with ufw.",
    ],
    explanationAr: [
      "ip أداة الشبكة الحديثة بدل ifconfig المهجور: ip -brief addr واجهات وعناوين مختصرة، ip route جدول مسارات وبوابة افتراضية، ip link حالة رابط وMAC. عنوان بلا بوابة يعني شبكة محلية فقط؛ بوابة خاطئة تعني لا إنترنت رغم عنوان صحيح. ملفات الإعداد الدائم تختلف: netplan في Ubuntu وNetworkManager في Fedora وسطح المكتب.",
      "ss خليفة netstat: ss -tlnp منافذ TCP مستمعة وعملياتها، ss -tan كل اتصالات TCP وحالاتها ESTABLISHED وTIME-WAIT وLISTEN. خدمة تعمل ولا تستمع تعني إعداد ربط خاطئ: ربط 127.0.0.1 فقط لا يصل من خارج، و0.0.0.0 كل الواجهات. نصف تشخيص «المنفذ مغلق» ينتهي عند ss قبل الجدار الناري.",
      "حل الأسماء ترتيب: /etc/hosts محلي أولًا غالبًا، ثم DNS عبر resolv.conf أو resolvectl. dig example.com يسأل DNS مباشرة بسجلات وTTL، وdig +short مختصر، وnslookup أقدم. ping اسم ينجح رقميًا ويفشل اسميًا عزل DNS كلاسيكي من كورس الشبكات يطبق هنا بأدوات لينكس.",
      "جدار ناري مضيف: ufw واجهة مبسطة فوق nftables في Ubuntu: سياسة رفض وارد افتراضيًا، سماح SSH قبل التفعيل حتى لا تقفل نفسك خارج خادم بعيد، ثم فتح 80/443 لويب. القاعدة الذهبية عن بعد: اسمح SSH وتحقق قاعدة قبل ufw enable، واختبر جلسة ثانية قبل إغلاق الأولى.",
    ],
    explanationEn: [
      "ip is the modern network tool replacing deprecated ifconfig: ip -brief addr interfaces and addresses briefly, ip route routing table and default gateway, ip link link state and MAC. An address without gateway means local network only; wrong gateway means no internet despite correct address. Persistent config files differ: netplan on Ubuntu, NetworkManager on Fedora and desktops.",
      "ss succeeds netstat: ss -tlnp listening TCP ports and processes, ss -tan all TCP connections and states ESTABLISHED, TIME-WAIT, LISTEN. A running service not listening means wrong bind config: bound to 127.0.0.1 only is unreachable externally, 0.0.0.0 all interfaces. Half of 'port closed' diagnosis ends at ss before the firewall.",
      "Name resolution order: /etc/hosts local usually first, then DNS via resolv.conf or resolvectl. dig example.com asks DNS directly with records and TTL, dig +short brief, nslookup older. Ping numeric succeeding and name failing is classic DNS isolation from the networking course, applied here with Linux tools.",
      "Host firewall: ufw is a simplified face over nftables on Ubuntu: default deny incoming, allow SSH before enabling so you do not lock yourself out of a remote server, then open 80/443 for web. Golden remote rule: allow SSH and verify the rule before ufw enable, test a second session before closing the first.",
    ],
    sections: [
      {
        title: {
          ar: "هوية شبكية كاملة بأربعة أوامر",
          en: "Complete network identity in four commands",
        },
        paragraphs: {
          ar: [
            "واجهات وعناوين وبوابة وDNS: صورة شبكية كاملة لخادم غريب في ثوانٍ. قارن عنوانك بمسارك: عنوان خاص وبوابة محلية طبيعي خلف NAT، وعنوان عام على خادم سحابي طبيعي آخر.",
            "ip route get 1.1.1.1 يخبر أي واجهة ومصدر سيستخدمهما النظام لوجهة محددة — حاسم في خوادم متعددة الواجهات.",
          ],
          en: [
            "Interfaces, addresses, gateway, DNS: a strange server's full network picture in seconds. Compare address with route: private address and local gateway normal behind NAT; public address on a cloud server normal otherwise.",
            "ip route get 1.1.1.1 tells which interface and source the system will use for a destination—decisive on multi-interface servers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هوية شبكة\nip -brief addr\nip route show default\ncat /etc/resolv.conf 2>/dev/null | grep nameserver || resolvectl status 2>/dev/null | head -5\nip route get 1.1.1.1 2>/dev/null | head -2",
          explanation: {
            ar: "عنوان وبوابة وDNS ومسار وجهة في صورة واحدة.",
            en: "Address, gateway, DNS, destination route in one picture.",
          },
          expectedOutput:
            "default via 192.168.1.1 dev wlan0\nnameserver 192.168.1.1",
        },
        table: {
          title: {
            ar: "قرار: أداة شبكة لأي طبقة؟",
            en: "Decision: network tool for which layer?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "مثال"],
            en: ["Question", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["عنواني وبوابتي؟", "ip addr/route", "ip -brief addr"],
              cellsEn: [
                "My address/gateway?",
                "ip addr/route",
                "ip -brief addr",
              ],
            },
            {
              cellsAr: [
                "من يستمع على منفذ؟",
                "ss -tlnp",
                "ss -tlnp | grep 443",
              ],
              cellsEn: [
                "Who listens on a port?",
                "ss -tlnp",
                "ss -tlnp | grep 443",
              ],
            },
            {
              cellsAr: ["الاسم يحل؟", "dig", "dig +short example.com"],
              cellsEn: ["Name resolves?", "dig", "dig +short example.com"],
            },
            {
              cellsAr: ["الويب يرد؟", "curl -I", "curl -I https://site"],
              cellsEn: ["Web replies?", "curl -I", "curl -I https://site"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ifconfig مهجور وip هو الحديث",
            en: "Note: ifconfig is deprecated, ip is modern",
          },
          body: {
            ar: "أدوات net-tools قديمة غير مثبتة افتراضيًا غالبًا؛ ip وss لغة الخوادم الحديثة.",
            en: "Old net-tools often not installed by default; ip and ss are modern servers' language.",
          },
        },
      },
      {
        title: {
          ar: "من يستمع على أي منفذ؟",
          en: "Who listens on which port?",
        },
        paragraphs: {
          ar: [
            "ss -tlnp يحتاج sudo لرؤية عمليات غيرك. اقرأ عمود Local Address: 127.0.0.1 محلي فقط، 0.0.0.0 أو [::] كل الواجهات. خدمة قاعدة بيانات تستمع 0.0.0.0 على خادم مكشوف خطر يستحق جدارًا أو إعادة ربط.",
            "حالات كثيرة TIME-WAIT طبيعية بعد إغلاق اتصالات قصيرة؛ آلاف بلا انخفاض قد تعني تسرب اتصالات تطبيق.",
          ],
          en: [
            "ss -tlnp needs sudo to see others' processes. Read Local Address column: 127.0.0.1 local only, 0.0.0.0 or [::] all interfaces. A database listening on 0.0.0.0 on an exposed server is danger deserving firewall or rebinding.",
            "Many TIME-WAIT states are normal after short connections close; thousands never dropping may mean application connection leak.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# منافذ مستمعة واتصالات\nss -tln | head -10\necho ---; ss -tan state established | head -5\necho ---; ss -s",
          explanation: {
            ar: "مستمعون واتصالات قائمة وملخص مقابس.",
            en: "Listeners, established connections, socket summary.",
          },
          expectedOutput:
            "State  Recv-Q Send-Q Local Address:Port\nLISTEN 0      4096   127.0.0.1:53",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: قاعدة بيانات مكشوفة على 0.0.0.0",
            en: "Security: database exposed on 0.0.0.0",
          },
          body: {
            ar: "اربط قواعد البيانات محليًا أو شبكة خاصة واجعل الجدار يرفضها من الإنترنت؛ مسح المنافذ لا يرحم.",
            en: "Bind databases locally or private network and firewall them from internet; port scanning is merciless.",
          },
        },
      },
      {
        title: {
          ar: "DNS وHTTP وجدار ناري بمنهج",
          en: "DNS, HTTP, firewall by method",
        },
        paragraphs: {
          ar: [
            "dig يفصل DNS عن كل شيء: سجل A وTTL وخادم مجيب. curl -I يطلب ترويسات فقط فيفصل HTTP عن محتوى، وcurl -v يظهر DNS وTCP وTLS مراحل — تشخيص طبقات في أمر.",
            "ufw status يعرض سياسة وقواعد؛ على خادم بعيد لا تفعّل قبل سماح SSH مؤكد. ترتيب القواعد مهم: أول مطابقة تحسم غالبًا في جدران كثيرة.",
          ],
          en: [
            "dig separates DNS from everything: A record, TTL, answering server. curl -I requests headers only, separating HTTP from content; curl -v shows DNS, TCP, TLS stages—layer diagnosis in one command.",
            "ufw status shows policy and rules; on a remote server never enable before confirmed SSH allow. Rule order matters: first match usually decides in many firewalls.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# DNS + HTTP + حالة جدار ناري (قراءة فقط)\ndig +short example.com 2>/dev/null || getent hosts example.com\ncurl -sI --max-time 5 https://example.com 2>/dev/null | head -3 || echo 'no external HTTP in this environment'\ncommand -v ufw >/dev/null && sudo -n ufw status 2>/dev/null | head -5 || echo 'ufw not available or needs sudo'",
          explanation: {
            ar: "اسم يحل، HTTP يرد، جدار يعرض حالته — أو حدود بيئة معلنة.",
            en: "Name resolves, HTTP replies, firewall shows state—or declared environment limits.",
          },
          expectedOutput: "93.184.216.34\nHTTP/2 200",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تفعيل جدار بعيد بلا سماح SSH يقفلك خارجًا",
            en: "Warning: enabling a remote firewall without SSH allow locks you out",
          },
          body: {
            ar: "اسمح SSH وتحقق واختبر جلسة ثانية قبل إغلاق جلستك الأولى دائمًا.",
            en: "Allow SSH, verify, test a second session before closing your first, always.",
          },
        },
      },
      {
        "title": {
          "ar": "سيناريو سهل أولًا: tcpdump — حزمة واحدة على خادمك تحت المجهر (tcpdump Packet Capture)",
          "en": "Easy scenario first: tcpdump — one packet on your server under the microscope"
        },
        "paragraphs": {
          "ar": [
            "خادمك في مختبرك لا يرد على منفذ 443. سؤال واحد: هل تصل الحزمة أصلًا؟ ss يريك هل الخدمة تستمع، وtcpdump يريك الحركة نفسها على الواجهة. ابدأ بمرشح ضيق — مضيف واحد ومنفذ واحد وعدد قليل — حتى لا تغرق ولا ترى حركة لا تخصك.",
            "شرح سطرًا سطرًا: (1) ss -tlnp يعرض المنافذ المستمعة والعمليات. (2) sudo tcpdump -i any -nn host ... and port 443 يلتقط فقط حركة ذلك المضيف والمنفذ بلا حل أسماء. (3) -c 10 يوقف بعد عشر حزم. (4) -w cap.pcap يحفظ لتحليل Wireshark لاحقًا. أوقف خدمة الويب في مختبرك والتقط: سترى SYN يقابله RST — الخادم حي والخدمة ميتة.",
            "ثم توسّع: قارن الالتقاط على العميل والخادم لتعزل أين تموت الحزمة، واستخدم مرشحات tcp[tcpflags] للأعلام. الالتقاط على شبكة لا تملكها يحتاج تصريحًا مكتوبًا؛ محتوى الحزم خصوصية الآخرين."
          ],
          "en": [
            "Your lab server does not answer on port 443. One question: does the packet even arrive? ss shows whether the service listens; tcpdump shows the traffic itself on the interface. Start with a narrow filter — one host, one port, few packets — so you neither drown nor see traffic that is not yours.",
            "Line by line: (1) ss -tlnp lists listening ports and processes. (2) sudo tcpdump -i any -nn host ... and port 443 captures only that host and port without name resolution. (3) -c 10 stops after ten packets. (4) -w cap.pcap saves for later Wireshark analysis. Stop the web service in your lab and capture: you will see SYN answered by RST — server alive, service dead.",
            "Then expand: compare captures on client and server to isolate where the packet dies, and use tcp[tcpflags] filters for flags. Capturing on a network you do not own needs written authorization; packet contents are other people's privacy."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "ss -tlnp | grep 443\n# التقاط ضيق مصرح على خادمك: مضيف واحد ومنفذ واحد\nsudo tcpdump -i any -nn -c 10 host 10.0.0.50 and port 443\n# حفظ لتحليل لاحق\nsudo tcpdump -i any -nn -w /tmp/cap.pcap host 10.0.0.50 and port 443",
          "explanation": {
            "ar": "SYN يقابله SYN-ACK يعني أن الشبكة والخدمة حيتان؛ المشكلة أعلى — تطبيق أو TLS أو جدار تطبيق.",
            "en": "SYN answered by SYN-ACK means network and service are alive; the problem is higher — application, TLS, or app firewall."
          },
          "expectedOutput": "LISTEN 0 511 0.0.0.0:443 0.0.0.0:* users:((\"nginx\",pid=812,fd=7))\n21:04:01.120 IP 10.0.0.50.52341 > 10.0.0.10.443: Flags [S], seq 3819204711\n21:04:01.121 IP 10.0.0.10.443 > 10.0.0.50.52341: Flags [S.], seq 1192837465, ack 3819204712"
        },
        "callout": {
          "kind": "security",
          "title": {
            "ar": "زاوية الأمن — مختبرك أو خادمك المصرح فقط (Security Angle — Your Lab or Authorized Server Only)",
            "en": "Security angle — your lab or authorized server only"
          },
          "body": {
            "ar": "سطح الهجوم والدفاع: tcpdump أداة تشخيص وكشف، لكنه يقرأ محتوى غير مشفر؛ التقط على أنظمتك المصرحة فقط بمرشحات ضيقة واحذف الالتقاط بعد التحقيق.",
            "en": "Attack surface and defense: tcpdump is a diagnostic and detection tool, but it reads unencrypted content; capture only on your authorized systems with narrow filters and delete captures after investigation."
          }
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم الجدار قبل فحص ss",
          en: "Mistake: blaming firewall before checking ss",
        },
        body: {
          ar: "خدمة لا تستمع أصلًا أو مربوطة محليًا فقط لا يصلحها فتح منفذ.",
          en: "A service not listening or bound local-only is not fixed by opening a port.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل resolv.conf يدويًا في نظام يديره systemd-resolved",
          en: "Mistake: hand-editing resolv.conf where systemd-resolved manages it",
        },
        body: {
          ar: "يُكتب فوقه عند إقلاع؛ الإعداد الصحيح عبر resolvectl أو netplan أو NetworkManager.",
          en: "Overwritten at boot; correct config via resolvectl, netplan, or NetworkManager.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فتح كل المنافذ لتشخيص مؤقت ونسيانها",
          en: "Mistake: opening all ports for temporary diagnosis and forgetting",
        },
        body: {
          ar: "مؤقت على إنترنت يصبح دائمًا مكشوفًا؛ افتح مقصودًا ووثق وأغلق بعد التشخيص.",
          en: "Temporary on the internet becomes permanently exposed; open deliberately, document, close after diagnosis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صورة شبكية لخادمك",
          en: "Exercise: your server's network picture",
        },
        prompt: {
          ar: "اجمع واجهات وعناوين وبوابة وDNS ومنافذ مستمعة، وفسّر كل منفذ مستمع: خدمة متوقعة أم غريبة؟",
          en: "Collect interfaces, addresses, gateway, DNS, listening ports; explain each listening port: expected service or strange?",
        },
        requirements: {
          ar: ["تفسير لكل منفذ لا سرد أعمى.", "تمييز ربط محلي عن كل الواجهات."],
          en: [
            "Explanation per port, not blind listing.",
            "Distinguish local bind from all interfaces.",
          ],
        },
        hint: {
          ar: "ip وss -tln وresolv.conf.",
          en: "ip, ss -tln, resolv.conf.",
        },
        solution: {
          language: "bash",
          code: "ip -brief addr; ip route show default\ngrep nameserver /etc/resolv.conf 2>/dev/null || true\nss -tln",
          explanation: {
            ar: "صورة شبكية مفسرة أساس أي تشخيص لاحق.",
            en: "Interpreted network picture, basis of any later diagnosis.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص طبقات لموقع لا يفتح",
          en: "Exercise: layer diagnosis for a site that will not open",
        },
        prompt: {
          ar: "بأوامر مرتبة: بوابة، DNS، TCP منفذ، HTTP — وحدد عند أي طبقة يتوقف النجاح في بيئتك.",
          en: "With ordered commands: gateway, DNS, TCP port, HTTP—identify at which layer success stops in your environment.",
        },
        requirements: {
          ar: ["ترتيب طبقات من الأسفل.", "نتيجة كل طبقة موثقة."],
          en: ["Bottom-up layer order.", "Each layer's result documented."],
        },
        hint: {
          ar: "ping بوابة، dig اسم، curl -v وجهة.",
          en: "Ping gateway, dig name, curl -v destination.",
        },
        solution: {
          language: "bash",
          code: "ip route show default\ndig +short example.com 2>/dev/null || getent hosts example.com\ncurl -sI --max-time 5 https://example.com 2>/dev/null | head -1 || echo 'HTTP layer failed or no external network'",
          explanation: {
            ar: "منهج طبقات بأدوات لينكس يحدد العطل بلا تخمين.",
            en: "Layer method with Linux tools pinpointing fault without guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ip للعناوين والمسارات وss للمستمعين والاتصالات.",
      "ربط 127.0.0.1 محلي و0.0.0.0 كل الواجهات؛ افحص ss قبل الجدار.",
      "dig يفصل DNS وcurl -v يعرض مراحل اتصال كاملة.",
      "جدار رفض افتراضي وسماح مقصود وSSH قبل تفعيل بعيد.",
      "تشخيص شبكة منهج طبقات بأمر لكل طبقة.",
    ],
    takeawaysEn: [
      "ip for addresses/routes, ss for listeners/connections.",
      "127.0.0.1 bind local, 0.0.0.0 all interfaces; check ss before firewall.",
      "dig separates DNS; curl -v shows full connection stages.",
      "Default-deny firewall, deliberate allows, SSH before remote enable.",
      "Network diagnosis is layer method with a command per layer.",
    ],
    glossary: [
      {
        term: "ss",
        definition: {
          ar: "أداة مقابس حديثة: مستمعون واتصالات وحالات.",
          en: "Modern socket tool: listeners, connections, states.",
        },
      },
      {
        term: "Bind address",
        definition: {
          ar: "عنوان ربط خدمة: محلي فقط أو كل الواجهات.",
          en: "Service bind address: local only or all interfaces.",
        },
      },
      {
        term: "dig",
        definition: {
          ar: "أداة سؤال DNS مباشرة بسجلات وTTL.",
          en: "Direct DNS query tool with records and TTL.",
        },
      },
      {
        term: "ufw",
        definition: {
          ar: "واجهة جدار ناري مبسطة في Ubuntu فوق nftables.",
          en: "Simplified Ubuntu firewall face over nftables.",
        },
      },
      {
        term: "Default deny",
        definition: {
          ar: "سياسة رفض كل وارد إلا ما سُمح صراحة.",
          en: "Reject all incoming except explicitly allowed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: شبكات\nip -brief addr; ip route show default\nss -tln | head -6\ndig +short example.com 2>/dev/null || getent hosts example.com",
    quiz: [
      {
        questionAr:
          "خدمة تعمل لكن لا تصل من خارج الخادم، وss يظهرها على 127.0.0.1:8080. التشخيص؟",
        questionEn:
          "Service runs but unreachable externally; ss shows 127.0.0.1:8080. Diagnosis?",
        optionsAr: [
          "الجدار هو السبب حتمًا",
          "DNS معطوب",
          "النواة قديمة",
          "مربوطة محليًا فقط؛ إعادة ربط أو وكيل عكسي، لا فتح جدار وحده",
        ],
        optionsEn: [
          "Firewall is certainly the cause",
          "DNS is broken",
          "Kernel is old",
          "Bound local only; rebind or reverse proxy, not firewall opening alone",
        ],
        answer: 3,
        explanationAr: "127.0.0.1 لا يقبل اتصالًا خارجيًا مهما فتح الجدار.",
        explanationEn:
          "127.0.0.1 accepts no external connection however open the firewall.",
      },
      {
        questionAr:
          "قبل تفعيل ufw على خادم بعيد، الخطوة التي تنقذك من قفل نفسك؟",
        questionEn:
          "Before enabling ufw on a remote server, the step saving you from lockout?",
        optionsAr: [
          "سماح SSH والتحقق واختبار جلسة ثانية",
          "فتح كل المنافذ",
          "حذف قواعد قديمة كلها",
          "إعادة تشغيل فورية",
        ],
        optionsEn: [
          "Allow SSH, verify, test a second session",
          "Open all ports",
          "Delete all old rules",
          "Immediate reboot",
        ],
        answer: 0,
        explanationAr: "رفض افتراضي بلا سماح SSH يعني بابًا مقفلًا من الداخل.",
        explanationEn:
          "Default deny without SSH allow means a door locked from inside.",
      },
      {
        questionAr:
          "ping لعنوان رقمي ينجح ولاسم يفشل على خادم لينكس. فحصك التالي؟",
        questionEn:
          "Ping numeric succeeds, name fails on a Linux server. Next check?",
        optionsAr: [
          "استبدال كابل",
          "dig وresolvectl وإعداد DNS",
          "فتح منفذ 443",
          "إعادة تثبيت النواة",
        ],
        optionsEn: [
          "Replace cable",
          "dig, resolvectl, and DNS configuration",
          "Open port 443",
          "Reinstall kernel",
        ],
        answer: 1,
        explanationAr: "وصول رقمي سليم يعزل العطل في حل الأسماء.",
        explanationEn:
          "Sound numeric reachability isolates fault to name resolution.",
      },
      {
        questionAr:
          "قاعدة بيانات تستمع 0.0.0.0:5432 على خادم مكشوف للإنترنت. الموقف؟",
        questionEn:
          "A database listens on 0.0.0.0:5432 on an internet-exposed server. Stance?",
        optionsAr: [
          "طبيعي وآمن دائمًا",
          "أسرع لذا أفضل",
          "خطر: ربط محلي/خاص وجدار يرفضها خارجيًا",
          "يخفيها عن المسح",
        ],
        optionsEn: [
          "Normal and always safe",
          "Faster so better",
          "Danger: local/private bind and firewall denying externally",
          "Hides it from scanning",
        ],
        answer: 2,
        explanationAr: "منافذ قواعد مكشوفة هدف مسح واستغلال أول.",
        explanationEn:
          "Exposed database ports are first scanning and exploitation targets.",
      },
    ],
  },
  {
    slug: "ssh-secure-access",
    titleAr: "SSH آمن: مفاتيح وإعداد عميل وتحصين خادم",
    titleEn: "Secure SSH: keys, client config, and server hardening",
    summaryAr:
      "SSH باب إدارة الخوادم عن بعد، وباب المهاجمين الأول إن أُهمل. مصادقة مفاتيح Ed25519 بدل كلمات سر، وإعداد عميل ~/.ssh/config بأسماء مختصرة، وتحصين خادم: منع دخول root وكلمات السر بعد اختبار المفاتيح، وfail2ban أو حدود معدل. قاعدة ذهبية واحدة تحكم كل تغيير: جلسة ثانية مفتوحة قبل إغلاق الأولى حتى لا تقفل نفسك خارج خادمك.",
    summaryEn:
      "SSH is the remote server administration door—and attackers' first door if neglected. Ed25519 key authentication instead of passwords, client config ~/.ssh/config with short names, server hardening: disable root login and passwords after testing keys, fail2ban or rate limits. One golden rule governs every change: a second session open before closing the first, so you never lock yourself out of your server.",
    duration: "85 دقيقة",
    source: "https://www.openssh.com/manual.html",
    prerequisitesAr: [
      "الدروس السابقة: شبكات لينكس وصلاحيات وخدمات.",
      "فهم مفتاح عام وخاص من أساسيات التشفير العامة.",
      "لن نغير إعداد خادم حقيقيًا هنا؛ توليد مفاتيح تدريبية وإعدادات مقروءة.",
    ],
    prerequisitesEn: [
      "Previous lessons: Linux networking, permissions, services.",
      "Public/private key idea from general cryptography basics.",
      "We change no real server config here; practice keys and read configs.",
    ],
    objectivesAr: [
      "شرح مصادقة مفاتيح SSH ولماذا تتفوق على كلمات السر.",
      "توليد زوج Ed25519 بعبارة مرور وصلاحيات 600 ونسخ العام للخادم.",
      "إعداد ~/.ssh/config بأسماء مضيفين ومستخدمين ومفاتيح.",
      "تحصين sshd: منع root وكلمات سر ومنفذ وحدود محاولات بترتيب آمن.",
      "تشخيص فشل SSH: verbose وصلاحيات وسجلات خادم بمنهج.",
    ],
    objectivesEn: [
      "Explain SSH key authentication and why it beats passwords.",
      "Generate an Ed25519 pair with passphrase, 600 permissions, copy public to server.",
      "Configure ~/.ssh/config with host aliases, users, keys.",
      "Harden sshd: disable root/passwords, port, attempt limits in safe order.",
      "Diagnose SSH failure: verbose, permissions, server logs methodically.",
    ],
    explanationAr: [
      "زوج مفاتيح: خاص يبقى عندك محميًا بعبارة مرور وصلاحية 600، وعام يوضع في ~/.ssh/authorized_keys على الخادم بصلاحيات مجلد 700 وملف 600. عند الدخول يثبت عميلك امتلاك الخاص بتوقيع تحدٍ دون إرساله. لا كلمة سر تسافر ولا تُخمن ولا تُسرق من قاعدة خادم. Ed25519 حديث سريع قصير؛ RSA 4096 مقبول قديم.",
      "ssh-copy-id ينسخ العام بأمان، أو يدويًا بلصقه في authorized_keys. بصمة مضيف Host Key تظهر أول اتصال: تحققها من قناة موثوقة قبل قبولها، وتغيرها لاحقًا إنذار هجوم وسيط أو إعادة بناء خادم — لا تحذف تحذيرًا بلا فهم سببه.",
      "إعداد عميل ~/.ssh/config يحول ssh -i مفتاح -p منفذ مستخدم@عنوان طويل إلى ssh prod: Host وHostName وUser وPort وIdentityFile. قفزات ProxyJump عبر خادم وسيط Bastion للشبكات الخاصة، وإعادة توجيه منافذ -L للوصول لخدمة داخلية عبر نفق مشفر — أدوات مهنية بوعي أمني.",
      "تحصين خادم بترتيب لا يقفلك: مفاتيح تعمل في جلسة ثانية أولًا، ثم PasswordAuthentication no وPermitRootLogin no أو prohibit-password، وMaxAuthTries منخفض، وAllowUsers محدد، وfail2ban يحظر محاولات متكررة. تغيير منفذ يقلل ضجيج مسح لا يضيف أمنًا حقيقيًا. sshd -t يختبر إعدادًا قبل restart، وجلسة قديمة مفتوحة حتى تنجح جديدة.",
    ],
    explanationEn: [
      "A key pair: private stays with you, passphrase-protected, 600 permission; public goes in ~/.ssh/authorized_keys on the server, directory 700, file 600. At login your client proves private possession by signing a challenge without sending it. No password travels, is guessed, or stolen from a server database. Ed25519 is modern, fast, short; RSA 4096 acceptable legacy.",
      "ssh-copy-id copies the public key safely, or manually paste into authorized_keys. The host key fingerprint appears at first connection: verify it via a trusted channel before accepting; its later change warns of man-in-the-middle or server rebuild—never delete a warning without understanding its cause.",
      "Client config ~/.ssh/config turns ssh -i key -p port user@long-address into ssh prod: Host, HostName, User, Port, IdentityFile. ProxyJump hops via a bastion to private networks, and -L port forwarding reaches an internal service through an encrypted tunnel—professional tools with security awareness.",
      "Server hardening in an order that does not lock you out: keys working in a second session first, then PasswordAuthentication no, PermitRootLogin no or prohibit-password, low MaxAuthTries, specific AllowUsers, fail2ban banning repeated attempts. Changing port reduces scan noise, adds no real security. sshd -t tests config before restart; old session stays open until a new one succeeds.",
    ],
    sections: [
      {
        title: {
          ar: "توليد مفتاح وصلاحياته الصحيحة",
          en: "Generate a key with correct permissions",
        },
        paragraphs: {
          ar: [
            "ssh-keygen -t ed25519 بعبارة مرور قوية؛ المفتاح الخاص بلا عبارة سرقة ملف تساوي دخولًا كاملًا. ssh-agent يحمل المفتاح مفكوكًا في الذاكرة لجلسة عمل فلا تعيد العبارة كل مرة، مع قفل شاشة جهازك حماية مكملة.",
            "صلاحيات صارمة يفرضها ssh: مجلد .ssh ب700 وخاص 600 وconfig 600؛ أوسع من ذلك يرفض العميل أو الخادم بصمت محير يفسره -v.",
          ],
          en: [
            "ssh-keygen -t ed25519 with a strong passphrase; an unprotected private key means file theft equals full access. ssh-agent holds the unlocked key in memory for a work session so you do not retype the passphrase each time, with your screen lock as complementary protection.",
            "Strict permissions ssh enforces: .ssh directory 700, private 600, config 600; wider makes client or server refuse with confusing silence that -v explains.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مفتاح تدريب في مختبر (لا مفتاح هويتك حقيقي)\nmkdir -p ~/linux-lab/ssh && chmod 700 ~/linux-lab/ssh\nssh-keygen -t ed25519 -f ~/linux-lab/ssh/id_practice -N '' -C 'sanad-practice' >/dev/null\nstat -c '%a %n' ~/linux-lab/ssh ~/linux-lab/ssh/id_practice\nssh-keygen -lf ~/linux-lab/ssh/id_practice.pub",
          explanation: {
            ar: "زوج Ed25519 تدريبي بصلاحيات وبصمة معروضة.",
            en: "Practice Ed25519 pair with permissions and fingerprint shown.",
          },
          expectedOutput:
            "700 /home/you/linux-lab/ssh\n600 /home/you/linux-lab/ssh/id_practice\n256 SHA256:... sanad-practice (ED25519)",
        },
        table: {
          title: {
            ar: "قرار: مصادقة SSH بأي طريقة؟",
            en: "Decision: SSH authentication which way?",
          },
          headers: {
            ar: ["الطريقة", "الأمن", "ملاحظة"],
            en: ["Method", "Security", "Note"],
          },
          rows: [
            {
              cellsAr: ["مفتاح Ed25519 + عبارة", "الأعلى", "معيار مهني"],
              cellsEn: [
                "Ed25519 key + passphrase",
                "Highest",
                "Professional standard",
              ],
            },
            {
              cellsAr: ["مفتاح بلا عبارة", "متوسط", "سرقة ملف = دخول"],
              cellsEn: [
                "Key without passphrase",
                "Medium",
                "File theft = access",
              ],
            },
            {
              cellsAr: ["كلمة سر قوية", "أدنى", "تخمين وتصيد وتسريب"],
              cellsEn: [
                "Strong password",
                "Lowest",
                "Guessing, phishing, leaks",
              ],
            },
            {
              cellsAr: ["root بكلمة سر", "خطر", "هدف مسح أول"],
              cellsEn: ["Root by password", "Danger", "First scanning target"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المفتاح الخاص لا يغادر جهازك أبدًا",
            en: "Warning: the private key never leaves your machine",
          },
          body: {
            ar: "العام فقط يُنسخ للخوادم؛ خاص يُرسل بريدًا أو محادثة مفتاح محترق يجب إلغاؤه.",
            en: "Only the public is copied to servers; a private sent by mail or chat is a burned key to revoke.",
          },
        },
      },
      {
        title: {
          ar: "إعداد عميل بأسماء مختصرة وقفزات",
          en: "Client config with aliases and jumps",
        },
        paragraphs: {
          ar: [
            "config عميل جيد وثيقة بنيتك: أسماء prod وstaging وbastion بمستخدميها ومفاتيحها. ProxyJump يجعل خادمًا خاصًا خلف وسيط يبدو مباشرًا بأمان. ServerAliveInterval يمنع انقطاع جلسات خاملة عبر جدران.",
            "لا تضع كلمات سر في config؛ مفاتيح وعبارة مرور وagent فقط. وconfig نفسه 600 لأنه خريطة بنيتك للمهاجم.",
          ],
          en: [
            "A good client config documents your infrastructure: prod, staging, bastion names with users and keys. ProxyJump makes a private server behind an intermediary feel direct, safely. ServerAliveInterval prevents idle session drops through firewalls.",
            "Never put passwords in config; keys, passphrase, agent only. Config itself 600 because it maps your infrastructure for an attacker.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مثال إعدادات عميل (نسخة مختبر)\ncat > ~/linux-lab/ssh/config <<'EOF'\nHost prod\n    HostName 203.0.113.10\n    User deploy\n    Port 22\n    IdentityFile ~/.ssh/id_ed25519\n    ServerAliveInterval 60\n\nHost db-private\n    HostName 10.0.0.20\n    User deploy\n    ProxyJump prod\nEOF\nchmod 600 ~/linux-lab/ssh/config\ncat ~/linux-lab/ssh/config",
          explanation: {
            ar: "ssh prod وssh db-private بدل أوامر طويلة خطرة النسخ.",
            en: "ssh prod and ssh db-private instead of long copy-dangerous commands.",
          },
          expectedOutput: "Host prod\n    HostName 203.0.113.10",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 203.0.113 عنوان توثيق محجوز",
            en: "Note: 203.0.113 is a reserved documentation address",
          },
          body: {
            ar: "أمثلة الكورس تستخدم عناوين توثيق لا خوادم حقيقية؛ استبدل بعناوينك عند التطبيق.",
            en: "Course examples use documentation addresses, not real servers; substitute yours when applying.",
          },
        },
      },
      {
        title: {
          ar: "تحصين خادم بترتيب لا يقفلك",
          en: "Server hardening in lockout-proof order",
        },
        paragraphs: {
          ar: [
            "تسلسل مقدس: مفاتيح تعمل، جلسة ثانية ناجحة بالمفتاح، نسخة إعداد sshd_config احتياطية، تعديل، sshd -t اختبار، restart خدمة، جلسة جديدة ناجحة، عندها فقط إغلاق القديمة. أي اختصار قد يعني استردادًا عبر لوحة مزود سحابة.",
            "fail2ban يقرأ سجلات فشل ويحظر IP مؤقتًا؛ مع مفاتيح فقط ومنع كلمات سر يصبح ضجيج المسح بلا أسنان. تحديثات أمنية ومراجعة authorized_keys دوريًا تكمل الصورة.",
          ],
          en: [
            "Sacred sequence: keys working, second session succeeding by key, sshd_config backup, edit, sshd -t test, service restart, new session succeeding, only then close the old. Any shortcut may mean recovery via cloud provider console.",
            "fail2ban reads failure logs and temporarily bans IPs; with keys-only and passwords disabled, scan noise becomes toothless. Security updates and periodic authorized_keys review complete the picture.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مقتطف تقوية لمراجعة (غير مطبق هنا)\ncat > ~/linux-lab/sshd-hardening.conf <<'EOF'\nPasswordAuthentication no\nPermitRootLogin no\nMaxAuthTries 3\nAllowUsers deploy\nEOF\ncat ~/linux-lab/sshd-hardening.conf\necho 'Apply only after key login works in a second session; test with: sudo sshd -t'",
          explanation: {
            ar: "تحصين مكتوب ومراجع قبل أي تطبيق حقيقي.",
            en: "Hardening written and reviewed before any real application.",
          },
          expectedOutput: "PasswordAuthentication no\nPermitRootLogin no",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: جلسة ثانية قبل إغلاق الأولى قانون",
            en: "Security: second session before closing the first is law",
          },
          body: {
            ar: "كل تغيير SSH أو جدار على خادم بعيد يختبر بجلسة جديدة والقديمة مفتوحة؛ بلا استثناء.",
            en: "Every SSH or firewall change on a remote server is tested with a new session while the old stays open; no exceptions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منع كلمات السر قبل اختبار مفاتيح بجلسة ثانية",
          en: "Mistake: disabling passwords before testing keys in a second session",
        },
        body: {
          ar: "قفل ذاتي كلاسيكي؛ اختبر ثم حصّن ثم اختبر مجددًا.",
          en: "Classic self-lockout; test, harden, test again.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات .ssh واسعة ورفض صامت",
          en: "Mistake: wide .ssh permissions and silent refusal",
        },
        body: {
          ar: "700 مجلد و600 خاص وauthorized_keys؛ ssh -v يكشف سبب الرفض.",
          en: "700 directory, 600 private and authorized_keys; ssh -v reveals refusal reason.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قبول بصمة مضيف متغيرة بلا تحقق",
          en: "Mistake: accepting a changed host fingerprint unverified",
        },
        body: {
          ar: "قد يكون هجوم وسيط أو إعادة بناء؛ تحقق من قناة موثوقة قبل حذف known_hosts.",
          en: "May be man-in-the-middle or rebuild; verify via trusted channel before deleting known_hosts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هوية SSH تدريبية كاملة",
          en: "Exercise: complete practice SSH identity",
        },
        prompt: {
          ar: "ولّد زوج Ed25519 تدريبيًا بصلاحيات صحيحة واعرض بصمته واكتب config عميل باسم prod وهمي بصلاحية 600.",
          en: "Generate a practice Ed25519 pair with correct permissions, show fingerprint, write a client config with a dummy prod alias at 600.",
        },
        requirements: {
          ar: ["صلاحيات موثقة بـstat.", "config بلا كلمات سر."],
          en: [
            "Permissions documented with stat.",
            "Config without passwords.",
          ],
        },
        hint: {
          ar: "ssh-keygen وchmod وstat كما في الدرس.",
          en: "ssh-keygen, chmod, stat as in the lesson.",
        },
        solution: {
          language: "bash",
          code: "stat -c '%a %n' ~/linux-lab/ssh/id_practice ~/linux-lab/ssh/config\nssh-keygen -lf ~/linux-lab/ssh/id_practice.pub\ngrep -c '^Host ' ~/linux-lab/ssh/config",
          explanation: {
            ar: "هوية تدريبية آمنة بلا لمس مفاتيحك الحقيقية.",
            en: "Safe practice identity without touching your real keys.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تحصين بلا قفل ذاتي",
          en: "Exercise: hardening plan without self-lockout",
        },
        prompt: {
          ar: "اكتب خطة تحصين خادم جديد مرتبة من أول دخول إلى منع كلمات سر، مع نقطة تحقق جلسة ثانية واختبار sshd -t ورجوع.",
          en: "Write an ordered new-server hardening plan from first login to disabling passwords, with second-session checkpoint, sshd -t test, and rollback.",
        },
        requirements: {
          ar: [
            "ترتيب يمنع القفل الذاتي صراحة.",
            "رجوع من نسخة إعداد احتياطية.",
          ],
          en: [
            "Order explicitly preventing self-lockout.",
            "Rollback from config backup.",
          ],
        },
        hint: {
          ar: "مفاتيح، اختبار، نسخ إعداد، تعديل، اختبار، restart، اختبار.",
          en: "Keys, test, backup config, edit, test, restart, test.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/linux-lab/ssh-hardening-plan.txt <<'EOF'\n1. Login, create deploy user with sudo\n2. Install public key; test NEW session by key\n3. Backup sshd_config; apply hardening snippet\n4. sudo sshd -t && sudo systemctl restart ssh\n5. Test another NEW session; only then close old\n6. Rollback: restore backup via old session/console\nEOF\ncat ~/linux-lab/ssh-hardening-plan.txt",
          explanation: {
            ar: "خطة مرتبة بنقاط تحقق ورجوع تحميك من نفسك.",
            en: "Ordered plan with checkpoints and rollback protects you from yourself.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مفاتيح Ed25519 بعبارة مرور معيار؛ خاص لا يغادر جهازك.",
      "صلاحيات 700 و600 شرط عمل لا زينة.",
      "config عميل أسماء مختصرة وقفزات Bastion آمنة.",
      "تحصين بعد اختبار مفاتيح بجلسة ثانية وsshd -t دائمًا.",
      "بصمة مضيف متغيرة إنذار يتحقق لا يحذف بعمى.",
    ],
    takeawaysEn: [
      "Ed25519 keys with passphrase are standard; private never leaves your machine.",
      "700 and 600 permissions are a working condition, not decoration.",
      "Client config aliases and safe bastion jumps.",
      "Harden after key test in second session, always sshd -t.",
      "Changed host fingerprint is an alarm to verify, not blindly delete.",
    ],
    glossary: [
      {
        term: "Key pair",
        definition: {
          ar: "مفتاح خاص سري وعام يوزع لإثبات الهوية بلا كلمة سر.",
          en: "Secret private and distributed public proving identity without password.",
        },
      },
      {
        term: "authorized_keys",
        definition: {
          ar: "ملف على الخادم بالمفاتيح العامة المسموح دخولها.",
          en: "Server file of public keys allowed to log in.",
        },
      },
      {
        term: "Host key fingerprint",
        definition: {
          ar: "بصمة هوية الخادم تتحقق أول اتصال وعند تغيرها.",
          en: "Server identity fingerprint verified first connection and on change.",
        },
      },
      {
        term: "Bastion / ProxyJump",
        definition: {
          ar: "خادم وسيط آمن للوصول لشبكة خاصة عبر SSH.",
          en: "Secure intermediary reaching a private network via SSH.",
        },
      },
      {
        term: "fail2ban",
        definition: {
          ar: "حظر مؤقت لعناوين تفشل دخولًا متكررًا.",
          en: "Temporary ban of repeatedly failing login addresses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض Linux: هوية تدريب SSH\nssh-keygen -lf ~/linux-lab/ssh/id_practice.pub\nstat -c '%a %n' ~/linux-lab/ssh/id_practice ~/linux-lab/ssh/config\nssh -V",
    quiz: [
      {
        questionAr: "تريد منع كلمات سر SSH على خادم بعيد. الترتيب الآمن؟",
        questionEn:
          "You want to disable SSH passwords on a remote server. Safe order?",
        optionsAr: [
          "مفاتيح تعمل بجلسة ثانية، نسخ إعداد، تعديل، sshd -t، restart، اختبار جديد",
          "منع فورًا ثم تجربة مفاتيح",
          "حذف sshd_config",
          "إغلاق جلستك أولًا",
        ],
        optionsEn: [
          "Keys working in second session, backup config, edit, sshd -t, restart, new test",
          "Disable immediately, then try keys",
          "Delete sshd_config",
          "Close your session first",
        ],
        answer: 0,
        explanationAr: "اختبار قبل تحصين وجلسة قديمة مفتوحة حتى نجاح جديدة.",
        explanationEn:
          "Test before hardening; old session open until new succeeds.",
      },
      {
        questionAr: "ssh يرفض مفتاحك وصلاحية الخاص 644. السبب والإصلاح؟",
        questionEn:
          "ssh refuses your key; private permission is 644. Cause and fix?",
        optionsAr: [
          "المفتاح قصير",
          "واسعة جدًا؛ chmod 600 للخاص و700 للمجلد",
          "يحتاج 777",
          "الخادم يرفض Ed25519 دائمًا",
        ],
        optionsEn: [
          "Key is short",
          "Too wide; chmod 600 private, 700 directory",
          "Needs 777",
          "Server always refuses Ed25519",
        ],
        answer: 1,
        explanationAr: "ssh يفرض صلاحيات صارمة حماية للخاص.",
        explanationEn:
          "ssh enforces strict permissions protecting the private key.",
      },
      {
        questionAr: "بصمة مضيف خادمك تغيرت فجأة. التصرف المهني؟",
        questionEn:
          "Your server's host fingerprint suddenly changed. Professional action?",
        optionsAr: [
          "احذف known_hosts وادخل فورًا",
          "تجاهل دائمًا",
          "توقف وتحقق من قناة موثوقة قبل قبول أو حذف تحذير",
          "أرسل كلمة سرك للتحقق",
        ],
        optionsEn: [
          "Delete known_hosts and enter immediately",
          "Always ignore",
          "Stop and verify via trusted channel before accepting or deleting warning",
          "Send your password to verify",
        ],
        answer: 2,
        explanationAr:
          "تغير بصمة قد يكون هجوم وسيط أو إعادة بناء مشروعة؛ التحقق يحسم.",
        explanationEn:
          "Fingerprint change may be man-in-the-middle or legitimate rebuild; verification decides.",
      },
      {
        questionAr: "لماذا مفاتيح بعبارة مرور تتفوق على كلمة سر خادم؟",
        questionEn: "Why do passphrase keys beat a server password?",
        optionsAr: [
          "أسرع كتابة فقط",
          "تلغي الحاجة لتحديثات",
          "تعمل بلا شبكة",
          "لا سر يسافر أو يُخمن عن بعد؛ خاص محلي محمي بعبارة",
        ],
        optionsEn: [
          "Only faster to type",
          "Eliminate update need",
          "Work without network",
          "No secret travels or is remotely guessed; private local, passphrase-protected",
        ],
        answer: 3,
        explanationAr: "إثبات امتلاك بتوقيع تحدٍ دون إرسال السر.",
        explanationEn:
          "Proof of possession by signing a challenge without sending the secret.",
      },
    ],
  },
  {
    slug: "logs-monitoring",
    titleAr: "السجلات والمراقبة: journal وtop وdf وتنبيه قبل الكارثة",
    titleEn:
      "Logs and monitoring: journal, top, df, and alerting before disaster",
    summaryAr:
      "خادم بلا مراقبة يفشل بصمت ويُكتشف من شكوى مستخدم. سجلات journal و/var/log، وموارد top وfree وdf وdu، وحمل وعمليات، وتدوير سجلات، وفحوص صحة مجدولة بتنبيه — منظومة ترى المشكلة وهي صغيرة: قرص يمتلئ ببطء، ذاكرة تتسرب، خدمة تعيد تشغيل نفسها كل ساعة.",
    summaryEn:
      "An unmonitored server fails silently and is discovered by user complaint. Journal and /var/log logs, top/free/df/du resources, load and processes, log rotation, scheduled health checks with alerting—a system seeing problems while small: a disk slowly filling, memory leaking, a service restarting hourly.",
    duration: "80 دقيقة",
    source: "https://www.freedesktop.org/software/systemd/man/journalctl.html",
    prerequisitesAr: [
      "الدروس السابقة: خدمات وعمليات وأدوات نص وcron.",
      "سكربت health.sh وقالب سجل مؤرخ.",
      "قراءة فقط في التمارين؛ لا حذف سجلات نظام.",
    ],
    prerequisitesEn: [
      "Previous lessons: services, processes, text tools, cron.",
      "health.sh script and dated log template.",
      "Read-only exercises; no deleting system logs.",
    ],
    objectivesAr: [
      "قراءة سجلات نظام وخدمات بـjournalctl وملفات /var/log بمرشحات.",
      "قياس معالج وذاكرة وحمل بـtop وfree وvmstat وقراءتها بسياق.",
      "قياس قرص بـdf وdu وتحديد مستهلك مساحة بمنهج.",
      "شرح تدوير سجلات logrotate وحجم journal وحدوده.",
      "بناء فحص صحة مجدول بعتبات وتنبيه فشل واضح.",
    ],
    objectivesEn: [
      "Read system/service logs via journalctl and /var/log files with filters.",
      "Measure CPU, memory, load with top, free, vmstat in context.",
      "Measure disk with df and du; find space consumer methodically.",
      "Explain logrotate and journal size limits.",
      "Build a scheduled health check with thresholds and clear failure alert.",
    ],
    explanationAr: [
      "مصدران للسجلات: journal مركزي لخدمات systemd ونواة، وملفات /var/log لخدمات تقليدية كـnginx وauth.log لمحاولات دخول. journalctl -p err --since today أخطاء اليوم، وgrep فاشل دخول في auth.log تحقيق أمني أول. زمن موحد ومرشحات تجعل journal نقطة بدء، وملفات خاصة عند حاجة خدمة بعينها.",
      "ذاكرة لينكس تخدع المبتدئ: free يعرض used عاليًا لأن النواة تستخدم الفارغ Cache قابلة للاسترجاع؛ الرقم الحقيقي available. Swap ممتلئ مع ضغط ذاكرة يعني تباطؤًا شديدًا. top حمل ومعالج وذاكرة حية، وvmstat تاريخ قصير لضغط إدخال/إخراج وانتظار. رقم بلا سياق أنوية وزمن لا حكم.",
      "قرص: df -h أنظمة ملفات ونسب امتلاء، du -sh مجلدات مستهلكة، du -h --max-depth=1 /var فرز أول. ملف محذوف مفتوح بعملية لا يحرر مساحته حتى تغلق — df ممتلئ وdu صغير لغز كلاسيكي حله lsof +L1. inode ممتلئة تمنع إنشاء ملفات رغم مساحة فارغة؛ df -i يفحصها.",
      "مراقبة ناضجة عتبات وتنبيه لا عيون بشرية: فحص مجدول يقيس قرصًا وذاكرة وخدمات وشهادة TLS ويخرج برمز فشل وينبه. logrotate يدور ملفات، وjournal له حد حجم SystemMaxUse. راقب ما يقتل خدمتك فعلًا: قرص وذاكرة وخدمة أساسية وشهادة منتهية ونسخ احتياطي فاشل — خمسة تنبيهات صادقة خير من لوحة مئة رسم لا ينظر إليها أحد.",
    ],
    explanationEn: [
      "Two log sources: central journal for systemd services and kernel, /var/log files for traditional services like nginx and auth.log for login attempts. journalctl -p err --since today is today's errors; grepping failed logins in auth.log is first security investigation. Unified time and filters make journal the starting point, private files when a specific service needs.",
      "Linux memory deceives beginners: free shows high used because the kernel uses spare as reclaimable cache; the real number is available. Full swap under memory pressure means severe slowdown. top is live load/CPU/memory; vmstat short history of I/O pressure and waiting. A number without core and time context is no judgment.",
      "Disk: df -h filesystems and fill percentages, du -sh consuming directories, du -h --max-depth=1 /var first sort. A deleted file still open by a process does not free space until closed—df full and du small is a classic puzzle solved by lsof +L1. Full inodes prevent file creation despite free space; df -i checks.",
      "Mature monitoring is thresholds and alerting, not human eyes: a scheduled check measuring disk, memory, services, TLS certificate, exiting failure and alerting. logrotate rotates files; journal has SystemMaxUse size cap. Monitor what actually kills your service: disk, memory, core service, expiring certificate, failed backup—five honest alerts beat a hundred-chart dashboard nobody watches.",
    ],
    sections: [
      {
        title: {
          ar: "سجلات بأخطاء اليوم ومحاولات دخول",
          en: "Logs: today's errors and login attempts",
        },
        paragraphs: {
          ar: [
            "ابدأ بأخطاء journal اليوم مرتبة زمنيًا، ثم خدمة بعينها عند اشتباه. auth.log أو journal وحدة ssh يعرض محاولات فاشلة؛ آلاف من عنوان واحد مسح كلمات سر يستحق fail2ban ومراجعة تحصين.",
            "لا تشارك سجلات خامًا علنًا؛ فيها عناوين ومستخدمون ومسارات وأحيانًا أسرار تسربت لرسائل خطأ. نقِّ قبل مشاركة.",
          ],
          en: [
            "Start with today's journal errors chronologically, then a specific service on suspicion. auth.log or ssh unit journal shows failed attempts; thousands from one address is password scanning deserving fail2ban and hardening review.",
            "Never share raw logs publicly; they contain addresses, users, paths, sometimes secrets leaked into error messages. Sanitize before sharing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فرز سجل، قراءة فقط\njournalctl -p err --since today -n 10 --no-pager 2>/dev/null | tail -10\necho ---; ls -lh /var/log/*.log 2>/dev/null | head -5\njournalctl --disk-usage 2>/dev/null || true",
          explanation: {
            ar: "أخطاء اليوم وحجم سجلات وملفات تقليدية.",
            en: "Today's errors, log size, traditional files.",
          },
          expectedOutput: "Archived and active journals take up 64M (example)",
        },
        table: {
          title: {
            ar: "قرار: مؤشر مراقبة وعتبته؟",
            en: "Decision: monitoring metric and threshold?",
          },
          headers: {
            ar: ["المؤشر", "عتبة تنبيه", "فعل"],
            en: ["Metric", "Alert threshold", "Action"],
          },
          rows: [
            {
              cellsAr: ["قرص /", "80% تحذير 90% حرج", "تدوير/أرشفة/توسعة"],
              cellsEn: [
                "Disk /",
                "80% warn, 90% critical",
                "Rotate/archive/expand",
              ],
            },
            {
              cellsAr: ["ذاكرة available", "أقل 10% مستمر", "تحقيق تسرب/ترقية"],
              cellsEn: [
                "Memory available",
                "Under 10% sustained",
                "Leak hunt/upgrade",
              ],
            },
            {
              cellsAr: ["خدمة أساسية", "غير نشطة", "إعادة وتشخيص سجل"],
              cellsEn: [
                "Core service",
                "Inactive",
                "Restart and log diagnosis",
              ],
            },
            {
              cellsAr: ["شهادة TLS", "انتهاء خلال 14 يومًا", "تجديد مجدول"],
              cellsEn: [
                "TLS certificate",
                "Expires within 14 days",
                "Scheduled renewal",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سجلات خام لا تُنشر",
            en: "Security: raw logs are not published",
          },
          body: {
            ar: "عناوين ومستخدمون ومسارات وأسرار محتملة؛ لخص ونقِّ قبل أي مشاركة خارج فريقك.",
            en: "Addresses, users, paths, possible secrets; summarize and sanitize before sharing outside your team.",
          },
        },
      },
      {
        title: {
          ar: "موارد بسياق: ذاكرة وحمل وضغط",
          en: "Resources in context: memory, load, pressure",
        },
        paragraphs: {
          ar: [
            "free -h واقرأ available لا used وحده. uptime حمل مقابل nproc. vmstat 1 3 ثلاث لقطات ضغط. عملية ذاكرة تنمو باستمرار عبر أيام تسرب محتمل؛ لقطة واحدة لا تثبت اتجاهًا، سلسلة قياسات تثبت.",
            "OOM Killer نواة تقتل عملية عند نفاد ذاكرة حماية للنظام؛ سجلها في journal يفسر خدمة ماتت بلا سبب ظاهر.",
          ],
          en: [
            "free -h, read available not used alone. uptime load versus nproc. vmstat 1 3 three pressure snapshots. A process's memory growing continuously over days is a possible leak; one snapshot proves no trend, a measurement series does.",
            "OOM Killer is the kernel killing a process on memory exhaustion to protect the system; its journal record explains a service dying without apparent cause.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# موارد بسياق\nfree -h\nuptime; echo "cores $(nproc)"\nvmstat 1 3 2>/dev/null | tail -3 || cat /proc/loadavg\nps -o pid,%mem,rss,comm --sort=-%mem | head -4',
          explanation: {
            ar: "ذاكرة متاحة وحمل بأنوية وأكبر مستهلكين.",
            en: "Available memory, load with cores, top consumers.",
          },
          expectedOutput:
            "Mem: 7.8Gi 2.1Gi 1.0Gi 0.2Gi 4.5Gi 5.2Gi available (example)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Cache ذاكرة مستخدمة بحكمة",
            en: "Note: cache is wisely used memory",
          },
          body: {
            ar: "ذاكرة فارغة تمامًا هدر؛ النواة تخزن ملفات وتسترجع عند حاجة تطبيق.",
            en: "Completely free memory is waste; kernel caches files and reclaims when apps need.",
          },
        },
      },
      {
        title: {
          ar: "قرص يمتلئ: df وdu ولغز المحذوف المفتوح",
          en: "Filling disk: df, du, deleted-open puzzle",
        },
        paragraphs: {
          ar: [
            "df -h نسبة، du فرز مجلدات من الأعلى، نزول تدريجي لأكبر مستهلك. سجلات أو نسخ احتياطية أو حاويات قديمة متهمون معتادون. لا تحذف بعمى؛ حدد مالك وسياسة تدوير أو أرشفة.",
            "df ممتلئ وdu لا يجد: ملف محذوف مفتوح بعملية أو تركيب يخفي مجلدًا تحته. lsof +L1 وفحص تركيبات يحسمان اللغز.",
          ],
          en: [
            "df -h percentage, du sort directories from top, descend gradually to biggest consumer. Logs, backups, old containers are usual suspects. Do not delete blindly; identify owner and rotation or archive policy.",
            "df full and du cannot find: deleted-open file or a mount hiding a directory beneath. lsof +L1 and mount inspection settle the puzzle.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقيق قرص\n\ndf -h / /var 2>/dev/null | head -5\ndf -i / | tail -1\ndu -sh ~/linux-lab/* 2>/dev/null | sort -hr | head -5",
          explanation: {
            ar: "نسبة قرص وinode وأكبر مجلدات تدريبك.",
            en: "Disk percentage, inodes, your lab's biggest directories.",
          },
          expectedOutput: "/dev/sda1 50G 20G 28G 42% / (example)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قرص 100% يسقط خدمات بلا إنذار أخير",
            en: "Warning: 100% disk drops services with no final warning",
          },
          body: {
            ar: "تنبيه عند 80% وتصعيد 90%؛ انتظار الامتلاء الكامل إدارة بالكارثة.",
            en: "Alert at 80%, escalate 90%; waiting for full is management by disaster.",
          },
        },
      },
      {
        "title": {
          "ar": "سيناريو سهل أولًا: كشف شذوذ الدخول من سجلاتك — خط أساس ثم عتبة (Login Anomaly Detection)",
          "en": "Easy scenario first: detecting login anomalies from your logs — baseline, then threshold"
        },
        "paragraphs": {
          "ar": [
            "خادمك في مختبرك عادته خمس محاولات SSH فاشلة يوميًا من نسيان كلمات مرور. اليوم مئتان من عنوان واحد في ساعة. كشف الشذوذ (Anomaly Detection) بمدخله البسيط: عدّ، قارن بخط الأساس (Baseline)، أنذر عند تجاوز عتبة، ثم حقّق في نجاحات المصدر نفسه — فشل كثير ثم نجاح واحد هو القصة الأخطر.",
            "شرح سطرًا سطرًا: (1) grep 'Failed password' يرشّح الفشل. (2) awk يستخرج عنوان المصدر. (3) sort | uniq -c | sort -nr يعدّ ويرتّب تنازليًا. (4) lastb يعرض محاولات الدخول الفاشلة المسجلة وlast يعرض الناجحة للمقارنة. (5) journalctl -u ssh --since يقيّد بزمن. شغّلها على سجل مختبرك واكتب خط أساس خادمك قبل أن تحتاجه.",
            "ثم توسّع: اجعل السجلات دائمة (persistent journald) ومرسلة لجامع مركزي عبر rsyslog، وأتمت العدّ بتنبيه، واربط fail2ban بالحظر المؤقت. سجل يمحوه المهاجم محليًا لا يحمي أحدًا؛ النسخة المركزية هي الشاهد."
          ],
          "en": [
            "Your lab server normally sees five failed SSH attempts a day from forgotten passwords. Today: two hundred from one address in an hour. Anomaly detection at its simple entry: count, compare to baseline, alert past a threshold, then investigate that source's successes — many failures then one success is the most dangerous story.",
            "Line by line: (1) grep 'Failed password' filters failures. (2) awk extracts the source address. (3) sort | uniq -c | sort -nr counts and ranks descending. (4) lastb shows recorded failed logins and last shows successes for comparison. (5) journalctl -u ssh --since bounds by time. Run them on your lab log and write your server's baseline before you need it.",
            "Then expand: make logs persistent (persistent journald) and shipped to a central collector via rsyslog, automate counting with alerts, and tie fail2ban to temporary blocking. A log an attacker erases locally protects no one; the central copy is the witness."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# عدّ فشل SSH لكل مصدر في سجلك أنت\ngrep 'Failed password' /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head\n# فشل وناجح للمقارنة\nsudo lastb -n 5\nlast -n 5\n# آخر ساعة فقط من journald\njournalctl -u ssh --since '1 hour ago' --no-pager | grep -c 'Failed password'",
          "explanation": {
            "ar": "مصدر واحد بـ212 فشلًا مقابل عادة خمسة يوميًا: شذوذ يستحق تحقيقًا فوريًا في نجاحاته.",
            "en": "One source with 212 failures against a baseline of five a day: an anomaly demanding immediate investigation of its successes."
          },
          "expectedOutput": "    212 203.0.113.77\n      4 10.0.0.50\nbtmp begins Mon Dec 28 00:00:00 2026\nsanad    pts/0        10.0.0.50        Mon Dec 28 20:41   still logged in\n208"
        },
        "callout": {
          "kind": "security",
          "title": {
            "ar": "زاوية الأمن — مختبرك أو خادمك المصرح فقط (Security Angle — Your Lab or Authorized Server Only)",
            "en": "Security angle — your lab or authorized server only"
          },
          "body": {
            "ar": "سطح الهجوم: تخمين كلمات مرور واختراق صامت يختبئ في ضجيج السجلات. الدفاع: خط أساس وعتبات وfail2ban وسجلات مركزية دائمة. حلّل سجلات أنظمتك المصرحة فقط.",
            "en": "Attack surface: password guessing and quiet compromise hiding in log noise. Defense: baselines, thresholds, fail2ban, persistent central logs. Analyze only your authorized systems' logs."
          }
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة used ذاكرة كأزمة وavailable وفيرة",
          en: "Mistake: reading memory used as crisis while available is plentiful",
        },
        body: {
          ar: "Cache قابلة للاسترجاع؛ available هو رقم الحكم.",
          en: "Cache is reclaimable; available is the judgment number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف سجلات ضخمة بلا تدوير مستقبلي",
          en: "Mistake: deleting huge logs without future rotation",
        },
        body: {
          ar: "تمتلئ مجددًا؛ logrotate وحد journal علاج سبب لا عرض.",
          en: "They refill; logrotate and journal cap treat cause, not symptom.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تنبيهات كثيرة كاذبة تُتجاهل كلها",
          en: "Mistake: many false alerts all ignored",
        },
        body: {
          ar: "إرهاق تنبيه يقتل مراقبة؛ عتبات صادقة قليلة خير من ضجيج شامل.",
          en: "Alert fatigue kills monitoring; few honest thresholds beat total noise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقرير صحة خادم من صفحة",
          en: "Exercise: one-page server health report",
        },
        prompt: {
          ar: "اجمع أخطاء اليوم وذاكرة متاحة وحمل بأنوية وقرص ونسبة وفاشلات systemd في تقرير مقروء بأوامر حقيقية.",
          en: "Collect today's errors, available memory, load with cores, disk percentage, systemd failures into a readable report with real commands.",
        },
        requirements: {
          ar: ["كل قسم بأمره ونتيجته.", "حكم نهائي سليم/يحتاج انتباه بأدلة."],
          en: [
            "Each section with command and result.",
            "Final healthy/needs-attention judgment with evidence.",
          ],
        },
        hint: {
          ar: "health.sh أساس؛ أضف journal وفاشلات.",
          en: "health.sh base; add journal and failures.",
        },
        solution: {
          language: "bash",
          code: "~/bin/health.sh\nsystemctl list-units --failed --no-legend | head -5\njournalctl -p err --since today -n 3 --no-pager 2>/dev/null | tail -3\ndf -h / | tail -1; free -h | head -2",
          explanation: {
            ar: "تقرير صفحة واحدة يصلح لاجتماع أو تذكرة.",
            en: "One-page report fit for a meeting or ticket.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص عتبات برمز خروج",
          en: "Exercise: threshold check with exit code",
        },
        prompt: {
          ar: "سكربت يفحص قرص / فوق 85% وخدمة cron نشطة، يطبع OK أو WARN على stderr ويخرج برمز يعكس الحالة.",
          en: "A script checking disk / over 85% and cron service active, printing OK or WARN on stderr, exiting with status-reflecting code.",
        },
        requirements: {
          ar: ["عتبتان وفحص خدمة.", "رمز خروج صادق للجدولة."],
          en: [
            "Two thresholds and a service check.",
            "Honest exit code for scheduling.",
          ],
        },
        hint: {
          ar: "df pcent وsystemctl is-active.",
          en: "df pcent and systemctl is-active.",
        },
        solution: {
          language: "bash",
          code: "cat > ~/bin/threshold-check.sh <<'EOF'\n#!/usr/bin/env bash\nset -uo pipefail\nfail=0\nusage=$(df --output=pcent / | tail -1 | tr -dc '0-9')\n(( usage > 85 )) && { echo \"WARN disk ${usage}%\" >&2; fail=1; }\nsystemctl is-active --quiet cron 2>/dev/null || systemctl is-active --quiet systemd-journald || { echo 'WARN core service inactive' >&2; fail=1; }\n(( fail == 0 )) && echo \"OK disk ${usage}% services active\"\nexit $fail\nEOF\nchmod 700 ~/bin/threshold-check.sh; ~/bin/threshold-check.sh; echo \"exit=$?\"",
          explanation: {
            ar: "فحص عتبات يصلح cron بتنبيه عند فشل فقط.",
            en: "Threshold check fit for cron, alerting only on failure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "journal مركزي و/var/log تقليدي؛ ابدأ بأخطاء اليوم.",
      "available ذاكرة الحكم وCache حكمة نواة لا أزمة.",
      "df نسبة وdu مستهلك وlsof لغز محذوف مفتوح.",
      "logrotate وحد journal يمنعان سجلًا يأكل قرصًا.",
      "مراقبة عتبات قليلة صادقة بتنبيه قبل كارثة.",
    ],
    takeawaysEn: [
      "Central journal and traditional /var/log; start with today's errors.",
      "Available is memory's judgment; cache is kernel wisdom, not crisis.",
      "df percentage, du consumer, lsof deleted-open puzzle.",
      "logrotate and journal cap stop logs eating disk.",
      "Monitoring is few honest thresholds alerting before disaster.",
    ],
    glossary: [
      {
        term: "journal",
        definition: {
          ar: "سجل systemd المركزي المفهرس للخدمات والنواة.",
          en: "systemd's central indexed log for services and kernel.",
        },
      },
      {
        term: "Available memory",
        definition: {
          ar: "ذاكرة متاحة لتطبيقات جديدة شاملة Cache قابلة للاسترجاع.",
          en: "Memory available to new apps including reclaimable cache.",
        },
      },
      {
        term: "OOM Killer",
        definition: {
          ar: "آلية نواة تقتل عملية عند نفاد ذاكرة حماية للنظام.",
          en: "Kernel mechanism killing a process on memory exhaustion.",
        },
      },
      {
        term: "Inode",
        definition: {
          ar: "بنية ملف وصفية؛ نفادها يمنع إنشاء ملفات رغم مساحة.",
          en: "File metadata structure; exhaustion blocks creation despite space.",
        },
      },
      {
        term: "Threshold alert",
        definition: {
          ar: "تنبيه عند تجاوز مؤشر حدًا مقصودًا قبل كارثة.",
          en: "Alert when a metric crosses a deliberate limit before disaster.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض Linux: مراقبة\nfree -h | head -2; df -h / | tail -1\nuptime; echo "cores $(nproc)"\nsystemctl list-units --failed --no-legend | head -3',
    quiz: [
      {
        questionAr: "free يظهر used عاليًا وavailable وفيرة. الحكم؟",
        questionEn: "free shows high used, plentiful available. Judgment?",
        optionsAr: [
          "أزمة ذاكرة حتمية",
          "سليم غالبًا؛ Cache قابلة للاسترجاع وavailable رقم الحكم",
          "يجب قتل عمليات فورًا",
          "swap وحده يقرر",
        ],
        optionsEn: [
          "Certain memory crisis",
          "Mostly healthy; cache reclaimable, available is judgment number",
          "Kill processes immediately",
          "Swap alone decides",
        ],
        answer: 1,
        explanationAr: "نواة تستخدم الفارغ Cache وتسترجعه عند حاجة.",
        explanationEn: "Kernel uses spare as cache, reclaims on need.",
      },
      {
        questionAr: "df يقول قرص 98% وdu لا يجد مستهلكًا كبيرًا. احتمال كلاسيكي؟",
        questionEn:
          "df says disk 98%, du finds no big consumer. Classic possibility?",
        optionsAr: [
          "القرص يكذب دائمًا",
          "journal يخفي ملفات",
          "ملف محذوف ما زال مفتوحًا بعملية؛ lsof +L1 يفحص",
          "inode لا علاقة لها أبدًا",
        ],
        optionsEn: [
          "Disk always lies",
          "Journal hides files",
          "Deleted file still open by a process; lsof +L1 checks",
          "Inodes never relevant",
        ],
        answer: 2,
        explanationAr: "مساحة محذوف مفتوح لا تتحرر حتى إغلاق العملية.",
        explanationEn: "Deleted-open space frees only when process closes.",
      },
      {
        questionAr: "خدمة ماتت فجأة وسجل journal فيه OOM. التفسير؟",
        questionEn: "A service died suddenly; journal shows OOM. Explanation?",
        optionsAr: [
          "جدار ناري قتلها",
          "cron حذفها",
          "شهادة انتهت",
          "نواة قتلتها عند نفاد ذاكرة حماية للنظام؛ تحقيق استهلاك وتسرب",
        ],
        optionsEn: [
          "Firewall killed it",
          "cron deleted it",
          "Certificate expired",
          "Kernel killed it on memory exhaustion protecting system; investigate consumption/leak",
        ],
        answer: 3,
        explanationAr: "OOM Killer قرار نواة أخير عند ضغط ذاكرة قاتل.",
        explanationEn:
          "OOM Killer is kernel's last decision under fatal memory pressure.",
      },
      {
        questionAr: "مراقبة خادم صغير بموارد محدودة. الأولوية؟",
        questionEn:
          "Monitoring a small server with limited resources. Priority?",
        optionsAr: [
          "عتبات صادقة: قرص وخدمة وذاكرة وشهادة ونسخ احتياطي بتنبيه",
          "مئة رسم بلا تنبيه",
          "عيون بشرية كل ساعة",
          "لا مراقبة حتى شكوى",
        ],
        optionsEn: [
          "Honest thresholds: disk, service, memory, certificate, backup with alerting",
          "Hundred charts, no alerts",
          "Human eyes hourly",
          "No monitoring until complaint",
        ],
        answer: 0,
        explanationAr: "ما يقتل خدمتك قليل معروف؛ نبه عليه قبل كارثة.",
        explanationEn:
          "What kills your service is few and known; alert before disaster.",
      },
    ],
  },
];
