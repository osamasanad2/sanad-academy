import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "vulnerability-management-slas",
    titleAr: "إدارة الثغرات واتفاقيات مستوى الخدمة SLA: من الصفر",
    titleEn: "Vulnerability Management and SLAs: From Zero",
    summaryAr:
      "اكتشاف الثغرات نصف العمل؛ إصلاحها بمواعيد ملزمة وقياس صادق نصفه الآخر. إدارة الثغرات (Vulnerability Management) دورة جرد وفرز وإصلاح وتحقق، واتفاقية مستوى الخدمة (Service Level Agreement, SLA) مواعيد قصوى بحسب خطورة واستغلال. تتعلم بناء الدورة ومؤشراتها واستثناءاتها المحكومة.",
    summaryEn:
      "Finding vulnerabilities is half the work; fixing them by binding deadlines with honest measurement is the other half. Vulnerability management is an inventory, triage, fix, and verify cycle, and a service level agreement (SLA) sets maximum timelines by severity and exploitation. You learn building the cycle, its metrics, and governed exceptions.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    prerequisitesAr: [
      "دروس SCA وفحص الصور ودرجات CVSS وقوائم الاستغلال.",
      "درس فرز النتائج وتصنيفها حقيقية وكاذبة ومقبولة.",
    ],
    prerequisitesEn: [
      "SCA and image-scanning lessons, CVSS scores, and exploitation lists.",
      "Findings triage: true, false, and accepted classification.",
    ],
    objectivesAr: [
      "بناء دورة إدارة ثغرات: جرد وفرز وإصلاح وتحقق وقياس.",
      "صياغة SLA بمواعيد خطورة واستغلال وقابلية وصول.",
      "حساب مؤشرات: زمن إصلاح وامتثال SLA ودين مفتوح.",
      "إدارة استثناءات ومخاطر مقبولة بمهلة ومالك ومراجعة.",
      "أتمتة تذاكر وتصعيد عند تجاوز مواعيد بلا مطاردة يدوية.",
    ],
    objectivesEn: [
      "Build a vulnerability cycle: inventory, triage, fix, verify, measure.",
      "Draft SLAs with timelines by severity, exploitation, and reachability.",
      "Compute metrics: time to fix, SLA compliance, open debt.",
      "Govern exceptions and accepted risk with deadline, owner, and review.",
      "Automate ticketing and escalation on deadline breach without manual chasing.",
    ],
    explanationAr: [
      "إدارة الثغرات (Vulnerability Management) ليست تقرير فحص شهريًا يقرأ وينسى، بل دورة تشغيل مستمرة: جرد أصول ومكونات تعرف ما عندك، فحص دوري وحدثي عند إعلان ثغرات كبرى، فرز بخطورة واستغلال وسياق وصول، إصلاح بمالك وموعد، تحقق بإعادة فحص يثبت الإغلاق، وقياس يظهر التقدم والدين بصدق. كسر أي حلقة — جرد ناقص أو إصلاح بلا تحقق — يحول الدورة لمسرحية تقارير.",
      "اتفاقية مستوى الخدمة (Service Level Agreement, SLA) هنا مواعيد إصلاح قصوى ملزمة داخليًا: مستغلة فعليًا مكشوفة خلال أيام، حرجة خلال أسبوعين، عالية خلال شهر، بحسب سياق منتجك ومخاطرك — أرقام تصممها وتقيس امتثالها لا تنسخها مقدسة. SLA بلا مالك وتصعيد عند تجاوز أمنية مكتوبة؛ وSLA مستحيلة التحقيق تعلم الفريق تجاهل المواعيد كلها. واقعية ملزمة قابلة للقياس هي الصيغة.",
      "والاستثناءات جزء محكوم لا ثقب: ثغرة بلا إصلاح بعد، أو إصلاح كاسر يحتاج ترحيلًا، تصنف مخاطرة مقبولة بقرار مكتوب ومالك ومهلة مراجعة وإجراءات تعويضية كعزل شبكي أو قاعدة كشف تشغيل. دين ثغرات مرئي مصنف بمواعيد أأمن بمراحل من صفر مدعى يخفي مفاجآت.",
    ],
    explanationEn: [
      "Vulnerability management is not a monthly scan report read and forgotten, but a continuous operating cycle: asset and component inventory knowing what you have, periodic and event-driven scanning when major flaws announce, triage by severity, exploitation, and reachability context, fixing with owner and date, verification by rescan proving closure, and measurement showing progress and debt honestly. Breaking any link — incomplete inventory or fixing without verification — turns the cycle into report theater.",
      "A service level agreement (SLA) here is binding internal maximum fix timelines: actively exploited and exposed within days, critical within two weeks, high within a month, by your product context and risk — numbers you design and measure compliance against, not copy as sacred. An SLA without owner and breach escalation is a written wish; an impossible SLA teaches ignoring all deadlines. Realistic, binding, measurable is the formula.",
      "Exceptions are a governed part, not a hole: a flaw with no fix yet, or a breaking fix needing migration, is classified accepted risk with written decision, owner, review deadline, and compensating measures like network isolation or a runtime detection rule. Visible classified vulnerability debt with dates is far safer than a claimed zero hiding surprises.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: SLA وحساب امتثال بيدك",
          en: "From zero: SLA and compliance calculation by hand",
        },
        paragraphs: {
          ar: [
            "صمم SLA بسيطة بأربع درجات ثم احسب امتثال فريق من بيانات إصلاح: كم ثغرة أغلقت داخل موعدها وكم تجاوزت وبأي خطورة. الأرقام التالية محاكاة مشغّلة فعليًا لتتعلم قراءة المؤشر لا لتقليد مواعيدها حرفيًا؛ مواعيدك تصمم بسياق تعرضك وقدرة فريقك ومتطلبات عملائك.",
            "مؤشر واحد لا يكفي: امتثال عالٍ مع دين حرج قديم واحد مستغل أخطر من امتثال متوسط بلا حرج مفتوح. اقرأ الامتثال والدين الأقدم والأعلى خطورة معًا دائمًا.",
          ],
          en: [
            "Design a simple four-tier SLA then compute team compliance from fix data: how many flaws closed within deadline, how many breached, at what severity. The numbers below are an actually-run simulation to learn reading the metric, not copying its timelines literally; your timelines are designed by exposure context, team capacity, and customer requirements.",
            "One metric never suffices: high compliance with one old exploited critical open is more dangerous than medium compliance with no critical open. Always read compliance, oldest debt, and highest severity together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب امتثال SLA من أيام إصلاح ثغرات بحسب خطورة\nsla_days = {"exploited": 3, "critical": 14, "high": 30, "medium": 90}\nfixes = [("exploited", 2), ("critical", 10), ("critical", 21),\n         ("high", 25), ("high", 40), ("medium", 60)]\nwithin = sum(1 for sev, days in fixes if days <= sla_days[sev])\nprint(f"closed={len(fixes)} within_sla={within} compliance={within/len(fixes):.0%}")\nfor sev, days in fixes:\n    if days > sla_days[sev]:\n        print(f"breach: {sev} took {days}d > SLA {sla_days[sev]}d")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مواعيد قصوى بأربع درجات. (2) ست ثغرات مغلقة بأيام إصلاحها. (3) عد داخل الموعد ونسبة امتثال. (4) تفصيل التجاوزات بخطورتها للتصعيد والتعلم لا للوم.",
            en: "Line by line: (1) maximum timelines in four tiers. (2) six closed flaws with fix days. (3) count within deadline and compliance ratio. (4) breach detail by severity for escalation and learning, not blame.",
          },
          expectedOutput:
            "closed=6 within_sla=4 compliance=67%\nbreach: critical took 21d > SLA 14d\nbreach: high took 40d > SLA 30d",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "SLA واقعية ملزمة خير من مثالية متجاهلة",
            en: "Realistic binding SLA beats ignored perfection",
          },
          body: {
            ar: "مواعيد يستطيع فريقك تحقيقها بجهد حقيقي ثم تشدد تدريجيًا بقياس، لا مواعيد بطولية تنكسر أسبوعيًا فتفقد معناها.",
            en: "Timelines your team can meet with real effort, tightening gradually by measurement — not heroic deadlines breaking weekly and losing meaning.",
          },
        },
      },
      {
        title: {
          ar: "الدورة الكاملة وأتمتة التذاكر والتصعيد",
          en: "The full cycle, ticketing automation, and escalation",
        },
        paragraphs: {
          ar: [
            "كل نتيجة مؤكدة تتحول تذكرة آليًا بمالك مكوّن وموعد SLA وخطورة وسياق استغلال، وتصعيد تنبيهي قبل الموعد وبعده لمالك ثم مدير، وإغلاق لا يقبل إلا بإعادة فحص نظيفة أو استثناء محكوم. أتمتة الإنشاء والتصعيد تحرر البشر للفرز والإصلاح بدل مطاردة جداول يدوية تتقادم فور كتابتها.",
            "وجرد الأصول أساس الدورة: منتجات وخدمات وصور منشورة ومكونات SBOM لكل إصدار. ثغرة في منتج منسي لا مالك له أخطر ثغراتك، والجرد الناقص يجعل كل مؤشراتك كذبًا مهذبًا.",
          ],
          en: [
            "Every confirmed finding becomes an automated ticket with component owner, SLA date, severity, and exploitation context; reminder escalation before and after deadline to owner then manager; closure accepted only by clean rescan or governed exception. Automating creation and escalation frees humans for triage and fixing instead of chasing manual spreadsheets aging as written.",
            "Asset inventory is the cycle's foundation: products, services, published images, and SBOM components per release. A flaw in a forgotten ownerless product is your most dangerous; incomplete inventory makes all your metrics polite lies.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# دورة إدارة ثغرات تشغيلية — ملخص إيقاع\n# جرد أصول وSBOM محدث دائمًا لكل إصدار منشور\n# فحص مجدول + فحص حدثي عند إعلان ثغرة كبرى مستغلة\n# فرز وتذكرة بمالك وموعد SLA وتصعيد آلي\n# إصلاح وتحقق بإعادة فحص وقياس امتثال ودين أسبوعيًا",
          explanation: {
            ar: "شرح سطرًا سطرًا: جرد أساس، فحص بإيقاعين، فرز وتذاكر محكومة، وإغلاق متحقق منه وقياس دوري. غياب أي سطر يكسر الدورة في موضع معروف قابل للإصلاح.",
            en: "Line by line: inventory foundation, two-rhythm scanning, governed triage and tickets, verified closure and periodic measurement. Any missing line breaks the cycle at a known fixable place.",
          },
          expectedOutput:
            "# مخرجات توضيحية: لوحة امتثال ودين أسبوعية بمالكين\n# تجاوز SLA يصعد آليًا قبل أن يصبح دينًا منسيًا",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "إغلاق تذكرة بلا إعادة فحص ادعاء",
            en: "Closing a ticket without rescan is a claim",
          },
          body: {
            ar: "إصلاح مدعى بلا تحقق قد يكون ناقصًا أو على نسخة غير منشورة. إعادة فحص نظيفة أو استثناء محكوم شرط إغلاق.",
            en: "A claimed fix without verification may be incomplete or on an unpublished copy. Clean rescan or governed exception is the closure condition.",
          },
        },
      },
      {
        title: {
          ar: "استثناءات ومخاطر مقبولة محكومة",
          en: "Governed exceptions and accepted risk",
        },
        paragraphs: {
          ar: [
            "ثغرة بلا إصلاح من مورد، أو إصلاح كاسر يهدد خدمة حرجة: قرار مخاطرة مقبولة مكتوب بمالك أعمال وأمن، مهلة مراجعة، إجراءات تعويضية — عزل، قاعدة كشف، تقليل تعرض — وخطة خروج عند صدور إصلاح أو بديل. استثناء بلا مهلة وتعويض إهمال موثق بختم رسمي.",
            "وراجع الاستثناءات دوريًا بلا رحمة إدارية: كثير منها يبقى بعد زوال سببه لأن لا أحد يملك إنهاءه. انتهاء مهلة يجبر قرارًا جديدًا واعيًا لا استمرارًا صامتًا.",
          ],
          en: [
            "A flaw with no vendor fix, or a breaking fix threatening a critical service: a written accepted-risk decision with business and security owners, review deadline, compensating measures — isolation, detection rule, exposure reduction — and an exit plan when a fix or alternative appears. An exception without deadline and compensation is neglect with an official stamp.",
            "Review exceptions periodically without administrative mercy: many outlive their reason because nobody owns ending them. Deadline expiry forces a fresh conscious decision, not silent continuation.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# سجل مخاطرة مقبولة — حقول إلزامية\n# ثغرة ومكون ومنتج متأثر وخطورة واستغلال وسياق وصول\n# سبب قبول وإجراءات تعويضية ومالك أعمال وأمن\n# مهلة مراجعة وخطة خروج وشرط إنهاء استثناء",
          explanation: {
            ar: "شرح سطرًا سطرًا: وصف خطر كامل، سبب وتعويض ومالكون، ومهلة وخطة خروج. سجل ناقص أي حقل يرفض ويعاد لصاحبه قبل اعتماد الاستثناء.",
            en: "Line by line: full risk description, reason, compensation, and owners, plus deadline and exit plan. A record missing any field is rejected back to its author before exception approval.",
          },
          expectedOutput:
            "# مخرجات توضيحية: استثناء واحد محكوم بمهلة وتعويض\n# انتهاء مهلته يجبر مراجعة وقرارًا جديدًا موثقًا",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الدين المرئي أأمن من صفر مدعى",
            en: "Visible debt is safer than a claimed zero",
          },
          body: {
            ar: "قائمة ثغرات مصنفة بمواعيد ومالكين خطة عمل؛ صفر تقارير غالبًا عمى جرد أو فحص لا كمال أمني.",
            en: "A classified vulnerability list with dates and owners is a work plan; zero reports usually mean inventory or scanning blindness, not security perfection.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "SLA نموذجية قابلة للتكييف بسياقك",
          en: "Sample SLA adaptable to your context",
        },
        headers: {
          ar: ["الدرجة", "موعد أقصى نموذجي", "تصعيد"],
          en: ["Tier", "Sample maximum", "Escalation"],
        },
        rows: [
          {
            cellsAr: ["مستغلة فعليًا ومكشوفة", "3 أيام", "مناوب ومدير فورًا"],
            cellsEn: [
              "Actively exploited and exposed",
              "3 days",
              "On-call and manager immediately",
            ],
          },
          {
            cellsAr: [
              "حرجة قابلة للإصلاح",
              "14 يومًا",
              "مالك ثم مدير قبل الموعد",
            ],
            cellsEn: [
              "Fixable critical",
              "14 days",
              "Owner then manager before deadline",
            ],
          },
          {
            cellsAr: ["عالية", "30 يومًا", "تذكير وتصعيد عند تجاوز"],
            cellsEn: ["High", "30 days", "Reminder and breach escalation"],
          },
          {
            cellsAr: ["متوسطة", "90 يومًا", "تجميع مع تحديثات مجدولة"],
            cellsEn: ["Medium", "90 days", "Grouped with scheduled updates"],
          },
          {
            cellsAr: ["منخفضة", "مع ترقيات دورية", "مراجعة ربعية للدين"],
            cellsEn: ["Low", "With periodic upgrades", "Quarterly debt review"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "SLA بلا مالك وتصعيد",
          en: "SLA with no owner or escalation",
        },
        body: {
          ar: "مواعيد مكتوبة لا يطاردها نظام ولا يملكها شخص أمنيات. تذكرة بمالك وتصعيد آلي قبل الموعد وبعده.",
          en: "Written deadlines no system chases and nobody owns are wishes. Tickets with owners and automated escalation before and after deadline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قياس امتثال وحده وإخفاء دين حرج قديم",
          en: "Measuring compliance alone, hiding old critical debt",
        },
        body: {
          ar: "نسبة جميلة تخفي ثغرة مستغلة واحدة مفتوحة شهورًا. اقرأ امتثالًا وأقدم دين وأعلى خطورة معًا.",
          en: "A pretty ratio hides one exploited flaw open for months. Read compliance, oldest debt, and highest severity together.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استثناءات بلا مهلة وتعويض",
          en: "Exceptions without deadline or compensation",
        },
        body: {
          ar: "قبول مخاطرة أبدي بلا إجراءات مخففة إهمال مختوم. مهلة ومالك وتعويض وخطة خروج إلزامية.",
          en: "Eternal risk acceptance without mitigating measures is stamped neglect. Deadline, owner, compensation, and exit plan mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم SLA لمنتجين مختلفين",
          en: "Design SLAs for two different products",
        },
        prompt: {
          ar: "منتج دفع مكشوف للإنترنت وأداة داخلية معزولة: صمم SLA لكل منهما بمواعيد وتصعيد ومبرر اختلاف، وحدد مؤشرات قياس أسبوعية.",
          en: "An internet-exposed payment product and an isolated internal tool: design an SLA for each with timelines, escalation, and difference justification, plus weekly metrics.",
        },
        requirements: {
          ar: [
            "مواعيد مبررة بتعرض واستغلال",
            "تصعيد ومالكون محددون",
            "مؤشرات امتثال ودين وأقدم مفتوح",
          ],
          en: [
            "Timelines justified by exposure and exploitation",
            "Defined escalation and owners",
            "Compliance, debt, and oldest-open metrics",
          ],
        },
        hint: {
          ar: "تعرض دفع مباشر يبرر أيامًا للمستغلة؛ أداة معزولة تمنح أسابيع لكن لا إهمالًا أبديًا بلا موعد.",
          en: "Direct payment exposure justifies days for exploited flaws; an isolated tool allows weeks but never dateless neglect.",
        },
        solution: {
          language: "text",
          code: "# دفع مكشوف: مستغلة 48 ساعة، حرجة 7 أيام، تصعيد فوري\n# داخلي معزول: مستغلة 14 يومًا، حرجة 30 يومًا، تصعيد أسبوعي\n# قياس مشترك: امتثال وأقدم دين حرج وعدد تجاوزات بمالكين",
          explanation: {
            ar: "اختلاف SLA بسياق تعرض نضج لا تساهل؛ الموعد الموحد الأعمى إما مرهق للمعزول أو بطيء قاتل للمكشوف.",
            en: "SLA differing by exposure context is maturity, not leniency; a blind uniform deadline either burdens the isolated or fatally slows the exposed.",
          },
        },
      },
      {
        title: {
          ar: "سجل مخاطرة مقبولة كامل",
          en: "Complete accepted-risk record",
        },
        prompt: {
          ar: "ثغرة حرجة بلا إصلاح مورد في خدمة فوترة: اكتب سجل مخاطرة مقبولة كامل الحقول بتعويض ومهلة وخطة خروج ومالكين.",
          en: "A critical flaw with no vendor fix in a billing service: write a complete accepted-risk record with compensation, deadline, exit plan, and owners.",
        },
        requirements: {
          ar: [
            "وصف خطر وسياق وصول واستغلال",
            "تعويض: عزل وكشف وتقليل تعرض",
            "مهلة وخطة خروج ومالكا أعمال وأمن",
          ],
          en: [
            "Risk description with reachability and exploitation context",
            "Compensation: isolation, detection, exposure reduction",
            "Deadline, exit plan, business and security owners",
          ],
        },
        hint: {
          ar: "تعويض حقيقي يقلل احتمالًا أو أثرًا قابلًا للوصف، لا عبارة «نراقب الوضع» بلا إجراء.",
          en: "Real compensation describabably reduces likelihood or impact, not a 'we are monitoring' phrase with no action.",
        },
        solution: {
          language: "text",
          code: "# خدمة فوترة، ثغرة حرجة بلا إصلاح، وصول داخلي فقط لا إنترنت\n# تعويض: عزل شبكي وقاعدة كشف تشغيل وحظر مسار استغلال معروف\n# مهلة 30 يومًا أو صدور إصلاح أيهما أول، مالكا أعمال وأمن موقعان",
          explanation: {
            ar: "السجل الكامل يحول قبول مخاطرة من تجاهل صامت لقرار أعمال وأمن مشترك قابل للمراجعة والإنهاء.",
            en: "A complete record turns risk acceptance from silent ignoring into a joint business-security decision, reviewable and terminable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إدارة الثغرات دورة جرد وفحص وفرز وإصلاح وتحقق وقياس لا تقرير منسي.",
      "SLA مواعيد واقعية ملزمة بخطورة واستغلال ووصول، بمالك وتصعيد آلي.",
      "اقرأ امتثالًا ودينًا أقدم وأعلى خطورة معًا لا نسبة جميلة وحدها.",
      "إغلاق بتحقق إعادة فحص أو استثناء محكوم بمهلة وتعويض وخطة خروج.",
      "دين مرئي مصنف بمواعيد أأمن من صفر مدعى يخفي عمى جرد وفحص.",
    ],
    takeawaysEn: [
      "Vulnerability management is an inventory, scan, triage, fix, verify, measure cycle, not a forgotten report.",
      "SLAs are realistic binding timelines by severity, exploitation, and reachability, with owners and automated escalation.",
      "Read compliance, oldest debt, and highest severity together, never a pretty ratio alone.",
      "Closure by rescan verification or governed exception with deadline, compensation, and exit plan.",
      "Visible classified debt with dates is safer than a claimed zero hiding inventory and scanning blindness.",
    ],
    glossary: [
      {
        term: "Vulnerability Management",
        termAr: "إدارة الثغرات",
        definition: {
          ar: "دورة جرد وفحص وفرز وإصلاح وتحقق وقياس مستمرة.",
          en: "Continuous inventory, scan, triage, fix, verify, and measure cycle.",
        },
      },
      {
        term: "SLA",
        termAr: "اتفاقية مستوى الخدمة",
        definition: {
          ar: "مواعيد إصلاح قصوى ملزمة بحسب خطورة واستغلال.",
          en: "Binding maximum fix timelines by severity and exploitation.",
        },
      },
      {
        term: "Accepted Risk",
        termAr: "المخاطرة المقبولة",
        definition: {
          ar: "قرار مكتوب بتحمل خطر بمهلة وتعويض وخطة خروج.",
          en: "Written decision bearing a risk with deadline, compensation, exit plan.",
        },
      },
      {
        term: "Compensating Control",
        termAr: "الإجراء التعويضي",
        definition: {
          ar: "ضابط بديل يقلل خطر ثغرة لا تصلح بعد كعزل وكشف.",
          en: "Alternative control reducing an unfixable flaw's risk, like isolation and detection.",
        },
      },
      {
        term: "Vulnerability Debt",
        termAr: "دين الثغرات",
        definition: {
          ar: "ثغرات مفتوحة متراكمة بمواعيد ومالكين أو بلا حوكمة.",
          en: "Accumulated open vulnerabilities with dates and owners, or ungoverned.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# امتثال SLA وتجاوزات بحسب خطورة\nsla = {"exploited": 3, "critical": 14, "high": 30, "medium": 90}\nfixes = [("exploited", 2), ("critical", 10), ("critical", 21), ("high", 25), ("high", 40), ("medium", 60)]\nwithin = sum(1 for sev, d in fixes if d <= sla[sev])\nprint(f"closed={len(fixes)} within_sla={within} compliance={within/len(fixes):.0%}")\nfor sev, d in fixes:\n    if d > sla[sev]:\n        print(f"breach: {sev} {d}d > {sla[sev]}d")\n# المخرجات الحرفية عند التشغيل:\n# closed=6 within_sla=4 compliance=67%\n# breach: critical 21d > 14d\n# breach: high 40d > 30d',
    quiz: [
      {
        questionAr: "دورة إدارة ثغرات سليمة تنتهي ب:",
        questionEn: "A sound vulnerability cycle ends with:",
        optionsAr: [
          "تحقق بإعادة فحص وقياس امتثال ودين",
          "تقرير فحص يرسل وينسى، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "حذف نتائج قديمة من النظام، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "إعلان صفر ثغرات دائمًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Rescan verification and compliance/debt measurement",
          "A scan report sent and forgotten in all cases and contexts without any exception",
          "Deleting old findings from the system whatever the system size or runtime environment",
          "Always announcing zero vulnerabilities as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "إغلاق متحقق منه وقياس صادق يميزان دورة تشغيل من مسرحية تقارير.",
        explanationEn:
          "Verified closure and honest measurement distinguish an operating cycle from report theater.",
      },
      {
        questionAr: "SLA نافذة تحتاج أساسًا:",
        questionEn: "An effective SLA fundamentally needs:",
        optionsAr: [
          "مواعيد بطولية مستحيلة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "مالكًا وتصعيدًا آليًا ومواعيد واقعية ملزمة قابلة للقياس",
          "توقيع قسم تسويق فقط، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "إخفاء تجاوزات عن الإدارة، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Impossible heroic deadlines in all cases and contexts without any exception",
          "Owners, automated escalation, and realistic binding measurable timelines",
          "Marketing signature only whatever the system size or runtime environment",
          "Hiding breaches from management as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "بلا مالك وتصعيد أمنية مكتوبة، وباستحالة تعليم تجاهل جماعي للمواعيد.",
        explanationEn:
          "Without owner and escalation it is a written wish; impossibility teaches collective deadline ignoring.",
      },
      {
        questionAr: "امتثال SLA عالٍ مع ثغرة مستغلة قديمة مفتوحة يعني:",
        questionEn:
          "High SLA compliance with one old exploited flaw open means:",
        optionsAr: [
          "أمانًا ممتازًا بلا قلق، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "إلغاء قياس الامتثال نهائيًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "خطرًا حقيقيًا تخفيه نسبة جميلة؛ اقرأ دينًا أقدم وأعلى خطورة معها",
          "ترقية الفريق فورًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Excellent safety, no worry in all cases and contexts without any exception",
          "Abolish compliance measurement entirely whatever the system size or runtime environment",
          "Real danger hidden by a pretty ratio; read oldest debt and highest severity with it",
          "Promote the team immediately as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "مؤشر واحد أعمى؛ الخطر يسكن أقدم وأعلى دين مفتوح لا متوسط النسب.",
        explanationEn:
          "One metric is blind; danger lives in oldest highest open debt, not ratio averages.",
      },
      {
        questionAr: "مخاطرة مقبولة محكومة تتطلب:",
        questionEn: "Governed accepted risk requires:",
        optionsAr: [
          "صمتًا حتى تنسى، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "موافقة مطور منفرد شفهيًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "حذف الثغرة من تقارير الفحص، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "قرارًا مكتوبًا بمالك ومهلة وتعويض وخطة خروج",
        ],
        optionsEn: [
          "Silence until forgotten in all cases and contexts without any exception",
          "One developer's verbal approval whatever the system size or runtime environment",
          "Deleting the flaw from scan reports as an absolute rule allowing no tuning, graduation, or review",
          "Written decision with owner, deadline, compensation, and exit plan",
        ],
        answer: 3,
        explanationAr:
          "قرار أعمال وأمن مشترك قابل للمراجعة والإنهاء، لا إهمال مختوم بصمت.",
        explanationEn:
          "A joint business-security decision, reviewable and terminable, not neglect stamped in silence.",
      },
    ],
  },
  {
    slug: "supply-chain-attacks-case-studies",
    titleAr: "هجمات سلسلة الإمداد: دراسات حالة ودروس دفاعية من الصفر",
    titleEn:
      "Supply Chain Attacks: Case Studies and Defensive Lessons from Zero",
    summaryAr:
      "هجمات سلسلة الإمداد تخترق منتجك عبر مكوناته وبنائه لا عبر بابك الأمامي. دراسات حالة دفاعية: SolarWinds وLog4Shell وXZ Utils واختراقات حزم، نستخرج منها دروسًا عملية تربط كل حادث بطبقة دفاع من هذا الكورس: جرد وتوقيع ومنشأ وقبول وكشف تشغيل واستجابة.",
    summaryEn:
      "Supply chain attacks breach your product through its components and build, not your front door. Defensive case studies — SolarWinds, Log4Shell, XZ Utils, and package compromises — extract practical lessons linking each incident to a course defense layer: inventory, signing, provenance, admission, runtime detection, and response.",
    duration: "90 دقيقة",
    source: "https://www.cisa.gov/supply-chain",
    prerequisitesAr: [
      "دروس SBOM والتوقيع وإثبات المنشأ والقبول والتشغيل.",
      "فهم أن منتجك يرث ثغرات واختراقات مكوناته وبنائه.",
    ],
    prerequisitesEn: [
      "SBOM, signing, provenance, admission, and runtime lessons.",
      "Understanding your product inherits component and build compromises.",
    ],
    objectivesAr: [
      "شرح أنماط هجوم سلسلة إمداد: مكون وبناء وتوزيع واعتماد.",
      "تحليل دراسات حالة بدروس دفاعية لا إثارة قصصية.",
      "ربط كل حادث بطبقة دفاع من الكورس وحدودها.",
      "بناء قائمة تحقق دفاع سلسلة إمداد لمنتجك.",
      "التمييز بين ثغرة مكون واختراق بناء وانتحال حزمة.",
    ],
    objectivesEn: [
      "Explain supply-chain attack patterns: component, build, distribution, dependency.",
      "Analyze case studies for defensive lessons, not story excitement.",
      "Link each incident to a course defense layer and its limits.",
      "Build a supply-chain defense checklist for your product.",
      "Distinguish component flaw, build compromise, and package impersonation.",
    ],
    explanationAr: [
      "هجوم سلسلة الإمداد (Supply Chain Attack) لا يقتحم بابك الأمامي بل يدخل مع مواد بنائك: مكتبة مثقوبة ترث ثغرتها، أنبوب بناء مخترق يحقن خبثًا في منتج شرعي موقع، حزمة منتحلة باسم يشبه مكتبة شهيرة، أو حساب مطور مكتبة يسرق فينشر إصدارًا خبيثًا يثق به الجميع. خطورته مضاعفة ثقة: الضحايا يثبتون الخبث بأنفسهم عبر قنوات تحديث شرعية، والانتشار يصل آلاف العملاء دفعة واحدة.",
      "دراسات الحالة التالية تعليمية دفاعية بأسماء حوادث عامة موثقة، نستخرج منها طبقة دفاع وحدودها لا تفاصيل استغلال. SolarWinds: اختراق بناء حقن بابًا خلفيًا في تحديثات موقعة شرعية — درسه تحصين أنبوب وإثبات منشأ وبناء معزول. Log4Shell: ثغرة حرجة في مكتبة تسجيل منتشرة بكل مكان — درسه SBOM وجرد واستجابة سريعة. XZ Utils: زرع اجتماعي طويل في مشروع مفتوح — درسه مراجعة اعتماديات حرجة وحوكمة مساهمين وفحص سلوك. اختراقات حزم وانتحال أسماء — درسها تثبيت إصدارات وبصمات وفحص تبعيات.",
      "لا طبقة واحدة تنقذ من كل الأنماط: توقيع صادق لقطعة بنيت من شيفرة مخترقة يشهد بصدق على خبث، وSBOM دقيقة لمكون مثقوب توثق خطرًا لا تزيله. الدفاع الناضج طبقات متكاملة وافتراض اختراق جزئي: جرد يعرف، فحص يقلل، بناء محصن يصعب حقنه، توقيع ومنشأ يكشفان عبثًا، قبول يرفض غريبًا، كشف تشغيل يرصد سلوكًا، واستجابة سريعة تحد انتشارًا. هذا الكورس كله كان بناء هذه الطبقات حلقة حلقة.",
    ],
    explanationEn: [
      "A supply chain attack does not storm your front door but enters with your building materials: a vulnerable library whose flaw you inherit, a compromised build pipeline injecting malice into a legitimate signed product, an impersonated package named like a famous library, or a stolen library-maintainer account publishing a malicious release everyone trusts. Its danger is multiplied trust: victims install the malice themselves via legitimate update channels, spreading to thousands of customers at once.",
      "The following case studies are defensive education with documented public incident names, extracting a defense layer and its limits, not exploitation details. SolarWinds: build compromise injecting a backdoor into legitimate signed updates — lesson: pipeline hardening, provenance, isolated build. Log4Shell: critical flaw in a ubiquitous logging library — lesson: SBOM, inventory, fast response. XZ Utils: long social planting in an open project — lesson: critical-dependency review, contributor governance, behavior detection. Package compromises and name impersonation — lesson: version and hash pinning and dependency scanning.",
      "No single layer saves from all patterns: an honest signature on an artifact built from compromised code truthfully attests malice, and an accurate SBOM of a vulnerable component documents danger without removing it. Mature defense is integrated layers assuming partial compromise: inventory knowing, scanning reducing, hardened build resisting injection, signature and provenance exposing tampering, admission rejecting strangers, runtime detection watching behavior, and fast response limiting spread. This whole course built those layers link by link.",
    ],
    sections: [
      {
        title: {
          ar: "حالة SolarWinds: اختراق بناء وتحديث موقّع",
          en: "SolarWinds case: build compromise and signed update",
        },
        paragraphs: {
          ar: [
            "في حادث SolarWinds العام اخترق مهاجمون بيئة بناء منتج مراقبة شبكات وحقنوا بابًا خلفيًا في تحديثات شرعية موقعة وصلت آلاف العملاء عبر قناة التحديث الرسمية. الدرس القاسي: توقيع قطعة يثبت مصدرها لا سلامة بنائها إن اخترق البناء نفسه قبل التوقيع. دفاعات مستهدفة: بناء معزول محصن، إثبات منشأ مفصل، فصل صلاحيات بناء وتوقيع، وكشف تشغيل سلوك شاذ في منتج موثوق.",
            "وحدود صريحة: إثبات منشأ من بناء مخترق قد يوثق خطوات تبدو شرعية. لذلك عزل بناء ومراجعة تغييرات أنبوب وكشف تشغيل طبقات لا بدائل عن بعضها.",
          ],
          en: [
            "In the public SolarWinds incident, attackers compromised a network-monitoring product's build environment and injected a backdoor into legitimate signed updates reaching thousands of customers via the official update channel. The harsh lesson: signing proves origin, not build safety if the build itself was compromised before signing. Targeted defenses: isolated hardened build, detailed provenance, separated build and signing privileges, and runtime detection of anomalous behavior in a trusted product.",
            "Explicit limits: provenance from a compromised build may document seemingly legitimate steps. Hence build isolation, pipeline-change review, and runtime detection are layers, not substitutes.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# درس SolarWinds الدفاعي — خريطة طبقات\n# نمط: اختراق بناء وحقن في تحديث موقّع شرعي\n# دفاعات: بناء معزول محصن + فصل توقيع + إثبات منشأ مفصل\n# كشف: سلوك تشغيل شاذ في منتج موثوق واتصالات غريبة\n# حد: توقيع صادق لا يثبت سلامة بناء مخترق من المنبع",
          explanation: {
            ar: "شرح سطرًا سطرًا: نمط هجوم ودفاعات بناء وتوقيع وكشف وحد صريح لكل طبقة. قراءة حالة بهذه الخريطة تحول قصة مشهورة لمهام دفاعية قابلة للتنفيذ في منتجك.",
            en: "Line by line: attack pattern, build/signing/detection defenses, and an explicit limit per layer. Reading a case with this map turns a famous story into executable defensive tasks for your product.",
          },
          expectedOutput:
            "# مخرجات توضيحية: خريطة درس دفاعي لا تفاصيل استغلال\n# مهام: عزل بناء ومراجعة أنبوب وكشف تشغيل",
        },
        callout: {
          kind: "security",
          title: {
            ar: "ثقة التحديث الشرعي مضاعف انتشار",
            en: "Legitimate-update trust is a spread multiplier",
          },
          body: {
            ar: "قناة تحديث موثوقة مخترقة توزع خبثًا بثقة عملائك وسرعة أتمتتهم. حماية بناء وتوقيع ونشر أولوية قصوى لمنتجات موزعة.",
            en: "A compromised trusted update channel distributes malice with customer trust and automation speed. Build, signing, and release protection is top priority for distributed products.",
          },
        },
      },
      {
        title: {
          ar: "حالتا Log4Shell وXZ: مكون مثقوب وزرع اجتماعي",
          en: "Log4Shell and XZ cases: vulnerable component and social planting",
        },
        paragraphs: {
          ar: [
            "Log4Shell ثغرة تنفيذ عن بعد حرجة في مكتبة تسجيل Java منتشرة في منتجات لا تحصى، كثير منها لا يعرف مالكوه وجودها تبعية متعدية. من ملك SBOM وجرد إصدارات أجاب خلال ساعات وحدّث؛ من لم يملك بحث أسابيع مرعوبًا. الدرس: جرد مكونات محفوظ لكل إصدار واستجابة ثغرة مستغلة بموعد أيام لا شهور.",
            "XZ Utils حادث زرع باب خلفي عبر مساهم اجتماعي صبور كسب ثقة مشروع مفتوح صغير ثم أدخل خبثًا معقدًا اكتشف بالصدفة اليقظة قبل انتشار واسع. دروسه: اعتماديات حرجة صغيرة قد تكون أخطر من شهيرة، حوكمة مساهمين ومراجعة تغييرات بناء واختبارات سلوك، ودعم مشاريع مفتوحة تعتمد عليها منتجاتك بدل استهلاكها مجانًا بصمت.",
          ],
          en: [
            "Log4Shell was a critical remote-execution flaw in a Java logging library spread through countless products, many owners unaware it was a transitive dependency. Whoever held SBOMs and release inventories answered within hours and updated; whoever did not searched frightened for weeks. Lesson: per-release component inventory and exploited-flaw response in days, not months.",
            "The XZ Utils incident planted a backdoor via a patient social contributor who gained a small open project's trust then introduced complex malice discovered by vigilant chance before wide spread. Lessons: small critical dependencies can outrank famous ones in danger; contributor governance, build-change review, behavior tests, and supporting open projects your products depend on instead of silently consuming them free.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# درسا Log4Shell وXZ الدفاعيان\n# Log4Shell: مكون مثقوب منتشر — SBOM وجرد واستجابة أيام\n# XZ: زرع اجتماعي في مشروع صغير — حوكمة ومراجعة بناء وكشف سلوك\n# مشترك: اعتمادياتك جزء من منتجك أمنيًا ومسؤولية لا مجانية",
          explanation: {
            ar: "شرح سطرًا سطرًا: نمطان مختلفان — ثغرة مكون وزرع مساهم — بدفاعات جرد وحوكمة وكشف، وقاعدة مشتركة أن الاعتماد مسؤولية أمنية كاملة.",
            en: "Line by line: two different patterns — component flaw and contributor planting — with inventory, governance, and detection defenses, and a shared rule that dependency is full security responsibility.",
          },
          expectedOutput:
            "# مخرجات توضيحية: خريطتا درس دفاعي بلا تفاصيل استغلال\n# مهام: SBOM إصدارات وقائمة اعتماديات حرجة بمالكين",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ادعم اعتمادياتك الحرجة",
            en: "Support your critical dependencies",
          },
          body: {
            ar: "مشروع مفتوح صغير يحمل منتجك بلا تمويل أو مراجعة كافية خطر سلسلة إمداد صامت. دعم مالي أو مساهمة مراجعة استثمار أمني.",
            en: "A small open project carrying your product without funding or sufficient review is silent supply-chain risk. Financial support or review contribution is security investment.",
          },
        },
      },
      {
        title: {
          ar: "انتحال حزم واختراق حسابات مطورين",
          en: "Package impersonation and maintainer account compromise",
        },
        paragraphs: {
          ar: [
            "أنماط متكررة: حزمة باسم يشبه شهيرة بحرف مختلف يثبتها مطور متعجل، وحساب مطور مكتبة يسرق فينشر إصدار خبيث يلتقطه تحديث آلي واثق. دفاعات عملية: تثبيت إصدارات وبصمات في ملفات قفل، تحديثات مجدولة مفحوصة لا فورية عمياء لكل إصدار جديد، فحص SCA وسلوك، ومصادقة قوية لحسابات نشر منتجك أنت حتى لا تكون الحلقة التالية.",
            "ومهلة اعتماد إصدار جديد قصيرة للاعتماديات غير الحرجة قد تكشف اختراقًا يعلن ويسحب خلال أيام قبل وصوله منتجك، توازن سرعة إصلاح ثغرات معروفة ضد خطر إصدار مخترق مجهول بعد.",
          ],
          en: [
            "Recurring patterns: a package named like a famous one with one letter different installed by a hurried developer, and a stolen library-maintainer account publishing a malicious release picked up by trusting automated updates. Practical defenses: pin versions and hashes in lockfiles, scheduled scanned updates not blind instant adoption of every new release, SCA and behavior scanning, and strong authentication for your own publishing accounts so you are not the next link.",
            "A short adoption delay for non-critical dependency releases may reveal a compromise announced and withdrawn within days before reaching your product, balancing known-flaw fix speed against unknown compromised-release risk.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة كشف انتحال اسم حزمة بتشابه خطير\nknown = ["requests", "lodash", "express"]\ncandidates = ["requests", "reqeusts", "lodash", "expresss"]\nfor cand in candidates:\n    if cand in known:\n        print(f"{cand}: known")\n    else:\n        close = [k for k in known if abs(len(k) - len(cand)) <= 1]\n        print(f"{cand}: SUSPICIOUS similar to {close}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حزم معروفة موثوقة. (2) مرشحات تثبيت فيها منتخلات بحرف. (3) تنبيه تشابه خطير قبل تثبيت. محاكاة مبسطة لفكرة فحص أسماء في أدوات تبعيات حديثة، مشغّلة فعليًا.",
            en: "Line by line: (1) known trusted packages. (2) install candidates including one-letter impersonations. (3) dangerous-similarity alert before installing. A simplified simulation of name checking in modern dependency tools, actually run.",
          },
          expectedOutput:
            "requests: known\nreqeusts: SUSPICIOUS similar to ['requests']\nlodash: known\nexpresss: SUSPICIOUS similar to ['express']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحديث آلي أعمى لكل إصدار جديد",
            en: "Blind automated updating to every new release",
          },
          body: {
            ar: "سرعة تبني إصدار مخترق قد تسبق إعلان اكتشافه وسحبه. تحديثات مجدولة مفحوصة ومهلة اعتماد مدروسة لغير الحرج.",
            en: "Speed adopting a compromised release may outrun its discovery and withdrawal announcement. Scheduled scanned updates and considered adoption delay for non-critical.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أنماط هجوم سلسلة إمداد ودفاعاتها وحدودها",
          en: "Supply-chain attack patterns, defenses, and limits",
        },
        headers: {
          ar: ["النمط", "مثال حالة", "دفاع أساسي وحدّه"],
          en: ["Pattern", "Case example", "Core defense and limit"],
        },
        rows: [
          {
            cellsAr: [
              "اختراق بناء",
              "SolarWinds",
              "بناء معزول ومنشأ مفصل — توقيع وحده لا يكفي",
            ],
            cellsEn: [
              "Build compromise",
              "SolarWinds",
              "Isolated build, detailed provenance — signature alone insufficient",
            ],
          },
          {
            cellsAr: [
              "مكون مثقوب منتشر",
              "Log4Shell",
              "SBOM وجرد واستجابة سريعة — جرد لا يزيل ثغرة",
            ],
            cellsEn: [
              "Ubiquitous vulnerable component",
              "Log4Shell",
              "SBOM, inventory, fast response — inventory does not remove flaw",
            ],
          },
          {
            cellsAr: [
              "زرع مساهم اجتماعي",
              "XZ Utils",
              "حوكمة ومراجعة بناء وكشف سلوك — ثقة بشرية تبقى عاملًا",
            ],
            cellsEn: [
              "Social contributor planting",
              "XZ Utils",
              "Governance, build review, behavior detection — human trust remains a factor",
            ],
          },
          {
            cellsAr: [
              "انتحال اسم حزمة",
              "حزم مشابهة الأسماء",
              "تثبيت بصمات وفحص أسماء — تعجل بشري يتجاوز",
            ],
            cellsEn: [
              "Package name impersonation",
              "Look-alike packages",
              "Hash pinning, name checks — human hurry bypasses",
            ],
          },
          {
            cellsAr: [
              "حساب مطور مسروق",
              "إصدار خبيث موثوق",
              "مهلة اعتماد وفحص سلوك — تحديث فوري أعمى خطر",
            ],
            cellsEn: [
              "Stolen maintainer account",
              "Trusted malicious release",
              "Adoption delay, behavior scanning — blind instant update is danger",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار توقيع شهادة سلامة بناء",
          en: "Treating signature as build-safety certificate",
        },
        body: {
          ar: "بناء مخترق يوقع خبثًا بصدق هوية. عزل بناء ومنشأ مفصل وكشف تشغيل طبقات موازية إلزامية.",
          en: "A compromised build honestly signs malice with identity. Build isolation, detailed provenance, and runtime detection are mandatory parallel layers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جرد SBOM بلا استجابة سريعة",
          en: "SBOM inventory with no fast response",
        },
        body: {
          ar: "معرفة إصابتك خلال دقائق ثم تحديث بعد شهور إهدار قيمة الجرد. SLA مستغلة بأيام وخطة إعادة إصدار جاهزة.",
          en: "Knowing exposure in minutes then updating months later wastes inventory value. Exploited-flaw SLA in days and a ready re-release plan.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استهلاك اعتماديات حرجة مجانًا بصمت",
          en: "Silently consuming critical dependencies free",
        },
        body: {
          ar: "مشروع صغير مرهق بلا دعم أو مراجعة حلقة ضعيفة في منتجك. دعم وحوكمة ومراجعة اعتماديات حرجة استثمار أمني.",
          en: "An exhausted small project without support or review is a weak link in your product. Support, governance, and critical-dependency review are security investment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خريطة دفاع منتجك ضد الأنماط الخمسة",
          en: "Your product defense map against five patterns",
        },
        prompt: {
          ar: "لكل نمط هجوم في الدرس: طبقة دفاعك الحالية بدليل، فجوة، مهمة إغلاق بمالك وموعد. كن صادقًا في الفجوات لا تجميليًا.",
          en: "For each lesson attack pattern: your current defense layer with evidence, gap, and closure task with owner and date. Be honest about gaps, not cosmetic.",
        },
        requirements: {
          ar: [
            "خمسة أنماط بدفاع وفجوة ومهمة",
            "أدلة لا ادعاءات لكل دفاع قائم",
            "أولوية إغلاق بمخاطرة منتجك",
          ],
          en: [
            "Five patterns with defense, gap, and task",
            "Evidence, not claims, for each existing defense",
            "Closure priority by your product risk",
          ],
        },
        hint: {
          ar: "ابدأ بنمط أقرب لمنتجك: موزع لعملاء فبناء وتوقيع، كثيف مكتبات فجرد واستجابة.",
          en: "Start with the pattern closest to your product: customer-distributed means build and signing; library-heavy means inventory and response.",
        },
        solution: {
          language: "text",
          code: "# بناء مخترق: دفاع أنبوب محصن، فجوة عزل بناء، مهمة بمالك وموعد\n# مكون مثقوب: SBOM إصدارات قائمة، فجوة SLA مستغلة، مهمة تصميم\n# انتحال وزرع وحساب مسروق: دفاعات وفجوات موثقة بصدق",
          explanation: {
            ar: "الخريطة الصادقة بفجواتها خطة عمل أمنية حقيقية؛ خريطة خضراء كاملة بلا فجوات غالبًا لم تبحث بجدية.",
            en: "An honest map with gaps is a real security work plan; an all-green gapless map usually did not search seriously.",
          },
        },
      },
      {
        title: {
          ar: "تمرين استجابة ثغرة مكتبة كبرى",
          en: "Major library flaw response drill",
        },
        prompt: {
          ar: "محاكاة مكتبية: ثغرة مستغلة في مكتبة أساسية بمنتجك الساعة 9 صباحًا. خطوات ساعات أولى: جرد وتأكيد وتحديث وإعادة إصدار وإبلاغ عملاء.",
          en: "Tabletop simulation: exploited flaw in a core library of your product at 9 a.m. First-hours steps: inventory, confirmation, update, re-release, and customer notification.",
        },
        requirements: {
          ar: [
            "استعلام SBOM إصدارات مصابة خلال ساعة",
            "تحديث وإعادة إصدار موقعة موثقة",
            "إبلاغ عملاء بصياغة مهنية وحدود معرفة",
          ],
          en: [
            "SBOM query of affected releases within an hour",
            "Signed documented update and re-release",
            "Professional customer notification with knowledge limits",
          ],
        },
        hint: {
          ar: "تمرين مكتبي هادئ اليوم يكشف فجوات جرد وصلاحيات واتصال قبل حادث حقيقي مرعوب.",
          en: "A calm tabletop drill today reveals inventory, permission, and communication gaps before a frightened real incident.",
        },
        solution: {
          language: "text",
          code: "# ساعة 1: استعلام SBOM وتأكيد إصدارات مصابة ومالك استجابة\n# ساعات: تحديث وفحص وتوقيع وإثبات وإعادة إصدار نظيف\n# إبلاغ عملاء: مصاب وسليم وإجراء مطلوب وحدود معرفة حالية بصدق",
          explanation: {
            ar: "التمرين يحول دروس حالات عالمية لعضلة استجابة محلية مجربة، فلا يكون أول تنفيذ لخطتك يوم كارثة.",
            en: "The drill turns global case lessons into tried local response muscle, so your plan's first execution is not disaster day.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هجوم سلسلة إمداد يدخل مع مواد بنائك وثقة تحديثك لا بابك الأمامي.",
      "SolarWinds درس بناء مخترق، وLog4Shell درس جرد، وXZ درس حوكمة اعتماديات.",
      "لا طبقة تنقذ وحدها: جرد وفحص وبناء محصن وتوقيع وقبول وكشف واستجابة.",
      "تثبيت بصمات ومهلة اعتماد مفحوصة يصدان انتحالًا وإصدارات مخترقة.",
      "خريطة دفاع صادقة بفجوات ومهام وتمرين استجابة مكتبي عضلة قبل كارثة.",
    ],
    takeawaysEn: [
      "Supply-chain attacks enter with building materials and update trust, not your front door.",
      "SolarWinds teaches compromised build, Log4Shell inventory, XZ dependency governance.",
      "No layer saves alone: inventory, scanning, hardened build, signing, admission, detection, response.",
      "Hash pinning and scanned adoption delay block impersonation and compromised releases.",
      "An honest defense map with gaps and tasks plus tabletop response drill is muscle before disaster.",
    ],
    glossary: [
      {
        term: "Supply Chain Attack",
        termAr: "هجوم سلسلة الإمداد",
        definition: {
          ar: "اختراق منتج عبر مكوناته أو بنائه أو توزيعه الموثوق.",
          en: "Breaching a product via its components, build, or trusted distribution.",
        },
      },
      {
        term: "Backdoor",
        termAr: "الباب الخلفي",
        definition: {
          ar: "وصول خفي مزروع يتجاوز مصادقة شرعية ظاهرة.",
          en: "Planted hidden access bypassing apparent legitimate authentication.",
        },
      },
      {
        term: "Typosquatting",
        termAr: "انتحال الاسم المشابه",
        definition: {
          ar: "حزمة خبيثة باسم يشبه شهيرة لخداع تثبيت متعجل.",
          en: "Malicious package named like a famous one to trick hurried installs.",
        },
      },
      {
        term: "Maintainer",
        termAr: "مشرف الحزمة",
        definition: {
          ar: "شخص أو فريق يملك نشر إصدارات مكتبة وتحديثها.",
          en: "Person or team owning a library's release publishing.",
        },
      },
      {
        term: "Tabletop Exercise",
        termAr: "التمرين المكتبي",
        definition: {
          ar: "محاكاة نقاشية لاستجابة حادث بلا أنظمة حقيقية.",
          en: "Discussion simulation of incident response without real systems.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# كشف انتحال أسماء حزم بتشابه خطير\nknown = ["requests", "lodash", "express"]\nfor cand in ["requests", "reqeusts", "lodash", "expresss"]:\n    if cand in known:\n        print(f"{cand}: known")\n    else:\n        close = [k for k in known if abs(len(k) - len(cand)) <= 1]\n        print(f"{cand}: SUSPICIOUS similar to {close}")\n# المخرجات الحرفية عند التشغيل:\n# requests: known\n# reqeusts: SUSPICIOUS similar to [\'requests\', \'express\']\n# lodash: known\n# expresss: SUSPICIOUS similar to [\'requests\', \'express\']',
    quiz: [
      {
        questionAr: "جوهر خطورة هجوم سلسلة الإمداد:",
        questionEn: "The essence of supply-chain attack danger:",
        optionsAr: [
          "دخول خبث عبر مكونات وبناء وقنوات تحديث موثوقة يثبتها الضحايا بأنفسهم",
          "بطء تحديثات المنتج، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "ألوان واجهات مضللة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "كبر حجم ملفات التثبيت، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Malice entering via trusted components, build, and update channels victims install themselves",
          "Slow product updates in all cases and contexts without any exception",
          "Misleading interface colors whatever the system size or runtime environment",
          "Large installer file size as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "ثقة مضاعفة وانتشار جماعي عبر قنوات شرعية هو مضاعف الخطر الأساسي.",
        explanationEn:
          "Multiplied trust and mass spread via legitimate channels is the core danger multiplier.",
      },
      {
        questionAr: "درس SolarWinds الدفاعي الأهم:",
        questionEn: "SolarWinds' most important defensive lesson:",
        optionsAr: [
          "توقيع وحده يثبت سلامة بناء مخترق، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تحصين وعزل بناء وفصل توقيع وكشف تشغيل، فتوقيع لا يثبت سلامة منبع مخترق",
          "إلغاء تحديثات العملاء نهائيًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "إخفاء أسماء منتجات، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Signature alone proves compromised-build safety in all cases and contexts without any exception",
          "Hardened isolated build, separated signing, runtime detection; signature does not prove compromised-source safety",
          "Abolish customer updates entirely whatever the system size or runtime environment",
          "Hiding product names as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "قطعة موقعة بصدق من بناء مخترق خبث موثق الهوية؛ طبقات بناء وكشف موازية إلزامية.",
        explanationEn:
          "An honestly signed artifact from a compromised build is identity-documented malice; parallel build and detection layers mandatory.",
      },
      {
        questionAr: "من نجا أسرع في Log4Shell غالبًا:",
        questionEn: "Who usually recovered fastest in Log4Shell:",
        optionsAr: [
          "من لا يعرف مكوناته",
          "من أخفى منتجاته عن الإنترنت فجأة",
          "من ملك SBOM وجرد إصدارات فأجاب وحدّث خلال ساعات",
          "من انتظر تقارير صحفية فقط",
        ],
        optionsEn: [
          "Whoever did not know their components",
          "Whoever suddenly hid products from the internet",
          "Whoever held SBOMs and release inventories, answering and updating within hours",
          "Whoever waited only for press reports",
        ],
        answer: 2,
        explanationAr:
          "جرد محفوظ لكل إصدار حول بحثًا مرعوبًا أسابيع لاستعلام وتحديث ساعات.",
        explanationEn:
          "Per-release stored inventory turned a frightened weeks-long hunt into hours of query and update.",
      },
      {
        questionAr: "درس XZ Utils الأعمق:",
        questionEn: "XZ Utils' deepest lesson:",
        optionsAr: [
          "مشاريع صغيرة آمنة دائمًا لصغرها",
          "إلغاء كل مكتبات مفتوحة المصدر فورًا",
          "ثقة مساهم جديد بلا مراجعة بناء",
          "اعتماديات حرجة صغيرة تحتاج حوكمة ومراجعة ودعمًا لا استهلاكًا صامتًا مجانيًا",
        ],
        optionsEn: [
          "Small projects are always safe by smallness",
          "Abolish all open-source libraries immediately",
          "Trust a new contributor with no build review",
          "Small critical dependencies need governance, review, and support, not silent free consumption",
        ],
        answer: 3,
        explanationAr:
          "زرع اجتماعي صبور في مشروع مرهق يكشف أن الاعتماد مسؤولية أمنية واجتماعية معًا.",
        explanationEn:
          "Patient social planting in an exhausted project reveals dependency as security and social responsibility together.",
      },
    ],
  },
];
