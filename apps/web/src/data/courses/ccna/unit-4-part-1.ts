import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "nat-pat-translation",
    titleAr:
      "ترجمة عناوين الشبكة (NAT) وPAT: ثابت وديناميكي وحمل زائد (Overload) وجدول ترجمة",
    titleEn:
      "NAT and PAT: static, dynamic, overload, and the translation table",
    summaryAr:
      "كيف تخرج شبكة خاصة كاملة بعنوان عام واحد: داخل محلي وعالمي وخارج، NAT ثابت لخادم منشور، وديناميكي بمجموعة عناوين، وPAT بمنافذ لآلاف الجلسات، قراءة جدول الترجمة، ومخاطر كسر التطبيقات والأمن الوهمي.",
    summaryEn:
      "How a whole private network exits through one public address: inside local/global and outside, static NAT for a published server, dynamic pools, PAT with ports for thousands of sessions, reading the translation table, and application-breaking and false-security risks.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc3022",
    prerequisitesAr: ["دروس العنونة الخاصة والتوجيه والافتراضي السابقة."],
    prerequisitesEn: [
      "Previous private addressing, routing, and default lessons.",
    ],
    objectivesAr: [
      "التمييز بين داخل محلي/عالمي وخارج محلي/عالمي.",
      "تهيئة PAT بحمل زائد على واجهة الخروج.",
      "تهيئة NAT ثابت لخادم داخلي منشور.",
      "قراءة جدول ترجمة وتتبع جلسة ذهابًا وعودة.",
      "تقييم حدود NAT أمنيًا وتطبيقيًا.",
    ],
    objectivesEn: [
      "Distinguish inside local/global and outside local/global.",
      "Configure PAT overload on the exit interface.",
      "Configure static NAT for a published internal server.",
      "Read the translation table and trace a session both ways.",
      "Evaluate NAT security and application limits.",
    ],
    explanationAr: [
      "NAT يترجم عناوين خاصة لا تُوجَّه على الإنترنت إلى عناوين عامة عند حدود الشبكة. داخل محلي (Inside Local) عنوان الجهاز الخاص، وداخل عالمي (Inside Global) عنوانه العام بعد الترجمة، وخارج عالمي (Outside Global) عنوان الخادم البعيد الحقيقي. الاتجاه يحدد الترجمة والعودة تعكسها من الجدول.",
      "ثابت (Static) واحد لواحد دائم لخادم منشور يحتاج عنوانًا عامًا ثابتًا يصله الخارج. ديناميكي (Dynamic) مجموعة عناوين عامة تُستعار عند الحاجة. PAT أو حمل زائد (Overload) عنوان عام واحد لآلاف الجلسات بتمييز منفذ المصدر، وهو ما تفعله كل شبكة مكتبية تقريبًا.",
      "PAT عمليًا: ACL تحدد الشبكات الخاصة المسموح ترجمتها، وip nat inside source list ... interface ... overload يربطها بواجهة الخروج، وتعليم داخلية ip nat inside وخارجية ip nat outside. نسيان تعليم واجهة أشهر سبب NAT صامت لا يترجم.",
      "NAT ليس جدارًا ناريًا: يخفي عناوين عرضًا ولا يفحص ولا يقرر سياسة، واعتباره أمنًا وهم خطر. ويكسر تطبيقات تحمل عناوين داخل حمولتها أو تحتاج واردًا غير متوقع. IPv6 الأصيل يستغني عنه أصلًا.",
    ],
    explanationEn: [
      "NAT translates private addresses that never route on the internet into public ones at the edge. Inside local is the host's private address, inside global its public translated address, outside global the real remote server. Direction determines translation; return traffic reverses it from the table.",
      "Static one-to-one permanent for a published server needing fixed public reachability. Dynamic pool borrowed on demand. PAT/overload: one public address for thousands of sessions distinguished by source port—what nearly every office network does.",
      "PAT in practice: an ACL defines translatable private networks; ip nat inside source list ... interface ... overload binds the exit interface; mark inside/outside interfaces. Forgetting a marking is the classic silent non-translating NAT.",
      "NAT is not a firewall: incidental hiding, no inspection or policy; treating it as security is dangerous illusion. It breaks payload-address applications and unsolicited inbound needs. Native IPv6 dispenses with it.",
    ],
    sections: [
      {
        title: {
          ar: "PAT شركة كاملة بعنوان واحد",
          en: "Whole company PAT through one address",
        },
        paragraphs: {
          ar: [
            "أقسام 192.168.10.0/24 تخرج بعنوان واجهة المزوّد عبر PAT. جلسة 192.168.10.50:51024 لخادم ويب تصبح من العنوان العام بمنفذ مترجم، والرد يعود للجدول فيُعاد للخاص الصحيح.",
            "ACL الترجمة تشمل كل شبكات الداخل المقصودة فقط؛ منسية تخرج بلا ترجمة فتموت عند المزوّد، وزائدة تترجم ما لا يجب.",
          ],
          en: [
            "Departments 192.168.10.0/24 exit via provider interface PAT. Session 192.168.10.50:51024 to a web server becomes public-address sourced with translated port; replies map back via the table.",
            "Translation ACL covers exactly intended inside networks; forgotten ones exit untranslated and die at provider, extra ones translate wrongly.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# access-list 1 permit 192.168.10.0 0.0.0.255\nHQ-R1(config)# ip nat inside source list 1 interface gigabitEthernet0/2 overload\nHQ-R1(config)# interface gigabitEthernet0/0\nHQ-R1(config-if)# ip nat inside\nHQ-R1(config)# interface gigabitEthernet0/2\nHQ-R1(config-if)# ip nat outside\nHQ-R1# show ip nat translations\ntcp 203.0.113.2:51024 192.168.10.50:51024 198.51.100.80:443 198.51.100.80:443",
          expectedOutput:
            "tcp 203.0.113.2:51024  192.168.10.50:51024\n    198.51.100.80:443  198.51.100.80:443\n(جلسة HTTPS من الداخل بعنوان عام واحد ومنفذ مميز)",
          explanation: {
            ar: "PAT كامل وجدول ترجمة جلسة حية.",
            en: "Complete PAT and live session table.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي NAT لأي حاجة؟",
            en: "Decision: which NAT for which need?",
          },
          headers: {
            ar: ["الحاجة", "النوع", "لماذا"],
            en: ["Need", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["خادم ويب منشور", "ثابت Static", "عنوان عام دائم وارد"],
              cellsEn: [
                "Published web server",
                "Static",
                "Permanent inbound public address",
              ],
            },
            {
              cellsAr: [
                "مكتب كامل يتصفح",
                "PAT Overload",
                "عنوان واحد آلاف جلسات",
              ],
              cellsEn: [
                "Whole office browsing",
                "PAT overload",
                "One address, thousands of sessions",
              ],
            },
            {
              cellsAr: [
                "أجهزة قليلة وعناوين متوفرة",
                "ديناميكي Pool",
                "واحد لواحد عند حاجة",
              ],
              cellsEn: [
                "Few hosts, addresses available",
                "Dynamic pool",
                "One-to-one on demand",
              ],
            },
            {
              cellsAr: ["IPv6 أصيل", "بلا NAT", "عالمي طرف لطرف"],
              cellsEn: ["Native IPv6", "No NAT", "Global end to end"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علّم الواجهتين دائمًا",
            en: "Tip: always mark both interfaces",
          },
          body: {
            ar: "inside وoutside لا ينساهما من ذاق NAT الصامت.",
            en: "Inside/outside never forgotten after tasting silent NAT.",
          },
        },
      },
      {
        title: {
          ar: "خادم منشور بـNAT ثابت",
          en: "Published server with static NAT",
        },
        paragraphs: {
          ar: [
            "خادم 192.168.10.130 يُنشر 203.0.113.10 بترجمة ثابتة مع ACL جدار يسمح 443 فقط. ترجمة بلا جدار تعرّض كل منافذ الخادم؛ نشر آمن ترجمة وسياسة معًا.",
            "إعادة توجيه منفذ (Port Forwarding) PAT ثابت لمنفذ: عام 8443 إلى داخلي 443 عند عنوان عام واحد وخادم خلفه.",
          ],
          en: [
            "Server 192.168.10.130 publishes as 203.0.113.10 statically with firewall ACL allowing only 443. Translation without firewall exposes all ports; safe publishing is translation plus policy.",
            "Port forwarding is static PAT per port: public 8443 to internal 443 with one public address and server behind it.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# ip nat inside source static 192.168.10.130 203.0.113.10\n! Firewall inbound: permit tcp any host 203.0.113.10 eq 443, deny rest\nHQ-R1# show ip nat translations | include 203.0.113.10",
          expectedOutput:
            "--- 203.0.113.10  192.168.10.130  ---  ---\nمن الخارج: https://203.0.113.10 يصل للخادم، وبقية المنافذ محظورة",
          explanation: {
            ar: "نشر ثابت مقترن بسياسة منفذ واحد.",
            en: "Static publishing paired with single-port policy.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: NAT ثابت بلا جدار تعرية",
            en: "Warning: static NAT without firewall is exposure",
          },
          body: {
            ar: "كل منافذ الخادم قابلة للوصول؛ قيّد بـACL دائمًا.",
            en: "All server ports reachable; always ACL-restrict.",
          },
        },
      },
      {
        title: { ar: "تشخيص NAT", en: "NAT troubleshooting" },
        paragraphs: {
          ar: [
            "منهج: واجهتان معلمتان؟ ACL تشمل شبكة الجهاز؟ جدول يمتلئ عند خروج؟ افتراضي نحو مزوّد صحيح؟ جدول فارغ مع محاولات ترجمة لا تحدث، وممتلئ بلا رد عودة أو مزوّد أو جدار.",
            "show ip nat statistics واجهات وترجمات نشطة وضربات ACL، وclear ip nat translation يمسح عالقة بعد تغيير بحذر إنتاجي.",
          ],
          en: [
            "Method: interfaces marked? ACL includes host network? Table filling on attempts? Provider default correct? Empty table means no translation; full without replies means return/provider/firewall.",
            "show ip nat statistics shows interfaces, active translations, ACL hits; clear flushes stuck sessions after change, with production care.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip nat statistics\nHQ-R1# show ip nat translations\nHQ-R1# show access-lists 1",
          expectedOutput:
            "show ip nat statistics ← ترجمات نشطة وعدادات hits/misses\nshow ip nat translations ← جلسات حية بعناوين داخلية/خارجية\nshow access-lists 1 ← سطر permit بعدّاد مطابقات متزايد",
          explanation: {
            ar: "إحصاءات وجدول وقائمة بترتيب تشخيص.",
            en: "Statistics, table, ACL in diagnosis order.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NAT ليس أمنًا",
            en: "Note: NAT is not security",
          },
          body: {
            ar: "إخفاء عرضي لا يغني جدارًا وسياسة وفحصًا.",
            en: "Incidental hiding never replaces firewall/policy/inspection.",
          },
        },
      },
      {
        title: {
          ar: "PAT بالأرقام: كم جلسة يحمل عنوان عام واحد؟",
          en: "PAT by numbers: how many sessions can one public address carry?",
        },
        paragraphs: {
          ar: [
            "PAT يميّز الجلسات برقم المنفذ، والمنافذ المتاحة نظريًا نحو 64512 منفذًا لكل عنوان عام لكل بروتوكول ووجهة. شركة بخمسمئة موظف لكل منهم عشرون جلسة متزامنة تحتاج عشرة آلاف منفذ، فيكفي عنوان واحد نظريًا، لكن تطبيقات كثيرة تفتح جلسات أكثر ومهلات إغلاق تحجز المنافذ، فتراقب جدول الترجمة وتضيف عناوين لمجموعة PAT قبل النفاد. في الكود حساب بسيط يربط الموظفين والجلسات بالمنافذ المطلوبة ونسبة الاستخدام.",
            "وتشخيص NAT بترتيب: هل تصل الحزمة للموجه؟ هل تطابق قائمة السماح الداخلية؟ هل يوجد عنوان أو منفذ متاح في المجموعة؟ وهل يعود الرد بمسار صحيح؟ أوامر show ip nat translations وstatistics تجيب عن الجدول والنفاد، وdebug بحذر في مختبر فقط لأنه يثقل المعالج إنتاجيًا. وخادم منشور بـNAT ثابت يثبّت عنوانه الداخلي والعام، مع قائمة وصول تفتح منفذ الخدمة فقط؛ ترجمة بلا ترشيح تعرّض الخادم كله للإنترنت.",
          ],
          en: [
            "PAT distinguishes sessions by port number, with theoretically about 64,512 ports per public address per protocol and destination. A company of five hundred employees each with twenty concurrent sessions needs ten thousand ports, so one address suffices theoretically, but many applications open more sessions and close timeouts hold ports, so you monitor the translation table and add addresses to the PAT pool before exhaustion. The code's simple calculation links employees and sessions to required ports and utilization ratio.",
            "NAT diagnosis in order: does the packet reach the router? Does it match the inside allow list? Is an address or port available in the pool? Does the reply return by a correct path? The show ip nat translations and statistics commands answer about table and exhaustion, and debug is used carefully in a lab only because it burdens the CPU in production. A server published with static NAT pins its inside and public addresses, with an access list opening only the service port; translation without filtering exposes the whole server to the internet.",
          ],
        },
        code: {
          language: "python",
          snippet: "employees, sessions_each = 500, 20\nneeded = employees * sessions_each\nports_available = 65536 - 1024  # unprivileged ports\nprint(\"sessions needed:\", needed)\nprint(\"ports per public IP:\", ports_available)\nprint(\"utilization:\", f\"{needed/ports_available:.0%}\")\nprint(\"public IPs recommended (50% headroom):\",\n      -(-needed // (ports_available // 2)))",
          explanation: {
            ar: "عشرة آلاف جلسة تستهلك سدس منافذ عنوان واحد تقريبًا، والتخطيط بهامش نصف السعة يوصي بعنوان واحد مع مراقبة نمو الجلسات.",
            en: "Ten thousand sessions consume about a sixth of one address's ports, and planning with half-capacity headroom recommends one address while monitoring session growth.",
          },
          expectedOutput: "sessions needed: 10000\nports per public IP: 64512\nutilization: 16%\npublic IPs recommended (50% headroom): 1",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تعليم واجهة",
          en: "Mistake: forgetting interface marking",
        },
        body: {
          ar: "NAT مهيأ وصامت بلا inside/outside.",
          en: "Configured silent NAT without inside/outside.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار NAT جدارًا",
          en: "Mistake: treating NAT as firewall",
        },
        body: {
          ar: "لا فحص ولا سياسة؛ أمن وهمي.",
          en: "No inspection/policy; illusory security.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ACL ترجمة ناقصة",
          en: "Mistake: incomplete translation ACL",
        },
        body: {
          ar: "قسم يخرج بلا ترجمة ويموت عند مزوّد.",
          en: "Department exits untranslated, dies at provider.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: PAT فرع", en: "Exercise: branch PAT" },
        prompt: {
          ar: "فرع 10.40.0.0/24 يخرج بواجهة Gi0/2 العامة. اكتب ACL وPAT وتعليمًا وتحققًا بجدول.",
          en: "Branch 10.40.0.0/24 exits via public Gi0/2. Write ACL, PAT, markings, table verification.",
        },
        requirements: {
          ar: ["معكوس صحيح وoverload صريح.", "تعليم واجهتين."],
          en: [
            "Correct wildcard, explicit overload.",
            "Both interfaces marked.",
          ],
        },
        hint: { ar: "معكوس /24 هو 0.0.0.255.", en: "/24 wildcard 0.0.0.255." },
        solution: {
          language: "text",
          code: "access-list 1 permit 10.40.0.0 0.0.0.255\nip nat inside source list 1 interface gigabitEthernet0/2 overload\ninterface gigabitEthernet0/0\n ip nat inside\ninterface gigabitEthernet0/2\n ip nat outside\nshow ip nat translations",
          explanation: {
            ar: "PAT فرع كامل بتعليم وتحقق.",
            en: "Complete branch PAT with markings/verification.",
          },
        },
      },
      {
        title: { ar: "تمرين: تتبع جلسة", en: "Exercise: trace a session" },
        prompt: {
          ar: "حاسوب 192.168.10.50:51024 يطلب 198.51.100.80:443 عبر PAT عام 203.0.113.2. اكتب رباعية جدول ذهابًا وعودة بمصطلحات داخل/خارج.",
          en: "PC 192.168.10.50:51024 requests 198.51.100.80:443 via PAT public 203.0.113.2. Write table quadruple forward/return with inside/outside terms.",
        },
        requirements: {
          ar: ["داخل محلي وعالمي مميزان.", "عودة معكوسة من جدول."],
          en: [
            "Inside local/global distinguished.",
            "Return reversed from table.",
          ],
        },
        hint: {
          ar: "منفذ يميز جلسة PAT.",
          en: "Port distinguishes PAT session.",
        },
        solution: {
          language: "text",
          code: "Inside local 192.168.10.50:51024 -> Inside global 203.0.113.2:51024\nOutside global 198.51.100.80:443\nReply reverse-mapped to 192.168.10.50:51024",
          explanation: {
            ar: "ترجمة ذهاب وعودة من جدول واحد.",
            en: "Forward/return translation from one table.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PAT عنوان عام واحد آلاف جلسات بالمنافذ.",
      "ثابت لخادم منشور مع جدار دائمًا.",
      "تعليم inside/outside شرط ترجمة.",
      "ACL ترجمة داخل مقصود فقط.",
      "NAT ليس جدارًا ولا أمنًا.",
    ],
    takeawaysEn: [
      "PAT one public address, thousands of sessions by port.",
      "Static published server always with firewall.",
      "Inside/outside marking conditions translation.",
      "Translation ACL exactly intended inside.",
      "NAT neither firewall nor security.",
    ],
    glossary: [
      {
        term: "NAT",
        definition: {
          ar: "ترجمة عناوين شبكة عند حدود.",
          en: "Network address translation at edge.",
        },
      },
      {
        term: "PAT",
        definition: {
          ar: "ترجمة بمنافذ لعنوان عام مشترك.",
          en: "Port translation sharing one public address.",
        },
      },
      {
        term: "Inside Local",
        definition: {
          ar: "عنوان خاص قبل ترجمة.",
          en: "Private address before translation.",
        },
      },
      {
        term: "Inside Global",
        definition: {
          ar: "عنوان عام بعد ترجمة داخل.",
          en: "Public address after inside translation.",
        },
      },
      {
        term: "Overload",
        definition: {
          ar: "جلسات كثيرة بعنوان واحد.",
          en: "Many sessions through one address.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA PAT overload\naccess-list 1 permit 192.168.10.0 0.0.0.255\nip nat inside source list 1 interface gigabitEthernet0/2 overload\nshow ip nat translations",
    quiz: [
      {
        questionAr: "مكتب كامل بعنوان عام واحد يحتاج:",
        questionEn: "Whole office through one public address needs:",
        optionsAr: [
          "PAT بحمل زائد",
          "NAT ثابت لكل جهاز",
          "بلا NAT",
          "IPv6 فقط",
        ],
        optionsEn: ["PAT overload", "Static per host", "No NAT", "IPv6 only"],
        answer: 0,
        explanationAr: "منافذ تميز آلاف جلسات بعنوان واحد.",
        explanationEn:
          "Ports distinguish thousands of sessions on one address.",
      },
      {
        questionAr: "NAT مهيأ وجدول فارغ رغم محاولات. أول فحص؟",
        questionEn:
          "NAT configured, empty table despite attempts. First check?",
        optionsAr: [
          "لون كابل",
          "تعليم inside/outside وACL",
          "اسم مضيف",
          "VLAN صوتية",
        ],
        optionsEn: [
          "Cable color",
          "Inside/outside markings and ACL",
          "Hostname",
          "Voice VLAN",
        ],
        answer: 1,
        explanationAr: "تعليم أو ACL ناقص يصمت ترجمة.",
        explanationEn: "Missing marking/ACL silences translation.",
      },
      {
        questionAr: "خادم منشور دائم يحتاج:",
        questionEn: "Permanent published server needs:",
        optionsAr: [
          "PAT فقط",
          "ديناميكي عشوائي",
          "NAT ثابت مع ACL جدار",
          "بلا ترجمة",
        ],
        optionsEn: [
          "PAT only",
          "Random dynamic",
          "Static NAT with firewall ACL",
          "No translation",
        ],
        answer: 2,
        explanationAr: "ثبات وصول وسياسة منافذ معًا.",
        explanationEn: "Stable reachability plus port policy.",
      },
      {
        questionAr: "NAT أمنيًا:",
        questionEn: "NAT security-wise:",
        optionsAr: ["جدار كامل", "تشفير", "مصادقة", "إخفاء عرضي لا يغني جدارًا"],
        optionsEn: [
          "Full firewall",
          "Encryption",
          "Authentication",
          "Incidental hiding, never replaces firewall",
        ],
        answer: 3,
        explanationAr: "لا فحص ولا سياسة في NAT.",
        explanationEn: "No inspection/policy in NAT.",
      },
    ],
  },
  {
    slug: "dhcp-dns-ntp-services",
    titleAr:
      "خدمات DHCP وDNS وNTP: عنونة تلقائية وترحيل (Relay) وأسماء ووقت متزامن",
    titleEn:
      "DHCP, DNS, and NTP services: automatic addressing, relay, names, and synchronized time",
    summaryAr:
      "ثلاث خدمات لا تعمل شبكة بدونها: DHCP برقصة DORA وخيارات وحجوزات وترحيل عبر موجّه، DNS بسجلات وحل أسماء، NTP بمزامنة وقت وساعات سجلات وشهادات، وتهيئتها على موجّه الشركة وتشخيص أعطالها المترابطة.",
    summaryEn:
      "Three services no network runs without: DHCP DORA, options, reservations, router relay; DNS records and resolution; NTP synchronization for logs/certificates; configuring on the company router and diagnosing interlinked faults.",
    duration: "70 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc2131",
    prerequisitesAr: ["دروس عنونة وVLAN وSVI سابقة."],
    prerequisitesEn: ["Previous addressing, VLAN, SVI lessons."],
    objectivesAr: [
      "شرح DORA وخيارات DHCP وحجوزاته.",
      "تهيئة خادم DHCP على موجّه وترحيل لمركزي.",
      "شرح DNS وسجلات A وAAAA وCNAME وMX وPTR.",
      "تهيئة NTP عميلًا وخادمًا وطبقات Stratum.",
      "تشخيص APIPA وفشل أسماء وانحراف وقت.",
    ],
    objectivesEn: [
      "Explain DORA, DHCP options, reservations.",
      "Configure router DHCP and central relay.",
      "Explain DNS A/AAAA/CNAME/MX/PTR records.",
      "Configure NTP client/server and stratum.",
      "Diagnose APIPA, name failure, time drift.",
    ],
    explanationAr: [
      "DHCP يعيّن عنوانًا وقناعًا وبوابة وDNS وإيجارًا برقصة DORA: اكتشاف Discover ببث، عرض Offer، طلب Request، إقرار ACK. حجوزات تثبّت عنوانًا بـMAC لطابعة وخادم، واستثناءات تحجز بوابات وخوادم من مجموعة. إيجار منتهٍ بلا تجديد عنوان يضيع منتصف عمل.",
      "بث DHCP لا يعبر موجّهًا: خادم في كل VLAN أو ترحيل Relay بـip helper-address على SVI يحوّل بثًا لطلب موجه لخادم مركزي مع GIADDR يعرف به شبكة طالب فيعطي مجموعتها الصحيحة. مركزي واحد يدير أقسامًا بلا خوادم مبعثرة.",
      "DNS يترجم أسماء لعناوين: A لIPv4 وAAAA لIPv6 وCNAME مستعار وMX بريد وPTR عكسي وTXT تحقق. محلل Resolver يصعد هرم جذر لنطاق لسلطة ويخزن TTL. فشل DNS يبدو إنترنت مقطوعًا وعناوين تعمل؛ بصمته ping بعنوان ينجح وباسم يفشل.",
      "NTP يزامن ساعات بطبقات Stratum: صفر مرجع ذري/قمري وواحد متصل به وكل قفزة طبقة. وقت منحرف يكسر شهادات TLS وسجلات تحقيق وKerberos وجدولة نسخ. موجّه يزامن من إنترنت ويخدم داخليًا مرجعًا متسقًا.",
    ],
    explanationEn: [
      "DHCP assigns address, mask, gateway, DNS, lease via DORA: Discover broadcast, Offer, Request, ACK. Reservations pin addresses by MAC for printers/servers; exclusions reserve gateways/servers from pool. Unrenewed expired lease loses address mid-work.",
      "DHCP broadcast never crosses a router: server per VLAN or relay via ip helper-address on SVI converting broadcast to central unicast, GIADDR identifying requester subnet for correct pool. One central server manages departments without scatter.",
      "DNS translates names: A IPv4, AAAA IPv6, CNAME alias, MX mail, PTR reverse, TXT verification. Resolver climbs root-TLD-authority caching by TTL. DNS failure looks like internet down while addresses work; fingerprint ping-by-address success, name failure.",
      "NTP synchronizes clocks in stratum layers: zero atomic/satellite, one attached, each hop a layer. Skew breaks TLS certificates, forensic logs, Kerberos, backup schedules. Router syncs from internet, serves internally consistently.",
    ],
    sections: [
      {
        title: {
          ar: "DHCP أقسام وترحيل مركزي",
          en: "Department DHCP and central relay",
        },
        paragraphs: {
          ar: [
            "نموذجان: خادم HQ-R1 لمبيعات ببوابة وDNS واستثناء ثابت، وترحيل SVI هندسة لمركزي 192.168.10.140. نموذج واحد موثق لكل شبكة لا خليط يتنافس عروضًا.",
            "خادم DHCP غريب Rogue يوزع بوابة وDNS خبيثة؛ DHCP Snooping في أمن يثق بمنافذ شرعي فقط.",
          ],
          en: [
            "Two models: HQ-R1 server for Sales with gateway/DNS/exclusions; Engineering SVI relay to central 192.168.10.140. One documented model per network, no competing mix.",
            "Rogue DHCP hands malicious gateway/DNS; DHCP Snooping in security trusts legitimate ports only.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10\nHQ-R1(config)# ip dhcp pool SALES\nHQ-R1(dhcp-config)# network 192.168.10.0 255.255.255.192\nHQ-R1(dhcp-config)# default-router 192.168.10.1\nHQ-R1(dhcp-config)# dns-server 192.168.10.140\nHQ-R1(dhcp-config)# lease 7\nHQ-R1(config)# interface vlan20\nHQ-R1(config-if)# ip helper-address 192.168.10.140\nHQ-R1# show ip dhcp binding",
          expectedOutput:
            "show ip dhcp binding ←\n192.168.10.11  <MAC العميل>  <انتهاء بعد 7 أيام>  Automatic\nالعميل يستلم بوابة 192.168.10.1 وDNS ‏192.168.10.140",
          explanation: {
            ar: "مجموعة ببوابة وDNS واستثناء وترحيل قسم لمركزي.",
            en: "Pool gateway/DNS/exclusions; department relayed centrally.",
          },
        },
        table: {
          title: { ar: "خيارات DHCP أساسية", en: "Core DHCP options" },
          headers: {
            ar: ["خيار", "قيمة", "أثر"],
            en: ["Option", "Value", "Effect"],
          },
          rows: [
            {
              cellsAr: ["بوابة", "SVI قسم", "خروج شبكة"],
              cellsEn: ["Gateway", "Department SVI", "Network exit"],
            },
            {
              cellsAr: ["DNS", "محلل موثوق", "حل أسماء"],
              cellsEn: ["DNS", "Trusted resolver", "Name resolution"],
            },
            {
              cellsAr: ["إيجار", "أيام ببيئة", "تجديد قبل انتهاء"],
              cellsEn: ["Lease", "Days by environment", "Renew before expiry"],
            },
            {
              cellsAr: ["نطاق بحث", "sanad.local", "أسماء قصيرة تكمل"],
              cellsEn: ["Search domain", "sanad.local", "Short names complete"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استثنِ ثابت قبل مجموعة",
            en: "Tip: exclude statics before pool",
          },
          body: {
            ar: "بوابات وخوادم وطابعات خارج توزيع تلقائي دائمًا.",
            en: "Gateways/servers/printers always outside automatic distribution.",
          },
        },
      },
      {
        title: { ar: "DNS وNTP شركة", en: "Company DNS and NTP" },
        paragraphs: {
          ar: [
            "أجهزة بنطاق وخادم DNS داخلي وخارجي احتياطي، وNTP مصادر موثوقة مقرًا وخادم داخلي أقسامًا وفرعًا. تحقق show clock وshow ntp status وping باسم.",
            "سجلات بلا وقت متزامن لا تُربط بين أجهزة تحقيقًا؛ NTP بنية أمنية لا رفاهية ساعة.",
          ],
          en: [
            "Devices with domain, internal plus backup external DNS; NTP trusted sources at HQ, internal server for departments/branch. Verify show clock, show ntp status, ping by name.",
            "Unsynchronized logs cannot correlate in investigations; NTP is security infrastructure, not clock luxury.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# ip domain name sanad.local\nHQ-R1(config)# ip name-server 192.168.10.140 8.8.8.8\nHQ-R1(config)# ntp server pool.ntp.org prefer\nHQ-R1(config)# clock timezone EET 2\nHQ-R1# show ntp status\nHQ-R1# show clock",
          expectedOutput:
            "show ntp status ← Clock is synchronized\nshow clock ← الوقت المحلي EET (UTC+2) متزامنًا",
          explanation: {
            ar: "DNS وNTP ومنطقة زمنية بتحقق حالة.",
            en: "DNS, NTP, timezone with status verification.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مصادر NTP موثقة حديثة",
            en: "Note: current documented NTP sources",
          },
          body: {
            ar: "أسماء pool أو مصادر موثقة لا عناوين محفوظة قديمة.",
            en: "Pool names or documented sources, not memorized old addresses.",
          },
        },
      },
      {
        title: { ar: "أعطال مترابطة", en: "Interlinked faults" },
        paragraphs: {
          ar: [
            "APIPA يعني DHCP لم يجب: خادم أو ترحيل أو VLAN أو مجموعة منتهية. أسماء تفشل وعناوين تعمل DNS. شهادات ترفض وسجلات مبعثرة وقت. ثلاث بصمات تحفظ من تشخيص عشوائي.",
            "مجموعة منتهية بأجهزة راحلة تعالج بإيجار ضيوف أقصر وحجوزات مدروسة ومراقبة استعمال مجموعة.",
          ],
          en: [
            "APIPA DHCP unanswered: server/relay/VLAN/exhausted pool. Names fail addresses work: DNS. Certificates reject logs scatter: time. Three fingerprints prevent random diagnosis.",
            "Pool exhausted by departed devices: shorter guest leases, deliberate reservations, utilization monitoring.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip dhcp pool\nHQ-R1# show ip dhcp binding\nHQ-R1# ping server1.sanad.local\nHQ-R1# show ntp associations",
          expectedOutput:
            "show ip dhcp pool ← عناوين مستخدمة/متاحة في SALES\nping server1.sanad.local ← يُحلّ الاسم ويرد الخادم\nshow ntp associations ← خادم NTP بعلامة * (المختار)",
          explanation: {
            ar: "مجموعة وربط واسم ومزامنة بترتيب بصمات.",
            en: "Pool, bindings, name, sync in fingerprint order.",
          },
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: DHCP غريب", en: "Warning: rogue DHCP" },
          body: {
            ar: "عروض ببوابة غريبة بصمته؛ Snooping ومراقبة ربط حماية.",
            en: "Foreign-gateway offers fingerprint it; Snooping/binding monitoring protect.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: DNSSEC وDoH/DoT — أصالة الرد وسرية السؤال",
          en: "2026 review: DNSSEC and DoH/DoT—answer authenticity and query privacy",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل: محطة عمل تسأل محلّل الشركة عن intranet.example.com. (1) الرد العادي DNS نص صريح: أي وسيط يقرأ السؤال وقد يزوّر الرد فيوجّه الموظف لخادم منتحل. (2) DNSSEC يوقّع سجلات النطاق تشفيريًا بسلسلة ثقة من الجذر إلى النطاق، فيتحقق المحلّل أن الرد أصيل ولم يُبدّل، وعلامة AD ‏(Authenticated Data) في الرد تشهد بذلك. (3) DoT يشفر السؤال نفسه داخل TLS على المنفذ 853، وDoH داخل HTTPS على 443، فيختفي السؤال عن متنصتي الطريق — لكن المحلّل نفسه ما زال يراه، فاختيار محلّل موثوق جزء من التصميم لا تفصيل.",
            "فرّق بدقة لأن الخلط شائع في الامتحان والعمل: DNSSEC أصالة وسلامة بلا سرية، وDoH/DoT سرية قناة بلا ضمان أصالة السجل الأصلي؛ الجمع بينهما أقوى. وفي شبكة شركة يوازن المهندس: DoH من المتصفحات إلى محلّل خارجي يتجاوز سياسة DNS الداخلية وترشيحها، فكثير من الشركات تفرض محلّلها الداخلي وتمنع تجاوزه، أو تقدم DoH داخليًا بنفسها. وNTP في الدرس نفسه له درس موازٍ: وقت غير موثّق يفسد التحقق من الشهادات والسجلات، فمصادر وقت موثقة ومراقبة انحراف.",
            "سطح الهجوم والدفاع في مختبر مصرح: تسميم ذاكرة المحلّل (Cache Poisoning) يزرع ردًا مزيفًا يعيش مدة TTL، ودفاعه DNSSEC وعشوائية منفذ المصدر ومعرّف المعاملة وعدم قبول سجلات خارج النطاق المسؤول. تدرّب بقراءة ردود موقعة وغير موقعة في مختبرك ومقارنة علامة AD، ولا تزوّر ردودًا على شبكة غيرك.",
          ],
          en: [
            "An easy scenario: a workstation asks the company resolver for intranet.example.com. (1) Plain DNS is clear text: any middleman reads the question and may forge the answer, sending the employee to an impersonating server. (2) DNSSEC signs the domain's records cryptographically with a chain of trust from root to domain, so the resolver verifies the answer is genuine and unaltered; the AD (Authenticated Data) flag in the reply attests to it. (3) DoT encrypts the query itself inside TLS on port 853 and DoH inside HTTPS on 443, hiding the question from path eavesdroppers—but the resolver still sees it, so choosing a trusted resolver is part of the design, not a detail.",
            "Distinguish precisely, because the confusion is common in exams and work: DNSSEC is authenticity and integrity without privacy; DoH/DoT is channel privacy without guaranteeing the original record's authenticity; together they are stronger. In a company network the engineer balances: browser DoH to an outside resolver bypasses internal DNS policy and filtering, so many companies enforce their internal resolver and block bypasses, or offer internal DoH themselves. NTP in this same lesson has a parallel lesson: unauthenticated time corrupts certificate validation and logs, so use trusted time sources and monitor drift.",
            "Attack surface and defense in an authorized lab: cache poisoning plants a forged answer that lives for its TTL; defend with DNSSEC, source-port and transaction-ID randomization, and refusing out-of-bailiwick records. Practice by reading signed and unsigned answers in your lab and comparing the AD flag; never forge answers on someone else's network.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) سؤال عادي مع فحص علامة AD  (2) طلب التحقق من التوقيع صراحة  (3) سجلات التوقيع نفسها\ndig example.com A +comments\ndig example.com A +dnssec +comments | head -20\ndig example.com DNSKEY +short | head -2",
          explanation: {
            ar: "(1) سطر flags في الرد: وجود ad يعني أن المحلّل تحقق من DNSSEC. (2) ‎+dnssec‎ يطلب سجلات RRSIG المرافقة لتراها بنفسك. (3) سجل DNSKEY هو مفتاح النطاق العام الذي تبدأ منه سلسلة الثقة. غيّر قيمة واحدة — اسأل نطاق مختبر غير موقّع — ولاحظ غياب ad وRRSIG معًا.",
            en: "(1) The flags line in the reply: ad present means the resolver validated DNSSEC. (2) +dnssec requests the accompanying RRSIG records so you see them yourself. (3) The DNSKEY record is the domain's public key where the chain of trust begins. Change one thing—query an unsigned lab domain—and notice both ad and RRSIG absent together.",
          },
          expectedOutput:
            ";; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 42137\n;; flags: qr rd ra ad; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1\n;; ANSWER SECTION:\nexample.com.            300     IN      A       93.184.216.34\nexample.com.            300     IN      RRSIG   A 13 2 300 20270101000000 ...",
        },
        table: {
          title: {
            ar: "قرار: DNSSEC أم DoH/DoT أم كلاهما؟",
            en: "Decision: DNSSEC, DoH/DoT, or both?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "ما لا تفعله"],
            en: ["Need", "Tool", "What it does not do"],
          },
          rows: [
            {
              cellsAr: [
                "التأكد أن الرد أصيل",
                "DNSSEC",
                "لا يخفي السؤال عن المتنصت",
              ],
              cellsEn: [
                "Prove the answer is genuine",
                "DNSSEC",
                "Does not hide the query from eavesdroppers",
              ],
            },
            {
              cellsAr: [
                "إخفاء السؤال في الطريق",
                "DoT 853 / DoH 443",
                "لا يثبت أصالة السجل الأصلي",
              ],
              cellsEn: [
                "Hide the query on the path",
                "DoT 853 / DoH 443",
                "Does not prove the original record's authenticity",
              ],
            },
            {
              cellsAr: [
                "سياسة شركة وترشيح داخلي",
                "محلّل داخلي مفروض + DoH داخلي",
                "يتطلب إدارة ومنع تجاوز",
              ],
              cellsEn: [
                "Company policy and internal filtering",
                "Enforced internal resolver + internal DoH",
                "Requires management and bypass prevention",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: علامة AD شهادة المحلّل لا شهادتك",
            en: "Security: the AD flag is the resolver's attestation, not yours",
          },
          body: {
            ar: "علامة AD تعني أن المحلّل ادّعى التحقق؛ إن وصلتك عبر قناة غير مشفرة فقد تُزوّر العلامة نفسها. الثقة الكاملة إما تحقق محلي أو قناة DoH/DoT إلى محلّل تثق به.",
            en: "The AD flag means the resolver claims it validated; arriving over an unencrypted channel, the flag itself could be forged. Full trust means local validation or a DoH/DoT channel to a resolver you trust.",
          },
        },
      },
      {
        title: {
          ar: "عطل واحد وثلاث خدمات: تشخيص مترابط عملي",
          en: "One fault, three services: practical linked diagnosis",
        },
        paragraphs: {
          ar: [
            "مستخدم يقول «الإنترنت مقطوع» وقد يكون عنده عنوان APIPA يبدأ بـ169.254 يعني فشل DHCP، أو عنوان صحيح وDNS ميت فيعمل ping برقم ويفشل بالاسم، أو وقت منحرف فيفشل تحقق شهادات HTTPS رغم سلامة الشبكة. التشخيص بترتيب الطبقات: عنوان وبوابة أولًا، ثم ping للبوابة، ثم ping لخادم DNS برقمه، ثم تحليل اسم، ثم وقت الجهاز. في الكود محاكاة فحوص بسيطة ترتب الأسئلة؛ كل إجابة تحصر العطل في خدمة واحدة بدل تبديل إعدادات عشوائيًا.",
            "وتصميم الخدمات مركزيًا: خادم DHCP واحد بأقسام لكل شبكة فرعية ووكيل ترحيل ip helper-address على بوابات الفروع، وحجوزات للطابعات والخوادم بعناوين ثابتة داخل القسم، واستثناءات لعناوين البنية. وDNS داخلي بأسماء خوادم الشركة وخارجي للإنترنت، وNTP من مصدر موثوق بتدرج طبقات واضح لكل الأجهزة؛ سجلات بلا وقت متزامن لا تُربط ببعضها عند حادث. خدمات صغيرة صامتة، لكنها أساس كل ما فوقها.",
          ],
          en: [
            "A user says 'the internet is down' and may have an APIPA address starting 169.254 meaning DHCP failure, or a correct address with dead DNS so ping by number works and by name fails, or skewed time failing HTTPS certificate validation despite a healthy network. Diagnosis by layer order: address and gateway first, then ping the gateway, then ping the DNS server by number, then resolve a name, then device time. The code simulates simple checks ordering the questions; each answer confines the fault to one service instead of randomly changing settings.",
            "Design services centrally: one DHCP server with pools per subnet and relay agent ip helper-address on branch gateways, reservations for printers and servers with fixed addresses inside the pool, and exclusions for infrastructure addresses. Internal DNS for company server names and external for internet, and NTP from a trusted source with clear stratum hierarchy for all devices; logs without synchronized time cannot be correlated during an incident. Small silent services, but they are the foundation of everything above them.",
          ],
        },
        code: {
          language: "python",
          snippet: "def diagnose(ip, ping_gateway, ping_dns_ip, resolves_name, clock_ok):\n    if ip.startswith(\"169.254\"):\n        return \"DHCP failure: APIPA address, check relay/pool\"\n    if not ping_gateway:\n        return \"local link or gateway problem\"\n    if ping_dns_ip and not resolves_name:\n        return \"DNS problem: network fine, names broken\"\n    if not clock_ok:\n        return \"NTP problem: certificates will fail\"\n    return \"services healthy, look higher\"\n\nprint(diagnose(\"169.254.3.9\", False, False, False, True))\nprint(diagnose(\"10.1.5.23\", True, True, False, True))\nprint(diagnose(\"10.1.5.23\", True, True, True, False))",
          explanation: {
            ar: "أسئلة مرتبة بالطبقات تحصر العطل في DHCP أو DNS أو NTP من أعراض بسيطة، بدل تبديل إعدادات بالتخمين.",
            en: "Layer-ordered questions confine the fault to DHCP, DNS, or NTP from simple symptoms, instead of changing settings by guessing.",
          },
          expectedOutput: "DHCP failure: APIPA address, check relay/pool\nDNS problem: network fine, names broken\nNTP problem: certificates will fail",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا helper-address",
          en: "Mistake: no helper-address",
        },
        body: {
          ar: "بث DHCP يموت عند SVI فتظهر APIPA.",
          en: "DHCP broadcast dies at SVI; APIPA appears.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجموعة بلا استثناء ثابت",
          en: "Mistake: pool without static exclusions",
        },
        body: {
          ar: "بوابة توزع لجهاز فيتصادم.",
          en: "Gateway handed to host, colliding.",
        },
      },
      {
        kind: "note",
        title: { ar: "خطأ: وقت بلا NTP", en: "Mistake: time without NTP" },
        body: {
          ar: "شهادات وسجلات ومصادقة تنكسر بصمت.",
          en: "Certificates/logs/auth break silently.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: هندسة ترحيل", en: "Exercise: engineering relay" },
        prompt: {
          ar: "هندسة 192.168.10.64/26 بوابة .65 وDNS مركزي .140. اكتب خيار مجموعة موجّه أو ترحيل SVI واختر مبررًا موثقًا.",
          en: "Engineering 192.168.10.64/26 gateway .65 central DNS .140. Write router-pool or SVI-relay options; choose justified/documented.",
        },
        requirements: {
          ar: ["استثناء بوابة وخوادم.", "GIADDR في ترحيل مذكور."],
          en: ["Exclude gateway/servers.", "GIADDR mentioned for relay."],
        },
        hint: {
          ar: "مركزي واحد كل أقسام أبسط تشغيليًا.",
          en: "One central all departments simpler operationally.",
        },
        solution: {
          language: "text",
          code: "Chosen central relay (GIADDR identifies subnet to central server):\ninterface vlan20\n ip helper-address 192.168.10.140\n! Central pool ENG .64/26 gateway .65 DNS .140 exclude .65-.74",
          explanation: {
            ar: "ترحيل مركزي موثق بدل مبعثرة.",
            en: "Documented central relay instead of scatter.",
          },
        },
      },
      {
        title: { ar: "تمرين: ثلاث بصمات", en: "Exercise: three fingerprints" },
        prompt: {
          ar: "شخّص: جهاز 169.254، وping عنوان يعمل واسم يفشل، وشهادة TLS «غير صالحة بعد» جهازًا واحدًا. سبب وفحص لكل.",
          en: "Diagnose: host 169.254; ping address works name fails; TLS 'not yet valid' on one device. Cause/check each.",
        },
        requirements: {
          ar: ["خدمة متهمة لكل بصمة.", "فحص تحقق لكل."],
          en: ["Accused service per fingerprint.", "Verification check each."],
        },
        hint: { ar: "DHCP ثم DNS ثم NTP.", en: "DHCP, DNS, NTP order." },
        solution: {
          language: "text",
          code: "1 DHCP unanswered: server/relay/VLAN/pool; show ip dhcp binding\n2 DNS failure: resolver/option; nslookup + ping IP\n3 Clock skew NTP: show clock + show ntp status",
          explanation: {
            ar: "ثلاث خدمات ثلاث بصمات لا تختلط.",
            en: "Three services, three fingerprints.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DORA وحجوزات واستثناءات وإيجار DHCP.",
      "helper-address ترحيل مركزي بـGIADDR.",
      "DNS فشل بصمة اسم لا عنوان.",
      "NTP وقت متسق شهادات وسجلات ومصادقة.",
      "APIPA واسم ووقت بصمات تشخيص.",
    ],
    takeawaysEn: [
      "DHCP DORA/reservations/exclusions/leases.",
      "helper-address central relay via GIADDR.",
      "DNS failure fingerprints names not addresses.",
      "NTP consistent time certificates/logs/auth.",
      "APIPA/name/time diagnosis fingerprints.",
    ],
    glossary: [
      {
        term: "DORA",
        definition: {
          ar: "رقصة DHCP اكتشاف عرض طلب إقرار.",
          en: "DHCP Discover Offer Request ACK.",
        },
      },
      {
        term: "DHCP Relay",
        definition: {
          ar: "ترحيل بث DHCP لمركزي عبر موجّه.",
          en: "Relaying DHCP broadcast centrally via router.",
        },
      },
      {
        term: "GIADDR",
        definition: {
          ar: "حقل بوابة يعرف شبكة طالب.",
          en: "Gateway field identifying requester subnet.",
        },
      },
      {
        term: "Resolver",
        definition: {
          ar: "محلل DNS يسأل هرم أسماء.",
          en: "DNS resolver querying name hierarchy.",
        },
      },
      {
        term: "Stratum",
        definition: {
          ar: "طبقة NTP بعدًا عن مرجع وقت.",
          en: "NTP layer distance from reference.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA DHCP/DNS/NTP\nip dhcp pool SALES\n network 192.168.10.0 255.255.255.192\n default-router 192.168.10.1\n dns-server 192.168.10.140\nshow ip dhcp binding",
    quiz: [
      {
        questionAr: "ترتيب DORA:",
        questionEn: "DORA order:",
        optionsAr: [
          "Offer Discover ACK Request",
          "Discover Offer Request ACK",
          "Request ACK Discover Offer",
          "ACK Request Offer Discover",
        ],
        optionsEn: [
          "Offer Discover ACK Request",
          "Discover Offer Request ACK",
          "Request ACK Discover Offer",
          "ACK Request Offer Discover",
        ],
        answer: 1,
        explanationAr: "اكتشاف عرض طلب إقرار.",
        explanationEn: "Discover Offer Request ACK.",
      },
      {
        questionAr: "بث DHCP عبر SVI لمركزي يحتاج:",
        questionEn: "DHCP broadcast across SVI centrally needs:",
        optionsAr: ["NAT ثابت", "VLAN صوتية", "ip helper-address", "OSPF"],
        optionsEn: ["Static NAT", "Voice VLAN", "ip helper-address", "OSPF"],
        answer: 2,
        explanationAr: "ترحيل يحول بثًا لمركزي موجه.",
        explanationEn: "Relay converts broadcast to central unicast.",
      },
      {
        questionAr: "ping عنوان يعمل واسم يفشل غالبًا:",
        questionEn: "Ping address works name fails usually:",
        optionsAr: ["DHCP منتهي", "NTP منحرف", "حلقة STP", "DNS فاشل"],
        optionsEn: ["DHCP exhausted", "NTP skew", "STP loop", "DNS failure"],
        answer: 3,
        explanationAr: "بصمة DNS كلاسيكية.",
        explanationEn: "Classic DNS fingerprint.",
      },
      {
        questionAr: "انحراف وقت يكسر خصوصًا:",
        questionEn: "Clock skew especially breaks:",
        optionsAr: [
          "شهادات TLS وسجلات ومصادقة",
          "VLANs",
          "كابلات",
          "EtherChannel",
        ],
        optionsEn: [
          "TLS certificates/logs/auth",
          "VLANs",
          "Cabling",
          "EtherChannel",
        ],
        answer: 0,
        explanationAr: "وقت أساس ثقة وتحقيق.",
        explanationEn: "Time underpins trust/forensics.",
      },
    ],
  },
  {
    slug: "snmp-syslog-ftp-tftp",
    titleAr: "إدارة ومراقبة: SNMP وسجلات Syslog ونقل ملفات FTP وTFTP",
    titleEn: "Management and monitoring: SNMP, Syslog, FTP, and TFTP",
    summaryAr:
      "عيون الشبكة وذاكرتها: SNMP بإصداراته ومجتمعاته وMIB ومصائد، Syslog بمستويات خطورة وخادم مركزي، نقل تهيئات وصور IOS بـTFTP وFTP وSCP آمنًا، ونسخ احتياطي مجدول وموثق لأجهزة الشركة.",
    summaryEn:
      "Network eyes and memory: SNMP versions/communities/MIB/traps; Syslog severity and central server; config/IOS transfer via TFTP, FTP, secure SCP; scheduled documented device backups.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc5424",
    prerequisitesAr: ["دروس CLI وNTP سابقة وSSH تالٍ يكمل إدارة آمنة."],
    prerequisitesEn: ["CLI/NTP lessons; next SSH completes secure management."],
    objectivesAr: [
      "التمييز بين SNMPv2c وSNMPv3 أمنيًا.",
      "قراءة مستويات Syslog وخطورتها.",
      "نقل تهيئة وصورة بـTFTP وFTP وSCP واختيار آمن.",
      "تهيئة سجلات مركزية بمستوى وطابع وقت.",
      "بناء نسخ احتياطي مجدول موثق.",
    ],
    objectivesEn: [
      "Distinguish SNMPv2c/v3 security.",
      "Read Syslog levels/severity.",
      "Transfer config/image TFTP/FTP/SCP; choose secure.",
      "Configure central logging level/timestamps.",
      "Build scheduled documented backups.",
    ],
    explanationAr: [
      "SNMP يراقب أجهزة: مدير يسأل وكيلًا قيم MIB حالة واجهة وعدادات وCPU بـGet ويضبط Set، ووكيل يبادر مصيدة Trap عند حدث. v2c مجتمع Community نصي صريح ككلمة مكشوفة، وv3 مصادقة وتشفير مستخدمين وهو إنتاجي صحيح. public افتراضي دعوة مفتوحة تُحذف.",
      "Syslog مستويات 0 طوارئ إلى 7 تصحيح: 0 Emergency و1 Alert و2 Critical و3 Error و4 Warning و5 Notice و6 Informational و7 Debugging، أقل أخطر. خادم مركزي بطابع NTP ومستوى مقصود يبقى بعد سقوط جهاز ويُربط بين أجهزة؛ محلي وحده يموت ويدور ويمتلئ.",
      "نقل: TFTP بسيط بلا مصادقة وتشفير UDP 69 صورًا وتهيئات شبكة إدارة موثوقة فقط. FTP مصادقة نصية TCP 21/20. SCP عبر SSH مشفر مصادق اختيار إنتاج تهيئات بأسرار. صورة IOS تتحقق بصمة MD5/SHA قبل إقلاع.",
      "نسخ أجهزة مجدول مؤرخ مختبر استعادة: جارية وبدء وصورة وتراخيص خارج جهاز بصلاحيات مقيدة تحمل مجزآت وخرائط. نسخة بلا استعادة مختبرة أمل لا خطة.",
    ],
    explanationEn: [
      "SNMP monitors devices: manager polls agent MIB values interface/counters/CPU via Get, sets via Set, agent initiates Traps on events. v2c plaintext Community like exposed password; v3 user auth/encryption production-correct. Default public is open invitation to delete.",
      "Syslog levels 0 emergency to 7 debugging: Emergency, Alert, Critical, Error, Warning, Notice, Informational, Debugging—lower worse. Central server with NTP timestamps/deliberate level survives device loss and correlates; local-only dies, wraps, fills.",
      "Transfer: TFTP simple unauthenticated unencrypted UDP 69 images/configs trusted management network only. FTP plaintext auth TCP 21/20. SCP over SSH encrypted/authenticated production choice for secret configs. IOS image hash-verified before boot.",
      "Scheduled dated restore-tested device backups: running/startup/image/licenses off-device restricted, carrying hashes/maps. Untested-restore backup is hope not plan.",
    ],
    sections: [
      {
        title: { ar: "مراقبة وسجلات مركزية", en: "Central monitoring/logging" },
        paragraphs: {
          ar: [
            "خادم إدارة 192.168.10.140 يجمع Syslog Informational بطابع وقت ويراقب SNMPv3 مصادقة وتشفير قراءة فقط. تنبيهات واجهة ساقطة وCPU وذاكرة ودخول فاشل تصل فريقًا لا تنتظر شكوى.",
            "قيّد مصادر إدارة ACL خطوطًا وSNMP: خادم إدارة فقط يسأل ويدخل وبقية شبكة لا ترى إدارة أصلًا.",
          ],
          en: [
            "Management server 192.168.10.140 collects Informational Syslog timestamped and monitors SNMPv3 authPriv read-only. Down-interface/CPU/memory/failed-login alerts reach team, not await complaints.",
            "Restrict management sources by ACL lines/SNMP: only management server polls/logs in; rest never sees management.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# service timestamps log datetime msec localtime show-timezone\nHQ-R1(config)# logging host 192.168.10.140\nHQ-R1(config)# logging trap informational\nHQ-R1(config)# logging source-interface loopback0\nHQ-R1(config)# snmp-server group SANAD-RO v3 priv read SANAD-VIEW\nHQ-R1(config)# snmp-server user monitor SANAD-RO v3 auth sha **** priv aes 128 ****\nHQ-R1(config)# snmp-server host 192.168.10.140 version 3 priv monitor\nHQ-R1# show logging",
          expectedOutput:
            "show logging ← سجلات مختومة بالوقت المحلي والمنطقة\nوتُرسل إلى 192.168.10.140 من مصدر Loopback0\nمصائد SNMPv3 مشفرة (priv) إلى الخادم نفسه",
          explanation: {
            ar: "سجلات مركزية وSNMPv3 مشفر قراءة فقط ومصائد إدارة.",
            en: "Central logging, encrypted read-only SNMPv3, management traps.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نقل لأي ملف؟",
            en: "Decision: which transfer per file?",
          },
          headers: {
            ar: ["حالة", "بروتوكول", "لماذا"],
            en: ["Case", "Protocol", "Why"],
          },
          rows: [
            {
              cellsAr: ["تهيئة بأسرار شبكة", "SCP", "تشفير ومصادقة SSH"],
              cellsEn: [
                "Secret config over network",
                "SCP",
                "SSH encryption/auth",
              ],
            },
            {
              cellsAr: ["صورة مختبر معزول", "TFTP", "بساطة بلا أسرار عابرة"],
              cellsEn: [
                "Isolated lab image",
                "TFTP",
                "Simplicity no secrets crossing",
              ],
            },
            {
              cellsAr: ["نقل مصادقة نصية", "تجنب FTP", "كلمات مكشوفة سلك"],
              cellsEn: [
                "Plaintext-auth transfer",
                "Avoid FTP",
                "Passwords exposed on wire",
              ],
            },
            {
              cellsAr: [
                "نسخ مجدول إنتاجي",
                "SCP مؤرخ مقيد",
                "أمن وتوثيق واستعادة مختبرة",
              ],
              cellsEn: [
                "Production scheduled backup",
                "Dated restricted SCP",
                "Security/docs/tested restore",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احذف public فورًا",
            en: "Tip: delete public immediately",
          },
          body: {
            ar: "مجتمع افتراضي إنتاجي ثغرة معلنة.",
            en: "Default community in production is advertised hole.",
          },
        },
      },
      {
        title: { ar: "مستويات Syslog عمليًا", en: "Syslog levels in practice" },
        paragraphs: {
          ar: [
            "%LINK-3-UPDOWN مستوى 3 خطأ واجهة، و%SYS-5-CONFIG_I مستوى 5 إشعار تهيئة ومن غيّرها، و%SEC_LOGIN-4-LOGIN_FAILED مستوى 4 تحذير دخول فاشل. رمز مرفق-مستوى-ذاكرة يختصر حدثًا قبل نصه.",
            "إرسال مركزي Informational يلتقط مهمًا بلا غرق Debugging؛ تصحيح مفصل مؤقت نافذة ثم عودة تشغيل.",
          ],
          en: [
            "%LINK-3-UPDOWN level-3 interface error; %SYS-5-CONFIG_I level-5 config notice and who; %SEC_LOGIN-4-LOGIN_FAILED level-4 failed-login warning. Facility-level-mnemonic abbreviates event before text.",
            "Central Informational captures important without Debugging flood; verbose debug temporary window then operating level.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "%LINK-3-UPDOWN: Interface GigabitEthernet0/2, changed state to down\n%SYS-5-CONFIG_I: Configured from console by admin on vty0\n%SEC_LOGIN-4-LOGIN_FAILED: Login failed [user: admin] [Source: 192.168.10.99]",
          expectedOutput:
            "%LINK-3-UPDOWN ← واجهة Gi0/2 سقطت (خطأ مستوى 3)\n%SYS-5-CONFIG_I ← تهيئة من admin عبر vty0 (إشعار 5)\n%SEC_LOGIN-4-LOGIN_FAILED ← دخول فاشل من 192.168.10.99 (تحذير 4)",
          explanation: {
            ar: "ثلاث رسائل مستويات ومعانٍ فورية.",
            en: "Three messages levels/immediate meanings.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أقل مستوى أخطر",
            en: "Note: lower level worse",
          },
          body: {
            ar: "0 طوارئ و7 تصحيح عكس حدس أولوية أحيانًا.",
            en: "0 emergency 7 debugging, reverse some priority intuition.",
          },
        },
      },
      {
        title: { ar: "نسخ واستعادة مختبرة", en: "Tested backup/restore" },
        paragraphs: {
          ar: [
            "أسبوعيًا وقبل تغيير كبير: running وstartup مؤرخة خادم إدارة SCP وبصمة واستعادة تجريبية مختبر ربعيًا. تغيير بلا نسخة قبلية مقامرة ونسخة بلا استعادة وهم.",
            "صور وتراخيص وشهادات ضمن نسخ؛ بديل بلا صورة متوافقة وترخيص لا يعيد خدمة مهما صحت تهيئة.",
          ],
          en: [
            "Weekly/before major change: dated running/startup to management SCP, hash, quarterly lab test restore. Change without prior backup gambling; backup without restore illusion.",
            "Images/licenses/certificates in backup; replacement without compatible image/license restores nothing however correct config.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# copy running-config scp://backup@192.168.10.140/HQ-R1-2026-12-28.cfg\nHQ-R1# verify /md5 flash:ios-image.bin\nHQ-R1# show archive",
          expectedOutput:
            "copy ... scp://backup@192.168.10.140/HQ-R1-2026-12-28.cfg ← نُسخ مشفرًا\nverify /md5 flash:ios-image.bin ← بصمة MD5 للتحقق من سلامة الصورة",
          explanation: {
            ar: "نسخ مشفر مؤرخ وتحقق صورة بصمة.",
            en: "Encrypted dated copy, image hash verification.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تهيئة منسوخة أسرار",
            en: "Warning: copied config secrets",
          },
          body: {
            ar: "قيّد وصول نسخ وشفرها؛ خريطة ومفاتيح معًا.",
            en: "Restrict/encrypt backups; map and keys together.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: SMTP وSFTP/SCP — بريد ونقل ملفات بسطح هجومهما",
          en: "2026 review: SMTP and SFTP/SCP—mail and file transfer with their attack surface",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل في شركة مختبرك: موظف يرسل بريدًا ومهندس ينقل نسخة إعدادات. (1) عميل البريد يسلّم الرسالة لخادم الإرسال على 587 مع STARTTLS ومصادقة. (2) الخادم يسلّمها لخادم نطاق المستقبِل على 25 بعد سؤال DNS عن سجل MX. (3) المستقبِل يقرأ عبر IMAP على 993 مشفرًا. أما نسخة الإعدادات فتسافر بـSCP/SFTP داخل SSH على 22، لا بـFTP الصريح ولا بـTFTP بلا مصادقة إلا داخل شبكة إدارة معزولة لملفات إقلاع لا أسرار فيها.",
            "SMTP صُمم في زمن ثقة: لا يثبت أن المرسل يملك نطاقه، فجاءت SPF تعلن خوادم الإرسال المسموحة وDKIM توقّع الرسالة وDMARC تحكم عند الفشل وتطلب تقارير — ثلاثيتها شرط بريد شركة حديث وتُفحص في أي تدقيق. ومرحّل مفتوح يقبل الترحيل من أي مصدر يتحول منصة بريد مزعج تُدرج عناوينك في قوائم الحظر. وFTP/TFTP في هذا الدرس أدوات إدارة أجهزة: سطحهما التنصت وغياب المصادقة، ودفاعهما شبكة إدارة منفصلة وبدائل مشفرة كلما أمكن — SCP لنسخ الإعدادات وSFTP للملفات وFTPS حيث يفرض جهاز قديم FTP.",
            "تدريب مصرح فقط: افحص سجلات SPF/DKIM/DMARC لنطاقك أنت بأوامر dig، واختبر إرسالًا من خادم مختبرك إلى صندوق تملكه، ولا تختبر ترحيلًا مفتوحًا على خوادم غيرك ولا ترسل بريدًا جماعيًا تجريبيًا خارج مختبرك.",
          ],
          en: [
            "An easy scenario in your lab company: an employee sends mail and an engineer copies a configuration backup. (1) The mail client submits to the sending server on 587 with STARTTLS and authentication. (2) That server delivers to the recipient domain's server on 25 after asking DNS for the MX record. (3) The recipient reads via IMAP on encrypted 993. The configuration backup travels by SCP/SFTP inside SSH on 22—not clear-text FTP, and not unauthenticated TFTP except inside an isolated management network for boot files holding no secrets.",
            "SMTP was designed in an age of trust: it never proves the sender owns its domain, so SPF declares allowed sending servers, DKIM signs the message, and DMARC governs failures and requests reports—the trio is a condition of modern company mail and checked in any audit. An open relay accepting forwarding from any source becomes a spam platform that lands your addresses on blocklists. FTP/TFTP in this lesson are device-management tools: their surface is eavesdropping and missing authentication, and their defense is a separate management network plus encrypted alternatives whenever possible—SCP for configuration copies, SFTP for files, FTPS where a legacy device forces FTP.",
            "Authorized practice only: inspect SPF/DKIM/DMARC records for your own domain with dig, test sending from your lab server to a mailbox you own, and never probe open relays on others' servers or send bulk test mail outside your lab.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) من يستقبل بريد النطاق؟  (2) سياسة الإرسال SPF  (3) سياسة DMARC  (4) نسخ إعدادات مشفر\ndig example.com MX +short\ndig example.com TXT +short | grep spf\ndig _dmarc.example.com TXT +short\nscp -i ~/.ssh/lab_key admin@192.168.10.1:running-config ./backup.cfg",
          explanation: {
            ar: "(1) سجل MX يسمي خوادم استقبال النطاق وأولويتها. (2) سجل SPF يعلن من يحق له الإرسال عن النطاق. (3) سجل DMARC عند _dmarc يعلن سياسة الفشل وعنوان التقارير. (4) SCP ينسخ الإعدادات داخل SSH بمفتاحك؛ غيّر قيمة واحدة — اسم النطاق إلى نطاقك — وقارن اكتمال الثلاثية.",
            en: "(1) The MX record names the domain's receiving servers and priorities. (2) The SPF record declares who may send for the domain. (3) The DMARC record at _dmarc declares failure policy and report address. (4) SCP copies the configuration inside SSH with your key; change one value—the domain to your own—and compare the trio's completeness.",
          },
          expectedOutput:
            '10 mail.example.com.\n"v=spf1 mx -all"\n"v=DMARC1; p=reject; rua=mailto:dmarc@example.com"\nrunning-config                        100%   12KB   2.1MB/s   00:00',
        },
        table: {
          title: {
            ar: "قرار: أي بروتوكول لأي نقل؟",
            en: "Decision: which protocol for which transfer?",
          },
          headers: {
            ar: ["المهمة", "البروتوكول", "شرط الأمان"],
            en: ["Task", "Protocol", "Safety condition"],
          },
          rows: [
            {
              cellsAr: [
                "إرسال بريد من عميل",
                "SMTP 587 + STARTTLS",
                "مصادقة + SPF/DKIM/DMARC للنطاق",
              ],
              cellsEn: [
                "Sending mail from a client",
                "SMTP 587 + STARTTLS",
                "Authentication + domain SPF/DKIM/DMARC",
              ],
            },
            {
              cellsAr: [
                "نسخ إعدادات جهاز",
                "SCP داخل SSH 22",
                "مفتاح + شبكة إدارة",
              ],
              cellsEn: [
                "Copying device configuration",
                "SCP inside SSH 22",
                "Key authentication + management network",
              ],
            },
            {
              cellsAr: [
                "ملفات عامة بلا أسرار",
                "SFTP أو FTPS",
                "لا FTP صريح خارج مختبر معزول",
              ],
              cellsEn: [
                "General files, no secrets",
                "SFTP or FTPS",
                "No clear-text FTP outside an isolated lab",
              ],
            },
            {
              cellsAr: [
                "إقلاع أجهزة بلا قرص",
                "TFTP 69",
                "شبكة إدارة معزولة فقط",
              ],
              cellsEn: [
                "Diskless device boot",
                "TFTP 69",
                "Isolated management network only",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مرحّل مفتوح واحد يلوث سمعة نطاقك",
            en: "Security: one open relay poisons your domain's reputation",
          },
          body: {
            ar: "اختبر خادم بريد مختبرك: يجب أن يرفض الترحيل من مصدر غير مصادق خارج نطاقاته. قبول واحد خاطئ يحول خادمك منصة إزعاج ويُدخل عناوينك قوائم الحظر أسابيع.",
            en: "Test your lab mail server: it must refuse relaying from unauthenticated sources outside its domains. One wrong acceptance turns your server into a spam platform and lands your addresses on blocklists for weeks.",
          },
        },
      },
      {
        title: {
          ar: "مستويات Syslog: ما الذي يوقظك ليلًا؟",
          en: "Syslog levels: what wakes you at night?",
        },
        paragraphs: {
          ar: [
            "Syslog ثمانية مستويات من صفر طوارئ إلى سبعة تصحيح، وكلما صغر الرقم اشتدت الخطورة. سياسة عملية: مستويات صفر لثلاثة تنبيه فوري، وأربعة تحذير يراجع يوميًا، وخمسة وستة سجل تشغيل، وسبعة تصحيح مختبر فقط لأنه يغرق السجل ويثقل الجهاز. في الكود تصنيف رسائل بحسب مستواها؛ لاحظ أن انقطاع واجهة مستوى ثلاثة يستحق تنبيهًا، بينما رسالة معلوماتية عن تسجيل دخول ناجح سجل فقط. تنبيه على كل شيء يعني تجاهل كل شيء.",
            "وSNMP للمراقبة الاستباقية: استطلاع عدادات واجهات وحرارة ومعالج قبل أن يشكو مستخدم، بمجتمع قراءة فقط وإصدار ثالث بمصادقة وتشفير في الإنتاج لا مجتمع public الشهير. ونقل ملفات التهيئة والصور: TFTP بسيط بلا مصادقة للمختبر والاستعادة القريبة، وFTP أو SCP آمن للإنتاج، ونسخة احتياطية لا تُختبر استعادتها أمل لا خطة. اجمع السجلات مركزيًا بوقت NTP متزامن؛ سجل على جهاز ميت يموت معه.",
          ],
          en: [
            "Syslog has eight levels from zero emergency to seven debug, smaller number meaning graver severity. Practical policy: levels zero to three immediate alert, four warning reviewed daily, five and six operations log, seven debug for lab only because it floods the log and burdens the device. The code classifies messages by level; notice an interface down at level three deserves alert, while an informational successful-login message is log only. Alerting on everything means ignoring everything.",
            "SNMP is for proactive monitoring: polling interface counters, temperature, and CPU before a user complains, with read-only community and version three with authentication and encryption in production, not the famous public community. Transferring configuration and image files: TFTP is simple without authentication for lab and nearby recovery, FTP or SCP secure for production, and a backup whose restore is untested is hope, not a plan. Collect logs centrally with synchronized NTP time; a log on a dead device dies with it.",
          ],
        },
        code: {
          language: "python",
          snippet: "messages = [(3, \"interface Gi0/1 down\"), (6, \"user admin logged in\"),\n            (4, \"CPU above 80%\"), (2, \"power supply failure\")]\nfor level, text in messages:\n    action = \"ALERT now\" if level <= 3 else \"daily review\" if level == 4 else \"log only\"\n    print(f\"level {level}: {text} -> {action}\")",
          explanation: {
            ar: "تصنيف الرسائل بمستواها يحوّل سجلًا ضخمًا إلى تنبيهات قليلة ذات معنى ومراجعة يومية وسجل هادئ.",
            en: "Classifying messages by level turns a huge log into few meaningful alerts, a daily review, and a quiet record.",
          },
          expectedOutput: "level 3: interface Gi0/1 down -> ALERT now\nlevel 6: user admin logged in -> log only\nlevel 4: CPU above 80% -> daily review\nlevel 2: power supply failure -> ALERT now",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SNMPv2c public إنتاج",
          en: "Mistake: SNMPv2c public production",
        },
        body: {
          ar: "مجتمع مكشوف افتراضي؛ v3 مشفر أو إيقاف.",
          en: "Exposed default community; encrypted v3 or off.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: سجلات محلية فقط", en: "Mistake: local-only logs" },
        body: {
          ar: "تموت مع جهاز وتدور وتمتلئ.",
          en: "Die with device, wrap, fill.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نسخة بلا استعادة مختبرة",
          en: "Mistake: backup untested restore",
        },
        body: {
          ar: "أمل لا خطة أول كارثة.",
          en: "Hope not plan at first disaster.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صلّب إدارة محوّل",
          en: "Exercise: harden switch management",
        },
        prompt: {
          ar: "محوّل SNMPv2c public وسجلات محلية وTFTP تهيئات. خطة تصليب SNMP وSyslog ونقل ونسخ بأوامر أو خطوات موثقة.",
          en: "Switch SNMPv2c public, local logs, TFTP configs. Hardening plan SNMP/Syslog/transfer/backup commands or documented steps.",
        },
        requirements: {
          ar: ["إلغاء مجتمع افتراضي صريح.", "خادم مركزي إدارة واحد."],
          en: [
            "Explicit default community removal.",
            "One central management server.",
          ],
        },
        hint: {
          ar: "v3 مشفر وسجلات مركزية وSCP.",
          en: "Encrypted v3, central logs, SCP.",
        },
        solution: {
          language: "text",
          code: "no snmp-server community public\nsnmp-server group SANAD-RO v3 priv read SANAD-VIEW + authPriv user\nlogging host 192.168.10.140 + trap informational + timestamps\nBackups SCP dated/restricted; TFTP isolated lab images only",
          explanation: {
            ar: "تصليب إدارة كامل بلا افتراضيات مكشوفة.",
            en: "Full management hardening no exposed defaults.",
          },
        },
      },
      {
        title: { ar: "تمرين: اقرأ سجلات", en: "Exercise: read logs" },
        prompt: {
          ar: "رتب خطورة %SYS-5-CONFIG_I و%LINK-3-UPDOWN و%SEC_LOGIN-4-LOGIN_FAILED وDebugging 7 وإجراء كل يوميًا.",
          en: "Rank %SYS-5-CONFIG_I, %LINK-3-UPDOWN, %SEC_LOGIN-4-LOGIN_FAILED, Debugging 7; daily action each.",
        },
        requirements: {
          ar: ["أقل رقمًا أخطر مذكور.", "إجراء عملي لكل."],
          en: ["Lower number worse stated.", "Practical action each."],
        },
        hint: { ar: "3 ثم 4 ثم 5 ثم 7 متناقصة.", en: "3,4,5,7 decreasing." },
        solution: {
          language: "text",
          code: "LINK-3 interface down investigate > LOGIN_FAILED-4 security review\n> CONFIG_I-5 audit changer > Debugging-7 temporary diagnostics only",
          explanation: {
            ar: "ترتيب خطورة وإجراء لكل مستوى.",
            en: "Severity order action per level.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SNMPv3 مشفر وpublic يُحذف فورًا.",
      "Syslog مركزي مستوى وطابع NTP.",
      "مستوى أقل أخطر 0 طوارئ 7 تصحيح.",
      "SCP أسرار وTFTP مختبر معزول فقط.",
      "نسخ مؤرخ مقيد استعادة مختبرة.",
    ],
    takeawaysEn: [
      "Encrypted SNMPv3; public deleted immediately.",
      "Central Syslog level/NTP timestamps.",
      "Lower worse 0 emergency 7 debugging.",
      "SCP secrets; TFTP isolated lab only.",
      "Dated restricted tested-restore backups.",
    ],
    glossary: [
      {
        term: "SNMP",
        definition: {
          ar: "بروتوكول إدارة ومراقبة أجهزة.",
          en: "Device management/monitoring protocol.",
        },
      },
      {
        term: "MIB",
        definition: {
          ar: "قاعدة معلومات إدارة قيم قابلة سؤال.",
          en: "Management information base pollable values.",
        },
      },
      {
        term: "Trap",
        definition: {
          ar: "مصيدة حدث يبادر وكيل SNMP.",
          en: "Event trap initiated SNMP agent.",
        },
      },
      {
        term: "Syslog",
        definition: {
          ar: "سجلات أحداث مستويات خطورة مركزية.",
          en: "Event logging central severity levels.",
        },
      },
      {
        term: "SCP",
        definition: {
          ar: "نقل ملفات مشفر عبر SSH.",
          en: "Encrypted file transfer over SSH.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA monitoring/logging\nlogging host 192.168.10.140\nlogging trap informational\nshow logging",
    quiz: [
      {
        questionAr: "SNMP إنتاجي صحيح:",
        questionEn: "Production-correct SNMP:",
        optionsAr: [
          "v2c public",
          "v1 بلا مجتمع",
          "v3 مصادقة وتشفير",
          "إيقاف مراقبة دائمًا",
        ],
        optionsEn: [
          "v2c public",
          "v1 no community",
          "v3 auth/encryption",
          "Always disable monitoring",
        ],
        answer: 2,
        explanationAr: "v3 وحده يحمي بيانات إدارة.",
        explanationEn: "Only v3 protects management data.",
      },
      {
        questionAr: "أخطر Syslog بين:",
        questionEn: "Most severe Syslog among:",
        optionsAr: ["7 Debugging", "5 Notice", "6 Informational", "3 Error"],
        optionsEn: ["7 Debugging", "5 Notice", "6 Informational", "3 Error"],
        answer: 3,
        explanationAr: "أقل رقمًا أخطر.",
        explanationEn: "Lower number worse.",
      },
      {
        questionAr: "تهيئة بأسرار عبر شبكة تختار:",
        questionEn: "Secret config over network chooses:",
        optionsAr: ["SCP", "TFTP", "FTP", "SNMP Set"],
        optionsEn: ["SCP", "TFTP", "FTP", "SNMP Set"],
        answer: 0,
        explanationAr: "تشفير ومصادقة SSH SCP.",
        explanationEn: "SSH encryption/auth SCP.",
      },
      {
        questionAr: "سجلات محلية فقط خطر:",
        questionEn: "Local-only logs risk:",
        optionsAr: [
          "سرعة زائدة",
          "تموت مع جهاز وتدور",
          "تشفير مفرط",
          "NTP زائد",
        ],
        optionsEn: [
          "Excess speed",
          "Die with device/wrap",
          "Excess encryption",
          "Extra NTP",
        ],
        answer: 1,
        explanationAr: "مركزية تبقي وتربط أجهزة.",
        explanationEn: "Central keeps/correlates devices.",
      },
    ],
  },
  {
    slug: "qos-concepts",
    titleAr:
      "جودة الخدمة (QoS): تصنيف ووسم (Classification & Marking) وازدحام وطوابير",
    titleEn: "QoS: classification, marking, congestion, and queuing",
    summaryAr:
      "عند ازدحام رابط لا تتساوى حركة: صوت حساس تأخير واهتزاز، فيديو حساس فقدان، بيانات تتحمل. نصنف ونوسم DSCP ونطابق طوابير وأولويات وشرطة حركة وتشكيلها، ونصمم QoS رابط فرع بلا تجويع بيانات.",
    summaryEn:
      "Congested-link traffic unequal: voice delay/jitter sensitive, video loss sensitive, data tolerant. Classify/mark DSCP, queue/prioritize, police/shape, design branch QoS without starving data.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc2475",
    prerequisitesAr: ["دروس VLAN صوتية وروابط وتوجيه سابقة."],
    prerequisitesEn: ["Previous voice VLAN/links/routing lessons."],
    objectivesAr: [
      "التمييز تأخير واهتزاز وفقدان وعرض نطاق.",
      "شرح تصنيف ووسم DSCP وCoS وطوابير أولوية.",
      "المقارنة شرطة Policing وتشكيل Shaping.",
      "تصميم QoS رابط فرع صوت وفيديو وبيانات.",
      "تشخيص صوت متقطع ازدحام بلا QoS.",
    ],
    objectivesEn: [
      "Distinguish delay/jitter/loss/bandwidth.",
      "Explain classification, DSCP/CoS marking, priority queuing.",
      "Compare policing/shaping.",
      "Design branch QoS voice/video/data.",
      "Diagnose choppy voice congestion without QoS.",
    ],
    explanationAr: [
      "خصائص: عرض نطاق سعة وتأخير عبور واهتزاز Jitter تغير تأخير وفقدان امتلاء طوابير. صوت تأخير واهتزاز وفقدان منخفضة ثباتًا عرض صغير، فيديو عرض كبير فقدان منخفض، بيانات تفاعلية استجابة، نسخ يتحمل ويأخذ فائضًا.",
      "QoS: تصنيف Classification منفذ/VLAN/ACL/تطبيق، وسم Marking DSCP ترويسة IP أو CoS وسم 802.1Q، طوابير Queuing ازدحام خروج أولوية صوت أولًا، تجنب ازدحام إسقاط مبكر مدروس، شرطة/تشكيل معدلات. وسم قرب مصدر وثقة بقية طريق حدود واضحة.",
      "DSCP مشهورة: EF ‏46 صوت قصوى، AF41 ‏34 فيديو تفاعلي، CS3 إشارة صوت، AF21 بيانات مهمة، BE ‏0 أفضل جهد، CS1 نسخ/مهملات. خريطة تختصر أسئلة وتصميمًا وتطبق سياسة موثقة لا عشوائية.",
      "شرطة Policing تسقط/تعيد وسم تجاوز معدل فورًا حدود مزوّد ومداخل، تشكيل Shaping يؤخر فائض طابور ينعّم معدل خروج رابط أبطأ. شرطة صوت قاسية تقطع مكالمات وتشكيل بيانات يحمي إسقاط مزوّد عشوائي.",
    ],
    explanationEn: [
      "Properties: bandwidth capacity, delay transit, jitter variation, loss queue-full. Voice consistently low delay/jitter/loss small bandwidth; video large bandwidth low loss; interactive data responsiveness; backup tolerates, takes leftovers.",
      "QoS: classification port/VLAN/ACL/application; marking DSCP IP header or CoS 802.1Q; queuing congested egress voice priority first; congestion avoidance deliberate early drop; policing/shaping rates. Mark near source, trust downstream clear boundaries.",
      "Famous DSCP: EF 46 voice top, AF41 34 interactive video, CS3 voice signaling, AF21 important data, BE 0 best effort, CS1 scavenger/backup. Map shortens questions/design; apply documented policy not random.",
      "Policing drops/remarks over-rate immediately provider edges/ingress; shaping delays excess queue smoothing egress slower link. Harsh voice policing cuts calls; data shaping protects random provider drops.",
    ],
    sections: [
      {
        title: { ar: "QoS رابط فرع", en: "Branch-link QoS" },
        paragraphs: {
          ar: [
            "رابط 20Mbps صوت وفيديو وبيانات ونسخ ليلي. خروج: أولوية صارمة محدودة صوت EF حتى 2Mbps وضمان فيديو AF41 وبيانات مهمة AF21 وافتراضي باقٍ ونسخ CS1 فائض. أولوية بلا حد تجوّع بيانات إساءة/هجوم.",
            "وسم محوّل وصول موثوق هواتف VLAN صوتية ولا ثقة حاسوب يعلّم كل شيء EF؛ حد ثقة منفذ وصول يعيد وسم غير موثوق.",
          ],
          en: [
            "20Mbps link voice/video/data/night backup. Egress capped strict EF voice 2Mbps, guaranteed AF41 video, AF21 important, default rest, CS1 backup leftovers. Uncapped priority starves data abuse/attack.",
            "Mark access switch trusting voice-VLAN phones, never PC marking everything EF; access trust boundary remarks untrusted.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch-R1(config)# class-map match-any VOICE\nBranch-R1(config-cmap)# match dscp ef\nBranch-R1(config)# class-map match-any VIDEO\nBranch-R1(config-cmap)# match dscp af41\nBranch-R1(config)# policy-map WAN-OUT\nBranch-R1(config-pmap)# class VOICE\nBranch-R1(config-pmap-c)# priority 2000\nBranch-R1(config-pmap)# class VIDEO\nBranch-R1(config-pmap-c)# bandwidth percent 30\nBranch-R1(config-pmap)# class class-default\nBranch-R1(config-pmap-c)# fair-queue\nBranch-R1(config)# interface gigabitEthernet0/2\nBranch-R1(config-if)# service-policy output WAN-OUT",
          expectedOutput:
            "الصوت (DSCP EF) أولوية حتى 2000 kbps\nالفيديو (AF41) ضمان 30% من الرابط\nالباقي fair-queue بعدالة بين التدفقات",
          explanation: {
            ar: "خروج صوت أولوية محدود وفيديو مضمون وعدالة افتراضية.",
            en: "Egress capped voice priority, guaranteed video, fair default.",
          },
        },
        table: {
          title: { ar: "خريطة DSCP عملية", en: "Practical DSCP map" },
          headers: {
            ar: ["حركة", "DSCP", "معاملة"],
            en: ["Traffic", "DSCP", "Treatment"],
          },
          rows: [
            {
              cellsAr: ["صوت", "EF 46", "أولوية صارمة محدودة"],
              cellsEn: ["Voice", "EF 46", "Capped strict priority"],
            },
            {
              cellsAr: ["فيديو تفاعلي", "AF41 34", "ضمان عرض"],
              cellsEn: ["Interactive video", "AF41 34", "Bandwidth guarantee"],
            },
            {
              cellsAr: ["بيانات مهمة", "AF21 18", "أفضلية افتراضي"],
              cellsEn: ["Important data", "AF21 18", "Preference over default"],
            },
            {
              cellsAr: ["افتراضي", "BE 0", "أفضل جهد"],
              cellsEn: ["Default", "BE 0", "Best effort"],
            },
            {
              cellsAr: ["نسخ", "CS1 8", "فائض فقط"],
              cellsEn: ["Backup", "CS1 8", "Leftovers only"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أولوية محدودة دائمًا",
            en: "Tip: priority always capped",
          },
          body: {
            ar: "صوت أولًا سقف يحمي بيانات تجويع وإساءة وسم.",
            en: "Voice first cap protects data starvation/marking abuse.",
          },
        },
      },
      {
        title: { ar: "ازدحام بلا QoS", en: "Congestion without QoS" },
        paragraphs: {
          ar: [
            "نسخ نهاري يملأ رابط فرع فيتقطع صوت ويتجمد فيديو متوسط يومي معقول؛ ازدحام لحظي ذروات لا متوسطات. QoS لا يخلق عرضًا بل يقرر من يتألم أولًا نقصًا.",
            "جذري رابط أكبر أو جدولة نسخ ليلًا مع QoS حماية؛ طوابير رابط مختنق مزمنًا مسكّن لا علاج سعة.",
          ],
          en: [
            "Daytime backup fills branch link chopping voice/freezing video reasonable daily average; congestion momentary peaks not averages. QoS creates no bandwidth, decides who suffers first scarce.",
            "Root bigger link or night backup plus protective QoS; queuing chronically choked link analgesic not capacity cure.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show policy-map interface gigabitEthernet0/2\n  Class-map: VOICE (match-any)\n    Priority: 2000 kbps\n  Class-map: class-default\n    fair-queue, drops under congestion",
          expectedOutput:
            "Class-map: VOICE (match-any) Priority: 2000 kbps\nClass-map: class-default fair-queue\nوعند الازدحام تظهر drops في الافتراضية لا في الصوت",
          explanation: {
            ar: "عدادات سياسة أولوية وإسقاط افتراضي ازدحامًا.",
            en: "Policy counters priority/default drops congestion.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: QoS ازدحام فقط يظهر",
            en: "Note: QoS shows congestion only",
          },
          body: {
            ar: "رابط فارغ يمرر كلًا فورًا بلا طوابير فرقًا.",
            en: "Empty link forwards all instantly no queues/difference.",
          },
        },
      },
      {
        title: {
          ar: "شرطة وتشكيل وحد ثقة",
          en: "Policing/shaping/trust boundary",
        },
        paragraphs: {
          ar: [
            "مدخل مزوّد يشرط عميلًا معدل تعاقد يسقط فائضًا وخروج عميل يشكّل دون معدل مزوّد قليلًا يقرر إسقاطه ذكاءً بدل عشوائي مزوّد. تعاون تشكيل عميل وشرطة مزوّد ناضج.",
            "حد ثقة أول جهاز موثوق: هواتف مقبولة وحواسيب يعاد وسمها افتراضيًا وخوادم سياسة. ثقة عمياء وسم مستخدم تلغي QoS كله.",
          ],
          en: [
            "Provider ingress polices contracted rate dropping excess; customer egress shapes slightly below provider deciding drops intelligently vs random provider. Customer shaping/provider policing mature.",
            "Trust boundary first trusted device: phones accepted, PCs remarked default, servers policy. Blind user-marking trust abolishes QoS.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "policy-map WAN-SHAPE\n class class-default\n  shape average 19000000\n  service-policy WAN-OUT",
          expectedOutput:
            "الخروج يُشكَّل إلى 19 Mbps قبل حد المزوّد 20 Mbps\nفيُسقَط الفائض داخليًا بذكاء بدل إسقاط عشوائي عند المزوّد",
          explanation: {
            ar: "تشكيل 19M قبل شرطة مزوّد 20M قرار إسقاط داخلي ذكي.",
            en: "Shaping 19M before 20M provider policer smart internal drops.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ثقة وسم مستخدم",
            en: "Warning: trusting user markings",
          },
          body: {
            ar: "كل حركة EF فلا أولوية أحد؛ أعد وسم حد ثقة.",
            en: "Everything EF nobody priority; remark trust boundary.",
          },
        },
      },
      {
        title: {
          ar: "ميزانية رابط فرع: صوت أولًا وحساب صريح",
          en: "Branch link budget: voice first, explicit arithmetic",
        },
        paragraphs: {
          ar: [
            "رابط فرع بسرعة عشرة ميغابت ومكالمات صوتية: كل مكالمة بترميز G.711 تستهلك نحو مئة كيلوبت مع الترويسات، وعشرون مكالمة ميغابتين يجب حمايتهما بطابور أولوية صارم لكن محدود بسقف حتى لا يجوع بقية الحركة عند سوء وسم. في الكود حساب ميزانية بسيط يوزع الرابط: صوت أولوية، وتطبيقات عمل مضمونة الحصة، وتصفح بباقي السعة، ونسخ احتياطي ليلي بحد أقصى. QoS لا يخلق سعة؛ يقرر من يتألم عند الازدحام بدل أن يتألم الجميع عشوائيًا.",
            "والتصنيف والوسم عند حافة الثقة: هاتف IP يوسم صوته، والمبدل يتحقق ويعيد وسم حركة مستخدم يدّعي أولوية، لأن وسمًا بلا حد ثقة يسرقه كل تطبيق. والشرطة (Policing) تسقط أو تعيد وسم الفائض فورًا، والتشكيل (Shaping) يؤخره في طابور ليناسب سرعة أبطأ لاحقة. قِس قبل وبعد: تأخير واهتزاز وفقد مكالمات في ذروة، فQoS بلا قياس إعدادات جميلة مجهولة الأثر.",
          ],
          en: [
            "A branch link at ten megabits with voice calls: each G.711 call consumes about a hundred kilobits with headers, and twenty calls are two megabits to protect with a strict priority queue capped so the rest of traffic does not starve under bad marking. The code's simple budget calculation distributes the link: voice priority, business applications with guaranteed share, browsing with remaining capacity, and nightly backup with a maximum. QoS creates no capacity; it decides who suffers during congestion instead of everyone suffering randomly.",
            "Classification and marking at the trust boundary: an IP phone marks its voice, and the switch verifies and re-marks user traffic claiming priority, because marking without a trust boundary is stolen by every application. Policing drops or re-marks excess immediately, shaping delays it in a queue to fit a slower downstream speed. Measure before and after: delay, jitter, and call loss at peak, because QoS without measurement is pretty settings of unknown effect.",
          ],
        },
        code: {
          language: "python",
          snippet: "link_mbps = 10\ncalls, per_call_kbps = 20, 100\nvoice = calls * per_call_kbps / 1000\nbusiness, browsing_cap, backup_cap = 4, 3, 1\nprint(f\"voice priority: {voice:.0f} Mbps\")\nprint(f\"business guaranteed: {business} Mbps\")\nprint(f\"browsing up to: {browsing_cap} Mbps, backup capped: {backup_cap} Mbps\")\nprint(\"total planned:\", voice + business + browsing_cap + backup_cap, \"of\", link_mbps)",
          explanation: {
            ar: "ميزانية صريحة توزع رابط العشرة ميغابت بين صوت محمي وعمل مضمون وتصفح ونسخ محدود، فيُعرف من يتألم عند الازدحام مسبقًا.",
            en: "An explicit budget distributes the ten-megabit link among protected voice, guaranteed business, browsing, and capped backup, so who suffers in congestion is known in advance.",
          },
          expectedOutput: "voice priority: 2 Mbps\nbusiness guaranteed: 4 Mbps\nbrowsing up to: 3 Mbps, backup capped: 1 Mbps\ntotal planned: 10.0 of 10",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أولوية صوت بلا سقف",
          en: "Mistake: uncapped voice priority",
        },
        body: {
          ar: "تجويع بيانات وإساءة وسم بلا حماية.",
          en: "Data starvation/marking abuse unprotected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: QoS بديل سعة مزمنة",
          en: "Mistake: QoS chronic capacity substitute",
        },
        body: {
          ar: "يقرر من يتألم لا يخلق عرضًا.",
          en: "Decides sufferer creates no bandwidth.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ثقة عمياء وسم طرفي",
          en: "Mistake: blind endpoint marking trust",
        },
        body: {
          ar: "حد ثقة يعيد وسم غير موثوق.",
          en: "Trust boundary remarks untrusted.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: صمم QoS رابط", en: "Exercise: design link QoS" },
        prompt: {
          ar: "رابط 10Mbps صوت 1Mbps فيديو 3Mbps بيانات مهمة نسخ فائض. فئات وDSCP ومعاملة وسقف أولوية وحد ثقة.",
          en: "10Mbps voice 1Mbps video 3Mbps important data leftover backup. Classes/DSCP/treatment/priority cap/trust boundary.",
        },
        requirements: {
          ar: ["EF وAF41 وCS1 مواضعها.", "أولوية محدودة رقمًا."],
          en: ["EF/AF41/CS1 placed.", "Priority capped number."],
        },
        hint: {
          ar: "EF أولوية 1000kbps فيديو ضمان 30%.",
          en: "EF priority 1000kbps video 30% guarantee.",
        },
        solution: {
          language: "text",
          code: "VOICE ef priority 1000 capped | VIDEO af41 bandwidth percent 30\nIMPORTANT af21 percent 20 | BACKUP cs1 leftover\nTrust: access accepts phone EF, remarks PC BE",
          explanation: {
            ar: "سياسة متوازنة بلا تجويع حد ثقة واضح.",
            en: "Balanced no starvation clear trust boundary.",
          },
        },
      },
      {
        title: { ar: "تمرين: صوت متقطع", en: "Exercise: choppy voice" },
        prompt: {
          ar: "صوت فرع يتقطع نسخًا نهاريًا رابط بلا QoS متوسط 40%. فسّر رغم متوسط وحلان قصير وطويل.",
          en: "Branch voice chops daytime backup no QoS average 40%. Explain despite average; short/long fixes.",
        },
        requirements: {
          ar: ["ذروات لحظية مقابل متوسط.", "QoS وجدولة/سعة معًا."],
          en: ["Momentary peaks vs average.", "QoS plus scheduling/capacity."],
        },
        hint: {
          ar: "ازدحام لحظي طابور يسقط صوتًا حساسًا.",
          en: "Momentary congestion queue drops sensitive voice.",
        },
        solution: {
          language: "text",
          code: "Backup bursts saturate momentarily voice queues/drops/jitters despite 40% average.\nShort EF capped priority + CS1 backup; long night schedule/upgrade link.",
          explanation: {
            ar: "مسكّن QoS علاج جدولة/سعة.",
            en: "QoS relief scheduling/capacity cure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صوت تأخير واهتزاز وفقدان منخفضة ثباتًا.",
      "صنّف ووسم DSCP طابور أولوية محدودة.",
      "EF صوت AF41 فيديو CS1 نسخ فائض.",
      "شرطة تسقط فورًا تشكيل يؤخر ينعّم.",
      "QoS يقرر متألمًا لا يخلق سعة.",
    ],
    takeawaysEn: [
      "Voice consistently low delay/jitter/loss.",
      "Classify/mark DSCP capped priority queue.",
      "EF voice AF41 video CS1 leftover backup.",
      "Policing drops now shaping delays smooths.",
      "QoS decides sufferer creates no capacity.",
    ],
    glossary: [
      {
        term: "QoS",
        definition: {
          ar: "جودة خدمة معاملة متمايزة ازدحامًا.",
          en: "Differentiated treatment congestion.",
        },
      },
      {
        term: "DSCP",
        definition: {
          ar: "قيمة وسم خدمة ترويسة IP.",
          en: "Service marking IP header.",
        },
      },
      {
        term: "Jitter",
        definition: {
          ar: "اهتزاز تغير تأخير حزم.",
          en: "Packet delay variation.",
        },
      },
      {
        term: "Policing",
        definition: {
          ar: "شرطة معدل إسقاط/إعادة وسم فوري.",
          en: "Rate policing immediate drop/remark.",
        },
      },
      {
        term: "Shaping",
        definition: {
          ar: "تشكيل معدل تأخير فائض طابورًا.",
          en: "Rate shaping delaying excess queue.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA QoS branch policy\nclass-map match-any VOICE\n match dscp ef\npolicy-map WAN-OUT\n class VOICE\n  priority 2000\nshow policy-map interface gigabitEthernet0/2",
    quiz: [
      {
        questionAr: "DSCP صوت قصوى:",
        questionEn: "Top voice DSCP:",
        optionsAr: ["BE 0", "CS1 8", "AF21 18", "EF 46"],
        optionsEn: ["BE 0", "CS1 8", "AF21 18", "EF 46"],
        answer: 3,
        explanationAr: "EF صوت أولوية صارمة محدودة.",
        explanationEn: "EF voice capped strict priority.",
      },
      {
        questionAr: "شرطة مقابل تشكيل:",
        questionEn: "Policing vs shaping:",
        optionsAr: [
          "شرطة تسقط فورًا تشكيل يؤخر ينعّم",
          "كلاهما تأخير",
          "تشكيل يسقط شرطة تؤخر",
          "لا فرق",
        ],
        optionsEn: [
          "Policing drops now shaping delays smooths",
          "Both delay",
          "Shaping drops policing delays",
          "No difference",
        ],
        answer: 0,
        explanationAr: "فوري مقابل مؤجل منعم.",
        explanationEn: "Immediate vs delayed smoothing.",
      },
      {
        questionAr: "أولوية صوت بلا سقف خطر:",
        questionEn: "Uncapped voice priority risk:",
        optionsAr: [
          "سرعة زائدة",
          "تجويع بيانات وإساءة وسم",
          "VLAN خاطئة",
          "NTP منحرف",
        ],
        optionsEn: [
          "Excess speed",
          "Data starvation/marking abuse",
          "Wrong VLAN",
          "NTP skew",
        ],
        answer: 1,
        explanationAr: "سقف يحمي بقية حركة.",
        explanationEn: "Cap protects remaining traffic.",
      },
      {
        questionAr: "QoS رابط مختنق مزمنًا:",
        questionEn: "QoS chronically choked link:",
        optionsAr: [
          "يخلق عرضًا",
          "يلغي ازدحامًا",
          "يقرر من يتألم أولًا فقط",
          "يضاعف سرعة",
        ],
        optionsEn: [
          "Creates bandwidth",
          "Abolishes congestion",
          "Only decides sufferer first",
          "Doubles speed",
        ],
        answer: 2,
        explanationAr: "علاج سعة/جدولة حماية QoS.",
        explanationEn: "Capacity/scheduling cure QoS protection.",
      },
    ],
  },
];
