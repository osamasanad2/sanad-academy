import type { CourseLesson } from "@/data/course-types";

export const networkingUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "subnetting-cidr",
    titleAr: "التقسيم الفرعي Subnetting وCIDR: حساب الشبكات بيدك بلا آلة",
    titleEn:
      "Subnetting and CIDR: computing networks by hand without a calculator",
    summaryAr:
      "التقسيم الفرعي هو مهارة المهندس اليومية: أخذ كتلة عناوين واحدة وتقطيعها شبكات أصغر بأحجام مدروسة، وحساب أي عنوان ينتمي لأي شبكة، وما عنوان شبكتها وبثها ومدى مضيفينها. الطريقة اليدوية واحدة لا تتغير: حدد octet المثير (حيث ينتهي القناع)، احسب حجم الكتلة، فتقع الشبكات على مضاعفاته. بأمثلة متحقق منها بتشغيل فعلي: ‏192.168.1.37/26 و10.20.30.40/22 و172.16.5.200/28. من يتقن هذا الدرس يقرأ أي مخطط عنونة سحابي أو شركاتي كأنه جدول ضرب.",
    summaryEn:
      "Subnetting is the engineer's daily skill: taking one address block and cutting it into smaller right-sized networks, computing which network any address belongs to and its network, broadcast, and host range. The hand method never changes: find the interesting octet (where the mask ends), compute block size, and networks fall on its multiples. With run-verified examples: 192.168.1.37/26, 10.20.30.40/22, 172.16.5.200/28. Master this lesson and you read any cloud or enterprise addressing plan like a multiplication table.",
    duration: "70 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4632",
    prerequisitesAr: [
      "الدرس السابق: الثنائي والقناع وعملية AND وعدد المضيفين.",
      "مضاعفات الأعداد: كتل 16 و32 و64 و128 غدت صديقة.",
      "ورقة وقلم: الحساب اليدوي أولًا ثم التحقق بالسكربت.",
    ],
    prerequisitesEn: [
      "Previous lesson: binary, masks, AND, and host counts.",
      "Multiples: block sizes 16, 32, 64, 128 become friends.",
      "Paper and pen: hand calculation first, script verification after.",
    ],
    objectivesAr: [
      "حساب عنوان الشبكة والبث ومدى المضيفين لأي عنوان/بادئة بطريقة حجم الكتلة.",
      "تقسيم شبكة /24 إلى شبكات /26 و/27 و/28 ومعرفة حدود كل منها.",
      "اختيار طول بادئة يناسب عدد مضيفين مطلوبًا مع هامش نمو.",
      "كشف تداخل شبكتين (Overlap) قبل أن يكسر الإنتاج.",
      "قراءة تجميع المسارات (Route Summarization): كتلة واحدة تلخص شبكات متجاورة.",
    ],
    objectivesEn: [
      "Compute network, broadcast, and host range for any address/prefix by block size.",
      "Split a /24 into /26, /27, and /28 networks and know each boundary.",
      "Choose a prefix length fitting a required host count with growth margin.",
      "Detect overlapping networks before they break production.",
      "Read route summarization: one block summarizing adjacent networks.",
    ],
    explanationAr: [
      "طريقة حجم الكتلة: انظر إلى octet الذي ينتهي فيه القناع — octet المثير. في /26 القناع 255.255.255.192، octet المثير الرابع وقيمته 192، فحجم الكتلة 256−192=64. الشبكات إذن تبدأ عند مضاعفات 64: ‏0 و64 و128 و192. العنوان 192.168.1.37 يقع في كتلة 0، فشبكته 192.168.1.0/26، وبثها آخر عنوان في الكتلة 192.168.1.63، ومضيفونها من .1 إلى .62 (62 مضيفًا). لا ثنائي طويل ولا آلة؛ كتلة ومضاعفات فقط.",
      "حين ينتهي القناع قبل octet الرابع تتسع الكتلة: ‏10.20.30.40/22 قناعها 255.255.252.0، octet المثير الثالث قيمته 252 فالكتلة 4 في octet الثالث: الشبكات عند 0 و4 و8... و28 و32. الرقم 30 يقع في كتلة 28، فالشبكة 10.20.28.0/22، والبث 10.20.31.255، والمضيفون 10.20.28.1 إلى 10.20.31.254 — أي 1022 مضيفًا. لاحظ أن octet الرابع كله مضيفون، فالبث ينتهي 255 دائمًا في مثل هذه الشبكات.",
      "ومثال أصغر: ‏172.16.5.200/28 قناعها 255.255.255.240، الكتلة 256−240=16، الشبكات عند مضاعفات 16: ‏...192 و208. الرقم 200 في كتلة 192، فالشبكة 172.16.5.192/28، والبث 172.16.5.207، والمضيفون .193 إلى .206 (14 مضيفًا). ثلاثة أمثلة، طريقة واحدة. وتقسيم /24 إلى أربع /26 يعطي شبكات .0 و.64 و.128 و.192 كل منها 62 مضيفًا — تقسيم كلاسيكي لأقسام شركة صغيرة.",
      "اختيار الحجم قرار هندسي: احسب المضيفين المطلوبين اليوم زائد نمو متوقع، واختر أصغر شبكة تستوعبهم بلا إهدار فادح. قسم يحتاج 50 جهازًا: /26 تستوعب 62 فتكفي، و/25 بهدر 76 عنوانًا. لكن الإفراط في التضييق يقتل النمو ويجبر إعادة عنونة مؤلمة، فهامش 30–50% حكمة. والتداخل خطيئة صامتة: شبكتان متداخلتان في مكانين (فرعان يستخدمان 192.168.1.0/24 ثم يُربطان بـVPN) تجعلان التوجيه مستحيلًا؛ لهذا تخطط الشركات عنونتها مركزيًا وتمنع العشوائية المنزلية في الفروع.",
    ],
    explanationEn: [
      "Block-size method: look at the octet where the mask ends—the interesting octet. In /26 the mask is 255.255.255.192, interesting octet is the fourth with value 192, so block size is 256−192=64. Networks start at multiples of 64: 0, 64, 128, 192. Address 192.168.1.37 falls in block 0, so its network is 192.168.1.0/26, broadcast is the block's last address 192.168.1.63, hosts .1 to .62 (62 hosts). No long binary, no calculator; just block and multiples.",
      "When the mask ends before the fourth octet, blocks widen: 10.20.30.40/22 has mask 255.255.252.0, interesting third octet 252, block size 4 in the third octet: networks at 0, 4, 8... 28, 32. Number 30 falls in block 28, so network 10.20.28.0/22, broadcast 10.20.31.255, hosts 10.20.28.1 to 10.20.31.254—1022 hosts. Note the fourth octet is all host, so broadcast always ends 255 in such networks.",
      "A smaller example: 172.16.5.200/28, mask 255.255.255.240, block 256−240=16, networks at multiples of 16: ...192, 208. Number 200 is in block 192, so network 172.16.5.192/28, broadcast 172.16.5.207, hosts .193 to .206 (14 hosts). Three examples, one method. Splitting a /24 into four /26s gives networks .0, .64, .128, .192 with 62 hosts each—a classic small-company department split.",
      "Choosing size is an engineering decision: count hosts needed today plus expected growth, pick the smallest network fitting without gross waste. A department needing 50 devices: /26 holds 62 and suffices; /25 wastes 76 addresses. But over-tightening kills growth and forces painful re-addressing, so 30–50% headroom is wisdom. Overlap is a silent sin: two overlapping networks in two places (branches both using 192.168.1.0/24, then joined by VPN) make routing impossible; hence companies plan addressing centrally and forbid home-style randomness in branches.",
    ],
    sections: [
      {
        title: {
          ar: "طريقة حجم الكتلة خطوة بخطوة",
          en: "Block-size method step by step",
        },
        paragraphs: {
          ar: [
            "الخطوات الأربع: (1) اكتب القناع وحدد octet المثير، (2) حجم الكتلة = 256 − قيمة القناع في ذلك octet، (3) الشبكة هي أكبر مضاعف للكتلة لا يتجاوز رقم العنوان في ذلك octet، (4) البث هو بداية الكتلة التالية ناقص واحد، والمضيفون بينهما. ما قبل octet المثير ينسخ كما هو، وما بعده أصفار في الشبكة و255 في البث.",
            "تحقق دائمًا بثلاثة أسئلة: هل عنوان الشبكة مضاعف للكتلة؟ هل البث قبل الشبكة التالية مباشرة؟ هل عدد المضيفين يساوي 2^بتات المضيف −2؟ إجابة نعم ثلاثًا تعني حسابًا سليمًا.",
          ],
          en: [
            "Four steps: (1) write the mask, find the interesting octet; (2) block size = 256 − mask value in that octet; (3) network is the largest block multiple not exceeding the address's number in that octet; (4) broadcast is next block start minus one, hosts between. Octets before the interesting one copy as-is; after it, zeros in network, 255s in broadcast.",
            "Always verify with three questions: is the network a block multiple? Is broadcast immediately before the next network? Does host count equal 2^host-bits −2? Three yeses mean sound arithmetic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\n# The three lesson examples, machine-verified\nfor cidr in ('192.168.1.37/26','10.20.30.40/22','172.16.5.200/28'):\n    iface = ipaddress.ip_interface(cidr)\n    net = iface.network\n    hosts = list(net.hosts())\n    print(cidr, '-> net', net, 'bcast', net.broadcast_address,\n          'hosts', hosts[0], '-', hosts[-1], f'({len(hosts)})')",
          explanation: {
            ar: "الأمثلة الثلاثة محسوبة فعليًا؛ قارنها بحساب يدك سطرًا سطرًا.",
            en: "The three examples actually computed; compare with your hand math line by line.",
          },
          expectedOutput:
            "192.168.1.37/26 -> net 192.168.1.0/26 bcast 192.168.1.63 hosts 192.168.1.1 - 192.168.1.62 (62)\n10.20.30.40/22 -> net 10.20.28.0/22 bcast 10.20.31.255 hosts 10.20.28.1 - 10.20.31.254 (1022)\n172.16.5.200/28 -> net 172.16.5.192/28 bcast 172.16.5.207 hosts 172.16.5.193 - 172.16.5.206 (14)",
        },
        table: {
          title: {
            ar: "قرار: حجم شبكة لعدد مضيفين",
            en: "Decision: network size for a host count",
          },
          headers: {
            ar: ["مضيفون مطلوبون", "البادئة", "السعة"],
            en: ["Hosts needed", "Prefix", "Capacity"],
          },
          rows: [
            {
              cellsAr: ["حتى 2 (وصلة موجّهين)", "/30", "2"],
              cellsEn: ["Up to 2 (router link)", "/30", "2"],
            },
            {
              cellsAr: ["حتى 14", "/28", "14"],
              cellsEn: ["Up to 14", "/28", "14"],
            },
            {
              cellsAr: ["حتى 30", "/27", "30"],
              cellsEn: ["Up to 30", "/27", "30"],
            },
            {
              cellsAr: ["حتى 62", "/26", "62"],
              cellsEn: ["Up to 62", "/26", "62"],
            },
            {
              cellsAr: ["حتى 126", "/25", "126"],
              cellsEn: ["Up to 126", "/25", "126"],
            },
            {
              cellsAr: ["حتى 254", "/24", "254"],
              cellsEn: ["Up to 254", "/24", "254"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: /31 و/32 استثناءان",
            en: "Note: /31 and /32 are exceptions",
          },
          body: {
            ar: "وصلة موجّهين /31 تستخدم العنوانين كليهما بلا شبكة وبث، و/32 مضيف واحد في جداول التوجيه والجدر النارية.",
            en: "A /31 router link uses both addresses with no network/broadcast; /32 is a single host in routing and firewall tables.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم /24 وتجميع المسارات",
          en: "Splitting a /24 and summarizing routes",
        },
        paragraphs: {
          ar: [
            "شبكة 192.168.10.0/24 تنقسم نصفين /25: ‏.0 و.128 بسعة 126 لكل منهما، أو أرباعًا /26 عند .0 و.64 و.128 و.192، أو ثماني /27 كل 32 عنوانًا. كل بت إضافي للبادئة ينصّف الكتلة ويضاعف عدد الشبكات. والعكس تجميع: أربع شبكات /26 متجاورة .0 و.64 و.128 و.192 تلخصها كتلة /24 واحدة في جدول التوجيه، فيصغر الجدول وتسرع القرارات — مبدأ يقوم عليه توجيه الإنترنت كله.",
            "شرط التجميع الصحيح أن تكون الكتل متجاورة ومحاذية لحدود الكتلة الأكبر؛ شبكتا .64/26 و.128/26 لا تلخصان /25 واحدة لأنهما تعبران حد .0/.128. المحاذاة هي روح CIDR: الكتلة تبدأ دائمًا عند مضاعف حجمها.",
          ],
          en: [
            "Network 192.168.10.0/24 splits into two /25 halves, .0 and .128 with 126 each; four /26 quarters at .0, .64, .128, .192; or eight /27s of 32 addresses. Each extra prefix bit halves the block and doubles network count. The reverse is summarization: four adjacent /26s .0, .64, .128, .192 summarize as one /24 in the routing table, shrinking it and speeding decisions—a principle the whole internet's routing stands on.",
            "Correct summarization requires blocks adjacent and aligned to the larger block's boundary; .64/26 and .128/26 do not summarize into one /25 because they cross the .0/.128 boundary. Alignment is CIDR's soul: a block always starts at a multiple of its size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nnet = ipaddress.ip_network('192.168.10.0/24')\nfor sub in net.subnets(new_prefix=26):\n    print(sub, 'hosts', sub.num_addresses - 2,\n          'range', list(sub.hosts())[0], '-', list(sub.hosts())[-1])",
          explanation: {
            ar: "تقسيم فعلي لأرباع /26 بمديات مضيفينها.",
            en: "Actual split into /26 quarters with host ranges.",
          },
          expectedOutput:
            "192.168.10.0/26 hosts 62 range 192.168.10.1 - 192.168.10.62\n192.168.10.64/26 hosts 62 range 192.168.10.65 - 192.168.10.126\n192.168.10.128/26 hosts 62 range 192.168.10.129 - 192.168.10.190\n192.168.10.192/26 hosts 62 range 192.168.10.193 - 192.168.10.254",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطط للمحاذاة قبل التوزيع",
            en: "Tip: plan alignment before allocating",
          },
          body: {
            ar: "وزّع الكتل الكبيرة أولًا على حدودها الطبيعية، وإلا تفتتت المساحة وبقيت جيوب لا تصلح لشيء — درس VLSM التالي.",
            en: "Allocate big blocks first on their natural boundaries, else space fragments into unusable pockets—next lesson's VLSM.",
          },
        },
      },
      {
        title: {
          ar: "التداخل: الخطيئة الصامتة",
          en: "Overlap: the silent sin",
        },
        paragraphs: {
          ar: [
            "شبكتان متداخلتان تعنيان عنوانًا واحدًا يدّعي مكانين؛ الموجّه لا يستطيع الحسم، فتضيع الحركة أو تذهب للمكان الخطأ. يحدث غالبًا عند ربط فرعين أو شركتين اندمجتا أو VPC سحابية اختيرت عنونتها عشوائيًا. الوقاية خطة عنونة مركزية موثقة: لكل موقع كتلة فريدة من مساحة 10.0.0.0/8 الواسعة، وسجل يمنع إعادة الاستخدام.",
            "فحص التداخل حسابيًا بسيط: شبكتان متداخلتان إن اشتركتا في عنوان واحد. أدوات ipaddress تتحقق بسطر واحد، واجعل الفحص عادة قبل أي ربط VPN أو إنشاء VPC.",
          ],
          en: [
            "Two overlapping networks mean one address claiming two places; the router cannot decide, so traffic is lost or misdelivered. It typically happens joining branches, merged companies, or a cloud VPC addressed randomly. Prevention is a documented central addressing plan: each site a unique block from the vast 10.0.0.0/8, and a registry preventing reuse.",
            "Overlap checking is computationally simple: two networks overlap if they share any address. ipaddress checks in one line; make the check a habit before any VPN link or VPC creation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\na = ipaddress.ip_network('192.168.1.0/24')\nb = ipaddress.ip_network('192.168.1.128/25')\nc = ipaddress.ip_network('192.168.2.0/24')\nprint('a overlaps b:', a.overlaps(b))  # branch collision!\nprint('a overlaps c:', a.overlaps(c))  # clean plan",
          explanation: {
            ar: "فحص تداخل فعلي: الثاني داخل الأول تمامًا.",
            en: "Actual overlap check: the second sits entirely inside the first.",
          },
          expectedOutput: "a overlaps b: True\na overlaps c: False",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: 192.168.1.0/24 في كل مكان",
            en: "Warning: 192.168.1.0/24 everywhere",
          },
          body: {
            ar: "الشبكة المنزلية الافتراضية الأشهر هي أخطر اختيار لفرع شركة سيُربط لاحقًا؛ اختر كتلة غير شائعة من 10/8.",
            en: "The most common home default network is the riskiest choice for a company branch to be linked later; pick an uncommon block from 10/8.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة لا تبدأ عند مضاعف الكتلة",
          en: "Mistake: a network not starting at a block multiple",
        },
        body: {
          ar: "192.168.1.32/26 ليست شبكة صالحة؛ شبكات /26 تبدأ عند 0 و64 و128 و192 فقط.",
          en: "192.168.1.32/26 is not a valid network; /26 networks start only at 0, 64, 128, 192.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان طرح عنوانين",
          en: "Mistake: forgetting to subtract two",
        },
        body: {
          ar: "سعة /27 هي 30 مضيفًا لا 32؛ الشبكة والبث محجوزان دائمًا (عدا /31).",
          en: "A /27 holds 30 hosts not 32; network and broadcast are always reserved (except /31).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة على مقاس اليوم بالضبط",
          en: "Mistake: sizing exactly for today",
        },
        body: {
          ar: "شبكة ممتلئة 95% اليوم تعني إعادة عنونة غدًا؛ اترك هامش نمو 30–50%.",
          en: "A network 95% full today means re-addressing tomorrow; leave 30–50% growth headroom.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب ثلاث شبكات بيدك",
          en: "Exercise: compute three networks by hand",
        },
        prompt: {
          ar: "بطريقة حجم الكتلة وبلا سكربت أولًا: شبكة وبث ومدى مضيفين لكل من 192.168.7.130/25 و10.9.8.7/23 و172.16.100.55/27، ثم تحقق بسكربت.",
          en: "By block size, no script first: network, broadcast, and host range for 192.168.7.130/25, 10.9.8.7/23, and 172.16.100.55/27, then verify by script.",
        },
        requirements: {
          ar: [
            "إظهار حجم الكتلة ومضاعفاتها لكل مثال.",
            "سكربت تحقق ipaddress.",
          ],
          en: [
            "Show block size and multiples per example.",
            "ipaddress verification script.",
          ],
        },
        hint: {
          ar: "/25 كتلة 128، و/23 كتلة 2 في octet الثالث، و/27 كتلة 32.",
          en: "/25 block 128; /23 block 2 in third octet; /27 block 32.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nfor c in ('192.168.7.130/25','10.9.8.7/23','172.16.100.55/27'):\n    n = ipaddress.ip_interface(c).network\n    h = list(n.hosts())\n    print(c,'->',n,'bcast',n.broadcast_address,h[0],'-',h[-1])",
          explanation: {
            ar: "192.168.7.128/25 و10.9.8.0/23 و172.16.100.32/27 — طابقها مع يدك.",
            en: "192.168.7.128/25, 10.9.8.0/23, 172.16.100.32/27—match against your hand.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قسّم /24 لأربعة أقسام",
          en: "Exercise: split a /24 for four departments",
        },
        prompt: {
          ar: "شركة عندها 192.168.50.0/24 وأقسام تحتاج 60 و30 و12 مضيفًا ووصلة موجّهين. قسّم تقسيمًا متساويًا أولًا ولاحظ الهدر، ثم اقترح تقسيمًا بأحجام مختلفة تمهيدًا لدرس VLSM.",
          en: "A company has 192.168.50.0/24 and departments needing 60, 30, and 12 hosts plus a router link. Split equally first and note the waste, then propose varied sizes ahead of the VLSM lesson.",
        },
        requirements: {
          ar: [
            "تقسيم متساوٍ /26 مع حساب الهدر لكل قسم.",
            "اقتراح أحجام مختلفة بمبرر عددي.",
          ],
          en: [
            "Equal /26 split with waste computed per department.",
            "Varied-size proposal with numeric justification.",
          ],
        },
        hint: {
          ar: "60 تحتاج /26، و30 تحتاج /27، و12 تحتاج /28، والوصلة /30.",
          en: "60 needs /26, 30 needs /27, 12 needs /28, the link /30.",
        },
        solution: {
          language: "python",
          code: "# Equal split: four /26 = 62 hosts each.\n# Waste: dept2 wastes 32, dept3 wastes 50, link wastes 60.\n# Varied (VLSM): /26 + /27 + /28 + /30 uses 64+32+16+4=116\n# of 256 addresses, leaving 140 free for growth.\nprint('equal uses', 4*64, 'varied uses', 64+32+16+4)",
          explanation: {
            ar: "التقسيم المتساوي يستهلك الكتلة كلها؛ المتغير يستهلك 116 من 256 ويترك مجال نمو.",
            en: "Equal split consumes the whole block; varied uses 116 of 256, leaving growth room.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حجم الكتلة = 256 − قيمة القناع في octet المثير، والشبكات على مضاعفاته.",
      "البث قبل الشبكة التالية مباشرة، والمضيفون بين الشبكة والبث.",
      "كل بت بادئة إضافي ينصّف الكتلة ويضاعف عدد الشبكات.",
      "اختر أصغر شبكة تستوعب الحاجة مع هامش نمو 30–50%.",
      "التداخل بين موقعين يكسر التوجيه؛ خطة عنونة مركزية موثقة هي الوقاية.",
    ],
    takeawaysEn: [
      "Block size = 256 − mask value in the interesting octet; networks sit on its multiples.",
      "Broadcast sits immediately before the next network; hosts lie between.",
      "Each extra prefix bit halves the block and doubles network count.",
      "Pick the smallest network fitting the need with 30–50% growth headroom.",
      "Overlap between sites breaks routing; a documented central addressing plan prevents it.",
    ],
    glossary: [
      {
        term: "Subnetting",
        definition: {
          ar: "تقسيم كتلة عناوين إلى شبكات فرعية أصغر بأحجام مدروسة.",
          en: "Splitting an address block into smaller right-sized subnets.",
        },
      },
      {
        term: "Block Size",
        definition: {
          ar: "حجم كتلة الشبكة: 256 ناقص قيمة القناع في octet المثير.",
          en: "Network block size: 256 minus mask value in the interesting octet.",
        },
      },
      {
        term: "CIDR",
        definition: {
          ar: "توجيه بلا فئات: بادئات بأي طول وكتل محاذاة لمضاعفات حجمها.",
          en: "Classless routing: any-length prefixes, blocks aligned to size multiples.",
        },
      },
      {
        term: "Summarization",
        definition: {
          ar: "تلخيص شبكات متجاورة محاذية في كتلة أكبر واحدة بجدول التوجيه.",
          en: "Summarizing adjacent aligned networks into one larger routing-table block.",
        },
      },
      {
        term: "Overlap",
        definition: {
          ar: "اشتراك شبكتين في عنوان واحد في مكانين مختلفين.",
          en: "Two networks sharing an address in different places.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Networking demo: subnetting verified\npython3 - <<'PY'\nimport ipaddress\nfor c in ('192.168.1.37/26','10.20.30.40/22','172.16.5.200/28'):\n    n = ipaddress.ip_interface(c).network\n    print(c, '->', n, 'broadcast', n.broadcast_address)\nPY",
    quiz: [
      {
        questionAr: "عنوان 192.168.1.200/26: ما شبكته وبثها؟",
        questionEn: "Address 192.168.1.200/26: its network and broadcast?",
        optionsAr: [
          "الشبكة .192 والبث .255، كتلة 64 تبدأ عند 192",
          "الشبكة .128 والبث .191",
          "الشبكة .200 والبث .255",
          "الشبكة .0 والبث .255",
        ],
        optionsEn: [
          "Network .192, broadcast .255; block 64 starts at 192",
          "Network .128, broadcast .191",
          "Network .200, broadcast .255",
          "Network .0, broadcast .255",
        ],
        answer: 0,
        explanationAr:
          "مضاعفات 64 هي 0 و64 و128 و192؛ الرقم 200 في كتلة 192 حتى 255.",
        explanationEn:
          "Multiples of 64 are 0, 64, 128, 192; 200 is in block 192 up to 255.",
      },
      {
        questionAr: "قسم يحتاج 100 جهاز مع نمو متوقع. أنسب بادئة؟",
        questionEn:
          "A department needs 100 devices with expected growth. Best prefix?",
        optionsAr: [
          "/26 بسعة 62 تكفي بالتقريب",
          "/25 بسعة 126 تترك هامشًا معقولًا",
          "/24 بسعة 254 دائمًا بلا تفكير",
          "/27 بسعة 30 مع إعادة عنونة لاحقًا",
        ],
        optionsEn: [
          "/26 with 62 roughly suffices",
          "/25 with 126 capacity leaves reasonable headroom",
          "/24 with 254 always, no thought needed",
          "/27 with 30 and re-address later",
        ],
        answer: 1,
        explanationAr: "أصغر شبكة تستوعب الحاجة بهامش: /25.",
        explanationEn: "Smallest network fitting the need with headroom: /25.",
      },
      {
        questionAr:
          "شبكتا 10.0.0.0/25 و10.0.0.128/25 متجاورتان. ملخصهما الصحيح؟",
        questionEn:
          "Networks 10.0.0.0/25 and 10.0.0.128/25 are adjacent. Correct summary?",
        optionsAr: [
          "10.0.0.0/23",
          "لا يمكن تلخيصهما أبدًا",
          "10.0.0.0/24 لأنهما نصفا كتلة /24 محاذاة",
          "10.0.0.128/24",
        ],
        optionsEn: [
          "10.0.0.0/23",
          "They can never be summarized",
          "10.0.0.0/24 because they are aligned halves of a /24 block",
          "10.0.0.128/24",
        ],
        answer: 2,
        explanationAr: "نصفان محاذيان عند حد /24 يلخصان في الكتلة الأم.",
        explanationEn:
          "Two aligned halves at a /24 boundary summarize into the parent block.",
      },
      {
        questionAr:
          "فرعان يستخدمان 192.168.1.0/24 وسيُربطان بـVPN. المشكلة والحل؟",
        questionEn:
          "Two branches use 192.168.1.0/24 and will join by VPN. Problem and fix?",
        optionsAr: [
          "لا مشكلة، VPN يحل كل شيء",
          "المشكلة في DNS فقط",
          "الحل زيادة عرض النطاق",
          "تداخل يجعل التوجيه مستحيلًا؛ أعد عنونة أحدهما لكتلة فريدة قبل الربط",
        ],
        optionsEn: [
          "No problem, VPN fixes everything",
          "The problem is only DNS",
          "The fix is more bandwidth",
          "Overlap makes routing impossible; re-address one to a unique block before linking",
        ],
        answer: 3,
        explanationAr:
          "عنوان واحد في مكانين لا يُوجَّه؛ العنونة الفريدة شرط الربط.",
        explanationEn:
          "One address in two places cannot be routed; unique addressing is a linking prerequisite.",
      },
    ],
  },
  {
    slug: "vlsm-address-planning",
    titleAr: "VLSM وتخطيط العنونة: شبكات بأحجام مختلفة بلا هدر ولا تداخل",
    titleEn:
      "VLSM and address planning: varied-size subnets without waste or overlap",
    summaryAr:
      "VLSM (قناع شبكة فرعية متغير الطول) هو تطبيق التقسيم الفرعي بذكاء: بدل تقسيم الكتلة قطعًا متساوية، نعطي كل قسم شبكة على مقاس حاجته — الكبير أولًا على حدود محاذاته، ثم الأصغر في الفراغات المتبقية. بمثال كامل متحقق: كتلة 192.168.50.0/24 لأقسام تحتاج 60 و30 و12 مضيفًا ووصلة موجّهين، تستهلك 116 عنوانًا فقط من 256 وتترك الباقي نموًا موثقًا. ونبني معه عادة المهندس المحترف: خطة عنونة مكتوبة بسجل شبكات وبوابات وحجوزات، لأن الشبكة التي لا تُوثَّق تتحول إلى لغز عند أول عطل.",
    summaryEn:
      "VLSM (variable-length subnet masking) is subnetting applied smartly: instead of equal slices, each department gets a network sized to its need—largest first on its alignment boundary, then smaller ones in the remaining gaps. With a fully verified example: block 192.168.50.0/24 for departments needing 60, 30, and 12 hosts plus a router link consumes only 116 of 256 addresses, leaving the rest as documented growth. Alongside it, the professional habit: a written addressing plan with a registry of networks, gateways, and reservations, because an undocumented network becomes a riddle at the first outage.",
    duration: "70 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4632",
    prerequisitesAr: [
      "الدرس السابق: حجم الكتلة والتقسيم والمحاذاة والتداخل.",
      "جدول سعات البادئات من /24 إلى /30.",
      "استعداد لتوثيق كل قرار عنونة في جدول.",
    ],
    prerequisitesEn: [
      "Previous lesson: block size, splitting, alignment, and overlap.",
      "Prefix capacity table from /24 to /30.",
      "Readiness to document every addressing decision in a table.",
    ],
    objectivesAr: [
      "تنفيذ VLSM كامل: ترتيب الاحتياجات تنازليًا وتوزيعها على حدود محاذاة صحيحة.",
      "حساب المستهلك والمتبقي من كتلة بعد توزيع VLSM.",
      "بناء خطة عنونة موثقة: شبكة وبوابة ومدى وحجز لكل قسم.",
      "تخصيص عناوين ثابتة للبنية التحتية وحجوزات DHCP بلا تعارض.",
      "تخطيط عنونة موقع جديد من مساحة 10/8 بلا تداخل مع مواقع قائمة أو منزلية شائعة.",
    ],
    objectivesEn: [
      "Execute full VLSM: order needs descending and allocate on correct alignment boundaries.",
      "Compute consumed and remaining space in a block after VLSM allocation.",
      "Build a documented addressing plan: network, gateway, range, reservation per department.",
      "Assign static infrastructure addresses and DHCP reservations without conflict.",
      "Plan a new site's addressing from 10/8 without overlapping existing sites or common home ranges.",
    ],
    explanationAr: [
      "مثال كامل: كتلة 192.168.50.0/24 واحتياجات: مبيعات 60 مضيفًا، دعم 30، إدارة 12، وصلة موجّهين 2. رتّب تنازليًا ووزّع: المبيعات تحتاج /26 (62) فتأخذ 192.168.50.0/26 (مضيفون .1–.62). التالي يبدأ عند .64: الدعم يحتاج /27 (30) فيأخذ 192.168.50.64/27 (مضيفون .65–.94). التالي عند .96: الإدارة تحتاج /28 (14) فتأخذ 192.168.50.96/28 (مضيفون .97–.110). التالي عند .112: الوصلة /30 فتأخذ 192.168.50.112/30 (مضيفون .113–.114). المستهلك 64+32+16+4=116 عنوانًا، والمتبقي من .116 إلى .255 أي 140 عنوانًا نموًا مستقبليًا موثقًا.",
      "لماذا الكبير أولًا؟ لأن الكتل الكبيرة تحتاج حدود محاذاة صارمة: /26 لا تبدأ إلا عند مضاعفات 64. لو وزعت الصغير أولًا في بداية الكتلة لفتّتّ المساحة وبقيت جيوب لا تستوعب الكبير رغم كفاية مجموع العناوين — تجزئة مساحة العناوين كتجزئة القرص. الترتيب التنازلي يضمن أن كل كتلة تجد حدها الطبيعي، وأن الفراغ المتبقي كتلة واحدة متصلة صالحة للنمو.",
      "داخل كل شبكة فرعية اتفاقيات تمنع الفوضى: أول عنوان مضيف للبوابة غالبًا (.1)، وعناوين ثابتة محجوزة للخوادم والطابعات والمبدّلات في بداية المدى، وبركة DHCP للأجهزة العادية في بقية المدى، وحجوزات DHCP تربط MAC خادم بعنوان ثابت يمنحه الخادم دائمًا. التعارض الأشهر: عنوان ثابت يدوي داخل بركة DHCP فيمنحه الخادم لجهاز آخر. الخطة المكتوبة تمنع هذا كله: جدول واحد فيه الشبكة والبوابة والثابت والبركة والمالك.",
      "على مستوى الشركة: خصّص لكل موقع كتلة فريدة من 10.0.0.0/8 — مثلًا 10.10.0.0/16 للمقر و10.20.0.0/16 لفرع — وداخلها قسّم VLSM للأقسام والخوادم والضيوف والإدارة. تجنّب 192.168.0.0/24 و192.168.1.0/24 في أي موقع سيُربط بـVPN لأنها شبكات البيوت الافتراضية؛ موظف يعمل من بيت شبكته 192.168.1.0/24 وشركته بالشبكة نفسها يعيش عطل توجيه لا يُحل إلا بإعادة عنونة أحد الطرفين.",
    ],
    explanationEn: [
      "Full example: block 192.168.50.0/24, needs: sales 60 hosts, support 30, management 12, router link 2. Sort descending and allocate: sales needs /26 (62), taking 192.168.50.0/26 (hosts .1–.62). Next starts at .64: support needs /27 (30), taking 192.168.50.64/27 (hosts .65–.94). Next at .96: management needs /28 (14), taking 192.168.50.96/28 (hosts .97–.110). Next at .112: the link /30 takes 192.168.50.112/30 (hosts .113–.114). Consumed 64+32+16+4=116 addresses; remaining .116 to .255, 140 addresses of documented future growth.",
      "Why largest first? Because big blocks need strict alignment boundaries: a /26 starts only at multiples of 64. Allocating small first at the block's start fragments space, leaving pockets that cannot fit the big block despite enough total addresses—address-space fragmentation like disk fragmentation. Descending order guarantees each block finds its natural boundary and the leftover stays one contiguous growth space.",
      "Inside each subnet, conventions prevent chaos: first host address usually the gateway (.1), static addresses reserved for servers, printers, and switches at the range start, a DHCP pool for ordinary devices in the rest, and DHCP reservations binding a server's MAC to a fixed address the server always grants. The classic conflict: a manual static address inside the DHCP pool, granted by the server to another device. The written plan prevents all of it: one table with network, gateway, statics, pool, and owner.",
      "At company level: give each site a unique block from 10.0.0.0/8—say 10.10.0.0/16 headquarters, 10.20.0.0/16 a branch—and VLSM inside it for departments, servers, guests, and management. Avoid 192.168.0.0/24 and 192.168.1.0/24 at any site that will VPN, because they are default home networks; an employee whose home is 192.168.1.0/24 and company the same lives a routing fault fixable only by re-addressing one side.",
    ],
    sections: [
      {
        title: {
          ar: "تنفيذ VLSM والتحقق منه آليًا",
          en: "Executing VLSM and verifying it mechanically",
        },
        paragraphs: {
          ar: [
            "الخوارزمية اليدوية: رتّب الاحتياجات تنازليًا، لكل حاجة اختر أصغر بادئة تستوعبها بهامش، ضعها عند أول حد محاذاة متاح، وسجّل بداية الفراغ التالي. ثم تحقق بسكربت: لا تداخل بين أي شبكتين، وكل شبكة داخل الكتلة الأم، والمتبقي محسوب. التحقق الآلي ليس رفاهية؛ خطأ محاذاة واحد في خطة حقيقية يعني إعادة عنونة قسم كامل.",
            "لاحظ أن بداية كل شبكة في مثالنا مضاعف حجمها: .0 لكتلة 64، و.64 لكتلة 32، و.96 لكتلة 16، و.112 لكتلة 4. هذا فحص بصري سريع لأي خطة VLSM تقرأها.",
          ],
          en: [
            "Hand algorithm: sort needs descending; for each pick the smallest prefix fitting with headroom; place it at the first available alignment boundary; record the next free start. Then verify by script: no overlap between any pair, every subnet inside the parent block, remainder computed. Mechanical verification is not luxury; one alignment error in a real plan means re-addressing a whole department.",
            "Notice each network start in our example is a multiple of its size: .0 for block 64, .64 for 32, .96 for 16, .112 for 4. A quick visual check for any VLSM plan you read.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nparent = ipaddress.ip_network('192.168.50.0/24')\nplan = [('Sales', '192.168.50.0/26'), ('Support', '192.168.50.64/27'),\n        ('Mgmt', '192.168.50.96/28'), ('Link', '192.168.50.112/30')]\nnets = [ipaddress.ip_network(c) for _, c in plan]\nfor (name, _), n in zip(plan, nets):\n    h = list(n.hosts())\n    print(name, n, 'gateway', h[0], 'hosts', h[0], '-', h[-1])\nused = sum(n.num_addresses for n in nets)\noverlap = any(a.overlaps(b) for i, a in enumerate(nets) for b in nets[i+1:])\nprint('used', used, 'free', parent.num_addresses - used, 'overlap', overlap)",
          explanation: {
            ar: "خطة VLSM كاملة متحقق منها: لا تداخل، 116 مستخدمًا و140 حرًا.",
            en: "Full VLSM plan verified: no overlap, 116 used, 140 free.",
          },
          expectedOutput:
            "Sales 192.168.50.0/26 gateway 192.168.50.1 hosts 192.168.50.1 - 192.168.50.62\nSupport 192.168.50.64/27 gateway 192.168.50.65 hosts 192.168.50.65 - 192.168.50.94\nMgmt 192.168.50.96/28 gateway 192.168.50.97 hosts 192.168.50.97 - 192.168.50.110\nLink 192.168.50.112/30 gateway 192.168.50.113 hosts 192.168.50.113 - 192.168.50.114\nused 116 free 140 overlap False",
        },
        table: {
          title: {
            ar: "خطة عنونة موثقة للمثال",
            en: "Documented addressing plan for the example",
          },
          headers: {
            ar: ["القسم", "الشبكة", "البوابة"],
            en: ["Department", "Network", "Gateway"],
          },
          rows: [
            {
              cellsAr: ["المبيعات 60", "192.168.50.0/26", "192.168.50.1"],
              cellsEn: ["Sales 60", "192.168.50.0/26", "192.168.50.1"],
            },
            {
              cellsAr: ["الدعم 30", "192.168.50.64/27", "192.168.50.65"],
              cellsEn: ["Support 30", "192.168.50.64/27", "192.168.50.65"],
            },
            {
              cellsAr: ["الإدارة 12", "192.168.50.96/28", "192.168.50.97"],
              cellsEn: ["Management 12", "192.168.50.96/28", "192.168.50.97"],
            },
            {
              cellsAr: ["وصلة موجّهين", "192.168.50.112/30", "—"],
              cellsEn: ["Router link", "192.168.50.112/30", "—"],
            },
            {
              cellsAr: ["نمو مستقبلي", "192.168.50.116–.255", "محجوز"],
              cellsEn: ["Future growth", "192.168.50.116–.255", "Reserved"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البوابة أول مضيف اتفاق لا قانون",
            en: "Note: gateway as first host is convention, not law",
          },
          body: {
            ar: "بعض الشبكات تضع البوابة آخر مضيف؛ المهم اتفاق موثق واحد يلتزمه الجميع.",
            en: "Some networks put the gateway last; what matters is one documented convention everyone follows.",
          },
        },
      },
      {
        title: {
          ar: "داخل الشبكة: ثابت وبركة وحجز",
          en: "Inside the subnet: static, pool, reservation",
        },
        paragraphs: {
          ar: [
            "قسّم مدى المضيفين مناطق: بوابة وبنية تحتية ثابتة في البداية، وخوادم بعناوين ثابتة أو حجوزات DHCP، وبركة DHCP للأجهزة العادية، وهامش أخير للنمو. مثال شبكة مبيعات .1–.62: البوابة .1، طابعة .2، خادم ملفات .3 بحجز DHCP، بركة DHCP من .10 إلى .60، و.61–.62 احتياط. لا عنوان ثابت يدوي داخل البركة أبدًا.",
            "الحجز أفضل من الثابت اليدوي غالبًا: العنوان موثق مركزيًا في خادم DHCP، وتغييره من مكان واحد، ولا تعارض مع البركة. الثابت اليدوي للبنية التي يجب أن تعمل حتى لو مات DHCP: البوابات والمبدّلات والخوادم الحرجة.",
          ],
          en: [
            "Zone the host range: gateway and static infrastructure at the start, servers with static addresses or DHCP reservations, a DHCP pool for ordinary devices, and a tail margin for growth. Sales network .1–.62 example: gateway .1, printer .2, file server .3 by DHCP reservation, DHCP pool .10 to .60, .61–.62 reserve. Never a manual static inside the pool.",
            "Reservations usually beat manual statics: the address is documented centrally on the DHCP server, changed in one place, never conflicting with the pool. Manual statics are for infrastructure that must work even if DHCP dies: gateways, switches, critical servers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Example DHCP pool + reservation sketch (dnsmasq style)\n# dhcp-range=192.168.50.10,192.168.50.60,255.255.255.192,12h\n# dhcp-host=3c:22:fb:8a:10:4d,192.168.50.3   # file server\n# dhcp-option=option:router,192.168.50.1     # gateway\n# dhcp-option=option:dns-server,192.168.50.1",
          explanation: {
            ar: "بركة وحجز وبوابة وDNS في أربعة أسطر إعداد موثقة.",
            en: "Pool, reservation, gateway, and DNS in four documented config lines.",
          },
          expectedOutput: "Pool .10-.60, server reserved at .3, gateway .1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق قبل أن تنفّذ",
            en: "Tip: document before you implement",
          },
          body: {
            ar: "جدول العنونة يُكتب ويُراجع قبل لمس أي جهاز؛ التنفيذ بعده نسخ من الجدول لا ارتجال.",
            en: "The addressing table is written and reviewed before touching any device; implementation then copies the table, never improvises.",
          },
        },
      },
      {
        title: {
          ar: "عنونة موقع جديد بلا ندم",
          en: "Addressing a new site without regret",
        },
        paragraphs: {
          ar: [
            "موقع جديد اليوم قد يرتبط غدًا بفروع وسحابة وVPN موظفين، فاختر كتلته من مساحة واسعة فريدة: 10.x.0.0/16 برقم موقع مميز، وتجنب الشائع المنزلي. داخلها شبكات منفصلة وظيفيًا: خوادم، مستخدمون، ضيوف، IoT، إدارة — التقسيم الوظيفي يخدم الأمن (جدار ناري بين الشبكات) والتشخيص (عطل قسم لا يغرق الكل ببثه) معًا.",
            "سجّل الخطة في مكان يعرفه الفريق كله وحدّثها مع كل تغيير؛ خطة عنونة قديمة أخطر من غيابها لأنها توهم بالمعرفة. واجعل لكل شبكة مالكًا وغرضًا مكتوبين، فالشبكة مجهولة المالك تُحذف عند أول تنظيف أو تُترك ثغرة.",
          ],
          en: [
            "A new site today may link tomorrow to branches, cloud, and employee VPNs, so choose its block from wide unique space: 10.x.0.0/16 with a distinctive site number, avoiding common home ranges. Inside it, functionally separate networks: servers, users, guests, IoT, management—functional segmentation serves security (firewall between networks) and diagnosis (one department's fault does not flood all with broadcast) together.",
            "Record the plan where the whole team knows it and update it with every change; a stale addressing plan is more dangerous than none because it feigns knowledge. Give every network a written owner and purpose; an ownerless network gets deleted at first cleanup or left as a hole.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\n# Site plan from 10/8: unique, non-home, room to grow\nsite = ipaddress.ip_network('10.42.0.0/16')\nfor name, cidr in [('Servers','10.42.10.0/24'), ('Users','10.42.20.0/23'),\n                   ('Guests','10.42.30.0/24'), ('IoT','10.42.40.0/24'),\n                   ('Mgmt','10.42.99.0/24')]:\n    n = ipaddress.ip_network(cidr)\n    print(name, n, 'inside site:', n.subnet_of(site), 'hosts', n.num_addresses - 2)",
          explanation: {
            ar: "خطة موقع كاملة داخل كتلة فريدة، متحقق من احتوائها.",
            en: "A full site plan inside a unique block, containment verified.",
          },
          expectedOutput:
            "Servers 10.42.10.0/24 inside site: True hosts 254\nUsers 10.42.20.0/23 inside site: True hosts 510\nGuests 10.42.30.0/24 inside site: True hosts 254\nIoT 10.42.40.0/24 inside site: True hosts 254\nMgmt 10.42.99.0/24 inside site: True hosts 254",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعنون فرعًا كبيت",
            en: "Warning: do not address a branch like a home",
          },
          body: {
            ar: "192.168.1.0/24 في فرع تعني صدامًا مؤكدًا مع بيوت الموظفين عند أول VPN.",
            en: "192.168.1.0/24 at a branch means a guaranteed collision with employees' homes at the first VPN.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع الصغير قبل الكبير",
          en: "Mistake: allocating small before large",
        },
        body: {
          ar: "يفتّت المساحة فلا يجد الكبير حد محاذاته رغم كفاية العناوين مجموعًا.",
          en: "Fragments space so the large block cannot find its alignment despite enough total addresses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثابت يدوي داخل بركة DHCP",
          en: "Mistake: manual static inside the DHCP pool",
        },
        body: {
          ar: "الخادم يمنح العنوان لجهاز آخر فيتصارع جهازان على عنوان واحد.",
          en: "The server grants the address to another device and two devices fight over one address.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة في رأس مهندس واحد",
          en: "Mistake: the plan living in one engineer's head",
        },
        body: {
          ar: "غيابه يعني تخمينًا وتداخلات؛ الخطة وثيقة فريق محدثة أو لا خطة.",
          en: "Their absence means guessing and overlaps; the plan is an updated team document or no plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: VLSM جديد كامل",
          en: "Exercise: a fresh full VLSM",
        },
        prompt: {
          ar: "كتلة 10.10.0.0/24 واحتياجات: 100 و50 و25 و10 مضيفين ووصلة موجّهين. نفّذ VLSM بيدك مع جدول بوابات، ثم تحقق بسكربت من عدم التداخل والمتبقي.",
          en: "Block 10.10.0.0/24, needs: 100, 50, 25, 10 hosts and a router link. Execute VLSM by hand with a gateway table, then script-verify no overlap and the remainder.",
        },
        requirements: {
          ar: [
            "ترتيب تنازلي ومحاذاة صحيحة لكل كتلة.",
            "حساب المستهلك والمتبقي.",
          ],
          en: [
            "Descending order and correct alignment per block.",
            "Consumed and remaining computed.",
          ],
        },
        hint: {
          ar: "100 تحتاج /25، و50 تحتاج /26، و25 تحتاج /27، و10 تحتاج /28، والوصلة /30.",
          en: "100 needs /25, 50 needs /26, 25 needs /27, 10 needs /28, link /30.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nplan = ['10.10.0.0/25','10.10.0.128/26','10.10.0.192/27',\n        '10.10.0.224/28','10.10.0.240/30']\nnets = [ipaddress.ip_network(c) for c in plan]\nfor n in nets: print(n, 'hosts', n.num_addresses - 2)\nused = sum(n.num_addresses for n in nets)\nprint('used', used, 'free', 256 - used)",
          explanation: {
            ar: "128+64+32+16+4=244 مستخدمًا و12 حرًا — كتلة شبه ممتلئة بخطة محكمة.",
            en: "128+64+32+16+4=244 used, 12 free—a nearly full block, tightly planned.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة عنونة مكتب صغير",
          en: "Exercise: small-office addressing plan",
        },
        prompt: {
          ar: "مكتب 25 موظفًا وطابعتان وخادم ملفات وضيوف وIoT. صمم خطة عنونة كاملة من كتلة فريدة: شبكات منفصلة وظيفيًا وبوابات وثوابت وبرك DHCP، في جدول موثق.",
          en: "An office of 25 staff, two printers, a file server, guests, and IoT. Design a complete addressing plan from a unique block: functionally separate networks, gateways, statics, and DHCP pools, in a documented table.",
        },
        requirements: {
          ar: [
            "كتلة فريدة غير منزلية شائعة مع مبرر.",
            "فصل ضيوف وIoT عن شبكة العمل.",
          ],
          en: [
            "Unique non-common-home block with justification.",
            "Guests and IoT separated from the work network.",
          ],
        },
        hint: {
          ar: "ابدأ 10.77.0.0/16 مثلًا وقسّم /24 وظيفيًا؛ البساطة هنا أفضل من VLSM ضيق.",
          en: "Start e.g. 10.77.0.0/16 and split /24s functionally; simplicity beats tight VLSM here.",
        },
        solution: {
          language: "python",
          code: "# Plan (documented): site 10.77.0.0/16\n# Users   10.77.10.0/24 gw .1  pool .10-.200\n# Servers 10.77.20.0/24 gw .1  file server .5 static\n# Printers in Servers net: .21, .22 reserved\n# Guests  10.77.30.0/24 gw .1  pool .10-.200, internet only\n# IoT     10.77.40.0/24 gw .1  pool .10-.100, no LAN access\nprint('plan documented: 4 networks, guests/IoT isolated')",
          explanation: {
            ar: "فصل وظيفي بسيط قابل للنمو، وضيوف وIoT معزولان عن العمل.",
            en: "Simple functional separation with growth room; guests and IoT isolated from work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VLSM: الكبير أولًا على حد محاذاته، ثم الأصغر في الفراغات.",
      "مثالنا استهلك 116 من 256 وترك 140 نموًا موثقًا بدل هدر التقسيم المتساوي.",
      "داخل الشبكة: بوابة وثوابت وبركة DHCP وحجوزات بلا تعارض.",
      "لكل موقع كتلة فريدة من 10/8 وتجنّب الشائع المنزلي.",
      "خطة العنونة وثيقة فريق محدثة؛ غير الموثق يتحول لغزًا عند أول عطل.",
    ],
    takeawaysEn: [
      "VLSM: largest first on its alignment boundary, then smaller in the gaps.",
      "Our example used 116 of 256, leaving 140 documented growth instead of equal-split waste.",
      "Inside a subnet: gateway, statics, DHCP pool, and reservations without conflict.",
      "Each site gets a unique block from 10/8, avoiding common home ranges.",
      "The addressing plan is an updated team document; undocumented becomes a riddle at first outage.",
    ],
    glossary: [
      {
        term: "VLSM",
        definition: {
          ar: "أقنعة شبكة فرعية متغيرة الطول: كل قسم شبكة على مقاس حاجته.",
          en: "Variable-length subnet masks: each department sized to its need.",
        },
      },
      {
        term: "Alignment",
        definition: {
          ar: "بدء الكتلة عند مضاعف حجمها، شرط صحة أي شبكة CIDR.",
          en: "A block starting at a multiple of its size, required for any valid CIDR network.",
        },
      },
      {
        term: "DHCP Pool",
        definition: {
          ar: "مدى عناوين يمنحها خادم DHCP للأجهزة العادية مؤقتًا.",
          en: "Address range a DHCP server leases to ordinary devices.",
        },
      },
      {
        term: "Reservation",
        definition: {
          ar: "ربط MAC بعنوان ثابت يمنحه DHCP دائمًا للجهاز نفسه.",
          en: "Binding a MAC to a fixed address DHCP always grants that device.",
        },
      },
      {
        term: "Addressing Plan",
        definition: {
          ar: "وثيقة الشبكات والبوابات والثوابت والبرك والمالكين.",
          en: "Document of networks, gateways, statics, pools, and owners.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Networking demo: VLSM plan verified\npython3 - <<'PY'\nimport ipaddress\nfor c in ('192.168.50.0/26','192.168.50.64/27','192.168.50.96/28','192.168.50.112/30'):\n    n = ipaddress.ip_network(c)\n    print(c, 'usable', n.num_addresses - 2)\nPY",
    quiz: [
      {
        questionAr: "في VLSM لماذا نوزع أكبر شبكة أولًا؟",
        questionEn: "In VLSM why allocate the largest network first?",
        optionsAr: [
          "لأن الكتل الكبيرة تحتاج حدود محاذاة صارمة والتفتيت يمنعها لاحقًا",
          "لأن الكبير أهم إداريًا",
          "لأن DHCP يطلب ذلك",
          "لا سبب، الترتيب حر تمامًا",
        ],
        optionsEn: [
          "Because large blocks need strict alignment boundaries and fragmentation blocks them later",
          "Because large is administratively more important",
          "Because DHCP requires it",
          "No reason, order is fully free",
        ],
        answer: 0,
        explanationAr:
          "توزيع الصغير أولًا يفتت المساحة فلا يجد الكبير حده رغم كفاية المجموع.",
        explanationEn:
          "Allocating small first fragments space so the large block misses its boundary despite enough total.",
      },
      {
        questionAr:
          "بعد توزيع .0/26 و.64/27 في كتلة /24، أين تبدأ الشبكة التالية /28؟",
        questionEn:
          "After allocating .0/26 and .64/27 in a /24 block, where does the next /28 start?",
        optionsAr: [
          ".128 دائمًا",
          ".96 لأن الفراغ التالي يبدأ بعد نهاية .64/27 عند .96",
          ".65 مباشرة",
          ".32 في الفراغات",
        ],
        optionsEn: [
          "Always .128",
          ".96 because free space resumes after .64/27 ends at .96",
          ".65 immediately",
          ".32 in the gaps",
        ],
        answer: 1,
        explanationAr:
          ".0/26 تنتهي .63 و.64/27 تنتهي .95، فالتالي .96 وهو مضاعف 16.",
        explanationEn:
          ".0/26 ends .63 and .64/27 ends .95, so next is .96, a multiple of 16.",
      },
      {
        questionAr:
          "خادم بعنوان ثابت يدوي 192.168.50.20 وبركة DHCP من .10 إلى .60. الخطر؟",
        questionEn:
          "A server manually static at 192.168.50.20 with DHCP pool .10–.60. The risk?",
        optionsAr: [
          "لا خطر إطلاقًا",
          "يتوقف DNS",
          "يمنح DHCP العنوان نفسه لجهاز آخر فيتعارض جهازان",
          "تنكسر المحاذاة",
        ],
        optionsEn: [
          "No risk at all",
          "DNS stops",
          "DHCP grants the same address to another device, causing a conflict",
          "Alignment breaks",
        ],
        answer: 2,
        explanationAr:
          "الثابت داخل البركة وصفة تعارض؛ الحجز أو ثابت خارج البركة هو الحل.",
        explanationEn:
          "Static inside the pool is a conflict recipe; reservation or static outside the pool is the fix.",
      },
      {
        questionAr: "شركة تختار لفرع جديد 192.168.1.0/24. الاعتراض المهني؟",
        questionEn:
          "A company picks 192.168.1.0/24 for a new branch. The professional objection?",
        optionsAr: [
          "العنوان غير صالح تقنيًا",
          "لا اعتراض، هو الأشهر",
          "يحتاج موافقة مزود الإنترنت",
          "صدام مؤكد مع شبكات بيوت الموظفين عند VPN؛ اختر كتلة فريدة من 10/8",
        ],
        optionsEn: [
          "The address is technically invalid",
          "No objection, it is the most common",
          "It needs ISP approval",
          "Guaranteed collision with employees' home networks on VPN; pick a unique 10/8 block",
        ],
        answer: 3,
        explanationAr: "الشائع المنزلي أخطر اختيار لموقع سيُربط عن بُعد.",
        explanationEn:
          "The common home range is the riskiest choice for a site to be remotely linked.",
      },
    ],
  },
  {
    slug: "unit-1-lan-design-project",
    titleAr: "مشروع الوحدة الأولى: تصميم شبكة مكتب كاملة وتوثيقها",
    titleEn:
      "Unit 1 project: designing and documenting a complete office network",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة الأولى كلها: مكتب من 40 موظفًا بثلاثة أقسام وخوادم وضيوف وطابعات وكاميرات، يحتاج تصميم شبكة من الصفر — كتلة عنونة فريدة، تقسيم VLSM أو وظيفي مبرر، بوابات وثوابت وبرك DHCP وحجوزات، أجهزة مبدّلات وموجّه ونقاط وصول بأدوار واضحة، وخطة تحقق باختبارات ping وARP وDNS قبل التسليم. الناتج وثيقة تصميم يستطيع مهندس آخر تنفيذها دون سؤالك، وسلّم تقييم من 100 نقطة كما في مشاريع المنصة.",
    summaryEn:
      "An applied project gathering all of unit one: a 40-person office with three departments, servers, guests, printers, and cameras needs a network designed from zero—a unique addressing block, justified VLSM or functional split, gateways, statics, DHCP pools and reservations, switches, router, and access points with clear roles, and a verification plan with ping, ARP, and DNS tests before handover. The output is a design document another engineer can implement without asking you, with a 100-point rubric as in the platform's projects.",
    duration: "70 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1918",
    prerequisitesAr: [
      "دروس الوحدة الأولى كلها: طبقات وMAC/ARP وعنونة وتقسيم وVLSM.",
      "قدرة كتابة جدول توثيق واضح وقراءة مخطط شبكة بسيط.",
      "هذا مشروع تصميم وتوثيق؛ التنفيذ العتادي الفعلي اختياري بمحاكاة.",
    ],
    prerequisitesEn: [
      "All unit-one lessons: layers, MAC/ARP, addressing, subnetting, VLSM.",
      "Ability to write a clear documentation table and read a simple network diagram.",
      "This is a design and documentation project; real hardware implementation is optional via simulation.",
    ],
    objectivesAr: [
      "تحويل احتياجات مكتب حقيقية إلى شبكات منفصلة وظيفيًا بأحجام مبررة عدديًا.",
      "إنتاج خطة عنونة كاملة: كتلة وشبكات وبوابات وثوابت وبرك وحجوزات بلا تداخل.",
      "اختيار أجهزة بأدوار طبقات صحيحة: مبدّلات وموجّه ونقاط وصول وجدار ناري.",
      "كتابة خطة تحقق باختبارات طبقات من الرابط إلى التطبيق.",
      "تقديم وثيقة تصميم بسلّم التقييم 100 نقطة قابلة لتنفيذ مهندس آخر.",
    ],
    objectivesEn: [
      "Turn real office needs into functionally separated networks with numerically justified sizes.",
      "Produce a complete addressing plan: block, networks, gateways, statics, pools, reservations, no overlap.",
      "Choose devices with correct layer roles: switches, router, access points, firewall.",
      "Write a verification plan with layer tests from link to application.",
      "Deliver a design document with a 100-point rubric another engineer can implement.",
    ],
    explanationAr: [
      "السيناريو: مكتب 40 موظفًا في ثلاثة أقسام (هندسة 20، مبيعات 12، إدارة 8)، خادم ملفات وخادم تطبيقات داخلي، طابعتان، غرفة اجتماعات بضيوف، 6 كاميرات مراقبة، وهواتف VoIP. المتطلبات: الضيوف إنترنت فقط لا يرون شبكة العمل، الكاميرات معزولة لا تصلها إلا محطة المراقبة، الخوادم عناوين ثابتة، ونمو متوقع 50% خلال سنتين. أول قرار: كتلة فريدة من 10/8 مثل 10.60.0.0/16، وتقسيم وظيفي /24 لكل دور بدل VLSM ضيق، لأن المساحة وفيرة والوضوح والفصل الأمني أهم من توفير العناوين هنا — قرار يبرره السياق لا عادة عمياء.",
      "التقسيم المقترح: مستخدمون 10.60.10.0/24 (254 مضيفًا لنمو مضاعف)، خوادم وطابعات 10.60.20.0/24 بثوابت موثقة، ضيوف 10.60.30.0/24، كاميرات 10.60.40.0/24، إدارة أجهزة شبكة 10.60.99.0/24. كل شبكة بوابتها .1 على الموجّه/الجدار الناري الذي يفرض السياسات بينها: ضيوف إلى الإنترنت فقط، كاميرات لا تبدأ اتصالًا لأحد، مستخدمون يصلون الخوادم بمنافذ محددة. الفصل بلا سياسة جدار ناري مجرد عناوين مختلفة؛ السياسة هي الأمن.",
      "الأجهزة بأدوارها: مبدّل مدار (Managed Switch) بمنافذ كافية وVLANs لكل شبكة وظيفية على البنية نفسها، موجّه/جدار ناري بواجهات أو VLAN فرعية لكل شبكة وبواباتها، نقطتا وصول Wi-Fi بSSID عمل وSSID ضيوف منفصلين على VLANين مختلفتين، وخادم DHCP واحد يخدم كل الشبكات عبر مرحّل (Relay) أو واجهات متعددة. كل جهاز له عنوان إدارة في شبكة الإدارة موثق، وكلمات سر قوية وتحديث برمجيات في خطة التسليم.",
      "خطة التحقق قبل التسليم طبقات: روابط ومنافذ مبدّل حية، كل جهاز يأخذ عنوانًا من بركته الصحيحة، ping البوابة ثم خادم داخلي ثم عنوان إنترنت رقمي ثم اسم DNS، ضيف لا يصل خادم ملفات (اختبار سلبي مقصود)، كاميرا لا تصل الإنترنت، وسرعة وتأخير مقاسان وموثقان. الاختبارات السلبية — إثبات أن الممنوع ممنوع فعلًا — نصف قيمة التحقق الأمني، ويغفلها المبتدئون دائمًا.",
    ],
    explanationEn: [
      "Scenario: a 40-person office in three departments (engineering 20, sales 12, management 8), file and internal app servers, two printers, a guest meeting room, 6 surveillance cameras, and VoIP phones. Requirements: guests internet-only, never seeing the work network; cameras isolated, reachable only by the monitoring station; servers static; 50% growth in two years. First decision: a unique block from 10/8 such as 10.60.0.0/16, with functional /24 per role instead of tight VLSM, because space is plentiful and clarity plus security separation outweigh address saving here—a decision justified by context, not blind habit.",
      "Proposed split: users 10.60.10.0/24 (254 hosts for doubled growth), servers and printers 10.60.20.0/24 with documented statics, guests 10.60.30.0/24, cameras 10.60.40.0/24, network-device management 10.60.99.0/24. Each network's gateway is .1 on the router/firewall enforcing inter-network policy: guests to internet only, cameras initiate to nobody, users reach servers on specific ports. Separation without firewall policy is just different addresses; policy is the security.",
      "Devices by role: a managed switch with enough ports and a VLAN per functional network on the same infrastructure, a router/firewall with interfaces or sub-interfaces per network holding the gateways, two Wi-Fi access points with separate work and guest SSIDs on different VLANs, and one DHCP server serving all networks via relay or multiple interfaces. Every device has a documented management address in the management network, with strong passwords and firmware updates in the handover plan.",
      "Pre-handover verification is layered: links and switch ports alive, every device leasing from its correct pool, ping gateway then internal server then numeric internet then DNS name, a guest cannot reach the file server (a deliberate negative test), a camera cannot reach the internet, speed and latency measured and documented. Negative tests—proving the forbidden is truly forbidden—are half of security verification's value, and beginners always skip them.",
    ],
    sections: [
      {
        title: {
          ar: "وثيقة التصميم: الجداول التي تُسلَّم",
          en: "The design document: tables you hand over",
        },
        paragraphs: {
          ar: [
            "وثيقتك فيها خمسة جداول على الأقل: شبكات (اسم وكتلة وبوابة وغرض ومالك)، ثوابت وحجوزات (جهاز وعنوان وMAC)، برك DHCP لكل شبكة، سياسات جدار ناري بين الشبكات (من إلى ماذا)، وخطة تحقق بنتائج متوقعة. مهندس آخر يقرأها فينفّذ ويتحقق دون مكالمة واحدة — هذا معيار الجودة.",
            "أضف مخططًا بسيطًا: إنترنت ← جدار ناري/موجّه ← مبدّل ← أقسام ونقاط وصول وخوادم، مع تسمية كل شبكة بكتلتها. المخطط والجداول يتطابقان رقمًا برقم؛ أي اختلاف بينهما خطأ وثيقة يجب إصلاحه قبل التسليم.",
          ],
          en: [
            "Your document holds at least five tables: networks (name, block, gateway, purpose, owner), statics and reservations (device, address, MAC), DHCP pools per network, inter-network firewall policies (from, to, what), and a verification plan with expected results. Another engineer reads it, implements, and verifies without one phone call—that is the quality bar.",
            "Add a simple diagram: internet → firewall/router → switch → departments, access points, servers, each network labeled with its block. Diagram and tables match number for number; any mismatch is a document error to fix before handover.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nplan = {'Users':'10.60.10.0/24','Servers':'10.60.20.0/24',\n        'Guests':'10.60.30.0/24','Cameras':'10.60.40.0/24',\n        'Mgmt':'10.60.99.0/24'}\nnets = {k: ipaddress.ip_network(v) for k, v in plan.items()}\nfor name, n in nets.items():\n    print(name, n, 'gateway', list(n.hosts())[0])\nnames = list(nets)\nbad = [(a,b) for i,a in enumerate(names) for b in names[i+1:]\n       if nets[a].overlaps(nets[b])]\nprint('overlaps:', bad or 'none')",
          explanation: {
            ar: "خطة المشروع متحقق من عدم تداخلها آليًا قبل أي تنفيذ.",
            en: "Project plan mechanically verified overlap-free before any implementation.",
          },
          expectedOutput:
            "Users 10.60.10.0/24 gateway 10.60.10.1\nServers 10.60.20.0/24 gateway 10.60.20.1\nGuests 10.60.30.0/24 gateway 10.60.30.1\nCameras 10.60.40.0/24 gateway 10.60.40.1\nMgmt 10.60.99.0/24 gateway 10.60.99.1\noverlaps: none",
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع من 100",
            en: "Project rubric out of 100",
          },
          headers: {
            ar: ["البند", "النقاط", "معيار الإتقان"],
            en: ["Item", "Points", "Mastery criterion"],
          },
          rows: [
            {
              cellsAr: [
                "عنونة بلا تداخل ومبررة",
                "25",
                "كتلة فريدة وأحجام بأرقام نمو",
              ],
              cellsEn: [
                "Overlap-free justified addressing",
                "25",
                "Unique block, sizes with growth numbers",
              ],
            },
            {
              cellsAr: [
                "فصل وظيفي وسياسات",
                "25",
                "ضيوف وكاميرات معزولة بسياسة مكتوبة",
              ],
              cellsEn: [
                "Functional separation and policy",
                "25",
                "Guests/cameras isolated, written policy",
              ],
            },
            {
              cellsAr: [
                "ثوابت وبرك وحجوزات",
                "20",
                "لا تعارض ثابت/بركة، بوابات موثقة",
              ],
              cellsEn: [
                "Statics, pools, reservations",
                "20",
                "No static/pool conflict, gateways documented",
              ],
            },
            {
              cellsAr: [
                "أجهزة بأدوار صحيحة",
                "15",
                "مبدّل وموجّه وAP بأدوار طبقات سليمة",
              ],
              cellsEn: [
                "Devices with correct roles",
                "15",
                "Switch/router/AP with sound layer roles",
              ],
            },
            {
              cellsAr: [
                "خطة تحقق إيجابية وسلبية",
                "15",
                "اختبارات طبقات وإثبات المنع",
              ],
              cellsEn: [
                "Positive and negative verification",
                "15",
                "Layer tests and proof of denial",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: VLAN تفصل منطقيًا على عتاد واحد",
            en: "Note: VLANs separate logically on one hardware",
          },
          body: {
            ar: "المبدّل المدار يقسم منافذه شبكات منطقية منفصلة (VLAN) كأنها مبدّلات مستقلة؛ درس التوجيه والتبديل يعمّقها.",
            en: "A managed switch splits its ports into separate logical networks (VLANs) as if independent switches; the routing/switching lesson deepens it.",
          },
        },
      },
      {
        title: {
          ar: "سياسات بين الشبكات: من يصل إلى ماذا",
          en: "Inter-network policy: who reaches what",
        },
        paragraphs: {
          ar: [
            "اكتب السياسة جدولًا قبل إعداد الجدار الناري: ضيوف ← إنترنت سماح، ضيوف ← أي شبكة داخلية منع، مستخدمون ← خوادم بمنافذ التطبيق سماح، كاميرات ← أي وجهة منع بدء اتصال، محطة مراقبة ← كاميرات سماح، إدارة ← أجهزة شبكة سماح من جهاز مسؤول واحد. القاعدة الافتراضية منع ما لم يُسمح صراحة (Default Deny)، وكل سماح له مبرر عمل مكتوب.",
            "بهذا الجدول يصبح إعداد أي جدار ناري ترجمة ميكانيكية، ومراجعة الأمن قراءة جدول لا تخمين قواعد متناثرة. وكل تغيير مستقبلي يعدّل الجدول أولًا ثم الجهاز، فتبقى الوثيقة حقيقة الشبكة.",
          ],
          en: [
            "Write policy as a table before configuring the firewall: guests → internet allow, guests → any internal deny, users → servers on application ports allow, cameras → anywhere deny initiating, monitoring station → cameras allow, management → network devices allow from one admin device. Default deny unless explicitly allowed, and every allow has a written business justification.",
            "With this table, configuring any firewall becomes mechanical translation, and security review becomes reading a table, not guessing scattered rules. Every future change edits the table first, then the device, so the document stays the network's truth.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Verification checklist (run per network, record results)\n# Users PC:   ping 10.60.10.1        # gateway\n#             ping 10.60.20.5        # file server (allowed)\n# Guest phone: ping 10.60.30.1       # gateway ok\n#             ping 10.60.20.5        # MUST FAIL (negative test)\n# Camera net: ping 1.1.1.1           # MUST FAIL (no internet)\n# Any PC:     nslookup example.com   # DNS works",
          explanation: {
            ar: "قائمة تحقق فيها اختباران سلبيان مقصودان يجب أن يفشلا.",
            en: "A checklist with two deliberate negative tests that must fail.",
          },
          expectedOutput:
            "Gateway/server/DNS succeed; guest->server and camera->internet fail as designed",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الفصل بلا سياسة وهم",
            en: "Security: separation without policy is illusion",
          },
          body: {
            ar: "شبكات منفصلة بلا قواعد جدار ناري بينها تتصل بحرية عبر الموجّه؛ السياسة المكتوبة المنفذة هي الفصل الحقيقي.",
            en: "Separate networks without firewall rules between them communicate freely via the router; written enforced policy is the real separation.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء تصميم شائعة وكيف تتجنبها وثيقتك",
          en: "Common design errors and how your document avoids them",
        },
        paragraphs: {
          ar: [
            "أشهرها: شبكة واحدة مسطحة لكل شيء فيرى الضيف الخوادم، وعنونة 192.168.1.0/24 تصدم VPN لاحقًا، وثوابت داخل برك DHCP، وبوابات غير موثقة تتعدد بتعدد المهندسين، ولا خطة نمو فتمتلئ الشبكة في سنة. وثيقتك تتجنبها كلها بقرارات مكتوبة مبررة قبل التنفيذ — وهذا بالضبط ما يميز تصميم مهندس عن تجميع هاوٍ.",
            "راجع وثيقتك بعيون مهندس غريب: هل يستطيع التنفيذ والتحقق والصيانة بعد سنة دون سؤالك؟ كل «سأشرحها شفهيًا» في وثيقتك نقص يجب كتابته الآن.",
          ],
          en: [
            "The famous ones: one flat network for everything so guests see servers; 192.168.1.0/24 colliding with later VPN; statics inside DHCP pools; undocumented gateways multiplying per engineer; no growth plan so the network fills in a year. Your document avoids all of them with written justified decisions before implementation—exactly what distinguishes an engineer's design from a hobbyist's assembly.",
            "Review your document through a stranger-engineer's eyes: can they implement, verify, and maintain after a year without asking you? Every 'I'll explain it verbally' in your document is a gap to write now.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Self-review: growth headroom per network\nneeds = {'Users': 60, 'Servers': 10, 'Guests': 30, 'Cameras': 6}\ncapacity = 254  # each /24\nfor name, need in needs.items():\n    print(name, f'{need}/{capacity}', f'headroom {capacity-need}')\n# 50% growth: users 60->90 still far below 254. Sound.",
          explanation: {
            ar: "فحص هامش نمو عددي لكل شبكة قبل التسليم.",
            en: "Numeric growth-headroom check per network before handover.",
          },
          expectedOutput:
            "Users 60/254 headroom 194\nServers 10/254 headroom 244\nGuests 30/254 headroom 224\nCameras 6/254 headroom 248",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم للنمو المعلن لا للأبد",
            en: "Tip: design for stated growth, not forever",
          },
          body: {
            ar: "هامش 50–100% حكمة؛ شبكة /16 لمكتب 40 شخصًا إفراط يربك الإدارة والبث.",
            en: "50–100% headroom is wisdom; a /16 for a 40-person office is excess confusing management and broadcast.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: شبكة مسطحة واحدة لكل شيء",
          en: "Mistake: one flat network for everything",
        },
        body: {
          ar: "ضيف أو كاميرا مخترقة تصل الخوادم مباشرة؛ الفصل الوظيفي بسياسة هو الأساس.",
          en: "A guest or compromised camera reaches servers directly; functional separation with policy is the foundation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وثيقة بلا اختبارات سلبية",
          en: "Mistake: a document without negative tests",
        },
        body: {
          ar: "إثبات أن المسموح يعمل نصف التحقق؛ إثبات أن الممنوع ممنوع نصفه الأمني.",
          en: "Proving allowed works is half of verification; proving forbidden is forbidden is its security half.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحجام بلا أرقام نمو",
          en: "Mistake: sizes without growth numbers",
        },
        body: {
          ar: "«/24 تكفي» بلا حساب احتياج ونمو تخمين؛ وثّق الأرقام التي بررت كل حجم.",
          en: "'/24 is enough' without need and growth math is guessing; document the numbers justifying each size.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: نفّذ التصميم كاملًا",
          en: "Project exercise: execute the full design",
        },
        prompt: {
          ar: "صمم شبكة المكتب في السيناريو وثيقة كاملة: جداول شبكات وثوابت وبرك وسياسات وخطة تحقق ومخطط، وقيّم نفسك بالسلّم التقييم من 100 مع تبرير كل بند.",
          en: "Design the scenario office network as a complete document: network, static, pool, policy, and verification tables plus diagram, and self-score with the 100-point rubric justifying each item.",
        },
        requirements: {
          ar: [
            "كتلة فريدة مبررة وفصل ضيوف وكاميرات بسياسة مكتوبة.",
            "تحقق آلي من عدم التداخل وخطة اختبارات سلبية.",
          ],
          en: [
            "Justified unique block; guests/cameras separated with written policy.",
            "Mechanical overlap verification and negative-test plan.",
          ],
        },
        hint: {
          ar: "ابدأ بجدول الشبكات الخمس في الدرس وخصّصه بأرقام مكتبك وثوابته.",
          en: "Start from the lesson's five-network table and customize with your office's numbers and statics.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\n# Reference skeleton: verify your own plan the same way\nplan = ['10.60.10.0/24','10.60.20.0/24','10.60.30.0/24',\n        '10.60.40.0/24','10.60.99.0/24']\nnets = [ipaddress.ip_network(c) for c in plan]\nassert not any(a.overlaps(b) for i,a in enumerate(nets) for b in nets[i+1:])\nprint('plan valid:', len(nets), 'networks, no overlap')",
          explanation: {
            ar: "هيكل مرجعي للتحقق؛ وثيقتك الكاملة تضيف الثوابت والسياسات والاختبارات.",
            en: "Reference verification skeleton; your full document adds statics, policies, and tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع تصميمًا معيبًا",
          en: "Exercise: review a flawed design",
        },
        prompt: {
          ar: "مكتب شبكته 192.168.1.0/24 واحدة للكل، خادمه ثابت .20 داخل بركة DHCP ‏.10–.200، وضيوفه على SSID العمل نفسه. اكتب مراجعة بثلاثة عيوب وخطورة كل منها وإصلاحه.",
          en: "An office runs one 192.168.1.0/24 for everything, server static .20 inside DHCP pool .10–.200, guests on the work SSID. Write a review with three flaws, each severity, and its fix.",
        },
        requirements: {
          ar: [
            "عيب أمني وعيب عنونة وعيب تعارض على الأقل.",
            "إصلاح عملي لكل عيب لا مجرد تشخيص.",
          ],
          en: [
            "At least one security, one addressing, one conflict flaw.",
            "A practical fix per flaw, not just diagnosis.",
          ],
        },
        hint: {
          ar: "فكّر: من يرى من؟ ماذا يصدم VPN؟ من يتنازع .20؟",
          en: "Think: who sees whom? What collides with VPN? Who fights over .20?",
        },
        solution: {
          language: "bash",
          code: "# Review findings:\n# 1 SECURITY: flat network, guests see servers -> separate\n#   guest VLAN/SSID + firewall default-deny to LAN.\n# 2 ADDRESSING: 192.168.1.0/24 collides with home VPN ->\n#   re-address site to unique 10.x block.\n# 3 CONFLICT: static .20 inside pool -> reservation or\n#   move static outside pool, document in plan.",
          explanation: {
            ar: "ثلاثة عيوب بثلاثة إصلاحات: فصل، إعادة عنونة فريدة، حجز موثق.",
            en: "Three flaws, three fixes: separation, unique re-addressing, documented reservation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصميم قرارات مكتوبة مبررة قبل التنفيذ: كتلة وفصل وأحجام بأرقام نمو.",
      "الفصل الوظيفي بلا سياسة جدار ناري وهم؛ السياسة هي الأمن.",
      "وثيقة بخمسة جداول ومخطط يستطيع مهندس غريب تنفيذها دون سؤالك.",
      "التحقق إيجابي وسلبي: المسموح يعمل والممنوع ممنوع فعلًا.",
      "سلّم التقييم 100 نقطة: عنونة 25 وفصل 25 وثوابت 20 وأجهزة 15 وتحقق 15.",
    ],
    takeawaysEn: [
      "Design is written justified decisions before implementation: block, separation, sizes with growth numbers.",
      "Functional separation without firewall policy is illusion; policy is the security.",
      "A document of five tables and a diagram a stranger engineer can implement without asking you.",
      "Verification is positive and negative: allowed works, forbidden truly forbidden.",
      "100-point rubric: addressing 25, separation 25, statics 20, devices 15, verification 15.",
    ],
    glossary: [
      {
        term: "VLAN",
        definition: {
          ar: "شبكة محلية منطقية منفصلة على مبدّل مدار واحد.",
          en: "A separate logical LAN on one managed switch.",
        },
      },
      {
        term: "Default Deny",
        definition: {
          ar: "قاعدة جدار ناري: منع كل ما لم يُسمح به صراحة.",
          en: "Firewall rule: deny everything not explicitly allowed.",
        },
      },
      {
        term: "Negative Test",
        definition: {
          ar: "اختبار يثبت أن اتصالًا ممنوعًا يفشل فعلًا كما صُمم.",
          en: "A test proving a forbidden connection truly fails as designed.",
        },
      },
      {
        term: "Relay (DHCP)",
        definition: {
          ar: "تمرير طلبات DHCP من شبكة إلى خادم في شبكة أخرى عبر الموجّه.",
          en: "Forwarding DHCP requests from one network to a server in another via the router.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم ببنود ونقاط ومعايير إتقان معلنة.",
          en: "Scoring scale with items, points, and stated mastery criteria.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Networking demo: office plan check\npython3 - <<'PY'\nimport ipaddress\nplan = {'Users':'10.60.10.0/24','Servers':'10.60.20.0/24',\n        'Guests':'10.60.30.0/24','Cameras':'10.60.40.0/24'}\nfor name, cidr in plan.items():\n    n = ipaddress.ip_network(cidr)\n    print(name, cidr, 'gateway', list(n.hosts())[0])\nPY",
    quiz: [
      {
        questionAr:
          "ضيوف مكتب على شبكة منفصلة لكن بلا قواعد جدار ناري بينها وبين شبكة الخوادم. الحكم؟",
        questionEn:
          "Office guests on a separate network but no firewall rules between it and the server network. Verdict?",
        optionsAr: [
          "غير معزولين فعليًا: الموجّه يوصل الشبكتين بحرية بلا سياسة منع",
          "معزولون تمامًا بمجرد اختلاف العناوين",
          "معزولون إن اختلف SSID",
          "العزل يحتاج كابلات منفصلة حتمًا",
        ],
        optionsEn: [
          "Not truly isolated: the router freely connects both networks without deny policy",
          "Fully isolated merely by different addresses",
          "Isolated if the SSID differs",
          "Isolation strictly requires separate cables",
        ],
        answer: 0,
        explanationAr: "الفصل بالعنونة بلا سياسة منع لا يمنع أي اتصال.",
        explanationEn:
          "Addressing separation without deny policy prevents no connection.",
      },
      {
        questionAr: "أي اختبار تحقق يثبت عزل الكاميرات؟",
        questionEn: "Which verification test proves camera isolation?",
        optionsAr: [
          "ping الكاميرا من محطة المراقبة ينجح فقط",
          "محاولة ping من شبكة الكاميرات إلى الإنترنت وخادم الملفات يجب أن تفشل",
          "الكاميرا تأخذ عنوان DHCP",
          "رابط الكاميرا أخضر على المبدّل",
        ],
        optionsEn: [
          "Pinging the camera from the monitoring station succeeds, only",
          "Ping from the camera network to internet and file server must fail",
          "The camera leases a DHCP address",
          "The camera link light is green on the switch",
        ],
        answer: 1,
        explanationAr:
          "الاختبار السلبي يثبت المنع؛ نجاح المسموح وحده لا يثبت العزل.",
        explanationEn:
          "The negative test proves denial; allowed success alone does not prove isolation.",
      },
      {
        questionAr:
          "مكتب 40 موظفًا بنمو 50% اختار شبكة مستخدمين /24. التقييم العددي؟",
        questionEn:
          "A 40-person office with 50% growth chose a /24 user network. Numeric assessment?",
        optionsAr: [
          "ضيق: سيمتلئ فورًا",
          "مفرط حد الخطأ المهني",
          "سليم: 60 متوقعًا من سعة 254 بهامش واسع موثق",
          "لا يمكن تقييمه بلا DNS",
        ],
        optionsEn: [
          "Too tight: fills immediately",
          "Excessive to professional error",
          "Sound: 60 expected of 254 capacity with wide documented headroom",
          "Cannot assess without DNS",
        ],
        answer: 2,
        explanationAr:
          "أرقام الاحتياج والنمو تبرر الحجم؛ الهامش الواسع هنا وضوح لا هدر مؤذٍ.",
        explanationEn:
          "Need and growth numbers justify the size; wide headroom here is clarity, not harmful waste.",
      },
      {
        questionAr: "وثيقة تصميم ممتازة بمعيار المنصة هي التي...؟",
        questionEn:
          "An excellent design document by the platform's bar is one that...?",
        optionsAr: [
          "طويلة جدًا بصفحات كثيرة",
          "فيها مخطط ملون فقط",
          "يعرفها مهندس واحد عن ظهر قلب",
          "ينفّذها ويتحقق منها مهندس غريب دون سؤال صاحبها",
        ],
        optionsEn: [
          "Is very long with many pages",
          "Has only a colorful diagram",
          "One engineer knows it by heart",
          "A stranger engineer implements and verifies it without asking its author",
        ],
        answer: 3,
        explanationAr:
          "قابلية التنفيذ والتحقق والصيانة من الوثيقة وحدها هي المعيار.",
        explanationEn:
          "Implementability, verifiability, and maintainability from the document alone are the bar.",
      },
    ],
  },
];
