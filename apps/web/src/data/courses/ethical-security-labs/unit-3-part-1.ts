import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "hardening-benchmarks",
    titleAr:
      "التحصين والمعايير المرجعية (Hardening & Benchmarks): من هدف ضعيف إلى نظام مقوّى",
    titleEn: "Hardening and benchmarks: from weak target to fortified system",
    summaryAr:
      "نحول هدف مختبرنا الضعيف إلى نظام مقوّى (Hardened) بمعايير مرجعية معروفة مثل CIS Benchmarks: أقل امتياز (Least Privilege)، إغلاق خدمات، تحديثات وترقيع منضبط، إعدادات آمنة للمصادقة والشبكة والسجلات، وقياس قبل وبعد بأدوات جرد وفحص تثبت أن السطح تقلص والضوابط تعمل.",
    summaryEn:
      "We turn our weak lab target into a hardened system using known benchmarks such as CIS Benchmarks: least privilege, closing services, disciplined patching, secure settings for authentication, network, and logging, and before-after measurement with inventory and scanning tools proving the surface shrank and controls work.",
    duration: "70 دقيقة",
    source: "https://www.cisecurity.org/cis-benchmarks",
    prerequisitesAr: [
      "هدف مختبر موثق الجرد والملاحظات من الدروس السابقة.",
      "قدرة على تعديل إعدادات هدفك المحلي وإعادة بنائه من لقطة.",
      "قياس قبل أي تغيير: جرد وفحص وسجلات خط أساس.",
    ],
    prerequisitesEn: [
      "A lab target with documented inventory and findings from prior lessons.",
      "Ability to modify your local target's settings and rebuild from snapshot.",
      "Measurement before any change: baseline inventory, scan, and logs.",
    ],
    objectivesAr: [
      "استخدام معيار مرجعي كقائمة تحصين مرتبة لا كطقوس نسخ.",
      "تطبيق أقل امتياز على حسابات وخدمات وملفات الهدف.",
      "بناء روتين ترقيع وتحديث مجدول قابل للتراجع والقياس.",
      "تحصين مصادقة وشبكة وسجلات بإعدادات صريحة موثقة.",
      "قياس قبل وبعد وإثبات التحسن بأرقام قابلة للعرض.",
    ],
    objectivesEn: [
      "Use a benchmark as an ordered hardening checklist, not copy rituals.",
      "Apply least privilege to the target's accounts, services, and files.",
      "Build a scheduled patching routine that is reversible and measurable.",
      "Harden authentication, network, and logging with explicit documented settings.",
      "Measure before and after and prove improvement with presentable numbers.",
    ],
    explanationAr: [
      "التحصين (Hardening) تقليص ما يمكن مهاجمته وتقوية ما بقي: خدمات أقل، صلاحيات أضيق، إعدادات افتراضية آمنة، وتحديثات لا تتأخر. المعايير المرجعية (Benchmarks) مثل CIS تجمع خبرة مجتمع كامل في قوائم مرتبة بمستويات: أساسيات لا تكسر العمل عادة، ومتقدمات تحتاج اختبار توافق. قيمتها أنها تمنع نسيان بنود وتجعل التحصين قابلًا للقياس والمراجعة بدل انطباعات.",
      "أقل امتياز (Least Privilege) مبدأ جامع: كل حساب وخدمة وملف يملك فقط ما يحتاجه لعمله. خدمة ويب لا تعمل بصلاحيات جذر، وحساب قاعدة بيانات لا يحذف جداول، ومجلد رفع لا ينفذ كودًا، ومستخدمون عاديون لا يعدلون إعدادات نظام. كل امتياز زائد طريق تصعيد جاهز إن سقطت الطبقة الأولى، وكل تقليص موثق يضيق أثر أي اختراق.",
      "الترقيع (Patching) سباق زمني منظم: جرد إصدارات، متابعة إعلانات أمان، نافذة تحديث مجدولة بلقطة قبلها واختبار بعدها وخطة تراجع، وأولوية للثغرات المستغلة فعليًا والمعرضة. نظام لا يُرقع يتراكم خطرًا معروفًا بأدوات استغلال جاهزة؛ ونظام يُرقع عشوائيًا بلا اختبار يكسر عمله. الانضباط بينهما: جدول وقياس وتراجع ممكن.",
      "قياس قبل وبعد يحول التحصين من ادعاء إلى دليل: منافذ مفتوحة، ملاحظات فاحص، بنود معيار منطبقة، وزمن ترقيع. في مختبرك حصّن هدفًا ضعيفًا بندًا بندًا مع اختبار وظيفته بعد كل مجموعة تغييرات؛ تحصين يكسر الوظيفة بلا بديل سيُعطَّل في أول ضغط عمل، والمدافع الجيد يصمم أمانًا يعيش مع العمل لا ضده.",
    ],
    explanationEn: [
      "Hardening shrinks what can be attacked and strengthens what remains: fewer services, narrower permissions, secure default settings, and updates that do not lag. Benchmarks such as CIS gather a whole community's experience into leveled checklists: basics usually not breaking work, and advanced items needing compatibility testing. Their value is preventing forgotten items and making hardening measurable and auditable instead of impressionistic.",
      "Least privilege is a unifying principle: every account, service, and file holds only what its work needs. A web service does not run as root, a database account cannot drop tables, an upload folder executes no code, ordinary users do not modify system settings. Every excess privilege is a ready escalation path if the first layer falls; every documented reduction narrows any breach's impact.",
      "Patching is an organized time race: version inventory, security announcement tracking, a scheduled update window with snapshot before, testing after, and rollback plan, prioritizing actually exploited and exposed flaws. An unpatched system accumulates known risk with ready exploitation tools; a randomly patched one breaks its work. Discipline between them: schedule, measurement, possible rollback.",
      "Before-after measurement turns hardening from claim into evidence: open ports, scanner findings, benchmark items applied, patch latency. In your lab harden a weak target item by item, testing its function after each change group; hardening that breaks function without alternative will be disabled at the first work pressure, and a good defender designs security living with work, not against it.",
    ],
    sections: [
      {
        title: {
          ar: "معيار مرجعي كخطة عمل مرتبة",
          en: "A benchmark as an ordered work plan",
        },
        paragraphs: {
          ar: [
            "اختر معيارًا يناسب نظام هدفك وإصداره، وابدأ بمستوى الأساسيات، وحول كل بند إلى سطر عمل: إعداد حالي، إعداد مطلوب، أثر متوقع، اختبار وظيفة. بنود لا تنطبق على سياقك توثق باستثناء معلل لا تحذف صامتًا؛ الاستثناء الموثق قرار، والحذف الصامت فجوة.",
            "طبق بمجموعات صغيرة مترابطة — مصادقة ثم شبكة ثم سجلات — واختبر وظيفة الهدف بعد كل مجموعة. تغيير خمسين بندًا دفعة واحدة ثم كسر وظيفة يعني بحثًا طويلًا عن البند المذنب.",
          ],
          en: [
            "Choose a benchmark fitting your target's system and version, start with the basics level, and turn each item into a work line: current setting, required setting, expected impact, function test. Items not fitting your context are documented as justified exceptions, not silently deleted; a documented exception is a decision, silent deletion is a gap.",
            "Apply in small related groups—authentication, then network, then logging—and test target function after each group. Changing fifty items at once then breaking function means a long hunt for the guilty item.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هيكل خطة عمل تقوية (هدف مختبر)\ncat > hardening-plan.txt <<'EOF'\ngroup: authentication | items: key-only admin, attempt limit, MFA test acct\ngroup: network        | items: close unused ports, restrict db interface\ngroup: logging        | items: auth+authz logs, copy to monitor, no secrets\nafter each group: function test + inventory rescan + record diff\nEOF\ncat hardening-plan.txt",
          explanation: {
            ar: "خطة مجموعات صغيرة باختبار وظيفة بعد كل مجموعة.",
            en: "A small-group plan with function testing after each group.",
          },
          expectedOutput: "group: authentication",
        },
        table: {
          title: {
            ar: "قرار: أي بند تحصين أولًا؟",
            en: "Decision: which hardening item first?",
          },
          headers: {
            ar: ["البند", "الأولوية", "التعليل"],
            en: ["Item", "Priority", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة مكشوفة بلا حاجة",
                "فورية",
                "إغلاقها يلغي فئة خطر كاملة",
              ],
              cellsEn: [
                "Exposed unneeded service",
                "Immediate",
                "Closing cancels a whole risk category",
              ],
            },
            {
              cellsAr: [
                "حساب خدمة بصلاحيات جذر",
                "عالية",
                "تقليصه يضيق أثر أي سقوط",
              ],
              cellsEn: [
                "Service account with root privileges",
                "High",
                "Reducing narrows any fall's impact",
              ],
            },
            {
              cellsAr: [
                "ثغرة مرقعة مستغلة فعليًا",
                "فورية",
                "سباق زمني ضد استغلال جاهز",
              ],
              cellsEn: [
                "Patched flaw actually exploited",
                "Immediate",
                "A time race against ready exploitation",
              ],
            },
            {
              cellsAr: [
                "بنر يكشف إصدارًا مفصلًا",
                "منخفضة",
                "تقليل معلومة لا إصلاح ثغرة",
              ],
              cellsEn: [
                "Banner revealing detailed version",
                "Low",
                "Reducing information, not fixing a flaw",
              ],
            },
            {
              cellsAr: [
                "بند متقدم يكسر وظيفة أساسية",
                "مؤجل باستثناء موثق",
                "بديل أو اختبار توافق أولًا",
              ],
              cellsEn: [
                "Advanced item breaking core function",
                "Deferred, documented exception",
                "Alternative or compatibility test first",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ معيار كامل دفعة واحدة يكسر ويعمي",
            en: "Warning: copying a whole benchmark at once breaks and blinds",
          },
          body: {
            ar: "مجموعات صغيرة واختبار وظيفة واستثناءات موثقة طريق تحصين يعيش.",
            en: "Small groups, function tests, and documented exceptions are the path to living hardening.",
          },
        },
      },
      {
        title: {
          ar: "أقل امتياز على حسابات وخدمات وملفات",
          en: "Least privilege on accounts, services, and files",
        },
        paragraphs: {
          ar: [
            "راجع هدفك بأسئلة امتياز: بأي حساب تعمل كل خدمة؟ من يقرأ ملفات الإعداد والأسرار؟ من يكتب في مجلدات التنفيذ؟ أي حسابات بشرية بلا مالك أو دخول قديم؟ كل إجابة واسعة بلا حاجة بند تقليص موثق.",
            "بعد التقليص اختبر الوظيفة ومسارات الفشل: خدمة لا تستطيع الكتابة حيث تحتاج ستفشل بصوت عالٍ في السجل، وهذا جيد؛ اضبط الحد الأدنى الصحيح بدل إعادة فتح كل شيء. أقل امتياز توازن مضبوط بالتجربة لا شعار.",
          ],
          en: [
            "Review your target with privilege questions: as which account does each service run? Who reads configuration and secret files? Who writes in executable folders? Which human accounts lack owners or recent login? Every broad answer without need is a documented reduction item.",
            "After reducing, test function and failure paths: a service unable to write where it needs will fail loudly in logs, which is good; tune the correct minimum instead of reopening everything. Least privilege is a balance tuned by experiment, not a slogan.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# أسئلة مراجعة امتياز لهدف مختبرك\ncat <<'EOF'\nservices run as: (root? dedicated account?)\nsecret files readable by: (owner only?)\nupload folder executable: (must be no)\nstale human accounts: (owner? last login?)\ndb account can drop tables: (must be no)\nEOF",
          explanation: {
            ar: "أسئلة امتياز تكشف طرق تصعيد جاهزة قبل أن يستخدمها أحد.",
            en: "Privilege questions revealing ready escalation paths before anyone uses them.",
          },
          expectedOutput: "services run as",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حساب خدمة مخصص لكل خدمة",
            en: "Tip: a dedicated service account per service",
          },
          body: {
            ar: "فصل الحسابات يحصر سقوط خدمة عن أخواتها ويوضح السجلات.",
            en: "Separating accounts contains one service's fall from its sisters and clarifies logs.",
          },
        },
      },
      {
        title: {
          ar: "ترقيع مجدول وقياس قبل وبعد",
          en: "Scheduled patching and before-after measurement",
        },
        paragraphs: {
          ar: [
            "روتين ترقيع مختبرك: جرد إصدارات أسبوعي، نافذة تحديث بلقطة، اختبار وظيفة، إعادة جرد وفحص، وتسجيل زمن من إعلان ترقيع مهم إلى تطبيقه. الرقم الأخير — زمن الترقيع — مقياس نضج دفاعي يفهمه أي مدير.",
            "اعرض نتيجة التحصين بأرقام قبل وبعد: منافذ، ملاحظات، بنود منطبقة، حسابات مقلصة. أرقام موثقة بفحوص معادة تقنع أكثر من وصف «أصبحنا آمنين» وتكشف ما تبقى بلا تجميل.",
          ],
          en: [
            "Your lab patching routine: weekly version inventory, update window with snapshot, function test, re-inventory and scan, and recording time from important patch announcement to application. That last number—patch latency—is a defensive maturity metric any manager understands.",
            "Present hardening results in before-after numbers: ports, findings, applied items, reduced accounts. Numbers documented by repeated scans persuade more than 'we became secure' and reveal what remains without cosmetics.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# لوحة تقوية قبل-بعد\nbefore = {"open_ports": 7, "scanner_findings": 18, "benchmark_items": 12}\nafter = {"open_ports": 3, "scanner_findings": 5, "benchmark_items": 34}\nfor k in before:\n    print(f"{k:18s} {before[k]} -> {after[k]}")\nprint("evidence: same inventory + scanner settings both times")',
          explanation: {
            ar: "لوحة أرقام قبل وبعد بقياس متماثل تثبت التحسن.",
            en: "A before-after scoreboard with identical measurement proves improvement.",
          },
          expectedOutput: "open_ports         7 -> 3\nscanner_findings   18 -> 5\nbenchmark_items    12 -> 34\nevidence: same inventory + scanner settings both times",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحصين يكسر العمل سيُعطَّل",
            en: "Note: hardening that breaks work will be disabled",
          },
          body: {
            ar: "صمم بديلًا آمنًا لكل وظيفة تقيدها حتى يعيش الأمان مع العمل.",
            en: "Design a safe alternative for every function you restrict so security lives with work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق معيار كامل دفعة واحدة",
          en: "Mistake: applying a whole benchmark at once",
        },
        body: {
          ar: "كسر وظيفة بلا معرفة البند المذنب؛ مجموعات صغيرة واختبار.",
          en: "Broken function with unknown guilty item; small groups and testing.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خدمات بصلاحيات جذر بلا حاجة",
          en: "Mistake: services with root privileges without need",
        },
        body: {
          ar: "سقوط خدمة يصبح سقوط نظام؛ حساب مخصص أقل امتياز.",
          en: "A service fall becomes a system fall; a dedicated least-privilege account.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحصين بلا قياس قبل وبعد",
          en: "Mistake: hardening without before-after measurement",
        },
        body: {
          ar: "ادعاء تحسن بلا دليل ولا معرفة بما تبقى.",
          en: "Claimed improvement without evidence or knowledge of what remains.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حصّن مجموعة واحدة وقس أثرها",
          en: "Exercise: harden one group and measure its effect",
        },
        prompt: {
          ar: "اختر مجموعة تحصين (مصادقة أو شبكة أو سجلات) على هدفك المحلي، قس قبلها، طبق بنودها، اختبر الوظيفة، وقس بعدها ووثق الفرق.",
          en: "Choose one hardening group (authentication, network, or logging) on your local target; measure before, apply its items, test function, measure after, and document the difference.",
        },
        requirements: {
          ar: ["قياس متماثل قبل وبعد.", "اختبار وظيفة موثق."],
          en: [
            "Identical measurement before and after.",
            "Documented function test.",
          ],
        },
        hint: {
          ar: "مجموعة واحدة متقنة خير من معيار كامل مرتجل.",
          en: "One mastered group beats an improvised whole benchmark.",
        },
        solution: {
          language: "bash",
          code: "cat > hardening-group-result.txt <<'EOF'\ngroup: network\nbefore: 7 open ports, db on all interfaces\napplied: closed ftp/telnet, db restricted to lab interface\nfunction test: app login + query OK\nafter: 3 open ports justified, rescan saved\nEOF\ncat hardening-group-result.txt",
          explanation: {
            ar: "مجموعة واحدة مقاسة تثبت منهج التحصين كله.",
            en: "One measured group proves the whole hardening method.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة امتيازات هدفك",
          en: "Exercise: privilege review of your target",
        },
        prompt: {
          ar: "راجع حسابات وخدمات وملفات هدفك المحلي بأسئلة أقل امتياز، ووثق ثلاثة تقليصات نفذتها واختبرت وظيفتها بعدها.",
          en: "Review your local target's accounts, services, and files with least-privilege questions; document three reductions you applied and function-tested afterward.",
        },
        requirements: {
          ar: ["ثلاثة تقليصات منفذة فعلًا.", "اختبار وظيفة بعد كل تقليص."],
          en: [
            "Three actually applied reductions.",
            "Function test after each reduction.",
          ],
        },
        hint: {
          ar: "ابدأ بخدمة تعمل بصلاحيات واسعة بلا حاجة ظاهرة.",
          en: "Start with a service running with broad privileges and no visible need.",
        },
        solution: {
          language: "python",
          code: 'reductions = [\n "web service: root -> dedicated account",\n "db account: drop-table removed",\n "upload folder: execute permission removed",\n]\nfor r in reductions:\n    print(r, "| function test: OK")\nprint("least privilege applied and verified")',
          explanation: {
            ar: "تقليصات موثقة مختبرة تضيق أثر أي سقوط قادم.",
            en: "Documented tested reductions narrow any future fall's impact.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعيار المرجعي خطة مرتبة بمجموعات صغيرة واستثناءات موثقة.",
      "أقل امتياز لكل حساب وخدمة وملف يضيق أثر أي اختراق.",
      "ترقيع مجدول بلقطة واختبار وتراجع وزمن مقاس.",
      "قياس قبل وبعد متماثل يحول التحصين إلى دليل أرقام.",
      "أمان يعيش مع العمل ببدائل آمنة لا يعطَّل عند أول ضغط.",
    ],
    takeawaysEn: [
      "A benchmark is an ordered plan in small groups with documented exceptions.",
      "Least privilege per account, service, and file narrows any breach's impact.",
      "Scheduled patching with snapshot, testing, rollback, and measured latency.",
      "Identical before-after measurement turns hardening into numeric evidence.",
      "Security living with work through safe alternatives is not disabled at first pressure.",
    ],
    glossary: [
      {
        term: "التحصين (Hardening)",
        definition: {
          ar: "تقليص سطح الهجوم وتقوية الإعدادات والصلاحيات.",
          en: "Shrinking attack surface and strengthening settings and permissions.",
        },
      },
      {
        term: "المعيار المرجعي (Benchmark)",
        definition: {
          ar: "قائمة إعدادات آمنة مرتبة بمستويات من جهة معروفة.",
          en: "A leveled secure-settings checklist from a known body.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "منح كل حساب وخدمة فقط ما يحتاجه عملها.",
          en: "Granting each account and service only what its work needs.",
        },
      },
      {
        term: "الترقيع (Patching)",
        definition: {
          ar: "تطبيق تحديثات أمان مجدولة مختبرة قابلة للتراجع.",
          en: "Applying scheduled, tested, reversible security updates.",
        },
      },
      {
        term: "الاستثناء الموثق (Documented Exception)",
        definition: {
          ar: "بند لا ينطبق بتعليل مكتوب وبديل أو مهلة مراجعة.",
          en: "A non-applicable item with written reasoning and alternative or review date.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# لوحة تقوية\nmetrics = [("open ports", 7, 3), ("findings", 18, 5), ("benchmark items", 12, 34)]\nfor name, before, after in metrics:\n    print(f"{name:18s} {before} -> {after}")',
    quiz: [
      {
        questionAr:
          "طبقت خمسين بند تحصين دفعة واحدة فانكسرت وظيفة أساسية. الخلل المنهجي؟",
        questionEn:
          "You applied fifty hardening items at once and a core function broke. Methodological flaw?",
        optionsAr: [
          "غياب المجموعات الصغيرة واختبار الوظيفة بعد كل مجموعة",
          "المعيار المرجعي نفسه خاطئ دائمًا",
          "التحصين لا يناسب الأنظمة العاملة",
          "الحل تعطيل كل التحصين",
        ],
        optionsEn: [
          "Missing small groups and function testing after each group",
          "The benchmark itself is always wrong",
          "Hardening does not suit working systems",
          "The solution is disabling all hardening",
        ],
        answer: 0,
        explanationAr:
          "التدرج المختبر يجعل البند المذنب معروفًا والأمان قابلًا للعيش.",
        explanationEn:
          "Tested gradualism makes the guilty item known and security livable.",
      },
      {
        questionAr: "خدمة ويب تعمل بصلاحيات جذر بلا حاجة. الخطر والإصلاح؟",
        questionEn: "A web service runs as root without need. Risk and fix?",
        optionsAr: [
          "لا خطر إن كان الكود جيدًا",
          "سقوطها سقوط نظام؛ حساب خدمة مخصص بأقل امتياز",
          "تغيير اسم الخدمة يكفي",
          "إخفاء منفذها يكفي",
        ],
        optionsEn: [
          "No risk if code is good",
          "Its fall is a system fall; a dedicated least-privilege service account",
          "Renaming the service suffices",
          "Hiding its port suffices",
        ],
        answer: 1,
        explanationAr: "الامتياز الزائد طريق تصعيد جاهز؛ التقليص يضيق الأثر.",
        explanationEn:
          "Excess privilege is a ready escalation path; reduction narrows impact.",
      },
      {
        questionAr:
          "بند معيار لا ينطبق على سياقك ويكسر وظيفة بلا بديل. التصرف؟",
        questionEn:
          "A benchmark item does not fit your context and breaks function with no alternative. Action?",
        optionsAr: [
          "تطبيقه مهما انكسر العمل",
          "حذفه ونسيانه",
          "استثناء موثق بتعليل وبديل أو مهلة مراجعة، لا حذف صامت",
          "تطبيق عكسه",
        ],
        optionsEn: [
          "Apply it whatever breaks",
          "Delete and forget it",
          "A documented exception with reasoning and alternative or review date, not silent deletion",
          "Apply its opposite",
        ],
        answer: 2,
        explanationAr: "الاستثناء الموثق قرار قابل للمراجعة؛ الصمت فجوة.",
        explanationEn:
          "A documented exception is a reviewable decision; silence is a gap.",
      },
      {
        questionAr: "كيف تثبت أن تحصينك حسّن النظام فعلًا؟",
        questionEn:
          "How do you prove your hardening actually improved the system?",
        optionsAr: [
          "شعور عام بالأمان",
          "عدد بنود قرأتها",
          "زمن قضيته في التحصين",
          "قياس متماثل قبل وبعد: منافذ وملاحظات وبنود منطبقة بفحوص معادة",
        ],
        optionsEn: [
          "A general feeling of safety",
          "Number of items you read",
          "Time spent hardening",
          "Identical before-after measurement: ports, findings, applied items with repeated scans",
        ],
        answer: 3,
        explanationAr: "الأرقام المتماثلة القياس دليل؛ الانطباع ادعاء.",
        explanationEn:
          "Identically measured numbers are evidence; impression is a claim.",
      },
    ],
  },
  {
    slug: "awareness-simulation-ethics",
    titleAr:
      "محاكاة التوعية والتصيد الأخلاقية (Ethical Awareness Simulation): تعليم الناس بلا إحراج",
    titleEn:
      "Ethical awareness simulation: teaching people without embarrassment",
    summaryAr:
      "نصمم برنامج توعية ومحاكاة تصيد (Phishing Simulation) أخلاقيًا داخل منظمة وبإذن إداري صريح: أهداف تعليمية لا عقابية، حدود تحمي الموظفين من الإحراج وجمع الأسرار، قياس جماعي مجهول، وتدريب فوري عند الوقوع، وبدائل توعية بلا محاكاة حين لا تتوفر شروطها — لأن الإنسان شريك دفاع لا هدف صيد.",
    summaryEn:
      "We design an ethical awareness and phishing simulation program inside an organization with explicit management permission: educational not punitive goals, limits protecting employees from embarrassment and secret collection, anonymous aggregate measurement, immediate training upon falling for it, and awareness alternatives without simulation when its conditions are unavailable—because people are defense partners, not hunting targets.",
    duration: "60 دقيقة",
    source: "https://www.cisa.gov/phishing",
    prerequisitesAr: [
      "فهم أساسيات التصيد (Phishing) وعلاماته من مدخل الأمن السيبراني.",
      "لا محاكاة بلا إذن إداري مكتوب وبرنامج معتمد؛ الدرس تصميم وحدود.",
      "لا جمع كلمات مرور حقيقية في أي محاكاة مهما كان الهدف تعليميًا.",
    ],
    prerequisitesEn: [
      "Understanding phishing basics and its signs from cybersecurity foundations.",
      "No simulation without written management permission and an approved program; this lesson is design and limits.",
      "No collecting real passwords in any simulation, whatever the educational goal.",
    ],
    objectivesAr: [
      "التمييز بين برنامج توعية أخلاقي وفخ إحراج عقابي.",
      "وضع حدود: إذن إداري وعدم جمع أسرار وحماية خصوصية وكرامة.",
      "تصميم محاكاة تعليمية بتدريب فوري وقياس جماعي مجهول.",
      "قراءة مؤشرات البرنامج وتحسينها دون لوم أفراد.",
      "اختيار بدائل توعية فعالة حين لا تتوفر شروط المحاكاة.",
    ],
    objectivesEn: [
      "Distinguish an ethical awareness program from a punitive embarrassment trap.",
      "Set limits: management permission, no secret collection, privacy and dignity protection.",
      "Design an educational simulation with immediate training and anonymous aggregate measurement.",
      "Read program indicators and improve them without blaming individuals.",
      "Choose effective awareness alternatives when simulation conditions are unavailable.",
    ],
    explanationAr: [
      "التصيد (Phishing) هجوم على قرار الإنسان لا على برمجية: رسالة تبدو شرعية تستعجل وتخوف وتطلب نقرًا أو إدخال بيانات. دفاعه مزيج تقني (مرشحات بريد، مصادقة متعددة، مفاتيح مرور) وبشري (تعرف على العلامات، تحقق بقناة ثانية، إبلاغ سريع بلا خوف). برنامج التوعية الناجح يبني عادة الإبلاغ والتحقق، لا يصطاد الموظفين ليحرجهم؛ من يخاف العقاب يخفي وقوعه فيتأخر الاحتواء.",
      "شروط المحاكاة الأخلاقية صارمة: إذن إداري مكتوب وهدف تعليمي معلن داخليًا على مستوى البرنامج، لا جمع كلمات مرور حقيقية أبدًا — صفحة تعليمية فورية عند النقر بدل نموذج بيانات — لا استغلال مناسبات شخصية مؤلمة أو تهديد وظيفي، لا نشر أسماء من وقعوا، وقياس جماعي مجهول باتجاهات لا قوائم عار. محاكاة تخالف شرطًا منها ليست توعية بل إساءة ثقة تضر الدفاع الذي تدعي بناءه.",
      "تصميم المحاكاة التعليمية: رسالة بمستوى واقعية معتدل لا خداع متقن يستحيل كشفه، وصفحة تدريب فورية تشرح العلامات التي كانت ظاهرة وكيف يتحقق ويبلغ، وقناة إبلاغ سهلة بضغطة واحدة في البريد. قس نسبة الإبلاغ وسرعته بجانب نسبة النقر؛ منظمة يبلغ أفرادها بسرعة أقوى دفاعيًا من منظمة ينقر أفرادها أقل لكن يصمتون عند الوقوع.",
      "حين لا تتوفر شروط المحاكاة — لا إذن، أو ثقة هشة، أو بيئة صغيرة يعرف فيها الجميع بعضهم — بدائل فعالة كثيرة: تحليل رسائل تصيد حقيقية منزوعة البيانات في جلسة تدريب، تمارين قرار بسيناريوهات مكتوبة، تدريب تحقق بقناة ثانية على طلبات مالية، ومكافأة علنية لأفضل إبلاغ. الهدف عادة دفاعية حية، والمحاكاة وسيلة واحدة مشروطة لا غاية.",
    ],
    explanationEn: [
      "Phishing attacks human decision, not software: a legitimate-looking message rushing and frightening, asking for a click or data entry. Its defense mixes technical (mail filters, multi-factor authentication, passkeys) and human (recognizing signs, verifying via a second channel, reporting quickly without fear). A successful awareness program builds reporting and verification habits, not hunting employees to embarrass them; whoever fears punishment hides their fall, delaying containment.",
      "Ethical simulation conditions are strict: written management permission and an educational goal announced internally at program level, never collecting real passwords—an immediate teaching page upon click instead of a data form—no exploiting painful personal occasions or job threats, no publishing names of those who fell, and anonymous aggregate measurement with trends, not shame lists. A simulation violating any condition is not awareness but trust abuse harming the defense it claims to build.",
      "Educational simulation design: a message of moderate realism, not perfect deception impossible to detect; an immediate training page explaining signs that were visible and how to verify and report; and an easy one-click reporting channel in mail. Measure reporting rate and speed beside click rate; an organization whose people report quickly is defensively stronger than one whose people click less but stay silent when they fall.",
      "When simulation conditions are unavailable—no permission, fragile trust, or a small environment where everyone knows each other—many effective alternatives exist: analyzing real phishing messages with data removed in a training session, decision exercises with written scenarios, second-channel verification training on financial requests, and public reward for best reporting. The goal is a living defensive habit; simulation is one conditional means, not an end.",
    ],
    sections: [
      {
        title: {
          ar: "شروط المحاكاة الأخلاقية وحدودها",
          en: "Ethical simulation conditions and limits",
        },
        paragraphs: {
          ar: [
            "قبل أي تصميم اسأل: هل الإذن الإداري مكتوب؟ هل الهدف تعليمي معلن؟ هل التصميم يجمع أي سر حقيقي؟ هل يمكن أن يحرج فردًا أو يستغل ظرفه؟ هل القياس جماعي مجهول؟ إجابة خاطئة واحدة توقف المحاكاة وتوجهك لبديل توعية آمن.",
            "صفحة التدريب الفورية قلب التصميم الأخلاقي: عند النقر يصل الموظف لشرح هادئ بلا لوم يعرض علامات الرسالة وخطوات التحقق والإبلاغ، ولا يطلب أي بيانات. لحظة الوقوع أعلى لحظات التعلم قابلية إن قوبلت بتعليم لا بعقاب.",
          ],
          en: [
            "Before any design ask: is management permission written? Is the goal educationally announced? Does the design collect any real secret? Could it embarrass an individual or exploit their circumstance? Is measurement anonymous and aggregate? One wrong answer stops the simulation and directs you to a safe awareness alternative.",
            "The immediate training page is the ethical design's heart: upon clicking, the employee reaches a calm blameless explanation showing message signs and verification and reporting steps, asking for no data. The moment of falling is the most teachable if met with education, not punishment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بوابة محاكاة أخلاقية: كل يجب ينجح قبل أي تصميم\ncat > simulation-gate.txt <<'EOF'\n[ ] written management permission and educational goal\n[ ] NO real password or secret collection, teaching page only\n[ ] no personal-pain themes, no job threats, no name publishing\n[ ] anonymous aggregate measurement, trends not shame lists\n[ ] easy one-click reporting channel ready\nEOF\ncat simulation-gate.txt",
          explanation: {
            ar: "بوابة شروط تسبق التصميم وتمنع انزلاق التوعية إلى إساءة.",
            en: "A conditions gate preceding design, preventing awareness sliding into abuse.",
          },
          expectedOutput: "[ ] written management permission",
        },
        table: {
          title: {
            ar: "قرار: تصميم مقبول أم مرفوض؟",
            en: "Decision: acceptable design or rejected?",
          },
          headers: {
            ar: ["التصميم", "الحكم", "التعليل"],
            en: ["Design", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "صفحة تعليم فورية بلا جمع بيانات",
                "مقبول بشروط البرنامج",
                "يعلم لحظة الوقوع بلا سر ولا إحراج",
              ],
              cellsEn: [
                "Immediate teaching page, no data collection",
                "Acceptable under program conditions",
                "Teaches at fall moment, no secret, no embarrassment",
              ],
            },
            {
              cellsAr: [
                "نموذج يجمع كلمة المرور الحقيقية للقياس",
                "مرفوض مطلقًا",
                "جمع أسرار حقيقية لا يبرره تعليم",
              ],
              cellsEn: [
                "Form collecting the real password to measure",
                "Absolutely rejected",
                "Collecting real secrets is never justified by teaching",
              ],
            },
            {
              cellsAr: [
                "رسالة تهديد بالفصل إن لم ينقر",
                "مرفوض",
                "استغلال خوف وظيفي يكسر الثقة",
              ],
              cellsEn: [
                "Message threatening dismissal if not clicked",
                "Rejected",
                "Exploiting job fear breaks trust",
              ],
            },
            {
              cellsAr: [
                "نشر أسماء من وقعوا تحفيزًا",
                "مرفوض",
                "إحراج يعلم الإخفاء لا الإبلاغ",
              ],
              cellsEn: [
                "Publishing names of those who fell as motivation",
                "Rejected",
                "Embarrassment teaches hiding, not reporting",
              ],
            },
            {
              cellsAr: [
                "قياس جماعي مجهول واتجاه إبلاغ",
                "مقبول ومفضل",
                "يحسن البرنامج بلا لوم أفراد",
              ],
              cellsEn: [
                "Anonymous aggregate measurement, reporting trend",
                "Acceptable and preferred",
                "Improves program without blaming individuals",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا كلمات مرور حقيقية في أي محاكاة",
            en: "Warning: no real passwords in any simulation",
          },
          body: {
            ar: "صفحة تعليم فورية بدل أي نموذج بيانات، دائمًا وبلا استثناء.",
            en: "An immediate teaching page instead of any data form, always without exception.",
          },
        },
      },
      {
        title: {
          ar: "قياس البرنامج: إبلاغ سريع قبل نقر أقل",
          en: "Measuring the program: fast reporting before fewer clicks",
        },
        paragraphs: {
          ar: [
            "مؤشرات ناضجة: نسبة إبلاغ عن رسائل مشبوهة وسرعته، نسبة نقر باتجاه زمني، وإعادة وقوع بعد تدريب. منظمة إبلاغها سريع تحتوي هجومًا حقيقيًا في دقائق لأن أول مبلغ ينبه الدفاع كله؛ هذا أثمن من نسبة نقر منخفضة صامتة.",
            "حسّن بلا لوم: رسائل تدريب أقصر وأوضح، قناة إبلاغ أسهل، شكر علني للمبلغين، وتدريب إضافي خاص لمن تكرر وقوعهم بلا إعلان. كل تحسين يقاس باتجاه جماعي لا بمحاكمة أفراد.",
          ],
          en: [
            "Mature indicators: reporting rate and speed for suspicious messages, click rate as a time trend, and repeat falls after training. An organization with fast reporting contains a real attack in minutes because the first reporter alerts the whole defense; that is worth more than a low silent click rate.",
            "Improve without blame: shorter clearer training messages, easier reporting channel, public thanks to reporters, and private extra training for repeat fallers without announcement. Every improvement is measured by aggregate trend, not individual trial.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مؤشرات برنامج: تقارير تهم أكثر (اصطناعي)\nmonths = [("Jan", 18, 22), ("Feb", 14, 35), ("Mar", 11, 48)]\nfor month, click_pct, report_pct in months:\n    print(f"{month}: click {click_pct}%  report {report_pct}%")\nprint("trend goal: reporting up fast, clicks down gradually, no blame")',
          explanation: {
            ar: "اتجاه إبلاغ صاعد مؤشر دفاع حي أقوى من نقر منخفض صامت.",
            en: "A rising reporting trend signals living defense stronger than low silent clicks.",
          },
          expectedOutput: "Jan: click 18%  report 22%\nFeb: click 14%  report 35%\nMar: click 11%  report 48%\ntrend goal: reporting up fast, clicks down gradually, no blame",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اشكر المبلغين علنًا",
            en: "Tip: thank reporters publicly",
          },
          body: {
            ar: "مكافأة الإبلاغ تبني العادة التي تنقذ المنظمة في هجوم حقيقي.",
            en: "Rewarding reporting builds the habit that saves the organization in a real attack.",
          },
        },
      },
      {
        title: {
          ar: "بدائل توعية بلا محاكاة",
          en: "Awareness alternatives without simulation",
        },
        paragraphs: {
          ar: [
            "جلسة تحليل رسائل حقيقية منزوعة البيانات تعلم العلامات بأمثلة واقعية بلا خداع أحد، وتمارين سيناريو قرار تدرب التحقق بقناة ثانية على طلبات تحويل وتغيير حساب، وتدريب مديرين على عدم معاقبة الإبلاغ الخاطئ. بدائل تحترم الثقة وتبني العادة نفسها.",
            "اختر الوسيلة بحسب ثقة بيئتك وإذنها وحجمها، وقس الأثر بالمؤشرات نفسها: إبلاغ أسرع وتحقق أكثر. الوسيلة تتغير والهدف ثابت: إنسان شريك دفاع واثق يبلغ مبكرًا.",
          ],
          en: [
            "A session analyzing real messages with data removed teaches signs with realistic examples deceiving nobody; decision-scenario exercises train second-channel verification on transfer and account-change requests; manager training on not punishing false reports. Alternatives respecting trust while building the same habit.",
            "Choose the means by your environment's trust, permission, and size, measuring impact by the same indicators: faster reporting, more verification. Means change, goal fixed: a confident human defense partner reporting early.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة بدائل وعي (بلا محاكاة لازمة)\ncat <<'EOF'\n1. Analyze real phishing samples, data removed, in training\n2. Decision scenarios: verify transfer requests via second channel\n3. Manager training: never punish a false report\n4. Reward best reporting publicly, measure reporting speed\nEOF",
          explanation: {
            ar: "بدائل فعالة حين لا تتوفر شروط محاكاة أخلاقية.",
            en: "Effective alternatives when ethical simulation conditions are unavailable.",
          },
          expectedOutput: "1. Analyze real phishing",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإنسان شريك دفاع لا هدف صيد",
            en: "Note: people are defense partners, not hunting targets",
          },
          body: {
            ar: "ثقة الموظفين رأس مال دفاعي؛ برنامج يكسرها يخسر أكثر مما يكسب.",
            en: "Employee trust is defensive capital; a program breaking it loses more than it gains.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: جمع كلمات مرور حقيقية في محاكاة",
          en: "Mistake: collecting real passwords in a simulation",
        },
        body: {
          ar: "لا هدف تعليمي يبرر جمع أسرار؛ صفحة تعليم فورية دائمًا.",
          en: "No educational goal justifies collecting secrets; an immediate teaching page always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إحراج أو عقاب من وقعوا",
          en: "Mistake: embarrassing or punishing those who fell",
        },
        body: {
          ar: "يعلم الإخفاء ويؤخر احتواء هجوم حقيقي.",
          en: "It teaches hiding and delays real-attack containment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس النقر فقط وإهمال الإبلاغ",
          en: "Mistake: measuring clicks only, neglecting reporting",
        },
        body: {
          ar: "الإبلاغ السريع ينقذ المنظمة؛ الصمت المنخفض النقر لا يفعل.",
          en: "Fast reporting saves the organization; low-click silence does not.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم برنامج توعية بحدود أخلاقية",
          en: "Exercise: design an awareness program with ethical limits",
        },
        prompt: {
          ar: "اكتب تصميم برنامج لمنظمة افتراضية: إذن وهدف وحدود وصفحة تعليم وقياس جماعي وقناة إبلاغ، أو بديل بلا محاكاة مع تعليل الاختيار.",
          en: "Write a program design for a hypothetical organization: permission, goal, limits, teaching page, aggregate measurement, and reporting channel—or a no-simulation alternative justifying the choice.",
        },
        requirements: {
          ar: ["بوابة شروط كاملة قبل التصميم.", "قياس إبلاغ بجانب النقر."],
          en: [
            "A complete conditions gate before design.",
            "Reporting measurement beside clicks.",
          ],
        },
        hint: {
          ar: "تخيل نفسك موظفًا وقع في المحاكاة؛ هل تخرج متعلمًا أم محرجًا؟",
          en: "Imagine yourself an employee who fell; do you leave taught or embarrassed?",
        },
        solution: {
          language: "bash",
          code: "cat > awareness-program.txt <<'EOF'\npermission: written management approval, educational goal announced\ndesign: moderate realism, immediate teaching page, NO data collection\nmeasurement: anonymous aggregate click + reporting speed trends\nreporting: one-click channel, public thanks to reporters\nEOF\ncat awareness-program.txt",
          explanation: {
            ar: "تصميم بحدود مكتوبة يحمي الثقة ويبني عادة الإبلاغ.",
            en: "A design with written limits protects trust and builds reporting habit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حلل رسالة تصيد نموذجية",
          en: "Exercise: analyze a sample phishing message",
        },
        prompt: {
          ar: "اكتب رسالة تصيد وهمية تعليمية وحلل علاماتها: مرسل ورابط واستعجال وطلب، وخطوات تحقق وإبلاغ صحيحة.",
          en: "Write a synthetic educational phishing message and analyze its signs: sender, link, urgency, and request, with correct verification and reporting steps.",
        },
        requirements: {
          ar: ["أربع علامات محللة.", "تحقق بقناة ثانية وإبلاغ."],
          en: [
            "Four analyzed signs.",
            "Second-channel verification and reporting.",
          ],
        },
        hint: {
          ar: "العلامات تعلم أفضل حين تربط بقرار بديل واضح.",
          en: "Signs teach best when tied to a clear alternative decision.",
        },
        solution: {
          language: "python",
          code: 'signs = ["sender domain lookalike", "link text != destination",\n         "urgent threat of account closure", "asks for password by form"]\nfor s in signs:\n    print("sign:", s)\nprint("action: do not click, verify via official channel, report one-click")',
          explanation: {
            ar: "تحليل علامات بقرار بديل يبني عادة لا معلومة فقط.",
            en: "Sign analysis with an alternative decision builds habit, not just information.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التوعية تبني إبلاغًا وتحققًا، لا تصطاد موظفين للإحراج.",
      "إذن مكتوب ولا جمع أسرار وقياس جماعي مجهول شروط لا تُكسر.",
      "صفحة تعليم فورية لحظة الوقوع أعلى تعليم بلا لوم.",
      "سرعة الإبلاغ مؤشر دفاع أثمن من نقر منخفض صامت.",
      "بدائل بلا محاكاة فعالة حين لا تتوفر شروطها.",
    ],
    takeawaysEn: [
      "Awareness builds reporting and verification, not hunting employees for embarrassment.",
      "Written permission, no secret collection, and anonymous aggregate measurement are unbreakable conditions.",
      "An immediate teaching page at the fall moment is peak blameless learning.",
      "Reporting speed is a worthier defense indicator than low silent clicks.",
      "No-simulation alternatives are effective when its conditions are unavailable.",
    ],
    glossary: [
      {
        term: "التصيد (Phishing)",
        definition: {
          ar: "رسائل خداع تستعجل الإنسان لنقر أو إدخال بيانات.",
          en: "Deceptive messages rushing people to click or enter data.",
        },
      },
      {
        term: "محاكاة التوعية (Awareness Simulation)",
        definition: {
          ar: "رسالة تدريبية مشروطة بإذن وحدود تعليمية صارمة.",
          en: "A training message conditioned on permission and strict educational limits.",
        },
      },
      {
        term: "التحقق بقناة ثانية (Second-Channel Verification)",
        definition: {
          ar: "تأكيد طلب حساس عبر وسيلة مستقلة عن الرسالة.",
          en: "Confirming a sensitive request via a channel independent of the message.",
        },
      },
      {
        term: "قياس جماعي مجهول (Anonymous Aggregate Measurement)",
        definition: {
          ar: "اتجاهات مجموعة بلا أسماء أفراد أو قوائم عار.",
          en: "Group trends without individual names or shame lists.",
        },
      },
      {
        term: "قناة الإبلاغ (Reporting Channel)",
        definition: {
          ar: "طريق سهل بضغطة لإبلاغ الدفاع عن رسالة مشبوهة.",
          en: "An easy one-click path to report a suspicious message to defense.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# صحة برنامج وعي: اتجاه تقارير\ndata = [("month1", 20, 25), ("month2", 15, 40), ("month3", 12, 55)]\nfor m, click, report in data:\n    print(m, f"click {click}%", f"report {report}%")\nprint("healthy: reporting rising faster than clicks falling")',
    quiz: [
      {
        questionAr:
          "محاكاة تصيد تجمع كلمات المرور الحقيقية «لقياس الخطر». الحكم؟",
        questionEn:
          "A phishing simulation collecting real passwords 'to measure risk'. Verdict?",
        optionsAr: [
          "مقبولة بإذن إداري",
          "مرفوضة مطلقًا؛ صفحة تعليم فورية بلا جمع أي سر",
          "مقبولة إن حذفت بعد القياس",
          "مقبولة للمديرين فقط",
        ],
        optionsEn: [
          "Acceptable with management permission",
          "Absolutely rejected; an immediate teaching page collecting no secret",
          "Acceptable if deleted after measuring",
          "Acceptable for managers only",
        ],
        answer: 1,
        explanationAr: "جمع الأسرار الحقيقية لا يبرره هدف تعليمي أو إذن.",
        explanationEn:
          "Collecting real secrets is justified by no educational goal or permission.",
      },
      {
        questionAr:
          "نشر أسماء من نقروا في المحاكاة تحفيزًا للبقية. الأثر الدفاعي؟",
        questionEn:
          "Publishing names of those who clicked to motivate others. Defensive effect?",
        optionsAr: [
          "تحفيز فعال دائمًا",
          "لا أثر على الدفاع",
          "إحراج يعلم الإخفاء ويؤخر إبلاغ هجوم حقيقي",
          "يقلل النقر بلا ثمن",
        ],
        optionsEn: [
          "Always effective motivation",
          "No effect on defense",
          "Embarrassment teaching hiding and delaying real-attack reporting",
          "Reduces clicks at no cost",
        ],
        answer: 2,
        explanationAr: "الثقة رأس مال دفاعي؛ كسرها يخسر الإبلاغ المبكر المنقذ.",
        explanationEn:
          "Trust is defensive capital; breaking it loses saving early reporting.",
      },
      {
        questionAr: "منظمة نقرها منخفض لكن إبلاغها شبه معدوم. تقييمك؟",
        questionEn:
          "An organization with low clicks but almost no reporting. Your assessment?",
        optionsAr: [
          "دفاع مثالي",
          "لا حاجة لتوعية إضافية",
          "النقر وحده يكفي قياسًا",
          "دفاع هش؛ أول هجوم ناجح سيمر صامتًا بلا احتواء سريع",
        ],
        optionsEn: [
          "Ideal defense",
          "No further awareness needed",
          "Clicks alone suffice as measurement",
          "Fragile defense; the first successful attack will pass silently without fast containment",
        ],
        answer: 3,
        explanationAr: "الإبلاغ السريع يحتوي الهجوم؛ الصمت يتركه يتمدد.",
        explanationEn:
          "Fast reporting contains attacks; silence lets them spread.",
      },
      {
        questionAr: "لا إذن إداري لمحاكاة في بيئتك. البديل الصحيح؟",
        questionEn:
          "No management permission for simulation in your environment. Correct alternative?",
        optionsAr: [
          "توعية بلا محاكاة: تحليل عينات منزوعة البيانات وتمارين قرار وإبلاغ",
          "محاكاة سرية صغيرة",
          "رسائل لأصدقاء العمل فرديًا",
          "إلغاء التوعية كلها",
        ],
        optionsEn: [
          "Awareness without simulation: analyzing data-removed samples, decision and reporting exercises",
          "A small secret simulation",
          "Individual messages to work friends",
          "Canceling all awareness",
        ],
        answer: 0,
        explanationAr:
          "الهدف عادة دفاعية؛ الوسيلة المشروطة تستبدل بلا كسر حدود.",
        explanationEn:
          "The goal is a defensive habit; the conditional means is replaced without breaking limits.",
      },
    ],
  },
  {
    slug: "cloud-lab-safety",
    titleAr:
      "سلامة مختبر السحابة (Cloud Lab Safety): حسابك الخاص بحدود وميزانية وحارس",
    titleEn:
      "Cloud lab safety: your own account with limits, budget, and guardrails",
    summaryAr:
      "نبني مختبرًا سحابيًا آمنًا في حسابك أو مستأجرك الخاص فقط: عزل بحساب ومشروع منفصل، أقل امتياز وسياسات حارسة (Guardrails)، تنبيهات ميزانية وحدود إنفاق، موارد مؤقتة تُحذف تلقائيًا، وسجلات تدقيق، مع قواعد صارمة: لا اختبار على بنية المزود أو حسابات الآخرين، واحترام شروط الخدمة.",
    summaryEn:
      "We build a safe cloud lab in your own account or tenant only: isolation via a separate account and project, least privilege and guardrail policies, budget alerts and spending limits, temporary resources deleted automatically, and audit logs—with strict rules: no testing provider infrastructure or others' accounts, and respecting terms of service.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html",
    prerequisitesAr: [
      "أساسيات حوسبة سحابية وحساب خاص بك أو بيئة تدريب مصرحة.",
      "فهم أن السحابة بنية مشتركة: مسؤوليتك عن إعداداتك وبياناتك.",
      "لا تجربة على بنية مزود أو حسابات آخرين؛ شروط الخدمة حدودك.",
    ],
    prerequisitesEn: [
      "Cloud computing basics and your own account or an authorized training environment.",
      "Understanding shared cloud responsibility: your settings and data are yours.",
      "No experimenting on provider infrastructure or others' accounts; terms of service are your boundary.",
    ],
    objectivesAr: [
      "عزل مختبر سحابي بحساب أو مشروع منفصل عن أي عمل حقيقي.",
      "تطبيق أقل امتياز وسياسات حارسة تمنع التعريض العام العرضي.",
      "ضبط ميزانية وتنبيهات وحدود موارد وحذف تلقائي للمؤقت.",
      "تفعيل سجلات تدقيق ومراجعتها كجزء من كل جلسة.",
      "احترام شروط خدمة المزود وحدود اختبارك داخل حسابك.",
    ],
    objectivesEn: [
      "Isolate a cloud lab in a separate account or project from any real work.",
      "Apply least privilege and guardrails preventing accidental public exposure.",
      "Set budget, alerts, resource limits, and automatic deletion of temporary resources.",
      "Enable audit logs and review them as part of every session.",
      "Respect provider terms of service and your testing limits inside your account.",
    ],
    explanationAr: [
      "المختبر السحابي يغري بموارد جاهزة في دقائق ويعاقب أخطاء الإعداد بسرعة الإنترنت نفسها: تخزين عام بالخطأ، أو مفتاح وصول مسرب، أو مورد منسي يعمل بفاتورة شهرية. العزل الأول حساب أو مشروع منفصل تمامًا عن أي عمل حقيقي، بلا بيانات حقيقية وبلا مفاتيح إنتاج، حتى يكون أسوأ خطأ محصورًا في مختبر يغلق ويحذف.",
      "الحواجز الحارسة (Guardrails) سياسات تمنع الكوارث قبل وقوعها: منع تخزين عام، منع مفاتيح طويلة العمر حيث أمكن، تقييد مناطق وخدمات مسموحة، وإلزام وسوم مالك وانتهاء على كل مورد. أقل امتياز بهويات مؤقتة قصيرة العمر ومصادقة متعددة على الحساب الجذري وإغلاقه عن العمل اليومي. الحارس الجيد يجعل الخطأ مستحيلًا أو مكشوفًا فورًا لا معتمدًا على ذاكرتك.",
      "الميزانية ضابط أمان لا محاسبة فقط: تنبيهات عند نسب إنفاق متصاعدة، وحدود خدمة منخفضة في حساب المختبر، وموارد مؤقتة بعمر معلوم تحذف تلقائيًا أو بقائمة إغلاق جلسة. مورد منسي يعمل أسابيع قد يكون بابًا مكشوفًا وفاتورة معًا؛ روتين إغلاق الجلسة في السحابة أهم منه محليًا لأن الموارد لا تنطفئ بانطفاء جهازك.",
      "سجلات التدقيق (Audit Logs) شاهد السحابة: من أنشأ ماذا ومتى وبأي هوية، وتنبيهات على أفعال خطرة كتعطيل سجل أو فتح تخزين عام أو إنشاء مفتاح. حدودك الأخلاقية والقانونية واضحة: تختبر إعداداتك ومواردك داخل حسابك، ولا تلمس بنية المزود ولا حسابات جيرانك السحابيين، وتلتزم شروط الخدمة وسياسات اختبارها المعلنة إن احتجت نشاطًا يتجاوز الإعداد العادي.",
    ],
    explanationEn: [
      "A cloud lab tempts with resources ready in minutes and punishes setup errors at internet speed: accidentally public storage, a leaked access key, or a forgotten resource billing monthly. First isolation is a completely separate account or project from any real work, with no real data and no production keys, so the worst mistake is contained in a lab that closes and deletes.",
      "Guardrails are policies preventing disasters before they happen: blocking public storage, preventing long-lived keys where possible, restricting allowed regions and services, and requiring owner and expiry tags on every resource. Least privilege with short-lived temporary identities, multi-factor authentication on the root account, and keeping it out of daily work. A good guardrail makes error impossible or instantly visible, not dependent on your memory.",
      "Budget is a security control, not only accounting: alerts at rising spend percentages, low service limits in the lab account, and temporary resources with known lifetimes deleted automatically or by session-closing checklist. A forgotten resource running weeks can be both an exposed door and a bill; session-closing routine matters more in cloud than locally because resources do not power off with your machine.",
      "Audit logs are the cloud's witness: who created what, when, with which identity, plus alerts on dangerous actions like disabling logging, opening public storage, or creating a key. Your ethical and legal limits are clear: you test your settings and resources inside your account, never touching provider infrastructure or cloud neighbors' accounts, and you follow terms of service and published testing policies if activity beyond ordinary setup is needed.",
    ],
    sections: [
      {
        title: {
          ar: "عزل الحساب وحواجز تمنع التعريض العرضي",
          en: "Account isolation and guardrails against accidental exposure",
        },
        paragraphs: {
          ar: [
            "حساب مختبر منفصل بلا بيانات حقيقية وبلا مفاتيح إنتاج، وحساب جذري بمصادقة متعددة لا يستخدم يوميًا، وهويات عمل مؤقتة بأقل امتياز. سياسات حارسة تمنع التخزين العام وتقيد المناطق والخدمات وتلزم وسوم مالك وانتهاء؛ اختبر الحارس بمحاولة إعداد عام على مورد وهمي داخل حسابك ولاحظ الرفض.",
            "مفاتيح الوصول الطويلة العمر أخطر أسرار السحابة: فضّل هويات مؤقتة، ودوّر ما لا بد منه، ولا تضع مفتاحًا في كود أو مستودع أبدًا. مفتاح مسرب في مستودع عام يُستغل في دقائق بموارد تعدين على فاتورتك.",
          ],
          en: [
            "A separate lab account with no real data and no production keys, a root account with multi-factor authentication unused daily, and temporary work identities with least privilege. Guardrails block public storage, restrict regions and services, and require owner and expiry tags; test the guardrail by attempting a public setting on a synthetic resource inside your account and observing rejection.",
            "Long-lived access keys are cloud's most dangerous secrets: prefer temporary identities, rotate unavoidable ones, and never put a key in code or a repository. A key leaked in a public repository is exploited within minutes for mining resources on your bill.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة حواجز مختبر سحابة (حسابك الخاص فقط)\ncat > cloud-guardrails.txt <<'EOF'\n[ ] separate lab account/project, no real data, no prod keys\n[ ] root MFA on, root unused daily, temporary identities\n[ ] public storage blocked by policy, regions/services restricted\n[ ] owner + expiry tags required on every resource\n[ ] audit logs on, alerts for dangerous actions\nEOF\ncat cloud-guardrails.txt",
          explanation: {
            ar: "حواجز تمنع الكارثة قبل اعتمادها على ذاكرة الإنسان.",
            en: "Guardrails preventing disaster before relying on human memory.",
          },
          expectedOutput: "[ ] separate lab account",
        },
        table: {
          title: {
            ar: "قرار: إعداد سحابي مقبول أم خطر؟",
            en: "Decision: acceptable cloud setting or danger?",
          },
          headers: {
            ar: ["الإعداد", "الحكم", "التعليل"],
            en: ["Setting", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تخزين عام لملفات مختبر وهمية",
                "خطر مرفوض",
                "عادة تعريض تنتقل لبيانات حقيقية لاحقًا",
              ],
              cellsEn: [
                "Public storage for synthetic lab files",
                "Rejected danger",
                "Exposure habit later transfers to real data",
              ],
            },
            {
              cellsAr: [
                "مفتاح وصول داخل مستودع كود",
                "كارثة",
                "يُستغل في دقائق على فاتورتك",
              ],
              cellsEn: [
                "Access key inside a code repository",
                "Catastrophe",
                "Exploited within minutes on your bill",
              ],
            },
            {
              cellsAr: [
                "هوية مؤقتة بأقل امتياز",
                "مقبول مفضل",
                "عمر قصير وأثر محصور",
              ],
              cellsEn: [
                "Temporary least-privilege identity",
                "Acceptable, preferred",
                "Short life, contained impact",
              ],
            },
            {
              cellsAr: [
                "مورد بلا وسم انتهاء يعمل أسابيع",
                "خطر",
                "باب منسي وفاتورة متراكمة",
              ],
              cellsEn: [
                "Resource without expiry tag running weeks",
                "Danger",
                "Forgotten door and accumulating bill",
              ],
            },
            {
              cellsAr: [
                "تنبيه ميزانية عند نسب متصاعدة",
                "مقبول واجب",
                "كشف مبكر لخطأ أو استغلال",
              ],
              cellsEn: [
                "Budget alerts at rising percentages",
                "Acceptable, required",
                "Early detection of error or exploitation",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: مفتاح في مستودع كود يُستغل في دقائق",
            en: "Warning: a key in a code repository is exploited within minutes",
          },
          body: {
            ar: "لا مفاتيح في كود أبدًا؛ هويات مؤقتة وأسرار في مدير أسرار.",
            en: "No keys in code ever; temporary identities and secrets in a secret manager.",
          },
        },
      },
      {
        title: {
          ar: "ميزانية وموارد مؤقتة وإغلاق جلسة",
          en: "Budget, temporary resources, and session closing",
        },
        paragraphs: {
          ar: [
            "اضبط تنبيهات ميزانية عند نصف الحد وقربه وتجاوزه، وحدود خدمة منخفضة تناسب مختبرًا، ووسم انتهاء على كل مورد مؤقت مع حذف تلقائي حيث أمكن. راجع فاتورة المختبر أسبوعيًا كمراجعة سجل أمان؛ قفزة إنفاق إشارة خطأ إعداد أو استغلال مفتاح.",
            "إغلاق جلسة سحابية قائمة صريحة: حذف موارد مؤقتة، التحقق من لا شيء يعمل بلا وسم، مراجعة سجل تدقيق الجلسة، وتأكيد تنبيهات الميزانية صامتة. الموارد السحابية لا تنطفئ بانطفاء جهازك؛ من ينساها يدفع ويعرّض.",
          ],
          en: [
            "Set budget alerts at half the limit, near it, and beyond; low service limits fitting a lab; and an expiry tag on every temporary resource with automatic deletion where possible. Review the lab bill weekly like a security log; a spending jump signals setup error or key exploitation.",
            "Cloud session closing is an explicit checklist: delete temporary resources, verify nothing runs untagged, review the session audit log, and confirm budget alerts are silent. Cloud resources do not power off with your machine; whoever forgets them pays and exposes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة إغلاق جلسة سحابة\ncat <<'EOF'\n[ ] temporary resources deleted or expiry-tagged\n[ ] nothing running without owner tag\n[ ] audit log reviewed for dangerous actions\n[ ] budget alerts silent, spend within lab limit\n[ ] keys created this session revoked or rotated\nEOF",
          explanation: {
            ar: "إغلاق جلسة سحابية صريح لأن الموارد لا تنطفئ وحدها.",
            en: "Explicit cloud session closing because resources do not power off alone.",
          },
          expectedOutput: "[ ] temporary resources deleted",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وسم انتهاء على كل مورد مؤقت",
            en: "Tip: an expiry tag on every temporary resource",
          },
          body: {
            ar: "مورد بلا تاريخ حذف مورد منسي مستقبلي بفاتورة وباب مكشوف.",
            en: "A resource without a deletion date is a future forgotten resource with a bill and exposed door.",
          },
        },
      },
      {
        title: {
          ar: "سجلات تدقيق وحدود شروط الخدمة",
          en: "Audit logs and terms-of-service limits",
        },
        paragraphs: {
          ar: [
            "فعّل سجل تدقيق الحساب من أول يوم واحفظه محميًا من الحذف، ونبّه على أفعال خطرة: تعطيل سجل، فتح عام، إنشاء مفتاح، تغيير سياسة حارسة. راجع سجل جلستك بعين زرقاء كما فعلت محليًا: هل ترى أفعالك كلها؟ هل ظهر فعل لا تعرفه؟",
            "حدودك داخل حسابك وإعداداتك ومواردك؛ بنية المزود وحسابات الآخرين خارج النطاق مطلقًا، وأي نشاط اختبار يتجاوز الإعداد العادي يخضع لسياسات المزود المعلنة وشروط خدمته. اقرأها قبل الحاجة لا بعد تنبيه إساءة استخدام.",
          ],
          en: [
            "Enable account audit logging from day one, store it deletion-protected, and alert on dangerous actions: disabling logs, public opening, key creation, guardrail policy change. Review your session log with blue eyes as you did locally: do you see all your actions? Did an unknown action appear?",
            "Your limits are inside your account, settings, and resources; provider infrastructure and others' accounts are absolutely out of scope, and any testing activity beyond ordinary setup follows the provider's published policies and terms. Read them before need, not after an abuse notice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أسئلة مراجعة سجل تدقيق لجلسة مختبر سحابة\nchecks = ["all my actions visible?", "any unknown identity?",\n          "dangerous actions alerted?", "guardrail changes recorded?",\n          "resources created match session plan?"]\nfor c in checks:\n    print("[ ]", c)\nprint("unknown action = stop, secure account, investigate")',
          explanation: {
            ar: "مراجعة سجل تدقيق تكشف فعلًا غريبًا مبكرًا.",
            en: "Audit-log review reveals a strange action early.",
          },
          expectedOutput: "[ ] all my actions visible?\n[ ] any unknown identity?\n[ ] dangerous actions alerted?\n[ ] guardrail changes recorded?\n[ ] resources created match session plan?\nunknown action = stop, secure account, investigate",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: السحابة مسؤولية مشتركة لا مسؤولية مزود فقط",
            en: "Note: cloud is shared responsibility, not provider-only",
          },
          body: {
            ar: "المزود يؤمن البنية وأنت تؤمن إعداداتك وبياناتك وهوياتك.",
            en: "The provider secures infrastructure; you secure your settings, data, and identities.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: مختبر سحابي داخل حساب إنتاج حقيقي",
          en: "Mistake: a cloud lab inside a real production account",
        },
        body: {
          ar: "خطأ إعداد واحد يمس عملًا حقيقيًا؛ عزل حساب كامل أولًا.",
          en: "One setup error touches real work; full account isolation first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفاتيح طويلة العمر في كود أو مستودع",
          en: "Mistake: long-lived keys in code or repositories",
        },
        body: {
          ar: "تُستغل في دقائق؛ هويات مؤقتة ومدير أسرار دائمًا.",
          en: "Exploited within minutes; temporary identities and secret managers always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد مؤقتة بلا انتهاء ولا إغلاق جلسة",
          en: "Mistake: temporary resources without expiry or session closing",
        },
        body: {
          ar: "أبواب منسية وفواتير متراكمة بصمت.",
          en: "Forgotten doors and silently accumulating bills.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم حواجز مختبرك السحابي",
          en: "Exercise: design your cloud lab guardrails",
        },
        prompt: {
          ar: "اكتب تصميم مختبر سحابي في حسابك الخاص: عزل وهويات وحواجز وميزانية وسجلات وإغلاق جلسة، مع اختبار حارس واحد على مورد وهمي.",
          en: "Write a cloud lab design in your own account: isolation, identities, guardrails, budget, logs, and session closing, with one guardrail test on a synthetic resource.",
        },
        requirements: {
          ar: ["حساب منفصل وبلا بيانات حقيقية.", "حارس مختبر بنتيجة موثقة."],
          en: [
            "Separate account with no real data.",
            "A tested guardrail with documented result.",
          ],
        },
        hint: {
          ar: "ابدأ بمنع التخزين العام؛ أكثر كوارث السحابة شيوعًا.",
          en: "Start with blocking public storage; cloud's most common disaster.",
        },
        solution: {
          language: "bash",
          code: "cat > cloud-lab-design.txt <<'EOF'\naccount: separate lab, root MFA, temporary identities\nguardrails: no public storage, restricted regions, expiry tags\nbudget: alerts 50/80/100 percent, low service limits\nlogs: audit on, dangerous-action alerts, weekly review\nclosing: delete temporary, verify untagged = none\nEOF\ncat cloud-lab-design.txt",
          explanation: {
            ar: "تصميم حواجز مكتوب قبل إنشاء أول مورد.",
            en: "A written guardrail design before creating the first resource.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة إغلاق جلسة وهمية",
          en: "Exercise: a synthetic session-closing review",
        },
        prompt: {
          ar: "تخيل جلسة أنشأت ثلاثة موارد ومفتاحًا، واكتب خطوات إغلاقها والتحقق من حذفها وسجل تدقيقها وميزانيتها.",
          en: "Imagine a session creating three resources and a key; write its closing steps verifying deletion, audit log, and budget.",
        },
        requirements: {
          ar: ["حذف أو وسم انتهاء لكل مورد.", "مراجعة سجل وميزانية موثقة."],
          en: [
            "Deletion or expiry tag per resource.",
            "Documented log and budget review.",
          ],
        },
        hint: {
          ar: "المفتاح المنشأ في الجلسة يحتاج إلغاء أو تدويرًا صريحًا.",
          en: "A key created in the session needs explicit revocation or rotation.",
        },
        solution: {
          language: "python",
          code: 'session = ["vm-temp", "storage-temp", "db-temp", "access-key-temp"]\nfor item in session:\n    print(item, "-> delete/revoke, verify in audit log")\nprint("budget check: alerts silent, spend within limit")',
          explanation: {
            ar: "إغلاق صريح لكل ما أنشأته الجلسة بلا بقايا منسية.",
            en: "Explicit closing of everything the session created, no forgotten remains.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حساب مختبر منفصل بلا بيانات حقيقية ولا مفاتيح إنتاج.",
      "حواجز تمنع التعريض العام وتقيد المناطق وتلزم وسوم انتهاء.",
      "هويات مؤقتة أقل امتياز ولا مفاتيح في كود أبدًا.",
      "ميزانية وتنبيهات وإغلاق جلسة ضوابط أمان لا محاسبة فقط.",
      "داخل حسابك فقط؛ بنية المزود وحسابات الآخرين خارج النطاق مطلقًا.",
    ],
    takeawaysEn: [
      "A separate lab account with no real data and no production keys.",
      "Guardrails block public exposure, restrict regions, and require expiry tags.",
      "Temporary least-privilege identities and no keys in code ever.",
      "Budget, alerts, and session closing are security controls, not only accounting.",
      "Inside your account only; provider infrastructure and others' accounts absolutely out of scope.",
    ],
    glossary: [
      {
        term: "الحواجز الحارسة (Guardrails)",
        definition: {
          ar: "سياسات تمنع إعدادات خطرة قبل وقوعها.",
          en: "Policies preventing dangerous settings before they happen.",
        },
      },
      {
        term: "سجل التدقيق (Audit Log)",
        definition: {
          ar: "شاهد من فعل ماذا ومتى وبأي هوية في الحساب.",
          en: "Witness of who did what, when, with which identity in the account.",
        },
      },
      {
        term: "الهوية المؤقتة (Temporary Identity)",
        definition: {
          ar: "اعتماد قصير العمر بأقل امتياز لعمل محدد.",
          en: "Short-lived least-privilege credential for specific work.",
        },
      },
      {
        term: "وسم الانتهاء (Expiry Tag)",
        definition: {
          ar: "تاريخ حذف معلن على مورد مؤقت يمنع نسيانه.",
          en: "A declared deletion date on a temporary resource preventing forgetting.",
        },
      },
      {
        term: "المسؤولية المشتركة (Shared Responsibility)",
        definition: {
          ar: "المزود للبنية وأنت للإعدادات والبيانات والهويات.",
          en: "Provider for infrastructure, you for settings, data, and identities.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة سلامة مختبر سحابة\ngate = {"separate_account": True, "public_storage_blocked": True,\n        "budget_alerts": True, "audit_logs": True, "expiry_tags": True}\nprint("READY" if all(gate.values()) else "STOP: fix guardrails first")\nfor k, v in gate.items():\n    print(k, "ok" if v else "MISSING")',
    quiz: [
      {
        questionAr: "مفتاح وصول سحابي داخل مستودع كود عام بالخطأ. أول إجراء؟",
        questionEn:
          "A cloud access key accidentally in a public code repository. First action?",
        optionsAr: [
          "حذفه من الكود بهدوء",
          "تغيير اسم المستودع",
          "إلغاء المفتاح فورًا ومراجعة سجل التدقيق والفاتورة، لا حذفه من الكود فقط",
          "انتظار تنبيه المزود",
        ],
        optionsEn: [
          "Quietly delete it from code",
          "Rename the repository",
          "Revoke the key immediately and review audit log and bill, not merely delete it from code",
          "Wait for provider alert",
        ],
        answer: 2,
        explanationAr:
          "المفتاح المسرب يُستغل في دقائق؛ الإلغاء والمراجعة قبل أي تجميل.",
        explanationEn:
          "A leaked key is exploited within minutes; revocation and review before any cosmetics.",
      },
      {
        questionAr: "تخزين مختبر وهمي جعلته عامًا «لأنه وهمي». الحكم؟",
        questionEn:
          "Synthetic lab storage you made public 'because it is synthetic'. Verdict?",
        optionsAr: [
          "مقبول ما دامت البيانات وهمية",
          "مقبول مؤقتًا",
          "مقبول بلا مفاتيح",
          "خطر مرفوض؛ عادة تعريض وحواجز يجب أن تمنعه أصلًا",
        ],
        optionsEn: [
          "Acceptable while data is synthetic",
          "Acceptable temporarily",
          "Acceptable without keys",
          "Rejected danger; an exposure habit guardrails should prevent originally",
        ],
        answer: 3,
        explanationAr: "العادة تنتقل لبيانات حقيقية؛ الحارس يمنع النمط كله.",
        explanationEn:
          "Habits transfer to real data; guardrails block the whole pattern.",
      },
      {
        questionAr: "مورد مؤقت يعمل منذ أسابيع بلا وسم انتهاء. الخطر المزدوج؟",
        questionEn:
          "A temporary resource running weeks without expiry tag. Double risk?",
        optionsAr: [
          "باب مكشوف منسي وفاتورة متراكمة بصمت",
          "لا خطر إن كان صغيرًا",
          "فاتورة فقط بلا أمن",
          "أمن فقط بلا فاتورة",
        ],
        optionsEn: [
          "A forgotten exposed door and silently accumulating bill",
          "No risk if small",
          "Bill only, no security",
          "Security only, no bill",
        ],
        answer: 0,
        explanationAr:
          "النسيان في السحابة يعرض ويدفع معًا؛ الانتهاء والإغلاق ضابطان.",
        explanationEn:
          "Forgetting in cloud exposes and bills together; expiry and closing are controls.",
      },
      {
        questionAr: "حدود اختبارك في مختبر سحابي بحسابك؟",
        questionEn: "Your testing limits in a cloud lab in your account?",
        optionsAr: [
          "أي شيء يصله حسابك",
          "إعداداتك ومواردك داخل حسابك وفق شروط الخدمة، لا بنية المزود أو حسابات الآخرين",
          "بنية المزود إن بدت ضعيفة",
          "حسابات جيران سحابيين للتعلم",
        ],
        optionsEn: [
          "Anything your account reaches",
          "Your settings and resources inside your account per terms, never provider infrastructure or others' accounts",
          "Provider infrastructure if it looks weak",
          "Cloud neighbors' accounts for learning",
        ],
        answer: 1,
        explanationAr: "النطاق حسابك وشروط الخدمة؛ ما خارجهما انتهاك لا مختبر.",
        explanationEn:
          "Scope is your account and terms; beyond them is violation, not a lab.",
      },
    ],
  },
];
