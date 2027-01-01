import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "network-discovery-inventory",
    titleAr:
      "اكتشاف الشبكة وجرد الخدمات (Network Discovery & Service Inventory): ما الذي يستمع في مختبرك؟",
    titleEn:
      "Network discovery and service inventory: what is listening in your lab?",
    summaryAr:
      "نرسم خريطة مختبرنا الشبكية بأدوات جرد مثل Nmap على شبكتنا المعزولة فقط: اكتشاف الأجهزة الحية، المنافذ المفتوحة، بصمات الخدمات وإصداراتها، وقراءة النتائج بعين المدافع الذي يقلص سطح الهجوم (Attack Surface) ويغلق ما لا يحتاجه، مع ضبط معدل ونطاق يحترم قواعد الاشتباك.",
    summaryEn:
      "We map our lab network with inventory tools such as Nmap on our isolated network only: discovering live hosts, open ports, service fingerprints and versions, and reading results with a defender's eye that shrinks the attack surface and closes what is not needed, with rate and scope settings respecting the rules of engagement.",
    duration: "65 دقيقة",
    source: "https://nmap.org/book/",
    prerequisitesAr: [
      "مختبر معزول بأجهزة موثقة العناوين والأدوار.",
      "أساسيات TCP وUDP والمنافذ والمصافحة الثلاثية.",
      "الجرد على شبكة مختبرك فقط وبعناوينها الموثقة.",
    ],
    prerequisitesEn: [
      "An isolated lab with documented machine addresses and roles.",
      "TCP and UDP basics, ports, and the three-way handshake.",
      "Inventory on your lab network only, at its documented addresses.",
    ],
    objectivesAr: [
      "اكتشاف الأجهزة الحية في شبكة المختبر ومقارنتها بالمخزون الموثق.",
      "فحص منافذ هدف مختبر وقراءة حالاتها: مفتوح ومغلق ومصفّى.",
      "تحديد بصمات الخدمات وإصداراتها وربطها بمخاطر معروفة.",
      "تقليص سطح الهجوم بإغلاق خدمات لا يحتاجها الهدف.",
      "ضبط نطاق الفحص ومعدله وفق قواعد الاشتباك وتوثيق النتائج.",
    ],
    objectivesEn: [
      "Discover live hosts in the lab network and compare with documented inventory.",
      "Scan a lab target's ports and read their states: open, closed, filtered.",
      "Identify service fingerprints and versions and relate them to known risks.",
      "Shrink the attack surface by closing services the target does not need.",
      "Set scan scope and rate per rules of engagement and document results.",
    ],
    explanationAr: [
      "جرد الشبكة (Network Inventory) سؤال دفاعي قبل أن يكون هجوميًا: ما الأجهزة الحية، وما الخدمات التي تستمع، وبأي إصدارات؟ مدافع لا يعرف سطحه لا يستطيع حمايته، وجهاز منسي بخدمة قديمة على شبكة حقيقية هو القصة المتكررة وراء اختراقات كثيرة. في مختبرك تتعلم الجرد على أجهزة تعرفها وتملكها، فتقارن ما يكشفه الفحص بما وثقته، وأي فرق بينهما درس بحد ذاته.",
      "فحص المنافذ (Port Scanning) يستفسر كل منفذ: رد SYN-ACK يعني خدمة تستمع (مفتوح)، وRST يعني لا مستمع (مغلق)، وصمت أو رد مصفّى يعني جدارًا ناريًا يتدخل غالبًا. Nmap يجمع هذا بذكاء وتوقيت قابل للضبط، ويضيف اكتشاف إصدار الخدمة (Service Version Detection) بإرسال محفزات آمنة وقراءة البنرات. النتيجة خريطة سطح: كل منفذ مفتوح باب يجب أن يبرر وجوده.",
      "قراءة النتائج بعين المدافع تعني أسئلة متتابعة: هل أحتاج هذه الخدمة؟ هل إصدارها مدعوم ومحدّث؟ هل تستمع على الواجهة الصحيحة أم كل الواجهات؟ هل محمية بمصادقة وجدران؟ خدمة إدارة مكشوفة بلا حاجة، أو إصدار منتهي الدعم، أو بنر يكشف تفاصيل زائدة — كلها ملاحظات تقرير بإصلاح واضح: إغلاق، تحديث، تقييد واجهة، أو تحصين. الجرد بلا قرارات تقليص مجرد قائمة.",
      "انضباط الفحص جزء من أخلاقياته: نطاق مكتوب بعناوين المختبر فقط داخل أمر الفحص نفسه، معدل معتدل لا يغرق هدفًا ضعيفًا فيسقطه، وتوقيت متفق عليه في أي عمل مصرح خارج المختبر، وحفظ المخرجات في الأدلة بمقارنة زمنية. فحص سريع عنيف قد يعطل خدمة هشة؛ المدافع المحترف يجرد دون أن يكسر، ويعيد الجرد بعد كل تغيير ليثبت أن السطح تقلص فعلًا.",
    ],
    explanationEn: [
      "Network inventory is a defensive question before an offensive one: which hosts are live, which services listen, at which versions? A defender who does not know their surface cannot protect it, and a forgotten machine with an old service on a real network is the recurring story behind many breaches. In your lab you learn inventory on machines you know and own, comparing what the scan reveals with what you documented; any difference is itself a lesson.",
      "Port scanning queries each port: a SYN-ACK reply means a listening service (open), RST means no listener (closed), and silence or a filtered reply usually means a firewall intervening. Nmap gathers this intelligently with adjustable timing and adds service version detection by sending safe probes and reading banners. The result is a surface map: every open port is a door that must justify its existence.",
      "Reading results with a defender's eye means successive questions: do I need this service? Is its version supported and updated? Does it listen on the right interface or all interfaces? Is it protected by authentication and firewalling? An exposed management service without need, an end-of-life version, or a banner revealing excess detail—all are report findings with clear fixes: close, update, restrict interface, or harden. Inventory without shrinking decisions is merely a list.",
      "Scan discipline is part of its ethics: written scope with lab addresses only inside the scan command itself, a moderate rate that does not flood a weak target into falling over, agreed timing in any authorized work beyond the lab, and outputs saved as evidence for time comparison. A fast violent scan can break a fragile service; the professional defender inventories without breaking, and re-inventories after each change to prove the surface truly shrank.",
    ],
    sections: [
      {
        title: {
          ar: "اكتشاف الأجهزة الحية ومقارنتها بالمخزون",
          en: "Discovering live hosts and comparing with inventory",
        },
        paragraphs: {
          ar: [
            "ابدأ باكتشاف خفيف على نطاق شبكة المختبر الموثق فقط، وقارن النتيجة بجدول مخزونك: جهاز موثق لا يظهر يعني إيقافًا أو عطلًا، وجهاز يظهر بلا توثيق يعني سؤالًا فوريًا عن مصدره وعزل شبكتك. في مختبر سليم تتطابق القائمتان تمامًا، وأي اختلاف يوقف الجلسة للتحقق.",
            "وثّق الاكتشاف بتاريخه ونطاقه وأداته وإصدارها؛ جرد اليوم خط أساس (Baseline) تقارن به جرد الغد، والانحراف عن خط الأساس إشارة إنذار مبكرة في أي بيئة حقيقية.",
          ],
          en: [
            "Start with light discovery on the documented lab network range only, and compare with your inventory table: a documented machine not appearing means shutdown or fault; a machine appearing undocumented means an immediate question about its origin and your network isolation. In a sound lab the two lists match exactly, and any difference stops the session for verification.",
            "Document discovery with date, range, tool, and version; today's inventory is a baseline against which tomorrow's is compared, and drift from baseline is an early warning in any real environment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# اكتشاف مضيف على شبكة مختبر فرعية فقط (نطاق موثق)\n# nmap -sn 192.168.56.0/24 -oN evidence/discovery.txt\necho "scope: 192.168.56.0/24 (lab only)  compare against lab-inventory.txt"\necho "expected: attacker .5, web .10, db .11, monitor .20 - nothing else"',
          explanation: {
            ar: "اكتشاف مقيد بنطاق المختبر ومقارن بالمخزون الموثق.",
            en: "Discovery bounded to the lab range and compared with documented inventory.",
          },
          expectedOutput: "scope: 192.168.56.0/24",
        },
        table: {
          title: {
            ar: "قرار: ماذا تعني حالة المنفذ؟",
            en: "Decision: what does a port state mean?",
          },
          headers: {
            ar: ["الحالة", "المعنى", "إجراء المدافع"],
            en: ["State", "Meaning", "Defender action"],
          },
          rows: [
            {
              cellsAr: [
                "مفتوح (Open)",
                "خدمة تستمع وترد",
                "تبرير وجودها وتحصينها أو إغلاقها",
              ],
              cellsEn: [
                "Open",
                "A service listens and replies",
                "Justify and harden it, or close it",
              ],
            },
            {
              cellsAr: [
                "مغلق (Closed)",
                "الجهاز حي ولا مستمع على المنفذ",
                "لا إجراء، معلومة خريطة",
              ],
              cellsEn: [
                "Closed",
                "Host alive, no listener on the port",
                "No action; map information",
              ],
            },
            {
              cellsAr: [
                "مصفّى (Filtered)",
                "جدار ناري يمنع الحسم",
                "التحقق أن التصفية مقصودة وموثقة",
              ],
              cellsEn: [
                "Filtered",
                "A firewall prevents determination",
                "Verify filtering is intended and documented",
              ],
            },
            {
              cellsAr: [
                "مفتوح بإصدار منتهي الدعم",
                "خدمة معروفة الثغرات غالبًا",
                "تحديث أو عزل أو إغلاق عاجل",
              ],
              cellsEn: [
                "Open, end-of-life version",
                "A service with likely known flaws",
                "Urgent update, isolation, or closure",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جهاز غريب في الاكتشاف يوقف الجلسة",
            en: "Warning: a strange host in discovery stops the session",
          },
          body: {
            ar: "لا تفحص الغريب؛ تحقق من عزل شبكتك ومصدره أولًا.",
            en: "Do not scan the stranger; verify your network isolation and its origin first.",
          },
        },
      },
      {
        title: {
          ar: "فحص منافذ وخدمات هدف المختبر",
          en: "Scanning a lab target's ports and services",
        },
        paragraphs: {
          ar: [
            "افحص هدفًا واحدًا بمنافذ شائعة أولًا ثم وسّع عند الحاجة، مع اكتشاف إصدار الخدمة، واحفظ المخرجات ملفًا في الأدلة. اقرأ كل سطر: منفذ وبروتوكول وحالة وخدمة وإصدار، واسأل عن كل مفتوح: لماذا يوجد؟ من يحتاجه؟ على أي واجهة يستمع؟",
            "قارن نتيجة الفحص الخارجي بما يقوله الهدف عن نفسه من داخله (أدوات الاستماع المحلية). خدمة تراها من الخارج ولا تعرفها من الداخل، أو العكس، تكشف جدارًا أو إعادة توجيه أو عملية منسية تستحق التحقيق.",
          ],
          en: [
            "Scan one target's common ports first, widen when needed, with service version detection, saving output to evidence. Read every line: port, protocol, state, service, version, and ask of each open one: why does it exist? Who needs it? On which interface does it listen?",
            "Compare the external scan result with what the target says about itself from inside (local listening tools). A service seen from outside but unknown inside, or vice versa, reveals a firewall, forwarding, or forgotten process worth investigating.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# جرد خدمة هدف مختبر واحد، توقيت معتدل، مخرج محفوظ\n# nmap -sV -T3 --top-ports 100 192.168.56.10 -oN evidence/web-01-services.txt\necho "target: 192.168.56.10 only | timing: moderate | output: evidence/"\necho "read each open port: why exists? who needs it? which interface?"',
          explanation: {
            ar: "فحص هدف واحد بمعدل معتدل ومخرجات محفوظة للتحليل.",
            en: "Scanning one target at moderate rate with output saved for analysis.",
          },
          expectedOutput: "target: 192.168.56.10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس ثم مقارنة بعد كل تغيير",
            en: "Tip: baseline, then compare after every change",
          },
          body: {
            ar: "قيمة الجرد في المقارنة الزمنية؛ فحص وحيد صورة، وفحصان فيلم.",
            en: "Inventory value is in time comparison; one scan is a photo, two are a film.",
          },
        },
      },
      {
        title: {
          ar: "تقليص سطح الهجوم وإعادة الجرد",
          en: "Shrinking the attack surface and re-inventorying",
        },
        paragraphs: {
          ar: [
            "لكل خدمة مفتوحة قرار مكتوب: إبقاء مبرر مع تحصين، أو تقييد بواجهة المختبر فقط، أو إغلاق. نفّذ القرار على الهدف، ثم أعد الفحص نفسه بالأداة نفسها والإعدادات نفسها، وقارن المخرجات؛ اختفاء المنفذ من الفحص الثاني هو دليل الإصلاح القابل للعرض.",
            "سطح الهجوم الأصغر ليس هدفًا جماليًا: كل خدمة مغلقة فئة ثغرات كاملة أُلغيت، وكل واجهة مقيدة طريق وصول قُطع. وثّق قبل وبعد في تقريرك؛ لغة الأرقام — من تسعة منافذ مفتوحة إلى ثلاثة مبررة — تقنع الإدارة أكثر من وصف عام.",
          ],
          en: [
            "For each open service a written decision: keep justified with hardening, restrict to the lab interface only, or close. Apply the decision on the target, then repeat the same scan with the same tool and settings and compare outputs; the port's disappearance in the second scan is presentable proof of the fix.",
            "A smaller attack surface is not an aesthetic goal: every closed service cancels a whole flaw category, every restricted interface cuts an access path. Document before and after in your report; the language of numbers—from nine open ports to three justified—persuades management more than general description.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فرق سطح هجوم: قبل مقابل بعد تقوية\nbefore = {22, 80, 443, 3306, 8080, 21, 23}\nafter = {22, 443}\nprint("closed:", sorted(before - after))\nprint("remaining justified:", sorted(after))\nprint(f"surface reduced {len(before)} -> {len(after)} open ports")',
          explanation: {
            ar: "فرق قبل وبعد يحوّل التحصين إلى رقم قابل للعرض.",
            en: "A before-after diff turns hardening into a presentable number.",
          },
          expectedOutput: "closed: [21, 23, 80, 3306, 8080]\nremaining justified: [22, 443]\nsurface reduced 7 -> 2 open ports",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البنر المفصّل معلومة هدية للمهاجم",
            en: "Note: a detailed banner is gift information for attackers",
          },
          body: {
            ar: "قلل تفاصيل إصدار الخدمة حيث أمكن دون كسر التوافق؛ الغموض وحده ليس حماية لكنه لا يهدي خريطة.",
            en: "Reduce service version detail where possible without breaking compatibility; obscurity alone is not protection, but it need not gift a map.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: فحص نطاقات خارج مختبرك",
          en: "Mistake: scanning ranges outside your lab",
        },
        body: {
          ar: "الجرد المشروع على شبكتك المصرحة فقط؛ الفضول الشبكي انتهاك.",
          en: "Legitimate inventory is on your authorized network only; network curiosity is a violation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل فحص عنيف يسقط هدفًا هشًا",
          en: "Mistake: a violent scan rate felling a fragile target",
        },
        body: {
          ar: "معدل معتدل وتوقيت متفق عليه؛ الجرد لا يكسر ما يجرده.",
          en: "Moderate rate and agreed timing; inventory must not break what it inventories.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة منافذ بلا قرارات تقليص",
          en: "Mistake: a port list without shrinking decisions",
        },
        body: {
          ar: "كل مفتوح يحتاج تبريرًا وتحصينًا أو إغلاقًا موثقًا.",
          en: "Every open port needs justification and hardening, or documented closure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد مختبرك ومقارنته بالمخزون",
          en: "Exercise: inventory your lab and compare with records",
        },
        prompt: {
          ar: "اكتشف الأجهزة الحية في شبكة مختبرك، قارنها بجدول المخزون، ووثق أي فرق وحكمك على العزل.",
          en: "Discover live hosts in your lab network, compare with the inventory table, and document any difference and your isolation verdict.",
        },
        requirements: {
          ar: ["نطاق مختبر فقط في الأمر.", "مقارنة صريحة وحكم مكتوب."],
          en: [
            "Lab range only in the command.",
            "Explicit comparison and written verdict.",
          ],
        },
        hint: {
          ar: "تطابق القائمتين نتيجة تستحق التسجيل كأي اختلاف.",
          en: "Matching lists are a result worth recording, like any difference.",
        },
        solution: {
          language: "bash",
          code: "# قارن مكتشفًا مقابل موثق (املأ بنتائجك فعلية)\ncat > discovery-check.txt <<'EOF'\ndocumented: .5 attacker, .10 web, .11 db, .20 monitor\ndiscovered: (paste your scan summary here)\nverdict: match / investigate difference before proceeding\nEOF\ncat discovery-check.txt",
          explanation: {
            ar: "المقارنة الموثقة هي قيمة الجرد لا الفحص وحده.",
            en: "The documented comparison is inventory's value, not the scan alone.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرارات سطح هجوم لهدف واحد",
          en: "Exercise: attack-surface decisions for one target",
        },
        prompt: {
          ar: "افحص خدمات هدف محلي، واكتب لكل منفذ مفتوح قرارًا: إبقاء مبرر أو تقييد أو إغلاق، ثم نفّذ قرارًا واحدًا وأعد الفحص لإثباته.",
          en: "Scan a local target's services, write a decision per open port—justified keep, restrict, or close—then apply one decision and rescan to prove it.",
        },
        requirements: {
          ar: ["قرار مكتوب لكل مفتوح.", "فحص قبل وبعد محفوظان."],
          en: [
            "A written decision per open port.",
            "Before and after scans saved.",
          ],
        },
        hint: {
          ar: "ابدأ بخدمة لا تحتاجها فعلًا؛ إغلاقها أوضح دليل.",
          en: "Start with a service you truly do not need; closing it is the clearest proof.",
        },
        solution: {
          language: "python",
          code: 'decisions = {22: "keep: admin, key-only", 80: "redirect to 443",\n             3306: "restrict: lab interface only", 21: "close: unused FTP"}\nfor port, decision in sorted(decisions.items()):\n    print(port, "->", decision)',
          explanation: {
            ar: "قرار لكل باب يجعل السطح مقصودًا لا متراكمًا.",
            en: "A decision per door makes the surface intentional, not accumulated.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجرد سؤال دفاعي: ما الذي يستمع وبأي إصدار ولماذا؟",
      "حالات المنافذ تخبرك عن الخدمة والجدار معًا.",
      "كل منفذ مفتوح يحتاج تبريرًا وتحصينًا أو إغلاقًا.",
      "نطاق مكتوب ومعدل معتدل ومخرجات محفوظة انضباط لا اختياري.",
      "إعادة الجرد بعد التغيير دليل تقليص السطح القابل للعرض.",
    ],
    takeawaysEn: [
      "Inventory is a defensive question: what listens, at which version, and why?",
      "Port states tell you about both service and firewall.",
      "Every open port needs justification and hardening, or closure.",
      "Written scope, moderate rate, and saved output are discipline, not optional.",
      "Re-inventory after change is presentable proof of surface shrinking.",
    ],
    glossary: [
      {
        term: "جرد الشبكة (Network Inventory)",
        definition: {
          ar: "خريطة الأجهزة الحية والخدمات المستمعة وإصداراتها.",
          en: "A map of live hosts, listening services, and their versions.",
        },
      },
      {
        term: "فحص المنافذ (Port Scanning)",
        definition: {
          ar: "استفسار المنافذ لمعرفة المفتوح والمغلق والمصفّى.",
          en: "Querying ports to learn open, closed, and filtered states.",
        },
      },
      {
        term: "بصمة الخدمة (Service Fingerprint)",
        definition: {
          ar: "تحديد نوع الخدمة وإصدارها من ردودها وبنراتها.",
          en: "Identifying service type and version from replies and banners.",
        },
      },
      {
        term: "سطح الهجوم (Attack Surface)",
        definition: {
          ar: "مجموع نقاط الدخول القابلة للوصول في نظام.",
          en: "The sum of reachable entry points in a system.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "جرد موثق تقارن به الجرود اللاحقة لكشف الانحراف.",
          en: "A documented inventory against which later ones reveal drift.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ملخص قرارات سطح\nports = {22: "keep-justified", 80: "redirect", 3306: "restrict", 21: "close", 23: "close"}\nfor port, decision in sorted(ports.items()):\n    print(f"port {port:5d} {decision}")\nprint("open after hardening:", sum(1 for d in ports.values() if d.startswith("keep")))',
    quiz: [
      {
        questionAr: "ظهر في اكتشاف شبكة مختبرك جهاز لا تعرفه. أول إجراء؟",
        questionEn:
          "Discovery of your lab network shows a host you do not know. First action?",
        optionsAr: [
          "فحص منافذه لتعرف ما هو",
          "تجربة دخول افتراضي عليه",
          "إيقاف الجلسة والتحقق من العزل ومصدر الجهاز دون فحصه",
          "تجاهله إن لم يزعجك",
        ],
        optionsEn: [
          "Scan its ports to identify it",
          "Try default login on it",
          "Stop the session and verify isolation and the host's origin without scanning it",
          "Ignore it if it does not bother you",
        ],
        answer: 2,
        explanationAr:
          "الغريب خارج النطاق وإشارة عزل محتملة؛ التحقق قبل أي لمس.",
        explanationEn:
          "The stranger is out of scope and a possible isolation signal; verify before any touch.",
      },
      {
        questionAr: "منفذ حالته مصفّى (Filtered) تعني غالبًا؟",
        questionEn: "A port in filtered state usually means?",
        optionsAr: [
          "خدمة مفتوحة بالتأكيد",
          "جهاز مطفأ بالتأكيد",
          "منفذ آمن تمامًا",
          "جدار ناري يتدخل فيمنع حسم وجود مستمع",
        ],
        optionsEn: [
          "A definitely open service",
          "A definitely powered-off host",
          "A completely safe port",
          "A firewall intervenes, preventing determination of a listener",
        ],
        answer: 3,
        explanationAr:
          "التصفية تخبرك عن الجدار لا عن الخدمة؛ تحتاج تحققًا من الداخل.",
        explanationEn:
          "Filtering tells you about the firewall, not the service; verify from inside.",
      },
      {
        questionAr:
          "هدف مختبر يعرض قاعدة بيانات على كل الواجهات بلا حاجة خارجية. قرار المدافع؟",
        questionEn:
          "A lab target exposes its database on all interfaces with no external need. Defender decision?",
        optionsAr: [
          "تقييدها بواجهة المختبر أو المحلي وإعادة الجرد لإثبات التقييد",
          "تركها فهي داخل مختبر",
          "تغيير منفذها فقط",
          "إخفاء بنرها فقط",
        ],
        optionsEn: [
          "Restrict it to the lab or local interface and re-inventory to prove restriction",
          "Leave it; it is inside a lab",
          "Only change its port",
          "Only hide its banner",
        ],
        answer: 0,
        explanationAr:
          "تقليص الواجهات يقطع طرق وصول كاملة، وإعادة الجرد دليل الإصلاح.",
        explanationEn:
          "Restricting interfaces cuts whole access paths; re-inventory proves the fix.",
      },
      {
        questionAr: "لماذا معدل فحص معتدل حتى داخل مختبرك؟",
        questionEn: "Why a moderate scan rate even inside your lab?",
        optionsAr: [
          "لأن الأدوات تمنع السرعة",
          "لبناء عادة مهنية لا تسقط خدمة هشة ولنتائج قابلة للمقارنة",
          "لإخفاء الفحص عن نفسك",
          "لا سبب، الأسرع أفضل دائمًا",
        ],
        optionsEn: [
          "Because tools forbid speed",
          "To build a professional habit that fells no fragile service, with comparable results",
          "To hide the scan from yourself",
          "No reason; faster is always better",
        ],
        answer: 1,
        explanationAr: "الانضباط داخل المختبر هو ما تحمله لأي عمل مصرح لاحقًا.",
        explanationEn:
          "Discipline inside the lab is what you carry to any later authorized work.",
      },
    ],
  },
  {
    slug: "web-lab-auth-access-control",
    titleAr:
      "مختبر ويب: المصادقة والتحكم بالوصول (Web Lab: Authentication & Access Control) بحسابَي اختبار",
    titleEn:
      "Web lab: authentication and access control with two test accounts",
    summaryAr:
      "نختبر قلب أمن الويب على هدفنا المحلي بحسابَي اختبار بأدوار مختلفة: مصادقة (Authentication) وجلسات وحدود محاولات، وتفويض (Authorization) لكل كائن ووظيفة، وكشف كسر التحكم بالوصول (Broken Access Control) وIDOR بمقارنة ما يراه الحسابان، ثم كتابة الإصلاح والتحقق منه بإعادة الاختبار.",
    summaryEn:
      "We test the heart of web security on our local target with two test accounts of different roles: authentication, sessions, and attempt limits; authorization per object and function; and detecting broken access control and IDOR by comparing what the two accounts see—then writing the fix and verifying it by retest.",
    duration: "70 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    prerequisitesAr: [
      "هدف ويب محلي ضعيف عمدًا يعمل على شبكتك المعزولة.",
      "وكيل اعتراض مضبوط النطاق من درس مراقبة الحركة.",
      "حسابا اختبار وهميان بأدوار مختلفة على الهدف.",
    ],
    prerequisitesEn: [
      "A deliberately weak local web target on your isolated network.",
      "A scope-configured intercepting proxy from the traffic lesson.",
      "Two synthetic test accounts with different roles on the target.",
    ],
    objectivesAr: [
      "التمييز عمليًا بين المصادقة والتفويض واختبار كل منهما.",
      "فحص جلسة: إنشاء وانتهاء وإلغاء عند الخروج وتغيير كلمة المرور.",
      "اختبار تفويض الكائنات بحسابين وكشف IDOR بأقل إثبات.",
      "اختبار تفويض الوظائف: ما يراه المستخدم العادي من وظائف الإدارة.",
      "كتابة إصلاح خادمي وإعادة اختبار تثبت إغلاق الباب.",
    ],
    objectivesEn: [
      "Distinguish authentication from authorization practically and test each.",
      "Examine a session: creation, expiry, and invalidation on logout and password change.",
      "Test object authorization with two accounts and detect IDOR with minimal proof.",
      "Test function authorization: what an ordinary user can reach of admin functions.",
      "Write a server-side fix and a retest proving the door closed.",
    ],
    explanationAr: [
      "المصادقة (Authentication) تجيب «من أنت؟» والتفويض (Authorization) يجيب «ما المسموح لك؟» وخلطهما مصدر كوارث: نظام يتحقق من تسجيل دخولك ثم يثق بأن أي معرف تطلبه ملكك. في مختبرك تفصل الاختبارين: للمصادقة تفحص سياسة كلمة المرور وحد المحاولات ورسائل الخطأ التي لا تكشف وجود الحساب واستعادة الحساب؛ وللتفويض تقارن حسابين على الكائنات والوظائف نفسها.",
      "الجلسة (Session) مفتاح ما بعد الدخول: رمز عشوائي طويل في كوكي محمي بخصائص HttpOnly وSecure وSameSite، ينتهي بمهلة، ويُلغى فعليًا عند تسجيل الخروج وتغيير كلمة المرور، ويتجدد بعد الدخول حتى لا تُثبّت جلسة سابقة. في المختبر تتبع رمز جلستك عبر الوكيل: متى وُلد، ومتى تغير، وهل يعمل بعد الخروج إن أعدت إرساله — سؤال واحد يكشف فئة ثغرات كاملة.",
      "كسر التحكم بالوصول (Broken Access Control) أخطر عائلات OWASP حاليًا، وصورته الأشهر IDOR: تغيير معرف كائن في طلبك فيعرض الخادم كائن مستخدم آخر لأنه تحقق من دخولك ولم يتحقق من ملكيتك. اختباره بحسابين منهجي: أنشئ كائنًا بحساب أ، واطلبه بحساب ب عبر الوكيل، فإن ظهر فالثغرة مثبتة وتتوقف. الإصلاح فحص ملكية أو صلاحية على الخادم لكل كائن وكل طلب، لا إخفاء الروابط في الواجهة.",
      "تفويض الوظائف وجه آخر: وظائف إدارة لا تظهر في قائمة المستخدم العادي لكن مساراتها قابلة للطلب مباشرة. بحساب عادي اطلب مسار إدارة تعرفه من حساب اختبار إداري على هدفك المحلي؛ إن نفّذ الخادم فالتفويض غائب مهما أخفت الواجهة. القاعدة الجامعة: كل طلب يصل الخادم يُفحص هويته وصلاحيته على الكائن والوظيفة معًا، والواجهة مجرد عرض لا حارس.",
    ],
    explanationEn: [
      "Authentication answers 'who are you?' and authorization answers 'what are you allowed?'—confusing them breeds disasters: a system verifying your login then trusting that any ID you request is yours. In your lab you separate the tests: for authentication you examine password policy, attempt limits, error messages that do not reveal account existence, and account recovery; for authorization you compare two accounts on the same objects and functions.",
      "The session is the post-login key: a long random token in a cookie protected by HttpOnly, Secure, and SameSite attributes, expiring by timeout, truly invalidated on logout and password change, and renewed after login so a prior session cannot be fixated. In the lab you trace your session token through the proxy: when it was born, when it changed, and whether it still works after logout if resent—one question revealing a whole flaw category.",
      "Broken access control is currently OWASP's riskiest family, and its famous form is IDOR: changing an object ID in your request makes the server show another user's object because it verified your login but not your ownership. Testing with two accounts is methodical: create an object with account A, request it with account B through the proxy; if it appears, the flaw is proven and you stop. The fix is a server-side ownership or permission check per object and per request, not hiding links in the UI.",
      "Function authorization is the other face: admin functions absent from an ordinary user's menu whose routes are directly requestable. With an ordinary account request an admin route you know from an admin test account on your local target; if the server executes, authorization is absent however much the UI hides. The unifying rule: every request reaching the server is checked for identity and permission on both object and function; the UI is mere display, not a guard.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار المصادقة والجلسة على هدفك المحلي",
          en: "Testing authentication and session on your local target",
        },
        paragraphs: {
          ar: [
            "قائمة فحص مصادقة عملية: رسالة خطأ موحدة لا تكشف وجود الحساب، حد محاولات أو تأخير متصاعد بعد فشل متكرر على حساب اختبارك، سياسة كلمة مرور معقولة، واستعادة حساب برمز عشوائي قصير العمر أحادي الاستخدام. كل بند تختبره على حساباتك الوهمية وتوثق النتيجة.",
            "ثم الجلسة عبر الوكيل: خصائص الكوكي، تجدد الرمز بعد الدخول، انتهاء المهلة، وإلغاء فعلي بعد الخروج بإعادة إرسال الطلب القديم. جلسة تعمل بعد الخروج تعني أن «تسجيل الخروج» عند هذا الهدف مجرد حذف كوكي من المتصفح لا إلغاء على الخادم.",
          ],
          en: [
            "A practical authentication checklist: a uniform error message not revealing account existence, attempt limits or escalating delay after repeated failure on your test account, a reasonable password policy, and account recovery with a random short-lived single-use token. Test each item on your synthetic accounts and document the result.",
            "Then the session via proxy: cookie attributes, token renewal after login, timeout expiry, and true invalidation after logout by resending the old request. A session working after logout means 'logout' at this target merely deletes a browser cookie, not server-side invalidation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة جلسة لهدفك محلي (املأ من ملاحظات وكيل)\ncat > session-check.txt <<'EOF'\ncookie flags: HttpOnly? Secure? SameSite?\ntoken renews after login?  session expires by timeout?\nold token rejected after logout?  after password change?\nerror message reveals account existence?  attempt limit present?\nEOF\ncat session-check.txt",
          explanation: {
            ar: "قائمة فحص جلسة ومصادقة تملؤها من ملاحظات الوكيل.",
            en: "A session and authentication checklist filled from proxy observations.",
          },
          expectedOutput: "cookie flags",
        },
        table: {
          title: {
            ar: "قرار: أي فحص لأي سؤال؟",
            en: "Decision: which test for which question?",
          },
          headers: {
            ar: ["السؤال", "الفحص", "الثغرة إن فشل"],
            en: ["Question", "Test", "Flaw if it fails"],
          },
          rows: [
            {
              cellsAr: [
                "من أنت؟",
                "دخول خاطئ متكرر ورسائل خطأ",
                "كشف حسابات أو غياب حد محاولات",
              ],
              cellsEn: [
                "Who are you?",
                "Repeated wrong login and error messages",
                "Account disclosure or missing attempt limit",
              ],
            },
            {
              cellsAr: [
                "جلستك حية؟",
                "إعادة إرسال طلب بعد الخروج",
                "جلسة لا تُلغى على الخادم",
              ],
              cellsEn: [
                "Is your session alive?",
                "Resend request after logout",
                "Session not invalidated server-side",
              ],
            },
            {
              cellsAr: [
                "هذا الكائن لك؟",
                "طلب كائن حساب آخر بحسابك",
                "IDOR وكسر تفويض كائنات",
              ],
              cellsEn: [
                "Is this object yours?",
                "Request another account's object",
                "IDOR and broken object authorization",
              ],
            },
            {
              cellsAr: [
                "هذه الوظيفة لك؟",
                "طلب مسار إدارة بحساب عادي",
                "كسر تفويض وظائف",
              ],
              cellsEn: [
                "Is this function yours?",
                "Request admin route as ordinary user",
                "Broken function authorization",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حد المحاولات يُختبر على حسابك الوهمي فقط",
            en: "Warning: attempt limits are tested on your synthetic account only",
          },
          body: {
            ar: "لا تجرب كلمات مرور على حسابات أشخاص أو أنظمة خارج مختبرك أبدًا.",
            en: "Never try passwords on people's accounts or systems outside your lab.",
          },
        },
      },
      {
        title: {
          ar: "اختبار تفويض الكائنات بحسابين",
          en: "Testing object authorization with two accounts",
        },
        paragraphs: {
          ar: [
            "المنهجية ثابتة: حساب أ ينشئ كائنًا خاصًا (ملاحظة، طلب، ملف)، وحساب ب يطلب الكائن نفسه بتغيير المعرف عبر الوكيل، وتقارن الرد. رد ناجح بمحتوى أ يعني ثغرة مثبتة؛ رد رفض (403 أو 404) يعني تفويضًا يعمل. كرر على وظائف التعديل والحذف والتصدير لا العرض فقط، فكثيرًا ما يُحمى العرض ويُنسى الحذف.",
            "وثّق بمقارنة طلبين وردين، واكتب الإصلاح: فحص ملكية أو صلاحية على الخادم قبل أي عملية على الكائن، واختبارات آلية بحسابين في خط البناء تمنع عودة الثغرة. معرفات غير قابلة للتخمين (UUID) تقلل الاكتشاف لكنها ليست تفويضًا؛ من يملك الرابط يملك الكائن إن غاب الفحص.",
          ],
          en: [
            "The methodology is fixed: account A creates a private object (note, order, file), account B requests the same object by changing the ID through the proxy, and you compare responses. A successful response with A's content means a proven flaw; a rejection (403 or 404) means working authorization. Repeat on edit, delete, and export functions, not view only—view is often protected while delete is forgotten.",
            "Document with a two-request, two-response comparison, and write the fix: server-side ownership or permission check before any operation on the object, plus automated two-account tests in the build pipeline preventing regression. Unguessable IDs (UUIDs) reduce discovery but are not authorization; whoever holds the link holds the object if the check is absent.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل اختبار تفويض حسابين (هدف محلي)\ntest = {\n "object": "note owned by user-a", "requester": "user-b",\n "action": "GET /notes/<a-id> via proxy",\n "expected": "403 or 404", "observed": "fill from your lab",\n "verdict": "PASS if rejected, FINDING if content shown",\n}\nfor k, v in test.items():\n    print(f"{k}: {v}")',
          explanation: {
            ar: "سجل اختبار حسابين يجعل الحكم صريحًا قبل التجربة وبعدها.",
            en: "A two-account test record making the verdict explicit before and after.",
          },
          expectedOutput: "object: note owned by user-a\nrequester: user-b\naction: GET /notes/<a-id> via proxy\nexpected: 403 or 404\nobserved: fill from your lab\nverdict: PASS if rejected, FINDING if content shown",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: إخفاء الرابط ليس تفويضًا",
            en: "Warning: hiding the link is not authorization",
          },
          body: {
            ar: "من يعرف المعرف أو يخمنه يصل إن لم يفحص الخادم الملكية كل طلب.",
            en: "Whoever knows or guesses the ID arrives if the server does not check ownership every request.",
          },
        },
      },
      {
        title: {
          ar: "تفويض الوظائف وإعادة الاختبار بعد الإصلاح",
          en: "Function authorization and retesting after the fix",
        },
        paragraphs: {
          ar: [
            "بحساب عادي اطلب وظائف إدارة عرفتها من حسابك الإداري التجريبي على الهدف المحلي: قائمة مستخدمين، حذف، إعدادات. كل تنفيذ ناجح ثغرة وظائف، وكل رفض موثق دليل ضابط يعمل. لا تنسَ واجهات API خلف الواجهة؛ كثير من الحماية تسكن الصفحة وتنسى الواجهة البرمجية التي تغذيها.",
            "بعد كتابة الإصلاح — في هدف تدريبي قد يكون إعدادًا أو نسخة محصنة تقارن بها — أعد الاختبارات نفسها بالحسابين والخطوات نفسها، ووثق الرفض الجديد بجانب القبول القديم. إعادة الاختبار هي ما يحول ملاحظة إلى إصلاح مثبت، وهي عادة المختبر الأخلاقي التي تميزه عن جمع الثغرات.",
          ],
          en: [
            "With an ordinary account request admin functions you learned from your admin test account on the local target: user list, delete, settings. Every successful execution is a function flaw; every documented rejection is proof of a working control. Do not forget APIs behind the UI; much protection lives in the page and forgets the programmatic interface feeding it.",
            "After writing the fix—in a training target it may be a setting or a hardened version to compare against—repeat the same tests with the same accounts and steps, documenting the new rejection beside the old acceptance. Retesting turns an observation into a proven fix, the ethical lab habit distinguishing it from flaw collecting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجل إعادة اختبار: نفس خطوات، قبل مقابل بعد\ncat > retest-authz.txt <<'EOF'\ntest: user-b requests user-a note by id\nbefore fix: 200 with content  (finding)\nafter fix:  404               (proven closed)\nsame accounts, same steps, timestamps recorded\nEOF\ncat retest-authz.txt",
          explanation: {
            ar: "إعادة اختبار بنفس الخطوات تثبت إغلاق الباب لا افتراضه.",
            en: "Retesting with identical steps proves the door closed, not assumed.",
          },
          expectedOutput: "after fix:  404",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الحذف والتصدير لا العرض فقط",
            en: "Tip: test delete and export, not view only",
          },
          body: {
            ar: "العمليات المدمرة والمصدّرة أكثر نسيانًا في فحوص التفويض.",
            en: "Destructive and exporting operations are the most forgotten in authorization checks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: اعتبار تسجيل الدخول تفويضًا كافيًا",
          en: "Mistake: treating login as sufficient authorization",
        },
        body: {
          ar: "الهوية لا تمنح ملكية كل كائن؛ الفحص لكل كائن ووظيفة.",
          en: "Identity grants no ownership of every object; check per object and function.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار العرض ونسيان الحذف والتصدير",
          en: "Mistake: testing view and forgetting delete and export",
        },
        body: {
          ar: "الثغرة تسكن العملية المنسية غالبًا.",
          en: "The flaw usually lives in the forgotten operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرفات عشوائية كبديل عن الفحص",
          en: "Mistake: random IDs as a substitute for checks",
        },
        body: {
          ar: "من يملك الرابط يملك الكائن إن غاب فحص الملكية.",
          en: "Whoever holds the link holds the object if ownership checks are absent.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة تفويض حسابين",
          en: "Exercise: a two-account authorization matrix",
        },
        prompt: {
          ar: "على هدفك المحلي ابنِ مصفوفة: وظائف (عرض، تعديل، حذف، تصدير، إدارة) × حسابات (مالك، مستخدم آخر، عادي، إداري تجريبي) واملأها بنتائج فعلية وحكم لكل خلية.",
          en: "On your local target build a matrix: functions (view, edit, delete, export, admin) × accounts (owner, other user, ordinary, test admin), filled with actual results and a verdict per cell.",
        },
        requirements: {
          ar: ["نتائج فعلية لا متوقعة.", "حكم وإصلاح لكل خلية فاشلة."],
          en: [
            "Actual results, not expected.",
            "Verdict and fix per failing cell.",
          ],
        },
        hint: {
          ar: "ابدأ بالعرض والحذف؛ تباينهما يعلمك الكثير.",
          en: "Start with view and delete; their contrast teaches much.",
        },
        solution: {
          language: "python",
          code: 'matrix = {\n ("view", "other"): "403 PASS", ("edit", "other"): "403 PASS",\n ("delete", "other"): "200 FINDING", ("admin", "ordinary"): "403 PASS",\n}\nfor (fn, who), result in sorted(matrix.items()):\n    print(f"{fn:8s} by {who:10s} -> {result}")',
          explanation: {
            ar: "المصفوفة تكشف العملية المنسية التي يخفيها اختبار واحد.",
            en: "The matrix reveals the forgotten operation a single test hides.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص جلسة بعد الخروج",
          en: "Exercise: session check after logout",
        },
        prompt: {
          ar: "سجل دخول حساب اختبار، احفظ طلبًا ناجحًا عبر الوكيل، سجل الخروج، أعد إرسال الطلب نفسه، ووثق الرد وحكمك على إلغاء الجلسة.",
          en: "Log in a test account, save a successful request via the proxy, log out, resend the same request, and document the response and your verdict on session invalidation.",
        },
        requirements: {
          ar: ["طلب محفوظ قبل الخروج وبعده.", "حكم صريح على الإلغاء الخادمي."],
          en: [
            "Saved request before and after logout.",
            "Explicit verdict on server-side invalidation.",
          ],
        },
        hint: {
          ar: "قارن أيضًا تجدد رمز الجلسة بعد الدخول.",
          en: "Also compare session token renewal after login.",
        },
        solution: {
          language: "bash",
          code: "cat > session-logout-test.txt <<'EOF'\nbefore logout: GET /profile -> 200 (saved request)\nafter logout:  same request resent -> record status here\nverdict: PASS if 401/403, FINDING if 200 with profile\nEOF\ncat session-logout-test.txt",
          explanation: {
            ar: "سؤال واحد بسيط يكشف فئة جلسات كاملة.",
            en: "One simple question reveals a whole session category.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصادقة من أنت والتفويض ما المسموح لك، واختبارهما منفصل.",
      "الجلسة تُلغى على الخادم عند الخروج وتغيير كلمة المرور وتتجدد بعد الدخول.",
      "اختبار الحسابين يكشف IDOR وكسر تفويض الكائنات والوظائف.",
      "الإصلاح فحص ملكية وصلاحية خادمي لكل طلب، لا إخفاء واجهة.",
      "إعادة الاختبار بنفس الخطوات تثبت الإصلاح.",
    ],
    takeawaysEn: [
      "Authentication is who you are, authorization what you may do; test them separately.",
      "Sessions invalidate server-side on logout and password change and renew after login.",
      "Two-account testing reveals IDOR and broken object and function authorization.",
      "The fix is server-side ownership and permission checks per request, not UI hiding.",
      "Retesting with identical steps proves the fix.",
    ],
    glossary: [
      {
        term: "المصادقة (Authentication)",
        definition: {
          ar: "التحقق من هوية المستخدم قبل منحه جلسة.",
          en: "Verifying user identity before granting a session.",
        },
      },
      {
        term: "التفويض (Authorization)",
        definition: {
          ar: "فحص صلاحية الهوية على كائن أو وظيفة محددة.",
          en: "Checking identity's permission on a specific object or function.",
        },
      },
      {
        term: "مرجع كائن مباشر غير آمن (IDOR)",
        definition: {
          ar: "الوصول لكائن غيرك بتغيير معرفه لغياب فحص الملكية.",
          en: "Reaching another's object by changing its ID due to missing ownership checks.",
        },
      },
      {
        term: "كسر التحكم بالوصول (Broken Access Control)",
        definition: {
          ar: "عائلة ثغرات غياب أو ضعف فحوص التفويض.",
          en: "The flaw family of absent or weak authorization checks.",
        },
      },
      {
        term: "إلغاء الجلسة (Session Invalidation)",
        definition: {
          ar: "إبطال رمز الجلسة على الخادم عند الخروج أو تغيير كلمة المرور.",
          en: "Revoking the session token server-side on logout or password change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أحكام مصفوفة تفويض (مختبر محلي)\nresults = [("view-other", 403), ("edit-other", 403), ("delete-other", 200), ("admin-ordinary", 403)]\nfor name, status in results:\n    print(name, status, "PASS" if status in (401, 403, 404) else "FINDING")',
    quiz: [
      {
        questionAr:
          "بحساب ب طلبت ملاحظة حساب أ بتغيير المعرف فظهرت. التشخيص والإصلاح؟",
        questionEn:
          "With account B you requested account A's note by changing the ID and it appeared. Diagnosis and fix?",
        optionsAr: [
          "مشكلة متصفح؛ امسح الكوكيز",
          "معرفات أطول وحدها تكفي إصلاحًا",
          "إخفاء زر الملاحظات من الواجهة",
          "IDOR لغياب فحص ملكية؛ الإصلاح فحص تفويض خادمي لكل كائن",
        ],
        optionsEn: [
          "Browser problem; clear cookies",
          "Longer IDs alone suffice as fix",
          "Hide the notes button from the UI",
          "IDOR from missing ownership check; fix is server-side authorization per object",
        ],
        answer: 3,
        explanationAr:
          "الخادم تحقق من الدخول ولم يتحقق من الملكية؛ الفحص الخادمي هو الإصلاح.",
        explanationEn:
          "The server verified login, not ownership; the server-side check is the fix.",
      },
      {
        questionAr:
          "بعد تسجيل الخروج أعدت إرسال طلب محفوظ فعملت الجلسة. الحكم؟",
        questionEn:
          "After logout you resent a saved request and the session worked. Verdict?",
        optionsAr: [
          "ثغرة جلسة: الخروج لم يُلغِ الرمز على الخادم",
          "طبيعي، الكوكي حذف من المتصفح",
          "مشكلة وكيل فقط",
          "يحدث فقط في المختبرات",
        ],
        optionsEn: [
          "Session flaw: logout did not invalidate the token server-side",
          "Normal; the cookie was deleted from the browser",
          "A proxy-only problem",
          "It happens only in labs",
        ],
        answer: 0,
        explanationAr:
          "الإلغاء الحقيقي خادمي؛ حذف الكوكي وحده لا يقتل الرمز المسروق.",
        explanationEn:
          "True invalidation is server-side; cookie deletion alone does not kill a stolen token.",
      },
      {
        questionAr:
          "وظيفة إدارة مخفية من قائمة المستخدم العادي لكن مسارها ينفذ عند طلبه مباشرة. الحكم؟",
        questionEn:
          "An admin function hidden from the ordinary user's menu executes when its route is requested directly. Verdict?",
        optionsAr: [
          "آمن ما دامت مخفية",
          "كسر تفويض وظائف؛ الإخفاء ليس حارسًا",
          "آمن إن كان المسار طويلًا",
          "مشكلة تصميم فقط",
        ],
        optionsEn: [
          "Safe while hidden",
          "Broken function authorization; hiding is not a guard",
          "Safe if the route is long",
          "A design issue only",
        ],
        answer: 1,
        explanationAr: "كل طلب يُفحص صلاحيته على الخادم مهما أخفت الواجهة.",
        explanationEn:
          "Every request's permission is checked server-side however much the UI hides.",
      },
      {
        questionAr:
          "رسالة دخول تقول «كلمة المرور خاطئة» لحساب موجود و«الحساب غير موجود» لغيره. الخطر؟",
        questionEn:
          "Login errors say 'wrong password' for existing accounts and 'account not found' for others. Risk?",
        optionsAr: [
          "لا خطر، الرسائل الواضحة أفضل دائمًا",
          "خطر على التصميم فقط",
          "كشف وجود الحسابات يسهل استهدافها؛ الرسالة الموحدة هي الإصلاح",
          "يحدث فقط بلا HTTPS",
        ],
        optionsEn: [
          "No risk; clear messages are always better",
          "A design risk only",
          "Revealing account existence eases targeting; a uniform message is the fix",
          "It happens only without HTTPS",
        ],
        answer: 2,
        explanationAr: "تعداد الحسابات خطوة أولى لهجمات مركزة؛ التوحيد يغلقها.",
        explanationEn:
          "Account enumeration is a first step for focused attacks; uniformity closes it.",
      },
    ],
  },
  {
    slug: "input-validation-lab",
    titleAr:
      "مختبر التحقق من المدخلات (Input Validation Lab): حقن وXSS بعلامات آمنة وإصلاح مثبت",
    titleEn:
      "Input validation lab: injection and XSS with safe markers and proven fixes",
    summaryAr:
      "نختبر حدود الثقة عند المدخلات على هدفنا المحلي بعلامات آمنة غير مؤذية (Safe Markers): كيف يتحول مدخل غير مُتحقق منه إلى حقن (Injection) أو برمجة عبر المواقع (XSS)، وكيف تمنعه الاستعلامات المُعامَلة (Parameterized Queries) وترميز المخرجات بحسب السياق، مع تحقق وإصلاح وإعادة اختبار موثقة.",
    summaryEn:
      "We test trust boundaries at inputs on our local target with harmless safe markers: how unvalidated input becomes injection or cross-site scripting (XSS), and how parameterized queries and contextual output encoding prevent them, with documented verification, fix, and retest.",
    duration: "70 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html",
    prerequisitesAr: [
      "هدف ويب محلي ضعيف عمدًا ووكيل اعتراض مضبوط النطاق.",
      "أساسيات SQL وHTML وJavaScript وفهم الاستعلام والصفحة.",
      "علامات آمنة على هدفك المحلي فقط؛ لا تجربة على أي نظام آخر.",
    ],
    prerequisitesEn: [
      "A deliberately weak local web target and scope-configured proxy.",
      "SQL, HTML, and JavaScript basics; understanding queries and pages.",
      "Safe markers on your local target only; no experimenting on any other system.",
    ],
    objectivesAr: [
      "شرح كيف يخلط الحقن بين البيانات والأوامر عند غياب الفصل.",
      "استخدام علامات آمنة لإثبات غياب التحقق دون إحداث ضرر.",
      "تمييز XSS مخزن ومنعكس وقائم على DOM بسياقاتها.",
      "تطبيق الإصلاحات: استعلامات مُعامَلة وترميز مخرجات بحسب السياق وقوائم سماح.",
      "إعادة اختبار العلامة نفسها بعد الإصلاح وتوثيق الرفض أو التعطيل.",
    ],
    objectivesEn: [
      "Explain how injection mixes data and commands when separation is absent.",
      "Use safe markers to prove missing validation without causing harm.",
      "Distinguish stored, reflected, and DOM-based XSS with their contexts.",
      "Apply fixes: parameterized queries, contextual output encoding, and allowlists.",
      "Retest the same marker after the fix and document rejection or neutralization.",
    ],
    explanationAr: [
      "الحقن (Injection) يولد حين يخلط البرنامج بين البيانات والأوامر: مدخل مستخدم يُلصق داخل استعلام SQL أو أمر نظام أو صفحة HTML فيُفسَّر كجزء من التعليمات لا كقيمة. الفكرة الدفاعية واحدة في كل الصور: افصل البيانات عن الأوامر بنيويًا — استعلامات مُعامَلة (Parameterized Queries) ترسل القيم منفصلة عن نص الاستعلام، وترميز مخرجات (Output Encoding) يجعل المدخل نصًا يعرض لا كودًا ينفذ. التحقق بقوائم سماح طبقة إضافية، لا بديل عن الفصل البنيوي.",
      "العلامة الآمنة (Safe Marker) إثبات بلا ضرر: قيمة مميزة غير مؤذية تزرعها في حقل هدفك المحلي ثم تراقب أين تظهر وكيف تُفسَّر. علامة نصية فريدة في ملاحظة تظهر كما هي في الصفحة تعني عرضًا سليمًا؛ ظهورها كعنصر HTML منفذ أو كسرها لاستعلام بحث يعيد نتائج غير متوقعة يعني غياب فصل. العلامة تثبت المبدأ دون لمس بيانات أحد ودون خطوات استغلال موسعة لا يحتاجها التعلم الدفاعي.",
      "XSS ثلاث صور بسياق واحد: مخزن (Stored) يحفظ في قاعدة ويعرض لزوار لاحقين، ومنعكس (Reflected) يعود في رد الطلب نفسه، وقائم على DOM يحدث داخل المتصفح حين يكتب كود الصفحة مدخلًا غير معقم في المستند. الإصلاح بحسب السياق: ترميز HTML عند العرض في نص، وترميز سمات داخل خاصية، وحذر مضاعف داخل JavaScript وروابط، مع سياسة أمان محتوى (CSP) طبقة حاصرة لا بديلًا عن الترميز.",
      "دورة المختبر الكاملة: علامة آمنة تثبت، وتشخيص يسمي غياب الفصل، وإصلاح بنيوي يطبق على كودك أو يقارن بنسخة محصنة، وعلامة نفسها يعاد اختبارها فتظهر نصًا خاملًا أو تُرفض، وتوثيق قبل وبعد. من يتقن هذه الدورة على هدف محلي يملك مهارة تنتقل لأي مراجعة كود: ابحث عن كل مكان يعبر فيه مدخل حد ثقة واسأل كيف فُصل عن الأوامر.",
    ],
    explanationEn: [
      "Injection is born when a program mixes data and commands: user input is pasted into an SQL query, system command, or HTML page and interpreted as part of the instructions, not as a value. The defensive idea is one across all forms: separate data from commands structurally—parameterized queries sending values apart from query text, and output encoding making input text to display, not code to execute. Allowlist validation is an added layer, not a substitute for structural separation.",
      "A safe marker is proof without harm: a distinctive harmless value you plant in your local target's field, then watch where it appears and how it is interpreted. A unique text marker in a note appearing as-is means sound display; appearing as executed HTML element or breaking a search query into unexpected results means missing separation. The marker proves the principle without touching anyone's data and without broad exploitation steps defensive learning does not need.",
      "XSS has three forms, one context lesson: stored, saved in a database and shown to later visitors; reflected, returning in the same request's response; and DOM-based, occurring in the browser when page code writes unsanitized input into the document. The fix is contextual: HTML encoding when displaying in text, attribute encoding inside an attribute, extra care inside JavaScript and URLs, with a content security policy (CSP) as a containing layer, not an encoding substitute.",
      "The complete lab cycle: a safe marker proves, a diagnosis names the missing separation, a structural fix is applied to your code or compared against a hardened version, the same marker is retested appearing as inert text or rejected, and before-after is documented. Whoever masters this cycle on a local target owns a skill transferring to any code review: find every place input crosses a trust boundary and ask how it was separated from commands.",
    ],
    sections: [
      {
        title: {
          ar: "علامات آمنة تثبت غياب الفصل دون ضرر",
          en: "Safe markers proving missing separation without harm",
        },
        paragraphs: {
          ar: [
            "اختر علامة فريدة سهلة البحث في الصفحات والسجلات، وازرعها في حقل واحد كل مرة على هدفك المحلي، وراقب: هل عادت كما هي نصًا؟ هل فُسّرت عنصرًا؟ هل غيّرت نتائج بحث أو استعلام؟ سجل الحقل والعلامة والمظهر والحكم؛ العلامة الواحدة في حقول متعددة ترسم خريطة أين يُعرض مدخلك وأين يُفسَّر.",
            "العلامة الآمنة لا تحتاج أن تكون هجومًا حقيقيًا لتعلّمك: قيمتها في التتبع والتمييز. حين تحتاج إثبات تفسير كود في مختبرك، يكفي أبسط علامة تظهر الفرق بين النص والتنفيذ، وتتوقف عند الإثبات كما تعلمت في المنهجية.",
          ],
          en: [
            "Choose a unique marker easy to search in pages and logs, plant it in one field at a time on your local target, and observe: did it return as plain text? Was it interpreted as an element? Did it change search or query results? Record field, marker, appearance, and verdict; one marker across fields maps where your input is displayed and where interpreted.",
            "A safe marker need not be a real attack to teach you: its value is tracing and distinction. When you need to prove code interpretation in your lab, the simplest marker showing the text-versus-execution difference suffices, and you stop at proof as methodology taught.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ورقة تتبع علامة آمنة (هدف محلي فقط)\nmarker = "SANAD-MARKER-7421"\nfields = ["profile name", "note title", "search box", "comment"]\nfor f in fields:\n    print(f"plant {marker} in {f:14s} -> record: text / element / query effect")',
          explanation: {
            ar: "تتبع علامة واحدة عبر الحقول يرسم خريطة تفسير المدخلات.",
            en: "Tracing one marker across fields maps input interpretation.",
          },
          expectedOutput: "plant SANAD-MARKER-7421 in profile name   -> record: text / element / query effect\nplant SANAD-MARKER-7421 in note title     -> record: text / element / query effect\nplant SANAD-MARKER-7421 in search box     -> record: text / element / query effect\nplant SANAD-MARKER-7421 in comment        -> record: text / element / query effect",
        },
        table: {
          title: {
            ar: "قرار: أي إصلاح لأي سياق؟",
            en: "Decision: which fix for which context?",
          },
          headers: {
            ar: ["السياق", "الإصلاح البنيوي", "طبقة إضافية"],
            en: ["Context", "Structural fix", "Added layer"],
          },
          rows: [
            {
              cellsAr: [
                "استعلام SQL",
                "استعلامات مُعامَلة",
                "أقل امتياز لحساب قاعدة البيانات",
              ],
              cellsEn: [
                "SQL query",
                "Parameterized queries",
                "Least-privilege database account",
              ],
            },
            {
              cellsAr: [
                "عرض في HTML",
                "ترميز مخرجات HTML",
                "سياسة أمان محتوى CSP",
              ],
              cellsEn: [
                "Display in HTML",
                "HTML output encoding",
                "Content security policy",
              ],
            },
            {
              cellsAr: [
                "داخل خاصية أو رابط",
                "ترميز سمات وروابط وقوائم سماح مخططات",
                "تحقق شكل على الخادم",
              ],
              cellsEn: [
                "Inside attribute or URL",
                "Attribute/URL encoding, scheme allowlists",
                "Server-side shape validation",
              ],
            },
            {
              cellsAr: [
                "أمر نظام",
                "تجنب الصدفة وواجهات بوسائط منفصلة",
                "قائمة سماح قيم صارمة",
              ],
              cellsEn: [
                "System command",
                "Avoid shell; APIs with separate arguments",
                "Strict value allowlist",
              ],
            },
            {
              cellsAr: [
                "مدخل رقمي أو تعدادي",
                "تحقق نوع وقائمة سماح خادمي",
                "رفض صريح لا تصحيح صامت",
              ],
              cellsEn: [
                "Numeric or enum input",
                "Server type check and allowlist",
                "Explicit rejection, not silent correction",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: العلامات على هدفك المحلي فقط",
            en: "Warning: markers on your local target only",
          },
          body: {
            ar: "حتى العلامة الآمنة لا تُزرع في أنظمة الآخرين؛ الإذن شرط كل تجربة.",
            en: "Even a safe marker is never planted in others' systems; permission conditions every experiment.",
          },
        },
      },
      {
        title: {
          ar: "إصلاح الحقن: فصل بنيوي لا ترقيع نصي",
          en: "Fixing injection: structural separation, not textual patching",
        },
        paragraphs: {
          ar: [
            "حظر كلمات أو رموز بقائمة سوداء ترقيع ينهار أمام ترميزات وصيغ بديلة؛ الفصل البنيوي يلغي الفئة: الاستعلام المُعامَل يرسل بنية الاستعلام والقيم منفصلة فلا تستطيع قيمة أن تصبح أمرًا مهما احتوت. في كودك ابحث عن لصق سلاسل داخل استعلامات واستبدله بمعاملات مربوطة، وراجع كل مسار لا المسار المشهور فقط.",
            "أقل امتياز طبقة حاصرة: حساب قاعدة بيانات التطبيق لا يملك حذف جداول ولا قراءة قواعد أخرى، فحتى لو تسرب مسار ما كان أثره محدودًا ومكشوفًا في السجلات. الدفاع بطبقات يعني أن فشل طبقة لا يعني سقوط النظام.",
          ],
          en: [
            "Banning words or symbols with a blacklist is patching that collapses before alternative encodings and forms; structural separation cancels the category: a parameterized query sends query structure and values separately, so no value can become a command whatever it contains. In your code, find string concatenation inside queries and replace with bound parameters, reviewing every path, not only the famous one.",
            "Least privilege is a containing layer: the app's database account cannot drop tables or read other databases, so even if a path leaks, impact is bounded and visible in logs. Defense in layers means one layer's failure is not the system's fall.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فصل هيكلي: وسائط مربوطة، أبدًا لصق سلسلة\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE notes (id INTEGER, owner TEXT, body TEXT)")\ndb.execute("INSERT INTO notes VALUES (1, \'user-a\', \'hello\')")\nmarker = "x\' OR \'1\'=\'1"  # معامل كقيمة، لا كـSQL\nrows = db.execute("SELECT body FROM notes WHERE owner = ?", (marker,)).fetchall()\nprint("rows for marker value:", rows)  # فارغ: علامة لم تطابق مالكًا\nprint("rows for user-a:", db.execute(\n    "SELECT body FROM notes WHERE owner = ?", ("user-a",)).fetchall())',
          explanation: {
            ar: "المعامل المربوط يجعل العلامة قيمة خاملة لا جزءًا من الاستعلام.",
            en: "A bound parameter makes the marker an inert value, not part of the query.",
          },
          expectedOutput: "rows for marker value: []\nrows for user-a: [('hello',)]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القائمة السوداء وعد كاذب",
            en: "Note: the blacklist is a false promise",
          },
          body: {
            ar: "حظر رمز أو كلمة يترك صيغًا بديلة؛ الفصل البنيوي يغلق الفئة كلها.",
            en: "Banning a symbol or word leaves alternative forms; structural separation closes the whole category.",
          },
        },
      },
      {
        title: {
          ar: "إصلاح XSS: ترميز بحسب السياق وCSP حاصرة",
          en: "Fixing XSS: contextual encoding and containing CSP",
        },
        paragraphs: {
          ar: [
            "الترميز الصحيح يعتمد على مكان العرض: نص HTML غير خاصية غير رابط غير كود JavaScript. أطر العمل الحديثة ترمّز افتراضيًا عند العرض النصي، والخطر يسكن تجاوزات المطور: حقن HTML خام، وكتابة DOM غير معقمة، وروابط بلا فحص مخطط. راجع تجاوزاتك قبل أن تلوم الإطار.",
            "سياسة أمان المحتوى (CSP) طبقة حاصرة تخبر المتصفح بمصادر السكربت المسموحة فتخنق كثيرًا من XSS إن تسرب، لكنها لا تصلح ترميزًا غائبًا ولا تحمي كل السياقات. ابدأ بوضع تقرير فقط (Report-Only) لترى ما سيُحظر، ثم فعّل الحظر تدريجيًا على هدفك المحلي.",
          ],
          en: [
            "Correct encoding depends on display place: HTML text differs from attribute, URL, and JavaScript code. Modern frameworks encode by default in text display; danger lives in developer bypasses: raw HTML injection, unsanitized DOM writing, and URLs without scheme checks. Review your bypasses before blaming the framework.",
            "A content security policy (CSP) is a containing layer telling the browser allowed script sources, choking much XSS if it leaks, but it fixes no missing encoding and protects not every context. Start report-only to see what would be blocked, then enforce gradually on your local target.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترميز سياقي: علامة تصبح نصًا خاملًا في HTML\nimport html\nmarker = "<b>SANAD-MARKER</b>"\nprint("raw:    ", marker)\nprint("encoded:", html.escape(marker))\nprint("browser shows the encoded form as literal text, not bold markup")',
          explanation: {
            ar: "الترميز يحول العلامة إلى نص حرفي يعرض ولا ينفذ.",
            en: "Encoding turns the marker into literal text displayed, not executed.",
          },
          expectedOutput: "raw:     <b>SANAD-MARKER</b>\nencoded: &lt;b&gt;SANAD-MARKER&lt;/b&gt;\nbrowser shows the encoded form as literal text, not bold markup",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع تجاوزات الإطار أولًا",
            en: "Tip: review framework bypasses first",
          },
          body: {
            ar: "ابحث في كودك عن حقن HTML خام وكتابة DOM مباشرة؛ هناك يسكن XSS غالبًا.",
            en: "Search your code for raw HTML injection and direct DOM writing; XSS usually lives there.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: قوائم سوداء بدل الفصل البنيوي",
          en: "Mistake: blacklists instead of structural separation",
        },
        body: {
          ar: "حظر كلمات ينهار أمام صيغ بديلة؛ المعاملات والترميز يغلقان الفئة.",
          en: "Word bans collapse before alternative forms; parameters and encoding close the category.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترميز واحد لكل السياقات",
          en: "Mistake: one encoding for all contexts",
        },
        body: {
          ar: "نص وخاصية ورابط وكود سياقات مختلفة بترميزات مختلفة.",
          en: "Text, attribute, URL, and code are different contexts with different encodings.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CSP بديلًا عن الترميز",
          en: "Mistake: CSP as an encoding substitute",
        },
        body: {
          ar: "السياسة طبقة حاصرة تخنق الأثر ولا تصلح غياب الترميز.",
          en: "The policy is a containing layer choking impact, not fixing missing encoding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة علامة آمنة عبر الحقول",
          en: "Exercise: safe-marker map across fields",
        },
        prompt: {
          ar: "ازرع علامة فريدة في أربعة حقول على هدفك المحلي، وسجل أين ظهرت نصًا وأين فُسّرت، وحكمك وإصلاح كل موضع.",
          en: "Plant a unique marker in four fields on your local target, record where it appeared as text and where interpreted, with verdict and fix per place.",
        },
        requirements: {
          ar: ["أربعة حقول موثقة النتائج.", "إصلاح سياقي لكل موضع مفسر."],
          en: [
            "Four fields with documented results.",
            "Contextual fix per interpreted place.",
          ],
        },
        hint: {
          ar: "حقل واحد كل مرة حتى تعزو كل ظهور لمصدره.",
          en: "One field at a time so each appearance is attributable.",
        },
        solution: {
          language: "python",
          code: 'marker = "SANAD-MARKER-7421"\nresults = {"profile name": "text OK", "note title": "element FINDING",\n           "search": "text OK", "comment": "text OK"}\nfor field, verdict in results.items():\n    print(f"{field:14s} {marker} -> {verdict}")',
          explanation: {
            ar: "خريطة العلامة تحدد مواضع غياب الترميز بدقة.",
            en: "The marker map pinpoints missing-encoding places precisely.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح استعلام وإعادة اختبار",
          en: "Exercise: fix a query and retest",
        },
        prompt: {
          ar: "اكتب استعلامًا آمنًا بمعاملات مربوطة على قاعدة وهمية، واختبره بعلامة كانت ستغير معنى استعلام ملصوق، ووثق أنها عوملت قيمة خاملة.",
          en: "Write a safe query with bound parameters on a synthetic database, test it with a marker that would have changed a pasted query's meaning, and document it treated as an inert value.",
        },
        requirements: {
          ar: ["استعلام مُعامَل عامل.", "علامة موثقة النتيجة قبل المفهوم وبعده."],
          en: [
            "A working parameterized query.",
            "Marker with documented result, concept before and after.",
          ],
        },
        hint: {
          ar: "قارن عدد الصفوف العائدة في الحالتين مفهوميًا دون تنفيذ لصق خطر على بيانات حقيقية.",
          en: "Compare returned row counts conceptually without running dangerous pasting on real data.",
        },
        solution: {
          language: "python",
          code: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE users (name TEXT)")\ndb.executemany("INSERT INTO users VALUES (?)", [("user-a",), ("user-b",)])\nmarker = "x\' OR \'1\'=\'1"\nprint("bound parameter rows:", db.execute(\n    "SELECT name FROM users WHERE name = ?", (marker,)).fetchall())\nprint("legit rows:", db.execute(\n    "SELECT name FROM users WHERE name = ?", ("user-a",)).fetchall())',
          explanation: {
            ar: "العلامة قيمة خاملة بفضل الفصل البنيوي لا حظر الرموز.",
            en: "The marker is an inert value thanks to structural separation, not symbol bans.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحقن خلط بيانات بأوامر، وعلاجه فصل بنيوي لا قوائم سوداء.",
      "العلامة الآمنة تثبت غياب الفصل على هدفك المحلي دون ضرر.",
      "استعلامات مُعامَلة لقواعد البيانات وترميز سياقي للعرض.",
      "XSS مخزن ومنعكس وDOM، وCSP طبقة حاصرة لا بديل ترميز.",
      "إعادة اختبار العلامة نفسها بعد الإصلاح توثق الإغلاق.",
    ],
    takeawaysEn: [
      "Injection mixes data with commands; its cure is structural separation, not blacklists.",
      "A safe marker proves missing separation on your local target without harm.",
      "Parameterized queries for databases, contextual encoding for display.",
      "XSS is stored, reflected, and DOM; CSP contains, never replaces encoding.",
      "Retesting the same marker after the fix documents closure.",
    ],
    glossary: [
      {
        term: "الحقن (Injection)",
        definition: {
          ar: "تفسير مدخل المستخدم كأمر لغياب فصل البيانات عن التعليمات.",
          en: "User input interpreted as command due to missing data-command separation.",
        },
      },
      {
        term: "العلامة الآمنة (Safe Marker)",
        definition: {
          ar: "قيمة مميزة غير مؤذية تتبع تفسير المدخلات دون ضرر.",
          en: "A distinctive harmless value tracing input interpretation without harm.",
        },
      },
      {
        term: "الاستعلام المُعامَل (Parameterized Query)",
        definition: {
          ar: "استعلام ترسل قيمه منفصلة عن بنيته فلا تصبح أوامر.",
          en: "A query whose values travel apart from its structure, never becoming commands.",
        },
      },
      {
        term: "ترميز المخرجات (Output Encoding)",
        definition: {
          ar: "تحويل المدخل لنص خامل بحسب سياق العرض.",
          en: "Turning input into inert text according to display context.",
        },
      },
      {
        term: "برمجة عبر المواقع (XSS)",
        definition: {
          ar: "تنفيذ مدخل مهاجم ككود في متصفح ضحية لغياب الترميز.",
          en: "Attacker input executing as code in a victim's browser due to missing encoding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# علامة آمنة، سياقان: قيمة استعلام ونص HTML\nimport html, sqlite3\nmarker = "<b>SANAD</b>\' OR \'1\'=\'1"\nprint("as HTML text:", html.escape(marker))\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (v TEXT)")\nprint("as query value rows:", db.execute("SELECT v FROM t WHERE v = ?", (marker,)).fetchall())',
    quiz: [
      {
        questionAr:
          "علامتك الآمنة ظهرت عنصرًا منفذًا في صفحة هدفك المحلي بدل نص. التشخيص؟",
        questionEn:
          "Your safe marker appeared as an executed element in your local target's page instead of text. Diagnosis?",
        optionsAr: [
          "غياب ترميز مخرجات في سياق العرض؛ إصلاحه ترميز سياقي وCSP حاصرة",
          "مشكلة متصفح قديم",
          "العلامة طويلة أكثر من اللازم",
          "حاجة لحظر كلمة العلامة",
        ],
        optionsEn: [
          "Missing output encoding in the display context; fix is contextual encoding plus containing CSP",
          "An old-browser problem",
          "The marker is too long",
          "A need to ban the marker word",
        ],
        answer: 0,
        explanationAr:
          "تفسير المدخل ككود يعني غياب الترميز؛ الفصل البنيوي هو الإصلاح.",
        explanationEn:
          "Input interpreted as code means missing encoding; structural separation is the fix.",
      },
      {
        questionAr: "لماذا الاستعلام المُعامَل أقوى من حظر علامات الاقتباس؟",
        questionEn:
          "Why is a parameterized query stronger than banning quote marks?",
        optionsAr: [
          "لأنه أسرع دائمًا",
          "لأنه يفصل القيم عن بنية الاستعلام بنيويًا فلا تصبح أوامر مهما احتوت",
          "لأنه يحظر كلمات أكثر",
          "لأنه يخفي الاستعلام عن المهاجم",
        ],
        optionsEn: [
          "Because it is always faster",
          "Because it structurally separates values from query structure, so they never become commands whatever they contain",
          "Because it bans more words",
          "Because it hides the query from attackers",
        ],
        answer: 1,
        explanationAr: "الحظر ترقيع ينهار بصيغ بديلة؛ الفصل يلغي الفئة.",
        explanationEn:
          "Banning is patching collapsing before alternative forms; separation cancels the category.",
      },
      {
        questionAr:
          "مدخل محفوظ في تعليق ينفذ عند زيارة مستخدم آخر لاحقًا. نوع XSS؟",
        questionEn:
          "Input saved in a comment executes when another user visits later. XSS type?",
        optionsAr: [
          "منعكس لأنه عاد في رد",
          "DOM لأنه في متصفح",
          "مخزن (Stored) لأنه حُفظ وعُرض لاحقًا لغير صاحبه",
          "ليس XSS بل حقن SQL",
        ],
        optionsEn: [
          "Reflected because it returned in a response",
          "DOM because it is in a browser",
          "Stored, because it was saved and later shown to others",
          "Not XSS but SQL injection",
        ],
        answer: 2,
        explanationAr:
          "الحفظ ثم العرض اللاحق للآخرين تعريف المخزن وأخطره انتشارًا.",
        explanationEn:
          "Saving then later display to others defines stored XSS, the most spreading kind.",
      },
      {
        questionAr: "فعّلت CSP قوية لكن الترميز ما زال غائبًا. الحكم؟",
        questionEn:
          "You enabled a strong CSP but encoding is still absent. Verdict?",
        optionsAr: [
          "آمن تمامًا الآن",
          "CSP تلغي الحاجة لأي تحقق",
          "احذف CSP فورًا",
          "طبقة حاصرة مفيدة لا بديل؛ أصلح الترميز السياقي أصلًا",
        ],
        optionsEn: [
          "Completely safe now",
          "CSP cancels any need for validation",
          "Delete CSP immediately",
          "A useful containing layer, not a substitute; fix contextual encoding at the root",
        ],
        answer: 3,
        explanationAr: "الدفاع بطبقات: الترميز يمنع، والسياسة تخنق ما تسرب.",
        explanationEn:
          "Defense in layers: encoding prevents, policy chokes what leaks.",
      },
    ],
  },
];
