import type { CourseLesson } from "@/data/course-types";

export const socUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "soc-metrics-maturity-improvement",
    titleAr:
      "مقاييس مركز العمليات ونضجه (SOC Metrics & Maturity): تحسين مستمر بلا أرقام تجميلية",
    titleEn:
      "SOC metrics and maturity: continuous improvement without cosmetic numbers",
    summaryAr:
      "ما لا يقاس لا يتحسن، وما يقاس خطأ يفسد سلوكًا. هذا الدرس يبني مقاييس SOC صادقة: زمن اكتشاف واحتواء، دقة قواعد، تغطية كشف، وصحة أنابيب، ويربطها بنضج عملية وإرهاق محللين (Analyst Burnout) حتى لا تتحول الأرقام إلى مسرح إدارة.",
    summaryEn:
      "What is not measured does not improve, and what is measured wrongly corrupts behavior. This lesson builds honest SOC metrics: detection and containment time, rule precision, detection coverage, pipeline health, linking them to process maturity and analyst burnout so numbers do not become management theater.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/",
    prerequisitesAr: [
      "فرز وSLA وقواعد كشف ودقتها وخريطة تغطية.",
      "مراجعة ما بعد حادثة وتحسينات مالكة.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Triage, SLA, detection rules, precision, coverage map.",
      "Post-incident review and owned improvements.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "تعريف مقاييس زمن اكتشاف واحتواء واستجابة بدقة قابلة للقياس.",
      "قياس دقة قواعد وتغطية كشف وصحة خط أنابيب معًا.",
      "كشف مقاييس تجميلية تفسد سلوك فرق وتستبدلها بصادقة.",
      "تقييم نضج SOC بمراحل عملية لا بشراء أدوات.",
      "إدارة إرهاق محللين كخطر تشغيلي بمقاييس وحلول تنظيمية.",
    ],
    objectivesEn: [
      "Define detection, containment, and response time metrics measurably.",
      "Measure rule precision, detection coverage, and pipeline health together.",
      "Spot cosmetic metrics corrupting team behavior and replace them honestly.",
      "Assess SOC maturity by process stages, not tool purchases.",
      "Manage analyst burnout as operational risk with metrics and organizational solutions.",
    ],
    explanationAr: [
      "مقاييس الزمن قلب قياس SOC: زمن الاكتشاف (MTTD) من بدء نشاط ضار إلى تنبيه، زمن الفرز من تنبيه إلى قرار أول، زمن الاحتواء (MTTR بمعنى الاحتواء) من تأكيد إلى وقف ضرر. تعريفات دقيقة بنقاط بداية ونهاية معلنة تمنع كل فريق من قياس نفسه بمسطرة مختلفة وإعلان تحسن وهمي.",
      "مقاييس جودة ترافق الزمن: دقة قواعد الكشف، نسبة تنبيهات أغلقت بتوثيق كامل، تغطية تكتيكات ATT&CK ذات الأولوية، صحة مصادر سجلات وتأخر أنابيب، ونسبة تحسينات ما بعد حادثة أنجزت بموعدها. سرعة بلا جودة إغلاق متسرع، وجودة بلا سرعة كمال متأخر.",
      "مقياس تجميلي يفسد سلوكًا: عدد تنبيهات مغلقة يكافئ إغلاقًا سريعًا أعمى، وعدد قواعد مكتوبة يكافئ صخبًا، وصفر حوادث يكافئ صمت إبلاغ. مقياس صادق يربط بنتيجة يهتم بها عمل: ضرر موقوف مبكرًا، نطاق محدود، وثقة قرار موثق.",
    ],
    explanationEn: [
      "Time metrics are SOC measurement's heart: detection time (MTTD) from harmful activity start to alert, triage time from alert to first decision, containment time (MTTR as containment) from confirmation to harm stopped. Precise definitions with declared start/end points prevent each team measuring itself with a different ruler and declaring illusory improvement.",
      "Quality metrics accompany time: detection-rule precision, share of alerts closed with complete documentation, priority ATT&CK tactic coverage, log-source health and pipeline latency, and share of post-incident improvements completed on time. Speed without quality is hasty closing; quality without speed is late perfection.",
      "A cosmetic metric corrupts behavior: closed-alert count rewards blind fast closing, written-rule count rewards noise, zero incidents rewards reporting silence. An honest metric ties to a business-valued outcome: harm stopped early, scope limited, documented decision trust.",
    ],
    sections: [
      {
        title: {
          ar: "مقاييس زمن وجودة معًا",
          en: "Time and quality metrics together",
        },
        paragraphs: {
          ar: [
            "لوحة مقاييس متوازنة تعرض زمنًا وجودة وتغطية وصحة في صفحة واحدة، باتجاهات شهرية لا لقطات يومية مذعورة. قفزة زمن احتواء مع انهيار دقة قاعدة جديدة قصة واحدة تقرأ معًا لا رقمان منفصلان يحتفل بأحدهما.",
            "راجع تعريفات المقاييس سنويًا بفريق وإدارة معًا؛ مقياس لم يعد يغير قرارًا يحذف، وفجوة قرار بلا مقياس تستحق مقياسًا جديدًا.",
          ],
          en: [
            "A balanced metrics dashboard shows time, quality, coverage, and health on one page, with monthly trends not panicked daily snapshots. A containment-time jump with a new rule's precision collapse is one story read together, not two separate numbers one celebrated.",
            "Review metric definitions yearly with team and management together; a metric no longer changing decisions is deleted, a decision gap without a metric deserves a new one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بطاقة نتيجة SOC متوازنة (شهر اصطناعي)\nscorecard = {"MTTD hours": 26, "triage median min": 18,\n             "containment median hours": 3.5, "rule precision": 0.34,\n             "priority coverage": 0.78, "source health": 0.97}\nfor name, value in scorecard.items():\n    print(f"{name:28s} {value}")',
          explanation: {
            ar: "بطاقة مقاييس متوازنة زمنًا وجودة وتغطية وصحة معًا.",
            en: "Balanced scorecard of time, quality, coverage, health together.",
          },
          expectedOutput: "MTTD hours                   26\ntriage median min            18\ncontainment median hours     3.5\nrule precision               0.34\npriority coverage            0.78\nsource health                0.97",
        },
        table: {
          title: {
            ar: "قرار: مقياس تجميلي وبديله الصادق",
            en: "Decision: cosmetic metric and honest replacement",
          },
          headers: {
            ar: ["مقياس تجميلي", "فساد سلوكه", "بديل صادق"],
            en: [
              "Cosmetic metric",
              "Behavior corruption",
              "Honest replacement",
            ],
          },
          rows: [
            {
              cellsAr: [
                "عدد تنبيهات مغلقة",
                "إغلاق سريع أعمى بلا توثيق",
                "زمن فرز مع دقة قرار موثق",
              ],
              cellsEn: [
                "Closed-alert count",
                "Blind fast closing without documentation",
                "Triage time with documented decision precision",
              ],
            },
            {
              cellsAr: [
                "عدد قواعد مكتوبة",
                "صخب تنبيهات بلا دقة",
                "دقة قواعد وتغطية أولويات",
              ],
              cellsEn: [
                "Written-rule count",
                "Alert noise without precision",
                "Rule precision and priority coverage",
              ],
            },
            {
              cellsAr: [
                "صفر حوادث معلنة",
                "صمت إبلاغ وخوف تصعيد",
                "زمن اكتشاف ونطاق حوادث محدود",
              ],
              cellsEn: [
                "Zero declared incidents",
                "Reporting silence, escalation fear",
                "Detection time and limited incident scope",
              ],
            },
            {
              cellsAr: [
                "حجم سجلات مجمعة",
                "جمع ضجيج غالٍ بلا إشارة",
                "صحة مصادر واكتمال حقول",
              ],
              cellsEn: [
                "Collected log volume",
                "Expensive noise collection without signal",
                "Source health and field completeness",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مقياس لا يغير قرارًا زينة لوحة",
            en: "Note: a metric changing no decision is dashboard decoration",
          },
          body: {
            ar: "كل مقياس بسؤال قرار يجيبه ومالك يتصرف عند انحرافه.",
            en: "Every metric with a decision question it answers and owner acting on deviation.",
          },
        },
      },
      {
        title: {
          ar: "نضج عملية لا شراء أدوات",
          en: "Process maturity, not tool purchase",
        },
        paragraphs: {
          ar: [
            "نضج SOC مراحل عملية: رد فعل عشوائي، ثم إجراءات موثقة، ثم قياس وضبط، ثم تحسين مستمر وصيد واستخبارات مدمجة. أداة غالية في مرحلة عشوائية تنتج فوضى أسرع؛ عملية ناضجة بأدوات متواضعة تنتج قرارات موثوقة. تقييم نضج صادق يوجه استثمارًا تاليًا لعنق زجاجة حقيقي لا لامع.",
            "قارن نضجك بحاجتك وتهديدك لا بمراكز عملاقة؛ SOC صغير منضبط لشركة متوسطة أنضج عمليًا من نسخ مصغر فاشل لعملاق.",
          ],
          en: [
            "SOC maturity is process stages: random reaction, then documented procedures, then measurement and tuning, then continuous improvement with integrated hunting and intelligence. An expensive tool in a random stage produces faster chaos; a mature process with modest tools produces trusted decisions. Honest maturity assessment directs next investment to a real bottleneck, not a shiny one.",
            "Compare maturity to your need and threat, not giant centers; a disciplined small SOC for a mid-size company is practically more mature than a failed miniature copy of a giant.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > maturity.txt <<'EOF'\nStage 1 reactive: heroics, no documented process\nStage 2 documented: playbooks, roles, authorities\nStage 3 measured: metrics, tuning, coverage map\nStage 4 improving: hunting, intel, blameless learning loop\nAssess honestly; invest at the real bottleneck\nEOF\ncat maturity.txt",
          explanation: {
            ar: "مراحل نضج عملية توجه استثمارًا لعنق زجاجة حقيقي.",
            en: "Process maturity stages directing investment to the real bottleneck.",
          },
          expectedOutput: "Stage 1 reactive: heroics, no documented process",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل ما القرار الذي سيتغير بهذا الاستثمار",
            en: "Tip: ask what decision this investment will change",
          },
          body: {
            ar: "استثمار بلا قرار متغير شراء أمل لا بناء قدرة.",
            en: "Investment without a changed decision buys hope, not capability.",
          },
        },
      },
      {
        title: {
          ar: "إرهاق المحللين خطر تشغيلي",
          en: "Analyst burnout as operational risk",
        },
        paragraphs: {
          ar: [
            "مناوبات ليلية وتنبيهات صاخبة وحوادث متتالية بلا تعافٍ تنتج إرهاقًا (Burnout) يظهر أخطاء فرز واستقالات خبراء وصمت تصعيد. مقاييس إنذار: ساعات إضافية مزمنة، دقة قرار متراجعة، دوران فريق مرتفع. حلول تنظيمية: ضبط قواعد يقلل صخبًا، مناوبات عادلة بتعافٍ، أتمتة متكرر آمن، ومسار مهني وتدريب لا طريق مسدود.",
            "محلل مرهق خطر أمني بذاته؛ حماية طاقة الفريق جزء من حماية المنظمة لا رفاهية موارد بشرية.",
          ],
          en: [
            "Night shifts, noisy alerts, and back-to-back incidents without recovery produce burnout appearing as triage errors, expert resignations, and escalation silence. Warning metrics: chronic overtime, declining decision precision, high team turnover. Organizational solutions: rule tuning reducing noise, fair shifts with recovery, safe repetitive automation, and career path with training, not a dead end.",
            "An exhausted analyst is a security risk in themselves; protecting team energy is part of protecting the organization, not HR luxury.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إشارات تحذير احتراق (ربع اصطناعي)\nsignals = {"chronic overtime weeks": 9, "decision precision trend": -0.12,\n           "team turnover": 0.35, "noisy rule share": 0.58}\nfor name, value in signals.items():\n    print(f"{name:30s} {value}")',
          explanation: {
            ar: "إشارات إرهاق فريق تقاس وتعالج تنظيميًا قبل أخطاء واستقالات.",
            en: "Team burnout signals measured and treated organizationally before errors and resignations.",
          },
          expectedOutput: "chronic overtime weeks         9\ndecision precision trend       -0.12\nteam turnover                  0.35\nnoisy rule share               0.58",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بطولة مناوبة دائمة نموذج تشغيل فاشل",
            en: "Warning: permanent shift heroics are a failed operating model",
          },
          body: {
            ar: "نظام يحتاج أبطالًا مرهقين ليعمل سينهار عند أول إجازة أو استقالة.",
            en: "A system needing exhausted heroes to work collapses at first leave or resignation.",
          },
        },
      },

      {
        title: {
          ar: "مقاييس زمنية بتعريفات لا تقبل اللبس: MTTA وMTTD وMTTR وزمن المكوث",
          en: "Time metrics with unambiguous definitions: MTTA, MTTD, MTTR, and dwell time",
        },
        paragraphs: {
          ar: [
            "أربعة أزمنة تخلط دائمًا فعرّفها ببداية ونهاية مكتوبتين قبل قياسها: (1) زمن المكوث Dwell Time من أول نشاط مهاجم معروف إلى الاكتشاف، وهو أصدق مقياس عمى. (2) MTTD متوسط زمن الاكتشاف من بدء النشاط أو الحدث إلى تنبيه مؤكد. (3) MTTA متوسط زمن الإقرار من التنبيه إلى بدء محلل العمل فعليًا، وبه ترى ازدحام المناوبة. (4) MTTR متوسط زمن الاستجابة أو الاسترداد — وهنا اللبس: اكتب في تقريرك هل نهايته احتواء الضرر أم عودة الخدمة، فالرقمان مختلفان ومقارنتهما بلا تعريف خداع ذاتي.",
            "سيناريو سهل بأرقام تمرين: نشاط بدأ 01:00، تنبيه مؤكد 03:00، إقرار محلل 03:20، احتواء 04:00، عودة خدمة 09:00. المكوث ساعتان، والإقرار عشرون دقيقة، والاحتواء بعد الاكتشاف ساعة، والاسترداد الكامل ست ساعات بعد الاكتشاف. اعرضها مع جودة لا وحدها: دقة تنبيهات، نسبة إعادة فتح، واكتمال توثيق؛ مقياس زمني وحده يكافئ إغلاقًا متسرعًا.",
          ],
          en: [
            "Four times are always conflated, so define each with written start and end before measuring: (1) Dwell time from first known attacker activity to detection, the truest blindness measure. (2) MTTD, mean time to detect, from activity or event start to a confirmed alert. (3) MTTA, mean time to acknowledge, from alert to an analyst actually starting work, revealing shift congestion. (4) MTTR, mean time to respond or recover — and here is the ambiguity: write in your report whether its end is harm contained or service restored, because the two numbers differ and comparing them undefined is self-deception.",
            "Easy scenario with exercise numbers: activity began 01:00, confirmed alert 03:00, analyst acknowledgement 03:20, containment 04:00, service restored 09:00. Dwell is two hours, acknowledgement twenty minutes, containment one hour after detection, and full recovery six hours after detection. Present them with quality, never alone: alert precision, reopen rate, and documentation completeness; a time metric alone rewards hasty closure.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Exercise timeline (UTC): activity 01:00, alert 03:00,\n# ack 03:20, contained 04:00, service restored 09:00\n# dwell            = 03:00 - 01:00 = 2h00\n# MTTA             = 03:20 - 03:00 = 0h20\n# detect->contain  = 04:00 - 03:00 = 1h00\n# detect->recovery = 09:00 - 03:00 = 6h00  (MTTR end defined!)\n# Report with precision + reopen rate + documentation quality",
          explanation: {
            ar: "كل مقياس ببداية ونهاية معلنتين؛ MTTR بلا تعريف نهاية رقم لا يقارن.",
            en: "Every metric with declared start and end; MTTR without a defined end is an incomparable number.",
          },
          expectedOutput: "dwell            = 03:00 - 01:00 = 2h00",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاييس تجميلية تكافئ سلوكًا فاسدًا",
          en: "Mistake: cosmetic metrics rewarding corrupt behavior",
        },
        body: {
          ar: "عدد مغلق وقواعد مكتوبة وصفر حوادث أرقام مسرح خطرة.",
          en: "Closed count, written rules, zero incidents are dangerous theater numbers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شراء أداة لمرحلة عملية عشوائية",
          en: "Mistake: buying a tool for a random process stage",
        },
        body: {
          ar: "فوضى أسرع بثمن أعلى؛ أنضج عملية أولًا.",
          en: "Faster chaos at higher price; mature the process first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تجاهل إرهاق محللين حتى أخطاء واستقالات",
          en: "Mistake: ignoring analyst burnout until errors and resignations",
        },
        body: {
          ar: "طاقة فريق أصل أمني يقاس ويحمى تنظيميًا.",
          en: "Team energy is a security asset measured and protected organizationally.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة مقاييس متوازنة",
          en: "Exercise: balanced scorecard",
        },
        prompt: {
          ar: "صمم بطاقة مقاييس SOC من ستة مقاييس: زمنان، جودتان، تغطية، صحة. عرّف كلًا بنقطة بداية ونهاية أو بسط ومقام، وقرارًا يغيره عند انحرافه.",
          en: "Design a six-metric SOC scorecard: two time, two quality, coverage, health. Define each by start/end points or numerator/denominator, and a decision it changes on deviation.",
        },
        requirements: {
          ar: [
            "تعريفات قياس دقيقة لا أسماء عامة.",
            "قرار مرتبط بكل مقياس عند انحرافه.",
          ],
          en: [
            "Precise measurement definitions, not general names.",
            "Decision linked to each metric on deviation.",
          ],
        },
        hint: {
          ar: "مقياس بلا قرار يغيره زينة تحذف من البطاقة.",
          en: "A metric changing no decision is decoration deleted from the card.",
        },
        solution: {
          language: "bash",
          code: "cat > scorecard.txt <<'EOF'\nMTTD: harmful start -> alert (median) | invest detection if rising\nTriage: alert -> first decision (median) | staffing/context fix\nRule precision: true/alerts | tune or retire low rules\nDocumented closes % | coaching/template fix if falling\nPriority ATT&CK coverage % | next detection investment\nSource health % complete fields | pipeline repair priority\nEOF\ncat scorecard.txt",
          explanation: {
            ar: "بطاقة متوازنة بتعريفات وقرارات مرتبطة بكل مقياس.",
            en: "Balanced card with definitions and decisions per metric.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم نضج صادق",
          en: "Exercise: honest maturity assessment",
        },
        prompt: {
          ar: "فريق لديه SIEM غالٍ، لا أدلة موثقة، قواعد بلا قياس، مناوبات مرهقة، وحوادث بلا مراجعة. قيّم مرحلة نضجه وبرر، واقترح ثلاثة استثمارات عملية مرتبة قبل أي أداة جديدة.",
          en: "A team has an expensive SIEM, no documented playbooks, unmeasured rules, exhausted shifts, incidents without review. Assess maturity stage with justification and propose three ordered process investments before any new tool.",
        },
        requirements: {
          ar: [
            "مرحلة مبررة بأدلة لا بأدوات مملوكة.",
            "استثمارات عملية مرتبة بعنق زجاجة.",
          ],
          en: [
            "Stage justified by evidence, not owned tools.",
            "Process investments ordered by bottleneck.",
          ],
        },
        hint: {
          ar: "أداة غالية في عملية عشوائية فوضى أسرع لا نضج.",
          en: "Expensive tool in random process is faster chaos, not maturity.",
        },
        solution: {
          language: "bash",
          code: "cat > maturity-assessment.txt <<'EOF'\nStage 1 reactive despite expensive SIEM: no playbooks/metrics/review\n1 Document top-5 playbooks + authorities (weeks, cheap)\n2 Measure rule precision, tune noisiest rules (relieve shifts)\n3 Blameless post-incident review loop with owned improvements\nOnly then evaluate new tooling against a named bottleneck\nEOF\ncat maturity-assessment.txt",
          explanation: {
            ar: "تقييم نضج بعملية لا بفاتورة أدوات.",
            en: "Maturity assessed by process, not tool invoice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقاييس زمن بتعريفات بداية ونهاية معلنة تمنع تحسنًا وهميًا.",
      "زمن وجودة وتغطية وصحة تقرأ معًا في بطاقة متوازنة.",
      "مقياس تجميلي يفسد سلوكًا؛ صادق يربط بنتيجة عمل.",
      "نضج SOC مراحل عملية لا فواتير أدوات.",
      "إرهاق محللين خطر تشغيلي يقاس ويعالج تنظيميًا.",
    ],
    takeawaysEn: [
      "Time metrics with declared start/end definitions prevent illusory improvement.",
      "Time, quality, coverage, health read together in a balanced card.",
      "Cosmetic metrics corrupt behavior; honest ones tie to business outcomes.",
      "SOC maturity is process stages, not tool invoices.",
      "Analyst burnout is operational risk measured and treated organizationally.",
    ],
    glossary: [
      {
        term: "زمن الاكتشاف (MTTD)",
        definition: {
          ar: "متوسط من بدء نشاط ضار إلى تنبيه.",
          en: "Mean from harmful activity start to alert.",
        },
      },
      {
        term: "زمن الاحتواء (MTTR (containment))",
        definition: {
          ar: "متوسط من تأكيد حادثة إلى وقف ضررها.",
          en: "Mean from incident confirmation to harm stopped.",
        },
      },
      {
        term: "بطاقة مقاييس متوازنة (Balanced scorecard)",
        definition: {
          ar: "زمن وجودة وتغطية وصحة تقرأ معًا.",
          en: "Time, quality, coverage, health read together.",
        },
      },
      {
        term: "نضج مركز العمليات (SOC maturity)",
        definition: {
          ar: "مراحل عملية من رد فعل عشوائي لتحسين مستمر.",
          en: "Process stages from random reaction to continuous improvement.",
        },
      },
      {
        term: "إرهاق المحللين (Analyst burnout)",
        definition: {
          ar: "استنزاف مناوبات وصخب يظهر أخطاء واستقالات.",
          en: "Shift and noise exhaustion appearing as errors and resignations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# انضباط تعريف مقياس (اصطناعي)\ndefinitions = {"MTTD": "harmful start -> alert",\n               "triage": "alert -> first decision",\n               "containment": "confirmed -> harm stopped"}\nfor name, definition in definitions.items():\n    print(f"{name:12s} {definition}")',
    quiz: [
      {
        questionAr:
          "إدارة تحتفل بعدد تنبيهات مغلقة قياسي ودقة قرار متراجعة. الحكم؟",
        questionEn:
          "Management celebrates record closed alerts while decision precision falls. Verdict?",
        optionsAr: [
          "نجاح كامل بلا تحفظ",
          "أغلق أكثر بأي ثمن",
          "مقياس تجميلي يفسد سلوكًا؛ قِس زمنًا مع جودة قرار موثق",
          "احذف مقياس الدقة",
        ],
        optionsEn: [
          "Complete success without reservation",
          "Close more at any cost",
          "Cosmetic metric corrupting behavior; measure time with documented decision quality",
          "Delete precision metric",
        ],
        answer: 2,
        explanationAr: "سرعة بلا جودة إغلاق متسرع لا أمن.",
        explanationEn: "Speed without quality is hasty closing, not security.",
      },
      {
        questionAr:
          "فريق بأداة غالية ولا أدلة ولا قياس ولا مراجعة حوادث. مرحلة نضجه؟",
        questionEn:
          "Team with expensive tool, no playbooks, measurement, or incident review. Maturity stage?",
        optionsAr: [
          "نضج تحسين مستمر",
          "نضج مقاس مضبوط",
          "لا يمكن تقييمه أبدًا",
          "رد فعل عشوائي رغم فاتورة الأداة",
        ],
        optionsEn: [
          "Continuous-improvement maturity",
          "Measured tuned maturity",
          "Never assessable",
          "Random reaction despite tool invoice",
        ],
        answer: 3,
        explanationAr: "نضج عملية لا شراء أدوات.",
        explanationEn: "Process maturity, not tool purchase.",
      },
      {
        questionAr:
          "ساعات إضافية مزمنة ودوران فريق مرتفع ودقة متراجعة. قراءة أمنية؟",
        questionEn:
          "Chronic overtime, high turnover, falling precision. Security reading?",
        optionsAr: [
          "إرهاق محللين خطر تشغيلي يعالج تنظيميًا قبل أخطاء أكبر",
          "ضعف أفراد يعاقبون",
          "حالة طبيعية لا تعالج",
          "حلها تنبيهات أكثر صخبًا",
        ],
        optionsEn: [
          "Analyst burnout operational risk treated organizationally before larger errors",
          "Individual weakness to punish",
          "Normal state untreated",
          "Solution is noisier alerts",
        ],
        answer: 0,
        explanationAr: "طاقة فريق أصل أمني يقاس ويحمى.",
        explanationEn:
          "Team energy is a security asset measured and protected.",
      },
      {
        questionAr: "مقياس لم يغير أي قرار منذ سنة. مصيره في بطاقة ناضجة؟",
        questionEn:
          "A metric changed no decision in a year. Its fate in a mature scorecard?",
        optionsAr: [
          "يبقى لإبهار إدارة",
          "يحذف؛ مقياس بلا قرار زينة لوحة",
          "يضاعف عرضه بخط أكبر",
          "يخفى عن الفريق",
        ],
        optionsEn: [
          "Kept to impress management",
          "Deleted; a metric without decision is dashboard decoration",
          "Displayed twice as large",
          "Hidden from team",
        ],
        answer: 1,
        explanationAr: "كل مقياس بسؤال قرار ومالك تصرف.",
        explanationEn: "Every metric with decision question and acting owner.",
      },
    ],
  },
  {
    slug: "home-soc-lab-career-portfolio",
    titleAr:
      "مختبر SOC منزلي آمن ومسار مهني (Home SOC Lab & Career): مهارة تبنى بسجلات اصطناعية",
    titleEn: "Safe home SOC lab and career path: skill built on synthetic logs",
    summaryAr:
      "مهارة مركز العمليات تبنى بالممارسة الآمنة: مختبر منزلي معزول بسجلات اصطناعية وأدوات مفتوحة مثل Wazuh أو Security Onion، تحقيقات موثقة كمعرض أعمال، ومسار مهني من محلل مبتدئ إلى مهندس كشف. هذا الدرس دفاعي خالص بلا أي استهداف أو أدوات هجومية.",
    summaryEn:
      "SOC skill is built by safe practice: an isolated home lab with synthetic logs and open tools like Wazuh or Security Onion, documented investigations as a portfolio, and a career path from junior analyst to detection engineer. This lesson is purely defensive with no targeting or offensive tooling.",
    duration: "60 دقيقة",
    source: "https://documentation.wazuh.com/",
    prerequisitesAr: [
      "كل وحدات الكورس: كشف وفرز وتحقيق واستجابة ومقاييس.",
      "أساسيات Linux وأجهزة افتراضية وشبكات منزلية.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "All course units: detection, triage, investigation, response, metrics.",
      "Linux, virtual machines, and home networking basics.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "تصميم مختبر SOC منزلي معزول آمن بسجلات اصطناعية فقط.",
      "نشر أداة مفتوحة (Wazuh/Security Onion) وجمع سجلات أجهزة المختبر.",
      "تنفيذ تحقيق تدريبي موثق من تنبيه إلى تقرير معرض أعمال.",
      "بناء معرض أعمال دفاعي: قواعد وتقارير وخطوط زمنية منقحة.",
      "رسم مسار مهني بمهارات وشهادات ومقابلات دون وعود زائفة.",
    ],
    objectivesEn: [
      "Design a safe isolated home SOC lab with synthetic logs only.",
      "Deploy an open tool (Wazuh/Security Onion) collecting lab machine logs.",
      "Run a documented practice investigation from alert to portfolio report.",
      "Build a defensive portfolio: rules, reports, redacted timelines.",
      "Map a career path with skills, certifications, interviews without false promises.",
    ],
    explanationAr: [
      "مختبر SOC منزلي آمن قواعد صارمة: شبكة افتراضية معزولة عن أجهزة العائلة والعمل، أجهزة افتراضية تملكها، سجلات اصطناعية أو مولدة من نشاطك أنت، ولا فحص أو استهداف لأي نظام لا تملكه. الهدف ممارسة كشف وتحقيق واستجابة، لا محاكاة هجوم على آخرين. عزل المختبر يحمي بيتك ومهنتك القانونية معًا.",
      "أدوات مفتوحة مثل Wazuh (جمع سجلات وقواعد كشف) وSecurity Onion (مراقبة شبكة وسجلات) تمنح تجربة قريبة من بيئات عمل حقيقية بكلفة صفر. ابدأ صغيرًا: خادم مختبر واحد وجهازان افتراضيان، سجلات هوية ونظام، قاعدة كشف واحدة مضبوطة، وتحقيق موثق كامل. مختبر صغير يعمل خير من مخطط عملاق لا يكتمل.",
      "معرض أعمال (Portfolio) دفاعي يثبت مهارة لأصحاب عمل: تقارير تحقيقات تدريبية منقحة بلا بيانات حساسة، قواعد كشف بقياس دقة، خطوط زمنية، أدلة استجابة كتبتها، وتمرين محاكاة صممته. كل قطعة بسؤال وقرار ونتيجة، لا لقطات شاشة بلا قصة.",
    ],
    explanationEn: [
      "A safe home SOC lab has strict rules: virtual network isolated from family and work machines, virtual machines you own, synthetic logs or logs from your own activity, and no scanning or targeting any system you do not own. The goal is practicing detection, investigation, and response—not simulating attacks on others. Lab isolation protects your home and legal career together.",
      "Open tools like Wazuh (log collection and detection rules) and Security Onion (network monitoring and logs) give experience close to real work environments at zero cost. Start small: one lab server and two virtual machines, identity and system logs, one tuned detection rule, and one complete documented investigation. A small working lab beats a giant unfinished blueprint.",
      "A defensive portfolio proves skill to employers: redacted practice investigation reports without sensitive data, detection rules with precision measurement, timelines, playbooks you wrote, and a tabletop you designed. Each piece with question, decision, and result—not screenshots without a story.",
    ],
    sections: [
      {
        title: {
          ar: "مختبر معزول آمن بتصميم",
          en: "Safe isolated lab by design",
        },
        paragraphs: {
          ar: [
            "شبكة افتراضية خاصة بالمختبر بلا جسر لأجهزة حقيقية، لقطات قبل تجارب، حسابات مختبر منفصلة بلا أسرار حقيقية، وتحديثات منتظمة. وثّق مخطط مختبرك وقواعده؛ انضباط السلامة نفسه قطعة معرض أعمال تثبت نضجًا مهنيًا.",
            "ولّد نشاطًا تدريبيًا مشروعًا على أجهزتك: دخول فاشل متكرر لحساب مختبرك، إنشاء مهمة مجدولة، تصدير ملفات اصطناعية كبيرة، ثم اكشف وحقق واحتوِ كأنها حادثة. سيناريوهات دفاعية كاملة بلا أي أداة هجومية.",
          ],
          en: [
            "A lab-only virtual network with no bridge to real machines, snapshots before experiments, separate lab accounts with no real secrets, and regular updates. Document your lab diagram and rules; safety discipline itself is a portfolio piece proving professional maturity.",
            "Generate legitimate practice activity on your machines: repeated failed login to your lab account, creating a scheduled task, exporting large synthetic files, then detect, investigate, and contain as an incident. Complete defensive scenarios with no offensive tooling.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > lab-rules.txt <<'EOF'\nIsolated virtual network, no bridge to home/work machines\nOnly machines and accounts I own; synthetic logs and data\nNo scanning/targeting anything outside the lab, ever\nSnapshots before experiments; no real secrets in lab\nDocument every investigation like a real incident\nEOF\ncat lab-rules.txt",
          explanation: {
            ar: "قواعد مختبر آمن معزول بسجلات اصطناعية فقط.",
            en: "Safe isolated lab rules with synthetic logs only.",
          },
          expectedOutput:
            "Isolated virtual network, no bridge to home/work machines",
        },
        table: {
          title: {
            ar: "قرار: مكون مختبر وهدفه التعليمي",
            en: "Decision: lab component and learning goal",
          },
          headers: {
            ar: ["المكون", "يعلمك", "بداية صغيرة"],
            en: ["Component", "Teaches you", "Small start"],
          },
          rows: [
            {
              cellsAr: [
                "Wazuh أو Security Onion",
                "جمع سجلات وقواعد وتنبيهات",
                "خادم واحد وجهازان افتراضيان",
              ],
              cellsEn: [
                "Wazuh or Security Onion",
                "Log collection, rules, alerts",
                "One server, two virtual machines",
              ],
            },
            {
              cellsAr: [
                "سجلات هوية ونظام اصطناعية",
                "بحث وربط وخط زمني",
                "دخول فاشل ومهام مجدولة تدريبية",
              ],
              cellsEn: [
                "Synthetic identity/system logs",
                "Search, correlation, timeline",
                "Practice failed logins, scheduled tasks",
              ],
            },
            {
              cellsAr: [
                "قاعدة كشف بقياس دقة",
                "هندسة كشف وضبط",
                "قاعدة واحدة أسبوع صامت ثم ضبط",
              ],
              cellsEn: [
                "Detection rule with precision measure",
                "Detection engineering and tuning",
                "One rule, silent week, then tune",
              ],
            },
            {
              cellsAr: [
                "تقرير تحقيق موثق",
                "تواصل ونطاق وقرارات",
                "قالب حقائق ومجهولات وخط زمني",
              ],
              cellsEn: [
                "Documented investigation report",
                "Communication, scope, decisions",
                "Facts/unknowns/timeline template",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مختبرك أجهزتك وبياناتك الاصطناعية فقط",
            en: "Warning: your lab is your machines and synthetic data only",
          },
          body: {
            ar: "أي نشاط خارج مختبرك المعزول بلا إذن صريح ممنوع ويدمر مسارك المهني.",
            en: "Any activity outside your isolated lab without explicit permission is forbidden and destroys your career path.",
          },
        },
      },
      {
        title: {
          ar: "تحقيق تدريبي كامل كمعرض أعمال",
          en: "Complete practice investigation as portfolio",
        },
        paragraphs: {
          ar: [
            "نفذ سيناريو أسبوعي: إشارة، فرضيات، بحث محاور، خط زمني، احتواء، تقرير بحقائق ومجهولات ودروس. انقح أي بيانات حساسة وانشر نسخة معرض بلا أسرار. انتظام أسبوعي صغير يبني مهارة ومعرضًا معًا خلال أشهر.",
            "راجع تحقيقاتك القديمة بعين ناقدة وحدّثها؛ إظهار نمو حكمك عبر الزمن أقوى عند صاحب عمل من ادعاء كمال منذ البداية.",
          ],
          en: [
            "Run a weekly scenario: signal, hypotheses, pivot search, timeline, containment, report with facts, unknowns, lessons. Redact sensitive data and publish a portfolio version without secrets. Small weekly regularity builds skill and portfolio together over months.",
            "Review old investigations critically and update them; showing judgment growth over time is stronger to an employer than claiming perfection from the start.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > investigation-template.txt <<'EOF'\nSignal / hypotheses / searches (saved queries)\nTimeline UTC with sources and declared gaps\nScope: accounts, machines, data, window\nDecisions: containment, trade-offs, authorities\nFacts vs inferences vs unknowns\nLessons: new rule / playbook update / metric\nEOF\ncat investigation-template.txt",
          explanation: {
            ar: "قالب تحقيق تدريبي يصلح معرض أعمال منقحًا.",
            en: "Practice investigation template fit for a redacted portfolio.",
          },
          expectedOutput: "Signal / hypotheses / searches (saved queries)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قطعة معرض بقصة قرار خير من عشر لقطات شاشة",
            en: "Tip: one portfolio piece with a decision story beats ten screenshots",
          },
          body: {
            ar: "سؤال وقرار ودليل ونتيجة في كل قطعة تنشرها.",
            en: "Question, decision, evidence, result in every piece you publish.",
          },
        },
      },
      {
        title: {
          ar: "مسار مهني بمهارات متراكمة",
          en: "Career path with accumulating skills",
        },
        paragraphs: {
          ar: [
            "مسار واقعي: محلل مستوى أول بفرز وتوثيق منضبط، مستوى ثانٍ بتحقيق ونطاق، ثم تخصص هندسة كشف أو صيد أو استجابة أو أدلة. شهادات تأسيسية قد تساعد فرز سير ذاتية لكن معرض تحقيقات وقواعد مضبوطة يثبت عملًا فعليًا في مقابلة. مهارات تواصل وكتابة تقارير تفرق مرشحين متساوين تقنيًا.",
            "استعد مقابلات بقصص قرار: تنبيه صعب فرزته، قاعدة ضبطتها بدقة مقاسة، تحقيق بخط زمني وفجوات معلنة. صدق حدود معرفتك وخطة تعلمك أثمن من ادعاء خبرة شاملة ينهار بسؤالين.",
          ],
          en: [
            "A realistic path: Tier 1 analyst with disciplined triage/documentation, Tier 2 with investigation/scope, then specialization in detection engineering, hunting, response, or forensics. Foundational certifications may help resume screening, but a portfolio of investigations and tuned rules proves actual work in interviews. Communication and report-writing skills separate technically equal candidates.",
            "Prepare interviews with decision stories: a hard alert you triaged, a rule you tuned with measured precision, an investigation with timeline and declared gaps. Honest knowledge limits and a learning plan beat claimed total expertise collapsing under two questions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطة تراكم مهارة مهنية (أرباع اصطناعية)\nplan = [("Q1", "lab + triage drills + 4 reports"),\n        ("Q2", "detection rules with precision + playbook"),\n        ("Q3", "hunting hypotheses + tabletop design"),\n        ("Q4", "portfolio polish + interview stories")]\nfor quarter, focus in plan:\n    print(quarter, focus)',
          explanation: {
            ar: "خطة تراكم مهارة ومعرض أعمال عبر أربعة أرباع.",
            en: "Skill and portfolio accumulation plan across four quarters.",
          },
          expectedOutput: "Q1 lab + triage drills + 4 reports\nQ2 detection rules with precision + playbook\nQ3 hunting hypotheses + tabletop design\nQ4 portfolio polish + interview stories",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا شهادة ولا مختبر يعدان بوظيفة بذاتهما",
            en: "Note: no certificate or lab alone promises a job",
          },
          body: {
            ar: "مهارة موثقة وتواصل واضح وصدق حدود أقوى تركيبة مهنية.",
            en: "Documented skill, clear communication, honest limits are the strongest professional combination.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مختبر متصل بأجهزة حقيقية وأسرار فعلية",
          en: "Mistake: lab connected to real machines and actual secrets",
        },
        body: {
          ar: "عزل شبكي وحسابات منفصلة وبيانات اصطناعية دائمًا.",
          en: "Network isolation, separate accounts, synthetic data always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرض لقطات شاشة بلا قصة قرار",
          en: "Mistake: portfolio of screenshots without decision story",
        },
        body: {
          ar: "سؤال وقرار ودليل ونتيجة في كل قطعة.",
          en: "Question, decision, evidence, result in every piece.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أي ممارسة خارج مختبرك بلا إذن صريح",
          en: "Mistake: any practice outside your lab without explicit permission",
        },
        body: {
          ar: "مسار مهني دفاعي يبنى بانضباط قانوني كامل.",
          en: "A defensive career is built with complete legal discipline.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط مختبر منزلي آمن",
          en: "Exercise: safe home lab blueprint",
        },
        prompt: {
          ar: "ارسم مخطط مختبر: شبكة معزولة، خادم أداة مفتوحة، جهازان افتراضيان، مصادر سجلات، قواعد سلامة، وأول سيناريو تدريبي دفاعي كامل بخطوات كشف وتحقيق واحتواء.",
          en: "Draw a lab blueprint: isolated network, open-tool server, two virtual machines, log sources, safety rules, and a first complete defensive practice scenario with detection, investigation, containment steps.",
        },
        requirements: {
          ar: [
            "عزل وسلامة صريحان في المخطط.",
            "سيناريو دفاعي بسجلات اصطناعية فقط.",
          ],
          en: [
            "Explicit isolation and safety in blueprint.",
            "Defensive scenario with synthetic logs only.",
          ],
        },
        hint: {
          ar: "ابدأ صغيرًا يعمل: أداة واحدة وقاعدة واحدة وتحقيق واحد موثق.",
          en: "Start small and working: one tool, one rule, one documented investigation.",
        },
        solution: {
          language: "bash",
          code: "cat > lab-blueprint.txt <<'EOF'\nIsolated vnet: Wazuh server + 2 lab VMs, no bridge out\nLogs: identity + system from lab VMs only\nSafety: own machines, synthetic data, snapshots, no real secrets\nScenario: repeated failed lab logins -> alert -> timeline\n-> scope search -> session revoke -> report with lessons\nEOF\ncat lab-blueprint.txt",
          explanation: {
            ar: "مخطط مختبر صغير آمن يعمل من أول أسبوع.",
            en: "Small safe lab blueprint working from week one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قطعة معرض أعمال تحقيق",
          en: "Exercise: portfolio investigation piece",
        },
        prompt: {
          ar: "اكتب مخطط قطعة معرض عن تحقيق تدريبي: عنوان، سؤال، فرضيات، أدلة وخط زمني، قرار احتواء بمقايضة، نتيجة ودروس، وما نقحته حماية لبيانات.",
          en: "Write a portfolio piece outline on a practice investigation: title, question, hypotheses, evidence and timeline, containment decision with trade-off, result and lessons, and what you redacted to protect data.",
        },
        requirements: {
          ar: ["قصة قرار كاملة لا وصف أدوات فقط.", "تنقيح بيانات حساسة صريح."],
          en: [
            "Complete decision story, not only tool description.",
            "Explicit sensitive-data redaction.",
          ],
        },
        hint: {
          ar: "صاحب عمل يقرأ حكمك المهني لا قائمة أدواتك.",
          en: "An employer reads your professional judgment, not your tool list.",
        },
        solution: {
          language: "bash",
          code: "cat > portfolio-piece.txt <<'EOF'\nTitle: Night login investigation in my isolated SOC lab\nQuestion: stolen session or my own forgotten test?\nHypotheses + saved searches + UTC timeline with gaps\nDecision: revoke sessions first (trade-off documented)\nResult: practice account secured; new tuned rule, precision 40%\nRedacted: all addresses/names replaced, synthetic data only\nEOF\ncat portfolio-piece.txt",
          explanation: {
            ar: "قطعة معرض بقرار ودليل ونتيجة وتنقيح معلن.",
            en: "Portfolio piece with decision, evidence, result, declared redaction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مختبر معزول بأجهزتك وسجلات اصطناعية فقط دائمًا.",
      "أدوات مفتوحة صغيرة تعمل خير من مخطط عملاق لا يكتمل.",
      "تحقيق أسبوعي موثق يبني مهارة ومعرضًا معًا.",
      "معرض بقصص قرار منقحة يثبت عملًا فعليًا في مقابلة.",
      "مسار مهني بمهارات متراكمة وتواصل وصدق حدود.",
    ],
    takeawaysEn: [
      "Isolated lab with your machines and synthetic logs only, always.",
      "Small working open tools beat a giant unfinished blueprint.",
      "Weekly documented investigation builds skill and portfolio together.",
      "Redacted decision-story portfolio proves actual work in interviews.",
      "Career path by accumulating skills, communication, honest limits.",
    ],
    glossary: [
      {
        term: "المختبر المنزلي (Home lab)",
        definition: {
          ar: "بيئة أجهزة افتراضية معزولة تملكها للممارسة الآمنة.",
          en: "Isolated virtual-machine environment you own for safe practice.",
        },
      },
      {
        term: "السجلات الاصطناعية (Synthetic logs)",
        definition: {
          ar: "بيانات مولدة للتدريب بلا أشخاص أو أنظمة حقيقية.",
          en: "Generated training data with no real people or systems.",
        },
      },
      {
        term: "معرض الأعمال (Portfolio)",
        definition: {
          ar: "تقارير وقواعد منقحة تثبت مهارة مهنية فعلية.",
          en: "Redacted reports and rules proving actual professional skill.",
        },
      },
      {
        term: "التنقيح (Redaction)",
        definition: {
          ar: "إزالة بيانات حساسة قبل نشر عمل تدريبي.",
          en: "Removing sensitive data before publishing practice work.",
        },
      },
      {
        term: "الشبكة المعزولة (Isolated network)",
        definition: {
          ar: "شبكة مختبر بلا جسر لأجهزة حقيقية أو خارجية.",
          en: "Lab network with no bridge to real or external machines.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# إيقاع تدريب أسبوعي (خطة اصطناعية)\nweeks = ["triage drill", "detection rule", "investigation report",\n         "playbook update"]\nfor i, focus in enumerate(weeks, 1):\n    print(f"week {i}: {focus}")',
    quiz: [
      {
        questionAr:
          "مختبر منزلي آمن يتصل بأجهزة عائلة وأسرار عمل حقيقية لتجربة واقعية. الحكم؟",
        questionEn:
          "A home lab connected to family machines and real work secrets for realism. Verdict?",
        optionsAr: [
          "ممتاز للواقعية القصوى",
          "مقبول إن كان بحسن نية",
          "مطلوب لمعرض أعمال قوي",
          "ممنوع؛ عزل كامل وأجهزتك وبيانات اصطناعية فقط",
        ],
        optionsEn: [
          "Excellent for maximum realism",
          "Acceptable with good intentions",
          "Required for a strong portfolio",
          "Forbidden; full isolation, your machines, synthetic data only",
        ],
        answer: 3,
        explanationAr: "سلامة وقانونية المختبر قبل واقعيته.",
        explanationEn: "Lab safety and legality before realism.",
      },
      {
        questionAr: "أفضل بداية مختبر SOC منزلي؟",
        questionEn: "Best home SOC lab start?",
        optionsAr: [
          "خادم أداة مفتوحة وجهازان افتراضيان وقاعدة واحدة وتحقيق موثق",
          "مخطط عشرين أداة قبل أي تشغيل",
          "شراء أغلى منصة تجارية فورًا",
          "انتظار وظيفة أولى قبل أي ممارسة",
        ],
        optionsEn: [
          "Open-tool server, two VMs, one rule, one documented investigation",
          "Twenty-tool blueprint before any running",
          "Buy priciest commercial platform immediately",
          "Wait for first job before any practice",
        ],
        answer: 0,
        explanationAr: "صغير يعمل خير من عملاق لا يكتمل.",
        explanationEn: "Small working beats giant unfinished.",
      },
      {
        questionAr: "قطعة معرض أعمال تثبت مهارة محقق أكثر؟",
        questionEn: "Portfolio piece proving investigator skill most?",
        optionsAr: [
          "لقطات شاشة أدوات بلا شرح",
          "تحقيق منقح بفرضيات وخط زمني وقرار مقايضة ودروس",
          "قائمة شهادات فقط",
          "ادعاء خبرة شاملة بلا أمثلة",
        ],
        optionsEn: [
          "Tool screenshots without explanation",
          "Redacted investigation with hypotheses, timeline, trade-off decision, lessons",
          "Certificate list only",
          "Claimed total expertise without examples",
        ],
        answer: 1,
        explanationAr: "قصة قرار موثقة تثبت حكمًا مهنيًا.",
        explanationEn:
          "Documented decision story proves professional judgment.",
      },
      {
        questionAr: "سؤال مقابلة عن حدود معرفتك في تحقيق صعب. إجابة ناضجة؟",
        questionEn:
          "Interview question on your knowledge limits in a hard investigation. Mature answer?",
        optionsAr: [
          "ادعاء معرفة كل شيء دائمًا",
          "رفض الإجابة نهائيًا",
          "صدق حدود وخطة بحث واستدعاء مختص عند عتبة معلنة",
          "لوم أدوات وفريق سابق",
        ],
        optionsEn: [
          "Claim knowing everything always",
          "Refuse to answer entirely",
          "Honest limits, search plan, specialist call at declared threshold",
          "Blame tools and previous team",
        ],
        answer: 2,
        explanationAr: "صدق حدود وخطة تعلم أثمن من ادعاء شامل.",
        explanationEn: "Honest limits and learning plan beat total claims.",
      },
    ],
  },
  {
    slug: "capstone-full-incident-simulation",
    titleAr:
      "المشروع الختامي: محاكاة حادثة كاملة (Capstone Incident Simulation) بروبرك 100 نقطة",
    titleEn: "Capstone: full incident simulation with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في محاكاة حادثة واحدة متصاعدة: تنبيه هوية، حملة تصيد، جهاز مصاب، تسريب محتمل، تواصل والتزامات، ثم تعلم وتحسين. تسليمك تقرير تحقيق كامل وأدلة وقواعد وتواصل، يقيم بروبرك (Rubric) صريح من 100 نقطة بمعايير قبول معلنة.",
    summaryEn:
      "A capstone gathering the whole course into one escalating incident simulation: identity alert, phishing campaign, infected machine, possible exfiltration, communication and obligations, then learning and improvement. Your deliverable is a complete investigation report with evidence, rules, and communication, assessed by an explicit 100-point rubric with declared acceptance criteria.",
    duration: "180 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "كل دروس الكورس: كشف وفرز وتحقيق واحتواء وتواصل ومقاييس.",
      "مختبر آمن أو سجلات اصطناعية مقدمة في نص المشروع فقط.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "All course lessons: detection, triage, investigation, containment, communication, metrics.",
      "Safe lab or synthetic logs provided in project text only.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "قيادة محاكاة حادثة متصاعدة من تنبيه إلى تعلم بمراحل NIST.",
      "إنتاج خط زمني ونطاق موثقين بحقائق ومجهولات معلنة.",
      "اتخاذ قرارات احتواء واستئصال وتعافٍ بمقايضات وصلاحيات.",
      "كتابة تواصل جمهور وإخطارات مقترحة بصدق ومواعيد.",
      "تقديم تحسينات كشف وأدلة ومقاييس بمالك وموعد بعد الحادثة.",
    ],
    objectivesEn: [
      "Lead an escalating incident simulation from alert to learning through NIST phases.",
      "Produce documented timeline and scope with facts and declared unknowns.",
      "Make containment, eradication, recovery decisions with trade-offs and authorities.",
      "Write audience communication and proposed notifications honestly with deadlines.",
      "Present detection, playbook, and metric improvements owned and dated post-incident.",
    ],
    explanationAr: [
      "سيناريو المشروع: فجر الاثنين يصل تنبيه دخول مستحيل السفر لحساب محاسب، وبعده بلاغ تصيد، ثم تنبيه EDR على جهازه، ثم رفع بيانات ضخم لوجهة جديدة، وسؤال عميل وموعد إخطار يقترب. كل حقنة تصل بزمنها أثناء عملك؛ قراراتك المبكرة تؤثر في ما تكشفه الحقنات اللاحقة. عاملها كحادثة حقيقية بسجل قرارات وصلاحيات معلنة وبلا أي نشاط خارج سجلات اصطناعية مقدمة.",
      "تسليمات المشروع خمس: تقرير تحقيق بخط زمني ونطاق وحقائق ومجهولات، سجل قرارات احتواء واستئصال وتعافٍ بمقايضات، خطة تواصل وإخطارات مقترحة بجمهور ومواعيد، قاعدة كشف جديدة مضبوطة بقياس دقة متوقع، ومراجعة ما بعد حادثة بتحسينات مالكة. كل تسليم بمعايير روبرك معلنة أدناه مجموعها 100 نقطة.",
      "معيار قبول المشروع 60 نقطة فأكثر مع عدم صفر في أي محور؛ محور صفر يعني فجوة مصيرية كاحتواء منسي أو تواصل كاذب لا يعوضها تفوق آخر. راجع روبرك قبل البدء ووزع جهدك بوزن نقاطه، وراجع تسليمك بأسئلته قبل تسليم نهائي.",
    ],
    explanationEn: [
      "Project scenario: Monday dawn brings an impossible-travel login alert for an accountant account, then a phishing report, then an EDR alert on their machine, then a huge data upload to a new destination, a customer question, and an approaching notification deadline. Each inject arrives in its time during your work; early decisions affect what later injects reveal. Treat it as a real incident with decision log and declared authorities, with no activity outside provided synthetic logs.",
      "Project deliverables are five: investigation report with timeline, scope, facts and unknowns; containment/eradication/recovery decision log with trade-offs; communication and proposed-notification plan by audience and deadlines; a new tuned detection rule with expected precision measurement; and post-incident review with owned improvements. Each deliverable follows the declared rubric below totaling 100 points.",
      "Project acceptance is 60 points or more with no zero in any axis; a zero axis means a fateful gap like forgotten containment or false communication no other excellence compensates. Review the rubric before starting, distribute effort by its weights, and check your deliverable against its questions before final submission.",
    ],
    sections: [
      {
        title: {
          ar: "روبرك التقييم: 100 نقطة بمعايير قبول",
          en: "Assessment rubric: 100 points with acceptance criteria",
        },
        paragraphs: {
          ar: [
            "الروبرك أدناه عقد تقييم صريح: خمسة محاور بأوزان تعكس خطر كل فجوة. تحقيق ونطاق 25، احتواء واستئصال وتعافٍ 25، تواصل والتزامات 20، كشف وتحسين 15، توثيق ومهنية 15. قبول بستين فأكثر ولا صفر في محور؛ تميز بتسعين فأكثر مع قرارات مقايضة ناضجة ومجهولات معلنة بلا تجميل.",
            "قيّم نفسك بالروبرك قبل التسليم واكتب تقييمًا ذاتيًا قصيرًا؛ صدق تقييم ذاتي جزء من محور التوثيق والمهنية نفسه.",
          ],
          en: [
            "The rubric below is an explicit assessment contract: five axes weighted by each gap's danger. Investigation and scope 25, containment/eradication/recovery 25, communication and obligations 20, detection and improvement 15, documentation and professionalism 15. Acceptance at sixty or more with no zero axis; distinction at ninety or more with mature trade-off decisions and declared unknowns without beautification.",
            "Assess yourself by the rubric before submission and write a short self-assessment; honest self-assessment is part of the documentation and professionalism axis itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص مجموع سلّم مشروع ختامي (100 نقطة)\nrubric = {"investigation_scope": 25, "containment_recovery": 25,\n          "communication_legal": 20, "detection_improvement": 15,\n          "documentation_professionalism": 15}\nprint("total", sum(rubric.values()), "pass >= 60, no zero axis")',
          explanation: {
            ar: "روبرك خمسة محاور مجموعها 100 وقبول بستين بلا صفر محور.",
            en: "Five-axis rubric totaling 100, acceptance at sixty with no zero axis.",
          },
          expectedOutput: "total 100 pass >= 60, no zero axis",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي (Capstone Rubric) — 100 نقطة",
            en: "Capstone rubric — 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "معيار قبول المحور"],
            en: ["Axis", "Points", "Axis acceptance criterion"],
          },
          rows: [
            {
              cellsAr: [
                "تحقيق ونطاق وخط زمني",
                "25",
                "فرضيات وبحث محاور ونطاق مستقر وفجوات معلنة",
              ],
              cellsEn: [
                "Investigation, scope, timeline",
                "25",
                "Hypotheses, pivot search, stable scope, declared gaps",
              ],
            },
            {
              cellsAr: [
                "احتواء واستئصال وتعافٍ",
                "25",
                "قرارات مرتبة بمقايضات وصلاحيات ومعايير عودة",
              ],
              cellsEn: [
                "Containment, eradication, recovery",
                "25",
                "Ordered decisions with trade-offs, authorities, return criteria",
              ],
            },
            {
              cellsAr: [
                "تواصل والتزامات إخطار",
                "20",
                "جمهور ورسائل صادقة ومواعيد بلا تطمين مطلق",
              ],
              cellsEn: [
                "Communication and notification duties",
                "20",
                "Audiences, honest messages, deadlines, no absolute reassurance",
              ],
            },
            {
              cellsAr: [
                "كشف وتحسين مستمر",
                "15",
                "قاعدة مضبوطة بقياس وتحسينات مالكة ومواعيد",
              ],
              cellsEn: [
                "Detection and continuous improvement",
                "15",
                "Tuned rule with measurement, owned dated improvements",
              ],
            },
            {
              cellsAr: [
                "توثيق ومهنية وسلامة",
                "15",
                "سجل قرارات وسلسلة أدلة وتقييم ذاتي صادق",
              ],
              cellsEn: [
                "Documentation, professionalism, safety",
                "15",
                "Decision log, evidence chain, honest self-assessment",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صفر في أي محور رسوب مهما علا المجموع",
            en: "Note: zero in any axis fails however high the total",
          },
          body: {
            ar: "فجوة مصيرية كاحتواء منسي لا يعوضها تفوق توثيق أو تواصل.",
            en: "A fateful gap like forgotten containment is not compensated by documentation or communication excellence.",
          },
        },
      },
      {
        title: {
          ar: "حقنات السيناريو وإيقاع العمل",
          en: "Scenario injects and work cadence",
        },
        paragraphs: {
          ar: [
            "اعمل بإيقاع حادثة: تحديث حالة كل حقنة، سجل قرارات لحظي، وخط زمني ينمو مع كل دليل. لا تنتظر اكتمال الصورة لاحتواء ضرر جارٍ، ولا تعلن نطاقًا نهائيًا قبل محاور كاملة. توازن سرعة وحذر هو مهارة المشروع المركزية.",
            "وثّق ما لم تعرفه عند كل قرار؛ حقنة لاحقة قد تغير صورة مبكرة، وسجل صادق يحمي قرارات اتخذت بمعلومات لحظتها.",
          ],
          en: [
            "Work at incident cadence: status update per inject, live decision log, timeline growing with each evidence. Do not wait for a complete picture to contain ongoing harm, and do not declare final scope before full pivots. Speed-caution balance is the project's central skill.",
            "Document what you did not know at each decision; a later inject may change an early picture, and an honest log protects decisions made with moment information.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > injects.txt <<'EOF'\nT+0   impossible-travel login, accountant account\nT+30  phishing report; campaign search needed\nT+60  EDR alert on accountant machine, outbound connections\nT+90  huge upload to new destination begins\nT+120 customer question + notification deadline approaching\nT+180 scope stabilizes; recovery and learning phase\nEOF\ncat injects.txt",
          explanation: {
            ar: "حقنات متصاعدة بإيقاع حادثة حقيقية من تنبيه إلى تعلم.",
            en: "Escalating injects at real incident cadence from alert to learning.",
          },
          expectedOutput: "T+0   impossible-travel login, accountant account",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدّث خطك الزمني وسجل قراراتك مع كل حقنة",
            en: "Tip: update timeline and decision log with each inject",
          },
          body: {
            ar: "ذاكرة نهاية مشروع تعيد كتابة بدايته؛ توثيق لحظي يحمي صدقك.",
            en: "End-of-project memory rewrites its beginning; live documentation protects your honesty.",
          },
        },
      },
      {
        title: {
          ar: "تسليم ومراجعة ذاتية بالروبرك",
          en: "Submission and rubric self-review",
        },
        paragraphs: {
          ar: [
            "قبل تسليم نهائي، مر على كل محور روبرك بسؤال قبول: هل نطاقي مستقر بمحاور وفجوات معلنة؟ هل احتوائي مرتب بمقايضات وصلاحيات؟ هل تواصلي صادق بمواعيد؟ هل قاعدتي مضبوطة بقياس؟ هل سجل قراراتي كامل؟ بند لا يصلح قبل تسليم أو يقبل خطرًا معلنًا بتقييم ذاتي.",
            "قدم تقييمًا ذاتيًا بنقاط مقترحة لكل محور وتعليل قصير؛ فجوة كبيرة بين تقييمك وتقييم مقيم درس مهني بحد ذاته يناقش بلا دفاعية.",
          ],
          en: [
            "Before final submission, pass each rubric axis with its acceptance question: is scope stable with pivots and declared gaps, containment ordered with trade-offs and authorities, communication honest with deadlines, rule tuned with measurement, decision log complete? A failing item is fixed before submission or declared as accepted risk in self-assessment.",
            "Present self-assessment with proposed points per axis and short justification; a large gap between your assessment and an evaluator's is itself a professional lesson discussed without defensiveness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم ذاتي مقابل سلّم (مثال اصطناعي)\nself_scores = {"investigation_scope": 21, "containment_recovery": 22,\n               "communication_legal": 17, "detection_improvement": 12,\n               "documentation_professionalism": 13}\ntotal = sum(self_scores.values())\nprint("self total", total, "pass" if total >= 60 and min(self_scores.values()) > 0 else "revise")',
          explanation: {
            ar: "تقييم ذاتي بالروبرك قبل تسليم نهائي يكشف فجوات قابلة للإصلاح.",
            en: "Rubric self-assessment before final submission reveals fixable gaps.",
          },
          expectedOutput: "self total 85 pass",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مشروع بسجلات اصطناعية مقدمة فقط",
            en: "Warning: project on provided synthetic logs only",
          },
          body: {
            ar: "لا نشاط خارج نص المشروع ومختبرك المعزول أبدًا أثناء التنفيذ أو بعده.",
            en: "No activity outside project text and your isolated lab ever, during or after execution.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتظار صورة كاملة قبل احتواء ضرر جارٍ",
          en: "Mistake: waiting for complete picture before containing ongoing harm",
        },
        body: {
          ar: "رفع بيانات جارٍ يحتاج احتواء أضيق فورًا ثم تحقيقًا كاملًا.",
          en: "Ongoing data upload needs narrowest immediate containment, then full investigation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان نطاق نهائي وتطمين مطلق مبكرًا",
          en: "Mistake: declaring final scope and absolute reassurance early",
        },
        body: {
          ar: "حقنات لاحقة تعاقب ثقة مبكرة بلا محاور كاملة.",
          en: "Later injects punish early confidence without full pivots.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: محور روبرك مهمل صفر يعوض بتفوق آخر",
          en: "Mistake: neglected zero rubric axis compensated by other excellence",
        },
        body: {
          ar: "احتواء منسي أو تواصل كاذب فجوة مصيرية لا تعوض.",
          en: "Forgotten containment or false communication is an uncompensable fateful gap.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع 1: تقرير تحقيق ونطاق",
          en: "Capstone exercise 1: investigation and scope report",
        },
        prompt: {
          ar: "من حقنات السيناريو اكتب تقرير تحقيق: فرضيات، بحث محاور، خط زمني UTC بمصادر وفجوات، نطاق مستقر حسابات وأجهزة وبيانات وفترة، وحقائق منفصلة عن استنتاجات ومجهولات.",
          en: "From scenario injects write an investigation report: hypotheses, pivot search, UTC timeline with sources and gaps, stable scope of accounts/machines/data/window, and facts separated from inferences and unknowns.",
        },
        requirements: {
          ar: [
            "خط زمني بمصدر وفجوة معلنة لكل مرحلة.",
            "نطاق مستقر بشرط إيقاف محاور معلن.",
          ],
          en: [
            "Timeline with source and declared gap per stage.",
            "Stable scope with declared pivot stop condition.",
          ],
        },
        hint: {
          ar: "ابدأ ببذرة حساب المحاسب ووسع بمحاور حتى لا بذور جديدة.",
          en: "Start with accountant-account seed and widen by pivots until no new seeds.",
        },
        solution: {
          language: "bash",
          code: "cat > report-outline.txt <<'EOF'\nHypotheses: phishing entry / stolen credentials / session theft\nPivots: account->machines, machine->accounts, dest->all talkers\nTimeline UTC: mail, login, EDR, upload, containment (sourced)\nScope: 2 accounts, 2 machines, export window, gaps declared\nFacts | Inferences | Unknowns in separate sections\nEOF\ncat report-outline.txt",
          explanation: {
            ar: "مخطط تقرير تحقيق يغطي محور روبرك الأول كاملًا.",
            en: "Investigation report outline covering the first rubric axis fully.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع 2: قرارات وتواصل وتحسين",
          en: "Capstone exercise 2: decisions, communication, improvement",
        },
        prompt: {
          ar: "اكتب سجل قرارات احتواء واستئصال وتعافٍ بمقايضات وصلاحيات، وخطة تواصل جمهور وإخطارات بمواعيد، وقاعدة كشف جديدة بقياس دقة، وثلاثة تحسينات مالكة بعد حادثة.",
          en: "Write containment/eradication/recovery decision log with trade-offs and authorities, audience communication and notification plan with deadlines, a new detection rule with precision measurement, and three owned post-incident improvements.",
        },
        requirements: {
          ar: [
            "قرار لكل مرحلة بمقايضة وصلاحية وشرط مراجعة.",
            "تواصل صادق بلا تطمين مطلق ومواعيد معلنة.",
          ],
          en: [
            "Decision per phase with trade-off, authority, review condition.",
            "Honest communication without absolute reassurance, declared deadlines.",
          ],
        },
        hint: {
          ar: "وزع جهدك بوزن روبرك: احتواء وتواصل معًا 45 نقطة.",
          en: "Distribute effort by rubric weight: containment plus communication are 45 points.",
        },
        solution: {
          language: "bash",
          code: "cat > decisions-outline.txt <<'EOF'\nContain: kill sessions, isolate machine, block dest (trade-offs)\nEradicate: remove persistence, reset accounts, clean rebuild\nRecover: monitored return, reopen condition declared\nComms: tech/mgmt/customers/regulator, facts+unknowns+deadlines\nRule: impossible travel + new device, silent-week precision plan\nImprovements: 3 owned + dated (rule, playbook, backup test)\nEOF\ncat decisions-outline.txt",
          explanation: {
            ar: "مخطط قرارات وتواصل وتحسين يغطي بقية محاور الروبرك.",
            en: "Decisions, communication, improvement outline covering remaining rubric axes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي محاكاة متصاعدة من تنبيه هوية إلى تعلم منظم.",
      "روبرك 100: تحقيق 25 واحتواء 25 وتواصل 20 وكشف 15 وتوثيق 15.",
      "قبول بستين فأكثر ولا صفر في أي محور مصيري.",
      "سرعة احتواء ضرر جارٍ وحذر إعلان نطاق وتطمين معًا.",
      "تقييم ذاتي صادق بالروبرك قبل تسليم نهائي.",
    ],
    takeawaysEn: [
      "Capstone is an escalating simulation from identity alert to organized learning.",
      "Rubric 100: investigation 25, containment 25, communication 20, detection 15, documentation 15.",
      "Acceptance at sixty or more with no zero in any fateful axis.",
      "Contain ongoing harm fast and declare scope/reassurance cautiously, together.",
      "Honest rubric self-assessment before final submission.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "محاكاة جامعة تثبت مهارات الكورس في حادثة واحدة متصاعدة.",
          en: "Integrating simulation proving course skills in one escalating incident.",
        },
      },
      {
        term: "الروبرك (Rubric)",
        definition: {
          ar: "معايير تقييم بأوزان نقاط وقبول معلن لكل محور.",
          en: "Assessment criteria with point weights and declared acceptance per axis.",
        },
      },
      {
        term: "الحقنة (Inject)",
        definition: {
          ar: "حدث سيناريو متصاعد يجبر قرارًا أثناء محاكاة.",
          en: "Escalating scenario event forcing a decision during simulation.",
        },
      },
      {
        term: "التقييم الذاتي (Self-assessment)",
        definition: {
          ar: "تقدير المتعلم أداءه بالروبرك قبل تقييم خارجي.",
          en: "Learner estimating performance by rubric before external assessment.",
        },
      },
      {
        term: "معيار القبول (Acceptance criterion)",
        definition: {
          ar: "حد معلن يعد عنده محور أو مشروع ناجحًا.",
          en: "Declared threshold at which an axis or project passes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قائمة تسليمات مشروع ختامي (5 تسليمات)\ndeliverables = ["investigation report", "decision log",\n                "communication plan", "tuned detection rule",\n                "post-incident review"]\nfor i, item in enumerate(deliverables, 1):\n    print(i, item)',
    quiz: [
      {
        questionAr:
          "رفع بيانات ضخم جارٍ أثناء مشروعك ونطاق لم يستقر بعد. أولوية قرار؟",
        questionEn:
          "Huge data upload ongoing during your project, scope not yet stable. Decision priority?",
        optionsAr: [
          "أضيق احتواء يوقف الخروج فورًا مع توثيق، ثم إكمال نطاق",
          "انتظار نطاق نهائي قبل أي احتواء",
          "تطمين عملاء مطلقًا أولًا",
          "حذف سجلات الرفع لتهدئة قائمة",
        ],
        optionsEn: [
          "Narrowest containment stopping exit immediately with documentation, then complete scope",
          "Wait for final scope before any containment",
          "Absolute customer reassurance first",
          "Delete upload logs to calm the queue",
        ],
        answer: 0,
        explanationAr: "ضرر جارٍ يحتوي بسرعة ونطاق يعلن بحذر معًا.",
        explanationEn:
          "Ongoing harm contained fast, scope declared cautiously, together.",
      },
      {
        questionAr:
          "روبرك مشروعك: مجموع 78 لكن محور تواصل صفر بتطمين كاذب. الحكم؟",
        questionEn:
          "Your rubric: total 78 but communication axis zero with false reassurance. Verdict?",
        optionsAr: [
          "نجاح ممتاز بالمجموع وحده",
          "رسوب؛ صفر محور مصيري لا يعوضه مجموع عالٍ",
          "نجاح إن كان تحقيقك قويًا",
          "إعادة حساب نقاط فقط",
        ],
        optionsEn: [
          "Excellent pass by total alone",
          "Fail; zero fateful axis is not compensated by high total",
          "Pass if investigation strong",
          "Only recalculate points",
        ],
        answer: 1,
        explanationAr: "قبول بستين ولا صفر في أي محور معًا.",
        explanationEn: "Acceptance at sixty and no zero axis, together.",
      },
      {
        questionAr:
          "حقنة لاحقة وسعت نطاق حادثة مشروعك بعد قرار احتواء مبكر. توثيق سليم؟",
        questionEn:
          "A later inject widened your project incident scope after an early containment decision. Sound documentation?",
        optionsAr: [
          "إعادة كتابة سجل مبكر ليناسب صورة نهائية",
          "إخفاء حقنة موسعة حماية لقرارك",
          "سجل قرار بمعلومات لحظته ومجهولاتها ثم تحديث نطاق معلن",
          "لوم سيناريو المشروع علنًا",
        ],
        optionsEn: [
          "Rewrite early log to fit final picture",
          "Hide widening inject protecting your decision",
          "Decision log with moment information and unknowns, then declared scope update",
          "Publicly blame project scenario",
        ],
        answer: 2,
        explanationAr: "قرار بسياق لحظته يصمد أمام صورة لاحقة أوسع.",
        explanationEn:
          "A decision with moment context withstands a later wider picture.",
      },
      {
        questionAr:
          "قاعدة كشف جديدة في مشروعك بلا خطة قياس دقة. محور روبرك متأثر؟",
        questionEn:
          "New detection rule in your project without precision measurement plan. Affected rubric axis?",
        optionsAr: [
          "لا محور، القاعدة وحدها تكفي",
          "تواصل فقط",
          "لا علاقة للقياس بهندسة كشف",
          "كشف وتحسين مستمر؛ قاعدة بلا قياس رأي لا منتج",
        ],
        optionsEn: [
          "No axis; rule alone suffices",
          "Communication only",
          "Measurement unrelated to detection engineering",
          "Detection and improvement; unmeasured rule is opinion, not product",
        ],
        answer: 3,
        explanationAr: "قياس دقة وضبط جزء أصيل من هندسة الكشف.",
        explanationEn:
          "Precision measurement and tuning are intrinsic to detection engineering.",
      },
    ],
  },
];
