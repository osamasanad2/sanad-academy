import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit6Part1Lessons: CourseLesson[] = [
  {
    slug: "automation-sdn-controllers",
    titleAr:
      "الأتمتة والشبكات المعرفة برمجيًا (Automation & SDN): وحدات تحكم وطائرات تحكم وبيانات",
    titleEn: "Automation and SDN: controllers, control and data planes",
    summaryAr:
      "من تهيئة جهاز جهاز إلى شبكة تدار مركزيًا: أثر أتمتة على تشغيل، طائرة تحكم وبيانات وإدارة، SDN ووحدة تحكم وواجهات شمالية وجنوبية، DNA Center وSD-WAN وACI تعرفًا، ومتى أتمتة تنفع ومتى تعقّد.",
    summaryEn:
      "From device-by-device config to centrally managed network: automation operational impact, control/data/management planes, SDN controller northbound/southbound interfaces, DNA Center/SD-WAN/ACI recognition, when automation helps versus complicates.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc8040",
    prerequisitesAr: ["وحدات سابقة كاملة خصوصًا إدارة ومراقبة."],
    prerequisitesEn: ["Full previous units especially management/monitoring."],
    objectivesAr: [
      "التمييز طائرات تحكم وبيانات وإدارة.",
      "شرح SDN وحدة تحكم واجهات شمالية وجنوبية.",
      "تقييم أثر أتمتة سرعة واتساق ومخاطرة.",
      "التعرف DNA Center وSD-WAN وACI أدوارًا.",
      "اختيار أتمتة مناسبة حجمًا ونضجًا.",
    ],
    objectivesEn: [
      "Distinguish control/data/management planes.",
      "Explain SDN controller northbound/southbound interfaces.",
      "Evaluate automation speed/consistency/risk.",
      "Recognize DNA Center/SD-WAN/ACI roles.",
      "Choose automation fitting size/maturity.",
    ],
    explanationAr: [
      "طائرات شبكة: بيانات Data Plane تمرر حزمًا فعليًا بسرعة عتاد، وتحكم Control Plane يقرر مسارات وسياسات ببروتوكولات OSPF/STP، وإدارة Management Plane تهيئة ومراقبة SSH/SNMP. خلطها يربك تشخيصًا: رابط يمرر وOSPF ميت تحكم، وجهاز يمرر وإدارة مقطوعة إدارة.",
      "SDN يفصل تحكمًا مركزيًا وحدة تحكم Controller ترى شبكة كاملة وتبرمج أجهزة واجهات جنوبية Southbound بروتوكولات/واجهات، وتطبيقات وسياسات تطلبها واجهات شمالية Northbound APIs. نية Intent تعلن نتيجة مطلوبة ونظام يترجم تهيئات أجهزة ويتحقق.",
      "أتمتة تنفع اتساقًا وسرعة وتكرارًا بلا خطأ نسخ ووثائق حية وتراجعًا، وتخاطر خطأ قالب ينتشر شبكة كاملة بسرعة. قالب مختبر ومراجعة ونشر مرحلي وتراجع جاهز شروط أتمتة آمنة لا رفاهية.",
      "منصات تعرف: DNA Center إدارة حرم مؤسسي سلكي/لاسلكي وسياسات، SD-WAN ربط فروع سياسات وتطبيقات ومسارات ذكية، ACI مركز بيانات سياسات وتطبيقات. امتحان يعرف أدوارًا لا يهيئ منصات بعمق.",
    ],
    explanationEn: [
      "Network planes: data plane forwards packets hardware speed; control plane decides routes/policies OSPF/STP; management plane config/monitoring SSH/SNMP. Mixing confuses diagnosis: forwarding link dead OSPF control; forwarding device cut management management.",
      "SDN separates centralized controller seeing whole network programming devices southbound protocols/interfaces; applications/policies request northbound APIs. Intent declares desired outcome system translates device configs verifies.",
      "Automation benefits consistency/speed/repetition no copy error/living docs/rollback; risks template error spreading whole network fast. Tested template/review/staged rollout/ready rollback safe-automation conditions not luxury.",
      "Platform recognition: DNA Center enterprise campus wired/wireless policy management; SD-WAN branch application/path policy; ACI data-center application policy. Exam recognizes roles not deep platform configuration.",
    ],
    sections: [
      {
        title: {
          ar: "من يدوي إلى مؤتمت شركة",
          en: "Company manual to automated",
        },
        paragraphs: {
          ar: [
            "تهيئة VLAN جديدة يدويًا عشرة محوّلات ساعة وأخطاء محتملة؛ قالب مؤتمت مختبر دقائق واتساق وسجل تغيير. أتمتة تبدأ مهام متكررة موثقة مستقرة لا فوضى غير مفهومة تسرّعها.",
            "مصدر حقيقة واحد بيانات شبكة وقوالب Git ومراجعة طلب سحب ونشر مرحلي جهازًا ثم مجموعة ثم كلًا وتراجع نسخة سابقة. هندسة برمجيات تصل شبكات.",
          ],
          en: [
            "New VLAN manual ten switches hour/possible errors; tested automation template minutes/consistency/change log. Automation starts documented stable repetitive tasks not misunderstood chaos accelerated.",
            "Single source truth network data/templates Git/pull-request review/staged rollout device-group-all/previous rollback. Software engineering reaches networks.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Manual: SSH x10 switches, copy/paste, hope consistency\nAutomated: intent/data -> template -> test lab -> staged push -> verify -> log\nPlanes: Data forwards | Control decides | Management configures/monitors",
          expectedOutput:
            "يدوي: SSH لعشرة مبدّلات ولصق وأمل بالاتساق\nمؤتمت: نية/بيانات ← قالب ← مختبر ← دفع مرحلي ← تحقق ← سجل",
          explanation: {
            ar: "يدوي مقابل مؤتمت وطائرات شبكة ثلاث.",
            en: "Manual vs automated three network planes.",
          },
        },
        table: {
          title: {
            ar: "قرار: أتمت أم يدوي؟",
            en: "Decision: automate or manual?",
          },
          headers: {
            ar: ["مهمة", "اختيار", "لماذا"],
            en: ["Task", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "VLAN عشرين محوّلًا متكررًا",
                "أتمتة قالب",
                "اتساق وسرعة وسجل",
              ],
              cellsEn: [
                "VLAN twenty switches repeated",
                "Template automation",
                "Consistency speed log",
              ],
            },
            {
              cellsAr: ["تشخيص عطل غامض أول مرة", "يدوي تحقيق", "فهم قبل قالب"],
              cellsEn: [
                "First mysterious fault diagnosis",
                "Manual investigation",
                "Understand before template",
              ],
            },
            {
              cellsAr: [
                "نسخ احتياطي أسبوعي",
                "أتمتة مجدولة",
                "تكرار موثق مختبر",
              ],
              cellsEn: [
                "Weekly backup",
                "Scheduled automation",
                "Documented tested repetition",
              ],
            },
            {
              cellsAr: [
                "تغيير قلب خطير وحيد",
                "مرحلي مراجعة وتراجع",
                "مخاطرة انتشار قالب",
              ],
              cellsEn: [
                "Single risky core change",
                "Staged review rollback",
                "Template spread risk",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أتمت مستقرًا موثقًا أولًا",
            en: "Tip: automate stable documented first",
          },
          body: {
            ar: "فوضى مؤتمتة فوضى أسرع فقط.",
            en: "Automated chaos merely faster chaos.",
          },
        },
      },
      {
        title: {
          ar: "وحدة تحكم واجهات شمالية جنوبية",
          en: "Controller northbound/southbound",
        },
        paragraphs: {
          ar: [
            "تطبيق أعمال يطلب سياسة وصول قسم لخادم واجهة شمالية API، وحدة تحكم تترجم ACL/VLAN/QoS أجهزة واجهات جنوبية وتتحقق حالة. مهندس يصمم نية وسياسة ويراقب استثناءات بدل أوامر كل جهاز.",
            "سقوط وحدة تحكم لا يوقف تمرير بيانات قائمًا غالبًا لكن يجمّد تغييرات وسياسات جديدة؛ تكرار وحدة تحكم ونسخ وتصميم فشل جزء سياسة.",
          ],
          en: [
            "Business app requests department-server access policy northbound API; controller translates ACL/VLAN/QoS devices southbound verifies state. Engineer designs intent/policy monitors exceptions vs every-device commands.",
            "Controller loss usually never stops existing data forwarding but freezes changes/new policy; controller redundancy/backup/failure design policy part.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Apps/Policy --Northbound API--> Controller --Southbound--> Switches/Routers/APs\nIntent: Sales -> AppServer:443 only | Controller renders ACL/VLAN/QoS + verifies",
          expectedOutput:
            "نية «Sales ← AppServer:443 فقط» تدخل شمالًا عبر API\nووحدة التحكم تترجمها جنوبًا ACL/VLAN/QoS وتتحقق من الحالة",
          explanation: {
            ar: "نية شمالية ترجمة جنوبية تحقق حالة.",
            en: "Northbound intent southbound rendering state verification.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: SDN لا يلغي أساسيات",
            en: "Note: SDN never abolishes fundamentals",
          },
          body: {
            ar: "VLAN وتوجيه وACL تحت وحدة تحكم تعمل وتفهم وتشخص.",
            en: "VLAN/routing/ACL under controller work/understood/diagnosed.",
          },
        },
      },
      {
        title: { ar: "مخاطرة أتمتة وضبطها", en: "Automation risk/control" },
        paragraphs: {
          ar: [
            "قالب خاطئ VLAN إدارة قد يعزل كل أجهزة دفعة؛ نشر مرحلي ومختبر ومراجعة نظير وتراجع تلقائي وحدود صلاحيات حساب أتمتة تقلل انفجارًا. حساب أتمتة امتياز واسع هدف مهاجم عالي قيمة يحمى MFA وأسرارًا ومراقبة.",
            "قياس أتمتة: زمن تغيير وأخطاء وتراجعات وامتثال تهيئة، لا عدد سكربتات. قيمة تشغيل لا استعراض أدوات.",
          ],
          en: [
            "Wrong management-VLAN template can isolate all devices at once; staged rollout/lab/peer review/auto rollback/automation-account permission limits reduce blast. Broad automation account high-value attacker target protected MFA/secrets/monitoring.",
            "Measure automation change time/errors/rollbacks/config compliance not script count. Operational value not tool showmanship.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Safe automation: lab test -> peer review -> 1 device -> group -> all\n                verify each stage, rollback ready, audit log",
          expectedOutput:
            "مختبر ← مراجعة زميل ← جهاز واحد ← مجموعة ← الكل\nتحقق عند كل مرحلة وتراجع جاهز وسجل تدقيق",
          explanation: {
            ar: "نشر مرحلي تحقق وتراجع وسجل تدقيق.",
            en: "Staged rollout verification rollback audit log.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حساب أتمتة مفتاح مملكة",
            en: "Warning: automation account kingdom key",
          },
          body: {
            ar: "امتياز واسع بلا حماية ومراقبة خطر مركزي جديد.",
            en: "Broad privilege unprotected/unmonitored new central risk.",
          },
        },
      },
      {
        title: {
          ar: "طائرات تحكم وبيانات بمثال قرار توجيه واحد",
          en: "Control and data planes through one routing decision",
        },
        paragraphs: {
          ar: [
            "كل موجه يعمل بطائرتين: طائرة تحكم تقرر — بروتوكولات توجيه تبني جدولًا — وطائرة بيانات تنفذ بسرعة بتمرير كل حزمة بحسب الجدول. SDN يركّز قرار التحكم في وحدة تحكم ترى الشبكة كلها وتبرمج الأجهزة بواجهات جنوبية، وتطبيقات فوقها بواجهات شمالية تطلب سياسة بلغة عمل: «اعزل الضيوف» بدل أوامر لكل جهاز. في الكود قرار توجيه مبسّط: جدول يختار منفذًا بحسب وجهة، وهو طائرة بيانات تنفذ قرارًا اتخذته طائرة تحكم.",
            "ومخاطرة الأتمتة أنها تنفذ الخطأ بسرعة الشبكة كلها: قالب خاطئ يدفع لمئة جهاز في دقيقة. ضبطها بمراحل: مختبر، ثم جهاز واحد، ثم مجموعة صغيرة، ثم تعميم، مع تراجع آلي عند فشل فحص صحة، وسجل تغيير بمالك وسبب. وأتمتة بلا مصدر حقيقة واحد — بيانات شبكة موثقة — تؤتمت الفوضى. ابدأ بمهام قراءة آمنة كجرد وفحص امتثال، ثم تغييرات صغيرة قابلة للتراجع، فتثبت الثقة قبل دفعات كبيرة.",
          ],
          en: [
            "Every router works in two planes: a control plane deciding — routing protocols building a table — and a data plane executing fast, forwarding each packet by the table. SDN centralizes control decision in a controller seeing the whole network, programming devices via southbound interfaces, with applications above via northbound interfaces requesting policy in business language: 'isolate guests' instead of commands per device. The code's miniature routing decision: a table choosing a port by destination, a data plane executing a control-plane decision.",
            "Automation's risk is executing error at whole-network speed: a wrong template pushes to a hundred devices in a minute. Control it in stages: lab, then one device, then a small group, then general rollout, with automatic rollback on health-check failure and a change log with owner and reason. Automation without a single source of truth — documented network data — automates chaos. Start with safe read tasks like inventory and compliance checks, then small reversible changes, proving trust before large pushes.",
          ],
        },
        code: {
          language: "python",
          snippet: "table = {\"10.1.5.0/24\": \"Gi0/1\", \"10.2.0.0/16\": \"Gi0/2\", \"0.0.0.0/0\": \"Gi0/0\"}\nimport ipaddress\ndef forward(dst):\n    best, port = -1, None\n    for net, p in table.items():\n        n = ipaddress.ip_network(net)\n        if ipaddress.ip_address(dst) in n and n.prefixlen > best:\n            best, port = n.prefixlen, p\n    return port\nfor dst in [\"10.1.5.7\", \"10.2.9.9\", \"8.8.8.8\"]:\n    print(dst, \"->\", forward(dst))",
          explanation: {
            ar: "أطول بادئة مطابقة تختار منفذ الخروج لكل وجهة، وهو تنفيذ طائرة البيانات لقرار جدول بنته طائرة التحكم.",
            en: "Longest-prefix match chooses the exit port per destination, the data plane executing a table decision the control plane built.",
          },
          expectedOutput: "10.1.5.7 -> Gi0/1\n10.2.9.9 -> Gi0/2\n8.8.8.8 -> Gi0/0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أتمتة فوضى غير موثقة",
          en: "Mistake: automating undocumented chaos",
        },
        body: {
          ar: "خطأ ينتشر أسرع وباتساق مخيف.",
          en: "Error spreads faster frightening consistency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر قالب كل شبكة دفعة",
          en: "Mistake: template whole network at once",
        },
        body: {
          ar: "انفجار بلا مرحلة وتراجع.",
          en: "Blast no staging/rollback.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ظن SDN يلغي CLI وأساسيات",
          en: "Mistake: SDN abolishes CLI/fundamentals",
        },
        body: {
          ar: "تحتها شبكة حقيقية تشخص بأساسيات.",
          en: "Real network beneath diagnosed fundamentals.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: اختر أتمتة", en: "Exercise: choose automation" },
        prompt: {
          ar: "مهام: نسخ أسبوعي، VLAN عشرين محوّلًا، عطل غامض أول، تغيير قلب وحيد خطير. اختيار يدوي/أتمتة/مرحلي تعليل وضبط مخاطرة.",
          en: "Tasks weekly backup, VLAN twenty switches, first mysterious fault, single risky core change. Manual/automate/staged choice reasoning/risk control.",
        },
        requirements: {
          ar: ["قالب مختبر مرحلي مذكور.", "فهم قبل أتمتة عطل."],
          en: [
            "Tested staged template stated.",
            "Understand before fault automation.",
          ],
        },
        hint: {
          ar: "متكرر مستقر أتمت وغامض حقق يدويًا.",
          en: "Repetitive stable automate mysterious investigate manual.",
        },
        solution: {
          language: "text",
          code: "Backup scheduled automation tested restore\nVLAN template lab->stage->verify log\nMystery fault manual diagnosis document then template\nCore change peer review staged rollback window",
          explanation: {
            ar: "اختيار بمخاطرة وتكرار واستقرار.",
            en: "Choice by risk/repetition/stability.",
          },
        },
      },
      {
        title: { ar: "تمرين: طائرات شبكة", en: "Exercise: network planes" },
        prompt: {
          ar: "صنّف طائرة: OSPF يحسب مسارًا، محوّل يمرر إطارًا، SSH يهيئ VLAN، SNMP ينبه CPU. أثر سقوط كل طائرة.",
          en: "Classify plane OSPF computes route, switch forwards frame, SSH configures VLAN, SNMP alerts CPU. Effect each plane falling.",
        },
        requirements: {
          ar: ["تحكم وبيانات وإدارة مميزة.", "أثر سقوط عملي."],
          en: [
            "Control/data/management distinguished.",
            "Practical fall effect.",
          ],
        },
        hint: {
          ar: "قرار تحكم تمرير بيانات تهيئة/مراقبة إدارة.",
          en: "Decision control forwarding data config/monitor management.",
        },
        solution: {
          language: "text",
          code: "OSPF control (routes stale) | Forwarding data (traffic stops)\nSSH/SNMP management (blind/unchangeable, forwarding may continue)",
          explanation: {
            ar: "طائرات وأثر سقوط كل.",
            en: "Planes/fall effect each.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيانات تمرر وتحكم يقرر وإدارة تهيئ تراقب.",
      "SDN وحدة تحكم شمالي تطبيقات جنوبي أجهزة.",
      "أتمتة اتساق وسرعة قالب مختبر مرحلي تراجع.",
      "DNA حرم وSD-WAN فروع وACI مركز بيانات.",
      "حساب أتمتة واسع هدف يحمى ويراقب.",
    ],
    takeawaysEn: [
      "Data forwards control decides management configures/monitors.",
      "SDN controller northbound apps southbound devices.",
      "Automation consistency/speed tested staged rollback template.",
      "DNA campus SD-WAN branch ACI data center.",
      "Broad automation account protected/monitored target.",
    ],
    glossary: [
      {
        term: "SDN",
        definition: {
          ar: "شبكة معرفة برمجيًا تحكم مركزي.",
          en: "Software-defined networking central control.",
        },
      },
      {
        term: "Controller",
        definition: {
          ar: "وحدة تحكم ترى شبكة تبرمج أجهزة.",
          en: "Controller sees network programs devices.",
        },
      },
      {
        term: "Northbound API",
        definition: {
          ar: "واجهة شمالية تطبيقات لوحدة تحكم.",
          en: "Applications-to-controller northbound interface.",
        },
      },
      {
        term: "Southbound",
        definition: {
          ar: "واجهات جنوبية وحدة تحكم لأجهزة.",
          en: "Controller-to-devices southbound interfaces.",
        },
      },
      {
        term: "Intent",
        definition: {
          ar: "نية نتيجة مطلوبة تترجم تهيئات.",
          en: "Desired outcome translated configs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA automation / SDN\n! Apps --Northbound--> Controller --Southbound--> Devices\n! Data forwards | Control decides | Management configures",
    quiz: [
      {
        questionAr: "طائرة تحكم وظيفتها:",
        questionEn: "Control plane function:",
        optionsAr: [
          "تمرير حزم عتادًا",
          "نسخ احتياطي فقط",
          "كابلات",
          "قرار مسارات وسياسات OSPF/STP",
        ],
        optionsEn: [
          "Hardware packet forwarding",
          "Backup only",
          "Cabling",
          "Route/policy decisions OSPF/STP",
        ],
        answer: 3,
        explanationAr: "تحكم يقرر وبيانات تمرر.",
        explanationEn: "Control decides data forwards.",
      },
      {
        questionAr: "واجهة شمالية SDN بين:",
        questionEn: "SDN northbound interface between:",
        optionsAr: [
          "تطبيقات ووحدة تحكم",
          "محوّلين",
          "حاسوب وهاتف",
          "كابل وألياف",
        ],
        optionsEn: [
          "Applications and controller",
          "Two switches",
          "PC and phone",
          "Copper/fiber",
        ],
        answer: 0,
        explanationAr: "شمالي تطبيقات جنوبي أجهزة.",
        explanationEn: "Northbound apps southbound devices.",
      },
      {
        questionAr: "أتمتة آمنة شرطها:",
        questionEn: "Safe automation condition:",
        optionsAr: [
          "نشر كل شبكة فورًا",
          "قالب مختبر مرحلي تراجع جاهز",
          "حساب بلا مراقبة",
          "حذف نسخ",
        ],
        optionsEn: [
          "Whole network instantly",
          "Tested staged template rollback ready",
          "Unmonitored account",
          "Delete backups",
        ],
        answer: 1,
        explanationAr: "انفجار قالب يضبط مرحليًا.",
        explanationEn: "Template blast staged controlled.",
      },
      {
        questionAr: "SD-WAN دورها:",
        questionEn: "SD-WAN role:",
        optionsAr: [
          "حرم لاسلكي فقط",
          "مركز بيانات فقط",
          "ربط فروع سياسات تطبيقات مسارات",
          "DHCP",
        ],
        optionsEn: [
          "Wireless campus only",
          "Data center only",
          "Branch application/path policy connectivity",
          "DHCP",
        ],
        answer: 2,
        explanationAr: "فروع ذكية سياسة وتطبيقات.",
        explanationEn: "Smart branch policy/applications.",
      },
    ],
  },
  {
    slug: "rest-apis-network",
    titleAr:
      "واجهات REST البرمجية (REST APIs): HTTP وCRUD وJSON ومصادقة وحدود معدل",
    titleEn: "REST APIs: HTTP, CRUD, JSON, authentication, and rate limits",
    summaryAr:
      "شبكة تُدار بطلبات ويب منظمة: REST وموارد وعناوين URL، أفعال GET وPOST وPUT وPATCH وDELETE وCRUD، رموز حالة، ترويسات ومصادقة رموز، وطلبات وحدة تحكم شبكة أمثلة قراءة وتعديل آمن.",
    summaryEn:
      "Network managed structured web requests: REST resources/URLs, GET/POST/PUT/PATCH/DELETE CRUD verbs, status codes, headers/token authentication, network-controller read/safe-modify request examples.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc9110",
    prerequisitesAr: ["درس أتمتة وSDN سابق ومعرفة HTTP أساسيات شبكات."],
    prerequisitesEn: ["Previous automation/SDN and networking HTTP basics."],
    objectivesAr: [
      "شرح REST مورد وعنوان وطلب واستجابة.",
      "مطابقة CRUD أفعال HTTP صحيحة.",
      "قراءة رموز حالة 2xx و4xx و5xx تشخيصًا.",
      "استعمال مصادقة رمز وترويسات JSON آمنة.",
      "بناء طلب قراءة وتعديل وحدة تحكم حذرًا.",
    ],
    objectivesEn: [
      "Explain REST resource/URL/request/response.",
      "Match CRUD correct HTTP verbs.",
      "Read 2xx/4xx/5xx status diagnosis.",
      "Use token authentication/JSON headers safely.",
      "Build controller read/modify request carefully.",
    ],
    explanationAr: [
      "REST أسلوب واجهات موارد بعناوين URL وطلبات HTTP بلا حالة خادم جلسة غالبًا: GET قراءة وPOST إنشاء وPUT استبدال كامل وPATCH تعديل جزئي وDELETE حذف، تقابل CRUD إنشاء وقراءة وتحديث وحذف. مورد شبكة جهاز أو VLAN أو سياسة بمعرف واضح.",
      "رموز حالة: 200 نجاح و201 أنشئ و204 بلا محتوى، 400 طلب خاطئ و401 مصادقة و403 ممنوع و404 غير موجود و429 معدل زائد، 500 خادم. رمز يضيق تشخيصًا قبل جسم استجابة ورسالة خطأ مفصلة.",
      "مصادقة رموز Bearer أو مفاتيح API بترويسة Authorization عبر HTTPS فقط، وأسرار بيئة آمنة لا شيفرة منشورة. صلاحيات أقل ومدة رمز وانتهاء وتدوير وسجل استعمال؛ رمز مسرب مفتاح وحدة تحكم.",
      "طلب تعديل آمن: اقرأ حالة حالية GET، عدّل PATCH حقول مقصودة، تحقق GET بعد، وسجل قبل/بعد وتراجع. PUT استبدال كامل ناقص حقول قد يمسح إعدادات لم تقصدها.",
    ],
    explanationEn: [
      "REST resource interface style URLs HTTP requests usually stateless server session: GET read, POST create, PUT full replace, PATCH partial modify, DELETE delete, mapping CRUD create/read/update/delete. Network resource device/VLAN/policy clear ID.",
      "Status codes 200 success 201 created 204 no content; 400 bad request 401 authentication 403 forbidden 404 not found 429 rate exceeded; 500 server. Code narrows diagnosis before response body/detailed error.",
      "Bearer token/API key authentication Authorization header HTTPS only, secrets secure environment not published code. Least permissions/token expiry/rotation/usage log; leaked token controller key.",
      "Safe modify request read current GET, PATCH intended fields, verify GET after, log before/after rollback. Full-replace PUT missing fields may erase unintended settings.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة أجهزة وحدة تحكم",
          en: "Reading controller devices",
        },
        paragraphs: {
          ar: [
            "GET قائمة أجهزة وحدة تحكم بترويسة قبول JSON ورمز مصادقة يعيد أسماء وحالة وبرمجيات. قراءة أولًا آمنة وتثبت عنوانًا ومصادقة وصلاحية قبل أي تعديل.",
            "تصفية وترقيم صفحات عند أجهزة كثيرة بمعاملات استعلام موثقة، وحد معدل 429 يعالج انتظارًا تراجعيًا لا إغراق إعادة.",
          ],
          en: [
            "GET controller device list Accept JSON/auth token returns names/state/software. Read first safe proves URL/authentication/permission before modify.",
            "Filtering/pagination many devices documented query parameters; 429 rate limit handled backoff wait not retry flood.",
          ],
        },
        code: {
          language: "text",
          snippet:
            'GET /api/v1/network-device HTTP/1.1\nHost: controller.sanad.local\nAccept: application/json\nAuthorization: Bearer ****\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n{"response":[{"hostname":"HQ-ASW1","reachabilityStatus":"Reachable"}]}',
          expectedOutput:
            'HTTP/1.1 200 OK\nContent-Type: application/json\n{"response":[{"hostname":"HQ-ASW1","reachabilityStatus":"Reachable"}]}',
          explanation: {
            ar: "طلب قراءة أجهزة واستجابة JSON ناجحة.",
            en: "Device read request successful JSON response.",
          },
        },
        table: {
          title: { ar: "CRUD وأفعال HTTP", en: "CRUD and HTTP verbs" },
          headers: {
            ar: ["عملية", "فعل", "أثر"],
            en: ["Operation", "Verb", "Effect"],
          },
          rows: [
            {
              cellsAr: ["إنشاء Create", "POST", "مورد جديد 201"],
              cellsEn: ["Create", "POST", "New resource 201"],
            },
            {
              cellsAr: ["قراءة Read", "GET", "بلا تعديل آمن"],
              cellsEn: ["Read", "GET", "Safe no modification"],
            },
            {
              cellsAr: ["استبدال Update كامل", "PUT", "حقول كاملة مطلوبة"],
              cellsEn: ["Full update", "PUT", "Complete fields required"],
            },
            {
              cellsAr: ["تعديل جزئي", "PATCH", "حقول مقصودة فقط"],
              cellsEn: ["Partial modify", "PATCH", "Intended fields only"],
            },
            {
              cellsAr: ["حذف Delete", "DELETE", "إزالة مورد"],
              cellsEn: ["Delete", "DELETE", "Remove resource"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ قبل عدّل وتحقق بعد",
            en: "Tip: read before modify verify after",
          },
          body: {
            ar: "GET ثم PATCH ثم GET دورة تعديل آمنة موثقة.",
            en: "GET then PATCH then GET safe documented modify cycle.",
          },
        },
      },
      {
        title: { ar: "تعديل سياسة حذرًا", en: "Careful policy modification" },
        paragraphs: {
          ar: [
            "تعديل وصف جهاز أو سياسة VLAN PATCH بحقول مقصودة ومعرف مورد، واستجابة 200/204 ثم GET تحقق. حذف DELETE مورد إنتاجي بلا تأكيد ونسخة ومراجعة مخاطرة لا اختصار.",
            "عدم تكرار أثر Idempotency: GET وPUT وDELETE غالبًا إعادة آمنة نتيجة، POST إنشاء قد يكرر موارد إعادة عمياء. صمم إعادة محاولة بمعرفة فعل.",
          ],
          en: [
            "Modify device description/VLAN policy PATCH intended fields resource ID, 200/204 response then GET verify. Production DELETE no confirmation/backup/review risk not shortcut.",
            "Idempotency GET/PUT/DELETE usually safe repeat result; POST create may duplicate resources blind retry. Design retries knowing verb.",
          ],
        },
        code: {
          language: "text",
          snippet:
            'PATCH /api/v1/network-device/{id}\nAuthorization: Bearer ****\nContent-Type: application/json\n{"description":"HQ access switch floor 1"}\n-> 200 OK, then GET same resource to verify',
          expectedOutput:
            'PATCH ← 200 OK\nGET للمورد نفسه ← description: "HQ access switch floor 1"',
          explanation: {
            ar: "تعديل جزئي وصف وتحقق قراءة بعده.",
            en: "Partial description modify read verify after.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: PUT ناقص يمسح حقولًا",
            en: "Warning: incomplete PUT erases fields",
          },
          body: {
            ar: "استبدال كامل بلا حقول مقصودة حذف صامت إعدادات.",
            en: "Full replacement missing fields silent settings deletion.",
          },
        },
      },
      {
        title: { ar: "أخطاء API تشخيصًا", en: "API error diagnosis" },
        paragraphs: {
          ar: [
            "401 رمز غائب/منتهٍ، 403 مصادق بلا صلاحية، 404 عنوان/معرف خاطئ، 400 جسم/حقل خاطئ، 429 معدل، 500 خادم/وحدة تحكم. جسم خطأ وترويسات ووقت وسجل خادم يكمل رمزًا.",
            "لا تسجل رمز مصادقة في سجلات أو شيفرة أو لقطات؛ إخفاء أسرار قبل مشاركة تشخيص عادة مهنية.",
          ],
          en: [
            "401 token missing/expired, 403 authenticated no permission, 404 wrong URL/ID, 400 body/field wrong, 429 rate, 500 server/controller. Error body/headers/time/server log complete code.",
            "Never log auth token logs/code/screenshots; redact secrets before sharing diagnosis professional habit.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "401 token expired -> refresh/re-auth\n403 permission -> role/scope review\n404 resource -> URL/ID check\n429 rate -> backoff + pagination\n500 server -> controller health/logs, retry cautiously",
          expectedOutput:
            "401 رمز منتهٍ ← تجديد | 403 صلاحية ← مراجعة دور\n404 مورد ← فحص URL/ID | 429 معدل ← تراجع وترقيم\n500 خادم ← صحة وحدة التحكم وسجلاتها",
          explanation: {
            ar: "رمز حالة إلى سبب وخطوة تالية.",
            en: "Status code cause next step.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: HTTPS فقط رموز",
            en: "Note: tokens HTTPS only",
          },
          body: {
            ar: "رمز عبر HTTP مكشوف ككلمة مرور نصية.",
            en: "Token over HTTP exposed plaintext password.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: الوكيل العكسي وموازنة الحمل أمام واجهات API والمتحكمات",
          en: "2026 review: reverse proxies and load balancing in front of APIs and controllers",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل: تطبيق أتمتة في مختبرك يخاطب متحكم شبكة عبر REST على HTTPS. (1) بدل عنوان متحكم واحد هش، يقف وكيل عكسي (Reverse Proxy) بعنوان ثابت ينهي TLS ويمرر الطلبات. (2) خلفه متحكمان متزامنان، وموازن حمل يوزع الطلبات ويفحص صحة كل متحكم فيستبعد الساقط. (3) الوكيل يفرض حدود معدل ومصادقة مركزية وتسجيلًا موحدًا قبل أن يصل أي طلب للمتحكم. وكيل أمامي (Forward Proxy) في الاتجاه المعاكس يخدم العملاء الخارجين: تخرج طلبات محطات الشركة عبره لسياسة وتسجيل، ولا علاقة له بحماية الخوادم.",
            "طبقة الموازنة قرار تصميمي: L4 يوزع اتصالات TCP بلا فهم HTTP فيصلح لأي بروتوكول، وL7 يقرأ المسار والترويسات فيوجّه /api/v1 لنسخة و/api/v2 لأخرى ويحدّ معدل كل عميل بمفتاحه. خوارزميات التوزيع: Round Robin للمتساوين، وLeast Connections لطلبات متفاوتة المدة، وتجزئة IP لثبات العميل. وجلسات API الجيدة بلا حالة — رمز مصادقة في كل طلب — فلا حاجة لجلسات لاصقة تكسر التوازن وتفشل بسقوط خادمها.",
            "سطح الهجوم والدفاع في مختبر مصرح: ترويسة X-Forwarded-For لا تُقبل إلا من وكيلك، وحدود المعدل عند الوكيل تصد إغراق API قبل المتحكم، وشهادة TLS عند الوكيل تُجدد آليًا وتُراقب، ومسارات الإدارة لا تُعرض عبر الوكيل العام أصلًا بل شبكة إدارة منفصلة. اختبر في مختبرك: أوقف متحكمًا ولاحظ فحص الصحة يستبعده دون فشل طلباتك.",
          ],
          en: [
            "An easy scenario: an automation app in your lab talks to a network controller over REST on HTTPS. (1) Instead of one fragile controller address, a reverse proxy with a stable address terminates TLS and forwards requests. (2) Behind it sit two synchronized controllers, and a load balancer spreads requests and health-checks each controller, dropping a fallen one. (3) The proxy enforces rate limits, central authentication, and unified logging before any request reaches a controller. A forward proxy faces the opposite way, serving outbound clients: company workstations' requests exit through it for policy and logging, with no role in protecting servers.",
            "Balancing layer is a design decision: L4 spreads TCP connections without understanding HTTP and suits any protocol, while L7 reads paths and headers, routing /api/v1 to one version and /api/v2 to another and rate-limiting each client by its key. Distribution algorithms: round robin for equals, least connections for uneven request durations, IP hashing for client stickiness. Good API sessions are stateless—a token on every request—so no sticky sessions are needed to break balance and die with their server.",
            "Attack surface and defense in an authorized lab: accept X-Forwarded-For only from your own proxy, let proxy rate limits absorb API floods before the controller, renew and monitor the proxy's TLS certificate automatically, and never expose management paths through the public proxy—use a separate management network. Test in your lab: halt one controller and watch health checks exclude it without failing your requests.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) طلب عبر الوكيل العكسي لمختبرك  (2) كرر ولاحظ المتحكم الخلفي  (3) حدود المعدل في الترويسات\ncurl -sI https://api.lab.example/health\ncurl -sI https://api.lab.example/health | grep -iE 'x-backend|x-ratelimit'",
          explanation: {
            ar: "(1) طلب HEAD عبر الوكيل يعيد حالة الخدمة دون جسم. (2) ترويسة X-Backend تكشف أي متحكم أجاب وتتناوب مع التوزيع، وX-RateLimit تعلن حصتك المتبقية قبل الحظر المؤقت. غيّر قيمة واحدة: أوقف متحكم مختبر وكرر، وستثبت الترويسة على السليم وحده بعد فحص الصحة.",
            en: "(1) A HEAD request through the proxy returns service status without a body. (2) X-Backend reveals which controller answered and alternates with distribution, while X-RateLimit announces your remaining quota before temporary blocking. Change one thing: halt a lab controller and repeat, and the header settles on the healthy one alone after health checks.",
          },
          expectedOutput:
            "HTTP/2 200\ncontent-type: application/json\nx-backend: controller-1\nx-ratelimit-limit: 600\nx-ratelimit-remaining: 598\n# next request:\nx-backend: controller-2",
        },
        table: {
          title: {
            ar: "قرار: وكيل أمامي أم عكسي أم موازن L4/L7؟",
            en: "Decision: forward proxy, reverse proxy, or L4/L7 balancer?",
          },
          headers: {
            ar: ["الأداة", "يخدم", "مثال شبكي"],
            en: ["Tool", "Serves", "Network example"],
          },
          rows: [
            {
              cellsAr: [
                "وكيل أمامي Forward",
                "عملاء خارجون",
                "تصفح موظفين عبر سياسة وتسجيل",
              ],
              cellsEn: [
                "Forward proxy",
                "Outbound clients",
                "Employee browsing through policy and logging",
              ],
            },
            {
              cellsAr: [
                "وكيل عكسي Reverse",
                "خوادم وواجهات API",
                "إنهاء TLS وحماية متحكمات",
              ],
              cellsEn: [
                "Reverse proxy",
                "Servers and APIs",
                "TLS termination and controller protection",
              ],
            },
            {
              cellsAr: ["موازن L4", "اتصالات TCP", "توزيع سريع بلا فهم HTTP"],
              cellsEn: [
                "L4 balancer",
                "TCP connections",
                "Fast spreading without reading HTTP",
              ],
            },
            {
              cellsAr: [
                "موازن L7",
                "طلبات HTTP",
                "توجيه بالمسار وحد معدل لكل عميل",
              ],
              cellsEn: [
                "L7 balancer",
                "HTTP requests",
                "Path routing and per-client rate limits",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الوكيل نقطة تركيز فتحصّن كذلك",
            en: "Security: the proxy is a concentration point—harden it as one",
          },
          body: {
            ar: "وكيل عكسي مخترق أو مهيأ خطأ يكشف كل ما خلفه. حدّثه، وراقب سجلاته، وقيّد إدارته بشبكة إدارة، ولا تثق بترويسات قادمة من غيره. في مختبرك اختبر تجاوز حد المعدل وراقب الرد 429.",
            en: "A compromised or misconfigured reverse proxy exposes everything behind it. Patch it, watch its logs, restrict its management to a management network, and trust headers from no one else. In your lab, exceed the rate limit and observe the 429 response.",
          },
        },
      },
      {
        title: {
          ar: "رموز حالة REST: اقرأ الرد قبل جسمه",
          en: "REST status codes: read the response before its body",
        },
        paragraphs: {
          ar: [
            "واجهة REST تتكلم برموز حالة قبل أجسام JSON: نجاح قراءة 200، وإنشاء 201، وطلب خاطئ الصياغة 400، ومصادقة مفقودة 401، وصلاحية مرفوضة 403، وغير موجود 404، وصراع حالة 409، وحد معدل 429، وخطأ خادم 500. في الكود تصنيف ردود بقرار تالٍ لكل رمز؛ الخلط بين 401 و403 يضيّع تشخيصًا: الأول «من أنت؟» والثاني «أعرفك ولا يحق لك». و429 يطلب انتظارًا لا إعادة فورية تفاقم الحمل.",
            "وعمليات CRUD بأفعال HTTP: قراءة GET لا تغيّر حالة أبدًا، وإنشاء POST، وتحديث كامل PUT وجزئي PATCH، وحذف DELETE. تعديل سياسة شبكة عبر API يعامل كتغيير إنتاج: اقرأ الحالة الحالية أولًا، وعدّل أصغر تغيير، وتحقق بقراءة لاحقة، وسجّل من ومتى وماذا. ومصادقة برموز قصيرة العمر وصلاحيات أقل، وحدود معدل تحمي وحدة التحكم من سكربت هائج. API قوي بلا ضبط صلاحيات باب إدارة جديد بلا حارس.",
          ],
          en: [
            "A REST interface speaks in status codes before JSON bodies: read success 200, creation 201, malformed request 400, missing authentication 401, refused authorization 403, not found 404, state conflict 409, rate limit 429, server error 500. The code classifies responses with a next decision per code; confusing 401 and 403 wastes diagnosis: the first is 'who are you?' and the second 'I know you and you may not'. And 429 asks for waiting, not immediate retry worsening load.",
            "CRUD operations with HTTP verbs: GET reading never changes state, POST creation, PUT full update and PATCH partial, DELETE removal. Changing network policy via API is treated as a production change: read current state first, make the smallest change, verify with a later read, and log who, when, and what. Authentication with short-lived tokens and least privilege, and rate limits protecting the controller from a runaway script. A powerful API without permission control is a new management door without a guard.",
          ],
        },
        code: {
          language: "python",
          snippet: "def next_step(status):\n    return {200: \"parse body\", 201: \"created, store id\",\n            400: \"fix request format\", 401: \"authenticate first\",\n            403: \"authenticated but not allowed\",\n            404: \"check id/path\", 429: \"wait, then retry with backoff\",\n            500: \"server fault, log and escalate\"}.get(status, \"unknown\")\nfor s in [200, 401, 403, 429, 500]:\n    print(s, \"->\", next_step(s))",
          explanation: {
            ar: "كل رمز حالة يقود قرارًا تاليًا مختلفًا، والتمييز بين مصادقة مفقودة وصلاحية مرفوضة يوفر دورات تشخيص كاملة.",
            en: "Each status code leads to a different next decision, and distinguishing missing authentication from refused authorization saves whole diagnosis cycles.",
          },
          expectedOutput: "200 -> parse body\n401 -> authenticate first\n403 -> authenticated but not allowed\n429 -> wait, then retry with backoff\n500 -> server fault, log and escalate",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمز API في شيفرة منشورة",
          en: "Mistake: API token published code",
        },
        body: {
          ar: "مفتاح وحدة تحكم مسرب للعالم.",
          en: "Controller key leaked world.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: PUT جزئي نية PATCH",
          en: "Mistake: partial PUT intending PATCH",
        },
        body: {
          ar: "حقول غائبة تمسح استبدالًا كاملًا.",
          en: "Missing fields erase full replacement.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: إعادة POST عمياء فشل شبكة",
          en: "Mistake: blind POST retry network failure",
        },
        body: {
          ar: "موارد مكررة محتملة بلا تحقق.",
          en: "Possible duplicate resources no verification.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: طلبات CRUD", en: "Exercise: CRUD requests" },
        prompt: {
          ar: "اكتب فعل وعنوان ورمز نجاح متوقع: قائمة VLANs، إنشاء VLAN15، تعديل اسمها، حذف VLAN اختبار. مصادقة وترويسة JSON مذكورة.",
          en: "Write verb/URL/expected success list VLANs, create VLAN15, modify name, delete test VLAN. Auth/JSON header stated.",
        },
        requirements: {
          ar: ["PATCH تعديل جزئي لا PUT.", "201 إنشاء مذكور."],
          en: ["PATCH partial not PUT.", "201 create stated."],
        },
        hint: {
          ar: "GET POST PATCH DELETE ترتيب عمليات.",
          en: "GET POST PATCH DELETE operations.",
        },
        solution: {
          language: "text",
          code: 'GET /api/v1/vlan -> 200\nPOST /api/v1/vlan {"id":15,"name":"MARKETING"} -> 201\nPATCH /api/v1/vlan/15 {"name":"MKTG"} -> 200\nDELETE /api/v1/vlan/999 -> 204\nAll Authorization Bearer ****, Accept/Content-Type application/json, HTTPS',
          explanation: {
            ar: "CRUD كامل أفعال ورموز ومصادقة.",
            en: "Complete CRUD verbs/codes/authentication.",
          },
        },
      },
      {
        title: { ar: "تمرين: شخّص رموزًا", en: "Exercise: diagnose codes" },
        prompt: {
          ar: "طلبات تعيد 401 ثم بعد رمز جديد 403 ثم معرف خاطئ 404. فسّر كل مرحلة وخطوة إصلاح بلا خلط مصادقة وصلاحية.",
          en: "Requests return 401 then new token 403 then wrong ID 404. Explain each stage/fix no auth/permission confusion.",
        },
        requirements: {
          ar: ["401 مصادقة و403 صلاحية مميزان.", "404 مورد/عنوان."],
          en: ["401 auth 403 permission distinguished.", "404 resource/URL."],
        },
        hint: {
          ar: "من أنت ثم ماذا يسمح ثم أين مورد.",
          en: "Who, allowed what, where resource.",
        },
        solution: {
          language: "text",
          code: "401 token missing/expired re-authenticate\n403 authenticated role lacks permission review scope\n404 URL/resource ID wrong verify GET list",
          explanation: {
            ar: "مراحل مصادقة صلاحية مورد مرتبة.",
            en: "Authentication permission resource stages ordered.",
          },
        },
      },
    ],
    takeawaysAr: [
      "REST موارد URL أفعال HTTP CRUD واضحة.",
      "GET آمن قراءة PATCH جزئي PUT استبدال كامل.",
      "رموز حالة تضيق تشخيصًا قبل جسم خطأ.",
      "رمز Bearer HTTPS أسرار آمنة أقل صلاحية.",
      "اقرأ عدّل تحقق سجل تراجع دورة آمنة.",
    ],
    takeawaysEn: [
      "REST resources URL HTTP verbs CRUD clear.",
      "GET safe read PATCH partial PUT full replace.",
      "Status codes narrow diagnosis before error body.",
      "Bearer HTTPS secure secrets least permission.",
      "Read modify verify log rollback safe cycle.",
    ],
    glossary: [
      {
        term: "REST API",
        definition: {
          ar: "واجهة موارد طلبات HTTP منظمة.",
          en: "Resource HTTP request interface.",
        },
      },
      {
        term: "CRUD",
        definition: {
          ar: "إنشاء قراءة تحديث حذف عمليات مورد.",
          en: "Create read update delete resource operations.",
        },
      },
      {
        term: "Bearer Token",
        definition: {
          ar: "رمز مصادقة ترويسة Authorization.",
          en: "Authorization header authentication token.",
        },
      },
      {
        term: "Status Code",
        definition: {
          ar: "رمز حالة استجابة HTTP تشخيصي.",
          en: "Diagnostic HTTP response status code.",
        },
      },
      {
        term: "Idempotency",
        definition: {
          ar: "عدم تكرار أثر إعادة طلب نتيجة.",
          en: "Repeat request same result effect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA REST API\n! GET /api/v1/network-device  Accept: application/json\n! Authorization: Bearer ****  (HTTPS only)\n! Read -> PATCH intended fields -> GET verify",
    quiz: [
      {
        questionAr: "تعديل جزئي مورد فعل:",
        questionEn: "Partial resource modify verb:",
        optionsAr: ["PATCH", "GET", "POST دائمًا", "DELETE"],
        optionsEn: ["PATCH", "GET", "Always POST", "DELETE"],
        answer: 0,
        explanationAr: "PATCH حقول مقصودة فقط.",
        explanationEn: "PATCH intended fields only.",
      },
      {
        questionAr: "رمز 403 يعني:",
        questionEn: "403 means:",
        optionsAr: ["غير مصادق", "مصادق بلا صلاحية", "غير موجود", "خادم ساقط"],
        optionsEn: [
          "Unauthenticated",
          "Authenticated no permission",
          "Not found",
          "Server down",
        ],
        answer: 1,
        explanationAr: "401 مصادقة و403 صلاحية.",
        explanationEn: "401 authentication 403 permission.",
      },
      {
        questionAr: "إنشاء مورد نجاحه غالبًا:",
        questionEn: "Resource creation success usually:",
        optionsAr: ["200 فقط", "404", "201 Created", "429"],
        optionsEn: ["200 only", "404", "201 Created", "429"],
        answer: 2,
        explanationAr: "201 مورد جديد أنشئ.",
        explanationEn: "201 new resource created.",
      },
      {
        questionAr: "PUT ناقص حقول خطر:",
        questionEn: "Incomplete PUT risk:",
        optionsAr: [
          "قراءة فقط",
          "مصادقة أقوى",
          "معدل أسرع",
          "استبدال كامل يمسح غائبًا",
        ],
        optionsEn: [
          "Read only",
          "Stronger auth",
          "Faster rate",
          "Full replacement erases missing",
        ],
        answer: 3,
        explanationAr: "PATCH جزئي قصدًا آمن.",
        explanationEn: "PATCH partial intent safer.",
      },
    ],
  },
  {
    slug: "json-yaml-data-formats",
    titleAr: "صيغ بيانات (Data Formats): JSON وYAML وXML قراءة وكتابة وتحقق",
    titleEn:
      "Data formats: JSON, YAML, and XML reading, writing, and validation",
    summaryAr:
      "لغة أتمتة المشتركة بيانات منظمة: JSON كائنات وقوائم وأنواع، YAML مسافة بادئة وقوائم خرائط، XML وسوم سمات، تحويل وتحقق مخطط وأخطاء صياغة، وبيانات شبكة أجهزة وVLAN وسياسات أمثلة عملية.",
    summaryEn:
      "Automation common language structured data: JSON objects/arrays/types, YAML indentation/lists/maps, XML tags/attributes, conversion/schema validation/syntax errors, network device/VLAN/policy data practical examples.",
    duration: "75 دقيقة",
    source:
      "https://www.rfc-editor.org/rfc/rfc8259",
    prerequisitesAr: ["درس REST APIs سابق."],
    prerequisitesEn: ["Previous REST APIs lesson."],
    objectivesAr: [
      "قراءة وكتابة JSON كائنات وقوائم وأنواع.",
      "قراءة وكتابة YAML خرائط وقوائم مسافة.",
      "التعرف XML وسوم وسمات وبنية.",
      "تحويل بيانات شبكة بين JSON وYAML.",
      "تشخيص أخطاء صياغة وتحقق مخطط.",
    ],
    objectivesEn: [
      "Read/write JSON objects/arrays/types.",
      "Read/write YAML maps/lists indentation.",
      "Recognize XML tags/attributes/structure.",
      "Convert network data JSON/YAML.",
      "Diagnose syntax/schema validation errors.",
    ],
    explanationAr: [
      "JSON كائن {} مفاتيح نصية قيم، وقائمة [] مرتبة، وأنواع نص ورقم ومنطقي وnull وكائن وقائمة متداخلة. فواصل وعلامات اقتباس مزدوجة صارمة ولا تعليقات قياسية. لغة APIs واستجابات وحدة تحكم غالبًا.",
      "YAML خرائط مفتاح: قيمة وقوائم بشرطة ومسافة بادئة بنية بلا أقواس كثيرة، تعليقات # وأنواع ضمنية حذرة نص يشبه منطقيًا/رقمًا. لغة قوالب Ansible وبيانات تهيئة مقروءة بشرًا؛ مسافة خاطئة بنية مختلفة صامتة.",
      "XML وسوم فتح/إغلاق وسمات attributes وبنية شجرية صريحة أطول، أنظمة قديمة وواجهات شبكة NETCONF. فهم قراءته يكفي CCNA غالبًا لا كتابة مطولة.",
      "تحقق مخطط Schema أنواع وحقول مطلوبة ونطاقات قبل دفع شبكة: VLAN رقم 1-4094 واسم نص وبوابة IP صالحة. صياغة صحيحة وبيانات خاطئة معنى قد تهيئ كارثة باتساق.",
    ],
    explanationEn: [
      "JSON object {} string keys values, array [] ordered, types string/number/boolean/null/nested object/array. Strict commas/double quotes no standard comments. API/controller response language usually.",
      "YAML key: value maps, dash lists, indentation structure few braces, # comments, implicit types caution boolean/number-looking strings. Ansible templates/human config data language; wrong indentation silently different structure.",
      "XML open/close tags attributes explicit tree longer, legacy systems/NETCONF network interfaces. Reading comprehension usually CCNA enough not lengthy writing.",
      "Schema validation types/required fields/ranges before network push: VLAN ID 1-4094, name string, valid gateway IP. Correct syntax wrong-meaning data can configure disaster consistently.",
    ],
    sections: [
      {
        title: { ar: "بيانات VLAN بثلاث صيغ", en: "VLAN data three formats" },
        paragraphs: {
          ar: [
            "VLAN تسويق 15 شبكة وبوابة وأعضاء بJSON API وYAML قالب وXML تعرف. محتوى واحد بنية مختلفة؛ أدوات تحويل وتحقق تمنع نسخًا يدويًا أخطاء.",
            'أنواع دقيقة: رقم VLAN عدد لا نص، ونشط منطقي true لا "true" نص، وقائمة منافذ قائمة لا نص مفصول. مخطط يصيد خلط أنواع قبل شبكة.',
          ],
          en: [
            "Marketing VLAN15 network/gateway/members JSON API, YAML template, XML recognition. Same content different structure; conversion/validation tools prevent manual copy errors.",
            'Precise types VLAN ID number not string, active boolean true not "true" string, ports list not separated string. Schema catches type confusion before network.',
          ],
        },
        code: {
          language: "text",
          snippet:
            '{"vlan":{"id":15,"name":"MARKETING","gateway":"192.168.11.1","active":true,"ports":["Gi0/5","Gi0/6"]}}\n\nvlan:\n  id: 15\n  name: MARKETING\n  gateway: 192.168.11.1\n  active: true\n  ports:\n    - Gi0/5\n    - Gi0/6\n\n<vlan id="15"><name>MARKETING</name><gateway>192.168.11.1</gateway></vlan>',
          expectedOutput:
            "بيانات واحدة بثلاث صيغ: VLAN 15 MARKETING\nبوابة 192.168.11.1 نشطة على Gi0/5 وGi0/6",
          explanation: {
            ar: "بيانات VLAN واحدة JSON وYAML وXML.",
            en: "Same VLAN data JSON/YAML/XML.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي صيغة لأي موضع؟",
            en: "Decision: which format where?",
          },
          headers: {
            ar: ["موضع", "صيغة", "لماذا"],
            en: ["Place", "Format", "Why"],
          },
          rows: [
            {
              cellsAr: ["REST API", "JSON", "قياس ويب أنواع صارمة"],
              cellsEn: ["REST API", "JSON", "Web standard strict types"],
            },
            {
              cellsAr: [
                "قالب Ansible/بيانات بشر",
                "YAML",
                "قراءة وتعليقات بنية واضحة",
              ],
              cellsEn: [
                "Ansible template/human data",
                "YAML",
                "Readable comments clear structure",
              ],
            },
            {
              cellsAr: ["NETCONF/نظام قديم", "XML", "وسوم سمات صريحة"],
              cellsEn: ["NETCONF/legacy", "XML", "Explicit tags/attributes"],
            },
            {
              cellsAr: [
                "سر/رمز",
                "لا صيغة منشورة",
                "خزنة أسرار لا بيانات قالب",
              ],
              cellsEn: [
                "Secret/token",
                "No published format",
                "Secrets vault not template data",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق مخطط قبل دفع",
            en: "Tip: schema validate before push",
          },
          body: {
            ar: "صياغة صحيحة معنى خاطئ كارثة متسقة.",
            en: "Correct syntax wrong meaning consistent disaster.",
          },
        },
      },
      {
        title: { ar: "أخطاء صياغة شائعة", en: "Common syntax errors" },
        paragraphs: {
          ar: [
            "JSON فاصلة زائدة أخيرة واقتباس مفرد ومفتاح بلا اقتباس أخطاء رفض فوري. YAML تبويب Tab بدل مسافات ومحاذاة قائمة خاطئة ونقطتان بلا مسافة. محلل Parser رسالة سطر وعمود أول دليل لا تخمين.",
            "نص YAML مثل yes/no/on/off قد يفسر منطقيًا إصدارات، وzip بصفر بادئ رقم يفقد صفرًا؛ اقتبس نصوصًا حساسة صراحة.",
          ],
          en: [
            "JSON trailing comma/single quotes/unquoted key instant rejection. YAML tab vs spaces, wrong list alignment, colon no space. Parser line/column message first evidence not guessing.",
            "YAML yes/no/on/off may parse boolean versions, leading-zero zip number loses zero; quote sensitive strings explicitly.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# YAML correct indentation (spaces, not tabs)\ndevices:\n  - hostname: HQ-ASW1\n    vlans: [10, 20, 50]\n  - hostname: HQ-ASW2\n    vlans: [10, 20, 50]",
          expectedOutput:
            "YAML صالح بمسافات لا Tab:\nجهازان HQ-ASW1 وHQ-ASW2 لكل منهما VLANs ‏[10, 20, 50]",
          explanation: {
            ar: "YAML أجهزة مسافة صحيحة قوائم متداخلة.",
            en: "YAML devices correct indentation nested lists.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مسافة YAML بنية لا تجميل",
            en: "Warning: YAML indentation structure not decoration",
          },
          body: {
            ar: "محاذاة خاطئة معنى مختلف قد يقبل صامتًا.",
            en: "Wrong alignment different meaning may silently accept.",
          },
        },
      },
      {
        title: {
          ar: "بيانات شبكة مصدر حقيقة",
          en: "Network data source of truth",
        },
        paragraphs: {
          ar: [
            "ملف بيانات أجهزة وVLANs وسياسات Git مراجعة وتحويل قوالب وAPI. تغيير بيانات طلب سحب يراجع أثرًا قبل دفع، وسجل من غيّر ماذا. بيانات مبعثرة سكربتات تناقض حتمي.",
            "أسرار خارج بيانات قالب بخزنة ومراجع أسماء فقط؛ بيانات منشورة تحمل رموزًا تسرب كامل.",
          ],
          en: [
            "Device/VLAN/policy data file Git review template/API conversion. Data change pull request impact reviewed before push, who-changed log. Scattered script data inevitable contradiction.",
            "Secrets outside template data vault/name references only; published data carrying tokens complete leak.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "devices:\n  - hostname: HQ-ASW1\n    role: access\n    vlans: [10, 20, 50]\n  - hostname: HQ-DSW1\n    role: distribution\n    vlans: [10, 20, 30, 40, 50]",
          expectedOutput:
            "مصدر حقيقة: HQ-ASW1 وصول بـVLANs ‏10,20,50\nHQ-DSW1 توزيع بـ10,20,30,40,50 (يراجَع في Git)",
          explanation: {
            ar: "مصدر حقيقة أجهزة أدوار وVLANs مراجعة Git.",
            en: "Source truth devices roles/VLANs Git reviewed.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات لا أسرار قالبًا",
            en: "Note: data not template secrets",
          },
          body: {
            ar: "مرجع اسم سر خزنة لا قيمة منشورة.",
            en: "Vault secret name reference not published value.",
          },
        },
      },
      {
        title: {
          ar: "بيانات VLAN بثلاث صيغ وتحقق قبل الدفع",
          en: "VLAN data in three formats, validated before pushing",
        },
        paragraphs: {
          ar: [
            "نفس معلومة شبكة — VLAN رقم 10 اسمها موظفون — تُكتب JSON بأقواس وفواصل صارمة للآلات، وYAML بمسافات بادئة مقروءة للبشر وحساسة لخطأ مسافة واحدة، وXML بوسوم مطولة لأنظمة قديمة. في الكود قراءة JSON وتحقق من حقول وأنواع ومدى قبل أي دفع لجهاز؛ بيانات غير متحقق منها تصل جهازًا إنتاجيًا خطأً بسرعة أتمتة. تحقق دائمًا: حقول لازمة موجودة، وأنواع صحيحة، وقيم ضمن مدى كرقم VLAN بين 1 و4094، ولا حقول زائدة مجهولة.",
            "ومصدر حقيقة واحد لبيانات الشبكة — ملف أو قاعدة موثقة بإصدارات Git — يولّد تهيئات كل الأجهزة، بدل نسخ يدوية تتباعد. تغيير يراجع كطلب سحب بفروق واضحة قبل دفعه، فيرى مراجع أن VLAN جديدة أضيفت لا أن مئة سطر تغيرت بلا تفسير. وأخطاء صياغة شائعة: فاصلة زائدة في JSON، ومسافة بادئة خاطئة في YAML، وقيم نصية مكان أرقام. محلل صارم وتحقق مخطط قبل الدفع يحولان هذه من أعطال إنتاج إلى أخطاء بناء رخيصة.",
          ],
          en: [
            "The same network fact — VLAN 10 named employees — is written in JSON with strict braces and commas for machines, YAML with human-readable indentation sensitive to one space error, and XML with verbose tags for legacy systems. The code reads JSON and validates fields, types, and ranges before any device push; unvalidated data reaching a production device is error at automation speed. Always validate: required fields present, correct types, values in range like VLAN id between 1 and 4094, and no unknown extra fields.",
            "A single source of truth for network data — a versioned file or database in Git — generates every device's configuration, instead of manual copies diverging. A change is reviewed as a pull request with clear diffs before pushing, so a reviewer sees a new VLAN added, not a hundred lines changed unexplained. Common syntax errors: trailing comma in JSON, wrong indentation in YAML, text values where numbers belong. A strict parser and schema validation before pushing turn these from production outages into cheap build errors.",
          ],
        },
        code: {
          language: "python",
          snippet: "import json\n\nraw = '{\"vlan_id\": 10, \"name\": \"employees\", \"subnet\": \"10.1.10.0/24\"}'\ndata = json.loads(raw)\nassert isinstance(data[\"vlan_id\"], int) and 1 <= data[\"vlan_id\"] <= 4094\nassert data[\"name\"].isalpha()\nprint(\"valid VLAN:\", data)\nbad = json.loads('{\"vlan_id\": 5000, \"name\": \"x\"}')\nprint(\"vlan 5000 in range:\", 1 <= bad[\"vlan_id\"] <= 4094)",
          explanation: {
            ar: "قراءة JSON مع تحقق نوع ومدى يقبل VLAN صحيحة ويرفض رقمًا خارج 1-4094 قبل أن يصل أي جهاز.",
            en: "Reading JSON with type and range validation accepts a correct VLAN and rejects an id outside 1-4094 before reaching any device.",
          },
          expectedOutput: "valid VLAN: {'vlan_id': 10, 'name': 'employees', 'subnet': '10.1.10.0/24'}\nvlan 5000 in range: False",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: JSON اقتباس مفرد/فاصلة زائدة",
          en: "Mistake: JSON single quote/trailing comma",
        },
        body: {
          ar: "محلل صارم يرفض طلبًا كاملًا.",
          en: "Strict parser rejects whole request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: YAML Tab ومحاذاة عشوائية",
          en: "Mistake: YAML tabs/random alignment",
        },
        body: {
          ar: "بنية مختلفة أو رفض صامت معنى.",
          en: "Different structure/silent meaning rejection.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نوع نص بدل رقم/منطقي",
          en: "Mistake: string instead number/boolean",
        },
        body: {
          ar: "مخطط/API يرفض أو يفسر خطأ.",
          en: "Schema/API rejects/misinterprets.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حول JSON إلى YAML",
          en: "Exercise: convert JSON to YAML",
        },
        prompt: {
          ar: 'حول {"device":{"hostname":"HQ-ASW1","vlans":[10,20],"active":true}} إلى YAML محافظًا أنواعًا وبنية، واذكر خطأ نوع محتملًا.',
          en: 'Convert {"device":{"hostname":"HQ-ASW1","vlans":[10,20],"active":true}} YAML preserving types/structure; state possible type error.',
        },
        requirements: {
          ar: ["قائمة ومنطقي صحيحان.", "مسافة بادئة متسقة."],
          en: ["List/boolean correct.", "Consistent indentation."],
        },
        hint: {
          ar: "true منطقي بلا اقتباس أرقام بلا اقتباس.",
          en: "true boolean unquoted numbers unquoted.",
        },
        solution: {
          language: "text",
          code: 'device:\n  hostname: HQ-ASW1\n  vlans:\n    - 10\n    - 20\n  active: true\n# Type error would be active: "true" string or vlans: "10,20" string',
          explanation: {
            ar: "تحويل أنواع وبنية محفوظة.",
            en: "Conversion types/structure preserved.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صيد أخطاء صياغة",
          en: "Exercise: hunt syntax errors",
        },
        prompt: {
          ar: "حدد أخطاء: JSON {'id':15,} وYAML قائمة بتبويب ومحاذاة أعضاء مختلفة وactive: \"true\" حيث منطقي مطلوب. إصلاح كل.",
          en: "Identify errors JSON {'id':15,} and YAML tab list/misaligned members active: \"true\" where boolean required. Fix each.",
        },
        requirements: {
          ar: ["اقتباس وفاصلة JSON.", "مسافة ونوع YAML."],
          en: ["JSON quote/comma.", "YAML spacing/type."],
        },
        hint: {
          ar: "JSON مزدوج بلا فاصلة أخيرة YAML مسافات منطقي بلا اقتباس.",
          en: "JSON double no trailing YAML spaces boolean unquoted.",
        },
        solution: {
          language: "text",
          code: 'JSON fix {"id": 15} double quotes no trailing comma\nYAML spaces not tabs, align list items, active: true boolean unquoted',
          explanation: {
            ar: "صياغة ونوع إصلاحات صريحة.",
            en: "Syntax/type explicit fixes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "JSON كائنات قوائم أنواع صارمة API.",
      "YAML مسافة بنية قوالب بشرية مقروءة.",
      "XML وسوم سمات أنظمة قديمة NETCONF.",
      "مخطط تحقق أنواع وحقول ونطاقات قبل دفع.",
      "بيانات مصدر حقيقة Git أسرار خزنة خارجها.",
    ],
    takeawaysEn: [
      "JSON objects/arrays strict types API.",
      "YAML indentation structure human templates readable.",
      "XML tags/attributes legacy NETCONF.",
      "Schema validate types/fields/ranges before push.",
      "Data source truth Git secrets vault outside.",
    ],
    glossary: [
      {
        term: "JSON",
        definition: {
          ar: "صيغة كائنات قوائم أنواع API ويب.",
          en: "Object/array typed web API format.",
        },
      },
      {
        term: "YAML",
        definition: {
          ar: "صيغة مسافة بادئة قوالب بيانات بشرية.",
          en: "Indentation human data/template format.",
        },
      },
      {
        term: "XML",
        definition: {
          ar: "صيغة وسوم سمات شجرية صريحة.",
          en: "Explicit tree tag/attribute format.",
        },
      },
      {
        term: "Schema",
        definition: {
          ar: "مخطط تحقق أنواع حقول نطاقات بيانات.",
          en: "Data type/field/range validation schema.",
        },
      },
      {
        term: "Parser",
        definition: {
          ar: "محلل صياغة يقرأ بنية ويرفض خطأ.",
          en: "Syntax parser reads structure rejects errors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA data formats\n# JSON API | YAML templates | XML legacy/NETCONF\n# Validate schema types/fields/ranges before push",
    quiz: [
      {
        questionAr: "JSON صحيح صياغة:",
        questionEn: "Correct JSON syntax:",
        optionsAr: ["{'id':15,}", '{"id":15}', "{id:15}", '{"id":15,}'],
        optionsEn: ["{'id':15,}", '{"id":15}', "{id:15}", '{"id":15,}'],
        answer: 1,
        explanationAr: "اقتباس مزدوج بلا فاصلة أخيرة.",
        explanationEn: "Double quotes no trailing comma.",
      },
      {
        questionAr: "YAML بنية تحددها:",
        questionEn: "YAML structure determined by:",
        optionsAr: [
          "أقواس كثيرة",
          "وسوم إغلاق",
          "مسافة بادئة متسقة",
          "فواصل فقط",
        ],
        optionsEn: [
          "Many braces",
          "Closing tags",
          "Consistent indentation",
          "Commas only",
        ],
        answer: 2,
        explanationAr: "محاذاة معنى لا تجميل.",
        explanationEn: "Alignment meaning not decoration.",
      },
      {
        questionAr: 'active: "true" في YAML نوعها:',
        questionEn: 'active: "true" YAML type:',
        optionsAr: ["منطقي", "رقم", "قائمة", "نص"],
        optionsEn: ["Boolean", "Number", "List", "String"],
        answer: 3,
        explanationAr: "اقتباس يجعلها نصًا.",
        explanationEn: "Quotes make string.",
      },
      {
        questionAr: "قبل دفع بيانات شبكة تحقق:",
        questionEn: "Before pushing network data validate:",
        optionsAr: [
          "مخطط أنواع حقول نطاقات",
          "لون قالب",
          "اسم ملف فقط",
          "سرعة كتابة",
        ],
        optionsEn: [
          "Schema types/fields/ranges",
          "Template color",
          "Filename only",
          "Typing speed",
        ],
        answer: 0,
        explanationAr: "معنى خاطئ متسق كارثة.",
        explanationEn: "Wrong meaning consistent disaster.",
      },
    ],
  },
  {
    slug: "configuration-management-ansible",
    titleAr:
      "إدارة تهيئة (Configuration Management): Ansible وقوالب وIdempotency وحالة مطلوبة",
    titleEn:
      "Configuration management: Ansible, templates, idempotency, and desired state",
    summaryAr:
      "تهيئة شبكة ككود قابل مراجعة وتكرار: Ansible بلا وكيل SSH ووحدات شبكة ومخزون وقوالب Jinja2 ومتغيرات، حالة مطلوبة وIdempotency بلا تغيير عند تكرار، مقارنة Puppet وChef وTerraform أدوارًا، ونشر مرحلي آمن.",
    summaryEn:
      "Network config as reviewable repeatable code: agentless Ansible SSH network modules/inventory/Jinja2 templates/variables, desired state/idempotency no change on repeat, Puppet/Chef/Terraform role comparison, safe staged rollout.",
    duration: "75 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/getting_started/index.html",
    prerequisitesAr: ["دروس YAML وأتمتة وSSH سابقة."],
    prerequisitesEn: ["Previous YAML/automation/SSH lessons."],
    objectivesAr: [
      "شرح حالة مطلوبة وIdempotency تشغيلًا.",
      "قراءة مخزون وPlaybook Ansible شبكة.",
      "استعمال متغيرات وقوالب Jinja2 تهيئة.",
      "المقارنة Ansible وPuppet وChef وTerraform.",
      "نشر مرحلي تحقق وتراجع آمن.",
    ],
    objectivesEn: [
      "Explain desired state/idempotency operationally.",
      "Read Ansible network inventory/playbook.",
      "Use variables/Jinja2 templates configuration.",
      "Compare Ansible/Puppet/Chef/Terraform.",
      "Staged rollout verification/rollback safely.",
    ],
    explanationAr: [
      "إدارة تهيئة تعلن حالة مطلوبة Desired State نظامًا يطبق فرقًا عن حالي ويتحقق، لا خطوات أوامر عمياء كل مرة. Idempotency تشغيل متكرر نتيجة واحدة بلا تغييرات إضافية إن حالة مطابقة؛ تشغيل ثانٍ يغير أشياء علامة قالب/وحدة غير منضبطة.",
      "Ansible بلا وكيل Agentless يتصل SSH/API من محطة تحكم، مخزون Inventory أجهزة ومجموعات ومتغيرات، وPlaybook مهام YAML ووحدات Modules شبكة، وقوالب Jinja2 تولد تهيئة بمتغيرات جهاز/قسم. أسرار Ansible Vault/خزنة خارجية لا نص قالب.",
      "Puppet وChef تاريخيًا وكلاء/نماذج حالة مطلوبة خوادم، Terraform بنية تحتية ككود موارد سحابة/شبكة حالة وخطط Plan قبل تطبيق. أدوات أدوار متداخلة لا أسماء متنافسة فقط؛ CCNA يعرف Ansible عمليًا وبقية تعرفًا.",
      "نشر آمن: قالب مختبر وفحص وضع Check/Diff ومراجعة Git وجهاز واحد ثم مجموعة وكل وتحقق أوامر عرض وتراجع نسخة. أتمتة بلا Diff أعمى على إنتاج مخاطرة قالب منتشرة.",
    ],
    explanationEn: [
      "Configuration management declares desired state system applies difference from current verifies, not blind command steps every time. Idempotency repeated run one result no extra changes if state matches; second run changing things undisciplined template/module sign.",
      "Ansible agentless connects SSH/API control station, inventory devices/groups/variables, YAML playbook tasks/network modules, Jinja2 templates generate config device/department variables. Secrets Ansible Vault/external vault not template plaintext.",
      "Puppet/Chef historically agents/desired-state server models; Terraform infrastructure-as-code cloud/network resources state/plan before apply. Overlapping roles not merely competing names; CCNA knows Ansible practically, rest recognition.",
      "Safe rollout lab template, check/diff mode, Git review, one device then group/all, show-command verification, version rollback. Automation no diff blind production spread-template risk.",
    ],
    sections: [
      {
        title: { ar: "Playbook VLAN شركة", en: "Company VLAN playbook" },
        paragraphs: {
          ar: [
            "مخزون محوّلات وصول ومتغيرات VLANs وPlaybook يضمن VLAN15 اسمًا ومنافذ وصفًا بلا حذف غير مقصود. وضع فحص يعرض فرقًا قبل تطبيق إنتاجي، وتشغيل ثانٍ بلا تغييرات إثبات Idempotency.",
            "قالب Jinja2 يولد أوامر/تهيئة بمتغيرات جهاز فيقل نسخ يدوي، ومراجعة قالب كشيفرة اختبارًا وأمنًا وسرية.",
          ],
          en: [
            "Access-switch inventory/VLAN variables/playbook ensures VLAN15 name/ports description no unintended deletion. Check mode shows diff before production apply; second run no changes proves idempotency.",
            "Jinja2 template generates commands/config device variables reducing manual copy; template review as code testing/security/secrets.",
          ],
        },
        code: {
          language: "text",
          snippet:
            '# inventory.yml\naccess_switches:\n  hosts:\n    HQ-ASW1:\n    HQ-ASW2:\n  vars:\n    marketing_vlan: 15\n\n# playbook.yml\n- hosts: access_switches\n  gather_facts: false\n  tasks:\n    - name: Ensure marketing VLAN\n      cisco.ios.ios_vlans:\n        config:\n          - vlan_id: "{{ marketing_vlan }}"\n            name: MARKETING\n            state: active\n        state: merged',
          expectedOutput:
            "$ ansible-playbook playbook.yml\nTASK [Ensure marketing VLAN] ← changed على HQ-ASW1 وHQ-ASW2\nإعادة التشغيل ← ok بلا changed (حالة مطلوبة محققة)",
          explanation: {
            ar: "مخزون وPlaybook حالة مطلوبة VLAN بلا أوامر عمياء.",
            en: "Inventory/desired-state VLAN playbook no blind commands.",
          },
        },
        table: {
          title: {
            ar: "أدوات إدارة تهيئة أدوار",
            en: "Config-management tool roles",
          },
          headers: {
            ar: ["أداة", "نموذج", "موضع قوة"],
            en: ["Tool", "Model", "Strength"],
          },
          rows: [
            {
              cellsAr: [
                "Ansible",
                "بلا وكيل SSH/API YAML",
                "شبكة وخوادم بداية سريعة",
              ],
              cellsEn: [
                "Ansible",
                "Agentless SSH/API YAML",
                "Network/servers fast start",
              ],
            },
            {
              cellsAr: [
                "Puppet",
                "وكيل/حالة مطلوبة",
                "أسطول خوادم كبير امتثال",
              ],
              cellsEn: [
                "Puppet",
                "Agent/desired state",
                "Large server fleet compliance",
              ],
            },
            {
              cellsAr: [
                "Chef",
                "وكيل/وصفات Ruby تاريخيًا",
                "تهيئة خوادم برمجية",
              ],
              cellsEn: [
                "Chef",
                "Agent/Ruby recipes historically",
                "Programmatic server config",
              ],
            },
            {
              cellsAr: [
                "Terraform",
                "حالة وخطة موارد",
                "بنية سحابة/شبكة إعلانية",
              ],
              cellsEn: [
                "Terraform",
                "State/resource plan",
                "Declarative cloud/network infrastructure",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: Check/Diff قبل تطبيق",
            en: "Tip: check/diff before apply",
          },
          body: {
            ar: "فرق معروض مراجع يمنع قالبًا مفاجئ إنتاجًا.",
            en: "Reviewed displayed diff prevents surprise production template.",
          },
        },
      },
      {
        title: {
          ar: "متغيرات وقوالب وأسرار",
          en: "Variables/templates/secrets",
        },
        paragraphs: {
          ar: [
            "متغيرات مجموعة أقسام وجهاز منافذ ومصدر حقيقة Git، وقالب واحد يولد تهيئات متسقة. سر كلمة/رمز Vault مشفر أو خزنة خارجية ومرجع اسم فقط بيانات منشورة.",
            "قالب بلا اختبار بيانات حافة: VLAN مفقودة ومنفذ غائب واسم طويل. اختبارات قالب وفحص مخطط قبل شبكة.",
          ],
          en: [
            "Group department/device port variables Git source truth, one template consistent configs. Password/token secret encrypted Vault/external vault name reference only published data.",
            "Template edge-data testing missing VLAN/absent port/long name. Template tests/schema check before network.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "{# Jinja2 template #}\nvlan {{ marketing_vlan }}\n name MARKETING\ninterface {{ marketing_port }}\n switchport mode access\n switchport access vlan {{ marketing_vlan }}\n description Marketing access",
          expectedOutput:
            "بعد التصيير بقيم marketing_vlan=15 ومنفذ Gi0/5:\nvlan 15 / name MARKETING\ninterface Gi0/5 / switchport access vlan 15",
          explanation: {
            ar: "قالب Jinja2 متغيرات VLAN ومنفذ تهيئة متسقة.",
            en: "Jinja2 template VLAN/port variables consistent config.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سر قالب منشور",
            en: "Warning: published template secret",
          },
          body: {
            ar: "كلمة/رمز Git تسرب كامل ولو حذف لاحقًا تاريخ يبقى.",
            en: "Git password/token complete leak deletion history remains.",
          },
        },
      },
      {
        title: { ar: "نشر مرحلي وتراجع", en: "Staged rollout/rollback" },
        paragraphs: {
          ar: [
            "جهاز مختبر ثم محوّل وصول واحد إنتاجي منخفض أثر ثم مجموعة ثم كل، تحقق show وحركة مستخدم ومراقبة بين مراحل. فشل مرحلة يوقف انتشارًا ويرجع نسخة قالب/تهيئة سابقة موثقة.",
            "نافذة تغيير ومالك وتواصل وتراجع معيار قرار مسبق: فقد إدارة/حركة نسبة/زمن. قرار تراجع تحت ضغط بلا معيار جدل.",
          ],
          en: [
            "Lab device then one low-impact production access switch then group/all, show/user-traffic/monitoring verification between stages. Stage failure stops spread rolls back previous template/config documented.",
            "Change window/owner/communication/rollback pre-decided criteria management/traffic loss/time. Rollback decision pressure no criteria argument.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Rollout: lab -> check/diff -> 1 switch -> verify -> group -> verify -> all\nRollback trigger pre-agreed; previous Git version + config backup ready",
          expectedOutput:
            "مختبر ← فحص diff ← مبدّل واحد وتحقق ← مجموعة وتحقق ← الكل\nعند محفّز التراجع: نسخة Git السابقة ونسخة الإعداد جاهزتان",
          explanation: {
            ar: "نشر مرحلي تحقق معيار تراجع مسبق.",
            en: "Staged rollout verification pre-agreed rollback criteria.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تشغيل ثانٍ تغييرات إنذار",
            en: "Note: second-run changes warning",
          },
          body: {
            ar: "Idempotency مكسورة قالب/وحدة تحتاج إصلاحًا قبل توسع.",
            en: "Broken idempotency template/module fix before scale.",
          },
        },
      },
      {
        title: {
          ar: "Idempotency بيدك: تشغيل ثانٍ بلا تغيير",
          en: "Idempotency by hand: a second run with no change",
        },
        paragraphs: {
          ar: [
            "خاصية Idempotency تعني أن تطبيق نفس الحالة المطلوبة مرتين يعطي نتيجة مرة واحدة: تشغيل Playbook ثانٍ يقرر «لا تغيير» بدل إعادة إنشاء أو كسر. في الكود محاكاة بسيطة: حالة حالية تقارن بمطلوبة، فتُنشأ الناقصة فقط، والتشغيل الثاني صفر تغييرات. هذه الخاصية تجعل الأتمتة آمنة للجدولة والمراجعة؛ سكربت يضيف سطرًا كل تشغيل يراكم فوضى، وحالة مطلوبة معلنة تتقارب دائمًا لنفس النقطة.",
            "ونشر مرحلي يحمي الإنتاج: مجموعة تجريبية صغيرة، فحص صحة آلي، ثم تعميم، وتراجع جاهز بإصدار تهيئة سابق. متغيرات لكل موقع وقوالب تولّد تهيئة جهاز من بيانات مصدر الحقيقة، وأسرار في خزنة مشفرة لا في ملفات نصية داخل Git. وكل تشغيل بسجل: ماذا تغير على أي جهاز ومتى وبيد من. إدارة تهيئة ناضجة تجعل سؤال «لماذا هذا الجهاز مختلف؟» قابلًا للإجابة بفروق إصدارات، لا بذاكرة مهندس غائب.",
          ],
          en: [
            "Idempotency means applying the same desired state twice gives the result of once: a second playbook run reports 'no change' instead of recreating or breaking. The code's simple simulation: current state compared with desired, only missing items created, second run zero changes. This property makes automation safe to schedule and review; a script adding a line every run accumulates chaos, while declared desired state always converges to the same point.",
            "Staged rollout protects production: a small pilot group, automated health check, then general rollout, with rollback ready via a previous configuration version. Per-site variables and templates generate device configuration from source-of-truth data, and secrets live in an encrypted vault, not text files in Git. Every run is logged: what changed on which device, when, and by whom. Mature configuration management makes 'why is this device different?' answerable by version diffs, not an absent engineer's memory.",
          ],
        },
        code: {
          language: "python",
          snippet: "current = {10: \"employees\", 20: \"voice\"}\ndesired = {10: \"employees\", 20: \"voice\", 30: \"guests\"}\n\ndef apply(current, desired):\n    changes = []\n    for vid, name in desired.items():\n        if current.get(vid) != name:\n            current[vid] = name\n            changes.append(f\"vlan {vid} {name}\")\n    return changes\n\nprint(\"run 1:\", apply(current, desired))\nprint(\"run 2:\", apply(current, desired), \"(idempotent)\")",
          explanation: {
            ar: "التشغيل الأول ينشئ VLAN الناقصة فقط، والثاني صفر تغييرات، فتثبت Idempotency عمليًا لا تعريفًا.",
            en: "The first run creates only the missing VLAN and the second zero changes, proving idempotency practically, not definitionally.",
          },
          expectedOutput: "run 1: ['vlan 30 guests']\nrun 2: [] (idempotent)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أوامر عمياء بلا حالة مطلوبة",
          en: "Mistake: blind commands no desired state",
        },
        body: {
          ar: "تكرار يغير ويكسر بلا تحقق فرق.",
          en: "Repeat changes/breaks no diff verification.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: سر Git قالب", en: "Mistake: Git template secret" },
        body: {
          ar: "تسرب تاريخي كامل ولو حذف.",
          en: "Complete historical leak despite deletion.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نشر كل أجهزة دفعة أولى",
          en: "Mistake: all devices first rollout",
        },
        body: {
          ar: "انفجار قالب بلا مرحلة/تراجع.",
          en: "Template blast no staging/rollback.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Playbook منفذ آمن",
          en: "Exercise: safe port playbook",
        },
        prompt: {
          ar: "اكتب مهام Ansible تصف منفذًا وصول VLAN10 وصفًا وأمن منفذ حد2 بلا حذف تهيئات أخرى، وضع فحص وتشغيل ثانٍ متوقع.",
          en: "Write Ansible tasks access port VLAN10 description/port-security max2 no deleting other config, check mode/second-run expectation.",
        },
        requirements: {
          ar: ["حالة مطلوبة merged لا replaced شامل.", "Idempotency مذكورة."],
          en: ["Desired merged not blanket replaced.", "Idempotency stated."],
        },
        hint: {
          ar: "وحدات شبكة حالة لا أوامر خام كل مرة.",
          en: "Network modules state not raw commands every time.",
        },
        solution: {
          language: "text",
          code: "- hosts: access_switches\n  tasks:\n    - name: Ensure access port policy\n      cisco.ios.ios_l2_interfaces:\n        config:\n          - name: GigabitEthernet0/5\n            mode: access\n            access:\n              vlan: 10\n        state: merged\n# --check --diff first; second run should report no changes",
          explanation: {
            ar: "حالة مطلوبة مدمجة فحص وتكرار بلا تغيير.",
            en: "Merged desired state check repeat no change.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختر أداة", en: "Exercise: choose tool" },
        prompt: {
          ar: "اختر Ansible/Puppet/Chef/Terraform: تهيئة محوّلات SSH، موارد سحابة خطة حالة، أسطول خوادم امتثال وكيل. علل دورًا.",
          en: "Choose Ansible/Puppet/Chef/Terraform switch SSH config, cloud resources state plan, server fleet agent compliance. Justify role.",
        },
        requirements: {
          ar: ["بلا وكيل شبكة مذكور.", "خطة حالة بنية مذكورة."],
          en: [
            "Agentless network stated.",
            "Infrastructure state plan stated.",
          ],
        },
        hint: {
          ar: "Ansible شبكة Terraform موارد Puppet/Chef خوادم.",
          en: "Ansible network Terraform resources Puppet/Chef servers.",
        },
        solution: {
          language: "text",
          code: "Switches Ansible agentless SSH/YAML\nCloud resources Terraform state/plan/apply\nServer fleet Puppet/Chef desired-state agent compliance",
          explanation: {
            ar: "أداة بدور نموذج لا شهرة.",
            en: "Tool by model role not fame.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حالة مطلوبة فرق يطبق ويتحقق لا أوامر عمياء.",
      "Idempotency تكرار بلا تغيير إضافي.",
      "Ansible بلا وكيل مخزون Playbook قوالب Jinja2.",
      "Terraform موارد حالة وخطة وPuppet/Chef خوادم.",
      "فحص/فرق مرحلي تراجع نشر آمن.",
    ],
    takeawaysEn: [
      "Desired state diff applies/verifies not blind commands.",
      "Idempotency repeat no extra change.",
      "Ansible agentless inventory/playbook/Jinja2 templates.",
      "Terraform resources state/plan Puppet/Chef servers.",
      "Check/diff staged rollback safe rollout.",
    ],
    glossary: [
      {
        term: "Ansible",
        definition: {
          ar: "أتمتة بلا وكيل SSH/API YAML.",
          en: "Agentless SSH/API YAML automation.",
        },
      },
      {
        term: "Desired State",
        definition: {
          ar: "حالة مطلوبة نظام يطبق فرقها.",
          en: "Desired state system applies difference.",
        },
      },
      {
        term: "Idempotency",
        definition: {
          ar: "تكرار تشغيل نتيجة واحدة بلا تغيير إضافي.",
          en: "Repeat run one result no extra change.",
        },
      },
      {
        term: "Playbook",
        definition: {
          ar: "دفتر مهام Ansible YAML مرتبة.",
          en: "Ordered Ansible YAML task book.",
        },
      },
      {
        term: "Jinja2",
        definition: {
          ar: "قوالب توليد تهيئة متغيرات.",
          en: "Variable config generation templates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA Ansible desired state\n# inventory + playbook + Jinja2 templates\n# --check --diff -> staged rollout -> verify -> rollback ready",
    quiz: [
      {
        questionAr: "Idempotency تعني:",
        questionEn: "Idempotency means:",
        optionsAr: [
          "تشغيل أسرع كل مرة",
          "حذف تهيئة",
          "تكرار بلا تغيير إضافي حالة مطابقة",
          "وكيل كل جهاز",
        ],
        optionsEn: [
          "Faster every run",
          "Delete config",
          "Repeat no extra change state matches",
          "Agent every device",
        ],
        answer: 2,
        explanationAr: "نتيجة واحدة تشغيلات متكررة.",
        explanationEn: "One result repeated runs.",
      },
      {
        questionAr: "Ansible اتصاله غالبًا:",
        questionEn: "Ansible connection usually:",
        optionsAr: [
          "وكيل إجباري",
          "Telnet فقط",
          "وحدة تحكم فيزيائية",
          "بلا وكيل SSH/API",
        ],
        optionsEn: [
          "Mandatory agent",
          "Telnet only",
          "Physical console",
          "Agentless SSH/API",
        ],
        answer: 3,
        explanationAr: "محطة تحكم تتصل أجهزة مباشرة.",
        explanationEn: "Control station connects devices directly.",
      },
      {
        questionAr: "Terraform قوتها:",
        questionEn: "Terraform strength:",
        optionsAr: [
          "موارد بنية حالة وخطة قبل تطبيق",
          "قوالب منفذ فقط",
          "سجلات Syslog",
          "مصادقة WLAN",
        ],
        optionsEn: [
          "Infrastructure resources state/plan before apply",
          "Port templates only",
          "Syslog",
          "WLAN authentication",
        ],
        answer: 0,
        explanationAr: "إعلاني موارد خطة حالة.",
        explanationEn: "Declarative resources state plan.",
      },
      {
        questionAr: "نشر قالب آمن يبدأ:",
        questionEn: "Safe template rollout starts:",
        optionsAr: [
          "كل شبكة",
          "مختبر وفحص/فرق وجهاز واحد مرحليًا",
          "حذف نسخ",
          "سر Git",
        ],
        optionsEn: [
          "Whole network",
          "Lab check/diff one device staged",
          "Delete backups",
          "Git secret",
        ],
        answer: 1,
        explanationAr: "انفجار يضبط مراحل تحقق.",
        explanationEn: "Blast staged verification controlled.",
      },
    ],
  },
];
