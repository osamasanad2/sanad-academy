import type { CourseLesson } from "@/data/course-types";

export const socUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "detection-engineering-rules-tuning",
    titleAr:
      "هندسة الكشف (Detection Engineering): قواعد مضبوطة وإيجابيات كاذبة تحت السيطرة",
    titleEn:
      "Detection engineering: tuned rules and false positives under control",
    summaryAr:
      "قاعدة الكشف (Detection Rule) وعدٌ بأن نمطًا ما يستحق عين محلل. هندسة الكشف تعامل القواعد كمنتج برمجي: فرضية، بيانات، اختبار، نشر، قياس إيجابيات كاذبة (False Positives)، وضبط مستمر. هذا الدرس يبني دورة حياة قاعدة من فكرة ATT&CK إلى تنبيه موثوق، بصيغ محمولة مثل Sigma، ودون أي محتوى هجومي.",
    summaryEn:
      "A detection rule is a promise that a pattern deserves an analyst's eye. Detection engineering treats rules as a software product: hypothesis, data, testing, deployment, false-positive measurement, and continuous tuning. This lesson builds a rule lifecycle from an ATT&CK idea to a trusted alert, with portable formats like Sigma, and no offensive content.",
    duration: "65 دقيقة",
    source: "https://sigmahq.io/",
    prerequisitesAr: [
      "SIEM والتطبيع والربط، وتكتيكات ATT&CK.",
      "قراءة تعبيرات منطقية وشروط بسيطة.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "SIEM, normalization, correlation, and ATT&CK tactics.",
      "Reading logical expressions and simple conditions.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "وصف دورة حياة قاعدة كشف من الفرضية إلى التقاعد.",
      "كتابة قاعدة بصيغة محمولة (Sigma) على حقول مطبعة.",
      "قياس دقة القاعدة: إيجابيات كاذبة وسلبية كاذبة (False Negatives).",
      "ضبط العتبات والاستثناءات دون قتل الإشارة الحقيقية.",
      "اختبار القاعدة بأحداث اصطناعية آمنة قبل الإنتاج.",
    ],
    objectivesEn: [
      "Describe a detection rule lifecycle from hypothesis to retirement.",
      "Write a portable rule (Sigma) over normalized fields.",
      "Measure rule precision: false positives and false negatives.",
      "Tune thresholds and exceptions without killing true signal.",
      "Test a rule with safe synthetic events before production.",
    ],
    explanationAr: [
      "تبدأ القاعدة الجيدة بفرضية سلوكية لا بفضول: «مهاجم يثبّت وجوده قد ينشئ مهمة مجدولة أو حسابًا جديدًا؛ سجلات الأجهزة والهوية ترى ذلك». ثم تُعرّف البيانات اللازمة وحقولها المطبعة، وتُكتب القاعدة، وتُختبر على بيانات تاريخية واصطناعية، وتُنشر بمراقبة، وتُقاس: كم تنبيهًا؟ كم منها حقيقي؟ كم زمن فرزها؟ قاعدة بلا قياس رأي شخصي متنكر في زي أمن.",
      "الإيجابية الكاذبة (False Positive) تنبيه على نشاط حميد، والسلبية الكاذبة (False Negative) هجوم مرّ بلا تنبيه. بينهما مقايضة دائمة: عتبة حساسة جدًا تغرق المحللين حتى يتجاهلوا الكل، وعتبة متساهلة تمرر الهجوم صامتًا. فن الضبط (Tuning) إيجاد نقطة تشغيل تحترم وقت المحلل ولا تتنازل عن الخطر الحقيقي، باستثناءات موثقة ضيقة لا ثقوب واسعة.",
      "الصيغ المحمولة مثل Sigma تصف القاعدة بملف YAML مستقل عن منتج SIEM، فيُراجع في Git كالشيفرة، ويُختبر آليًا، ويُترجم لاستعلام المنصة. معاملة الكشف كشيفرة (Detection as Code) تعني مراجعة أقران وإصدارات وسجل تغيير وتراجعًا آمنًا عند قاعدة مكسورة.",
    ],
    explanationEn: [
      "A good rule starts with a behavioral hypothesis, not curiosity: 'an attacker persisting may create a scheduled task or new account; endpoint and identity logs see that.' Then required data and normalized fields are defined, the rule written, tested on historical and synthetic data, deployed with monitoring, and measured: how many alerts, how many true, how long to triage? An unmeasured rule is personal opinion dressed as security.",
      "A false positive alerts on benign activity; a false negative is an attack passing silently. Between them a permanent trade-off: an over-sensitive threshold drowns analysts until they ignore everything; a lax one passes attacks quietly. Tuning finds an operating point respecting analyst time without surrendering real risk, using narrow documented exceptions, not wide holes.",
      "Portable formats like Sigma describe a rule in vendor-independent YAML, reviewed in Git like code, tested automatically, and translated to the platform query. Detection as code means peer review, versions, change history, and safe rollback when a rule breaks.",
    ],
    sections: [
      {
        title: {
          ar: "دورة حياة القاعدة كمنتج",
          en: "Rule lifecycle as a product",
        },
        paragraphs: {
          ar: [
            "المراحل: فرضية مرتبطة بتقنية ATT&CK، تحقق من توفر البيانات وجودتها، كتابة واختبار على عينات حميدة وخبيثة الشكل اصطناعيًا، نشر تجريبي بلا إزعاج (Silent Mode) لقياس الحجم، ثم تفعيل بتنبيه، ثم ضبط دوري، ثم تقاعد عندما تتغير البيئة أو يموت مصدر البيانات. كل قاعدة لها مالك وتاريخ مراجعة وشرح إجراء أول للمحلل.",
            "النشر الصامت خطوة منسية ثمينة: أسبوع من القياس قبل إزعاج المناوبة يكشف أن القاعدة تطلق ألف مرة يوميًا بسبب نظام نسخ احتياطي، فيُضبط الاستثناء قبل أن يكرهها الفريق.",
          ],
          en: [
            "Stages: hypothesis tied to an ATT&CK technique, data availability and quality check, writing and testing on benign and synthetically malicious-shaped samples, silent-mode deployment to measure volume, then alerting activation, periodic tuning, and retirement when environment or data source dies. Every rule has an owner, review date, and first-action guidance for the analyst.",
            "Silent deployment is a precious forgotten step: a week of measurement before bothering the shift reveals the rule firing a thousand times daily due to a backup system, so the exception is tuned before the team learns to hate it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جودة قاعدة من أسبوع وضع صامت (اصطناعي)\nalerts, true_hits, triage_min = 140, 6, 9\nprecision = true_hits / alerts\nprint(f"precision={precision:.1%}  weekly triage cost={alerts*triage_min/60:.1f}h")',
          explanation: {
            ar: "دقة القاعدة وكلفة فرزها الأسبوعية تقرران مصيرها.",
            en: "Rule precision and weekly triage cost decide its fate.",
          },
          expectedOutput: "precision=4.3%  weekly triage cost=21.0h",
        },
        table: {
          title: {
            ar: "قرار: قاعدة صاخبة، ما العلاج الصحيح؟",
            en: "Decision: a noisy rule, what is the right cure?",
          },
          headers: {
            ar: ["سبب الصخب", "العلاج", "ما لا تفعله"],
            en: ["Noise cause", "Cure", "Do not"],
          },
          rows: [
            {
              cellsAr: [
                "نظام شرعي معروف يطلقها دائمًا",
                "استثناء ضيق موثق بهوية النظام",
                "رفع العتبة للجميع",
              ],
              cellsEn: [
                "Known legitimate system always fires it",
                "Narrow documented exception by system identity",
                "Raise threshold for everyone",
              ],
            },
            {
              cellsAr: [
                "عتبة أقل من ضجيج العمل الطبيعي",
                "رفع العتبة بقياس توزيع طبيعي",
                "حذف القاعدة نهائيًا",
              ],
              cellsEn: [
                "Threshold below normal work noise",
                "Raise threshold by measuring normal distribution",
                "Delete the rule entirely",
              ],
            },
            {
              cellsAr: [
                "حقل مطبع فارغ منهجيًا",
                "إصلاح المحلّل والتطبيع أولًا",
                "كتابة استثناءات حول الفراغ",
              ],
              cellsEn: [
                "Systematically empty normalized field",
                "Fix parser and normalization first",
                "Write exceptions around the emptiness",
              ],
            },
            {
              cellsAr: [
                "سلوك حميد شائع وسلوك خطر نادر يتشابهان",
                "إضافة سياق: أصل وحساسية ووقت",
                "إطفاء التنبيه والاكتفاء بالسجل",
              ],
              cellsEn: [
                "Common benign and rare dangerous behavior look alike",
                "Add context: asset, sensitivity, time",
                "Mute alerting and keep only logs",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل استثناء ثقب محتمل يحتاج مالكًا وتاريخ انتهاء",
            en: "Note: every exception is a potential hole needing owner and expiry",
          },
          body: {
            ar: "استثناء بلا انتهاء يتحول إلى عمى دائم منسي.",
            en: "An exception without expiry becomes forgotten permanent blindness.",
          },
        },
      },
      {
        title: {
          ar: "كتابة قاعدة محمولة بصيغة Sigma",
          en: "Writing a portable Sigma rule",
        },
        paragraphs: {
          ar: [
            "قاعدة Sigma تصف مصدر السجل والاختيار والشرط ومستوى الخطورة ووسم ATT&CK في YAML مقروء. مثال دفاعي: تنبيه عند تعطيل حماية الأجهزة أو إنشاء حساب مدير جديد خارج نافذة تغيير معتمدة. القاعدة تصف ما نراه في سجلاتنا نحن، لا كيف يُنفذ أي هجوم.",
            "راجع القاعدة كشيفرة: هل الحقول مطبعة؟ هل الشرط واضح؟ هل الاستثناءات ضيقة؟ هل شرح الإجراء الأول مرفق؟ مراجعة أقران واحدة تمنع أغلب قواعد الإزعاج قبل ولادتها.",
          ],
          en: [
            "A Sigma rule describes log source, selection, condition, severity, and ATT&CK tag in readable YAML. Defensive example: alert when endpoint protection is disabled or a new admin account appears outside an approved change window. The rule describes what we see in our own logs, not how any attack is performed.",
            "Review the rule like code: normalized fields? clear condition? narrow exceptions? first-action guidance attached? One peer review prevents most nuisance rules before birth.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "title: Endpoint protection disabled\nlogsource:\n  product: windows\n  category: security\ndetection:\n  selection:\n    EventType: protection_disabled\n  filter_maintenance:\n    ChangeWindow: approved\n  condition: selection and not filter_maintenance\nlevel: high\ntags:\n  - attack.defense_evasion",
          explanation: {
            ar: "قاعدة Sigma دفاعية على حدث تعطيل الحماية مع استثناء صيانة معتمدة.",
            en: "A defensive Sigma rule on protection-disabled events with an approved-maintenance exception.",
          },
          expectedOutput: "(YAML rule, no output)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ القاعدة بما تراه لا بما تخشاه",
            en: "Tip: name the rule for what it sees, not what you fear",
          },
          body: {
            ar: "«تعطيل حماية جهاز» اسم صادق؛ «هجوم مؤكد» ادعاء لم يتحقق بعد.",
            en: "'Endpoint protection disabled' is honest; 'confirmed attack' is an unverified claim.",
          },
        },
      },
      {
        title: {
          ar: "القياس والضبط والتقاعد",
          en: "Measure, tune, retire",
        },
        paragraphs: {
          ar: [
            "لوحة صحة القواعد تعرض لكل قاعدة: حجم التنبيهات، الدقة، زمن الفرز، وآخر إصابة حقيقية. قاعدة لم تصب قط منذ سنة إما حارس صامت قيم أو ميتة لا ترى بياناتها؛ اختبار اصطناعي دوري يفرق بين الحالين. وقاعدة تصيب ضجيجًا فقط تُضبط أو تتقاعد بشجاعة، فكل تنبيه كاذب يسرق عينًا من تنبيه حقيقي.",
            "وثّق قرارات الضبط وسببها؛ فبعد تبدل الفريق، يعرف القادم لماذا العتبة خمسة لا ثلاثة، ولماذا الاستثناء لهذا النظام وحده.",
          ],
          en: [
            "A rule-health dashboard shows per rule: alert volume, precision, triage time, last true hit. A rule never hitting in a year is either a valuable silent guard or dead and blind; periodic synthetic testing distinguishes them. A rule hitting only noise is tuned or bravely retired, because every false alert steals an eye from a true one.",
            "Document tuning decisions and reasons; after team changes, newcomers learn why the threshold is five not three, and why the exception covers only that system.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قرّر مصير قاعدة من إحصاءات شهرية (اصطناعي)\nrules = [("protection disabled", 12, 5), ("odd hour login", 900, 2),\n         ("new admin account", 3, 1)]\nfor name, alerts, true_hits in rules:\n    precision = true_hits / alerts if alerts else 0\n    verdict = "keep" if precision >= 0.1 else "tune or retire"\n    print(f"{name:22s} precision={precision:.1%} -> {verdict}")',
          explanation: {
            ar: "دقة كل قاعدة تقرر بقاءها أو ضبطها أو تقاعدها.",
            en: "Each rule's precision decides keep, tune, or retire.",
          },
          expectedOutput: "protection disabled    precision=41.7% -> keep\nodd hour login         precision=0.2% -> tune or retire\nnew admin account      precision=33.3% -> keep",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إطفاء قاعدة صاخبة دون بديل عمى اختياري",
            en: "Warning: muting a noisy rule without replacement is chosen blindness",
          },
          body: {
            ar: "اضبط أو استبدل أو وثّق قبول الخطر؛ لا تصمت وتمضي.",
            en: "Tune, replace, or document risk acceptance; do not silently mute and move on.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بلا مالك ولا قياس",
          en: "Mistake: a rule with no owner or measurement",
        },
        body: {
          ar: "قواعد يتيمة تتراكم صخبًا ولا يجرؤ أحد على لمسها.",
          en: "Orphan rules accumulate noise and nobody dares touch them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناءات واسعة تبتلع الإشارة",
          en: "Mistake: wide exceptions swallowing signal",
        },
        body: {
          ar: "استثناء «كل حسابات الخدمة» ثقب بحجم الباب نفسه.",
          en: "Exempting 'all service accounts' is a hole the size of the door.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نشر قاعدة إنتاجية دون اختبار صامت",
          en: "Mistake: production rule without silent testing",
        },
        body: {
          ar: "أول من يكتشف صخبها مناوبة الليل، بأغلى ثمن ثقة.",
          en: "The night shift discovers its noise first, at the highest trust price.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم قاعدة من فرضية",
          en: "Exercise: design a rule from a hypothesis",
        },
        prompt: {
          ar: "فرضية: حساب مخترق قد يصدّر بيانات كثيرة خارج وقت العمل. صمم قاعدة: البيانات، الحقول، الشرط والعتبة، الاستثناءات الضيقة، شرح الإجراء الأول، وخطة قياس أسبوع صامت.",
          en: "Hypothesis: a compromised account may export much data outside work hours. Design a rule: data, fields, condition and threshold, narrow exceptions, first-action guidance, and a silent-week measurement plan.",
        },
        requirements: {
          ar: ["شرط قابل للتنفيذ على حقول مطبعة.", "خطة قياس دقة وكلفة فرز."],
          en: [
            "Executable condition over normalized fields.",
            "Precision and triage-cost measurement plan.",
          ],
        },
        hint: {
          ar: "العتبة من توزيع التصدير الطبيعي لا من رقم يعجبك.",
          en: "Threshold from normal export distribution, not a number you like.",
        },
        solution: {
          language: "bash",
          code: "cat > rule.txt <<'EOF'\nData: app audit log (user, bytes_exported, time_utc, asset)\nCondition: sum(bytes) by user > p99 baseline AND hour outside 07-19\nException: approved monthly reporting job account, expires 90d\nFirst action: verify with user owner; freeze export if denied\nSilent week: count alerts, sample 20, estimate precision\nEOF\ncat rule.txt",
          explanation: {
            ar: "قاعدة كاملة بفرضية وقياس واستثناء منتهٍ.",
            en: "A complete rule with hypothesis, measurement, expiring exception.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ضبط قاعدة صاخبة",
          en: "Exercise: tune a noisy rule",
        },
        prompt: {
          ar: "قاعدة «دخول خارج وقت العمل» تطلق 900 مرة شهريًا منها إصابتان حقيقيتان، أغلبها فريق دعم ليلي شرعي. اقترح ضبطين مختلفين وقارن أثرهما على الدقة وخطر العمى.",
          en: "An 'off-hours login' rule fires 900 times monthly with 2 true hits, mostly a legitimate night support team. Propose two different tunings and compare precision and blindness risk.",
        },
        requirements: {
          ar: ["ضبطان متمايزان لا حل واحد مكرر.", "مقارنة صريحة بدقة وعمى."],
          en: [
            "Two distinct tunings, not one repeated.",
            "Explicit precision-vs-blindness comparison.",
          ],
        },
        hint: {
          ar: "سياق الفريق والجهاز والموقع يفرق الشرعي من الغريب.",
          en: "Team, device, and location context separate legitimate from strange.",
        },
        solution: {
          language: "bash",
          code: "cat > tuning.txt <<'EOF'\nA) Exempt night-support group on known devices: precision up,\n   blindness if their account is stolen -> keep device condition\nB) Alert only off-hours + new device/country: broader safety,\n   slightly more noise, catches stolen support accounts too\nChoose B, measure one silent week\nEOF\ncat tuning.txt",
          explanation: {
            ar: "السياق أذكى من الاستثناء الواسع.",
            en: "Context is smarter than a wide exemption.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القاعدة منتج: فرضية واختبار ونشر صامت وقياس وضبط.",
      "الدقة وكلفة الفرز تقرران بقاء القاعدة.",
      "استثناءات ضيقة موثقة منتهية الصلاحية فقط.",
      "الكشف كشيفرة: مراجعة وإصدارات وتراجع آمن.",
      "كل قاعدة بشرح إجراء أول للمحلل المناوب.",
    ],
    takeawaysEn: [
      "A rule is a product: hypothesis, test, silent deploy, measure, tune.",
      "Precision and triage cost decide a rule's survival.",
      "Only narrow, documented, expiring exceptions.",
      "Detection as code: review, versions, safe rollback.",
      "Every rule carries first-action guidance for the on-shift analyst.",
    ],
    glossary: [
      {
        term: "هندسة الكشف (Detection engineering)",
        definition: {
          ar: "بناء قواعد الكشف وقياسها وضبطها كمنتج.",
          en: "Building, measuring, and tuning detection rules as a product.",
        },
      },
      {
        term: "الإيجابية الكاذبة (False positive)",
        definition: {
          ar: "تنبيه على نشاط حميد.",
          en: "An alert on benign activity.",
        },
      },
      {
        term: "السلبية الكاذبة (False negative)",
        definition: {
          ar: "نشاط ضار مر بلا تنبيه.",
          en: "Harmful activity passing without alert.",
        },
      },
      {
        term: "الضبط (Tuning)",
        definition: {
          ar: "تعديل عتبات واستثناءات لتحسين الدقة.",
          en: "Adjusting thresholds and exceptions to improve precision.",
        },
      },
      {
        term: "النشر الصامت (Silent mode)",
        definition: {
          ar: "تشغيل القاعدة قياسًا دون إزعاج المناوبة.",
          en: "Running a rule for measurement without bothering the shift.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# دقة عند ثلاث عتبات (بيانات أسبوع صامت اصطناعية)\nfor threshold, alerts, true_hits in [(3, 900, 8), (5, 220, 7), (8, 60, 4)]:\n    print(f"threshold={threshold} precision={true_hits/alerts:.1%} "\n          f"missed={8-true_hits}")',
    quiz: [
      {
        questionAr: "قاعدة تطلق 900 تنبيه شهريًا بدقة 0.2%. الحكم المهني؟",
        questionEn:
          "A rule fires 900 monthly alerts at 0.2% precision. Professional verdict?",
        optionsAr: [
          "تُضبط بالسياق أو تتقاعد؛ تسرق عين المحلل من الحقيقي",
          "ممتازة لكثرة تنبيهاتها",
          "تُترك لأن إصابة واحدة تكفي دائمًا",
          "تُخفى عن لوحة القياس",
        ],
        optionsEn: [
          "Tune with context or retire; it steals analyst eyes from true alerts",
          "Excellent for its many alerts",
          "Leave it; one hit always suffices",
          "Hide it from the metrics dashboard",
        ],
        answer: 0,
        explanationAr: "الدقة المنخفضة جدًا تدمر الثقة والانتباه.",
        explanationEn: "Very low precision destroys trust and attention.",
      },
      {
        questionAr: "ما فائدة النشر الصامت قبل التفعيل؟",
        questionEn: "What is silent deployment before activation for?",
        optionsAr: [
          "إخفاء القاعدة عن المدير",
          "قياس الحجم والدقة دون إزعاج المناوبة",
          "توفير مساحة التخزين",
          "إلغاء الحاجة للاختبار",
        ],
        optionsEn: [
          "Hiding the rule from the manager",
          "Measuring volume and precision without bothering the shift",
          "Saving storage",
          "Removing the need to test",
        ],
        answer: 1,
        explanationAr: "أسبوع قياس يمنع قاعدة إزعاج قبل ولادتها.",
        explanationEn:
          "A measurement week prevents a nuisance rule before birth.",
      },
      {
        questionAr: "استثناء «كل حسابات الخدمة» من قاعدة تصدير بيانات. الخطر؟",
        questionEn:
          "Exempting 'all service accounts' from a data-export rule. Risk?",
        optionsAr: [
          "لا خطر، حسابات الخدمة موثوقة دائمًا",
          "يزيد دقة القاعدة حتمًا",
          "ثقب واسع يمرر اختراق أي حساب خدمة صامتًا",
          "يلغي الحاجة للسجلات",
        ],
        optionsEn: [
          "No risk; service accounts are always trusted",
          "It certainly raises precision",
          "A wide hole passing any service-account compromise silently",
          "It removes the need for logs",
        ],
        answer: 2,
        explanationAr: "الاستثناءات ضيقة بهوية وسبب وانتهاء.",
        explanationEn: "Exceptions are narrow: identity, reason, expiry.",
      },
      {
        questionAr: "قاعدة لم تطلق قط منذ سنة. الخطوة الصحيحة؟",
        questionEn: "A rule has not fired in a year. Correct step?",
        optionsAr: [
          "حذفها فورًا دون فحص",
          "اعتبارها دليل أمان كامل",
          "مضاعفة حساسيتها عشوائيًا",
          "اختبار اصطناعي آمن للتفرقة بين حارس صامت وقاعدة ميتة",
        ],
        optionsEn: [
          "Delete immediately unchecked",
          "Treat as proof of total safety",
          "Randomly double its sensitivity",
          "Safe synthetic test distinguishing silent guard from dead rule",
        ],
        answer: 3,
        explanationAr: "الصمت قد يكون حماية أو عمى؛ الاختبار يحسم.",
        explanationEn:
          "Silence may be protection or blindness; testing decides.",
      },
    ],
  },
  {
    slug: "alert-triage-prioritization-sla",
    titleAr:
      "فرز التنبيهات وترتيب الأولويات (Triage): خطورة وسياق أصول واتفاقيات خدمة",
    titleEn:
      "Alert triage and prioritization: severity, asset context, and SLAs",
    summaryAr:
      "قائمة انتظار التنبيهات ساحة قرار تحت ضغط الوقت. الفرز الجيد (Triage) يرتب بمعادلة واعية: خطورة التنبيه، حساسية الأصل، ثقة الكشف، ونشاط مصاحب، ضمن اتفاقيات مستوى خدمة (SLA) تحمي الأهم من الأقدم. هذا الدرس يعلّم فرزًا سريعًا موثقًا لا يغرق في الأحدث ولا ينسى الأخطر.",
    summaryEn:
      "The alert queue is a decision arena under time pressure. Good triage ranks by a conscious equation: alert severity, asset sensitivity, detection confidence, and accompanying activity, within service-level agreements (SLAs) protecting the most important from merely the oldest. This lesson teaches fast documented triage that neither drowns in the newest nor forgets the most dangerous.",
    duration: "55 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "أدوار المستويات وقواعد الكشف ودقتها.",
      "حساسية الأصول: خوادم وحسابات وبيانات.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Tier roles, detection rules, and their precision.",
      "Asset sensitivity: servers, accounts, and data.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "حساب أولوية تنبيه من خطورة وأصل وثقة ونشاط مصاحب.",
      "تطبيق اتفاقيات خدمة (SLA) بحسب الأولوية لا زمن الوصول فقط.",
      "تنفيذ فرز أولي في دقائق بأسئلة سياق قياسية.",
      "توثيق قرار الإغلاق أو التصعيد بدليل قابل للمراجعة.",
      "إدارة ذروة تنبيهات دون فقدان الأخطر بين الضجيج.",
    ],
    objectivesEn: [
      "Compute alert priority from severity, asset, confidence, and related activity.",
      "Apply SLAs by priority, not arrival time alone.",
      "Run initial triage in minutes with standard context questions.",
      "Document close or escalate decisions with reviewable evidence.",
      "Manage alert surges without losing the most dangerous in noise.",
    ],
    explanationAr: [
      "ليست كل التنبيهات متساوية، وليس الأحدث هو الأهم. تنبيه متوسط على خادم مدفوعات مع نشاط مصاحب مشبوه يسبق تنبيهًا عاليًا منفردًا على جهاز اختبار معزول. الأولوية معادلة: خطورة القاعدة × حساسية الأصل × ثقة الكشف + إشارات مصاحبة. كتابة المعادلة وتطبيقها بثبات يمنعان مزاج المناوبة من حكم القائمة.",
      "اتفاقية مستوى الخدمة (SLA) وعد زمني لكل أولوية: حرج يُفرز في دقائق ويُصعّد فورًا، عالٍ خلال ساعة، متوسط خلال مناوبة، منخفض خلال أيام أو تجميع أسبوعي. SLA بلا قياس ومراجعة أمنية، وSLA مستحيل التحقيق بموارد الفريق كذبة مؤسسية؛ يُبنى على حجم واقعي ويُراجع عند تغيره.",
      "الفرز الأولي الجيد أسئلة قياسية سريعة: ما الأصل وحساسيته؟ من الفاعل وهل سلوكه معتاد؟ ما النشاط قبل التنبيه وبعده؟ هل توجد إشارة ثانية مستقلة؟ هل يفسر تغيير معتمد أو صيانة مجدولة ما نراه؟ خمسة أسئلة بسياق مُثرى مسبقًا تحسم أغلب التنبيهات في دقائق، وما لا يُحسم يُصعّد بتوثيق ما عُرف وما لم يُعرف.",
    ],
    explanationEn: [
      "Not all alerts are equal, and newest is not most important. A medium alert on a payment server with suspicious accompanying activity outranks a lone high alert on an isolated test machine. Priority is an equation: rule severity × asset sensitivity × detection confidence + accompanying signals. Writing and consistently applying it prevents shift mood from ruling the queue.",
      "A service-level agreement (SLA) is a time promise per priority: critical triaged in minutes and escalated immediately, high within an hour, medium within a shift, low within days or weekly batching. An unmeasured SLA is a wish; an SLA impossible with team resources is an institutional lie. It is built on realistic volume and reviewed when volume changes.",
      "Good initial triage is fast standard questions: what asset and sensitivity, who is the actor and is behavior usual, what activity surrounds the alert, is there a second independent signal, does approved change or scheduled maintenance explain it? Five questions with pre-enriched context settle most alerts in minutes; the unsettled escalate documenting known and unknown.",
    ],
    sections: [
      {
        title: {
          ar: "معادلة الأولوية عمليًا",
          en: "The priority equation in practice",
        },
        paragraphs: {
          ar: [
            "امنح كل عامل درجة بسيطة: خطورة 1-4، حساسية أصل 1-4، ثقة كشف 0.5-1، وعلاوة نشاط مصاحب. الناتج يرتب القائمة تلقائيًا ويشرح نفسه للمحلل والإدارة معًا. المعادلة لا تلغي الحكم البشري؛ تحرره من إعادة اختراع الترتيب كل مناوبة.",
            "راجع المعادلة بحوادث الماضي: هل كانت الحوادث الحقيقية ستتصدر القائمة بها؟ إن لا، عدّل الأوزان. معادلة لم تُختبر على التاريخ تخمين أنيق.",
          ],
          en: [
            "Give each factor a simple score: severity 1–4, asset sensitivity 1–4, detection confidence 0.5–1, plus accompanying-activity bonus. The result sorts the queue automatically and explains itself to analyst and management. The equation does not abolish human judgment; it frees it from reinventing order every shift.",
            "Validate the equation on past incidents: would real incidents have topped the queue under it? If not, adjust weights. An equation untested on history is elegant guessing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# درجة أولوية: خطورة x أصل x ثقة + مكافأة (اصطناعي)\nalerts = [("odd login, test box", 3, 1, 0.6, 0),\n          ("export spike, payments", 2, 4, 0.9, 3),\n          ("AV disabled, file server", 4, 3, 0.95, 2)]\nranked = sorted(alerts, key=lambda a: -(a[1]*a[2]*a[3] + a[4]))\nfor name, sev, asset, conf, bonus in ranked:\n    print(f"{name:26s} score={sev*asset*conf+bonus:.1f}")',
          explanation: {
            ar: "تنبيه متوسط على أصل حساس يتقدم عاليًا على جهاز اختبار.",
            en: "A medium alert on a sensitive asset outranks high on a test box.",
          },
          expectedOutput: "AV disabled, file server   score=13.4\nexport spike, payments     score=10.2\nodd login, test box        score=1.8",
        },
        table: {
          title: {
            ar: "قرار: أولوية وSLA لكل تنبيه",
            en: "Decision: priority and SLA per alert",
          },
          headers: {
            ar: ["الحالة", "الأولوية", "وعد الفرز (SLA)"],
            en: ["Situation", "Priority", "Triage SLA"],
          },
          rows: [
            {
              cellsAr: [
                "حماية معطلة على خادم ملفات إنتاجي",
                "حرجة (Critical)",
                "دقائق وتصعيد فوري",
              ],
              cellsEn: [
                "Protection disabled on production file server",
                "Critical",
                "Minutes, immediate escalation",
              ],
            },
            {
              cellsAr: [
                "دخول غريب لحساب مدير مع إنكار صاحبه",
                "عالية (High)",
                "خلال ساعة واحتواء احترازي",
              ],
              cellsEn: [
                "Odd admin login denied by owner",
                "High",
                "Within an hour, precautionary containment",
              ],
            },
            {
              cellsAr: [
                "مسح منافذ خارجي محظور بالجدار",
                "منخفضة (Low)",
                "تجميع ومراجعة نمط أسبوعية",
              ],
              cellsEn: [
                "External port scan blocked by firewall",
                "Low",
                "Batch, weekly pattern review",
              ],
            },
            {
              cellsAr: [
                "تنبيه متوسط على نظام مدفوعات بنشاط مصاحب",
                "عالية رغم توسط القاعدة",
                "خلال ساعة بسياق الأصل",
              ],
              cellsEn: [
                "Medium rule on payments with related activity",
                "High despite medium rule",
                "Within an hour by asset context",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأقدمية ليست أولوية",
            en: "Note: age is not priority",
          },
          body: {
            ar: "قائمة تُفرز بزمن الوصول فقط تدفن الحرج الجديد تحت منخفض قديم.",
            en: "A queue sorted only by arrival buries new critical under old low.",
          },
        },
      },
      {
        title: {
          ar: "أسئلة الفرز الخمسة والتوثيق",
          en: "Five triage questions and documentation",
        },
        paragraphs: {
          ar: [
            "وثّق لكل تنبيه: ما رأيت، ما تحققت منه، قرارك وسببه، وما الذي سيغير قرارك لو ظهر. الجملة الأخيرة ذهبية: «أغلقت كصيانة معتمدة؛ لو تكرر خارج النافذة يُفتح فورًا». توثيق كهذا يجعل المراجعة اللاحقة عادلة والتعلم ممكنًا.",
            "استخدم قوالب قصيرة لا مقالات: حقول ثابتة تملأ بسرعة وتبحث لاحقًا. التوثيق البطيء يُهجر تحت الضغط، والقالب السريع يصمد.",
          ],
          en: [
            "Document per alert: what you saw, what you verified, your decision and reason, and what would change your decision if it appeared. The last sentence is gold: 'closed as approved maintenance; if it recurs outside the window, reopen immediately.' Such documentation makes later review fair and learning possible.",
            "Use short templates, not essays: fixed fields filled fast and searched later. Slow documentation is abandoned under pressure; a fast template survives.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب مذكرة فرز مصيَّر من حقول (اصطناعي)\nnote = {"saw": "AV disabled file-server-2 14:03 UTC",\n        "verified": "change ticket CHG-118 approved window",\n        "decision": "close benign",\n        "reopen_if": "recurs outside window or on other hosts"}\nfor key, value in note.items():\n    print(f"{key:10s}: {value}")',
          explanation: {
            ar: "قالب توثيق قصير بحقول ثابتة يصمد تحت ضغط المناوبة.",
            en: "A short fixed-field documentation template survives shift pressure.",
          },
          expectedOutput: "saw       : AV disabled file-server-2 14:03 UTC\nverified  : change ticket CHG-118 approved window\ndecision  : close benign\nreopen_if : recurs outside window or on other hosts",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب ما لم تتحقق منه صراحة",
            en: "Tip: explicitly write what you did not verify",
          },
          body: {
            ar: "الفجوة المعلنة دعوة تحقيق؛ الفجوة الصامتة فخ ثقة زائفة.",
            en: "A declared gap invites investigation; a silent gap is a false-confidence trap.",
          },
        },
      },
      {
        title: {
          ar: "ذروة التنبيهات: عندما يفيض كل شيء",
          en: "Alert surge: when everything floods",
        },
        paragraphs: {
          ar: [
            "حادثة كبيرة أو قاعدة مكسورة قد تولّد آلاف التنبيهات دفعة واحدة. الاستجابة الناضجة: تجميع التنبيهات المرتبطة في قضية واحدة (Case) بدل فرز كل نسخة، وإعلان وضع ذروة بصلاحيات فرز سريع للمنخفض المعروف، وحماية مسار الحرج من الغرق بفرز منفصل. الذروة نفسها إشارة: إما هجوم واسع أو كسر في خط الأنابيب، وكلاهما يحتاج مالكًا.",
            "بعد الذروة، مراجعة بلا لوم: ما القاعدة أو المصدر الذي فاض؟ ما التجميع الذي كان سينقذ الساعات؟ تتحول الإجابة إلى ضبط وتجميع آلي قبل الذروة التالية.",
          ],
          en: [
            "A major incident or broken rule can generate thousands of alerts at once. Mature response: group related alerts into one case instead of triaging each copy, declare surge mode with fast-close authority for known lows, and protect the critical path from drowning with separate triage. The surge itself is a signal: either broad attack or pipeline breakage, both need an owner.",
            "After the surge, a blameless review: which rule or source flooded, what grouping would have saved hours? Answers become tuning and automatic grouping before the next surge.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جمّع تنبيهات طفرة لقضايا بقاعدة+أصل (اصطناعي)\nfrom collections import Counter\nalerts = [("scan", "fw")] * 800 + [("av_off", "fs2")] * 3 + [("login", "idp")] * 40\nfor (rule, asset), n in Counter(alerts).most_common():\n    print(f"{rule} on {asset}: {n} alerts -> 1 case")',
          explanation: {
            ar: "تجميع النسخ المتكررة في قضية واحدة ينقذ المناوبة من الغرق.",
            en: "Grouping repeated copies into one case saves the shift from drowning.",
          },
          expectedOutput: "scan on fw: 800 alerts -> 1 case\nlogin on idp: 40 alerts -> 1 case\nav_off on fs2: 3 alerts -> 1 case",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إغلاق جماعي أعمى وقت الذروة يخفي الحقيقي",
            en: "Warning: blind bulk-closing during a surge hides the real one",
          },
          body: {
            ar: "الفرز السريع للمعروف المنخفض فقط، والحرج يبقى بمسار محمي.",
            en: "Fast-close only known lows; critical keeps a protected path.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز بالأقدمية أو الأحدث فقط",
          en: "Mistake: triaging by age or recency only",
        },
        body: {
          ar: "الزمن عامل، لكن الخطورة والأصل والثقة تحكم الترتيب.",
          en: "Time matters, but severity, asset, and confidence rule order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SLA مستحيل بلا موارد",
          en: "Mistake: impossible SLA without resources",
        },
        body: {
          ar: "وعد لا يتحقق يدمر الثقة بالمقاييس كلها؛ ابنِ على حجم واقعي.",
          en: "An unmeetable promise destroys trust in all metrics; build on realistic volume.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إغلاق بلا شرط إعادة فتح",
          en: "Mistake: closing without a reopen condition",
        },
        body: {
          ar: "قرار اليوم قد يبطل بدليل الغد؛ اكتب ما يغير قرارك.",
          en: "Today's decision may fall to tomorrow's evidence; write what changes it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترتيب قائمة انتظار",
          en: "Exercise: rank a queue",
        },
        prompt: {
          ar: "رتب خمسة تنبيهات بمعادلة أولوية معلنة: مسح خارجي محظور، دخول مدير غريب منكر، تصدير بيانات متوسط على نظام مدفوعات، حماية معطلة على جهاز اختبار، بريد تصيد وصل 50 صندوقًا. برر الترتيب وSLA كل.",
          en: "Rank five alerts with a declared priority equation: blocked external scan, denied odd admin login, medium data export on payments, protection disabled on a test box, phishing in 50 mailboxes. Justify order and each SLA.",
        },
        requirements: {
          ar: ["معادلة معلنة مطبقة بثبات.", "SLA لكل تنبيه بحسب أولويته."],
          en: [
            "Declared equation applied consistently.",
            "SLA per alert by priority.",
          ],
        },
        hint: {
          ar: "حساسية الأصل والنشاط المصاحب يقلبان ترتيب الخطورة الخام.",
          en: "Asset sensitivity and related activity flip raw-severity order.",
        },
        solution: {
          language: "bash",
          code: "cat > queue.txt <<'EOF'\n1 admin login denied (identity, high conf)      SLA minutes\n2 export on payments (sensitive asset)          SLA 1h\n3 phishing x50 (campaign, purge+hunt)           SLA 1h\n4 AV off test box (isolated, low asset)         SLA shift\n5 external scan blocked (noise pattern)         SLA weekly batch\nEOF\ncat queue.txt",
          explanation: {
            ar: "الترتيب بالخطر لا بزمن الوصول.",
            en: "Ranking by risk, not arrival time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قالب توثيق فرز",
          en: "Exercise: triage documentation template",
        },
        prompt: {
          ar: "صمم قالب توثيق من ستة حقول يملأ في دقيقتين، واملأه لتنبيه دخول ليلي أُغلق كسفر عمل موثق، مع شرط إعادة فتح واضح.",
          en: "Design a six-field documentation template fillable in two minutes and complete it for a night-login alert closed as documented business travel, with a clear reopen condition.",
        },
        requirements: {
          ar: ["ستة حقول ثابتة قابلة للبحث.", "شرط إعادة فتح محدد لا عام."],
          en: [
            "Six fixed searchable fields.",
            "Specific, not generic, reopen condition.",
          ],
        },
        hint: {
          ar: "الحقول: رأيت، تحققت، لم أتحقق، قرار، سبب، إعادة فتح إذا.",
          en: "Fields: saw, verified, not verified, decision, reason, reopen if.",
        },
        solution: {
          language: "bash",
          code: "cat > note.txt <<'EOF'\nsaw: login 02:40 UTC new country, accountant\nverified: travel approval + manager confirm + known device\nnot_verified: post-login actions (none in 24h search)\ndecision: close benign | reason: documented travel\nreopen_if: new device, export, or login after return date\nEOF\ncat note.txt",
          explanation: {
            ar: "توثيق قصير كامل يجعل القرار قابلًا للمراجعة العادلة.",
            en: "Short complete documentation makes the decision fairly reviewable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأولوية معادلة: خطورة وأصل وثقة ونشاط مصاحب.",
      "SLA وعد زمني واقعي لكل أولوية يُقاس ويراجع.",
      "خمسة أسئلة سياق تحسم أغلب التنبيهات في دقائق.",
      "وثّق القرار وسببه وشرط إعادة فتحه.",
      "الذروة تُدار بالتجميع وحماية مسار الحرج.",
    ],
    takeawaysEn: [
      "Priority is an equation: severity, asset, confidence, related activity.",
      "SLA is a realistic measured time promise per priority.",
      "Five context questions settle most alerts in minutes.",
      "Document decision, reason, and reopen condition.",
      "Surges are managed by grouping and protecting the critical path.",
    ],
    glossary: [
      {
        term: "الفرز (Triage)",
        definition: {
          ar: "تصنيف التنبيهات وترتيب أولويتها وإجراء أول.",
          en: "Classifying and prioritizing alerts with a first action.",
        },
      },
      {
        term: "اتفاقية مستوى الخدمة (SLA)",
        definition: {
          ar: "وعد زمني للفرز والاستجابة بحسب الأولوية.",
          en: "Time promise for triage and response by priority.",
        },
      },
      {
        term: "حساسية الأصل (Asset sensitivity)",
        definition: {
          ar: "قيمة الأصل وخطورة اختراقه على المنظمة.",
          en: "An asset's value and breach impact on the organization.",
        },
      },
      {
        term: "ثقة الكشف (Detection confidence)",
        definition: {
          ar: "احتمال أن التنبيه حقيقي بحسب دقة قاعدته.",
          en: "Likelihood an alert is real given rule precision.",
        },
      },
      {
        term: "القضية (Case)",
        definition: {
          ar: "تجميع تنبيهات مرتبطة في ملف تحقيق واحد.",
          en: "Grouping related alerts into one investigation file.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ساعة SLA: دقائق متبقية لكل أولوية (اصطناعي)\nsla = {"critical": 15, "high": 60, "medium": 480, "low": 4320}\nwaiting = {"critical": 6, "high": 20, "medium": 300, "low": 1000}\nfor level in sla:\n    print(level, "left", sla[level] - waiting[level], "min")',
    quiz: [
      {
        questionAr:
          "تنبيه متوسط على نظام مدفوعات بنشاط مصاحب، وتنبيه عالٍ منفرد على جهاز اختبار معزول. من يُفرز أولًا؟",
        questionEn:
          "Medium alert on payments with related activity vs lone high on isolated test box. Triaged first?",
        optionsAr: [
          "جهاز الاختبار لأن قاعدته أعلى دائمًا",
          "تنبيه المدفوعات لحساسية الأصل والنشاط المصاحب",
          "الأقدم وصولًا أيًا كان",
          "الأحدث وصولًا أيًا كان",
        ],
        optionsEn: [
          "Test box, because its rule is always higher",
          "Payments alert, for asset sensitivity and related activity",
          "Whichever arrived oldest",
          "Whichever arrived newest",
        ],
        answer: 1,
        explanationAr: "الأولوية معادلة لا خطورة خام وحدها.",
        explanationEn: "Priority is an equation, not raw severity alone.",
      },
      {
        questionAr: "ما شرط SLA ناضج؟",
        questionEn: "What makes an SLA mature?",
        optionsAr: [
          "قصير جدًا لإبهار الإدارة",
          "سري عن الفريق",
          "واقعي بالموارد، مقاس، ويراجع عند تغير الحجم",
          "ثابت لا يتغير أبدًا",
        ],
        optionsEn: [
          "Very short to impress management",
          "Secret from the team",
          "Realistic with resources, measured, reviewed when volume changes",
          "Fixed forever",
        ],
        answer: 2,
        explanationAr: "وعد مستحيل يدمر الثقة بالمقاييس.",
        explanationEn: "An impossible promise destroys metric trust.",
      },
      {
        questionAr: "أغلقت تنبيهًا كصيانة معتمدة. أفضل جملة توثيق إضافية؟",
        questionEn:
          "You closed an alert as approved maintenance. Best extra documentation line?",
        optionsAr: [
          "لا شيء، الإغلاق يكفي",
          "اسمك فقط",
          "تاريخ اليوم فقط",
          "شرط إعادة فتح: لو تكرر خارج النافذة يُفتح فورًا",
        ],
        optionsEn: [
          "Nothing; closing suffices",
          "Only your name",
          "Only today's date",
          "Reopen condition: if it recurs outside the window, reopen immediately",
        ],
        answer: 3,
        explanationAr: "شرط إعادة الفتح يحمي قرار اليوم من دليل الغد.",
        explanationEn:
          "A reopen condition protects today's decision from tomorrow's evidence.",
      },
      {
        questionAr:
          "فيضان 3000 تنبيه من قاعدة واحدة أثناء حادثة. أول إجراء تنظيمي؟",
        questionEn:
          "A flood of 3,000 alerts from one rule during an incident. First organizational move?",
        optionsAr: [
          "تجميعها في قضية وحماية مسار الحرج من الغرق",
          "إغلاق الكل جماعيًا فورًا",
          "فرز كل نسخة منفردة بالترتيب",
          "إطفاء SIEM حتى يهدأ",
        ],
        optionsEn: [
          "Group into a case and protect the critical path from drowning",
          "Bulk-close everything immediately",
          "Triage each copy individually in order",
          "Turn off the SIEM until calm",
        ],
        answer: 0,
        explanationAr: "التجميع والمسار المحمي ينقذان الأخطر من الضجيج.",
        explanationEn:
          "Grouping and a protected path save the most dangerous from noise.",
      },
    ],
  },
  {
    slug: "threat-intelligence-hunting-edr-soar",
    titleAr:
      "استخبارات التهديدات والصيد وأدوات الدفاع (Threat Intel, Hunting, EDR, SOAR)",
    titleEn: "Threat intelligence, hunting, and defensive tooling (EDR, SOAR)",
    summaryAr:
      "القواعد تصطاد المعروف؛ استخبارات التهديدات (Threat Intelligence) تخبرك ما يفعله المهاجمون بقطاعك الآن، والصيد (Threat Hunting) بحث استباقي بفرضية عن اختراق لم ينبه عليه شيء، وأدوات مثل EDR وSOAR توسع العين واليد. هذا الدرس يربطها بعملية واحدة دفاعية منضبطة.",
    summaryEn:
      "Rules catch the known; threat intelligence tells you what attackers are doing to your sector now, hunting is hypothesis-driven proactive search for compromise nothing alerted on, and tools like EDR and SOAR extend eye and hand. This lesson binds them into one disciplined defensive process.",
    duration: "60 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "ATT&CK وقواعد الكشف وفرز التنبيهات.",
      "مصادر السجلات وSIEM والبحث التحقيقي.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "ATT&CK, detection rules, and alert triage.",
      "Log sources, SIEM, and investigative search.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "التمييز بين مؤشر اختراق (IOC) وسلوك تهديد قابل للكشف الدائم.",
      "تقييم مصدر استخبارات: صلة وحداثة وثقة وقابلية تنفيذ.",
      "بناء فرضية صيد (Hunting Hypothesis) واختبارها ببحث منظم.",
      "شرح دور EDR وXDR وNDR وSOAR دون خلط بينها.",
      "تحويل نتيجة صيد ناجحة إلى قاعدة كشف دائمة.",
    ],
    objectivesEn: [
      "Distinguish an indicator of compromise (IOC) from durable detectable behavior.",
      "Evaluate an intelligence source: relevance, freshness, confidence, actionability.",
      "Build a hunting hypothesis and test it with structured search.",
      "Explain EDR, XDR, NDR, and SOAR roles without confusing them.",
      "Turn a successful hunt finding into a permanent detection rule.",
    ],
    explanationAr: [
      "استخبارات التهديدات (Threat Intelligence) ليست قائمة عناوين IP تُلقى في جدار ناري. قيمتها في السياق: من يستهدف قطاعك، بأي تقنيات ATT&CK، وما المؤشرات (Indicators of Compromise - IOC) الحالية من نطاقات وبصمات، ومتى تنتهي صلاحيتها. مؤشر بلا تاريخ انتهاء يتحول إلى حظر أبدي لأصل قد يصبح شرعيًا، ومؤشر بلا صلة ببيئتك ضجيج مستورد.",
      "الصيد (Threat Hunting) عكس انتظار التنبيه: فرضية من استخبارات أو خريطة تغطية، مثل «إن كان مهاجم قطاعنا يثبت بمهام مجدولة، فلنبحث عن مهام أنشئت خارج نوافذ التغيير في 30 يومًا». بحث منظم قد ينتهي بلا شيء موثق، أو باكتشاف اختراق صامت، أو بفجوة رؤية. كل نتيجة، حتى السلبية، ترفع نضج العملية إن وُثقت وحُوّلت لقاعدة أو مصدر جديد.",
      "الأدوات توسع العملية لا تستبدلها: EDR يرى الجهاز ويعزله، وXDR يربط إشارات جهاز وهوية وبريد وسحابة، وNDR يراقب حركة الشبكة الداخلية، وSOAR يؤتمت خطوات إجرائية متكررة مثل إثراء تنبيه أو فتح تذكرة أو عزل بموافقة. أتمتة إجراء فوضوي تنتج فوضى أسرع؛ أتمت ما نضج يدويًا أولًا.",
    ],
    explanationEn: [
      "Threat intelligence is not a list of IP addresses thrown into a firewall. Its value is context: who targets your sector, with which ATT&CK techniques, what current indicators of compromise (IOCs) exist—domains and hashes—and when they expire. An indicator without expiry becomes an eternal block on an asset that may turn legitimate; an indicator irrelevant to your environment is imported noise.",
      "Hunting is the opposite of waiting for alerts: a hypothesis from intelligence or coverage map, such as 'if our sector's attacker persists via scheduled tasks, search tasks created outside change windows in 30 days.' Structured search may end in documented nothing, a silent-compromise discovery, or a visibility gap. Every result, even negative, raises maturity if documented and converted into a rule or new source.",
      "Tools extend process, not replace it: EDR sees and isolates the endpoint, XDR correlates endpoint, identity, mail, and cloud signals, NDR watches internal network traffic, and SOAR automates repetitive procedural steps like enriching an alert, opening a ticket, or isolating with approval. Automating a chaotic procedure produces faster chaos; automate what matured manually first.",
    ],
    sections: [
      {
        title: {
          ar: "من مؤشر خام إلى قرار دفاعي",
          en: "From raw indicator to defensive decision",
        },
        paragraphs: {
          ar: [
            "كل مؤشر وارد يمر بأسئلة: هل يمس تقنياتنا وقطاعنا؟ ما حداثته وثقة مصدره؟ هل ظهر في سجلاتنا أصلًا؟ ما الإجراء: بحث رجعي، قاعدة مراقبة مؤقتة، حظر بزمن انتهاء؟ بحث رجعي (Retro Hunt) في سجلات 90 يومًا عن مؤشر جديد قد يكشف اختراقًا سبق وصول الاستخبارات نفسها.",
            "وثّق انتهاء صلاحية كل مؤشر وإجراء؛ فالحظر المنسي قد يعطل خدمة شرعية بعد سنة ويُلام الأمن على عمى صنعه بنفسه.",
          ],
          en: [
            "Every incoming indicator passes questions: does it touch our technology and sector, how fresh and trusted is its source, did it ever appear in our logs, what action—retro hunt, temporary watch rule, time-boxed block? A retro hunt over 90 days of logs for a new indicator may reveal compromise predating the intelligence itself.",
            "Document every indicator's expiry and action; a forgotten block may break a legitimate service a year later, and security is blamed for blindness it made itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قيّم مؤشرات بملاءمة وطزاجة وثقة (اصطناعي)\nindicators = [("domain-a", 5, 2, 0.9), ("ip-old", 2, 400, 0.5),\n              ("hash-b", 4, 10, 0.8)]\nfor name, relevance, age_days, conf in indicators:\n    score = relevance * conf / (1 + age_days / 30)\n    action = "retro-hunt now" if score > 2 else "watch or discard"\n    print(f"{name:10s} score={score:.1f} -> {action}")',
          explanation: {
            ar: "صلة وحداثة وثقة ترتب المؤشرات قبل أي حظر.",
            en: "Relevance, freshness, and confidence rank indicators before any block.",
          },
          expectedOutput: "domain-a   score=4.2 -> retro-hunt now\nip-old     score=0.1 -> watch or discard\nhash-b     score=2.4 -> retro-hunt now",
        },
        table: {
          title: {
            ar: "قرار: أي أداة لأي وظيفة؟",
            en: "Decision: which tool for which function?",
          },
          headers: {
            ar: ["الأداة", "ترى أو تفعل", "لا تستبدل"],
            en: ["Tool", "Sees or does", "Does not replace"],
          },
          rows: [
            {
              cellsAr: [
                "EDR",
                "عمليات الجهاز وعزله عن الشبكة",
                "حكم المحقق على نطاق الحادثة",
              ],
              cellsEn: [
                "EDR",
                "Endpoint processes and network isolation",
                "Investigator judgment on incident scope",
              ],
            },
            {
              cellsAr: [
                "XDR",
                "ربط إشارات جهاز وهوية وبريد وسحابة",
                "مصادر سجلات جيدة أصلًا",
              ],
              cellsEn: [
                "XDR",
                "Correlating endpoint, identity, mail, cloud signals",
                "Good log sources in the first place",
              ],
            },
            {
              cellsAr: [
                "NDR",
                "حركة شبكة داخلية وأنماط اتصال شاذة",
                "رؤية ما داخل جهاز مشفر الاتصال",
              ],
              cellsEn: [
                "NDR",
                "Internal traffic and anomalous connection patterns",
                "Seeing inside an encrypted endpoint",
              ],
            },
            {
              cellsAr: [
                "SOAR",
                "أتمتة خطوات إجرائية ناضجة ومتكررة",
                "تصميم الإجراء واعتماد القرارات الخطرة",
              ],
              cellsEn: [
                "SOAR",
                "Automating mature repetitive procedural steps",
                "Procedure design and approving dangerous decisions",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المؤشرات تنتهي، والسلوك يبقى",
            en: "Note: indicators expire, behavior remains",
          },
          body: {
            ar: "استثمر الاستخبارات في قواعد سلوك دائمة لا حظر مؤقت فقط.",
            en: "Invest intelligence in durable behavior rules, not only temporary blocks.",
          },
        },
      },
      {
        title: {
          ar: "صيد بفرضية: من سؤال إلى نتيجة موثقة",
          en: "Hypothesis hunting: from question to documented result",
        },
        paragraphs: {
          ar: [
            "فرضية الصيد الجيدة قابلة للدحض: «لا توجد حسابات مدير أنشئت خارج نوافذ تغيير في 60 يومًا». بحث واحد يحسمها، ونتيجة سلبية موثقة تمنح ثقة، وإيجابية تفتح تحقيقًا وقاعدة دائمة. صيد بلا فرضية تصفح عشوائي في بحر سجلات.",
            "اختر فرضيات من خريطة التغطية العمياء واستخبارات القطاع وحوادث المنافسين، وجدول الصيد كعمل منتظم لا بطولة عند الفراغ. كل صيد يختم بتقرير قصير: فرضية وبحث ونتيجة وإجراء تالٍ.",
          ],
          en: [
            "A good hunting hypothesis is falsifiable: 'no admin accounts were created outside change windows in 60 days.' One search settles it; a documented negative grants confidence, a positive opens investigation and a permanent rule. Hunting without a hypothesis is random browsing in a log sea.",
            "Choose hypotheses from blind coverage areas, sector intelligence, and competitor incidents, and schedule hunting as regular work, not spare-time heroics. Each hunt ends with a short report: hypothesis, search, result, next action.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اصطد: حسابات إدارة منشأة خارج نوافذ تغيير (اصطناعي)\ncreations = [("svc-backup", True), ("temp-admin", False), ("svc-report", True)]\nsuspicious = [name for name, in_window in creations if not in_window]\nprint("outside window:", suspicious or "none - hypothesis holds")',
          explanation: {
            ar: "بحث فرضية واحد يحسم سؤالًا أمنيًا محددًا.",
            en: "One hypothesis search settles a specific security question.",
          },
          expectedOutput: "outside window: ['temp-admin']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الصيد السلبي الموثق نتيجة قيمة",
            en: "Tip: a documented negative hunt is a valuable result",
          },
          body: {
            ar: "«بحثنا ولم نجد» بدليل وبحث محفوظ أقوى من «نظن أننا آمنون».",
            en: "'We searched and found nothing' with saved search beats 'we think we are safe.'",
          },
        },
      },
      {
        title: {
          ar: "أتمتة SOAR بحكمة وحدود",
          en: "SOAR automation with wisdom and limits",
        },
        paragraphs: {
          ar: [
            "أتمت الآمن المتكرر: إثراء تنبيه بسياق أصل ومستخدم، فتح تذكرة وربط قضايا، بحث مؤشر في السجلات، حذف نسخ بريد تصيد مؤكدة. واترك بموافقة بشرية الخطر: عزل خادم إنتاجي، تعطيل حساب مدير، حظر واسع. حد الأتمتة يرسمه أثر الخطأ لا حماس المهندس.",
            "كل أتمتة بسجل تدقيق وزر إيقاف ومالك؛ فأتمتة منسية تعمل بقواعد عالم تغير قد تصبح حادثة بحد ذاتها.",
          ],
          en: [
            "Automate the safe and repetitive: enriching alerts with asset and user context, opening tickets and linking cases, searching indicators in logs, purging confirmed phishing copies. Keep dangerous actions human-approved: isolating a production server, disabling an admin account, broad blocking. Automation's limit is drawn by error impact, not engineer enthusiasm.",
            "Every automation has an audit log, a kill switch, and an owner; forgotten automation running on a changed world's rules can become an incident itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطوات دليل SOAR: تلقائي مقابل معتمد بشريًا (اصطناعي)\nsteps = [("enrich alert context", "auto"), ("open ticket", "auto"),\n         ("purge phishing copies", "auto"), ("isolate prod server", "approve"),\n         ("disable admin account", "approve")]\nfor step, mode in steps:\n    print(f"{mode:8s} {step}")',
          explanation: {
            ar: "حد الأتمتة يرسمه أثر الخطأ لا سرعة التنفيذ.",
            en: "Automation's limit is drawn by error impact, not execution speed.",
          },
          expectedOutput: "auto     enrich alert context\nauto     open ticket\nauto     purge phishing copies\napprove  isolate prod server\napprove  disable admin account",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أتمتة إجراء فوضوي تنتج فوضى أسرع",
            en: "Warning: automating a chaotic procedure produces faster chaos",
          },
          body: {
            ar: "أنضج الإجراء يدويًا ووثّقه، ثم أتمته.",
            en: "Mature and document the procedure manually, then automate it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حظر مؤشرات بلا انتهاء صلاحية",
          en: "Mistake: blocking indicators without expiry",
        },
        body: {
          ar: "حظر أبدي لمؤشر عابر يعطل شرعيًا لاحقًا ويخفي سبب العطل.",
          en: "Eternal blocks on transient indicators later break legitimate services and hide the cause.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صيد بلا فرضية ولا توثيق",
          en: "Mistake: hunting without hypothesis or documentation",
        },
        body: {
          ar: "تصفح عشوائي لا يبني ثقة ولا قاعدة ولا ذاكرة فريق.",
          en: "Random browsing builds neither confidence, rule, nor team memory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أتمتة قرارات خطرة بلا موافقة",
          en: "Mistake: automating dangerous decisions without approval",
        },
        body: {
          ar: "عزل إنتاجي آلي خاطئ قد يكلف أكثر من الحادثة نفسها.",
          en: "A wrong automatic production isolation may cost more than the incident.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم ثلاثة مؤشرات",
          en: "Exercise: evaluate three indicators",
        },
        prompt: {
          ar: "مؤشرات واردة: نطاق تصيد يستهدف قطاعك أمس بثقة عالية، عنوان IP عمره سنة من قائمة عامة، بصمة ملف لتقنية لا تستخدمها منظمتك. قرر لكل: بحث رجعي، مراقبة، حظر مؤقت، أو تجاهل موثق، مع انتهاء صلاحية.",
          en: "Incoming indicators: a phishing domain targeting your sector yesterday with high confidence, a year-old IP from a public list, a file hash for technology your org does not use. Decide each: retro hunt, watch, temporary block, or documented ignore, with expiry.",
        },
        requirements: {
          ar: [
            "قرار مبرر بصلة وحداثة وثقة لكل مؤشر.",
            "انتهاء صلاحية لكل إجراء حظر أو مراقبة.",
          ],
          en: [
            "Decision justified by relevance, freshness, confidence per indicator.",
            "Expiry for every block or watch action.",
          ],
        },
        hint: {
          ar: "الصلة ببيئتك تسبق شهرة المؤشر.",
          en: "Relevance to your environment beats indicator fame.",
        },
        solution: {
          language: "bash",
          code: "cat > intel.txt <<'EOF'\nphishing domain (sector, yesterday, high conf):\n  retro-hunt 90d + block 30d + watch rule, review expiry\nyear-old public IP: ignore documented, no action\nhash for unused tech: ignore documented, revisit if adopted\nEOF\ncat intel.txt",
          explanation: {
            ar: "قرار لكل مؤشر بسياقه لا بحماس القائمة.",
            en: "A decision per indicator by context, not list enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرضية صيد كاملة",
          en: "Exercise: a complete hunting hypothesis",
        },
        prompt: {
          ar: "اكتب فرضية صيد من خريطة تغطية عمياء في الثبات (Persistence): السؤال القابل للدحض، البيانات والبحث، مدة الرجوع، وما تفعله عند نتيجة إيجابية وسلبية.",
          en: "Write a hunting hypothesis from a blind Persistence coverage area: falsifiable question, data and search, lookback period, and actions on positive and negative results.",
        },
        requirements: {
          ar: [
            "فرضية قابلة للدحض ببحث واحد محدد.",
            "إجراءان واضحان للإيجابية والسلبية.",
          ],
          en: [
            "Falsifiable hypothesis with one defined search.",
            "Clear actions for positive and negative outcomes.",
          ],
        },
        hint: {
          ar: "مهام مجدولة وحسابات جديدة وخدمات جديدة أبواب ثبات كلاسيكية.",
          en: "Scheduled tasks, new accounts, and new services are classic persistence doors.",
        },
        solution: {
          language: "bash",
          code: "cat > hunt.txt <<'EOF'\nHypothesis: no scheduled tasks created outside change windows (60d)\nData: endpoint task logs + change calendar, search by creator/window\nPositive: investigate creator account, build permanent rule\nNegative: document search + date, schedule quarterly repeat\nEOF\ncat hunt.txt",
          explanation: {
            ar: "صيد موثق بنتيجتين مخططتين قبل البحث.",
            en: "Documented hunt with both outcomes planned before searching.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستخبارات سياق وقرار وانتهاء صلاحية لا قائمة حظر.",
      "الصيد فرضية قابلة للدحض وبحث موثق بنتيجتيه.",
      "EDR وXDR وNDR عيون مختلفة، وSOAR يد إجرائية.",
      "أتمت الناضج الآمن واترك الخطر لموافقة بشرية.",
      "كل اكتشاف صيد يتحول لقاعدة كشف دائمة.",
    ],
    takeawaysEn: [
      "Intelligence is context, decision, and expiry—not a blocklist.",
      "Hunting is a falsifiable hypothesis and documented search, either outcome.",
      "EDR, XDR, NDR are different eyes; SOAR is a procedural hand.",
      "Automate mature and safe; keep dangerous for human approval.",
      "Every hunt discovery becomes a permanent detection rule.",
    ],
    glossary: [
      {
        term: "استخبارات التهديدات (Threat intelligence)",
        definition: {
          ar: "معرفة سياقية بمن يستهدفك وكيف ومتى تنتهي مؤشراته.",
          en: "Contextual knowledge of who targets you, how, and indicator expiry.",
        },
      },
      {
        term: "مؤشر الاختراق (Indicator of compromise (IOC))",
        definition: {
          ar: "أثر قابل للبحث كالنطاق أو البصمة يدل على نشاط ضار.",
          en: "Searchable artifact like a domain or hash indicating harmful activity.",
        },
      },
      {
        term: "الصيد (Threat hunting)",
        definition: {
          ar: "بحث استباقي بفرضية عن اختراق بلا تنبيه.",
          en: "Hypothesis-driven proactive search for unalerted compromise.",
        },
      },
      {
        term: "الكشف والاستجابة على الأجهزة (EDR)",
        definition: {
          ar: "رؤية عمليات الجهاز وعزله عند الخطر.",
          en: "Endpoint process visibility and isolation when dangerous.",
        },
      },
      {
        term: "أتمتة وتنسيق الاستجابة (SOAR)",
        definition: {
          ar: "أتمتة خطوات إجرائية متكررة بحدود موافقة.",
          en: "Automating repetitive procedural steps within approval limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نتائج صيد تصبح قيمة دائمة (ربع اصطناعي)\nhunts = {"documented negative": 7, "new rule built": 3,\n         "silent compromise found": 1, "visibility gap closed": 2}\nfor outcome, count in hunts.items():\n    print(f"{outcome:28s} {count}")',
    quiz: [
      {
        questionAr:
          "مؤشر IP عمره سنة من قائمة عامة لا صلة له بقطاعك. القرار الأنضج؟",
        questionEn:
          "A year-old IP indicator from a public list, irrelevant to your sector. Most mature decision?",
        optionsAr: [
          "حظر أبدي احتياطًا",
          "بحث رجعي عاجل في كل السجلات",
          "تجاهل موثق؛ الصلة والحداثة والثقة تحكم",
          "تصعيد للإدارة كحادثة",
        ],
        optionsEn: [
          "Eternal block just in case",
          "Urgent retro hunt across all logs",
          "Documented ignore; relevance, freshness, confidence rule",
          "Escalate to management as an incident",
        ],
        answer: 2,
        explanationAr: "مؤشر بلا صلة ضجيج مستورد لا إجراء.",
        explanationEn: "An irrelevant indicator is imported noise, not action.",
      },
      {
        questionAr: "ما الذي يجعل الصيد علميًا لا تصفحًا؟",
        questionEn: "What makes hunting scientific, not browsing?",
        optionsAr: [
          "عدد ساعات البحث الطويلة",
          "أداة غالية الثمن",
          "سرية النتائج عن الفريق",
          "فرضية قابلة للدحض وبحث موثق بنتيجتيه",
        ],
        optionsEn: [
          "Long search hours",
          "An expensive tool",
          "Keeping results secret from the team",
          "Falsifiable hypothesis and documented search, either outcome",
        ],
        answer: 3,
        explanationAr: "الفرضية والتوثيق يبنيان ثقة وقواعد.",
        explanationEn:
          "Hypothesis and documentation build confidence and rules.",
      },
      {
        questionAr: "أي خطوة SOAR تحتاج موافقة بشرية غالبًا؟",
        questionEn: "Which SOAR step usually needs human approval?",
        optionsAr: [
          "عزل خادم إنتاجي عن الشبكة",
          "إثراء تنبيه بسياق أصل",
          "فتح تذكرة وربط قضية",
          "بحث مؤشر في السجلات",
        ],
        optionsEn: [
          "Isolating a production server from the network",
          "Enriching an alert with asset context",
          "Opening a ticket and linking a case",
          "Searching an indicator in logs",
        ],
        answer: 0,
        explanationAr: "حد الأتمتة يرسمه أثر الخطأ.",
        explanationEn: "Automation's limit is drawn by error impact.",
      },
      {
        questionAr:
          "اكتشف صيدٌ مهمة ثبات صامتة على جهازين. الخطوة الدائمة الأهم بعد الاحتواء؟",
        questionEn:
          "A hunt finds silent persistence tasks on two machines. Most important permanent step after containment?",
        optionsAr: [
          "نسيان الأمر بعد تنظيف الجهازين",
          "بناء قاعدة كشف دائمة على النمط وبحث رجعي واسع",
          "حظر عنوان واحد وانتهى",
          "إلغاء برنامج الصيد",
        ],
        optionsEn: [
          "Forget it after cleaning both machines",
          "Build a permanent detection rule on the pattern and wide retro hunt",
          "Block one address and done",
          "Cancel the hunting program",
        ],
        answer: 1,
        explanationAr: "الاكتشاف الواحد يجب أن يصبح عينًا دائمة.",
        explanationEn: "One discovery must become a permanent eye.",
      },
    ],
  },
];
