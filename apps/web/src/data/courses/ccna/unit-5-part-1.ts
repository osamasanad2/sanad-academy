import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit5Part1Lessons: CourseLesson[] = [
  {
    slug: "security-threats-mitigation",
    titleAr:
      "مفاهيم أمن الشبكات (Security Concepts): تهديدات وثغرات وتخفيف ودفاع بطبقات",
    titleEn:
      "Network security concepts: threats, vulnerabilities, mitigation, and defense in depth",
    summaryAr:
      "خريطة أمن مهندس الشبكات: CIA وتهديد وثغرة ومخاطرة، هجمات DoS وانتحال ووسيط وبرمجيات خبيثة وتصيد، سطح هجوم وتجزئة وانعدام ثقة، وتخفيف بطبقات فيزيائية ومنطقية وبشرية على شبكة الشركة.",
    summaryEn:
      "Network engineer's security map: CIA, threat/vulnerability/risk, DoS/spoofing/man-in-the-middle/malware/phishing attacks, attack surface, segmentation and Zero Trust, layered physical/logical/human mitigation on the company network.",
    duration: "80 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc4949",
    prerequisitesAr: ["وحدات سابقة ومدخل أمن سيبراني يفيد ولا يشترط."],
    prerequisitesEn: [
      "Previous units; cybersecurity intro helpful not required.",
    ],
    objectivesAr: [
      "التمييز تهديد وثغرة ومخاطرة وأصل.",
      "تصنيف هجمات شبكية شائعة وآليتها.",
      "شرح دفاع بطبقات وتجزئة وانعدام ثقة.",
      "ربط كل تهديد بتخفيف شبكي محدد.",
      "تقييم سطح هجوم شبكة شركة.",
    ],
    objectivesEn: [
      "Distinguish threat/vulnerability/risk/asset.",
      "Classify common network attacks/mechanisms.",
      "Explain defense in depth, segmentation, Zero Trust.",
      "Map each threat to specific network mitigation.",
      "Assess company network attack surface.",
    ],
    explanationAr: [
      "ثلاثية CIA: سرية Confidentiality لا يرى البيانات إلا مصرح، وسلامة Integrity لا تتغير بلا كشف، وتوافر Availability تعمل عند حاجة. تهديد Threat فاعل/حدث محتمل، وثغرة Vulnerability ضعف قابل استغلال، ومخاطرة Risk احتمال أثر. أمن بلا ترتيب أصول ومخاطر إنفاق عشوائي.",
      "هجمات شبكية: حرمان خدمة DoS/DDoS إغراق توافر، انتحال Spoofing هوية/عنوان مزيف، وسيط Man-in-the-Middle اعتراض وتعديل، تسميم ARP/DHCP/DNS تحويل حركة، برمجيات خبيثة وفدية Malware/Ransomware، تصيد Phishing هندسة اجتماعية بشرية. كل هجوم يستهدف CIA بزاوية مختلفة.",
      "دفاع بطبقات Defense in Depth: فيزيائي أقفال وكاميرات، وحدود جدار وNAT وACL، وتجزئة VLANs وسياسات بينها، ونقاط نهاية تحديث وEDR وتشفير قرص، وهوية MFA وأقل امتياز، ومراقبة سجلات وتنبيه، وبشر تدريب وإبلاغ بلا لوم. طبقة تسقط لا تسقط شبكة كلها.",
      "انعدام ثقة Zero Trust: لا ثقة ضمنية لمجرد داخل شبكة؛ تحقق هوية وجهاز وسياق كل وصول وامنح أقل لازم. تجزئة دقيقة وسياسات بين أقسام وخوادم وإدارة تجعل اختراق جهاز واحد لا مفتاح مملكة.",
    ],
    explanationEn: [
      "CIA triad: confidentiality only authorized see data, integrity no undetected change, availability works when needed. Threat potential actor/event, vulnerability exploitable weakness, risk probability-impact. Security without asset/risk ordering is random spending.",
      "Network attacks: DoS/DDoS flooding availability, spoofing fake identity/address, man-in-the-middle intercept/modify, ARP/DHCP/DNS poisoning redirecting traffic, malware/ransomware, phishing human social engineering. Each targets CIA from different angle.",
      "Defense in depth: physical locks/cameras, edge firewall/NAT/ACL, VLAN segmentation with inter-VLAN policy, endpoint patching/EDR/disk encryption, identity MFA/least privilege, logging/alert monitoring, human training blame-free reporting. One layer falling never drops whole network.",
      "Zero Trust: no implicit trust for being inside; verify identity/device/context every access, grant least needed. Fine segmentation and policies between departments/servers/management make one compromised host not kingdom key.",
    ],
    sections: [
      {
        title: {
          ar: "سطح هجوم شركة وخريطة تخفيف",
          en: "Company attack surface and mitigation map",
        },
        paragraphs: {
          ar: [
            "سطح شركة: إنترنت وVPN ولاسلكي ضيوف ومنافذ حائط وبريد ومستخدمون وموردون وإدارة أجهزة. كل سطح بمالك وتخفيف ومراقبة: جدار حدود وVPN MFA ولاسلكي معزول ومنافذ مغلقة/802.1X وبريد مفلتر وتدريب ووصول مورد مقيد وSSH مقيد مصادر.",
            "أولوية بمخاطرة لا ضجيج: بوابة إنترنت وهوية وإدارة ونسخ احتياطي قبل زخارف أمنية. سجل مخاطر حي يراجع ربعيًا وبعد حوادث.",
          ],
          en: [
            "Company surface: internet, VPN, guest wireless, wall ports, email, users, vendors, device management. Each surface owner/mitigation/monitoring: edge firewall, MFA VPN, isolated wireless, shut/802.1X ports, filtered email, training, restricted vendor access, source-restricted SSH.",
            "Prioritize risk not noise: internet edge, identity, management, backups before security decoration. Living risk register reviewed quarterly and after incidents.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Surface -> Mitigation -> Monitor\nInternet/VPN -> firewall + MFA -> login alerts\nWall ports -> shut/802.1X/port-security -> violation logs\nGuest WLAN -> isolated VLAN internet-only -> client counts\nEmail/users -> filtering + training -> phishing reports\nDevice mgmt -> SSH ACL + AAA -> config-change syslog",
          expectedOutput:
            "كل باب هجوم له تخفيف ومراقبة:\nإنترنت/VPN ← جدار+MFA وتنبيهات دخول\nمنافذ جدارية ← إغلاق/802.1X وأمن منفذ وسجلات انتهاك\nضيوف ← VLAN معزولة إنترنت فقط",
          explanation: {
            ar: "سطح هجوم بتخفيف ومراقبة لكل باب.",
            en: "Attack surface mitigation/monitoring per door.",
          },
        },
        table: {
          title: {
            ar: "تهديد وتخفيف شبكي",
            en: "Threat and network mitigation",
          },
          headers: {
            ar: ["تهديد", "آلية", "تخفيف"],
            en: ["Threat", "Mechanism", "Mitigation"],
          },
          rows: [
            {
              cellsAr: ["DDoS", "إغراق توافر", "مزوّد تنقية وحدود معدل وCDN"],
              cellsEn: [
                "DDoS",
                "Availability flood",
                "Provider scrubbing, rate limits, CDN",
              ],
            },
            {
              cellsAr: ["تسميم ARP", "تحويل حركة محلية", "DAI وDHCP Snooping"],
              cellsEn: [
                "ARP poisoning",
                "Local traffic redirect",
                "DAI and DHCP Snooping",
              ],
            },
            {
              cellsAr: [
                "DHCP غريب",
                "بوابة/DNS خبيثة",
                "Snooping منافذ موثوقة",
              ],
              cellsEn: [
                "Rogue DHCP",
                "Malicious gateway/DNS",
                "Snooping trusted ports",
              ],
            },
            {
              cellsAr: ["تصيد", "هندسة بشرية", "MFA وتدريب وإبلاغ"],
              cellsEn: [
                "Phishing",
                "Human engineering",
                "MFA, training, reporting",
              ],
            },
            {
              cellsAr: ["فدية", "تشفير وابتزاز", "نسخ معزول مختبر وتجزئة"],
              cellsEn: [
                "Ransomware",
                "Encryption/extortion",
                "Isolated tested backup, segmentation",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل تهديد بتخفيف ومراقبة",
            en: "Tip: every threat mitigation plus monitoring",
          },
          body: {
            ar: "تخفيف بلا مراقبة قد يفشل صامتًا سنوات.",
            en: "Mitigation without monitoring can fail silently for years.",
          },
        },
      },
      {
        title: {
          ar: "تجزئة أقسام وخوادم وإدارة",
          en: "Segmenting departments, servers, management",
        },
        paragraphs: {
          ar: [
            "VLANs شركة بداية تجزئة وACL بينها سياسة: مبيعات لخوادم تطبيقات محددة لا إدارة أجهزة، وضيوف إنترنت فقط، وإدارة من خادم إدارة فقط. تجزئة بلا سياسة بين VLANs مجرد تنظيم لا أمن.",
            "أقل امتياز شبكي: اسمح لازمًا موثقًا وامنع باقيًا افتراضيًا بين مناطق ثقة، وراجع قواعد سنويًا حذفًا لميت منها.",
          ],
          en: [
            "Company VLANs start segmentation, inter-VLAN ACL policy completes: sales to specific app servers not device management, guests internet-only, management from management server only. Segmentation without inter-VLAN policy is organization not security.",
            "Network least privilege: allow documented necessary, default-deny rest between trust zones, review rules yearly deleting dead ones.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Trust zones: Staff VLAN10/20 | Servers VLAN30 | Mgmt VLAN99 | Guest VLAN70\nPolicy: Staff->Servers app ports only; Guest->Internet only\n        Mgmt server->devices SSH only; all else deny + log",
          expectedOutput:
            "Staff (VLAN10/20) ← خوادم VLAN30 بمنافذ التطبيق فقط\nGuest VLAN70 ← إنترنت فقط\nMgmt ← أجهزة بـSSH فقط، وما عدا ذلك منع وتسجيل",
          explanation: {
            ar: "مناطق ثقة وسياسة افتراض منع بينها.",
            en: "Trust zones default-deny policy between them.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: داخل شبكة ليس آمنًا تلقائيًا",
            en: "Warning: inside network not automatically safe",
          },
          body: {
            ar: "مهاجم جهاز واحد يتنقل أفقيًا بلا تجزئة وسياسة.",
            en: "One compromised host moves laterally without segmentation/policy.",
          },
        },
      },
      {
        title: { ar: "بشر وعمليات أمن", en: "Human and operational security" },
        paragraphs: {
          ar: [
            "تصيد وانتحال مكالمات وكلمات ضعيفة وإعادة استعمال أبواب بشرية لا يغلقها جدار. MFA ومفاتيح مرور وتدريب قصير متكرر وإبلاغ بلا لوم وقناة تحقق ثانية لطلبات مال/بيانات حساسة.",
            "تحديث وتصحيح ثغرات بمواعيد وأولوية استغلال معروف، وجرد أصول يعرف ما يحمى أصلًا. أصل مجهول ثغرة مجهولة بلا مالك.",
          ],
          en: [
            "Phishing, voice impersonation, weak/reused passwords are human doors no firewall closes. MFA/passkeys, short repeated training, blame-free reporting, second-channel verification for money/sensitive-data requests.",
            "Patching by schedule/known-exploitation priority, asset inventory knowing what is protected. Unknown asset is unknown vulnerability without owner.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Human layer: MFA/passkeys + training + report button + verify-by-second-channel\nOps layer: asset inventory + patch priority + backup restore tests",
          expectedOutput:
            "طبقة بشرية: MFA/مفاتيح مرور وتدريب وزر إبلاغ وتحقق بقناة ثانية\nطبقة عمليات: جرد أصول وأولوية ترقيع واختبار استعادة نسخ",
          explanation: {
            ar: "طبقة بشرية وعملياتية تكمل تقنية.",
            en: "Human/operational layer completing technical.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إبلاغ بلا لوم سرعة كشف",
            en: "Note: blame-free reporting speeds detection",
          },
          body: {
            ar: "خوف عقاب يؤخر إبلاغ تصيد فينتشر ضرر.",
            en: "Fear of punishment delays phishing reports spreading harm.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: تحليل الحزم عمليًا — tcpdump وWireshark وSPAN في مختبر مصرح",
          en: "2026 review: packet analysis in practice—tcpdump, Wireshark, and SPAN in an authorized lab",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل في مختبرك المعزول: محطة عمل لا تصل لخادم داخلي. (1) التقط على واجهة محطتك أنت بـtcpdump مع مرشح ضيق: مضيف ومنفذ وعدد حزم محدود. (2) اقرأ الأعلام: SYN بلا رد يعني طريقًا أو جدارًا يبتلع، وRST فوري يعني منفذًا مغلقًا أو رفضًا صريحًا، وSYN-ACK بلا ACK أخير يعني مشكلة عند العميل أو عودة الطريق. (3) احفظ الالتقاط ملف pcap وافتحه في Wireshark بمرشحات عرض مثل tcp.flags.syn==1 أو dns أو ip.addr==192.168.10.20، وتتبع التيار Follow TCP Stream لترى الحوار كاملًا مرتبًا.",
            "على مبدّل شركة لا ترى منفذك إلا حركتك أنت؛ لمراقبة منفذ خادم في مختبر مصرح تستخدم منفذ مرآة SPAN/Mirror ينسخ حركة منفذ أو VLAN إلى منفذ محلّلك، مع انتباه أن نسخًا مزدوج الاتجاه قد يفوق سعة منفذ المرآة فيسقط حزمًا من النسخة لا من الأصل. ومرشحات الالتقاط BPF عند المصدر أرخص من مرشحات العرض بعد الالتقاط الكامل: التقط ضيقًا من البداية. وأعلام tcpdump اختصار قراءة: ‏[S] SYN و[S.] SYN-ACK و[.] ACK و[P.] بيانات و[R] إعادة تعيين و[F.] إغلاق.",
            "حدود صارمة: الالتقاط يرى محتوى قد يكون حساسًا — كلمات مرور بروتوكولات صريحة وبيانات أشخاص — فلا تلتقط إلا شبكتك أو بتصريح صريح مكتوب، وخزّن ملفات pcap كوثائق حساسة بصلاحيات ضيقة ومدة احتفاظ قصيرة، وشارك منها المقتطف المشخّص فقط بعد حذف ما لا يلزم.",
          ],
          en: [
            "An easy scenario in your isolated lab: a workstation cannot reach an internal server. (1) Capture on your own workstation's interface with tcpdump and a narrow filter: host, port, and a limited packet count. (2) Read the flags: SYN with no reply means a road or firewall swallowing it, an immediate RST means a closed port or explicit refusal, and SYN-ACK without a final ACK means trouble at the client or on the return road. (3) Save the capture as pcap and open it in Wireshark with display filters such as tcp.flags.syn==1, dns, or ip.addr==192.168.10.20, and Follow TCP Stream to see the whole dialogue in order.",
            "On a company switch your port sees only your own traffic; to watch a server port in an authorized lab you use a SPAN/mirror port copying a port's or VLAN's traffic to your analyzer port, noting that bidirectional copying can exceed the mirror port's capacity and drop packets from the copy, not the original. Capture filters (BPF) at the source are cheaper than display filters after a full capture: capture narrow from the start. tcpdump flags are reading shorthand: [S] SYN, [S.] SYN-ACK, [.] ACK, [P.] data, [R] reset, [F.] finish.",
            "Strict boundaries: captures can contain sensitive content—clear-text protocol passwords and people's data—so capture only your own network or with explicit written authorization, store pcap files as sensitive documents with tight permissions and short retention, and share only the diagnosed excerpt after removing what is unneeded.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) التقاط ضيق على واجهتك: خادم ومنفذ وعشر حزم  (2) حفظ ملف للتحليل  (3) قراءة ملف بمرشح\nsudo tcpdump -i eth0 -nn 'host 192.168.10.20 and tcp port 443' -c 10\nsudo tcpdump -i eth0 -nn -w /tmp/lab.pcap 'host 192.168.10.20' -c 100\ntcpdump -nn -r /tmp/lab.pcap 'tcp[tcpflags] & tcp-rst != 0'",
          explanation: {
            ar: "(1) ‎-nn‎ يمنع ترجمة الأسماء والمنافذ فترى الأرقام الحقيقية، و‎-c 10‎ يوقف بعد عشر حزم. (2) ‎-w‎ يحفظ pcap لتحليله في Wireshark لاحقًا. (3) ‎-r‎ يقرأ الملف ومرشح الأعلام يعزل حزم RST فقط — بصمة الرفض. غيّر قيمة واحدة: المنفذ إلى 22 ولاحظ صمت الالتقاط إن لم توجد حركة SSH في مختبرك.",
            en: "(1) -nn prevents name and port translation so you see real numbers, and -c 10 stops after ten packets. (2) -w saves pcap for later Wireshark analysis. (3) -r reads the file and the flags filter isolates RST packets only—the fingerprint of refusal. Change one value: the port to 22, and notice the capture's silence if your lab has no SSH traffic.",
          },
          expectedOutput:
            "14:05:01.101 IP 192.168.10.5.51024 > 192.168.10.20.443: Flags [S], seq 1000, length 0\n14:05:01.102 IP 192.168.10.20.443 > 192.168.10.5.51024: Flags [S.], seq 5000, ack 1001, length 0\n14:05:01.102 IP 192.168.10.5.51024 > 192.168.10.20.443: Flags [.], ack 5001, length 0\n14:05:01.150 IP 192.168.10.5.51024 > 192.168.10.20.443: Flags [P.], seq 1:517, ack 1, length 516\n10 packets captured\n10 packets received by filter\n0 packets dropped by kernel",
        },
        table: {
          title: {
            ar: "قرار: ماذا تقول بصمة الالتقاط؟",
            en: "Decision: what does the capture fingerprint say?",
          },
          headers: {
            ar: ["البصمة", "التفسير الأرجح", "الخطوة التالية"],
            en: ["Fingerprint", "Most likely meaning", "Next step"],
          },
          rows: [
            {
              cellsAr: [
                "SYN متكرر بلا رد",
                "طريق مقطوع أو جدار يبتلع بصمت",
                "تتبع الطريق وقواعد الجدار",
              ],
              cellsEn: [
                "Repeated SYN, no reply",
                "Cut road or silently dropping firewall",
                "Trace the road and firewall rules",
              ],
            },
            {
              cellsAr: [
                "SYN ثم RST فوري",
                "منفذ مغلق أو رفض صريح",
                "تحقق أن الخدمة تستمع على المنفذ",
              ],
              cellsEn: [
                "SYN then immediate RST",
                "Closed port or explicit refusal",
                "Verify the service listens on the port",
              ],
            },
            {
              cellsAr: [
                "مصافحة كاملة ثم صمت",
                "التطبيق لا يرد بعد الاتصال",
                "سجلات التطبيق وحمله",
              ],
              cellsEn: [
                "Full handshake then silence",
                "Application not answering after connect",
                "Application logs and load",
              ],
            },
            {
              cellsAr: [
                "إعادة إرسال كثيرة",
                "فقدان أو ازدحام على الطريق",
                "واجهات وأخطاء CRC وازدحام روابط",
              ],
              cellsEn: [
                "Heavy retransmission",
                "Loss or congestion on the road",
                "Interfaces, CRC errors, link congestion",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ملف pcap وثيقة حساسة",
            en: "Security: a pcap file is a sensitive document",
          },
          body: {
            ar: "عامل كل التقاط كسجل فيه أسرار محتملة: صلاحيات ضيقة، تشفير عند الحفظ، حذف بعد انتهاء التشخيص، ولا إرفاق كاملًا في تذكرة عامة. التصريح قبل الالتقاط، لا الاعتذار بعده.",
            en: "Treat every capture as a record with possible secrets: tight permissions, encryption at rest, deletion after diagnosis, and no whole-file attachment to a public ticket. Authorization before capturing, not apology after.",
          },
        },
      },
      {
        title: {
          ar: "خريطة سطح هجوم شركة صغيرة بطبقات دفاع",
          en: "Mapping a small company's attack surface with defense layers",
        },
        paragraphs: {
          ar: [
            "ارسم سطح هجومك قبل أن يرسمه مهاجم: إنترنت يصل لخادم ويب وبريد وVPN، ومستخدمون يصلون لخوادم ملفات، وضيوف لاسلكيون يجب ألا يصلوا لشيء داخلي، وإدارة أجهزة من شبكة إدارة فقط. كل سهم وصول يقابله تحكم: جدار وقوائم وصول بين المناطق، وتجزئة VLANs، ومصادقة قوية، وتحديثات، ونسخ احتياطي معزول. في الكود نموذج وصول بسيط يفحص سياسة: ضيف لخادم ملفات مرفوض، ومستخدم لويب مسموح، وإنترنت لإدارة مرفوض؛ سياسة تُختبر كوديًا لا تُتخيل.",
            "ودفاع بطبقات يعني فشل طبقة لا يعني سقوط الكل: كلمة مرور مسروقة توقفها مصادقة ثنائية، وثغرة خادم ويب تحصرها تجزئة عن قاعدة البيانات، وبرمجية فدية على محطة لا تصل لنسخ معزولة. والبشر طبقة: تصيد ناجح يتجاوز جدرانًا، فتدريب وإبلاغ سهل وصلاحيات أقل امتياز. راجع الخريطة عند كل تغيير: خدمة جديدة منشورة سطح جديد، وحساب منسي باب قديم. أمن الشبكة عملية مراجعة مستمرة لا مشروع ينتهي.",
          ],
          en: [
            "Draw your attack surface before an attacker does: internet reaching web server, mail, and VPN; users reaching file servers; wireless guests who must reach nothing internal; and device management from a management network only. Every access arrow meets a control: firewall and access lists between zones, VLAN segmentation, strong authentication, updates, and isolated backups. The code's simple access model tests policy: guest to file server denied, user to web allowed, internet to management denied; policy tested in code, not imagined.",
            "Defense in layers means one layer failing does not mean all fall: a stolen password is stopped by two-factor authentication, a web server hole is contained by segmentation from the database, and ransomware on a workstation cannot reach isolated backups. Humans are a layer: successful phishing bypasses firewalls, so training, easy reporting, and least-privilege permissions. Review the map at every change: a newly published service is new surface, a forgotten account an old door. Network security is a continuous review process, not a project that ends.",
          ],
        },
        code: {
          language: "python",
          snippet: "policy = {  # (source, destination) -> allowed?\n    (\"guest\", \"file-server\"): False,\n    (\"user\", \"web\"): True,\n    (\"internet\", \"management\"): False,\n    (\"internet\", \"web\"): True,\n    (\"user\", \"file-server\"): True,\n}\nfor (src, dst), allowed in policy.items():\n    print(f\"{src} -> {dst}: {'ALLOW' if allowed else 'DENY'}\")",
          explanation: {
            ar: "نموذج وصول صريح يختبر سياسة التجزئة: ضيف وإنترنت محصوران، ومستخدم يصل لعمله، فتظهر الفجوات قبل مهاجم.",
            en: "An explicit access model tests segmentation policy: guest and internet confined, user reaching their work, so gaps appear before an attacker.",
          },
          expectedOutput: "guest -> file-server: DENY\nuser -> web: ALLOW\ninternet -> management: DENY\ninternet -> web: ALLOW\nuser -> file-server: ALLOW",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدار واحد واطمئنان كامل",
          en: "Mistake: one firewall complete reassurance",
        },
        body: {
          ar: "طبقة واحدة سقوطها سقوط كل شيء.",
          en: "One layer falling drops everything.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجزئة بلا سياسة بينها",
          en: "Mistake: segmentation without inter-policy",
        },
        body: {
          ar: "تنظيم VLAN لا أمن فعلي.",
          en: "VLAN organization not real security.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تدريب سنوي ممل وحيد",
          en: "Mistake: single boring annual training",
        },
        body: {
          ar: "قصير متكرر عملي وإبلاغ بلا لوم أنفع.",
          en: "Short repeated practical blame-free reporting wins.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مخاطر مكتب",
          en: "Exercise: office risk map",
        },
        prompt: {
          ar: "مكتب إنترنت ولاسلكي ضيوف ومنافذ حائط وبريد وإدارة أجهزة. جدول سطح وتهديد وتخفيف ومراقبة وأولوية مخاطرة.",
          en: "Office internet/guest wireless/wall ports/email/device management. Table surface/threat/mitigation/monitoring/risk priority.",
        },
        requirements: {
          ar: ["خمسة أسطح على الأقل.", "أولوية مبررة بمخاطرة."],
          en: ["At least five surfaces.", "Risk-justified priority."],
        },
        hint: {
          ar: "هوية وإدارة وإنترنت أولًا غالبًا.",
          en: "Identity/management/internet usually first.",
        },
        solution: {
          language: "text",
          code: "Internet/VPN MFA+firewall alerts (high) | Mgmt SSH ACL/AAA config logs (high)\nEmail filtering/MFA/training reports (high) | Wall ports shut/802.1X violations (med)\nGuest isolated VLAN client monitor (med)",
          explanation: {
            ar: "خريطة سطح بتخفيف ومراقبة وأولوية.",
            en: "Surface map mitigation/monitoring/priority.",
          },
        },
      },
      {
        title: { ar: "تمرين: صنّف هجمات", en: "Exercise: classify attacks" },
        prompt: {
          ar: "صنّف CIA وآلية: إغراق موقع، ARP مزيف يحول حركة، بريد يطلب كلمة مرور، فدية تشفر ملفات. تخفيف واحد لكل.",
          en: "Classify CIA/mechanism: site flood, fake ARP redirect, email asking password, ransomware encrypting files. One mitigation each.",
        },
        requirements: {
          ar: ["عنصر CIA لكل هجوم.", "تخفيف شبكي/بشري مناسب."],
          en: ["CIA element per attack.", "Suitable network/human mitigation."],
        },
        hint: {
          ar: "توافر وسرية/سلامة وبشر وتوافر/سلامة.",
          en: "Availability, confidentiality/integrity, human, availability/integrity.",
        },
        solution: {
          language: "text",
          code: "Flood=Availability DDoS scrubbing | ARP poison=Conf/Integrity DAI+Snooping\nPhishing=human Confidentiality MFA/training | Ransomware=Avail/Integrity isolated tested backup",
          explanation: {
            ar: "تصنيف CIA وتخفيف مقابل لكل هجوم.",
            en: "CIA classification mitigation per attack.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CIA وتهديد وثغرة ومخاطرة لغة قرار أمني.",
      "دفاع بطبقات لا جدار وحيد.",
      "تجزئة بسياسة بين مناطق ثقة.",
      "انعدام ثقة تحقق كل وصول أقل امتياز.",
      "بشر وعمليات طبقة أمن حقيقية.",
    ],
    takeawaysEn: [
      "CIA/threat/vulnerability/risk security decision language.",
      "Defense in depth not single firewall.",
      "Segmentation with trust-zone policy.",
      "Zero Trust verify every access least privilege.",
      "Human/operations real security layer.",
    ],
    glossary: [
      {
        term: "CIA Triad",
        definition: {
          ar: "سرية وسلامة وتوافر أهداف أمن.",
          en: "Confidentiality integrity availability goals.",
        },
      },
      {
        term: "Vulnerability",
        definition: {
          ar: "ثغرة ضعف قابل استغلال.",
          en: "Exploitable weakness.",
        },
      },
      {
        term: "Defense in Depth",
        definition: {
          ar: "دفاع بطبقات متعددة مستقلة.",
          en: "Multiple independent defense layers.",
        },
      },
      {
        term: "Zero Trust",
        definition: {
          ar: "انعدام ثقة ضمنية تحقق كل وصول.",
          en: "No implicit trust verify every access.",
        },
      },
      {
        term: "Attack Surface",
        definition: {
          ar: "سطح هجوم أبواب قابلة استهداف.",
          en: "Targetable entry doors surface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA security concepts\n! Zones: Staff | Servers | Management | Guest\n! Policy: allow documented necessary, deny+log rest\nshow access-lists",
    quiz: [
      {
        questionAr: "ثغرة تعني:",
        questionEn: "Vulnerability means:",
        optionsAr: [
          "مهاجمًا بعينه",
          "ضعفًا قابلًا للاستغلال",
          "خسارة مؤكدة",
          "جدارًا ناريًا",
        ],
        optionsEn: [
          "Specific attacker",
          "Exploitable weakness",
          "Certain loss",
          "Firewall",
        ],
        answer: 1,
        explanationAr: "ضعف يستغله تهديد فينتج مخاطرة.",
        explanationEn: "Weakness threat exploits producing risk.",
      },
      {
        questionAr: "دفاع بطبقات يعني:",
        questionEn: "Defense in depth means:",
        optionsAr: [
          "جدارًا أقوى واحدًا",
          "كلمات أطول فقط",
          "طبقات مستقلة سقوط واحدة لا يسقط كلًا",
          "إخفاء SSID",
        ],
        optionsEn: [
          "One stronger firewall",
          "Longer passwords only",
          "Independent layers one falling not all",
          "Hidden SSID",
        ],
        answer: 2,
        explanationAr: "استقلال طبقات جوهر فكرة.",
        explanationEn: "Layer independence core idea.",
      },
      {
        questionAr: "تسميم ARP تخفيفه شبكي:",
        questionEn: "ARP poisoning network mitigation:",
        optionsAr: ["NAT ثابت", "QoS EF", "OSPF أولوية", "DAI وDHCP Snooping"],
        optionsEn: [
          "Static NAT",
          "QoS EF",
          "OSPF priority",
          "DAI and DHCP Snooping",
        ],
        answer: 3,
        explanationAr: "تحقق ربط IP-MAC من Snooping.",
        explanationEn: "Verify IP-MAC binding from Snooping.",
      },
      {
        questionAr: "انعدام ثقة يعني:",
        questionEn: "Zero Trust means:",
        optionsAr: [
          "تحقق كل وصول بلا ثقة ضمنية",
          "ثقة داخل كاملة",
          "بلا كلمات مرور",
          "شبكة واحدة مسطحة",
        ],
        optionsEn: [
          "Verify every access no implicit trust",
          "Full inside trust",
          "No passwords",
          "One flat network",
        ],
        answer: 0,
        explanationAr: "داخل لا يعني آمنًا تلقائيًا.",
        explanationEn: "Inside never automatically safe.",
      },
    ],
  },
  {
    slug: "device-hardening-aaa",
    titleAr:
      "تحصين الأجهزة (Device Hardening) وAAA: كلمات مرور وخدمات وامتياز ومصادقة مركزية",
    titleEn:
      "Device hardening and AAA: passwords, services, privilege, and central authentication",
    summaryAr:
      "جهاز شبكة نفسه هدف: كلمات قوية مجزأة وخدمات غير لازمة مغلقة ولافتات ومهلات، مستخدمون محليون وأدوار امتياز، AAA بمصادقة وتفويض ومحاسبة RADIUS وTACACS+، ونسخ وصول آمنة ومراجعة تحصين دورية.",
    summaryEn:
      "Network device itself is target: strong hashed passwords, unneeded services off, banners/timeouts, local users/privilege roles, AAA authentication/authorization/accounting RADIUS/TACACS+, secure access copies, periodic hardening review.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc2865",
    prerequisitesAr: ["دروس SSH وCLI وكلمات مرور سابقة."],
    prerequisitesEn: ["Previous SSH/CLI/password lessons."],
    objectivesAr: [
      "تحصين جهاز بخدمات وكلمات ومهلات ولافتة.",
      "شرح AAA ومكوناته الثلاثة.",
      "المقارنة RADIUS وTACACS+ استعمالًا.",
      "بناء أدوار امتياز أقل محلية ومركزية.",
      "مراجعة تحصين بقائمة فحص دورية.",
    ],
    objectivesEn: [
      "Harden device services/passwords/timeouts/banner.",
      "Explain AAA three components.",
      "Compare RADIUS/TACACS+ use.",
      "Build least-privilege local/central roles.",
      "Review hardening periodic checklist.",
    ],
    explanationAr: [
      "تحصين يبدأ إغلاق ما لا يلزم: Telnet وHTTP وخادم DHCP/SNMP غير مقصود وخدمات صغيرة قديمة، وتفعيل ما يلزم آمنًا SSH وHTTPS وSNMPv3. كل خدمة مفتوحة سطح هجوم وعبء تصحيح؛ افتراضي مفتوح عدو تحصين.",
      "كلمات: enable secret مجزأة قوية، ومستخدمون فرديون secret لا password، وservice password-encryption تشفير ضعيف قابل عكس يحمي نظرًا عابرًا فقط. طول وتفرد ومدير أسرار وتدوير عند مغادرة موظف. كلمة افتراضية مصنع على جهاز إنتاجي فضيحة لا خطأ.",
      "AAA: مصادقة Authentication من أنت، وتفويض Authorization ماذا يسمح لك، ومحاسبة Accounting ماذا فعلت ومتى. محلي بسيط صغير، ومركزي RADIUS غالبًا وصول شبكة ومستخدمين، وTACACS+ إدارة أجهزة بأوامر مفصلة تفويضًا ومحاسبة. سجل من غيّر ماذا مساءلة لا تجسس.",
      "امتياز أقل: مراقب قراءة ومهندس تهيئة ومسؤول كامل نادر. امتياز 15 للجميع يلغي أدوارًا ويضخم خطأ واختراقًا. أوامر امتياز مخصصة وAAA تفويض يفصلان مهام بحسب عمل فعلي.",
    ],
    explanationEn: [
      "Hardening starts closing unneeded: Telnet, HTTP, unintended DHCP/SNMP, legacy small services; enabling needed securely SSH/HTTPS/SNMPv3. Every open service attack surface/patch burden; open-by-default is hardening enemy.",
      "Passwords: strong hashed enable secret, individual users secret not password, service password-encryption weak reversible only shoulder-surfing protection. Length, uniqueness, secrets manager, rotation on staff departure. Factory default on production device is scandal not mistake.",
      "AAA: authentication who you are, authorization what allowed, accounting what/when you did. Local simple small; central RADIUS commonly network/user access; TACACS+ device administration detailed command authorization/accounting. Who-changed-what log is accountability not spying.",
      "Least privilege: monitor read, engineer configure, full admin rare. Privilege 15 everyone abolishes roles magnifying error/compromise. Custom privilege commands/AAA authorization separate duties by actual work.",
    ],
    sections: [
      {
        title: { ar: "قائمة تحصين HQ-R1", en: "HQ-R1 hardening checklist" },
        paragraphs: {
          ar: [
            "نطبق: secret قوية ومستخدمون فرديون وSSH فقط وVTY مقيدة ومهلات ولافتة وخدمات غير لازمة مغلقة وSNMPv3 وسجلات مركزية وNTP ونسخ SCP. قائمة تعاد كل ربع وبعد تغيير كبير بمالك وتاريخ.",
            "تحقق بخدمات مفتوحة فعلًا لا نية تهيئة: show running-config وفحص منافذ من شبكة إدارة ومستخدم. ما يظهر للمهاجم هو حقيقة سطحك.",
          ],
          en: [
            "Apply strong secret, individual users, SSH only, restricted VTY, timeouts, banner, unneeded services off, SNMPv3, central logs, NTP, SCP backups. Checklist repeated quarterly/after major change owner/dated.",
            "Verify actually open services not config intent: show running-config and port scan from management/user networks. What attacker sees is surface truth.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# enable secret ****\nHQ-R1(config)# service password-encryption\nHQ-R1(config)# no ip http server\nHQ-R1(config)# no service tcp-small-servers\nHQ-R1(config)# no service udp-small-servers\nHQ-R1(config)# banner login # Authorized access only. Activity logged. #\nHQ-R1(config)# line console 0\nHQ-R1(config-line)# exec-timeout 5 0\nHQ-R1(config-line)# logging synchronous\nHQ-R1# show running-config | include ^(enable|username|snmp|logging|ntp)",
          expectedOutput:
            "عند الدخول: Authorized access only. Activity logged.\nHTTP والخدمات الصغيرة مغلقة، ومهلة وحدة التحكم 5 دقائق\nمراجعة الإعداد تُظهر enable وusername وlogging وntp",
          explanation: {
            ar: "تحصين أساسي بخدمات مغلقة ولافتة ومهلة ومراجعة.",
            en: "Basic hardening services off/banner/timeout/review.",
          },
        },
        table: {
          title: {
            ar: "قرار: محلي أم AAA مركزي؟",
            en: "Decision: local or central AAA?",
          },
          headers: {
            ar: ["حالة", "اختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["جهازان مختبر", "محلي فردي", "بساطة بلا خادم"],
              cellsEn: [
                "Two lab devices",
                "Individual local",
                "Simplicity no server",
              ],
            },
            {
              cellsAr: [
                "أجهزة كثيرة مهندسون",
                "TACACS+",
                "تفويض أوامر ومحاسبة",
              ],
              cellsEn: [
                "Many devices/engineers",
                "TACACS+",
                "Command authorization/accounting",
              ],
            },
            {
              cellsAr: [
                "وصول مستخدمين VPN/WLAN",
                "RADIUS",
                "مصادقة شبكة قياسية",
              ],
              cellsEn: [
                "User VPN/WLAN access",
                "RADIUS",
                "Standard network authentication",
              ],
            },
            {
              cellsAr: [
                "خادم AAA ساقط",
                "محلي احتياطي مقيد",
                "ملاذ طوارئ مضبوط",
              ],
              cellsEn: [
                "AAA server down",
                "Restricted local fallback",
                "Controlled emergency refuge",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احتياطي محلي مقيد",
            en: "Tip: restricted local fallback",
          },
          body: {
            ar: "AAA مركزي بلا ملاذ محلي يقفل إدارة عند سقوط خادم.",
            en: "Central AAA without local refuge locks management on server fall.",
          },
        },
      },
      {
        title: { ar: "AAA مركزي عمليًا", en: "Central AAA in practice" },
        paragraphs: {
          ar: [
            "جهاز يسأل TACACS+ مصادقة مهندس وتفويض أمر ومحاسبة جلسة، وخادم يسجل نجاحًا وفشلًا وأوامر. مغادرة مهندس تعطل حسابه مركزيًا مرة واحدة لا مطاردة أجهزة. مفتاح مشترك قوي وشبكة إدارة محمية بين جهاز وخادم.",
            "RADIUS لمستخدمي WLAN/VPN يصادق ويمنح VLAN/سياسة، وTACACS+ لإدارة أجهزة أوامرها. خلط دوريهما شائع امتحانًا وتشغيلًا.",
          ],
          en: [
            "Device asks TACACS+ engineer authentication, command authorization, session accounting; server logs success/failure/commands. Engineer departure disables account centrally once, no device hunt. Strong shared key and protected management network device-server.",
            "RADIUS WLAN/VPN users authenticates/grants VLAN/policy; TACACS+ device administration commands. Confusing roles common exam/operations.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# aaa new-model\nHQ-R1(config)# tacacs server AAA1\nHQ-R1(config-server-tacacs)# address ipv4 192.168.10.140\nHQ-R1(config-server-tacacs)# key ****\nHQ-R1(config)# aaa authentication login default group tacacs+ local\nHQ-R1(config)# aaa authorization exec default group tacacs+ local\nHQ-R1(config)# aaa accounting exec default start-stop group tacacs+",
          expectedOutput:
            "دخول الإدارة يُصادَق عبر TACACS+ على 192.168.10.140\nوعند تعذّره يرجع للمحلي (local)\nوكل جلسة تُحاسَب start-stop في سجل الخادم",
          explanation: {
            ar: "AAA TACACS+ بمحلي احتياطي مصادقة وتفويض ومحاسبة.",
            en: "TACACS+ AAA local fallback authentication/authorization/accounting.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ترتيب طرق مصادقة قرار",
            en: "Note: authentication method order is decision",
          },
          body: {
            ar: "tacacs+ ثم local يعني ملاذًا عند تعذر خادم لا عند كلمة خاطئة غالبًا.",
            en: "tacacs+ then local refuge server unreachable, not usually wrong password.",
          },
        },
      },
      {
        title: { ar: "مراجعة تحصين دورية", en: "Periodic hardening review" },
        paragraphs: {
          ar: [
            "ربع سنوي: حسابات مغادرين، خدمات مفتوحة، إصدارات IOS وثغرات، كلمات افتراضية، ACL إدارة، نسخ واستعادة، سجلات دخول فاشل، شهادات منتهية. قائمة بمالك وتاريخ ونتائج مغلقة لا تقرير ينسى.",
            "تغيير كبير يعيد مراجعة فورية: خدمة جديدة سطح جديد وسياسة ومراقبة ونسخ قبل إطلاق.",
          ],
          en: [
            "Quarterly: departed accounts, open services, IOS versions/vulnerabilities, default passwords, management ACLs, backup/restore, failed-login logs, expiring certificates. Checklist owner/date/closed findings not forgotten report.",
            "Major change immediate re-review: new service new surface/policy/monitoring/backup before launch.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Quarterly hardening review:\n[ ] Accounts/departures  [ ] Open services scan  [ ] IOS vulnerabilities\n[ ] Mgmt ACLs/SSH        [ ] Backup restore test [ ] Failed-login review",
          expectedOutput:
            "قائمة ربعية تُغلق بنودها: حسابات ومغادرون، مسح خدمات،\nثغرات IOS، ACL إدارة/SSH، اختبار استعادة، مراجعة دخول فاشل",
          explanation: {
            ar: "قائمة مراجعة تحصين ربعية قابلة إغلاق بنود.",
            en: "Quarterly hardening checklist closable items.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حساب مغادر نشط",
            en: "Warning: active departed account",
          },
          body: {
            ar: "باب شرعي سابق لشخص لم يعد مخولًا؛ تعطيل مركزي فوري مغادرة.",
            en: "Former legitimate door unauthorized person; immediate central disable on departure.",
          },
        },
      },
      {
        title: {
          ar: "تحصين جهاز بمراجعة آلية لقائمة فحص",
          en: "Hardening a device with automated checklist review",
        },
        paragraphs: {
          ar: [
            "تحصين جهاز قائمة منضبطة: أسرار قوية مجزأة لا كلمات مرور واضحة في التهيئة، إيقاف خدمات غير لازمة، SSH فقط للإدارة مقيدًا بشبكة إدارة، مستويات امتياز بحسب الدور، تسجيل مركزي، ووقت متزامن، ونسخة تهيئة مؤرشفة. في الكود مراجعة آلية بسيطة لقائمة؛ قيمة الأتمتة أن المراجعة الدورية لا تعتمد ذاكرة مهندس، فانحراف إعداد واحد يظهر فورًا. ما لا يُراجع دوريًا يتراخى حتمًا مع تغييرات الطوارئ المنسية.",
            "وAAA يفصل ثلاثة أسئلة: من أنت (مصادقة)، وماذا يحق لك (تخويل)، وماذا فعلت (محاسبة). مركزيته بخادم RADIUS أو TACACS+ تعني حسابًا واحدًا لكل الأجهزة وإلغاء فوريًا عند مغادرة موظف، وسجل أوامر للتدقيق. وخطط لسقوط الخادم المركزي: طريقة محلية احتياطية مقيدة حتى لا تُحبس خارج أجهزتك في عطل. وامتياز أقل: مهندس مراقبة يقرأ ولا يغيّر، ومهندس شبكة يغيّر بلا صلاحيات أمنية شاملة؛ فصل مهام يحمي من خطأ واختراق معًا.",
          ],
          en: [
            "Device hardening is a disciplined list: strong hashed secrets, not clear passwords in configuration; disabling unneeded services; SSH-only management restricted to a management network; privilege levels by role; central logging; synchronized time; and archived configuration copies. The code's simple automated checklist review: automation's value is periodic review not depending on an engineer's memory, so one configuration drift appears immediately. What is not reviewed periodically inevitably slackens with forgotten emergency changes.",
            "AAA separates three questions: who are you (authentication), what may you do (authorization), and what did you do (accounting). Centralizing with a RADIUS or TACACS+ server means one account for all devices, instant revocation when an employee leaves, and a command log for audit. Plan for the central server falling: a restricted local fallback method so you are not locked out of your devices during an outage. Least privilege: a monitoring engineer reads without changing, a network engineer changes without sweeping security rights; separation of duties protects against error and compromise together.",
          ],
        },
        code: {
          language: "python",
          snippet: "device = {\n    \"enable secret hashed\": True,\n    \"unused services disabled\": True,\n    \"ssh only + mgmt ACL\": True,\n    \"central AAA with local fallback\": True,\n    \"logging to central server\": True,\n    \"config archived\": False,\n}\nfailed = [k for k, v in device.items() if not v]\nprint(\"passed:\", sum(device.values()), \"of\", len(device))\nprint(\"fix first:\", failed)",
          explanation: {
            ar: "مراجعة قائمة آلية تعد الناجح وتسمي الفاشل صراحة، فلا يختبئ بند منسي كأرشفة التهيئة خلف انطباع عام جيد.",
            en: "Automated checklist review counts passes and names failures explicitly, so a forgotten item like config archiving does not hide behind a good general impression.",
          },
          expectedOutput: "passed: 5 of 6\nfix first: ['config archived']",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: امتياز 15 للجميع",
          en: "Mistake: privilege 15 everyone",
        },
        body: {
          ar: "خطأ واختراق بأقصى أثر دائمًا.",
          en: "Error/compromise maximum impact always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمات افتراضية مفتوحة",
          en: "Mistake: default services open",
        },
        body: {
          ar: "سطح هجوم بلا حاجة تشغيلية.",
          en: "Attack surface no operational need.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: AAA بلا ملاذ محلي",
          en: "Mistake: AAA no local refuge",
        },
        body: {
          ar: "سقوط خادم يقفل إدارة طوارئ.",
          en: "Server fall locks emergency management.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حصّن محوّلًا جديدًا",
          en: "Exercise: harden new switch",
        },
        prompt: {
          ar: "محوّل جديد افتراضيًا Telnet وHTTP وpublic وحساب مشترك. خطة تحصين مرتبة قبل إنتاج بأوامر/خطوات وتحقق.",
          en: "New switch default Telnet/HTTP/public/shared account. Ordered pre-production hardening plan commands/steps/verification.",
        },
        requirements: {
          ar: ["إغلاق خدمات وكلمات ومستخدمون فرديون.", "تحقق سطح مفتوح فعلي."],
          en: [
            "Close services, passwords, individual users.",
            "Verify actually open surface.",
          ],
        },
        hint: {
          ar: "SSH وSNMPv3 وسجلات ونسخ ومراجعة.",
          en: "SSH/SNMPv3/logs/backup/review.",
        },
        solution: {
          language: "text",
          code: "1 Change defaults, enable secret, individual users least privilege\n2 SSHv2 only VTY ACL, no Telnet/HTTP, delete public -> SNMPv3\n3 Banner/timeouts/NTP/central syslog/SCP backup\n4 Port-scan verify open services + test login/refusal + save",
          explanation: {
            ar: "تحصين قبل إنتاج بتحقق سطح فعلي.",
            en: "Pre-production hardening actual surface verification.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختر AAA", en: "Exercise: choose AAA" },
        prompt: {
          ar: "اختر RADIUS أو TACACS+ أو محلي: (1) WLAN موظفين 802.1X، (2) أوامر مهندسين أجهزة كثيرة محاسبة، (3) مختبر جهازين. علل.",
          en: "Choose RADIUS/TACACS+/local: (1) staff WLAN 802.1X, (2) engineer commands many devices accounting, (3) two-device lab. Justify.",
        },
        requirements: {
          ar: ["دور كل بروتوكول مذكور.", "ملاذ محلي عند مركزي."],
          en: ["Each protocol role stated.", "Local refuge with central."],
        },
        hint: {
          ar: "مستخدم شبكة RADIUS وإدارة جهاز TACACS+.",
          en: "Network user RADIUS device admin TACACS+.",
        },
        solution: {
          language: "text",
          code: "1 RADIUS user network auth/VLAN policy\n2 TACACS+ device command authorization/accounting + local fallback\n3 Individual local users simple lab",
          explanation: {
            ar: "اختيار بدور لا اسم مألوف.",
            en: "Choice by role not familiar name.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أغلق غير لازم وفعّل لازمًا آمنًا فقط.",
      "secret فردي قوي لا افتراضي ولا مشترك.",
      "AAA مصادقة وتفويض ومحاسبة مساءلة.",
      "RADIUS مستخدم شبكة وTACACS+ إدارة جهاز.",
      "مراجعة تحصين دورية بمالك وإغلاق بنود.",
    ],
    takeawaysEn: [
      "Close unneeded, enable needed securely only.",
      "Strong individual secret no default/shared.",
      "AAA authentication/authorization/accounting accountability.",
      "RADIUS network users TACACS+ device admin.",
      "Periodic hardening review owner/closed items.",
    ],
    glossary: [
      {
        term: "AAA",
        definition: {
          ar: "مصادقة وتفويض ومحاسبة مركزية.",
          en: "Central authentication authorization accounting.",
        },
      },
      {
        term: "RADIUS",
        definition: {
          ar: "AAA وصول مستخدمي شبكة قياسي.",
          en: "Standard network user access AAA.",
        },
      },
      {
        term: "TACACS+",
        definition: {
          ar: "AAA إدارة أجهزة أوامر ومحاسبة Cisco.",
          en: "Cisco device-admin command/accounting AAA.",
        },
      },
      {
        term: "Least Privilege",
        definition: {
          ar: "أقل امتياز لازم عمل فقط.",
          en: "Least privilege necessary work only.",
        },
      },
      {
        term: "Hardening",
        definition: {
          ar: "تحصين إغلاق سطح وتقوية إعدادات.",
          en: "Hardening closing surface strengthening settings.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA device hardening / AAA\nenable secret ****\nno ip http server\nbanner login # Authorized only. Logged. #\naaa new-model\nshow running-config",
    quiz: [
      {
        questionAr: "AAA مكوناتها:",
        questionEn: "AAA components:",
        optionsAr: [
          "عنونة وتوجيه ووصول",
          "تشفير وضغط ونسخ",
          "مصادقة وتفويض ومحاسبة",
          "VLAN وجذع وSTP",
        ],
        optionsEn: [
          "Addressing routing access",
          "Encryption compression backup",
          "Authentication authorization accounting",
          "VLAN trunk STP",
        ],
        answer: 2,
        explanationAr: "من أنت وماذا يسمح وماذا فعلت.",
        explanationEn: "Who, allowed what, did what.",
      },
      {
        questionAr: "إدارة أجهزة أوامر ومحاسبة تناسب:",
        questionEn: "Device command admin/accounting fits:",
        optionsAr: ["RADIUS غالبًا", "DHCP", "SNMPv2c", "TACACS+"],
        optionsEn: ["Usually RADIUS", "DHCP", "SNMPv2c", "TACACS+"],
        answer: 3,
        explanationAr: "TACACS+ تفويض أوامر مفصل.",
        explanationEn: "TACACS+ detailed command authorization.",
      },
      {
        questionAr: "service password-encryption حمايتها:",
        questionEn: "service password-encryption protection:",
        optionsAr: [
          "تشفير ضعيف قابل عكس نظر عابر فقط",
          "تجزئة قوية لا تعكس",
          "تشفير جلسة",
          "مصادقة مستخدم",
        ],
        optionsEn: [
          "Weak reversible shoulder-surfing only",
          "Strong irreversible hash",
          "Session encryption",
          "User authentication",
        ],
        answer: 0,
        explanationAr: "secret تجزئة قوية لا هذه.",
        explanationEn: "Secret strong hash not this.",
      },
      {
        questionAr: "امتياز 15 للجميع خطؤه:",
        questionEn: "Privilege 15 everyone error:",
        optionsAr: [
          "بطء جهاز",
          "خطأ واختراق أقصى أثر وإلغاء أدوار",
          "VLAN خاطئة",
          "NTP منحرف",
        ],
        optionsEn: [
          "Device slowness",
          "Max error/compromise impact roles abolished",
          "Wrong VLAN",
          "NTP skew",
        ],
        answer: 1,
        explanationAr: "أقل امتياز يحد ضررًا.",
        explanationEn: "Least privilege limits damage.",
      },
    ],
  },
  {
    slug: "acls-traffic-filtering",
    titleAr:
      "قوائم التحكم بالوصول (ACLs): قياسية وموسعة وأقنعة معكوسة وموضع تطبيق",
    titleEn:
      "Access control lists: standard, extended, wildcard masks, and placement",
    summaryAr:
      "سياسة حركة مكتوبة بترتيب: ACL قياسية مصدر فقط وموسعة مصدر ووجهة وبروتوكول ومنفذ، قناع معكوس وحساباته، رفض ضمني أخير، موضع قرب مصدر أو وجهة، وتهيئة سياسات أقسام وخوادم وإدارة وتشخيص قواعد لا تطابق.",
    summaryEn:
      "Written traffic policy in order: standard source-only and extended source/destination/protocol/port ACLs, wildcard calculations, final implicit deny, placement near source/destination, configuring department/server/management policies and diagnosing non-matching rules.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc1812",
    prerequisitesAr: ["دروس عنونة وVLAN وتوجيه وSSH سابقة."],
    prerequisitesEn: ["Previous addressing/VLAN/routing/SSH lessons."],
    objectivesAr: [
      "التمييز ACL قياسية وموسعة ومسماة ومرقمة.",
      "حساب قناع معكوس لشبكة ومضيف ونطاق.",
      "كتابة سياسة أقسام وخوادم وإدارة مرتبة.",
      "اختيار موضع تطبيق قرب مصدر/وجهة بوعي.",
      "تشخيص قاعدة لا تطابق ورفض ضمني.",
    ],
    objectivesEn: [
      "Distinguish standard/extended/named/numbered ACLs.",
      "Compute wildcard network/host/range.",
      "Write ordered department/server/management policy.",
      "Choose placement near source/destination deliberately.",
      "Diagnose non-matching rule/implicit deny.",
    ],
    explanationAr: [
      "ACL قائمة قواعد مرتبة تصفية حركة عند واجهة دخولًا أو خروجًا: أول قاعدة مطابقة تحسم سماحًا أو رفضًا ولا نظر لاحقًا، ونهاية رفض ضمني (Implicit Deny) لكل ما لم يسمح صراحة. ترتيب قواعد سياسة بحد ذاته؛ سماح واسع مبكر يلغي رفضًا دقيقًا لاحقًا.",
      "قياسية Standard تصفي بمصدر فقط نطاق 1-99 و1300-1999، وموسعة Extended مصدر ووجهة وبروتوكول ومنفذ نطاق 100-199 و2000-2699. مسماة Named أوضح توثيقًا وتحريرًا بإدخال قواعد مرقمة. حديثًا مسماة موسعة غالبًا اختيار مهندس.",
      "قناع معكوس Wildcard عكس قناع: /24 معكوس 0.0.0.255 و/26 معكوس 0.0.0.63 ومضيف وحيد 0.0.0.0 أو كلمة host وأي عنوان any. صفر يطابق بتًا وواحد يتجاهله؛ حسابه طرح قناع من 255.255.255.255.",
      "موضع: موسعة قرب مصدر لرفض مبكر بلا هدر عبور شبكة، وقياسية قرب وجهة لأنها مصدر فقط ورفضها مبكرًا قد يقطع وجهات مشروعة أخرى. ACL واحدة لكل واجهة واتجاه وبروتوكول؛ تطبيق خاطئ اتجاهًا سياسة صامتة لا تعمل.",
    ],
    explanationEn: [
      "ACL ordered rules filtering traffic interface inbound/outbound: first match decides permit/deny, no later look; end implicit deny all not explicitly permitted. Rule order itself policy; early broad permit nullifies later precise deny.",
      "Standard filters source only ranges 1-99/1300-1999; extended source/destination/protocol/port 100-199/2000-2699. Named clearer documentation/editing numbered entries. Modern engineer usually named extended.",
      "Wildcard inverts mask: /24 wildcard 0.0.0.255, /26 0.0.0.63, single host 0.0.0.0 or host keyword, any address any. Zero matches bit one ignores; compute mask subtracted from 255.255.255.255.",
      "Placement: extended near source early deny no network-crossing waste; standard near destination because source-only early deny may cut other legitimate destinations. One ACL per interface/direction/protocol; wrong direction silent non-working policy.",
    ],
    sections: [
      {
        title: {
          ar: "سياسة أقسام وخوادم وإدارة",
          en: "Department/server/management policy",
        },
        paragraphs: {
          ar: [
            "مبيعات تصل خادم تطبيق 192.168.10.130 منفذ 443 فقط، وضيوف إنترنت لا شبكات داخلية، وإدارة SSH من خادم إدارة فقط. قواعد مرتبة: سماح محدد، رفض داخلي، سماح إنترنت ضيوف، رفض ضمني. سجل رفض مهم بلا إغراق سجلات.",
            "اختبر سماحًا ورفضًا مقصودين وعدادات قواعد show access-lists؛ قاعدة صفر عداد بعد حركة متوقعة لا تطابق لسبب عنوان/منفذ/اتجاه.",
          ],
          en: [
            "Sales reaches app server 192.168.10.130 port 443 only, guests internet no internal networks, management SSH management server only. Ordered rules specific permit, internal deny, guest internet permit, implicit deny. Log important denies without log flood.",
            "Test intended permit/deny and rule counters show access-lists; zero-counter rule after expected traffic mismatches address/port/direction.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1(config)# ip access-list extended SALES-TO-SERVERS\nHQ-DSW1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.63 host 192.168.10.130 eq 443\nHQ-DSW1(config-ext-nacl)# deny ip 192.168.10.0 0.0.0.63 192.168.10.128 0.0.0.63 log\nHQ-DSW1(config-ext-nacl)# permit ip 192.168.10.0 0.0.0.63 any\nHQ-DSW1(config)# interface vlan10\nHQ-DSW1(config-if)# ip access-group SALES-TO-SERVERS in\nHQ-DSW1# show access-lists",
          expectedOutput:
            "Sales ← خادم 192.168.10.130 منفذ 443 مسموح\nSales ← بقية شبكة الخوادم مرفوض ومسجّل (log)\nSales ← أي وجهة أخرى مسموحة",
          explanation: {
            ar: "سياسة مبيعات خادم تطبيق فقط ورفض بقية خوادم وسماح عام مرتب.",
            en: "Sales app-server-only policy deny other servers general permit ordered.",
          },
        },
        table: {
          title: {
            ar: "قرار: قياسية أم موسعة وموضع؟",
            en: "Decision: standard/extended and placement?",
          },
          headers: {
            ar: ["حاجة", "نوع", "موضع"],
            en: ["Need", "Type", "Placement"],
          },
          rows: [
            {
              cellsAr: ["منع شبكة مصدر كاملة لوجهة", "قياسية", "قرب وجهة"],
              cellsEn: [
                "Block whole source network to destination",
                "Standard",
                "Near destination",
              ],
            },
            {
              cellsAr: ["سماح منفذ خادم محدد", "موسعة", "قرب مصدر"],
              cellsEn: [
                "Allow specific server port",
                "Extended",
                "Near source",
              ],
            },
            {
              cellsAr: ["ضيوف إنترنت لا داخلي", "موسعة", "SVI ضيوف دخولًا"],
              cellsEn: [
                "Guests internet no internal",
                "Extended",
                "Guest SVI inbound",
              ],
            },
            {
              cellsAr: [
                "مصادر SSH إدارة",
                "قياسية على VTY",
                "access-class خطوط",
              ],
              cellsEn: [
                "SSH management sources",
                "Standard on VTY",
                "Line access-class",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مسماة ومرتبة وعدادات مختبرة",
            en: "Tip: named ordered counters tested",
          },
          body: {
            ar: "اسم غرض وترتيب مقصود واختبار سماح ورفض وعداد.",
            en: "Purpose name deliberate order permit/deny/counter test.",
          },
        },
      },
      {
        title: { ar: "حساب معكوس ونطاقات", en: "Wildcard/range calculation" },
        paragraphs: {
          ar: [
            "شبكة 192.168.10.64/26 معكوس 0.0.0.63 يطابق .64-.127. مضيف host 192.168.10.130 معكوس صفر. نطاق غريب بمعكوس غير متصل بتات ممكن امتحانًا ونادر إنتاجًا لصعوبة قراءته؛ وضوح سياسة أمن.",
            "منافذ: eq يساوي وgt أكبر وlt أصغر وrange نطاق وneq لا يساوي. بروتوكول tcp/udp/icmp/ip؛ ip يعني كل IP لا TCP فقط خطأ شائع.",
          ],
          en: [
            "Network 192.168.10.64/26 wildcard 0.0.0.63 matches .64-.127. Host 192.168.10.130 zero wildcard. Discontiguous-bit wildcard ranges exam-possible production-rare unreadable; policy clarity security.",
            "Ports eq equal gt greater lt less range neq not equal. Protocol tcp/udp/icmp/ip; ip means all IP not TCP only common error.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "permit tcp 192.168.10.64 0.0.0.63 host 192.168.10.130 eq 443\npermit udp any host 192.168.10.140 eq 53\ndeny icmp any any echo log\npermit ip any any",
          expectedOutput:
            "مصدر 192.168.10.64/26 ← خادم 443 مسموح\nDNS ‏UDP/53 إلى 192.168.10.140 مسموح\nICMP echo مرفوض ومسجّل، ثم permit ip any any أخيرًا",
          explanation: {
            ar: "مصدر /26 وخادم ومنفذ وDNS وICMP وسماح عام أخير.",
            en: "/26 source server port DNS ICMP final general permit.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: permit ip any any يلغي رفضًا ضمنيًا",
            en: "Note: permit ip any any cancels implicit deny",
          },
          body: {
            ar: "لا تضعه عادة إلا سياسة سماح عام مقصودة موثقة.",
            en: "Never habitually add unless documented general-permit policy.",
          },
        },
      },
      {
        title: { ar: "تشخيص ACL", en: "ACL troubleshooting" },
        paragraphs: {
          ar: [
            "حركة مقطوعة: قاعدة رفض مبكرة واسعة؟ رفض ضمني لغياب سماح؟ اتجاه تطبيق معكوس؟ معكوس حساب خاطئ؟ منفذ/بروتوكول مختلف؟ عدادات قواعد واختبار مصدر/وجهة/منفذ محدد تضيق سببًا.",
            "حركة مسموحة خطأ: سماح واسع قبل رفض دقيق أو ACL على واجهة لا تعبرها حركة أو اتجاه خاطئ. أول مطابقة تحسم دائمًا.",
          ],
          en: [
            "Blocked traffic: early broad deny? Implicit deny missing permit? Reversed application direction? Wrong wildcard? Different port/protocol? Rule counters and specific source/destination/port tests narrow cause.",
            "Wrongly permitted traffic: broad permit before precise deny, ACL interface traffic never crosses, wrong direction. First match always decides.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1# show access-lists SALES-TO-SERVERS\nHQ-DSW1# show ip interface vlan10 | include access list",
          expectedOutput:
            "show access-lists ← عدّادات مطابقة لكل قاعدة تتحرك مع الحركة\nshow ip interface vlan10 ← Inbound access list is SALES-TO-SERVERS",
          explanation: {
            ar: "عدادات قواعد وتطبيق واجهة واتجاه فحصين.",
            en: "Rule counters interface/direction application two checks.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحرير ACL حية بلا خطة",
            en: "Warning: editing live ACL no plan",
          },
          body: {
            ar: "قاعدة لحظية قد تقطع إدارة/إنتاج؛ نافذة ونسخة وتراجع جاهز.",
            en: "Momentary rule can cut management/production; window/backup/rollback ready.",
          },
        },
      },
      {
        title: {
          ar: "قناع معكوس بيدك: نطاق شبكة في سطر واحد",
          en: "Wildcard mask by hand: a subnet range in one line",
        },
        paragraphs: {
          ar: [
            "القناع المعكوس (Wildcard) عكس قناع الشبكة: صفر يعني طابِق هذا البت، وواحد يعني تجاهله. شبكة ‎10.1.5.0/24‎ قناعها المعكوس ‎0.0.0.255‎ فيطابق أول ثلاث خانات ويتجاهل الأخيرة. في الكود حساب القناع من طول البادئة وفحص انتماء عناوين؛ لاحظ أن ‎10.1.6.7‎ خارج النطاق رغم قربه. وقناع معكوس غير متصل ك‎0.0.0.254‎ يطابق عناوين زوجية فقط، قوة خطرة إن لم تُقصد. احسب واختبر قبل التطبيق، فقائمة وصول خاطئة تقطع إدارة أو تفتح ما قصدت إغلاقه.",
            "وموضع القائمة قرار: موسعة قريبة من المصدر لترشيح مبكر يوفر عرض نطاق، وقياسية قريبة من الوجهة لأنها لا تميز خدمة. وترتيب الأسطر من الأخص للأعم، ورفض ضمني أخير يصيد ما نسيته، فاختبر بسيناريوهات: مسموح مقصود يمر، وممنوع مقصود يُرفض، وإدارة تبقى واصلة. وعدّادات مطابقة كل سطر تخبرك أي قاعدة تعمل وأيها ميتة؛ قاعدة بلا مطابقات منذ شهور إما زائدة أو سياستك غير مطبقة كما تظن.",
          ],
          en: [
            "A wildcard mask is the inverse of a subnet mask: zero means match this bit, one means ignore it. Network 10.1.5.0/24 has wildcard 0.0.0.255, matching the first three octets and ignoring the last. The code computes the mask from prefix length and tests address membership; notice 10.1.6.7 is outside despite closeness. A discontiguous wildcard like 0.0.0.254 matches only even addresses, a dangerous power if unintended. Compute and test before applying, because a wrong access list cuts management or opens what you meant to close.",
            "List placement is a decision: extended close to source for early filtering saving bandwidth, standard close to destination because it does not distinguish services. Line order from most specific to general, with a final implicit deny catching what you forgot, so test with scenarios: intended allowed passes, intended denied is refused, and management stays reachable. Match counters per line tell you which rule works and which is dead; a rule with no matches for months is either redundant or your policy is not applied as you think.",
          ],
        },
        code: {
          language: "python",
          snippet: "import ipaddress\n\nnet = ipaddress.ip_network(\"10.1.5.0/24\")\nwildcard = ipaddress.IPv4Address(int(net.hostmask))\nprint(\"network:\", net, \"wildcard:\", wildcard)\nfor ip in [\"10.1.5.7\", \"10.1.5.250\", \"10.1.6.7\"]:\n    print(ip, \"inside\" if ipaddress.ip_address(ip) in net else \"outside\")",
          explanation: {
            ar: "القناع المعكوس 0.0.0.255 يطابق شبكة /24 كاملة، وفحص الانتماء يميز داخل النطاق من خارجه القريب شكلًا.",
            en: "Wildcard 0.0.0.255 matches a whole /24 network, and membership testing distinguishes inside the range from the similarly-shaped outside.",
          },
          expectedOutput: "network: 10.1.5.0/24 wildcard: 0.0.0.255\n10.1.5.7 inside\n10.1.5.250 inside\n10.1.6.7 outside",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سماح واسع قبل رفض دقيق",
          en: "Mistake: broad permit before precise deny",
        },
        body: {
          ar: "أول مطابقة تحسم فيلغي لاحقًا.",
          en: "First match decides nullifying later.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان رفض ضمني",
          en: "Mistake: forgetting implicit deny",
        },
        body: {
          ar: "لا سماح صريح يعني قطعًا كاملًا.",
          en: "No explicit permit means complete block.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: قياسية قرب مصدر تقطع مشروعًا",
          en: "Mistake: standard near source cuts legitimate",
        },
        body: {
          ar: "مصدر فقط بلا وجهة تمييز.",
          en: "Source only no destination distinction.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: سياسة ضيوف", en: "Exercise: guest policy" },
        prompt: {
          ar: "ضيوف 192.168.70.0/24 إنترنت فقط لا شبكات خاصة 192.168.10.0/24 و10.40.0.0/24، DNS خادم .140 مسموح. ACL موسعة مرتبة موضع تطبيق.",
          en: "Guests 192.168.70.0/24 internet only no private 192.168.10.0/24 and 10.40.0.0/24, DNS server .140 allowed. Ordered extended ACL placement.",
        },
        requirements: {
          ar: ["DNS قبل رفض داخلي أو استثناء واضح.", "رفض ضمني/صريح أخير واعٍ."],
          en: [
            "DNS before internal deny/clear exception.",
            "Conscious final implicit/explicit deny.",
          ],
        },
        hint: {
          ar: "اسمح DNS ثم ارفض خاصًا ثم اسمح عامًا.",
          en: "Permit DNS deny private permit general.",
        },
        solution: {
          language: "text",
          code: "ip access-list extended GUEST-POLICY\n permit udp 192.168.70.0 0.0.0.255 host 192.168.10.140 eq 53\n deny ip 192.168.70.0 0.0.0.255 192.168.10.0 0.0.0.255 log\n deny ip 192.168.70.0 0.0.0.255 10.40.0.0 0.0.0.255 log\n permit ip 192.168.70.0 0.0.0.255 any\ninterface vlan70\n ip access-group GUEST-POLICY in",
          explanation: {
            ar: "ضيوف DNS وإنترنت لا داخلي مرتبًا.",
            en: "Guests DNS/internet no internal ordered.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب معكوس وشخّص",
          en: "Exercise: wildcard/diagnose",
        },
        prompt: {
          ar: "احسب معكوس 172.16.5.0/27 ونطاقه، وقاعدة permit tcp any any eq 443 قبل deny tcp host شرير any eq 443: هل يُرفض شرير؟ فسّر وأصلح ترتيبًا.",
          en: "Compute wildcard/range 172.16.5.0/27; rule permit tcp any any eq 443 before deny tcp evil-host any eq 443: is evil denied? Explain/fix order.",
        },
        requirements: {
          ar: ["معكوس ونطاق صحيحان.", "أول مطابقة مذكورة."],
          en: ["Correct wildcard/range.", "First match stated."],
        },
        hint: {
          ar: "/27 معكوس 0.0.0.31 كتلة 32.",
          en: "/27 wildcard 0.0.0.31 block 32.",
        },
        solution: {
          language: "text",
          code: "172.16.5.0/27 wildcard 0.0.0.31 matches .0-.31.\nEvil not denied: broad permit matches first. Fix deny evil first, then general permit.",
          explanation: {
            ar: "حساب وترتيب أول مطابقة حاسم.",
            en: "Calculation/first-match order decisive.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أول مطابقة تحسم ورفض ضمني أخير.",
      "قياسية مصدر وموسعة مصدر ووجهة ومنفذ.",
      "معكوس عكس قناع صفر مطابقة واحد تجاهل.",
      "موسعة قرب مصدر وقياسية قرب وجهة.",
      "عدادات واختبار سماح ورفض إثبات سياسة.",
    ],
    takeawaysEn: [
      "First match decides implicit deny last.",
      "Standard source extended source/destination/port.",
      "Wildcard inverse mask zero match one ignore.",
      "Extended near source standard near destination.",
      "Counters permit/deny tests prove policy.",
    ],
    glossary: [
      {
        term: "ACL",
        definition: {
          ar: "قائمة تحكم وصول قواعد تصفية مرتبة.",
          en: "Ordered filtering rule access list.",
        },
      },
      {
        term: "Wildcard Mask",
        definition: {
          ar: "قناع معكوس صفر مطابقة واحد تجاهل.",
          en: "Inverse mask zero match one ignore.",
        },
      },
      {
        term: "Implicit Deny",
        definition: {
          ar: "رفض ضمني نهاية ACL بلا سماح.",
          en: "Implicit deny ACL end no permit.",
        },
      },
      {
        term: "Extended ACL",
        definition: {
          ar: "موسعة مصدر ووجهة وبروتوكول ومنفذ.",
          en: "Extended source/destination/protocol/port.",
        },
      },
      {
        term: "First Match",
        definition: {
          ar: "أول قاعدة مطابقة تحسم قرارًا.",
          en: "First matching rule decides.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA ACL policy\nip access-list extended SALES-TO-SERVERS\n permit tcp 192.168.10.0 0.0.0.63 host 192.168.10.130 eq 443\n deny ip 192.168.10.0 0.0.0.63 192.168.10.128 0.0.0.63 log\nshow access-lists",
    quiz: [
      {
        questionAr: "قاعدة سماح واسعة قبل رفض دقيق ينتج:",
        questionEn: "Broad permit before precise deny yields:",
        optionsAr: [
          "رفض يفوز",
          "كلاهما يطبق",
          "رفض ضمني يفوز",
          "سماح يطابق أولًا فيلغي رفضًا",
        ],
        optionsEn: [
          "Deny wins",
          "Both apply",
          "Implicit deny wins",
          "Permit matches first nullifies deny",
        ],
        answer: 3,
        explanationAr: "أول مطابقة تحسم دائمًا.",
        explanationEn: "First match always decides.",
      },
      {
        questionAr: "معكوس /26 هو:",
        questionEn: "/26 wildcard:",
        optionsAr: ["0.0.0.63", "0.0.0.255", "0.0.0.192", "255.255.255.192"],
        optionsEn: ["0.0.0.63", "0.0.0.255", "0.0.0.192", "255.255.255.192"],
        answer: 0,
        explanationAr: "عكس 255.255.255.192.",
        explanationEn: "Inverse 255.255.255.192.",
      },
      {
        questionAr: "ACL موسعة موضعها الأفضل:",
        questionEn: "Extended ACL best placement:",
        optionsAr: [
          "قرب وجهة دائمًا",
          "قرب مصدر رفض مبكر",
          "وحدة تحكم",
          "بلا واجهة",
        ],
        optionsEn: [
          "Always near destination",
          "Near source early deny",
          "Console",
          "No interface",
        ],
        answer: 1,
        explanationAr: "تمييز وجهة يسمح رفضًا مبكرًا آمنًا.",
        explanationEn: "Destination distinction allows safe early deny.",
      },
      {
        questionAr: "لا قاعدة مطابقة في ACL يعني:",
        questionEn: "No ACL rule matches means:",
        optionsAr: ["سماح افتراضي", "توجيه بديل", "رفض ضمني", "NAT"],
        optionsEn: [
          "Default permit",
          "Alternate routing",
          "Implicit deny",
          "NAT",
        ],
        answer: 2,
        explanationAr: "نهاية ACL رفض ضمني.",
        explanationEn: "ACL end implicit deny.",
      },
    ],
  },
  {
    slug: "layer2-security-port-security",
    titleAr:
      "أمن الطبقة الثانية (Layer 2 Security): أمن منفذ (Port Security) وDHCP Snooping وDAI",
    titleEn:
      "Layer 2 security: port security, DHCP snooping, and dynamic ARP inspection",
    summaryAr:
      "هجمات داخل LAN وصدها عند منفذ: أمن منفذ بحد MAC وانتهاك، DHCP Snooping بمنافذ موثوقة وجدول ربط، فحص ARP ديناميكي DAI ضد تسميم، حماية BPDU وRoot، وتهيئة محوّلات وصول الشركة بلا قطع شرعي.",
    summaryEn:
      "LAN attacks stopped at port: port security MAC limit/violation, DHCP snooping trusted ports/binding table, dynamic ARP inspection anti-poisoning, BPDU/root guard, configuring company access switches without cutting legitimate users.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc826",
    prerequisitesAr: ["دروس VLAN وجذع وSTP وDHCP سابقة."],
    prerequisitesEn: ["Previous VLAN/trunk/STP/DHCP lessons."],
    objectivesAr: [
      "تهيئة أمن منفذ حد MAC ولاصق وانتهاك.",
      "شرح DHCP Snooping موثوق/غير موثوق وربط.",
      "شرح DAI واعتماده جدول Snooping.",
      "استعمال BPDU/Root Guard مواضع صحيحة.",
      "تشخيص منفذ err-disabled وانتهاكات.",
    ],
    objectivesEn: [
      "Configure port security MAC limit/sticky/violation.",
      "Explain DHCP snooping trusted/untrusted/binding.",
      "Explain DAI dependence snooping table.",
      "Use BPDU/root guard correct places.",
      "Diagnose err-disabled port/violations.",
    ],
    explanationAr: [
      "أمن منفذ Port Security يحد MACs مسموحة منفذ وصول: حد أقصى 2 حاسوب وهاتف مثلًا، وتعلم لاصق Sticky يحفظ أول MACs تهيئة، وانتهاك Violation إغلاق Shutdown err-disabled أو تقييد Restrict إسقاط وتسجيل أو حماية Protect إسقاط صامت. منفذ حائط بلا حد دعوة محوّل غريب وانتحال.",
      "DHCP Snooping يميز منافذ موثوقة Trusted نحو خادم/جذع شرعي تمر عروض DHCP، وغير موثوقة Untrusted أجهزة تطلب فقط وترفض عروض خادم غريب. يبني جدول ربط Binding MAC/IP/VLAN/منفذ من معاملات شرعية أساس حمايات لاحقة ومعدل طلبات حد إغراق.",
      "فحص ARP ديناميكي DAI يتحقق رسائل ARP على منافذ غير موثوقة مقابل جدول ربط Snooping: IP-MAC غير مطابق يسقط ويسجل، فيموت تسميم ARP تحويل حركة وسيط. بلا Snooping وربط مكتمل DAI قد يقطع شرعيًا ثابت العناوين يحتاج ARP ACL استثناءً.",
      "حماية BPDU تغلق منفذ طرفي وصلته STP محوّل غريب، وRoot Guard يمنع جذرًا غريبًا منفذًا لا يجب جذر خلفه. مواضع مختلفة: BPDU طرفي مستخدم وRoot نحو محوّلات وصول لا توزيع قلب.",
    ],
    explanationEn: [
      "Port security limits allowed MACs access port: maximum 2 PC/phone, sticky learning saves first MACs config, violation shutdown err-disabled, restrict drop/log, protect silent drop. Wall port unlimited invites rogue switch/spoofing.",
      "DHCP snooping trusted ports toward legitimate server/trunk pass DHCP offers; untrusted hosts request only, rogue server offers rejected. Builds binding MAC/IP/VLAN/port from legitimate transactions basis later protections and request-rate flood limit.",
      "Dynamic ARP Inspection validates ARP untrusted ports against snooping binding: mismatched IP-MAC dropped/logged, ARP poisoning man-in-middle dies. Without snooping/complete binding DAI may cut legitimate static hosts needing ARP ACL exception.",
      "BPDU guard shuts edge port receiving rogue switch STP; root guard prevents foreign root port where no root should lie beyond. Different places: BPDU user edge, root toward access switches not distribution core.",
    ],
    sections: [
      {
        title: {
          ar: "تصليب محوّل وصول شركة",
          en: "Hardening company access switch",
        },
        paragraphs: {
          ar: [
            "منافذ مستخدمين: وصول VLAN مقصودة وصوت وأمن منفذ حد 2 لاصق وانتهاك تقييد/إغلاق بسياسة وPortFast وBPDU Guard وDHCP Snooping غير موثوق حد معدل. جذوع توزيع موثوقة Snooping وDAI، وVLANs مستخدمين مفعلة Snooping/DAI.",
            "نشر تدريجي مراقب: فعّل تسجيلًا وعد انتهاكات قبل إغلاق قاسٍ شامل، ووثق استثناءات خوادم ثابتة وطابعات. أمن طبقة ثانية مفاجئ شامل قد يقطع مكتبًا كاملًا.",
          ],
          en: [
            "User ports intended access/voice VLAN, port security max2 sticky violation restrict/shutdown policy, PortFast/BPDU guard, DHCP snooping untrusted rate limit. Distribution trunks trusted snooping/DAI, user VLANs snooping/DAI enabled.",
            "Gradual monitored rollout: logging/count violations before blanket hard shutdown, document static server/printer exceptions. Sudden blanket L2 security can cut whole office.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1(config)# ip dhcp snooping\nHQ-ASW1(config)# ip dhcp snooping vlan 10,20,30,40,50\nHQ-ASW1(config)# ip arp inspection vlan 10,20,30,40,50\nHQ-ASW1(config)# interface gigabitEthernet0/24\nHQ-ASW1(config-if)# ip dhcp snooping trust\nHQ-ASW1(config-if)# ip arp inspection trust\nHQ-ASW1(config)# interface gigabitEthernet0/1\nHQ-ASW1(config-if)# switchport mode access\nHQ-ASW1(config-if)# switchport access vlan 10\nHQ-ASW1(config-if)# switchport voice vlan 50\nHQ-ASW1(config-if)# switchport port-security\nHQ-ASW1(config-if)# switchport port-security maximum 2\nHQ-ASW1(config-if)# switchport port-security mac-address sticky\nHQ-ASW1(config-if)# switchport port-security violation restrict\nHQ-ASW1(config-if)# ip dhcp snooping limit rate 15\nHQ-ASW1(config-if)# spanning-tree portfast\nHQ-ASW1(config-if)# spanning-tree bpduguard enable\nHQ-ASW1# show port-security\nHQ-ASW1# show ip dhcp snooping binding",
          expectedOutput:
            "show port-security ← Gi0/1 بحد أقصى عنوانين MAC لاصقين\nshow ip dhcp snooping binding ← ربط MAC/IP/منفذ/VLAN للعملاء\nخادم DHCP مارق على منفذ مستخدم ← تُسقَط عروضه",
          explanation: {
            ar: "منفذ مستخدم مصلّب وجذع موثوق وجدول ربط تحقق.",
            en: "Hardened user port trusted trunk binding verification.",
          },
        },
        table: {
          title: {
            ar: "حماية طبقة ثانية وهدفها",
            en: "L2 protection and target",
          },
          headers: {
            ar: ["حماية", "تهديد", "موضع"],
            en: ["Protection", "Threat", "Place"],
          },
          rows: [
            {
              cellsAr: [
                "Port Security",
                "محوّل غريب/انتحال MAC",
                "منفذ وصول مستخدم",
              ],
              cellsEn: [
                "Port security",
                "Rogue switch/MAC spoof",
                "User access port",
              ],
            },
            {
              cellsAr: [
                "DHCP Snooping",
                "خادم DHCP غريب",
                "غير موثوق مستخدم موثوق جذع",
              ],
              cellsEn: [
                "DHCP snooping",
                "Rogue DHCP server",
                "Untrusted user trusted trunk",
              ],
            },
            {
              cellsAr: ["DAI", "تسميم ARP وسيط", "VLAN مستخدمين"],
              cellsEn: ["DAI", "ARP poison man-in-middle", "User VLANs"],
            },
            {
              cellsAr: ["BPDU Guard", "محوّل غريب حلقة", "طرفي PortFast"],
              cellsEn: ["BPDU guard", "Rogue switch loop", "PortFast edge"],
            },
            {
              cellsAr: ["Root Guard", "جذر غريب", "نحو وصول لا قلب"],
              cellsEn: ["Root guard", "Foreign root", "Toward access not core"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: موثوق جذع فقط", en: "Tip: trusted trunk only" },
          body: {
            ar: "ثقة Snooping/DAI منافذ خادم وجذع شرعية لا مستخدم أبدًا.",
            en: "Snooping/DAI trust legitimate server/trunk ports never user.",
          },
        },
      },
      {
        title: { ar: "انتهاك وerr-disabled", en: "Violation and err-disabled" },
        paragraphs: {
          ar: [
            "منفذ err-disabled حماية أغلقته: أمن منفذ تجاوز MAC أو BPDU Guard أو تقلب رابط. show interfaces status وshow errdisable recovery وسبب سجل يحدد. إعادة فتح بلا إزالة سبب تعيد إغلاقًا وتخفي مهاجمًا.",
            "استعادة تلقائية مؤقتة لبعض أسباب بسياسة مدروسة، ويدوية بعد تحقيق انتهاكات أمنية. راحة تشغيل لا تلغي مساءلة سبب.",
          ],
          en: [
            "Err-disabled port protection shut it: port-security MAC excess, BPDU guard, link flap. show interfaces status, show errdisable recovery, log reason identify. Reopening without removing cause re-shuts and hides attacker.",
            "Timed auto-recovery some causes deliberate policy, manual after security violation investigation. Operational convenience never abolishes cause accountability.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1# show interfaces status err-disabled\nHQ-ASW1# show port-security interface gigabitEthernet0/1\nHQ-ASW1# show logging | include ERR_DISABLE",
          expectedOutput:
            "show interfaces status err-disabled ← المنفذ وسبب إغلاقه\nshow port-security interface Gi0/1 ← آخر عنوان منتهك وعدد الانتهاكات\nالسجل يظهر %ERR_DISABLE بسبب الحماية",
          explanation: {
            ar: "سبب إغلاق حماية قبل إعادة فتح.",
            en: "Protection shutdown cause before reopening.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة فتح أعمى انتهاك",
            en: "Warning: blind violation reopening",
          },
          body: {
            ar: "سبب باقٍ يعيد إغلاقًا أو يمرر مهاجمًا؛ حقق أولًا.",
            en: "Remaining cause re-shuts or passes attacker; investigate first.",
          },
        },
      },
      {
        title: { ar: "استثناءات ثابتة وDAI", en: "Static exceptions and DAI" },
        paragraphs: {
          ar: [
            "خوادم وطابعات ثابتة IP لا تظهر ربط DHCP فتسقط DAI ARPها شرعيًا. حلول: حجوزات DHCP تظهر ربطًا، أو ARP ACL استثناء موثق، أو منفذ موثوق ضيق مبرر. استثناء واسع يثقب حماية كلها.",
            "اختبر جهازًا ثابتًا بعد DAI قبل تعميم VLAN كاملة؛ أمن يقطع إنتاجًا بلا استثناء مخطط يفقد ثقة إدارة فيعطل كله.",
          ],
          en: [
            "Static IP servers/printers absent DHCP binding so DAI drops legitimate ARP. Solutions DHCP reservations appearing binding, documented ARP ACL exception, narrow justified trusted port. Broad exception holes whole protection.",
            "Test static device after DAI before full VLAN rollout; security cutting production unplanned exception loses management trust disabling all.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "! Prefer DHCP reservation for printer/server so binding exists\n! Or documented ARP ACL exception for static host\nshow ip dhcp snooping binding\nshow ip arp inspection statistics",
          expectedOutput:
            "جدول ربط Snooping يحوي الطابعة/الخادم المحجوز لهما\nإحصاءات DAI: حزم ARP مُمرَّرة ومُسقَطة بعدّادات واضحة",
          explanation: {
            ar: "ربط موجود أو استثناء موثق قبل DAI شامل.",
            en: "Existing binding/documented exception before blanket DAI.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: DAI يعتمد Snooping",
            en: "Note: DAI depends snooping",
          },
          body: {
            ar: "جدول ربط أساس تحقق ARP؛ فعّل وانتظر اكتمالًا.",
            en: "Binding table ARP validation basis; enable wait completion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منفذ مستخدم موثوق Snooping",
          en: "Mistake: user port snooping trusted",
        },
        body: {
          ar: "خادم غريب يمر عروضه بلا رفض.",
          en: "Rogue server offers pass unrejected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DAI بلا ربط/استثناء ثابت",
          en: "Mistake: DAI no binding/static exception",
        },
        body: { ar: "شرعي ثابت يقطع ARPه.", en: "Legitimate static ARP cut." },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: حد MAC واحد حاسوب وهاتف",
          en: "Mistake: MAC limit one PC+phone",
        },
        body: {
          ar: "هاتف ثانٍ MAC ينتهك فيغلق منفذًا.",
          en: "Phone second MAC violates shutting port.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منفذ مكتب مصلّب",
          en: "Exercise: hardened office port",
        },
        prompt: {
          ar: "منفذ حاسوب وهاتف VLAN10/50 حد MAC وانتهاك تقييد وSnooping حد معدل وPortFast/BPDU. اكتب تهيئة وتحققًا.",
          en: "PC+phone port VLAN10/50 MAC limit restrict violation snooping rate PortFast/BPDU. Write config/verification.",
        },
        requirements: {
          ar: ["حد 2 لاصق مذكور.", "غير موثوق افتراضيًا واعٍ."],
          en: ["Max2 sticky stated.", "Untrusted default aware."],
        },
        hint: {
          ar: "حاسوب وهاتف MACان لا واحد.",
          en: "PC+phone two MACs not one.",
        },
        solution: {
          language: "text",
          code: "interface gigabitEthernet0/5\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 50\n switchport port-security\n switchport port-security maximum 2\n switchport port-security mac-address sticky\n switchport port-security violation restrict\n ip dhcp snooping limit rate 15\n spanning-tree portfast\n spanning-tree bpduguard enable\nshow port-security interface gigabitEthernet0/5",
          explanation: {
            ar: "منفذ مكتب مصلّب بحد واقعي وتحقق.",
            en: "Hardened office port realistic limit verification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص DAI يقطع طابعة",
          en: "Exercise: DAI cuts printer",
        },
        prompt: {
          ar: "بعد DAI طابعة ثابتة IP لا تصل ومستخدمو DHCP سليمون وجدول ربط بلا طابعة. فسّر وحلان آمنان وتحقق.",
          en: "After DAI static-IP printer unreachable DHCP users fine binding lacks printer. Explain two safe fixes verify.",
        },
        requirements: {
          ar: ["اعتماد DAI ربط مذكور.", "استثناء ضيق لا إيقاف شامل."],
          en: [
            "DAI binding dependence stated.",
            "Narrow exception not blanket disable.",
          ],
        },
        hint: {
          ar: "حجز DHCP أو ARP ACL موثق.",
          en: "DHCP reservation/documented ARP ACL.",
        },
        solution: {
          language: "text",
          code: "Cause static printer absent snooping binding, DAI drops its ARP.\nFix DHCP reservation creating binding OR documented ARP ACL exception; verify binding/ARP stats and print test.",
          explanation: {
            ar: "استثناء ضيق يحفظ حماية بقية VLAN.",
            en: "Narrow exception preserves rest VLAN protection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمن منفذ حد MAC لاصق انتهاك سياسة.",
      "Snooping موثوق جذع غير موثوق مستخدم ربط أساس.",
      "DAI يتحقق ARP جدول ربط ضد تسميم.",
      "BPDU طرفي وRoot نحو وصول مواضع مختلفة.",
      "err-disabled سبب يحقق قبل إعادة فتح.",
    ],
    takeawaysEn: [
      "Port security MAC limit sticky violation policy.",
      "Snooping trusted trunk untrusted user binding basis.",
      "DAI validates ARP binding anti-poisoning.",
      "BPDU edge root toward access different places.",
      "Err-disabled cause investigated before reopen.",
    ],
    glossary: [
      {
        term: "Port Security",
        definition: {
          ar: "أمن منفذ حد MAC مسموح وصولًا.",
          en: "Port MAC limit access security.",
        },
      },
      {
        term: "DHCP Snooping",
        definition: {
          ar: "تصنت DHCP موثوق وربط ضد غريب.",
          en: "DHCP trust/binding anti-rogue.",
        },
      },
      {
        term: "DAI",
        definition: {
          ar: "فحص ARP ديناميكي جدول ربط.",
          en: "Dynamic ARP inspection binding table.",
        },
      },
      {
        term: "Sticky MAC",
        definition: {
          ar: "تعلم لاصق يحفظ MAC تهيئة.",
          en: "Sticky learning saves MAC config.",
        },
      },
      {
        term: "Err-Disabled",
        definition: {
          ar: "معطل خطأ حماية أغلقت منفذًا.",
          en: "Error-disabled protection shut port.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA Layer 2 security\nip dhcp snooping\nip dhcp snooping vlan 10,20,30,40,50\nip arp inspection vlan 10,20,30,40,50\nshow ip dhcp snooping binding",
    quiz: [
      {
        questionAr: "DHCP Snooping منفذ موثوق يكون نحو:",
        questionEn: "DHCP snooping trusted port toward:",
        optionsAr: ["خادم/جذع شرعي", "حاسوب مستخدم", "ضيف لاسلكي", "طابعة فقط"],
        optionsEn: [
          "Legitimate server/trunk",
          "User PC",
          "Guest wireless",
          "Printer only",
        ],
        answer: 0,
        explanationAr: "عروض شرعية تعبر موثوقًا فقط.",
        explanationEn: "Legitimate offers cross trusted only.",
      },
      {
        questionAr: "DAI يعتمد أساسًا على:",
        questionEn: "DAI depends mainly on:",
        optionsAr: [
          "جدول توجيه",
          "جدول ربط DHCP Snooping",
          "OSPF LSDB",
          "NAT جدول",
        ],
        optionsEn: [
          "Routing table",
          "DHCP snooping binding table",
          "OSPF LSDB",
          "NAT table",
        ],
        answer: 1,
        explanationAr: "تحقق IP-MAC من ربط.",
        explanationEn: "IP-MAC validation from binding.",
      },
      {
        questionAr: "منفذ حاسوب وهاتف حد MAC واقعي:",
        questionEn: "PC+phone port realistic MAC limit:",
        optionsAr: ["1", "100", "2", "بلا حد"],
        optionsEn: ["1", "100", "2", "Unlimited"],
        answer: 2,
        explanationAr: "MAC لكل جهاز على منفذ.",
        explanationEn: "MAC per device port.",
      },
      {
        questionAr: "err-disabled أمن منفذ إعادة فتح صحيحة:",
        questionEn: "Port-security err-disabled correct reopen:",
        optionsAr: [
          "فورًا أعمى",
          "حذف VLAN",
          "إيقاف STP",
          "تحقيق سبب وإزالته ثم فتح",
        ],
        optionsEn: [
          "Blind immediate",
          "Delete VLAN",
          "Disable STP",
          "Investigate/remove cause then open",
        ],
        answer: 3,
        explanationAr: "سبب باقٍ يعيد إغلاقًا/مهاجمًا.",
        explanationEn: "Remaining cause re-shuts/attacker.",
      },
    ],
  },
];
