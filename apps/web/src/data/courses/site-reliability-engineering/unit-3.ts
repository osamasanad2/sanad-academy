import type { CourseLesson } from "@/data/course-types";

export const sreUnit3Lessons: CourseLesson[] = [
  {
    slug: "automation-iac-toil-elimination",
    titleAr: "الأتمتة والبنية ككود (IaC) وإزالة Toil بأمان",
    titleEn: "Automation, infrastructure as code, and safe toil elimination",
    summaryAr:
      "أتمتة ما يتكرر باختبار ومراجعة وحدود، بنية ككود Terraform، وحذر من أتمتة تنشر الخطأ بسرعة.",
    summaryEn:
      "Automating repetition with tests, review, limits; Terraform infrastructure as code; caution automation spreads errors fast.",
    duration: "110 دقيقة",
    source: "https://sre.google/sre-book/automation-at-google/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "اختيار مرشح أتمتة بعائد ومخاطرة.",
      "كتابة بنية ككود قابلة مراجعة.",
      "أتمتة بحدود وإيقاف ومراقبة.",
      "قياس Toil قبل أتمتة وبعدها.",
      "تجنب أتمتة عملية مكسورة.",
    ],
    objectivesEn: [
      "Pick automation candidate by return and risk.",
      "Write reviewable infrastructure as code.",
      "Automate with limits, stop, monitoring.",
      "Measure toil before/after automation.",
      "Avoid automating a broken process.",
    ],
    explanationAr: [
      "أتمتة جيدة تبدأ بعملية يدوية مفهومة ومستقرة؛ أتمتة فوضى تنتج فوضى أسرع. رتّب مرشحين بتكرار × زمن × مخاطرة خطأ يدوي.",
      "بنية تحتية ككود (IaC) مثل Terraform تعرّف خوادم وشبكات بملفات تراجع في Git وتطبق بخطة معاينة. انحراف يدوي عن الكود يُكشف ويُصحح.",
      "أتمتة خطرة لها حدود: نسبة قصوى، إيقاف عند أخطاء، موافقة بشرية لخطوات لا رجعة فيها، وسجل تدقيق. أتمتة حذف بلا حدود حادثة تنتظر.",
      "قس Toil قبل وبعد: ساعات موفرة، أخطاء أقل، زمن استجابة. أتمتة لا توفر ولا تقلل خطأ عبء صيانة جديد.",
    ],
    explanationEn: [
      "Good automation starts from understood stable manual process; automating chaos yields faster chaos. Rank candidates by frequency × time × manual-error risk.",
      "Infrastructure as code like Terraform defines servers/networks in Git-reviewed files applied with preview plan. Manual drift from code is detected and corrected.",
      "Dangerous automation has limits: max share, stop on errors, human approval for irreversible steps, audit log. Unbounded deletion automation is an incident waiting.",
      "Measure toil before/after: hours saved, fewer errors, response time. Automation saving nothing and cutting no errors is new maintenance burden.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نرتب مرشحي أتمتة بعائد.",
            "(1) مهام شهرية بدقائق. (2) أكبر عائد أتمتة أولًا.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Rank automation candidates by return.",
            "(1) Monthly tasks in minutes. (2) Biggest return first.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tasks = {"restart": 30*4, "report": 45*4, "cleanup": 10*4}\nprint(max(tasks, key=tasks.get), max(tasks.values()), "min/month")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "report 180 min/month",
        },
      },
      {
        title: {
          ar: "خطة Terraform قبل تطبيق",
          en: "Terraform plan before apply",
        },
        paragraphs: {
          ar: [
            "terraform plan يعرض ما سيتغير قبل لمس إنتاج؛ مراجعة خطة كمراجعة كود، وحالة بعيدة مقفلة تمنع تعارض مطبقين.",
          ],
          en: [
            "terraform plan shows changes before touching production; review plan like code, remote locked state prevents conflicting applies.",
          ],
        },
        code: {
          language: "python",
          snippet: "print('terraform plan -> review -> apply')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "terraform plan -> review -> apply",
        },
      },
      {
        title: {
          ar: "أتمتة إعادة تشغيل آمنة",
          en: "Safe restart automation",
        },
        paragraphs: {
          ar: [
            "إعادة تشغيل خدمة متعثرة بحد ثلاث مرات وساعة، تنبيه عند فشل، وعدم لمس دفع أثناء معاملات. حدود تحمي من حلقة إعادة.",
          ],
          en: [
            "Restart stuck service max three times/hour, alert on failure, never touch payments mid-transaction. Limits prevent restart loop.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "restarts=3\nprint('stop and page' if restarts>=3 else 'restart')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "stop and page",
        },
        table: {
          title: {
            ar: "قرار: أتمتة الآن؟",
            en: "Decision: automate now?",
          },
          headers: {
            ar: ["الحالة", "القرار", "لماذا"],
            en: ["Situation", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: ["متكرر مستقر مفهوم", "أتمت", "عائد واضح"],
              cellsEn: [
                "Repetitive stable understood",
                "Automate",
                "Clear return",
              ],
            },
            {
              cellsAr: ["نادر ومعقد", "يدوي بكتيب", "كلفة أتمتة أعلى"],
              cellsEn: [
                "Rare complex",
                "Manual with runbook",
                "Automation cost higher",
              ],
            },
            {
              cellsAr: ["عملية مكسورة", "أصلح أولًا", "لا تؤتمت فوضى"],
              cellsEn: ["Broken process", "Fix first", "Do not automate chaos"],
            },
            {
              cellsAr: ["حذف لا رجعة فيه", "موافقة بشرية", "مخاطرة قصوى"],
              cellsEn: [
                "Irreversible deletion",
                "Human approval",
                "Maximum risk",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بنية ككود بمراجعة وخطط قبل تطبيق",
          en: "Infrastructure as code with review and plan before apply",
        },
        paragraphs: {
          ar: [
            "بنية ككود تعني خوادم وشبكات وصلاحيات تعرّف بملفات مرقمة إصدارات وتراجع ككود، فبيئة جديدة تولد متطابقة ولا تعتمد ذاكرة مهندس نقر في وحدة تحكم. خطط قبل تطبيق يعرض ما سيتغير: إنشاء وتعديل وحذف، ومراجع يصيد حذف قاعدة مقصودًا خطأ قبل وقوعه. في الكود ملخص خطة بسيط؛ حذف مورد إنتاجي في خطة إنذار مراجعة صارخ. وحالة بنية تحفظ بعناية وقفل يمنع تطبيقين متزامنين يفسدان بعضهما.",
            "وأتمتة Toil بأولوية أثر ومخاطرة: مهمة متكررة آمنة أولًا، بتشغيل جاف وسجل وتراجع. أتمتة عملية فوضوية تسرّع فوضى؛ بسّط ووثق ثم أتمت. وقِس ساعات موفرة وأخطاء منخفضة بعد أتمتة، فأتمتة لا تقاس قد تكلف صيانة أكثر مما توفر. وسرية في كود بنية: أسرار بخزنة ومراجع لا قيم صريحة في مستودع. هدف أتمتة وقت مهندس لبناء موثوقية لا سكربتات استعراض.",
          ],
          en: [
            "Infrastructure as code means servers, networks, and permissions defined in versioned files reviewed like code, so a new environment is born identical and does not depend on an engineer's memory of console clicks. Plan before apply shows what will change: create, modify, delete, and a reviewer catches an accidentally intended database deletion before it happens. The code's simple plan summary; deleting a production resource in a plan is a blaring review alarm. Infrastructure state is kept carefully with a lock preventing two concurrent applies corrupting each other.",
            "Automate toil by impact and risk priority: a safe repetitive task first, with dry run, log, and rollback. Automating a chaotic process speeds chaos; simplify and document, then automate. Measure hours saved and errors reduced after automation, because unmeasured automation may cost more maintenance than it saves. Secrets in infrastructure code: vault references, not explicit values in a repository. Automation's goal is engineer time to build reliability, not showpiece scripts.",
          ],
        },
        code: {
          language: "python",
          snippet: "plan = [(\"create\", \"app-server-3\"), (\"update\", \"load-balancer\"),\n        (\"delete\", \"old-database\")]\nfor action, resource in plan:\n    flag = \"  <-- REVIEW: production deletion!\" if action == \"delete\" else \"\"\n    print(action, resource, flag)\nprint(\"apply only after human review of this plan\")",
          explanation: {
            ar: "خطة قبل تطبيق تعرض إنشاء وتعديل وحذفًا، فيصيد مراجع حذف قاعدة إنتاجية قبل تنفيذه لا بعده.",
            en: "A plan before apply shows create, update, and delete, so a reviewer catches a production database deletion before execution, not after.",
          },
          expectedOutput: "create app-server-3 \nupdate load-balancer \ndelete old-database   <-- REVIEW: production deletion!\napply only after human review of this plan",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أتمتة فوضى",
          en: "Mistake: automating chaos",
        },
        body: {
          ar: "فوضى أسرع وأوسع.",
          en: "Faster wider chaos.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا حدود إيقاف",
          en: "Mistake: no stop limits",
        },
        body: {
          ar: "خطأ ينتشر بسرعة آلة.",
          en: "Error spreads at machine speed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انحراف يدوي عن IaC",
          en: "Mistake: manual drift from IaC",
        },
        body: {
          ar: "كود يكذب عن واقع.",
          en: "Code lies about reality.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترتيب أتمتة",
          en: "Exercise: rank automation",
        },
        prompt: {
          ar: "رتّب ثلاث مهام بتكرار وزمن ومخاطرة.",
          en: "Rank three tasks by frequency, time, risk.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "t={'a':120,'b':30,'c':200};print(sorted(t,key=t.get,reverse=True))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود أتمتة",
          en: "Exercise: automation limits",
        },
        prompt: {
          ar: "صمم حدود أتمتة تنظيف ملفات آمنة.",
          en: "Design safe file-cleanup automation limits.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'max_files':100,'dry_run':True,'alert_on_error':True})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختيار مرشح أتمتة بعائد ومخاطرة.",
      "كتابة بنية ككود قابلة مراجعة.",
      "أتمتة بحدود وإيقاف ومراقبة.",
      "قياس Toil قبل أتمتة وبعدها.",
      "تجنب أتمتة عملية مكسورة.",
    ],
    takeawaysEn: [
      "Pick automation candidate by return and risk.",
      "Write reviewable infrastructure as code.",
      "Automate with limits, stop, monitoring.",
      "Measure toil before/after automation.",
      "Avoid automating a broken process.",
    ],
    glossary: [
      {
        term: "IaC",
        definition: {
          ar: "بنية تحتية ككود.",
          en: "Infrastructure as code.",
        },
      },
      {
        term: "Drift",
        definition: {
          ar: "انحراف واقع عن كود.",
          en: "Reality diverging from code.",
        },
      },
      {
        term: "Dry run",
        definition: {
          ar: "تشغيل تجريبي بلا تنفيذ.",
          en: "Trial without execution.",
        },
      },
      {
        term: "Audit log",
        definition: {
          ar: "سجل تدقيق إجراءات.",
          en: "Action audit record.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "restarts=3\nprint('stop and page' if restarts>=3 else 'restart')",
    quiz: [
      {
        questionAr: "عملية مكسورة متكررة؟",
        questionEn: "Broken repetitive process?",
        optionsAr: [
          "أصلحها قبل أتمتتها",
          "أتمتها فورًا",
          "احذفها بلا فهم",
          "تجاهلها",
        ],
        optionsEn: [
          "Fix before automating",
          "Automate now",
          "Delete blindly",
          "Ignore",
        ],
        answer: 0,
        explanationAr: "أتمتة فوضى أسرع.",
        explanationEn: "Automated chaos is faster.",
      },
      {
        questionAr: "terraform plan فائدته؟",
        questionEn: "terraform plan benefit?",
        optionsAr: [
          "تسريع شبكة",
          "معاينة تغيير قبل إنتاج",
          "حذف حالة",
          "إخفاء تغيير",
        ],
        optionsEn: [
          "Speed network",
          "Preview change before production",
          "Delete state",
          "Hide change",
        ],
        answer: 1,
        explanationAr: "مراجعة قبل تطبيق.",
        explanationEn: "Review before apply.",
      },
      {
        questionAr: "أتمتة حذف بلا حد؟",
        questionEn: "Unbounded deletion automation?",
        optionsAr: ["كفاءة قصوى", "آمنة", "حادثة تنتظر", "مطلوبة"],
        optionsEn: ["Peak efficiency", "Safe", "Incident waiting", "Required"],
        answer: 2,
        explanationAr: "حدود وموافقة وسجل.",
        explanationEn: "Limits, approval, audit.",
      },
      {
        questionAr: "انحراف يدوي عن IaC؟",
        questionEn: "Manual drift from IaC?",
        optionsAr: ["تحسين", "لا أثر", "نسخ احتياطي", "كود لا يصف الواقع"],
        optionsEn: [
          "Improvement",
          "No effect",
          "Backup",
          "Code misdescribes reality",
        ],
        answer: 3,
        explanationAr: "اكشف وصحح انحرافًا.",
        explanationEn: "Detect and correct drift.",
      },
    ],
  },
  {
    slug: "chaos-engineering-game-days",
    titleAr: "هندسة الفوضى (Chaos Engineering) وأيام محاكاة (Game Days) بأمان",
    titleEn: "Chaos engineering and safe game days",
    summaryAr:
      "كسر متعمد مضبوط في بيئة آمنة لاكتشاف ضعف قبل حادثة حقيقية: فرضية، نطاق صغير، إيقاف فوري.",
    summaryEn:
      "Controlled deliberate breakage in safe environment to find weakness before real incident: hypothesis, small scope, instant stop.",
    duration: "70 دقيقة",
    source: "https://principlesofchaos.org/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "صياغة فرضية حالة مستقرة.",
      "تصميم تجربة فوضى بنطاق وإيقاف.",
      "تنفيذ يوم محاكاة Game Day.",
      "قياس كشف واستجابة أثناء تجربة.",
      "تحويل نتائج لإجراءات تصحيحية.",
    ],
    objectivesEn: [
      "Form steady-state hypothesis.",
      "Design chaos experiment with scope and stop.",
      "Run a game day.",
      "Measure detection/response during experiment.",
      "Turn results into corrective actions.",
    ],
    explanationAr: [
      "هندسة الفوضى تجربة علمية: حالة مستقرة مقاسة (نجاح دفع 99.9%)، فرضية أن قتل وحدة لا يؤثر، حقن عطل مضبوط، مقارنة. ليست عبثًا بإنتاج.",
      "ابدأ بيئة اختبار ثم إنتاج بنطاق صغير ووقت هادئ وفريق حاضر وزر إيقاف فوري وميزانية خطأ كافية. تجربة بلا إيقاف حادثة مصنوعة.",
      "يوم محاكاة (Game Day) تمرين جماعي: سيناريو عطل منطقة أو مزود، أدوار حقيقية، كتيبات تُختبر، وفجوات توثق. يبني عضلة استجابة قبل حاجة حقيقية.",
      "أعطال مفيدة: قتل وحدة، تأخير شبكة، امتلاء قرص، انتهاء شهادة، مزود بطيء. كل تجربة تنتهي بإجراءات مالك وموعد وإعادة اختبار.",
    ],
    explanationEn: [
      "Chaos engineering is a scientific experiment: measured steady state (payment success 99.9%), hypothesis killing one unit has no effect, controlled fault injection, comparison. Not production vandalism.",
      "Start staging, then production small scope, quiet time, team present, instant stop button, sufficient error budget. Experiment without stop is manufactured incident.",
      "Game day is team exercise: region or provider failure scenario, real roles, runbooks tested, gaps documented. Builds response muscle before real need.",
      "Useful faults: kill unit, network delay, disk full, expired certificate, slow provider. Each experiment ends with owned dated actions and retest.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "فرضية تجربة بسطرين.",
            "(1) حالة مستقرة مقاسة. (2) فرضية قابلة للدحض بالتجربة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Experiment hypothesis in two lines.",
            "(1) Measured steady state. (2) Hypothesis falsifiable by experiment.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'steady = 99.9\nprint(f"hypothesis: kill 1 unit, success stays >= {steady}%")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "hypothesis: kill 1 unit, success stays >= 99.9%",
        },
      },
      {
        title: {
          ar: "تجربة قتل وحدة",
          en: "Kill-one-unit experiment",
        },
        paragraphs: {
          ar: [
            "اقتل وحدة طلبات من سبع، راقب نجاحًا وتأخيرًا وتوسعًا تلقائيًا خمس دقائق، أوقف عند احتراق سريع. نتيجة موثقة مهما كانت.",
          ],
          en: [
            "Kill one of seven orders units, watch success, latency, autoscaling five minutes, stop on fast burn. Document result either way.",
          ],
        },
        code: {
          language: "python",
          snippet: "units=7; killed=1\nprint('remaining',units-killed)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "remaining 6",
        },
      },
      {
        title: {
          ar: "يوم محاكاة مزود دفع",
          en: "Payment provider game day",
        },
        paragraphs: {
          ar: [
            "مزود دفع يتوقف افتراضيًا: تحويل احتياطي، رسائل مستخدم، قرار قائد، زمن كشف. فجوات كتيب تظهر بلا مال حقيقي يضيع.",
          ],
          en: [
            "Payment provider hypothetically stops: backup failover, user messages, commander decisions, detection time. Runbook gaps appear with no real money lost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(['detect','declare','failover','communicate','review'])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "['detect', 'declare', 'failover', 'communicate', 'review']",
        },
        table: {
          title: {
            ar: "قرار: تجربة آمنة؟",
            en: "Decision: safe experiment?",
          },
          headers: {
            ar: ["الشرط", "مطلوب؟", "لماذا"],
            en: ["Condition", "Required?", "Why"],
          },
          rows: [
            {
              cellsAr: ["زر إيقاف فوري", "نعم", "حماية مستخدم"],
              cellsEn: ["Instant stop", "Yes", "Protect users"],
            },
            {
              cellsAr: ["ميزانية خطأ كافية", "نعم", "مخاطرة محسوبة"],
              cellsEn: ["Sufficient budget", "Yes", "Calculated risk"],
            },
            {
              cellsAr: ["فريق حاضر", "نعم", "استجابة فورية"],
              cellsEn: ["Team present", "Yes", "Immediate response"],
            },
            {
              cellsAr: ["وقت ذروة", "لا", "نطاق خطر"],
              cellsEn: ["Peak time", "No", "Risky scope"],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجربة فوضى بفرضية وحدود وإيقاف فوري",
          en: "Chaos experiment with hypothesis, limits, and instant stop",
        },
        paragraphs: {
          ar: [
            "هندسة فوضى تجارب مضبوطة لا تخريب: فرضية مكتوبة «سقوط خادم تطبيق واحد لن يرفع خطأ فوق واحد بالمئة لأن موازنًا يعيد توجيه»، ونطاق صغير، ومراقبة حية، وشرط إيقاف فوري عند تجاوز حد، ووقت عمل بفريق حاضر. في الكود تجربة محاكاة بقياس خطأ قبل وأثناء؛ نتيجة تثبت أو تدحض فرضية، وكلاهما تعلم. ابدأ بيئة اختبار ثم إنتاج بنسبة ضئيلة، ولا تجرب أول مرة في ذروة مبيعات.",
            "وأيام محاكاة تدرب فريقًا على حادثة بسيناريو واقعي: قاعدة بطيئة أو منطقة ساقطة، بأدوار وتواصل وقياس زمن اكتشاف واستجابة. دروسها إجراءات بمالكين لا انطباعات. ووثّق ما فاجأك: تنبيه صامت، أو دليل تشغيل قديم، أو صلاحية ناقصة. نظام لم يختبر فشله سيختبره مستخدموه في أسوأ وقت؛ تجربة مضبوطة تنقل الاختبار لوقت تختاره بأدوات جاهزة.",
          ],
          en: [
            "Chaos engineering is controlled experiments, not sabotage: a written hypothesis 'one app server falling will not raise error above one percent because the balancer reroutes', small scope, live monitoring, an instant stop condition on limit breach, and business hours with team present. The code simulates an experiment measuring error before and during; the result proves or refutes the hypothesis, and both are learning. Start in test environment, then production at a tiny ratio, and never experiment first time at sales peak.",
            "Game days train a team on an incident with a realistic scenario: slow database or fallen region, with roles, communication, and measuring detection and response time. Their lessons are actions with owners, not impressions. Document what surprised you: a silent alert, an outdated runbook, or missing permission. A system whose failure is untested will be tested by its users at the worst time; a controlled experiment moves the test to a time you choose with tools ready.",
          ],
        },
        code: {
          language: "python",
          snippet: "baseline_error = 0.3  # %\nduring_error = 0.5    # % while one server is killed\nlimit = 1.0\nprint(\"hypothesis: error stays under\", limit, \"%\")\nprint(\"baseline\", baseline_error, \"% -> during\", during_error, \"%\")\nprint(\"verdict:\", \"PASS: rerouting works\" if during_error < limit else \"STOP + fix\")",
          explanation: {
            ar: "تجربة بفرضية وحد إيقاف تقيس خطأ أثناء قتل خادم، فتثبت إعادة توجيه بدليل لا افتراض.",
            en: "An experiment with hypothesis and stop limit measures error while killing a server, proving rerouting with evidence, not assumption.",
          },
          expectedOutput: "hypothesis: error stays under 1.0 %\nbaseline 0.3 % -> during 0.5 %\nverdict: PASS: rerouting works",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فوضى بلا فرضية",
          en: "Mistake: chaos without hypothesis",
        },
        body: {
          ar: "عبث لا علم.",
          en: "Vandalism, not science.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق كامل أول مرة",
          en: "Mistake: full scope first time",
        },
        body: {
          ar: "حادثة مصنوعة كبيرة.",
          en: "Large manufactured incident.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا إجراءات بعدها",
          en: "Mistake: no actions after",
        },
        body: {
          ar: "درس يتبخر.",
          en: "Lesson evaporates.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وسلامة: تجارب الفوضى بحدود انفجار معلنة وزر إيقاف",
          "en": "Security and safety: chaos experiments with a declared blast radius and a stop button"
        },
        "body": {
          "ar": "تجربة فوضى بلا حدود قد تتحول إلى حادث حقيقي يضر مستخدمين حقيقيين. قبل أي تجربة: حدّد نطاق التأثير الأقصى، وابدأ بأصغر نطاق ممكن، وجهّز إيقافًا فوريًا تلقائيًا عند تجاوز مؤشرات السلامة، ولا تجرّب أبدًا على بيانات أو حسابات لا تملك إذنًا صريحًا بتعريضها للخطر. الهدف تعلّم مضبوط لا مغامرة.",
          "en": "An unbounded chaos experiment can become a real incident harming real users. Before any experiment: declare the maximum blast radius, start with the smallest possible scope, prepare an automatic immediate stop when safety indicators are breached, and never experiment on data or accounts you lack explicit permission to put at risk. The goal is controlled learning, not adventure."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم تجربة",
          en: "Exercise: design experiment",
        },
        prompt: {
          ar: "فرضية ونطاق وإيقاف وقياس لتجربة تأخير شبكة.",
          en: "Hypothesis, scope, stop, measurement for network-delay experiment.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'hypothesis':'p95<2s','scope':'1 unit','stop':'burn>6'})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريو محاكاة",
          en: "Exercise: game day scenario",
        },
        prompt: {
          ar: "سيناريو وأدوار ونجاح ليوم محاكاة.",
          en: "Scenario, roles, success for a game day.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['scenario','commander','comms','responders','review'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صياغة فرضية حالة مستقرة.",
      "تصميم تجربة فوضى بنطاق وإيقاف.",
      "تنفيذ يوم محاكاة Game Day.",
      "قياس كشف واستجابة أثناء تجربة.",
      "تحويل نتائج لإجراءات تصحيحية.",
    ],
    takeawaysEn: [
      "Form steady-state hypothesis.",
      "Design chaos experiment with scope and stop.",
      "Run a game day.",
      "Measure detection/response during experiment.",
      "Turn results into corrective actions.",
    ],
    glossary: [
      {
        term: "Chaos engineering",
        definition: {
          ar: "تجارب عطل مضبوطة.",
          en: "Controlled fault experiments.",
        },
      },
      {
        term: "Steady state",
        definition: {
          ar: "حالة مستقرة مقاسة.",
          en: "Measured normal state.",
        },
      },
      {
        term: "Game day",
        definition: {
          ar: "تمرين محاكاة جماعي.",
          en: "Team simulation exercise.",
        },
      },
      {
        term: "Blast radius",
        definition: {
          ar: "نطاق أثر العطل.",
          en: "Fault impact scope.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(['detect','declare','failover','communicate','review'])",
    quiz: [
      {
        questionAr: "تجربة فوضى تبدأ بـ؟",
        questionEn: "Chaos experiment starts with?",
        optionsAr: [
          "فرضية حالة مستقرة مقاسة",
          "قتل كل شيء",
          "وقت ذروة",
          "بلا فريق",
        ],
        optionsEn: [
          "Measured steady-state hypothesis",
          "Kill everything",
          "Peak time",
          "No team",
        ],
        answer: 0,
        explanationAr: "علم لا عبث.",
        explanationEn: "Science, not vandalism.",
      },
      {
        questionAr: "احتراق سريع أثناء تجربة؟",
        questionEn: "Fast burn during experiment?",
        optionsAr: ["توسيع نطاق", "إيقاف فوري", "تجاهل", "إخفاء نتيجة"],
        optionsEn: ["Widen scope", "Stop immediately", "Ignore", "Hide result"],
        answer: 1,
        explanationAr: "زر إيقاف شرط.",
        explanationEn: "Stop button is required.",
      },
      {
        questionAr: "يوم محاكاة يفيد؟",
        questionEn: "Game day benefits?",
        optionsAr: [
          "إلغاء حوادث",
          "تسويق فقط",
          "اختبار أدوار وكتيبات بلا حادثة حقيقية",
          "لا فائدة",
        ],
        optionsEn: [
          "Eliminates incidents",
          "Marketing only",
          "Tests roles/runbooks without real incident",
          "No benefit",
        ],
        answer: 2,
        explanationAr: "عضلة استجابة.",
        explanationEn: "Response muscle.",
      },
      {
        questionAr: "نطاق أول تجربة إنتاج؟",
        questionEn: "First production experiment scope?",
        optionsAr: [
          "كامل ذروة",
          "سري",
          "بلا قياس",
          "صغير ووقت هادئ وفريق حاضر",
        ],
        optionsEn: [
          "Full peak",
          "Secret",
          "Unmeasured",
          "Small, quiet time, team present",
        ],
        answer: 3,
        explanationAr: "أمان تدريجي.",
        explanationEn: "Gradual safety.",
      },
    ],
  },
  {
    slug: "disaster-recovery-rto-rpo-multiregion",
    titleAr: "استعادة الكوارث (Disaster Recovery): RTO وRPO ونسخ متعدد المناطق",
    titleEn: "Disaster recovery: RTO, RPO, and multi-region",
    summaryAr:
      "حين تسقط منطقة كاملة: أهداف زمن وفقد بيانات، نسخ احتياطي مجرب الاستعادة، وتحويل مناطق بلا فقد مال.",
    summaryEn:
      "When a whole region falls: time and data-loss targets, backups with tested restore, region failover without losing money.",
    duration: "80 دقيقة",
    source: "https://sre.google/sre-book/data-integrity/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تعريف RTO وRPO وربطهما بكلفة.",
      "تصميم نسخ احتياطي واستعادة مجربة.",
      "تحويل منطقة Failover بمعايير.",
      "حماية سلامة بيانات أثناء كارثة.",
      "تمرين استعادة دوري موثق.",
    ],
    objectivesEn: [
      "Define RTO/RPO and link to cost.",
      "Design backup and tested restore.",
      "Region failover with criteria.",
      "Protect data integrity in disaster.",
      "Periodic documented restore drill.",
    ],
    explanationAr: [
      "هدف زمن الاستعادة (RTO) أقصى توقف مقبول: ساعة. هدف نقطة الاستعادة (RPO) أقصى فقد بيانات مقبول: خمس دقائق. أهداف أشد تكلف نسخًا متزامنًا ومناطق نشطة.",
      "نسخة احتياطية لم تُستعد تجريبيًا أمل لا خطة. استعادة دورية لبيئة معزولة وقياس زمنها وسلامة بياناتها، ونسخ مشفرة خارج موقع وبعيدة عن صلاحيات إنتاج.",
      "تحويل منطقة (Failover) قرار بمعايير: منطقة غير متاحة مدة محددة، بيانات احتياطية حديثة كفاية، منع كتابة مزدوجة (Split-brain) بعزل القديمة. رجوع مخطط لا ارتجال.",
      "سلامة بيانات الدفع فوق سرعة الاستعادة: خدمة بطيئة ببيانات صحيحة خير من سريعة بطلبات مكررة أو مفقودة. تحقق بمجاميع ومطابقة بعد استعادة.",
    ],
    explanationEn: [
      "RTO is max acceptable downtime: one hour. RPO is max acceptable data loss: five minutes. Stricter targets cost synchronous replication and active regions.",
      "Backup never test-restored is hope, not plan. Periodic restore to isolated environment measuring time and data integrity; encrypted offsite copies away from production permissions.",
      "Region failover is criteria-based decision: region unavailable set duration, backup data fresh enough, prevent split-brain by fencing old region. Planned failback, not improvisation.",
      "Payment data integrity above restore speed: slow service with correct data beats fast with duplicated/lost orders. Verify with checksums and reconciliation after restore.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نقارن RPO بفاصل نسخ.",
            "(1) أقصى فقد بيانات مقبول دقائق. (2) نسخ كل ساعة. (3) ساعة فقد محتمل تكسر هدف خمس دقائق.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compare RPO with backup interval.",
            "(1) Max acceptable data loss minutes. (2) Hourly backup. (3) Hour potential loss breaks five-minute target.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rpo_min = 5\nbackup_every = 60\nprint("ok" if backup_every <= rpo_min else "RPO violated")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "RPO violated",
        },
      },
      {
        title: {
          ar: "استراتيجيات مناطق",
          en: "Region strategies",
        },
        paragraphs: {
          ar: [
            "نسخ احتياطي واستعادة أرخص وأبطأ؛ منطقة دافئة جاهزة جزئيًا؛ نشط-نشط أسرع وأعقد وأغلى. اختر بأهداف RTO/RPO لا بموضة.",
          ],
          en: [
            "Backup-restore cheapest slowest; warm standby partial; active-active fastest, most complex, priciest. Choose by RTO/RPO, not fashion.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(['backup-restore','warm standby','active-active'])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['backup-restore', 'warm standby', 'active-active']",
        },
      },
      {
        title: {
          ar: "تمرين استعادة",
          en: "Restore drill",
        },
        paragraphs: {
          ar: [
            "استعد نسخة أمس لبيئة معزولة، شغل فحوص سلامة، قس زمنًا، وثق فجوات. تمرين ربع سنوي على الأقل لخدمة حرجة.",
          ],
          en: [
            "Restore yesterday's backup to isolated env, run integrity checks, measure time, document gaps. At least quarterly for critical service.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(['restore','verify checksums','measure RTO','document gaps'])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "['restore', 'verify checksums', 'measure RTO', 'document gaps']",
        },
        table: {
          title: {
            ar: "قرار: استراتيجية استعادة",
            en: "Decision: recovery strategy",
          },
          headers: {
            ar: ["RTO/RPO", "الاستراتيجية", "الكلفة"],
            en: ["RTO/RPO", "Strategy", "Cost"],
          },
          rows: [
            {
              cellsAr: ["ساعات/ساعات", "نسخ واستعادة", "منخفضة"],
              cellsEn: ["Hours/hours", "Backup-restore", "Low"],
            },
            {
              cellsAr: ["دقائق/دقائق", "منطقة دافئة", "متوسطة"],
              cellsEn: ["Minutes/minutes", "Warm standby", "Medium"],
            },
            {
              cellsAr: ["ثوانٍ/صفر تقريبًا", "نشط-نشط", "عالية"],
              cellsEn: ["Seconds/near-zero", "Active-active", "High"],
            },
            {
              cellsAr: ["غير محدد", "لا خطة", "مخاطرة قصوى"],
              cellsEn: ["Undefined", "No plan", "Maximum risk"],
            },
          ],
        },
      },
      {
        title: {
          ar: "RTO وRPO برقمي عمل: كم توقف وكم فقد تتحمل؟",
          en: "RTO and RPO in business numbers: how much downtime and loss can you bear?",
        },
        paragraphs: {
          ar: [
            "هدف زمن استعادة RTO: كم تتوقف خدمة بعد كارثة حتى تعود. وهدف نقطة استعادة RPO: كم بيانات تفقد زمنيًا، نسخة كل ساعة تعني فقد ساعة كحد أقصى. في الكود مقارنة استراتيجيات بكلفة وزمن وفقد؛ قرار عمل لا تقني صرف: متجر يخسر مبيعات كل دقيقة يدفع لاستعادة دقائق، وأرشيف داخلي يتحمل يومًا. أرقام بلا كلفة حادثة أمنيات، وكلفة بلا أرقام شراء خوف.",
            "ونسخة احتياطية لا تختبر استعادتها ليست نسخة؛ تدرب استعادة كاملة بزمن مقاس وبيانات متحققة، فأعطال نسخ صامتة تكتشف يوم كارثة. وتعدد مناطق يحمي من سقوط منطقة لكنه يعقد اتساق بيانات وكلفة واختبار تحويل؛ تحويل لم يمارس قد يفشل أو يحول لبيانات قديمة. ووثّق ترتيب استعادة خدمات باعتمادياتها، فتطبيق قبل قاعدته عديم جدوى. استعادة خطة مدربة بمواعيد، لا وثيقة منسية.",
          ],
          en: [
            "Recovery time objective RTO: how long a service is down after disaster until it returns. Recovery point objective RPO: how much data you lose in time; an hourly backup means losing an hour at most. The code compares strategies by cost, time, and loss; a business decision, not purely technical: a store losing sales every minute pays for minutes recovery, and an internal archive tolerates a day. Numbers without incident cost are wishes, and cost without numbers is buying fear.",
            "A backup whose restore is untested is not a backup; drill full restore with measured time and verified data, because silent backup faults are discovered on disaster day. Multi-region protects from region fall but complicates data consistency, cost, and failover testing; unpracticed failover may fail or switch to stale data. Document service recovery order by dependencies, because an app before its database is useless. Recovery is a drilled plan with dates, not a forgotten document.",
          ],
        },
        code: {
          language: "python",
          snippet: "strategies = [(\"nightly backup\", 24, 24, 50), (\"hourly snapshots\", 2, 1, 300),\n              (\"multi-region active\", 0.1, 0.01, 2500)]\n# (name, RTO hours, RPO hours, monthly cost $)\nfor name, rto, rpo, cost in strategies:\n    print(f\"{name:22s} RTO {rto}h RPO {rpo}h cost ${cost}/mo\")\nprint(\"choose by downtime cost per hour, not fear\")",
          explanation: {
            ar: "مقارنة استراتيجيات استعادة بزمن وفقد وكلفة تجعل اختيار تعدد مناطق قرار عمل محسوبًا لا خوفًا عامًا.",
            en: "Comparing recovery strategies by time, loss, and cost makes the multi-region choice a calculated business decision, not general fear.",
          },
          expectedOutput: "nightly backup         RTO 24h RPO 24h cost $50/mo\nhourly snapshots       RTO 2h RPO 1h cost $300/mo\nmulti-region active    RTO 0.1h RPO 0.01h cost $2500/mo\nchoose by downtime cost per hour, not fear",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بلا استعادة مجربة",
          en: "Mistake: backup without tested restore",
        },
        body: {
          ar: "أمل لا خطة.",
          en: "Hope, not plan.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتابة مزدوجة مناطق",
          en: "Mistake: split-brain writes",
        },
        body: {
          ar: "بيانات متضاربة.",
          en: "Conflicting data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرعة فوق سلامة مال",
          en: "Mistake: speed over money integrity",
        },
        body: {
          ar: "طلبات مكررة ومفقودة.",
          en: "Duplicated/lost orders.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أهداف متجر",
          en: "Exercise: store targets",
        },
        prompt: {
          ar: "حدد RTO/RPO لدفع وكتالوج وبرر كلفة.",
          en: "Set RTO/RPO for payments/catalog, justify cost.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'payments':('15m','1m'),'catalog':('4h','1h')})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تمرين استعادة",
          en: "Exercise: restore drill",
        },
        prompt: {
          ar: "خطة تمرين استعادة بقياس وتحقق.",
          en: "Restore drill plan with measurement/verification.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['isolated restore','checks','timing','gaps'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف RTO وRPO وربطهما بكلفة.",
      "تصميم نسخ احتياطي واستعادة مجربة.",
      "تحويل منطقة Failover بمعايير.",
      "حماية سلامة بيانات أثناء كارثة.",
      "تمرين استعادة دوري موثق.",
    ],
    takeawaysEn: [
      "Define RTO/RPO and link to cost.",
      "Design backup and tested restore.",
      "Region failover with criteria.",
      "Protect data integrity in disaster.",
      "Periodic documented restore drill.",
    ],
    glossary: [
      {
        term: "RTO",
        definition: {
          ar: "أقصى زمن توقف مقبول.",
          en: "Max acceptable downtime.",
        },
      },
      {
        term: "RPO",
        definition: {
          ar: "أقصى فقد بيانات مقبول.",
          en: "Max acceptable data loss.",
        },
      },
      {
        term: "Failover",
        definition: {
          ar: "تحويل لمنطقة احتياطية.",
          en: "Switch to backup region.",
        },
      },
      {
        term: "Split-brain",
        definition: {
          ar: "كتابة مزدوجة متضاربة.",
          en: "Conflicting dual writes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(['restore','verify checksums','measure RTO','document gaps'])",
    quiz: [
      {
        questionAr: "RPO خمس دقائق ونسخ ساعي؟",
        questionEn: "RPO 5 min, hourly backup?",
        optionsAr: ["هدف منكسر بتصميم", "ممتاز", "أسرع", "بلا معنى"],
        optionsEn: [
          "Target broken by design",
          "Excellent",
          "Faster",
          "Meaningless",
        ],
        answer: 0,
        explanationAr: "فقد محتمل ساعة.",
        explanationEn: "Potential hour loss.",
      },
      {
        questionAr: "نسخة لم تُستعد أبدًا؟",
        questionEn: "Backup never restored?",
        optionsAr: ["خطة كاملة", "أمل لا خطة", "أمان قصوى", "مطلوبة"],
        optionsEn: [
          "Complete plan",
          "Hope, not plan",
          "Peak safety",
          "Required",
        ],
        answer: 1,
        explanationAr: "اختبر الاستعادة دوريًا.",
        explanationEn: "Test restore periodically.",
      },
      {
        questionAr: "منطقتان تكتبان معًا بلا عزل؟",
        questionEn: "Two regions writing without fencing?",
        optionsAr: [
          "توافر مثالي",
          "نسخ سليم",
          "Split-brain بيانات متضاربة",
          "كاش",
        ],
        optionsEn: [
          "Perfect availability",
          "Sound replication",
          "Split-brain conflicting data",
          "Cache",
        ],
        answer: 2,
        explanationAr: "اعزل القديمة أولًا.",
        explanationEn: "Fence old first.",
      },
      {
        questionAr: "استعادة دفع سريعة ببيانات مشكوك؟",
        questionEn: "Fast payment restore, doubtful data?",
        optionsAr: [
          "سرعة أولًا دائمًا",
          "تجاهل مطابقة",
          "فتح كامل فورًا",
          "سلامة مال قبل سرعة",
        ],
        optionsEn: [
          "Speed always first",
          "Skip reconciliation",
          "Open fully now",
          "Money integrity before speed",
        ],
        answer: 3,
        explanationAr: "تحقق ومطابقة أولًا.",
        explanationEn: "Verify and reconcile first.",
      },
    ],
  },
  {
    slug: "sre-security-access-secrets",
    titleAr: "أمن في SRE: أقل امتياز وأسرار وتدقيق واعتماديات",
    titleEn: "Security in SRE: least privilege, secrets, audit, dependencies",
    summaryAr:
      "موثوقية بلا أمن وهم: صلاحيات ضيقة، أسرار مدارة، تدقيق، تحديث اعتماديات، واستجابة أمنية ضمن حوادث.",
    summaryEn:
      "Reliability without security is illusion: narrow permissions, managed secrets, audit, dependency updates, security response within incidents.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/reliable-product-launches/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تطبيق أقل امتياز على بشر وخدمات.",
      "إدارة أسرار وتدويرها بلا Git.",
      "تدقيق إجراءات حساسة وسجلات.",
      "تحديث اعتماديات وثغرات بانتظام.",
      "دمج حادثة أمنية في إدارة حوادث.",
    ],
    objectivesEn: [
      "Apply least privilege to humans and services.",
      "Manage/rotate secrets without Git.",
      "Audit sensitive actions and logs.",
      "Update dependencies/vulnerabilities regularly.",
      "Integrate security incident into incident management.",
    ],
    explanationAr: [
      "أقل امتياز (Least Privilege): كل بشر وخدمة صلاحيات حاجته فقط ولوقت الحاجة. صلاحية واسعة دائمة تحول خطأ أو اختراقًا صغيرًا لكارثة شاملة.",
      "أسرار (Secrets) في مدير أسرار بتدوير دوري ووصول مدقق، لا في كود أو Git أو سجلات. سر مسرب يُدوّر فورًا؛ حذف سطر لا يكفي.",
      "سجل تدقيق (Audit Log) من فعل ماذا ومتى لإجراءات حساسة، محمي من تعديل المنفذين. بلا تدقيق تحقيق أمني تخمين.",
      "اعتماديات قديمة ثغرات معروفة؛ تحديث منتظم صغير أأمن من قفزة سنوية. حادثة أمنية حادثة موثوقية بقيادة مشتركة وحفظ أدلة واتصال قانوني.",
    ],
    explanationEn: [
      "Least privilege: each human/service only needed permissions for needed time. Broad permanent permission turns small error or breach into total catastrophe.",
      "Secrets in a secret manager with rotation and audited access, not code/Git/logs. Leaked secret rotates immediately; deleting line insufficient.",
      "Audit log of who did what when for sensitive actions, protected from actor modification. Without audit, security investigation is guessing.",
      "Old dependencies are known vulnerabilities; small regular updates safer than yearly leap. Security incident is reliability incident with joint leadership, evidence preservation, legal communication.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "نفحص صلاحية واسعة.",
            "(1) صلاحيات خدمة. (2) وجود admin إنذار أقل امتياز.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Check overly broad permission.",
            "(1) Service permissions. (2) Admin presence violates least privilege.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'perms = ["read", "write", "admin"]\nprint("too broad" if "admin" in perms else "ok")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "too broad",
        },
      },
      {
        title: {
          ar: "وصول مؤقت مبرر",
          en: "Justified temporary access",
        },
        paragraphs: {
          ar: [
            "صلاحية إنتاج بطلب وموافقة ومدة ساعة وتدقيق، تنتهي تلقائيًا. راحة دائمة ليست مبرر مخاطرة دائمة.",
          ],
          en: [
            "Production permission by request, approval, one-hour duration, audit, auto-expiry. Permanent convenience does not justify permanent risk.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print({'access':'prod','hours':1,'approved':True,'audited':True})",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "{'access': 'prod', 'hours': 1, 'approved': True, 'audited': True}",
        },
      },
      {
        title: {
          ar: "تحديث اعتماديات صغير منتظم",
          en: "Small regular dependency updates",
        },
        paragraphs: {
          ar: [
            "تحديث أسبوعي باختبارات ونشر تدريجي يكشف كسرًا صغيرًا مبكرًا؛ تأجيل سنة يجمع ثغرات وكسرًا عملاقًا معًا.",
          ],
          en: [
            "Weekly update with tests and gradual deploy reveals small breakage early; year delay piles vulnerabilities and giant breakage together.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(['scan','update small','test','canary'])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['scan', 'update small', 'test', 'canary']",
        },
        table: {
          title: {
            ar: "قرار: صلاحية كيف؟",
            en: "Decision: permission how?",
          },
          headers: {
            ar: ["الحاجة", "الصلاحية", "لماذا"],
            en: ["Need", "Permission", "Why"],
          },
          rows: [
            {
              cellsAr: ["قراءة لوحات", "قراءة فقط", "لا تعديل"],
              cellsEn: ["Read dashboards", "Read-only", "No modification"],
            },
            {
              cellsAr: ["إصلاح حادثة", "مؤقتة مدققة", "وقت حاجة فقط"],
              cellsEn: [
                "Fix incident",
                "Temporary audited",
                "Only when needed",
              ],
            },
            {
              cellsAr: ["خدمة دفع", "أسرار دفع فقط", "عزل نطاق"],
              cellsEn: [
                "Payments service",
                "Payment secrets only",
                "Scope isolation",
              ],
            },
            {
              cellsAr: ["حذف إنتاج", "موافقة مزدوجة", "لا رجعة فيه"],
              cellsEn: ["Delete production", "Dual approval", "Irreversible"],
            },
          ],
        },
      },
      {
        title: {
          ar: "أقل امتياز في تشغيل: صلاحية بمهمة ووقت",
          en: "Least privilege in operations: permission by task and time",
        },
        paragraphs: {
          ar: [
            "أقل امتياز: كل إنسان وخدمة بأضيق صلاحية لمهمته ولأقصر وقت. مهندس ينشر لا يحتاج حذف قاعدة إنتاج، وخدمة تقرأ كتالوجًا لا تحتاج كتابة مدفوعات. صلاحية طارئة مؤقتة بطلب وموافقة وسجل وانتهاء آلي خير من صلاحية دائمة واسعة تسرق أو تخطئ. في الكود فحص صلاحيات خدمة مقابل حاجتها؛ فائض صلاحية سطح هجوم وخطأ. وراجع صلاحيات دوريًا، فتراكم وصول مشاريع منتهية ثغرة صامتة.",
            "وأسرار بخزنة تدور آليًا ولا تسكن كودًا أو سجلات أو تذاكر، وتسريب سر يعني تدويرًا فوريًا لا حذف سطر من تاريخ مستودع فقط. وسجل تدقيق لمن فعل ماذا متى في إنتاج، محمي من تعديل فاعليه. واعتماديات محدثة بفحص ثغرات، فمكتبة قديمة باب معروف. أمن تشغيل وموثوقية متلازمان؛ حادثة أمنية أخطر حوادث موثوقية، وضوابطها جزء دليل تشغيل لا مشروع جانبي.",
          ],
          en: [
            "Least privilege: every human and service with the narrowest permission for its task and shortest time. An engineer who deploys does not need deleting a production database, and a service reading a catalog does not need writing payments. Temporary emergency permission with request, approval, log, and automatic expiry beats broad permanent permission that gets stolen or errs. The code checks service permissions against its need; excess permission is attack and error surface. Review permissions periodically, because accumulated access from finished projects is a silent hole.",
            "Secrets in a vault rotating automatically, never living in code, logs, or tickets, and a leaked secret means immediate rotation, not just deleting a line from repository history. An audit log of who did what when in production, protected from modification by its actors. Dependencies updated with vulnerability scanning, because an old library is a known door. Operations security and reliability are intertwined; a security incident is the most dangerous reliability incident, and its controls are part of the runbook, not a side project.",
          ],
        },
        code: {
          language: "python",
          snippet: "needed = {\"catalog:read\", \"orders:write\"}\ngranted = {\"catalog:read\", \"orders:write\", \"payments:write\", \"db:delete\"}\nexcess = granted - needed\nprint(\"needed:\", sorted(needed))\nprint(\"excess permissions to remove:\", sorted(excess))",
          explanation: {
            ar: "مقارنة صلاحيات ممنوحة بحاجة فعلية تكشف فائضًا خطيرًا كحذف قاعدة وكتابة مدفوعات لخدمة متجر عادية.",
            en: "Comparing granted permissions with actual need reveals dangerous excess like database deletion and payment writing for an ordinary store service.",
          },
          expectedOutput: "needed: ['catalog:read', 'orders:write']\nexcess permissions to remove: ['db:delete', 'payments:write']",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: admin للجميع",
          en: "Mistake: admin for everyone",
        },
        body: {
          ar: "خطأ صغير كارثة شاملة.",
          en: "Small error, total catastrophe.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر في Git",
          en: "Mistake: secret in Git",
        },
        body: {
          ar: "مسرب ولو حُذف.",
          en: "Leaked even if deleted.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث سنوي عملاق",
          en: "Mistake: giant yearly update",
        },
        body: {
          ar: "ثغرات وكسر متراكم.",
          en: "Piled vulnerabilities/breakage.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراجعة صلاحيات",
          en: "Exercise: permission review",
        },
        prompt: {
          ar: "راجع صلاحيات خدمة وضيّقها لحاجتها.",
          en: "Review service permissions, narrow to need.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['read orders','write payments','no admin'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدوير سر",
          en: "Exercise: secret rotation",
        },
        prompt: {
          ar: "خطة تدوير سر مسرب بلا توقف خدمة.",
          en: "Rotate leaked secret without downtime plan.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['new secret','deploy','verify','revoke old'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تطبيق أقل امتياز على بشر وخدمات.",
      "إدارة أسرار وتدويرها بلا Git.",
      "تدقيق إجراءات حساسة وسجلات.",
      "تحديث اعتماديات وثغرات بانتظام.",
      "دمج حادثة أمنية في إدارة حوادث.",
    ],
    takeawaysEn: [
      "Apply least privilege to humans and services.",
      "Manage/rotate secrets without Git.",
      "Audit sensitive actions and logs.",
      "Update dependencies/vulnerabilities regularly.",
      "Integrate security incident into incident management.",
    ],
    glossary: [
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز لازم.",
          en: "Minimum necessary permission.",
        },
      },
      {
        term: "Secret manager",
        definition: {
          ar: "مدير أسرار مدقق.",
          en: "Audited secret store.",
        },
      },
      {
        term: "Audit log",
        definition: {
          ar: "سجل من فعل ماذا.",
          en: "Who-did-what record.",
        },
      },
      {
        term: "Dependency",
        definition: {
          ar: "مكتبة خارجية معتمدة.",
          en: "External library relied on.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(['scan','update small','test','canary'])",
    quiz: [
      {
        questionAr: "خدمة تقارير بصلاحية admin؟",
        questionEn: "Reports service with admin?",
        optionsAr: ["انتهاك أقل امتياز", "كفاءة", "مطلوب", "آمن"],
        optionsEn: [
          "Least-privilege violation",
          "Efficiency",
          "Required",
          "Safe",
        ],
        answer: 0,
        explanationAr: "حاجة قراءة فقط.",
        explanationEn: "Read need only.",
      },
      {
        questionAr: "سر إنتاج في Git؟",
        questionEn: "Production secret in Git?",
        optionsAr: [
          "حذف سطر يكفي",
          "تدوير فوري ثم تنظيف",
          "تجاهل خاص",
          "إعادة تسمية",
        ],
        optionsEn: [
          "Delete line suffices",
          "Rotate now, then clean",
          "Ignore if private",
          "Rename",
        ],
        answer: 1,
        explanationAr: "مسرب بمجرد دخوله.",
        explanationEn: "Leaked once entered.",
      },
      {
        questionAr: "اعتماديات بلا تحديث سنة؟",
        questionEn: "Dependencies unupdated a year?",
        optionsAr: [
          "استقرار مثالي",
          "أمان أعلى",
          "ثغرات معروفة وكسر متراكم",
          "لا أثر",
        ],
        optionsEn: [
          "Perfect stability",
          "Higher security",
          "Known vulns, piled breakage",
          "No effect",
        ],
        answer: 2,
        explanationAr: "صغير منتظم أأمن.",
        explanationEn: "Small regular safer.",
      },
      {
        questionAr: "حذف إنتاج بلا تدقيق؟",
        questionEn: "Production deletion without audit?",
        optionsAr: [
          "أسرع وأفضل",
          "خصوصية",
          "مطلوب",
          "تحقيق مستحيل ومساءلة غائبة",
        ],
        optionsEn: [
          "Faster and better",
          "Privacy",
          "Required",
          "Investigation impossible, no accountability",
        ],
        answer: 3,
        explanationAr: "تدقيق إجراءات حساسة.",
        explanationEn: "Audit sensitive actions.",
      },
    ],
  },
  {
    slug: "reliability-cost-finops-tradeoffs",
    titleAr: "كلفة الموثوقية وFinOps: مقايضات تسعة إضافية وسعة وكلفة حادثة",
    titleEn:
      "Reliability cost and FinOps: extra-nine trade-offs, capacity, incident cost",
    summaryAr:
      "كل تسعة بثمن: حساب كلفة توقف وسعة فائضة وموثوقية زائدة، وقرار استثمار بعائد مستخدم.",
    summaryEn:
      "Every nine has a price: downtime cost, excess capacity, over-reliability, investment decisions by user return.",
    duration: "100 دقيقة",
    source: "https://sre.google/sre-book/service-level-objectives/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "حساب كلفة ساعة توقف متجر.",
      "مقارنة كلفة تسعة إضافية بفائدتها.",
      "كشف هدر سعة وموارد خاملة.",
      "ربط ميزانية خطأ بقرارات إنفاق.",
      "عرض مقايضة موثوقية لإدارة بأرقام.",
    ],
    objectivesEn: [
      "Compute store downtime hour cost.",
      "Compare extra nine cost vs benefit.",
      "Find capacity waste/idle resources.",
      "Link error budget to spending decisions.",
      "Present reliability trade-off to leadership in numbers.",
    ],
    explanationAr: [
      "كلفة توقف: مبيعات ضائعة، تعويضات، دعم، سمعة. ساعة دفع معطل في ذروة قد تكلف أكثر من سنة سعة إضافية؛ بلا رقم قرار الموثوقية رأي.",
      "تسعة إضافية من 99.9 إلى 99.99 تقلل توقفًا مسموحًا من 43 إلى 4 دقائق شهريًا وتتطلب مناطق ونسخًا ومناوبة أشد. إن لم يلاحظ مستخدم أو عقد، استثمر في ميزة.",
      "هدر سعة: خوادم خاملة، تخزين قديم، بيئات اختبار تعمل ليلًا. FinOps يربط كلفة سحابة بمالك وخدمة وقيمة، وينبه شذوذ إنفاق كحادثة.",
      "موثوقية زائدة عن حاجة رحلة ثانوية هدر؛ توصيات بهدف دفع نفسه مال محروق. درّج أهدافًا بأثر رحلة كما تعلمت.",
    ],
    explanationEn: [
      "Downtime cost: lost sales, refunds, support, reputation. Peak payment outage hour may cost more than a year of extra capacity; without numbers reliability decisions are opinions.",
      "Extra nine 99.9 to 99.99 cuts allowed downtime 43 to 4 minutes monthly, requiring regions, replication, stricter on-call. If no user or contract notices, invest in features.",
      "Capacity waste: idle servers, old storage, test envs running nights. FinOps ties cloud cost to owner, service, value, alerts spending anomalies like incidents.",
      "Over-reliability for secondary journey wastes; recommendations at payments target burns money. Tier targets by journey impact as learned.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "كلفة ساعة توقف.",
            "(1) مبيعات ساعة ذروة. (2) توقف دفع يفقدها تقريبًا.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Downtime hour cost.",
            "(1) Peak hour sales. (2) Payment outage loses roughly that.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sales_per_hour = 20000\nprint("lost per hour:", sales_per_hour)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "lost per hour: 20000",
        },
      },
      {
        title: {
          ar: "مقايضة تسعة",
          en: "Nine trade-off",
        },
        paragraphs: {
          ar: [
            "منطقة ثانية 8000 شهريًا تقلل توقفًا متوقعًا ساعتين سنويًا بقيمة 40000: عائد واضح. أرقام تقرر لا حماس.",
          ],
          en: [
            "Second region 8000/month cuts expected downtime two hours yearly worth 40000: clear return. Numbers decide, not enthusiasm.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "cost=8000*12; saved=40000\nprint('invest' if saved>cost else 'skip',cost,saved)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "skip 96000 40000",
        },
      },
      {
        title: {
          ar: "هدر خامل",
          en: "Idle waste",
        },
        paragraphs: {
          ar: [
            "بيئات اختبار ليلًا وخوادم 5% استخدام: إطفاء مجدول وتصغير حجم يوفر بلا أثر مستخدم. راجع شهريًا بمالك.",
          ],
          en: [
            "Test envs at night, servers 5% used: scheduled shutdown and rightsizing save with no user impact. Review monthly by owner.",
          ],
        },
        code: {
          language: "python",
          snippet: "idle=12; each=100\nprint('waste/month',idle*each)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "waste/month 1200",
        },
        table: {
          title: {
            ar: "قرار: استثمار موثوقية؟",
            en: "Decision: reliability investment?",
          },
          headers: {
            ar: ["الحالة", "القرار", "لماذا"],
            en: ["Situation", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: ["كلفة توقف > كلفة منع", "استثمر", "عائد موجب"],
              cellsEn: [
                "Downtime cost > prevention",
                "Invest",
                "Positive return",
              ],
            },
            {
              cellsAr: ["هدف فوق ملاحظة مستخدم", "خفف هدفًا", "هدر"],
              cellsEn: ["Target above user notice", "Lower target", "Waste"],
            },
            {
              cellsAr: ["موارد خاملة", "صغّر/أطفئ", "توفير بلا أثر"],
              cellsEn: [
                "Idle resources",
                "Rightsize/shutdown",
                "Save, no impact",
              ],
            },
            {
              cellsAr: ["رحلة مال حرجة", "موثوقية عالية", "أثر قصوى"],
              cellsEn: [
                "Critical money journey",
                "High reliability",
                "Maximum impact",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كلفة تسعة إضافية مقابل خسارة توقف",
          en: "Cost of an extra nine versus downtime loss",
        },
        paragraphs: {
          ar: [
            "موثوقية أشد تكلف بنية ومناوبة وهندسة، وتوقف يكلف مبيعات وثقة وعقودًا. قرار رشيد يقارن كلفة تقليل توقف متوقع بخسارة التوقف نفسه. في الكود حساب خسارة سنوية عند مستويي توافر وكلفة ترقية؛ إن وفرت ترقية خسارة أكبر من كلفتها فهي استثمار، وإلا فمال يصرف على ميزة أو موثوقية أخرى أجدى. أرقام تقريبية صادقة خير من دقة وهمية أو قرار بانطباع.",
            "وFinOps في موثوقية: سعة خاملة احتياطية لها كلفة واعية، وبيئات اختبار تنطفئ ليلًا، وتخزين سجلات باحتفاظ متدرج. لكن تقشف يكسر هدف موثوقية اقتصاد كاذب؛ حادثة واحدة قد تلتهم وفورات سنة. اعرض كلفة لكل خدمة وهدفها معًا في مراجعة دورية، فيرى عمل مقايضة بوعي. موثوقية مثلى ليست أقصى ممكن بل أنسب لخسارة وكلفة وثقة مستخدم.",
          ],
          en: [
            "Stricter reliability costs infrastructure, on-call, and engineering, and downtime costs sales, trust, and contracts. A rational decision compares the cost of reducing expected downtime with the downtime loss itself. The code calculates annual loss at two availability levels and upgrade cost; if an upgrade saves loss greater than its cost it is investment, otherwise money spent on a feature or other reliability is worthier. Honest approximate numbers beat illusory precision or impression-based decisions.",
            "FinOps in reliability: idle reserve capacity has a conscious cost, test environments switch off at night, and log storage has tiered retention. But austerity breaking a reliability objective is false economy; one incident may devour a year's savings. Show cost per service and its objective together in periodic review, so business sees the tradeoff consciously. Optimal reliability is not maximum possible but most suitable for loss, cost, and user trust.",
          ],
        },
        code: {
          language: "python",
          snippet: "loss_per_hour = 4000  # $\nhours_year = 365 * 24\nfor avail in [0.999, 0.9999]:\n    down_h = hours_year * (1 - avail)\n    print(f\"{avail:.2%}: {down_h:.1f} h/year down, loss ${down_h*loss_per_hour:,.0f}\")\nprint(\"upgrade cost $60,000/year vs saved loss: decide by numbers\")",
          explanation: {
            ar: "خسارة توقف سنوية عند مستويي توافر تقارن بكلفة ترقية، فيصبح تسعة إضافية قرار استثمار لا شعار جودة.",
            en: "Annual downtime loss at two availability levels compared with upgrade cost, making an extra nine an investment decision, not a quality slogan.",
          },
          expectedOutput: "99.90%: 8.8 h/year down, loss $35,040\n99.99%: 0.9 h/year down, loss $3,504\nupgrade cost $60,000/year vs saved loss: decide by numbers",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موثوقية قصوى لكل شيء",
          en: "Mistake: max reliability everywhere",
        },
        body: {
          ar: "مال محروق بلا ملاحظة.",
          en: "Burned money unnoticed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توفير يسبب حادثة ذروة",
          en: "Mistake: saving causing peak incident",
        },
        body: {
          ar: "رخيص غالٍ.",
          en: "Cheap is expensive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلفة بلا مالك",
          en: "Mistake: cost without owner",
        },
        body: {
          ar: "هدر لا يُراجع.",
          en: "Waste unreviewed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كلفة حادثة",
          en: "Exercise: incident cost",
        },
        prompt: {
          ar: "احسب كلفة توقف دفع 3 ساعات ذروة ودعم وتعويض.",
          en: "Compute 3h peak payment outage plus support/refunds.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(3*20000+5000)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هدر سحابة",
          en: "Exercise: cloud waste",
        },
        prompt: {
          ar: "قائمة هدر محتمل وتوفير شهري مقدر.",
          en: "List likely waste and estimated monthly saving.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'idle':1200,'old_storage':300,'test_nights':800})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حساب كلفة ساعة توقف متجر.",
      "مقارنة كلفة تسعة إضافية بفائدتها.",
      "كشف هدر سعة وموارد خاملة.",
      "ربط ميزانية خطأ بقرارات إنفاق.",
      "عرض مقايضة موثوقية لإدارة بأرقام.",
    ],
    takeawaysEn: [
      "Compute store downtime hour cost.",
      "Compare extra nine cost vs benefit.",
      "Find capacity waste/idle resources.",
      "Link error budget to spending decisions.",
      "Present reliability trade-off to leadership in numbers.",
    ],
    glossary: [
      {
        term: "FinOps",
        definition: {
          ar: "إدارة كلفة سحابة بقيمة.",
          en: "Cloud cost by value.",
        },
      },
      {
        term: "Downtime cost",
        definition: {
          ar: "كلفة توقف مبيعات وسمعة.",
          en: "Outage sales/reputation cost.",
        },
      },
      {
        term: "Rightsizing",
        definition: {
          ar: "تصغير مورد لحاجته.",
          en: "Sizing resource to need.",
        },
      },
      {
        term: "Trade-off",
        definition: {
          ar: "مقايضة كلفة وفائدة.",
          en: "Cost-benefit exchange.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "idle=12; each=100\nprint('waste/month',idle*each)",
    quiz: [
      {
        questionAr: "توصيات بهدف دفع 99.99؟",
        questionEn: "Recommendations at payments 99.99?",
        optionsAr: ["موثوقية زائدة مهدرة", "مثالي", "مطلوب قانونًا", "مجاني"],
        optionsEn: [
          "Wasteful over-reliability",
          "Ideal",
          "Legally required",
          "Free",
        ],
        answer: 0,
        explanationAr: "درّج بأثر رحلة.",
        explanationEn: "Tier by journey impact.",
      },
      {
        questionAr: "منع يكلف أكثر من توقف متوقع؟",
        questionEn: "Prevention costs more than expected downtime?",
        optionsAr: [
          "استثمر حماسًا",
          "لا تستثمر أو خفف هدفًا",
          "اخف أرقامًا",
          "ارفع هدفًا",
        ],
        optionsEn: [
          "Invest enthusiastically",
          "Do not invest or lower target",
          "Hide numbers",
          "Raise target",
        ],
        answer: 1,
        explanationAr: "عائد يقرر.",
        explanationEn: "Return decides.",
      },
      {
        questionAr: "خوادم 5% استخدام دائمًا؟",
        questionEn: "Servers always 5% used?",
        optionsAr: ["موثوقية قصوى", "تجاهل", "تصغير أو إطفاء مجدول", "مضاعفة"],
        optionsEn: [
          "Peak reliability",
          "Ignore",
          "Rightsize or scheduled shutdown",
          "Double them",
        ],
        answer: 2,
        explanationAr: "هدر خامل.",
        explanationEn: "Idle waste.",
      },
      {
        questionAr: "كلفة سحابة بلا مالك؟",
        questionEn: "Cloud cost without owner?",
        optionsAr: ["كفاءة", "أمان", "مطلوب", "هدر لا يُراجع"],
        optionsEn: ["Efficiency", "Security", "Required", "Unreviewed waste"],
        answer: 3,
        explanationAr: "مالك وقيمة لكل كلفة.",
        explanationEn: "Owner and value per cost.",
      },
    ],
  },
  {
    slug: "sre-org-prr-engagement",
    titleAr: "تنظيم SRE ومراجعة جاهزية إنتاج (PRR) ونماذج انخراط ومهنة",
    titleEn:
      "SRE organization, production readiness review, engagement models, career",
    summaryAr:
      "كيف تعمل SRE مع فرق منتج: مراجعة جاهزية قبل إطلاق، نماذج انخراط، حدود مناوبة، وخارطة مهنة.",
    summaryEn:
      "How SRE works with product teams: readiness review before launch, engagement models, on-call boundaries, career roadmap.",
    duration: "110 دقيقة",
    source: "https://sre.google/sre-book/engaging-with-sre/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "تنفيذ مراجعة جاهزية إنتاج PRR.",
      "اختيار نموذج انخراط SRE مناسب.",
      "وضع حدود مناوبة وملكية خدمة.",
      "قياس صحة SRE: Toil وحوادث ورضا.",
      "رسم خارطة مهارة ومهنة SRE.",
    ],
    objectivesEn: [
      "Run production readiness review.",
      "Choose suitable SRE engagement model.",
      "Set on-call and service ownership boundaries.",
      "Measure SRE health: toil, incidents, satisfaction.",
      "Map SRE skill/career roadmap.",
    ],
    explanationAr: [
      "مراجعة جاهزية إنتاج (PRR) قبل إطلاق خدمة: SLO ومراقبة وتنبيهات وكتيبات وسعة واستعادة وأمن ومالك مناوبة. خدمة بلا جاهزية لا تُطلق أو تُطلق بمخاطرة موقعة.",
      "نماذج انخراط: SRE مضمن في فريق منتج، استشاري لفرق كثيرة، أو مالك منصة موثوقية. اختيار بحجم ونضج وخطورة خدمة، لا قالب واحد للجميع.",
      "ملكية خدمة لفريق بنائها غالبًا (You build it, you run it) بمساعدة SRE؛ مناوبة بلا سلطة تغيير عقاب لا هندسة. SRE لا يكون مكب حوادث كل الفرق.",
      "صحة SRE تقاس: نسبة Toil، إيقاظات، زمن استعادة، إجراءات مغلقة، رضا فرق. فريق SRE محترق بمناوبة لا يبني موثوقية.",
    ],
    explanationEn: [
      "Production readiness review before launch: SLO, monitoring, alerts, runbooks, capacity, recovery, security, on-call owner. Unready service does not launch, or launches with signed risk.",
      "Engagement models: SRE embedded in product team, consultant to many teams, or reliability platform owner. Choose by size, maturity, service criticality—no one template.",
      "Service ownership usually with building team (you build it, you run it) aided by SRE; on-call without change authority is punishment, not engineering. SRE must not be every team's incident dump.",
      "SRE health measured: toil share, wake-ups, restore time, closed actions, team satisfaction. Burned-out SRE on-call builds no reliability.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة جاهزية مختصرة.",
            "(1) فحوص جاهزية أساسية. (2) عددها ستة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Short readiness checklist.",
            "(1) Core readiness checks. (2) Six checks.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'checks = ["SLO","alerts","runbook","capacity","backup","owner"]\nprint(len(checks), "PRR checks")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "6 PRR checks",
        },
      },
      {
        title: {
          ar: "PRR خدمة دفع جديدة",
          en: "New payments PRR",
        },
        paragraphs: {
          ar: [
            "SLO معرّف، تنبيه احتراق مجرب، كتيب مزود، اختبار حمل ذروة، استعادة مجربة، مالك مناوبة. نقص واحد يؤجل إطلاقًا أو مخاطرة موقعة إدارة.",
          ],
          en: [
            "SLO defined, burn alert tested, provider runbook, peak load test, tested restore, on-call owner. One gap delays launch or leadership-signed risk.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "ready={'slo':True,'alerts':True,'restore':False}\nprint('launch' if all(ready.values()) else 'not ready')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "not ready",
        },
      },
      {
        title: {
          ar: "نموذج انخراط",
          en: "Engagement model",
        },
        paragraphs: {
          ar: [
            "خدمة مال حرجة نامية: SRE مضمن. عشر خدمات ناضجة: استشاري ومنصة. ملاءمة سياق لا موضة تنظيمية.",
          ],
          en: [
            "Critical growing money service: embedded SRE. Ten mature services: consultant and platform. Context fit, not org fashion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print({'critical growing':'embedded','many mature':'consulting+platform'})",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "{'critical growing': 'embedded', 'many mature': 'consulting+platform'}",
        },
        table: {
          title: {
            ar: "قرار: نموذج انخراط",
            en: "Decision: engagement model",
          },
          headers: {
            ar: ["السياق", "النموذج", "لماذا"],
            en: ["Context", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: ["خدمة حرجة نامية", "مضمن", "عمق يومي"],
              cellsEn: ["Critical growing service", "Embedded", "Daily depth"],
            },
            {
              cellsAr: ["خدمات ناضجة كثيرة", "استشاري/منصة", "رافعة واسعة"],
              cellsEn: [
                "Many mature services",
                "Consulting/platform",
                "Wide leverage",
              ],
            },
            {
              cellsAr: ["فريق بلا خبرة تشغيل", "مضمن مؤقتًا", "بناء قدرة"],
              cellsEn: [
                "Team no ops experience",
                "Temporarily embedded",
                "Build capability",
              ],
            },
            {
              cellsAr: ["أدوات موثوقية مشتركة", "منصة", "توحيد ورافعة"],
              cellsEn: [
                "Shared reliability tools",
                "Platform",
                "Standardize/leverage",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراجعة جاهزية إنتاج قبل إطلاق لا بعده",
          en: "Production readiness review before launch, not after",
        },
        paragraphs: {
          ar: [
            "مراجعة جاهزية إنتاج PRR قائمة تحقق قبل إطلاق خدمة: هدف موثوقية ولوحة وتنبيهات ودليل تشغيل ونسخ واستعادة مجربة وسعة وصلاحيات ومناوبة مالكة. في الكود تقييم جاهزية ببنود؛ بند ناقص كاستعادة غير مجربة يوقف إطلاقًا أو يقبل مخاطرة بتوقيع مالك عمل لا صمت مهندس. مراجعة مبكرة أثناء بناء أرخص من اكتشاف غياب تنبيه في أول عطل ليلي.",
            "ونماذج انخراط SRE: فريق مركزي يبني منصات وأدوات، أو مدمج مع منتج، أو استشاري بمراجعات. اختيار بحجم ونضج، وهدف دائم نقل ملكية موثوقية لفريق منتج لا اعتماد أبدي على أبطال مركزيين. ومهنة SRE تجمع برمجة وأنظمة وقياسًا وتواصل حادثة؛ ابنها بمشاريع تشغيل حقيقية ومراجعات ما بعد حادثة موثقة. تنظيم ناجح يقاس بموثوقية منتجات وسرعة فرقها، لا بعدد مهندسي SRE.",
          ],
          en: [
            "A production readiness review PRR is a checklist before launching a service: reliability objective, dashboard, alerts, runbook, tested backup and restore, capacity, permissions, and owning on-call. The code evaluates readiness by items; a missing item like untested restore stops launch or accepts risk with a business owner's signature, not an engineer's silence. Early review during building is cheaper than discovering missing alerting in the first night outage.",
            "SRE engagement models: a central team building platforms and tools, embedded with a product, or consulting with reviews. Choice by size and maturity, with a permanent goal of transferring reliability ownership to the product team, not eternal dependence on central heroes. The SRE profession combines programming, systems, measurement, and incident communication; build it with real operations projects and documented postmortems. Successful organization is measured by product reliability and team speed, not SRE headcount.",
          ],
        },
        code: {
          language: "python",
          snippet: "checklist = {\"SLO defined\": True, \"dashboard\": True, \"alerts tested\": True,\n             \"runbook\": True, \"restore drilled\": False, \"on-call owner\": True}\nmissing = [k for k, ok in checklist.items() if not ok]\nprint(f\"ready {sum(checklist.values())}/{len(checklist)}\")\nprint(\"missing:\", missing)\nprint(\"verdict:\", \"LAUNCH\" if not missing else \"HOLD or signed risk acceptance\")",
          explanation: {
            ar: "قائمة جاهزية ببند استعادة ناقص توقف إطلاقًا أو تتطلب قبول مخاطرة موقّعًا، لا إطلاقًا بأمل.",
            en: "A readiness checklist with a missing restore item holds launch or requires signed risk acceptance, not launching on hope.",
          },
          expectedOutput: "ready 5/6\nmissing: ['restore drilled']\nverdict: HOLD or signed risk acceptance",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SRE مكب حوادث",
          en: "Mistake: SRE as incident dump",
        },
        body: {
          ar: "احتراق بلا سلطة تغيير.",
          en: "Burnout without change authority.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق بلا PRR",
          en: "Mistake: launch without PRR",
        },
        body: {
          ar: "فجوات تظهر في حادثة.",
          en: "Gaps appear in incident.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مناوبة بلا تعويض/حد",
          en: "Mistake: on-call no compensation/limit",
        },
        body: {
          ar: "رحيل وإرهاق.",
          en: "Attrition and fatigue.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: PRR",
          en: "Exercise: PRR",
        },
        prompt: {
          ar: "قائمة جاهزية خدمة جديدة بحالة كل بند.",
          en: "Readiness checklist with status per item.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print({'slo':'ok','alerts':'ok','restore':'missing'})",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج انخراط",
          en: "Exercise: engagement model",
        },
        prompt: {
          ar: "اختر نموذجًا لسياقين وبرر.",
          en: "Choose model for two contexts, justify.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['embedded critical','platform many'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنفيذ مراجعة جاهزية إنتاج PRR.",
      "اختيار نموذج انخراط SRE مناسب.",
      "وضع حدود مناوبة وملكية خدمة.",
      "قياس صحة SRE: Toil وحوادث ورضا.",
      "رسم خارطة مهارة ومهنة SRE.",
    ],
    takeawaysEn: [
      "Run production readiness review.",
      "Choose suitable SRE engagement model.",
      "Set on-call and service ownership boundaries.",
      "Measure SRE health: toil, incidents, satisfaction.",
      "Map SRE skill/career roadmap.",
    ],
    glossary: [
      {
        term: "PRR",
        definition: {
          ar: "مراجعة جاهزية إنتاج.",
          en: "Production readiness review.",
        },
      },
      {
        term: "Embedded SRE",
        definition: {
          ar: "SRE مضمن بفريق منتج.",
          en: "SRE inside product team.",
        },
      },
      {
        term: "You build it you run it",
        definition: {
          ar: "بانٍ يشغّل خدمته.",
          en: "Builder operates service.",
        },
      },
      {
        term: "Engagement model",
        definition: {
          ar: "نموذج انخراط SRE.",
          en: "SRE working model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print({'critical growing':'embedded','many mature':'consulting+platform'})",
    quiz: [
      {
        questionAr: "خدمة بلا كتيب ولا مالك مناوبة؟",
        questionEn: "Service no runbook/on-call owner?",
        optionsAr: ["غير جاهزة إطلاق", "جاهزة تمامًا", "أسرع", "أرخص دائمًا"],
        optionsEn: [
          "Not launch-ready",
          "Fully ready",
          "Faster",
          "Always cheaper",
        ],
        answer: 0,
        explanationAr: "PRR يكشف فجوات.",
        explanationEn: "PRR reveals gaps.",
      },
      {
        questionAr: "مناوبة بلا سلطة تغيير؟",
        questionEn: "On-call without change authority?",
        optionsAr: ["نموذج مثالي", "عقاب لا هندسة", "أمان", "كفاءة"],
        optionsEn: [
          "Ideal model",
          "Punishment, not engineering",
          "Security",
          "Efficiency",
        ],
        answer: 1,
        explanationAr: "ملكية وسلطة معًا.",
        explanationEn: "Ownership and authority together.",
      },
      {
        questionAr: "عشر خدمات ناضجة؟",
        questionEn: "Ten mature services?",
        optionsAr: [
          "مضمن بكل فريق حتمًا",
          "لا SRE",
          "استشاري ومنصة موثوقية",
          "مناوبة فرد",
        ],
        optionsEn: [
          "Embedded everywhere surely",
          "No SRE",
          "Consulting and reliability platform",
          "One-person on-call",
        ],
        answer: 2,
        explanationAr: "رافعة واسعة.",
        explanationEn: "Wide leverage.",
      },
      {
        questionAr: "صحة SRE تقاس بـ؟",
        questionEn: "SRE health measured by?",
        optionsAr: [
          "عدد حوادث مخفاة",
          "ساعات سهر",
          "أدوات مشتراة",
          "Toil وإيقاظات واستعادة وإجراءات مغلقة",
        ],
        optionsEn: [
          "Hidden incidents",
          "Sleepless hours",
          "Tools bought",
          "Toil, wake-ups, restore, closed actions",
        ],
        answer: 3,
        explanationAr: "استدامة فريق.",
        explanationEn: "Team sustainability.",
      },
    ],
  },
  {
    slug: "sre-capstone-production-readiness",
    titleAr:
      "مشروع ختامي SRE: جاهزية إنتاج متجر كاملة بمحاكاة حادثة وروبرك 100",
    titleEn:
      "SRE capstone: complete store production readiness with incident simulation, 100-point rubric",
    summaryAr:
      "تجميع الكورس: SLO ومراقبة وتنبيه وسعة وإطلاق واستعادة وأمن وكلفة، محاكاة حادثة ذروة، وعرض قرار بروبرك 100 وقبول 60.",
    summaryEn:
      "Course synthesis: SLO, monitoring, alerting, capacity, release, recovery, security, cost; peak incident simulation; decision presentation, 100 rubric, 60 to pass.",
    duration: "70 دقيقة",
    source: "https://sre.google/workbook/",
    prerequisitesAr: [
      "موضع الكورس: عائلة DevOps والموثوقية، من الصفر بلا خلفية تشغيل؛ يفيد بعد Linux وشبكات وGit لكن لا يشترطها.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: DevOps and reliability family, from zero with no operations background; Linux, networking, Git help but are not required.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "بناء حزمة جاهزية إنتاج متكاملة.",
      "محاكاة حادثة ذروة بأدوار حقيقية.",
      "قرار إطلاق بميزانية وكلفة ومخاطرة.",
      "مراجعة بلا لوم وإجراءات بمالك.",
      "عرض روبرك 100 بلا صفر محور وقبول 60.",
    ],
    objectivesEn: [
      "Build complete production-readiness package.",
      "Simulate peak incident with real roles.",
      "Launch decision by budget, cost, risk.",
      "Blameless review, owned actions.",
      "Present 100 rubric, no zero axis, 60 pass.",
    ],
    explanationAr: [
      "مشروع ختامي متجر يستعد لموسم ذروة: وثيقة SLO رحلتين، لوحات RED وUSE، تنبيها احتراق بكتيبين، اختبار حمل وسعة بهامش، خطة Canary ورجوع، استعادة مجربة RTO/RPO، مراجعة أمن وكلفة.",
      "محاكاة حادثة: مزود دفع بطيء في ذروة مع نشر جديد متزامن. قائد واتصال ومنفذون يقررون تخفيفًا (رجوع/تحويل/تدهور توصيات) بميزانية خطأ متبقية معلنة.",
      "روبرك 100: SLO وقياس 20، مراقبة وتنبيه 20، سعة وأداء 15، إطلاق ورجوع 15، استعادة وأمن 15، حادثة ومراجعة وكلفة 15. قبول 60 بلا صفر محور.",
      "العرض قرار لا سرد: هل نطلق للموسم؟ بأي مخاطرة وميزانية وخطة تخفيف ومالك؟ مهندس SRE يربط أرقامًا بقرار عمل واضح.",
    ],
    explanationEn: [
      "Capstone store preparing peak season: SLO doc two journeys, RED/USE dashboards, two burn alerts with runbooks, load test and capacity margin, canary/rollback plan, tested recovery RTO/RPO, security and cost review.",
      "Incident simulation: slow payment provider at peak with simultaneous new deploy. Commander, comms, responders decide mitigation (rollback/failover/degrade recommendations) with announced remaining budget.",
      "Rubric 100: SLO/measurement 20, monitoring/alerting 20, capacity/performance 15, release/rollback 15, recovery/security 15, incident/review/cost 15. Pass 60, no zero axis.",
      "Presentation is decision, not narration: launch for season? With what risk, budget, mitigation plan, owner? SRE links numbers to clear business decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "حساب روبرك ختامي.",
            "(1) درجات ستة محاور. (2) مجموع 87 من 100.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Compute capstone rubric.",
            "(1) Six axis scores. (2) Total 87 of 100.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'scores = [18, 17, 13, 14, 12, 13]\nprint("total:", sum(scores), "/100")',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "total: 87 /100",
        },
      },
      {
        title: {
          ar: "محاكاة ذروة",
          en: "Peak simulation",
        },
        paragraphs: {
          ar: [
            "حقنات متتابعة: حركة ×5، مزود بطيء، تنبيه احتراق، قرار رجوع. كل حقنة بزمن وقياس استجابة وتوثيق قرار.",
          ],
          en: [
            "Sequential injects: traffic x5, slow provider, burn alert, rollback decision. Each inject timed, response measured, decision documented.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "injects=['traffic x5','provider slow','burn alert','rollback decision']\nprint(injects)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "['traffic x5', 'provider slow', 'burn alert', 'rollback decision']",
        },
      },
      {
        title: {
          ar: "قرار إطلاق موسم",
          en: "Season launch decision",
        },
        paragraphs: {
          ar: [
            "ميزانية 40%، سعة بهامش 30%، استعادة مجربة، كتيبات جاهزة: إطلاق تدريجي بمراقبة مشددة وخطة تخفيف موقعة.",
          ],
          en: [
            "Budget 40%, capacity 30% margin, tested recovery, runbooks ready: gradual launch, tight monitoring, signed mitigation plan.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print({'budget':40,'margin':30,'decision':'gradual launch'})",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput:
            "{'budget': 40, 'margin': 30, 'decision': 'gradual launch'}",
        },
        table: {
          title: {
            ar: "روبرك ختامي 100",
            en: "Capstone rubric 100",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل"],
            en: ["Axis", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["SLO وقياس", "20", "وثيقة وميزانية"],
              cellsEn: ["SLO/measurement", "20", "Doc and budget"],
            },
            {
              cellsAr: ["مراقبة وتنبيه", "20", "لوحات وكتيبات"],
              cellsEn: ["Monitoring/alerting", "20", "Dashboards/runbooks"],
            },
            {
              cellsAr: ["سعة وأداء", "15", "اختبار حمل"],
              cellsEn: ["Capacity/performance", "15", "Load test"],
            },
            {
              cellsAr: ["إطلاق ورجوع", "15", "Canary مجرب"],
              cellsEn: ["Release/rollback", "15", "Tested canary"],
            },
            {
              cellsAr: ["استعادة وأمن", "15", "تمرين استعادة"],
              cellsEn: ["Recovery/security", "15", "Restore drill"],
            },
            {
              cellsAr: ["حادثة وكلفة", "15", "محاكاة ومراجعة"],
              cellsEn: ["Incident/cost", "15", "Simulation/review"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشروع ختامي: محاكاة حادثة كاملة بمحفظة أدلة",
          en: "Capstone: full incident simulation with an evidence portfolio",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي SRE متجر جاهز إنتاج: هدف موثوقية مبرر، ولوحة إشارات ذهبية، وتنبيه احتراق بدليل تشغيل، وإطلاق تدريجي بتراجع مجرب، ونسخ واستعادة مدربة، ومراجعة جاهزية موقعة. ثم محاكاة حادثة كاملة: حقن عطل، واكتشاف بتنبيه، وأدوار وتواصل، وتخفيف، ومراجعة بلا لوم بإجراءات. في الكود روبرك تقييم بأوزان؛ أدلة أرقام وسجلات وطوابع زمنية لا ادعاءات. محفظة كهذه تثبت مهارة تشغيل لصاحب عمل.",
            "وقِس محاكاة بزمن اكتشاف وزمن تخفيف ووضوح تواصل ودقة قرار تراجع. وحسّن أضعف حلقة ثم أعد محاكاة بسيناريو مختلف حتى لا تحفظ إجابة واحدة. ووثّق مقايضات كلفة وموثوقية اخترتها ولماذا، فمهندس ناضج يشرح ما لم يفعله أيضًا. ختام كورس بداية ممارسة: خدمة حقيقية صغيرة تملك موثوقيتها بأهداف ومراجعات دورية تصنع خبرة لا شهادة وحدها.",
          ],
          en: [
            "An SRE capstone production-ready store: justified reliability objective, golden-signals dashboard, burn alerting with runbook, gradual release with tested rollback, drilled backup and restore, and signed readiness review. Then a full incident simulation: fault injection, alert detection, roles and communication, mitigation, and blameless review with actions. The code shows a weighted rubric; evidence is numbers, logs, and timestamps, not claims. Such a portfolio proves operations skill to an employer.",
            "Measure the simulation by detection time, mitigation time, communication clarity, and rollback decision accuracy. Improve the weakest link, then re-simulate with a different scenario so you do not memorize one answer. Document cost and reliability tradeoffs you chose and why, because a mature engineer explains what they did not do too. Course end is practice beginning: a small real service whose reliability you own with objectives and periodic reviews makes experience, not a certificate alone.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = {\"SLO + dashboard\": 20, \"alerting + runbook\": 20,\n          \"canary + rollback\": 15, \"backup/restore drill\": 15,\n          \"incident simulation\": 20, \"postmortem actions\": 10}\nscores = {\"SLO + dashboard\": 18, \"alerting + runbook\": 17,\n          \"canary + rollback\": 15, \"backup/restore drill\": 12,\n          \"incident simulation\": 19, \"postmortem actions\": 9}\ntotal = sum(scores.values())\nprint(\"capstone score:\", total, \"/\", sum(rubric.values()))\nfor k in rubric:\n    print(k, scores[k], \"/\", rubric[k])",
          explanation: {
            ar: "روبرك موزون بأدلة لكل بند يجعل جاهزية إنتاج قابلة تقييم وتحسين، لا انطباع إتمام مشروع.",
            en: "A weighted rubric with evidence per item makes production readiness assessable and improvable, not a project-completion impression.",
          },
          expectedOutput: "capstone score: 90 / 100\nSLO + dashboard 18 / 20\nalerting + runbook 17 / 20\ncanary + rollback 15 / 15\nbackup/restore drill 12 / 15\nincident simulation 19 / 20\npostmortem actions 9 / 10",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض سرد بلا قرار",
          en: "Mistake: narration without decision",
        },
        body: {
          ar: "أرقام لا تحسم إطلاقًا.",
          en: "Numbers deciding no launch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور صفر",
          en: "Mistake: zero axis",
        },
        body: {
          ar: "فجوة قاتلة رغم مجموع.",
          en: "Fatal gap despite total.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاكاة بلا قياس زمن",
          en: "Mistake: simulation without timing",
        },
        body: {
          ar: "لا تعلم كشف/استجابة.",
          en: "No detection/response learning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حزمة جاهزية",
          en: "Exercise: readiness package",
        },
        prompt: {
          ar: "اجمع وثائق روبرك ستة محاور بأدلة.",
          en: "Assemble six-axis rubric evidence package.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['slo','monitoring','capacity','release','recovery','incident'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة كاملة",
          en: "Exercise: full simulation",
        },
        prompt: {
          ar: "نفذ محاكاة حادثة بأدوار وحقنات ومراجعة بلا لوم.",
          en: "Run incident simulation with roles, injects, blameless review.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "print(['declare','mitigate','communicate','review','actions'])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء حزمة جاهزية إنتاج متكاملة.",
      "محاكاة حادثة ذروة بأدوار حقيقية.",
      "قرار إطلاق بميزانية وكلفة ومخاطرة.",
      "مراجعة بلا لوم وإجراءات بمالك.",
      "عرض روبرك 100 بلا صفر محور وقبول 60.",
    ],
    takeawaysEn: [
      "Build complete production-readiness package.",
      "Simulate peak incident with real roles.",
      "Launch decision by budget, cost, risk.",
      "Blameless review, owned actions.",
      "Present 100 rubric, no zero axis, 60 pass.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع.",
          en: "Synthesizing final project.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم بنقاط.",
          en: "Pointed scoring scale.",
        },
      },
      {
        term: "Inject",
        definition: {
          ar: "حقنة سيناريو محاكاة.",
          en: "Simulation scenario inject.",
        },
      },
      {
        term: "Readiness package",
        definition: {
          ar: "حزمة أدلة جاهزية.",
          en: "Readiness evidence package.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print({'budget':40,'margin':30,'decision':'gradual launch'})",
    quiz: [
      {
        questionAr: "مجموع 80 ومحور استعادة صفر؟",
        questionEn: "Total 80, recovery axis zero?",
        optionsAr: [
          "لا قبول: صفر محور فجوة قاتلة",
          "قبول ممتاز",
          "تجاهل محور",
          "مضاعفة مجموع",
        ],
        optionsEn: [
          "No pass: zero axis fatal gap",
          "Excellent pass",
          "Ignore axis",
          "Double total",
        ],
        answer: 0,
        explanationAr: "قبول 60 بلا صفر.",
        explanationEn: "60 pass, no zero.",
      },
      {
        questionAr: "عرض ختامي ناجح يبدأ بـ؟",
        questionEn: "Successful capstone presentation starts with?",
        optionsAr: [
          "تاريخ أدوات",
          "قرار إطلاق ومخاطرة وميزانية",
          "شكوى مناوبة",
          "قائمة خوادم",
        ],
        optionsEn: [
          "Tool history",
          "Launch decision, risk, budget",
          "On-call complaint",
          "Server list",
        ],
        answer: 1,
        explanationAr: "قرار عمل بأرقام.",
        explanationEn: "Business decision with numbers.",
      },
      {
        questionAr: "مزود بطيء ونشر جديد وذروة؟",
        questionEn: "Slow provider, new deploy, peak?",
        optionsAr: [
          "تحقيق صامت طويل",
          "إطلاق أوسع",
          "تخفيف أولًا: رجوع/تحويل/تدهور ثانوي",
          "لوم مزود فقط",
        ],
        optionsEn: [
          "Long silent investigation",
          "Wider launch",
          "Mitigate first: rollback/failover/degrade secondary",
          "Blame provider only",
        ],
        answer: 2,
        explanationAr: "مستخدم قبل سبب جذري.",
        explanationEn: "Users before root cause.",
      },
      {
        questionAr: "دليل استعادة مقبول؟",
        questionEn: "Acceptable recovery evidence?",
        optionsAr: [
          "وعد نسخ",
          "لقطة شاشة",
          "نية مستقبلية",
          "تمرين استعادة مقاس وموثق",
        ],
        optionsEn: [
          "Backup promise",
          "Screenshot",
          "Future intention",
          "Measured documented restore drill",
        ],
        answer: 3,
        explanationAr: "مجرب لا موعود.",
        explanationEn: "Tested, not promised.",
      },
    ],
  },
];
