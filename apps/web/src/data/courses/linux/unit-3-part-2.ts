import type { CourseLesson } from "@/data/course-types";

export const linuxUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "performance-capacity",
    titleAr: "الأداء والسعة: قياس عنق زجاجة قبل شراء عتاد",
    titleEn:
      "Performance and capacity: measure the bottleneck before buying hardware",
    summaryAr:
      "بطء خادم سؤال قياس لا انطباع: معالج مشبع أم ذاكرة ضاغطة أم قرص منتظر أم شبكة أم تطبيق نفسه؟ top وvmstat وiostat وss وقياس زمن استجابة يحددون عنق زجاجة واحدًا يعالج أولًا. تخطيط سعة باتجاهات نمو وتنبيهات عتبة يمنع شراء عتاد عشوائي أو انهيارًا مفاجئًا عند نجاح تسويقي.",
    summaryEn:
      "Server slowness is a measurement question, not impression: saturated CPU, pressured memory, waiting disk, network, or the app itself? top, vmstat, iostat, ss, and response-time measurement identify one bottleneck treated first. Capacity planning with growth trends and threshold alerts prevents random hardware buying or sudden collapse on marketing success.",
    duration: "85 دقيقة",
    source: "https://man7.org/linux/man-pages/man1/vmstat.1.html",
    prerequisitesAr: [
      "الدروس السابقة: عمليات وسجلات ومراقبة وتشخيص منهجي.",
      "فهم حمل وأنوية وذاكرة متاحة وswap.",
      "قياس قراءة فقط؛ لا اختبارات حمل على إنتاج بلا خطة.",
    ],
    prerequisitesEn: [
      "Previous lessons: processes, logs, monitoring, methodical diagnosis.",
      "Load, cores, available memory, swap understood.",
      "Read-only measurement; no load tests on production without plan.",
    ],
    objectivesAr: [
      "تحديد عنق زجاجة معالج وذاكرة وقرص وشبكة بمؤشرات مميزة.",
      "قراءة top وvmstat وiostat وربط انتظار I/O بحمل.",
      "قياس زمن استجابة تطبيق وفصل شبكة عن معالجة.",
      "تخطيط سعة باتجاه نمو وعتبات وموعد توسعة قبل نفاد.",
      "قرار ترقية عمودية وأفقية وتحسين كود بمعايير تكلفة وأثر.",
    ],
    objectivesEn: [
      "Identify CPU, memory, disk, network bottleneck with distinguishing indicators.",
      "Read top, vmstat, iostat; link I/O wait to load.",
      "Measure app response time, separating network from processing.",
      "Plan capacity with growth trend, thresholds, expansion date before exhaustion.",
      "Decide vertical/horizontal scaling and code optimization by cost and impact.",
    ],
    explanationAr: [
      "عنق زجاجة واحد يحدد سرعة نظام غالبًا: معالج 100% وحمل فوق أنوية وعمليات R كثيرة يعني CPU؛ ذاكرة available منخفضة وswap نشط وOOM يعني RAM؛ انتظار I/O عالٍ وعمليات D وحمل عالٍ مع معالج خامل يعني قرص؛ زمن استجابة بعيد عالٍ ومحلي سريع يعني شبكة أو DNS أو TLS. علاج غير عنق الزجاجة هدر: RAM إضافية لا تصلح قرصًا منتظرًا.",
      "top لقطة حية وvmstat تاريخ ضغط: أعمدة r عمليات جاهزة وb محجوبة وwa انتظار I/O وsi/so تبادل swap. iostat -x قرص بعينه استخدام وانتظار. قياس واحد لحظي قد يكذب؛ سلسلة أثناء بطء ومقارنة بخط أساس سليم تثبت اتجاهًا وسببًا.",
      "زمن استجابة يقاس طبقات: curl -w أزمنة DNS واتصال وTLS وأول بايت وإجمالي يفصل شبكة عن تطبيق. تطبيق محلي بطيء أول بايت يعني معالجة أو قاعدة بيانات؛ DNS بطيء وحده يعني حل أسماء. سجلات تطبيق بزمن طلب ومسار بطيء تحدد استعلامًا أو صفحة بعينها بدل ترقية خادم كامل.",
      "سعة تخطط باتجاه: قرص ينمو 2GB أسبوعيًا ومتاح 20GB يعني نفادًا بعد 10 أسابيع وموعد توسعة قبلها. عتبات تنبيه 70 و85% بزمن قيادة شراء أو ترقية سحابية. تحسين كود واستعلام وكاش أرخص غالبًا من عتاد؛ ترقية عمودية أبسط، وأفقية نسخ متعددة تحتاج تطبيقًا عديم حالة وموازنة — قرار معماري لا زر شراء.",
    ],
    explanationEn: [
      "One bottleneck usually sets system speed: CPU 100%, load above cores, many R processes means CPU; low available memory, active swap, OOM means RAM; high I/O wait, D processes, high load with idle CPU means disk; high remote response with fast local means network, DNS, or TLS. Treating a non-bottleneck wastes: extra RAM does not fix a waiting disk.",
      "top is a live snapshot; vmstat is pressure history: columns r runnable, b blocked, wa I/O wait, si/so swap in/out. iostat -x is a specific disk's utilization and wait. One instant measurement can lie; a series during slowness compared with a healthy baseline proves trend and cause.",
      "Response time is measured in layers: curl -w times for DNS, connect, TLS, first byte, total separate network from app. Slow local first byte means processing or database; slow DNS alone means name resolution. App logs with request time and slow path pinpoint a query or page instead of upgrading a whole server.",
      "Capacity is planned by trend: disk growing 2GB weekly with 20GB free means exhaustion in 10 weeks and expansion date before. Alert thresholds 70 and 85% with purchase or cloud-upgrade lead time. Code, query, and cache optimization are usually cheaper than hardware; vertical scaling is simpler, horizontal multiple copies need stateless app and load balancing—an architectural decision, not a buy button.",
    ],
    sections: [
      {
        title: {
          ar: "لقطة أداء كاملة في دقيقة",
          en: "Full performance snapshot in a minute",
        },
        paragraphs: {
          ar: [
            "حمل وأنوية وذاكرة وvmstat وعمليات أعلى في تسلسل واحد يرشح عنق زجاجة. سجل لقطة سليمة اليوم خط أساس تقارن به يوم بطء؛ بلا أساس كل رقم يبدو مخيفًا أو مطمئنًا بلا مرجع.",
            "iostat قد لا يكون مثبتًا (حزمة sysstat)؛ غيابه معلومة أدوات لا عطل، وvmstat وtop يكفيان بداية.",
          ],
          en: [
            "Load, cores, memory, vmstat, top processes in one sequence nominate a bottleneck. Record a healthy snapshot today as baseline to compare on a slow day; without baseline every number looks scary or reassuring without reference.",
            "iostat may not be installed (sysstat package); its absence is tooling information, not a fault; vmstat and top suffice to start.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# One-minute performance snapshot\nuptime; echo "cores $(nproc)"\nfree -h | head -2\nvmstat 1 3 2>/dev/null | tail -3 || cat /proc/loadavg\nps -o pid,%cpu,%mem,stat,comm --sort=-%cpu | head -4',
          explanation: {
            ar: "حمل وذاكرة وضغط وأعلى معالج في صورة مرشحة.",
            en: "Load, memory, pressure, top CPU in a nominating picture.",
          },
          expectedOutput: "load average: 0.52, 0.48, 0.40 (example)",
        },
        table: {
          title: {
            ar: "قرار: عنق زجاجة من مؤشرات؟",
            en: "Decision: bottleneck from indicators?",
          },
          headers: {
            ar: ["المؤشرات", "عنق الزجاجة", "علاج أول"],
            en: ["Indicators", "Bottleneck", "First treatment"],
          },
          rows: [
            {
              cellsAr: [
                "CPU 100% وحمل فوق أنوية",
                "معالج",
                "تحسين كود/ترقية/توسع",
              ],
              cellsEn: [
                "CPU 100%, load above cores",
                "CPU",
                "Code optimization/upgrade/scale",
              ],
            },
            {
              cellsAr: ["available منخفض وswap نشط", "ذاكرة", "تسرب/ترقية RAM"],
              cellsEn: [
                "Low available, active swap",
                "Memory",
                "Leak hunt/RAM upgrade",
              ],
            },
            {
              cellsAr: ["wa عالٍ وعمليات D", "قرص I/O", "SSD/كاش/تقليل كتابة"],
              cellsEn: [
                "High wa, D processes",
                "Disk I/O",
                "SSD/cache/reduce writes",
              ],
            },
            {
              cellsAr: [
                "محلي سريع بعيد بطيء",
                "شبكة/DNS/TLS",
                "CDN/DNS/قرب خادم",
              ],
              cellsEn: [
                "Local fast, remote slow",
                "Network/DNS/TLS",
                "CDN/DNS/server proximity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حمل عالٍ ومعالج خامل يعني انتظار غالبًا",
            en: "Note: high load with idle CPU usually means waiting",
          },
          body: {
            ar: "عمليات D منتظرة قرصًا ترفع حملًا بلا استهلاك معالج؛ عنق زجاجة I/O لا CPU.",
            en: "D processes waiting on disk raise load without CPU use; bottleneck is I/O, not CPU.",
          },
        },
      },
      {
        title: {
          ar: "زمن استجابة طبقات بـcurl",
          en: "Layered response time with curl",
        },
        paragraphs: {
          ar: [
            "curl -w بصيغة أزمنة يفصل DNS واتصالًا وTLS وأول بايت. قارن محليًا وبعيدًا: محلي سريع وبعيد بطيء شبكة، وكلاهما بطيء أول بايت تطبيق أو قاعدة.",
            "كرر قياسًا عدة مرات وخذ وسيطًا؛ قياس واحد يتأثر بضجيج شبكة وكاش بارد.",
          ],
          en: [
            "curl -w with a timing format separates DNS, connect, TLS, first byte. Compare local and remote: local fast remote slow is network; both slow first byte is app or database.",
            "Repeat measurement several times, take median; one measurement suffers network noise and cold cache.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Response-time layers (local practice server if available)\ncurl -s -o /dev/null -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} first=%{time_starttransfer} total=%{time_total}\\n' --max-time 5 https://example.com 2>/dev/null || echo 'external timing unavailable in this environment'",
          explanation: {
            ar: "أزمنة طبقات تفصل شبكة عن تطبيق أو حدود بيئة معلنة.",
            en: "Layer times separating network from app, or declared environment limits.",
          },
          expectedOutput:
            "dns=0.02 connect=0.05 tls=0.12 first=0.20 total=0.21 (example)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس سليم قبل حادث",
            en: "Tip: healthy baseline before an incident",
          },
          body: {
            ar: "لقطة أداء وزمن استجابة في صحة تقارن بها في مرض؛ ذاكرة بشرية لا خط أساس.",
            en: "Performance and response snapshot in health to compare in sickness; human memory is no baseline.",
          },
        },
      },
      {
        title: {
          ar: "سعة باتجاه وموعد توسعة",
          en: "Capacity by trend and expansion date",
        },
        paragraphs: {
          ar: [
            "احسب نفادًا: متاح مقسوم نمو أسبوعي يساوي أسابيع متبقية، وموعد قرار قبل نفاد بزمن شراء أو ترحيل. تنبيه عتبة بلا زمن قيادة إنذار متأخر متنكر.",
            "نمو مفاجئ حملة تسويقية أو عميل كبير سيناريو سعة يخطط قبل حدث لا بعده؛ اختبار حمل في بيئة آمنة يكشف حدًا قبل جمهور حقيقي.",
          ],
          en: [
            "Compute exhaustion: free divided by weekly growth equals weeks left; decision date before exhaustion by purchase or migration lead time. Threshold alert without lead time is a disguised late alarm.",
            "Sudden growth from a marketing campaign or big client is a capacity scenario planned before the event, not after; load testing in a safe environment reveals limits before a real audience.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capacity math example\npython3 - <<'PY'\nfree_gb, growth_gb_week = 20, 2\nweeks = free_gb / growth_gb_week\nprint(f\"disk exhaustion in ~{weeks:.0f} weeks; decide expansion by week {weeks-3:.0f}\")\nPY\ndf -h / | tail -1",
          explanation: {
            ar: "حساب نفاد وموعد قرار قبل كارثة بأسابيع.",
            en: "Exhaustion math and decision date weeks before disaster.",
          },
          expectedOutput:
            "disk exhaustion in ~10 weeks; decide expansion by week 7",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار حمل على إنتاج بلا خطة حادث",
            en: "Warning: load testing production without a plan is an incident",
          },
          body: {
            ar: "حمل اصطناعي قد يسقط خدمة حقيقية؛ بيئة اختبار ونافذة وحدود إيقاف أولًا.",
            en: "Artificial load can drop a real service; test environment, window, stop limits first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء RAM لبطء سببه قرص منتظر",
          en: "Mistake: buying RAM for disk-wait slowness",
        },
        body: {
          ar: "عنق زجاجة واحد يعالج؛ قياس مؤشرات مميزة قبل شراء.",
          en: "One bottleneck is treated; measure distinguishing indicators before buying.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حكم من لقطة لحظية واحدة",
          en: "Mistake: judging from one instant snapshot",
        },
        body: {
          ar: "ضجيج وكاش بارد يكذبان؛ سلسلة ووسيط وخط أساس سليم.",
          en: "Noise and cold cache lie; series, median, healthy baseline.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اختبار حمل إنتاج بلا إذن وحدود",
          en: "Mistake: production load test without permission and limits",
        },
        body: {
          ar: "قد يسقط خدمة ويشبه هجومًا؛ بيئة ونافذة وإذن وحد إيقاف.",
          en: "Can drop a service and resemble an attack; environment, window, permission, stop limit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لقطة أساس أداء موثقة",
          en: "Exercise: documented performance baseline",
        },
        prompt: {
          ar: "سجل حملًا وأنوية وذاكرة وvmstat وأعلى عمليات وزمن استجابة موقع في ملف أساس مؤرخ.",
          en: "Record load, cores, memory, vmstat, top processes, and a site's response time in a dated baseline file.",
        },
        requirements: {
          ar: ["أرقام حقيقية من جهازك.", "تاريخ وسياق قياس مذكوران."],
          en: [
            "Real numbers from your machine.",
            "Date and measurement context stated.",
          ],
        },
        hint: {
          ar: "أوامر لقطة الدرس وcurl -w.",
          en: "Lesson snapshot commands and curl -w.",
        },
        solution: {
          language: "bash",
          code: '{ date; uptime; echo "cores $(nproc)"; free -h | head -2; ps -o pid,%cpu,%mem,comm --sort=-%cpu | head -4; } > ~/linux-lab/perf-baseline.txt\ncat ~/linux-lab/perf-baseline.txt',
          explanation: {
            ar: "خط أساس سليم يقارن به يوم بطء بلا تخمين.",
            en: "Healthy baseline to compare a slow day against, without guessing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة سعة قرص وذاكرة",
          en: "Exercise: disk and memory capacity plan",
        },
        prompt: {
          ar: "بأرقام افتراضية معلنة أو حقيقية: نمو قرص أسبوعي ومتاح وموعد توسعة، وعتبتا تنبيه بزمن قيادة.",
          en: "With declared hypothetical or real numbers: weekly disk growth, free space, expansion date, two alert thresholds with lead time.",
        },
        requirements: {
          ar: ["حساب أسابيع نفاد صريح.", "موعد قرار قبل نفاد لا عنده."],
          en: [
            "Explicit exhaustion-weeks calculation.",
            "Decision date before exhaustion, not at it.",
          ],
        },
        hint: {
          ar: "متاح ÷ نمو أسبوعي = أسابيع.",
          en: "Free ÷ weekly growth = weeks.",
        },
        solution: {
          language: "bash",
          code: "python3 - <<'PY'\nfor name, free, growth in [('disk GB', 20, 2), ('memory headroom %', 30, 2)]:\n    print(name, 'exhaustion ~', free//growth, 'weeks; decide by week', free//growth-3)\nPY",
          explanation: {
            ar: "سعة بموعد قرار مبكر لا إنذار نفاد متأخر.",
            en: "Capacity with early decision date, not late exhaustion alarm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عنق زجاجة واحد يحدد سرعة؛ مؤشرات مميزة قبل علاج.",
      "حمل عالٍ ومعالج خامل انتظار I/O غالبًا.",
      "curl -w يفصل DNS وشبكة وTLS وأول بايت تطبيق.",
      "سعة اتجاه وموعد قرار قبل نفاد بزمن قيادة.",
      "تحسين كود وكاش أرخص غالبًا من عتاد وتوسع معماري.",
    ],
    takeawaysEn: [
      "One bottleneck sets speed; distinguishing indicators before treatment.",
      "High load with idle CPU is usually I/O wait.",
      "curl -w separates DNS, network, TLS, app first byte.",
      "Capacity is trend and decision date before exhaustion by lead time.",
      "Code and cache optimization usually cheaper than hardware and architectural scaling.",
    ],
    glossary: [
      {
        term: "Bottleneck",
        definition: {
          ar: "عنق زجاجة: أضيق مورد يحدد سرعة نظام كله.",
          en: "Narrowest resource setting the whole system's speed.",
        },
      },
      {
        term: "I/O wait",
        definition: {
          ar: "انتظار معالج لاكتمال قراءة أو كتابة قرص.",
          en: "CPU waiting for disk read/write completion.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس قياس سليم يقارن به وقت عطل.",
          en: "Healthy measurement baseline compared during fault.",
        },
      },
      {
        term: "Capacity planning",
        definition: {
          ar: "تخطيط سعة باتجاه نمو وموعد توسعة قبل نفاد.",
          en: "Planning capacity by growth trend and expansion date before exhaustion.",
        },
      },
      {
        term: "Vertical / horizontal scaling",
        definition: {
          ar: "ترقية خادم واحد أو إضافة خوادم متعددة.",
          en: "Upgrading one server or adding multiple servers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Linux demo: performance snapshot\nuptime; echo "cores $(nproc)"\nfree -h | head -2\nps -o pid,%cpu,%mem,stat,comm --sort=-%cpu | head -4',
    quiz: [
      {
        questionAr:
          "حمل 12 على 4 أنوية ومعالج خامل غالبًا وعمليات D كثيرة. عنق زجاجة؟",
        questionEn:
          "Load 12 on 4 cores, CPU mostly idle, many D processes. Bottleneck?",
        optionsAr: [
          "معالج مشبع حتمًا",
          "DNS فقط",
          "انتظار قرص I/O لا معالج",
          "شهادة TLS",
        ],
        optionsEn: [
          "CPU certainly saturated",
          "DNS only",
          "Disk I/O wait, not CPU",
          "TLS certificate",
        ],
        answer: 2,
        explanationAr: "D منتظرة إدخال/إخراج ترفع حملًا بلا CPU.",
        explanationEn: "D waiting on I/O raises load without CPU.",
      },
      {
        questionAr:
          "موقع محليًا أول بايت سريع وبعيدًا بطيء وDNS يأخذ أغلب زمن curl. فحص؟",
        questionEn:
          "Site local first byte fast, remote slow, DNS takes most curl time. Check?",
        optionsAr: [
          "RAM خادم فقط",
          "قرص خادم فقط",
          "حذف تطبيق",
          "حل أسماء وشبكة ومسافة، لا ترقية معالج خادم",
        ],
        optionsEn: [
          "Server RAM only",
          "Server disk only",
          "Delete app",
          "Name resolution, network, distance—not server CPU upgrade",
        ],
        answer: 3,
        explanationAr: "أزمنة طبقات curl توجه علاجًا لطبقة بطيئة فعلًا.",
        explanationEn:
          "Curl layer times direct treatment to the actually slow layer.",
      },
      {
        questionAr: "قرص متاح 20GB ينمو 2GB أسبوعيًا. موعد قرار توسعة مهني؟",
        questionEn:
          "Disk free 20GB growing 2GB weekly. Professional expansion decision date?",
        optionsAr: [
          "قبل نفاد 10 أسابيع بزمن قيادة شراء/ترحيل، نحو أسبوع 7",
          "عند 100% تمامًا",
          "بعد سقوط خدمة",
          "لا قرار أبدًا",
        ],
        optionsEn: [
          "Before 10-week exhaustion by purchase/migration lead time, around week 7",
          "Exactly at 100%",
          "After service falls",
          "Never decide",
        ],
        answer: 0,
        explanationAr: "سعة قرار مبكر باتجاه لا إنذار نفاد.",
        explanationEn:
          "Capacity is early trend decision, not exhaustion alarm.",
      },
      {
        questionAr:
          "بطء تطبيق واستعلام قاعدة واحد يستهلك أغلب زمن. أول علاج اقتصادي؟",
        questionEn:
          "App slowness, one database query consumes most time. First economical treatment?",
        optionsAr: [
          "شراء أكبر خادم فورًا",
          "تحسين استعلام وفهرس وكاش قبل ترقية عتاد شاملة",
          "حذف قاعدة بيانات",
          "فتح كل منافذ",
        ],
        optionsEn: [
          "Buy biggest server immediately",
          "Optimize query, index, cache before blanket hardware upgrade",
          "Delete database",
          "Open all ports",
        ],
        answer: 1,
        explanationAr: "عنق زجاجة محدد يعالج محليًا أرخص وأسرع.",
        explanationEn:
          "A pinpointed bottleneck treated locally is cheaper and faster.",
      },
    ],
  },
  {
    slug: "web-server-deployment",
    titleAr: "نشر خادم ويب: nginx ووكيل عكسي وTLS وتجديد تلقائي",
    titleEn:
      "Web server deployment: nginx, reverse proxy, TLS, automatic renewal",
    summaryAr:
      "خادم ويب إنتاجي طبقات: nginx يستقبل HTTP/HTTPS ويخدم ثابتًا ويمرر ديناميكيًا لوكيل عكسي لتطبيق محلي، وشهادة TLS من Let's Encrypt بتجديد تلقائي، وجدار يفتح 80/443 فقط، وسجلات ومراقبة ونسخ. نبني نموذج نشر كاملًا بملفات إعداد مراجعة واختبار nginx -t قبل reload وقاعدة لا تكسر موقعًا حيًا بتعديل غير مختبر.",
    summaryEn:
      "A production web server is layers: nginx receives HTTP/HTTPS, serves static, reverse-proxies dynamic to a local app; TLS certificate from Let's Encrypt with automatic renewal; firewall opening only 80/443; logs, monitoring, backup. We build a complete deployment model with reviewed config files, nginx -t test before reload, and a rule: never break a live site with an untested edit.",
    duration: "80 دقيقة",
    source: "https://nginx.org/en/docs/",
    prerequisitesAr: [
      "الدروس السابقة: خدمات وشبكات وجدار وSSH ونسخ ومراقبة.",
      "فهم HTTP وTLS ومنافذ من كورس الشبكات.",
      "نموذج إعداد مراجع في مختبر؛ لا نشر حقيقي بلا نطاق وخادمك.",
    ],
    prerequisitesEn: [
      "Previous lessons: services, networking, firewall, SSH, backup, monitoring.",
      "HTTP, TLS, ports from networking course.",
      "Reviewed config model in lab; no real deployment without your domain and server.",
    ],
    objectivesAr: [
      "شرح أدوار nginx ثابت ووكيل عكسي وموازنة وTLS إنهاء.",
      "كتابة server block بنطاق وجذر وproxy_pass لتطبيق محلي.",
      "اختبار إعداد nginx -t وإعادة تحميل reload بلا قطع اتصالات.",
      "شهادة Let's Encrypt وتجديد تلقائي وفحص انتهاء وتنبيه.",
      "قائمة نشر إنتاج: جدار وسجلات ومراقبة ونسخ ورجوع.",
    ],
    objectivesEn: [
      "Explain nginx roles: static, reverse proxy, load balancing, TLS termination.",
      "Write a server block with domain, root, proxy_pass to a local app.",
      "Test config with nginx -t and reload without dropping connections.",
      "Let's Encrypt certificate, automatic renewal, expiry check and alert.",
      "Production deployment checklist: firewall, logs, monitoring, backup, rollback.",
    ],
    explanationAr: [
      "nginx خادم ويب ووكيل عكسي عالي أداء: يخدم ملفات ثابتة مباشرة، ويمرر طلبات ديناميكية لتطبيقك على منفذ محلي 127.0.0.1:3000 مثلًا، وينهي TLS بشهادة، ويضغط ويخزن كاش ويحد معدل. تطبيقك لا يعرض للإنترنت مباشرة؛ nginx واجهة محصنة وموحدة سجلات وشهادات.",
      "server block لكل نطاق: listen 80 أو 443 ssl، server_name نطاق، root مجلد ثابت، location / proxy_pass لتطبيق، وترويسات X-Forwarded-For وHost ليعرف تطبيق أصل طلب. ملفات مواقع في sites-available ورابط sites-enabled في Debian/Ubuntu، أو conf.d في RHEL. تعديل ثم nginx -t اختبار ثم systemctl reload nginx إعادة تحميل بلا قطع؛ restart أقسى ولا يحتاج غالبًا.",
      "TLS شهادة Let's Encrypt مجانية عبر certbot تحقق ملكية نطاق وتجديد تلقائي بمؤقت systemd؛ شهادة منتهية موقع ميت للمتصفحات رغم عمل خادم. راقب انتهاء بتنبيه قبل 14 يومًا واختبر تجديدًا جافًا certbot renew --dry-run. إعادة توجيه HTTP إلى HTTPS وHSTS بوعي بعد استقرار شهادة.",
      "نشر إنتاج قائمة: نطاق DNS صحيح، جدار 80/443 وSSH مقيد، تطبيق بمستخدم مقيد وsystemd، nginx مختبر، TLS مجددة، سجلات ومراقبة زمن استجابة وأخطاء، نسخ ملفات وقاعدة وإعداد، خطة رجوع إصدار سابق. نشر بلا رجوع ومراقبة مقامرة لا إطلاق.",
    ],
    explanationEn: [
      "nginx is a high-performance web server and reverse proxy: serves static files directly, passes dynamic requests to your app on a local port like 127.0.0.1:3000, terminates TLS with a certificate, compresses, caches, rate-limits. Your app is not internet-exposed directly; nginx is a hardened unified face for logs and certificates.",
      "A server block per domain: listen 80 or 443 ssl, server_name domain, root static folder, location / proxy_pass to app, X-Forwarded-For and Host headers so the app knows request origin. Site files in sites-available with sites-enabled link on Debian/Ubuntu, or conf.d on RHEL. Edit, then nginx -t test, then systemctl reload nginx without dropping connections; restart is harsher and usually unneeded.",
      "TLS certificate from Let's Encrypt free via certbot verifying domain ownership, automatic renewal by systemd timer; an expired certificate is a dead site to browsers despite a working server. Monitor expiry with alert 14 days ahead; test dry renewal certbot renew --dry-run. HTTP-to-HTTPS redirect and HSTS deliberately after certificate stability.",
      "Production deployment checklist: correct domain DNS, firewall 80/443 and restricted SSH, app as restricted systemd user, tested nginx, renewing TLS, logs and response/error monitoring, backup of files, database, config, previous-version rollback plan. Deployment without rollback and monitoring is gambling, not launch.",
    ],
    sections: [
      {
        title: {
          ar: "server block وكيل عكسي مراجع",
          en: "Reviewed reverse-proxy server block",
        },
        paragraphs: {
          ar: [
            "نموذج موقع: ثابت من /srv/myapp/public وديناميكي وكيل لتطبيق محلي، ترويسات أصل، سجلات وصول وأخطاء منفصلة. راجع مسارات ومنفذ تطبيق قبل تثبيت؛ خطأ proxy_pass منفذ يعني 502 كلاسيكيًا.",
            "nginx -t قبل reload قانون؛ إعداد خاطئ مع reload يرفض ويبقي قديمًا عاملًا إن اختبرت، وrestart أعمى قد يسقط موقعًا.",
          ],
          en: [
            "Site model: static from /srv/myapp/public, dynamic proxied to local app, origin headers, separate access/error logs. Review paths and app port before installing; wrong proxy_pass port means classic 502.",
            "nginx -t before reload is law; wrong config with reload is refused keeping old running if tested, while blind restart may drop a site.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Reviewed nginx site model (lab file)\ncat > ~/linux-lab/myapp.nginx <<'EOF'\nserver {\n    listen 80;\n    server_name example.com www.example.com;\n    root /srv/myapp/public;\n    access_log /var/log/nginx/myapp.access.log;\n    error_log /var/log/nginx/myapp.error.log;\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}\nEOF\ncat ~/linux-lab/myapp.nginx\ncommand -v nginx >/dev/null && nginx -t 2>&1 | head -3 || echo 'nginx not installed in this environment; model reviewed only'",
          explanation: {
            ar: "نموذج وكيل عكسي بترويسات وسجلات وحدود بيئة معلنة.",
            en: "Reverse-proxy model with headers, logs, declared environment limits.",
          },
          expectedOutput:
            "server {\n    listen 80;\n    server_name example.com",
        },
        table: {
          title: {
            ar: "قرار: طبقة ويب لأي طلب؟",
            en: "Decision: web layer for which request?",
          },
          headers: {
            ar: ["الطلب", "الطبقة", "سبب"],
            en: ["Request", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: ["ملف ثابت CSS/صورة", "nginx مباشرة", "سرعة بلا تطبيق"],
              cellsEn: [
                "Static CSS/image",
                "nginx directly",
                "Speed without app",
              ],
            },
            {
              cellsAr: [
                "صفحة ديناميكية/API",
                "وكيل لتطبيق محلي",
                "منطق وبيانات",
              ],
              cellsEn: [
                "Dynamic page/API",
                "Proxy to local app",
                "Logic and data",
              ],
            },
            {
              cellsAr: ["TLS إنهاء", "nginx بشهادة", "وحدة شهادات وسجلات"],
              cellsEn: [
                "TLS termination",
                "nginx with certificate",
                "Unified certs and logs",
              ],
            },
            {
              cellsAr: ["قاعدة بيانات", "محلي/خاص فقط", "لا تعريض إنترنت"],
              cellsEn: [
                "Database",
                "Local/private only",
                "No internet exposure",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: reload بلا nginx -t مخاطرة موقع حي",
            en: "Warning: reload without nginx -t risks a live site",
          },
          body: {
            ar: "اختبر إعدادًا واقرأ خطأه قبل لمس خدمة تعمل؛ ثواني اختبار تنقذ إطلاقًا.",
            en: "Test config and read its error before touching a running service; seconds of testing save a launch.",
          },
        },
      },
      {
        title: {
          ar: "TLS وتجديد لا ينسى",
          en: "TLS and renewal never forgotten",
        },
        paragraphs: {
          ar: [
            "certbot --nginx يحصل شهادة ويعدل إعدادًا ويضبط تجديدًا؛ تحقق مؤقت تجديد واختبر dry-run. شهادة 90 يومًا بلا تجديد تلقائي قنبلة موقوتة معروفة الموعد.",
            "فحص انتهاء خارجي بتنبيه 14 يومًا يكشف تجديدًا فاشلًا صامتًا قبل متصفحات تحذر مستخدمين.",
          ],
          en: [
            "certbot --nginx obtains a certificate, edits config, sets renewal; verify the renewal timer and test dry-run. A 90-day certificate without automatic renewal is a timed bomb with known date.",
            "External expiry checking with 14-day alert exposes silent renewal failure before browsers warn users.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# TLS expiry check model (public site example)\necho | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null || echo 'TLS check unavailable in this environment'\necho 'Renewal: certbot renew --dry-run on the real server; alert 14 days before expiry'",
          explanation: {
            ar: "تاريخ انتهاء شهادة أو حدود بيئة، وتجديد جاف على خادم حقيقي.",
            en: "Certificate expiry date or environment limits; dry renewal on real server.",
          },
          expectedOutput: "notAfter=... (example)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مفتاح TLS خاص بصلاحية 600",
            en: "Security: TLS private key at 600 permission",
          },
          body: {
            ar: "سرقة مفتاح شهادة انتحال موقعك؛ مالك root أو مجموعة خدمة ضيقة ونسخ مشفر.",
            en: "Stolen certificate key impersonates your site; root owner or narrow service group, encrypted backup.",
          },
        },
      },
      {
        title: { ar: "قائمة إطلاق ورجوع", en: "Launch and rollback checklist" },
        paragraphs: {
          ar: [
            "قبل إطلاق: DNS وجدار وتطبيق systemd وnginx مختبر وTLS وسجلات ومراقبة ونسخ ورجوع. بعد إطلاق: curl خارجي وفحص سجلات أخطاء وزمن استجابة وشهادة وتنبيهات تعمل باختبار فشل مقصود آمن.",
            "رجوع إصدار سابق ملفات وقاعدة متوافقة مختبرة؛ نشر قاعدة يغير مخططًا بلا رجوع متوافق فخ إطلاق معروف.",
          ],
          en: [
            "Before launch: DNS, firewall, systemd app, tested nginx, TLS, logs, monitoring, backup, rollback. After launch: external curl, error-log check, response time, certificate, alerts working via safe deliberate failure test.",
            "Previous-version rollback with compatible files and database tested; a schema-changing deploy without compatible rollback is a known launch trap.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Launch checklist\ncat > ~/linux-lab/launch-checklist.txt <<'EOF'\n[ ] DNS points to server; firewall 80/443 + restricted SSH\n[ ] App systemd restricted user; nginx -t passed; reload done\n[ ] TLS valid; renewal timer + dry-run; expiry alert 14d\n[ ] Logs + uptime/response/error monitoring alerting\n[ ] Backup files+DB+config restore-tested; rollback version ready\n[ ] External curl 200; error log clean after launch\nEOF\ncat ~/linux-lab/launch-checklist.txt",
          explanation: {
            ar: "إطلاق بقائمة ورجوع ومراقبة لا أمل وحظ.",
            en: "Launch with checklist, rollback, monitoring—not hope and luck.",
          },
          expectedOutput:
            "[ ] DNS points to server; firewall 80/443 + restricted SSH",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: reload لا restart لتعديل إعداد",
            en: "Tip: reload, not restart, for config edits",
          },
          body: {
            ar: "reload يطبق جديدًا بلا قطع اتصالات قائمة؛ restart عند حاجة حقيقية فقط.",
            en: "Reload applies new config without dropping existing connections; restart only on real need.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعريض تطبيق وقاعدة مباشرة بلا وكيل وجدار",
          en: "Mistake: exposing app and database directly without proxy/firewall",
        },
        body: {
          ar: "سطح واسع وشهادات وسجلات مبعثرة؛ nginx واجهة وقاعدة خاصة.",
          en: "Wide surface, scattered certs/logs; nginx face, private database.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة بلا تجديد تلقائي وتنبيه انتهاء",
          en: "Mistake: certificate without auto-renewal and expiry alert",
        },
        body: {
          ar: "90 يومًا وتنتهي فجأة لمستخدمين؛ مؤقت وdry-run وتنبيه 14 يومًا.",
          en: "90 days then sudden expiry for users; timer, dry-run, 14-day alert.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تعديل nginx حي بلا اختبار ونسخة إعداد",
          en: "Mistake: editing live nginx without test and config backup",
        },
        body: {
          ar: "خطأ نحوي يسقط موقعًا؛ نسخة وnginx -t وreload مرتب.",
          en: "Syntax error drops site; backup, nginx -t, ordered reload.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج موقع كامل مراجع",
          en: "Exercise: complete reviewed site model",
        },
        prompt: {
          ar: "اكتب server block لنطاقك الوهمي بثابت ووكيل محلي وترويسات وسجلات، واشرح كل سطر وخطوة اختبار قبل reload.",
          en: "Write a server block for your dummy domain with static, local proxy, headers, logs; explain each line and pre-reload test step.",
        },
        requirements: {
          ar: ["proxy_pass محلي لا عام.", "nginx -t مذكور قبل reload."],
          en: [
            "Local proxy_pass, not public.",
            "nginx -t stated before reload.",
          ],
        },
        hint: {
          ar: "نموذج الدرس أساس خصص نطاقًا ومنفذًا.",
          en: "Lesson model base; customize domain and port.",
        },
        solution: {
          language: "bash",
          code: "grep -E 'listen|server_name|proxy_pass|access_log' ~/linux-lab/myapp.nginx\necho 'Test: sudo nginx -t && sudo systemctl reload nginx'",
          explanation: {
            ar: "نموذج مراجع بخطوة اختبار صريحة قبل لمس حي.",
            en: "Reviewed model with explicit test step before touching live.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة إطلاق ورجوع",
          en: "Exercise: launch and rollback plan",
        },
        prompt: {
          ar: "اكتب خطة إطلاق موقع بDNS وجدار وTLS ومراقبة ونسخ ورجوع إصدار سابق وفحص خارجي بعد إطلاق.",
          en: "Write a site launch plan with DNS, firewall, TLS, monitoring, backup, previous-version rollback, external post-launch check.",
        },
        requirements: {
          ar: ["رجوع محدد لا غامض.", "فحص خارجي وتنبيه شهادة."],
          en: [
            "Specific rollback, not vague.",
            "External check and certificate alert.",
          ],
        },
        hint: {
          ar: "قائمة الدرس أساس أضف مالكًا وموعدًا.",
          en: "Lesson checklist base; add owner and date.",
        },
        solution: {
          language: "bash",
          code: "cat ~/linux-lab/launch-checklist.txt\necho 'Rollback: previous release dir + DB snapshot; Owner: ____'",
          explanation: {
            ar: "إطلاق مخطط برجوع ومالك يصلح ليلة إطلاق حقيقية.",
            en: "Planned launch with rollback and owner fit for a real launch night.",
          },
        },
      },
    ],
    takeawaysAr: [
      "nginx واجهة ثابت ووكيل عكسي وTLS وسجلات موحدة.",
      "تطبيق محلي خلف وكيل وقاعدة خاصة بلا تعريض إنترنت.",
      "nginx -t ثم reload قانون تعديل حي.",
      "شهادة Let's Encrypt بتجديد تلقائي وتنبيه انتهاء 14 يومًا.",
      "إطلاق بقائمة ومراقبة ونسخ ورجوع مختبر.",
    ],
    takeawaysEn: [
      "nginx is static face, reverse proxy, TLS, unified logs.",
      "Local app behind proxy, private database, no internet exposure.",
      "nginx -t then reload is live-edit law.",
      "Let's Encrypt certificate with auto-renewal and 14-day expiry alert.",
      "Launch with checklist, monitoring, backup, tested rollback.",
    ],
    glossary: [
      {
        term: "Reverse proxy",
        definition: {
          ar: "وكيل عكسي يستقبل طلبات ويمررها لتطبيق خلفي محلي.",
          en: "Receives requests and passes to a local backend app.",
        },
      },
      {
        term: "Server block",
        definition: {
          ar: "كتلة إعداد nginx لنطاق أو موقع واحد.",
          en: "nginx config block for one domain/site.",
        },
      },
      {
        term: "TLS termination",
        definition: {
          ar: "فك تشفير HTTPS عند nginx قبل تطبيق محلي.",
          en: "Decrypting HTTPS at nginx before local app.",
        },
      },
      {
        term: "Let's Encrypt",
        definition: {
          ar: "جهة شهادات TLS مجانية آلية قصيرة العمر.",
          en: "Free automated short-lived TLS certificate authority.",
        },
      },
      {
        term: "Reload",
        definition: {
          ar: "إعادة تحميل إعداد خدمة بلا قطع اتصالات قائمة.",
          en: "Reloading service config without dropping existing connections.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Linux demo: web deployment model\ngrep -E 'listen|server_name|proxy_pass' ~/linux-lab/myapp.nginx\necho 'sudo nginx -t && sudo systemctl reload nginx'",
    quiz: [
      {
        questionAr: "عدّلت إعداد nginx على موقع حي. تسلسل آمن؟",
        questionEn: "You edited nginx config on a live site. Safe sequence?",
        optionsAr: [
          "restart فوري بلا اختبار",
          "حذف إعداد قديم أولًا",
          "chmod 777 موقع",
          "نسخة إعداد، nginx -t، reload، فحص curl وسجل أخطاء",
        ],
        optionsEn: [
          "Immediate restart untested",
          "Delete old config first",
          "chmod 777 site",
          "Config backup, nginx -t, reload, curl and error-log check",
        ],
        answer: 3,
        explanationAr: "اختبار قبل تطبيق وreload بلا قطع وفحص بعد.",
        explanationEn:
          "Test before applying, reload without dropping, check after.",
      },
      {
        questionAr: "موقع يعيد 502 وnginx يعمل وتطبيق محلي متوقف. طبقة؟",
        questionEn:
          "Site returns 502, nginx running, local app stopped. Layer?",
        optionsAr: [
          "وكيل حي خلفي ميت؛ شغّل تطبيقًا وافحص منفذه وسجله",
          "DNS فقط",
          "شهادة فقط",
          "جدار يفتح قاعدة",
        ],
        optionsEn: [
          "Live proxy, dead backend; start app, check its port and log",
          "DNS only",
          "Certificate only",
          "Firewall open database",
        ],
        answer: 0,
        explanationAr: "502 توقيع وكيل لا يجد خلفيًا صالحًا.",
        explanationEn: "502 is signature of proxy finding no valid backend.",
      },
      {
        questionAr: "شهادة TLS تنتهي بعد 90 يومًا بلا تجديد تلقائي. حكم مهني؟",
        questionEn:
          "TLS certificate expires in 90 days, no auto-renewal. Professional judgment?",
        optionsAr: [
          "طبيعي آمن",
          "قنبلة موقوتة؛ مؤقت تجديد وdry-run وتنبيه 14 يومًا",
          "احذف TLS",
          "شارك مفتاحًا خاصًا",
        ],
        optionsEn: [
          "Normal and safe",
          "Timed bomb; renewal timer, dry-run, 14-day alert",
          "Delete TLS",
          "Share private key",
        ],
        answer: 1,
        explanationAr: "انتهاء معروف الموعد يدار بأتمتة وتنبيه لا ذاكرة.",
        explanationEn:
          "Known-date expiry is managed by automation and alert, not memory.",
      },
      {
        questionAr: "لماذا تطبيق خلف nginx محليًا لا مكشوفًا مباشرة؟",
        questionEn: "Why app behind nginx locally, not directly exposed?",
        optionsAr: [
          "أبطأ دائمًا بلا فائدة",
          "يلغي حاجة تحديثات",
          "واجهة محصنة موحدة TLS وسجلات وحد معدل وسطح أصغر",
          "يخفي كودًا عن مالكه",
        ],
        optionsEn: [
          "Always slower, no benefit",
          "Eliminates update need",
          "Hardened unified TLS/log/rate-limit face, smaller surface",
          "Hides code from owner",
        ],
        answer: 2,
        explanationAr: "وكيل عكسي طبقة حماية وتنظيم لا زينة.",
        explanationEn:
          "Reverse proxy is protection and organization layer, not decoration.",
      },
    ],
  },
  {
    slug: "capstone-server-project",
    titleAr: "المشروع الختامي: خادم لينكس إنتاجي متكامل بسلّم التقييم 100 نقطة",
    titleEn:
      "Capstone: integrated production Linux server with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في خادم واحد موثق: توزيعة LTS ومستخدمون وSSH مفاتيح وجدار وخدمة systemd مقيدة وnginx وTLS ونسخ مشفر مختبر ومراقبة وتنبيه وتوثيق إعادة بناء. سلّم التقييم 100 نقطة بأدلة أوامر لكل بند، وبوابات وحدات 60% وشهادة — إثبات أنك تدير خادمًا حقيقيًا بأمان لا تحفظ أوامر متفرقة.",
    summaryEn:
      "A capstone combining the whole course in one documented server: LTS distribution, users, SSH keys, firewall, restricted systemd service, nginx, TLS, tested encrypted backup, monitoring and alerting, rebuild documentation. A 100-point rubric with command evidence per item, 60% unit gates, and certificate—proof you run a real server safely, not memorize scattered commands.",
    duration: "120 دقيقة",
    source: "https://www.cisecurity.org/cis-benchmarks",
    prerequisitesAr: [
      "وحدات الكورس الثلاث كلها وبواباتها 60%.",
      "مختبر أو خادمك الخاص فقط؛ لا أنظمة غيرك.",
      "كل نماذج وخطط وقوائم الدروس السابقة جاهزة للتجميع.",
    ],
    prerequisitesEn: [
      "All three course units and their 60% gates.",
      "Your lab or own server only; never others' systems.",
      "All previous models, plans, checklists ready to assemble.",
    ],
    objectivesAr: [
      "تجميع خادم متكامل: نظام وهوية وSSH وجدار وخدمة وويب وTLS.",
      "نسخ مشفر 3-2-1 مختبر استعادة ومراقبة عتبات بتنبيه.",
      "توثيق إعادة بناء من صفر بلا ذاكرة شخصية.",
      "تدقيق أمني وأداء بأدلة أوامر لكل بند سلّم التقييم.",
      "تقييم صادق 100 نقطة وخطة تحسين أضعف بندين.",
    ],
    objectivesEn: [
      "Assemble integrated server: system, identity, SSH, firewall, service, web, TLS.",
      "Encrypted 3-2-1 backup restore-tested; threshold monitoring with alert.",
      "Rebuild documentation from zero without personal memory.",
      "Security and performance audit with command evidence per rubric item.",
      "Honest 100-point grading and improvement plan for weakest two items.",
    ],
    explanationAr: [
      "الخادم المتكامل طبقات مترابطة: Ubuntu/Debian LTS محدث، مستخدم deploy بـsudo ومفاتيح SSH ومنع root وكلمات، جدار رفض افتراضي يفتح SSH مقيدًا و80/443، تطبيق systemd بمستخدم مقيد وقيود حماية وإعادة فشل، nginx وكيل عكسي وTLS مجددة، قاعدة محلية خاصة. كل طبقة تعلمتها منفردة تصبح هنا منظومة واحدة بأدلة.",
      "بيانات محمية: نسخ ملفات وقاعدة وإعدادات مشفر خارج موقع 3-2-1، احتفاظ وسياسة، اختبار استعادة موثق بزمن وبصمات. مراقبة قرص وذاكرة وخدمة وشهادة ونسخ بتنبيه فشل، سجلات journal وnginx مقروءة، خط أساس أداء. خادم بلا استعادة ومراقبة نصف مشروع مهما جمل موقعه.",
      "توثيق إعادة بناء: وثيقة خادم بمواصفات وقرارات وإعدادات وخطوات من صفر وروابط ملفات إعداد في Git خاص بلا أسرار. اختبارها محاكاة قرص فارغ: هل تعيد بناء في زمن RTO معلن من وثيقة ونسخ فقط؟ فجوات توثيق تكتشف بمحاكاة لا بكارثة.",
      "سلّم التقييم 100: نظام وهوية وSSH وجدار 25، خدمة وويب وTLS 25، نسخ واستعادة 20، مراقبة وسجلات وأداء 15، توثيق وأمان وتدقيق 15. كل بند دليل أمر أو ملف أو اختبار؛ ادعاء بلا دليل صفر. بوابات وحدات 60% شرط شهادة مع مشروع، وتقييم صادق يحدد أضعف بندين لخطة تحسين قبل كورس أمن سيبراني قادم في المسار الموجّه.",
    ],
    explanationEn: [
      "The integrated server is connected layers: updated Ubuntu/Debian LTS, deploy user with sudo and SSH keys, root/passwords disabled, default-deny firewall opening restricted SSH and 80/443, systemd app with restricted user, sandboxing, failure restart, nginx reverse proxy and renewing TLS, private local database. Each layer learned alone becomes one system with evidence.",
      "Protected data: encrypted offsite 3-2-1 backup of files, database, configs; retention policy; documented restore test with time and checksums. Monitoring disk, memory, service, certificate, backup with failure alert; journal and nginx logs read; performance baseline. A server without restore and monitoring is half a project however pretty its site.",
      "Rebuild documentation: server document with specs, decisions, configs, from-zero steps, config files in private Git without secrets. Its test is blank-disk simulation: can you rebuild within declared RTO from document and backup only? Documentation gaps are discovered by simulation, not disaster.",
      "100-point rubric: system/identity/SSH/firewall 25, service/web/TLS 25, backup/restore 20, monitoring/logs/performance 15, documentation/security/audit 15. Each item command, file, or test evidence; claim without evidence is zero. 60% unit gates are a certificate condition with the project; honest grading identifies weakest two items for an improvement plan before the coming cybersecurity course in the guided path.",
    ],
    sections: [
      {
        title: {
          ar: "تجميع طبقات بأدلة لا ادعاءات",
          en: "Assemble layers with evidence, not claims",
        },
        paragraphs: {
          ar: [
            "اجمع أدلة كل طبقة في ملف مشروع: هوية نظام، مستمعون، حالة خدمة، nginx -t، شهادة وانتهاء، نسخ واستعادة، مراقبة. دليل أمر مؤرخ يهزم فقرة إنشائية عن أمان.",
            "راجع قاعدة جلسة ثانية في كل خطوة SSH وجدار، واختبار إعداد قبل reload، ومحاكاة قبل حذف أو مرآة. عادات أمان الكورس تصبح عضلة مشروع.",
          ],
          en: [
            "Gather each layer's evidence in a project file: system identity, listeners, service status, nginx -t, certificate and expiry, backup and restore, monitoring. Dated command evidence beats an essay paragraph about security.",
            "Review second-session rule at every SSH/firewall step, config test before reload, simulation before deletion or mirroring. Course safety habits become project muscle.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capstone evidence snapshot (lab)\n{ date; grep PRETTY_NAME /etc/os-release; uname -srm; } | head -5\nss -tln | head -8\nsystemctl list-units --failed --no-legend | head -3\ndf -h / | tail -1; free -h | head -2",
          explanation: {
            ar: "هوية ومستمعون وفاشلات وموارد أدلة بداية مشروع.",
            en: "Identity, listeners, failures, resources as project-start evidence.",
          },
          expectedOutput: 'PRETTY_NAME="Ubuntu 24.04.5 LTS" (example)',
        },
        table: {
          title: {
            ar: "سلّم التقييم المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "نظام وهوية وSSH وجدار",
                "25",
                "هوية ومستمعون وقواعد واختبار جلسة",
              ],
              cellsEn: [
                "System, identity, SSH, firewall",
                "25",
                "Identity, listeners, rules, session test",
              ],
            },
            {
              cellsAr: [
                "خدمة وويب وTLS",
                "25",
                "status وnginx -t وشهادة وتجديد",
              ],
              cellsEn: [
                "Service, web, TLS",
                "25",
                "status, nginx -t, certificate, renewal",
              ],
            },
            {
              cellsAr: ["نسخ واستعادة", "20", "أرشيف مشفر واستعادة بصمات وزمن"],
              cellsEn: [
                "Backup and restore",
                "20",
                "Encrypted archive, checksum restore, time",
              ],
            },
            {
              cellsAr: [
                "مراقبة وتوثيق وأمان",
                "30",
                "تنبيه مختبر ووثيقة إعادة بناء وتدقيق",
              ],
              cellsEn: [
                "Monitoring, docs, security",
                "30",
                "Tested alert, rebuild document, audit",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: أدلة مشروع بلا أسرار",
            en: "Security: project evidence without secrets",
          },
          body: {
            ar: "لا مفاتيح خاصة ولا كلمات ولا رموز في وثائق وأدلة؛ بصمات وصلاحيات وأسماء فقط.",
            en: "No private keys, passwords, or tokens in documents and evidence; fingerprints, permissions, names only.",
          },
        },
      },
      {
        title: {
          ar: "استعادة ومراقبة لحظة حقيقة",
          en: "Restore and monitoring: moment of truth",
        },
        paragraphs: {
          ar: [
            "استعد نسخة لمجلد اختبار وقارن بصمات وشغّل فحص صحة على بيانات مستعادة إن أمكن. فعّل تنبيه فشل مقصود آمن في مختبر لتثبت وصوله لا افتراضه.",
            "وثّق زمن استعادة فعلي مقابل RTO معلن؛ فجوة زمن خطة تحسين لا إخفاء.",
          ],
          en: [
            "Restore a backup to a test directory, compare checksums, run health check on restored data if possible. Trigger a safe deliberate failure alert in the lab to prove arrival, not assume it.",
            "Document actual restore time versus declared RTO; a time gap is an improvement plan, not concealment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# Restore proof from lab backup\nls -lh ~/linux-lab/backup-*.tar.gz | tail -1\ncat ~/linux-lab/restore-test/backup-src/data.txt\n~/bin/threshold-check.sh; echo "threshold exit=$?"',
          explanation: {
            ar: "أرشيف واستعادة مقروءة وفحص عتبات برمز خروج.",
            en: "Archive, readable restore, threshold check with exit code.",
          },
          expectedOutput: "important\nOK disk ..% services active (example)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر تنبيهًا بفشل آمن مقصود",
            en: "Tip: test alerting with a safe deliberate failure",
          },
          body: {
            ar: "تنبيه لم يصل أبدًا في اختبار لن يصل في كارثة؛ أثبت قناة تنبيه دوريًا.",
            en: "An alert never arrived in test will not arrive in disaster; prove the alert channel periodically.",
          },
        },
      },
      {
        title: {
          ar: "توثيق وتقييم وخطة تحسين",
          en: "Documentation, grading, improvement plan",
        },
        paragraphs: {
          ar: [
            "وثيقة خادم نهائية: مواصفات وطبقات وقرارات وخطوات إعادة بناء وسلّم التقييم مقيم بأدلة وأضعف بندين وخطة تحسين بمواعيد. مشروع بلا خطة تحسين لقطة، ومعها مسار نضج.",
            "بعد مشروع وشهادة، كورس مدخل أمن سيبراني التالي في المسار الموجّه يبني على خادمك المحصن: تهديدات وكشف واستجابة بعمق.",
          ],
          en: [
            "Final server document: specs, layers, decisions, rebuild steps, rubric graded with evidence, weakest two items, improvement plan with dates. A project without improvement plan is a snapshot; with it, a maturity path.",
            "After project and certificate, the next Introduction to Cybersecurity course in the guided path builds on your hardened server: threats, detection, response in depth.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capstone document skeleton\ncat > ~/linux-lab/capstone-server.md <<'EOF'\n# Production Linux Server — Capstone\n## Layers: LTS, deploy+SSH keys, firewall, systemd app, nginx+TLS\n## Data: encrypted 3-2-1 backup, restore test date/result/RTO\n## Monitoring: disk/memory/service/cert/backup alerts (tested)\n## Rebuild: ordered from-zero steps + config repo (no secrets)\n## Rubric: system25 service25 backup20 monitoring15 docs15 = /100\n## Weakest two + improvement plan with dates:\nEOF\ncat ~/linux-lab/capstone-server.md",
          explanation: {
            ar: "وثيقة مشروع بسلّم التقييم وأدلة وخطة تحسين.",
            en: "Project document with rubric, evidence, improvement plan.",
          },
          expectedOutput: "# Production Linux Server — Capstone",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شهادة ببوابات ومشروع معًا",
            en: "Note: certificate by gates and project together",
          },
          body: {
            ar: "اختبارات وحدات 60% ومشروع مقيم بدليل؛ حفظ بلا تطبيق لا شهادة مهنية.",
            en: "60% unit tests and evidence-graded project; memorization without application is no professional certificate.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موقع جميل بلا نسخ ومراقبة وتوثيق",
          en: "Mistake: pretty site without backup, monitoring, documentation",
        },
        body: {
          ar: "نصف مشروع يسقط بأول قرص أو شهادة؛ طبقات حماية واسترداد جزء إطلاق.",
          en: "Half a project falling at first disk or certificate; protection and recovery layers are part of launch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلّم التقييم ادعاءات بلا أدلة أوامر واختبارات",
          en: "Mistake: rubric of claims without command/test evidence",
        },
        body: {
          ar: "كل بند دليل مؤرخ أو صفر؛ صدق تقييم يحدد تحسينًا حقيقيًا.",
          en: "Each item dated evidence or zero; honest grading identifies real improvement.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار في وثيقة مشروع ومستودع إعدادات",
          en: "Mistake: secrets in project document and config repo",
        },
        body: {
          ar: "مفاتيح وكلمات خارج Git ووثائق؛ أسماء وبصمات وصلاحيات فقط.",
          en: "Keys and passwords outside Git and documents; names, fingerprints, permissions only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملف أدلة مشروع كامل",
          en: "Exercise: complete project evidence file",
        },
        prompt: {
          ar: "اجمع أدلة طبقات خادم مختبرك في ملف واحد مؤرخ بلا أسرار: هوية ومستمعون وخدمات ونسخ واستعادة ومراقبة.",
          en: "Gather your lab server's layer evidence into one dated secret-free file: identity, listeners, services, backup, restore, monitoring.",
        },
        requirements: {
          ar: ["دليل أمر لكل طبقة.", "لا أسرار في ملف أدلة."],
          en: ["Command evidence per layer.", "No secrets in evidence file."],
        },
        hint: {
          ar: "أوامر لقطات الدروس مجمعة بتاريخ.",
          en: "Lesson snapshot commands gathered with date.",
        },
        solution: {
          language: "bash",
          code: "{ date; grep PRETTY_NAME /etc/os-release; ss -tln | head -8; systemctl list-units --failed --no-legend | head -3; ls -lh ~/linux-lab/backup-*.tar.gz | tail -1; cat ~/linux-lab/restore-test/backup-src/data.txt; } > ~/linux-lab/capstone-evidence.txt\ncat ~/linux-lab/capstone-evidence.txt",
          explanation: {
            ar: "ملف أدلة واحد يدقق مشروعًا كاملًا بسرعة.",
            en: "One evidence file auditing a whole project quickly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم سلّم التقييم وخطة تحسين",
          en: "Exercise: rubric grading and improvement plan",
        },
        prompt: {
          ar: "قيّم مشروعك بندًا بندًا بدليل، حدد أضعف بندين، واكتب خطة تحسين بفعل ومالك وموعد لكل.",
          en: "Grade your project item by item with evidence, identify weakest two, write improvement plan with action, owner, date each.",
        },
        requirements: {
          ar: ["درجة لكل بند لا إجمالي غامض.", "فعل وموعد لكل ضعف."],
          en: [
            "Score per item, not vague total.",
            "Action and date per weakness.",
          ],
        },
        hint: {
          ar: "سلّم التقييم جدول الدرس وأدلة ملف مشروعك.",
          en: "Lesson rubric table and your project evidence file.",
        },
        solution: {
          language: "bash",
          code: "cat ~/linux-lab/capstone-server.md\necho 'Scores: system __/25 service __/25 backup __/20 monitoring+docs __/30'\necho 'Weakest two + actions + dates: ____'",
          explanation: {
            ar: "تقييم صادق بأدلة يتحول خطة نضج لا احتفالًا فارغًا.",
            en: "Honest evidence grading becoming maturity plan, not empty celebration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خادم إنتاج طبقات: نظام وهوية وSSH وجدار وخدمة وويب وTLS.",
      "نسخ مشفر مختبر ومراقبة منبهة شرطا إطلاق لا كماليات.",
      "توثيق إعادة بناء يختبر بمحاكاة قرص فارغ وRTO معلن.",
      "سلّم التقييم 100 بأدلة أوامر واختبارات؛ ادعاء بلا دليل صفر.",
      "أضعف بندين خطة تحسين قبل أمن سيبراني قادم.",
    ],
    takeawaysEn: [
      "Production server is layers: system, identity, SSH, firewall, service, web, TLS.",
      "Tested encrypted backup and alerting monitoring are launch conditions, not luxuries.",
      "Rebuild documentation tested by blank-disk simulation and declared RTO.",
      "100-point rubric with command/test evidence; claim without evidence is zero.",
      "Weakest two items become improvement plan before coming cybersecurity.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس في منظومة واحدة مقيمة.",
          en: "Final project combining course skills in one graded system.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم التقييم: معايير تقييم بنقاط وأدلة محددة لكل بند.",
          en: "Grading criteria with points and specified evidence per item.",
        },
      },
      {
        term: "Evidence-based grading",
        definition: {
          ar: "تقييم بأدلة أوامر واختبارات لا ادعاءات.",
          en: "Grading by command/test evidence, not claims.",
        },
      },
      {
        term: "Rebuild documentation",
        definition: {
          ar: "وثيقة خطوات إعادة بناء نظام من صفر بلا ذاكرة.",
          en: "Document of from-zero system rebuild steps without memory.",
        },
      },
      {
        term: "Maturity plan",
        definition: {
          ar: "خطة تحسين أضعف بنود بفعل ومالك وموعد.",
          en: "Improvement plan for weakest items with action, owner, date.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Linux capstone evidence\ncat ~/linux-lab/capstone-evidence.txt\ncat ~/linux-lab/capstone-server.md",
    quiz: [
      {
        questionAr:
          "خادم موقع يعمل لكن بلا نسخ مختبر ومراقبة وتوثيق. تقييم مشروع؟",
        questionEn:
          "A site server works but without tested backup, monitoring, documentation. Project assessment?",
        optionsAr: [
          "نصف مشروع؛ طبقات استرداد وكشف وتوثيق شرط اكتمال سلّم التقييم",
          "كامل ممتاز",
          "أمانه مضمون",
          "لا يحتاج تحسينًا",
        ],
        optionsEn: [
          "Half a project; recovery, detection, documentation layers are completeness conditions",
          "Complete excellent",
          "Security guaranteed",
          "Needs no improvement",
        ],
        answer: 0,
        explanationAr: "عمل اليوم لا يثبت نجاة غد؛ أدلة طبقات كاملة تحسم.",
        explanationEn:
          "Working today does not prove surviving tomorrow; full layer evidence decides.",
      },
      {
        questionAr:
          "بند سلّم التقييم تدعيه بلا أمر أو اختبار أو ملف دليل. درجته المهنية؟",
        questionEn:
          "A rubric item you claim without command, test, or file evidence. Professional score?",
        optionsAr: [
          "كاملة بثقة",
          "صفر حتى يقدم دليل مؤرخ قابل تحقق",
          "نصف دائمًا",
          "تؤجل بلا موعد",
        ],
        optionsEn: [
          "Full on trust",
          "Zero until dated verifiable evidence is presented",
          "Always half",
          "Deferred dateless",
        ],
        answer: 1,
        explanationAr: "تقييم بدليل يفصل إتقانًا عن إنشاء.",
        explanationEn: "Evidence grading separates mastery from essay.",
      },
      {
        questionAr: "وثيقة إعادة بناء لم تختبر بمحاكاة قرص فارغ. خطرها؟",
        questionEn:
          "Rebuild documentation never tested by blank-disk simulation. Its risk?",
        optionsAr: [
          "لا خطر",
          "تزيد سرعة موقع",
          "فجوات تكتشف يوم كارثة بدل محاكاة آمنة",
          "تلغي نسخًا",
        ],
        optionsEn: [
          "No risk",
          "Increases site speed",
          "Gaps discovered on disaster day instead of safe simulation",
          "Cancels backup",
        ],
        answer: 2,
        explanationAr: "محاكاة تكشف اعتمادًا على ذاكرة قبل حاجة حقيقية.",
        explanationEn: "Simulation exposes memory dependence before real need.",
      },
      {
        questionAr: "بعد مشروع خادم محصن، الخطوة التالية في المسار الموجّه؟",
        questionEn:
          "After a hardened server project, next step in the guided path?",
        optionsAr: [
          "ترك لينكس نهائيًا",
          "حذف نسخ احتياطي",
          "تعريض قاعدة بيانات",
          "مدخل أمن سيبراني يبني تهديدات وكشفًا واستجابة على أساسك",
        ],
        optionsEn: [
          "Abandon Linux entirely",
          "Delete backup",
          "Expose database",
          "Introduction to cybersecurity building threats, detection, response on your foundation",
        ],
        answer: 3,
        explanationAr: "شبكات ثم لينكس ثم أمن سيبراني تسلسل مجال مقصود.",
        explanationEn:
          "Networking, then Linux, then cybersecurity is the deliberate domain sequence.",
      },
    ],
  },
];
