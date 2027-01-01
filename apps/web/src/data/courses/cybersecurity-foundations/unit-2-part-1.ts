import type { CourseLesson } from "@/data/course-types";

export const cybersecurityUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "network-security-essentials",
    titleAr: "أمن الشبكات: تجزئة وجدار ناري وVPN وDNS آمن وWi-Fi محصن",
    titleEn:
      "Network security: segmentation, firewalls, VPN, secure DNS, and hardened Wi-Fi",
    summaryAr:
      "الشبكة ساحة المعركة والطريق معًا: تجزئة تحصر الاختراق، جدار ناري برفض افتراضي يغلق الأبواب، VPN يحمي الطريق لا الوجهة، DNS مفلتر يقطع النطاقات الخبيثة، وWi-Fi بإعدادات حديثة. نبني هنا دفاع شبكة منزل ومكتب صغير بفهم لا بمنتجات غالية.",
    summaryEn:
      "The network is both battlefield and road: segmentation contains breaches, a default-deny firewall closes doors, VPN protects the road not the destination, filtered DNS cuts malicious domains, and Wi-Fi with modern settings. Here we build home and small-office network defense by understanding, not expensive products.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/secure-our-world",
    prerequisitesAr: [
      "أساسيات الشبكات: IP ومنافذ وDNS وWi-Fi، ودروس الكورس السابقة.",
      "وصول لإعدادات راوترك المنزلي أو مكتبك لمراجعة قراءة على الأقل.",
      "لا تغييرات إنتاجية دون نسخة إعدادات وخطة تراجع.",
    ],
    prerequisitesEn: [
      "Networking fundamentals: IP, ports, DNS, Wi-Fi, and prior course lessons.",
      "Access to your home/office router settings for at least a read review.",
      "No production changes without config backup and rollback plan.",
    ],
    objectivesAr: [
      "تصميم تجزئة شبكة: ضيوف وIoT وعمل وخوادم منفصلة.",
      "ضبط جدار ناري بمبدأ الرفض الافتراضي وأقل منافذ مفتوحة.",
      "شرح ما يحميه VPN وما لا يحميه بصدق.",
      "استخدام DNS مفلتر وDNS مشفر ضد النطاقات الخبيثة والتنصت.",
      "تحصين Wi-Fi: WPA3 وكلمة قوية وتحديث راوتر وإدارة آمنة.",
    ],
    objectivesEn: [
      "Design network segmentation: guests, IoT, work, and servers separated.",
      "Configure a firewall by default-deny and fewest open ports.",
      "Explain honestly what a VPN protects and does not.",
      "Use filtered and encrypted DNS against malicious domains and snooping.",
      "Harden Wi-Fi: WPA3, strong passphrase, router updates, secure administration.",
    ],
    explanationAr: [
      "التجزئة تقسيم الشبكة لمناطق لا تثق ببعضها ضمنيًا: شبكة ضيوف للزوار، وأخرى لأجهزة IoT الرخيصة (كاميرات ومصابيح)، وأساسية للعمل، وربما معزولة للخوادم والنسخ. اختراق كاميرا ضعيفة حينها لا يصل لملفات العمل. في المنزل شبكة ضيوف منفصلة لأجهزة IoT والزوار خطوة واحدة بأثر ضخم، وفي المكتب VLANs بجدار بينها قواعد صريحة.",
      "الجدار الناري حارس منافذ واتجاهات: رفض افتراضي وارد، سماح صريح لما تحتاجه الخدمة فقط، ومراجعة قواعد دورية وحذف المنسي. إعادة توجيه منافذ (Port Forwarding) من الإنترنت لجهاز داخلي باب دائم؛ استبدله بـVPN للوصول عن بعد أو خدمة وسيطة آمنة. UPnP الذي يفتح منافذ تلقائيًا بطلب التطبيقات يعطل غالبًا في الشبكات الجادة.",
      "VPN نفق مشفر بين جهازك ونقطة خروج: يحمي من تنصت شبكة مقهى ويخفي عنوانك عن المواقع، لكنه ينقل الثقة لمزود VPN ولا يجعلك مجهولًا ولا يحمي من تصيد أو برمجية خبيثة أو حساب مخترق. VPN الشركة للوصول لمواردها الداخلية أداة عمل مشروعة بمصادقة قوية، وVPN تجاري رخيص مجهول الملكية قد يكون هو المتنصت. اختر بمعايير: سمعة وتدقيق وسياسة سجلات وقوانين بلد المزود.",
      "DNS دليل هاتف الإنترنت ونقطة تحكم ذهبية: DNS مفلتر يحجب نطاقات تصيد وبرمجيات خبيثة معروفة قبل الاتصال، وDNS مشفر (DoH/DoT) يمنع تنصت مزود الشبكة على استعلاماتك وعبثه بها. لكن الفلترة طبقة لا عصمة: نطاق خبيث جديد قد يمر، لذلك تكملها تحديثات وMFA وتدريب لا تستبدلها.",
    ],
    explanationEn: [
      "Segmentation divides the network into zones not implicitly trusting each other: guest network for visitors, another for cheap IoT (cameras, bulbs), main for work, perhaps isolated for servers and backups. A breached weak camera then cannot reach work files. At home a separate guest network for IoT and visitors is one step with huge impact; at the office, VLANs with explicit firewall rules between them.",
      "A firewall guards ports and directions: default-deny inbound, explicit allowance only for what a service needs, periodic rule review deleting the forgotten. Port forwarding from the internet to an internal device is a permanent door; replace it with VPN remote access or a secure intermediary service. UPnP, which opens ports automatically at apps' request, is usually disabled on serious networks.",
      "A VPN is an encrypted tunnel between your device and an exit point: it protects against café-network snooping and hides your address from sites, but shifts trust to the VPN provider and does not make you anonymous or protect against phishing, malware, or compromised accounts. A company VPN for internal resources is a legitimate work tool with strong authentication; a cheap commercial VPN of unknown ownership may itself be the snooper. Choose by criteria: reputation, audits, logging policy, provider-country laws.",
      "DNS is the internet's phonebook and a golden control point: filtered DNS blocks known phishing and malware domains before connection, and encrypted DNS (DoH/DoT) prevents network-provider snooping and tampering with queries. But filtering is a layer, not immunity: a new malicious domain may pass, so it complements updates, MFA, and training rather than replacing them.",
    ],
    sections: [
      {
        title: {
          ar: "راوترك: أول جدار وأكثر جهاز منسي",
          en: "Your router: first firewall and most forgotten device",
        },
        paragraphs: {
          ar: [
            "راجع راوترك الآن: برمجية محدّثة؟ كلمة إدارة غير الافتراضية وفريدة؟ إدارة عن بعد من الإنترنت معطلة؟ WPA3 أو WPA2-AES بكلمة طويلة؟ WPS معطل؟ شبكة ضيوف منفصلة؟ UPnP وإعادة توجيه منافذ مراجعة؟ الراوتر القديم بلا تحديثات يستبدل لا يرقع بالأمل.",
            "احفظ نسخة إعدادات قبل أي تغيير وغيّر بندًا واحدًا كل مرة مع اختبار، خاصة في مكتب يعمل عليه آخرون.",
          ],
          en: [
            "Audit your router now: firmware updated? Admin password non-default and unique? Remote internet administration disabled? WPA3 or WPA2-AES with a long passphrase? WPS disabled? Separate guest network? UPnP and port forwards reviewed? An old router without updates is replaced, not patched with hope.",
            "Save a config backup before changes and change one item at a time with testing, especially in an office others depend on.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# عنوان بوابتك افتراضية (موجه)، قراءة فقط\nip route 2>/dev/null | grep default || route -n 2>/dev/null | head\n# خوادم DNS تستخدمها آلتك\ncat /etc/resolv.conf 2>/dev/null | grep nameserver",
          explanation: {
            ar: "بوابتك وخادم DNS الحاليان بداية المراجعة.",
            en: "Your gateway and current DNS server start the audit.",
          },
          expectedOutput: "default via 192.168.1.1",
        },
        table: {
          title: {
            ar: "قرار: حاجة شبكية، ما الحل الآمن؟",
            en: "Decision: network need, what safe solution?",
          },
          headers: {
            ar: ["الحاجة", "الحل الخطر", "الحل الآمن"],
            en: ["Need", "Dangerous solution", "Safe solution"],
          },
          rows: [
            {
              cellsAr: [
                "وصول لملفات المكتب من المنزل",
                "إعادة توجيه RDP للإنترنت",
                "VPN بـMFA أو وصول Zero Trust",
              ],
              cellsEn: [
                "Office files from home",
                "Port-forward RDP to internet",
                "MFA VPN or Zero Trust access",
              ],
            },
            {
              cellsAr: [
                "كاميرات مراقبة رخيصة",
                "على شبكة العمل الرئيسية",
                "شبكة IoT/ضيوف معزولة",
              ],
              cellsEn: [
                "Cheap security cameras",
                "On main work network",
                "Isolated IoT/guest network",
              ],
            },
            {
              cellsAr: [
                "Wi-Fi مقهى للبنك",
                "اتصال مباشر بلا حذر",
                "تطبيق بنك + VPN موثوق أو بيانات هاتف",
              ],
              cellsEn: [
                "Café Wi-Fi for banking",
                "Direct careless connection",
                "Bank app + trusted VPN or mobile data",
              ],
            },
            {
              cellsAr: [
                "حجب نطاقات تصيد",
                "الاعتماد على انتباه فقط",
                "DNS مفلتر + تدريب + MFA",
              ],
              cellsEn: [
                "Block phishing domains",
                "Attention only",
                "Filtered DNS + training + MFA",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كلمة إدارة الراوتر الافتراضية باب مفتوح",
            en: "Warning: default router admin password is an open door",
          },
          body: {
            ar: "كلمات المصنع منشورة علنًا؛ غيّرها لفريدة طويلة في مدير كلماتك وعطّل الإدارة من الإنترنت.",
            en: "Factory passwords are publicly known; change to a unique long one in your manager and disable internet administration.",
          },
        },
      },
      {
        title: {
          ar: "تجزئة عملية للمنزل والمكتب الصغير",
          en: "Practical segmentation for home and small office",
        },
        paragraphs: {
          ar: [
            "منزل: شبكة رئيسية لأجهزتك، ضيوف للزوار وIoT، وكلمة مختلفة لكل منهما. مكتب: VLAN إدارة وموظفين وضيوف وIoT وخوادم، وقواعد جدار تسمح فقط بما يلزم (الموظفون للطابعة، لا الضيوف للخوادم). وثّق مخططًا بسيطًا؛ التجزئة غير الموثقة تتحول لقواعد منسية مثقوبة.",
            "اختبر التجزئة من شبكة الضيوف: هل تصل لملفات أو طابعة أو إدارة راوتر؟ يجب ألا تصل. اختبار فعلي لا افتراض إعداد.",
          ],
          en: [
            "Home: main network for your devices, guest for visitors and IoT, different passphrase each. Office: management, staff, guest, IoT, and server VLANs, firewall rules allowing only what's needed (staff to printer, guests never to servers). Document a simple diagram; undocumented segmentation becomes forgotten holed rules.",
            "Test segmentation from the guest network: can it reach files, printer, or router admin? It must not. Actual testing, not assumed settings.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > network-plan.txt <<'EOF'\nMain: laptops/phones (WPA3, long passphrase)\nGuest/IoT: visitors, cameras, TV (isolated, no LAN access)\nRules: guest -> internet only; main -> printer allowed\nRouter: updated, remote admin OFF, UPnP OFF, WPS OFF\nEOF\ncat network-plan.txt",
          explanation: {
            ar: "مخطط شبكة موثق قابل للاختبار.",
            en: "A documented, testable network plan.",
          },
          expectedOutput:
            "Guest/IoT: visitors, cameras, TV (isolated, no LAN access)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: IoT على شبكة الضيوف دائمًا",
            en: "Tip: IoT always on the guest network",
          },
          body: {
            ar: "كاميرا رخيصة بلا تحديثات لا تجاور ملفات عملك؛ العزل يحصر اختراقها المؤكد تقريبًا.",
            en: "A cheap camera without updates must not neighbor work files; isolation contains its near-certain breach.",
          },
        },
      },
      {
        title: {
          ar: "VPN وDNS بصدق تسويقي مضاد",
          en: "VPN and DNS with anti-marketing honesty",
        },
        paragraphs: {
          ar: [
            "استخدم VPN في شبكات عامة وللوصول لموارد عملك، وافهم أنه لا يخفيك من موقع سجلت دخولك فيه ولا يمنع تصيدًا. فعّل DNS مفلترًا موثوقًا في الراوتر أو الجهاز وDNS مشفرًا في المتصفح، وراقب أن فلترة مفرطة قد تكسر خدمات شرعية فتحتاج استثناءات موثقة.",
            "الوصول عن بعد لملفات مكتبك: VPN بمصادقة MFA أو حلول وصول صفري الثقة، لا إعادة توجيه منفذ RDP/SSH للإنترنت بكلمة مرور وحيدة؛ هذا الأخير من أكثر أبواب الفدية طرقًا آليًا.",
          ],
          en: [
            "Use VPN on public networks and to reach work resources, understanding it does not hide you from a site you logged into nor prevent phishing. Enable trusted filtered DNS on router or device and encrypted DNS in the browser, noting over-filtering may break legitimate services needing documented exceptions.",
            "Remote access to office files: MFA-authenticated VPN or zero-trust access solutions, never port-forwarded RDP/SSH to the internet with a lone password; the latter is among ransomware's most automatically knocked doors.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# أي DNS يجيبك، وهل مجال اختبار معروف محلول؟\nnslookup example.com 2>/dev/null | head -8 || dig +short example.com\n# IP عام خاص بك كما تراه مواقع (عبر خدمة معروفة تختارها)\n# curl -s https://ifconfig.me ; echo",
          explanation: {
            ar: "اعرف من يجيب DNS لديك قبل الوثوق بفلترته.",
            en: "Know who answers your DNS before trusting its filtering.",
          },
          expectedOutput: "Server: 192.168.1.1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: RDP مكشوف للإنترنت دعوة فدية",
            en: "Security: internet-exposed RDP is a ransomware invitation",
          },
          body: {
            ar: "منفذ سطح مكتب بعيد مفتوح يُطرق آليًا بلا توقف؛ VPN بـMFA أو إغلاق كامل.",
            en: "An open remote-desktop port is knocked automatically nonstop; MFA VPN or full closure.",
          },
        },
      },
      {
        title: {
          ar: "أدوات ملموسة في مختبرك: Nmap لرؤية منافذك وWireshark لقراءة حزمك",
          en: "Concrete tools in your lab: Nmap to see your ports and Wireshark to read your packets",
        },
        paragraphs: {
          ar: [
            "Nmap أداة مسح منافذ: تسأل جهازًا «ما الخدمات المستمعة عندك؟» وهي أول ما يستخدمه المدافع لجرد سطح هجومه. شغّلها هنا على آلة افتراضية في مختبرك المعزول فقط (العنوان 192.168.56.10 مثال شائع لشبكة Host-Only في VirtualBox) أو على جهازك نفسه 127.0.0.1؛ مسح أجهزة لا تملك تصريحًا صريحًا بها ممنوع وقد يكون جريمة في بلدك.",
            "اقرأ المخرجات سطرًا سطرًا: سطر PORT/STATE/SERVICE/VERSION عناوين الأعمدة. ‏22/tcp open ssh يعني منفذ SSH مفتوحًا يستقبل اتصالات — متوقع في خادم تديره عن بعد، وخطر إن لم تعرفه. ‏80/tcp open http يعني موقعًا غير مشفر؛ اسأل لماذا لا يوجد 443 https بدلًا منه. ‏3306/tcp open mysql يعني قاعدة بيانات مكشوفة على الشبكة، وهذا يجب أن يكون مغلقًا أو مقيدًا بجدار ناري إلا لخادم التطبيق. القاعدة: كل منفذ مفتوح لا تستطيع تبريره بجملة واحدة يُغلق أو يُقيّد، ثم أعد المسح لتتحقق أن الإغلاق نجح فعلًا.",
            "Wireshark محلل حزم يريك حركة شبكتك أنت حزمة حزمة. افتحه على واجهة مختبرك، واكتب في شريط مرشح العرض dns لترى استعلامات الأسماء فقط، أو tls.handshake لترى بدايات الاتصالات المشفرة وأسماء المواقع المطلوبة دون محتواها، أو http.request لترى الطلبات غير المشفرة بنصها الصريح — وهي درس بذاته في لماذا HTTPS ضرورة. التقط فقط حركة أجهزتك ومختبرك؛ التقاط حركة غيرك انتهاك خصوصية.",
          ],
          en: [
            "Nmap is a port scanner: it asks a machine 'which services are listening on you?' and is the first tool a defender uses to inventory their attack surface. Run it here only on a virtual machine in your isolated lab (192.168.56.10 is a common VirtualBox Host-Only address) or on your own machine at 127.0.0.1; scanning machines you have no explicit authorization for is forbidden and may be a crime where you live.",
            "Read the output line by line: PORT/STATE/SERVICE/VERSION are the column headings. 22/tcp open ssh means the SSH port accepts connections — expected on a server you administer remotely, alarming if you do not recognize it. 80/tcp open http means an unencrypted website; ask why 443 https is not there instead. 3306/tcp open mysql means a database exposed on the network, which should be closed or firewalled to the application server only. The rule: every open port you cannot justify in one sentence gets closed or restricted, then you rescan to verify the closure really worked.",
            "Wireshark is a packet analyzer that shows your own network traffic packet by packet. Open it on your lab interface and type dns in the display filter to see only name lookups, tls.handshake to see the starts of encrypted connections and the site names requested without their content, or http.request to see unencrypted requests in plain text — a lesson in itself on why HTTPS matters. Capture only your own devices' and lab's traffic; capturing other people's traffic violates their privacy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مختبرك المعزول فقط: آلة افتراضية تملكها\nnmap -sV --top-ports 20 192.168.56.10",
          explanation: {
            ar: "‏nmap اسم الأداة، و-sV تعني «حدّد إصدار كل خدمة»، و--top-ports 20 تعني «افحص أشهر عشرين منفذًا فقط» بداية سريعة سهلة، والعنوان الأخير هدفك المختبري. ابدأ صغيرًا هكذا قبل أي مسح أوسع على أصولك.",
            en: "nmap is the tool, -sV means 'identify each service version', --top-ports 20 means 'check only the twenty most common ports' as an easy fast start, and the last address is your lab target. Start small like this before any wider scan of your own assets.",
          },
          expectedOutput:
            "PORT     STATE SERVICE VERSION\n22/tcp   open  ssh     OpenSSH 9.6p1 Ubuntu\n80/tcp   open  http    nginx 1.24.0\n3306/tcp open  mysql   MySQL 8.0.36",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التصريح قبل الأداة دائمًا",
            en: "Security: authorization before the tool, always",
          },
          body: {
            ar: "الأداة نفسها محايدة؛ ما يجعل استخدامها دفاعًا أو جريمة هو ملكية الهدف أو إذن مكتوب بنطاق واضح. دوّن في دفتر مختبرك: الهدف، وتاريخ المسح، وما وجدته، وما أغلقته، ونتيجة إعادة المسح.",
            en: "The tool itself is neutral; what makes its use defence or crime is owning the target or holding written permission with a clear scope. Log in your lab notebook: the target, scan date, what you found, what you closed, and the rescan result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: VPN يعني أمانًا شاملًا ومجهولية",
          en: "Mistake: VPN means total security and anonymity",
        },
        body: {
          ar: "ينقل الثقة للمزود ولا يمنع تصيدًا أو برمجية أو حسابًا مخترقًا.",
          en: "It shifts trust to the provider; prevents neither phishing, malware, nor account compromise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة واحدة لكل شيء",
          en: "Mistake: one network for everything",
        },
        body: {
          ar: "اختراق IoT أو ضيف يصل لملفات العمل؛ تجزئة واختبار عزل.",
          en: "IoT or guest breach reaches work files; segment and test isolation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: راوتر قديم بلا تحديثات في الخدمة",
          en: "Mistake: old unpatched router still in service",
        },
        body: {
          ar: "ثغرات معروفة بلا إصلاح باب دائم؛ الاستبدال جزء من الأمن.",
          en: "Known flaws without fixes are a permanent door; replacement is part of security.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق راوتر وWi-Fi",
          en: "Exercise: router and Wi-Fi audit",
        },
        prompt: {
          ar: "راجع ووثّق: تحديث برمجية، كلمة إدارة، إدارة عن بعد، WPA، WPS، UPnP، شبكة ضيوف، إعادة توجيه منافذ. أصلح بندين.",
          en: "Review and document: firmware, admin password, remote admin, WPA, WPS, UPnP, guest network, port forwards. Fix two items.",
        },
        requirements: {
          ar: ["قائمة حالة قبل/بعد.", "نسخة إعدادات محفوظة قبل التغيير."],
          en: [
            "Before/after status list.",
            "Config backup saved before changes.",
          ],
        },
        hint: {
          ar: "صفحة إدارة الراوتر من شبكتك المحلية فقط.",
          en: "Router admin page from your local network only.",
        },
        solution: {
          language: "bash",
          code: "cat > router-audit.txt <<'EOF'\nFirmware: updated | Admin pass: unique | Remote admin: OFF\nWPA3: on | WPS: OFF | UPnP: OFF | Guest/IoT: isolated\nPort forwards: none | Config backup: saved\nEOF\ncat router-audit.txt",
          explanation: {
            ar: "تدقيق موثق بإصلاحات حقيقية لا انطباع.",
            en: "Documented audit with real fixes, not impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار عزل شبكة الضيوف",
          en: "Exercise: guest-network isolation test",
        },
        prompt: {
          ar: "من شبكة الضيوف حاول الوصول لطابعة وملفات وإدارة راوتر على الشبكة الرئيسية وسجل النتائج وصحح القواعد.",
          en: "From the guest network, try reaching printer, files, and router admin on the main network; record results and fix rules.",
        },
        requirements: {
          ar: [
            "اختبار فعلي من جهاز ضيف.",
            "لا وصول داخلي مع بقاء الإنترنت يعمل.",
          ],
          en: [
            "Actual test from a guest device.",
            "No internal access while internet still works.",
          ],
        },
        hint: {
          ar: "العزل الصحيح: إنترنت نعم، شبكة داخلية لا.",
          en: "Correct isolation: internet yes, internal network no.",
        },
        solution: {
          language: "bash",
          code: "cat > isolation-test.txt <<'EOF'\nGuest -> internet: OK\nGuest -> printer/files/router admin: BLOCKED (expected)\nMain -> printer: OK\nResult: segmentation verified by test\nEOF\ncat isolation-test.txt",
          explanation: {
            ar: "اختبار يثبت العزل لا إعداد يفترضه.",
            en: "A test proves isolation; settings merely assume it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجزئة تحصر اختراق IoT والضيوف بعيدًا عن العمل.",
      "رفض افتراضي وأقل منافذ ولا إعادة توجيه خطرة.",
      "VPN يحمي الطريق وينقل الثقة، لا يمنح مجهولية أو عصمة.",
      "DNS مفلتر ومشفر طبقة حجب وخصوصية قيمة.",
      "الراوتر المحدث المحصن أول جدار؛ القديم يستبدل.",
    ],
    takeawaysEn: [
      "Segmentation contains IoT/guest breaches away from work.",
      "Default-deny, fewest ports, no dangerous port forwarding.",
      "VPN protects the road and shifts trust; no anonymity or immunity.",
      "Filtered encrypted DNS is a valuable blocking and privacy layer.",
      "An updated hardened router is the first firewall; old ones get replaced.",
    ],
    glossary: [
      {
        term: "Segmentation",
        definition: {
          ar: "تجزئة الشبكة لمناطق معزولة بقواعد.",
          en: "Dividing network into rule-isolated zones.",
        },
      },
      {
        term: "Default deny",
        definition: {
          ar: "رفض افتراضي وسماح صريح فقط.",
          en: "Deny by default, allow explicitly only.",
        },
      },
      {
        term: "VPN",
        definition: {
          ar: "نفق مشفر لنقطة خروج موثوقة.",
          en: "Encrypted tunnel to a trusted exit.",
        },
      },
      {
        term: "Filtered DNS",
        definition: {
          ar: "DNS يحجب نطاقات خبيثة معروفة.",
          en: "DNS blocking known malicious domains.",
        },
      },
      {
        term: "WPA3",
        definition: {
          ar: "معيار تشفير Wi-Fi الحديث.",
          en: "Modern Wi-Fi encryption standard.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: مناطق شبكة\nzones = {"main":"work devices","guest/IoT":"isolated","servers":"restricted"}\nfor z,r in zones.items(): print(z,"->",r)',
    quiz: [
      {
        questionAr:
          "كاميرا مراقبة رخيصة اخترقت على نفس شبكة ملفات الشركة. الضابط الغائب؟",
        questionEn:
          "A cheap camera was breached on the same network as company files. Missing control?",
        optionsAr: [
          "تجزئة شبكة تعزل IoT عن العمل",
          "شاشة أكبر",
          "كلمة Wi-Fi أقصر",
          "إطفاء الطابعات",
        ],
        optionsEn: [
          "Segmentation isolating IoT from work",
          "Bigger screen",
          "Shorter Wi-Fi password",
          "Turning off printers",
        ],
        answer: 0,
        explanationAr: "العزل يحصر اختراق الجهاز الضعيف.",
        explanationEn: "Isolation contains the weak device's breach.",
      },
      {
        questionAr: "موظف يريد الوصول لخادم المكتب من المنزل. الحل الآمن؟",
        questionEn:
          "An employee wants office-server access from home. Safe solution?",
        optionsAr: [
          "إعادة توجيه RDP للإنترنت",
          "VPN بمصادقة MFA أو وصول Zero Trust",
          "كلمة مرور مشتركة للفريق",
          "فتح كل المنافذ مؤقتًا دائمًا",
        ],
        optionsEn: [
          "Port-forward RDP to internet",
          "MFA VPN or Zero Trust access",
          "Shared team password",
          "Open all ports 'temporarily' forever",
        ],
        answer: 1,
        explanationAr: "الوصول عن بعد عبر نفق مصادق لا باب مكشوف.",
        explanationEn:
          "Remote access via authenticated tunnel, not exposed door.",
      },
      {
        questionAr: "ماذا لا يفعله VPN تجاري؟",
        questionEn: "What does a commercial VPN not do?",
        optionsAr: [
          "تشفير الطريق لشبكة مقهى",
          "إخفاء عنوانك عن المواقع",
          "منع التصيد والبرمجيات الخبيثة وجعلك مجهولًا تمامًا",
          "حماية من تنصت محلي",
        ],
        optionsEn: [
          "Encrypt the road on café Wi-Fi",
          "Hide your address from sites",
          "Prevent phishing/malware and make you fully anonymous",
          "Protect from local snooping",
        ],
        answer: 2,
        explanationAr: "VPN طبقة طريق لا عصمة شاملة.",
        explanationEn: "VPN is a road layer, not total immunity.",
      },
      {
        questionAr:
          "راوتر ببرمجية قديمة وكلمة إدارة افتراضية وإدارة إنترنت مفعلة. الأولوية؟",
        questionEn:
          "Router with old firmware, default admin password, internet admin enabled. Priority?",
        optionsAr: [
          "تغيير اسم Wi-Fi فقط",
          "زيادة قوة الإشارة",
          "إخفاء اسم الشبكة فقط",
          "تحديث أو استبدال وكلمة فريدة وتعطيل إدارة الإنترنت",
        ],
        optionsEn: [
          "Rename Wi-Fi only",
          "Boost signal strength",
          "Hide SSID only",
          "Update or replace, unique password, disable internet admin",
        ],
        answer: 3,
        explanationAr: "باب الإدارة المكشوف أخطر من اسم الشبكة.",
        explanationEn: "Exposed admin door beats SSID cosmetics.",
      },
    ],
  },
  {
    slug: "endpoint-os-hardening",
    titleAr:
      "تحصين نقاط النهاية وأنظمة التشغيل: تحديث وEDR وأقل امتياز وتشفير قرص",
    titleEn:
      "Endpoint and OS hardening: patching, EDR, least privilege, and disk encryption",
    summaryAr:
      "نقطة النهاية — لابتوبك وهاتفك — حيث يعيش المستخدم والبيانات والاختراق. تحصينها منهج: تحديث تلقائي سريع، حماية EDR حديثة، حساب بلا مدير، تشفير قرص كامل، قفل شاشة، تطبيقات من مصادر رسمية، وإزالة ما لا يحتاج. أغلبها إعدادات مجانية بأثر مؤسسي.",
    summaryEn:
      "The endpoint—your laptop and phone—is where user, data, and breach live. Hardening it is a method: fast automatic updates, modern EDR protection, non-admin account, full-disk encryption, screen lock, apps from official sources, and removing the unneeded. Most are free settings with enterprise-grade impact.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/secure-our-world",
    prerequisitesAr: [
      "الدروس السابقة: برمجيات خبيثة وهوية وأقل امتياز.",
      "جهازك الشخصي لتدقيق إعدادات وتطبيق إصلاحات.",
      "نسخة احتياطية قبل تغييرات تشفير أو حسابات.",
    ],
    prerequisitesEn: [
      "Previous lessons: malware, identity, least privilege.",
      "Your personal device to audit settings and apply fixes.",
      "Backup before encryption or account changes.",
    ],
    objectivesAr: [
      "بناء قائمة تحصين نقطة نهاية قابلة للتدقيق والتكرار.",
      "شرح فرق مضاد فيروسات تقليدي وEDR سلوكي.",
      "تطبيق أقل امتياز وتشفير قرص وقفل شاشة وتحديث تلقائي.",
      "إدارة تطبيقات وصلاحياتها ومصادرها وإزالة الزائد.",
      "تأمين هاتف كحاسوب كامل لا ملحق صغير.",
    ],
    objectivesEn: [
      "Build an auditable, repeatable endpoint hardening checklist.",
      "Explain traditional antivirus vs behavioral EDR.",
      "Apply least privilege, disk encryption, screen lock, auto-updates.",
      "Manage apps, their permissions and sources, remove excess.",
      "Secure a phone as a full computer, not a small accessory.",
    ],
    explanationAr: [
      "التحديث أسرع ضابط أثرًا: أغلب الاستغلالات الجماعية تستخدم ثغرات معروفة لها إصلاح منشور لم يثبت. فعّل تحديثًا تلقائيًا لنظام التشغيل والمتصفح والتطبيقات، وأعد التشغيل حين يطلب، واستبدل أجهزة وبرامج انتهى دعمها. تأجيل التحديث أسابيع في بيئة عمل قرار مخاطرة يجب أن يكون واعيًا وموثقًا لا نسيانًا.",
      "مضاد الفيروسات التقليدي يطابق بصمات معروفة؛ EDR يراقب السلوك: عملية تشفر ملفات جماعيًا، أو برنامج مكتبي يطلق صدفة أوامر، أو اتصال غريب بعد مرفق. الكشف السلوكي يمسك الجديد والمعدل، ويمنح فريق الأمن عزل جهاز عن بعد وتتبع سلسلة. للمستخدم الفردي حماية نظام التشغيل المدمجة المحدثة أساس قوي؛ وللشركات EDR مُدار مع تنبيهات يراجعها بشر.",
      "أقل امتياز على الجهاز: حساب يومي عادي وحساب مدير منفصل بكلمة قوية عند الحاجة، فبرمجية خبيثة تعمل بصلاحياتك المحدودة لا بملك النظام. تشفير قرص كامل (BitLocker/FileVault/LUKS) يحمي بيانات جهاز مسروق مطفأ، وقفل شاشة تلقائي سريع مع بصمة/PIN قوي يحمي جهازًا مفتوحًا لحظة غيابك. ثلاثتها مجانية في الأنظمة الحديثة.",
      "الهاتف حاسوبك الأهم: بريد وبنك وMFA وصور وموقع. حدّثه، قفل بيومتري وPIN قوي، تطبيقات من المتجر الرسمي بصلاحيات مراجعة، تتبع جهاز مفقود ومسح عن بعد مفعّل، ونسخ سحابي محمي بـMFA. هاتف قديم بلا تحديثات أمنية لا يصلح للبنك والبريد الرئيسي مهما عملت شاشته.",
    ],
    explanationEn: [
      "Patching is the fastest-impact control: most mass exploitation uses known flaws with published fixes not yet installed. Enable automatic updates for OS, browser, and apps; restart when asked; replace end-of-support devices and software. Delaying updates weeks at work is a risk decision to make consciously and documented, not by forgetting.",
      "Traditional antivirus matches known signatures; EDR watches behavior: a process mass-encrypting files, an office program spawning a shell, a strange connection after an attachment. Behavioral detection catches new and modified threats and lets security teams isolate devices remotely and trace the chain. For individuals, built-in updated OS protection is a strong base; for companies, managed EDR with human-reviewed alerts.",
      "Least privilege on the device: daily standard account and separate admin account with strong password when needed, so malware runs with your limited rights, not system kingship. Full-disk encryption (BitLocker/FileVault/LUKS) protects data on a stolen powered-off device; fast auto screen lock with biometrics/strong PIN protects an open device in your absence. All three are free in modern systems.",
      "The phone is your most important computer: email, bank, MFA, photos, location. Update it, biometric lock with strong PIN, official-store apps with reviewed permissions, lost-device tracking and remote wipe enabled, MFA-protected cloud backup. An old phone without security updates is unfit for banking and primary email however well its screen works.",
    ],
    sections: [
      {
        title: {
          ar: "قائمة تحصين لابتوب في ثلاثين دقيقة",
          en: "Laptop hardening checklist in thirty minutes",
        },
        paragraphs: {
          ar: [
            "نفذ بالترتيب: تحديث نظام ومتصفح وتطبيقات وإعادة تشغيل، حماية مدمجة/EDR مفعلة ومحدثة، حساب يومي عادي، تشفير قرص مؤكد، قفل شاشة دقائق قليلة، جدار نظام مفعّل، إزالة برامج لا تستخدمها، ونسخة احتياطية حديثة. وثّق قبل/بعد كما في التمرين.",
            "تقليل سطح الجهاز: كل برنامج مثبت ثغرات محتملة وتحديثات واجبة؛ ما لا تستخدمه احذفه، وخدمات مشاركة لا تحتاجها عطّلها.",
          ],
          en: [
            "Execute in order: update OS, browser, apps and restart; built-in protection/EDR on and current; daily standard account; disk encryption confirmed; screen lock within minutes; system firewall on; remove unused programs; recent backup. Document before/after as in the exercise.",
            "Shrink device surface: every installed program is potential flaws and owed updates; delete what you do not use, disable sharing services you do not need.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# فحوص قراءة فقط على آلة Linux الخاصة بك\n# تلميحات تشفير قرص (LUKS) وحالة جدار ناري\nlsblk -f 2>/dev/null | head -10\nsudo ufw status 2>/dev/null || echo "check your OS firewall settings"\n# عدد تحديثات معلقة\napt list --upgradable 2>/dev/null | tail -n +2 | wc -l',
          explanation: {
            ar: "تشفير قرص وجدار وتحديثات معلقة في نظرة واحدة.",
            en: "Disk encryption, firewall, and pending updates at a glance.",
          },
          expectedOutput: "0",
        },
        table: {
          title: {
            ar: "قرار: خطر نقطة نهاية، ما الضابط؟",
            en: "Decision: endpoint risk, what control?",
          },
          headers: {
            ar: ["الخطر", "الضابط", "ملاحظة"],
            en: ["Risk", "Control", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "لابتوب مسروق مطفأ",
                "تشفير قرص كامل",
                "بيانات غير مقروءة بلا مفتاح",
              ],
              cellsEn: [
                "Stolen powered-off laptop",
                "Full-disk encryption",
                "Data unreadable without key",
              ],
            },
            {
              cellsAr: [
                "برمجية خبيثة جديدة بلا بصمة",
                "EDR سلوكي",
                "يراقب فعلًا لا اسمًا",
              ],
              cellsEn: [
                "New malware without signature",
                "Behavioral EDR",
                "Watches actions, not names",
              ],
            },
            {
              cellsAr: [
                "ثغرة معروفة مستغلة جماعيًا",
                "تحديث تلقائي سريع",
                "الإصلاح موجود، ثبّته",
              ],
              cellsEn: [
                "Known flaw mass-exploited",
                "Fast automatic updates",
                "Fix exists; install it",
              ],
            },
            {
              cellsAr: [
                "جهاز مفتوح لحظة غياب",
                "قفل شاشة تلقائي سريع",
                "دقائق قليلة وبصمة/PIN",
              ],
              cellsEn: [
                "Open device during absence",
                "Fast auto screen lock",
                "Few minutes, biometrics/PIN",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد التشغيل حين يطلب التحديث",
            en: "Tip: restart when updates ask",
          },
          body: {
            ar: "تحديث معلق بإعادة تشغيل مؤجلة أسابيع ثغرة مفتوحة باسم الإصلاح؛ جدوّلها اليوم.",
            en: "An update pending restart for weeks is an open flaw wearing a fix's name; schedule it today.",
          },
        },
      },
      {
        title: {
          ar: "صلاحيات التطبيقات ومصادرها",
          en: "App permissions and sources",
        },
        paragraphs: {
          ar: [
            "تطبيق مصباح يطلب جهات اتصال وموقعًا وميكروفونًا إشارة خطر أو جشع بيانات؛ امنح أقل صلاحية، وراجع دوريًا، واحذف ما لا تستخدمه. مصادر رسمية فقط: متجر نظامك ومواقع المطورين الرسمية، وتحقق من اسم المطور وعدد التنزيلات والمراجعات الحديثة قبل تثبيت أداة حساسة.",
            "إضافات متصفح صلاحياتها قراءة كل صفحاتك غالبًا؛ قلّصها لموثوق قليل وراجعها، فإضافة مخترقة أو مباعة لمطور خبيث ترى بريدك وبنكك داخل المتصفح.",
          ],
          en: [
            "A flashlight app requesting contacts, location, and microphone signals danger or data greed; grant least permission, review periodically, delete the unused. Official sources only: your OS store and developers' official sites; verify developer name, download counts, and recent reviews before installing a sensitive tool.",
            "Browser extensions often can read all your pages; trim to a trusted few and review them— a compromised extension or one sold to a malicious developer sees your email and bank inside the browser.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > app-audit.txt <<'EOF'\nRemoved: 6 unused apps, 3 browser extensions\nPermissions reviewed: location/mic/contacts trimmed\nSources: official store/developer sites only\nPhone: updated, biometric+PIN, find-my-device ON\nEOF\ncat app-audit.txt",
          explanation: {
            ar: "تدقيق تطبيقات وإضافات موثق.",
            en: "Documented app and extension audit.",
          },
          expectedOutput: "Removed: 6 unused apps, 3 browser extensions",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إضافات المتصفح عيون على كل صفحاتك",
            en: "Warning: browser extensions are eyes on all your pages",
          },
          body: {
            ar: "إضافة واحدة خبيثة تقرأ بريدك وبنكك؛ أقل عدد موثوق ومراجعة دورية.",
            en: "One malicious extension reads your email and bank; fewest trusted, periodic review.",
          },
        },
      },
      {
        title: {
          ar: "جهاز مفقود أو مسروق: خطة قبل الحادثة",
          en: "Lost or stolen device: plan before the incident",
        },
        paragraphs: {
          ar: [
            "فعّل تتبع الجهاز والمسح عن بعد الآن لا بعد الفقد، واحفظ رقمًا تسلسليًا وIMEI، واعرف خطوات: قفل عن بعد، تغيير كلمات بريد وبنك من جهاز آخر، إلغاء جلسات، إبلاغ مشغل وبنك وشرطة حسب الحال. تشفير القرص وقفل الشاشة يمنحانك وقتًا بدل كارثة فورية.",
            "في العمل إدارة أجهزة MDM تفرض تحديثًا وتشفيرًا وقفلًا ومسحًا عن بعد ويفصل بيانات العمل عن الشخصية؛ جهاز شخصي بلا إدارة يصل لبيانات شركة مخاطرة موثقة أو ممنوعة.",
          ],
          en: [
            "Enable device tracking and remote wipe now, not after loss; record serial and IMEI; know the steps: remote lock, change email/bank passwords from another device, revoke sessions, notify carrier, bank, and police as appropriate. Disk encryption and screen lock buy you time instead of instant disaster.",
            "At work, MDM enforces updates, encryption, lock, remote wipe, and separates work from personal data; an unmanaged personal device reaching company data is a documented risk or prohibited.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'plan = ["remote lock/wipe via find-my-device","change email+bank passwords (clean device)",\n "revoke sessions","notify carrier/bank/police as needed","restore backup to new device"]\nfor i,s in enumerate(plan,1): print(i,s)',
          explanation: {
            ar: "خطة فقد جهاز مكتوبة قبل الحاجة.",
            en: "A written lost-device plan before need.",
          },
          expectedOutput: `1 remote lock/wipe via find-my-device
2 change email+bank passwords (clean device)
3 revoke sessions
4 notify carrier/bank/police as needed
5 restore backup to new device`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الهاتف القديم بلا تحديثات خطر مالي",
            en: "Note: an old phone without updates is a financial risk",
          },
          body: {
            ar: "لا بنك ولا بريد رئيسي على نظام انتهى دعمه الأمني؛ الاستبدال أرخص من الاختراق.",
            en: "No banking or primary email on an OS past security support; replacement is cheaper than breach.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب مدير للاستخدام اليومي",
          en: "Mistake: admin account for daily use",
        },
        body: {
          ar: "كل برمجية خبيثة ترث ملكك؛ حساب عادي ومدير عند الحاجة.",
          en: "Every malware inherits your kingship; standard account, admin when needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأجيل تحديثات وإعادة تشغيل بلا نهاية",
          en: "Mistake: endlessly deferring updates and restarts",
        },
        body: {
          ar: "ثغرات معروفة مفتوحة بقرار نسيان؛ جدولة واعية قصيرة.",
          en: "Known flaws open by forgetful decision; short conscious scheduling.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تطبيقات وإضافات من مصادر مجهولة",
          en: "Mistake: apps/extensions from unknown sources",
        },
        body: {
          ar: "بوابة خبيثة وتجسس بصلاحيات واسعة؛ رسمي وموثوق وقليل.",
          en: "Malware and spying gate with broad permissions; official, trusted, few.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحصين جهازك الرئيسي",
          en: "Exercise: harden your main device",
        },
        prompt: {
          ar: "نفذ قائمة الدرس على لابتوبك أو هاتفك ووثّق قبل/بعد وأصلح ثلاثة بنود على الأقل.",
          en: "Execute the lesson checklist on your laptop or phone, document before/after, fix at least three items.",
        },
        requirements: {
          ar: [
            "تحديث وتشفير وقفل وحساب عادي مفحوصة.",
            "برامج/إضافات زائدة محذوفة.",
          ],
          en: [
            "Updates, encryption, lock, standard account checked.",
            "Excess programs/extensions removed.",
          ],
        },
        hint: {
          ar: "إعدادات الأمان والخصوصية في نظامك نقطة البداية.",
          en: "Your OS security and privacy settings are the start.",
        },
        solution: {
          language: "bash",
          code: "cat > hardening.txt <<'EOF'\nUpdates: auto + restarted | Protection: on/current\nDaily account: standard | Disk encryption: ON\nScreen lock: 2 min + biometrics | Firewall: ON\nRemoved: 4 apps, 2 extensions | Backup: today\nEOF\ncat hardening.txt",
          explanation: {
            ar: "تحصين موثق قابل لإعادة التدقيق شهريًا.",
            en: "Documented hardening re-auditable monthly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة جهاز مفقود",
          en: "Exercise: lost-device plan",
        },
        prompt: {
          ar: "اكتب خطة فقد هاتفك: تتبع ومسح وقفل وتغيير كلمات وإلغاء جلسات وجهات إبلاغ، وفعّل ما ينقص الآن.",
          en: "Write your phone-loss plan: tracking, wipe, lock, password changes, session revocation, notify list; enable what's missing now.",
        },
        requirements: {
          ar: [
            "تتبع ومسح عن بعد مفعّلان فعلًا.",
            "أرقام تسلسلية محفوظة خارج الجهاز.",
          ],
          en: [
            "Tracking and remote wipe actually enabled.",
            "Serial numbers stored outside the device.",
          ],
        },
        hint: {
          ar: "اختبر تسجيل الدخول لخدمة التتبع من متصفح الآن.",
          en: "Test signing into the tracking service from a browser now.",
        },
        solution: {
          language: "python",
          code: 'checks = {"find-my-device":True,"remote wipe":True,"backup current":True,"serial recorded":True}\nfor k,v in checks.items(): print(k, "OK" if v else "FIX NOW")',
          explanation: {
            ar: "خطة مختبرة الوصول لا افتراض تفعيل.",
            en: "A plan with tested access, not assumed enablement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحديث السريع أرخص ضابط ضد استغلال جماعي.",
      "EDR يراقب سلوكًا فيمسك جديدًا لا بصمة له.",
      "حساب عادي وتشفير قرص وقفل سريع ثلاثي مجاني حاسم.",
      "الهاتف حاسوب أهم؛ قديم بلا تحديثات لا يصلح للمال.",
      "قلّص تطبيقات وإضافات وصلاحيات لمصادر رسمية موثوقة.",
    ],
    takeawaysEn: [
      "Fast patching is the cheapest control against mass exploitation.",
      "EDR watches behavior, catching the new without signatures.",
      "Standard account, disk encryption, fast lock: a decisive free trio.",
      "The phone is the most important computer; old unpatched ones are unfit for money.",
      "Trim apps, extensions, permissions to trusted official sources.",
    ],
    glossary: [
      {
        term: "EDR",
        definition: {
          ar: "كشف واستجابة سلوكية لنقاط النهاية.",
          en: "Behavioral endpoint detection and response.",
        },
      },
      {
        term: "Full-disk encryption",
        definition: {
          ar: "تشفير قرص كامل ضد سرقة الجهاز.",
          en: "Whole-disk encryption against device theft.",
        },
      },
      {
        term: "MDM",
        definition: {
          ar: "إدارة أجهزة تفرض سياسات أمنية.",
          en: "Device management enforcing security policies.",
        },
      },
      {
        term: "Hardening",
        definition: {
          ar: "تحصين بتقليل سطح وضبط إعدادات آمنة.",
          en: "Reducing surface and setting secure configuration.",
        },
      },
      {
        term: "End of support",
        definition: {
          ar: "انتهاء دعم أمني لجهاز أو برنامج.",
          en: "Security support ended for device/software.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: ثلاثي تقوية\ntrio = ["auto-updates","standard account","disk encryption + fast lock"]\nfor t in trio: print("-", t)',
    quiz: [
      {
        questionAr:
          "لابتوب شركة سُرق وهو مطفأ وعليه بيانات عملاء. ما الذي يحمي البيانات؟",
        questionEn:
          "A company laptop was stolen powered off with customer data. What protects the data?",
        optionsAr: [
          "تشفير قرص كامل بمفتاح قوي",
          "كلمة مرور دخول وحدها",
          "شعار الشركة على الغطاء",
          "بطارية فارغة",
        ],
        optionsEn: [
          "Full-disk encryption with strong key",
          "Login password alone",
          "Company logo on lid",
          "Empty battery",
        ],
        answer: 0,
        explanationAr: "التشفير يجعل القرص غير مقروء دون مفتاح.",
        explanationEn: "Encryption makes the disk unreadable without the key.",
      },
      {
        questionAr:
          "برمجية خبيثة جديدة لا بصمة معروفة لها بدأت تشفر ملفات جماعيًا. ما الأقدر على كشفها؟",
        questionEn:
          "New malware with no known signature began mass-encrypting files. What can detect it?",
        optionsAr: [
          "مضاد بصمات فقط",
          "EDR سلوكي يراقب الفعل",
          "شاشة أفتح",
          "إعادة تسمية الملفات",
        ],
        optionsEn: [
          "Signature-only antivirus",
          "Behavioral EDR watching actions",
          "Brighter screen",
          "Renaming files",
        ],
        answer: 1,
        explanationAr: "السلوك يكشف ما لا يعرفه الاسم.",
        explanationEn: "Behavior reveals what names do not.",
      },
      {
        questionAr:
          "موظف يؤجل تحديث نظام وإعادة تشغيل منذ شهرين لانشغاله. الحكم الأمني؟",
        questionEn:
          "An employee deferred OS updates and restart for two months, busy. Security verdict?",
        optionsAr: [
          "لا بأس ما دام الجهاز يعمل",
          "التحديث يبطئ دائمًا فتجنبه",
          "ثغرات معروفة مفتوحة؛ جدولة فورية وسياسة تحديث ملزمة",
          "يكفي مضاد فيروسات",
        ],
        optionsEn: [
          "Fine while device works",
          "Updates always slow, avoid them",
          "Known flaws open; immediate scheduling and enforced update policy",
          "Antivirus suffices",
        ],
        answer: 2,
        explanationAr: "الإصلاح الموجود غير المثبت لا يحمي.",
        explanationEn: "An existing uninstalled fix protects nothing.",
      },
      {
        questionAr:
          "هاتف قديم بلا تحديثات أمنية منذ سنوات يستخدم للبنك والبريد الرئيسي. التصرف؟",
        questionEn:
          "An old phone without security updates for years is used for banking and primary email. Action?",
        optionsAr: [
          "الاستمرار ما دامت الشاشة تعمل",
          "تغيير الخلفية",
          "حذف الصور فقط",
          "نقل البنك والبريد لجهاز مدعوم واستبدال الهاتف",
        ],
        optionsEn: [
          "Continue while screen works",
          "Change wallpaper",
          "Delete photos only",
          "Move banking/email to a supported device and replace the phone",
        ],
        answer: 3,
        explanationAr: "انتهاء الدعم يعني ثغرات بلا إصلاح دائمًا.",
        explanationEn: "End of support means flaws without fixes forever.",
      },
    ],
  },
  {
    slug: "web-app-security-basics",
    titleAr: "أمن الويب والتطبيقات للمستخدم والمطور: OWASP ودورة تطوير آمنة",
    titleEn:
      "Web and application security for users and developers: OWASP and secure development",
    summaryAr:
      "كل تطبيق ويب باب وبيانات: حقن SQL وXSS وتحكم وصول مكسور وإعدادات خاطئة تتصدر مخاطر OWASP. هذا الدرس مدخل دفاعي للمستخدم الذي يختار خدمات آمنة وللمطور الذي يبنيها: تحقق مدخلات، ترميز مخرجات، مصادقة وصلاحيات صارمة، وأسرار خارج الكود — تمهيدًا لكورس أمن الويب المتخصص.",
    summaryEn:
      "Every web app is a door plus data: SQL injection, XSS, broken access control, and misconfiguration top OWASP risks. This lesson is a defensive entry for users choosing safe services and developers building them: validate input, encode output, strict authentication and authorization, secrets out of code—preparing for the specialized web-security course.",
    duration: "85 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "دروس الهوية والتشفير السابقة، وأساسيات ويب عامة.",
      "منظور دفاعي بنائي؛ لا اختبار اختراق لأي موقع لا تملكه.",
      "أمثلة كود آمنة النمط لتعلم الوقاية لا الاستغلال.",
    ],
    prerequisitesEn: [
      "Prior identity and cryptography lessons, general web basics.",
      "Defensive building lens; no penetration testing of any site you do not own.",
      "Safe-pattern code examples to learn prevention, not exploitation.",
    ],
    objectivesAr: [
      "شرح مخاطر OWASP الكبرى بأثرها ووقايتها الأساسية.",
      "التمييز بين مصادقة وتفويض وتحكم وصول على كل طلب.",
      "تطبيق تحقق مدخلات وترميز مخرجات واستعلامات معلمية.",
      "حماية جلسات وكوكيز وأسرار وإعدادات نشر.",
      "تقييم خدمة ويب كمستخدم: HTTPS وMFA وسياسة خصوصية وسجل حوادث.",
    ],
    objectivesEn: [
      "Explain top OWASP risks by impact and basic prevention.",
      "Distinguish authentication, authorization, and per-request access control.",
      "Apply input validation, output encoding, and parameterized queries.",
      "Protect sessions, cookies, secrets, and deployment configuration.",
      "Evaluate a web service as a user: HTTPS, MFA, privacy policy, incident history.",
    ],
    explanationAr: [
      "OWASP Top 10 قائمة مخاطر تطبيقات الويب الأشهر: تحكم وصول مكسور (مستخدم يرى بيانات غيره بتغيير رقم في رابط)، فشل تشفيري، حقن (SQL وأوامر)، تصميم غير آمن، إعدادات خاطئة (لوحات إدارة مكشوفة وحسابات افتراضية)، مكونات قديمة ثغرة، فشل مصادقة وجلسات، سلامة بيانات وبرمجيات، سجلات ومراقبة ناقصة، وتزوير طلبات من الخادم SSRF. القائمة خريطة وقاية للمطور وعدسة تقييم للمستخدم.",
      "المصادقة من أنت، والتفويض ما يسمح لك به، والتحكم بالوصول يجب أن يفحص في الخادم على كل طلب وكل مورد لا بإخفاء زر في الواجهة. تغيير رقم فاتورة في رابط ليرى مستخدم فواتير غيره ثغرة تفويض كلاسيكية؛ إخفاء الرابط لا يصلحها، فحص الملكية في الخادم يصلحها. لا تثق أبدًا ببيانات قادمة من المتصفح: أسعار وصلاحيات ومعرفات كلها قابلة للعبث.",
      "الحقن وXSS وجهان لخلط البيانات بالكود: مدخل مستخدم يدخل استعلام SQL أو صفحة HTML فينفذ كأمر أو سكربت. الوقاية بنيوية: استعلامات معلمية (Parameterized) تفصل البيانات عن الاستعلام، ترميز مخرجات حسب السياق، وتحقق مدخلات بقوائم سماح وأنواع وحدود. أطر العمل الحديثة توفر هذه الحمايات افتراضيًا إن لم تعطلها أو تتجاوزها بذكاء زائف.",
      "الجلسات والأسرار والإعدادات: كوكيز جلسة HttpOnly وSecure وSameSite، انتهاء ومهلة خمول، تدوير معرف جلسة بعد الدخول، أسرار في مدير أسرار ومتغيرات بيئة لا كود، رسائل خطأ لا تكشف بنية داخلية، وتحديث مكونات ومكتبات بمسح ثغرات مستمر. دورة تطوير آمنة تضيف مراجعة كود واختبار أمني في CI ونموذج تهديد قبل البناء لا ترقيعًا بعد حادثة.",
    ],
    explanationEn: [
      "The OWASP Top 10 lists the most common web-app risks: broken access control (a user sees others' data by changing an ID in a URL), cryptographic failures, injection (SQL and commands), insecure design, misconfiguration (exposed admin panels, default accounts), vulnerable outdated components, authentication/session failures, data/software integrity failures, insufficient logging/monitoring, and SSRF. The list is a prevention map for developers and an evaluation lens for users.",
      "Authentication is who you are, authorization what you may do, and access control must be checked server-side on every request and resource—not by hiding a button in the UI. Changing an invoice number in a URL to see others' invoices is a classic authorization flaw; hiding the link does not fix it, server-side ownership checks do. Never trust browser-sent data: prices, permissions, and IDs are all tamperable.",
      "Injection and XSS are two faces of mixing data with code: user input enters a SQL query or HTML page and executes as command or script. Prevention is structural: parameterized queries separating data from query, context-aware output encoding, and input validation with allowlists, types, and limits. Modern frameworks provide these protections by default—unless you disable or cleverly bypass them.",
      "Sessions, secrets, configuration: session cookies HttpOnly, Secure, SameSite; expiry and idle timeout; session-ID rotation after login; secrets in a secrets manager/environment, not code; error messages revealing no internals; component updates with continuous vulnerability scanning. A secure development lifecycle adds code review, security testing in CI, and threat modeling before building—not patching after an incident.",
    ],
    sections: [
      {
        title: {
          ar: "تحكم وصول على كل طلب في الخادم",
          en: "Access control on every server request",
        },
        paragraphs: {
          ar: [
            "كل مورد حساس يسأل الخادم: هل المستخدم مصادق؟ هل يملك هذا المورد أو له دور يسمح؟ هل العملية مسموحة في هذه الحالة؟ اختبر بحسابين تملكهما في بيئة تطويرك أن أحدهما لا يرى بيانات الآخر بتغيير معرفات. هذا اختبار دفاعي مشروع على تطبيقك أنت.",
            "صلاحيات الأدوار أقل امتياز: مدير ومحرر وقارئ بحدود واضحة، وعمليات حساسة (حذف، دفع، تغيير صلاحيات) بتأكيد وMFA وسجل تدقيق.",
          ],
          en: [
            "For every sensitive resource the server asks: is the user authenticated, do they own this resource or hold a permitting role, is the operation allowed in this state? Test with two accounts you own in your development environment that one cannot see the other's data by changing IDs. This is legitimate defensive testing on your own app.",
            "Role permissions are least-privilege: admin, editor, reader with clear bounds; sensitive operations (delete, pay, change permissions) with confirmation, MFA, and audit log.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from types import SimpleNamespace\n# نمط فحص ملكية جانب خادم (دفاعي)\ndef get_invoice(current_user, invoice):\n    if invoice.owner_id != current_user.id and not current_user.is_admin:\n        raise PermissionError(\"403: not your invoice\")\n    return invoice\n# Hiding the link in UI is NOT access control\ninvoice = SimpleNamespace(owner_id=1)\nprint(\"owner:\", get_invoice(SimpleNamespace(id=1, is_admin=False), invoice).owner_id)\ntry:\n    get_invoice(SimpleNamespace(id=2, is_admin=False), invoice)\nexcept PermissionError as e:\n    print(e)",
          explanation: {
            ar: "فحص ملكية في الخادم لا إخفاء رابط في الواجهة.",
            en: "Server-side ownership check, not hiding links in UI.",
          },
          expectedOutput: "owner: 1\n403: not your invoice",
        },
        table: {
          title: {
            ar: "قرار: خطر ويب، ما الوقاية البنيوية؟",
            en: "Decision: web risk, what structural prevention?",
          },
          headers: {
            ar: ["الخطر", "الوقاية", "أين تفحص"],
            en: ["Risk", "Prevention", "Where checked"],
          },
          rows: [
            {
              cellsAr: [
                "رؤية بيانات مستخدم آخر",
                "فحص ملكية/دور في الخادم",
                "كل طلب ومورد",
              ],
              cellsEn: [
                "Seeing another user's data",
                "Server ownership/role check",
                "Every request/resource",
              ],
            },
            {
              cellsAr: ["حقن SQL", "استعلامات معلمية", "كل استعلام بمدخلات"],
              cellsEn: [
                "SQL injection",
                "Parameterized queries",
                "Every query with input",
              ],
            },
            {
              cellsAr: [
                "XSS في تعليقات",
                "ترميز مخرجات حسب السياق",
                "كل عرض لبيانات مستخدم",
              ],
              cellsEn: [
                "XSS in comments",
                "Context output encoding",
                "Every user-data render",
              ],
            },
            {
              cellsAr: [
                "سرقة جلسة",
                "كوكيز HttpOnly/Secure/SameSite",
                "إعدادات جلسة الخادم",
              ],
              cellsEn: [
                "Session theft",
                "HttpOnly/Secure/SameSite cookies",
                "Server session settings",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تثق ببيانات المتصفح أبدًا",
            en: "Warning: never trust browser-sent data",
          },
          body: {
            ar: "سعر أو صلاحية أو معرف قادم من العميل قابل للعبث؛ الخادم يحسب ويتحقق دائمًا.",
            en: "Price, permission, or ID from the client is tamperable; the server always computes and verifies.",
          },
        },
      },
      {
        title: {
          ar: "حقن وXSS: فصل البيانات عن الكود",
          en: "Injection and XSS: separating data from code",
        },
        paragraphs: {
          ar: [
            "استعلام معلمي يرسل بنية الاستعلام والبيانات منفصلتين فلا تتحول بيانات مستخدم لأمر. ترميز مخرجات يحول < و> في تعليق مستخدم لنص آمن لا سكربت. تحقق مدخلات يرفض ما لا يطابق نوعًا وطولًا وقائمة سماح متوقعة قبل أي معالجة.",
            "لا تبنِ حمايات يدوية بسلسلة استبدالات؛ استخدم أدوات إطارك المعيارية واترك حماياته الافتراضية تعمل، وراجع أي استخدام لHTML خام أو استعلام مبني بدمج نصوص.",
          ],
          en: [
            "A parameterized query sends query structure and data separately so user data never becomes a command. Output encoding turns < and > in a user comment into safe text, not script. Input validation rejects anything not matching expected type, length, and allowlist before processing.",
            "Do not build manual protections with replacement chains; use your framework's standard tools, leave its default protections on, and review any raw-HTML use or string-built queries.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import sqlite3\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (email TEXT)\")\nconn.execute(\"INSERT INTO users VALUES (?)\", (\"sara@example.com\",))\ncursor = conn.cursor()\nemail = \"sara@example.com' OR '1'='1\"\n# نمط استعلام مُعامَل (آمن) مقابل بناء سلسلة (غير آمن)\n# آمن: عناصر نائبة تفصل بيانات عن هيكل استعلام\ncursor.execute(\"SELECT * FROM users WHERE email = ?\", (email,))\n# نمط غير آمن لتجنبه في مراجعة كود:\n# cursor.execute(f\"SELECT * FROM users WHERE email = '{email}'\")\nprint(\"rows for injected email:\", len(cursor.fetchall()))",
          explanation: {
            ar: "معلمات تفصل البيانات عن بنية الاستعلام.",
            en: "Parameters separate data from query structure.",
          },
          expectedOutput: "rows for injected email: 0",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: دمج نصوص في استعلام أو HTML علامة خطر",
            en: "Security: string-building queries or HTML is a danger sign",
          },
          body: {
            ar: "راجع كل f-string داخل SQL وكل HTML خام بمدخلات مستخدم في مراجعة الكود.",
            en: "Review every f-string inside SQL and every raw HTML with user input in code review.",
          },
        },
      },
      {
        title: {
          ar: "اختيار خدمة ويب كمستخدم واعٍ",
          en: "Choosing a web service as an aware user",
        },
        paragraphs: {
          ar: [
            "قيّم قبل إيداع بياناتك: HTTPS سليم، MFA متاح، سياسة خصوصية مفهومة وبيانات تجمع بقدر الحاجة، حذف حساب وتصدير بيانات متاحان، سجل حوادث وشفافية إبلاغ، وشركة معروفة الهوية والدعم. خدمة مجانية غامضة تطلب صلاحيات واسعة ثمنها بياناتك غالبًا.",
            "قلل بصمتك: حسابات أقل، بيانات أقل في كل خدمة، بريد مخصص أو إخفاء بريد حيث أمكن، وحذف حسابات لا تستخدمها. ما لا تسلمه لا يسرب.",
          ],
          en: [
            "Evaluate before depositing data: sound HTTPS, MFA available, understandable privacy policy collecting only what's needed, account deletion and data export available, incident history and disclosure transparency, known company identity and support. A vague free service demanding broad permissions usually charges your data as price.",
            "Shrink your footprint: fewer accounts, less data per service, dedicated or masked email where possible, delete unused accounts. What you never hand over cannot leak.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > service-check.txt <<'EOF'\n[ ] HTTPS valid, MFA/passkey available\n[ ] Privacy policy: minimal data, deletion/export\n[ ] Company identity/support clear, incident transparency\n[ ] Permissions requested match the service purpose\nEOF\ncat service-check.txt",
          explanation: {
            ar: "قائمة تقييم خدمة قبل إيداع بياناتك.",
            en: "Service evaluation checklist before depositing data.",
          },
          expectedOutput: "[ ] HTTPS valid, MFA/passkey available",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ما لا تسلمه لا يسرب",
            en: "Tip: what you never hand over cannot leak",
          },
          body: {
            ar: "بيانات أقل وحسابات أقل سطح تسريب أصغر مهما أحسنت الخدمة حمايتها.",
            en: "Less data and fewer accounts mean smaller leak surface however well the service protects it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء زر بدل فحص صلاحية خادم",
          en: "Mistake: hiding a button instead of server permission checks",
        },
        body: {
          ar: "الرابط المباشر يتجاوز الواجهة؛ الخادم حارس كل طلب.",
          en: "Direct links bypass UI; the server guards every request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حمايات يدوية بدل أدوات الإطار المعيارية",
          en: "Mistake: manual protections instead of framework standards",
        },
        body: {
          ar: "استبدالات ناقصة تنكسر؛ المعلمي والترميز المعياريان أصلًا.",
          en: "Incomplete replacements break; parameterized queries and standard encoding by design.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار وإعدادات إنتاج في مستودع الكود",
          en: "Mistake: production secrets/config in the code repo",
        },
        body: {
          ar: "تسريب واحد يفتح الإنتاج؛ مدير أسرار وبيئات منفصلة.",
          en: "One leak opens production; secrets manager and separate environments.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراجعة تحكم وصول تطبيقك",
          en: "Exercise: review your app's access control",
        },
        prompt: {
          ar: "في تطبيق تملكه أو مشروع تدريبي، اختبر بحسابين أن كل مورد حساس يفحص ملكية في الخادم وسجل النتائج وأصلح ثغرة.",
          en: "In an app you own or a training project, test with two accounts that every sensitive resource checks ownership server-side; record results and fix a gap.",
        },
        requirements: {
          ar: ["بيئة تطوير/تطبيق تملكه فقط.", "قائمة موارد وفحوصاتها موثقة."],
          en: [
            "Development environment/app you own only.",
            "Resource list with their checks documented.",
          ],
        },
        hint: {
          ar: "ابدأ بموارد فيها معرف في الرابط وبيانات شخصية.",
          en: "Start with resources having IDs in URLs and personal data.",
        },
        solution: {
          language: "python",
          code: '# رسم مصفوفة اختبار لتطبيقك الخاص\ntests = [("owner reads own invoice", 200), ("other user reads invoice", 403),\n         ("anonymous reads invoice", 401), ("admin reads invoice", 200)]\nfor name, expected in tests: print(name, "expect", expected)',
          explanation: {
            ar: "مصفوفة اختبار تفويض قبل الإنتاج.",
            en: "Authorization test matrix before production.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم ثلاث خدمات تستخدمها",
          en: "Exercise: evaluate three services you use",
        },
        prompt: {
          ar: "قيّم ثلاث خدمات بقائمة الدرس وقرر إبقاء أو تقليل بيانات أو حذف حساب لكل منها.",
          en: "Evaluate three services with the lesson checklist and decide keep, reduce data, or delete account for each.",
        },
        requirements: {
          ar: ["MFA وخصوصية وحذف/تصدير مفحوصة.", "قرار موثق لكل خدمة."],
          en: [
            "MFA, privacy, deletion/export checked.",
            "Documented decision per service.",
          ],
        },
        hint: {
          ar: "ابدأ بخدمة فيها بيانات مالية أو صحية أو صور عائلية.",
          en: "Start with a service holding financial, health, or family-photo data.",
        },
        solution: {
          language: "bash",
          code: "cat > services.txt <<'EOF'\nBank app: MFA on, keep | Photo cloud: MFA on, reduce sharing\nOld forum: no MFA, delete account | Shopping: masked email\nEOF\ncat services.txt",
          explanation: {
            ar: "قرارات تقليل بصمة موثقة ومنفذة.",
            en: "Documented, executed footprint-reduction decisions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OWASP خريطة وقاية: وصول وحقن وإعدادات ومكونات وجلسات.",
      "الخادم يفحص تفويض كل طلب؛ الواجهة لا تحمي.",
      "معلمات وترميز مخرجات يفصلان البيانات عن الكود.",
      "جلسات وأسرار وإعدادات نشر جزء من الأمن لا كماليات.",
      "كمستخدم: بيانات أقل وحسابات أقل وMFA دائمًا.",
    ],
    takeawaysEn: [
      "OWASP is a prevention map: access, injection, config, components, sessions.",
      "Server checks authorization every request; UI does not protect.",
      "Parameters and output encoding separate data from code.",
      "Sessions, secrets, deployment config are security, not extras.",
      "As a user: less data, fewer accounts, MFA always.",
    ],
    glossary: [
      {
        term: "OWASP Top 10",
        definition: {
          ar: "أشهر مخاطر تطبيقات الويب ووقايتها.",
          en: "Most common web-app risks and prevention.",
        },
      },
      {
        term: "Broken access control",
        definition: {
          ar: "تحكم وصول مكسور يرى به غير المخول بيانات.",
          en: "Unauthorized users reaching data.",
        },
      },
      {
        term: "Parameterized query",
        definition: {
          ar: "استعلام معلمي يفصل البيانات عن البنية.",
          en: "Query separating data from structure.",
        },
      },
      {
        term: "XSS",
        definition: {
          ar: "سكربت عبر موقع يحقن في صفحة ضحية.",
          en: "Cross-site scripting injected into a victim page.",
        },
      },
      {
        term: "SSRF",
        definition: {
          ar: "تزوير طلبات من الخادم لوجهات داخلية.",
          en: "Server-side request forgery to internal destinations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض أمن سيبراني: خادم يفحص ملكية\ndef can_access(user, resource):\n    return resource.owner_id == user.id or user.is_admin",
    quiz: [
      {
        questionAr:
          "مستخدم غيّر رقم فاتورة في الرابط فرأى فاتورة غيره. الثغرة والعلاج؟",
        questionEn:
          "A user changed an invoice number in the URL and saw another's invoice. Flaw and fix?",
        optionsAr: [
          "تحكم وصول مكسور؛ فحص ملكية في الخادم على كل طلب",
          "XSS وترميز مخرجات",
          "بطء خادم وذاكرة أكبر",
          "شهادة منتهية وتجديدها",
        ],
        optionsEn: [
          "Broken access control; server ownership check every request",
          "XSS and output encoding",
          "Slow server, more RAM",
          "Expired certificate, renew it",
        ],
        answer: 0,
        explanationAr: "التفويض يفحص في الخادم لا بإخفاء روابط.",
        explanationEn:
          "Authorization is checked server-side, not by hiding links.",
      },
      {
        questionAr:
          "استعلام SQL مبني بدمج مدخل مستخدم في نص. الوقاية البنيوية؟",
        questionEn:
          "SQL query built by merging user input into text. Structural prevention?",
        optionsAr: [
          "حذف كلمات مشبوهة يدويًا",
          "استعلامات معلمية تفصل البيانات عن البنية",
          "إخفاء رسائل الخطأ فقط",
          "كلمة مرور قاعدة أطول",
        ],
        optionsEn: [
          "Manually deleting suspicious words",
          "Parameterized queries separating data from structure",
          "Hiding error messages only",
          "Longer database password",
        ],
        answer: 1,
        explanationAr: "المعلمات تلغي تحول البيانات لأمر.",
        explanationEn: "Parameters stop data becoming commands.",
      },
      {
        questionAr: "تعليق مستخدم يعرض في صفحة دون ترميز فتنفذ سكربتات. الخطر؟",
        questionEn:
          "A user comment renders unencoded and scripts execute. The risk?",
        optionsAr: [
          "تجزئة ضعيفة",
          "DNS مفلتر",
          "XSS يسرق جلسات زوار",
          "فدية قرص",
        ],
        optionsEn: [
          "Weak hashing",
          "Filtered DNS",
          "XSS stealing visitor sessions",
          "Disk ransomware",
        ],
        answer: 2,
        explanationAr: "ترميز المخرجات يحول السكربت لنص آمن.",
        explanationEn: "Output encoding turns script into safe text.",
      },
      {
        questionAr:
          "خدمة مجانية غامضة تطلب جهات اتصال وموقعًا دائمًا بلا MFA ولا حذف حساب. تقييمك؟",
        questionEn:
          "A vague free service demands contacts and constant location, no MFA, no account deletion. Your evaluation?",
        optionsAr: [
          "ممتازة لأنها مجانية",
          "آمنة إن كان شعارها جميلًا",
          "أعطها كل الصلاحيات لتجربة كاملة",
          "مخاطرة بيانات عالية؛ تجنب أو بيانات دنيا وحساب معزول",
        ],
        optionsEn: [
          "Excellent because free",
          "Safe if its logo is pretty",
          "Grant all permissions for full experience",
          "High data risk; avoid or minimal data and isolated account",
        ],
        answer: 3,
        explanationAr: "البيانات ثمن الخدمة الغامضة غالبًا.",
        explanationEn: "Data is usually the vague service's price.",
      },
    ],
  },
];
