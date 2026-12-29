import type { CourseLesson } from "@/data/course-types";

export const cloudSecurityUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "cloud-cspm-cnapp-posture",
    titleAr:
      "إدارة الوضعية الأمنية السحابية (CSPM & CNAPP): من نتائج متناثرة إلى مسارات هجوم",
    titleEn:
      "Cloud posture management (CSPM & CNAPP): from scattered findings to attack paths",
    summaryAr:
      "حسابات سحابية تنمو أسرع من مراجعة بشرية. درس إدارة وضعية الأمن السحابي (CSPM) ومنصات حماية تطبيقات سحابية أصلية (CNAPP): فحص إعدادات وهويات وثغرات وأعباء عمل باستمرار، ترتيب نتائج بمسارات هجوم (Attack Paths) وتعرض فعلي لا بعدد تنبيهات، إصلاح آلي آمن أو بطلبات مراجعة، وقياس وضعية يتحسن فعلًا لا تقرير يتضخم.",
    summaryEn:
      "Cloud accounts grow faster than human review. This lesson covers cloud security posture management (CSPM) and cloud-native application protection platforms (CNAPP): continuous scanning of configuration, identity, vulnerabilities, and workloads; prioritizing findings by attack paths and actual exposure, not alert counts; safe automated or review-request remediation; and posture measurement that actually improves, not a swelling report.",
    duration: "65 دقيقة",
    source: "https://cloudsecurityalliance.org/research/cloud-controls-matrix",
    prerequisitesAr: [
      "جرد وسجلات وحواجز وفحوص IaC من دروس سابقة تجتمع هنا وضعية مستمرة.",
      "أخلاقية: فحص حساباتك ومنظمتك فقط بصلاحيات قراءة ضيقة لأدوات فحص.",
    ],
    prerequisitesEn: [
      "Inventory, logs, guardrails, and IaC scanning from previous lessons converge here as continuous posture.",
      "Ethics: scan only your accounts and organization with narrow read rights for scanning tools.",
    ],
    objectivesAr: [
      "فحص وضعية حسابات متعددة باستمرار: إعدادات وهويات وثغرات وبيانات مكشوفة.",
      "ترتيب نتائج بمسارات هجوم وتعرض إنترنت وحساسية بيانات لا بخطورة مجردة.",
      "إصلاح نتائج آليًا بأمان أو بطلبات كود مراجعة بحسب خطورة تغيير.",
      "ربط CSPM بحواجز وقائية تمنع تكرار نتائج أصلحت يدويًا.",
      "قياس وضعية بمؤشرات إصلاح وزمن وتعرض لا بعدد نتائج خام.",
    ],
    objectivesEn: [
      "Continuously scan multi-account posture: configuration, identity, vulnerabilities, exposed data.",
      "Prioritize findings by attack paths, internet exposure, and data sensitivity, not bare severity.",
      "Remediate findings safely automatically or via reviewed code requests by change risk.",
      "Link CSPM to preventive guardrails stopping recurrence of hand-fixed findings.",
      "Measure posture by repair, time, and exposure indicators, not raw finding counts.",
    ],
    explanationAr: [
      "إدارة وضعية الأمن السحابي (CSPM) تفحص حساباتك باستمرار ضد معايير وسياسات: تخزين عام، منافذ مفتوحة، تشفير غائب، هويات مفرطة، سجلات معطلة. منصات CNAPP توسع النظر لأعباء عمل وثغرات وحاويات ومسارات هجوم تربط نتائج متفرقة بسلسلة اختراق محتملة. فحص دوري بشري لا يواكب موارد تولد وتموت يوميًا؛ وضعية مستمرة آلية ضرورة لا رفاهية.",
      "ترتيب النتائج فن النضج: ألف نتيجة متوسطة في مختبر معزول أقل أهمية من مسار هجوم واحد يجمع خادمًا مكشوفًا بهوية واسعة تصل بيانات سرية. مسار هجوم (Attack Path) يرسم سلسلة: دخول إنترنت، ثغرة أو صلاحية، حركة جانبية، بيانات حساسة. إصلاح حلقة واحدة رخيصة في سلسلة خطرة قد يفوق إصلاح مئة نتيجة معزولة.",
      "إصلاح آلي آمن لأخطار واضحة منخفضة المخاطر: إغلاق عمومية تخزين، تفعيل تشفير، وسم مورد بمالك حسابه. تغييرات أخطر — شبكة إنتاج وصلاحيات — بطلب كود IaC مراجع يصلح مصدرًا لا موردًا حيًا فقط، وإلا عاد الخطأ عند نشر تالٍ. إصلاح مورد حي دون كوده انحراف جديد متنكر حلًا.",
      "قياس وضعية صادق: زمن إصلاح حرج مكشوف، عدد مسارات هجوم مفتوحة لبيانات سرية، نسبة حسابات بسجلات وحواجز كاملة، ونتائج متكررة بعد إصلاح. عدد نتائج خام يرتفع بفحص أفضل فيبدو تدهورًا وهو تحسن رؤية. مؤشرات تقود قرارًا وتمويلًا ومساءلة مالكين، لا لوحة ملونة لاجتماع.",
    ],
    explanationEn: [
      "Cloud security posture management (CSPM) continuously scans your accounts against benchmarks and policies: public storage, open ports, missing encryption, excessive identities, disabled logs. CNAPP platforms widen the view to workloads, vulnerabilities, containers, and attack paths linking scattered findings into a possible breach chain. Periodic human review cannot keep up with resources born and dying daily; continuous automated posture is necessity, not luxury.",
      "Finding prioritization is the maturity art: a thousand medium findings in an isolated sandbox matter less than one attack path combining an exposed server with a broad identity reaching confidential data. An attack path draws the chain: internet entry, flaw or permission, lateral movement, sensitive data. Fixing one cheap link in a dangerous chain may outweigh fixing a hundred isolated findings.",
      "Safe automated remediation for clear low-risk dangers: closing public storage, enabling encryption, tagging a resource with its account owner. Riskier changes—production network and permissions—via reviewed IaC code requests fixing the source, not only the live resource, or the error returns next deploy. Fixing a live resource without its code is new drift disguised as a solution.",
      "Honest posture measurement: repair time for exposed critical findings, open attack paths to confidential data, percentage of accounts with complete logs and guardrails, and findings recurring after repair. Raw finding counts rise with better scanning, looking like deterioration while vision improves. Indicators drive decisions, funding, and owner accountability—not a colorful board for a meeting.",
    ],
    sections: [
      {
        title: {
          ar: "فحص مستمر عبر حسابات ومناطق",
          en: "Continuous scanning across accounts and regions",
        },
        paragraphs: {
          ar: [
            "أداة فحص بهوية قراءة ضيقة عبر منظمة كاملة ومناطق معتمدة وغير معتمدة معًا؛ مورد في منطقة منسية نتيجة بحد ذاته. معايير CIS وسياسات منظمة خاصة وتصنيف بيانات يغذي خطورة نتيجة بسياقها الحقيقي.",
            "فحص عند تغيير لا بجدول فقط: مورد جديد مكشوف ينبّه بدقائق من إنشائه لا بتقرير أسبوعي. أحداث سجل تدقيق تغذي فحصًا فوريًا لأفعال حساسة، وجدول دوري يصيد انحرافًا صامتًا.",
          ],
          en: [
            "A scanning tool with narrow read identity across the whole organization and approved plus unapproved regions together; a resource in a forgotten region is itself a finding. CIS benchmarks, custom org policies, and data classification feed finding severity with real context.",
            "Scanning on change, not only on schedule: a newly exposed resource alerts within minutes of creation, not in a weekly report. Audit-log events feed instant checks for sensitive actions, and a periodic schedule catches silent drift.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ملخص نتائج وضع بتعرض (استعلام مفاهيمي)\ncat <<'EOF'\nCritical exposed to internet:        3  <- fix today\nHigh with path to confidential data: 7  <- fix this week\nMedium isolated sandbox:           412  <- batch + guardrail\nAccounts missing audit log:          0  <- guardrail works\nEOF",
          explanation: {
            ar: "ملخص وضعية مرتب بتعرض ومسار لا بعدد خام.",
            en: "Posture summary ordered by exposure and path, not raw count.",
          },
          expectedOutput: "Critical exposed to internet:        3",
        },
        table: {
          title: {
            ar: "قرار: إصلاح آلي أم طلب مراجعة؟",
            en: "Decision: automated remediation or review request?",
          },
          headers: {
            ar: ["النتيجة", "الأسلوب", "لماذا"],
            en: ["Finding", "Method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تخزين عام لبيانات غير عامة",
                "إصلاح آلي فوري وتنبيه مالك",
                "خطر واضح وإصلاح منخفض المخاطرة",
              ],
              cellsEn: [
                "Public storage of non-public data",
                "Instant auto-remediation, notify owner",
                "Clear danger, low-risk fix",
              ],
            },
            {
              cellsAr: [
                "منفذ إدارة مفتوح إنتاج",
                "طلب كود مراجع سريع بمهلة ساعات",
                "قد يكسر وصولًا مشروعًا نادرًا",
              ],
              cellsEn: [
                "Open production management port",
                "Fast reviewed code request, hours window",
                "May break rare legitimate access",
              ],
            },
            {
              cellsAr: [
                "هوية واسعة بمسار لبيانات سرية",
                "تضييق مرحلي بمراجعة ومراقبة استخدام",
                "كسر خدمة محتمل إن ضيّق عشوائيًا",
              ],
              cellsEn: [
                "Broad identity with path to confidential data",
                "Staged narrowing with review and usage watch",
                "Possible service breakage if narrowed blindly",
              ],
            },
            {
              cellsAr: [
                "وسم مالك غائب",
                "إصلاح آلي بمالك حساب وتنبيه",
                "إداري منخفض المخاطرة عالي الفائدة",
              ],
              cellsEn: [
                "Missing owner tag",
                "Auto-fix with account owner, notify",
                "Administrative, low risk, high value",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نتيجة بلا مالك ومهلة ضجيج",
            en: "Note: a finding without owner and window is noise",
          },
          body: {
            ar: "كل نتيجة لمالك مورد ومهلة خطورة ومسار إصلاح، وإلا تراكمت حتى تُتجاهل.",
            en: "Every finding gets a resource owner, severity window, and repair path, or it accumulates until ignored.",
          },
        },
      },
      {
        title: {
          ar: "مسارات هجوم: سلسلة أخطر من حلقاتها",
          en: "Attack paths: a chain more dangerous than its links",
        },
        paragraphs: {
          ar: [
            "مثال سلسلة: خادم ويب مكشوف بثغرة معروفة، هوية دوره تقرأ تخزينًا سريًا، وشبكة تسمح وصول قاعدة بيانات. كل نتيجة وحدها متوسطة أو عالية؛ مجتمعة طريق كامل من إنترنت لبيانات عملاء. إصلاح أرخص حلقة — تضييق هوية أو عزل شبكة — يكسر سلسلة كاملة فورًا.",
            "هويات مفرطة ومسارات تصعيد صلاحيات جزء من رسم مسار: دور يستطيع ارتداء دور أوسع، سياسة تسمح تعديل سياسات، مفتاح خامل بصلاحيات مسؤول. CNAPP ناضج يرسم هذه الأسهم لا يعد نتائج فقط.",
          ],
          en: [
            "Example chain: an exposed web server with a known flaw, its role identity reading confidential storage, and network allowing database reach. Each finding alone is medium or high; together they are a complete road from internet to customer data. Fixing the cheapest link—narrowing identity or isolating network—breaks a whole chain instantly.",
            "Excessive identities and privilege-escalation paths are part of path drawing: a role able to assume a broader role, a policy allowing policy modification, an idle key with admin rights. A mature CNAPP draws these arrows, not just counts findings.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رتّب نتائج بسياق مسار هجوم، لا خطورة وحدها\nfindings = [\n    ("public bucket, marketing images", 5, 1, 1),\n    ("exposed server + broad role + confidential data", 4, 5, 5),\n    ("unpatched sandbox VM", 4, 1, 1),\n]\nfor name, sev, exposure, data in sorted(\n        findings, key=lambda f: -(f[1] * f[2] * f[3])):\n    print(f"{sev*exposure*data:3d}  {name}")',
          explanation: {
            ar: "خطورة مضروبة بتعرض وحساسية بيانات ترتب إصلاحًا حقيقيًا.",
            en: "Severity multiplied by exposure and data sensitivity orders real repair.",
          },
          expectedOutput:
            "100  exposed server + broad role + confidential data\n  5  public bucket, marketing images\n  4  unpatched sandbox VM",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكسر أرخص حلقة في أخطر سلسلة",
            en: "Tip: break the cheapest link in the most dangerous chain",
          },
          body: {
            ar: "تضييق هوية اليوم قد يحمي بيانات قبل إصلاح ثغرة خادم يحتاج نافذة صيانة.",
            en: "Narrowing an identity today may protect data before a server flaw fix needing a maintenance window.",
          },
        },
      },
      {
        title: {
          ar: "إصلاح مصدر وحواجز تمنع تكرارًا",
          en: "Fix the source; guardrails prevent recurrence",
        },
        paragraphs: {
          ar: [
            "نتيجة متكررة تعني مصدرًا لم يصلح: قالب IaC أو وحدة أو عادة فريق تولد خطأ نفسه. إصلاح مصدر وحاجز وقائي وقاعدة فحص خط نشر يغلقون فئة كاملة، بينما إصلاح موارد حية واحدًا واحدًا مطاردة لا تنتهي.",
            "إصلاح آلي بحدود واضحة وسجل وتراجع: أخطار واضحة منخفضة مخاطرة تصلح آليًا وتنبّه مالكًا، وأخطرها بطلب مراجعة. أتمتة إصلاح بلا حدود قد تكسر إنتاجًا بسرعة آلية؛ تدرج بثقة مقاسة.",
          ],
          en: [
            "A recurring finding means an unfixed source: an IaC template, module, or team habit generating the same error. Fixing the source plus a preventive guardrail and pipeline scan rule closes a whole class, while fixing live resources one by one is endless chasing.",
            "Automated remediation with clear limits, logging, and rollback: clear low-risk dangers fix automatically and notify owners; riskier ones via review request. Unbounded remediation automation can break production at machine speed; graduate by measured confidence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حلقة معالجة: نتيجة -> إصلاح مصدر -> حاجز\ncat <<'EOF'\nFinding: public bucket (3rd time this quarter)\nSource: IaC module default allowed public ACL\nFix: module defaults private + scanner rule + org guardrail\nVerify: posture rescan clean, recurrence alert armed\nEOF",
          explanation: {
            ar: "نتيجة متكررة تعالج مصدرًا وحاجزًا لا موردًا واحدًا.",
            en: "A recurring finding is treated at source and guardrail, not one resource.",
          },
          expectedOutput: "Verify: posture rescan clean",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إصلاح حي دون كود انحراف جديد",
            en: "Warning: live fixing without code is new drift",
          },
          body: {
            ar: "نشر IaC تالٍ يعيد خطأ أصلحته يدويًا؛ صلّح مصدرًا أو وثّق انحرافًا مقصودًا بمهلة.",
            en: "The next IaC deploy restores an error you hand-fixed; fix the source or document intentional drift with a window.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب نتائج بعدد وخطورة مجردة",
          en: "Mistake: ordering findings by count and bare severity",
        },
        body: {
          ar: "مسار هجوم واحد لبيانات سرية يفوق مئة نتيجة مختبر معزولة؛ سياق تعرض وبيانات يحكم.",
          en: "One attack path to confidential data outweighs a hundred isolated sandbox findings; exposure and data context rule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح موارد حية دون مصدرها",
          en: "Mistake: fixing live resources without their source",
        },
        body: {
          ar: "نشر تالٍ يعيد الخطأ وتصبح النتيجة متكررة؛ قالب وحاجز وقاعدة فحص يغلقون فئة.",
          en: "Next deploy restores the error and the finding recurs; template, guardrail, and scan rule close the class.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: لوحة وضعية بلا مالكين ومهل",
          en: "Mistake: posture board without owners and windows",
        },
        body: {
          ar: "نتائج يتيمة تتراكم حتى تُتجاهل؛ مالك ومهلة ومؤشر إصلاح لكل نتيجة.",
          en: "Orphan findings accumulate until ignored; owner, window, and repair indicator per finding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترتيب نتائج بمسارات هجوم",
          en: "Exercise: prioritize findings by attack paths",
        },
        prompt: {
          ar: "نتائج: 200 متوسطة مختبر، خادم مكشوف بهوية واسعة لبيانات سرية، حاوية صور عامة مقصودة، مفتاح مسؤول خامل. رتّب إصلاح أسبوع.",
          en: "Findings: 200 medium sandbox, exposed server with broad identity to confidential data, intentional public image bucket, idle admin key. Order a week's repair.",
        },
        requirements: {
          ar: [
            "مسار هجوم كامل أولًا بحلقة أرخص.",
            "استثناء موثق لعام مقصود لا نتيجة مفتوحة.",
          ],
          en: [
            "Complete attack path first via cheapest link.",
            "Documented exception for intentional public, not an open finding.",
          ],
        },
        hint: {
          ar: "اسأل أي نتيجة تجمع دخولًا وصلاحية وبيانات في سلسلة واحدة.",
          en: "Ask which finding combines entry, permission, and data in one chain.",
        },
        solution: {
          language: "python",
          code: 'week = [\n    (1, "narrow exposed server role (breaks path today)"),\n    (2, "disable idle admin key, investigate usage"),\n    (3, "patch exposed server in maintenance window"),\n    (4, "document public images exception with expiry"),\n    (5, "batch sandbox mediums via guardrail + module fix"),\n]\nfor prio, action in week:\n    print(prio, action)',
          explanation: {
            ar: "ترتيب بمسار هجوم وحلقة أرخص لا بعدد نتائج.",
            en: "Ordering by attack path and cheapest link, not finding count.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مؤشرات وضعية صادقة",
          en: "Exercise: honest posture indicators",
        },
        prompt: {
          ar: "صمّم خمسة مؤشرات وضعية شهرية لإدارة تريد قرارًا لا لوحة ملونة، مع مصدر قياس كل مؤشر.",
          en: "Design five monthly posture indicators for management wanting decisions, not a colorful board, with each indicator's measurement source.",
        },
        requirements: {
          ar: [
            "زمن إصلاح ومسارات مفتوحة وتكرار ضمن المؤشرات.",
            "تفسير ارتفاع نتائج خام بفحص أفضل.",
          ],
          en: [
            "Repair time, open paths, and recurrence among indicators.",
            "Explaining rising raw findings from better scanning.",
          ],
        },
        hint: {
          ar: "مؤشر جيد يغير قرار تمويل أو أولوية أو مساءلة مالك.",
          en: "A good indicator changes a funding, priority, or owner-accountability decision.",
        },
        solution: {
          language: "bash",
          code: "cat > posture-metrics.txt <<'EOF'\n1. Median hours to fix exposed critical (target <72)\n2. Open attack paths to confidential data (target 0)\n3. % accounts with full logs+guardrails (target 100)\n4. Recurring findings after fix (target <5%)\n5. Idle admin keys older than 90d (target 0)\nNote: raw findings may rise as scanning improves\nEOF\ncat posture-metrics.txt",
          explanation: {
            ar: "مؤشرات قرار بزمن ومسارات وتكرار لا عدد خام مضلل.",
            en: "Decision indicators by time, paths, and recurrence—not misleading raw counts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CSPM وCNAPP فحص مستمر إعدادات وهويات وثغرات ومسارات هجوم.",
      "ترتيب بتعرض وحساسية بيانات وسلسلة هجوم لا خطورة مجردة.",
      "إصلاح مصدر وحاجز يغلق فئة؛ إصلاح حي وحده مطاردة متكررة.",
      "إصلاح آلي لأخطار واضحة منخفضة مخاطرة، ومراجعة لأخطر تغييرات.",
      "وضعية تقاس بزمن إصلاح ومسارات مفتوحة وتكرار لا عدد خام.",
    ],
    takeawaysEn: [
      "CSPM and CNAPP continuously scan configuration, identity, vulnerabilities, and attack paths.",
      "Prioritize by exposure, data sensitivity, and attack chain—not bare severity.",
      "Source fix plus guardrail closes a class; live-only fixing is recurring chasing.",
      "Automated remediation for clear low-risk dangers; review for riskier changes.",
      "Posture measured by repair time, open paths, and recurrence—not raw counts.",
    ],
    glossary: [
      {
        term: "إدارة الوضعية الأمنية السحابية (CSPM)",
        definition: {
          ar: "فحص مستمر إعدادات سحابية ضد معايير وسياسات أمنية.",
          en: "Continuous scanning of cloud configuration against security benchmarks and policies.",
        },
      },
      {
        term: "منصة حماية تطبيقات سحابية أصلية (CNAPP)",
        definition: {
          ar: "منصة تجمع وضعية وأعباء عمل وثغرات ومسارات هجوم.",
          en: "A platform combining posture, workloads, vulnerabilities, and attack paths.",
        },
      },
      {
        term: "مسار الهجوم (Attack Path)",
        definition: {
          ar: "سلسلة دخول وصلاحية وحركة تصل بيانات حساسة.",
          en: "A chain of entry, permission, and movement reaching sensitive data.",
        },
      },
      {
        term: "الإصلاح الآلي (Auto-Remediation)",
        definition: {
          ar: "تصحيح آلي آمن لنتائج واضحة منخفضة مخاطرة بسجل وتراجع.",
          en: "Safe automated correction of clear low-risk findings with logging and rollback.",
        },
      },
      {
        term: "معايير CIS (CIS Benchmarks)",
        definition: {
          ar: "إرشادات إعداد آمن مرجعية لأنظمة وسحابات وخدمات.",
          en: "Reference secure-configuration guidance for systems, clouds, and services.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# رتّب نتائج بسياق مسار هجوم، لا خطورة وحدها\nfindings = [\n    ("public bucket, marketing images", 5, 1, 1),\n    ("exposed server + broad role + confidential data", 4, 5, 5),\n    ("unpatched sandbox VM", 4, 1, 1),\n]\nfor name, sev, exposure, data in sorted(\n        findings, key=lambda f: -(f[1] * f[2] * f[3])):\n    print(f"{sev*exposure*data:3d}  {name}")',
    quiz: [
      {
        questionAr:
          "نتائج: 400 متوسطة مختبر معزول ومسار هجوم واحد من إنترنت لبيانات سرية. أولوية إصلاح؟",
        questionEn:
          "Findings: 400 medium isolated-sandbox and one attack path from internet to confidential data. Repair priority?",
        optionsAr: [
          "400 متوسطة لأنها أكثر عددًا",
          "لا شيء حتى تدقيق سنوي",
          "مسار الهجوم أولًا بكسر أرخص حلقة؛ عدد نتائج وخطورة مجردة لا يحكمان وحدهما",
          "حذف أداة فحص لتقليل عدد",
        ],
        optionsEn: [
          "The 400 medium because more numerous",
          "Nothing until annual audit",
          "The attack path first by breaking its cheapest link; finding count and bare severity do not rule alone",
          "Delete the scanner to reduce count",
        ],
        answer: 2,
        explanationAr: "تعرض وحساسية بيانات وسلسلة هجوم ترتب إصلاحًا حقيقيًا.",
        explanationEn:
          "Exposure, data sensitivity, and attack chain order real repair.",
      },
      {
        questionAr:
          "نتيجة تخزين عام تتكرر كل ربع رغم إصلاح موارد حية. العلاج الجذري؟",
        questionEn:
          "A public-storage finding recurs quarterly despite live-resource fixes. Root cure?",
        optionsAr: [
          "إصلاح أسرع كل مرة يدويًا",
          "إخفاء نتيجة من لوحة",
          "تغيير اسم حاويات",
          "إصلاح قالب IaC أو وحدة مصدر وحاجز وقائي وقاعدة فحص خط نشر تغلق فئة",
        ],
        optionsEn: [
          "Faster manual fixing each time",
          "Hide the finding from the board",
          "Rename buckets",
          "Fix the IaC template/module source plus preventive guardrail and pipeline scan rule closing the class",
        ],
        answer: 3,
        explanationAr: "تكرار يعني مصدرًا لم يصلح لا موارد تحتاج مطاردة أبدية.",
        explanationEn:
          "Recurrence means an unfixed source, not resources needing eternal chasing.",
      },
      {
        questionAr:
          "عدد نتائج خام ارتفع بعد توسيع فحص لحسابات ومناطق جديدة. تفسير إداري صادق؟",
        questionEn:
          "Raw finding count rose after expanding scanning to new accounts and regions. Honest management interpretation?",
        optionsAr: [
          "رؤية تحسنت فظهر مخفي؛ قس زمن إصلاح ومسارات مفتوحة وتكرارًا لا عددًا خامًا وحده",
          "أمن تدهور حتمًا بنفس نسبة عدد",
          "أوقف فحصًا جديدًا فورًا",
          "أخفِ حسابات جديدة من تقارير",
        ],
        optionsEn: [
          "Vision improved revealing the hidden; measure repair time, open paths, and recurrence—not raw count alone",
          "Security necessarily worsened by count ratio",
          "Stop new scanning immediately",
          "Hide new accounts from reports",
        ],
        answer: 0,
        explanationAr: "مؤشرات قرار بزمن ومسارات وتكرار لا عدد مضلل.",
        explanationEn:
          "Decision indicators by time, paths, and recurrence—not a misleading count.",
      },
      {
        questionAr: "إصلاح آلي فوري مناسب لأي نتيجة؟",
        questionEn: "Instant automated remediation suits which finding?",
        optionsAr: [
          "تضييق هوية إنتاج واسعة عشوائيًا",
          "تخزين عام لبيانات غير عامة: خطر واضح وإصلاح منخفض مخاطرة بسجل وتنبيه مالك",
          "حذف قاعدة بيانات متأخرة تحديث",
          "إيقاف خدمة عملاء بلا مراجعة",
        ],
        optionsEn: [
          "Randomly narrowing a broad production identity",
          "Public storage of non-public data: clear danger, low-risk fix with logging and owner notification",
          "Deleting a late-patched database",
          "Stopping a customer service without review",
        ],
        answer: 1,
        explanationAr: "أتمتة بحدود لأخطار واضحة؛ أخطر تغييرات بمراجعة.",
        explanationEn:
          "Bounded automation for clear dangers; riskier changes via review.",
      },
    ],
  },
  {
    slug: "cloud-detection-engineering",
    titleAr:
      "هندسة الكشف السحابي (Detection Engineering): تنبيهات تصيد اختراقًا لا ضجيجًا",
    titleEn:
      "Cloud detection engineering: alerts that hunt compromise, not noise",
    summaryAr:
      "سجلات بلا كشف أرشيف، وتنبيهات بلا ضبط ضجيج يتجاهل. درس هندسة الكشف السحابي: خدمات كشف مُدارة (GuardDuty/Defender/Security Command Center)، قواعد كشف مخصصة على سجل تدقيق، ربط إشارات هوية وشبكة وكلفة وبيانات في SIEM، ضبط عتبات وقياس جودة تنبيه، وتمارين محاكاة هجوم آمنة تختبر كشفًا قبل مهاجم حقيقي.",
    summaryEn:
      "Logs without detection are archives; alerts without tuning are ignored noise. This lesson covers cloud detection engineering: managed detection services (GuardDuty, Defender, Security Command Center), custom detection rules on audit logs, correlating identity, network, cost, and data signals in a SIEM, threshold tuning and alert-quality measurement, and safe attack-simulation drills testing detection before a real attacker.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html",
    prerequisitesAr: [
      "سجلات مركزية وجرد ووضعية CSPM تغذي كشفًا بسياق غني.",
      "أخلاقية: محاكاة هجوم على حساباتك ومختبرك فقط بنطاق موثق.",
    ],
    prerequisitesEn: [
      "Central logs, inventory, and CSPM posture feed detection with rich context.",
      "Ethics: attack simulation only on your accounts and lab with documented scope.",
    ],
    objectivesAr: [
      "تفعيل كشف مُدار عبر منظمة وربطه بتنبيهات واستجابة آلية آمنة.",
      "كتابة قواعد كشف مخصصة لأفعال حساسة وسلوك هوية شاذ.",
      "ربط إشارات هوية وشبكة وكلفة وبيانات في SIEM لصورة حادث كاملة.",
      "ضبط عتبات وقياس دقة تنبيه وزمن كشف واستجابة باستمرار.",
      "اختبار كشف بمحاكاة هجوم آمنة موثقة في مختبر وحسابات مخصصة.",
    ],
    objectivesEn: [
      "Enable managed detection across the organization, linked to alerts and safe automated response.",
      "Write custom detection rules for sensitive actions and anomalous identity behavior.",
      "Correlate identity, network, cost, and data signals in a SIEM for a complete incident picture.",
      "Tune thresholds and continuously measure alert precision, detection time, and response.",
      "Test detection with documented safe attack simulation in lab and dedicated accounts.",
    ],
    explanationAr: [
      "خدمات كشف مُدارة — GuardDuty في AWS وMicrosoft Defender for Cloud في Azure وSecurity Command Center في Google Cloud — تحلل سجلات تدقيق وشبكة وDNS بأنماط تهديد وتعلم آلي: هوية تتصل من بلد غريب، خادم يتصل بقيادة برمجية خبيثة، تعدين عملات، تسريب بيانات. تفعيلها منظمة كاملة وربط نتائجها بتنبيه ومالك واستجابة هو خط الأساس، لا مشروع لاحق.",
      "قواعد كشف مخصصة تصيد ما تعرفه عن بيئتك: إنشاء مفتاح وصول ليلًا، منح مسؤول خارج تغيير معتمد، حذف نسخ، إيقاف سجل، قراءة جماعية لبيانات سرية، نشر في منطقة غريبة. قاعدة جيدة بسياق وخطورة وخطوات تحقيق ومالك؛ قاعدة بلا سياق تنبيه يقرأ ويغلق حتى يمر الحقيقي بينها.",
      "ربط إشارات في SIEM أو منصة أمن يجمع هوية وشبكة وكلفة ووضعية وبيانات في قصة واحدة: هوية دخلت من بلد غريب، أنشأت مفتاحًا، قرأت بيانات سرية جماعيًا، وكلفتها قفزت. كل إشارة وحدها قد تفسر بريئًا؛ مجتمعة بزمن متقارب حادث يستحق إيقاظ إنسان واحتواء هوية.",
      "جودة كشف تقاس: دقة تنبيه (كم تنبيهًا حقيقيًا)، زمن كشف من فعل لتنبيه، زمن استجابة لاحتواء، وتغطية قواعد لسيناريوهات تهديد معروفة مثل MITRE ATT&CK للسحابة. محاكاة هجوم آمنة موثقة في مختبر — إنشاء مفتاح، قراءة جماعية وهمية، اتصال خارجي غريب — تختبر سلسلة كشف كاملة قبل أن يختبرها مهاجم بلا إعلان.",
    ],
    explanationEn: [
      "Managed detection services—GuardDuty in AWS, Microsoft Defender for Cloud in Azure, Security Command Center in Google Cloud—analyze audit, network, and DNS logs with threat patterns and machine learning: identity connecting from a strange country, a server beaconing to malware command, crypto-mining, data exfiltration. Enabling them organization-wide and linking findings to alerts, owners, and response is the baseline, not a later project.",
      "Custom detection rules hunt what you know about your environment: access-key creation at night, admin grants outside approved change, backup deletion, log disabling, bulk confidential reads, deployment in a strange region. A good rule carries context, severity, investigation steps, and owner; a contextless rule is an alert read and closed until the real one passes among them.",
      "Correlating signals in a SIEM or security platform gathers identity, network, cost, posture, and data into one story: an identity signed in from a strange country, created a key, bulk-read confidential data, and its cost jumped. Each signal alone may explain innocently; together in close time they are an incident worth waking a human and containing an identity.",
      "Detection quality is measured: alert precision (how many alerts are real), detection time from action to alert, response time to containment, and rule coverage of known threat scenarios like MITRE ATT&CK for cloud. Documented safe attack simulation in a lab—creating a key, fake bulk reads, strange outbound connection—tests the full detection chain before an attacker tests it unannounced.",
    ],
    sections: [
      {
        title: {
          ar: "كشف مُدار منظمة كاملة بلا بقع عمياء",
          en: "Managed detection organization-wide, no blind spots",
        },
        paragraphs: {
          ar: [
            "تفعيل كشف مُدار بحساب أمني مركزي يغطي حسابات حالية ومستقبلية ومناطق كلها، ونتائج تتدفق لتنبيه وSIEM ومالكين. حساب مختبر بلا كشف ممر مهاجم صامت؛ تغطية كاملة شرط لا خيار فريق.",
            "استجابة آلية آمنة لنتائج واضحة: عزل خادم يتصل بقيادة خبيثة معروفة، تعطيل مفتاح مسرّب مكتشف، إغلاق عمومية تخزين. أتمتة بحدود وسجل وتراجع، وإنسان للحالات الغامضة عالية الأثر.",
          ],
          en: [
            "Enable managed detection from a central security account covering current and future accounts and all regions, findings flowing to alerts, SIEM, and owners. A lab account without detection is a silent attacker corridor; full coverage is a requirement, not a team option.",
            "Safe automated response for clear findings: isolate a server beaconing to known malware command, disable a discovered leaked key, close public storage. Automation with limits, logging, and rollback; humans for ambiguous high-impact cases.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افحص تغطية كشف مدار في منظمتك (مثال AWS)\naws guardduty list-detectors\naws organizations list-accounts --query 'Accounts[].Id' --output text\n# Every account + region should have an active detector",
          explanation: {
            ar: "تغطية كشف مُدار لكل حساب ومنطقة بلا بقع عمياء.",
            en: "Managed detection coverage for every account and region, no blind spots.",
          },
          expectedOutput: '{"DetectorIds": ["abc123detector"]}',
        },
        table: {
          title: {
            ar: "قرار: أي إشارة توقظ إنسانًا؟",
            en: "Decision: which signal wakes a human?",
          },
          headers: {
            ar: ["الإشارة", "الاستجابة", "لماذا"],
            en: ["Signal", "Response", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إيقاف سجل تدقيق أو حذف نسخ",
                "إيقاظ فوري واحتواء هوية",
                "محو أدلة أو طريق عودة بداية كارثة",
              ],
              cellsEn: [
                "Disabling audit log or deleting backups",
                "Instant wake, contain identity",
                "Erasing evidence or return path starts disaster",
              ],
            },
            {
              cellsAr: [
                "دخول غريب + مفتاح جديد + قراءة جماعية",
                "حادث مرتبط إيقاظ واحتواء",
                "قصة اختراق مكتملة الحلقات",
              ],
              cellsEn: [
                "Strange login + new key + bulk read",
                "Correlated incident, wake and contain",
                "A complete breach story chain",
              ],
            },
            {
              cellsAr: [
                "خادم يتصل بقيادة خبيثة معروفة",
                "عزل آلي وتنبيه مالك",
                "خطر واضح وإصلاح منخفض المخاطرة",
              ],
              cellsEn: [
                "Server beaconing to known malware command",
                "Automated isolation, notify owner",
                "Clear danger, low-risk fix",
              ],
            },
            {
              cellsAr: [
                "نشر عادي في نافذة تغيير معتمدة",
                "تسجيل فقط بلا تنبيه",
                "سياق مشروع يلغي الشبهة",
              ],
              cellsEn: [
                "Normal deploy in approved change window",
                "Log only, no alert",
                "Legitimate context removes suspicion",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كشف بلا مالك تنبيه يتيم",
            en: "Note: detection without an owner is an orphan alert",
          },
          body: {
            ar: "كل نتيجة كشف لمالك وقناة ومهلة استجابة، وإلا وثّقت اختراقًا لم يوقفه أحد.",
            en: "Every detection finding needs an owner, channel, and response window, or it documents a breach nobody stopped.",
          },
        },
      },
      {
        title: {
          ar: "قواعد مخصصة وربط إشارات في SIEM",
          en: "Custom rules and signal correlation in a SIEM",
        },
        paragraphs: {
          ar: [
            "قاعدة كشف بسياق بيئتك: منح مسؤول خارج نافذة تغيير معتمدة، قراءة جماعية فوق عتبة مالك بيانات، إنشاء موارد GPU في مختبر ليلًا. سياق يجعل تنبيهًا قابلًا لحكم فوري لا بحثًا من صفر.",
            "ربط زمني وهوية في SIEM يحوّل إشارات متفرقة لقصة: دخول غريب ثم مفتاح جديد ثم قراءة جماعية ثم خروج غريب خلال ساعة. قواعد ربط بخطورة تصاعدية توقظ إنسانًا عند اكتمال قصة لا عند كل همسة.",
          ],
          en: [
            "A detection rule with your environment's context: admin grant outside an approved change window, bulk reads above a data-owner threshold, GPU resource creation in a sandbox at night. Context makes an alert instantly judgeable, not research from zero.",
            "Time and identity correlation in a SIEM turns scattered signals into a story: strange sign-in, then new key, then bulk read, then strange egress within an hour. Correlation rules with escalating severity wake a human when a story completes, not at every whisper.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اربط إشارات بهوية خلال ساعة واحدة\nsignals = [\n    ("sara", "foreign_login", 0),\n    ("sara", "create_access_key", 12),\n    ("sara", "bulk_confidential_read", 35),\n    ("omar", "normal_deploy", 20),\n]\nfrom collections import defaultdict\nby_id = defaultdict(list)\nfor who, what, minute in signals:\n    by_id[who].append(what)\nfor who, events in by_id.items():\n    print(who, events, "INCIDENT" if len(events) >= 3 else "watch")',
          explanation: {
            ar: "ربط إشارات بهوية وزمن يحوّل همسات لقصة حادث.",
            en: "Correlating signals by identity and time turns whispers into an incident story.",
          },
          expectedOutput:
            "sara ['foreign_login', 'create_access_key', 'bulk_confidential_read'] INCIDENT\nomar ['normal_deploy'] watch",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب خطوات تحقيق داخل قاعدة الكشف",
            en: "Tip: write investigation steps inside the detection rule",
          },
          body: {
            ar: "مناوب ليلي يحتاج سياقًا وخطوات أولى جاهزة لا ذاكرة مهندس نائم.",
            en: "A night on-call needs ready context and first steps, not a sleeping engineer's memory.",
          },
        },
      },
      {
        title: {
          ar: "ضبط وقياس ومحاكاة آمنة",
          en: "Tuning, measurement, and safe simulation",
        },
        paragraphs: {
          ar: [
            "راجع دقة تنبيه أسبوعيًا: قواعد صاخبة تضبط عتباتها أو سياقها، وقواعد صامتة تختبر بمحاكاة. هدف تنبيهات قليلة عالية ثقة توقظ إنسانًا بجدارة، لا مئات تدرب التجاهل.",
            "محاكاة هجوم موثقة النطاق في مختبر وحساب مخصص: أفعال حساسة آمنة بلا بيانات حقيقية، قياس زمن كشف وتنبيه واستجابة، وإصلاح ثغرات سلسلة. تمرين كشف ناجح يثبت عيونًا تعمل قبل حاجة حقيقية.",
          ],
          en: [
            "Review alert precision weekly: noisy rules get threshold or context tuning, silent rules get simulation testing. The goal is few high-confidence alerts worth waking a human, not hundreds training disregard.",
            "Documented-scope attack simulation in a lab and dedicated account: safe sensitive actions with no real data, measuring detection, alert, and response time, fixing chain gaps. A successful detection drill proves eyes work before real need.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقاييس جودة كشف لشهر\nmetrics = {\n    "alerts_total": 48,\n    "alerts_true": 39,\n    "median_detect_minutes": 6,\n    "median_contain_minutes": 42,\n}\nprecision = metrics["alerts_true"] / metrics["alerts_total"]\nprint(f"precision {precision:.0%}",\n      "detect", metrics["median_detect_minutes"], "min",\n      "contain", metrics["median_contain_minutes"], "min")',
          explanation: {
            ar: "دقة وزمن كشف واحتواء مقاييس جودة لا عدد تنبيهات.",
            en: "Precision and detection/containment time are quality metrics, not alert counts.",
          },
          expectedOutput: "precision 81% detect 6 min contain 42 min",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محاكاة بلا نطاق موثق حادث بحد ذاتها",
            en: "Warning: simulation without documented scope is itself an incident",
          },
          body: {
            ar: "نطاق وحسابات وبيانات وهمية وإعلان فريق مناوبة قبل أي محاكاة هجوم.",
            en: "Scope, accounts, fake data, and on-call notification before any attack simulation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كشف مفعل بلا مالك وقناة استجابة",
          en: "Mistake: detection enabled without owner and response channel",
        },
        body: {
          ar: "نتائج توثق اختراقًا لم يوقفه أحد؛ مالك ومهلة وقناة مجربة لكل نتيجة.",
          en: "Findings document a breach nobody stopped; owner, window, and tested channel per finding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات صاخبة بلا ضبط سياق",
          en: "Mistake: noisy alerts without context tuning",
        },
        body: {
          ar: "فريق يتعلم التجاهل فيمر الحقيقي؛ دقة تقاس وعتبات تضبط أسبوعيًا.",
          en: "The team learns disregard and the real passes; precision measured, thresholds tuned weekly.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قواعد كشف لم تُختبر بمحاكاة",
          en: "Mistake: detection rules never simulation-tested",
        },
        body: {
          ar: "قاعدة صامتة قد تكون مكسورة لا آمنة؛ محاكاة آمنة موثقة تثبت سلسلة كشف.",
          en: "A silent rule may be broken, not safe; documented safe simulation proves the detection chain.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قواعد كشف أفعال حساسة",
          en: "Exercise: sensitive-action detection rules",
        },
        prompt: {
          ar: "اكتب خمس قواعد كشف سحابية بسياق وخطورة وخطوات تحقيق أولى ومالك استجابة.",
          en: "Write five cloud detection rules with context, severity, first investigation steps, and response owner.",
        },
        requirements: {
          ar: [
            "قاعدة ربط إشارات واحدة على الأقل.",
            "استجابة آلية آمنة لقاعدة واضحة واحدة.",
          ],
          en: [
            "At least one signal-correlation rule.",
            "Safe automated response for one clear rule.",
          ],
        },
        hint: {
          ar: "ابدأ بأفعال تمحو أدلة أو تفتح بابًا أو تلمس بيانات سرية جماعيًا.",
          en: "Start with actions erasing evidence, opening doors, or bulk-touching confidential data.",
        },
        solution: {
          language: "bash",
          code: "cat > detection-rules.txt <<'EOF'\n1. StopLogging/DeleteTrail -> wake, contain identity\n2. Admin grant outside change window -> wake, verify owner\n3. Bulk confidential read > threshold -> alert data owner\n4. Foreign login + new key + bulk read (1h) -> incident\n5. Known malware beacon -> auto-isolate server, notify\nEach: context, severity, first steps, owner, SLA\nEOF\ncat detection-rules.txt",
          explanation: {
            ar: "قواعد بسياق وخطوات ومالك قابلة لاستجابة ليلية.",
            en: "Rules with context, steps, and owner ready for night response.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة كشف آمنة",
          en: "Exercise: safe detection simulation",
        },
        prompt: {
          ar: "صمّم محاكاة كشف في حساب مختبر: أفعال آمنة وقياس زمن كشف واستجابة وإصلاح ثغرات سلسلة.",
          en: "Design a detection simulation in a lab account: safe actions, detection/response time measurement, and chain-gap repair.",
        },
        requirements: {
          ar: [
            "نطاق موثق وبيانات وهمية وإعلان مناوبة.",
            "معايير نجاح زمنية قبل التنفيذ.",
          ],
          en: [
            "Documented scope, fake data, on-call notification.",
            "Time-based success criteria before execution.",
          ],
        },
        hint: {
          ar: "محاكاة بلا معيار نجاح مسبق تمرين انطباعي لا قياس.",
          en: "Simulation without pre-set success criteria is an impression exercise, not measurement.",
        },
        solution: {
          language: "python",
          code: 'drill = [\n    ("create access key in lab", "alert < 10 min"),\n    ("fake bulk read of test bucket", "alert < 15 min"),\n    ("disable test log trail", "wake + contain < 30 min"),\n]\nfor action, criterion in drill:\n    print(action, "->", criterion)\nprint("scope: lab account only, fake data, on-call notified")',
          explanation: {
            ar: "محاكاة موثقة النطاق بمعايير زمنية قابلة للحكم.",
            en: "Documented-scope simulation with judgeable time criteria.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كشف مُدار منظمة كاملة بمالكين وقنوات استجابة خط أساس لا لاحق.",
      "قواعد مخصصة بسياق بيئتك وخطوات تحقيق تصيد حساسًا حقيقيًا.",
      "ربط إشارات هوية وشبكة وكلفة وبيانات يحوّل همسات لقصة حادث.",
      "جودة كشف بدقة وزمن كشف واحتواء وتغطية سيناريوهات تقاس.",
      "محاكاة آمنة موثقة تختبر عيونًا قبل مهاجم حقيقي بلا إعلان.",
    ],
    takeawaysEn: [
      "Organization-wide managed detection with owners and response channels is baseline, not later.",
      "Custom rules with your environment's context and investigation steps hunt real sensitivity.",
      "Correlating identity, network, cost, and data signals turns whispers into an incident story.",
      "Detection quality measured by precision, detection/containment time, and scenario coverage.",
      "Documented safe simulation tests eyes before a real unannounced attacker.",
    ],
    glossary: [
      {
        term: "هندسة الكشف (Detection Engineering)",
        definition: {
          ar: "بناء وضبط وقياس قواعد كشف تهديدات كمنتج هندسي مستمر.",
          en: "Building, tuning, and measuring threat detection rules as a continuous engineering product.",
        },
      },
      {
        term: "منصة SIEM (SIEM Platform)",
        definition: {
          ar: "تجميع وربط سجلات وإشارات أمنية لتنبيه وتحقيق مركزي.",
          en: "Aggregating and correlating security logs and signals for central alerting and investigation.",
        },
      },
      {
        term: "دقة التنبيه (Alert Precision)",
        definition: {
          ar: "نسبة تنبيهات حقيقية من مجموع تنبيهات قاعدة أو نظام.",
          en: "Share of true alerts among all alerts from a rule or system.",
        },
      },
      {
        term: "ربط الإشارات (Signal Correlation)",
        definition: {
          ar: "جمع أحداث هوية وزمن متقارب في قصة حادث واحدة.",
          en: "Joining events by identity and close time into one incident story.",
        },
      },
      {
        term: "محاكاة هجوم آمنة (Safe Attack Simulation)",
        definition: {
          ar: "أفعال حساسة موثقة النطاق في مختبر لاختبار كشف واستجابة.",
          en: "Documented-scope sensitive actions in a lab to test detection and response.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# اربط إشارات بهوية خلال ساعة واحدة\nsignals = [\n    ("sara", "foreign_login", 0),\n    ("sara", "create_access_key", 12),\n    ("sara", "bulk_confidential_read", 35),\n    ("omar", "normal_deploy", 20),\n]\nfrom collections import defaultdict\nby_id = defaultdict(list)\nfor who, what, minute in signals:\n    by_id[who].append(what)\nfor who, events in by_id.items():\n    print(who, events, "INCIDENT" if len(events) >= 3 else "watch")',
    quiz: [
      {
        questionAr:
          "إشارات: دخول غريب ومفتاح جديد وقراءة جماعية سرية خلال ساعة بهوية واحدة. الحكم؟",
        questionEn:
          "Signals: strange login, new key, and bulk confidential read within an hour by one identity. Verdict?",
        optionsAr: [
          "ثلاثة أحداث بريئة حتمًا",
          "انتظار تقرير شهري",
          "حذف سجلات لتقليل ضجيج",
          "حادث مرتبط يوقظ إنسانًا ويحتوي هوية؛ قصة مكتملة لا همسات متفرقة",
        ],
        optionsEn: [
          "Necessarily three innocent events",
          "Wait for a monthly report",
          "Delete logs to reduce noise",
          "A correlated incident waking a human and containing the identity; a complete story, not scattered whispers",
        ],
        answer: 3,
        explanationAr: "ربط هوية وزمن يحوّل إشارات ضعيفة لقصة حادث قوية.",
        explanationEn:
          "Identity and time correlation turns weak signals into a strong incident story.",
      },
      {
        questionAr: "قاعدة كشف صامتة منذ سنة ولم تختبر. هل يعني ذلك أمانًا؟",
        questionEn:
          "A detection rule silent for a year, never tested. Does that mean safety?",
        optionsAr: [
          "لا؛ قد تكون مكسورة؛ محاكاة آمنة موثقة تختبر سلسلة كشف واستجابة",
          "نعم حتمًا",
          "نعم إن كانت لوحة خضراء",
          "نعم بلا سجلات",
        ],
        optionsEn: [
          "No; it may be broken; documented safe simulation tests the detection and response chain",
          "Yes, necessarily",
          "Yes if the board is green",
          "Yes without logs",
        ],
        answer: 0,
        explanationAr: "صمت غير مختبر غموض لا إثبات حماية.",
        explanationEn:
          "Untested silence is ambiguity, not proof of protection.",
      },
      {
        questionAr:
          "400 تنبيه يومي أغلبها تافه وفريق يتجاهلها. إصلاح هندسة كشف؟",
        questionEn:
          "400 daily alerts, mostly trivial, team ignoring them. Detection-engineering fix?",
        optionsAr: [
          "مضاعفة تنبيهات لتأكيد أهمية",
          "ضبط سياق وعتبات وربط إشارات وقياس دقة أسبوعيًا لتنبيهات قليلة عالية ثقة",
          "إيقاف كشف كامل",
          "إرسالها لقناة مهجورة",
        ],
        optionsEn: [
          "Double alerts to stress importance",
          "Tune context and thresholds, correlate signals, and measure precision weekly for few high-confidence alerts",
          "Disable detection entirely",
          "Send them to an abandoned channel",
        ],
        answer: 1,
        explanationAr: "إغراق يدرب تجاهلًا ويقتل تنبيهًا حقيقيًا بين ضجيج.",
        explanationEn:
          "Flooding trains disregard and kills the real alert among noise.",
      },
      {
        questionAr: "كشف مُدار مفعل بحساب إنتاج فقط ومختبر بلا كشف. الخلل؟",
        questionEn:
          "Managed detection enabled only in production, sandbox without detection. The flaw?",
        optionsAr: [
          "لا خلل، مختبر لا يهم",
          "كشف إنتاج يكفي كل حساب",
          "بقعة عمياء وممر مهاجم صامت؛ تغطية منظمة كاملة حسابات ومناطق بمالكين",
          "مختبر آمن بلا بيانات دائمًا",
        ],
        optionsEn: [
          "No flaw; sandbox does not matter",
          "Production detection covers every account",
          "A blind spot and silent attacker corridor; full organization coverage of accounts and regions with owners",
          "Sandbox is always safe without data",
        ],
        answer: 2,
        explanationAr: "مهاجم يبدأ من أضعف حساب لا أقوى حساب مراقب.",
        explanationEn:
          "An attacker starts from the weakest account, not the most watched.",
      },
    ],
  },
  {
    slug: "cloud-incident-response",
    titleAr:
      "الاستجابة لحوادث السحابة (Cloud Incident Response): احتواء هوية وأدلة لا تضيع",
    titleEn:
      "Cloud incident response: identity containment and evidence that does not vanish",
    summaryAr:
      "حادث سحابي يتحرك بسرعة API ويختفي بضغطة حذف. درس الاستجابة لحوادث سحابة: بلاي بوك (Playbooks) لاختراق حساب وهوية وتسريب تخزين وفدية، احتواء بإلغاء هوية وعزل موارد مع حفظ أدلة، تحقيق بسجلات مركزية ولقطات، استئصال واستعادة نظيفة، وتواصل صادق ودروس تتحول ضوابط تمنع تكرارًا.",
    summaryEn:
      "A cloud incident moves at API speed and vanishes with a delete click. This lesson covers cloud incident response: playbooks for account/identity compromise, storage leakage, and ransomware; containment by identity revocation and resource isolation while preserving evidence; investigation via central logs and snapshots; eradication and clean recovery; and honest communication with lessons becoming controls preventing recurrence.",
    duration: "75 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
    prerequisitesAr: [
      "كشف مرتبط وسجلات مركزية ونسخ مقفلة أساس استجابة ناجحة.",
      "أخلاقية وقانونية: حقق في حساباتك فقط، وأشرك قانونية وإدارة عند بيانات عملاء.",
    ],
    prerequisitesEn: [
      "Correlated detection, central logs, and locked backups underpin successful response.",
      "Ethics and law: investigate only your accounts; involve legal and management for customer data.",
    ],
    objectivesAr: [
      "تنفيذ بلاي بوك اختراق هوية: إلغاء مفاتيح وجلسات وحفظ أدلة وتحقيق نطاق.",
      "احتواء تسريب تخزين وفدية بعزل ونسخ مقفلة واستعادة نظيفة.",
      "حفظ أدلة سحابية: سجلات ولقطات وخط زمني قبل حذف أو استبدال موارد.",
      "استئصال سبب جذري لا عرض فقط: ثغرة وهوية وصلاحية وحاجز غائب.",
      "تواصل حادث صادق بوقائع ومواعيد تحديث ودروس تتحول ضوابط مقاسة.",
    ],
    objectivesEn: [
      "Execute an identity-compromise playbook: revoke keys/sessions, preserve evidence, investigate scope.",
      "Contain storage leakage and ransomware with isolation, locked backups, and clean recovery.",
      "Preserve cloud evidence: logs, snapshots, and timeline before deleting or replacing resources.",
      "Eradicate root cause, not only symptoms: flaw, identity, permission, missing guardrail.",
      "Communicate incidents honestly with facts, update times, and lessons becoming measured controls.",
    ],
    explanationAr: [
      "استجابة سحابية تبدأ باحتواء هوية لا مطاردة خادم: عطّل هوية مخترقة ومفاتيحها وجلساتها، ألغِ رموزًا، وجمّد صلاحيات مشبوهة، مع حفظ سجلات ولقطات قبل حذف أي مورد. حذف خادم مخترق فورًا قد يمحو دليل نطاق اختراق وبيانات لُمست، فيتحول حادث محدود لمجهول قانوني وتقني.",
      "بلاي بوك (Playbook) لكل سيناريو متوقع: اختراق حساب/هوية، تسريب تخزين عام، فدية وتشفير، تعدين كلفة، مفتاح مسرّب في مستودع. كل بلاي بوك بخطوات احتواء وحفظ أدلة وتحقيق واستئصال واستعادة وتواصل وأدوار وصلاحيات قرار مسبقة. حادث بلا بلاي بوك اجتماع ارتجال تحت ضغط، وبلاي بوك بلا تمرين وثيقة أمنيات.",
      "تحقيق سحابي يعيد بناء خط زمني من سجل تدقيق مركزي وسجلات شبكة وتطبيق وكشف ووضعية: دخول أول، تصعيد صلاحية، موارد أنشئت، بيانات لُمست، خروج شبكي. نطاق دقيق يقرر إشعار عملاء وجهات تنظيمية وتدوير أسرار؛ تخمين نطاق إما يخفي تسريبًا أو يرعب بلا دليل.",
      "استئصال واستعادة نظيفة: أصلح سببًا جذريًا، دوّر أسرارًا لُمست، استبدل موارد مخترقة بصور نظيفة، واستعد بيانات من نسخ مقفلة قبل حادث. ثم دروس موثقة تتحول حواجز وقواعد كشف وفحوص خط نشر بمالكين ومواعيد وقياس إغلاق. حادث يتكرر بالسبب نفسه فشل نظام لا سوء حظ.",
    ],
    explanationEn: [
      "Cloud response starts with identity containment, not server chasing: disable the compromised identity, its keys and sessions, revoke tokens, and freeze suspicious permissions, preserving logs and snapshots before deleting any resource. Deleting a compromised server instantly may erase evidence of breach scope and touched data, turning a contained incident into a legal and technical unknown.",
      "A playbook per expected scenario: account/identity compromise, public storage leak, ransomware encryption, cost mining, leaked repo key. Each playbook with containment, evidence preservation, investigation, eradication, recovery, communication steps, roles, and pre-approved decision rights. An incident without a playbook is an improvisation meeting under pressure; a playbook without drills is a wish document.",
      "Cloud investigation rebuilds a timeline from central audit logs, network and app logs, detection, and posture: first entry, privilege escalation, created resources, touched data, network egress. Precise scope decides customer and regulator notification and secret rotation; guessed scope either hides a leak or panics without evidence.",
      "Eradication and clean recovery: fix the root cause, rotate touched secrets, replace compromised resources with clean images, and restore data from locked backups predating the incident. Then documented lessons become guardrails, detection rules, and pipeline checks with owners, dates, and closure measurement. An incident recurring from the same cause is system failure, not bad luck.",
    ],
    sections: [
      {
        title: {
          ar: "احتواء هوية وحفظ أدلة أولًا",
          en: "Identity containment and evidence preservation first",
        },
        paragraphs: {
          ar: [
            "أول ساعة اختراق هوية: تعطيل هوية ومفاتيح وجلسات، تجميد تغييرات حساسة، حفظ سجل تدقيق ولقطات موارد مشبوهة وخط زمني أولي، وإعلان فريق حادث بأدوار واضحة. لا تحذف موارد ولا تدوّر كل شيء عشوائيًا قبل فهم نطاق، فتضيع أدلة وتبقى أبواب خلفية.",
            "صلاحيات قرار مسبقة تختصر زمنًا: من يعطل هوية مسؤول، من يعزل خدمة إنتاج، من يتواصل مع عملاء وجهات. قرارات بلا مالك معلن تتأخر اجتماعات بينما مهاجم يعمل بسرعة API.",
          ],
          en: [
            "First hour of identity compromise: disable identity, keys, and sessions; freeze sensitive changes; preserve audit logs, suspicious-resource snapshots, and an initial timeline; declare an incident team with clear roles. Do not delete resources or rotate everything randomly before understanding scope, losing evidence while backdoors remain.",
            "Pre-approved decision rights save time: who disables an admin identity, who isolates a production service, who communicates with customers and authorities. Decisions without a declared owner delay in meetings while an attacker works at API speed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# احتواء هوية ساعة أولى (قائمة مفاهيمية)\ncat <<'EOF'\n1. Disable compromised identity + keys + sessions\n2. Freeze sensitive changes (guardrail / SCP deny)\n3. Preserve audit logs + snapshot suspicious resources\n4. Declare incident team: lead, comms, legal, owners\n5. Timeline: first entry -> escalation -> data touched\nEOF",
          explanation: {
            ar: "احتواء هوية وحفظ أدلة قبل حذف أي مورد.",
            en: "Identity containment and evidence preservation before deleting any resource.",
          },
          expectedOutput: "1. Disable compromised identity + keys + sessions",
        },
        table: {
          title: {
            ar: "قرار: أول إجراء بحسب سيناريو حادث",
            en: "Decision: first action by incident scenario",
          },
          headers: {
            ar: ["السيناريو", "أول إجراء", "حفظ أدلة"],
            en: ["Scenario", "First action", "Preserve evidence"],
          },
          rows: [
            {
              cellsAr: [
                "اختراق هوية",
                "تعطيل هوية ومفاتيح وجلسات",
                "سجل تدقيق وخط زمني دخول وتصعيد",
              ],
              cellsEn: [
                "Identity compromise",
                "Disable identity, keys, sessions",
                "Audit log and entry/escalation timeline",
              ],
            },
            {
              cellsAr: [
                "تخزين عام مسرّب",
                "إغلاق عمومية فورًا",
                "قائمة كائنات وفترة تعرض ووصولات خارجية",
              ],
              cellsEn: [
                "Leaked public storage",
                "Close public access immediately",
                "Object list, exposure period, external accesses",
              ],
            },
            {
              cellsAr: [
                "فدية وتشفير",
                "عزل هويات وموارد",
                "لقطات وسجلات قبل استعادة نظيفة",
              ],
              cellsEn: [
                "Ransomware encryption",
                "Isolate identities and resources",
                "Snapshots and logs before clean restore",
              ],
            },
            {
              cellsAr: [
                "مفتاح في مستودع عام",
                "إلغاء مفتاح عند مصدر فورًا",
                "سجل استخدام منذ إنشاء مفتاح",
              ],
              cellsEn: [
                "Key in public repo",
                "Revoke key at source immediately",
                "Usage log since key creation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حذف مورد مخترق قد يمحو دليلك الوحيد",
            en: "Note: deleting a compromised resource may erase your only evidence",
          },
          body: {
            ar: "اعزل ولقط واحفظ سجلات أولًا، ثم استبدل نظيفًا بعد توثيق نطاق.",
            en: "Isolate, snapshot, and preserve logs first, then replace cleanly after documenting scope.",
          },
        },
      },
      {
        title: {
          ar: "بلاي بوك سيناريوهات: تسريب وفدية ومفتاح مسرّب",
          en: "Scenario playbooks: leak, ransomware, leaked key",
        },
        paragraphs: {
          ar: [
            "تسريب تخزين: أغلق عمومية فورًا، حدد كائنات وفترة تعرض ووصولات خارجية من سجلات، دوّر روابط وأسرارًا، وأشعر متأثرين بوقائع. إغلاق باب لا يلغي ما خرج؛ نطاق موثق يحكم تواصلًا وقانونية.",
            "فدية: اعزل هويات وموارد، احفظ أدلة، استعد من نسخ مقفلة قبل تشفير في بيئة نظيفة، ولا تدفع بلا قرار قانوني وإداري موثق. مفتاح مسرّب: إلغاء فوري وتدوير وتحقيق استخدام منذ إنشاء، كما في درس الأسرار، ببلاي بوك واحد متدرب عليه.",
          ],
          en: [
            "Storage leak: close public access immediately, identify objects, exposure period, and external accesses from logs, rotate links and secrets, and notify affected parties with facts. Closing the door does not undo what left; documented scope governs communication and legal steps.",
            "Ransomware: isolate identities and resources, preserve evidence, restore from locked pre-encryption backups into a clean environment, and never pay without documented legal and management decision. Leaked key: instant revocation, rotation, and usage investigation since creation, as in the secrets lesson, under one drilled playbook.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# منتقي دليل بنوع حادث\nplaybooks = {\n    "identity_compromise": ["disable identity", "preserve logs",\n                            "scope data touched", "rotate secrets"],\n    "public_storage": ["close public access", "list exposed objects",\n                       "check external access logs", "notify"],\n    "ransomware": ["isolate", "preserve evidence",\n                   "restore locked backups clean", "legal decision"],\n}\nfor kind, steps in playbooks.items():\n    print(kind, "->", " > ".join(steps))',
          explanation: {
            ar: "بلاي بوك لكل سيناريو بخطوات احتواء وحفظ واستعادة.",
            en: "A playbook per scenario with containment, preservation, and recovery steps.",
          },
          expectedOutput:
            "identity_compromise -> disable identity > preserve logs > scope data touched > rotate secrets\npublic_storage -> close public access > list exposed objects > check external access logs > notify\nransomware -> isolate > preserve evidence > restore locked backups clean > legal decision",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تمرّن بلاي بوك بتمرين طاولة ربع سنوي",
            en: "Tip: drill playbooks with quarterly tabletop exercises",
          },
          body: {
            ar: "سيناريو وهمي بأدوار حقيقية يكشف صلاحيات وقنوات وبيانات اتصال مفقودة بهدوء.",
            en: "A fake scenario with real roles exposes missing rights, channels, and contact data calmly.",
          },
        },
      },
      {
        title: {
          ar: "استئصال واستعادة وتواصل ودروس ضابطة",
          en: "Eradication, recovery, communication, and controlling lessons",
        },
        paragraphs: {
          ar: [
            "استئصال سبب جذري: ثغرة أصلحت، هوية ضيّقت، حاجز أضيف، قاعدة كشف كتبت. استعادة نظيفة بصور ونسخ موثوقة ومراقبة مشددة فترة بعد حادث بحثًا عن عودة مهاجم أو باب خلفي منسي.",
            "تواصل صادق بوقائع معروفة ومجهولة وموعد تحديث تالٍ، بلا تقليل أو تهويل. دروس بعد حادث بمالكين ومواعيد وقياس إغلاق تتحول ضوابط؛ تقرير دروس بلا متابعة أدب أزمات لا أمن.",
          ],
          en: [
            "Root-cause eradication: flaw fixed, identity narrowed, guardrail added, detection rule written. Clean recovery with trusted images and backups plus heightened monitoring after the incident for attacker return or forgotten backdoors.",
            "Honest communication with known and unknown facts and a next update time, without minimizing or exaggerating. Post-incident lessons with owners, dates, and closure measurement become controls; a lessons report without follow-up is crisis literature, not security.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة إغلاق بعد حادث\ncat <<'EOF'\nRoot cause fixed + guardrail added + detection rule live\nSecrets rotated, resources replaced clean, monitoring heightened\nCustomer/regulator communication with facts + next update\nLessons: owners, dates, closure metrics reviewed monthly\nEOF",
          explanation: {
            ar: "إغلاق حادث بضوابط مقاسة لا بتقرير دروس منسي.",
            en: "Incident closure with measured controls, not a forgotten lessons report.",
          },
          expectedOutput: "Root cause fixed + guardrail added",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعلان «لا بيانات تأثرت» قبل تحقيق نطاق كذب محتمل",
            en: "Warning: declaring 'no data affected' before scope investigation is potential falsehood",
          },
          body: {
            ar: "قل ما تعرف وما لا تعرف ومتى تحدّث؛ ثقة تبنى بصدق زمني لا بطمأنة متعجلة.",
            en: "Say what you know, what you do not, and when you will update; trust builds on timed honesty, not rushed reassurance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف موارد مخترقة قبل حفظ أدلة",
          en: "Mistake: deleting compromised resources before preserving evidence",
        },
        body: {
          ar: "نطاق وبيانات لُمست يصبحان مجهولين؛ اعزل ولقط واحفظ سجلات أولًا.",
          en: "Scope and touched data become unknown; isolate, snapshot, and preserve logs first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلاي بوك ورقي بلا تمرين وصلاحيات قرار",
          en: "Mistake: paper playbook without drills and decision rights",
        },
        body: {
          ar: "حادث حقيقي اجتماع ارتجال؛ تمرين طاولة وأدوار وصلاحيات معلنة مسبقًا.",
          en: "A real incident becomes an improvisation meeting; tabletop drills, roles, and pre-declared rights.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: دروس حادث بلا مالكين وقياس إغلاق",
          en: "Mistake: incident lessons without owners and closure measurement",
        },
        body: {
          ar: "سبب نفسه يتكرر بحادث تالٍ؛ دروس تتحول ضوابط بمواعيد ومراجعة شهرية.",
          en: "The same cause recurs in the next incident; lessons become controls with dates and monthly review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بلاي بوك اختراق هوية مسؤول",
          en: "Exercise: admin identity compromise playbook",
        },
        prompt: {
          ar: "اكتب بلاي بوك ساعة أولى ويوم أول لاختراق هوية مسؤول سحابي بأدوار وقرارات وحفظ أدلة وتواصل.",
          en: "Write a first-hour and first-day playbook for a compromised cloud admin identity with roles, decisions, evidence preservation, and communication.",
        },
        requirements: {
          ar: [
            "احتواء هوية وحفظ أدلة قبل حذف موارد.",
            "تحقيق نطاق بيانات لُمست وتدوير أسرار.",
          ],
          en: [
            "Identity containment and evidence preservation before resource deletion.",
            "Touched-data scope investigation and secret rotation.",
          ],
        },
        hint: {
          ar: "افترض مهاجمًا ما زال حاضرًا حتى تثبت السجلات خروجه.",
          en: "Assume the attacker is still present until logs prove departure.",
        },
        solution: {
          language: "bash",
          code: "cat > ir-identity.txt <<'EOF'\nHour 1: disable identity/keys/sessions, freeze sensitive\n  changes, preserve audit logs + snapshots, declare team\nDay 1: timeline entry->escalation->data touched, rotate\n  touched secrets, replace compromised resources clean\nComms: facts known/unknown, next update time, legal loop\nClose: root cause guardrail + detection rule + drill date\nEOF\ncat ir-identity.txt",
          explanation: {
            ar: "بلاي بوك باحتواء وأدلة ونطاق وتواصل وإغلاق ضابط.",
            en: "A playbook with containment, evidence, scope, communication, and controlling closure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين طاولة: تسريب تخزين وفدية متزامنان",
          en: "Exercise: tabletop—simultaneous storage leak and ransomware",
        },
        prompt: {
          ar: "سيناريو تمرين: تخزين عام اكتشف صباحًا وفدية قاعدة ظهرًا. وزّع أدوارًا وقرارات وتواصلًا بلا تعارض أدلة واستعادة.",
          en: "Drill scenario: public storage discovered in the morning, database ransomware at noon. Assign roles, decisions, and communication without evidence/recovery conflict.",
        },
        requirements: {
          ar: [
            "قائد حادث واحد وأولويات معلنة.",
            "حفظ أدلة قبل استعادة نظيفة من نسخ مقفلة.",
          ],
          en: [
            "One incident lead and declared priorities.",
            "Evidence preservation before clean restore from locked backups.",
          ],
        },
        hint: {
          ar: "حادثان متزامنان قد يكونان قصة واحدة؛ خط زمني موحد يربطهما.",
          en: "Two simultaneous incidents may be one story; a unified timeline links them.",
        },
        solution: {
          language: "python",
          code: 'roles = {\n    "incident_lead": "priorities + decisions",\n    "identity_team": "contain identities, rotate secrets",\n    "data_team": "scope exposed objects + touched data",\n    "recovery_team": "restore locked backups clean",\n    "comms_legal": "facts, notifications, update cadence",\n}\nfor role, duty in roles.items():\n    print(role, "->", duty)',
          explanation: {
            ar: "أدوار واضحة تمنع تعارض أدلة واستعادة وتواصل.",
            en: "Clear roles preventing evidence, recovery, and communication conflicts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "احتواء هوية وحفظ أدلة أولًا؛ حذف متعجل يمحو نطاقًا ودليلًا.",
      "بلاي بوك لكل سيناريو متوقع بأدوار وصلاحيات قرار وتمارين دورية.",
      "تحقيق بخط زمني سجلات مركزية يحدد نطاق بيانات لُمست بدقة.",
      "استئصال سبب جذري واستعادة نظيفة ومراقبة مشددة بعد حادث.",
      "تواصل صادق بوقائع ومواعيد، ودروس تتحول ضوابط مقاسة الإغلاق.",
    ],
    takeawaysEn: [
      "Identity containment and evidence preservation first; rushed deletion erases scope and proof.",
      "A playbook per expected scenario with roles, decision rights, and periodic drills.",
      "Investigation via central-log timeline precisely scopes touched data.",
      "Root-cause eradication, clean recovery, and heightened post-incident monitoring.",
      "Honest communication with facts and times; lessons become closure-measured controls.",
    ],
    glossary: [
      {
        term: "بلاي بوك الحادث (Incident Playbook)",
        definition: {
          ar: "خطوات وأدوار وقرارات مسبقة لسيناريو حادث متوقع.",
          en: "Pre-written steps, roles, and decisions for an expected incident scenario.",
        },
      },
      {
        term: "الاحتواء (Containment)",
        definition: {
          ar: "إيقاف انتشار حادث بعزل هوية وموارد مع حفظ أدلة.",
          en: "Stopping incident spread by isolating identity and resources while preserving evidence.",
        },
      },
      {
        term: "الاستئصال (Eradication)",
        definition: {
          ar: "إزالة سبب جذري وبواب خلفية لا أعراض حادث فقط.",
          en: "Removing root cause and backdoors, not only incident symptoms.",
        },
      },
      {
        term: "الخط الزمني للحادث (Incident Timeline)",
        definition: {
          ar: "تسلسل موثق دخول وتصعيد وبيانات لُمست وخروج.",
          en: "Documented sequence of entry, escalation, touched data, and egress.",
        },
      },
      {
        term: "تمرين الطاولة (Tabletop Exercise)",
        definition: {
          ar: "محاكاة نقاشية سيناريو حادث بأدوار حقيقية بلا أنظمة حية.",
          en: "A discussion simulation of an incident scenario with real roles, no live systems.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# منتقي دليل بنوع حادث\nplaybooks = {\n    "identity_compromise": ["disable identity", "preserve logs",\n                            "scope data touched", "rotate secrets"],\n    "public_storage": ["close public access", "list exposed objects",\n                       "check external access logs", "notify"],\n    "ransomware": ["isolate", "preserve evidence",\n                   "restore locked backups clean", "legal decision"],\n}\nfor kind, steps in playbooks.items():\n    print(kind, "->", " > ".join(steps))',
    quiz: [
      {
        questionAr: "أول إجراء عند اختراق هوية مسؤول وقراءة بيانات سرية؟",
        questionEn:
          "First action on admin identity compromise with confidential data read?",
        optionsAr: [
          "تعطيل هوية ومفاتيح وجلسات وحفظ سجلات ولقطات قبل حذف موارد، وإعلان فريق حادث",
          "حذف كل خوادم فورًا بلا توثيق",
          "انتظار اكتمال مهاجم لمعرفة نية",
          "إعلان لا بيانات تأثرت فورًا",
        ],
        optionsEn: [
          "Disable identity, keys, and sessions; preserve logs and snapshots before deleting resources; declare incident team",
          "Delete all servers immediately undocumented",
          "Wait for attacker completion to learn intent",
          "Immediately declare no data affected",
        ],
        answer: 0,
        explanationAr: "احتواء هوية وحفظ أدلة يحسمان نطاقًا وضررًا.",
        explanationEn:
          "Identity containment and evidence preservation decide scope and damage.",
      },
      {
        questionAr: "لماذا لا يحذف خادم مخترق فور اكتشافه؟",
        questionEn:
          "Why not delete a compromised server immediately on discovery?",
        optionsAr: [
          "حذف ممنوع قانونيًا دائمًا",
          "قد يمحو دليل نطاق وبيانات لُمست وبواب خلفية؛ اعزل ولقط واحفظ سجلات ثم استبدل نظيفًا",
          "خادم مخترق يصلح نفسه",
          "لا سبب، احذف دائمًا فورًا",
        ],
        optionsEn: [
          "Deletion is always legally forbidden",
          "It may erase scope, touched-data, and backdoor evidence; isolate, snapshot, preserve logs, then replace cleanly",
          "A compromised server repairs itself",
          "No reason; always delete instantly",
        ],
        answer: 1,
        explanationAr:
          "أدلة محفوظة تجعل نطاقًا وتواصلًا وقانونية وقائع لا تخمينًا.",
        explanationEn:
          "Preserved evidence makes scope, communication, and legal steps facts, not guessing.",
      },
      {
        questionAr:
          "بلاي بوك حادث مكتوب ولم يمرن وصلاحيات قرار غير معلنة. قيمته عند حادث حقيقي؟",
        questionEn:
          "An incident playbook written but undrilled, decision rights undeclared. Its value in a real incident?",
        optionsAr: [
          "كاملة لأنها مكتوبة",
          "تغني عن سجلات ونسخ",
          "محدودة؛ اجتماع ارتجال تحت ضغط حتى تمرين طاولة وأدوار وصلاحيات معلنة",
          "تمنع حوادث مستقبلية وحدها",
        ],
        optionsEn: [
          "Complete because written",
          "It replaces logs and backups",
          "Limited; an improvisation meeting under pressure until tabletop drills, roles, and declared rights exist",
          "It alone prevents future incidents",
        ],
        answer: 2,
        explanationAr: "بلاي بوك بلا تمرين وثيقة أمنيات لا قدرة استجابة.",
        explanationEn:
          "An undrilled playbook is a wish document, not response capability.",
      },
      {
        questionAr:
          "بعد حادث، دروس بلا مالكين ومواعيد وقياس إغلاق. النتيجة المتوقعة؟",
        questionEn:
          "After an incident, lessons without owners, dates, and closure measurement. Expected result?",
        optionsAr: [
          "أمن يتحسن تلقائيًا",
          "مدقق يغلق حادثًا بلا أدلة",
          "فريق ينسى ولا أثر",
          "تكرار سبب نفسه بحادث تالٍ؛ دروس يجب أن تتحول ضوابط تراجع شهريًا",
        ],
        optionsEn: [
          "Security improves automatically",
          "An auditor closes the incident without evidence",
          "Team forgets with no effect",
          "Same cause recurring in the next incident; lessons must become monthly-reviewed controls",
        ],
        answer: 3,
        explanationAr: "إغلاق حادث بضوابط مقاسة لا تقرير دروس منسي.",
        explanationEn:
          "Incident closure by measured controls, not a forgotten lessons report.",
      },
    ],
  },
  {
    slug: "cloud-compliance-governance",
    titleAr:
      "الامتثال والحوكمة السحابية (Compliance & Governance): أدلة مستمرة لا ملفات موسمية",
    titleEn:
      "Cloud compliance and governance: continuous evidence, not seasonal files",
    summaryAr:
      "الامتثال ليس شهادة على جدار بل إثبات مستمر أن ضوابط تعمل. درس حوكمة وامتثال سحابي: أطر ومعايير (CIS وNIST وISO 27001 وSOC 2)، خصوصية بيانات وإقامة جغرافية (Data Residency)، مسؤولية مشتركة موثقة مع مزوّدين وشركاء، أدلة آلية مستمرة من وضعية وسجلات وفحوص، وإدارة مخاطر واستثناءات بقرارات موثقة لا تجاوزات صامتة.",
    summaryEn:
      "Compliance is not a certificate on a wall but continuous proof controls work. This lesson covers cloud governance and compliance: frameworks and benchmarks (CIS, NIST, ISO 27001, SOC 2), data privacy and geographic residency, documented shared responsibility with providers and partners, continuous automated evidence from posture, logs, and scans, and risk/exception management with documented decisions, not silent bypasses.",
    duration: "65 دقيقة",
    source: "https://www.cisecurity.org/cis-benchmarks",
    prerequisitesAr: [
      "وضعية CSPM وسجلات وحواجز أدلة امتثال حية من دروس سابقة.",
      "تنبيه: هذا الدرس تعليمي لا استشارة قانونية؛ امتثال فعلي يحتاج مختصين وجهات اعتماد.",
    ],
    prerequisitesEn: [
      "CSPM posture, logs, and guardrails as live compliance evidence from previous lessons.",
      "Note: this lesson is educational, not legal advice; real compliance needs specialists and certifying bodies.",
    ],
    objectivesAr: [
      "ربط ضوابط سحابية بأطر CIS وNIST وISO 27001 وSOC 2 دون ازدواج جهد.",
      "تطبيق خصوصية وإقامة بيانات جغرافية بتصنيف وحواجز مناطق ووصول ضيق.",
      "توثيق مسؤولية مشتركة مع مزوّد وشركاء بحدود وأدلة ومراجعة دورية.",
      "جمع أدلة امتثال آليًا باستمرار من وضعية وسجلات وفحوص خط نشر.",
      "إدارة مخاطر واستثناءات بسجل وقرار ومالك وانتهاء وقياس إغلاق.",
    ],
    objectivesEn: [
      "Map cloud controls to CIS, NIST, ISO 27001, and SOC 2 without duplicated effort.",
      "Apply data privacy and geographic residency via classification, region guardrails, and narrow access.",
      "Document shared responsibility with providers and partners with boundaries, evidence, and periodic review.",
      "Collect compliance evidence automatically and continuously from posture, logs, and pipeline scans.",
      "Manage risks and exceptions with a register, decision, owner, expiry, and closure measurement.",
    ],
    explanationAr: [
      "أطر امتثال تجيب أسئلة متقاربة بلغات مختلفة: معايير CIS إعدادات آمنة عملية، إطار NIST لإدارة مخاطر وضوابط، ISO 27001 نظام إدارة أمن معلومات، SOC 2 ضوابط ثقة لخدمات. ضابط واحد جيد — سجل تدقيق مركزي محمي مثلًا — يخدم أطرًا عدة إن وثق وربط بمتطلباتها. ابدأ بضوابط حقيقية ثم اربطها بأطر، لا أوراق إطار تبحث عن واقع.",
      "خصوصية بيانات وإقامة جغرافية (Data Residency) قرارات تصميم مبكرة: تصنيف يحدد أين تعيش بيانات شخصية، حواجز مناطق تمنع نقلها، وصول ضيق ومسجل، احتفاظ وحذف موثقان، وحقوق أصحاب بيانات بعمليات قابلة تنفيذ. نقل بيانات لاحقًا بين مناطق وسحابات مشروع مؤلم؛ إقامة صحيحة من أول نشر أرخص قانونيًا وتقنيًا.",
      "مسؤولية مشتركة موثقة مع مزوّد وشركاء: ما يثبته المزوّد بشهادات وتقارير، ما تضبطه أنت بحواجز ووضعية، وما يفعله شريك بوصول عابر حسابات ضيق ومراجع. افتراضات صامتة عن «المزوّد يغطي هذا» أو «الشريك مسؤول» ثغرات امتثال وحادث معًا؛ حدود مكتوبة وأدلة دورية تحسمها.",
      "أدلة مستمرة آلية من وضعية CSPM وسجلات تدقيق وفحوص خط نشر ومراجعات وصول تستبدل جمع ملفات موسمي قبل تدقيق. مدقق يرى ضابطًا يعمل عبر زمن لا لقطة مصطنعة أسبوع تدقيق. وسجل مخاطر واستثناءات بقرار ومالك وانتهاء يجعل قبول مخاطرة اختيارًا إداريًا موثقًا لا تجاوزًا صامتًا يكتشف بحادث.",
    ],
    explanationEn: [
      "Compliance frameworks answer similar questions in different languages: CIS Benchmarks practical secure settings, NIST framework for risk and controls, ISO 27001 information-security management system, SOC 2 trust controls for services. One good control—protected central audit logging, for example—serves several frameworks if documented and mapped to their requirements. Start with real controls, then map them to frameworks—not framework papers hunting for reality.",
      "Data privacy and geographic residency are early design decisions: classification deciding where personal data lives, region guardrails preventing its movement, narrow logged access, documented retention and deletion, and data-subject rights with executable processes. Moving data later between regions and clouds is a painful project; correct residency from first deploy is cheaper legally and technically.",
      "Documented shared responsibility with providers and partners: what the provider proves with certifications and reports, what you configure with guardrails and posture, what a partner does via narrow reviewed cross-account access. Silent assumptions that 'the provider covers this' or 'the partner is responsible' are compliance and incident gaps together; written boundaries and periodic evidence settle them.",
      "Continuous automated evidence from CSPM posture, audit logs, pipeline scans, and access reviews replaces seasonal file gathering before an audit. An auditor sees a control working across time, not a staged audit-week snapshot. A risk and exception register with decision, owner, and expiry makes risk acceptance a documented management choice, not a silent bypass discovered by incident.",
    ],
    sections: [
      {
        title: {
          ar: "ضابط واحد يخدم أطرًا عدة",
          en: "One control serving several frameworks",
        },
        paragraphs: {
          ar: [
            "خريطة ضوابط تربط كل ضابط سحابي بمتطلبات CIS وNIST وISO وSOC 2 ذات صلة، فلا يبنى سجل تدقيق أربع مرات لأربعة مدققين. فجوة إطار تكشف ضابطًا ناقصًا حقيقيًا أو توثيقًا ناقصًا لضابط موجود، وكلاهما إصلاح واضح.",
            "اختر إطارًا قائدًا بحسب عملاء وقطاع وقانون، واربط الباقي به. مطاردة كل شهادة بلا عميل يحتاجها تشتيت موارد عن ضوابط تحمي فعلًا؛ امتثال بلا أمن مسرح، وأمن بلا أدلة قد لا يباع لعميل مؤسسي.",
          ],
          en: [
            "A control map links each cloud control to relevant CIS, NIST, ISO, and SOC 2 requirements, so audit logging is not built four times for four auditors. A framework gap reveals a genuinely missing control or missing documentation for an existing one—both clear repairs.",
            "Choose a lead framework by customers, sector, and law, mapping the rest to it. Chasing every certificate no customer needs distracts resources from controls that actually protect; compliance without security is theater, and security without evidence may not sell to enterprise customers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ضابط واحد معيّن لأطر متعددة\ncontrols = {\n    "central_audit_log": ["CIS logging", "NIST AU", "ISO A.8.15",\n                          "SOC2 CC7"],\n    "mfa_admins": ["CIS IAM", "NIST IA", "ISO A.5.17", "SOC2 CC6"],\n    "encryption_at_rest": ["CIS data", "NIST SC", "ISO A.8.24",\n                           "SOC2 CC6"],\n}\nfor control, frameworks in controls.items():\n    print(control, "serves", len(frameworks), "frameworks")',
          explanation: {
            ar: "خريطة ضوابط تمنع ازدواج جهد امتثال.",
            en: "A control map preventing duplicated compliance effort.",
          },
          expectedOutput: "central_audit_log serves 4 frameworks\nmfa_admins serves 4 frameworks\nencryption_at_rest serves 4 frameworks",
        },
        table: {
          title: {
            ar: "قرار: أي إطار يقود ولماذا؟",
            en: "Decision: which framework leads and why?",
          },
          headers: {
            ar: ["الإطار", "يركز على", "يقود عادة عند"],
            en: ["Framework", "Focuses on", "Usually leads when"],
          },
          rows: [
            {
              cellsAr: [
                "CIS Benchmarks",
                "إعدادات آمنة عملية قابلة فحص",
                "بناء ضوابط سحابية تقنية أولًا",
              ],
              cellsEn: [
                "CIS Benchmarks",
                "Practical scannable secure settings",
                "Building technical cloud controls first",
              ],
            },
            {
              cellsAr: [
                "NIST",
                "إدارة مخاطر وضوابط شاملة",
                "قطاع منظم أو عميل حكومي",
              ],
              cellsEn: [
                "NIST",
                "Comprehensive risk and controls",
                "Regulated sector or government customer",
              ],
            },
            {
              cellsAr: [
                "ISO 27001",
                "نظام إدارة أمن معلومات مؤسسي",
                "عملاء دوليون وشهادة مؤسسية",
              ],
              cellsEn: [
                "ISO 27001",
                "Organizational ISMS",
                "International customers, corporate certification",
              ],
            },
            {
              cellsAr: [
                "SOC 2",
                "ضوابط ثقة خدمة لعملاء",
                "بيع SaaS لعملاء مؤسسيين",
              ],
              cellsEn: [
                "SOC 2",
                "Service trust controls for customers",
                "Selling SaaS to enterprise customers",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شهادة مزوّد لا تغطي إعداداتك",
            en: "Note: a provider certificate does not cover your settings",
          },
          body: {
            ar: "تقارير مزوّد تثبت بنيته؛ وضعيتك وحواجزك وسجلاتك أدلة مسؤوليتك أنت.",
            en: "Provider reports prove their infrastructure; your posture, guardrails, and logs are evidence of your responsibility.",
          },
        },
      },
      {
        title: {
          ar: "خصوصية وإقامة بيانات من أول نشر",
          en: "Privacy and data residency from first deploy",
        },
        paragraphs: {
          ar: [
            "تصنيف بيانات شخصية وحواجز مناطق ونسخ جغرافية مقيدة ووصول مسجل ضيق يبني إقامة بيانات بنيويًا. نسخة احتياطية أو سجل أو بيئة اختبار في منطقة خاطئة قد تكسر إقامة صممتها قاعدة رئيسية بعناية؛ انظر لكل نسخة.",
            "احتفاظ وحذف وحقوق أصحاب بيانات عمليات مجربة: حذف حساب عميل يصل قواعد ونسخًا وسجلات بحسب سياسة موثقة، وتصدير بياناته بصيغة قابلة استخدام. سياسة خصوصية بلا عمليات تنفيذ وعد تسويقي خطر.",
          ],
          en: [
            "Personal-data classification, region guardrails, restricted geographic copies, and narrow logged access build residency structurally. A backup, log, or test environment in the wrong region can break residency a primary database carefully designed; look at every copy.",
            "Retention, deletion, and data-subject rights as drilled operations: deleting a customer account reaches databases, copies, and logs per documented policy, and exporting their data in usable format. A privacy policy without executable operations is a dangerous marketing promise.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم حاجز إقامة: مناطق معتمدة فقط\ncat <<'EOF'\nPolicy: deny resource creation outside eu-west-1, me-central-1\nScope: databases, storage, backups, logs, test copies\nEvidence: CSPM region findings = 0, reviewed monthly\nExceptions: documented, owner, expiry, data classification\nEOF",
          explanation: {
            ar: "حاجز مناطق يشمل نسخًا وسجلات واختبارًا لا قاعدة فقط.",
            en: "A region guardrail covering copies, logs, and test—not only the database.",
          },
          expectedOutput: "Evidence: CSPM region findings = 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انظر لكل نسخة بيانات لا أصلها فقط",
            en: "Tip: look at every data copy, not only the original",
          },
          body: {
            ar: "نسخ وسجلات واختبار وتحليلات أماكن إقامة وخصوصية منسية شائعة.",
            en: "Backups, logs, test, and analytics are common forgotten residency and privacy places.",
          },
        },
      },
      {
        title: {
          ar: "أدلة مستمرة وسجل مخاطر واستثناءات",
          en: "Continuous evidence and a risk/exception register",
        },
        paragraphs: {
          ar: [
            "أدلة آلية من وضعية وسجلات وفحوص ومراجعات وصول تجمع باستمرار بختم زمني ومالك ضابط. تدقيق عندها تصدير أدلة حية لا مشروع جمع ملفات مرهق يوقف تطويرًا أسابيع.",
            "سجل مخاطر واستثناءات بقرار ومالك وتعويض ضابط وانتهاء ومراجعة. استثناء منتهٍ بلا تجديد موثق يغلق آليًا أو يصعّد؛ قبول مخاطرة صامت أبدي ليس حوكمة بل نسيان مؤسسي.",
          ],
          en: [
            "Automated evidence from posture, logs, scans, and access reviews collects continuously with timestamps and control owners. Audit then exports live evidence, not an exhausting file-gathering project stopping development for weeks.",
            "A risk and exception register with decision, owner, compensating control, expiry, and review. An expired exception without documented renewal closes automatically or escalates; silent eternal risk acceptance is not governance but institutional forgetting.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل استثناء بانضباط انتهاء\nexceptions = [\n    ("legacy TLS client", "platform", "2027-01-31", True),\n    ("public marketing bucket", "marketing", "2026-12-01", False),\n]\nfor name, owner, expiry, renewed in exceptions:\n    status = "active" if renewed else "EXPIRED: close or escalate"\n    print(name, owner, expiry, status)',
          explanation: {
            ar: "استثناء بمالك وانتهاء وتجديد موثق أو إغلاق.",
            en: "An exception with owner, expiry, and documented renewal or closure.",
          },
          expectedOutput:
            "legacy TLS client platform 2027-01-31 active\npublic marketing bucket marketing 2026-12-01 EXPIRED: close or escalate",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: امتثال موسمي مصطنع ينكشف بحادث",
            en: "Warning: staged seasonal compliance is exposed by an incident",
          },
          body: {
            ar: "ضابط يعمل أسبوع تدقيق فقط لا يحمي بقية سنة؛ أدلة مستمرة تكشف حقيقة وتفرضها.",
            en: "A control working only audit week protects no other week; continuous evidence reveals and enforces truth.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادات بلا ضوابط حقيقية تعمل",
          en: "Mistake: certificates without real working controls",
        },
        body: {
          ar: "امتثال مسرحي ينكشف بحادث ومدقق عميق؛ ضوابط أولًا وأدلة مستمرة تثبتها.",
          en: "Theatrical compliance is exposed by incident and deep auditor; controls first, continuous evidence proving them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إقامة بيانات لقاعدة رئيسية فقط",
          en: "Mistake: data residency for the primary database only",
        },
        body: {
          ar: "نسخ وسجلات واختبار في مناطق خاطئة تكسر إقامة؛ انظر لكل نسخة بحاجز شامل.",
          en: "Copies, logs, and test in wrong regions break residency; look at every copy with a comprehensive guardrail.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: استثناءات صامتة أبدية بلا مالك",
          en: "Mistake: silent eternal exceptions without owners",
        },
        body: {
          ar: "قبول مخاطرة منسي يصبح باب حادث؛ سجل بقرار وانتهاء ومراجعة وإغلاق.",
          en: "Forgotten risk acceptance becomes an incident door; register with decision, expiry, review, closure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة ضوابط لأطر متعددة",
          en: "Exercise: control map across frameworks",
        },
        prompt: {
          ar: "اربط خمسة ضوابط سحابية لديك بمتطلبات CIS وNIST وISO وSOC 2، وحدد فجوة ضابط أو توثيق.",
          en: "Map five cloud controls you have to CIS, NIST, ISO, and SOC 2 requirements, identifying a control or documentation gap.",
        },
        requirements: {
          ar: ["دليل آلي مستمر لكل ضابط.", "فجوة بمالك وموعد إصلاح."],
          en: [
            "Continuous automated evidence per control.",
            "A gap with owner and repair date.",
          ],
        },
        hint: {
          ar: "ضابط بلا دليل عبر زمن قد يكون موجودًا وغير قابل إثبات لمدقق.",
          en: "A control without evidence over time may exist yet be unprovable to an auditor.",
        },
        solution: {
          language: "python",
          code: 'mapping = {\n    "mfa_admins": {"evidence": "IdP report weekly", "gap": None},\n    "central_logs": {"evidence": "CSPM + log archive", "gap": None},\n    "access_reviews": {"evidence": "quarterly export",\n                       "gap": "no owner for service accounts"},\n}\nfor control, info in mapping.items():\n    print(control, info["evidence"], "gap:", info["gap"])',
          explanation: {
            ar: "خريطة تكشف فجوة توثيق أو ضابط بمالك إصلاح.",
            en: "A map exposing a documentation or control gap with a repair owner.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل استثناءات ومخاطر",
          en: "Exercise: exception and risk register",
        },
        prompt: {
          ar: "ثلاثة استثناءات: عميل قديم TLS، تخزين تسويقي عام، تأجيل تحديث خادم. ابنِ سجلًا بقرار ومالك وتعويض وانتهاء.",
          en: "Three exceptions: legacy TLS client, public marketing storage, delayed server patch. Build a register with decision, owner, compensation, and expiry.",
        },
        requirements: {
          ar: [
            "ضابط تعويضي لكل استثناء.",
            "انتهاء ومراجعة وإغلاق آلي أو تصعيد.",
          ],
          en: [
            "A compensating control per exception.",
            "Expiry, review, and automatic closure or escalation.",
          ],
        },
        hint: {
          ar: "استثناء بلا تعويض وانتهاء قبول مخاطرة مقنّع بلا قرار.",
          en: "An exception without compensation and expiry is disguised risk acceptance without a decision.",
        },
        solution: {
          language: "bash",
          code: "cat > exceptions.txt <<'EOF'\nLegacy TLS: owner platform, WAF rule compensates, exp 2027-01\nPublic marketing bucket: owner marketing, no personal data,\n  DLP scan weekly, exp 2026-12, renew or close\nDelayed patch: owner infra, network isolate, exp +14d max\nReview monthly; expired = close or escalate to management\nEOF\ncat exceptions.txt",
          explanation: {
            ar: "سجل استثناءات بقرارات موثقة لا تجاوزات صامتة.",
            en: "An exception register with documented decisions, not silent bypasses.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ضوابط حقيقية أولًا ثم خريطة أطر؛ امتثال بلا أمن مسرح.",
      "ضابط واحد موثق يخدم CIS وNIST وISO وSOC 2 بلا ازدواج.",
      "خصوصية وإقامة بيانات لكل نسخة من أول نشر بحواجز مناطق.",
      "أدلة مستمرة آلية من وضعية وسجلات وفحوص تستبدل جمعًا موسميًا.",
      "مخاطر واستثناءات بسجل وقرار ومالك وانتهاء وقياس إغلاق.",
    ],
    takeawaysEn: [
      "Real controls first, then framework mapping; compliance without security is theater.",
      "One documented control serves CIS, NIST, ISO, and SOC 2 without duplication.",
      "Privacy and residency for every copy from first deploy via region guardrails.",
      "Continuous automated evidence from posture, logs, and scans replaces seasonal gathering.",
      "Risks and exceptions with register, decision, owner, expiry, and closure measurement.",
    ],
    glossary: [
      {
        term: "الحوكمة (Governance)",
        definition: {
          ar: "قرارات ومسؤوليات وقياس يربط أمنًا بأهداف ومخاطر مؤسسة.",
          en: "Decisions, responsibilities, and measurement linking security to organizational goals and risk.",
        },
      },
      {
        term: "إقامة البيانات (Data Residency)",
        definition: {
          ar: "حصر بيانات بمناطق جغرافية معتمدة قانونيًا وتنظيميًا.",
          en: "Confining data to legally and regulatorily approved geographic regions.",
        },
      },
      {
        term: "الأدلة المستمرة (Continuous Evidence)",
        definition: {
          ar: "إثبات آلي عبر زمن أن ضابطًا يعمل لا لقطة تدقيق.",
          en: "Automated proof over time that a control works, not an audit snapshot.",
        },
      },
      {
        term: "سجل المخاطر (Risk Register)",
        definition: {
          ar: "مخاطر واستثناءات بقرار ومالك وتعويض وانتهاء ومراجعة.",
          en: "Risks and exceptions with decision, owner, compensation, expiry, and review.",
        },
      },
      {
        term: "الضابط التعويضي (Compensating Control)",
        definition: {
          ar: "ضابط بديل يخفف مخاطرة استثناء حتى إغلاقه.",
          en: "An alternative control reducing an exception's risk until closure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# رسم حاجز إقامة: مناطق معتمدة فقط\ncat <<'EOF'\nPolicy: deny resource creation outside eu-west-1, me-central-1\nScope: databases, storage, backups, logs, test copies\nEvidence: CSPM region findings = 0, reviewed monthly\nExceptions: documented, owner, expiry, data classification\nEOF",
    quiz: [
      {
        questionAr:
          "شهادة مزوّد سحابي قوية وحاوياتك عامة وسجلاتك معطلة. موقف امتثالك؟",
        questionEn:
          "Strong cloud provider certification while your buckets are public and logs disabled. Your compliance position?",
        optionsAr: [
          "ممتثل بشهادة مزوّد وحدها",
          "غير ممتثل بمسؤوليتك؛ شهادة مزوّد تثبت بنيته لا إعداداتك ووضعيتك",
          "ممتثل إن أخفيت حاويات",
          "لا مسؤولية عميل في سحابة",
        ],
        optionsEn: [
          "Compliant by provider certificate alone",
          "Non-compliant in your responsibility; provider certification proves their infrastructure, not your settings and posture",
          "Compliant if you hide buckets",
          "No customer responsibility in cloud",
        ],
        answer: 1,
        explanationAr: "مسؤولية مشتركة: بنية مزوّد وإعدادات عميل أدلة منفصلة.",
        explanationEn:
          "Shared responsibility: provider infrastructure and customer settings are separate evidence.",
      },
      {
        questionAr:
          "قاعدة رئيسية في منطقة معتمدة ونسخ وسجلات اختبار في مناطق غريبة ببيانات حقيقية. إقامة بيانات؟",
        questionEn:
          "Primary database in an approved region, backups/logs/test in foreign regions with real data. Data residency?",
        optionsAr: [
          "سليمة لأن أصلًا معتمد",
          "نسخ لا تحسب بيانات",
          "مكسورة؛ إقامة تشمل كل نسخة وسجل واختبار بحواجز شاملة لا أصلًا فقط",
          "اختبار خارج قانون دائمًا",
        ],
        optionsEn: [
          "Sound because the original is approved",
          "Copies do not count as data",
          "Broken; residency covers every copy, log, and test with comprehensive guardrails, not only the original",
          "Test is always outside law",
        ],
        answer: 2,
        explanationAr: "انظر لكل نسخة بيانات لا أصلها فقط في خصوصية وإقامة.",
        explanationEn:
          "Look at every data copy, not only the original, in privacy and residency.",
      },
      {
        questionAr:
          "ضابط سجل تدقيق مركزي موثق يخدم CIS وNIST وISO وSOC 2. قيمة خريطة ضوابط؟",
        questionEn:
          "A documented central audit-log control serves CIS, NIST, ISO, and SOC 2. Value of a control map?",
        optionsAr: [
          "شهادات بلا ضوابط",
          "إخفاء فجوات عن مدقق",
          "إلغاء حاجة أمن فعلي",
          "منع ازدواج بناء وجمع أدلة؛ ضابط واحد حقيقي يثبت متطلبات متقاربة",
        ],
        optionsEn: [
          "Certificates without controls",
          "Hiding gaps from an auditor",
          "Removing need for actual security",
          "Preventing duplicated building and evidence gathering; one real control proves converging requirements",
        ],
        answer: 3,
        explanationAr: "ضوابط حقيقية أولًا ثم ربط أطر بلا جهد مكرر.",
        explanationEn:
          "Real controls first, then framework mapping without duplicated effort.",
      },
      {
        questionAr:
          "استثناء أمني صامت أبدي بلا مالك وانتهاء اكتشف بحادث. تصنيف حوكمة؟",
        questionEn:
          "A silent eternal security exception without owner or expiry discovered by incident. Governance classification?",
        optionsAr: [
          "قبول مخاطرة منسي لا حوكمة؛ سجل بقرار وتعويض ومالك وانتهاء ومراجعة لازم",
          "حوكمة مرنة ممتازة",
          "امتثال ضمني",
          "لا أثر ما دام صامتًا",
        ],
        optionsEn: [
          "Forgotten risk acceptance, not governance; a register with decision, compensation, owner, expiry, and review is required",
          "Excellent flexible governance",
          "Implicit compliance",
          "No effect while silent",
        ],
        answer: 0,
        explanationAr: "استثناء موثق منتهٍ قرار إدارة؛ صامت أبدي باب حادث.",
        explanationEn:
          "A documented expiring exception is a management decision; silent eternal is an incident door.",
      },
    ],
  },
];
