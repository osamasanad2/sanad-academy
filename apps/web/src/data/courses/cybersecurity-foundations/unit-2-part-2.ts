import type { CourseLesson } from "@/data/course-types";

export const cybersecurityUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "vulnerability-management-patching",
    titleAr: "إدارة الثغرات: CVE وCVSS ومسح أصولك وأولويات تصحيح واقعية",
    titleEn:
      "Vulnerability management: CVE, CVSS, scanning your assets, and realistic patch priorities",
    summaryAr:
      "الثغرات لا تنتهي؛ إدارتها دورة: جرد أصول، مسح واكتشاف، تقييم خطورة بسياقك لا برقم وحده، تصحيح أو تخفيف بمواعيد، وتحقق وإعادة مسح. CVE يسمي الثغرة وCVSS يقدر خطورتها وKEV يخبرك ما يستغل فعلًا — بثلاثتها ترتب عملك بدل مطاردة كل تنبيه.",
    summaryEn:
      "Vulnerabilities never end; managing them is a cycle: asset inventory, scanning and discovery, severity judged in your context not by number alone, patching or mitigation on deadlines, verification and rescanning. CVE names the flaw, CVSS estimates severity, and KEV tells what is actually exploited—together they order your work instead of chasing every alert.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
    prerequisitesAr: [
      "الدروس السابقة: سطح هجوم وتحديث نقاط نهاية.",
      "جرد أصول أولي من درس سطح الهجوم.",
      "مسح ثغرات على أصول تملكها أو بإذن صريح فقط.",
    ],
    prerequisitesEn: [
      "Previous lessons: attack surface and endpoint patching.",
      "Initial asset inventory from the attack-surface lesson.",
      "Vulnerability scanning only on assets you own or with explicit permission.",
    ],
    objectivesAr: [
      "شرح دورة إدارة الثغرات من الجرد إلى التحقق.",
      "قراءة CVE وCVSS وKEV واستخدامها في أولوية تصحيح.",
      "مسح أصولك بأدوات مشروعة وتفسير النتائج بلا ذعر.",
      "وضع مواعيد تصحيح حسب خطورة وتعرض واستغلال فعلي.",
      "تخفيف ما لا يصحح فورًا بضوابط تعويضية موثقة.",
    ],
    objectivesEn: [
      "Explain the vulnerability-management cycle from inventory to verification.",
      "Read CVE, CVSS, and KEV and use them for patch priority.",
      "Scan your assets with legitimate tools and interpret results calmly.",
      "Set patch deadlines by severity, exposure, and active exploitation.",
      "Mitigate what cannot patch immediately with documented compensating controls.",
    ],
    explanationAr: [
      "إدارة الثغرات دورة لا حدث: جرد أصول وبرمجيات وإصداراتها، اكتشاف بمسح وتنبيهات موردين، تقييم خطورة وسياق تعرض، معالجة بتصحيح أو ترقية أو إعداد أو عزل، تحقق بإعادة فحص، وتقرير باتجاهات لا بعدد تنبيهات مرعب. أصل غير مجرود لا يمسح ولا يصحح، فيعود درس الجرد الأول حاكمًا هنا أيضًا.",
      "CVE معرف موحد لكل ثغرة معلنة، وCVSS درجة خطورة 0-10 بعوامل قابلة للاستغلال وأثر، وقائمة CISA KEV للثغرات المستغلة فعلًا في الواقع. الأولوية الحكيمة: مستغل فعلًا ومكشوف للإنترنت أولًا ولو درجته متوسطة، ثم حرج مكشوف، ثم داخلي بصلاحيات، مع اعتبار حساسية البيانات ووجود ضوابط تعويضية. رقم CVSS وحده بلا سياق يرتب عملك خطأ بثقة زائفة.",
      "المسح المشروع على أصولك: أدوات فحص إعدادات وتحديثات في نظامك، ماسحات ثغرات معروفة ببيانات اعتماد لفحص عميق، ومسح مكتبات مشروعك البرمجي بأدوات مدير حزمك. النتائج فرز: إيجابيات كاذبة تتحقق، وثغرات في مكونات لا تستخدمها فعليًا تخفف، وحرجة مستغلة تعالج فورًا. لا مسح لأنظمة الغير دون إذن صريح مكتوب مهما حسنت النية.",
      "مواعيد واقعية معلنة: مستغل مكشوف خلال 24-72 ساعة، حرج خلال أسبوع-أسبوعين، عالٍ خلال شهر، ومتوسط ضمن دورة تحديث منتظمة، مع نوافذ صيانة ونسخ واختبار وتراجع. ما لا يصحح (نظام قديم حيوي) يخفف: عزل شبكي، تقليل صلاحيات، مراقبة مشددة، خطة استبدال بموعد ومالك. استثناء بلا موعد ومالك ثغرة دائمة متنكرة.",
    ],
    explanationEn: [
      "Vulnerability management is a cycle, not an event: inventory assets, software, and versions; discover via scanning and vendor advisories; assess severity and exposure context; remediate by patch, upgrade, configuration, or isolation; verify by rescanning; report trends, not terrifying alert counts. An uninventoried asset is never scanned or patched, so the first inventory lesson governs here too.",
      "CVE is a unified ID for each disclosed flaw, CVSS a 0–10 severity score from exploitability and impact factors, and CISA's KEV list catalogs flaws actually exploited in the wild. Wise priority: actively exploited and internet-exposed first even if score is medium, then critical exposed, then internal privileged, considering data sensitivity and compensating controls. A CVSS number alone without context orders your work wrongly with false confidence.",
      "Legitimate scanning on your assets: OS configuration/update checkers, known vulnerability scanners with credentials for deep checks, and dependency scanning of your software project via package-manager tools. Triage results: verify false positives, deprioritize flaws in components you do not actually use, treat critical exploited immediately. Never scan others' systems without explicit written permission however good the intent.",
      "Announced realistic deadlines: exploited-exposed within 24–72 hours, critical within one–two weeks, high within a month, medium in regular update cycles, with maintenance windows, backup, testing, rollback. What cannot patch (vital legacy system) is mitigated: network isolation, reduced permissions, tightened monitoring, replacement plan with date and owner. An exception without date and owner is a permanent flaw in disguise.",
    ],
    sections: [
      {
        title: {
          ar: "أولوية بسياق: KEV وتعرض قبل الرقم",
          en: "Context priority: KEV and exposure before the number",
        },
        paragraphs: {
          ar: [
            "ثغرة CVSS 7.5 مستغلة فعلًا على خادم ويب مكشوف تسبق 9.8 في أداة داخلية معزولة لا يصلها إلا مديرون. اسأل لكل ثغرة: مستغلة؟ مكشوفة لمن؟ بيانات حساسة خلفها؟ ضوابط تعويضية؟ ثم رتب. هكذا تفكر فرق أمن ناضجة بدل عبادة الرقم الأعلى.",
            "اشترك بتنبيهات موردي منتجاتك وقائمة KEV وراجعها أسبوعيًا مقابل جردك؛ أغلب كوارث التصحيح ثغرة معلنة مستغلة بقيت أسابيع بلا مالك.",
          ],
          en: [
            "A CVSS 7.5 actively exploited on an exposed web server outranks a 9.8 in an isolated internal tool reachable only by admins. Ask per flaw: exploited? Exposed to whom? Sensitive data behind it? Compensating controls? Then order. That is how mature security teams think instead of worshipping the highest number.",
            "Subscribe to your vendors' advisories and the KEV list, review weekly against your inventory; most patching disasters are a disclosed exploited flaw left weeks without an owner.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم أولوية: مستغل + مكشوف يهزم درجة خام\nflaws = [\n    ("CVE-A web server", 7.5, True, True),\n    ("CVE-B internal tool", 9.8, False, False),\n    ("CVE-C VPN gateway", 8.1, True, True),\n]\ndef priority(f):\n    name, cvss, exploited, exposed = f\n    return (exploited and exposed, cvss)\nfor f in sorted(flaws, key=priority, reverse=True):\n    print(f[0], "CVSS", f[1], "exploited" if f[2] else "")',
          explanation: {
            ar: "المستغل المكشوف يسبق الرقم الأعلى المعزول.",
            en: "Exploited-exposed outranks the higher isolated score.",
          },
          expectedOutput: `CVE-C VPN gateway CVSS 8.1 exploited
CVE-A web server CVSS 7.5 exploited
CVE-B internal tool CVSS 9.8 `,
        },
        table: {
          title: {
            ar: "قرار: ثغرة ظهرت، ما موعدها؟",
            en: "Decision: a flaw appeared, what deadline?",
          },
          headers: {
            ar: ["الحالة", "الموعد", "إجراء مصاحب"],
            en: ["Situation", "Deadline", "Accompanying action"],
          },
          rows: [
            {
              cellsAr: [
                "مستغلة ومكشوفة للإنترنت",
                "24-72 ساعة",
                "تخفيف فوري حتى التصحيح",
              ],
              cellsEn: [
                "Exploited and internet-exposed",
                "24–72 hours",
                "Immediate mitigation until patched",
              ],
            },
            {
              cellsAr: [
                "حرجة على خادم مهم",
                "أسبوع-أسبوعان",
                "اختبار ونسخة ونافذة صيانة",
              ],
              cellsEn: [
                "Critical on important server",
                "One–two weeks",
                "Test, backup, maintenance window",
              ],
            },
            {
              cellsAr: [
                "عالية داخلية محدودة الوصول",
                "30 يومًا",
                "ضمن دورة تحديث مجدولة",
              ],
              cellsEn: [
                "High, limited internal access",
                "30 days",
                "In scheduled update cycle",
              ],
            },
            {
              cellsAr: [
                "نظام قديم لا يصحح",
                "خطة استبدال بموعد",
                "عزل ومراقبة وتقليل صلاحيات",
              ],
              cellsEn: [
                "Legacy system unpatchable",
                "Replacement plan with date",
                "Isolation, monitoring, reduced permissions",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع KEV مقابل جردك أسبوعيًا",
            en: "Tip: review KEV against your inventory weekly",
          },
          body: {
            ar: "قائمة المستغل فعلًا قصيرة نسبيًا وأثرها حاسم؛ عادة أسبوعية تمنع كارثة معلنة.",
            en: "The actually-exploited list is relatively short and decisive; a weekly habit prevents an announced disaster.",
          },
        },
      },
      {
        title: {
          ar: "مسح أصولك ومكتباتك بأدوات مشروعة",
          en: "Scanning your assets and libraries legitimately",
        },
        paragraphs: {
          ar: [
            "ابدأ بما عندك: تحديثات نظام معلقة، إصدارات برمجيات رئيسية مقابل أحدثها، ومسح تبعيات مشروعك البرمجي بأداة مدير الحزم. سجل كل نتيجة: أصل وإصدار وثغرة وخطورة وقرار وموعد ومالك. سجل بسيط منضبط يهزم أداة غالية بلا متابعة.",
            "مسح ببيانات اعتماد (مصادق) يرى إعدادات وحزمًا داخلية فيقلل كاذبًا ويكشف حقيقيًا أكثر من مسح خارجي وحده؛ احمِ حساب المسح بصلاحيات قراءة ومراقبة مشددة لأنه مفتاح ثمين.",
          ],
          en: [
            "Start with what you have: pending OS updates, main software versions versus latest, and dependency scanning of your project via package-manager tooling. Record each finding: asset, version, flaw, severity, decision, deadline, owner. A disciplined simple register beats an expensive tool without follow-through.",
            "Credentialed scanning sees internal settings and packages, reducing false positives and revealing more real flaws than external-only scanning; protect the scan account with read permissions and tight monitoring—it is a precious key.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# آلتك الخاصة: تحديثات معلقة ونسخ (قراءة فقط)\napt list --upgradable 2>/dev/null | head -10\npython3 --version; openssl version 2>/dev/null\n# في مجلد مشروعك الخاص، أمثلة تدقيق اعتماديات:\n# npm audit   |   pip-audit   |   cargo audit",
          explanation: {
            ar: "تحديثات وإصدارات ومسح تبعيات مشروعك أنت.",
            en: "Updates, versions, and dependency audit of your own project.",
          },
          expectedOutput: "Python 3.12.x",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا مسح بلا إذن صريح",
            en: "Warning: no scanning without explicit permission",
          },
          body: {
            ar: "فحص أنظمة الغير قد يكون غير قانوني ومزعجًا تشغيليًا؛ أصولك أو إذن مكتوب محدد النطاق.",
            en: "Probing others' systems can be illegal and operationally disruptive; your assets or written scoped permission only.",
          },
        },
      },
      {
        title: {
          ar: "تصحيح بلا كسر: نوافذ واختبار وتراجع",
          en: "Patching without breaking: windows, testing, rollback",
        },
        paragraphs: {
          ar: [
            "خوف كسر الإنتاج سبب تأجيل مشروع جزئيًا؛ علاجه عملية: نسخة/لقطة قبل، اختبار على بيئة مشابهة أو مجموعة صغيرة أولًا، نافذة صيانة معلنة، خطة تراجع، ومراقبة بعد. تصحيح طارئ مستغل يختصر العملية بوعي موثق لا يلغي النسخة والمراقبة.",
            "أتمتة التحديث للأجهزة الطرفية والمتصفحات، وجدولة خوادم بدفعات، وتقرير امتثال بمواعيد السياسة يجعل التصحيح نظامًا لا بطولات متقطعة.",
          ],
          en: [
            "Fear of breaking production partly justifies delay; its cure is process: backup/snapshot before, test on similar environment or small group first, announced maintenance window, rollback plan, monitoring after. An emergency exploited patch shortens process consciously and documented—it does not cancel backup and monitoring.",
            "Automated updates for endpoints and browsers, batched server scheduling, and compliance reporting against policy deadlines make patching a system, not sporadic heroics.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > patch-policy.txt <<'EOF'\nExploited+exposed: 24-72h | Critical: 1-2 weeks\nHigh: 30 days | Medium: regular cycle\nBefore: backup/snapshot + test group | After: verify + rescan\nExceptions: owner + expiry date + compensating controls\nEOF\ncat patch-policy.txt",
          explanation: {
            ar: "سياسة مواعيد معلنة قابلة للقياس.",
            en: "An announced, measurable deadline policy.",
          },
          expectedOutput: "Exploited+exposed: 24-72h | Critical: 1-2 weeks",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: استثناء بلا موعد ثغرة دائمة",
            en: "Note: an exception without expiry is a permanent flaw",
          },
          body: {
            ar: "كل تأجيل بمالك وموعد انتهاء وضوابط تعويضية، وإلا فهو قبول مخاطرة خفي.",
            en: "Every deferral needs owner, expiry, and compensating controls, else it is hidden risk acceptance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب برقم CVSS وحده",
          en: "Mistake: ordering by CVSS number alone",
        },
        body: {
          ar: "المستغل المكشوف المتوسط أخطر من الحرج المعزول؛ سياق أولًا.",
          en: "Exploited exposed medium beats isolated critical; context first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح بلا معالجة ومتابعة",
          en: "Mistake: scanning without remediation follow-through",
        },
        body: {
          ar: "تقارير متراكمة بلا مالك وموعد ديكور أمني؛ سجل وقرار وتحقق.",
          en: "Piled reports without owner/deadline are security decor; register, decision, verification.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مسح أنظمة لا تملكها بلا إذن",
          en: "Mistake: scanning systems you do not own without permission",
        },
        body: {
          ar: "نية حسنة لا تمنح إذنًا قانونيًا؛ نطاق مكتوب دائمًا.",
          en: "Good intent grants no legal permission; written scope always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل ثغرات أصولك",
          en: "Exercise: your assets' vulnerability register",
        },
        prompt: {
          ar: "افحص تحديثات وإصدارات أجهزتك وبرمجياتك الرئيسية وسجل خمس نتائج بقرار وموعد ومالك، وعالج أخطرها.",
          en: "Check updates and versions of your devices and main software; register five findings with decision, deadline, owner; fix the most dangerous.",
        },
        requirements: {
          ar: ["أصول تملكها فقط.", "تحقق بعد المعالجة بإعادة فحص."],
          en: [
            "Assets you own only.",
            "Verify after remediation by rechecking.",
          ],
        },
        hint: {
          ar: "ابدأ بمتصفح ونظام تشغيل وراوتر وبرامج مكتبية.",
          en: "Start with browser, OS, router, office software.",
        },
        solution: {
          language: "bash",
          code: "cat > vuln-register.txt <<'EOF'\nRouter firmware old -> updated today, verified\nBrowser pending update -> restarted, current\nOld PDF reader unused -> removed\nPhone OS supported -> auto-update on\nEOF\ncat vuln-register.txt",
          explanation: {
            ar: "سجل بقرارات ومواعيد وتحقق لا قائمة خوف.",
            en: "A register with decisions, deadlines, verification—not a fear list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أولوية ثلاث ثغرات",
          en: "Exercise: prioritize three flaws",
        },
        prompt: {
          ar: "رتب: 9.8 داخلية معزولة، 7.5 مستغلة على VPN مكشوف، 8.8 حرجة على خادم ملفات داخلي واسع الوصول. برر وحدد مواعيد.",
          en: "Order: 9.8 isolated internal, 7.5 exploited on exposed VPN, 8.8 critical on widely accessible internal file server. Justify and set deadlines.",
        },
        requirements: {
          ar: ["استغلال وتعرض قبل الرقم وحده.", "موعد وتخفيف لكل واحدة."],
          en: [
            "Exploitation and exposure before number alone.",
            "Deadline and mitigation for each.",
          ],
        },
        hint: {
          ar: "KEV والمكشوف للإنترنت يتصدران عادة.",
          en: "KEV and internet-exposed usually lead.",
        },
        solution: {
          language: "python",
          code: 'order = [("7.5 exploited VPN exposed","24-72h, restrict access now"),\n ("8.8 file server wide access","1-2 weeks, segment meanwhile"),\n ("9.8 isolated internal","30 days, monitor")]\nfor f,d in order: print(f,"->",d)',
          explanation: {
            ar: "سياق التعرض والاستغلال يحكم الترتيب.",
            en: "Exposure and exploitation context governs order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إدارة الثغرات دورة: جرد ومسح وتقييم ومعالجة وتحقق.",
      "KEV وتعرض وسياق قبل رقم CVSS وحده.",
      "مسح مشروع على أصولك أو بإذن مكتوب فقط.",
      "مواعيد معلنة واستثناءات بمالك وانتهاء وتخفيف.",
      "تصحيح بنسخة واختبار وتراجع ومراقبة بعد.",
    ],
    takeawaysEn: [
      "Vulnerability management is a cycle: inventory, scan, assess, remediate, verify.",
      "KEV, exposure, and context before CVSS number alone.",
      "Legitimate scanning on your assets or written permission only.",
      "Announced deadlines; exceptions with owner, expiry, mitigation.",
      "Patch with backup, testing, rollback, monitoring after.",
    ],
    glossary: [
      {
        term: "CVE",
        definition: {
          ar: "معرف موحد لثغرة معلنة.",
          en: "Unified ID for a disclosed flaw.",
        },
      },
      {
        term: "CVSS",
        definition: {
          ar: "درجة خطورة ثغرة 0-10 بعوامل معيارية.",
          en: "0–10 severity score with standard factors.",
        },
      },
      {
        term: "KEV",
        definition: {
          ar: "قائمة CISA للثغرات المستغلة فعلًا.",
          en: "CISA list of actually exploited flaws.",
        },
      },
      {
        term: "Compensating control",
        definition: {
          ar: "ضابط تعويضي يخفف ما لا يصحح فورًا.",
          en: "Control mitigating what cannot patch now.",
        },
      },
      {
        term: "Credentialed scan",
        definition: {
          ar: "مسح مصادق يرى إعدادات داخلية.",
          en: "Authenticated scan seeing internal settings.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: أولوية تصحيح\nflaws = [("VPN 7.5 exploited",0),("files 8.8",1),("isolated 9.8",2)]\nfor name,_ in sorted(flaws, key=lambda f:f[1]): print(name)',
    quiz: [
      {
        questionAr:
          "ثغرة 7.5 مستغلة فعلًا على بوابة VPN مكشوفة مقابل 9.8 معزولة داخليًا. الأولوية؟",
        questionEn:
          "CVSS 7.5 actively exploited on exposed VPN gateway vs 9.8 isolated internally. Priority?",
        optionsAr: [
          "المستغلة المكشوفة أولًا خلال 24-72 ساعة مع تخفيف فوري",
          "9.8 دائمًا لأن الرقم أعلى",
          "لا شيء منهما",
          "الأحدث تاريخًا فقط",
        ],
        optionsEn: [
          "Exploited-exposed first within 24–72h with immediate mitigation",
          "9.8 always, higher number",
          "Neither",
          "Newest by date only",
        ],
        answer: 0,
        explanationAr: "الاستغلال والتعرض يسبقان الرقم وحده.",
        explanationEn: "Exploitation and exposure outrank number alone.",
      },
      {
        questionAr:
          "مسح ثغرات على شبكة شركة لا تعمل بها دون إذن بدافع الفضول. الحكم؟",
        questionEn:
          "Scanning a company network you do not work for without permission, out of curiosity. Verdict?",
        optionsAr: [
          "مسموح بنية حسنة",
          "قد يكون غير قانوني؛ إذن صريح مكتوب محدد النطاق فقط",
          "مسموح ليلًا",
          "مسموح إن لم تغير شيئًا",
        ],
        optionsEn: [
          "Allowed with good intent",
          "Potentially illegal; explicit written scoped permission only",
          "Allowed at night",
          "Allowed if you change nothing",
        ],
        answer: 1,
        explanationAr: "النية لا تمنح إذنًا.",
        explanationEn: "Intent grants no permission.",
      },
      {
        questionAr:
          "نظام قديم حيوي لا يقبل تصحيحًا ولا يستبدل هذا الربع. التصرف الناضج؟",
        questionEn:
          "A vital legacy system cannot patch or be replaced this quarter. Mature action?",
        optionsAr: [
          "تجاهله بصمت",
          "فتحه للإنترنت لتسهيل الوصول",
          "عزل وتقليل صلاحيات ومراقبة وخطة استبدال بمالك وموعد",
          "حذف سجلاته",
        ],
        optionsEn: [
          "Silently ignore it",
          "Expose it to internet for easy access",
          "Isolate, reduce permissions, monitor, replacement plan with owner/date",
          "Delete its logs",
        ],
        answer: 2,
        explanationAr: "تخفيف موثق مؤقت لا قبول خفي دائم.",
        explanationEn:
          "Documented temporary mitigation, not hidden permanent acceptance.",
      },
      {
        questionAr:
          "تقرير مسح فيه 300 تنبيه بلا مالكين ولا مواعيد منذ أشهر. المشكلة الجوهرية؟",
        questionEn:
          "A scan report has 300 alerts without owners or deadlines for months. Core problem?",
        optionsAr: [
          "عدد التنبيهات قليل",
          "الألوان غير واضحة",
          "المسح سريع أكثر من اللازم",
          "لا دورة معالجة وتحقق؛ سجل بقرار وموعد ومالك وإعادة فحص",
        ],
        optionsEn: [
          "Too few alerts",
          "Colors unclear",
          "Scan too fast",
          "No remediation/verification cycle; register with decision, deadline, owner, rescan",
        ],
        answer: 3,
        explanationAr: "المسح بلا متابعة ديكور لا أمن.",
        explanationEn:
          "Scanning without follow-through is decor, not security.",
      },
    ],
  },
  {
    slug: "data-protection-backup-privacy",
    titleAr:
      "حماية البيانات والنسخ الاحتياطي والخصوصية: تصنيف و3-2-1 واستعادة مختبرة",
    titleEn:
      "Data protection, backup, and privacy: classification, 3-2-1, and tested recovery",
    summaryAr:
      "البيانات هي الغنيمة والمسؤولية: صنّفها بحساسيتها، قلّل جمعها، شفّرها راحة وحركة، وانسخها بقاعدة 3-2-1 مع عزل واختبار استعادة، واحترم خصوصية أصحابها بحقوق وصول وحذف. النسخ الجيد يحول فدية وكارثة وحذفًا خاطئًا من نهاية إلى إزعاج مؤقت.",
    summaryEn:
      "Data is both prize and responsibility: classify by sensitivity, collect less, encrypt at rest and in transit, back up by the 3-2-1 rule with isolation and tested restores, and respect owners' privacy with access and deletion rights. Good backup turns ransomware, disaster, and accidental deletion from an ending into a temporary annoyance.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/stopransomware",
    prerequisitesAr: [
      "دروس الفدية والتشفير وتصنيف الأصول السابقة.",
      "معرفة أين تعيش ملفاتك المهمة فعلًا الآن.",
      "وسيلة نسخ خارجية أو سحابية متاحة للتجربة.",
    ],
    prerequisitesEn: [
      "Prior ransomware, encryption, and asset-classification lessons.",
      "Knowing where your important files actually live now.",
      "External or cloud backup means available to try.",
    ],
    objectivesAr: [
      "تصنيف بيانات بحساسية وضوابط متناسبة لكل مستوى.",
      "تطبيق قاعدة 3-2-1 مع عزل وإصدارات واختبار استعادة.",
      "التمييز بين مزامنة ونسخ احتياطي وأرشيف.",
      "حماية بيانات راحة وحركة ومشاركة بأقل صلاحيات.",
      "تطبيق مبادئ خصوصية: تقليل وغرض وموافقة وحقوق أصحاب.",
    ],
    objectivesEn: [
      "Classify data by sensitivity with proportionate controls per level.",
      "Apply 3-2-1 with isolation, versioning, and restore testing.",
      "Distinguish sync, backup, and archive.",
      "Protect data at rest, in transit, and in sharing with least privilege.",
      "Apply privacy principles: minimization, purpose, consent, owner rights.",
    ],
    explanationAr: [
      "تصنيف البيانات أساس تناسب الضوابط: عامة تنشر، داخلية للفريق، سرية لعدد محدود، وشديدة الحساسية (مالية وصحية وهوية) بتشفير وصلاحيات ضيقة وسجلات. بلا تصنيف تعامل كل شيء كعام فيتسرب الحساس، أو كسري فتختنق الإنتاجية ويتجاوز الناس القواعد. اعرف أين تعيش البيانات الحساسة ومن يصلها ولماذا وكم تبقى.",
      "قاعدة 3-2-1: ثلاث نسخ على وسيطين مختلفين وواحدة خارج الموقع، وتحديثها الحديث يضيف عزلًا أو قفل إصدارات ضد الفدية ونسخًا صفري الخطأ مختبرًا. المزامنة السحابية وحدها ليست نسخًا: حذف أو تشفير يتزامن فورًا؛ النسخ الحقيقي بإصدارات تاريخية واستعادة لنقطة سابقة. حدد هدف نقطة استعادة RPO (كم بيانات تخسر) وهدف زمن استعادة RTO (كم تتوقف) بوعي كلفة.",
      "حماية البيانات حالات ثلاث: راحة على قرص بتشفير كامل وصلاحيات، حركة عبر شبكة بـTLS/VPN، واستخدام ومشاركة بروابط منتهية وصلاحيات عرض لا تحرير ووسم مائي عند الحاجة ومنع تنزيل للحساس. مشاركة «أي شخص لديه الرابط» لملف حساس نشر مقنع؛ شارك لأشخاص مسمين بأقل صلاحية وموعد انتهاء وراجع مشاركاتك دوريًا.",
      "الخصوصية ليست سياسة مكتوبة فقط: اجمع أقل ما يلزم لغرض معلن، بموافقة مفهومة، واحفظ بقدر الحاجة ثم احذف، وامنح أصحاب البيانات وصولًا وتصحيحًا وحذفًا وتصديرًا، وأبلغ عن تسرب بصدق وسرعة وفق القانون. بيانات لا تجمعها لا تسرب ولا تبتز بها؛ التقليل أقوى ضابط خصوصية وأمن معًا.",
    ],
    explanationEn: [
      "Data classification grounds proportionate controls: public publishable, internal for the team, confidential for a limited few, highly sensitive (financial, health, identity) with encryption, tight permissions, and logs. Without classification everything is treated as public and sensitive data leaks, or as secret and productivity chokes while people bypass rules. Know where sensitive data lives, who reaches it, why, and how long it stays.",
      "The 3-2-1 rule: three copies, two media types, one offsite; its modern update adds isolation or version locking against ransomware and zero-error tested copies. Cloud sync alone is not backup: deletion or encryption syncs instantly; real backup has historical versions and point-in-time restore. Define recovery point objective RPO (how much data you lose) and recovery time objective RTO (how long you stop) with cost awareness.",
      "Data protection has three states: at rest on disk with full encryption and permissions, in transit over network with TLS/VPN, and in use/sharing with expiring links, view-not-edit permissions, watermarking when needed, and download prevention for sensitive items. 'Anyone with the link' sharing of a sensitive file is disguised publication; share to named people with least permission and expiry, and review shares periodically.",
      "Privacy is not just a written policy: collect the minimum for a declared purpose, with understandable consent, retain only as needed then delete, grant data owners access, correction, deletion, and export, and disclose breaches honestly and quickly per law. Data you never collect cannot leak or be extorted; minimization is the strongest privacy and security control together.",
    ],
    sections: [
      {
        title: {
          ar: "نسخ 3-2-1 عملي لفرد ومكتب صغير",
          en: "Practical 3-2-1 backup for an individual and small office",
        },
        paragraphs: {
          ar: [
            "فرد: أصل على الجهاز، نسخة سحابية بإصدارات، وقرص خارجي يوصّل أسبوعيًا ثم يفصل ويحفظ بعيدًا. مكتب: خادم ملفات ينسخ محليًا سريع الاستعادة وسحابيًا مقفل الإصدارات خارج الموقع، بجدولة آلية وتنبيه فشل يراجعه إنسان. نسخة بلا تنبيه فشل قد ماتت منذ أشهر بصمت.",
            "اختبر استعادة ملف ومجلد ونسخة كاملة دوريًا وقس زمنها؛ اكتشاف نسخة فاسدة يوم الكارثة فشل تخطيط لا حظ سيئ.",
          ],
          en: [
            "Individual: original on device, cloud copy with versions, external drive connected weekly then disconnected and stored away. Office: file server backed up locally for fast restore and to version-locked cloud offsite, automated scheduling with failure alerts a human reviews. A backup without failure alerting may have died silently months ago.",
            "Test restoring a file, a folder, and a full copy periodically and time it; discovering a corrupt backup on disaster day is planning failure, not bad luck.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# طزاجة نسخ احتياطي + اختبار استعادة حقيقي لمجلد مؤقت\nls -lt ~/backup 2>/dev/null | head -5\nmkdir -p /tmp/restore-test && cp ~/backup/* /tmp/restore-test/ 2>/dev/null; ls /tmp/restore-test | head",
          explanation: {
            ar: "عمر النسخة واختبار استعادة فعلي لمجلد مؤقت.",
            en: "Backup age and an actual restore test to a temp folder.",
          },
          expectedOutput: "(restored files listed)",
        },
        table: {
          title: {
            ar: "قرار: بيانات، ما حمايتها المتناسبة؟",
            en: "Decision: data, what proportionate protection?",
          },
          headers: {
            ar: ["المستوى", "مثال", "ضوابط"],
            en: ["Level", "Example", "Controls"],
          },
          rows: [
            {
              cellsAr: ["عامة", "شعار وعروض تسويق", "نشر مقصود ومراجعة دقة"],
              cellsEn: [
                "Public",
                "Logo and marketing decks",
                "Intentional publication, accuracy review",
              ],
            },
            {
              cellsAr: ["داخلية", "إجراءات فريق", "حسابات فريق وصلاحيات دور"],
              cellsEn: [
                "Internal",
                "Team procedures",
                "Team accounts, role permissions",
              ],
            },
            {
              cellsAr: ["سرية", "عقود وخطط", "أسماء محددة وانتهاء وسجل وصول"],
              cellsEn: [
                "Confidential",
                "Contracts and plans",
                "Named people, expiry, access log",
              ],
            },
            {
              cellsAr: [
                "شديدة الحساسية",
                "رواتب وصحة وهوية",
                "تشفير وصلاحيات ضيقة ومراجعة مشددة",
              ],
              cellsEn: [
                "Highly sensitive",
                "Salaries, health, identity",
                "Encryption, tight permissions, strict review",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المزامنة ليست نسخًا احتياطيًا",
            en: "Warning: sync is not backup",
          },
          body: {
            ar: "حذف وتشفير يتزامنان فورًا؛ إصدارات تاريخية وعزل هما النسخ الحقيقي.",
            en: "Deletion and encryption sync instantly; historical versions and isolation are real backup.",
          },
        },
      },
      {
        title: {
          ar: "مشاركة آمنة وصلاحيات بيانات",
          en: "Safe sharing and data permissions",
        },
        paragraphs: {
          ar: [
            "قبل مشاركة ملف حساس اسأل: من يحتاجه فعلًا؟ عرض أم تحرير؟ حتى متى؟ هل فيه بيانات أكثر من اللازم؟ شارك لأسماء محددة بأقل صلاحية وانتهاء، وراجع مشاركات قديمة وألغِ المنسي. روابط عامة لعروض تسويقية لا لرواتب وعقود وهويات.",
            "صلاحيات مجلدات حسب دور ومالك ومراجعة ربع سنوية، وحسابات مغادرين تلغى وملفاتهم تنقل بملكية واضحة لا روابط يتيمة.",
          ],
          en: [
            "Before sharing a sensitive file ask: who truly needs it, view or edit, until when, does it contain more data than needed? Share to named people with least permission and expiry; review old shares and revoke the forgotten. Public links are for marketing decks, not salaries, contracts, and IDs.",
            "Folder permissions by role with an owner and quarterly review; departed accounts revoked and their files transferred with clear ownership, not orphaned links.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم تدقيق مشاركة\nshares = [\n    ("salaries.xlsx", "anyone with link", "CRITICAL: restrict now"),\n    ("logo.png", "public", "ok"),\n    ("contract.pdf", "named: legal@", "ok, expires 30d"),\n]\nfor f, who, verdict in shares: print(f, "->", who, "|", verdict)',
          explanation: {
            ar: "تدقيق مشاركات يكشف النشر المقنع.",
            en: "A sharing audit exposing disguised publication.",
          },
          expectedOutput:
            `salaries.xlsx -> anyone with link | CRITICAL: restrict now
logo.png -> public | ok
contract.pdf -> named: legal@ | ok, expires 30d`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: رابط «أي شخص» لملف حساس نشر فعلي",
            en: "Security: an 'anyone' link for a sensitive file is actual publication",
          },
          body: {
            ar: "الرابط ينتقل ويُفهرس ويسرب؛ أسماء محددة وانتهاء وأقل صلاحية.",
            en: "Links travel, get indexed, and leak; named people, expiry, least permission.",
          },
        },
      },
      {
        title: {
          ar: "خصوصية بالتصميم وتقليل البيانات",
          en: "Privacy by design and data minimization",
        },
        paragraphs: {
          ar: [
            "عند بناء خدمة أو جمع بيانات عملاء: ما أقل بيانات تحقق الغرض؟ هل نحتاج تاريخ ميلاد كاملًا أم سنة؟ موقعًا دقيقًا أم مدينة؟ احذف القديم بجدول احتفاظ معلن، وشفّر الحساس، وقيّد وصول الموظفين، وجهّز إجراءات حقوق أصحاب البيانات وإبلاغ تسرب قبل الحاجة.",
            "كمستخدم راجع صلاحيات تطبيقات وبيانات حساباتك وصدّر واحذف ما لا تحتاجه؛ بصمة أصغر تسريب أصغر وابتزاز أضعف.",
          ],
          en: [
            "When building a service or collecting customer data: what is the least data achieving the purpose? Full birthdate or year? Precise location or city? Delete old data on a declared retention schedule, encrypt the sensitive, restrict staff access, and prepare data-owner rights and breach-notification procedures before need.",
            "As a user, review app permissions and account data, export and delete what you do not need; a smaller footprint means smaller leaks and weaker extortion.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > data-map.txt <<'EOF'\nCustomer emails: purpose=orders, retain=2y, access=support role\nPayment data: handled by payment provider, never stored raw\nBackups: 3-2-1 + version lock, restore tested monthly\nDeletion requests: procedure + owner + 30d SLA\nEOF\ncat data-map.txt",
          explanation: {
            ar: "خريطة بيانات بغرض واحتفاظ ووصول وحذف.",
            en: "Data map with purpose, retention, access, deletion.",
          },
          expectedOutput:
            "Payment data: handled by payment provider, never stored raw",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا تخزن بيانات دفع خامًا أبدًا",
            en: "Tip: never store raw payment data",
          },
          body: {
            ar: "مزود دفع معتمد يتحمل عبء البطاقات؛ تخزينها عندك مخاطرة ومسؤولية بلا مكسب.",
            en: "A certified payment provider carries the card burden; storing them yourself is risk and liability without gain.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزامنة سحابية تسمى نسخًا احتياطيًا",
          en: "Mistake: calling cloud sync a backup",
        },
        body: {
          ar: "حذف وتشفير يتزامنان؛ إصدارات وعزل واختبار استعادة شرط.",
          en: "Deletion/encryption sync; versions, isolation, restore tests required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع بيانات بلا غرض واحتفاظ بلا نهاية",
          en: "Mistake: collecting without purpose, retaining forever",
        },
        body: {
          ar: "كل بيان زائد تسريب ومسؤولية محتملة؛ تقليل وحذف مجدول.",
          en: "Every excess datum is potential leak/liability; minimize and scheduled deletion.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مشاركة حساسة برابط عام دائم",
          en: "Mistake: sensitive sharing via permanent public link",
        },
        body: {
          ar: "نشر مقنع بلا انتهاء ولا مساءلة؛ أسماء وأقل صلاحية وانتهاء.",
          en: "Disguised publication without expiry/accountability; named, least, expiring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة نسخ 3-2-1 لملفاتك",
          en: "Exercise: 3-2-1 backup plan for your files",
        },
        prompt: {
          ar: "حدد ملفاتك الحرجة ونسخها الحالية وفجوات 3-2-1 ونفذ نسخة معزولة واختبر استعادة ملف ومجلد.",
          en: "Identify critical files, current copies, and 3-2-1 gaps; create an isolated copy and test restoring a file and folder.",
        },
        requirements: {
          ar: [
            "ثلاث نسخ ووسيطان وخارج موقع أو عزل موثق.",
            "اختبار استعادة ناجح موقوت.",
          ],
          en: [
            "Three copies, two media, offsite or isolation documented.",
            "Successful timed restore test.",
          ],
        },
        hint: {
          ar: "صور عائلية ومستندات هوية ومشاريع عمل أولًا.",
          en: "Family photos, identity documents, work projects first.",
        },
        solution: {
          language: "bash",
          code: "cat > backup-plan.txt <<'EOF'\nCritical: documents, photos, projects\nCopies: device + cloud versions + weekly external (disconnected)\nRPO: 1 week worst | Restore test: file+folder OK, 4 min\nEOF\ncat backup-plan.txt",
          explanation: {
            ar: "خطة منفذة مختبرة لا نية نسخ.",
            en: "An executed tested plan, not backup intention.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق مشاركات وصلاحيات",
          en: "Exercise: sharing and permissions audit",
        },
        prompt: {
          ar: "راجع مشاركات ملفاتك السحابية وصلاحيات مجلدات مهمة وألغِ روابط عامة حساسة ومنتهية الحاجة.",
          en: "Review cloud file shares and important folder permissions; revoke sensitive public links and expired needs.",
        },
        requirements: {
          ar: ["قائمة مشاركات قبل/بعد.", "حساس لأسماء محددة فقط بعد التدقيق."],
          en: [
            "Before/after sharing list.",
            "Sensitive items named-people only after audit.",
          ],
        },
        hint: {
          ar: "ابحث عن «أي شخص لديه الرابط» أولًا.",
          en: "Hunt 'anyone with the link' first.",
        },
        solution: {
          language: "python",
          code: 'before = ["salaries:anyone-link","contract:anyone-link","logo:public"]\nafter = ["salaries:named HR only","contract:named legal, 30d","logo:public"]\nfor b,a in zip(before,after): print(b,"=>",a)',
          explanation: {
            ar: "تقليل تعرض موثق بلا كسر عمل مشروع.",
            en: "Documented exposure reduction without breaking legitimate work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصنيف بيانات يجعل الضوابط متناسبة لا عشوائية.",
      "3-2-1 مع عزل وإصدارات واختبار استعادة رد الكوارث والفدية.",
      "مزامنة ليست نسخًا؛ حذف وتشفير يتزامنان.",
      "مشاركة حساسة لأسماء بأقل صلاحية وانتهاء لا روابط عامة.",
      "تقليل البيانات أقوى ضابط خصوصية وأمن معًا.",
    ],
    takeawaysEn: [
      "Classification makes controls proportionate, not random.",
      "3-2-1 with isolation, versions, restore tests answers disaster and ransomware.",
      "Sync is not backup; deletion and encryption sync.",
      "Sensitive sharing to named people, least permission, expiry—not public links.",
      "Data minimization is the strongest privacy and security control together.",
    ],
    glossary: [
      {
        term: "3-2-1 backup",
        definition: {
          ar: "ثلاث نسخ ووسيطان وواحدة خارج موقع.",
          en: "Three copies, two media, one offsite.",
        },
      },
      {
        term: "RPO/RTO",
        definition: {
          ar: "هدفا نقطة وزمن الاستعادة المقبولان.",
          en: "Acceptable recovery point/time objectives.",
        },
      },
      {
        term: "Data classification",
        definition: {
          ar: "تصنيف حساسية يحدد ضوابط متناسبة.",
          en: "Sensitivity levels driving proportionate controls.",
        },
      },
      {
        term: "Versioning",
        definition: {
          ar: "إصدارات تاريخية تستعيد نقطة سابقة.",
          en: "Historical versions restoring a prior point.",
        },
      },
      {
        term: "Data minimization",
        definition: {
          ar: "جمع أقل بيانات لغرض معلن فقط.",
          en: "Collecting least data for a declared purpose.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: 3-2-1\nplan = {"copies":3,"media":2,"offsite":1,"isolated":True,"tested":True}\nprint(plan)',
    quiz: [
      {
        questionAr:
          "ملفات شركة على مجلد سحابي متزامن فقط فشفرتها فدية وتزامن التشفير. الخلل؟",
        questionEn:
          "Company files only in a synced cloud folder; ransomware encrypted them and encryption synced. The flaw?",
        optionsAr: [
          "مزامنة ليست نسخًا؛ لا إصدارات معزولة مختبرة",
          "السحابة بطيئة",
          "الملفات كبيرة",
          "الإنترنت انقطع",
        ],
        optionsEn: [
          "Sync is not backup; no isolated tested versions",
          "Cloud is slow",
          "Files too large",
          "Internet cut",
        ],
        answer: 0,
        explanationAr: "النسخ الحقيقي إصدارات وعزل واستعادة سابقة.",
        explanationEn:
          "Real backup means versions, isolation, prior-point restore.",
      },
      {
        questionAr: "ملف رواتب مشارك برابط «أي شخص» منذ سنة. التصرف؟",
        questionEn:
          "A salaries file shared via 'anyone' link for a year. Action?",
        optionsAr: [
          "تركه ما دام لم يشتك أحد",
          "تقييده لأسماء مخولة ومراجعة وصول وسجل مشاركات",
          "تغيير اسم الملف فقط",
          "إرسال الرابط للفريق كله",
        ],
        optionsEn: [
          "Leave it while nobody complained",
          "Restrict to authorized names, review access and sharing log",
          "Rename file only",
          "Send link to whole team",
        ],
        answer: 1,
        explanationAr: "رابط عام لبيانات شديدة الحساسية نشر فعلي.",
        explanationEn:
          "A public link for highly sensitive data is actual publication.",
      },
      {
        questionAr:
          "خدمة تجمع موقعًا دقيقًا وتاريخ ميلاد كاملًا لنشرة بريدية. مبدأ منتهك؟",
        questionEn:
          "A service collects precise location and full birthdate for a newsletter. Violated principle?",
        optionsAr: [
          "التوافر",
          "النسخ الاحتياطي",
          "تقليل البيانات والغرض المحدد",
          "التجزئة",
        ],
        optionsEn: [
          "Availability",
          "Backup",
          "Data minimization and specified purpose",
          "Segmentation",
        ],
        answer: 2,
        explanationAr: "جمع بلا حاجة مخاطرة بلا مكسب.",
        explanationEn: "Collection without need is risk without gain.",
      },
      {
        questionAr: "نسخ احتياطي يعمل منذ سنة ولم تختبر استعادته قط. الحكم؟",
        questionEn: "Backup running a year, restore never tested. Verdict?",
        optionsAr: [
          "مضمون النجاح",
          "الاختبار يفسد النسخ",
          "يكفي حجم النسخة كبيرًا",
          "أمنية لا خطة؛ اختبار استعادة دوري موقوت شرط ثقة",
        ],
        optionsEn: [
          "Guaranteed success",
          "Testing corrupts backups",
          "Large backup size suffices",
          "A wish, not a plan; periodic timed restore tests are the trust condition",
        ],
        answer: 3,
        explanationAr: "نسخة غير مختبرة قد تكون فاسدة صامتة.",
        explanationEn: "An untested backup may be silently corrupt.",
      },
    ],
  },
  {
    slug: "logging-monitoring-detection",
    titleAr: "السجلات والمراقبة والكشف: رؤية الاختراق قبل أن يكبر",
    titleEn:
      "Logging, monitoring, and detection: seeing a breach before it grows",
    summaryAr:
      "ما لا تراه لا توقفه: سجلات دخول وصلاحيات وشبكة وتطبيقات تجمع مركزيًا وتراقب بتنبيهات ذات معنى، وSIEM يربط الأحداث، وخط أساس طبيعي يكشف الشاذ. الكشف المبكر يحول اختراقًا كاملًا إلى حادثة محصورة، والسجلات المحمية من العبث ذاكرة الحقيقة وقت التحقيق.",
    summaryEn:
      "What you cannot see you cannot stop: login, permission, network, and application logs collected centrally and monitored with meaningful alerts, a SIEM correlating events, and a normal baseline revealing anomalies. Early detection turns a full breach into a contained incident, and tamper-protected logs are truth's memory during investigation.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/cybersecurity",
    prerequisitesAr: [
      "دروس سلسلة الهجوم وATT&CK والاستجابة الأولى.",
      "وصول لسجلات حساباتك أو جهازك للمراجعة العملية.",
      "احترام خصوصية: مراقبة أمنية معلنة متناسبة لا تجسس.",
    ],
    prerequisitesEn: [
      "Prior attack-chain, ATT&CK, and first-response lessons.",
      "Access to your account or device logs for practical review.",
      "Privacy respect: declared proportionate security monitoring, not spying.",
    ],
    objectivesAr: [
      "تحديد مصادر سجلات أساسية: هوية ونقطة نهاية وشبكة وتطبيق.",
      "بناء تنبيهات عالية القيمة بلا إغراق إرهاقي.",
      "شرح SIEM وربط أحداث وخط أساس وكشف شذوذ.",
      "حماية سجلات من عبث وحذف واحتفاظ مناسب.",
      "مراجعة نشاط حساباتك الشخصية واستخراج إشارات اختراق.",
    ],
    objectivesEn: [
      "Identify core log sources: identity, endpoint, network, application.",
      "Build high-value alerts without fatigue flooding.",
      "Explain SIEM, event correlation, baselines, and anomaly detection.",
      "Protect logs from tampering/deletion with suitable retention.",
      "Review your personal account activity and extract breach signals.",
    ],
    explanationAr: [
      "مصادر السجلات الأساسية: هوية (دخول ناجح/فاشل وMFA وتغيير كلمات وصلاحيات)، نقطة نهاية (عمليات وبرمجيات خبيثة وعزل EDR)، شبكة (جدار وDNS وVPN وحركة غريبة)، تطبيقات وبريد (مشاركات وقواعد تحويل وتنزيلات جماعية)، وسحابة (إنشاء مفاتيح وتغيير إعدادات). قاعدة تحويل بريد خارجي صامتة بعد اختراق حساب من أخطر إشارات التجسس على المراسلات.",
      "تنبيهات عالية القيمة قليلة وحاسمة: دخول من بلد/جهاز جديد لحساب حساس، فشل MFA متكرر، إنشاء مدير جديد، قاعدة تحويل بريد، تنزيل جماعي، تشفير ملفات سريع، تعطيل حماية، تغيير إعدادات أمنية. إغراق آلاف التنبيهات التافهة يرهق البشر فيتجاهلون الحقيقي؛ ضبط عتبات وسياق وخط أساس طبيعي لكل مستخدم ونظام يجعل الشاذ يبرز.",
      "SIEM يجمع سجلات من مصادر كثيرة ويربطها: فشل دخول متكرر ثم نجاح من عنوان غريب ثم قاعدة تحويل بريد ثم تنزيل جماعي قصة اختراق واحدة لا أربعة أحداث مبعثرة. فرق SOC تراقب وتصنف وتستجيب، وأدوات XDR توسع الربط لنقاط نهاية وبريد وسحابة. للصغار: تنبيهات مزودي خدماتهم وEDR مدار ومراجعة أسبوعية منضبطة بداية واقعية.",
      "السجلات نفسها هدف: مهاجم يمسح آثارًا، لذلك تجميع مركزي خارج الجهاز، حماية من تعديل وحذف، تزامن وقت دقيق، واحتفاظ كافٍ لاكتشاف اختراق بطيء (أشهر غالبًا) مع موازنة خصوصية وكلفة. ومراقبة الموظفين أمنية معلنة متناسبة لغرض حماية لا تجسس على حياة شخصية؛ الشفافية شرط ثقة وقانون في بلدان كثيرة.",
    ],
    explanationEn: [
      "Core log sources: identity (successful/failed logins, MFA, password/permission changes), endpoint (processes, malware, EDR isolation), network (firewall, DNS, VPN, strange traffic), applications/email (shares, forwarding rules, bulk downloads), and cloud (key creation, config changes). A silent external email-forwarding rule after account compromise is among the most dangerous mail-espionage signals.",
      "High-value alerts are few and decisive: login from new country/device to a sensitive account, repeated MFA failures, new admin creation, email forwarding rule, bulk download, rapid file encryption, protection disabled, security settings changed. Flooding thousands of trivial alerts fatigues humans into ignoring the real; tuning thresholds, context, and a normal baseline per user/system makes anomalies stand out.",
      "A SIEM collects logs from many sources and correlates them: repeated login failures, then success from a strange address, then a mail-forwarding rule, then bulk download is one breach story, not four scattered events. SOC teams monitor, triage, and respond; XDR extends correlation across endpoint, email, and cloud. For small organizations: provider alerts, managed EDR, and disciplined weekly review are a realistic start.",
      "Logs themselves are a target: attackers erase traces, so centralize off-device, protect from modification/deletion, synchronize time accurately, and retain long enough to discover slow breaches (often months), balancing privacy and cost. Employee security monitoring must be declared and proportionate for protection, not spying on personal life; transparency is a trust and legal condition in many countries.",
    ],
    sections: [
      {
        title: {
          ar: "نشاط حساباتك: أول SOC شخصي",
          en: "Your account activity: a personal first SOC",
        },
        paragraphs: {
          ar: [
            "راجع نشاط بريدك وحساباتك الحرجة: جلسات وأجهزة وأماكن دخول وقواعد تحويل وفلاتر وتطبيقات مرتبطة. جلسة بلد غريب أو قاعدة تحويل لم تنشئها إنذار اختراق يستدعي تغيير كلمة وإلغاء جلسات وMFA ومراجعة شاملة فورًا.",
            "فعّل تنبيهات دخول جديد وتغييرات أمنية في حساباتك المهمة واجعل بريد التنبيهات حسابًا محميًا تراجعه فعلًا لا صندوقًا مهملًا.",
          ],
          en: [
            "Review critical email/account activity: sessions, devices, login locations, forwarding rules, filters, connected apps. A strange-country session or a forwarding rule you did not create is a breach alarm demanding password change, session revocation, MFA, and full review immediately.",
            "Enable new-login and security-change alerts on important accounts and make the alert mailbox a protected account you actually review, not a neglected inbox.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > account-review.txt <<'EOF'\n[ ] Sessions/devices: all recognized\n[ ] Forwarding rules/filters: none unexpected\n[ ] Connected apps: reviewed, old revoked\n[ ] Login/security alerts: ON to protected mailbox\n[ ] Recovery email/phone: current\nEOF\ncat account-review.txt",
          explanation: {
            ar: "مراجعة حساب دورية تكشف تجسسًا صامتًا.",
            en: "Periodic account review exposing silent espionage.",
          },
          expectedOutput: "[ ] Forwarding rules/filters: none unexpected",
        },
        table: {
          title: {
            ar: "قرار: إشارة، ما خطورتها وإجراءها؟",
            en: "Decision: signal, how severe and what action?",
          },
          headers: {
            ar: ["الإشارة", "الخطورة", "الإجراء"],
            en: ["Signal", "Severity", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة تحويل بريد خارجي جديدة",
                "عالية جدًا",
                "تحقيق حساب فوري وتغيير كلمة وجلسات",
              ],
              cellsEn: [
                "New external mail-forwarding rule",
                "Very high",
                "Immediate account investigation, password/sessions",
              ],
            },
            {
              cellsAr: [
                "مدير جديد أنشئ ليلًا",
                "عالية",
                "تحقق من منشئ وغرض فورًا",
              ],
              cellsEn: [
                "New admin created at night",
                "High",
                "Verify creator and purpose now",
              ],
            },
            {
              cellsAr: [
                "تشفير ملفات جماعي سريع",
                "حرجة",
                "عزل نقطة نهاية فوري",
              ],
              cellsEn: [
                "Rapid mass file encryption",
                "Critical",
                "Isolate endpoint immediately",
              ],
            },
            {
              cellsAr: [
                "فشل دخول واحد معتاد",
                "منخفضة",
                "تسجيل ومراقبة نمط فقط",
              ],
              cellsEn: [
                "Single usual login failure",
                "Low",
                "Log and watch pattern only",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قاعدة تحويل بريد غريبة تعني اختراقًا غالبًا",
            en: "Warning: a strange mail-forwarding rule usually means compromise",
          },
          body: {
            ar: "مهاجم ينسخ مراسلاتك صامتًا؛ احذف القاعدة بعد توثيق وغيّر كلمة وألغِ جلسات وراجع الكل.",
            en: "An attacker silently copies your mail; document then delete the rule, change password, revoke sessions, review everything.",
          },
        },
      },
      {
        title: {
          ar: "تنبيهات بلا إرهاق: قليل حاسم",
          en: "Alerts without fatigue: few and decisive",
        },
        paragraphs: {
          ar: [
            "صمم تنبيهًا بسؤال: ما الإجراء البشري عند وصوله ومن يملكه وخلال كم؟ تنبيه بلا إجراء ضجيج يحذف أو يضبط. ابدأ بعشرة تنبيهات حاسمة من الدرس وراجع أسبوعيًا كاذبها وحقيقيها واضبط عتبات بسياق عملك.",
            "خط أساس طبيعي: موظف يدخل عادة من مدينته صباحًا وينزل ملفات قليلة؛ دخول ليلي من قارة أخرى وتنزيل جماعي شذوذ يستحق تحقيقًا حتى لو كلمة المرور صحيحة.",
          ],
          en: [
            "Design an alert by asking: what human action on arrival, who owns it, within how long? An alert without action is noise to delete or tune. Start with ten decisive alerts from this lesson, review false and true weekly, tune thresholds to your work context.",
            "Normal baseline: an employee usually logs in from their city mornings and downloads few files; a night login from another continent with bulk download deserves investigation even with a correct password.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'alerts = [\n ("new admin created","page on-call now"),\n ("mail forwarding rule","investigate account today"),\n ("mass file encryption","isolate endpoint immediately"),\n ("single failed login","log only, no page"),\n]\nfor a, action in alerts: print(a,"->",action)',
          explanation: {
            ar: "كل تنبيه بإجراء ومالك أو لا تنبيه.",
            en: "Every alert with action and owner, or no alert.",
          },
          expectedOutput:
            `new admin created -> page on-call now
mail forwarding rule -> investigate account today
mass file encryption -> isolate endpoint immediately
single failed login -> log only, no page`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تنبيه بلا إجراء ضجيج",
            en: "Tip: an alert without action is noise",
          },
          body: {
            ar: "احذف أو اضبط ما لا يغير سلوك إنسان؛ الإرهاق يخفي الحقيقي.",
            en: "Delete or tune what changes no human behavior; fatigue hides the real.",
          },
        },
      },
      {
        title: {
          ar: "حماية السجلات واحتفاظ وخصوصية",
          en: "Log protection, retention, and privacy",
        },
        paragraphs: {
          ar: [
            "اجمع سجلات مركزيًا خارج أجهزتها بصلاحيات ضيقة وحماية حذف وتزامن وقت، واحتفظ بمدة تكشف اختراقًا بطيئًا وفق سياسة وقانون، وقلل بيانات شخصية زائدة في السجلات. سجل محذوف أو معدل يهدم تحقيقًا وثقة وربما التزامًا قانونيًا.",
            "أعلن مراقبة أمنية للموظفين بغرضها وحدودها ومدة احتفاظها؛ شفافية متناسبة تحمي المؤسسة قانونيًا وإنسانيًا وتجعل الإبلاغ عن حوادث أسرع.",
          ],
          en: [
            "Collect logs centrally off their devices with tight permissions, deletion protection, and time synchronization; retain long enough to reveal slow breaches per policy and law; minimize excess personal data in logs. Deleted or altered logs destroy investigations, trust, and possibly legal obligations.",
            "Declare security monitoring to staff with purpose, limits, and retention; proportionate transparency protects the organization legally and humanly and speeds incident reporting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > logging-policy.txt <<'EOF'\nSources: identity, endpoint/EDR, firewall/DNS, email, cloud\nCentral: off-device, tamper-protected, time-synced\nRetention: per policy/law, privacy-minimized\nAlerts: 10 decisive, each with owner + action + SLA\nEOF\ncat logging-policy.txt",
          explanation: {
            ar: "سياسة سجلات وتنبيهات موجزة قابلة للتنفيذ.",
            en: "A concise executable logging/alerting policy.",
          },
          expectedOutput: "Alerts: 10 decisive, each with owner + action + SLA",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اكتشاف بطيء يعني احتفاظًا كافيًا",
            en: "Note: slow discovery means sufficient retention",
          },
          body: {
            ar: "اختراقات تكتشف بعد أشهر؛ سجلات أسبوع واحد ذاكرة قصيرة عمياء.",
            en: "Breaches surface after months; one week of logs is blind short memory.",
          },
        },
      },
      {
        title: {
          ar: "أدوات ملموسة: journalctl في Linux وعارض الأحداث في Windows وSysmon",
          en: "Concrete tools: journalctl on Linux, Event Viewer on Windows, and Sysmon",
        },
        paragraphs: {
          ar: [
            "على Linux سجلات النظام في journald وتقرؤها بأمر journalctl. الأمر في المثال يطلب سجلات خدمة SSH منذ اليوم، و--no-pager يعرضها مباشرة دون صفحة تمرير، وtail -n 20 يبقي آخر عشرين سطرًا فقط بداية سهلة لا تغرقك. على Windows افتح عارض الأحداث (Event Viewer) ثم سجلات Windows ثم الأمان (Security): الحدث 4624 دخول ناجح، و4625 دخول فاشل، وتكرار 4625 من مصدر واحد في دقائق علامة تخمين كلمات مرور. أداة Sysmon المجانية من Microsoft تضيف تسجيلًا أعمق (إنشاء العمليات واتصالات الشبكة) حيث لا يكفي التسجيل الافتراضي، وهي مدخل عملي لما تستخدمه فرق SOC.",
            "اقرأ المخرجات سطرًا سطرًا: السطران الأولان Failed password for invalid user admin من 192.168.56.20 يعنيان محاولتي دخول باسم مستخدم غير موجود أصلًا من عنوان مختبري — نمط تخمين آلي. السطر الثالث Accepted publickey for sara يعني دخولًا ناجحًا بمفتاح تشفير لا بكلمة مرور، وهو النمط الذي تريد رؤيته لحساباتك. السؤال الدفاعي بعد كل سطر: هل هذا متوقع؟ ومن أين؟ وفي أي وقت؟ سجل لا يُقرأ ولا يُنبّه لا يحمي أحدًا.",
          ],
          en: [
            "On Linux, system logs live in journald and you read them with journalctl. The example asks for the SSH service's logs since today; --no-pager prints them directly without a scrolling pager, and tail -n 20 keeps only the last twenty lines, an easy start that does not drown you. On Windows, open Event Viewer, then Windows Logs, then Security: event 4624 is a successful logon, 4625 a failed one, and repeated 4625s from one source within minutes signal password guessing. Microsoft's free Sysmon adds deeper logging (process creation, network connections) where defaults fall short, a practical entry to what SOC teams use.",
            "Read the output line by line: the first two lines, Failed password for invalid user admin from 192.168.56.20, are two login attempts with a username that does not even exist, from a lab address — an automated guessing pattern. The third line, Accepted publickey for sara, is a successful login by cryptographic key rather than password, the pattern you want for your accounts. After every line ask the defender's questions: is this expected? From where? At what time? A log nobody reads and nothing alerts on protects no one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# على خادمك أو آلتك الافتراضية أنت\njournalctl -u ssh --since today --no-pager | tail -n 20",
          explanation: {
            ar: "‏journalctl قارئ السجلات، و-u ssh يعني «وحدة خدمة SSH فقط»، و--since today يعني «منذ بداية اليوم»، والأنبوب | يمرر النتيجة إلى tail الذي يعرض آخر عشرين سطرًا.",
            en: "journalctl is the log reader, -u ssh means 'the SSH service unit only', --since today means 'from the start of today', and the pipe | passes the result to tail, which shows the last twenty lines.",
          },
          expectedOutput:
            "Failed password for invalid user admin from 192.168.56.20 port 51234 ssh2\nFailed password for invalid user admin from 192.168.56.20 port 51240 ssh2\nAccepted publickey for sara from 192.168.56.1 port 51302 ssh2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عدّ قبل أن تقرأ",
            en: "Tip: count before you read",
          },
          body: {
            ar: "عند اشتباهك بتخمين كلمات مرور، عدّ المحاولات الفاشلة أولًا بأمر مثل journalctl -u ssh --since today | grep -c «Failed password»؛ رقم صغير يطمئنك، ورقم بالآلاف يعني حدّ معدل وحظر مصدر ومراجعة فورية.",
            en: "When you suspect password guessing, count failures first with a command like journalctl -u ssh --since today | grep -c 'Failed password'; a small number reassures, thousands mean rate limiting, blocking the source, and immediate review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات تجمع ولا تراجع ولا تنبه",
          en: "Mistake: logs collected, never reviewed or alerted",
        },
        body: {
          ar: "أرشيف صامت لا يكشف شيئًا؛ تنبيهات حاسمة ومراجعة دورية.",
          en: "A silent archive detects nothing; decisive alerts and periodic review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إغراق تنبيهات يرهق البشر",
          en: "Mistake: alert flooding fatiguing humans",
        },
        body: {
          ar: "الحقيقي يضيع في الضجيج؛ قليل مضبوط بإجراء ومالك.",
          en: "The real drowns in noise; few, tuned, with action and owner.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سجلات على الجهاز نفسه قابلة للحذف",
          en: "Mistake: logs only on the same deletable device",
        },
        body: {
          ar: "مهاجم يمسح آثاره؛ تجميع مركزي محمي من عبث.",
          en: "Attackers erase traces; central tamper-protected collection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراجعة نشاط حسابات حرجة",
          en: "Exercise: critical account activity review",
        },
        prompt: {
          ar: "راجع جلسات وقواعد تحويل وتطبيقات مرتبطة وتنبيهات بريدك وحسابين حرجين ووثق وأصلح الغريب.",
          en: "Review sessions, forwarding rules, connected apps, and alerts for email and two critical accounts; document and fix anomalies.",
        },
        requirements: {
          ar: ["لا جلسات أو قواعد غريبة متبقية.", "تنبيهات دخول جديد مفعلة."],
          en: [
            "No strange sessions or rules remaining.",
            "New-login alerts enabled.",
          ],
        },
        hint: {
          ar: "إعدادات الأمان ثم النشاط والأجهزة في كل حساب.",
          en: "Security settings, then activity and devices, per account.",
        },
        solution: {
          language: "bash",
          code: "cat > activity-review.txt <<'EOF'\nEmail: sessions recognized, no forwarding rules, alerts ON\nBank: device recognized, alerts ON\nCloud: old connected app revoked\nEOF\ncat activity-review.txt",
          explanation: {
            ar: "مراجعة موثقة بإصلاحات فعلية.",
            en: "Documented review with actual fixes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عشرة تنبيهات حاسمة",
          en: "Exercise: ten decisive alerts",
        },
        prompt: {
          ar: "صمم قائمة تنبيهات لفريقك أو حساباتك: إشارة وإجراء ومالك وزمن استجابة، واحذف ما بلا إجراء.",
          en: "Design an alert list for your team/accounts: signal, action, owner, response time; delete anything without action.",
        },
        requirements: {
          ar: ["عشرة تنبيهات كحد أقصى مبدئيًا.", "كل تنبيه بإجراء ومالك."],
          en: [
            "Ten alerts maximum initially.",
            "Every alert with action and owner.",
          ],
        },
        hint: {
          ar: "ابدأ بإشارات الدرس عالية القيمة.",
          en: "Start with the lesson's high-value signals.",
        },
        solution: {
          language: "python",
          code: 'alerts = {"new admin":"verify now","forwarding rule":"investigate today",\n "mass encryption":"isolate now","bulk download":"review today"}\nfor a,act in alerts.items(): print(a,"->",act)',
          explanation: {
            ar: "قليل حاسم يهزم إغراقًا مرهقًا.",
            en: "Few and decisive beats fatiguing flood.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجلات هوية ونقطة نهاية وشبكة وبريد وسحابة أساس رؤية.",
      "تنبيهات قليلة حاسمة بإجراء ومالك تهزم إغراقًا.",
      "SIEM يربط أحداثًا مبعثرة قصة اختراق واحدة.",
      "سجلات مركزية محمية واحتفاظ كافٍ وخصوصية متناسبة.",
      "قاعدة تحويل بريد غريبة إنذار اختراق صامت.",
    ],
    takeawaysEn: [
      "Identity, endpoint, network, email, cloud logs are the seeing base.",
      "Few decisive alerts with action/owner beat flooding.",
      "SIEM correlates scattered events into one breach story.",
      "Central protected logs, sufficient retention, proportionate privacy.",
      "A strange mail-forwarding rule alarms silent compromise.",
    ],
    glossary: [
      {
        term: "SIEM",
        definition: {
          ar: "تجميع سجلات وربط أحداث وتنبيه مركزي.",
          en: "Central log collection, correlation, alerting.",
        },
      },
      {
        term: "SOC",
        definition: {
          ar: "مركز عمليات أمن يراقب ويستجيب.",
          en: "Security operations center monitoring/responding.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس طبيعي يكشف الشاذ.",
          en: "Normal pattern revealing anomalies.",
        },
      },
      {
        term: "XDR",
        definition: {
          ar: "كشف موسع عبر نهاية وبريد وسحابة.",
          en: "Extended detection across endpoint/email/cloud.",
        },
      },
      {
        term: "Tamper protection",
        definition: {
          ar: "حماية سجلات من تعديل وحذف.",
          en: "Protecting logs from alteration/deletion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — عرض أمن سيبراني: تنبيهات حاسمة\nalerts = ["new admin","forwarding rule","mass encryption"]\nfor a in alerts: print("ALERT:", a)',
    quiz: [
      {
        questionAr:
          "وجدت قاعدة تحويل بريد خارجي لم تنشئها في حساب عملك. التصرف؟",
        questionEn:
          "You found an external mail-forwarding rule you did not create in your work account. Action?",
        optionsAr: [
          "توثيق وإبلاغ أمن وتغيير كلمة وإلغاء جلسات وتحقيق شامل",
          "تجاهلها ما دام البريد يعمل",
          "حذف بريدك كله",
          "إرسال القاعدة لزملائك",
        ],
        optionsEn: [
          "Document, report to security, change password, revoke sessions, full investigation",
          "Ignore while mail works",
          "Delete all your mail",
          "Forward the rule to colleagues",
        ],
        answer: 0,
        explanationAr: "تحويل صامت علامة تجسس مراسلات بعد اختراق.",
        explanationEn:
          "Silent forwarding signals mail espionage after compromise.",
      },
      {
        questionAr: "فريق يتلقى 2000 تنبيه يوميًا ويتجاهل أغلبها. الإصلاح؟",
        questionEn: "A team gets 2,000 alerts daily and ignores most. The fix?",
        optionsAr: [
          "تنبيهات أكثر",
          "تنبيهات قليلة حاسمة مضبوطة بإجراء ومالك ومراجعة كاذب/حقيقي",
          "إطفاء السجلات",
          "توظيف لوم أسرع",
        ],
        optionsEn: [
          "More alerts",
          "Few decisive tuned alerts with action/owner and false/true review",
          "Turn off logs",
          "Faster blame",
        ],
        answer: 1,
        explanationAr: "الإرهاق يخفي الحقيقي؛ ضبط وسياق.",
        explanationEn: "Fatigue hides the real; tune with context.",
      },
      {
        questionAr:
          "أحداث مبعثرة: فشل دخول متكرر ثم نجاح غريب ثم تنزيل جماعي. قيمة SIEM؟",
        questionEn:
          "Scattered events: repeated login failures, strange success, bulk download. SIEM value?",
        optionsAr: [
          "تخزينها فقط",
          "حذف القديم",
          "ربطها قصة اختراق واحدة وتنبيه مبكر",
          "تجميل تقارير",
        ],
        optionsEn: [
          "Storing only",
          "Deleting old events",
          "Correlating into one breach story with early alert",
          "Beautifying reports",
        ],
        answer: 2,
        explanationAr: "الربط يحول إشارات ضعيفة لكشف حاسم.",
        explanationEn:
          "Correlation turns weak signals into decisive detection.",
      },
      {
        questionAr:
          "سجلات خادم محذوفة بعد اختراق وكانت على الخادم نفسه فقط. الدرس؟",
        questionEn:
          "Server logs deleted after breach; they lived only on that server. Lesson?",
        optionsAr: [
          "لا سجلات أفضل",
          "سجلات ورقية فقط",
          "حذف أسرع مستقبلًا",
          "تجميع مركزي محمي من عبث واحتفاظ كافٍ",
        ],
        optionsEn: [
          "No logs is better",
          "Paper logs only",
          "Faster deletion next time",
          "Central tamper-protected collection and sufficient retention",
        ],
        answer: 3,
        explanationAr: "ذاكرة الحقيقة يجب أن تعيش خارج مسرح الجريمة.",
        explanationEn: "Truth's memory must live outside the crime scene.",
      },
    ],
  },
];
