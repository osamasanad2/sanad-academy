import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "ccna-roadmap-components-topologies",
    titleAr:
      "خارطة CCNA ومكونات الشبكة (Network Components) والطوبولوجيا (Topologies) والمعماريات (Architectures)",
    titleEn: "CCNA roadmap, network components, topologies, and architectures",
    summaryAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): هذا الكورس مبني على منهج امتحان CCNA 200-301 v1.1 بمجالاته الستة، وهو الامتحان الحالي حتى 2 فبراير 2027. يبدأ امتحان v2.0 في 3 فبراير 2027 بتركيز أكبر على التقييم العملي واستكشاف الأخطاء والأمن والذكاء الاصطناعي؛ لا يدّعي هذا الكورس حاليًا تغطية منهج v2.0 كاملًا، فمن سيختبر من 3 فبراير 2027 فصاعدًا يجب أن يراجع موضوعات v2.0 الرسمية من Cisco إضافة إلى هذا الأساس. مدخل كورس CCNA التأهيلي لامتحان 200-301، رابع كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux ومدخل إلى الأمن السيبراني، ويمهّد لكورس CCNP. نرسم خارطة المجالات الستة وأوزانها، ونميّز الموجّهات (Routers) والمحوّلات (Switches) والجدران النارية (Firewalls) ونقاط الوصول (Access Points) ووحدات التحكم (Controllers)، ونقارن معماريات الطبقتين والثلاث طبقات والعمود الفقري والورقة (Spine-Leaf) وشبكات WAN وSOHO والسحابة.",
    summaryEn:
      "Version notice (checked 29 December 2026): this course follows the CCNA 200-301 v1.1 exam blueprint with its six domains, the current exam through 2 February 2027. The v2.0 exam starts on 3 February 2027 with more emphasis on practical assessment, troubleshooting, security, and AI; this course does not currently claim full v2.0 coverage, so anyone testing on or after 3 February 2027 must also review Cisco's official v2.0 topics beyond this foundation. Entry to the CCNA preparation course for exam 200-301, fourth in the cybersecurity and networking domain after Networking Fundamentals, Linux, and Introduction to Cybersecurity, paving the way for CCNP. We map the six exam domains and their weights, distinguish routers, switches, firewalls, access points, and controllers, and compare two-tier, three-tier, spine-leaf, WAN, SOHO, and cloud architectures.",
    duration: "90 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: [
      "موضع الكورس: مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات؛ يمهّد لـCCNP.",
      "يفترض معرفة OSI وعنونة IPv4 من كورس أساسيات الشبكات، ونعيد بناءها بعمق امتحاني هنا.",
      "التدريب العملي على محاكي شبكات بأسلوب Packet Tracer أو مختبر افتراضي؛ كل درس فيه أوامر CLI كاملة.",
    ],
    prerequisitesEn: [
      "Course placement: cybersecurity and networking domain after Networking Fundamentals; paves the way for CCNP.",
      "Assumes OSI and IPv4 addressing from Networking Fundamentals, rebuilt here at exam depth.",
      "Hands-on practice in a Packet Tracer-style simulator or virtual lab; every lesson carries full CLI commands.",
    ],
    objectivesAr: [
      "رسم خارطة مجالات 200-301 الستة وأوزانها وخطة مذاكرة واقعية.",
      "التمييز بين وظائف الموجّه والمحوّل L2/L3 والجدار الناري ونقطة الوصول ووحدة التحكم.",
      "مقارنة معماريات طبقتين وثلاث طبقات وSpine-Leaf واختيار المناسبة لحجم الشبكة.",
      "شرح شبكات WAN وSOHO والسحابة العامة والخاصة والهجينة وموضع كل منها.",
      "قراءة طوبولوجيا مكتب وبناء مختبر محاكاة أول بأجهزة مسماة وروابط صحيحة.",
    ],
    objectivesEn: [
      "Map the six 200-301 domains, their weights, and a realistic study plan.",
      "Distinguish router, L2/L3 switch, firewall, access point, and controller roles.",
      "Compare two-tier, three-tier, and spine-leaf and choose by network size.",
      "Explain WAN, SOHO, and public/private/hybrid cloud placement.",
      "Read an office topology and build a first simulation lab with named devices and correct links.",
    ],
    explanationAr: [
      "امتحان CCNA 200-301 ستة مجالات: أساسيات الشبكات (Network Fundamentals) 20%، الوصول إلى الشبكة (Network Access) 20%، الاتصال عبر IP (IP Connectivity) 25%، خدمات IP (IP Services) 10%، أساسيات الأمن (Security Fundamentals) 15%، والأتمتة والقابلية للبرمجة (Automation and Programmability) 10%. وحدات هذا الكورس الست تطابقها واحدًا بواحد، فكل درس تعرف وزنه في الامتحان وموقعه من الخارطة.",
      "المحوّل (Switch) يربط الأجهزة داخل الشبكة المحلية ويمرّر الإطارات (Frames) بعنوان MAC، والموجّه (Router) يربط الشبكات ببعضها ويمرّر الحزم (Packets) بعنوان IP ويختار المسار. محوّل الطبقة الثالثة (Layer 3 Switch) يجمع التبديل والتوجيه داخل المبنى بسرعة العتاد. الجدار الناري (Firewall) يفرض سياسة السماح والمنع، ونقطة الوصول (Access Point) تمدّ الشبكة لاسلكيًا، ووحدة التحكم اللاسلكية (Wireless LAN Controller) تدير نقاط وصول كثيرة مركزيًا.",
      "المعمارية الهرمية (Hierarchical Architecture) ثلاث طبقات: الوصول (Access) حيث تتصل الأجهزة، والتوزيع (Distribution) حيث السياسات والتوجيه بين الشبكات الفرعية، والقلب (Core) لنقل سريع بلا معالجة ثقيلة. الشبكات الصغيرة تدمج القلب والتوزيع في طبقة منهارة (Collapsed Core) فتصبح طبقتين. مراكز البيانات الحديثة تستخدم العمود الفقري والورقة (Spine-Leaf): كل ورقة تتصل بكل عمود فقري، فلا يزيد أي مسار عن قفزتين وتتسع السعة بإضافة أعمدة.",
      "شبكة WAN تربط المواقع عبر مزوّد خدمة، وشبكة SOHO هي مكتب صغير أو منزلي بجهاز واحد غالبًا يجمع التوجيه والتبديل واللاسلكي وNAT. السحابة العامة (Public Cloud) موارد مزوّد مشتركة، والخاصة (Private Cloud) مخصصة لمنظمة واحدة، والهجينة (Hybrid) تجمعهما بربط آمن. مهندس CCNA لا يدير السحابة بعمق، لكنه يربط موقع الشركة بها ويفهم أين تنتهي مسؤوليته.",
    ],
    explanationEn: [
      "Exam 200-301 has six domains: Network Fundamentals 20%, Network Access 20%, IP Connectivity 25%, IP Services 10%, Security Fundamentals 15%, and Automation and Programmability 10%. This course's six units mirror them one-to-one, so every lesson's exam weight and place on the map is explicit.",
      "A switch connects devices inside the LAN and forwards frames by MAC address; a router connects networks, forwards packets by IP, and chooses paths. A Layer 3 switch combines switching and routing inside a building at hardware speed. A firewall enforces allow/deny policy, an access point extends the network wirelessly, and a wireless LAN controller manages many access points centrally.",
      "Hierarchical architecture has three layers: access, where devices connect; distribution, where policy and inter-subnet routing live; and core, for fast transport without heavy processing. Small networks collapse core and distribution into two tiers. Modern data centers use spine-leaf: every leaf connects to every spine, so no path exceeds two hops and capacity scales by adding spines.",
      "A WAN links sites through a provider; a SOHO network is a small/home office, often one device combining routing, switching, wireless, and NAT. Public cloud is shared provider resources, private cloud is dedicated to one organization, and hybrid joins both over a secure link. A CCNA engineer does not run the cloud deeply, but connects the company site to it and knows where responsibility ends.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما CCNA؟",
          en: "From zero, no background 1: what is CCNA?",
        },
        paragraphs: {
          ar: [
            "تأهيل شبكات Cisco: بناء شبكات الشركات وتوجيهها وتبديلها من الصفر.",
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز أدوات CCNA خطوة بخطوة",
          en: "From zero 2: set up CCNA tools step by step",
        },
        paragraphs: {
          ar: [
            "ثبّت Cisco Packet Tracer المجاني للتدريب بمحاكاة آمنة دون أجهزة حقيقية.",
            "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم.",
          ],
          en: [
            "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي في CCNA",
          en: "From zero 3: your first practical success in CCNA",
        },
        paragraphs: {
          ar: [
            "اسحب حاسوبين ومبدّلًا في Packet Tracer وصلهما وجرّب ping بينهما؛ بنيت أول شبكة.",
            "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات.",
          ],
          en: [
            "Do this step yourself and see the result before moving on; the first small success fuels everything after.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب المنطقي الذي يتبعه هذا الكورس: أساسيات الشبكات ثم العنونة والتبديل ثم التوجيه والأمن ومعالجة الأعطال ثم مواضيع الامتحان المتقدمة. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله.",
          ],
          en: [
            "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics.",
          ],
        },
      },
      {
        title: {
          ar: "بناء مختبر المحاكاة الأول",
          en: "Building the first simulation lab",
        },
        paragraphs: {
          ar: [
            "سنرافق شركة واحدة طوال الكورس: مقر رئيسي فيه موجّه حدودي R1 ومحوّلا توزيع ومحوّلات وصول وأقسام مبيعات وهندسة وخوادم، وفرع صغير، واتصال إنترنت. كل درس يضيف قطعة لهذه الطوبولوجيا حتى تصبح شبكة كاملة في المشروع الختامي.",
            "في المحاكي: ضع الأجهزة وسمِّها بأسماء ذات معنى (HQ-R1 وHQ-SW1) وصِل الحواسيب بمحوّلات الوصول بكابلات مستقيمة (Straight-Through)، والمحوّلات ببعضها والموجّهات ببعضها تاريخيًا بكابلات متقاطعة (Crossover) وإن كانت الأجهزة الحديثة تتفاوض تلقائيًا بـAuto-MDIX. التسمية والتوثيق من أول يوم عادة المحترفين.",
          ],
          en: [
            "One company accompanies us throughout: a headquarters with edge router R1, distribution and access switches, sales and engineering departments, and servers, plus a small branch and internet access. Each lesson adds a piece until it becomes a complete network in the capstone.",
            "In the simulator: place and meaningfully name devices (HQ-R1, HQ-SW1), connect PCs to access switches with straight-through cables, and switches/routers to each other historically with crossover cables, though modern gear auto-negotiates with Auto-MDIX. Naming and documentation from day one is the professional habit.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ (Headquarters topology)\n  ISP ---- HQ-R1 ---- HQ-DSW1 ---- HQ-ASW1 ---- PC-Sales-1\n                  \\              \\---- HQ-ASW2 ---- PC-Eng-1\n                   \\---- HQ-DSW2 ---- Server-DNS/DHCP\n  Branch-R1 ==== WAN ==== HQ-R1        AP-1 (WLAN) --- Laptop",
          expectedOutput:
            "في المحاكي: كل الروابط خضراء (up/up)\nPC-Sales-1 يصل إلى HQ-ASW1، وBranch-R1 يصل إلى HQ-R1 عبر WAN",
          explanation: {
            ar: "طوبولوجيا الشركة المرافقة للكورس كله؛ كل درس يهيئ جزءًا منها.",
            en: "The company topology accompanying the whole course; each lesson configures part of it.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي جهاز لأي وظيفة؟",
            en: "Decision: which device for which job?",
          },
          headers: {
            ar: ["الحاجة", "الجهاز", "لماذا"],
            en: ["Need", "Device", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ربط حواسيب قسم واحد",
                "محوّل وصول (Access Switch)",
                "تمرير بعنوان MAC داخل LAN",
              ],
              cellsEn: [
                "Connect one department's PCs",
                "Access switch",
                "MAC forwarding inside the LAN",
              ],
            },
            {
              cellsAr: [
                "ربط الأقسام والإنترنت",
                "موجّه أو محوّل L3",
                "توجيه بعنوان IP بين الشبكات",
              ],
              cellsEn: [
                "Link departments and internet",
                "Router or L3 switch",
                "IP routing between networks",
              ],
            },
            {
              cellsAr: [
                "منع حركة غير مصرحة",
                "جدار ناري (Firewall)",
                "سياسة سماح/منع وفحص حالة",
              ],
              cellsEn: [
                "Block unauthorized traffic",
                "Firewall",
                "Allow/deny policy and stateful inspection",
              ],
            },
            {
              cellsAr: [
                "لاسلكي لمبنى كامل",
                "نقاط وصول + وحدة تحكم WLC",
                "إدارة مركزية وتجوال سلس",
              ],
              cellsEn: [
                "Building-wide wireless",
                "APs + WLC",
                "Central management and smooth roaming",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ادرس بالطوبولوجيا لا بالفصول",
            en: "Tip: study by topology, not chapters",
          },
          body: {
            ar: "كل مفهوم جديد اسأل: أين يعيش في طوبولوجيا الشركة؟ الربط المكاني يثبّت المعلومة ويشبه أسئلة الامتحان السيناريوية.",
            en: "For every new concept ask: where does it live in the company topology? Spatial anchoring sticks and mirrors scenario exam questions.",
          },
        },
      },
      {
        title: {
          ar: "المعماريات على أرض الواقع",
          en: "Architectures in the real world",
        },
        paragraphs: {
          ar: [
            "مكتب من 30 موظفًا لا يحتاج ثلاث طبقات: محوّلا وصول وموجّه حدودي يكفيان (طبقتان). حرم جامعي بآلاف المنافذ يحتاج توزيعًا لكل مبنى وقلبًا سريعًا. مركز بيانات بخوادم تتبادل حركة شرق-غرب كثيفة يحتاج Spine-Leaf لأن الهرمية التقليدية تخنق الحركة بين الخوادم في طبقة التوزيع.",
            "الحركة شمال-جنوب (North-South) بين المستخدم والخادم أو الإنترنت، وشرق-غرب (East-West) بين الخوادم نفسها. تغيّر نمط الحركة هو سبب تغيّر المعمارية، وفهم السبب أهم من حفظ الأسماء.",
          ],
          en: [
            "A 30-person office needs no three tiers: two access switches and an edge router suffice. A campus with thousands of ports needs per-building distribution and a fast core. A data center with heavy east-west server traffic needs spine-leaf because classic hierarchy chokes server-to-server traffic at distribution.",
            "North-south traffic flows between users and servers/internet; east-west flows between servers themselves. Changing traffic patterns drive architecture change; understanding why beats memorizing names.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Three-tier:   Access -> Distribution -> Core -> Distribution -> Access\nTwo-tier:     Access -> Collapsed Core/Distribution -> Access\nSpine-Leaf:   Leaf1 Leaf2 Leaf3  (each leaf to every spine)\n                 \\  |  X  |  /\n                Spine1   Spine2",
          expectedOutput:
            "مسار حركة ثلاثي الطبقات:\nAccess → Distribution → Core → Distribution → Access\nوفي Spine-Leaf كل Leaf يتصل بكل Spine (لا Leaf إلى Leaf)",
          explanation: {
            ar: "ثلاث معماريات ومسارات الحركة فيها.",
            en: "Three architectures and their traffic paths.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أوزان المجالات توجّه وقتك",
            en: "Note: domain weights steer your time",
          },
          body: {
            ar: "الاتصال عبر IP ربع الامتحان وحده؛ لا تساوِ بينه وبين خدمات IP في المذاكرة.",
            en: "IP Connectivity alone is a quarter of the exam; do not give it the same study time as IP Services.",
          },
        },
      },
      {
        title: { ar: "خطة مذاكرة ومختبرات", en: "Study and lab plan" },
        paragraphs: {
          ar: [
            "القاعدة الذهبية: لا درس بلا مختبر. اقرأ الدرس، نفّذ أوامره في المحاكي، اكسر شيئًا عمدًا ثم أصلحه بأوامر العرض (Show Commands)، وحل الاختبار. أسئلة الامتحان عملية: مخرجات أوامر وطوبولوجيات وسيناريوهات، لا تعريفات محفوظة.",
            "احتفظ بملف ملاحظات أوامر (Command Notebook) تضيف إليه كل أمر جديد بصيغته وغرضه؛ قبل الامتحان سيكون مرجعك الشخصي الأسرع. وسجّل كل مختبر بتاريخه وما تعلمته من كسره وإصلاحه.",
          ],
          en: [
            "The golden rule: no lesson without a lab. Read, run its commands in the simulator, break something deliberately, fix it with show commands, then take the quiz. Exam questions are practical: command output, topologies, scenarios—not memorized definitions.",
            "Keep a command notebook adding every new command with syntax and purpose; before the exam it becomes your fastest personal reference. Log each lab with its date and what breaking and fixing taught you.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Study loop per lesson:\n1. Read + objectives   2. Lab the CLI   3. Break & fix\n4. Quiz (target 4/4)  5. Notebook the commands",
          expectedOutput:
            "لكل درس: قراءة وأهداف ← مختبر CLI ← كسر وإصلاح\n← اختبار 4/4 ← تدوين الأوامر في الدفتر",
          explanation: {
            ar: "حلقة المذاكرة لكل درس في الكورس.",
            en: "The study loop for every course lesson.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المحاكاة ليست الواقع كاملًا",
            en: "Warning: simulation is not full reality",
          },
          body: {
            ar: "المحاكي يبسّط بعض السلوكيات؛ تحقق من الأوامر الحساسة في وثائق Cisco الرسمية قبل تطبيقها على إنتاج.",
            en: "Simulators simplify some behaviors; verify sensitive commands in official Cisco documentation before production use.",
          },
        },
      },
      {
        "title": {
          "ar": "المراجع وإصدار المنهج: أين ترجع كمهندس محترف",
          "en": "References and curriculum version: where to look things up like a professional"
        },
        "paragraphs": {
          "ar": [
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين يختلف سلوك أداة عما تتوقع، فالتوثيق الرسمي هو الحكم الأول قبل أي منتدى. والجدول التالي يجمع مرجع الكورس الأساسي وقراءة إضافية للمتقدمين والإصدار الذي يستهدفه المنهج، حتى تعرف حدود ما تتعلمه ومتى تحتاج تحديثًا.",
            "حين تقرأ RFC لا تحاول حفظه كاملًا؛ ابحث فيه عن تعريف الحقل أو السلوك الذي تدرسه، فهذه مهارة المهندس الحقيقية."
          ],
          "en": [
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a tool behaves unexpectedly, official documentation is the first judge before any forum. The table below gathers the course's primary reference, further reading for advanced learners, and the version this curriculum targets, so you know the boundaries of what you are learning and when you need an update.",
            "When reading an RFC, do not try to memorize it whole; search it for the field or behavior you are studying. That is the real engineering skill."
          ]
        },
        "table": {
          "title": {
            "ar": "مراجع الكورس وإصداره المستهدف",
            "en": "Course references and target version"
          },
          "headers": {
            "ar": [
              "البند",
              "التفاصيل"
            ],
            "en": [
              "Item",
              "Details"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "المرجع الأساسي الرسمي",
                "صفحة امتحان CCNA 200-301 الرسمية من Cisco، ووثائق RFC لبروتوكولات كل درس"
              ],
              "cellsEn": [
                "Primary official reference",
                "Cisco's official CCNA 200-301 exam page, plus RFC documents for each lesson's protocols"
              ]
            },
            {
              "cellsAr": [
                "قراءة إضافية للمتقدمين",
                "وثائق Cisco التقنية لأوامر IOS ودلائل التهيئة لكل موضوع"
              ],
              "cellsEn": [
                "Further reading",
                "Cisco technical documentation for IOS commands and configuration guides per topic"
              ]
            },
            {
              "cellsAr": [
                "الإصدار المستهدف",
                "امتحان 200-301 بصيغته الحالية v1.1؛ تابع إعلانات Cisco عن أي صيغة أحدث قبل حجز الامتحان"
              ],
              "cellsEn": [
                "Target version",
                "Exam 200-301 in its current v1.1 form; follow Cisco announcements for any newer form before booking"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين المحوّل والموجّه",
          en: "Mistake: confusing switch and router",
        },
        body: {
          ar: "المحوّل يمرّر داخل الشبكة بعنوان MAC والموجّه بين الشبكات بعنوان IP؛ سؤال الامتحان الأول غالبًا هنا.",
          en: "Switches forward inside a network by MAC, routers between networks by IP; the first exam questions usually live here.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معمارية أكبر من الحاجة",
          en: "Mistake: architecture bigger than the need",
        },
        body: {
          ar: "ثلاث طبقات لمكتب صغير تكلفة وتعقيد بلا فائدة؛ الحجم يقرر.",
          en: "Three tiers for a small office is cost and complexity without benefit; size decides.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مذاكرة بلا مختبر",
          en: "Mistake: studying without labs",
        },
        body: {
          ar: "قراءة الأوامر لا تبني مهارة؛ يدك على CLI هي ما ينجح في أسئلة المختبر.",
          en: "Reading commands builds no skill; hands on the CLI pass lab questions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم طوبولوجيا مكتب",
          en: "Exercise: draw an office topology",
        },
        prompt: {
          ar: "مكتب فيه 40 موظفًا وقسم خوادم واتصال إنترنت ولاسلكي للضيوف. ارسم الأجهزة والروابط وسمِّ كل جهاز، وحدد المعمارية المناسبة وبررها.",
          en: "An office with 40 staff, a server segment, internet, and guest wireless. Draw devices and links, name each device, choose the architecture, and justify it.",
        },
        requirements: {
          ar: [
            "موجّه حدودي وجدار ناري في موضع صحيح.",
            "نقطة وصول واحدة على الأقل مع وحدة تحكم أو بدونها مبررة.",
          ],
          en: [
            "Edge router and firewall correctly placed.",
            "At least one AP, with or without controller, justified.",
          ],
        },
        hint: {
          ar: "40 موظفًا حجم طبقتين غالبًا.",
          en: "40 staff is usually two-tier size.",
        },
        solution: {
          language: "text",
          code: "ISP -- FW1 -- HQ-R1 -- HQ-DSW1 (collapsed core)\n                         |-- HQ-ASW1 -- 20 PCs (Sales)\n                         |-- HQ-ASW2 -- 20 PCs (Engineering)\n                         |-- Server segment (DNS/DHCP/File)\n                         |-- AP-1 (staff WLAN) + AP-Guest",
          explanation: {
            ar: "طبقتان بقلب منهار: توزيع وقلب في جهاز واحد يناسب الحجم.",
            en: "Two tiers with collapsed core: distribution and core in one device fits the size.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الأجهزة",
          en: "Exercise: classify the devices",
        },
        prompt: {
          ar: "صنّف كل جهاز بطبقته ووظيفته: محوّل وصول، موجّه حدودي، WLC، جدار ناري، محوّل L3، نقطة وصول خفيفة (Lightweight AP).",
          en: "Classify each device by layer and role: access switch, edge router, WLC, firewall, L3 switch, lightweight AP.",
        },
        requirements: {
          ar: [
            "اذكر عنوان التمرير: MAC أم IP أم سياسة.",
            "اذكر أين يعيش في الطوبولوجيا.",
          ],
          en: [
            "State forwarding key: MAC, IP, or policy.",
            "State where it lives in the topology.",
          ],
        },
        hint: {
          ar: "نقطة الوصول الخفيفة تعتمد على وحدة التحكم.",
          en: "A lightweight AP depends on its controller.",
        },
        solution: {
          language: "text",
          code: "Access switch : L2, MAC, edge of LAN\nEdge router   : L3, IP, WAN boundary\nWLC           : control plane for lightweight APs\nFirewall      : policy/stateful, trust boundary\nL3 switch     : L2+L3, distribution\nLightweight AP: radio only, managed by WLC",
          explanation: {
            ar: "التصنيف بالوظيفة والموقع معًا.",
            en: "Classification by both role and position.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ستة مجالات بأوزان معلنة؛ وحدات الكورس تطابقها.",
      "المحوّل داخل الشبكة بـMAC والموجّه بينها بـIP.",
      "الحجم ونمط الحركة يقرران المعمارية.",
      "Spine-Leaf لمراكز البيانات وحركة شرق-غرب.",
      "لا درس بلا مختبر وكسر وإصلاح.",
    ],
    takeawaysEn: [
      "Six weighted domains; course units mirror them.",
      "Switch inside by MAC, router between by IP.",
      "Size and traffic pattern decide architecture.",
      "Spine-leaf for data centers and east-west traffic.",
      "No lesson without lab, break, and fix.",
    ],
    glossary: [
      {
        term: "Router",
        definition: {
          ar: "موجّه يربط الشبكات ويمرّر بعنوان IP.",
          en: "Device linking networks, forwarding by IP.",
        },
      },
      {
        term: "Switch",
        definition: {
          ar: "محوّل يربط الأجهزة داخل LAN بعنوان MAC.",
          en: "Device linking LAN hosts by MAC.",
        },
      },
      {
        term: "Spine-Leaf",
        definition: {
          ar: "معمارية مركز بيانات: كل ورقة لكل عمود فقري.",
          en: "Data-center fabric: every leaf to every spine.",
        },
      },
      {
        term: "Collapsed Core",
        definition: {
          ar: "دمج القلب والتوزيع في طبقة واحدة للشبكات الصغيرة.",
          en: "Merging core and distribution for small networks.",
        },
      },
      {
        term: "WLC",
        definition: {
          ar: "وحدة تحكم لاسلكية تدير نقاط الوصول مركزيًا.",
          en: "Wireless LAN controller managing APs centrally.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA lab topology (company network)\n! ISP --- HQ-R1 --- HQ-DSW1 --- HQ-ASW1 --- PC-Sales\n!                    |          HQ-ASW2 --- PC-Eng\n!                    +--- Servers (DNS/DHCP)   AP-1 (WLAN)\n! Branch-R1 ==== WAN ==== HQ-R1",
    quiz: [
      {
        questionAr: "شركة صغيرة بمبنى واحد و60 منفذًا. المعمارية الأنسب؟",
        questionEn:
          "A small company, one building, 60 ports. Best architecture?",
        optionsAr: [
          "ثلاث طبقات كاملة بقلب مستقل",
          "طبقتان بقلب منهار (Collapsed Core)",
          "Spine-Leaf بأربعة أعمدة",
          "بلا محوّلات توزيع إطلاقًا",
        ],
        optionsEn: [
          "Full three-tier with separate core",
          "Two-tier with collapsed core",
          "Spine-leaf with four spines",
          "No distribution switches at all",
        ],
        answer: 1,
        explanationAr:
          "الحجم الصغير يدمج القلب والتوزيع توفيرًا بلا خسارة أداء محسوسة.",
        explanationEn:
          "Small size merges core and distribution with no felt performance loss.",
      },
      {
        questionAr: "أي جهاز يمرّر الإطارات بعنوان MAC داخل الشبكة المحلية؟",
        questionEn: "Which device forwards frames by MAC inside the LAN?",
        optionsAr: [
          "الموجّه (Router)",
          "الجدار الناري فقط",
          "المحوّل (Switch)",
          "وحدة التحكم WLC",
        ],
        optionsEn: ["Router", "Firewall only", "Switch", "WLC"],
        answer: 2,
        explanationAr: "المحوّل يعمل في الطبقة الثانية بجدول عناوين MAC.",
        explanationEn: "The switch works at Layer 2 with a MAC address table.",
      },
      {
        questionAr:
          "حركة شرق-غرب كثيفة بين خوادم مركز بيانات تعالجها أفضل معمارية:",
        questionEn:
          "Heavy east-west traffic between data-center servers is best handled by:",
        optionsAr: ["طبقتان تقليديتان", "SOHO", "WAN عبر مزوّد", "Spine-Leaf"],
        optionsEn: ["Classic two-tier", "SOHO", "Provider WAN", "Spine-leaf"],
        answer: 3,
        explanationAr:
          "كل ورقة تتصل بكل عمود فقري فلا اختناق توزيع ومسار بقفزتين كحد أقصى.",
        explanationEn:
          "Every leaf to every spine: no distribution bottleneck, two hops maximum.",
      },
      {
        questionAr: "أكبر مجال وزنًا في 200-301 هو:",
        questionEn: "The heaviest 200-301 domain is:",
        optionsAr: [
          "الاتصال عبر IP بنسبة 25%",
          "خدمات IP بنسبة 10%",
          "الأتمتة بنسبة 10%",
          "الأمن بنسبة 15%",
        ],
        optionsEn: [
          "IP Connectivity at 25%",
          "IP Services at 10%",
          "Automation at 10%",
          "Security at 15%",
        ],
        answer: 0,
        explanationAr: "IP Connectivity ربع الامتحان: توجيه ثابت وOSPF وFHRP.",
        explanationEn:
          "IP Connectivity is a quarter of the exam: static routing, OSPF, FHRP.",
      },
    ],
  },
  {
    slug: "osi-tcpip-encapsulation-transport",
    titleAr:
      "نموذجا OSI وTCP/IP والتغليف (Encapsulation) وبروتوكولا TCP وUDP والمنافذ (Ports)",
    titleEn: "OSI and TCP/IP models, encapsulation, TCP, UDP, and ports",
    summaryAr:
      "نبني النموذج الذهني الذي يحل به مهندس الشبكات كل مشكلة: طبقات OSI السبع وTCP/IP الأربع، التغليف وفك التغليف، وحدات البيانات PDU، مقارنة TCP الموثوق بـUDP الخفيف، المنافذ المعروفة، ومصافحة TCP الثلاثية وإنهاؤها، مع تتبع حزمة من متصفح إلى خادم عبر طوبولوجيا الشركة.",
    summaryEn:
      "We build the mental model network engineers solve everything with: seven OSI layers and four TCP/IP layers, encapsulation and decapsulation, PDUs, reliable TCP versus lightweight UDP, well-known ports, and the TCP three-way handshake and teardown, tracing a packet from browser to server across the company topology.",
    duration: "85 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc1122",
    prerequisitesAr: [
      "درس مكونات الشبكة والطوبولوجيا السابق.",
      "معرفة أساسية بعناوين IP وMAC من أساسيات الشبكات.",
    ],
    prerequisitesEn: [
      "Previous lesson on components and topologies.",
      "Basic IP and MAC knowledge from Networking Fundamentals.",
    ],
    objectivesAr: [
      "ربط كل طبقة OSI بوظيفتها وجهازها وبروتوكولاتها.",
      "تتبع التغليف من البيانات إلى البتات وفكّه عند المستقبِل.",
      "المقارنة بين TCP وUDP واختيار المناسب لكل تطبيق.",
      "حفظ المنافذ المعروفة الأساسية وربطها بخدماتها.",
      "تشخيص عطل بمنهج الطبقات من الأسفل إلى الأعلى.",
    ],
    objectivesEn: [
      "Map each OSI layer to function, device, and protocols.",
      "Trace encapsulation from data to bits and decapsulation at the receiver.",
      "Compare TCP and UDP and choose per application.",
      "Recall core well-known ports and their services.",
      "Troubleshoot by layer method, bottom-up.",
    ],
    explanationAr: [
      "طبقات OSI من الأسفل: الفيزيائية (Physical) بتات على الوسط، ربط البيانات (Data Link) إطارات بعنوان MAC، الشبكة (Network) حزم بعنوان IP وتوجيه، النقل (Transport) مقاطع بمنافذ وموثوقية، ثم الجلسة (Session) والعرض (Presentation) والتطبيق (Application) لخدمات البرامج. نموذج TCP/IP يدمج الثلاث العليا في التطبيق، والفيزيائية وربط البيانات في الوصول إلى الشبكة (Network Access).",
      "التغليف (Encapsulation): بيانات التطبيق تُغلَّف بترويسة نقل فتصبح مقطعًا (Segment)، ثم ترويسة شبكة فتصبح حزمة (Packet)، ثم ترويسة وذيل ربط بيانات فتصبح إطارًا (Frame)، ثم بتات (Bits). كل طبقة تضيف معلوماتها دون أن تقرأ محتوى ما فوقها، والمستقبِل يفك بالعكس. الموجّه يفك حتى طبقة الشبكة ويعيد تغليف الإطار في كل قفزة، بينما عنوانا IP للمصدر والوجهة ثابتان طوال الرحلة غالبًا.",
      "TCP موثوق وموجه للاتصال: مصافحة ثلاثية (SYN ثم SYN-ACK ثم ACK)، أرقام تسلسل وإقرارات وإعادة إرسال وتحكم تدفق وازدحام، وإنهاء بـFIN. UDP بلا اتصال ولا ضمانات: ترويسة صغيرة وسرعة، يناسب DNS والصوت والبث حيث التأخير أسوأ من فقدان حزمة. الاختيار قرار تطبيق: صفحة ويب لا تحتمل فقدانًا، ومكالمة صوتية لا تحتمل انتظار إعادة إرسال.",
      "المنافذ (Ports) تميّز البرامج على الجهاز الواحد: المعروفة 0-1023 (HTTP 80 وHTTPS 443 وDNS 53 وDHCP 67/68 وSSH 22 وTelnet 23 وFTP 20/21 وTFTP 69 وSNMP 161/162 وSMTP 25)، والمسجلة 1024-49151، والديناميكية للعميل. المقبس (Socket) عنوان IP مع منفذ يحدد طرف اتصال بعينه.",
    ],
    explanationEn: [
      "OSI bottom-up: Physical bits on media, Data Link frames by MAC, Network packets by IP with routing, Transport segments with ports and reliability, then Session, Presentation, Application for program services. TCP/IP merges the top three into Application and Physical+Data Link into Network Access.",
      "Encapsulation: application data gets a transport header becoming a segment, a network header becoming a packet, data-link header/trailer becoming a frame, then bits. Each layer adds its info without reading above; the receiver reverses it. A router decapsulates to Network and re-frames each hop, while source/destination IPs usually stay constant end to end.",
      "TCP is reliable and connection-oriented: three-way handshake (SYN, SYN-ACK, ACK), sequence numbers, acknowledgments, retransmission, flow and congestion control, FIN teardown. UDP is connectionless with no guarantees: small header and speed, fitting DNS, voice, and streaming where delay beats loss. Choice is an application decision: a web page tolerates no loss; a voice call tolerates no retransmission wait.",
      "Ports distinguish programs on one host: well-known 0-1023 (HTTP 80, HTTPS 443, DNS 53, DHCP 67/68, SSH 22, Telnet 23, FTP 20/21, TFTP 69, SNMP 161/162, SMTP 25), registered 1024-49151, dynamic for clients. A socket—IP plus port—identifies one connection endpoint.",
    ],
    sections: [
      {
        title: {
          ar: "رحلة حزمة عبر الشركة",
          en: "A packet's journey across the company",
        },
        paragraphs: {
          ar: [
            "حاسوب المبيعات يفتح موقعًا: يغلّف الطلب TCP بمنفذ مصدر ديناميكي ووجهة 443، ثم IP بعنوانه وعنوان الخادم، ثم إطار بعنوان MAC الخاص به وعنوان MAC للبوابة الافتراضية — لاحظ: MAC الوجهة للبوابة لا للخادم البعيد، لأن الإطار يعيش داخل الشبكة المحلية فقط.",
            "المحوّل يمرّر الإطار بجدول MAC إلى الموجّه، والموجّه يفك الإطار ويقرأ IP ويختار المسار ويبني إطارًا جديدًا للقفزة التالية. تتكرر إعادة التغليف حتى الخادم الذي يفك كل شيء حتى التطبيق. هذه الرحلة هي قلب أسئلة الامتحان السيناريوية.",
          ],
          en: [
            "A sales PC opens a site: TCP wraps the request with a dynamic source port and destination 443, IP adds its address and the server's, then a frame carries its MAC and the default gateway's MAC—note: destination MAC is the gateway, not the distant server, because frames live only inside the LAN.",
            "The switch forwards the frame by MAC table to the router, which strips the frame, reads IP, picks a path, and builds a new frame for the next hop. Re-framing repeats until the server decapsulates to the application. This journey is the heart of scenario exam questions.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "PC-Sales -> ASW1 -> DSW1 -> HQ-R1 -> ISP -> Web Server\nFrame:  src MAC=PC      dst MAC=gateway   (changes every hop)\nPacket: src IP=PC       dst IP=server     (end to end)\nSegment:src port=51024  dst port=443      (HTTPS)",
          expectedOutput:
            "إطار Ethernet يتغير عنوانا MAC عند كل قفزة\nحزمة IP: المصدر PC والوجهة الخادم ثابتان من الطرف للطرف\nمنفذ المصدر 51024 ← منفذ الوجهة 443 (HTTPS)",
          explanation: {
            ar: "ما يتغير كل قفزة وما يبقى من الطرف إلى الطرف.",
            en: "What changes per hop and what stays end to end.",
          },
        },
        table: {
          title: { ar: "قرار: TCP أم UDP؟", en: "Decision: TCP or UDP?" },
          headers: {
            ar: ["التطبيق", "البروتوكول", "لماذا"],
            en: ["Application", "Protocol", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصفح ويب ونقل ملفات",
                "TCP",
                "لا فقدان مقبول وإعادة إرسال لازمة",
              ],
              cellsEn: [
                "Web and file transfer",
                "TCP",
                "No loss acceptable; retransmission required",
              ],
            },
            {
              cellsAr: [
                "صوت وفيديو مباشر",
                "UDP",
                "التأخير أسوأ من فقدان لحظي",
              ],
              cellsEn: [
                "Live voice/video",
                "UDP",
                "Delay worse than momentary loss",
              ],
            },
            {
              cellsAr: [
                "استعلام DNS",
                "UDP غالبًا",
                "طلب صغير سريع وإعادة عند الحاجة",
              ],
              cellsEn: [
                "DNS query",
                "Usually UDP",
                "Small fast request, retry if needed",
              ],
            },
            {
              cellsAr: ["بريد SMTP وSSH", "TCP", "سلامة وترتيب كاملان"],
              cellsEn: [
                "SMTP mail and SSH",
                "TCP",
                "Full integrity and ordering",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن الطبقة أولًا",
            en: "Tip: ask the layer first",
          },
          body: {
            ar: "أي سؤال سيناريو: حدد الطبقة والجهاز والعنوان المستخدم (MAC أم IP أم منفذ) قبل قراءة الخيارات.",
            en: "Any scenario question: identify layer, device, and address used (MAC, IP, or port) before reading options.",
          },
        },
      },
      {
        title: { ar: "مصافحة TCP وإنهاؤها", en: "TCP handshake and teardown" },
        paragraphs: {
          ar: [
            "يبدأ العميل بـSYN برقم تسلسل ابتدائي، يرد الخادم SYN-ACK مقرًّا ومرسلًا رقمه، ويختم العميل بـACK. بعدها تتدفق البيانات بأرقام تسلسل وإقرارات تراكمية، ونافذة الاستقبال (Window) تحدد كم يرسل قبل انتظار إقرار. الإنهاء بـFIN وACK من الطرفين.",
            "في تحليل الحزم ترى هذه الأعلام بوضوح، وهي دليل تشخيص: SYN بلا رد يعني غالبًا جدارًا ناريًا أو خدمة ميتة أو توجيهًا مكسورًا في طريق العودة.",
          ],
          en: [
            "The client opens with SYN and an initial sequence number, the server replies SYN-ACK acknowledging and sending its own, the client closes with ACK. Data then flows with sequence numbers and cumulative acknowledgments; the receive window caps how much is sent before awaiting ACK. Teardown uses FIN and ACK from both sides.",
            "In packet captures these flags are plain, and they diagnose: SYN with no reply usually means a firewall, dead service, or broken return routing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Client                     Server:443\n  | -------- SYN ----------> |\n  | <------ SYN-ACK -------- |\n  | -------- ACK ----------> |\n  | ======== DATA =========> |\n  | -------- FIN ----------> |\n  | <------ FIN-ACK -------- |",
          expectedOutput:
            "1) Client → SYN → Server:443\n2) Server → SYN-ACK → Client\n3) Client → ACK → Server\nثم DATA، وعند الإغلاق FIN ثم FIN-ACK",
          explanation: {
            ar: "المصافحة الثلاثية ثم البيانات ثم الإنهاء.",
            en: "Three-way handshake, data, teardown.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: UDP لا مصافحة له",
            en: "Note: UDP has no handshake",
          },
          body: {
            ar: "أول حزمة UDP تحمل البيانات فورًا؛ لهذا DNS أسرع بلا إعداد اتصال.",
            en: "The first UDP packet carries data immediately; hence DNS speed without setup.",
          },
        },
      },
      {
        title: {
          ar: "التشخيص بمنهج الطبقات",
          en: "Layer-method troubleshooting",
        },
        paragraphs: {
          ar: [
            "ابدأ من الأسفل: هل الرابط الفيزيائي يعمل (كابل ومنفذ وLED)؟ ثم ربط البيانات (VLAN وMAC)؟ ثم الشبكة (IP وبوابة وping)؟ ثم النقل والتطبيق (منفذ وخدمة وDNS)؟ القفز للتطبيق قبل فحص الكابل أشهر إضاعة وقت في الميدان والامتحان معًا.",
            "أدوات كل طبقة: show interfaces للفيزيائية، show mac address-table لربط البيانات، ping وtraceroute للشبكة، واختبار منفذ وخدمة للنقل والتطبيق. رتّب أدواتك بالطبقات في دفترك.",
          ],
          en: [
            "Start bottom-up: physical link up (cable, port, LED)? Then data link (VLAN, MAC)? Then network (IP, gateway, ping)? Then transport/application (port, service, DNS)? Jumping to the application before checking the cable is the classic time sink in field and exam alike.",
            "Tools per layer: show interfaces for physical, show mac address-table for data link, ping/traceroute for network, port/service tests for transport/application. Organize your notebook tools by layer.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "! Layer checklist\nshow interfaces status        ! L1/L2 link state\nshow mac address-table        ! L2 learned MACs\nping 192.168.10.1             ! L3 gateway reachability\nping 8.8.8.8                  ! L3 internet reachability",
          expectedOutput:
            "show interfaces status ← المنافذ المتصلة connected\nshow mac address-table ← عناوين MAC المتعلمة ومنافذها\nping 192.168.10.1 ← !!!!! (نجاح 100%)\nping 8.8.8.8 ← !!!!! (نجاح 100%)",
          explanation: {
            ar: "فحوص طبقة بطبقة بأوامر IOS.",
            en: "Layer-by-layer checks with IOS commands.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ping ناجح لا يعني خدمة تعمل",
            en: "Warning: successful ping is not a working service",
          },
          body: {
            ar: "ping يختبر طبقة الشبكة فقط؛ قد ينجح والمنفذ مغلق أو الخدمة ميتة.",
            en: "Ping tests only the network layer; it can succeed with the port closed or service dead.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: ICMP بعمق ومخرجات ping/traceroute/ipconfig/netstat حرفيًا",
          en: "2026 review: ICMP in depth and literal ping/traceroute/ipconfig/netstat output",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل على محطة عمل في مختبرك: خادم 192.168.10.20 لا يرد على التطبيق. (1) ping إلى البوابة 192.168.10.1 يثبت الشبكة المحلية. (2) ping إلى الخادم يختبر الوصول عبر التوجيه. (3) traceroute يكشف عند أي قفزة يتوقف الطريق. ICMP هو رسول هذه الاختبارات: Echo Request/Reply لقياس الحياة والزمن، وDestination Unreachable بأنواعه يفرّق بين شبكة لا طريق لها (Type 3 Code 0) ومضيف صامت (Code 1) ومنفذ مغلق يرد بـPort Unreachable ‏(Code 3) — غالبًا من UDP — وTime Exceeded ‏(Type 11) حين ينفد TTL وهو ما يبني traceroute خرائطه عليه قفزة قفزة.",
            "اقرأ النتائج بلا ذعر: نجوم * * * في قفزة وسطى تعني غالبًا أن ذلك الموجّه لا يرد على ICMP أو يحدّ معدله، لا أن الطريق مقطوع، ما دامت قفزات بعده ترد. ورد «Destination host unreachable» من عنوان جهازك نفسه يعني أن جهازك لا يعرف طريقًا أصلًا — بوابة أو ARP — قبل أن يغادر أي شيء. وping ناجح مع تطبيق فاشل يعني أن الطبقة الثالثة سليمة والمشكلة أعلى: منفذ أو خدمة أو جدار ناري. هنا يأتي دور ipconfig/netstat على محطة العمل: هويتها وبوابتها واتصالاتها ومنافذها المستمعة كما تظهر حرفيًا في المثال.",
            "سطح هجوم ICMP ودفاعه في مختبر مصرح: إغراق Echo وإعادة توجيه ICMP Redirect المزيفة قد يحرّفان الطريق، ودفاعهما تحديد معدل ICMP عند الحافة دون حظره كليًا — حظره الكلي يكسر اكتشاف حجم الحزمة Path MTU ويصعّب التشخيص — وتعطيل قبول Redirect على المضيفين والموجّهات حيث لا حاجة له. لا تولّد إغراقًا خارج مختبرك المعزول.",
          ],
          en: [
            "An easy scenario on a lab workstation: server 192.168.10.20 does not answer the application. (1) Ping the gateway 192.168.10.1 to prove the local network. (2) Ping the server to test routed reachability. (3) Traceroute reveals at which hop the road stops. ICMP is the messenger of these tests: Echo Request/Reply for liveness and timing, Destination Unreachable whose codes separate no-route-to-network (Type 3 Code 0), silent host (Code 1), and closed port answering Port Unreachable (Code 3)—usually from UDP—and Time Exceeded (Type 11) when TTL runs out, which is exactly what traceroute builds its hop map on.",
            "Read results without panic: stars * * * at a middle hop usually mean that router does not answer ICMP or rate-limits it, not that the road is cut, as long as later hops reply. 'Destination host unreachable' from your own address means your device knows no road at all—gateway or ARP—before anything leaves. And successful ping with a failing application means layer 3 is healthy and the problem is higher: port, service, or firewall. That is where ipconfig/netstat on the workstation come in: its identity, gateway, connections, and listening ports exactly as they appear in the example.",
            "ICMP attack surface and defense in an authorized lab: Echo floods and forged ICMP Redirects can distort the road; defend by rate-limiting ICMP at the edge without blocking it entirely—total blocking breaks Path MTU discovery and cripples diagnosis—and disabling Redirect acceptance on hosts and routers where unneeded. Never generate floods outside your isolated lab.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) البوابة  (2) الخادم  (3) الطريق قفزة قفزة  (4) هوية محطة العمل واتصالاتها\nping -c 3 192.168.10.1\nping -c 3 192.168.10.20\ntraceroute 192.168.10.20\n# Windows workstation: ipconfig /all   then   netstat -ano | findstr 443",
          explanation: {
            ar: "(1) ثلاث ردود من البوابة بزمن صغير تثبت الوصلة المحلية وARP. (2) ردود الخادم تثبت التوجيه ذهابًا وعودة؛ غيابها مع نجاح البوابة يوجّه الشك لما بعدها. (3) كل سطر قفزة ردّت بـTime Exceeded وثلاثة أزمنة؛ النجوم صمت قفزة لا انقطاع طريق. (4) على Windows تقرأ العنوان والبوابة وDNS من ipconfig، ومن netstat ترى حالة اتصالك بالمنفذ 443 ورقم العملية. غيّر قيمة واحدة — افصل كابل مختبرك — ولاحظ أي سطر يتغير أولًا.",
            en: "(1) Three replies from the gateway with small times prove the local link and ARP. (2) Server replies prove routing both ways; their absence with a healthy gateway points suspicion beyond it. (3) Each line is a hop that answered Time Exceeded with three timings; stars are a silent hop, not a cut road. (4) On Windows you read address, gateway, and DNS from ipconfig, and from netstat the state of your port-443 connection and its PID. Change one thing—unplug your lab cable—and see which line changes first.",
          },
          expectedOutput:
            "64 bytes from 192.168.10.1: icmp_seq=1 ttl=64 time=0.412 ms\n64 bytes from 192.168.10.20: icmp_seq=1 ttl=63 time=1.208 ms\n--- 192.168.10.20 ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss\ntraceroute to 192.168.10.20 (192.168.10.20), 30 hops max\n 1  192.168.10.1  0.412 ms  0.398 ms  0.405 ms\n 2  10.0.0.1      2.104 ms  2.031 ms  1.998 ms\n 3  192.168.10.20 1.208 ms  1.190 ms  1.201 ms\n   IPv4 Address. . . . . . . . . . . : 192.168.10.5\n   Default Gateway . . . . . . . . . : 192.168.10.1\n  TCP    192.168.10.5:51024    192.168.10.20:443    ESTABLISHED     9216",
        },
        table: {
          title: {
            ar: "قرار: ماذا يقول رد ICMP؟",
            en: "Decision: what is the ICMP reply saying?",
          },
          headers: {
            ar: ["الرسالة", "معناها", "خطوتك التالية"],
            en: ["Message", "Meaning", "Your next step"],
          },
          rows: [
            {
              cellsAr: [
                "Echo Reply",
                "المضيف حي والطريق يعمل",
                "اصعد طبقة: منفذ وخدمة وتطبيق",
              ],
              cellsEn: [
                "Echo Reply",
                "Host alive, road works",
                "Go up a layer: port, service, application",
              ],
            },
            {
              cellsAr: [
                "Type 3 Code 0/1",
                "لا طريق للشبكة أو المضيف صامت",
                "جدول توجيه وبوابة وARP",
              ],
              cellsEn: [
                "Type 3 Code 0/1",
                "No route to network or silent host",
                "Routing table, gateway, ARP",
              ],
            },
            {
              cellsAr: [
                "Type 3 Code 3",
                "منفذ UDP مغلق عند الوجهة",
                "تحقق أن الخدمة تعمل وتستمع",
              ],
              cellsEn: [
                "Type 3 Code 3",
                "UDP port closed at destination",
                "Verify the service runs and listens",
              ],
            },
            {
              cellsAr: [
                "Type 11 Time Exceeded",
                "نفد TTL عند قفزة وسيطة",
                "أساس traceroute؛ حلقة توجيه إن تكرر",
              ],
              cellsEn: [
                "Type 11 Time Exceeded",
                "TTL expired at an intermediate hop",
                "Traceroute's basis; a routing loop if it repeats",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحظر ICMP كليًا",
            en: "Warning: do not block ICMP entirely",
          },
          body: {
            ar: "حظر ICMP عند الحافة يكسر Path MTU Discovery فتتوقف جلسات كبيرة الحزم بصمت محيّر، ويعمي تشخيصك. حدّد المعدل والأنواع الخطرة واترك رسائل الأخطاء الضرورية تعمل.",
            en: "Blocking ICMP at the edge breaks Path MTU Discovery, so large-packet sessions stall in confusing silence, and it blinds your diagnosis. Rate-limit and filter dangerous types, and let essential error messages work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: MAC الوجهة للخادم البعيد",
          en: "Mistake: destination MAC of the distant server",
        },
        body: {
          ar: "إطار الشبكة المحلية يحمل MAC البوابة؛ MAC الخادم لا يعبر الموجّه.",
          en: "The LAN frame carries the gateway's MAC; the server's MAC never crosses a router.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: UDP للويب لأنه أسرع",
          en: "Mistake: UDP for web because it is faster",
        },
        body: {
          ar: "السرعة بلا موثوقية تكسر الصفحات والملفات؛ TCP للويب.",
          en: "Speed without reliability breaks pages and files; TCP for web.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: حفظ المنافذ بلا خدمة",
          en: "Mistake: memorizing ports without services",
        },
        body: {
          ar: "اربط كل منفذ بخدمته وسيناريو استعماله ليثبت.",
          en: "Tie each port to its service and use scenario to make it stick.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبع إطارًا وحزمة",
          en: "Exercise: trace frame and packet",
        },
        prompt: {
          ar: "حاسوب 192.168.10.50 يرسل لخادم 203.0.113.80 عبر بوابة 192.168.10.1. اكتب عناوين الإطار والحزمة والمقطع عند الحاسوب وعند خروج الموجّه للإنترنت.",
          en: "PC 192.168.10.50 sends to server 203.0.113.80 via gateway 192.168.10.1. Write frame, packet, and segment addresses at the PC and at the router's internet exit.",
        },
        requirements: {
          ar: ["حدد ما تغيّر وما ثبت.", "اذكر منفذ وجهة HTTPS."],
          en: [
            "State what changed and what stayed.",
            "Give the HTTPS destination port.",
          ],
        },
        hint: {
          ar: "MAC يتغير كل قفزة وIP يثبت (قبل NAT).",
          en: "MAC changes per hop; IP stays (before NAT).",
        },
        solution: {
          language: "text",
          code: "At PC:      Frame dst MAC = gateway MAC; Packet 192.168.10.50 -> 203.0.113.80; TCP dst 443\nAt HQ-R1 out: Frame dst MAC = ISP next-hop MAC; Packet unchanged (pre-NAT); TCP dst 443",
          explanation: {
            ar: "الإطار محلي متغير والحزمة من الطرف إلى الطرف.",
            en: "Frames are local and changing; packets are end to end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص بالطبقات",
          en: "Exercise: diagnose by layers",
        },
        prompt: {
          ar: "مستخدم لا يفتح أي موقع، لكن ping للبوابة ينجح وping لعنوان IP عام ينجح، وفتح الموقع باسمه يفشل. حدد الطبقة والمتهم الأرجح وخطوة التحقق.",
          en: "A user opens no sites, but ping to gateway and to a public IP succeed, while opening by name fails. Identify layer, prime suspect, and verification step.",
        },
        requirements: {
          ar: ["استبعد الطبقات السليمة بدليل.", "اقترح أمر تحقق واحدًا."],
          en: [
            "Exclude healthy layers with evidence.",
            "Propose one verification command.",
          ],
        },
        hint: {
          ar: "الأسماء مسؤولية خدمة واحدة مشهورة.",
          en: "Names belong to one famous service.",
        },
        solution: {
          language: "text",
          code: "L1-L3 healthy (pings succeed). Suspect: DNS (application layer, UDP/TCP 53).\nVerify: nslookup example.com  /  check DNS server in ipconfig /all",
          explanation: {
            ar: "نجاح ping بعنوان IP وفشل الاسم بصمة DNS كلاسيكية.",
            en: "IP ping works, name fails: the classic DNS fingerprint.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OSI سبع طبقات وTCP/IP أربع؛ الجهاز والعنوان يحددان الطبقة.",
      "التغليف: بيانات، مقطع، حزمة، إطار، بتات.",
      "MAC يتغير كل قفزة وIP من الطرف إلى الطرف.",
      "TCP موثوق بمصافحة وUDP خفيف سريع.",
      "شخّص من الأسفل إلى الأعلى دائمًا.",
    ],
    takeawaysEn: [
      "OSI seven, TCP/IP four; device and address identify the layer.",
      "Encapsulation: data, segment, packet, frame, bits.",
      "MAC changes per hop; IP is end to end.",
      "TCP reliable with handshake; UDP light and fast.",
      "Always troubleshoot bottom-up.",
    ],
    glossary: [
      {
        term: "Encapsulation",
        definition: {
          ar: "تغليف البيانات بترويسات الطبقات نزولًا.",
          en: "Wrapping data with layer headers going down.",
        },
      },
      {
        term: "PDU",
        definition: {
          ar: "وحدة بيانات الطبقة: مقطع/حزمة/إطار/بتات.",
          en: "Layer data unit: segment/packet/frame/bits.",
        },
      },
      {
        term: "Socket",
        definition: {
          ar: "عنوان IP مع منفذ يحدد طرف اتصال.",
          en: "IP plus port identifying a connection endpoint.",
        },
      },
      {
        term: "Handshake",
        definition: {
          ar: "مصافحة SYN وSYN-ACK وACK لفتح اتصال TCP.",
          en: "SYN, SYN-ACK, ACK opening a TCP connection.",
        },
      },
      {
        term: "Well-known Port",
        definition: {
          ar: "منفذ معروف 0-1023 لخدمة قياسية.",
          en: "Port 0-1023 for a standard service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA encapsulation trace\n! Data -> Segment (TCP dst 443) -> Packet (dst IP server)\n!      -> Frame (dst MAC gateway) -> Bits on wire\nshow interfaces status\nshow mac address-table",
    quiz: [
      {
        questionAr:
          "حاسوب يرسل لخادم في شبكة أخرى. عنوان MAC الوجهة في الإطار الأول؟",
        questionEn:
          "A PC sends to a server on another network. Destination MAC in the first frame?",
        optionsAr: [
          "MAC الخادم",
          "MAC المحوّل دائمًا",
          "MAC البوابة الافتراضية",
          "عنوان بث FF:FF:FF:FF:FF:FF",
        ],
        optionsEn: [
          "Server's MAC",
          "Always the switch's MAC",
          "Default gateway's MAC",
          "Broadcast FF:FF:FF:FF:FF:FF",
        ],
        answer: 2,
        explanationAr:
          "الإطار محلي؛ وجهته التالية هي البوابة التي ستوجّه الحزمة.",
        explanationEn:
          "Frames are local; the next destination is the gateway that will route the packet.",
      },
      {
        questionAr: "أي تطبيق يناسبه UDP أكثر؟",
        questionEn: "Which application best fits UDP?",
        optionsAr: [
          "نقل ملف بنكي",
          "تحديث نظام تشغيل",
          "نسخ احتياطي لقاعدة بيانات",
          "مكالمة صوتية مباشرة",
        ],
        optionsEn: [
          "Bank file transfer",
          "OS update",
          "Database backup",
          "Live voice call",
        ],
        answer: 3,
        explanationAr: "الصوت يفضل استمرارية بلا انتظار إعادة إرسال.",
        explanationEn: "Voice prefers continuity over retransmission waits.",
      },
      {
        questionAr: "ترتيب مصافحة TCP الصحيح:",
        questionEn: "Correct TCP handshake order:",
        optionsAr: [
          "SYN ثم SYN-ACK ثم ACK",
          "ACK ثم SYN ثم SYN-ACK",
          "SYN ثم ACK ثم SYN-ACK",
          "FIN ثم SYN ثم ACK",
        ],
        optionsEn: [
          "SYN, SYN-ACK, ACK",
          "ACK, SYN, SYN-ACK",
          "SYN, ACK, SYN-ACK",
          "FIN, SYN, ACK",
        ],
        answer: 0,
        explanationAr: "العميل SYN، الخادم SYN-ACK، العميل ACK.",
        explanationEn: "Client SYN, server SYN-ACK, client ACK.",
      },
      {
        questionAr: "منفذ HTTPS ومنفذ DNS على الترتيب:",
        questionEn: "HTTPS and DNS ports respectively:",
        optionsAr: ["80 و53", "443 و53", "443 و67", "22 و53"],
        optionsEn: ["80 and 53", "443 and 53", "443 and 67", "22 and 53"],
        answer: 1,
        explanationAr: "HTTPS على 443 وDNS على 53 وDHCP على 67/68.",
        explanationEn: "HTTPS 443, DNS 53, DHCP 67/68.",
      },
    ],
  },
  {
    slug: "cabling-interfaces-physical",
    titleAr:
      "الكابلات (Cabling) والواجهات (Interfaces) والطبقة الفيزيائية: نحاس وألياف وازدواج (Duplex) وسرعة",
    titleEn:
      "Cabling, interfaces, and the physical layer: copper, fiber, duplex, and speed",
    summaryAr:
      "الطبقة الأولى عمليًا: كابلات نحاسية ملتوية وفئاتها وحد 100 متر، ألياف أحادية ومتعددة النمط، موصلات RJ45 وLC، كابل مستقيم ومتقاطع وAuto-MDIX، التفاوض التلقائي للسرعة والازدواج ومشكلة عدم تطابق الازدواج (Duplex Mismatch)، أخطاء الواجهة وقراءتها بأوامر العرض، وPoE لتغذية نقاط الوصول والهواتف.",
    summaryEn:
      "Layer 1 in practice: twisted-pair copper categories and the 100-meter limit, single-mode and multimode fiber, RJ45 and LC connectors, straight-through versus crossover and Auto-MDIX, speed/duplex autonegotiation and duplex mismatch, interface errors read via show commands, and PoE powering access points and phones.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درس OSI والتغليف السابق."],
    prerequisitesEn: ["Previous OSI and encapsulation lesson."],
    objectivesAr: [
      "اختيار فئة الكابل النحاسي المناسبة للسرعة والمسافة.",
      "التمييز بين ألياف أحادية ومتعددة النمط واستعمال كل منها.",
      "شرح التفاوض التلقائي وتشخيص عدم تطابق الازدواج.",
      "قراءة أخطاء الواجهة: CRC وتصادمات متأخرة وإعادة ضبط.",
      "حساب احتياج PoE لنقاط وصول وهواتف على محوّل.",
    ],
    objectivesEn: [
      "Choose copper category by speed and distance.",
      "Distinguish single-mode and multimode fiber uses.",
      "Explain autonegotiation and diagnose duplex mismatch.",
      "Read interface errors: CRC, late collisions, resets.",
      "Budget PoE for access points and phones on a switch.",
    ],
    explanationAr: [
      "الكابل النحاسي الملتوي (Twisted Pair) أزواج ملتوية تلغي التداخل: Cat5e يدعم 1Gbps حتى 100 متر، وCat6 يدعم 10Gbps لمسافات أقصر (نحو 55 مترًا) و1Gbps حتى 100 متر، وCat6a يدعم 10Gbps حتى 100 متر. حد 100 متر (90 ثابت + 10 وصلات) قاعدة ذهبية للشبكات المحلية النحاسية؛ تجاوزها يعني أخطاء وارتباطًا متقطعًا مهما بدا الكابل سليمًا.",
      "الألياف الضوئية (Fiber) تنقل ضوءًا: متعددة النمط (Multimode) لنواة أوسع ومسافات داخل المبنى بمصادر LED أرخص، وأحادية النمط (Single-Mode) لنواة ضيقة ومسافات كيلومترات بين المباني والمدن بليزر. الألياف منيعة ضد التداخل الكهرومغناطيسي وتناسب العمود الفقري والروابط الطويلة، وموصل LC الصغير هو الشائع حديثًا مقابل RJ45 للنحاس.",
      "التفاوض التلقائي (Autonegotiation) يتفق به الطرفان على السرعة والازدواج الكامل (Full Duplex) حيث الإرسال والاستقبال معًا، مقابل نصف الازدواج (Half Duplex) بالتناوب مع كشف تصادم. الخطر الكلاسيكي: طرف مضبوط يدويًا كامل الازدواج وطرف تلقائي يقع في نصف الازدواج لعدم سماعه تفاوضًا، فتظهر تصادمات متأخرة (Late Collisions) وأخطاء CRC وبطء غامض مع رابط يبدو «متصلًا». القاعدة: تلقائي في الطرفين أو يدوي متطابق في الطرفين.",
      "الطاقة عبر الإيثرنت (Power over Ethernet - PoE) تغذي نقاط الوصول والهواتف والكاميرات عبر كابل البيانات نفسه بمعايير 802.3af حتى 15.4W و802.3at حتى 30W و802.3bt حتى 60/90W. للمحوّل ميزانية طاقة كلية؛ امتلاؤها يعني أجهزة لا تعمل رغم سلامة الكابل، وتُفحص بـshow power inline.",
    ],
    explanationEn: [
      "Twisted-pair copper cancels interference by twisting: Cat5e supports 1Gbps to 100m, Cat6 supports 10Gbps to about 55m and 1Gbps to 100m, Cat6a supports 10Gbps to 100m. The 100m limit (90 fixed + 10 patch) is the LAN copper golden rule; exceeding it means errors and flapping links however good the cable looks.",
      "Fiber carries light: multimode has a wider core for in-building distances with cheaper LED sources; single-mode has a narrow core for kilometers between buildings and cities with lasers. Fiber is immune to electromagnetic interference and suits backbones and long links; small LC connectors are the modern norm versus RJ45 for copper.",
      "Autonegotiation agrees speed and full duplex (send and receive together) versus half duplex (alternating with collision detection). The classic trap: one side hard-set full, the auto side falls back to half hearing no negotiation, producing late collisions, CRC errors, and mysterious slowness on a link that looks 'up'. Rule: auto on both sides or identical manual settings on both.",
      "Power over Ethernet feeds access points, phones, and cameras over the data cable: 802.3af to 15.4W, 802.3at to 30W, 802.3bt to 60/90W. A switch has a total power budget; exhausting it leaves devices dead despite good cabling, checked with show power inline.",
    ],
    sections: [
      {
        title: { ar: "اختيار الوسط لكل رابط", en: "Choosing media per link" },
        paragraphs: {
          ar: [
            "داخل المكتب: Cat6a للمنافذ الجدارية استعدادًا لـ10Gbps. بين الطوابق والمباني: ألياف متعددة أو أحادية حسب المسافة. بين المدن والمزوّد: أحادية النمط دائمًا تقريبًا. اسأل دائمًا: كم المسافة؟ كم السرعة اليوم وغدًا؟ هل توجد ضوضاء كهرومغناطيسية (مصانع ومحركات) تفرض أليافًا؟",
            "الكابل المستقيم (Straight-Through) يصل أجهزة مختلفة (حاسوب بمحوّل)، والمتقاطع (Crossover) أجهزة متماثلة تاريخيًا، وAuto-MDIX في الأجهزة الحديثة يكشف ويصحح تلقائيًا فقلّت أهمية التمييز عمليًا وبقي سؤال امتحان.",
          ],
          en: [
            "Inside the office: Cat6a wall ports ready for 10Gbps. Between floors/buildings: multimode or single-mode by distance. Between cities/provider: almost always single-mode. Always ask: how far? What speed today and tomorrow? Any electromagnetic noise (factories, motors) forcing fiber?",
            "Straight-through connects unlike devices (PC to switch), crossover like devices historically, and Auto-MDIX in modern gear detects and corrects automatically—less practical weight now, still an exam question.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Link plan (HQ):\nPC -> wall port -> ASW1      Cat6a copper, <=100m, 1/10Gbps\nASW1 -> DSW1 (same floor)    Cat6a or multimode fiber\nHQ -> Branch (city)          Single-mode fiber via provider\nAP-1 -> ASW2                 Cat6a + PoE 802.3at (30W)",
          expectedOutput:
            "PC إلى ASW1: Cat6a حتى 100م بسرعة 1/10Gbps\nASW1 إلى DSW1: Cat6a أو ألياف متعددة الأنماط\nHQ إلى Branch: ألياف أحادية النمط عبر المزوّد\nAP-1: Cat6a مع PoE 802.3at بقدرة 30W",
          explanation: {
            ar: "خطة أوساط لروابط الشركة حسب المسافة والسرعة.",
            en: "Media plan for company links by distance and speed.",
          },
        },
        table: {
          title: {
            ar: "قرار: نحاس أم ألياف؟",
            en: "Decision: copper or fiber?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منفذ مكتب 40 مترًا",
                "Cat6a نحاس",
                "كافٍ ورخيص ويحمل PoE",
              ],
              cellsEn: [
                "Office port 40m",
                "Cat6a copper",
                "Enough, cheap, carries PoE",
              ],
            },
            {
              cellsAr: [
                "عمود فقري بين مبنيين 800 متر",
                "ألياف أحادية النمط",
                "النحاس حدّه 100 متر",
              ],
              cellsEn: [
                "Backbone between buildings 800m",
                "Single-mode fiber",
                "Copper stops at 100m",
              ],
            },
            {
              cellsAr: [
                "بيئة صناعية صاخبة كهربائيًا",
                "ألياف",
                "مناعة ضد التداخل",
              ],
              cellsEn: [
                "Electrically noisy industrial site",
                "Fiber",
                "Interference immunity",
              ],
            },
            {
              cellsAr: [
                "نقطة وصول بسقف بلا مقبس",
                "نحاس مع PoE",
                "بيانات وطاقة بكابل واحد",
              ],
              cellsEn: [
                "Ceiling AP, no outlet",
                "Copper with PoE",
                "Data and power in one cable",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: وثّق كل رابط", en: "Tip: document every link" },
          body: {
            ar: "ملصق على طرفي الكابل برقم المنفذ والوجهة يختصر ساعات تشخيص لاحقة.",
            en: "A label on both cable ends with port and destination saves hours of later diagnosis.",
          },
        },
      },
      {
        title: { ar: "قراءة صحة الواجهة", en: "Reading interface health" },
        paragraphs: {
          ar: [
            "أمر show interfaces يعرض الحالة والسرعة والازدواج وعدادات الأخطاء: أخطاء إدخال وCRC تعني غالبًا كابلًا أو تداخلًا، تصادمات متأخرة تعني عدم تطابق ازدواج، إعادة ضبط الواجهة (Resets) تعني رابطًا يهتز. صفّر العدادات بـclear counters ثم راقب عودة الأخطاء لتعرف إن كانت حية أم تاريخية.",
            "حالة الواجهة مزدوجة: حالة الخط (Line Status) فيزيائية، وحالة البروتوكول (Protocol Status) منطقية؛ «up/down» تعني رابطًا فيزيائيًا بلا اتصال منطقي سليم (تغليف أو إبقاء حي Keepalive)، و«administratively down» تعني إغلاقًا مقصودًا بـshutdown.",
          ],
          en: [
            "show interfaces shows state, speed, duplex, and error counters: input/CRC errors usually mean cable or interference, late collisions mean duplex mismatch, interface resets mean a flapping link. Clear counters then watch errors return to know if they are live or historical.",
            "Interface state is twofold: line status physical, protocol status logical; 'up/down' means physical link without healthy logical connection (encapsulation or keepalive), 'administratively down' means intentional shutdown.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1# show interfaces gigabitEthernet0/1\nGigabitEthernet0/1 is up, line protocol is up\n  Full-duplex, 1000Mb/s, media type is 10/100/1000BaseTX\n     0 input errors, 0 CRC, 0 late collision\nHQ-ASW1# show power inline\nInterface  Admin  Oper   Power   Device\nGi0/5      auto   on     15.4    AP-1",
          expectedOutput:
            "GigabitEthernet0/1 is up, line protocol is up\nFull-duplex, 1000Mb/s\n0 input errors, 0 CRC, 0 late collision\nGi0/5: PoE on بقدرة 15.4W لجهاز AP-1",
          explanation: {
            ar: "واجهة سليمة كاملة الازدواج وتغذية PoE لنقطة وصول.",
            en: "Healthy full-duplex interface and PoE feeding an AP.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رابط متصل لا يعني رابطًا سليمًا",
            en: "Warning: link up is not link healthy",
          },
          body: {
            ar: "عدم تطابق الازدواج يبقي الرابط «up» مع أداء منهار؛ افحص الازدواج والأخطاء دائمًا.",
            en: "Duplex mismatch keeps a link 'up' with collapsed performance; always check duplex and errors.",
          },
        },
      },
      {
        title: { ar: "ميزانية PoE عمليًا", en: "PoE budget in practice" },
        paragraphs: {
          ar: [
            "محوّل بميزانية 370W يغذي 10 نقاط وصول بـ30W (300W) و20 هاتفًا بـ7W (140W) فيتجاوز الميزانية؛ آخر الأجهزة لن يعمل. احسب قبل التركيب: مجموع الأحمال القصوى لا المتوسطة، واترك هامش نمو، ورتّب أولويات المنافذ الحرجة.",
            "أمر show power inline يعرض المستهلك والمتبقي لكل منفذ؛ اجعله فحصًا قياسيًا عند تركيب أي جهاز مُغذّى بالكابل.",
          ],
          en: [
            "A 370W-budget switch feeding 10 APs at 30W (300W) and 20 phones at 7W (140W) exceeds budget; the last devices stay dead. Calculate before installing: sum maximum loads, leave growth margin, prioritize critical ports.",
            "show power inline shows consumed and remaining per port; make it a standard check when installing any cable-powered device.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Budget check: 10 AP x 30W = 300W; 20 phones x 7W = 140W\nTotal 440W > 370W budget  -> upgrade switch or split loads",
          expectedOutput:
            "10×30W + 20×7W = 440W\n440W > ميزانية 370W ← لا يكفي؛ رقِّ المبدّل أو وزّع الأحمال",
          explanation: {
            ar: "حساب ميزانية قبل التركيب لا بعده.",
            en: "Budget math before installation, not after.",
          },
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: معايير PoE", en: "Note: PoE standards" },
          body: {
            ar: "802.3af حتى 15.4W وat حتى 30W وbt حتى 60/90W؛ طابق المعيار مع حاجة الجهاز.",
            en: "802.3af to 15.4W, at to 30W, bt to 60/90W; match standard to device need.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاوز 100 متر نحاس",
          en: "Mistake: exceeding 100m copper",
        },
        body: {
          ar: "رابط 130 مترًا قد يعمل اليوم وينهار غدًا؛ الألياف أو محوّل وسيط.",
          en: "A 130m link may work today and collapse tomorrow; fiber or an intermediate switch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: يدوي في طرف وتلقائي في آخر",
          en: "Mistake: manual one side, auto other",
        },
        body: {
          ar: "وصفة عدم تطابق الازدواج الكلاسيكية.",
          en: "The classic duplex-mismatch recipe.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نسيان ميزانية PoE",
          en: "Mistake: forgetting the PoE budget",
        },
        body: {
          ar: "أجهزة سليمة وكابلات سليمة ولا طاقة تكفي الجميع.",
          en: "Healthy devices and cables, insufficient power for all.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص بطئًا غامضًا",
          en: "Exercise: diagnose mystery slowness",
        },
        prompt: {
          ar: "منفذ يظهر up بسرعة 100Mbps ونصف ازدواج مع تصادمات متأخرة متزايدة، والطرف الآخر مضبوط يدويًا 100/full. فسّر وأصلح.",
          en: "A port shows up at 100Mbps half-duplex with growing late collisions; the other side is hard-set 100/full. Explain and fix.",
        },
        requirements: {
          ar: ["سمِّ المشكلة بدقة.", "اذكر قاعدة الإصلاح العامة."],
          en: ["Name the problem precisely.", "State the general fix rule."],
        },
        hint: {
          ar: "الطرف التلقائي لم يسمع تفاوضًا فوقع في نصف الازدواج.",
          en: "The auto side heard no negotiation and fell to half-duplex.",
        },
        solution: {
          language: "text",
          code: "Duplex mismatch: auto side fell back to half, hard-set side full.\nFix: autonegotiation on BOTH sides (preferred) or identical manual both.\nVerify: show interfaces -> Full-duplex, late collisions stop growing.",
          explanation: {
            ar: "عدم تطابق ازدواج؛ الإصلاح تطابق الطرفين والتحقق بالعدادات.",
            en: "Duplex mismatch; fix by matching both sides, verify with counters.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختر الأوساط", en: "Exercise: choose media" },
        prompt: {
          ar: "اختر وسطًا لكل رابط مع تعليل: (1) حاسوب لمحوّل 30م، (2) مبنيان بمسافة 600م، (3) كاميرا سقف بلا مقبس 50م، (4) عمود فقري 10Gbps داخل غرفة خوادم 20م.",
          en: "Choose media per link with reasoning: (1) PC to switch 30m, (2) two buildings 600m, (3) ceiling camera no outlet 50m, (4) 10Gbps backbone in server room 20m.",
        },
        requirements: {
          ar: ["اذكر الفئة أو نوع الألياف.", "اذكر حد المسافة الحاكم."],
          en: [
            "Name category or fiber type.",
            "State the governing distance limit.",
          ],
        },
        hint: {
          ar: "100 متر حد النحاس وPoE يحتاج نحاسًا.",
          en: "100m caps copper; PoE needs copper.",
        },
        solution: {
          language: "text",
          code: "1) Cat6a copper (30m < 100m)  2) Single-mode fiber (600m > copper limit)\n3) Cat6a + PoE 802.3at        4) Cat6a (10G to 100m) or multimode fiber",
          explanation: {
            ar: "المسافة والطاقة والسرعة تقرر الوسط.",
            en: "Distance, power, and speed decide media.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النحاس حدّه 100 متر وفئاته للسرعات المتدرجة.",
      "أحادية النمط للمسافات الطويلة ومتعددة داخل المبنى.",
      "تلقائي في الطرفين أو يدوي متطابق؛ لا خلط.",
      "تصادمات متأخرة بصمة عدم تطابق الازدواج.",
      "PoE بميزانية تحسب قبل التركيب.",
    ],
    takeawaysEn: [
      "Copper caps at 100m; categories grade speeds.",
      "Single-mode long distance, multimode in-building.",
      "Auto both sides or identical manual; never mix.",
      "Late collisions fingerprint duplex mismatch.",
      "PoE budget calculated before installation.",
    ],
    glossary: [
      {
        term: "Duplex",
        definition: {
          ar: "ازدواج: كامل متزامن أو نصف بالتناوب.",
          en: "Full simultaneous or half alternating.",
        },
      },
      {
        term: "Autonegotiation",
        definition: {
          ar: "تفاوض تلقائي على السرعة والازدواج.",
          en: "Automatic speed/duplex agreement.",
        },
      },
      {
        term: "Single-Mode Fiber",
        definition: {
          ar: "ألياف أحادية النمط لمسافات كيلومترات.",
          en: "Fiber for kilometer distances.",
        },
      },
      {
        term: "PoE",
        definition: {
          ar: "طاقة عبر كابل الإيثرنت للأجهزة الطرفية.",
          en: "Power over the Ethernet cable to endpoints.",
        },
      },
      {
        term: "Late Collision",
        definition: {
          ar: "تصادم متأخر دليل عدم تطابق ازدواج.",
          en: "Late collision signaling duplex mismatch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA physical layer checks\nshow interfaces status\nshow interfaces gigabitEthernet0/1\nshow power inline\nclear counters",
    quiz: [
      {
        questionAr: "أقصى طول قياسي لرابط نحاسي محلي؟",
        questionEn: "Standard maximum length of a copper LAN link?",
        optionsAr: ["55 مترًا", "300 متر", "1000 متر", "100 متر"],
        optionsEn: ["55m", "300m", "1000m", "100m"],
        answer: 3,
        explanationAr: "90 مترًا ثابتًا + 10 وصلات = 100 متر.",
        explanationEn: "90m fixed + 10m patch = 100m.",
      },
      {
        questionAr: "تصادمات متأخرة متزايدة على رابط up تعني غالبًا:",
        questionEn: "Growing late collisions on an up link usually mean:",
        optionsAr: [
          "عدم تطابق ازدواج (Duplex Mismatch)",
          "كابل طويل قليلًا",
          "نفاد PoE",
          "خطأ VLAN",
        ],
        optionsEn: [
          "Duplex mismatch",
          "Slightly long cable",
          "PoE exhaustion",
          "VLAN error",
        ],
        answer: 0,
        explanationAr: "طرف كامل وطرف نصف الازدواج يتصادمان متأخرًا.",
        explanationEn: "Full versus half duplex sides collide late.",
      },
      {
        questionAr: "رابط بين مبنيين بمسافة 2 كم يختار:",
        questionEn: "A 2km link between buildings chooses:",
        optionsAr: [
          "Cat6a",
          "ألياف أحادية النمط",
          "ألياف متعددة النمط",
          "كابل متقاطع",
        ],
        optionsEn: [
          "Cat6a",
          "Single-mode fiber",
          "Multimode fiber",
          "Crossover cable",
        ],
        answer: 1,
        explanationAr: "الأحادية النمط لمسافات الكيلومترات.",
        explanationEn: "Single-mode is for kilometer distances.",
      },
      {
        questionAr: "نقطة وصول تحتاج 25W؛ المعيار الكافي:",
        questionEn: "An AP needs 25W; sufficient standard:",
        optionsAr: [
          "802.3af حتى 15.4W",
          "لا يوجد",
          "802.3at حتى 30W",
          "PoE سلبي فقط",
        ],
        optionsEn: [
          "802.3af to 15.4W",
          "None exists",
          "802.3at to 30W",
          "Passive PoE only",
        ],
        answer: 2,
        explanationAr: "at يوفر حتى 30W فيغطي 25W.",
        explanationEn: "at provides up to 30W, covering 25W.",
      },
    ],
  },
  {
    slug: "ios-cli-initial-configuration",
    titleAr:
      "واجهة أوامر IOS (IOS CLI) والتهيئة الأولية: أوضاع الأوامر (Modes) والأسماء وكلمات المرور والحفظ",
    titleEn:
      "IOS CLI and initial configuration: modes, hostnames, passwords, and saving",
    summaryAr:
      "يدك على الجهاز أول مرة: الوصول عبر منفذ وحدة التحكم (Console) وSSH لاحقًا، أوضاع المستخدم والمميز والتهيئة العامة وواجهاتها، مساعدة علامة الاستفهام والإكمال التلقائي والاختصارات، تهيئة اسم مضيف وكلمات مرور ولافتة (Banner) وواجهة إدارة، حفظ التهيئة من RAM إلى NVRAM، والتحقق بأوامر العرض الأساسية.",
    summaryEn:
      "Hands on the device first time: console access (SSH later), user, privileged, global and interface configuration modes, question-mark help, tab completion and abbreviations, configuring hostname, passwords, banner, and a management interface, saving from RAM to NVRAM, and verifying with core show commands.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["دروس المكونات والطبقات والكابلات السابقة."],
    prerequisitesEn: ["Previous components, layers, and cabling lessons."],
    objectivesAr: [
      "التنقل بين أوضاع IOS وقراءة موجه الأوامر (Prompt).",
      "استخدام المساعدة والإكمال والاختصار والأنابيب (Pipes) في العرض.",
      "تهيئة اسم وكلمات مرور ولافتة وواجهة إدارة وحفظها.",
      "التمييز بين running-config وstartup-config واستعادتهما.",
      "التحقق بالعرض: version وip interface brief وrunning-config.",
    ],
    objectivesEn: [
      "Navigate IOS modes and read the prompt.",
      "Use help, completion, abbreviation, and output pipes.",
      "Configure hostname, passwords, banner, management interface, and save.",
      "Distinguish running-config and startup-config and restore them.",
      "Verify with show version, ip interface brief, running-config.",
    ],
    explanationAr: [
      "أوضاع IOS سلّم صلاحيات: وضع المستخدم (User EXEC) بموجه > للعرض المحدود، والمميز (Privileged EXEC) بموجه # بعد enable للعرض الكامل وإدارة الجهاز، والتهيئة العامة (Global Configuration) بموجه (config)# بعد configure terminal لتغييرات الجهاز كله، ثم أوضاع فرعية كالواجهة (config-if)# والخط (config-line)#. أمر exit يصعد درجة وend أو Ctrl+Z يقفز للمميز مباشرة.",
      "الواجهة تساعدك: علامة ؟ تعرض الأوامر المتاحة في أي موضع، وTab يكمل الأمر، والاختصار لأقصر صيغة فريدة مقبول (conf t وsh ip int br)، والأسهم تستدعي تاريخ الأوامر، والأنبوب | يصفّي المخرجات (show running-config | include hostname). من يتقن المساعدة لا يحفظ كل صيغة، بل يكتشفها على الجهاز.",
      "التهيئة الأولية لأي جهاز: اسم مضيف ذو معنى (hostname HQ-R1)، كلمة مرور مميزة مشفرة (enable secret)، حماية منفذ وحدة التحكم والخطوط الافتراضية بكلمات مرور وتسجيل دخول، لافتة تحذير قانونية (banner motd)، وتشفير كلمات المرور الظاهرة (service password-encryption) وهو تشفير ضعيف قابل للعكس لكنه أفضل من النص الصريح. كلمة secret تُجزّأ بقوة ولا تُعكس، فهي الخيار دائمًا على enable password القديمة.",
      "التهيئة الجارية (Running-Config) في RAM وتضيع بإعادة التشغيل، وتهيئة البدء (Startup-Config) في NVRAM تُحمّل عند الإقلاع. أمر copy running-config startup-config (أو write memory) يحفظ عملك؛ نسيانه أشهر سبب «اختفت تهيئتي بعد انقطاع الكهرباء». قبل تغيير خطير انسخ نسخة احتياطية خارجية، وبعده تحقق ثم احفظ.",
    ],
    explanationEn: [
      "IOS modes are a privilege ladder: user EXEC (>) for limited viewing, privileged EXEC (#) after enable for full viewing and device management, global configuration ((config)#) after configure terminal for device-wide changes, then submodes like interface (config-if)# and line (config-line)#. exit climbs one level; end or Ctrl+Z jumps straight to privileged.",
      "The CLI helps you: ? lists available commands anywhere, Tab completes, unique abbreviations work (conf t, sh ip int br), arrows recall history, and the pipe filters output (show running-config | include hostname). Mastering help means discovering syntax on-device instead of memorizing everything.",
      "Initial device setup: meaningful hostname (hostname HQ-R1), hashed privileged password (enable secret), console and VTY lines protected with passwords and login, a legal warning banner (banner motd), and service password-encryption for visible passwords—weak reversible encryption, still better than plaintext. secret is strongly hashed and irreversible, always preferred over legacy enable password.",
      "Running-config lives in RAM and vanishes on reload; startup-config in NVRAM loads at boot. copy running-config startup-config (or write memory) saves your work; forgetting it is the classic 'my config vanished after power loss'. Before risky changes take an external backup; after, verify then save.",
    ],
    sections: [
      {
        title: {
          ar: "تهيئة HQ-R1 الأولية كاملة",
          en: "Full initial HQ-R1 configuration",
        },
        paragraphs: {
          ar: [
            "نطبق على موجّه الشركة الحدودي: اسم، سر مميز، حماية خطوط، لافتة، عنوان واجهة داخلية وبوابة للشبكة المحلية، تفعيل الواجهة بـno shutdown (واجهات الموجّه مغلقة افتراضيًا عكس المحوّل)، ثم حفظ وتحقق.",
            "لاحظ أن كلمات المرور في هذا المثال تعليمية؛ في الإنتاج كلمات طويلة فريدة من مدير كلمات مرور، ولا تُشارك ولا تُكتب في وثائق عامة.",
          ],
          en: [
            "We apply to the company edge router: hostname, enable secret, line protection, banner, inside interface address as LAN gateway, no shutdown (router interfaces are off by default, unlike switches), then save and verify.",
            "Passwords here are teaching examples; in production use long unique ones from a password manager, never shared or written in public docs.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Router> enable\nRouter# configure terminal\nRouter(config)# hostname HQ-R1\nHQ-R1(config)# enable secret Sanad#2026-Lab\nHQ-R1(config)# service password-encryption\nHQ-R1(config)# banner motd # Authorized access only #\nHQ-R1(config)# line console 0\nHQ-R1(config-line)# password Console#Lab1\nHQ-R1(config-line)# login\nHQ-R1(config-line)# exit\nHQ-R1(config)# interface gigabitEthernet0/0\nHQ-R1(config-if)# description LAN gateway - Sales/Eng\nHQ-R1(config-if)# ip address 192.168.10.1 255.255.255.0\nHQ-R1(config-if)# no shutdown\nHQ-R1(config-if)# end\nHQ-R1# copy running-config startup-config",
          expectedOutput:
            "يتغير الموجّه فورًا إلى HQ-R1#\nوعند الدخول تظهر لافتة: Authorized access only\ncopy running-config startup-config ← [OK]",
          explanation: {
            ar: "تهيئة أولية كاملة لموجّه: اسم وحماية ولافتة وواجهة وحفظ.",
            en: "Complete router initial config: name, protection, banner, interface, save.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي وضع لأي مهمة؟",
            en: "Decision: which mode for which task?",
          },
          headers: {
            ar: ["المهمة", "الوضع", "الأمر المفتاح"],
            en: ["Task", "Mode", "Key command"],
          },
          rows: [
            {
              cellsAr: [
                "عرض حالة الواجهات",
                "المميز #",
                "show ip interface brief",
              ],
              cellsEn: [
                "View interface state",
                "Privileged #",
                "show ip interface brief",
              ],
            },
            {
              cellsAr: ["تغيير اسم الجهاز", "التهيئة العامة", "hostname"],
              cellsEn: ["Rename device", "Global config", "hostname"],
            },
            {
              cellsAr: ["عنوان IP لواجهة", "وضع الواجهة", "ip address"],
              cellsEn: ["Interface IP address", "Interface mode", "ip address"],
            },
            {
              cellsAr: [
                "حفظ التهيئة",
                "المميز #",
                "copy running-config startup-config",
              ],
              cellsEn: [
                "Save configuration",
                "Privileged #",
                "copy running-config startup-config",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وصّف كل واجهة",
            en: "Tip: describe every interface",
          },
          body: {
            ar: "description على كل واجهة بوجهتها ورقم الدائرة توثيق يعيش داخل الجهاز نفسه.",
            en: "A description on every interface with destination and circuit ID is documentation living inside the device.",
          },
        },
      },
      {
        title: {
          ar: "التحقق بأوامر العرض",
          en: "Verifying with show commands",
        },
        paragraphs: {
          ar: [
            "show version يعرض إصدار IOS والعتاد ووقت التشغيل وسجل الإقلاع. show ip interface brief جدول الواجهات وعناوينها وحالتها في شاشة واحدة وهو أول أمر بعد أي تهيئة. show running-config يعرض التهيئة الجارية كاملة، وبأنبوب include أو section تصل للجزء المطلوب فورًا.",
            "عادة المحترف: قبل التغيير اعرض، غيّر، اعرض وقارن، اختبر بخدمة حقيقية (ping)، ثم احفظ. التغيير الأعمى بلا تحقق مصدر أغلب الأعطال الذاتية.",
          ],
          en: [
            "show version shows IOS release, hardware, uptime, and boot register. show ip interface brief tables interfaces, addresses, and state on one screen—the first command after any configuration. show running-config prints the full running config; pipe include or section to reach the needed part instantly.",
            "Professional habit: show before, change, show and compare, test with a real service (ping), then save. Blind changes without verification cause most self-inflicted outages.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip interface brief\nInterface   IP-Address    OK? Method Status  Protocol\nGi0/0       192.168.10.1  YES manual up      up\nGi0/1       unassigned    YES unset  administratively down down\nHQ-R1# show running-config | include hostname\nhostname HQ-R1",
          expectedOutput:
            "Gi0/0  192.168.10.1  up  up\nGi0/1  unassigned    administratively down  down\nhostname HQ-R1",
          explanation: {
            ar: "جدول واجهات وتصفية بأنبوب.",
            en: "Interface table and pipe filtering.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: واجهات الموجّه مغلقة افتراضيًا",
            en: "Note: router interfaces start shut down",
          },
          body: {
            ar: "بلا no shutdown تبقى الواجهة administratively down مهما صح العنوان.",
            en: "Without no shutdown the interface stays administratively down however correct the address.",
          },
        },
      },
      {
        title: { ar: "النسخ الاحتياطي والاستعادة", en: "Backup and restore" },
        paragraphs: {
          ar: [
            "انسخ التهيئة لخادم TFTP أو FTP أو الصق مخرجات show running-config في ملف مؤرخ. الاستعادة عكس الاتجاه مع حذر: تهيئة من جهاز آخر قد تحمل واجهات وأسماء لا تناسب، فراجع قبل اللصق، وجرّب في مختبر أولًا.",
            "أمر reload يعيد التشغيل ويسأل عن حفظ التغييرات؛ الإجابة الخاطئة هنا درس لا ينسى. في الإنتاج لا إعادة تشغيل بلا نافذة صيانة وإشعار.",
          ],
          en: [
            "Copy config to a TFTP/FTP server or paste show running-config output into a dated file. Restore reverses direction with care: another device's config may carry unsuitable interfaces and names, so review before pasting and test in a lab first.",
            "reload reboots and asks about saving changes; the wrong answer here is an unforgettable lesson. In production, no reload without a maintenance window and notice.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# copy running-config tftp:\nAddress or name of remote host []? 192.168.10.20\nDestination filename [hq-r1-confg]? HQ-R1-2026-12-28.cfg\nHQ-R1# show startup-config | include hostname",
          expectedOutput:
            "يُنسخ الإعداد إلى 192.168.10.20 باسم HQ-R1-2026-12-28.cfg\nshow startup-config | include hostname ← hostname HQ-R1",
          explanation: {
            ar: "نسخة احتياطية مؤرخة على خادم TFTP داخلي.",
            en: "Dated backup on an internal TFTP server.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحفظ تهيئة مكسورة",
            en: "Warning: do not save a broken config",
          },
          body: {
            ar: "إن قطعت تغييرًا وصولك، إعادة التشغيل بلا حفظ تنقذك؛ الحفظ المتعجل يثبّت الكسر.",
            en: "If a change cuts your access, reload without saving rescues you; hasty saving cements the break.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: نسيان الحفظ", en: "Mistake: forgetting to save" },
        body: {
          ar: "تهيئة في RAM فقط تختفي عند أول انقطاع.",
          en: "RAM-only config vanishes at first power loss.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: enable password بدل secret",
          en: "Mistake: enable password instead of secret",
        },
        body: {
          ar: "الأولى ضعيفة قابلة للعكس والثانية مجزأة بقوة.",
          en: "The former is weak/reversible; the latter strongly hashed.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: عنوان صحيح وواجهة مغلقة",
          en: "Mistake: correct address, shut interface",
        },
        body: {
          ar: "no shutdown خطوة لا تُنسى في الموجّهات.",
          en: "no shutdown is the unforgettable router step.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيئ محوّل وصول",
          en: "Exercise: configure an access switch",
        },
        prompt: {
          ar: "هيئ HQ-ASW1: اسم، سر مميز، حماية وحدة تحكم، لافتة، وواجهة إدارة SVI على VLAN1 بعنوان 192.168.10.2/24 وبوابة 192.168.10.1، ثم احفظ وتحقق.",
          en: "Configure HQ-ASW1: hostname, enable secret, console protection, banner, and a VLAN1 SVI at 192.168.10.2/24 with gateway 192.168.10.1, then save and verify.",
        },
        requirements: {
          ar: ["بوابة افتراضية للمحوّل نفسه.", "أمر تحقق واحد على الأقل."],
          en: [
            "Default gateway for the switch itself.",
            "At least one verification command.",
          ],
        },
        hint: {
          ar: "المحوّل يحتاج ip default-gateway للإدارة عن بُعد.",
          en: "A switch needs ip default-gateway for remote management.",
        },
        solution: {
          language: "text",
          code: "Switch> enable\nSwitch# configure terminal\nSwitch(config)# hostname HQ-ASW1\nHQ-ASW1(config)# enable secret Sanad#2026-Lab\nHQ-ASW1(config)# interface vlan1\nHQ-ASW1(config-if)# ip address 192.168.10.2 255.255.255.0\nHQ-ASW1(config-if)# no shutdown\nHQ-ASW1(config-if)# exit\nHQ-ASW1(config)# ip default-gateway 192.168.10.1\nHQ-ASW1(config)# end\nHQ-ASW1# copy running-config startup-config\nHQ-ASW1# show ip interface brief",
          explanation: {
            ar: "إدارة المحوّل عبر SVI وبوابة افتراضية.",
            en: "Switch management via SVI and default gateway.",
          },
        },
      },
      {
        title: { ar: "تمرين: اقرأ الموجهات", en: "Exercise: read the prompts" },
        prompt: {
          ar: "حدد وضع كل موجه وما يسمح به: HQ-R1> وHQ-R1# وHQ-R1(config)# وHQ-R1(config-if)# وHQ-R1(config-line)#، وكيف تصعد من الأخير للمميز بأمر واحد.",
          en: "Identify each prompt's mode and permissions: HQ-R1>, HQ-R1#, HQ-R1(config)#, HQ-R1(config-if)#, HQ-R1(config-line)#, and how to jump from the last to privileged in one command.",
        },
        requirements: {
          ar: ["اذكر أمر الدخول لكل وضع.", "اذكر أمر القفز للمميز."],
          en: [
            "Give the entry command per mode.",
            "Give the jump-to-privileged command.",
          ],
        },
        hint: {
          ar: "end وCtrl+Z صديقاك.",
          en: "end and Ctrl+Z are your friends.",
        },
        solution: {
          language: "text",
          code: "> user EXEC (enable) | # privileged (configure terminal)\n(config)# global | (config-if)# interface | (config-line)# line\nJump to privileged: end  (or Ctrl+Z)",
          explanation: {
            ar: "الموجه يخبرك أين أنت وماذا تستطيع.",
            en: "The prompt tells where you are and what you can do.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الموجه يعلن الوضع والصلاحية دائمًا.",
      "؟ وTab والاختصار والأنبوب أدوات اكتشاف لا حفظ.",
      "secret لا password، وحفظ بعد تحقق.",
      "running في RAM وstartup في NVRAM.",
      "وصّف الواجهات وانسخ احتياطيًا مؤرخًا.",
    ],
    takeawaysEn: [
      "The prompt always announces mode and privilege.",
      "?, Tab, abbreviation, and pipes are discovery tools.",
      "secret not password; save after verifying.",
      "Running in RAM, startup in NVRAM.",
      "Describe interfaces; keep dated backups.",
    ],
    glossary: [
      {
        term: "Privileged EXEC",
        definition: {
          ar: "وضع مميز بموجه # للعرض الكامل والإدارة.",
          en: "Privileged mode (#) for full viewing and management.",
        },
      },
      {
        term: "Running-Config",
        definition: {
          ar: "تهيئة جارية في RAM تضيع بلا حفظ.",
          en: "Live config in RAM, lost unsaved.",
        },
      },
      {
        term: "Startup-Config",
        definition: {
          ar: "تهيئة بدء في NVRAM تُحمّل عند الإقلاع.",
          en: "Boot config in NVRAM loaded at startup.",
        },
      },
      {
        term: "Banner MOTD",
        definition: {
          ar: "لافتة تحذير تظهر عند تسجيل الدخول.",
          en: "Warning banner shown at login.",
        },
      },
      {
        term: "SVI",
        definition: {
          ar: "واجهة افتراضية محوّلة لإدارة المحوّل وتوجيه VLAN.",
          en: "Switched virtual interface for management and VLAN routing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA IOS initial configuration\n! enable -> configure terminal -> hostname HQ-R1\n! enable secret ****  banner motd # Authorized only #\nshow ip interface brief\ncopy running-config startup-config",
    quiz: [
      {
        questionAr: "موجه HQ-R1(config-if)# يعني أنك في:",
        questionEn: "Prompt HQ-R1(config-if)# means you are in:",
        optionsAr: [
          "وضع الواجهة الفرعي",
          "وضع المستخدم",
          "وضع الخط",
          "الوضع المميز",
        ],
        optionsEn: [
          "Interface submode",
          "User mode",
          "Line mode",
          "Privileged mode",
        ],
        answer: 0,
        explanationAr: "config-if وضع تهيئة واجهة بعينها.",
        explanationEn: "config-if configures a specific interface.",
      },
      {
        questionAr: "بعد انقطاع كهرباء اختفت تهيئة الأمس. السبب الأرجح؟",
        questionEn:
          "After a power cut yesterday's config vanished. Likeliest cause?",
        optionsAr: [
          "عطل NVRAM دائمًا",
          "لم تُحفظ من running إلى startup",
          "كلمة المرور منتهية",
          "اللافتة حذفتها",
        ],
        optionsEn: [
          "Always NVRAM failure",
          "Never saved running to startup",
          "Password expired",
          "Banner deleted it",
        ],
        answer: 1,
        explanationAr: "RAM تفقد محتواها بلا حفظ في NVRAM.",
        explanationEn: "RAM loses content without saving to NVRAM.",
      },
      {
        questionAr: "الاختيار الصحيح لكلمة المرور المميزة:",
        questionEn: "Correct choice for the privileged password:",
        optionsAr: [
          "enable password",
          "لا كلمة مرور",
          "enable secret",
          "كلمة وحدة التحكم نفسها",
        ],
        optionsEn: [
          "enable password",
          "No password",
          "enable secret",
          "Same as console password",
        ],
        answer: 2,
        explanationAr: "secret مجزأة بقوة ولا تُعكس.",
        explanationEn: "secret is strongly hashed, irreversible.",
      },
      {
        questionAr:
          "واجهة موجّه بعنوان صحيح وحالة administratively down. الإصلاح؟",
        questionEn:
          "Router interface with correct address, administratively down. Fix?",
        optionsAr: [
          "إعادة كتابة العنوان",
          "تغيير الكابل",
          "حذف اللافتة",
          "no shutdown",
        ],
        optionsEn: [
          "Rewrite the address",
          "Change the cable",
          "Delete the banner",
          "no shutdown",
        ],
        answer: 3,
        explanationAr: "واجهات الموجّه مغلقة افتراضيًا حتى تُفتح.",
        explanationEn: "Router interfaces are shut until opened.",
      },
    ],
  },
];
