import type { CourseLesson } from "@/data/course-types";

export const socUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "incident-response-lifecycle-nist",
    titleAr:
      "دورة حياة الاستجابة للحوادث (Incident Response Lifecycle): من الاستعداد إلى الدروس المستفادة",
    titleEn: "Incident response lifecycle: from preparation to lessons learned",
    summaryAr:
      "الاستجابة للحوادث (Incident Response) ليست ارتجالًا وقت الأزمة بل دورة حياة معروفة في إطار NIST: استعداد، كشف وتحليل، احتواء واستئصال وتعافٍ، ثم نشاط ما بعد الحادثة. هذا الدرس يرسم المراحل وقراراتها وصلاحياتها، لأن فريقًا يعرف مرحلته الحالية لا يخلط بين جمع الأدلة والتنظيف المتسرع.",
    summaryEn:
      "Incident response is not crisis improvisation but a known lifecycle in the NIST framework: preparation; detection and analysis; containment, eradication, and recovery; then post-incident activity. This lesson maps the phases, their decisions and authorities, because a team knowing its current phase never confuses evidence collection with hasty cleanup.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "فرز التنبيهات وتصعيدها وأدوار مركز العمليات.",
      "مصادر السجلات والخط الزمني الموحد الوقت.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Alert triage, escalation, and SOC roles.",
      "Log sources and the unified-time timeline.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "تعداد مراحل دورة حياة NIST الأربع وهدف كل مرحلة.",
      "التمييز بين الاحتواء (Containment) والاستئصال (Eradication) والتعافي (Recovery).",
      "تحديد ما يُجهز في الاستعداد قبل أي حادثة.",
      "اتخاذ قرار مرحلة: متى ننتقل ومتى نعود خطوة؟",
      "إدارة حادثة كمشروع بأدوار وقائد وسجل قرارات.",
    ],
    objectivesEn: [
      "List the four NIST lifecycle phases and each goal.",
      "Distinguish containment, eradication, and recovery.",
      "Specify what preparation readies before any incident.",
      "Make phase decisions: when to advance, when to step back?",
      "Run an incident as a project with roles, commander, and decision log.",
    ],
    explanationAr: [
      "إطار NIST SP 800-61 يقسم الاستجابة أربع مراحل: الاستعداد (Preparation) ببناء القدرة قبل الحاجة، الكشف والتحليل (Detection and Analysis) بتأكيد الحادثة ونطاقها، الاحتواء والاستئصال والتعافي (Containment, Eradication, Recovery) بوقف الضرر وإزالة السبب وعودة الخدمة، ونشاط ما بعد الحادثة (Post-Incident Activity) بالتعلم والتحسين. المراحل ليست خطًا مستقيمًا دائمًا؛ اكتشاف نطاق أوسع أثناء التعافي يعيدك للتحليل دون خجل.",
      "الاستعداد هو المرحلة التي تُربح فيها الحوادث قبل وقوعها: خطة مكتوبة، أدوار وصلاحيات معلنة، قوائم اتصال محدثة، أدوات وصول جاهزة، نسخ احتياطية مختبرة الاستعادة، وقوالب تواصل داخلي وخارجي. حادثة بلا استعداد تتحول إلى اجتماع تعارف تحت النار.",
      "قائد الحادثة (Incident Commander) يدير القرار والإيقاع لا كل التفاصيل التقنية: يعلن الخطورة، يوزع الأدوار، يعقد تحديثات منتظمة، ويحسم مقايضات السرعة مقابل الأدلة والخدمة مقابل الأمن. سجل قرارات (Decision Log) مختوم بالوقت يحمي الفريق من إعادة جدال ما حُسم ومن نسيان لماذا حُسم.",
    ],
    explanationEn: [
      "NIST SP 800-61 divides response into four phases: Preparation, building capability before need; Detection and Analysis, confirming the incident and its scope; Containment, Eradication, and Recovery, stopping harm, removing cause, restoring service; and Post-Incident Activity, learning and improving. Phases are not always linear; discovering wider scope during recovery returns you to analysis without shame.",
      "Preparation is where incidents are won before they happen: written plan, declared roles and authorities, updated contact lists, ready access tooling, restore-tested backups, and internal/external communication templates. An incident without preparation becomes an introduction meeting under fire.",
      "The incident commander manages decisions and cadence, not every technical detail: declaring severity, assigning roles, holding regular updates, and settling speed-vs-evidence and service-vs-security trade-offs. A timestamped decision log protects the team from re-arguing settled matters and forgetting why they were settled.",
    ],
    sections: [
      {
        title: {
          ar: "المراحل الأربع بقراراتها",
          en: "The four phases and their decisions",
        },
        paragraphs: {
          ar: [
            "في الكشف والتحليل السؤال: هل هذه حادثة فعلًا وما نطاقها وأثرها؟ في الاحتواء: كيف نوقف النزيف الآن بأقل ضرر جانبي؟ في الاستئصال: كيف نزيل سبب الوجود كله لا عرضه؟ في التعافي: كيف نعيد الخدمة بأمان ونراقب عودة النشاط؟ خلط الأسئلة ينتج تنظيفًا قبل فهم النطاق، فيعود المهاجم من باب لم يُرَ.",
            "لكل مرحلة مخرج واضح: تحليل يخرج بنطاق وخطورة، احتواء يخرج بضرر موقوف، استئصال يخرج بسبب مزال ومداخل مغلقة، تعافٍ يخرج بخدمة مراقبة، وما بعد حادثة يخرج بتحسينات مالكة ومواعيد.",
          ],
          en: [
            "In detection and analysis the question: is this truly an incident, what scope and impact? In containment: how stop the bleeding now with least collateral? In eradication: how remove the whole cause, not its symptom? In recovery: how restore service safely and watch for return? Mixing questions produces cleanup before scope is understood, and the attacker returns through an unseen door.",
            "Each phase has a clear exit: analysis exits with scope and severity, containment with harm stopped, eradication with cause removed and entries closed, recovery with monitored service, post-incident with owned improvements and dates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# متتبع مرحلة حادث بمعايير خروج (اصطناعي)\nphases = [("preparation", True), ("detection/analysis", True),\n          ("containment", True), ("eradication", False), ("recovery", False)]\nfor name, done in phases:\n    print(f"{\'[x]\' if done else \'[ ]\'} {name}")',
          explanation: {
            ar: "تتبع مرحلة الحادثة ومخرج كل مرحلة يمنع خلط الأسئلة.",
            en: "Tracking incident phase and each exit prevents mixing questions.",
          },
          expectedOutput: "[x] preparation\n[x] detection/analysis\n[x] containment\n[ ] eradication\n[ ] recovery",
        },
        table: {
          title: {
            ar: "قرار: أي مرحلة نحن فيها وما سؤالها؟",
            en: "Decision: which phase are we in and what is its question?",
          },
          headers: {
            ar: ["المرحلة", "سؤالها الحاكم", "خطأ خلطها"],
            en: ["Phase", "Governing question", "Mixing mistake"],
          },
          rows: [
            {
              cellsAr: [
                "الكشف والتحليل",
                "هل هي حادثة وما نطاقها؟",
                "تنظيف قبل فهم النطاق",
              ],
              cellsEn: [
                "Detection & analysis",
                "Is it an incident, what scope?",
                "Cleaning before understanding scope",
              ],
            },
            {
              cellsAr: [
                "الاحتواء",
                "كيف نوقف الضرر الآن؟",
                "انتظار حل كامل بينما النزيف مستمر",
              ],
              cellsEn: [
                "Containment",
                "How stop harm now?",
                "Waiting for a complete fix while bleeding continues",
              ],
            },
            {
              cellsAr: [
                "الاستئصال",
                "كيف نزيل السبب كله؟",
                "حذف ملف واحد وترك باب الثبات",
              ],
              cellsEn: [
                "Eradication",
                "How remove the whole cause?",
                "Deleting one file, leaving persistence door",
              ],
            },
            {
              cellsAr: [
                "التعافي",
                "كيف نعود بأمان ونراقب؟",
                "إعلان انتهاء بلا مراقبة عودة",
              ],
              cellsEn: [
                "Recovery",
                "How return safely and monitor?",
                "Declaring done without watching for return",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العودة مرحلة للخلف نضج لا فشل",
            en: "Note: stepping a phase back is maturity, not failure",
          },
          body: {
            ar: "نطاق أوسع مكتشف يعيدك للتحليل؛ الإصرار على التقدم الأعمى هو الفشل.",
            en: "Wider scope discovered returns you to analysis; insisting on blind progress is failure.",
          },
        },
      },
      {
        title: {
          ar: "الاستعداد: ما يُجهز قبل الحاجة",
          en: "Preparation: readied before need",
        },
        paragraphs: {
          ar: [
            "قائمة استعداد عملية: خطة استجابة قصيرة قابلة للتنفيذ، مصفوفة صلاحيات (من يعزل خادمًا؟ من يعطل حساب مدير؟ من يخاطب العملاء؟)، اتصالات محدثة تشمل قانونيًا وتأمينًا ومزودين، وصول طارئ موثق للأدوات، نسخ احتياطية معزولة مختبرة، وتمارين محاكاة (Tabletop) دورية تكشف الفجوات بلا أزمة حقيقية.",
            "اختبر الاستعداد كما تختبر النسخ: اتصل بقائمة الاتصال فعلًا، واستعد نسخة فعلًا، واعزل جهاز اختبار فعلًا. خطة لم تُلمس منذ كتابتها وثيقة أمل لا قدرة.",
          ],
          en: [
            "A practical preparation list: short executable response plan, authority matrix (who isolates a server, disables an admin, speaks to customers), updated contacts including legal, insurance, and vendors, documented emergency tool access, isolated restore-tested backups, and periodic tabletop exercises revealing gaps without a real crisis.",
            "Test preparation as you test backups: actually call the contact list, actually restore a backup, actually isolate a test machine. A plan untouched since writing is a hope document, not a capability.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > readiness.txt <<'EOF'\n[ ] plan + authority matrix reviewed this quarter\n[ ] contacts called and confirmed\n[ ] backup restore tested on isolated host\n[ ] emergency access to EDR/SIEM verified\n[ ] tabletop exercise scheduled with legal + comms\nEOF\ncat readiness.txt",
          explanation: {
            ar: "قائمة استعداد قابلة للفحص الفعلي لا للادعاء.",
            en: "A preparation checklist verifiable in fact, not claim.",
          },
          expectedOutput: "[ ] plan + authority matrix reviewed this quarter",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الصلاحيات تُمنح قبل الحادثة لا أثناءها",
            en: "Tip: authorities are granted before the incident, not during",
          },
          body: {
            ar: "محلل يحتاج موافقة ثلاث طبقات لعزل جهاز مخترق سيشاهد الضرر ينتشر بأدب.",
            en: "An analyst needing three approval layers to isolate a compromised machine will politely watch harm spread.",
          },
        },
      },
      {
        title: {
          ar: "ما بعد الحادثة: تعلم بلا لوم وتحسين بمالك",
          en: "Post-incident: blameless learning, owned improvement",
        },
        paragraphs: {
          ar: [
            "مراجعة ما بعد الحادثة (Post-Incident Review) تجيب: ما الخط الزمني؟ أين تأخرنا ولماذا؟ ما الذي عمل جيدًا؟ ما التحسينات بمالك وموعد؟ بلا لوم أشخاص وبلا تجميل حقائق؛ الهدف نظام أقوى لا مذنب معلن. تحسينات بلا مالك وموعد أمنيات مؤجلة للحادثة التالية.",
            "أغلق الحلقة: تحسينات تتحول إلى قواعد كشف ومصادر سجلات وصلاحيات وتدريب، وتُتابع حتى الإنجاز في اجتماعات منتظمة. حادثة لم تغير شيئًا درس مدفوع الثمن أُلقي في المهملات.",
          ],
          en: [
            "The post-incident review answers: what was the timeline, where did we delay and why, what worked well, what improvements with owner and date? No blaming people, no beautifying facts; the goal is a stronger system, not a declared culprit. Improvements without owner and date are wishes deferred to the next incident.",
            "Close the loop: improvements become detection rules, log sources, authorities, and training, tracked to completion in regular meetings. An incident that changed nothing is an expensive lesson thrown away.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحسينات بعد حادث بمالكين وتواريخ (اصطناعي)\nactions = [("new persistence rule", "detection eng", "2027-01-15"),\n           ("isolated backup test", "platform", "2027-01-20"),\n           ("authority matrix update", "soc lead", "2027-01-10")]\nfor action, owner, due in sorted(actions, key=lambda a: a[2]):\n    print(due, owner, "-", action)',
          explanation: {
            ar: "تحسينات بمالك وموعد تُتابع حتى الإنجاز.",
            en: "Improvements with owner and date tracked to completion.",
          },
          expectedOutput: "2027-01-10 soc lead - authority matrix update\n2027-01-15 detection eng - new persistence rule\n2027-01-20 platform - isolated backup test",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مراجعة لوم تقتل الإبلاغ المبكر التالي",
            en: "Warning: a blame review kills the next early report",
          },
          body: {
            ar: "من عوقب على صدقه اليوم سيصمت غدًا حتى تتأكد الكارثة.",
            en: "Whoever is punished for honesty today stays silent tomorrow until disaster is certain.",
          },
        },
      },

      {
        title: {
          ar: "ست مراحل PICERL وخريطتها على NIST: تحضير إلى دروس مستفادة",
          en: "The six PICERL phases mapped to NIST: preparation to lessons learned",
        },
        paragraphs: {
          ar: [
            "إطار NIST SP 800-61 بأربع مراحل وإطار PICERL بست يصفان الرحلة نفسها بتفصيل مختلف، ومعرفة الخريطة تمنع جدل المصطلحات وقت الأزمة: (1) التحضير Preparation يقابل مرحلة NIST الأولى. (2) الكشف والتحليل Identification يقابل الثانية. (3) الاحتواء Containment و(4) الاستئصال Eradication و(5) الاسترداد Recovery تفصّل مرحلة NIST الثالثة إلى ثلاث قرارات منفصلة بمعايير انتقال. (6) الدروس المستفادة Lessons Learned تقابل الرابعة. سيناريو سهل: حساب مخترق — تحضيرك صلاحيات إلغاء جلسات جاهزة، كشفك تنبيه سفر مستحيل، احتواؤك قتل الجلسات، استئصالك إزالة قاعدة بريد خبيثة وعامل ثانٍ مزروع، استردادك دخول مراقب بكلمة جديدة، ودروسك قاعدة كشف مضبوطة ومالك وتاريخ.",
            "أخطر خلط هو اعتبار الاحتواء استئصالًا: عزل جهاز يوقف الضرر ولا يزيل سببه، وإعلان الاسترداد قبل الاستئصال يعيد المهاجم من الباب نفسه. لكل انتقال معيار مكتوب يوقعه قائد الحادثة، والعودة مرحلة للخلف عند دليل جديد نضج لا فشل.",
          ],
          en: [
            "NIST SP 800-61 with four phases and PICERL with six describe the same journey at different detail, and knowing the map prevents terminology arguments mid-crisis: (1) Preparation matches NIST phase one. (2) Identification matches phase two. (3) Containment, (4) Eradication, and (5) Recovery split NIST phase three into three separate decisions with transition criteria. (6) Lessons Learned matches phase four. Easy scenario: a compromised account — your preparation is ready session-revocation authority, identification is an impossible-travel alert, containment is killing sessions, eradication is removing a malicious mail rule and planted second factor, recovery is monitored sign-in with a new password, and lessons are a tuned detection rule with owner and date.",
            "The most dangerous confusion is treating containment as eradication: isolating a machine stops harm without removing its cause, and declaring recovery before eradication lets the attacker back through the same door. Every transition has a written criterion signed by the incident commander, and moving one phase back on new evidence is maturity, not failure.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# PICERL -> NIST SP 800-61 map (one compromised test account)\n# 1 Preparation   -> NIST 1  session-revoke authority ready\n# 2 Identification-> NIST 2  impossible-travel alert triaged\n# 3 Containment   -> NIST 3  sessions + refresh tokens revoked\n# 4 Eradication   -> NIST 3  mail rule + planted MFA removed\n# 5 Recovery      -> NIST 3  monitored sign-in, new password\n# 6 Lessons       -> NIST 4  rule tuned, owner + date recorded\n# Containment stops harm; eradication removes cause. Never swap.",
          explanation: {
            ar: "ست مراحل مفصلة على أربع؛ الاحتواء يوقف الضرر والاستئصال يزيل السبب ولا يتبادلان.",
            en: "Six detailed phases over four; containment stops harm and eradication removes cause, never swapped.",
          },
          expectedOutput: "3 Containment",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف متسرع قبل فهم النطاق",
          en: "Mistake: hasty cleanup before understanding scope",
        },
        body: {
          ar: "حذف العرض وترك الباب يعيد المهاجم بعد إعلان النصر.",
          en: "Deleting the symptom and leaving the door returns the attacker after victory is declared.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة استجابة لم تُختبر قط",
          en: "Mistake: a response plan never tested",
        },
        body: {
          ar: "أول اختبار حقيقي للخطة لا يجب أن يكون الحادثة نفسها.",
          en: "The plan's first real test must not be the incident itself.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قرارات أزمة بلا سجل مختوم بالوقت",
          en: "Mistake: crisis decisions without a timestamped log",
        },
        body: {
          ar: "ذاكرة الأزمة انتقائية؛ السجل يحمي القرار والفريق معًا.",
          en: "Crisis memory is selective; the log protects decision and team alike.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف إجراءات على المراحل",
          en: "Exercise: classify actions into phases",
        },
        prompt: {
          ar: "صنّف: عزل جهاز مخترق، حذف مهمة ثبات، استعادة خادم من نسخة نظيفة، كتابة قاعدة كشف جديدة، تأكيد نطاق الحسابات المتأثرة، تدريب الفريق على تمرين محاكاة. اذكر مرحلة كل وسببها.",
          en: "Classify: isolating a compromised machine, deleting a persistence task, restoring a server from clean backup, writing a new detection rule, confirming affected-account scope, running a tabletop exercise. Name each phase and why.",
        },
        requirements: {
          ar: [
            "مرحلة صحيحة لكل إجراء من الستة.",
            "تعليل بسؤال المرحلة الحاكم.",
          ],
          en: [
            "Correct phase for each of six actions.",
            "Justification by the phase's governing question.",
          ],
        },
        hint: {
          ar: "اسأل: هل يوقف ضررًا، يزيل سببًا، يعيد خدمة، أم يجهز مستقبلًا؟",
          en: "Ask: stops harm, removes cause, restores service, or prepares future?",
        },
        solution: {
          language: "bash",
          code: "cat > phases.txt <<'EOF'\nisolate machine        -> containment\ndelete persistence     -> eradication\nrestore clean backup   -> recovery\nnew detection rule     -> post-incident / preparation\nconfirm account scope  -> detection & analysis\ntabletop exercise      -> preparation\nEOF\ncat phases.txt",
          explanation: {
            ar: "تصنيف الإجراءات بمراحلها يمنع خلط الأسئلة وقت الأزمة.",
            en: "Classifying actions by phase prevents mixing questions in crisis.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصفوفة صلاحيات أزمة",
          en: "Exercise: crisis authority matrix",
        },
        prompt: {
          ar: "صمم مصفوفة صلاحيات لشركة متوسطة: عزل جهاز، عزل خادم إنتاجي، تعطيل حساب مدير، إيقاف خدمة عملاء، مخاطبة عملاء وجهة تنظيمية. حدد من يقرر ومن يُبلَّغ ومهلة القرار.",
          en: "Design an authority matrix for a mid-size company: isolate endpoint, isolate production server, disable admin account, stop a customer service, address customers and regulator. Specify decider, notified, and decision deadline.",
        },
        requirements: {
          ar: ["صلاحيات متدرجة بحسب أثر القرار.", "مهلة قرار لكل صلاحية حرجة."],
          en: [
            "Authorities graduated by decision impact.",
            "Decision deadline per critical authority.",
          ],
        },
        hint: {
          ar: "كلما زاد أثر الخطأ زادت الطبقات، وكلما زاد أثر التأخير قلّت.",
          en: "Higher error impact, more layers; higher delay impact, fewer.",
        },
        solution: {
          language: "bash",
          code: "cat > authority.txt <<'EOF'\nisolate endpoint: analyst decides, lead notified, immediate\nisolate prod server: incident commander, ops notified, 15m\ndisable admin: commander + identity owner, 15m\nstop customer service: commander + business owner, 30m\ncustomer/regulator comms: legal + comms lead, per obligations\nEOF\ncat authority.txt",
          explanation: {
            ar: "صلاحيات معلنة قبل الأزمة تختصر زمن الاحتواء.",
            en: "Authorities declared before crisis shorten containment time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دورة NIST: استعداد، كشف وتحليل، احتواء واستئصال وتعافٍ، تعلم.",
      "لكل مرحلة سؤال حاكم ومخرج واضح.",
      "الاستعداد المختبر يربح الحوادث قبل وقوعها.",
      "قائد حادثة وسجل قرارات يديران الإيقاع والمقايضات.",
      "ما بعد الحادثة تحسينات بمالك وموعد بلا لوم.",
    ],
    takeawaysEn: [
      "NIST cycle: preparation, detection/analysis, containment/eradication/recovery, learning.",
      "Each phase has a governing question and clear exit.",
      "Tested preparation wins incidents before they happen.",
      "Incident commander and decision log manage cadence and trade-offs.",
      "Post-incident means owned, dated improvements without blame.",
    ],
    glossary: [
      {
        term: "الاستجابة للحوادث (Incident response)",
        definition: {
          ar: "عملية منظمة لتأكيد الحوادث واحتوائها والتعافي والتعلم.",
          en: "Organized process to confirm, contain, recover, and learn.",
        },
      },
      {
        term: "الاحتواء (Containment)",
        definition: {
          ar: "وقف انتشار الضرر بأقل أثر جانبي.",
          en: "Stopping harm spread with least collateral.",
        },
      },
      {
        term: "الاستئصال (Eradication)",
        definition: {
          ar: "إزالة سبب وجود المهاجم ومداخله كلها.",
          en: "Removing the attacker's cause and all entries.",
        },
      },
      {
        term: "التعافي (Recovery)",
        definition: {
          ar: "عودة الخدمة بأمان مع مراقبة الرجوع.",
          en: "Restoring service safely while watching for return.",
        },
      },
      {
        term: "قائد الحادثة (Incident commander)",
        definition: {
          ar: "مدير قرارات الحادثة وإيقاعها وتواصلها.",
          en: "Manager of incident decisions, cadence, and communication.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# إعلان خطورة يقود إيقاعًا (اصطناعي)\nseverity = "SEV1"\ncadence = {"SEV1": "update every 30m", "SEV2": "update every 2h",\n           "SEV3": "daily update"}\nprint(severity, "->", cadence[severity])',
    quiz: [
      {
        questionAr: "عزلت جهازًا مخترقًا عن الشبكة دون تنظيفه بعد. أي مرحلة؟",
        questionEn:
          "You isolated a compromised machine without cleaning it yet. Which phase?",
        optionsAr: [
          "التعافي الكامل",
          "الاستعداد",
          "ما بعد الحادثة",
          "الاحتواء: وقف الانتشار قبل الاستئصال",
        ],
        optionsEn: [
          "Full recovery",
          "Preparation",
          "Post-incident",
          "Containment: stopping spread before eradication",
        ],
        answer: 3,
        explanationAr: "العزل يوقف النزيف؛ الاستئصال والتعافي لاحقان.",
        explanationEn:
          "Isolation stops bleeding; eradication and recovery follow.",
      },
      {
        questionAr:
          "أثناء التعافي اكتشفت حسابات متأثرة لم تكن في النطاق. التصرف الناضج؟",
        questionEn:
          "During recovery you discover affected accounts outside scope. Mature move?",
        optionsAr: [
          "العودة للتحليل وتوسيع النطاق قبل إعلان الانتهاء",
          "إخفاء الاكتشاف لحماية الجدول",
          "إعلان انتهاء فوري",
          "حذف الحسابات دون تحقيق",
        ],
        optionsEn: [
          "Return to analysis and widen scope before declaring done",
          "Hide the discovery to protect schedule",
          "Declare done immediately",
          "Delete accounts without investigation",
        ],
        answer: 0,
        explanationAr: "المراحل تتراجع عند دليل جديد دون خجل.",
        explanationEn: "Phases step back on new evidence without shame.",
      },
      {
        questionAr: "ما أثمن ما يجهزه الاستعداد قبل الحادثة؟",
        questionEn: "What is preparation's most valuable readiness?",
        optionsAr: [
          "شاشة أكبر لغرفة العمليات",
          "صلاحيات واتصالات ونسخ مختبرة وخطة قابلة للتنفيذ",
          "قائمة أمنيات أدوات",
          "شعار فريق جديد",
        ],
        optionsEn: [
          "A bigger operations-room screen",
          "Authorities, contacts, tested backups, executable plan",
          "A tool wish list",
          "A new team logo",
        ],
        answer: 1,
        explanationAr: "القدرة المختبرة لا الوثائق الجميلة.",
        explanationEn: "Tested capability, not pretty documents.",
      },
      {
        questionAr: "مراجعة ما بعد حادثة ناجحة تنتهي بـ؟",
        questionEn: "A successful post-incident review ends with?",
        optionsAr: [
          "مذنب معلن وعقوبة",
          "تقرير يُحفظ ولا يُقرأ",
          "تحسينات بمالك وموعد تُتابع حتى الإنجاز بلا لوم",
          "وعد عام بأن لا يتكرر أبدًا",
        ],
        optionsEn: [
          "A declared culprit and punishment",
          "A report filed unread",
          "Owned, dated improvements tracked to completion, without blame",
          "A general promise it never recurs",
        ],
        answer: 2,
        explanationAr: "التعلم بلا مالك وموعد أمنية مؤجلة.",
        explanationEn: "Learning without owner and date is a deferred wish.",
      },
    ],
  },
  {
    slug: "investigation-workflow-timeline-hypothesis",
    titleAr:
      "سير التحقيق وبناء الخط الزمني (Investigation Workflow): فرضيات وأدلة ونطاق",
    titleEn:
      "Investigation workflow and timeline building: hypotheses, evidence, and scope",
    summaryAr:
      "التحقيق الجيد ليس تصفح سجلات بلا خطة، بل دورة فرضية وبحث ودليل: ماذا نظن حدث؟ ما الذي يؤكده أو يدحضه؟ ما النطاق الكامل؟ هذا الدرس يبني سير تحقيق منظمًا وخطًا زمنيًا (Timeline) موثقًا يصمد أمام مراجعة إدارة أو تدقيق أو جهة قانونية.",
    summaryEn:
      "Good investigation is not planless log browsing but a hypothesis-search-evidence cycle: what do we think happened, what confirms or refutes it, what is the full scope? This lesson builds a structured investigation workflow and documented timeline that withstands management, audit, or legal review.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "دورة حياة الاستجابة ومرحلة الكشف والتحليل.",
      "بحث SIEM ومصادر السجلات والوقت الموحد.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Response lifecycle and detection/analysis phase.",
      "SIEM search, log sources, and unified time.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "صياغة فرضيات تحقيق قابلة للتأكيد والدحض بالأدلة.",
      "بناء خط زمني موحد UTC من مصادر متعددة مع مصدر كل حدث.",
      "تحديد نطاق الحادثة: حسابات وأجهزة وبيانات وفترة زمنية.",
      "التمييز بين حقيقة مثبتة واستنتاج وشك معلن في التقرير.",
      "توسيع البحث بمحاور: حساب وجهاز وعنوان ومؤشر عبر الزمن.",
    ],
    objectivesEn: [
      "Form investigation hypotheses confirmable and refutable by evidence.",
      "Build a unified-UTC timeline from multiple sources citing each event's source.",
      "Define incident scope: accounts, machines, data, and time window.",
      "Distinguish proven fact, inference, and declared uncertainty in reporting.",
      "Pivot search by account, machine, address, and indicator across time.",
    ],
    explanationAr: [
      "يبدأ التحقيق بأسئلة لا ببحث عشوائي: ما أول نشاط ضار معروف؟ كيف دخل؟ ما الحسابات والأجهزة التي لمسها؟ ما البيانات التي وصلها أو خرجت؟ هل ما زال حاضرًا؟ كل سؤال فرضية تُختبر ببحث محدد، وكل نتيجة تفتح سؤالًا تاليًا أو تغلق بابًا. المحقق الجيد يكتب فرضياته؛ فالذاكرة تحت الضغط تعيد كتابة القصة لتناسب آخر دليل رأته.",
      "الخط الزمني (Timeline) عمود التحقيق الفقري: أحداث مرتبة UTC، لكل حدث مصدره ودرجة ثقته، من أول إشارة إلى آخر نشاط. فجوات الخط الزمني أسئلة معلنة لا فراغات مخجلة: «لا سجلات جهاز قبل 14 يومًا» حد معرفة يجب أن يعرفه قائد الحادثة قبل قرار الاحتواء أو إعلان النطاق.",
      "تحديد النطاق (Scoping) أخطر قرار تحقيقي: نطاق ضيق يترك مهاجمًا داخلًا، ونطاق واسع بلا دليل يعطل المنظمة ويهدر الثقة. يُبنى النطاق بمحاور بحث (Pivots): من حساب مشتبه إلى كل أجهزته، من جهاز إلى كل حساباته، من عنوان خارجي إلى كل من كلمه، عبر فترة تتسع حتى تتوقف النتائج الجديدة عن الظهور.",
    ],
    explanationEn: [
      "Investigation starts with questions, not random search: what is the first known harmful activity, how did it enter, which accounts and machines were touched, what data was reached or left, is it still present? Each question is a hypothesis tested by defined search; each result opens a next question or closes a door. Good investigators write hypotheses down; memory under pressure rewrites the story to fit the last evidence seen.",
      "The timeline is the investigation's spine: UTC-ordered events, each with source and confidence, from first signal to last activity. Timeline gaps are declared questions, not shameful blanks: 'no endpoint logs before 14 days ago' is a knowledge limit the commander must know before containment or scope declaration.",
      "Scoping is the most dangerous investigative decision: too narrow leaves an attacker inside; too wide without evidence disrupts the organization and wastes trust. Scope is built by pivots: from a suspect account to all its machines, from a machine to all its accounts, from an external address to all who talked to it, across a window widening until new results stop appearing.",
    ],
    sections: [
      {
        title: {
          ar: "دورة الفرضية والدليل",
          en: "Hypothesis and evidence cycle",
        },
        paragraphs: {
          ar: [
            "لكل فرضية اكتب: ما الدليل المؤكد المتوقع؟ ما الدليل الداحض؟ أين يبحث عنه؟ مثال: «الدخول الأول عبر تصيد» يتوقع بريدًا قبل الدخول ونقرًا أو مرفقًا؛ غيابهما بعد بحث شامل يدحض ويدفع لفرضية بيانات اعتماد مسروقة من مكان آخر. الدحض تقدم حقيقي لا فشل.",
            "احذر انحياز التأكيد (Confirmation Bias): بحث ما يؤيد قصتك فقط. عيّن صراحة بحثًا واحدًا على الأقل قد يهدم فرضيتك المفضلة؛ إن صمدت بعده ازدادت قوة.",
          ],
          en: [
            "For each hypothesis write: what confirming evidence is expected, what would refute it, where to search. Example: 'initial entry via phishing' expects mail before login and a click or attachment; their absence after thorough search refutes it and pushes a credentials-stolen-elsewhere hypothesis. Refutation is real progress, not failure.",
            "Beware confirmation bias: searching only what supports your story. Explicitly assign at least one search that could demolish your favorite hypothesis; surviving it makes it stronger.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# دفتر فرضيات: حالة من دليل (اصطناعي)\nhypotheses = [("entry via phishing", "refuted: no mail/click found"),\n              ("stolen credentials reused", "supported: impossible travel"),\n              ("data exported", "unknown: app logs gap 2 days")]\nfor name, status in hypotheses:\n    print(f"{name:28s} {status}")',
          explanation: {
            ar: "سجل فرضيات بحالة كل منها يمنع إعادة كتابة القصة بالذاكرة.",
            en: "A hypothesis ledger with statuses prevents memory rewriting the story.",
          },
          expectedOutput:
            "entry via phishing           refuted: no mail/click found\nstolen credentials reused    supported: impossible travel\ndata exported                unknown: app logs gap 2 days",
        },
        table: {
          title: {
            ar: "قرار: حقيقة أم استنتاج أم شك؟",
            en: "Decision: fact, inference, or uncertainty?",
          },
          headers: {
            ar: ["العبارة", "تصنيفها", "صياغة تقريرية صحيحة"],
            en: ["Statement", "Class", "Correct report wording"],
          },
          rows: [
            {
              cellsAr: [
                "سجل الهوية يظهر دخولًا 03:12 UTC",
                "حقيقة مثبتة (Fact)",
                "«سجل الهوية يظهر...» بمصدر ووقت",
              ],
              cellsEn: [
                "Identity log shows login 03:12 UTC",
                "Proven fact",
                "'Identity log shows...' with source and time",
              ],
            },
            {
              cellsAr: [
                "المهاجم سرق كلمة المرور من موقع آخر",
                "استنتاج (Inference)",
                "«يرجح أن... لأن لا أثر تصيد»",
              ],
              cellsEn: [
                "Attacker stole password elsewhere",
                "Inference",
                "'Likely... because no phishing trace'",
              ],
            },
            {
              cellsAr: [
                "لم تخرج أي بيانات",
                "شك معلن إن وجدت فجوة سجلات",
                "«لا دليل خروج ضمن سجلات متاحة؛ فجوة يومين»",
              ],
              cellsEn: [
                "No data left",
                "Declared uncertainty if log gap exists",
                "'No exit evidence in available logs; two-day gap'",
              ],
            },
            {
              cellsAr: [
                "النطاق حسابان فقط",
                "استنتاج مشروط ببحث محاور كامل",
                "«النطاق المعروف حسابان بعد بحث كذا»",
              ],
              cellsEn: [
                "Scope is two accounts only",
                "Inference conditional on full pivot search",
                "'Known scope two accounts after searching X'",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: «لا دليل» لا تعني «دليل عدم» عند وجود فجوات",
            en: "Note: 'no evidence' is not 'evidence of absence' amid gaps",
          },
          body: {
            ar: "صياغة الفرق بدقة تحمي القرار والتقرير معًا.",
            en: "Wording the difference precisely protects decision and report alike.",
          },
        },
      },
      {
        title: {
          ar: "بناء الخط الزمني من مصادر متعددة",
          en: "Building the timeline from multiple sources",
        },
        paragraphs: {
          ar: [
            "اجمع أحداث الهوية والجهاز والشبكة والبريد والتطبيق في جدول واحد: وقت UTC، حدث، فاعل، أصل، مصدر، ثقة. رتب وادمج المكرر، وعلّم أول نشاط ضار معروف وآخر نشاط، والفجوات بينهما. خط زمني بصري واحد يختصر اجتماعات كاملة من الجدل حول «ماذا حدث أولًا؟».",
            "احتفظ بالبحثات المستخدمة لبناء كل سطر؛ فخط زمني لا يمكن إعادة إنتاجه رأي منسق لا دليل. زميل آخر يجب أن يصل للجدول نفسه من البحثات المحفوظة.",
          ],
          en: [
            "Gather identity, endpoint, network, mail, and application events into one table: UTC time, event, actor, asset, source, confidence. Sort, merge duplicates, mark first known harmful activity, last activity, and gaps between. One visual timeline replaces whole meetings arguing 'what happened first?'",
            "Keep the searches producing each row; a timeline that cannot be reproduced is formatted opinion, not evidence. Another colleague must reach the same table from saved searches.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ادمج أحداث متعددة مصادر لخط زمني UTC واحد (اصطناعي)\nevents = [("03:15", "dns", "new domain query"), ("03:12", "identity", "odd login"),\n          ("03:20", "endpoint", "persistence task"), ("02:58", "mail", "phishing delivered")]\nfor time, source, event in sorted(events):\n    print(time, "UTC", f"{source:9s}", event)',
          explanation: {
            ar: "دمج مصادر متعددة في خط زمني واحد مرتب بالوقت الموحد.",
            en: "Merging multiple sources into one unified-time timeline.",
          },
          expectedOutput: "02:58 UTC mail      phishing delivered\n03:12 UTC identity  odd login\n03:15 UTC dns       new domain query\n03:20 UTC endpoint  persistence task",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علّم الفجوات في الخط الزمني بلون مختلف",
            en: "Tip: mark timeline gaps in a different color",
          },
          body: {
            ar: "فجوة مرئية سؤال بحث تالٍ؛ فجوة مخفية ثقة زائفة.",
            en: "A visible gap is the next search question; a hidden gap is false confidence.",
          },
        },
      },
      {
        title: {
          ar: "محاور البحث وتوسيع النطاق حتى الاستقرار",
          en: "Pivots and widening scope until stable",
        },
        paragraphs: {
          ar: [
            "ابدأ من بذرة معروفة: حساب أو جهاز أو عنوان. ابحث كل نشاطها، اجمع بذورًا جديدة، كرر حتى لا تظهر بذور جديدة؛ عندها يستقر النطاق المعروف. وسّع النافذة الزمنية للخلف حتى أول نشاط نظيف موثق، لأن أول تنبيه نادرًا أول نشاط.",
            "وثّق محاور بحثتها ولم تجد؛ نطاق موثق ببحث سلبي أقوى من نطاق معلن بثقة صوتية. «بحثنا العنوان عبر كل الحسابات 90 يومًا، لا لمس آخر» جملة تغلق بابًا بمسؤولية.",
          ],
          en: [
            "Start from a known seed: account, machine, or address. Search all its activity, collect new seeds, repeat until no new seeds appear; known scope stabilizes. Widen the time window backward to the first documented clean activity, because the first alert is rarely the first activity.",
            "Document pivots searched with no findings; scope documented by negative search beats scope declared with vocal confidence. 'We searched the address across all accounts for 90 days, no other touch' responsibly closes a door.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# توسع محور حتى يستقر نطاق (رسم اصطناعي)\ngraph = {"acct:sara": ["host:ws12", "ip:ext1"], "host:ws12": ["acct:svc"],\n         "ip:ext1": [], "acct:svc": ["host:fs2"], "host:fs2": []}\nseen, frontier = set(), ["acct:sara"]\nwhile frontier:\n    node = frontier.pop()\n    if node in seen: continue\n    seen.add(node); frontier += graph.get(node, [])\nprint("known scope:", sorted(seen))',
          explanation: {
            ar: "توسيع محاور البحث حتى لا تظهر بذور جديدة يستقر النطاق.",
            en: "Expanding pivots until no new seeds appear stabilizes scope.",
          },
          expectedOutput:
            "known scope: ['acct:sara', 'acct:svc', 'host:fs2', 'host:ws12', 'ip:ext1']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أول تنبيه ليس أول نشاط غالبًا",
            en: "Warning: the first alert is usually not the first activity",
          },
          body: {
            ar: "ارجع بالنافذة الزمنية حتى نشاط نظيف موثق قبل إعلان بداية الحادثة.",
            en: "Widen the window back to documented clean activity before declaring the incident's start.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: انحياز تأكيد يبحث ما يؤيد القصة فقط",
          en: "Mistake: confirmation bias searching only supporting evidence",
        },
        body: {
          ar: "عيّن بحثًا قد يهدم فرضيتك المفضلة صراحة.",
          en: "Explicitly assign a search that could demolish your favorite hypothesis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق ضيق من أول تنبيه فقط",
          en: "Mistake: narrow scope from the first alert only",
        },
        body: {
          ar: "المحاور والنافذة الرجعية يكشفان ما قبل التنبيه وبجانبه.",
          en: "Pivots and backward windows reveal what preceded and accompanied the alert.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تقرير يخلط حقيقة باستنتاج بشك",
          en: "Mistake: report mixing fact, inference, and uncertainty",
        },
        body: {
          ar: "صنّف كل عبارة؛ القرارات الخطرة تبنى على حقائق لا انطباعات.",
          en: "Classify every statement; dangerous decisions rest on facts, not impressions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط زمني من أحداث مبعثرة",
          en: "Exercise: timeline from scattered events",
        },
        prompt: {
          ar: "أحداث: بريد تصيد 02:58، دخول غريب 03:12، مهمة ثبات 03:20، تصدير بيانات 03:41، إلغاء جلسات 04:05 (كلها UTC). ابنِ خطًا زمنيًا بمصدر متوقع لكل حدث، وحدد أول نشاط ضار وفجوة بحث تالية.",
          en: "Events: phishing mail 02:58, odd login 03:12, persistence task 03:20, data export 03:41, session revoke 04:05 (all UTC). Build a timeline with expected source per event; name first harmful activity and a next search gap.",
        },
        requirements: {
          ar: ["ترتيب ومصدر لكل حدث من الخمسة.", "فجوة بحث معلنة بسؤال تالٍ."],
          en: [
            "Order and source for each of five events.",
            "Declared search gap with next question.",
          ],
        },
        hint: {
          ar: "اسأل ما قبل البريد: هل توجد حسابات أخرى تلقت الحملة؟",
          en: "Ask what preceded the mail: did other accounts receive the campaign?",
        },
        solution: {
          language: "bash",
          code: "cat > timeline.txt <<'EOF'\n02:58 mail     phishing delivered (first harmful known)\n03:12 identity odd login success\n03:20 endpoint persistence task created\n03:41 app      data export spike\n04:05 identity sessions revoked (containment)\nGap: other recipients of campaign? search mail gateway 7d\nEOF\ncat timeline.txt",
          explanation: {
            ar: "خط زمني بمصادر وفجوة معلنة أساس قرار سليم.",
            en: "A sourced timeline with declared gap grounds sound decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة محاور نطاق",
          en: "Exercise: scope pivot plan",
        },
        prompt: {
          ar: "بذرة: حساب خدمة مشتبه على خادم ملفات. اكتب خطة محاور من أربع خطوات على الأقل بنوافذ زمنية، وشرط إيقاف التوسيع، وتوثيق البحث السلبي.",
          en: "Seed: a suspect service account on a file server. Write a pivot plan of at least four steps with time windows, a stop-expansion condition, and negative-search documentation.",
        },
        requirements: {
          ar: [
            "أربعة محاور متمايزة: حساب وجهاز وعنوان وبيانات.",
            "شرط إيقاف معلن لاستقرار النطاق.",
          ],
          en: [
            "Four distinct pivots: account, machine, address, data.",
            "Declared stop condition for scope stability.",
          ],
        },
        hint: {
          ar: "توقف عندما لا تظهر بذور جديدة في جولة كاملة.",
          en: "Stop when a full round yields no new seeds.",
        },
        solution: {
          language: "bash",
          code: "cat > pivots.txt <<'EOF'\n1 account -> all hosts/logins 90d\n2 each host -> all accounts/processes 90d\n3 external addresses -> all internal talkers 90d\n4 data stores touched -> exports/access 90d\nStop: full round with no new seeds; log negative searches\nEOF\ncat pivots.txt",
          explanation: {
            ar: "محاور منهجية حتى الاستقرار تحدد نطاقًا يوثق به.",
            en: "Systematic pivots until stability define trustworthy scope.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحقيق دورة فرضية وبحث ودليل مكتوبة لا ذاكرة.",
      "الخط الزمني UTC بمصادر وفجوات معلنة عمود التحقيق.",
      "النطاق يبنى بمحاور حتى لا تظهر بذور جديدة.",
      "حقيقة واستنتاج وشك تصنيفات تقرير لا تخلط.",
      "أول تنبيه نادرًا أول نشاط؛ ارجع بالنافذة.",
    ],
    takeawaysEn: [
      "Investigation is a written hypothesis-search-evidence cycle, not memory.",
      "The UTC timeline with sources and declared gaps is the spine.",
      "Scope is built by pivots until no new seeds appear.",
      "Fact, inference, and uncertainty are report classes never mixed.",
      "First alert is rarely first activity; widen backward.",
    ],
    glossary: [
      {
        term: "الفرضية (Hypothesis)",
        definition: {
          ar: "تفسير مقترح قابل للتأكيد والدحض بالدليل.",
          en: "Proposed explanation confirmable and refutable by evidence.",
        },
      },
      {
        term: "الخط الزمني (Timeline)",
        definition: {
          ar: "أحداث مرتبة بوقت موحد ومصدر لكل حدث.",
          en: "Events ordered in unified time with a source each.",
        },
      },
      {
        term: "النطاق (Scope)",
        definition: {
          ar: "حدود الحادثة: حسابات وأجهزة وبيانات وفترة.",
          en: "Incident boundaries: accounts, machines, data, period.",
        },
      },
      {
        term: "محور البحث (Pivot)",
        definition: {
          ar: "الانتقال من بذرة معروفة إلى كل ما لمسته.",
          en: "Moving from a known seed to everything it touched.",
        },
      },
      {
        term: "انحياز التأكيد (Confirmation bias)",
        definition: {
          ar: "بحث ما يؤيد القصة فقط وتجاهل ما يهدمها.",
          en: "Searching only supporting evidence, ignoring refutation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# استقرار نطاق: بذور جديدة لكل جولة محور (اصطناعي)\nrounds = [4, 3, 1, 0]\nfor i, new in enumerate(rounds, 1):\n    print(f"round {i}: {new} new seeds", "-> stable" if new == 0 else "")',
    quiz: [
      {
        questionAr:
          "فرضيتك المفضلة «الدخول عبر تصيد» ولم تجد بريدًا ولا نقرًا بعد بحث شامل. الحكم؟",
        questionEn:
          "Your favorite 'entry via phishing' hypothesis finds no mail or click after thorough search. Verdict?",
        optionsAr: [
          "الفرضية مدحوضة؛ انتقل لبديل كبيانات اعتماد مسروقة",
          "الفرضية مؤكدة رغم غياب الدليل",
          "أوقف التحقيق كله",
          "احذف سجلات البريد",
        ],
        optionsEn: [
          "Hypothesis refuted; move to an alternative like stolen credentials",
          "Hypothesis confirmed despite missing evidence",
          "Stop the whole investigation",
          "Delete mail logs",
        ],
        answer: 0,
        explanationAr: "الدحض بالدليل تقدم تحقيقي حقيقي.",
        explanationEn: "Refutation by evidence is real investigative progress.",
      },
      {
        questionAr:
          "عبارة «لم تخرج بيانات» مع فجوة سجلات تطبيق يومين. صياغتها الصحيحة؟",
        questionEn:
          "'No data left' with a two-day app-log gap. Correct wording?",
        optionsAr: [
          "مؤكد أن لا بيانات خرجت",
          "لا دليل خروج ضمن سجلات متاحة مع فجوة يومين معلنة",
          "البيانات خرجت حتمًا",
          "لا حاجة لذكر الفجوة",
        ],
        optionsEn: [
          "Certain no data left",
          "No exit evidence in available logs, with a declared two-day gap",
          "Data certainly left",
          "No need to mention the gap",
        ],
        answer: 1,
        explanationAr: "لا دليل لا تعني دليل عدم عند وجود فجوات.",
        explanationEn: "No evidence is not evidence of absence amid gaps.",
      },
      {
        questionAr: "متى يستقر نطاق الحادثة المعروف؟",
        questionEn: "When does known incident scope stabilize?",
        optionsAr: [
          "عند أول تنبيه يصل",
          "بعد ساعة من بدء التحقيق دائمًا",
          "عندما لا تظهر بذور جديدة في جولة محاور كاملة",
          "عندما يتعب الفريق",
        ],
        optionsEn: [
          "At the first alert",
          "Always one hour into investigation",
          "When a full pivot round yields no new seeds",
          "When the team tires",
        ],
        answer: 2,
        explanationAr: "المحاور حتى الاستقرار تحدد النطاق.",
        explanationEn: "Pivots until stability define scope.",
      },
      {
        questionAr:
          "أول تنبيه وصل اليوم، وسجلات الجهاز تبدأ قبل 14 يومًا فقط. ما الحذر الواجب؟",
        questionEn:
          "First alert arrived today; endpoint logs start only 14 days ago. Required caution?",
        optionsAr: [
          "الحادثة بدأت اليوم حتمًا",
          "السجلات القديمة لا قيمة لها",
          "أغلق الحادثة لعدم اكتمال الأدلة",
          "النشاط قد يسبق السجلات؛ أعلن حد المعرفة ووسع بمصادر أخرى",
        ],
        optionsEn: [
          "Incident certainly started today",
          "Old logs are worthless",
          "Close the incident for incomplete evidence",
          "Activity may predate logs; declare knowledge limit and widen via other sources",
        ],
        answer: 3,
        explanationAr: "حدود الأدلة تعلن قبل قرارات النطاق.",
        explanationEn: "Evidence limits are declared before scope decisions.",
      },
    ],
  },
  {
    slug: "identity-compromise-incidents",
    titleAr:
      "حوادث اختراق الهوية (Identity Compromise): حسابات مسروقة وجلسات يجب قتلها",
    titleEn:
      "Identity compromise incidents: stolen accounts and sessions to kill",
    summaryAr:
      "الهوية هي المحيط الجديد: حساب واحد مخترق قد يفتح البريد والملفات والسحابة دون كسر أي جدار. هذا الدرس يحقق في حوادث اختراق الحسابات دفاعيًا: إشارات الدخول الشاذ وإرهاق MFA، وقتل الجلسات (Session Revocation)، وإعادة التعيين الآمنة، والبحث عن قواعد بريد خفية وصلاحيات مضافة.",
    summaryEn:
      "Identity is the new perimeter: one compromised account can open mail, files, and cloud without breaking any wall. This lesson investigates account-compromise incidents defensively: anomalous login and MFA-fatigue signals, session revocation, secure reset, and hunting hidden mail rules and added permissions.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-63/3/final",
    prerequisitesAr: [
      "سير التحقيق والخط الزمني وتحديد النطاق.",
      "مصادقة متعددة العوامل (MFA) وجلسات الدخول.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Investigation workflow, timeline, and scoping.",
      "Multi-factor authentication (MFA) and login sessions.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "قراءة إشارات اختراق حساب: سفر مستحيل وإرهاق MFA وجهاز جديد.",
      "تنفيذ احتواء هوية صحيح: قتل جلسات قبل أو مع إعادة كلمة المرور.",
      "البحث عن ثبات هوية: قواعد بريد وتفويض وصلاحيات وتطبيقات موافق عليها.",
      "إعادة تعيين آمنة بتحقق هوية لا يعيد الحساب للمهاجم.",
      "تحديد نطاق حساب مخترق عبر كل الخدمات المرتبطة به.",
    ],
    objectivesEn: [
      "Read account-compromise signals: impossible travel, MFA fatigue, new device.",
      "Execute correct identity containment: kill sessions before or with password reset.",
      "Hunt identity persistence: mail rules, delegation, permissions, consented apps.",
      "Secure reset with identity proofing that does not return the account to the attacker.",
      "Scope a compromised account across all linked services.",
    ],
    explanationAr: [
      "اختراق الحساب يبدأ غالبًا بصمت: كلمة مرور مسروقة من تسريب آخر تُعاد تجربتها، أو تصيد يسرق جلسة، أو إرهاق MFA (MFA Fatigue) بإغراق المستخدم بطلبات موافقة حتى يضغط نعم. إشارات الكشف: سفر مستحيل (Impossible Travel) بين موقعين لا يفصلهما زمن ممكن، جهاز وبصمة متصفح جديدان، دخول خارج نمط العمل، ثم أفعال غريبة كإنشاء قاعدة بريد أو تصدير واسع.",
      "أخطر خطأ احتواء: إعادة تعيين كلمة المرور وترك الجلسات القائمة حية. رموز الجلسة (Session Tokens) المسروقة تستمر بالعمل رغم كلمة مرور جديدة؛ الاحتواء الصحيح يقتل الجلسات ويلغي رموز التحديث (Refresh Tokens) ويعيد تسجيل عوامل MFA المشبوهة، بالتوازي مع إعادة التعيين والتحقق من هوية صاحب الحساب بقناة مستقلة.",
      "مهاجم الحساب يثبّت وجوده داخل الهوية نفسها: قاعدة بريد (Inbox Rule) تحوّل رسائل معينة أو تخفيها، تفويض (Delegation) لحساب آخر، تطبيق خارجي موافق عليه بصلاحيات واسعة (OAuth Consent)، أو عامل MFA إضافي يملكه. تنظيف الحساب دون فحص هذه الأبواب الأربعة إعلان نصر مبكر.",
    ],
    explanationEn: [
      "Account compromise often starts silently: a password stolen from another breach is retried, phishing steals a session, or MFA fatigue floods the user with approval prompts until they tap yes. Detection signals: impossible travel between locations no time can separate, new device and browser fingerprint, login outside work pattern, then strange actions like creating a mail rule or wide export.",
      "The most dangerous containment mistake: resetting the password while leaving existing sessions alive. Stolen session tokens keep working despite a new password; correct containment kills sessions, revokes refresh tokens, and re-registers suspicious MFA factors, in parallel with reset and verifying the account owner through an independent channel.",
      "An account attacker persists inside identity itself: an inbox rule forwarding or hiding certain mail, delegation to another account, a consented external app with wide permissions (OAuth consent), or an extra MFA factor they own. Cleaning the account without checking these four doors is a premature victory declaration.",
    ],
    sections: [
      {
        title: {
          ar: "إشارات الاختراق وقراءتها بسياق",
          en: "Compromise signals read in context",
        },
        paragraphs: {
          ar: [
            "إشارة واحدة قد تفسرها الحياة: سفر عمل يفسر موقعًا جديدًا، وهاتف جديد يفسر جهازًا غريبًا. تراكم إشارات مستقلة هو الخطر: موقع مستحيل + جهاز جديد + قاعدة بريد + تصدير، في ساعات قليلة. تحقق مع المستخدم بقناة مستقلة معروفة لا برقم جاء في رسالة مشبوهة، واسأل أسئلة لا يعرفها إلا صاحبه دون إفشاء ما تعرفه.",
            "إرهاق MFA إشارة بحد ذاته: طلبات موافقة متكررة لم يطلبها المستخدم تعني كلمة مرور بيد مهاجم يجرب العامل الثاني؛ لا تنتظر الموافقة الخاطئة، أعد التعيين واقتل الجلسات عند الإبلاغ.",
          ],
          en: [
            "One signal may be explained by life: business travel explains a new location, a new phone a strange device. Accumulating independent signals is the danger: impossible location + new device + mail rule + export within hours. Verify with the user via a known independent channel, not a number from a suspicious message, asking questions only the owner knows without revealing what you know.",
            "MFA fatigue is itself a signal: repeated approval prompts the user never requested mean an attacker holds the password and is trying the second factor; do not wait for the wrong approval—reset and kill sessions on report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص سفر مستحيل (دخولات اصطناعية)\nlogins = [("sara", "Cairo", 9.0), ("sara", "Frankfurt", 9.4),\n          ("omar", "Cairo", 9.0), ("omar", "Alexandria", 13.0)]\n# خشن: مدينة مختلفة خلال ساعة مشبوه\nfrom collections import defaultdict\nby_user = defaultdict(list)\nfor user, city, hour in logins: by_user[user].append((city, hour))\nfor user, entries in by_user.items():\n    entries.sort(key=lambda e: e[1])\n    for (c1, h1), (c2, h2) in zip(entries, entries[1:]):\n        if c1 != c2 and h2 - h1 < 1:\n            print(user, "IMPOSSIBLE TRAVEL", c1, "->", c2)',
          explanation: {
            ar: "سفر مستحيل بين موقعين في زمن لا يسمح بالتنقل إشارة اختراق قوية.",
            en: "Impossible travel between locations in unallowable time is a strong compromise signal.",
          },
          expectedOutput: "sara IMPOSSIBLE TRAVEL Cairo -> Frankfurt",
        },
        table: {
          title: {
            ar: "قرار: إشارة هوية وإجراء أول",
            en: "Decision: identity signal and first action",
          },
          headers: {
            ar: ["الإشارة", "التفسير المحتمل", "الإجراء الأول"],
            en: ["Signal", "Likely meaning", "First action"],
          },
          rows: [
            {
              cellsAr: [
                "طلبات MFA متكررة لم يطلبها المستخدم",
                "كلمة مرور بيد مهاجم",
                "إعادة تعيين وقتل جلسات فورًا",
              ],
              cellsEn: [
                "Repeated MFA prompts user never requested",
                "Password in attacker hands",
                "Reset and kill sessions immediately",
              ],
            },
            {
              cellsAr: [
                "سفر مستحيل + جهاز جديد",
                "جلسة أو حساب مسروق",
                "احتواء هوية وتحقق مستقل",
              ],
              cellsEn: [
                "Impossible travel + new device",
                "Stolen session or account",
                "Identity containment, independent verification",
              ],
            },
            {
              cellsAr: [
                "قاعدة بريد تحوّل للخارج أنشئت ليلًا",
                "ثبات مهاجم داخل الحساب",
                "حذف القاعدة وبحث ما حُوّل",
              ],
              cellsEn: [
                "Outbound mail rule created at night",
                "Attacker persistence in account",
                "Delete rule, hunt what was forwarded",
              ],
            },
            {
              cellsAr: [
                "تطبيق خارجي موافق عليه بصلاحيات واسعة",
                "ثبات عبر OAuth",
                "إلغاء الموافقة ومراجعة الوصول",
              ],
              cellsEn: [
                "Consented external app, wide permissions",
                "Persistence via OAuth",
                "Revoke consent, review access",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كلمة مرور جديدة لا تقتل جلسة مسروقة",
            en: "Note: a new password does not kill a stolen session",
          },
          body: {
            ar: "اقتل الجلسات ورموز التحديث دائمًا مع أي إعادة تعيين اختراق.",
            en: "Always kill sessions and refresh tokens with any compromise reset.",
          },
        },
      },
      {
        title: {
          ar: "احتواء الهوية بالترتيب الصحيح",
          en: "Identity containment in the right order",
        },
        paragraphs: {
          ar: [
            "الترتيب العملي: إلغاء الجلسات ورموز التحديث، إعادة تعيين كلمة المرور بتحقق هوية مستقل، مراجعة عوامل MFA وإعادة تسجيل المشبوه، حذف قواعد البريد والتفويض والتطبيقات الموافق عليها غير المعروفة، ثم بحث رجعي عن أفعال الحساب منذ أول إشارة. كل خطوة توثق بوقتها ومنفذها.",
            "إن كان الحساب مديرًا واسع الصلاحية، عامل الحادثة كاختراق بنية لا حساب فرد: بحث عن حسابات أنشأها وصلاحيات منحها وأنظمة لمسها، بصلاحيات قائد حادثة معلنة.",
          ],
          en: [
            "Practical order: revoke sessions and refresh tokens, reset password with independent identity proofing, review MFA factors and re-register suspicious ones, delete unknown mail rules, delegation, and consented apps, then retro-hunt account actions since first signal. Each step documented with time and executor.",
            "If the account is a wide-privilege admin, treat the incident as infrastructure compromise, not one account: hunt accounts it created, permissions it granted, systems it touched, under declared commander authority.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > identity-containment.txt <<'EOF'\n1 revoke sessions + refresh tokens\n2 reset password with independent identity proofing\n3 review/re-register MFA factors\n4 remove unknown mail rules, delegation, OAuth consents\n5 retro-hunt account actions since first signal\nEOF\ncat identity-containment.txt",
          explanation: {
            ar: "ترتيب احتواء هوية لا يترك جلسة أو باب ثبات حيًا.",
            en: "Identity containment order leaving no live session or persistence door.",
          },
          expectedOutput: "1 revoke sessions + refresh tokens",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة التعيين عبر بريد مخترق نفسه تعيد الحساب للمهاجم",
            en: "Warning: resetting via the compromised mailbox returns the account to the attacker",
          },
          body: {
            ar: "تحقق الهوية بقناة مستقلة معروفة قبل تسليم أي سر جديد.",
            en: "Verify identity via a known independent channel before handing any new secret.",
          },
        },
      },
      {
        title: {
          ar: "نطاق الحساب عبر الخدمات",
          en: "Account scope across services",
        },
        paragraphs: {
          ar: [
            "حساب واحد قد يفتح بريدًا وملفات ومحادثات وسحابة وتطبيقات أعمال. النطاق يبحث كل خدمة مرتبطة: ما فُتح، ما صُدّر، ما شُورك، ما غُيّر من صلاحيات. إعلان «حساب واحد تأثر» دون بحث الخدمات ادعاء لا نتيجة.",
            "راقب الحساب بعد التعافي فترة مشددة: دخول شاذ أو قاعدة جديدة تعني بابًا لم يُغلق أو بيانات اعتماد ما زالت مسروقة في مكان آخر.",
          ],
          en: [
            "One account may open mail, files, chat, cloud, and business apps. Scope searches every linked service: what was opened, exported, shared, permission-changed. Declaring 'one account affected' without searching services is a claim, not a result.",
            "Watch the account closely after recovery: anomalous login or a new rule means an unclosed door or credentials still stolen elsewhere.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة نطاق حساب عبر خدمات مرتبطة (اصطناعي)\nservices = ["mail", "files", "chat", "cloud console", "business apps"]\nchecked = {"mail": True, "files": True, "chat": False,\n           "cloud console": True, "business apps": False}\nfor svc in services:\n    print(f"{svc:16s} {\'searched\' if checked[svc] else \'NOT searched yet\'}")',
          explanation: {
            ar: "قائمة خدمات مرتبطة تمنع إعلان نطاق ناقص.",
            en: "A linked-services checklist prevents declaring incomplete scope.",
          },
          expectedOutput: "mail             searched\nfiles            searched\nchat             NOT searched yet\ncloud console    searched\nbusiness apps    NOT searched yet",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل المستخدم ما الذي لم يفعله",
            en: "Tip: ask the user what they did not do",
          },
          body: {
            ar: "إنكار محدد لقاعدة بريد أو تصدير دليل تحقيقي ثمين، وثّقه بوقته.",
            en: "Specific denial of a mail rule or export is valuable investigative evidence; document it with time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كلمة مرور وترك الجلسات حية",
          en: "Mistake: resetting password, leaving sessions alive",
        },
        body: {
          ar: "رمز جلسة مسروق يعمل رغم كلمة مرور جديدة.",
          en: "A stolen session token works despite a new password.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف الحساب دون فحص أبواب الثبات الأربعة",
          en: "Mistake: cleaning account without checking four persistence doors",
        },
        body: {
          ar: "قاعدة بريد أو تفويض أو تطبيق موافق أو عامل MFA يعيد المهاجم.",
          en: "Mail rule, delegation, consented app, or MFA factor returns the attacker.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تحقق هوية عبر قناة يسيطر عليها المهاجم",
          en: "Mistake: identity proofing via attacker-controlled channel",
        },
        body: {
          ar: "سر جديد يُسلّم لبريد مخترق هدية ثانية للمهاجم.",
          en: "A new secret delivered to a compromised mailbox is a second gift to the attacker.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احتواء حساب محاسب مخترق",
          en: "Exercise: contain a compromised accountant account",
        },
        prompt: {
          ar: "دخول مستحيل السفر، قاعدة بريد تحويل خارجي، تصدير ملفات. اكتب خطوات احتواء مرتبة بزمن ومالك لكل، وبحث نطاق عبر الخدمات، ومعيار إعلان التعافي.",
          en: "Impossible-travel login, outbound mail-forwarding rule, file export. Write ordered containment steps with time and owner each, scope search across services, and recovery declaration criteria.",
        },
        requirements: {
          ar: [
            "قتل جلسات صريح قبل أو مع إعادة التعيين.",
            "فحص أبواب الثبات الأربعة كلها.",
          ],
          en: [
            "Explicit session killing before or with reset.",
            "Checking all four persistence doors.",
          ],
        },
        hint: {
          ar: "لا تنسَ بحث ما حُوّل فعلًا قبل حذف القاعدة.",
          en: "Do not forget hunting what was actually forwarded before deleting the rule.",
        },
        solution: {
          language: "bash",
          code: "cat > contain.txt <<'EOF'\nT+0 revoke sessions/tokens (identity admin)\nT+10 reset via manager-verified channel; re-register MFA\nT+20 export rule evidence, hunt forwarded mail, delete rule\nT+30 check delegation + OAuth consents + extra MFA factors\nT+60 scope: mail/files/chat/cloud exports since first signal\nRecover when: no anomalous login 7d + scope search complete\nEOF\ncat contain.txt",
          explanation: {
            ar: "احتواء مرتب بزمن ومالك ومعيار تعافٍ معلن.",
            en: "Ordered containment with time, owner, and declared recovery criteria.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة سجل هوية",
          en: "Exercise: read an identity log",
        },
        prompt: {
          ar: "سجل: فشل دخول ×8، طلبات MFA ×6، موافقة واحدة، جهاز جديد، إنشاء قاعدة بريد، كلها في 40 دقيقة ليلًا. اشرح القصة المرجحة وإجراءك الأول وما تتحقق منه مع المستخدم.",
          en: "Log: 8 login failures, 6 MFA prompts, one approval, new device, mail rule created, all in 40 night minutes. Explain the likely story, your first action, and what you verify with the user.",
        },
        requirements: {
          ar: [
            "قصة مترابطة تربط الإشارات الخمس.",
            "إجراء أول فوري لا انتظار صباحي.",
          ],
          en: [
            "Coherent story linking the five signals.",
            "Immediate first action, not morning waiting.",
          ],
        },
        hint: {
          ar: "إرهاق MFA ثم موافقة ثم ثبات: سلسلة كلاسيكية.",
          en: "MFA fatigue, then approval, then persistence: a classic chain.",
        },
        solution: {
          language: "bash",
          code: "cat > story.txt <<'EOF'\nLikely: stolen password -> MFA fatigue -> user approved once\n-> new device session -> mail rule persistence\nFirst: revoke sessions, reset, remove rule, hunt forwarded mail\nVerify: did user approve? create rule? recognize device?\nEOF\ncat story.txt",
          explanation: {
            ar: "ترابط الإشارات يصنع قصة اختراق لا مصادفات منفصلة.",
            en: "Linked signals make a compromise story, not separate coincidences.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهوية محيط: حساب واحد قد يفتح كل شيء.",
      "اقتل الجلسات ورموز التحديث مع كل إعادة تعيين اختراق.",
      "أبواب ثبات الهوية: قاعدة بريد وتفويض وتطبيق وعامل MFA.",
      "تحقق الهوية بقناة مستقلة قبل تسليم سر جديد.",
      "نطاق الحساب يبحث كل خدمة مرتبطة به.",
    ],
    takeawaysEn: [
      "Identity is the perimeter: one account may open everything.",
      "Kill sessions and refresh tokens with every compromise reset.",
      "Identity persistence doors: mail rule, delegation, app, MFA factor.",
      "Verify identity independently before handing a new secret.",
      "Account scope searches every linked service.",
    ],
    glossary: [
      {
        term: "اختراق الحساب (Account compromise)",
        definition: {
          ar: "سيطرة مهاجم على حساب شرعي وجلسته أو سره.",
          en: "Attacker control of a legitimate account, session, or secret.",
        },
      },
      {
        term: "إرهاق MFA (MFA fatigue)",
        definition: {
          ar: "إغراق المستخدم بطلبات موافقة حتى يوافق خطأ.",
          en: "Flooding the user with approval prompts until they wrongly approve.",
        },
      },
      {
        term: "السفر المستحيل (Impossible travel)",
        definition: {
          ar: "دخولان من موقعين لا يفصلهما زمن تنقل ممكن.",
          en: "Two logins from locations no travel time can separate.",
        },
      },
      {
        term: "إلغاء الجلسات (Session revocation)",
        definition: {
          ar: "قتل رموز دخول قائمة حتى لا تعمل بعد الاحتواء.",
          en: "Killing existing login tokens so they stop working after containment.",
        },
      },
      {
        term: "قاعدة البريد (Inbox rule)",
        definition: {
          ar: "قاعدة تحوّل أو تخفي رسائل، قد تكون ثبات مهاجم.",
          en: "Rule forwarding or hiding mail; may be attacker persistence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص اكتمال احتواء هوية (اصطناعي)\ndone = {"sessions revoked": True, "password reset": True,\n        "mfa reviewed": True, "mail rules checked": False,\n        "oauth consents checked": True}\nmissing = [k for k, v in done.items() if not v]\nprint("missing:", missing or "complete")',
    quiz: [
      {
        questionAr:
          "أعدت تعيين كلمة مرور حساب مخترق وبقي المهاجم داخلًا. السبب الأرجح؟",
        questionEn:
          "You reset a compromised account's password and the attacker stayed in. Most likely reason?",
        optionsAr: [
          "كلمة المرور الجديدة قصيرة",
          "جلسات ورموز تحديث مسروقة لم تُلغَ",
          "المستخدم لم يقرأ بريده",
          "الجهاز يحتاج تحديثًا",
        ],
        optionsEn: [
          "New password too short",
          "Stolen sessions and refresh tokens were not revoked",
          "User did not read mail",
          "Machine needs an update",
        ],
        answer: 1,
        explanationAr: "رمز الجلسة يعيش بعد كلمة مرور جديدة إن لم يُقتل.",
        explanationEn: "Session tokens outlive a new password unless killed.",
      },
      {
        questionAr:
          "طلبات MFA متكررة لم يطلبها المستخدم ليلًا. التفسير والإجراء؟",
        questionEn:
          "Repeated MFA prompts the user never requested at night. Meaning and action?",
        optionsAr: [
          "عطل هاتف عادي يُنتظر صباحًا",
          "المستخدم نسي كلمة مروره حتمًا",
          "كلمة مرور بيد مهاجم؛ إعادة تعيين وقتل جلسات فورًا",
          "تجاهل ما دامت لم تُقبل",
        ],
        optionsEn: [
          "Ordinary phone glitch; wait for morning",
          "User certainly forgot password",
          "Password in attacker hands; reset and kill sessions immediately",
          "Ignore while none approved",
        ],
        answer: 2,
        explanationAr: "إرهاق MFA إشارة اختراق لا إزعاج عابر.",
        explanationEn:
          "MFA fatigue is a compromise signal, not passing annoyance.",
      },
      {
        questionAr:
          "نظفت حسابًا مخترقًا وعاد المهاجم بعد أسبوع عبر بريد محوّل. ما فاتك؟",
        questionEn:
          "You cleaned a compromised account; attacker returned a week later via forwarded mail. What was missed?",
        optionsAr: [
          "لون واجهة البريد",
          "حجم صندوق الوارد",
          "اسم المستخدم",
          "قاعدة بريد ثبات لم تُفحص وتحذف",
        ],
        optionsEn: [
          "Mail interface color",
          "Inbox size",
          "Username",
          "A persistence inbox rule not checked and deleted",
        ],
        answer: 3,
        explanationAr: "أبواب ثبات الهوية تفحص كلها قبل إعلان النصر.",
        explanationEn:
          "All identity persistence doors are checked before declaring victory.",
      },
      {
        questionAr: "كيف تسلّم كلمة مرور جديدة لصاحب حساب مخترق بأمان؟",
        questionEn:
          "How safely hand a new password to a compromised account owner?",
        optionsAr: [
          "تحقق هوية بقناة مستقلة معروفة قبل التسليم",
          "إرسالها لبريد الحساب المخترق نفسه",
          "نشرها في قناة فريق عامة",
          "تركها في ملاحظة على الجهاز",
        ],
        optionsEn: [
          "Verify identity via known independent channel before handover",
          "Send to the compromised mailbox itself",
          "Post in a public team channel",
          "Leave it in a note on the machine",
        ],
        answer: 0,
        explanationAr: "قناة يسيطر عليها المهاجم تعيد الحساب إليه.",
        explanationEn:
          "An attacker-controlled channel returns the account to them.",
      },
    ],
  },
  {
    slug: "endpoint-malware-incidents",
    titleAr:
      "حوادث البرمجيات الخبيثة على الأجهزة (Endpoint Malware Incidents): عزل وأدلة واستئصال آمن",
    titleEn:
      "Endpoint malware incidents: isolation, evidence, and safe eradication",
    summaryAr:
      "تنبيه برمجية خبيثة (Malware) على جهاز موظف لحظة قرارات سريعة: عزل دون تدمير أدلة، تحديد نطاق انتشار، واستئصال يعيد جهازًا نظيفًا يوثق به. هذا الدرس دفاعي خالص: لا بناء برمجيات ولا تحليل هجومي، بل استجابة منظمة من تنبيه EDR إلى عودة آمنة للعمل.",
    summaryEn:
      "A malware alert on an employee machine is a moment of fast decisions: isolate without destroying evidence, scope the spread, and eradicate to return a trustworthy clean machine. This lesson is purely defensive: no malware building or offensive analysis, only organized response from EDR alert to safe return to work.",
    duration: "60 دقيقة",
    source: "https://www.cisa.gov/",
    prerequisitesAr: [
      "أدوات EDR ومصادر سجلات الأجهزة الطرفية.",
      "مراحل الاحتواء والاستئصال والتعافي.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "EDR tools and endpoint log sources.",
      "Containment, eradication, and recovery phases.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "اتخاذ قرار عزل جهاز (Isolation) بموازنة انتشار وأدلة وخدمة.",
      "حفظ أدلة متطايرة وثابتة قبل أي تنظيف أو إعادة تشغيل.",
      "تحديد نطاق انتشار عبر أجهزة وحسابات وملفات مشتركة.",
      "اختيار استئصال آمن: تنظيف موثق أو إعادة بناء نظيفة (Reimage).",
      "إعادة جهاز للعمل بمراقبة ومعايير قبول معلنة.",
    ],
    objectivesEn: [
      "Decide endpoint isolation balancing spread, evidence, and service.",
      "Preserve volatile and persistent evidence before cleanup or reboot.",
      "Scope spread across machines, accounts, and shared files.",
      "Choose safe eradication: documented cleaning or clean reimage.",
      "Return a machine to work with monitoring and declared acceptance criteria.",
    ],
    explanationAr: [
      "تنبيه EDR عن برمجية خبيثة يطرح ثلاثة أسئلة فورية: هل الجهاز ما زال يتصل بالشبكة وينشر أو يسرّب؟ ما الأدلة التي ستضيع إن أطفأناه أو نظفناه الآن؟ ومن أو ما الذي لمسه منذ الإصابة؟ العزل الشبكي (Network Isolation) عبر EDR يوقف الانتشار والتسريب مع إبقاء الجهاز حيًا للأدلة والتحكم عن بُعد، وهو غالبًا أفضل من إطفاء فوري يدمر ذاكرة متطايرة أو تنظيف متسرع يمحو آثار النطاق.",
      "الأدلة مرتبة بتطايرها (Order of Volatility): اتصالات وعمليات حية في الذاكرة أولًا، ثم سجلات وملفات على القرص، ثم نسخ خارجية. لا تعيد تشغيل جهاز مشتبه قبل قرار أدلة موثق، ولا تشغّل أدوات تنظيف عشوائية تغير مسرح الحادثة. وثّق من لمس الجهاز ومتى وبأي أداة؛ سلسلة الحيازة تبدأ من أول يد.",
      "الاستئصال الآمن غالبًا إعادة بناء نظيفة (Reimage) من صورة موثوقة لأجهزة العمل العادية، لأن إثبات نظافة جهاز مخترق بعمق أصعب من بنائه من جديد. تنظيف موثق قد يكفي لإصابة سطحية محدودة موثقة النطاق. في الحالين: كلمات مرور الحسابات التي دخلت الجهاز تُعاد، والجهاز العائد يراقب مشددًا فترة، وسبب الدخول الأصلي يعالج حتى لا تتكرر الإصابة غدًا.",
    ],
    explanationEn: [
      "An EDR malware alert poses three immediate questions: is the machine still networked, spreading or leaking? What evidence dies if we power off or clean now? Who or what did it touch since infection? Network isolation via EDR stops spread and leakage while keeping the machine alive for evidence and remote control—usually better than instant power-off destroying volatile memory or hasty cleaning erasing scope traces.",
      "Evidence is ordered by volatility: live connections and processes in memory first, then logs and files on disk, then external copies. Do not reboot a suspect machine before a documented evidence decision, and do not run random cleaning tools altering the incident scene. Document who touched the machine, when, with what tool; chain of custody starts at the first hand.",
      "Safe eradication is usually a clean reimage from a trusted image for ordinary work machines, because proving a deeply compromised machine clean is harder than rebuilding it. Documented cleaning may suffice for a limited, well-scoped surface infection. Either way: passwords of accounts that logged into the machine are reset, the returning machine is closely monitored for a period, and the original entry cause is fixed so infection does not repeat tomorrow.",
    ],
    sections: [
      {
        title: {
          ar: "العزل: وقف الانتشار دون قتل الأدلة",
          en: "Isolation: stop spread without killing evidence",
        },
        paragraphs: {
          ar: [
            "خيارات الاحتواء متدرجة: عزل شبكي عبر EDR يبقي قناة تحكم، فصل كابل أو Wi-Fi يدويًا عند غياب الأداة، إطفاء كامل عند تشفير نشط مدمر لا يوقفه غيره. القرار يوازن سرعة الضرر الجاري مقابل قيمة الأدلة وحاجة الخدمة، ويوثق بوقته وسببه وصلاحيته.",
            "أبلغ المستخدم بوضوح: لا تستخدم الجهاز، لا توصله بشبكات أخرى، لا تحاول تنظيفه بنفسك. مستخدم حسن النية بأدوات عشوائية قد يدمر أدلة وينشر إصابة لوسائط قابلة للإزالة.",
          ],
          en: [
            "Containment options graduate: EDR network isolation keeping a control channel, manual cable/Wi-Fi disconnect without the tool, full power-off during active destructive encryption nothing else stops. The decision balances ongoing harm speed against evidence value and service need, documented with time, reason, and authority.",
            "Tell the user clearly: do not use the machine, do not connect it elsewhere, do not clean it yourself. A well-meaning user with random tools can destroy evidence and spread infection to removable media.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قرار عزل بضرر مستمر مقابل حاجة دليل (اصطناعي)\ndef decide(encrypting_now, spreading, evidence_critical):\n    if encrypting_now: return "power off now, document"\n    if spreading: return "EDR network isolate, keep alive"\n    if evidence_critical: return "isolate, capture volatile evidence first"\n    return "isolate and investigate"\nprint(decide(False, True, True))',
          explanation: {
            ar: "قرار عزل يوازن ضررًا جاريًا وقيمة أدلة وحاجة خدمة.",
            en: "Isolation decision balancing ongoing harm, evidence value, service need.",
          },
          expectedOutput: "EDR network isolate, keep alive",
        },
        table: {
          title: {
            ar: "قرار: عزل أم إطفاء أم مراقبة؟",
            en: "Decision: isolate, power off, or watch?",
          },
          headers: {
            ar: ["الحالة", "الإجراء", "التعليل"],
            en: ["Situation", "Action", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تشفير ملفات نشط أمام عينيك",
                "إطفاء فوري موثق",
                "وقف دمار جارٍ يسبق الأدلة",
              ],
              cellsEn: [
                "Active file encryption before your eyes",
                "Immediate documented power-off",
                "Stopping ongoing destruction precedes evidence",
              ],
            },
            {
              cellsAr: [
                "اتصالات خارجية غريبة بلا دمار ظاهر",
                "عزل شبكي EDR وإبقاء حي",
                "وقف تسريب مع حفظ أدلة متطايرة",
              ],
              cellsEn: [
                "Strange outbound connections, no visible destruction",
                "EDR network isolation, keep alive",
                "Stop leakage while preserving volatile evidence",
              ],
            },
            {
              cellsAr: [
                "تنبيه قديم لملف محجور لم يعمل قط",
                "تحقيق هادئ بلا عزل فوري",
                "لا ضرر جارٍ؛ تحقق من النطاق أولًا",
              ],
              cellsEn: [
                "Old alert for quarantined file never ran",
                "Calm investigation, no instant isolation",
                "No ongoing harm; verify scope first",
              ],
            },
            {
              cellsAr: [
                "خادم إنتاجي وحيد مشتبه به",
                "عزل بقرار قائد حادثة وبديل خدمة",
                "أثر خدمة كبير يحتاج صلاحية معلنة",
              ],
              cellsEn: [
                "Sole production server suspected",
                "Isolate by commander decision with service fallback",
                "Large service impact needs declared authority",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العزل قرار موثق بصلاحية لا رد فعل مذعور",
            en: "Note: isolation is a documented authorized decision, not panic",
          },
          body: {
            ar: "وقت وسبب ومنفذ وبديل خدمة؛ أربعة عناصر تحمي القرار لاحقًا.",
            en: "Time, reason, executor, service fallback: four elements protecting the decision later.",
          },
        },
      },
      {
        title: {
          ar: "النطاق: من لمس الجهاز ومن لمسه الجهاز؟",
          en: "Scope: who touched the machine, what did it touch?",
        },
        paragraphs: {
          ar: [
            "ابحث باتجاهين: حسابات دخلت الجهاز منذ الإصابة المحتملة (كلمات مرورها في خطر)، وأجهزة وملفات مشتركة وصلها الجهاز (انتشار محتمل). ابحث مؤشرات الإصابة نفسها عبر كل الأجهزة ببحث EDR رجعي؛ جهاز واحد معلن قد يكون طرف خيط حملة أوسع.",
            "حدد زمن إصابة تقريبيًا من أول أثر: تنزيل، مرفق، عملية غريبة. كل ما قبل ذلك نظيف غالبًا وكل ما بعده مشتبه حتى يثبت العكس؛ النافذة الزمنية تحكم بحث النطاق كله.",
          ],
          en: [
            "Search both directions: accounts that logged into the machine since possible infection (their passwords at risk), and machines/shared files the machine reached (possible spread). Hunt the same infection indicators across all endpoints with retro EDR search; one declared machine may be a thread end of a wider campaign.",
            "Pin approximate infection time from first trace: download, attachment, strange process. Before it is usually clean, after it suspect until proven otherwise; the time window governs all scope search.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نطاق: حسابات على آلة + آلات وصلتها (اصطناعي)\naccounts_on_host = ["sara", "svc-backup"]\nhosts_reached = ["fs2", "ws19"]\nprint("reset passwords for:", ", ".join(accounts_on_host))\nprint("hunt indicators on:", ", ".join(hosts_reached))',
          explanation: {
            ar: "اتجاها نطاق: حسابات دخلت وأجهزة وصلها الجهاز المصاب.",
            en: "Two scope directions: accounts that entered, machines it reached.",
          },
          expectedOutput: "reset passwords for: sara, svc-backup\nhunt indicators on: fs2, ws19",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تنظيف جهاز واحد دون بحث مؤشراته في الكل عمى نطاق",
            en: "Warning: cleaning one machine without hunting its indicators everywhere is scope blindness",
          },
          body: {
            ar: "بحث رجعي عبر كل الأجهزة قبل إعلان حادثة محدودة.",
            en: "Retro hunt across all endpoints before declaring a limited incident.",
          },
        },
      },
      {
        title: {
          ar: "استئصال وعودة آمنة للعمل",
          en: "Eradication and safe return to work",
        },
        paragraphs: {
          ar: [
            "معايير عودة معلنة: بناء نظيف أو تنظيف موثق، تحديثات كاملة، حماية EDR فعالة وترى المنصة، كلمات مرور معادة للحسابات المعنية، ومراقبة مشددة أسبوعين بتنبيهات حساسة. عودة بلا معايير مقامرة بثقة المستخدم والفريق.",
            "عالج سبب الدخول: مرفق تصيد يحتاج بوابة وتدريبًا، ثغرة غير محدثة تحتاج تحديثًا شاملًا، وسيط قابل للإزالة يحتاج سياسة. جهاز نظيف يعود لبيئة مريضة إصابة مؤجلة لا حل.",
          ],
          en: [
            "Declared return criteria: clean build or documented cleaning, full updates, active EDR visible to the platform, reset passwords for involved accounts, and two weeks of close monitoring with sensitive alerts. Return without criteria gambles user and team trust.",
            "Fix the entry cause: phishing attachment needs gateway and training, unpatched flaw needs fleet-wide patching, removable media needs policy. A clean machine returning to a sick environment is deferred reinfection, not a solution.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > return-criteria.txt <<'EOF'\n[ ] clean reimage from trusted image (or documented cleaning)\n[ ] updates complete, EDR active and visible\n[ ] involved account passwords reset, sessions revoked\n[ ] entry cause fixed or scheduled with owner\n[ ] 14d close monitoring with sensitive alerts\nEOF\ncat return-criteria.txt",
          explanation: {
            ar: "معايير عودة معلنة قبل أن يلمس المستخدم الجهاز مجددًا.",
            en: "Declared return criteria before the user touches the machine again.",
          },
          expectedOutput:
            "[ ] clean reimage from trusted image (or documented cleaning)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إعادة البناء النظيفة أرخص من إثبات نظافة مشكوك فيها",
            en: "Tip: clean rebuild is cheaper than proving doubtful cleanliness",
          },
          body: {
            ar: "لأجهزة العمل العادية، ابنِ من صورة موثوقة واستثمر وقتك في النطاق والسبب.",
            en: "For ordinary work machines, build from a trusted image and invest time in scope and cause.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل أو تنظيف قبل قرار أدلة",
          en: "Mistake: reboot or cleaning before an evidence decision",
        },
        body: {
          ar: "أدلة متطايرة تضيع في ثوانٍ ولا تعود بأي أداة.",
          en: "Volatile evidence dies in seconds and no tool brings it back.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان جهاز واحد دون بحث رجعي شامل",
          en: "Mistake: declaring one machine without fleet retro hunt",
        },
        body: {
          ar: "مؤشرات الإصابة نفسها قد تسكن أجهزة صامتة أخرى.",
          en: "The same infection indicators may inhabit other silent machines.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: عودة جهاز دون إعادة كلمات مرور حساباته",
          en: "Mistake: returning machine without resetting its accounts' passwords",
        },
        body: {
          ar: "سر التقط من جهاز مصاب يعيد فتح الباب النظيف.",
          en: "A secret captured from an infected machine reopens the clean door.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أول ساعة تنبيه برمجية خبيثة",
          en: "Exercise: first hour of a malware alert",
        },
        prompt: {
          ar: "تنبيه EDR: عملية غريبة واتصالات خارجية على جهاز محاسب، لا تشفير ظاهر. اكتب إجراءات أول ساعة مرتبة: عزل، أدلة، نطاق، تواصل مستخدم، تصعيد، مع مالك كل خطوة.",
          en: "EDR alert: strange process and outbound connections on an accountant's machine, no visible encryption. Write ordered first-hour actions: isolation, evidence, scope, user communication, escalation, with an owner per step.",
        },
        requirements: {
          ar: ["عزل يحفظ الأدلة المتطايرة مبررًا.", "بحث نطاق باتجاهين صريح."],
          en: [
            "Isolation preserving volatile evidence, justified.",
            "Explicit two-direction scope search.",
          ],
        },
        hint: {
          ar: "لا إطفاء ولا تنظيف قبل قرار أدلة موثق.",
          en: "No power-off or cleaning before a documented evidence decision.",
        },
        solution: {
          language: "bash",
          code: "cat > first-hour.txt <<'EOF'\n0-5m  EDR network isolate, keep alive (analyst)\n5-15m capture live processes/connections, note timeline\n15-30m hunt indicators fleet-wide; accounts on host list\n30-45m user briefed: hands off, no reconnect, no self-clean\n45-60m escalate Tier2 with scope-so-far and evidence log\nEOF\ncat first-hour.txt",
          explanation: {
            ar: "أول ساعة منظمة تحفظ أدلة وتوقف انتشارًا معًا.",
            en: "An organized first hour preserves evidence and stops spread together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنظيف أم إعادة بناء؟",
          en: "Exercise: clean or reimage?",
        },
        prompt: {
          ar: "قارن حالتين: ملف محجور لم يعمل على جهاز اختبار، وجهاز مدير مالي بثبات واتصالات خارجية أسبوعًا. قرر استئصال كل وبرر بعمق الإصابة وقيمة إثبات النظافة.",
          en: "Compare: a quarantined file never ran on a test machine, vs a finance manager's machine with persistence and outbound connections for a week. Decide eradication for each, justified by infection depth and value of proving cleanliness.",
        },
        requirements: {
          ar: [
            "قرار مختلف مبرر لكل حالة لا قاعدة عمياء واحدة.",
            "معايير عودة لكل جهاز.",
          ],
          en: [
            "Different justified decision per case, not one blind rule.",
            "Return criteria per machine.",
          ],
        },
        hint: {
          ar: "عمق وثبات ومدة حضور تحكم ثقة التنظيف.",
          en: "Depth, persistence, and dwell time govern cleaning confidence.",
        },
        solution: {
          language: "bash",
          code: "cat > decide.txt <<'EOF'\nTest box, file never ran: documented removal + verify + monitor\nFinance mgr, week persistence+C2 shape: clean reimage,\nreset all account passwords, 14d close monitoring,\nentry-cause fix before return\nEOF\ncat decide.txt",
          explanation: {
            ar: "قرار استئصال بحسب العمق لا بالعادة.",
            en: "Eradication decided by depth, not habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العزل الشبكي يوقف الانتشار ويحفظ الأدلة حية غالبًا.",
      "الأدلة بترتيب تطايرها وقرار موثق قبل أي تنظيف.",
      "النطاق باتجاهين: حسابات دخلت وأجهزة وصلها المصاب.",
      "إعادة بناء نظيفة غالبًا أرخص من إثبات نظافة مشكوك فيها.",
      "عودة بمعايير معلنة ومراقبة وسبب دخول معالج.",
    ],
    takeawaysEn: [
      "Network isolation stops spread and usually keeps evidence alive.",
      "Evidence by volatility, documented decision before any cleaning.",
      "Scope both directions: accounts entered, machines reached.",
      "Clean rebuild usually beats proving doubtful cleanliness.",
      "Return with declared criteria, monitoring, and fixed entry cause.",
    ],
    glossary: [
      {
        term: "البرمجية الخبيثة (Malware)",
        definition: {
          ar: "برنامج ضار يسرق أو يدمر أو يثبّت وجود مهاجم.",
          en: "Harmful software stealing, destroying, or persisting an attacker.",
        },
      },
      {
        term: "العزل الشبكي (Network isolation)",
        definition: {
          ar: "قطع جهاز عن الشبكة مع إبقائه حيًا للأدلة والتحكم.",
          en: "Cutting a machine from network while keeping it alive for evidence/control.",
        },
      },
      {
        term: "الأدلة المتطايرة (Volatile evidence)",
        definition: {
          ar: "ذاكرة واتصالات وعمليات تضيع عند الإطفاء.",
          en: "Memory, connections, processes lost at power-off.",
        },
      },
      {
        term: "إعادة البناء النظيفة (Reimage)",
        definition: {
          ar: "بناء الجهاز من صورة نظام موثوقة من الصفر.",
          en: "Rebuilding a machine from a trusted system image from scratch.",
        },
      },
      {
        term: "ترتيب التطاير (Order of volatility)",
        definition: {
          ar: "جمع الأدلة من الأسرع ضياعًا إلى الأبقى.",
          en: "Collecting evidence from fastest-lost to most persistent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب جمع دليل بتقلب (قائمة اصطناعية)\norder = ["live connections", "running processes", "memory capture",\n         "disk logs", "disk image", "external backups"]\nfor i, item in enumerate(order, 1):\n    print(i, item)',
    quiz: [
      {
        questionAr:
          "اتصالات خارجية غريبة بلا تشفير ظاهر على جهاز مشتبه. إجراء الاحتواء الأفضل غالبًا؟",
        questionEn:
          "Strange outbound connections, no visible encryption, suspect machine. Usually best containment?",
        optionsAr: [
          "إطفاء فوري وحذف القرص",
          "تنظيف عشوائي بأدوات متعددة",
          "عزل شبكي عبر EDR مع إبقاء الجهاز حيًا للأدلة",
          "ترك الجهاز يعمل ومراقبته أسبوعًا",
        ],
        optionsEn: [
          "Instant power-off and disk wipe",
          "Random cleaning with many tools",
          "EDR network isolation keeping the machine alive for evidence",
          "Leave it running and watch a week",
        ],
        answer: 2,
        explanationAr: "العزل يوقف التسريب ويحفظ الأدلة المتطايرة.",
        explanationEn:
          "Isolation stops leakage and preserves volatile evidence.",
      },
      {
        questionAr: "تشفير ملفات نشط ينتشر أمامك ولا عزل متاحًا بسرعة. القرار؟",
        questionEn:
          "Active file encryption spreading before you, no fast isolation available. Decision?",
        optionsAr: [
          "انتظار اكتمال جمع الأدلة أولًا",
          "تصوير الشاشة فقط والمغادرة",
          "إعادة تشغيل متكررة",
          "إطفاء فوري موثق لوقف دمار جارٍ",
        ],
        optionsEn: [
          "Wait for full evidence collection first",
          "Photograph screen only and leave",
          "Repeated reboots",
          "Immediate documented power-off to stop ongoing destruction",
        ],
        answer: 3,
        explanationAr: "وقف الدمار الجاري يسبق الأدلة عند التعارض.",
        explanationEn:
          "Stopping ongoing destruction precedes evidence in conflict.",
      },
      {
        questionAr:
          "نظفت جهازًا مصابًا وأعدته دون بحث مؤشراته في بقية الأجهزة. الخطر؟",
        questionEn:
          "You cleaned an infected machine and returned it without hunting its indicators fleet-wide. Risk?",
        optionsAr: [
          "أجهزة صامتة مصابة بالمؤشرات نفسها تبقى منتشرة",
          "لا خطر إن بدا الجهاز نظيفًا",
          "المستخدم سيبلغ حتمًا",
          "السجلات ستحذف نفسها",
        ],
        optionsEn: [
          "Silent machines with the same indicators remain spreading",
          "No risk if the machine looks clean",
          "The user will certainly report",
          "Logs will delete themselves",
        ],
        answer: 0,
        explanationAr: "بحث رجعي شامل قبل إعلان حادثة محدودة.",
        explanationEn: "Fleet retro hunt before declaring a limited incident.",
      },
      {
        questionAr:
          "جهاز مدير مالي بثبات واتصالات خارجية أسبوعًا. استئصال يوثق به؟",
        questionEn:
          "Finance manager machine with persistence and outbound connections for a week. Trustworthy eradication?",
        optionsAr: [
          "حذف ملف واحد وإعلان نظافة",
          "إعادة بناء نظيفة وكلمات مرور معادة ومراقبة مشددة",
          "تحديث متصفح فقط",
          "تغيير خلفية سطح المكتب",
        ],
        optionsEn: [
          "Delete one file and declare clean",
          "Clean reimage, reset passwords, close monitoring",
          "Browser update only",
          "Change desktop wallpaper",
        ],
        answer: 1,
        explanationAr: "عمق الإصابة يجعل إثبات النظافة أغلى من البناء.",
        explanationEn:
          "Infection depth makes proving cleanliness costlier than rebuilding.",
      },
    ],
  },
];
