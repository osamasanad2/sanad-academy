import type { CourseLesson } from "@/data/course-types";

export const socUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "soc-mission-roles-alert-journey",
    titleAr:
      "ما مركز عمليات الأمن (SOC)؟ من حدث خام إلى قرار: مهمة وأدوار ورحلة تنبيه",
    titleEn:
      "What is a SOC? From raw event to decision: mission, roles, and the alert journey",
    summaryAr:
      "مركز عمليات الأمن (Security Operations Center - SOC) هو الفريق والعملية والأدوات التي تراقب أنظمة المنظمة، وتفرز التنبيهات (Alerts)، وتحقق في المشتبه به، وتقود الاستجابة قبل أن يتحول اختراق صغير إلى أزمة. هذا الدرس يرسم الصورة الكاملة: الفرق بين الحدث (Event) والتنبيه والحادثة (Incident)، وأدوار المحللين بمستوياتهم، ورحلة تنبيه واحد من سطر سجل خام حتى قرار الإغلاق أو التصعيد (Escalation).",
    summaryEn:
      "The Security Operations Center (SOC) is the team, process, and tooling that watch an organization's systems, triage alerts, investigate the suspicious, and lead response before a small intrusion becomes a crisis. This lesson draws the full picture: event vs alert vs incident, analyst tiers and roles, and one alert's journey from a raw log line to a close-or-escalate decision.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final",
    prerequisitesAr: [
      "أساسيات شبكات وأنظمة تشغيل: عناوين IP ومنافذ وحسابات وصلاحيات.",
      "فكرة عامة عن السجلات (Logs) وأن كل نظام يكتب أثرًا لما يحدث فيه.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Networking and operating-system basics: IP addresses, ports, accounts, and permissions.",
      "A general idea of logs: every system writes a trace of what happens in it.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "تعريف مهمة مركز عمليات الأمن (SOC) وحدود مسؤوليته عن الوقاية والكشف والاستجابة.",
      "التمييز بدقة بين حدث (Event) وتنبيه (Alert) وحادثة مؤكدة (Incident).",
      "وصف أدوار محلل المستوى الأول والثاني والثالث وقائد الحادثة (Incident Commander).",
      "تتبع رحلة تنبيه من مصدر السجل إلى الفرز والتحقيق والقرار والتوثيق.",
      "الحكم على سيناريوهات قصيرة: هل هذا ضجيج أم تنبيه يستحق التحقيق أم حادثة؟",
    ],
    objectivesEn: [
      "Define the SOC mission and its responsibility across prevention, detection, and response.",
      "Distinguish precisely between an event, an alert, and a confirmed incident.",
      "Describe Tier 1, 2, and 3 analyst roles and the incident commander.",
      "Trace an alert from log source through triage, investigation, decision, and documentation.",
      "Judge short scenarios: noise, an alert worth investigating, or an incident?",
    ],
    explanationAr: [
      "كل يوم تولّد أنظمة أي منظمة ملايين الأحداث (Events): تسجيل دخول، فتح ملف، طلب DNS، اتصال شبكي. أغلبها طبيعي تمامًا. مهمة مركز عمليات الأمن (SOC) ليست قراءة كل شيء، بل بناء خط أنابيب (Pipeline) يجمع هذه الأحداث، ويطبق قواعد كشف (Detection Rules) تلتقط الأنماط المشبوهة، ويعرض على المحلل البشري التنبيهات (Alerts) التي تستحق عينًا، ثم يحقق ويقرر: إغلاق كنشاط حميد، أو تصعيد كحادثة (Incident) تستدعي احتواءً واستجابة منظمة.",
      "الخلط بين المصطلحات الثلاثة مصدر فوضى في كل فريق جديد. الحدث (Event) واقعة مسجلة واحدة. التنبيه (Alert) حدث أو مجموعة أحداث طابقت قاعدة كشف فاستحقت النظر. الحادثة (Incident) تنبيه تأكد بعد التحقيق أنه نشاط ضار أو تهديد وشيك لأصول المنظمة. كل حادثة بدأت تنبيهًا، لكن أغلب التنبيهات لا تصبح حوادث؛ نسبة التحويل هذه هي قلب اقتصاديات الـSOC: إن غرقت في تنبيهات كاذبة (False Positives) فاتتك الحادثة الحقيقية بينها.",
      "يعمل المحللون عادة بمستويات (Tiers). المستوى الأول (Tier 1) يفرز التنبيهات الواردة بسرعة، يتحقق من السياق الأساسي، يغلق الواضح حميدًا، ويصعّد المشتبه به. المستوى الثاني (Tier 2) يحقق بعمق: يربط الأدلة عبر الأنظمة، يبني خطًا زمنيًا (Timeline)، ويقود احتواء الحوادث المؤكدة. المستوى الثالث (Tier 3) يصطاد التهديدات استباقيًا (Threat Hunting)، ويهندس قواعد كشف جديدة، ويحلل الحوادث المعقدة. فوقهم قائد حادثة (Incident Commander) ينسق القرارات والتواصل عند الأزمات.",
      "الـSOC الناجح ليس شاشة عملاقة وخرائط ملونة؛ هو عملية منضبطة: تغطية مصادر سجلات معروفة، قواعد كشف مضبوطة، اتفاقيات مستوى خدمة (SLA) لزمن الفرز والاستجابة، توثيق لكل قرار، وتحسين مستمر بعد كل حادثة. وتُقاس فعاليته بزمني الاكتشاف (MTTD) والاحتواء (MTTR) لا بعدد التنبيهات المعروضة.",
    ],
    explanationEn: [
      "Every day an organization's systems generate millions of events: a login, a file open, a DNS query, a network connection. Almost all are perfectly normal. The SOC's job is not to read everything, but to build a pipeline that collects these events, applies detection rules that catch suspicious patterns, surfaces to a human analyst the alerts worth an eye, then investigates and decides: close as benign, or escalate as an incident demanding containment and organized response.",
      "Confusing the three terms causes chaos in every new team. An event is one recorded occurrence. An alert is an event or set of events matching a detection rule and meriting a look. An incident is an alert confirmed by investigation as harmful activity or an imminent threat to assets. Every incident began as an alert, but most alerts never become incidents; that conversion rate is the heart of SOC economics: drown in false positives and the real incident slips past among them.",
      "Analysts usually work in tiers. Tier 1 triages incoming alerts quickly, checks basic context, closes the obviously benign, and escalates the suspicious. Tier 2 investigates deeply: correlating evidence across systems, building a timeline, and leading containment of confirmed incidents. Tier 3 hunts threats proactively, engineers new detection rules, and analyzes complex incidents. Above them, an incident commander coordinates decisions and communication during crises.",
      "A successful SOC is not a giant screen and colorful maps; it is a disciplined process: known log-source coverage, tuned detection rules, service-level agreements (SLAs) for triage and response time, documentation of every decision, and continuous improvement after each incident. Its effectiveness is measured by detection (MTTD) and containment (MTTR) times, not by alert count displayed.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما عمليات الأمن SOC؟",
            "en": "From zero, no background 1: what is security operations SOC?"
          },
          "paragraphs": {
            "ar": [
              "مراقبة الأنظمة لاكتشاف الهجمات والاستجابة للحوادث مثل فريق طوارئ رقمي.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات عمليات الأمن SOC خطوة بخطوة",
            "en": "From zero 2: set up security operations SOC tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت للبدء؛ ستتعلم قراءة السجلات والتنبيهات بأمثلة آمنة.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في عمليات الأمن SOC",
            "en": "From zero 3: your first practical success in security operations SOC"
          },
          "paragraphs": {
            "ar": [
              "اقرأ سجل دخول تجريبي وميّز المحاولة الطبيعية من المشبوهة؛ هذه مهارة المحلل الأولى.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: المفاهيم والسجلات ثم التنبيهات والتحقيق ثم الاستجابة ومعالجة الحوادث ثم الصيد المتقدم للتهديدات. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "رحلة تنبيه واحد: من سطر سجل إلى قرار",
          en: "One alert's journey: from log line to decision",
        },
        paragraphs: {
          ar: [
            "تخيل تسجيل دخول ناجحًا لحساب محاسب في الثالثة فجرًا من دولة لم يسافر إليها قط، بعد خمس محاولات فاشلة. نظام الهوية يكتب أحداثًا، وقاعدة كشف «دخول ناجح بعد فشل متكرر من موقع غير معتاد» تطلق تنبيهًا عالي الأولوية. محلل المستوى الأول يتحقق: هل الحساب في إجازة؟ هل العنوان VPN معروف؟ يتصل بالمستخدم عبر قناة موثوقة. إن أنكر، يصعّد فورًا للمستوى الثاني الذي يعطّل الجلسات (Sessions)، ويبحث عن نشاط لاحق للحساب، ويعلن حادثة اختراق حساب.",
            "القيمة لم تأتِ من التنبيه وحده بل من السياق (Context) حوله: هوية المستخدم، حساسية الحساب، الوقت، الموقع، وما حدث قبل وبعد. تنبيه بلا سياق يفرض بحثًا يدويًا بطيئًا؛ تنبيه غني بالسياق يُفرز في دقائق.",
          ],
          en: [
            "Imagine a successful login for an accountant's account at 3 a.m. from a country they never visit, after five failures. The identity system writes events, and a detection rule 'successful login after repeated failures from an unusual location' fires a high-priority alert. The Tier 1 analyst checks: is the account on leave? Is the address a known VPN? They contact the user through a trusted channel. If the user denies it, they escalate immediately to Tier 2, who revokes sessions, hunts for later account activity, and declares an account-compromise incident.",
            "The value came not from the alert alone but from context around it: user identity, account sensitivity, time, location, and what happened before and after. A context-free alert forces slow manual digging; a context-rich alert is triaged in minutes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# صنّف أحداثًا خامًا: حدث -> تنبيه (بيانات اصطناعية)\nevents = [\n    {"user": "sara", "action": "login_ok", "fails_before": 0},\n    {"user": "omar", "action": "login_ok", "fails_before": 5},\n    {"user": "sara", "action": "file_read", "fails_before": 0},\n]\nfor e in events:\n    alert = e["action"] == "login_ok" and e["fails_before"] >= 3\n    print(e["user"], "ALERT: investigate" if alert else "event: normal")',
          explanation: {
            ar: "قاعدة كشف بسيطة تحوّل حدثًا واحدًا من ثلاثة إلى تنبيه يستحق التحقيق.",
            en: "A simple detection rule turns one event of three into an alert worth investigating.",
          },
          expectedOutput: "sara event: normal\nomar ALERT: investigate\nsara event: normal",
        },
        table: {
          title: {
            ar: "قرار: حدث أم تنبيه أم حادثة؟",
            en: "Decision: event, alert, or incident?",
          },
          headers: {
            ar: ["الحالة", "التصنيف", "الإجراء"],
            en: ["Situation", "Class", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "تسجيل دخول ناجح في وقت العمل من جهاز معروف",
                "حدث طبيعي (Event)",
                "يُحفظ في السجلات دون تنبيه",
              ],
              cellsEn: [
                "Successful login in work hours from a known device",
                "Normal event",
                "Stored in logs, no alert",
              ],
            },
            {
              cellsAr: [
                "عشر محاولات دخول فاشلة ثم نجاح من موقع غريب",
                "تنبيه (Alert)",
                "فرز فوري وتحقق مع المستخدم",
              ],
              cellsEn: [
                "Ten failed logins then success from a strange location",
                "Alert",
                "Immediate triage and user verification",
              ],
            },
            {
              cellsAr: [
                "تأكد أن الحساب أرسل بريدًا لم يكتبه صاحبه",
                "حادثة مؤكدة (Incident)",
                "احتواء وتعطيل جلسات وتحقيق شامل",
              ],
              cellsEn: [
                "Account confirmed sending mail its owner never wrote",
                "Confirmed incident",
                "Contain, revoke sessions, full investigation",
              ],
            },
            {
              cellsAr: [
                "مسح منافذ من عنوان خارجي حظره الجدار الناري",
                "تنبيه منخفض غالبًا",
                "توثيق ومراقبة تكرار النمط",
              ],
              cellsEn: [
                "Port scan from an external address blocked by the firewall",
                "Usually low alert",
                "Document and watch for pattern repetition",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التصنيف قرار موثق لا انطباع",
            en: "Note: classification is a documented decision, not an impression",
          },
          body: {
            ar: "كل إغلاق أو تصعيد يُكتب سببه ودليله؛ فبعد شهر قد يُسأل الفريق لماذا أُغلق هذا التنبيه.",
            en: "Every close or escalation records its reason and evidence; a month later the team may be asked why this alert was closed.",
          },
        },
      },
      {
        title: {
          ar: "الأدوار والمستويات: من يفعل ماذا؟",
          en: "Roles and tiers: who does what?",
        },
        paragraphs: {
          ar: [
            "تقسيم المستويات تقسيم عمل بحسب العمق والسرعة لا تراتبية اجتماعية. المستوى الأول يحمي وقت المستوى الثاني من الضجيج، والمستوى الثاني يحمي المنظمة من الحوادث المؤكدة، والمستوى الثالث يقلل عدد الحوادث أصلًا بكشف جديد وصيد استباقي. فرق صغيرة قد تجمع الأدوار في أشخاص أقل، لكن الوظائف نفسها لا تختفي.",
            "حول المحللين أدوار لا غنى عنها: مهندس كشف (Detection Engineer) يكتب القواعد ويضبطها، ومهندس منصات يدير خط جمع السجلات، ومحقق جنائي رقمي (Forensics) يحفظ الأدلة، ومسؤول تواصل يخاطب الإدارة والعملاء والجهات التنظيمية بلغة واضحة. حادثة كبيرة تُدار كمشروع بأدوار معلنة، لا كبطولة فردية.",
          ],
          en: [
            "Tiering is division of labor by depth and speed, not social hierarchy. Tier 1 protects Tier 2's time from noise, Tier 2 protects the organization from confirmed incidents, and Tier 3 reduces incident count itself through new detections and proactive hunting. Small teams merge roles into fewer people, but the functions themselves never disappear.",
            "Around the analysts sit indispensable roles: a detection engineer who writes and tunes rules, a platform engineer running the log pipeline, a digital forensics specialist preserving evidence, and a communications lead speaking clearly to management, customers, and regulators. A major incident is run as a project with declared roles, not as individual heroics.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# وجّه تنبيهات لطبقات بخطورة وثقة (اصطناعي)\nalerts = [("low", 0.9), ("high", 0.4), ("critical", 0.95), ("medium", 0.6)]\nfor severity, confidence in alerts:\n    if severity in ("high", "critical") and confidence >= 0.5:\n        route = "Tier 2 now"\n    elif severity == "low" and confidence >= 0.8:\n        route = "Tier 1 close with note"\n    else:\n        route = "Tier 1 triage"\n    print(severity, confidence, "->", route)',
          explanation: {
            ar: "توجيه التنبيهات بحسب الخطورة والثقة يحمي وقت المحققين الأعمق.",
            en: "Routing alerts by severity and confidence protects deeper investigators' time.",
          },
          expectedOutput: "low 0.9 -> Tier 1 close with note\nhigh 0.4 -> Tier 1 triage\ncritical 0.95 -> Tier 2 now\nmedium 0.6 -> Tier 1 triage",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق التصعيد كتسليم لا كرمي",
            en: "Tip: document escalation as a handoff, not a toss",
          },
          body: {
            ar: "التصعيد الجيد يلخص ما تحققت منه وما لم تتحقق منه وسؤالك المحدد للمستوى التالي.",
            en: "A good escalation summarizes what you verified, what you did not, and your specific question for the next tier.",
          },
        },
      },
      {
        title: {
          ar: "ما الذي يجعل SOC فعالًا فعلًا؟",
          en: "What actually makes a SOC effective?",
        },
        paragraphs: {
          ar: [
            "ثلاثة أركان: رؤية (Visibility) تعني أن المصادر المهمة تصل فعلًا وبجودة، وكشف (Detection) يعني قواعد تغطي سلوكيات المهاجمين المعروفة لا مؤشرات قديمة فقط، واستجابة (Response) تعني صلاحيات وإجراءات جاهزة قبل الحادثة لا ارتجالًا أثناءها. غياب أي ركن يجعل الباقي مسرحًا: كشف بلا رؤية أعمى، ورؤية بلا استجابة مشاهدة للكارثة بجودة عالية.",
            "تقصير زمني الاكتشاف (MTTD) والاحتواء (MTTR) هو الهدف العملي لكل ما يدرس في هذا الكورس، من جودة السجلات إلى أتمتة الإجراءات.",
          ],
          en: [
            "Three pillars: visibility, meaning important sources actually arrive with quality; detection, meaning rules covering known attacker behaviors, not only stale indicators; and response, meaning authority and procedures ready before the incident, not improvised during it. Missing any pillar makes the rest theater: detection without visibility is blind, visibility without response is watching disaster in high definition.",
            "Shortening detection (MTTD) and containment (MTTR) times is the practical goal of everything in this course, from log quality to procedure automation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# MTTD / MTTR من طوابع زمنية حادث اصطناعية (دقائق)\nincidents = [(40, 25), (120, 60), (15, 10), (300, 90)]\nmttd = sum(d for d, _ in incidents) / len(incidents)\nmttr = sum(c for _, c in incidents) / len(incidents)\nprint(f"MTTD={mttd:.0f} min  MTTR={mttr:.0f} min")',
          explanation: {
            ar: "متوسطا زمن الاكتشاف والاحتواء يلخصان فعالية العملية كلها.",
            en: "Mean detection and containment times summarize the whole process.",
          },
          expectedOutput: "MTTD=119 min  MTTR=46 min",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شراء أداة لا يبني مركز عمليات",
            en: "Warning: buying a tool does not build an operations center",
          },
          body: {
            ar: "منصة بلا مصادر مضبوطة وقواعد مضبوطة وصلاحيات استجابة تعطي لوحة جميلة وتنبيهات لا يثق بها أحد.",
            en: "A platform without tuned sources, tuned rules, and response authority yields a pretty dashboard and alerts nobody trusts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة كل تنبيه كحادثة",
          en: "Mistake: treating every alert as an incident",
        },
        body: {
          ar: "إعلان حادثة لكل تنبيه يستنزف الفريق ويفقد كلمة «حادثة» معناها عند الأزمة الحقيقية.",
          en: "Declaring an incident for every alert exhausts the team and empties the word 'incident' of meaning in a real crisis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إغلاق التنبيه بلا توثيق سبب",
          en: "Mistake: closing alerts without documenting why",
        },
        body: {
          ar: "إغلاق صامت اليوم يصبح سؤالًا بلا إجابة في تدقيق أو تحقيق لاحق.",
          en: "A silent close today becomes an unanswerable question in a later audit or investigation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: انتظار اليقين الكامل قبل التصعيد",
          en: "Mistake: waiting for total certainty before escalating",
        },
        body: {
          ar: "التصعيد المبكر بشك معقول أرخص بكثير من احتواء متأخر لحادثة مؤكدة.",
          en: "Early escalation on reasonable suspicion is far cheaper than late containment of a confirmed incident.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فرز خمسة تنبيهات",
          en: "Exercise: triage five alerts",
        },
        prompt: {
          ar: "صنّف: (1) دخول مدير تقنية معلومات من مكتبه صباحًا، (2) تعطيل برنامج الحماية على خادم ملفات، (3) بريد تصيد أبلغ عنه موظف ولم ينقر، (4) تنزيل 40 غيغابايت من قاعدة العملاء لحساب خدمة، (5) تحديث نظام مجدول أعاد تشغيل أجهزة. حدد التصنيف والإجراء الأول لكل.",
          en: "Classify: (1) IT manager login from their office in the morning, (2) antivirus disabled on a file server, (3) phishing mail reported by an employee who did not click, (4) 40 GB customer-database download by a service account, (5) scheduled update rebooting machines. Give class and first action for each.",
        },
        requirements: {
          ar: [
            "تصنيف كل حالة حدث/تنبيه/حادثة محتملة مع تعليل.",
            "إجراء أول محدد لا عام لكل حالة مشتبه بها.",
          ],
          en: [
            "Classify each as event/alert/possible incident with reasoning.",
            "A specific first action, not a generic one, for each suspicious case.",
          ],
        },
        hint: {
          ar: "اسأل عن كل: ما الأصل المتأثر؟ وما أسوأ تفسير معقول؟",
          en: "For each ask: what asset is affected, and what is the worst reasonable explanation?",
        },
        solution: {
          language: "bash",
          code: "cat > triage.txt <<'EOF'\n1 event        -> log only\n2 alert high   -> escalate Tier2, check who disabled AV and why\n3 alert low    -> thank reporter, search mailbox for copies, purge\n4 incident?    -> escalate now, freeze service account, verify owner\n5 event        -> match change ticket, close with reference\nEOF\ncat triage.txt",
          explanation: {
            ar: "الفرز الجيد يربط كل تنبيه بأصل وإجراء أول واضح.",
            en: "Good triage ties every alert to an asset and a clear first action.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كتابة تصعيد احترافي",
          en: "Exercise: write a professional escalation",
        },
        prompt: {
          ar: "اكتب رسالة تصعيد من المستوى الأول إلى الثاني عن دخول ليلي مشبوه، تتضمن: ما حدث، ما تحققت منه، ما لم تتحقق منه، الخطورة المقترحة، والسؤال المطلوب قراره.",
          en: "Write a Tier 1 to Tier 2 escalation about a suspicious night login including: what happened, what you verified, what you did not verify, proposed severity, and the decision you need.",
        },
        requirements: {
          ar: [
            "حقائق منفصلة عن الاستنتاجات بوضوح.",
            "طلب قرار محدد بزمن مقترح.",
          ],
          en: [
            "Facts clearly separated from conclusions.",
            "A specific decision request with a proposed timeframe.",
          ],
        },
        hint: {
          ar: "القارئ مشغول: أول سطرين يجب أن يحملا الخلاصة والخطورة.",
          en: "The reader is busy: the first two lines must carry summary and severity.",
        },
        solution: {
          language: "bash",
          code: "cat > escalation.txt <<'EOF'\nSEV2 proposed: accountant account login 03:12 from unusual country\nVerified: 5 failures before success; user denies by phone; no VPN match\nNot verified: actions after login; other accounts from same source\nAsk: approve session revoke + password reset now? I recommend yes.\nEOF\ncat escalation.txt",
          explanation: {
            ar: "تصعيد قصير بالحقائق والفجوات وطلب قرار يختصر زمن الاستجابة.",
            en: "A short escalation with facts, gaps, and a decision ask shortens response time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مركز عمليات الأمن (SOC) عملية قرار منضبطة لا شاشة مراقبة.",
      "حدث ثم تنبيه ثم حادثة: كل خطوة تضيف تحققًا وسياقًا.",
      "المستويات تقسيم عمق وسرعة: فرز، تحقيق، صيد وهندسة كشف.",
      "السياق حول التنبيه هو ما يجعل الفرز سريعًا وصحيحًا.",
      "الفعالية تُقاس بزمني الاكتشاف (MTTD) والاحتواء (MTTR).",
    ],
    takeawaysEn: [
      "The SOC is a disciplined decision process, not a monitoring screen.",
      "Event, then alert, then incident: each step adds verification and context.",
      "Tiers divide depth and speed: triage, investigation, hunting and detection engineering.",
      "Context around the alert is what makes triage fast and correct.",
      "Effectiveness is measured by detection (MTTD) and containment (MTTR) times.",
    ],
    glossary: [
      {
        term: "مركز عمليات الأمن (Security Operations Center (SOC))",
        definition: {
          ar: "الفريق والعملية والأدوات للمراقبة والكشف والاستجابة.",
          en: "The team, process, and tooling for monitoring, detection, and response.",
        },
      },
      {
        term: "التنبيه (Alert)",
        definition: {
          ar: "حدث طابق قاعدة كشف فاستحق نظر المحلل.",
          en: "An event matching a detection rule, meriting analyst attention.",
        },
      },
      {
        term: "الحادثة (Incident)",
        definition: {
          ar: "تنبيه تأكد أنه نشاط ضار أو تهديد وشيك.",
          en: "An alert confirmed as harmful activity or imminent threat.",
        },
      },
      {
        term: "الفرز (Triage)",
        definition: {
          ar: "تصنيف التنبيهات وترتيب أولويتها وإجراء أول لكل.",
          en: "Classifying alerts, prioritizing them, and choosing a first action.",
        },
      },
      {
        term: "التصعيد (Escalation)",
        definition: {
          ar: "نقل التنبيه لمستوى أعمق بتوثيق ما تحقق وما لم يتحقق.",
          en: "Passing an alert to a deeper tier documenting verified and unverified facts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قمع تنبيه: كم حدثًا يصبح حوادث؟ (يوم اصطناعي)\nevents, alerts, incidents = 2_400_000, 380, 6\nprint(f"alert rate   = {alerts/events:.4%}")\nprint(f"incident rate= {incidents/alerts:.2%} of alerts")',
    quiz: [
      {
        questionAr:
          "موظف أبلغ عن بريد تصيد ولم ينقر الرابط، ووجدت نسخًا منه في 30 صندوقًا. التصنيف الأنسب؟",
        questionEn:
          "An employee reported phishing mail without clicking; copies sit in 30 mailboxes. Best classification?",
        optionsAr: [
          "تنبيه يستحق إجراءً: حذف النسخ والبحث عن ناقرين",
          "حدث طبيعي يُتجاهل",
          "حادثة مؤكدة باختراق كامل",
          "مشكلة بريد لا علاقة للأمن بها",
        ],
        optionsEn: [
          "An alert needing action: purge copies and hunt for clickers",
          "A normal event to ignore",
          "A confirmed full-compromise incident",
          "A mail problem unrelated to security",
        ],
        answer: 0,
        explanationAr:
          "وجود نسخ متعددة يعني حملة؛ الإجراء حذف وبحث دون إعلان اختراق مؤكد.",
        explanationEn:
          "Multiple copies mean a campaign; purge and hunt without declaring confirmed compromise.",
      },
      {
        questionAr: "ما الفرق الجوهري بين التنبيه والحادثة؟",
        questionEn:
          "What is the core difference between an alert and an incident?",
        optionsAr: [
          "الحادثة أكبر حجمًا في السجلات دائمًا",
          "الحادثة تأكد ضررها بالتحقيق، التنبيه اشتباه يستحق النظر",
          "التنبيه يأتي من الشبكة والحادثة من الأجهزة",
          "لا فرق، المصطلحان مترادفان",
        ],
        optionsEn: [
          "An incident is always larger in the logs",
          "An incident is confirmed harmful by investigation; an alert is suspicion meriting a look",
          "Alerts come from the network, incidents from endpoints",
          "No difference; the terms are synonyms",
        ],
        answer: 1,
        explanationAr: "التحقق بالتحقيق هو ما يحوّل الاشتباه إلى حادثة.",
        explanationEn:
          "Verification through investigation turns suspicion into an incident.",
      },
      {
        questionAr:
          "محلل مستوى أول واجه تنبيهًا عالي الخطورة ولا يستطيع نفيه أو تأكيده. التصرف الصحيح؟",
        questionEn:
          "A Tier 1 analyst faces a high-severity alert they can neither refute nor confirm. Correct move?",
        optionsAr: [
          "إغلاقه لتخفيف قائمة الانتظار",
          "انتظار تكراره غدًا للتأكد",
          "تصعيد موثق بما تحقق وما لم يتحقق",
          "حذف السجلات المرتبطة به",
        ],
        optionsEn: [
          "Close it to shorten the queue",
          "Wait for it to repeat tomorrow to be sure",
          "Escalate with documentation of verified and unverified facts",
          "Delete the related logs",
        ],
        answer: 2,
        explanationAr: "الشك المعقول عالي الخطورة يُصعَّد مبكرًا لا يُدفن.",
        explanationEn:
          "Reasonable high-severity suspicion is escalated early, not buried.",
      },
      {
        questionAr: "أي مقياس يلخص سرعة اكتشاف النشاط الضار منذ بدايته؟",
        questionEn:
          "Which metric summarizes how fast harmful activity is detected from its start?",
        optionsAr: [
          "عدد الشاشات في غرفة العمليات",
          "عدد قواعد الكشف المكتوبة",
          "حجم السجلات المخزنة",
          "زمن الاكتشاف المتوسط (MTTD)",
        ],
        optionsEn: [
          "Number of screens in the operations room",
          "Number of detection rules written",
          "Volume of stored logs",
          "Mean time to detect (MTTD)",
        ],
        answer: 3,
        explanationAr: "MTTD يقيس من بدء النشاط حتى التنبيه.",
        explanationEn: "MTTD measures from activity start to alert.",
      },
    ],
  },
  {
    slug: "threat-landscape-mitre-attack",
    titleAr:
      "مشهد التهديدات وإطار MITRE ATT&CK: لغة مشتركة لوصف سلوك المهاجم دفاعيًا",
    titleEn:
      "Threat landscape and MITRE ATT&CK: a shared language for attacker behavior, defensively",
    summaryAr:
      "لا يستطيع فريق دفاع أن يكشف ما لا يستطيع وصفه. إطار MITRE ATT&CK يمنح المدافعين خريطة منظمة لتكتيكات المهاجمين (Tactics) وتقنياتهم (Techniques) بلغة موحدة، وسلسلة القتل (Kill Chain) تشرح مراحل الهجوم من الاستطلاع إلى الأثر. هذا الدرس يعلّم قراءة الخريطة بعين المدافع: أين نرى؟ أين نحن عميان؟ وأي كشف نبني أولًا؟ دون أي تطبيق هجومي.",
    summaryEn:
      "A defense team cannot detect what it cannot describe. MITRE ATT&CK gives defenders an organized map of attacker tactics and techniques in a shared language, and the kill chain explains attack stages from reconnaissance to impact. This lesson teaches reading the map with a defender's eye: where do we see, where are we blind, and which detection do we build first? With no offensive application.",
    duration: "65 دقيقة",
    source: "https://attack.mitre.org/",
    prerequisitesAr: [
      "الدرس السابق: حدث وتنبيه وحادثة وأدوار مركز عمليات الأمن.",
      "مفاهيم عامة: تصيد (Phishing) وبرمجيات خبيثة (Malware) وصلاحيات.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Previous lesson: event, alert, incident, and SOC roles.",
      "General concepts: phishing, malware, and privileges.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "شرح الفرق بين التكتيك (Tactic) والتقنية (Technique) والإجراء (Procedure) في ATT&CK.",
      "قراءة مصفوفة ATT&CK وتحديد التكتيكات الأربعة عشر بترتيب منطقي.",
      "ربط كل تكتيك بمصادر سجلات دفاعية يمكن أن تكشفه.",
      "استخدام سلسلة القتل (Kill Chain) لتحديد أبكر نقطة كسر ممكنة للهجوم.",
      "بناء خريطة تغطية كشف (Coverage Map) وتحديد فجوات ذات أولوية.",
    ],
    objectivesEn: [
      "Explain tactic vs technique vs procedure in ATT&CK.",
      "Read the ATT&CK matrix and name its fourteen tactics in logical order.",
      "Map each tactic to defensive log sources that can reveal it.",
      "Use the kill chain to find the earliest point to break an attack.",
      "Build a detection coverage map and prioritize gaps.",
    ],
    explanationAr: [
      "المهاجمون متنوعون: عصابات فدية (Ransomware) تبحث عن مال سريع، ومحتالون يستهدفون حسابات وبريدًا، ومهاجمون متقدمون يسرقون أسرارًا بصبر، ومخربون داخليون يسيئون صلاحيات شرعية. لكن سلوكياتهم تتكرر: يدخلون بطريقة ما، يثبتون وجودهم، يتصاعدون بالصلاحيات، يتحركون جانبيًا، يجمعون بيانات، ثم يحققون أثرهم. دراسة السلوك المتكرر أنفع دفاعيًا من مطاردة أسماء العصابات المتغيرة.",
      "إطار MITRE ATT&CK ينظم هذه السلوكيات في مصفوفة: أعمدة هي التكتيكات (Tactics) أي هدف المهاجم في مرحلة ما مثل «الوصول الأولي» و«الثبات» و«الحركة الجانبية»، وداخل كل عمود تقنيات (Techniques) أي كيف يحقق الهدف مثل «التصيد» أو «إساءة استخدام حسابات صالحة»، ولكل تقنية أمثلة إجراءات (Procedures) واقعية موثقة. للمدافع، كل خلية في المصفوفة سؤال: هل لدينا سجل يرى هذا؟ وهل لدينا قاعدة تنبه عليه؟",
      "سلسلة القتل السيبرانية (Cyber Kill Chain) نموذج أقدم وأبسط بسبع مراحل: استطلاع، تسليح، توصيل، استغلال، تثبيت، قيادة وتحكم (C2)، ثم أفعال على الهدف. قيمتها الدفاعية في فكرة واحدة: كسر أي حلقة مبكرة يوقف الهجوم كله، وكلما كان الكسر أبكر كان الضرر أقل.",
      "لا منظمة تغطي المصفوفة كلها بعمق؛ الأولوية بحسب تهديدات قطاعك وأصولك وسطحك. بنك يركز على احتيال الهوية، ومستشفى على توفر الأنظمة والفدية، وشركة برمجيات على سلسلة الإمداد وسرقة الشيفرة. خريطة التغطية الصادقة التي تعلن العمى أفضل من ادعاء تغطية كاملة.",
    ],
    explanationEn: [
      "Attackers vary: ransomware gangs after quick money, fraudsters targeting accounts and mail, advanced actors patiently stealing secrets, insiders abusing legitimate access. But their behaviors repeat: they get in somehow, persist, escalate privileges, move laterally, collect data, then achieve impact. Studying repeated behavior is more useful defensively than chasing ever-changing gang names.",
      "MITRE ATT&CK organizes these behaviors into a matrix: columns are tactics, the attacker's goal at a stage such as Initial Access, Persistence, or Lateral Movement; inside each column are techniques, how the goal is achieved, such as Phishing or Valid Accounts; each technique has documented real-world procedure examples. For the defender, every matrix cell is a question: do we have a log that sees this, and a rule that alerts on it?",
      "The cyber kill chain is an older, simpler seven-stage model: reconnaissance, weaponization, delivery, exploitation, installation, command and control (C2), and actions on objectives. Its defensive value is one idea: breaking any early link stops the whole attack, and earlier breaks mean less damage.",
      "No organization covers the whole matrix deeply; priority follows your sector's threats, assets, and surface. A bank focuses on identity fraud, a hospital on system availability and ransomware, a software firm on supply chain and code theft. An honest coverage map declaring blindness beats claimed full coverage.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة المصفوفة بعين المدافع",
          en: "Reading the matrix with a defender's eye",
        },
        paragraphs: {
          ar: [
            "امشِ على الأعمدة بترتيبها: استطلاع، تطوير موارد، وصول أولي، تنفيذ، ثبات، تصعيد صلاحيات، تهرب دفاعي، وصول لبيانات الاعتماد، اكتشاف، حركة جانبية، جمع، قيادة وتحكم، تسريب، أثر. ليست كل هجمة تمر بكل عمود ولا بالترتيب، لكن الترتيب يعطي قصة متماسكة تساعد المحقق على سؤال: إن رأيت حركة جانبية، فما الذي سبقها حتمًا؟",
            "لكل تقنية في ATT&CK صفحة تذكر مصادر البيانات (Data Sources) التي تكشفها وسبل التخفيف (Mitigations). قبل كتابة أي قاعدة كشف، اقرأ تقنيتها لتعرف أي سجل تحتاج وأي ضابط وقائي يقلل فرصتها أصلًا.",
          ],
          en: [
            "Walk the columns in order: Reconnaissance, Resource Development, Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, Impact. Not every attack passes every column in order, but the order gives a coherent story helping the investigator ask: if I see lateral movement, what must have preceded it?",
            "Each ATT&CK technique page lists data sources that reveal it and mitigations. Before writing any detection rule, read its technique to learn which log you need and which preventive control reduces its chance at all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسم خريطة تغطية: تكتيك -> كشف حاضر؟ (اصطناعي)\ncoverage = {"Initial Access": True, "Execution": True, "Persistence": False,\n            "Lateral Movement": False, "Exfiltration": True, "Impact": True}\nblind = [t for t, seen in coverage.items() if not seen]\nprint("blind spots:", ", ".join(blind))',
          explanation: {
            ar: "خريطة تغطية بسيطة تعلن أين نرى وأين نحن عميان.",
            en: "A simple coverage map declares where we see and where we are blind.",
          },
          expectedOutput: "blind spots: Persistence, Lateral Movement",
        },
        table: {
          title: {
            ar: "قرار: أي تكتيك يكشفه أي سجل؟",
            en: "Decision: which log reveals which tactic?",
          },
          headers: {
            ar: ["التكتيك (Tactic)", "مصدر سجل دفاعي", "مثال إشارة"],
            en: ["Tactic", "Defensive log source", "Example signal"],
          },
          rows: [
            {
              cellsAr: [
                "الوصول الأولي (Initial Access)",
                "بوابة بريد وسجلات هوية",
                "تصيد وصل لصناديق كثيرة ثم دخول غريب",
              ],
              cellsEn: [
                "Initial Access",
                "Mail gateway and identity logs",
                "Phishing reached many mailboxes, then odd login",
              ],
            },
            {
              cellsAr: [
                "الثبات (Persistence)",
                "سجلات أجهزة ومهام مجدولة",
                "مهمة جديدة أو حساب جديد غير مبرر",
              ],
              cellsEn: [
                "Persistence",
                "Endpoint and scheduled-task logs",
                "Unjustified new task or new account",
              ],
            },
            {
              cellsAr: [
                "الحركة الجانبية (Lateral Movement)",
                "سجلات مصادقة وشبكة داخلية",
                "حساب واحد يدخل أجهزة كثيرة بسرعة",
              ],
              cellsEn: [
                "Lateral Movement",
                "Authentication and internal network logs",
                "One account entering many machines quickly",
              ],
            },
            {
              cellsAr: [
                "التسريب (Exfiltration)",
                "سجلات DNS وبروكسي وحجم حركة",
                "رفع ضخم لوجهة خارجية جديدة",
              ],
              cellsEn: [
                "Exfiltration",
                "DNS, proxy, and traffic-volume logs",
                "Huge upload to a new external destination",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ATT&CK لغة وصف لا قائمة تسوق أدوات",
            en: "Note: ATT&CK is a description language, not a tool shopping list",
          },
          body: {
            ar: "قيمته أن يتكلم المحلل والمهندس والإدارة عن الخطر نفسه بالكلمات نفسها.",
            en: "Its value is analyst, engineer, and management speaking about the same risk in the same words.",
          },
        },
      },
      {
        title: {
          ar: "سلسلة القتل وأبكر كسر ممكن",
          en: "The kill chain and the earliest possible break",
        },
        paragraphs: {
          ar: [
            "كل مرحلة في سلسلة القتل فرصة كسر: تدريب وبوابة بريد عند التوصيل، تحديثات وعزل عند الاستغلال، حماية أجهزة عند التثبيت، حظر وجهات ومراقبة DNS عند القيادة والتحكم، ونسخ احتياطية معزولة عند الأثر. الدفاع بطبقات يعني ألا يعتمد مصير المنظمة على حلقة واحدة.",
            "عند تحليل حادثة منتهية، أعد بناء سلسلتها: أين دخلت؟ أين كان يمكن كسرها أبكر؟ لماذا لم يُكسر؟ الإجابات تتحول إلى قواعد كشف وضوابط جديدة.",
          ],
          en: [
            "Every kill-chain stage is a break opportunity: training and mail gateway at delivery, patching and isolation at exploitation, endpoint protection at installation, destination blocking and DNS monitoring at C2, isolated backups at impact. Defense in depth means the organization's fate never rests on one link.",
            "When analyzing a finished incident, rebuild its chain: where did it enter, where could it have been broken earlier, why was it not? Answers become new detection rules and controls.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أين كان هذا هجوم اصطناعي قابل كسر أولًا؟\nstages = ["delivery", "exploitation", "installation", "c2", "impact"]\ncontrols = {"delivery": "mail gateway", "exploitation": "patching",\n            "installation": "endpoint protection", "c2": "DNS monitoring",\n            "impact": "isolated backups"}\nfor stage in stages:\n    print(stage, "-> break with", controls[stage])',
          explanation: {
            ar: "كل مرحلة تقابلها طبقة دفاع تكسر السلسلة.",
            en: "Each stage maps to a defensive layer breaking the chain.",
          },
          expectedOutput: "delivery -> break with mail gateway\nexploitation -> break with patching\ninstallation -> break with endpoint protection\nc2 -> break with DNS monitoring\nimpact -> break with isolated backups",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: استثمر في الحلقات المبكرة أولًا",
            en: "Tip: invest in early links first",
          },
          body: {
            ar: "كسر الهجوم عند البريد أو الهوية أرخص بمراحل من احتوائه بعد الحركة الجانبية.",
            en: "Breaking an attack at mail or identity is far cheaper than containing it after lateral movement.",
          },
        },
      },
      {
        title: {
          ar: "من الخريطة إلى أولويات كشف واقعية",
          en: "From map to realistic detection priorities",
        },
        paragraphs: {
          ar: [
            "رتب الفجوات بثلاثة عوامل: احتمال استهداف تقنياتها لقطاعك، وحساسية الأصول التي تهددها، وكلفة بناء الكشف (هل السجل موجود أصلًا؟). فجوة رخيصة السد عالية الخطر تسبق فجوة غالية منخفضة الخطر. ووثّق ما قبلته من عمى مؤقتًا بوعي.",
            "راجع الخريطة دوريًا: تقنيات جديدة تضاف إلى ATT&CK، وأنظمة جديدة تدخل بيئتك، وحادثة عند منافس قد تعيد ترتيب أولوياتك. الخريطة وثيقة حية بتاريخ مراجعة ومالك مسؤول.",
          ],
          en: [
            "Rank gaps by three factors: likelihood its techniques target your sector, sensitivity of threatened assets, and cost of building detection (does the log even exist?). A cheap-to-close high-risk gap precedes an expensive low-risk one. Document consciously accepted temporary blindness.",
            "Review the map periodically: new techniques enter ATT&CK, new systems enter your environment, and a competitor's incident may reorder your priorities. The map is a living document with a review date and an accountable owner.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أولوية فجوات تغطية: درجة خطر مقابل كلفة (اصطناعي)\ngaps = [("persistence via new accounts", 5, 2), ("rare firmware technique", 2, 5),\n        ("lateral movement auth logs", 5, 3)]\nfor name, risk, cost in sorted(gaps, key=lambda g: -(g[1] / g[2])):\n    print(f"{name:34s} value={risk/cost:.1f}")',
          explanation: {
            ar: "ترتيب الفجوات بقيمة الخطر مقابل كلفة السد.",
            en: "Ranking gaps by risk value against closing cost.",
          },
          expectedOutput: "persistence via new accounts       value=2.5\nlateral movement auth logs         value=1.7\nrare firmware technique            value=0.4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تغطية معلنة بلا اختبار وهم",
            en: "Warning: claimed coverage without testing is illusion",
          },
          body: {
            ar: "قاعدة مكتوبة لا تعني كشفًا يعمل؛ اختبر قواعدك بأحداث اصطناعية آمنة في مختبرك.",
            en: "A written rule is not a working detection; test rules with safe synthetic events in your lab.",
          },
        },
      },

      {
        title: {
          ar: "من التكتيك إلى التقنية: معرّفات ATT&CK ومصدر بيانات كل تقنية",
          en: "From tactic to technique: ATT&CK IDs and each technique's data source",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل واحد يمر بست تقنيات: رسالة تصيد بمرفق (T1566.001 Spearphishing Attachment) تفتح تنفيذ PowerShell (T1059.001) ثم حسابًا صالحًا مساء استخدامه (T1078 Valid Accounts) ثم جمع بيانات اعتماد (T1003 OS Credential Dumping) ثم حركة جانبية بخدمات بعيدة (T1021 Remote Services) ثم تسريب عبر قناة القيادة والتحكم (T1041 Exfiltration Over C2 Channel). المعرّف ليس زخرفة: به تبحث في مصفوفة MITRE عن وصف التقنية وإجراءاتها وأمثلة موثقة، وبه تربط قاعدة كشفك وتمرينك وتقريرك بلغة واحدة يفهمها أي فريق آخر.",
            "لكل تقنية اسأل سؤال المدافع الوحيد: ما مصدر البيانات الذي يراها عندي فعلًا؟ تصيد يراه بوابة البريد وسجل التسليم، وPowerShell يراه تسجيل كتل السكربت وSysmon، وحساب صالح يراه سجل الهوية، وجمع اعتماد يراه EDR وحدث وصول لعملية حساسة، وحركة جانبية تراها سجلات مصادقة الشبكة، وتسريب يراه وكيل الويب وخط أساس الحجم. تقنية بلا مصدر بيانات عندك فجوة رؤية تسجلها بمالك وخطة، لا تغطية تدعيها. ودراسة التقنيات هنا دفاعية خالصة: فهمها لكشفها وكسر سلسلتها، لا لتطبيقها.",
          ],
          en: [
            "One easy scenario passes through six techniques: a phishing message with attachment (T1566.001 Spearphishing Attachment) opens PowerShell execution (T1059.001), then a misused valid account (T1078 Valid Accounts), then credential dumping (T1003 OS Credential Dumping), then lateral movement via remote services (T1021 Remote Services), then exfiltration over the command-and-control channel (T1041). The ID is not decoration: with it you look up the technique description, procedures, and documented examples in the MITRE matrix, and with it you bind your detection rule, exercise, and report in one language any other team understands.",
            "For each technique ask the defender's only question: what data source actually sees it in my environment? Phishing is seen by the mail gateway and delivery log, PowerShell by script-block logging and Sysmon, valid accounts by the identity log, credential dumping by EDR and sensitive-process access events, lateral movement by network authentication logs, and exfiltration by the web proxy and volume baseline. A technique with no data source in your environment is a visibility gap you record with an owner and plan, not coverage you claim. Studying techniques here is purely defensive: understanding them to detect them and break their chain, never to apply them.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# One fictional chain mapped to ATT&CK IDs and data sources:\n# T1566.001 phishing attachment -> mail gateway delivery log\n# T1059.001 PowerShell          -> script-block log + Sysmon 1\n# T1078     valid accounts      -> identity sign-in log\n# T1003     credential dumping  -> EDR sensitive-process access\n# T1021     remote services     -> network authentication logs\n# T1041     exfiltration / C2   -> web proxy + volume baseline\n# Technique without a data source = recorded visibility gap",
          explanation: {
            ar: "كل تقنية بمعرّفها ومصدر بياناتها؛ ما لا مصدر له فجوة رؤية موثقة لا ادعاء تغطية.",
            en: "Each technique with its ID and data source; what has no source is a documented visibility gap, not claimed coverage.",
          },
          expectedOutput: "T1059.001 PowerShell",
        },
        table: {
          title: {
            ar: "قرار: تقنية ومصدرها وسؤال كشفها",
            en: "Decision: technique, its source, and its detection question",
          },
          headers: {
            ar: ["التقنية", "مصدر البيانات", "سؤال الكشف"],
            en: ["Technique", "Data source", "Detection question"],
          },
          rows: [
            {
              cellsAr: ["T1566.001 مرفق تصيد", "بوابة بريد وسجل تسليم", "كم صندوقًا وصلته الحملة ومن فتح؟"],
              cellsEn: ["T1566.001 phishing attachment", "Mail gateway, delivery log", "How many mailboxes, who opened?"],
            },
            {
              cellsAr: ["T1059.001 PowerShell", "كتل سكربت وSysmon 1", "عملية أب غريبة وسطر أوامر مشفر؟"],
              cellsEn: ["T1059.001 PowerShell", "Script-block log, Sysmon 1", "Odd parent process, encoded command line?"],
            },
            {
              cellsAr: ["T1078 حسابات صالحة", "سجل هوية ودخول", "موقع أو جهاز أو وقت مستحيل؟"],
              cellsEn: ["T1078 valid accounts", "Identity sign-in log", "Impossible location, device, or hour?"],
            },
            {
              cellsAr: ["T1041 تسريب عبر C2", "وكيل ويب وخط أساس حجم", "حجم خارج مضاعف لخط الأساس؟"],
              cellsEn: ["T1041 exfiltration over C2", "Web proxy, volume baseline", "Outbound volume multiples of baseline?"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة مؤشرات قديمة فقط",
          en: "Mistake: chasing only stale indicators",
        },
        body: {
          ar: "عناوين IP وبصمات ملفات تتغير بسرعة؛ سلوك المهاجم أثبت وأجدى للكشف.",
          en: "IP addresses and file hashes change fast; attacker behavior is steadier and better for detection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء تغطية المصفوفة كاملة",
          en: "Mistake: claiming full matrix coverage",
        },
        body: {
          ar: "تغطية سطحية لكل شيء تعني عمقًا في لا شيء؛ الأولوية الصادقة أقوى.",
          en: "Shallow coverage of everything means depth in nothing; honest prioritization is stronger.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: دراسة التقنيات بهدف التطبيق الهجومي",
          en: "Mistake: studying techniques to apply them offensively",
        },
        body: {
          ar: "في هذا الكورس تُدرس التقنيات لبناء كشف ووقاية فقط، في مختبرك أو بيئتك المصرحة.",
          en: "In this course techniques are studied only to build detection and prevention, in your lab or authorized environment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصنيف سيناريو على المصفوفة",
          en: "Exercise: classify a scenario on the matrix",
        },
        prompt: {
          ar: "سيناريو: بريد تصيد أوصل مرفقًا، فُتح فثبّت مهمة مجدولة، ثم سُرق حساب مدير، ودُخل به إلى خادم ملفات، ورُفعت ملفات للخارج. عيّن تكتيك كل خطوة ومصدر سجل يكشفها.",
          en: "Scenario: phishing delivered an attachment; opened, it installed a scheduled task; an admin account was then stolen, used to enter a file server, and files uploaded out. Assign each step a tactic and a revealing log source.",
        },
        requirements: {
          ar: ["تكتيك صحيح لكل خطوة من الخمس.", "مصدر سجل واقعي لكل خطوة."],
          en: [
            "Correct tactic for each of the five steps.",
            "A realistic log source per step.",
          ],
        },
        hint: {
          ar: "امشِ بترتيب الأعمدة من الوصول الأولي إلى التسريب.",
          en: "Walk the columns from Initial Access to Exfiltration.",
        },
        solution: {
          language: "bash",
          code: "cat > matrix.txt <<'EOF'\nphishing attachment -> Initial Access      (mail gateway)\nscheduled task      -> Persistence         (endpoint task logs)\nadmin account theft -> Credential Access   (identity logs)\nfile server entry   -> Lateral Movement    (auth logs)\nupload out          -> Exfiltration        (proxy/DNS volume)\nEOF\ncat matrix.txt",
          explanation: {
            ar: "ربط القصة بالتكتيكات والسجلات يحولها إلى خطة كشف.",
            en: "Mapping the story to tactics and logs turns it into a detection plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة تغطية لمنظمة صغيرة",
          en: "Exercise: coverage map for a small organization",
        },
        prompt: {
          ar: "عيادة صغيرة لديها بريد سحابي وأجهزة ويندوز وخادم ملفات ولا فريق أمن. اختر ستة تكتيكات أولوية وبرر كلًا بسطر، واذكر فجوتين تقبلهما مؤقتًا بوعي.",
          en: "A small clinic has cloud mail, Windows endpoints, and a file server, no security team. Pick six priority tactics, justify each in a line, and name two gaps you consciously accept for now.",
        },
        requirements: {
          ar: [
            "أولويات مبررة بتهديد العيادة وأصولها.",
            "قبول واعٍ موثق لفجوتين.",
          ],
          en: [
            "Priorities justified by the clinic's threats and assets.",
            "Documented conscious acceptance of two gaps.",
          ],
        },
        hint: {
          ar: "الفدية وتوفر الأنظمة وبيانات المرضى قلب خطر العيادة.",
          en: "Ransomware, system availability, and patient data are the clinic's core risk.",
        },
        solution: {
          language: "bash",
          code: "cat > clinic.txt <<'EOF'\nPriority: Initial Access, Execution, Persistence, Credential Access,\n          Lateral Movement, Impact (ransomware on patient systems)\nAccepted for now: advanced C2 analytics, firmware techniques\nReview date: after first backup restore test\nEOF\ncat clinic.txt",
          explanation: {
            ar: "أولويات قليلة عميقة أفضل من تغطية وهمية شاملة.",
            en: "Few deep priorities beat illusory total coverage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ATT&CK لغة موحدة: تكتيك هو الهدف، وتقنية هي الكيف.",
      "كل خلية في المصفوفة سؤالان: هل نرى؟ هل ننبه؟",
      "سلسلة القتل تعلّم كسر الهجوم في أبكر حلقة ممكنة.",
      "السلوك أثبت من المؤشرات سريعة التغير.",
      "خريطة تغطية صادقة توجه الاستثمار التالي.",
    ],
    takeawaysEn: [
      "ATT&CK is a shared language: tactic is the goal, technique is the how.",
      "Every matrix cell asks two questions: do we see it, do we alert on it?",
      "The kill chain teaches breaking the attack at the earliest link.",
      "Behavior is steadier than fast-changing indicators.",
      "An honest coverage map directs the next investment.",
    ],
    glossary: [
      {
        term: "التكتيك (Tactic)",
        definition: {
          ar: "هدف المهاجم في مرحلة من الهجوم.",
          en: "The attacker's goal at a stage of the attack.",
        },
      },
      {
        term: "التقنية (Technique)",
        definition: {
          ar: "كيف يحقق المهاجم هدف التكتيك.",
          en: "How the attacker achieves the tactic's goal.",
        },
      },
      {
        term: "سلسلة القتل (Kill chain)",
        definition: {
          ar: "مراحل الهجوم من الاستطلاع إلى الأثر.",
          en: "Attack stages from reconnaissance to impact.",
        },
      },
      {
        term: "الحركة الجانبية (Lateral movement)",
        definition: {
          ar: "انتقال المهاجم بين أجهزة الشبكة الداخلية.",
          en: "Attacker moving between internal machines.",
        },
      },
      {
        term: "خريطة التغطية (Coverage map)",
        definition: {
          ar: "توثيق ما يكشفه الفريق وأين فجواته.",
          en: "Documentation of what the team detects and where gaps are.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قصة ترتيب تكتيك: ما يجب يسبق حركة جانبية؟\nstory = ["Initial Access", "Execution", "Persistence",\n         "Credential Access", "Lateral Movement", "Exfiltration"]\nfor i, tactic in enumerate(story, 1):\n    print(i, tactic)',
    quiz: [
      {
        questionAr: "في ATT&CK، «التصيد» مثال على ماذا؟",
        questionEn: "In ATT&CK, 'Phishing' is an example of what?",
        optionsAr: [
          "تكتيك مستقل",
          "تقنية ضمن تكتيك الوصول الأولي",
          "أداة دفاعية",
          "مصدر سجل",
        ],
        optionsEn: [
          "A standalone tactic",
          "A technique under the Initial Access tactic",
          "A defensive tool",
          "A log source",
        ],
        answer: 1,
        explanationAr:
          "التكتيك الهدف والتقنية الكيف؛ التصيد كيف للوصول الأولي.",
        explanationEn:
          "Tactic is goal, technique is how; phishing is a how for initial access.",
      },
      {
        questionAr:
          "رأيت حركة جانبية مؤكدة في شبكتك. ما الاستنتاج التحقيقي الأهم؟",
        questionEn:
          "You confirm lateral movement in your network. Most important investigative inference?",
        optionsAr: [
          "الهجوم انتهى حتمًا",
          "لا حاجة لفحص أجهزة أخرى",
          "سبقها وصول أولي وبيانات اعتماد يجب العثور عليهما",
          "المهاجم غادر الشبكة",
        ],
        optionsEn: [
          "The attack is certainly over",
          "No need to check other machines",
          "Initial access and credentials preceded it and must be found",
          "The attacker left the network",
        ],
        answer: 2,
        explanationAr:
          "ترتيب التكتيكات قصة: الحركة الجانبية تعني مراحل سابقة خفية.",
        explanationEn:
          "Tactic order is a story: lateral movement implies hidden earlier stages.",
      },
      {
        questionAr: "أي استثمار يكسر سلسلة القتل أبكر؟",
        questionEn: "Which investment breaks the kill chain earliest?",
        optionsAr: [
          "نسخ احتياطية بعد التشفير",
          "بيان صحفي بعد الحادثة",
          "تحقيق جنائي بعد التسريب",
          "بوابة بريد وتدريب ضد التصيد عند التوصيل",
        ],
        optionsEn: [
          "Backups after encryption",
          "A press statement after the incident",
          "Forensics after exfiltration",
          "Mail gateway and anti-phishing training at delivery",
        ],
        answer: 3,
        explanationAr: "الكسر عند التوصيل يسبق كل المراحل اللاحقة.",
        explanationEn: "Breaking at delivery precedes all later stages.",
      },
      {
        questionAr: "لماذا يفضل المدافع كشف السلوك على بصمات الملفات؟",
        questionEn:
          "Why do defenders prefer behavior detection over file hashes?",
        optionsAr: [
          "السلوك أثبت؛ البصمة تتغير بتعديل بسيط في الملف",
          "البصمات أسرع دائمًا",
          "السلوك لا يحتاج سجلات",
          "البصمات ممنوعة قانونًا",
        ],
        optionsEn: [
          "Behavior is steadier; a hash changes with a tiny file edit",
          "Hashes are always faster",
          "Behavior needs no logs",
          "Hashes are legally banned",
        ],
        answer: 0,
        explanationAr: "تغيير بايت واحد يبدل البصمة ولا يبدل السلوك.",
        explanationEn: "One changed byte alters the hash, not the behavior.",
      },
    ],
  },
  {
    slug: "log-sources-telemetry-visibility",
    titleAr:
      "مصادر السجلات والقياس عن بُعد (Telemetry): عيون مركز العمليات ومزامنة الوقت",
    titleEn:
      "Log sources and telemetry: the SOC's eyes and time synchronization",
    summaryAr:
      "لا كشف بلا رؤية. هذا الدرس يرسم خريطة مصادر السجلات (Log Sources) الأساسية: الهوية، الأجهزة الطرفية، الشبكة، البريد، السحابة، والتطبيقات، ويشرح جودة القياس عن بُعد (Telemetry) من اكتمال الحقول ومزامنة الوقت (Time Synchronization) والاحتفاظ (Retention)، لأن سجلًا ناقصًا أو ساعة منحرفة قد يضللان تحقيقًا كاملًا.",
    summaryEn:
      "No detection without visibility. This lesson maps core log sources: identity, endpoints, network, mail, cloud, and applications, and explains telemetry quality—field completeness, time synchronization, and retention—because an incomplete log or a skewed clock can mislead an entire investigation.",
    duration: "60 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
    prerequisitesAr: [
      "تكتيكات ATT&CK ومصادر البيانات التي تكشفها.",
      "أساسيات DNS وHTTP والمصادقة.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "ATT&CK tactics and the data sources revealing them.",
      "DNS, HTTP, and authentication basics.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "تعداد مصادر السجلات الستة الأساسية وما يراه كل منها.",
      "الحكم على جودة مصدر: حقول واكتمال وتوقيت واحتفاظ.",
      "شرح لماذا مزامنة الوقت (NTP) شرط لبناء خط زمني صحيح.",
      "اكتشاف فجوات رؤية صامتة: مصدر توقف عن الإرسال.",
      "اختيار أولويات جمع عند محدودية الميزانية والحجم.",
    ],
    objectivesEn: [
      "List the six core log sources and what each sees.",
      "Judge source quality: fields, completeness, timing, retention.",
      "Explain why time synchronization (NTP) is required for a correct timeline.",
      "Detect silent visibility gaps: a source that stopped sending.",
      "Prioritize collection under budget and volume limits.",
    ],
    explanationAr: [
      "كل مصدر سجل يرى جزءًا من الحقيقة. سجلات الهوية (Identity Logs) ترى من دخل ومتى ومن أين وبأي عامل تحقق. سجلات الأجهزة الطرفية (Endpoint Telemetry) ترى العمليات والملفات والاتصالات على الجهاز نفسه. سجلات الشبكة ترى من كلم من عبر DNS وبروكسي وجدار ناري. بوابة البريد ترى الحملات قبل وصولها. سجلات السحابة (Cloud Audit Logs) ترى كل إجراء إداري عبر API. وسجلات التطبيقات ترى منطق الأعمال: من صدّر بيانات العملاء ومتى.",
      "جودة القياس عن بُعد (Telemetry Quality) أهم من حجمه. حدث بلا هوية مستخدم أو بلا عنوان مصدر أو بطابع زمني غامض المنطقة يصعب ربطه بغيره. الحقول الجوهرية: وقت دقيق موحد (UTC)، فاعل، فعل، هدف، نتيجة، ومصدر. وكل مصدر يحتاج مراقبة صحة (Health Monitoring): إن توقف خادم عن إرسال سجلاته أسبوعًا دون أن ينتبه أحد، فالفريق أعمى وهو يظن أنه يرى.",
      "مزامنة الوقت (Time Synchronization) عبر NTP ليست رفاهية. التحقيق يبني خطًا زمنيًا (Timeline) بدمج أحداث من أنظمة كثيرة؛ ساعة منحرفة عشر دقائق على خادم واحد تقلب ترتيب السبب والنتيجة. القاعدة: كل الأنظمة على NTP، وكل الطوابع تُخزن UTC وتُعرض بالتوقيت المحلي عند القراءة فقط.",
    ],
    explanationEn: [
      "Each log source sees part of the truth. Identity logs see who logged in, when, from where, with what factor. Endpoint telemetry sees processes, files, and connections on the machine itself. Network logs see who talked to whom via DNS, proxy, and firewall. The mail gateway sees campaigns before arrival. Cloud audit logs see every administrative API action. Application logs see business logic: who exported customer data and when.",
      "Telemetry quality beats volume. An event without user identity, source address, or clear timezone is hard to correlate. Essential fields: precise unified time (UTC), actor, action, target, outcome, and source. Every source needs health monitoring: if a server stops sending logs for a week unnoticed, the team is blind while believing it sees.",
      "Time synchronization via NTP is not a luxury. Investigation builds a timeline merging events from many systems; a clock skewed ten minutes on one server flips cause and effect. Rule: every system on NTP, all timestamps stored in UTC and shown local only when reading.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة المصادر: من يرى ماذا؟",
          en: "Source map: who sees what?",
        },
        paragraphs: {
          ar: [
            "ابدأ أي برنامج رؤية بجرد (Inventory): ما الأنظمة؟ ما سجلاتها؟ أين تذهب؟ كم يُحتفظ بها؟ من يملكها؟ ستفاجأ بأنظمة حرجة بلا سجلات مركزية، وسجلات تُحذف بعد أيام بينما متوسط اكتشاف الاختراقات أسابيع. الجرد وحده يكشف نصف الفجوات.",
            "الاحتفاظ (Retention) قرار خطر وكلفة: سجلات ساخنة قابلة للبحث الفوري لأسابيع، وأرشيف أرخص لأشهر. حادثة تُكتشف بعد شهرين بلا سجلات الشهرين تحقيق بلا أدلة؛ وازن بين كلفة التخزين وكلفة العمى.",
          ],
          en: [
            "Start any visibility program with an inventory: what systems, what logs, where do they go, how long retained, who owns them? You will find critical systems without central logs, and logs deleted after days while average breach discovery takes weeks. Inventory alone reveals half the gaps.",
            "Retention is a risk-and-cost decision: hot searchable logs for weeks, cheaper archive for months. An incident discovered after two months without those logs is an investigation without evidence; balance storage cost against blindness cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص صحة جرد مصدر سجل (اصطناعي)\nsources = {"identity": 12, "endpoint": 45, "dns": 0, "mail": 8, "cloud": 3}\nfor name, minutes_since_last in sources.items():\n    status = "SILENT - investigate" if minutes_since_last > 30 else "ok"\n    print(f"{name:10s} last event {minutes_since_last:3d} min ago -> {status}")',
          explanation: {
            ar: "مراقبة صحة المصادر تكشف العمى الصامت قبل الحادثة.",
            en: "Source health monitoring reveals silent blindness before an incident.",
          },
          expectedOutput: "identity   last event  12 min ago -> ok\nendpoint   last event  45 min ago -> SILENT - investigate\ndns        last event   0 min ago -> ok\nmail       last event   8 min ago -> ok\ncloud      last event   3 min ago -> ok",
        },
        table: {
          title: {
            ar: "قرار: أي مصدر لأي سؤال تحقيقي؟",
            en: "Decision: which source for which investigative question?",
          },
          headers: {
            ar: ["السؤال", "المصدر الأول", "مصدر مؤكد ثانٍ"],
            en: ["Question", "First source", "Confirming source"],
          },
          rows: [
            {
              cellsAr: [
                "من دخل هذا الحساب ومتى؟",
                "سجلات الهوية (Identity)",
                "سجلات الجهاز الطرفي",
              ],
              cellsEn: [
                "Who entered this account and when?",
                "Identity logs",
                "Endpoint logs",
              ],
            },
            {
              cellsAr: [
                "ما البرامج التي عملت على الجهاز؟",
                "قياس الجهاز الطرفي (EDR)",
                "سجلات نظام التشغيل",
              ],
              cellsEn: [
                "What programs ran on the machine?",
                "Endpoint telemetry (EDR)",
                "Operating system logs",
              ],
            },
            {
              cellsAr: [
                "إلى أين أُرسلت البيانات؟",
                "DNS وبروكسي (Proxy)",
                "سجلات جدار ناري وحجم حركة",
              ],
              cellsEn: [
                "Where was data sent?",
                "DNS and proxy",
                "Firewall and volume logs",
              ],
            },
            {
              cellsAr: [
                "من غيّر صلاحيات السحابة؟",
                "سجل تدقيق السحابة (Cloud Audit)",
                "سجلات الهوية",
              ],
              cellsEn: [
                "Who changed cloud permissions?",
                "Cloud audit log",
                "Identity logs",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: السجل الذي لا يُبحث فيه كأنه غير موجود",
            en: "Note: an unsearchable log might as well not exist",
          },
          body: {
            ar: "جمع بلا فهرسة وبحث سريع أرشيف ميت وقت الحادثة.",
            en: "Collection without indexing and fast search is a dead archive during an incident.",
          },
        },
      },
      {
        title: {
          ar: "الوقت الموحد: UTC وNTP وخط زمني يوثق به",
          en: "Unified time: UTC, NTP, and a trustworthy timeline",
        },
        paragraphs: {
          ar: [
            "عند دمج أحداث من هوية وجهاز وشبكة، يجب أن تعني «03:12» اللحظة نفسها في كل مصدر. اخزن UTC دائمًا، وراقب انحراف الساعات (Clock Skew) كتنبيه صحة، ووثّق المنطقة الزمنية في كل تقرير تحقيق حتى لا يقرأ قارئ آخر الوقت خطأ.",
            "في الأدلة الجنائية يصبح الوقت قانونيًا: سلسلة حيازة (Chain of Custody) وطوابع موثقة قد تحسم نزاعًا. عادة بسيطة من اليوم الأول توفر جدلًا كبيرًا لاحقًا.",
          ],
          en: [
            "Merging identity, endpoint, and network events requires '03:12' to mean the same instant everywhere. Always store UTC, monitor clock skew as a health alert, and state the timezone in every investigation report so no reader misreads time.",
            "In forensics, time becomes legal: chain of custody and documented timestamps can settle disputes. A simple habit from day one saves large arguments later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اكشف انحراف ساعة بين مصادر (اصطناعي، ثوانٍ)\nskew = {"identity": 2, "endpoint-441": 612, "dns": 1, "cloud": 0}\nfor host, seconds in skew.items():\n    flag = "SKEWED - fix NTP" if abs(seconds) > 60 else "ok"\n    print(f"{host:14s} skew={seconds:4d}s {flag}")',
          explanation: {
            ar: "انحراف ساعة واحد يفسد الخط الزمني كله إن لم يُكشف.",
            en: "One skewed clock corrupts the whole timeline if undetected.",
          },
          expectedOutput: "identity       skew=   2s ok\nendpoint-441   skew= 612s SKEWED - fix NTP\ndns            skew=   1s ok\ncloud          skew=   0s ok",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تبنِ استنتاجًا على ترتيب أحداث من ساعات غير موثقة",
            en: "Warning: never conclude from event order across unverified clocks",
          },
          body: {
            ar: "تحقق من مزامنة المصادر قبل أن تقول «حدث هذا قبل ذاك».",
            en: "Verify source synchronization before claiming 'this happened before that.'",
          },
        },
      },
      {
        title: {
          ar: "أولويات الجمع عند محدودية الموارد",
          en: "Collection priorities under limited resources",
        },
        paragraphs: {
          ar: [
            "إن ضاقت الميزانية، قدّم الهوية والأجهزة الطرفية والبريد والسحابة؛ فهي تكشف أغلب قصص الاختراق الحديثة. سجلات شبكة كاملة الحزم غالية الحجم؛ بيانات وصفية (Metadata) من DNS وبروكسي تعطي قيمة عالية بكلفة أقل. وكل مصدر جديد يُقاس بسؤال: أي قرار تحقيقي سيتحسن بوجوده؟",
            "احذر جمع كل شيء بلا ضبط: حجم ضخم بلا حقول منظمة يرفع الكلفة ويبطئ البحث ويدفن الإشارة. الجودة والتركيز يسبقان الكمية دائمًا في الرؤية الأمنية.",
          ],
          en: [
            "If budget is tight, prioritize identity, endpoints, mail, and cloud; they reveal most modern intrusion stories. Full packet capture is volume-expensive; DNS and proxy metadata give high value at lower cost. Measure every new source by: which investigative decision improves with it?",
            "Beware collecting everything untuned: huge volume without structured fields raises cost, slows search, and buries signal. Quality and focus always precede quantity in security visibility.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رتّب مصادر بقيمة تحقيقية لكل GB/يوم (اصطناعي)\nsources = [("identity", 9, 2), ("full packets", 6, 400), ("dns metadata", 8, 5),\n           ("endpoint", 9, 30), ("mail gateway", 8, 3)]\nfor name, value, gb in sorted(sources, key=lambda s: -(s[1] / s[2])):\n    print(f"{name:14s} value/GB={value/gb:.2f}")',
          explanation: {
            ar: "القيمة التحقيقية لكل غيغابايت ترشد أولويات الجمع.",
            en: "Investigative value per gigabyte guides collection priorities.",
          },
          expectedOutput: "identity       value/GB=4.50\nmail gateway   value/GB=2.67\ndns metadata   value/GB=1.60\nendpoint       value/GB=0.30\nfull packets   value/GB=0.01",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالمصادر التي تجيب أسئلة الحوادث الماضية",
            en: "Tip: start with sources answering past incidents' questions",
          },
          body: {
            ar: "راجع آخر ثلاث حوادث أو تنبيهات صعبة: أي سجل تمنيت وجوده؟ اجمعه أولًا.",
            en: "Review the last three hard incidents or alerts: which log did you wish existed? Collect it first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصدر صامت لا ينتبه له أحد",
          en: "Mistake: a silent source nobody notices",
        },
        body: {
          ar: "توقف الإرسال يجب أن يكون تنبيه صحة بحد ذاته لا اكتشافًا وقت الحادثة.",
          en: "Stopped sending must itself be a health alert, not a discovery during an incident.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتفاظ أقصر من زمن الاكتشاف",
          en: "Mistake: retention shorter than discovery time",
        },
        body: {
          ar: "سجلات سبعة أيام واختراق يُكتشف بعد شهر يعني أدلة محذوفة بجدول.",
          en: "Seven-day logs and a breach found after a month means evidence deleted by schedule.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تسجيل أسرار في السجلات",
          en: "Mistake: logging secrets",
        },
        body: {
          ar: "كلمات مرور ورموز في السجلات تحوّل مخزن السجلات نفسه إلى هدف ثمين.",
          en: "Passwords and tokens in logs turn the log store itself into a prized target.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد رؤية لمنظمة صغيرة",
          en: "Exercise: visibility inventory for a small org",
        },
        prompt: {
          ar: "شركة 40 موظفًا: بريد سحابي، أجهزة ويندوز، خادم ملفات، موقع تجارة. اكتب جدول مصادر: النظام، السجل، أين يذهب، الاحتفاظ، المالك، وحدد أخطر فجوتين.",
          en: "A 40-person company: cloud mail, Windows endpoints, file server, e-commerce site. Build a source table: system, log, destination, retention, owner; name the two most dangerous gaps.",
        },
        requirements: {
          ar: [
            "خمسة مصادر على الأقل بمالك واحتفاظ.",
            "فجوتان مبررتان بخطر محدد.",
          ],
          en: [
            "At least five sources with owner and retention.",
            "Two gaps justified by specific risk.",
          ],
        },
        hint: {
          ar: "اسأل عن كل نظام: إن اختُرق الليلة، ما الدليل الذي سيبقى غدًا؟",
          en: "For each system ask: if breached tonight, what evidence remains tomorrow?",
        },
        solution: {
          language: "bash",
          code: "cat > inventory.txt <<'EOF'\nidentity(cloud mail) -> central, 90d, IT lead\nendpoints            -> EDR console, 30d, IT lead\nfile server          -> local only, 7d, NOBODY  <- GAP\ne-commerce app       -> app logs, 14d, developer\nGAP2: no DNS/proxy metadata for exfiltration questions\nEOF\ncat inventory.txt",
          explanation: {
            ar: "الجرد يكشف الفجوات قبل أن يكشفها المهاجم.",
            en: "Inventory reveals gaps before the attacker does.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح خط زمني منحرف",
          en: "Exercise: fix a skewed timeline",
        },
        prompt: {
          ar: "أحداث: دخول هوية 03:12 UTC، عملية جهاز 03:02 بتوقيت جهاز منحرف +10 دقائق، طلب DNS 03:15 UTC. رتبها صحيحًا واشرح أثر الانحراف على الاستنتاج.",
          en: "Events: identity login 03:12 UTC, endpoint process 03:02 on a clock skewed +10 minutes, DNS query 03:15 UTC. Order them correctly and explain skew's effect on conclusions.",
        },
        requirements: {
          ar: ["ترتيب مصحح مع تحويل صريح.", "استنتاج كان سيخطئ دون التصحيح."],
          en: [
            "Corrected order with explicit conversion.",
            "A conclusion that would err without correction.",
          ],
        },
        hint: {
          ar: "ساعة الجهاز متقدمة عشر دقائق: اطرحها من طابعه.",
          en: "The endpoint clock is ten minutes fast: subtract from its stamp.",
        },
        solution: {
          language: "python",
          code: 'fixed = [("login", 192), ("process_corrected", 172), ("dns", 195)]\nfor name, minute in sorted(fixed, key=lambda e: e[1]):\n    print(name, f"{minute//60:02d}:{minute%60:02d} UTC")',
          explanation: {
            ar: "العملية سبقت الدخول فعليًا؛ دون تصحيح بدت لاحقة له.",
            en: "The process actually preceded the login; uncorrected it seemed to follow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا كشف بلا رؤية: المصادر الستة عيون الفريق.",
      "جودة الحقول والوقت أهم من حجم الجمع.",
      "UTC وNTP شرط خط زمني يوثق به.",
      "صمت المصدر تنبيه صحة لا غياب مشاكل.",
      "الاحتفاظ يجب أن يتجاوز زمن اكتشاف الحوادث المعتاد.",
    ],
    takeawaysEn: [
      "No detection without visibility: six sources are the team's eyes.",
      "Field and time quality beat collection volume.",
      "UTC and NTP are prerequisites for a trustworthy timeline.",
      "Source silence is a health alert, not absence of problems.",
      "Retention must exceed typical incident discovery time.",
    ],
    glossary: [
      {
        term: "القياس عن بُعد (Telemetry)",
        definition: {
          ar: "بيانات تشغيلية ترسلها الأنظمة عن نشاطها.",
          en: "Operational data systems send about their activity.",
        },
      },
      {
        term: "مصدر السجل (Log source)",
        definition: {
          ar: "نظام يولّد أحداثًا قابلة للجمع والبحث.",
          en: "A system generating collectable, searchable events.",
        },
      },
      {
        term: "مزامنة الوقت (Time synchronization)",
        definition: {
          ar: "توحيد ساعات الأنظمة عبر NTP وUTC.",
          en: "Unifying system clocks via NTP and UTC.",
        },
      },
      {
        term: "الاحتفاظ (Retention)",
        definition: {
          ar: "مدة بقاء السجلات قابلة للبحث والأرشفة.",
          en: "How long logs stay searchable and archived.",
        },
      },
      {
        term: "البيانات الوصفية (Metadata)",
        definition: {
          ar: "بيانات عن الاتصال دون محتواه: من ومتى وحجم.",
          en: "Data about a connection without content: who, when, size.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أي مصادر تجيب "من وماذا وأين" لحادث؟\nquestions = {"who logged in": "identity", "what ran": "endpoint",\n             "where sent": "dns/proxy", "who changed cloud": "cloud audit"}\nfor q, source in questions.items():\n    print(f"{q:18s} -> {source}")',
    quiz: [
      {
        questionAr:
          "توقف خادم ملفات عن إرسال سجلاته منذ أسبوع دون تنبيه. المشكلة الأساسية؟",
        questionEn:
          "A file server stopped sending logs a week ago with no alert. Core problem?",
        optionsAr: [
          "الخادم آمن حتمًا",
          "السجلات غير مهمة للملفات",
          "عمى صامت: غياب مراقبة صحة المصادر",
          "الحل حذف المصدر من القائمة",
        ],
        optionsEn: [
          "The server is certainly safe",
          "Logs do not matter for files",
          "Silent blindness: no source health monitoring",
          "Delete the source from the list",
        ],
        answer: 2,
        explanationAr: "صمت المصدر يجب أن ينبه بحد ذاته.",
        explanationEn: "Source silence must alert by itself.",
      },
      {
        questionAr: "لماذا تُخزن الطوابع الزمنية UTC؟",
        questionEn: "Why store timestamps in UTC?",
        optionsAr: [
          "لأنها أجمل في التقارير",
          "لتوفير مساحة التخزين",
          "لإخفاء الوقت عن المهاجم",
          "لتعني اللحظة نفسها عبر كل المصادر والمناطق",
        ],
        optionsEn: [
          "Because it looks nicer in reports",
          "To save storage",
          "To hide time from attackers",
          "So the instant means the same across sources and zones",
        ],
        answer: 3,
        explanationAr: "توحيد الوقت شرط دمج الأحداث في خط زمني صحيح.",
        explanationEn:
          "Unified time enables merging events into a correct timeline.",
      },
      {
        questionAr: "ميزانية جمع محدودة. أي مصدر يُقدَّم؟",
        questionEn: "Limited collection budget. Which source first?",
        optionsAr: [
          "سجلات الهوية والأجهزة الطرفية",
          "التقاط حزم كامل لكل الشبكة",
          "سجلات طابعات المكتب",
          "أرشيف بريد قديم بلا بحث",
        ],
        optionsEn: [
          "Identity and endpoint logs",
          "Full packet capture of the whole network",
          "Office printer logs",
          "Old unsearchable mail archive",
        ],
        answer: 0,
        explanationAr: "الهوية والأجهزة تكشف أغلب قصص الاختراق بقيمة عالية.",
        explanationEn:
          "Identity and endpoints reveal most intrusion stories at high value.",
      },
      {
        questionAr: "سجل حدث بلا هوية مستخدم وبلا عنوان مصدر. حكم الجودة؟",
        questionEn:
          "An event log lacks user identity and source address. Quality verdict?",
        optionsAr: [
          "ممتاز لصغر حجمه",
          "ضعيف: يصعب ربطه بفاعل أو تحقيق",
          "كافٍ إن كان كثير العدد",
          "لا يهم ما دام الوقت موجودًا",
        ],
        optionsEn: [
          "Excellent for its small size",
          "Weak: hard to tie to an actor or investigation",
          "Enough if numerous",
          "Fine as long as time exists",
        ],
        answer: 1,
        explanationAr: "الحقول الجوهرية فاعل وفعل وهدف ووقت ومصدر.",
        explanationEn: "Essential fields: actor, action, target, time, source.",
      },
    ],
  },
  {
    slug: "siem-architecture-normalization",
    titleAr: "منصة إدارة معلومات وأحداث الأمن (SIEM): جمع وتطبيع وربط وبحث",
    titleEn: "SIEM: collection, normalization, correlation, and search",
    summaryAr:
      "منصة SIEM هي مطبخ مركز العمليات: تستقبل سجلات من مصادر متباينة الصيغ، تطبيعها (Normalization) إلى حقول موحدة، تخزنها قابلة للبحث، تربط أحداثها (Correlation) بقواعد كشف، وتعرض تنبيهات ولوحات. هذا الدرس يشرح المعمارية من المجمّع (Collector) إلى قاعدة الربط، ولماذا التطبيع الجيد يقرر جودة كل ما بعده.",
    summaryEn:
      "The SIEM is the SOC kitchen: it receives logs in disparate formats, normalizes them into unified fields, stores them searchable, correlates events with detection rules, and presents alerts and dashboards. This lesson explains the architecture from collector to correlation rule, and why good normalization decides the quality of everything after it.",
    duration: "65 دقيقة",
    source: "https://csrc.nist.gov/publications/detail/sp/800-92/rev-1/final",
    prerequisitesAr: [
      "مصادر السجلات وجودة القياس عن بُعد والوقت الموحد.",
      "فكرة عن JSON وحقول البيانات.",
      "منظور دفاعي فقط: كل الأمثلة بسجلات اصطناعية أو مختبر معزول تملكه؛ لا فحص أو استهداف لأنظمة لا تملك إذنًا صريحًا بها.",
    ],
    prerequisitesEn: [
      "Log sources, telemetry quality, and unified time.",
      "An idea of JSON and data fields.",
      "Defensive only: all examples use synthetic logs or your own isolated lab; never scan or target systems without explicit permission.",
    ],
    objectivesAr: [
      "رسم معمارية SIEM: مجمّع وتحليل وتخزين وربط وعرض.",
      "شرح التطبيع (Normalization) بمخطط حقول موحد مثل CIM أو ECS.",
      "التمييز بين قاعدة ربط لحظية وبحث تحقيقي لاحق.",
      "حساب أثر حجم الإدخال والاحتفاظ على الكلفة والأداء.",
      "تشخيص أعطال خط الأنابيب: تأخر أو فقد أو تحليل مكسور.",
    ],
    objectivesEn: [
      "Draw SIEM architecture: collector, parsing, storage, correlation, presentation.",
      "Explain normalization with a common schema such as CIM or ECS.",
      "Distinguish real-time correlation rules from later investigative search.",
      "Estimate ingestion volume and retention effects on cost and performance.",
      "Diagnose pipeline faults: delay, loss, or broken parsing.",
    ],
    explanationAr: [
      "تصل السجلات إلى SIEM بصيغ فوضوية: كل منتج يكتب بلغته وحقوله وأسمائه. المجمّع (Collector) أو الوكيل (Agent) يستقبل ويرسل بأمان، ثم المحلّل (Parser) يستخرج الحقول، ثم التطبيع (Normalization) يترجمها إلى مخطط موحد: يصبح user_name وaccount وactor كلها حقلًا واحدًا «المستخدم»، وsrc_ip وsourceAddress حقلًا واحدًا «عنوان المصدر». بلا تطبيع، كل قاعدة كشف تُكتب لكل منتج على حدة وتنهار عند أول تغيير.",
      "بعد التخزين المفهرس (Indexed Storage) يعمل محرك الربط (Correlation Engine): قواعد تراقب التيار لحظيًا وتصدر تنبيهًا عند تطابق نمط، مثل خمسة فشل دخول ثم نجاح للحساب نفسه خلال عشر دقائق. وبجانبه البحث التحقيقي (Investigative Search) الذي يستخدمه المحلل بأثر رجعي: أرني كل نشاط هذا الحساب في سبعة أيام. القاعدة تصطاد المعروف، والبحث يجيب الأسئلة الجديدة.",
      "اقتصاديات SIEM تحكمها ثلاثة أرقام: حجم الإدخال اليومي، مدة الاحتفاظ الساخن، وعدد المستخدمين والبحث. إدخال كل شيء بلا ترشيح يحرق الميزانية في سجلات قليلة القيمة، وحذف كل شيء مبكرًا يعمي التحقيق. الحل الناضج: طبقات احتفاظ، وترشيح ضجيج معروف عند المصدر، وإثراء (Enrichment) يضيف سياق الأصل والمستخدم وقت الإدخال لا وقت الأزمة.",
    ],
    explanationEn: [
      "Logs arrive at the SIEM in chaotic formats: each vendor writes its own language, fields, and names. A collector or agent receives and forwards securely, a parser extracts fields, then normalization translates them into a common schema: user_name, account, and actor all become one 'user' field; src_ip and sourceAddress become one 'source address'. Without normalization, every detection rule is written per vendor and collapses at the first change.",
      "After indexed storage, the correlation engine runs: rules watch the stream in real time and alert on pattern matches, such as five login failures then success for the same account within ten minutes. Beside it, investigative search serves the analyst retrospectively: show all activity of this account in seven days. Rules catch the known; search answers new questions.",
      "SIEM economics are ruled by three numbers: daily ingestion volume, hot retention duration, and search/user load. Ingesting everything unfiltered burns budget on low-value logs; deleting everything early blinds investigation. The mature answer: retention tiers, filtering known noise at source, and enrichment adding asset and user context at ingestion time, not crisis time.",
    ],
    sections: [
      {
        title: {
          ar: "التطبيع: لغة واحدة لكل المصادر",
          en: "Normalization: one language for all sources",
        },
        paragraphs: {
          ar: [
            "مخططات موحدة معروفة مثل نموذج معلومات Splunk المشترك (CIM) ومخطط Elastic المشترك (ECS) تمنح أسماء حقول قياسية. قيمة المخطط تظهر عند تبديل منتج: قاعدة «دخول فاشل متكرر» تعمل على الحقول الموحدة لا على صيغة منتج بعينه، فتبقى القواعد وتنجو من التغيير.",
            "اختبر التطبيع بعينات: حدث من كل مصدر يجب أن يملأ الحقول الجوهرية كلها، وحقل فارغ منهجيًا يعني محلّلًا مكسورًا صامتًا. جودة التطبيع تُراقب كنسبة أحداث مكتملة الحقول لكل مصدر.",
          ],
          en: [
            "Known common schemas such as Splunk's Common Information Model (CIM) and Elastic Common Schema (ECS) give standard field names. Schema value appears when switching vendors: a 'repeated failed login' rule runs on unified fields, not one vendor's format, so rules survive change.",
            "Test normalization with samples: an event from each source must fill all essential fields; a systematically empty field means a silently broken parser. Normalization quality is monitored as the share of field-complete events per source.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# طبّع حقول بائع لمخطط واحد (اصطناعي)\nraw = [{"user_name": "sara", "src_ip": "10.0.0.5"},\n       {"actor": "omar", "sourceAddress": "10.0.0.9"}]\ndef normalize(e):\n    return {"user": e.get("user_name") or e.get("actor"),\n            "src": e.get("src_ip") or e.get("sourceAddress")}\nfor event in raw:\n    print(normalize(event))',
          explanation: {
            ar: "ترجمة حقول منتجين مختلفين إلى مخطط موحد واحد.",
            en: "Translating two vendors' fields into one unified schema.",
          },
          expectedOutput: "{'user': 'sara', 'src': '10.0.0.5'}\n{'user': 'omar', 'src': '10.0.0.9'}",
        },
        table: {
          title: {
            ar: "قرار: أين يعالج كل نوع ضجيج؟",
            en: "Decision: where is each noise type handled?",
          },
          headers: {
            ar: ["المشكلة", "مكان المعالجة", "لماذا"],
            en: ["Problem", "Handled where", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سجلات صحة متكررة بلا قيمة",
                "ترشيح عند المصدر (Filtering)",
                "توفير إدخال وتخزين وبحث",
              ],
              cellsEn: [
                "Repetitive health logs, no value",
                "Filter at source",
                "Saves ingestion, storage, search",
              ],
            },
            {
              cellsAr: [
                "حقول بأسماء مختلفة لكل منتج",
                "تطبيع في SIEM (Normalization)",
                "قواعد موحدة تنجو من تبديل المنتج",
              ],
              cellsEn: [
                "Different field names per vendor",
                "Normalize in SIEM",
                "Unified rules survive vendor change",
              ],
            },
            {
              cellsAr: [
                "تنبيه يحتاج سياق أصل ومستخدم",
                "إثراء وقت الإدخال (Enrichment)",
                "فرز أسرع وقت التنبيه",
              ],
              cellsEn: [
                "Alert needs asset/user context",
                "Enrich at ingestion",
                "Faster triage at alert time",
              ],
            },
            {
              cellsAr: [
                "أحداث قديمة نادرة البحث",
                "أرشيف بارد (Cold Archive)",
                "احتفاظ طويل بكلفة أقل",
              ],
              cellsEn: [
                "Old rarely searched events",
                "Cold archive",
                "Long retention at lower cost",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التطبيع استثمار يظهر عائده عند أول تبديل منتج",
            en: "Note: normalization pays off at the first vendor switch",
          },
          body: {
            ar: "قواعد على حقول موحدة أصل محمول، وقواعد على صيغ خام رهينة منتج.",
            en: "Rules on unified fields are a portable asset; rules on raw formats are vendor hostages.",
          },
        },
      },
      {
        title: {
          ar: "الربط اللحظي والبحث التحقيقي",
          en: "Real-time correlation and investigative search",
        },
        paragraphs: {
          ar: [
            "قاعدة الربط تجمع أحداثًا عبر الزمن والمصادر: فشل دخول من الهوية، ثم عملية غريبة على الجهاز، ثم طلب DNS جديد، للحساب نفسه خلال ساعة، أخطر من كل حدث منفردًا. الربط يحوّل إشارات ضعيفة متفرقة إلى قصة قوية واحدة.",
            "لكن الربط الزائد يولّد تنبيهات مركبة غامضة. كل قاعدة ربط تحتاج شرحًا بشريًا: لماذا هذه التركيبة خطرة؟ وما الإجراء الأول؟ قاعدة بلا شرح تُغلق بلا قراءة بعد شهر.",
          ],
          en: [
            "A correlation rule joins events across time and sources: identity login failures, then a strange endpoint process, then a new DNS query, for the same account within an hour, is more dangerous than each alone. Correlation turns scattered weak signals into one strong story.",
            "Excess correlation breeds opaque compound alerts. Every correlation rule needs a human explanation: why is this combination dangerous, and what is the first action? A rule without explanation gets closed unread within a month.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اربط إشارات ضعيفة لحساب واحد خلال ساعة (اصطناعي)\nsignals = [("sara", "login_fail x5"), ("sara", "odd process"),\n           ("sara", "new DNS"), ("omar", "login_ok")]\nfrom collections import Counter\ncounts = Counter(user for user, _ in signals)\nfor user, n in counts.items():\n    print(user, n, "signals", "-> ALERT" if n >= 3 else "")',
          explanation: {
            ar: "ثلاث إشارات ضعيفة لحساب واحد تصنع تنبيهًا قويًا.",
            en: "Three weak signals for one account make a strong alert.",
          },
          expectedOutput: "sara 3 signals -> ALERT\nomar 1 signals",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب شرح القاعدة قبل كودها",
            en: "Tip: write the rule's explanation before its code",
          },
          body: {
            ar: "إن لم تستطع شرح خطورة النمط بجملة، فالقاعدة غير جاهزة للإنتاج.",
            en: "If you cannot explain the pattern's danger in one sentence, the rule is not production-ready.",
          },
        },
      },
      {
        title: {
          ar: "أعطال خط الأنابيب وتشخيصها",
          en: "Pipeline faults and diagnosing them",
        },
        paragraphs: {
          ar: [
            "أشهر الأعطال: تأخر وصول (Latency) يجعل التنبيه يصل بعد فوات الاحتواء، وفقد أحداث عند ذروة الحمل، ومحلّل ينكسر بعد تحديث منتج فيفرغ الحقول، وساعة مصدر منحرفة تفسد الربط الزمني. لكل عطل مقياس صحة: زمن من الحدث إلى القابلية للبحث، ونسبة اكتمال الحقول، وحجم وارد لكل مصدر مقابل خط أساسه.",
            "عامل خط الأنابيب كمنتج له مناوبة واتفاقية خدمة، لا كسباكة منسية. أغلب «فشل الكشف» في الحوادث الحقيقية فشل أنابيب لا فشل قواعد.",
          ],
          en: [
            "Common faults: ingestion latency making alerts arrive after containment windows, event loss at load peaks, a parser breaking after a vendor update and emptying fields, and a skewed source clock corrupting time correlation. Each fault has a health metric: event-to-searchable time, field completeness ratio, and per-source volume versus its baseline.",
            "Treat the pipeline as a product with on-call and an SLA, not forgotten plumbing. Most 'detection failures' in real incidents are pipeline failures, not rule failures.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# صحة خط: كمون واكتمال حقل (اصطناعي)\nsources = {"identity": (45, 0.99), "endpoint": (900, 0.72), "dns": (30, 1.0)}\nfor name, (latency_s, complete) in sources.items():\n    ok = latency_s < 300 and complete > 0.95\n    print(f"{name:10s} latency={latency_s}s complete={complete:.0%} {\'ok\' if ok else \'FIX\'}")',
          explanation: {
            ar: "مقياسا التأخر واكتمال الحقول يكشفان أعطال الأنابيب مبكرًا.",
            en: "Latency and completeness metrics reveal pipeline faults early.",
          },
          expectedOutput: "identity   latency=45s complete=99% ok\nendpoint   latency=900s complete=72% FIX\ndns        latency=30s complete=100% ok",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تنبيه متأخر ساعة قد يكون تقريرًا تاريخيًا لا تنبيهًا",
            en: "Warning: an alert delayed an hour may be history, not an alert",
          },
          body: {
            ar: "راقب زمن الحدث إلى التنبيه كما تراقب التنبيهات نفسها.",
            en: "Monitor event-to-alert time as closely as the alerts themselves.",
          },
        },
      },

      {
        title: {
          ar: "سجل خام حرفي إلى حدث مطبّع واستعلامان: Splunk وSentinel",
          en: "Literal raw log to normalized event and two queries: Splunk and Sentinel",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل: خمس محاولات دخول فاشلة ثم نجاح على حساب اختبار في مختبر SOC. السجل الخام من ويندوز حدث 4625 للفشل و4624 للنجاح، وSysmon حدث 1 لإنشاء عملية. التطبيع يحول كل مصدر إلى حقول واحدة: وقت UTC، مستخدم، عنوان مصدر، جهاز، نتيجة — فتكتب قاعدة واحدة تعمل مهما تبدل المنتج. اقرأ الحدث المطبّع سطرًا سطرًا وتحقق أن لا سر فيه: لا كلمة مرور ولا رمز، فقط وقائع دخول.",
            "الاستعلام نفسه بلغتين: في Splunk بلغة SPL تجمع الفشل حسب المستخدم والمصدر خلال نافذة، وفي Microsoft Sentinel بلغة KQL على جدول SigninLogs تفعل الشيء نفسه. الأداة تتبدل والمنطق يبقى: عدّ، نافذة زمنية، عتبة، ثم ربط بنجاح لاحق. اكتب شرح القاعدة بجملة بشرية قبل أي كود، واختبرها على سجلات مختبرك الاصطناعية صامتة قبل إعلانها تنبيهًا.",
          ],
          en: [
            "Easy scenario: five failed sign-ins then a success on a test account in a SOC lab. The raw Windows log is event 4625 for failure and 4624 for success, and Sysmon event 1 for process creation. Normalization converts every source into one field set: UTC time, user, source address, device, outcome — so you write one rule that works whatever product changes. Read the normalized event line by line and verify it holds no secret: no password, no token, only sign-in facts.",
            "The same query in two languages: in Splunk SPL you count failures by user and source over a window, and in Microsoft Sentinel KQL over the SigninLogs table you do the same. The tool changes and the logic stays: count, time window, threshold, then join to a later success. Write the rule's explanation in one human sentence before any code, and test it silently on your synthetic lab logs before declaring it an alert.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Raw (lab): EventID=4625 Account=test-sara Source=10.0.0.5\n#            EventID=4624 Account=test-sara Source=10.0.0.5\n# Normalized: {\"time\":\"2026-12-28T01:03:00Z\",\"user\":\"test-sara\",\n#   \"src\":\"10.0.0.5\",\"host\":\"ws-lab-1\",\"outcome\":\"failure\"}\n# Splunk SPL:\n#   index=identity EventID=4625 | bin _time span=10m\n#   | stats count by _time user src | where count>=5\n# Sentinel KQL:\n#   SigninLogs | where ResultType != 0\n#   | summarize fails=count() by bin(TimeGenerated,10m), UserPrincipalName, IPAddress\n#   | where fails >= 5",
          explanation: {
            ar: "خام ثم مطبّع ثم استعلامان بمنطق واحد؛ العتبة والنافذة قراران يضبطان بقياس لا بذوق.",
            en: "Raw, then normalized, then two queries with one logic; threshold and window are decisions tuned by measurement, not taste.",
          },
          expectedOutput: "EventID=4625",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدخال كل شيء بلا ترشيح",
          en: "Mistake: ingesting everything unfiltered",
        },
        body: {
          ar: "الميزانية تحترق في ضجيج، والبحث يبطأ، والإشارة تدفن.",
          en: "Budget burns on noise, search slows, and signal is buried.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد على صيغ خام لكل منتج",
          en: "Mistake: rules on raw per-vendor formats",
        },
        body: {
          ar: "تبديل منتج واحد يكسر مكتبة الكشف كلها دفعة واحدة.",
          en: "One vendor switch breaks the whole detection library at once.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: SIEM بلا صلاحيات وصول مضبوطة",
          en: "Mistake: SIEM without controlled access",
        },
        body: {
          ar: "مخزن السجلات خريطة كاملة للمنظمة؛ وصوله بأقل امتياز وتدقيق كامل.",
          en: "The log store is a full map of the organization; least-privilege access with full audit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم تطبيع لمصدرين",
          en: "Exercise: design normalization for two sources",
        },
        prompt: {
          ar: "حدثا دخول فاشل من منتجين بحقول مختلفة الأسماء. صمم جدول ترجمة إلى مخطط موحد من خمسة حقول، واكتب قاعدة ربط واحدة تعمل على المخطط الموحد.",
          en: "Two failed-login events from vendors with different field names. Design a translation table to a five-field unified schema and write one correlation rule on the unified schema.",
        },
        requirements: {
          ar: [
            "خمسة حقول موحدة بترجمة لكل منتج.",
            "قاعدة ربط بعتبة ونافذة زمنية وشرح.",
          ],
          en: [
            "Five unified fields with per-vendor translation.",
            "Correlation rule with threshold, window, and explanation.",
          ],
        },
        hint: {
          ar: "الحقول: وقت، مستخدم، مصدر، نتيجة، جهاز.",
          en: "Fields: time, user, source, outcome, device.",
        },
        solution: {
          language: "bash",
          code: "cat > schema.txt <<'EOF'\ntime_utc | user | src_ip | outcome | device\nA: ts, user_name, src_ip, result, host\nB: eventTime, actor, sourceAddress, status, workstation\nRule: count(outcome=fail) by user,src_ip >= 5 in 10m then success\nEOF\ncat schema.txt",
          explanation: {
            ar: "المخطط الموحد يجعل القاعدة واحدة رغم تعدد المنتجين.",
            en: "The unified schema makes one rule despite many vendors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقدير كلفة احتفاظ",
          en: "Exercise: estimate retention cost",
        },
        prompt: {
          ar: "إدخال 20 غيغابايت يوميًا، احتفاظ ساخن 30 يومًا ثم أرشيف 11 شهرًا بعشر الكلفة. احسب حجم الساخن والأرشيف التقريبي واقترح ترشيحًا يخفض الإدخال 30% دون فقد إشارة.",
          en: "Ingestion 20 GB/day, hot retention 30 days, then 11-month archive at a tenth of cost. Compute approximate hot and archive volumes and propose filtering cutting ingestion 30% without losing signal.",
        },
        requirements: {
          ar: ["حساب حجم صريح للطبقتين.", "ترشيح مبرر بنوع ضجيج معروف."],
          en: [
            "Explicit volume math for both tiers.",
            "Filtering justified by known noise type.",
          ],
        },
        hint: {
          ar: "الساخن = اليومي × 30، والأرشيف = اليومي × 335 تقريبًا.",
          en: "Hot = daily × 30; archive ≈ daily × 335.",
        },
        solution: {
          language: "python",
          code: 'daily = 20  # GB\nhot = daily * 30\narchive = daily * 335\nprint(f"hot={hot} GB archive={archive} GB")\nprint(f"after 30% filter: daily={daily*0.7:.0f} GB hot={hot*0.7:.0f} GB")',
          explanation: {
            ar: "الترشيح عند المصدر يوفر في كل الطبقات دفعة واحدة.",
            en: "Filtering at source saves across all tiers at once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SIEM: جمع وتطبيع وتخزين مفهرس وربط وبحث.",
      "التطبيع إلى مخطط موحد يحمي القواعد من تبديل المنتجين.",
      "الربط يجمع إشارات ضعيفة في قصة قوية واحدة.",
      "اقتصاديات المنصة: إدخال واحتفاظ وبحث بطبقات.",
      "أعطال الأنابيب أشهر أسباب فشل الكشف الحقيقي.",
    ],
    takeawaysEn: [
      "SIEM: collection, normalization, indexed storage, correlation, search.",
      "Normalization to a common schema protects rules from vendor change.",
      "Correlation joins weak signals into one strong story.",
      "Platform economics: ingestion, retention tiers, and search.",
      "Pipeline faults are the commonest real detection failures.",
    ],
    glossary: [
      {
        term: "منصة إدارة معلومات وأحداث الأمن (SIEM)",
        definition: {
          ar: "منصة جمع السجلات وتطبيعها وربطها والبحث فيها.",
          en: "Platform collecting, normalizing, correlating, and searching logs.",
        },
      },
      {
        term: "التطبيع (Normalization)",
        definition: {
          ar: "ترجمة حقول المصادر إلى مخطط موحد.",
          en: "Translating source fields into a unified schema.",
        },
      },
      {
        term: "الربط (Correlation)",
        definition: {
          ar: "جمع أحداث عبر الزمن والمصادر في نمط واحد.",
          en: "Joining events across time and sources into one pattern.",
        },
      },
      {
        term: "الإثراء (Enrichment)",
        definition: {
          ar: "إضافة سياق أصل ومستخدم للحدث وقت الإدخال.",
          en: "Adding asset and user context at ingestion.",
        },
      },
      {
        term: "المجمّع (Collector)",
        definition: {
          ar: "مكون يستقبل السجلات ويرسلها بأمان للمنصة.",
          en: "Component receiving logs and forwarding them securely.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مراحل خط SIEM بأحجام اصطناعية (أحداث/ثانية)\nstages = [("collect", 5200), ("parse", 5150), ("normalize", 5140),\n          ("correlate", 5140), ("alerts out", 3)]\nfor name, rate in stages:\n    print(f"{name:12s} {rate} ev/s")',
    quiz: [
      {
        questionAr: "ما وظيفة التطبيع (Normalization) الأساسية؟",
        questionEn: "What is normalization's core function?",
        optionsAr: [
          "ضغط السجلات لتوفير المساحة فقط",
          "حذف السجلات القديمة",
          "تشفير السجلات أثناء النقل",
          "ترجمة حقول المصادر المختلفة إلى مخطط موحد تعمل عليه القواعد",
        ],
        optionsEn: [
          "Only compressing logs to save space",
          "Deleting old logs",
          "Encrypting logs in transit",
          "Translating differing source fields into a unified schema rules run on",
        ],
        answer: 3,
        explanationAr: "المخطط الموحد يجعل القاعدة واحدة رغم تعدد المنتجين.",
        explanationEn: "A unified schema makes one rule despite many vendors.",
      },
      {
        questionAr: "قاعدة ربط تنبه عند خمسة فشل ثم نجاح للحساب نفسه. قيمتها؟",
        questionEn:
          "A correlation rule alerts on five failures then success for one account. Its value?",
        optionsAr: [
          "تجمع إشارات ضعيفة متفرقة في قصة خطرة واحدة",
          "تقلل حجم التخزين",
          "تلغي الحاجة لسجلات الهوية",
          "تمنع الدخول تلقائيًا دائمًا",
        ],
        optionsEn: [
          "It joins scattered weak signals into one dangerous story",
          "It reduces storage volume",
          "It removes the need for identity logs",
          "It always blocks login automatically",
        ],
        answer: 0,
        explanationAr: "الربط عبر الزمن والمصادر يصنع المعنى.",
        explanationEn: "Correlation across time and sources creates meaning.",
      },
      {
        questionAr: "تنبيهات SIEM تصل متأخرة ساعة عن الأحداث. أول فحص؟",
        questionEn: "SIEM alerts arrive an hour after events. First check?",
        optionsAr: [
          "لون لوحة المعلومات",
          "زمن خط الأنابيب من الحدث إلى القابلية للبحث والربط",
          "عدد المحللين في المناوبة",
          "اسم قاعدة الربط",
        ],
        optionsEn: [
          "Dashboard color",
          "Pipeline time from event to searchable and correlated",
          "Number of analysts on shift",
          "Correlation rule name",
        ],
        answer: 1,
        explanationAr: "التأخر عطل أنابيب يقاس ويصلح كمقياس صحة.",
        explanationEn:
          "Latency is a pipeline fault measured and fixed as a health metric.",
      },
      {
        questionAr: "أي قرار يخفض كلفة SIEM دون عمى تحقيقي؟",
        questionEn:
          "Which decision cuts SIEM cost without investigative blindness?",
        optionsAr: [
          "حذف سجلات الهوية كلها",
          "احتفاظ ساخن ليوم واحد فقط",
          "ترشيح ضجيج معروف عند المصدر وطبقات احتفاظ",
          "إيقاف البحث التحقيقي",
        ],
        optionsEn: [
          "Delete all identity logs",
          "One day of hot retention only",
          "Filter known noise at source and tier retention",
          "Disable investigative search",
        ],
        answer: 2,
        explanationAr: "الترشيح والطبقات يوازنان الكلفة والرؤية.",
        explanationEn: "Filtering and tiers balance cost and visibility.",
      },
    ],
  },
];
