import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "ipv4-addressing-subnetting",
    titleAr:
      "عنونة IPv4 والتقسيم الفرعي (Subnetting): ثنائي وأقنعة وحسابات متحقق منها",
    titleEn:
      "IPv4 addressing and subnetting: binary, masks, and verified calculations",
    summaryAr:
      "قلب أساسيات الشبكات حسابيًا: بنية عنوان IPv4 والثنائي السريع، فئات تاريخية وخاص وعام، قناع الشبكة الفرعية وCIDR، حساب الشبكة والبث ونطاق المضيفين لأي بادئة، تقسيم شبكة لأقسام الشركة، وأخطاء عنونة تشخصها بعينك قبل أي أمر.",
    summaryEn:
      "The computational heart of network fundamentals: IPv4 structure and fast binary, historical classes and private/public ranges, subnet masks and CIDR, computing network, broadcast, and host range for any prefix, subnetting a network for company departments, and addressing errors you spot by eye before any command.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["دروس الوحدة السابقة؛ يفيد درس عنونة أساسيات الشبكات."],
    prerequisitesEn: [
      "Earlier unit lessons; Networking Fundamentals addressing helps.",
    ],
    objectivesAr: [
      "تحويل IPv4 بين عشري وثنائي بسرعة امتحانية.",
      "حساب شبكة وبث ومضيفين لأي عنوان وبادئة.",
      "تقسيم /24 إلى شبكات فرعية متساوية لأقسام.",
      "التمييز بين خاص وعام وبث وحلقي وAPIPA.",
      "تشخيص أخطاء بوابة وقناع وعنوان شبكة مُسند لمضيف.",
    ],
    objectivesEn: [
      "Convert IPv4 decimal/binary at exam speed.",
      "Compute network, broadcast, and hosts for any address/prefix.",
      "Split a /24 into equal subnets for departments.",
      "Distinguish private, public, broadcast, loopback, APIPA.",
      "Diagnose gateway, mask, and network-address-assigned errors.",
    ],
    explanationAr: [
      "عنوان IPv4 اثنان وثلاثون بتًا في أربع ثمانيات عشرية. القناع (Subnet Mask) أو بادئة CIDR يحدد أين ينتهي جزء الشبكة ويبدأ جزء المضيف: /24 تعني 24 بت شبكة و8 مضيف فتتسع 254 مضيفًا (2^8-2، نطرح عنواني الشبكة والبث). /26 تتسع 62 مضيفًا، /27 تتسع 30، /28 تتسع 14، /30 تتسع مضيفين وهي كلاسيكية روابط نقطة لنقطة.",
      "حساب أي شبكة: حجم الكتلة (Block Size) في الثمانية المثيرة = 256 ناقص قيمة القناع فيها. مثال 172.16.40.77/26: القناع 255.255.255.192 فالكتلة 64، والشبكات تبدأ 0 و64 و128 و192، فيقع العنوان في شبكة 172.16.40.64 وبثها 172.16.40.127 ومضيفوها 65 إلى 126. هذه الطريقة الذهنية أسرع من الثنائي الكامل في الامتحان.",
      "النطاقات الخاصة (Private) لا تُوجَّه على الإنترنت: 10.0.0.0/8 و172.16.0.0/12 (من 172.16 إلى 172.31) و192.168.0.0/16، وتحتاج NAT للخروج. عناوين خاصة أخرى: الحلقي 127.0.0.0/8 لاختبار الجهاز نفسه، وAPIPA ‏169.254.0.0/16 يعيّنه الجهاز لنفسه عند فشل DHCP وهو بصمة عطل، والبث المحدود 255.255.255.255.",
      "الفئات التاريخية A وB وC لم تعد تحكم التوجيه منذ CIDR، لكن الامتحان يسأل عنها تعرفًا: A تبدأ 1-126 بقناع افتراضي /8، وB من 128-191 بـ/16، وC من 192-223 بـ/24. الحكم الحقيقي اليوم للبادئة المكتوبة لا للفئة.",
    ],
    explanationEn: [
      "IPv4 is 32 bits in four decimal octets. The mask or CIDR prefix marks where network ends and host begins: /24 means 24 network bits and 8 host bits, holding 254 hosts (2^8-2, excluding network and broadcast). /26 holds 62, /27 holds 30, /28 holds 14, /30 holds 2—the classic point-to-point link.",
      "Computing any subnet: block size in the interesting octet = 256 minus the mask value there. Example 172.16.40.77/26: mask 255.255.255.192, block 64, networks start 0, 64, 128, 192, so the address sits in network 172.16.40.64, broadcast 172.16.40.127, hosts 65-126. This mental method beats full binary in the exam.",
      "Private ranges never route on the internet: 10.0.0.0/8, 172.16.0.0/12 (172.16-172.31), 192.168.0.0/16, needing NAT to exit. Other special addresses: loopback 127.0.0.0/8 tests the host itself, APIPA 169.254.0.0/16 self-assigns when DHCP fails—a fault fingerprint—and limited broadcast 255.255.255.255.",
      "Historical classes A, B, C no longer govern routing since CIDR, but the exam still asks recognition: A starts 1-126 default /8, B 128-191 /16, C 192-223 /24. Today the written prefix rules, not the class.",
    ],
    sections: [
      {
        title: {
          ar: "تقسيم شبكة الشركة",
          en: "Subnetting the company network",
        },
        paragraphs: {
          ar: [
            "نقسم 192.168.10.0/24 لأربعة أقسام متساوية بـ/26: كل شبكة 64 عنوانًا و62 مضيفًا. المبيعات .0 وبثها .63 وبوابتها .1، والهندسة .64 وبثها .127، والخوادم .128 وبثها .191، والإدارة/الضيوف .192 وبثها .255. لاحظ أن عنوان الشبكة والبث لا يُسندان لمضيف أبدًا.",
            "اختيار /26 لأنه يعطي 4 شبكات (2 بت مستعارة) و62 مضيفًا يكفي كل قسم مع نمو. لو احتجنا 8 أقسام لذهبنا /27 بـ30 مضيفًا؛ المقايضة دائمًا: شبكات أكثر يعني مضيفين أقل.",
          ],
          en: [
            "We split 192.168.10.0/24 into four equal /26 department subnets: 64 addresses, 62 hosts each. Sales .0 broadcast .63 gateway .1, Engineering .64 broadcast .127, Servers .128 broadcast .191, Management/Guests .192 broadcast .255. Network and broadcast addresses are never assigned to hosts.",
            "/26 gives 4 subnets (2 borrowed bits) and 62 hosts fitting each department with growth. Eight departments would force /27 with 30 hosts; the trade is always more subnets, fewer hosts.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "192.168.10.0/24  ->  four /26 subnets (62 hosts each)\nSales:       192.168.10.0/26    gw .1    hosts .2-.62    bcast .63\nEngineering: 192.168.10.64/26   gw .65   hosts .66-.126  bcast .127\nServers:     192.168.10.128/26  gw .129  hosts .130-.190 bcast .191\nMgmt/Guest:  192.168.10.192/26  gw .193  hosts .194-.254 bcast .255",
          expectedOutput: "أربع شبكات /26 بكل منها 62 مضيفًا:\nSales .0–.63 | Engineering .64–.127\nServers .128–.191 | Mgmt/Guest .192–.255",
          explanation: {
            ar: "تقسيم متحقق منه حسابيًا: كتلة 64 وبث قبل الشبكة التالية.",
            en: "Verified split: block 64, broadcast just before next network.",
          },
        },
        table: {
          title: { ar: "مرجع بادئات سريع", en: "Quick prefix reference" },
          headers: {
            ar: ["البادئة", "القناع", "المضيفون"],
            en: ["Prefix", "Mask", "Hosts"],
          },
          rows: [
            {
              cellsAr: ["/24", "255.255.255.0", "254"],
              cellsEn: ["/24", "255.255.255.0", "254"],
            },
            {
              cellsAr: ["/25", "255.255.255.128", "126"],
              cellsEn: ["/25", "255.255.255.128", "126"],
            },
            {
              cellsAr: ["/26", "255.255.255.192", "62"],
              cellsEn: ["/26", "255.255.255.192", "62"],
            },
            {
              cellsAr: ["/27", "255.255.255.224", "30"],
              cellsEn: ["/27", "255.255.255.224", "30"],
            },
            {
              cellsAr: ["/28", "255.255.255.240", "14"],
              cellsEn: ["/28", "255.255.255.240", "14"],
            },
            {
              cellsAr: ["/30", "255.255.255.252", "2"],
              cellsEn: ["/30", "255.255.255.252", "2"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احفظ جدول البادئات",
            en: "Tip: memorize the prefix table",
          },
          body: {
            ar: "/24 إلى /30 مضيفين وأقنعة وكتلًا؛ نصف أسئلة العنونة تنحل من الجدول مباشرة.",
            en: "/24 to /30 hosts, masks, blocks; half of addressing questions resolve straight from the table.",
          },
        },
      },
      {
        title: {
          ar: "طريقة الكتلة خطوة بخطوة",
          en: "Block-size method step by step",
        },
        paragraphs: {
          ar: [
            "لأي سؤال: (1) حدد الثمانية المثيرة حيث القناع ليس 255 ولا 0، (2) الكتلة = 256 - قيمة القناع، (3) الشبكات مضاعفات الكتلة، (4) شبكة العنوان أكبر مضاعف لا يتجاوزه، (5) البث = الشبكة التالية ناقص واحد، (6) المضيفون بينهما. مثال 10.20.30.200/27: قناع .224 كتلة 32، شبكات 192 و224، فالشبكة .192 والبث .223 والمضيفون .193-.222.",
            "تحقق دائمًا بحدود: هل البوابة داخل الشبكة؟ هل عنوان المضيف ليس شبكة ولا بثًا؟ هل جهازان في «نفس الشبكة» فعلًا بنفس القناع؟ أكثر أعطال العنونة تُرى بهذه الأسئلة الثلاثة.",
          ],
          en: [
            "Any question: (1) find the interesting octet where mask is neither 255 nor 0, (2) block = 256 - mask value, (3) networks are block multiples, (4) the address's network is the largest multiple not exceeding it, (5) broadcast = next network minus one, (6) hosts between. Example 10.20.30.200/27: mask .224 block 32, networks 192 and 224, so network .192, broadcast .223, hosts .193-.222.",
            "Always sanity-check bounds: is the gateway inside the subnet? Is the host address neither network nor broadcast? Are two 'same-network' hosts really so under the same mask? Most addressing faults show under these three questions.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "10.20.30.200/27  mask 255.255.255.224  block 32\nNetworks: ...160, 192, 224...  -> network 10.20.30.192\nBroadcast 10.20.30.223   Hosts 10.20.30.193 - 10.20.30.222",
          expectedOutput: "الشبكة: 10.20.30.192/27\nالمضيفون: 10.20.30.193 – 10.20.30.222\nالبث: 10.20.30.223",
          explanation: {
            ar: "مثال كامل بطريقة الكتلة.",
            en: "Full block-size example.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: /31 و/32 حالات خاصة",
            en: "Note: /31 and /32 special cases",
          },
          body: {
            ar: "/31 لروابط نقطة لنقطة بلا هدر (RFC 3021) و/32 عنوان مضيف وحيد للمسارات المضيفة؛ يعرفهما الامتحان تعرفًا.",
            en: "/31 for point-to-point without waste (RFC 3021), /32 a single host route; exam expects recognition.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء عنونة في الميدان",
          en: "Addressing errors in the field",
        },
        paragraphs: {
          ar: [
            "حاسوب بعنوان 169.254.x.x يعني فشل DHCP لا عطل إنترنت. بوابة خارج الشبكة الفرعية تعني لا خروج أبدًا مهما صح العنوان. قناع أوسع من شبكة الجيران يجعل الجهاز يظن البعيد محليًا فيرسل ARP بلا رد. عنوان مكرر لجهازين يسبب تقطعًا متناوبًا يصعب تتبعه.",
            "في IOS تتحقق بـshow ip interface brief للعناوين والحالة، وshow ip route للشبكات المتصلة مباشرة، وping للبوابة ثم لما بعدها بترتيب الطبقات.",
          ],
          en: [
            "A PC with 169.254.x.x means DHCP failure, not internet failure. A gateway outside the subnet means no exit ever, however correct the address. A mask wider than neighbors' makes the host think remote is local, ARPing into silence. A duplicate address causes alternating flakiness hard to trace.",
            "In IOS verify with show ip interface brief for addresses/state, show ip route for directly connected networks, and ping gateway then beyond in layer order.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip route connected\nC 192.168.10.0/26 is directly connected, GigabitEthernet0/0\nC 192.168.10.64/26 is directly connected, GigabitEthernet0/1",
          expectedOutput: "C 192.168.10.0/26 is directly connected, GigabitEthernet0/0\nC 192.168.10.64/26 is directly connected, GigabitEthernet0/1",
          explanation: {
            ar: "شبكات متصلة مباشرة تظهر تلقائيًا عند تفعيل الواجهات.",
            en: "Directly connected networks appear automatically when interfaces rise.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: APIPA ليست عنوانًا صالحًا للعمل",
            en: "Warning: APIPA is not a working address",
          },
          body: {
            ar: "169.254 يعني لا خادم DHCP أجاب؛ عالج السبب لا العنوان.",
            en: "169.254 means no DHCP server answered; fix the cause, not the address.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إسناد عنوان الشبكة أو البث لمضيف",
          en: "Mistake: assigning network/broadcast to a host",
        },
        body: {
          ar: "أول وآخر عنوان في الشبكة محجوزان دائمًا.",
          en: "First and last subnet addresses are always reserved.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة خارج الشبكة الفرعية",
          en: "Mistake: gateway outside the subnet",
        },
        body: {
          ar: "المضيف لا يستطيع الوصول لبوابة لا يراها محلية.",
          en: "A host cannot reach a gateway it does not see as local.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: الخلط بين 172.16 الخاصة و172.32 العامة",
          en: "Mistake: confusing private 172.16 with public 172.32",
        },
        body: {
          ar: "الخاصة 172.16-172.31 فقط (/12).",
          en: "Private is only 172.16-172.31 (/12).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب شبكة عنوان",
          en: "Exercise: compute an address's subnet",
        },
        prompt: {
          ar: "احسب الشبكة والبث ونطاق المضيفين للعنوان 172.16.40.77/26، واذكر أول وآخر مضيف وبوابة مقترحة.",
          en: "Compute network, broadcast, and host range for 172.16.40.77/26; give first/last host and a suggested gateway.",
        },
        requirements: {
          ar: [
            "استخدم طريقة الكتلة واعرض خطواتها.",
            "تحقق أن العنوان داخل النطاق.",
          ],
          en: [
            "Use block-size method showing steps.",
            "Verify the address lies in range.",
          ],
        },
        hint: {
          ar: "الكتلة 64 والشبكات مضاعفاتها.",
          en: "Block 64; networks are its multiples.",
        },
        solution: {
          language: "text",
          code: "Mask 255.255.255.192, block 64. Networks: 0,64,128,192.\n77 in network 172.16.40.64/26, broadcast 172.16.40.127\nHosts 172.16.40.65-126, gateway .65 (first usable)",
          explanation: {
            ar: "حساب متحقق منه: 77 بين 65 و126.",
            en: "Verified: 77 lies between 65 and 126.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قسم لستة أقسام",
          en: "Exercise: subnet for six departments",
        },
        prompt: {
          ar: "شبكة 10.30.0.0/24 تحتاج 6 شبكات فرعية متساوية لا تقل عن 25 مضيفًا لكل منها. اختر البادئة واكتب أول ثلاث شبكات ببواباتها وبثها.",
          en: "Network 10.30.0.0/24 needs 6 equal subnets of at least 25 hosts each. Choose the prefix and write the first three subnets with gateways and broadcasts.",
        },
        requirements: {
          ar: [
            "برر البادئة بعدد الشبكات والمضيفين.",
            "اذكر المضيفين المتاحين فعليًا.",
          ],
          en: [
            "Justify prefix by subnet/host counts.",
            "State actual usable hosts.",
          ],
        },
        hint: {
          ar: "/27 يعطي 8 شبكات و30 مضيفًا.",
          en: "/27 gives 8 subnets and 30 hosts.",
        },
        solution: {
          language: "text",
          code: "/27 (255.255.255.224): 8 subnets >= 6, 30 hosts >= 25.\n10.30.0.0/27 gw .1 bcast .31 | 10.30.0.32/27 gw .33 bcast .63\n10.30.0.64/27 gw .65 bcast .95",
          explanation: {
            ar: "بادئة واحدة تلبي الشرطين مع فائض شبكتين للنمو.",
            en: "One prefix meets both conditions with two spare subnets.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المضيفون = 2^بتات المضيف - 2 دائمًا.",
      "طريقة الكتلة تحل أي شبكة ذهنيًا.",
      "خاصة: 10/8 و172.16/12 و192.168/16.",
      "APIPA بصمة فشل DHCP.",
      "بوابة داخل الشبكة وبلا إسناد شبكة/بث.",
    ],
    takeawaysEn: [
      "Hosts = 2^host bits - 2, always.",
      "Block-size method solves any subnet mentally.",
      "Private: 10/8, 172.16/12, 192.168/16.",
      "APIPA fingerprints DHCP failure.",
      "Gateway inside subnet; never assign network/broadcast.",
    ],
    glossary: [
      {
        term: "CIDR",
        definition: {
          ar: "ترميز بادئة /24 بدل فئات جامدة.",
          en: "Prefix notation /24 replacing rigid classes.",
        },
      },
      {
        term: "Block Size",
        definition: {
          ar: "حجم كتلة الشبكة في الثمانية المثيرة.",
          en: "Subnet block size in the interesting octet.",
        },
      },
      {
        term: "Broadcast Address",
        definition: {
          ar: "عنوان بث آخر عنوان في الشبكة الفرعية.",
          en: "Last address of a subnet, for all hosts.",
        },
      },
      {
        term: "APIPA",
        definition: {
          ar: "عنوان ذاتي 169.254 عند فشل DHCP.",
          en: "Self-assigned 169.254 when DHCP fails.",
        },
      },
      {
        term: "Private Address",
        definition: {
          ar: "عنوان خاص لا يُوجَّه على الإنترنت.",
          en: "Address never routed on the internet.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA subnetting reference\n! /24=254 /25=126 /26=62 /27=30 /28=14 /30=2 hosts\n! 192.168.10.0/24 -> Sales .0/26 Eng .64/26 Srv .128/26\nshow ip interface brief\nshow ip route connected",
    quiz: [
      {
        questionAr: "مضيفون متاحون في /27؟",
        questionEn: "Usable hosts in a /27?",
        optionsAr: ["14", "30", "62", "126"],
        optionsEn: ["14", "30", "62", "126"],
        answer: 1,
        explanationAr: "2^5-2 = 30 مضيفًا.",
        explanationEn: "2^5-2 = 30 hosts.",
      },
      {
        questionAr: "شبكة العنوان 172.16.40.77/26 هي:",
        questionEn: "Network of 172.16.40.77/26 is:",
        optionsAr: [
          "172.16.40.0",
          "172.16.40.77",
          "172.16.40.64",
          "172.16.40.128",
        ],
        optionsEn: [
          "172.16.40.0",
          "172.16.40.77",
          "172.16.40.64",
          "172.16.40.128",
        ],
        answer: 2,
        explanationAr: "كتلة 64؛ 77 يقع بين 64 و127.",
        explanationEn: "Block 64; 77 lies between 64 and 127.",
      },
      {
        questionAr: "أي عنوان خاص؟",
        questionEn: "Which address is private?",
        optionsAr: ["172.32.5.5", "8.8.8.8", "203.0.113.5", "192.168.5.5"],
        optionsEn: ["172.32.5.5", "8.8.8.8", "203.0.113.5", "192.168.5.5"],
        answer: 3,
        explanationAr: "192.168/16 خاصة و172.32 خارج /12 الخاصة.",
        explanationEn: "192.168/16 is private; 172.32 is outside private /12.",
      },
      {
        questionAr: "حاسوب بعنوان 169.254.10.20 يعني غالبًا:",
        questionEn: "A PC with 169.254.10.20 usually means:",
        optionsAr: [
          "فشل DHCP فعيّن APIPA لنفسه",
          "اتصال سليم",
          "عنوان عام جديد",
          "بوابة مزدوجة",
        ],
        optionsEn: [
          "DHCP failed; self-assigned APIPA",
          "Healthy connection",
          "New public address",
          "Dual gateway",
        ],
        answer: 0,
        explanationAr: "APIPA بصمة غياب رد DHCP.",
        explanationEn: "APIPA fingerprints absent DHCP replies.",
      },
    ],
  },
  {
    slug: "vlsm-address-planning",
    titleAr:
      "التقسيم متغير الطول (VLSM) وتخطيط العنونة الموثق (Address Planning)",
    titleEn:
      "Variable-length subnet masking (VLSM) and documented address planning",
    summaryAr:
      "من التقسيم المتساوي المهدر إلى VLSM الاقتصادي: ترتيب الاحتياجات تنازليًا، تقسيم شبكة واحدة لأقسام مختلفة الأحجام وروابط نقطة لنقطة بلا تداخل، توثيق خطة عنونة كاملة للشركة، وملخص المسارات (Route Summarization) الذي يمهّد للتوجيه.",
    summaryEn:
      "From wasteful equal subnetting to economical VLSM: sorting needs descending, carving one network for differently sized departments and point-to-point links without overlap, documenting a complete company address plan, and route summarization that prepares for routing.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درس عنونة IPv4 والتقسيم الفرعي السابق إلزامي."],
    prerequisitesEn: ["Previous IPv4 subnetting lesson is mandatory."],
    objectivesAr: [
      "تطبيق VLSM بترتيب تنازلي دون تداخل أو هدر كبير.",
      "تخصيص /30 أو /31 لروابط نقطة لنقطة.",
      "توثيق خطة عنونة ببوابات ونطاقات وبث واحتياطي.",
      "تلخيص شبكات متجاورة في مسار واحد.",
      "كشف تداخل شبكتين فرعيتين حسابيًا.",
    ],
    objectivesEn: [
      "Apply VLSM descending without overlap or major waste.",
      "Allocate /30 or /31 for point-to-point links.",
      "Document an address plan with gateways, ranges, broadcasts, reserve.",
      "Summarize adjacent subnets into one route.",
      "Detect subnet overlap arithmetically.",
    ],
    explanationAr: [
      "التقسيم المتساوي يهدر: قسم خوادم من 10 أجهزة في /26 يهدر 52 عنوانًا، ورابط موجّهين في /24 يهدر 252. VLSM يقسم الشبكة الواحدة بأقنعة مختلفة حسب الحاجة الفعلية، فيكفي عنوان واحد لشبكة كاملة متنوعة. القاعدة الذهبية: رتّب الاحتياجات من الأكبر إلى الأصغر وخصّص بالتتابع، لأن الكبير يحتاج كتلة محاذاة لا يجدها بعد تفتيت الصغار للمساحة.",
      "مثال متحقق منه: 192.168.50.0/24 لأقسام 60 و28 و12 مضيفًا ورابط موجّهين. الأكبر 60 يحتاج /26 (62) فيأخذ .0-.63، ثم 28 يحتاج /27 (30) فيأخذ .64-.95، ثم 12 يحتاج /28 (14) فيأخذ .96-.111، ثم الرابط /30 فيأخذ .112-.115. يتبقى .116-.255 احتياطي نمو موثق، بلا أي تداخل.",
      "خطة العنونة وثيقة حية: لكل شبكة فرعية الغرض والبادئة والبوابة ونطاق المضيفين والبث وVLAN المقابلة والاحتياطي. بلا توثيق يتحول كل توسع إلى تخمين وتداخل وعناوين مكررة. الخطة الجيدة تجعل إضافة قسم جديد عملية حسابية لا مغامرة.",
      "ملخص المسارات (Summarization) يجمع شبكات متجاورة متفقة في بتات عليا في إعلان واحد: الشبكات 192.168.10.0/26 و.64/26 و.128/26 و.192/26 تُلخّص 192.168.10.0/24. التخطيط المتجاور منذ البداية يجعل جداول التوجيه أصغر وأسرع، وهو فن يظهر في OSPF والمسارات الثابتة لاحقًا.",
    ],
    explanationEn: [
      "Equal subnetting wastes: a 10-device server segment in a /26 wastes 52 addresses; a router link in a /24 wastes 252. VLSM carves one network with different masks per real need, fitting a whole varied network in one block. Golden rule: sort needs largest-first and allocate sequentially, because big blocks need alignment that small-first carving destroys.",
      "Verified example: 192.168.50.0/24 for 60, 28, 12 hosts and a router link. Largest 60 needs /26 (62) taking .0-.63, then 28 needs /27 (30) taking .64-.95, then 12 needs /28 (14) taking .96-.111, then the link /30 taking .112-.115. Remaining .116-.255 is documented growth reserve, zero overlap.",
      "The address plan is a living document: per subnet, purpose, prefix, gateway, host range, broadcast, matching VLAN, and reserve. Without documentation every expansion becomes guessing, overlap, and duplicates. A good plan makes adding a department arithmetic, not adventure.",
      "Route summarization merges adjacent subnets sharing high bits into one advertisement: 192.168.10.0/26, .64/26, .128/26, .192/26 summarize to 192.168.10.0/24. Contiguous planning from the start keeps routing tables smaller and faster—an art resurfacing in OSPF and static routes.",
    ],
    sections: [
      {
        title: { ar: "خطة VLSM كاملة للفرع", en: "Complete branch VLSM plan" },
        paragraphs: {
          ar: [
            "فرع الشركة باحتياجات: مبيعات 50، هندسة 25، خوادم 10، إدارة 6، رابط WAN لموجّهين. من 10.40.0.0/24: مبيعات /26 في .0، هندسة /27 في .64، خوادم /28 في .96، إدارة /29 في .112 (6 مضيفين)، رابط /30 في .120. احتياطي .124-.255.",
            "تحقق المحاذاة: كل شبكة تبدأ عند مضاعف حجم كتلتها — /27 عند مضاعفات 32 و/28 عند مضاعفات 16 و/29 عند مضاعفات 8 و/30 عند مضاعفات 4. بداية غير محاذاة تعني حسابًا خاطئًا مهما بدا منطقيًا.",
          ],
          en: [
            "Branch needs: sales 50, engineering 25, servers 10, management 6, WAN router link. From 10.40.0.0/24: sales /26 at .0, engineering /27 at .64, servers /28 at .96, management /29 at .112 (6 hosts), link /30 at .120. Reserve .124-.255.",
            "Check alignment: each subnet starts at a multiple of its block size—/27 at multiples of 32, /28 of 16, /29 of 8, /30 of 4. A misaligned start means wrong math however logical it looks.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "10.40.0.0/24 VLSM plan (largest first)\nSales 50       10.40.0.0/26    gw .1    bcast .63   (62 hosts)\nEngineering 25 10.40.0.64/27   gw .65   bcast .95   (30 hosts)\nServers 10     10.40.0.96/28   gw .97   bcast .111  (14 hosts)\nMgmt 6         10.40.0.112/29  gw .113  bcast .119  (6 hosts)\nWAN link 2     10.40.0.120/30  .121/.122 bcast .123 (2 hosts)\nReserve        10.40.0.124 - 10.40.0.255",
          expectedOutput: "Sales /26 (62) | Engineering /27 (30) | Servers /28 (14)\nMgmt /29 (6) | WAN /30 (2) | احتياطي .124–.255",
          explanation: {
            ar: "خطة VLSM متحقق منها بمحاذاة كتل صحيحة.",
            en: "Verified VLSM plan with correct block alignment.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي بادئة لأي حاجة؟",
            en: "Decision: which prefix for which need?",
          },
          headers: {
            ar: ["المضيفون المطلوبون", "البادئة", "المتاح"],
            en: ["Hosts needed", "Prefix", "Available"],
          },
          rows: [
            {
              cellsAr: ["50-62", "/26", "62"],
              cellsEn: ["50-62", "/26", "62"],
            },
            {
              cellsAr: ["25-30", "/27", "30"],
              cellsEn: ["25-30", "/27", "30"],
            },
            {
              cellsAr: ["13-14", "/28", "14"],
              cellsEn: ["13-14", "/28", "14"],
            },
            { cellsAr: ["5-6", "/29", "6"], cellsEn: ["5-6", "/29", "6"] },
            {
              cellsAr: ["2 (رابط)", "/30 أو /31", "2"],
              cellsEn: ["2 (link)", "/30 or /31", "2"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأكبر أولًا دائمًا",
            en: "Tip: largest first, always",
          },
          body: {
            ar: "ترتيب تنازلي قبل أي تخصيص يمنع التفتيت والتداخل معًا.",
            en: "Descending order before allocating prevents fragmentation and overlap together.",
          },
        },
      },
      {
        title: { ar: "كشف التداخل والهدر", en: "Detecting overlap and waste" },
        paragraphs: {
          ar: [
            "شبكتان متداخلتان إن تقاطع نطاقاهما: 192.168.10.0/25 تغطي .0-.127 فتتداخل مع .64/26 داخلها. IOS يرفض عنوان واجهة يتداخل مع واجهة أخرى برسالة overlaps، وهي حماية تنقذك من خطة خاطئة. حسابيًا: قارن بداية ونهاية كل نطاق قبل التخصيص.",
            "الهدر المقبول هامش نمو مخطط (20-30%)، والهدر المرفوض كتل ضخمة لأقسام صغيرة بلا سبب. راجع الخطة سنويًا: أقسام تكبر وأخرى تنكمش والعناوين مورد يُدار.",
          ],
          en: [
            "Two subnets overlap if ranges intersect: 192.168.10.0/25 covers .0-.127, overlapping .64/26 inside it. IOS rejects an interface address overlapping another with an 'overlaps' message—protection from a wrong plan. Arithmetically: compare each range's start and end before allocating.",
            "Acceptable waste is planned growth margin (20-30%); unacceptable waste is huge blocks for tiny segments without reason. Review the plan yearly: departments grow and shrink, and addresses are a managed resource.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config-if)# ip address 192.168.10.65 255.255.255.192\n% 192.168.10.64 overlaps with GigabitEthernet0/0\n! IOS refuses overlapping interface subnets",
          expectedOutput: "% 192.168.10.64 overlaps with GigabitEthernet0/0\nيرفض IOS العنوان ولا يُطبَّق على الواجهة",
          explanation: {
            ar: "رسالة رفض التداخل في IOS.",
            en: "IOS overlap rejection message.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تداخل صامت بين موقعين",
            en: "Warning: silent overlap between sites",
          },
          body: {
            ar: "موقعان بنفس الشبكة الخاصة يعملان حتى يُربطا بـVPN فينهار التوجيه؛ نسّق الخطة مركزيًا.",
            en: "Two sites with the same private network work until VPN-linked, then routing collapses; coordinate the plan centrally.",
          },
        },
      },
      {
        title: { ar: "التلخيص من الخطة", en: "Summarization from the plan" },
        paragraphs: {
          ar: [
            "لأن أقسام الفرع داخل 10.40.0.0/24 متجاورة، يعلن موجّه الفرع للمقر مسارًا واحدًا 10.40.0.0/24 بدل خمسة مسارات. لو كانت الأقسام مبعثرة عبر نطاقات بعيدة لاستحال التلخيص وتضخم الجدول. التخطيط الجيد اليوم توجيه بسيط غدًا.",
            "التلخيص الأوسع من الحقيقة خطر: إعلان /16 بينما تملك /24 واحدة يجذب حركة لعناوين لا تملكها فتضيع. لخّص ما تملكه فعلًا فقط.",
          ],
          en: [
            "Because branch departments sit contiguously inside 10.40.0.0/24, the branch router advertises one 10.40.0.0/24 route to HQ instead of five. Scattered departments would make summarization impossible and tables fat. Good planning today is simple routing tomorrow.",
            "Over-summarizing is dangerous: advertising a /16 while owning one /24 attracts traffic for addresses you do not own, black-holing it. Summarize only what you actually own.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch subnets: 10.40.0.0/26, .64/27, .96/28, .112/29, .120/30\nSummary to HQ:  10.40.0.0/24  (one route instead of five)",
          expectedOutput: "مسار واحد 10.40.0.0/24 يلخّص شبكات الفرع الخمس\nبدل خمسة مسارات منفصلة نحو HQ",
          explanation: {
            ar: "تلخيص أقسام الفرع في مسار واحد.",
            en: "Summarizing branch departments into one route.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التلخيص يحتاج تجاورًا",
            en: "Note: summarization needs contiguity",
          },
          body: {
            ar: "بتات عليا مشتركة وحدود محاذاة شرطا أي ملخص صحيح.",
            en: "Shared high bits and aligned boundaries condition every valid summary.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بالأصغر",
          en: "Mistake: starting with the smallest",
        },
        body: {
          ar: "الصغار يفتتون المساحة فلا يجد الكبير كتلة محاذاة.",
          en: "Small blocks fragment space; the large one finds no aligned block.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: بداية غير محاذاة", en: "Mistake: misaligned start" },
        body: {
          ar: "/27 تبدأ عند مضاعفات 32 فقط لا عند .80 مثلًا.",
          en: "A /27 starts only at multiples of 32, never at .80.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: بلا احتياطي موثق",
          en: "Mistake: no documented reserve",
        },
        body: {
          ar: "خطة ممتلئة تمامًا تخنق أول توسع.",
          en: "A completely full plan chokes the first expansion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: VLSM من الصفر",
          en: "Exercise: VLSM from scratch",
        },
        prompt: {
          ar: "من 192.168.50.0/24 خصّص لأقسام 60 و28 و12 مضيفًا ورابط موجّهين، ببوابات وبث واحتياطي، وتحقق من عدم التداخل.",
          en: "From 192.168.50.0/24 allocate for 60, 28, 12 hosts and a router link, with gateways, broadcasts, reserve; verify no overlap.",
        },
        requirements: {
          ar: ["ترتيب تنازلي معلن.", "فحص محاذاة كل بداية."],
          en: ["Declared descending order.", "Alignment check per start."],
        },
        hint: {
          ar: "60 يحتاج /26 و28 يحتاج /27.",
          en: "60 needs /26; 28 needs /27.",
        },
        solution: {
          language: "text",
          code: "60 -> 192.168.50.0/26 gw .1 bcast .63\n28 -> 192.168.50.64/27 gw .65 bcast .95\n12 -> 192.168.50.96/28 gw .97 bcast .111\nlink -> 192.168.50.112/30 (.113/.114) bcast .115\nReserve .116-.255, ranges disjoint and aligned.",
          explanation: {
            ar: "الحل المتحقق منه في شرح الدرس نفسه.",
            en: "The verified solution from the lesson body.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لخّص أربع شبكات",
          en: "Exercise: summarize four subnets",
        },
        prompt: {
          ar: "لخّص الشبكات 172.16.8.0/24 و172.16.9.0/24 و172.16.10.0/24 و172.16.11.0/24 في مسار واحد، وبيّن لماذا لا يصح ضم 172.16.12.0/24 للملخص نفسه.",
          en: "Summarize 172.16.8.0/24, 172.16.9.0/24, 172.16.10.0/24, 172.16.11.0/24 into one route; explain why 172.16.12.0/24 cannot join the same summary.",
        },
        requirements: {
          ar: ["اذكر البادئة الملخصة.", "اشرح حد المحاذاة."],
          en: ["Give the summary prefix.", "Explain the alignment boundary."],
        },
        hint: {
          ar: "أربع شبكات /24 متجاورة محاذاة تصبح /22.",
          en: "Four aligned adjacent /24s become a /22.",
        },
        solution: {
          language: "text",
          code: "172.16.8.0/22 covers .8.0-.11.255 (block of 4 in 3rd octet, aligned at 8).\n172.16.12.0 starts the next /22 block (12-15), so it cannot join.",
          explanation: {
            ar: "الملخص /22 محاذى عند 8 ولا يعبر حد الكتلة.",
            en: "The /22 aligns at 8 and cannot cross its block boundary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VLSM: أقنعة مختلفة لحاجات مختلفة بلا هدر.",
      "الأكبر أولًا ومحاذاة كتل دائمًا.",
      "خطة موثقة ببوابات واحتياطي وثيقة حية.",
      "التجاور المخطط يتيح تلخيص المسارات.",
      "لخّص ما تملكه فقط لا أوسع.",
    ],
    takeawaysEn: [
      "VLSM: different masks for different needs, minimal waste.",
      "Largest first, block alignment always.",
      "Documented plan with gateways and reserve is a living doc.",
      "Planned contiguity enables route summarization.",
      "Summarize only what you own, never wider.",
    ],
    glossary: [
      {
        term: "VLSM",
        definition: {
          ar: "تقسيم فرعي متغير الطول بأقنعة مختلفة.",
          en: "Variable-length subnet masking with mixed masks.",
        },
      },
      {
        term: "Summarization",
        definition: {
          ar: "تلخيص شبكات متجاورة في مسار واحد.",
          en: "Merging adjacent subnets into one route.",
        },
      },
      {
        term: "Alignment",
        definition: {
          ar: "بدء الشبكة عند مضاعف حجم كتلتها.",
          en: "Subnet starting at a multiple of its block size.",
        },
      },
      {
        term: "Overlap",
        definition: {
          ar: "تداخل نطاقي شبكتين فرعيتين.",
          en: "Intersecting ranges of two subnets.",
        },
      },
      {
        term: "Address Plan",
        definition: {
          ar: "خطة عنونة موثقة للشبكة كلها.",
          en: "Documented addressing plan for the whole network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA VLSM plan\n! 192.168.50.0/24: /26 .0  /27 .64  /28 .96  /30 .112\n! Reserve .116-.255 documented for growth\nshow ip route",
    quiz: [
      {
        questionAr: "أول خطوة في VLSM صحيحة:",
        questionEn: "First correct VLSM step:",
        optionsAr: [
          "تخصيص الرابط الأصغر",
          "اختيار /24 للجميع",
          "ترتيب الاحتياجات تنازليًا",
          "حذف الاحتياطي",
        ],
        optionsEn: [
          "Allocate the smallest link",
          "Choose /24 for all",
          "Sort needs descending",
          "Delete the reserve",
        ],
        answer: 2,
        explanationAr: "الأكبر أولًا يحفظ المحاذاة.",
        explanationEn: "Largest first preserves alignment.",
      },
      {
        questionAr: "قسم 28 مضيفًا يحتاج بادئة:",
        questionEn: "A 28-host department needs prefix:",
        optionsAr: ["/26", "/28", "/29", "/27"],
        optionsEn: ["/26", "/28", "/29", "/27"],
        answer: 3,
        explanationAr: "/27 تعطي 30 مضيفًا فتكفي 28.",
        explanationEn: "/27 gives 30 hosts, covering 28.",
      },
      {
        questionAr: "أي بداية صالحة لشبكة /27؟",
        questionEn: "Which start is valid for a /27?",
        optionsAr: [
          "192.168.1.96",
          "192.168.1.80",
          "192.168.1.100",
          "192.168.1.120",
        ],
        optionsEn: [
          "192.168.1.96",
          "192.168.1.80",
          "192.168.1.100",
          "192.168.1.120",
        ],
        answer: 0,
        explanationAr: "مضاعفات 32: 0،32،64،96،128.",
        explanationEn: "Multiples of 32: 0, 32, 64, 96, 128.",
      },
      {
        questionAr: "تلخيص .0/26 و.64/26 و.128/26 و.192/26 داخل 192.168.10 هو:",
        questionEn:
          "Summary of .0/26, .64/26, .128/26, .192/26 in 192.168.10 is:",
        optionsAr: [
          "192.168.10.0/25",
          "192.168.10.0/24",
          "192.168.10.0/26",
          "192.168.0.0/16",
        ],
        optionsEn: [
          "192.168.10.0/25",
          "192.168.10.0/24",
          "192.168.10.0/26",
          "192.168.0.0/16",
        ],
        answer: 1,
        explanationAr: "أربعة أرباع /26 تكمل /24 كاملة.",
        explanationEn: "Four /26 quarters complete the /24.",
      },
    ],
  },
  {
    slug: "ipv6-addressing-slaac",
    titleAr:
      "عنونة IPv6: أنواع العناوين (Address Types) والتهيئة الذاتية (SLAAC) واكتشاف الجيران (NDP)",
    titleEn: "IPv6 addressing: address types, SLAAC, and neighbor discovery",
    summaryAr:
      "الجيل الجديد بلا NAT: بنية 128 بت واختصارات الكتابة، عناوين عالمية أحادية (Global Unicast) وربط محلي (Link-Local) وفريدة محلية (Unique Local) ومتعددة البث (Multicast)، EUI-64، التهيئة الذاتية SLAAC مع DHCPv6، وبروتوكول اكتشاف الجيران بديل ARP وإعلانات الموجّه.",
    summaryEn:
      "The new generation without NAT: 128-bit structure and notation shortcuts, global unicast, link-local, unique local, and multicast addresses, EUI-64, SLAAC self-configuration with DHCPv6, and Neighbor Discovery replacing ARP with router advertisements.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["دروس عنونة IPv4 وVLSM السابقة."],
    prerequisitesEn: ["Previous IPv4 addressing and VLSM lessons."],
    objectivesAr: [
      "كتابة عنوان IPv6 مختصرًا وفك اختصاره بدقة.",
      "التمييز بين أنواع العناوين ونطاقاتها.",
      "حساب معرف واجهة EUI-64 من عنوان MAC.",
      "شرح SLAAC وDAD وإعلانات الموجّه وDHCPv6.",
      "تهيئة IPv6 على موجّه والتحقق منها.",
    ],
    objectivesEn: [
      "Compress and expand IPv6 addresses accurately.",
      "Distinguish address types and scopes.",
      "Compute an EUI-64 interface ID from a MAC.",
      "Explain SLAAC, DAD, router advertisements, DHCPv6.",
      "Configure IPv6 on a router and verify.",
    ],
    explanationAr: [
      "عنوان IPv6 ‏128 بتًا في ثماني مجموعات سداسية عشرية. قواعد الاختصار: احذف الأصفار البادئة في كل مجموعة، واستبدل أطول سلسلة مجموعات صفرية متتالية بـ:: مرة واحدة فقط. مثال 2001:0db8:0000:0000:0000:ff00:0042:8329 يصبح 2001:db8::ff00:42:8329. البادئة القياسية للشبكة الفرعية /64 مهما كبرت، لأن النصف الثاني معرف واجهة.",
      "الأنواع: عالمية أحادية (Global Unicast) تبدأ 2000::/3 وهي العامة القابلة للتوجيه عالميًا، وربط محلي (Link-Local) ‏fe80::/10 لكل واجهة تلقائيًا ولا تعبر الموجّه أبدًا وتستخدم للجيران والبوابة، وفريدة محلية (Unique Local) ‏fc00::/7 عمليًا fd00::/8 نظير الخاصة في IPv4، ومتعددة البث (Multicast) ‏ff00::/8 لمجموعات بدل البث العام الملغي، وحلقي ::1، وغير محدد ::.",
      "التهيئة الذاتية (SLAAC): يرسل الموجّه إعلان موجّه (Router Advertisement) فيه بادئة الشبكة، فيركّب الجهاز عنوانه: بادئة + معرف واجهة من EUI-64 أو عشوائي للخصوصية، ثم يتحقق من عدم التكرار بكشف العنوان المكرر (DAD) عبر رسالة طلب جار. DHCPv6 قد يكمل بمعلومات كخادم DNS (بلا حالة Stateless) أو يعيّن العناوين كاملة (بحالة Stateful)، لكن البوابة تأتي دائمًا من إعلان الموجّه لا من DHCPv6.",
      "اكتشاف الجيران (Neighbor Discovery Protocol) بديل ARP بلا بث عام: طلب جار (Neighbor Solicitation) لعنوان متعدد بث مستهدف، ورد جار (Neighbor Advertisement) بعنوان MAC، وطلب موجّه وإعلانه للبوابة والبادئات. كل ذلك برسائل ICMPv6، فحظر ICMPv6 كليًا في جدار ناري يكسر IPv6 نفسه.",
    ],
    explanationEn: [
      "IPv6 is 128 bits in eight hexadecimal groups. Compression: drop leading zeros per group, replace the longest run of zero groups with :: once only. Example 2001:0db8:0000:0000:0000:ff00:0042:8329 becomes 2001:db8::ff00:42:8329. The standard subnet prefix is /64 however large, because the second half is the interface ID.",
      "Types: global unicast 2000::/3, publicly routable; link-local fe80::/10 automatic per interface, never crossing routers, used for neighbors and gateway; unique local fc00::/7, practically fd00::/8, the private analogue; multicast ff00::/8 for groups replacing abolished broadcast; loopback ::1; unspecified ::.",
      "SLAAC: the router sends a Router Advertisement with the network prefix; the host builds its address—prefix plus interface ID from EUI-64 or randomized for privacy—then checks uniqueness via Duplicate Address Detection with a Neighbor Solicitation. DHCPv6 may add DNS info (stateless) or assign full addresses (stateful), but the gateway always comes from the router advertisement, never DHCPv6.",
      "Neighbor Discovery replaces ARP without broadcast: Neighbor Solicitation to a solicited-node multicast, Neighbor Advertisement with the MAC, Router Solicitation/Advertisement for gateway and prefixes. All via ICMPv6—blocking ICMPv6 wholesale in a firewall breaks IPv6 itself.",
    ],
    sections: [
      {
        title: { ar: "EUI-64 خطوة بخطوة", en: "EUI-64 step by step" },
        paragraphs: {
          ar: [
            "من MAC ‏00:1A:2B:3C:4D:5E: اقسم النصفين وأدخل FF:FE في المنتصف فيصبح 001A:2BFF:FE3C:4D5E، ثم اقلب البت السابع في الثمانية الأولى (00 تصبح 02) فينتج معرف الواجهة 021A:2BFF:FE3C:4D5E. مع بادئة 2001:db8:10:1::/64 يصبح العنوان الكامل 2001:db8:10:1:21a:2bff:fe3c:4d5e.",
            "الأنظمة الحديثة تفضل معرفات عشوائية مؤقتة للخصوصية بدل EUI-64 المكشوف، لكن الامتحان يختبر EUI-64 حسابيًا والرابط المحلي المشتق منه غالبًا.",
          ],
          en: [
            "From MAC 00:1A:2B:3C:4D:5E: split halves, insert FF:FE in the middle giving 001A:2BFF:FE3C:4D5E, flip the seventh bit of the first octet (00 becomes 02) yielding interface ID 021A:2BFF:FE3C:4D5E. With prefix 2001:db8:10:1::/64 the full address is 2001:db8:10:1:21a:2bff:fe3c:4d5e.",
            "Modern systems prefer randomized temporary IDs for privacy over exposed EUI-64, but the exam tests EUI-64 arithmetic and link-locals derived from it.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "MAC 00:1A:2B:3C:4D:5E\nInsert FFFE:   001A:2BFF:FE3C:4D5E\nFlip bit 7:    021A:2BFF:FE3C:4D5E  (interface ID)\nLink-local:    fe80::21a:2bff:fe3c:4d5e\nGlobal /64:    2001:db8:10:1:21a:2bff:fe3c:4d5e",
          expectedOutput: "معرّف الواجهة: 021A:2BFF:FE3C:4D5E\nLink-local: fe80::21a:2bff:fe3c:4d5e\nالعالمي: 2001:db8:10:1:21a:2bff:fe3c:4d5e",
          explanation: {
            ar: "اشتقاق EUI-64 متحقق منه خطوة بخطوة.",
            en: "Verified EUI-64 derivation step by step.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نوع عنوان لأي غرض؟",
            en: "Decision: which address type for which purpose?",
          },
          headers: {
            ar: ["الغرض", "النوع", "النطاق"],
            en: ["Purpose", "Type", "Range"],
          },
          rows: [
            {
              cellsAr: ["إنترنت عام", "عالمية أحادية", "2000::/3"],
              cellsEn: ["Public internet", "Global unicast", "2000::/3"],
            },
            {
              cellsAr: ["جيران وبوابة محلية", "ربط محلي", "fe80::/10"],
              cellsEn: [
                "Neighbors and local gateway",
                "Link-local",
                "fe80::/10",
              ],
            },
            {
              cellsAr: ["شبكة داخلية بلا إنترنت", "فريدة محلية", "fd00::/8"],
              cellsEn: ["Internal-only network", "Unique local", "fd00::/8"],
            },
            {
              cellsAr: ["مجموعة أجهزة", "متعددة البث", "ff00::/8"],
              cellsEn: ["Group of devices", "Multicast", "ff00::/8"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: :: مرة واحدة فقط", en: "Tip: :: only once" },
          body: {
            ar: "استعمال :: مرتين يجعل فك العنوان غامضًا وممنوعًا.",
            en: "Using :: twice makes expansion ambiguous and is forbidden.",
          },
        },
      },
      {
        title: {
          ar: "تهيئة IPv6 على الموجّه",
          en: "Configuring IPv6 on the router",
        },
        paragraphs: {
          ar: [
            "فعّل التوجيه أولًا بـipv6 unicast-routing، ثم عنوان واجهة بصيغة بادئة/64 مع eui-64 أو عنوان كامل، فيتولد رابط محلي تلقائيًا وتبدأ إعلانات الموجّه. تحقق بـshow ipv6 interface brief وshow ipv6 route وping لعنوان رابط محلي مع تحديد الواجهة الخارجة لأن الرابط المحلي وحده غامض بين الواجهات.",
            "ازدواج المكدس (Dual Stack) تشغيل IPv4 وIPv6 معًا على الواجهات نفسها وهو طريق الانتقال العملي، مقابل أنفاق ترجمة عند الحاجة. شبكة الشركة ستصبح مزدوجة تدريجيًا.",
          ],
          en: [
            "Enable routing first with ipv6 unicast-routing, then an interface address as prefix/64 with eui-64 or full address; a link-local auto-generates and router advertisements begin. Verify with show ipv6 interface brief, show ipv6 route, and ping a link-local specifying the exit interface because link-local alone is ambiguous across interfaces.",
            "Dual stack runs IPv4 and IPv6 together on the same interfaces—the practical migration path, versus tunnels/translation when needed. The company network becomes dual gradually.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# ipv6 unicast-routing\nHQ-R1(config)# interface gigabitEthernet0/0\nHQ-R1(config-if)# ipv6 address 2001:db8:10:1::1/64\nHQ-R1(config-if)# ipv6 address fe80::1 link-local\nHQ-R1(config-if)# no shutdown\nHQ-R1# show ipv6 interface brief\nHQ-R1# ping fe80::2%GigabitEthernet0/0",
          expectedOutput: "Gi0/0 [up/up]\n  FE80::1\n  2001:DB8:10:1::1\nping fe80::2%GigabitEthernet0/0 ← !!!!! (نجاح 100%)",
          explanation: {
            ar: "تهيئة IPv6 كاملة مع رابط محلي يدوي سهل التذكر للبوابة.",
            en: "Full IPv6 config with a memorable manual link-local gateway.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البوابة رابط محلي غالبًا",
            en: "Note: gateway is usually link-local",
          },
          body: {
            ar: "الأجهزة تتعلم بوابتها عنوان رابط محلي من إعلان الموجّه، وهو ثابت حتى لو تغيرت البادئة العالمية.",
            en: "Hosts learn their gateway as a link-local from the RA, stable even if the global prefix changes.",
          },
        },
      },
      {
        title: { ar: "SLAAC مقابل DHCPv6", en: "SLAAC versus DHCPv6" },
        paragraphs: {
          ar: [
            "أعلام إعلان الموجّه تقرر: بلا أعلام SLAAC خالص مع DNS عبر RDNSS أو DHCPv6 بلا حالة، وعلم O يعني معلومات إضافية من DHCPv6، وعلم M يعني عناوين بحالة من DHCPv6. المؤسسات التي تريد سجل عناوين مركزيًا تختار بحالة، والبساطة تختار SLAAC.",
            "في كل الحالات DAD يسبق استعمال أي عنوان، وتكرار عنوان يظهر في سجلات الجهاز ويفشل التهيئة بصمت أحيانًا فابحث عنه عند غياب عنوان متوقع.",
          ],
          en: [
            "RA flags decide: no flags means pure SLAAC with DNS via RDNSS or stateless DHCPv6, O flag means other info from DHCPv6, M flag means stateful DHCPv6 addresses. Enterprises wanting central address records choose stateful; simplicity chooses SLAAC.",
            "In all cases DAD precedes using any address; a duplicate appears in host logs and sometimes fails configuration silently—check it when an expected address is missing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "RA flags:  M=0 O=0 -> SLAAC only\n           M=0 O=1 -> SLAAC + stateless DHCPv6 (DNS)\n           M=1     -> stateful DHCPv6 addresses (+ RA gateway)",
          expectedOutput: "M=0 O=0 ← SLAAC فقط\nM=0 O=1 ← SLAAC + DNS من DHCPv6 عديم الحالة\nM=1 ← عناوين DHCPv6 ذات حالة + بوابة من RA",
          explanation: {
            ar: "أعلام الإعلان تقرر طريقة التهيئة.",
            en: "RA flags decide the configuration method.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحظر ICMPv6 كليًا",
            en: "Warning: never block ICMPv6 wholesale",
          },
          body: {
            ar: "NDP وDAD وإعلانات الموجّه كلها ICMPv6؛ حظرها يكسر العنونة نفسها.",
            en: "NDP, DAD, and RAs are all ICMPv6; blocking them breaks addressing itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: :: مرتين في عنوان",
          en: "Mistake: :: twice in one address",
        },
        body: {
          ar: "غموض فك ممنوع؛ اختر أطول سلسلة أصفار واحدة.",
          en: "Ambiguous expansion is forbidden; pick the single longest zero run.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة من DHCPv6",
          en: "Mistake: gateway from DHCPv6",
        },
        body: {
          ar: "البوابة من إعلان الموجّه دائمًا لا من DHCPv6.",
          en: "Gateway always from RA, never DHCPv6.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: رابط محلي يعبر الموجّه",
          en: "Mistake: link-local crossing a router",
        },
        body: {
          ar: "fe80 يعيش داخل الرابط الواحد فقط.",
          en: "fe80 lives on one link only.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: اختصر وفك", en: "Exercise: compress and expand" },
        prompt: {
          ar: "اختصر 2001:0db8:0000:0000:0001:0000:0000:0001 وفك اختصار fe80::1 و2001:db8:10::/64 إلى صيغة كاملة، مع تعليل اختيار موضع ::.",
          en: "Compress 2001:0db8:0000:0000:0001:0000:0000:0001 and expand fe80::1 and 2001:db8:10::/64 fully, justifying :: placement.",
        },
        requirements: {
          ar: [
            "اذكر عدد المجموعات في الفك الكامل.",
            "نبه لتعادل سلسلتي أصفار إن وجد.",
          ],
          en: [
            "State group count in full expansion.",
            "Note tied zero runs if present.",
          ],
        },
        hint: {
          ar: "عند التعادل اختر السلسلة الأولى يسارًا اصطلاحًا.",
          en: "On ties, choose the leftmost run by convention.",
        },
        solution: {
          language: "text",
          code: "2001:db8::1:0:0:1  (first zero run of 2 chosen; tie broken leftmost)\nfe80::1 = fe80:0000:0000:0000:0000:0000:0000:0001\n2001:db8:10:: = 2001:0db8:0010:0000:0000:0000:0000:0000",
          explanation: {
            ar: "اختصار وفك متحقق منهما بعدّ المجموعات الثماني.",
            en: "Verified compression/expansion by counting eight groups.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: EUI-64 ورابط محلي",
          en: "Exercise: EUI-64 and link-local",
        },
        prompt: {
          ar: "احسب معرف واجهة EUI-64 والرابط المحلي لجهاز MAC ‏00:1A:2B:3C:4D:5E، ثم عنوانه العالمي ببادئة 2001:db8:20:2::/64.",
          en: "Compute EUI-64 interface ID and link-local for MAC 00:1A:2B:3C:4D:5E, then its global address with prefix 2001:db8:20:2::/64.",
        },
        requirements: {
          ar: ["اعرض إدخال FFFE وقلب البت.", "اكتب العناوين مختصرة صحيحة."],
          en: [
            "Show FFFE insertion and bit flip.",
            "Write correctly compressed addresses.",
          ],
        },
        hint: {
          ar: "00 تصبح 02 بعد قلب البت السابع.",
          en: "00 becomes 02 after flipping bit seven.",
        },
        solution: {
          language: "text",
          code: "Interface ID: 021a:2bff:fe3c:4d5e\nLink-local: fe80::21a:2bff:fe3c:4d5e\nGlobal: 2001:db8:20:2:21a:2bff:fe3c:4d5e",
          explanation: {
            ar: "نفس اشتقاق الدرس ببادئة جديدة.",
            en: "Same derivation as the lesson with a new prefix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "128 بتًا واختصار :: مرة واحدة وبادئة /64 قياسية.",
      "عالمية 2000::/3 وربط محلي fe80::/10 وفريدة fd00::/8.",
      "SLAAC من إعلان الموجّه وDAD قبل الاستعمال.",
      "NDP بديل ARP بلا بث وICMPv6 عصب IPv6.",
      "البوابة من RA لا من DHCPv6 أبدًا.",
    ],
    takeawaysEn: [
      "128 bits, :: once, standard /64 prefix.",
      "Global 2000::/3, link-local fe80::/10, unique local fd00::/8.",
      "SLAAC from RA; DAD before use.",
      "NDP replaces ARP without broadcast; ICMPv6 is IPv6's nerve.",
      "Gateway from RA, never DHCPv6.",
    ],
    glossary: [
      {
        term: "SLAAC",
        definition: {
          ar: "تهيئة ذاتية بلا حالة من إعلان الموجّه.",
          en: "Stateless self-configuration from router advertisements.",
        },
      },
      {
        term: "Link-Local",
        definition: {
          ar: "عنوان ربط محلي fe80 لا يعبر الموجّه.",
          en: "fe80 address never crossing a router.",
        },
      },
      {
        term: "EUI-64",
        definition: {
          ar: "اشتقاق معرف واجهة من MAC بإدخال FFFE.",
          en: "Deriving interface ID from MAC with FFFE insertion.",
        },
      },
      {
        term: "NDP",
        definition: {
          ar: "اكتشاف الجيران بديل ARP في IPv6.",
          en: "Neighbor Discovery, IPv6's ARP replacement.",
        },
      },
      {
        term: "DAD",
        definition: {
          ar: "كشف العنوان المكرر قبل استعماله.",
          en: "Duplicate Address Detection before use.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA IPv6 configuration\nipv6 unicast-routing\ninterface gigabitEthernet0/0\n ipv6 address 2001:db8:10:1::1/64\n ipv6 address fe80::1 link-local\n no shutdown\nshow ipv6 interface brief",
    quiz: [
      {
        questionAr: "اختصار 2001:0db8:0000:0000:0000:ff00:0042:8329 الصحيح:",
        questionEn:
          "Correct compression of 2001:0db8:0000:0000:0000:ff00:0042:8329:",
        optionsAr: [
          "2001:db8:0:0::42:8329",
          "2001::db8::8329",
          "2001:db8:::ff00:42:8329",
          "2001:db8::ff00:42:8329",
        ],
        optionsEn: [
          "2001:db8:0:0::42:8329",
          "2001::db8::8329",
          "2001:db8:::ff00:42:8329",
          "2001:db8::ff00:42:8329",
        ],
        answer: 3,
        explanationAr: "أطول سلسلة أصفار واحدة وأصفار بادئة محذوفة.",
        explanationEn: "Single longest zero run, leading zeros dropped.",
      },
      {
        questionAr: "عنوان fe80::5 هو:",
        questionEn: "Address fe80::5 is:",
        optionsAr: ["ربط محلي لا يعبر الموجّه", "عالمي", "متعدد البث", "حلقي"],
        optionsEn: [
          "Link-local, never crosses router",
          "Global",
          "Multicast",
          "Loopback",
        ],
        answer: 0,
        explanationAr: "fe80::/10 ربط محلي لكل واجهة.",
        explanationEn: "fe80::/10 is per-interface link-local.",
      },
      {
        questionAr: "من أين يتعلم الجهاز بوابته في IPv6؟",
        questionEn: "Where does an IPv6 host learn its gateway?",
        optionsAr: ["DHCPv6 دائمًا", "إعلان الموجّه RA", "ARP", "DNS"],
        optionsEn: ["Always DHCPv6", "Router Advertisement", "ARP", "DNS"],
        answer: 1,
        explanationAr: "البوابة من RA حتى مع DHCPv6 بحالة.",
        explanationEn: "Gateway from RA even with stateful DHCPv6.",
      },
      {
        questionAr: "معرف EUI-64 من MAC 00:1A:2B:3C:4D:5E هو:",
        questionEn: "EUI-64 ID from MAC 00:1A:2B:3C:4D:5E is:",
        optionsAr: [
          "001a:2bff:fe3c:4d5e",
          "021a:2b3c:4d5e:fffe",
          "021a:2bff:fe3c:4d5e",
          "fe80:21a:2bff:fe3c",
        ],
        optionsEn: [
          "001a:2bff:fe3c:4d5e",
          "021a:2b3c:4d5e:fffe",
          "021a:2bff:fe3c:4d5e",
          "fe80:21a:2bff:fe3c",
        ],
        answer: 2,
        explanationAr: "إدخال FFFE وقلب البت السابع: 00 إلى 02.",
        explanationEn: "Insert FFFE and flip bit seven: 00 to 02.",
      },
    ],
  },
];
