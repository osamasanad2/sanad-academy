import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 3 part 1: hunting, detection as code, triage. */
export const blueTeamDetectionUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "threat-hunting-hypotheses",
    titleAr: "صيد التهديدات (Threat Hunting): فرضيات تبحث عن الصامت",
    titleEn: "Threat Hunting: Hypotheses Searching for the Silent",
    summaryAr:
      "القواعد تصيد ما تعرفه، والصيد يبحث عما لا تعرفه بعد. تتعلم صياغة فرضية صيد قابلة للدحض، واختيار بياناتها، وتنفيذها بأسئلة على SIEM وEDR وVelociraptor، وتحويل نتيجة الصيد إلى قاعدة أو درس موثق.",
    summaryEn:
      "Rules catch what you know; hunting searches for what you do not yet know. Learn forming a falsifiable hunting hypothesis, choosing its data, executing with questions on SIEM, EDR, and Velociraptor, and turning hunt results into a rule or documented lesson.",
    duration: "85 دقيقة",
    source: "https://attack.mitre.org/resources/",
    prerequisitesAr: [
      "حزمة كشف الوحدة الثانية ومصادر بياناتها وخريطة التغطية.",
      "قواعد Sigma ولغات الاستعلام وصيد الأسطول.",
    ],
    prerequisitesEn: [
      "Unit 2 detection pack, its data sources, and coverage map.",
      "Sigma rules, query languages, and fleet hunting.",
    ],
    objectivesAr: [
      "تمييز صيد التهديدات عن فرز التنبيهات والبحث العشوائي.",
      "صياغة فرضية صيد قابلة للدحض بمصدر ومعيار نتيجة.",
      "تنفيذ صيد بأسئلة متتابعة تضيّق من فرضية إلى دليل.",
      "تحويل نتيجة صيد إلى قاعدة كشف أو فجوة بيانات موثقة.",
    ],
    objectivesEn: [
      "Distinguish threat hunting from alert triage and random searching.",
      "Form a falsifiable hunting hypothesis with source and result criterion.",
      "Execute a hunt with sequential questions narrowing hypothesis to evidence.",
      "Turn a hunt result into a detection rule or documented data gap.",
    ],
    explanationAr: [
      "صيد التهديدات (Threat Hunting) بحث استباقي بقيادة إنسان عن مهاجم صامت لم تطلق عليه قاعدة تنبيهًا، لأن تقنيته جديدة أو قاعدتك عمياء عنها أو ضجيجها أخفاها. يختلف عن فرز التنبيهات الذي يبدأ بتنبيه جاهز، وعن البحث العشوائي الذي يبدأ بلا سؤال. الصيد المهني يبدأ بفرضية (Hypothesis) قابلة للدحض: عبارة إن صحت وجدنا دليلًا محددًا، وإن لم نجد تعلمنا شيئًا محددًا أيضًا. مثال: «مهاجم يستخدم أدوات إدارة شرعية عن بُعد غير معتمدة للثبات» وبياناتها عمليات واتصالات، ودليلها أداة غريبة على أجهزة كثيرة بحساب واحد.",
      "مصادر فرضيات جيدة: فجوات خريطة تغطيتك، وتقارير تهديدات قطاعك، وحادث عند جار مشابه، وتقنية ATT&CK شائعة لا قاعدة لها عندك. ترتيب الصيد بأثر محتمل وتوفر بيانات: فرضية بلا مصدر بيانات ليست صيدًا بل أمنية تتحول لمهمة جمع بيانات أولًا. ووقت الصيد محمي بجدول؛ فريق يفرز تنبيهات فقط لا يصيد أبدًا لأن الضجيج يأكل اليوم كله.",
      "نتيجة الصيد ثلاثية دائمًا: وجدنا شرًا فيتحول لحادث واستجابة، أو وجدنا سلوكًا مريبًا بريئًا فيتحول لقاعدة مضبوطة السياق أو استثناء موثق، أو لم نجد شيئًا فيُوثق نطاق البحث وبياناته وحدوده ليعاد بفرضية أذكى لاحقًا. صيد بلا توثيق ترفيه فكري؛ صيد موثق يبني تغطية حتى بنتيجة صفرية، لأن صفرًا موثق النطاق معلومة.",
    ],
    explanationEn: [
      "Threat hunting is human-led proactive searching for a silent attacker no rule alerted on, because their technique is new, your rule is blind to it, or noise hid it. It differs from alert triage, which starts with a ready alert, and from random searching, which starts with no question. Professional hunting starts with a falsifiable hypothesis: a statement where, if true, we find specific evidence, and if not, we also learn something specific. Example: 'an attacker uses unapproved legitimate remote-admin tools for persistence', its data processes and connections, its evidence a strange tool on many devices under one account.",
      "Good hypothesis sources: your coverage-map gaps, your sector's threat reports, an incident at a similar neighbour, a common ATT&CK technique with no rule in your environment. Order hunts by potential impact and data availability: a hypothesis without a data source is not a hunt but a wish that becomes a data-collection task first. Hunting time is schedule-protected; a team only triaging alerts never hunts because noise eats the whole day.",
      "Hunt results are always threefold: we found evil, becoming incident and response; we found suspicious-but-benign behaviour, becoming a context-tuned rule or documented exception; or we found nothing, documenting search scope, data, and limits to retry later with a smarter hypothesis. Undocumented hunting is intellectual entertainment; documented hunting builds coverage even with a zero result, because a scoped zero is information.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فرضية صيد إلى أسئلة متتابعة",
          en: "From zero: hunting hypothesis to sequential questions",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: عمليات أجهزة تجريبية. فرضيتنا: أداة إدارة عن بُعد غير معتمدة منتشرة. (1) نسأل: أي أدوات إدارة ظهرت؟ (2) على كم جهاز؟ (3) بحساب من؟ كل سؤال يضيّق. غيّر انتشار أداة وشغّل مجددًا. الصيد الحقيقي الأسئلة نفسها على SIEM وVelociraptor ببيانات أسطولك.",
            "معيار دحض مكتوب قبل البحث: إن ظهرت الأداة على جهازين إداريين فقط بحساب دعم معروف فالفرضية مدحوضة في نطاقها، وإن ظهرت على محطات كثيرة بحساب عادي فهي مدعومة وتستحق تصعيدًا. كتابة المعيار قبل النتيجة تمنع تبريرًا لاحقًا لأي نتيجة.",
          ],
          en: [
            "A small working example: sample device processes. Our hypothesis: an unapproved remote-admin tool is spreading. (1) Ask: which admin tools appeared? (2) On how many devices? (3) Under whose account? Each question narrows. Change a tool's spread and rerun. Real hunting asks the same questions on SIEM and Velociraptor over your fleet data.",
            "A falsification criterion written before searching: if the tool appears on only two admin devices under a known support account, the hypothesis is refuted in scope; if on many workstations under an ordinary account, it is supported and deserves escalation. Writing the criterion before the result prevents post-hoc rationalization of any outcome.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# صيد فرضية: أداة إدارة عن بُعد غير معتمدة منتشرة؟\nfrom collections import Counter, defaultdict\nobservations = [\n    ("WS-114", "anydesk.exe", "sara"), ("WS-120", "anydesk.exe", "sara"),\n    ("WS-131", "anydesk.exe", "sara"), ("SRV-IT", "teamviewer.exe", "it-support"),\n    ("WS-140", "chrome.exe", "omar"),\n]\ntool_devices = defaultdict(set)\ntool_users = defaultdict(set)\nfor device, tool, user in observations:\n    if tool in ("anydesk.exe", "teamviewer.exe"):\n        tool_devices[tool].add(device)\n        tool_users[tool].add(user)\nfor tool, devices in tool_devices.items():\n    print(tool, "devices:", len(devices), "users:", sorted(tool_users[tool]))\n    if len(devices) >= 3:\n        print(f"HYPOTHESIS SUPPORTED: {tool} spread, escalate to Tier 2")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ملاحظات أجهزة وأدوات وحسابات. (2) تجميع أجهزة وحسابات كل أداة إدارة. (3) أداة على ثلاث محطات بحساب عادي تدعم الفرضية وتصعّد، بينما أداة دعم على خادم تقنية معلومات بحساب دعم نمط بريء متوقع.",
            en: "Line by line: (1) device, tool, and account observations. (2) group devices and users per admin tool. (3) a tool on three workstations under an ordinary account supports the hypothesis and escalates, while a support tool on an IT server under a support account is an expected benign pattern.",
          },
          expectedOutput:
            "anydesk.exe devices: 3 users: ['sara']\nHYPOTHESIS SUPPORTED: anydesk.exe spread, escalate to Tier 2\nteamviewer.exe devices: 1 users: ['it-support']",
        },
      },
      {
        title: {
          ar: "توثيق الصيد وتحويله إلى تغطية",
          en: "Documenting the hunt and converting it to coverage",
        },
        paragraphs: {
          ar: [
            "تقرير صيد صفحة: فرضية ومعيار دحض ومصادر ونطاق زمني وأسئلة منفذة ونتائج بأرقام وقرار تالٍ. قرارات تالية مشروعة: قاعدة جديدة، أو ضبط قاعدة، أو جمع مصدر بيانات، أو إعادة صيد بفرضية معدلة، أو إغلاق موثق. صيد ينتهي بـ«لم نجد شيئًا» بلا نطاق وبيانات لا يبني شيئًا.",
            "شارك تقارير الصيد مع فريق القواعد والمحللين؛ فرضية صياد اليوم قاعدة الغد ودرس فرز الأسبوع القادم. المعرفة المحبوسة في رأس واحد تموت بإجازته.",
          ],
          en: [
            "A one-page hunt report: hypothesis, falsification criterion, sources, time scope, executed questions, numeric results, next decision. Legitimate next decisions: new rule, rule tuning, collect a data source, re-hunt with revised hypothesis, or documented closure. A hunt ending 'found nothing' without scope and data builds nothing.",
            "Share hunt reports with the rules team and analysts; today's hunter hypothesis is tomorrow's rule and next week's triage lesson. Knowledge locked in one head dies with their vacation.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي فرضية تصيد أولًا؟",
            en: "Decision: which hypothesis do you hunt first?",
          },
          headers: {
            ar: ["الحالة", "الأولوية", "لماذا"],
            en: ["Case", "Priority", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقنية شائعة بقطاعك وبياناتها عندك ولا قاعدة لها",
                "الأولى",
                "أثر محتمل وبيانات جاهزة وفجوة معروفة",
              ],
              cellsEn: [
                "Common technique in your sector, data present, no rule",
                "First",
                "Potential impact, ready data, known gap",
              ],
            },
            {
              cellsAr: [
                "فرضية مثيرة لكن مصدر بياناتها غير مجمّع",
                "مهمة جمع بيانات أولًا",
                "لا صيد بلا عيون على السلوك المستهدف",
              ],
              cellsEn: [
                "Exciting hypothesis but its data source uncollected",
                "Data-collection task first",
                "No hunting without eyes on the target behaviour",
              ],
            },
            {
              cellsAr: [
                "فرضية صيدت قبل شهر بنطاق موثق ونتيجة صفرية",
                "أخّرها أو عدّل زاويتها",
                "تكرار أعمى يهدر وقت صيد محمي نادر",
              ],
              cellsEn: [
                "Hypothesis hunted last month, scoped, zero result",
                "Defer or change angle",
                "Blind repetition wastes rare protected hunt time",
              ],
            },
            {
              cellsAr: [
                "إشارة ضعيفة من حادث جار مشابه لبيئتك",
                "عالية إن توفرت بياناتها",
                "تهديد حي قريب الشبه ببيئتك وسطحك",
              ],
              cellsEn: [
                "Weak signal from a similar neighbour's incident",
                "High if its data exists",
                "Live threat resembling your environment and surface",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وقت محمي وقياس قيمة الصيد",
          en: "Protected time and measuring hunt value",
        },
        paragraphs: {
          ar: [
            "احمِ ساعات صيد أسبوعية في جدول الفريق كما تحمي مناوبات الفرز؛ صيد ينتظر فراغًا لا يحدث. قس قيمة الصيد بمخرجاته: قواعد وُلدت، وفجوات بيانات سُدت، وحوادث اكتُشفت مبكرًا، وفرضيات دُحضت بنطاق موثق. عدد ساعات الصيد وحده مقياس نشاط لا قيمة.",
            "ابدأ صغيرًا: فرضية واحدة أسبوعيًا بنطاق ضيق وتقرير صفحة. عادة منتظمة صغيرة تبني تغطية أسرع من حملة سنوية ضخمة تنسى.",
          ],
          en: [
            "Protect weekly hunting hours in the team schedule as you protect triage shifts; hunting waiting for free time never happens. Measure hunt value by outputs: rules born, data gaps filled, incidents found early, hypotheses refuted with documented scope. Hunt hours alone measure activity, not value.",
            "Start small: one hypothesis weekly, narrow scope, one-page report. A small regular habit builds coverage faster than a huge annual campaign that is forgotten.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "صفر موثق النطاق معلومة",
            en: "A scoped zero is information",
          },
          body: {
            ar: "«بحثنا في بيانات كذا عن كذا بنطاق كذا ولم نجد» نتيجة تبني ثقة وخريطة؛ «لم نجد شيئًا» وحدها لا تبني شيئًا.",
            en: "'We searched data X for Y in scope Z and found nothing' builds confidence and map; 'found nothing' alone builds nothing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بحث عشوائي بلا فرضية",
          en: "Random searching without hypothesis",
        },
        body: {
          ar: "تصفح تنبيهات وسجلات بلا سؤال يهدر وقتًا نادرًا ويصيد صدفًا لا تغطية؛ فرضية ومعيار دحض أولًا.",
          en: "Browsing alerts and logs without a question wastes rare time and catches coincidences, not coverage; hypothesis and falsification criterion first.",
        },
      },
      {
        kind: "note",
        title: { ar: "صيد بلا توثيق", en: "Hunting without documentation" },
        body: {
          ar: "نتيجة في رأس صياد لا تتحول لقاعدة ولا درس فريق؛ تقرير صفحة شرط إغلاق صيد.",
          en: "A result in a hunter's head becomes neither rule nor team lesson; a one-page report gates hunt closure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب فرضية قابلة للدحض",
          en: "Write a falsifiable hypothesis",
        },
        prompt: {
          ar: "اكتب فرضية عن حسابات خدمة تدخل تفاعليًا: سلوك ومصدر ومعيار دحض وقرار تالٍ لكل نتيجة.",
          en: "Write a hypothesis about service accounts logging on interactively: behaviour, source, falsification criterion, next decision per outcome.",
        },
        solution: {
          language: "text",
          code: "الفرضية: حساب خدمة مسروق يُستخدم لدخول تفاعلي كإنسان.\nالمصدر: أحداث دخول 4624 بنوع دخول تفاعلي وحسابات خدمة معروفة القائمة.\nالدحض: لا دخول تفاعلي لحساب خدمة خلال 30 يومًا في بيانات مكتملة.\nإن وُجد: حادث وتحقيق. إن لم يوجد: قاعدة تنبيه مستقبلية وتوثيق نطاق.\nHypothesis, source, falsification, decisions per outcome.",
          explanation: {
            ar: "فرضية مكتملة تسمي سلوكًا ومصدرًا ومعيار دحض وقرارين قبل البحث، فلا نتيجة ضائعة.",
            en: "A complete hypothesis names behaviour, source, falsification criterion, and both decisions before searching, so no outcome is wasted.",
          },
        },
      },
      {
        title: { ar: "رتّب فرضيات صيد", en: "Rank hunting hypotheses" },
        prompt: {
          ar: "ثلاث فرضيات: (أ) تقنية شائعة وبيانات جاهزة، (ب) مثيرة بلا مصدر، (ج) صيدت أمس صفرية موثقة. رتّب وعلل بجملة لكل.",
          en: "Three hypotheses: (a) common technique, data ready; (b) exciting, no source; (c) hunted yesterday, documented zero. Rank with one sentence each.",
        },
        solution: {
          language: "text",
          code: "الأولى (أ): أثر وبيانات وفجوة معروفة.\nالثانية (ب) كمهمة جمع مصدر لا صيد فوري.\nالأخيرة (ج): تكرار أعمى بلا زاوية جديدة يهدر وقتًا محميًا.\n(a) first, (b) as data task, (c) last.",
          explanation: {
            ar: "الترتيب بأثر وتوفر بيانات وحداثة نطاق، لا بإثارة الفرضية وحدها.",
            en: "Ranking by impact, data availability, and scope freshness, not hypothesis excitement alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصيد بحث استباقي بفرضية عن صامت لم تنبّه عليه قاعدة.",
      "فرضية قابلة للدحض بمصدر ومعيار مكتوب قبل البحث.",
      "نتائج ثلاثية: حادث، أو قاعدة مضبوطة، أو صفر موثق النطاق.",
      "وقت صيد محمي وتقرير صفحة يحولان الصيد إلى تغطية.",
    ],
    takeawaysEn: [
      "Hunting is hypothesis-led proactive search for the silent no rule alerted on.",
      "A falsifiable hypothesis with source and criterion written before searching.",
      "Threefold results: incident, tuned rule, or scoped documented zero.",
      "Protected hunt time and a one-page report turn hunting into coverage.",
    ],
    glossary: [
      {
        term: "Threat Hunting",
        termAr: "صيد التهديدات",
        definition: {
          ar: "بحث استباقي بفرضية عن مهاجم صامت لم تطلق عليه قاعدة تنبيهًا.",
          en: "Hypothesis-led proactive search for a silent attacker no rule alerted on.",
        },
      },
      {
        term: "Falsifiable",
        termAr: "قابل للدحض",
        definition: {
          ar: "فرضية لها دليل محدد إن غاب في نطاق موثق عُدت مدحوضة.",
          en: "A hypothesis with specific evidence whose scoped absence refutes it.",
        },
      },
      {
        term: "Hunt Report",
        termAr: "تقرير الصيد",
        definition: {
          ar: "صفحة توثق فرضية ومصادر ونطاقًا ونتائج وقرارًا تاليًا.",
          en: "One page documenting hypothesis, sources, scope, results, next decision.",
        },
      },
      {
        term: "Data Gap",
        termAr: "فجوة البيانات",
        definition: {
          ar: "سلوك مستهدف لا مصدر مجمّع يراه فتتعذر قاعدته وصيده.",
          en: "Target behaviour no collected source sees, blocking its rule and hunt.",
        },
      },
      {
        term: "Protected Time",
        termAr: "الوقت المحمي",
        definition: {
          ar: "ساعات صيد مجدولة محمية من ابتلاع فرز التنبيهات اليومي.",
          en: "Scheduled hunting hours protected from daily triage swallowing them.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: تقرير صيد مبسط آلي من نتائج تجريبية\n# python3 hunt_report.py\nhunt = {"hypothesis": "unapproved remote-admin tool spreading",\n        "scope_days": 30, "devices_searched": 420,\n        "hits": 3, "criterion": ">=3 workstations, ordinary account"}\nprint("hypothesis:", hunt["hypothesis"])\nprint(f"scope: {hunt[\'scope_days\']}d devices={hunt[\'devices_searched\']} hits={hunt[\'hits\']}")\nprint("decision:", "escalate + draft rule" if hunt["hits"] >= 3 else "documented zero")',
    quiz: [
      {
        questionAr: "ما يميز صيد التهديدات عن فرز التنبيهات؟",
        questionEn: "What distinguishes hunting from alert triage?",
        optionsAr: [
          "الصيد يبدأ بفرضية عن صامت والفرز بتنبيه جاهز",
          "الصيد أسرع دائمًا والفرز أبطأ في كل الحالات عند الاعتماد على الانطباع الأول وحده دائمًا",
          "لا فرق، اسمان لعمل يومي واحد متماثل",
          "الصيد للمديرين فقط والفرز للمحللين فقط",
        ],
        optionsEn: [
          "Hunting starts with a silent-threat hypothesis; triage with a ready alert",
          "Hunting is always faster and triage slower in all cases when relying on first impression alone, always",
          "No difference; two names for one identical daily job",
          "Hunting is only for managers, triage only for analysts",
        ],
        answer: 0,
        explanationAr: "الصيد استباقي بفرضية، والفرز رد فعل على تنبيه موجود.",
        explanationEn:
          "Hunting is hypothesis-proactive; triage reacts to an existing alert.",
      },
      {
        questionAr: "فرضية صيد جيدة تكون؟",
        questionEn: "A good hunting hypothesis is?",
        optionsAr: [
          "مثيرة وغامضة بلا مصدر بيانات محدد",
          "قابلة للدحض بمصدر ومعيار مكتوب قبل البحث",
          "مؤكدة النتيجة سلفًا قبل أي بحث فعلي في أغلب أيام العمل العادية دون مراجعة",
          "سرية لا تُكتب ولا تُشارك مع الفريق",
        ],
        optionsEn: [
          "Exciting and vague with no specific data source",
          "Falsifiable, with source and criterion written before searching",
          "Result confirmed in advance before any actual search on most ordinary working days without review",
          "Secret, never written or shared with the team",
        ],
        answer: 1,
        explanationAr: "قابلية الدحض والمصدر والمعيار المسبق شروط فرضية مهنية.",
        explanationEn:
          "Falsifiability, source, and prior criterion gate a professional hypothesis.",
      },
      {
        questionAr: "صيد انتهى بلا نتائج. قيمته؟",
        questionEn: "A hunt ended with no results. Its value?",
        optionsAr: [
          "صفر دائمًا ويُنسى فورًا بلا أي توثيق",
          "فشل صياد يستوجب إيقاف الصيد نهائيًا",
          "معلومة إن وثق نطاقه وبياناته ومعياره",
          "دليل مطلق أن البيئة آمنة للأبد تمامًا بحسب ما تقوله الواجهة في لحظتها الأولى",
        ],
        optionsEn: [
          "Always zero, forgotten immediately with no documentation",
          "Hunter failure requiring hunting to stop forever",
          "Information if its scope, data, and criterion are documented",
          "Absolute proof the environment is safe forever completely according to what the interface says at first glance",
        ],
        answer: 2,
        explanationAr: "صفر موثق النطاق معلومة تغطية، لا برهان سلامة مطلق.",
        explanationEn:
          "A scoped documented zero is coverage information, not absolute safety proof.",
      },
      {
        questionAr: "فرضية بلا مصدر بيانات مجمّع تتحول أولًا إلى؟",
        questionEn: "A hypothesis with no collected data source first becomes?",
        optionsAr: [
          "قاعدة كشف منشورة فورًا بلا اختبار",
          "تنبيه عالٍ يصعّد لقيادة الشركة مباشرة",
          "تقرير حادث مؤكد باختراق كامل شامل",
          "مهمة جمع مصدر بيانات قبل أي صيد",
        ],
        optionsEn: [
          "A detection rule deployed immediately without testing",
          "A high alert escalated directly to company leadership",
          "A confirmed full-compromise incident report",
          "A data-source collection task before any hunting",
        ],
        answer: 3,
        explanationAr: "لا صيد بلا عيون؛ جمع المصدر خطوة أولى موثقة.",
        explanationEn:
          "No hunting without eyes; collecting the source is the documented first step.",
      },
    ],
  },
  {
    slug: "detection-as-code-git-ci-atomic",
    titleAr:
      "الكشف كشيفرة (Detection as Code): Git وCI واختبار Atomic Red Team في المختبر",
    titleEn:
      "Detection as Code: Git, CI, and Atomic Red Team Testing in the Lab",
    summaryAr:
      "قواعدك شيفرة تستحق هندسة برمجيات: إصدارات Git ومراجعة زميل وخط أنابيب CI يتحقق ويختبر آليًا، ومحاكاة آمنة بـAtomic Red Team في مختبر معزول فقط تثبت أن القاعدة تصيد فعلًا لا نظريًا.",
    summaryEn:
      "Your rules are code deserving software engineering: Git versioning, peer review, and a CI pipeline validating and testing automatically, plus safe Atomic Red Team simulation in an isolated lab only, proving the rule truly catches, not theoretically.",
    duration: "90 دقيقة",
    source: "https://github.com/redcanaryco/atomic-red-team",
    prerequisitesAr: [
      "حزمة كشف الوحدة الثانية بقواعدها واختباراتها اليدوية.",
      "أساسيات Git: مستودع والتزام وفرع وطلب دمج.",
    ],
    prerequisitesEn: [
      "Unit 2 detection pack with its rules and manual tests.",
      "Git basics: repository, commit, branch, pull request.",
    ],
    objectivesAr: [
      "شرح الكشف كشيفرة: إصدارات ومراجعة واختبار آلي ونشر مضبوط.",
      "تصميم خط أنابيب CI لقواعد Sigma: تحقق صيغة واختبارات وحدات.",
      "استخدام Atomic Red Team بأمان صارم في مختبر معزول مصرح.",
      "قياس تغطية مختبَرة فعليًا لا مدعاة برقم تقنية.",
    ],
    objectivesEn: [
      "Explain detection as code: versioning, review, automated testing, controlled deployment.",
      "Design a CI pipeline for Sigma rules: syntax validation and unit tests.",
      "Use Atomic Red Team with strict safety in an authorized isolated lab.",
      "Measure truly tested coverage, not coverage claimed by technique number.",
    ],
    explanationAr: [
      "الكشف كشيفرة (Detection as Code) معاملة قواعد الكشف كمنتج برمجي: ملفات نصية في مستودع Git بتاريخ تغييرات كامل، وتعديلات بفروع وطلبات دمج (Pull Requests) يراجعها زميل، وخط أنابيب تكامل مستمر CI واسمها الكامل Continuous Integration يشغّل فحوصًا آلية عند كل تعديل، ونشر مضبوط بإصدار وسجل تغييرات وزر تراجع. بديلها قواعد تُعدّل مباشرة في واجهة SIEM بلا تاريخ ولا مراجعة ولا اختبار، فلا يعرف أحد من غيّر ماذا ومتى ولماذا حين تنكسر.",
      "فحوص CI لقواعد Sigma ثلاث طبقات: تحقق صيغة YAML وحقول إلزامية، واختبارات وحدات (Unit Tests) بأحداث تجريبية إيجابية وسلبية لكل قاعدة يجب أن تنجح قبل الدمج، وفحص أسلوب وتسمية ووسوم ATT&CK. خط أنابيب يفشل بصوت عالٍ عند كسر قاعدة أرخص من عمى صامت يكتشف أثناء حادث. أضف قياس ضجيج تاريخي آليًا إن أمكن منصتك، ولو تقريرًا أسبوعيًا شبه آلي.",
      "أداة Atomic Red Team مكتبة اختبارات ذرية صغيرة لكل تقنية ATT&CK من شركة Red Canary، كل اختبار ينفذ سلوك تقنية واحدة لقياس كشفك. استخدامها هنا دفاعي صارم: مختبر معزول تملكه فقط، لقطة قبل كل اختبار، قراءة الاختبار كاملًا قبل تشغيله، حسابات وبيانات مخترعة، وتنظيف بعده وتوثيق نتيجة: هل نبّهت القاعدة؟ بكم دقيقة؟ وبأي حقول؟ اختبار تقنية على نظام لا تملكه أو بلا تصريح مكتوب ممنوع منعًا باتًا ولو بدا الاختبار صغيرًا بريئًا.",
    ],
    explanationEn: [
      "Detection as code treats detection rules as a software product: text files in a Git repository with full change history, edits via branches and pull requests peer-reviewed, a Continuous Integration (CI) pipeline running automated checks on every change, and controlled deployment with version, changelog, and rollback. Its alternative is rules edited directly in the SIEM interface with no history, review, or test, so nobody knows who changed what, when, or why when they break.",
      "CI checks for Sigma rules have three layers: YAML syntax and required-field validation; unit tests with positive and negative sample events per rule that must pass before merging; and style, naming, and ATT&CK-tag checks. A pipeline failing loudly when a rule breaks is cheaper than silent blindness discovered during an incident. Add automated historical-noise measurement if your platform allows, or a semi-automated weekly report.",
      "Atomic Red Team is a library of small atomic tests per ATT&CK technique from Red Canary; each test executes one technique's behaviour to measure your detection. Its use here is strictly defensive: an isolated lab you own only, snapshot before each test, reading the test fully before running it, invented accounts and data, cleanup afterwards, and documenting the result — did the rule alert, in how many minutes, with what fields? Testing a technique on a system you do not own or without written authorization is absolutely forbidden, however small and benign the test looks.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خط أنابيب تحقق محلي لقواعدك",
          en: "From zero: a local validation pipeline for your rules",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: فحص آلي لثلاث قواعد تجريبية. (1) لكل قاعدة نتحقق من حقول إلزامية ووسم تقنية. (2) نشغّل حدثًا إيجابيًا وسلبيًا بمنطق مبسط. (3) نطبع نجاحًا أو فشلًا لكل قاعدة ونتيجة خط أنابيب. غيّر حقلًا وشغّل مجددًا لترى فشلًا صريحًا. هذا قلب CI قبل أي منصة سحابية.",
            "في GitHub أو GitLab يصبح البرنامج نفسه خطوة CI تعمل عند كل طلب دمج وتمنع دمج قاعدة مكسورة. ابدأ محليًا ببرنامج واحد، ثم انقله كما هو؛ الأداة تتغير والفحوص تبقى.",
          ],
          en: [
            "A small working example: automated checks for three sample rules. (1) Per rule, verify required fields and technique tag. (2) Run positive and negative events through simplified logic. (3) Print pass or fail per rule and a pipeline result. Change a field and rerun to see explicit failure. This is CI's heart before any cloud platform.",
            "On GitHub or GitLab the same program becomes a CI step running on every pull request, blocking merges of broken rules. Start locally with one program, then move it as-is; the tool changes, the checks remain.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خط أنابيب تحقق مبسط: حقول ووسوم واختبارا إيجابي وسلبي\nrules = [\n    {"name": "powershell-encoded", "level": "medium", "tag": "attack.t1059.001",\n     "match": lambda e: " -enc " in e},\n    {"name": "whoami-discovery", "level": "low", "tag": "attack.t1033",\n     "match": lambda e: "whoami" in e},\n    {"name": "broken-rule", "level": "", "tag": "",\n     "match": lambda e: True},\n]\ntests = {"powershell-encoded": ("powershell -enc AAA", "powershell -Command Get-Date"),\n         "whoami-discovery": ("cmd /c whoami", "cmd /c dir"),\n         "broken-rule": ("anything", "anything")}\nall_ok = True\nfor r in rules:\n    fields_ok = bool(r["level"]) and r["tag"].startswith("attack.t")\n    pos, neg = tests[r["name"]]\n    tests_ok = r["match"](pos) and not r["match"](neg)\n    ok = fields_ok and tests_ok\n    all_ok = all_ok and ok\n    print(r["name"], "PASS" if ok else "FAIL",\n          f"(fields={fields_ok} tests={tests_ok})")\nprint("PIPELINE", "GREEN" if all_ok else "RED - merge blocked")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثلاث قواعد إحداها مكسورة عمدًا بلا مستوى ولا وسم. (2) فحص حقول واختبار إيجابي وسلبي لكل قاعدة. (3) قاعدتان تنجحان والمكسورة تفشل فيحمر خط الأنابيب ويُمنع الدمج. فشل صريح مبكر أرخص من عمى صامت متأخر.",
            en: "Line by line: (1) three rules, one deliberately broken with no level or tag. (2) field check plus positive and negative test per rule. (3) two pass, the broken fails, pipeline goes red and merge is blocked. Explicit early failure is cheaper than late silent blindness.",
          },
          expectedOutput:
            "powershell-encoded PASS (fields=True tests=True)\nwhoami-discovery PASS (fields=True tests=True)\nbroken-rule FAIL (fields=False tests=False)\nPIPELINE RED - merge blocked",
        },
      },
      {
        title: {
          ar: "اختبار Atomic بأمان صارم وتوثيق نتيجة",
          en: "Atomic testing with strict safety and documented results",
        },
        paragraphs: {
          ar: [
            "قبل أي اختبار Atomic اقرأ وصفه كاملًا: ماذا ينفذ؟ ما ملفاته وحساباته؟ ما تنظيفه؟ ثم لقطة مختبر معزول، وتنفيذ، وانتظار تنبيه وقياس زمنه، وتنظيف، واسترجاع لقطة عند الحاجة. سجل نتيجة بجدول: تقنية واختبار ووقت تنفيذ ووقت تنبيه وقاعدة نبّهت وحقولها. جدول كهذا يحول خريطة تغطيتك من ادعاء إلى إثبات مؤرخ.",
            "ابدأ بتقنية تعرف قاعدتها جيدًا كتشغيل PowerShell مرمّز بريء أو إنشاء حساب تجريبي، ولا تقفز لاختبارات معقدة أو مدمرة. هدفك قياس كشفك لا استعراض هجوم.",
          ],
          en: [
            "Before any Atomic test read its full description: what it executes, its files and accounts, its cleanup. Then isolated-lab snapshot, execution, wait for alert and measure its time, cleanup, snapshot revert if needed. Record results in a table: technique, test, execution time, alert time, which rule alerted and its fields. Such a table turns your coverage map from claim into dated proof.",
            "Start with a technique whose rule you know well, such as benign encoded PowerShell or test-account creation; do not jump to complex or destructive tests. Your goal is measuring detection, not performing an attack.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي فحص CI قبل الدمج؟",
            en: "Decision: which CI check before merging?",
          },
          headers: {
            ar: ["الفحص", "يمنع أي كارثة؟", "متى يفشل الدمج؟"],
            en: ["Check", "Prevents which disaster?", "When does merge fail?"],
          },
          rows: [
            {
              cellsAr: [
                "تحقق صيغة YAML وحقول إلزامية",
                "قاعدة مكسورة لا تعمل أصلًا في المنصة",
                "حقل ناقص أو مسافة بادئة خاطئة",
              ],
              cellsEn: [
                "YAML syntax and required fields",
                "Broken rule never running on the platform",
                "Missing field or wrong indentation",
              ],
            },
            {
              cellsAr: [
                "اختبارا إيجابي وسلبي لكل قاعدة",
                "قاعدة عمياء أو واسعة تصرخ على البريء",
                "إيجابي لا ينبّه أو سلبي ينبّه",
              ],
              cellsEn: [
                "Positive and negative test per rule",
                "Blind rule or over-broad screaming at benign",
                "Positive silent or negative alerting",
              ],
            },
            {
              cellsAr: [
                "مراجعة زميل لطلب الدمج",
                "منطق خاطئ يمر بثقة كاتب واحد أعمى",
                "مراجع يطلب تغييرًا موثق السبب",
              ],
              cellsEn: [
                "Peer review of pull request",
                "Wrong logic passing on one author's blind confidence",
                "Reviewer requests change with documented reason",
              ],
            },
            {
              cellsAr: [
                "قياس ضجيج تاريخي قبل نشر",
                "إغراق محللين أول يوم إنتاج",
                "ضجيج متوقع فوق عتبة متفق عليها",
              ],
              cellsEn: [
                "Historical noise measurement before deploy",
                "Flooding analysts on production day one",
                "Expected noise above agreed threshold",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نشر مضبوط وتراجع مجرّب",
          en: "Controlled deployment and tested rollback",
        },
        paragraphs: {
          ar: [
            "نشر قواعد بإصدار مرقم من مستودع إلى منصة بخطوات موثقة أو آلية، مع إبقاء إصدار سابق جاهز تراجع فوري إن انفجر ضجيج أو عمى. جرّب التراجع مرة في مختبرك قبل أن تحتاجه فجر حادث؛ زر لم يُجرّب وعد لا قدرة.",
            "سجل تغييرات كل إصدار يربط قواعد أضيفت وضُبطت وتقاعدت بطلبات دمجها واختباراتها؛ بعد سنة تقرأ تاريخ كشفك كقصة قرارات مفهومة.",
          ],
          en: [
            "Deploy rules as a numbered version from repository to platform by documented or automated steps, keeping the previous version ready for instant rollback if noise or blindness explodes. Test rollback once in your lab before needing it at incident dawn; an untested button is a promise, not a capability.",
            "Each version's changelog links added, tuned, and retired rules to their pull requests and tests; a year later you read your detection history as a comprehensible decision story.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "Atomic في مختبرك المعزول فقط",
            en: "Atomic in your isolated lab only",
          },
          body: {
            ar: "اقرأ الاختبار كاملًا، لقطة قبل التنفيذ، حسابات مخترعة، تنظيف بعده. أي نظام لا تملكه أو بلا تصريح مكتوب ممنوع منعًا باتًا.",
            en: "Read the test fully, snapshot before execution, invented accounts, cleanup after. Any system you do not own or without written authorization is absolutely forbidden.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل قواعد مباشرة في واجهة SIEM",
          en: "Editing rules directly in the SIEM interface",
        },
        body: {
          ar: "بلا تاريخ ولا مراجعة ولا اختبار يموت سبب كل تغيير؛ مستودع وطلب دمج وCI شرط صيانة.",
          en: "Without history, review, or test, every change's reason dies; repository, pull request, and CI gate maintenance.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اختبار Atomic بلا قراءة وتنظيف",
          en: "Atomic test without reading and cleanup",
        },
        body: {
          ar: "اختبار لا تفهم آثاره قد يترك حسابات وملفات وثباتًا في مختبرك؛ اقرأ ونظّف واسترجع لقطة.",
          en: "A test whose effects you do not understand may leave accounts, files, and persistence in your lab; read, clean, revert snapshot.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "اكتب فحص CI إضافيًا", en: "Write an extra CI check" },
        prompt: {
          ar: "أضف فحصًا يفشل إن غاب قسم falsepositives من قاعدة، واختبره على قاعدتين تجريبيتين.",
          en: "Add a check failing if a rule lacks a falsepositives section, and test it on two sample rules.",
        },
        solution: {
          language: "python",
          code: '# فحص CI: قسم إيجابيات كاذبة إلزامي في كل قاعدة\nrules = [\n    {"name": "rule-a", "falsepositives": ["admin scripts"]},\n    {"name": "rule-b", "falsepositives": []},\n]\nfor r in rules:\n    ok = len(r["falsepositives"]) > 0\n    print(r["name"], "PASS" if ok else "FAIL missing falsepositives")',
          explanation: {
            ar: "قاعدة بلا إيجابيات كاذبة موثقة تفشل الدمج؛ إجبار الكاتب على التفكير في البريء قبل النشر.",
            en: "A rule without documented false positives fails merging; forcing the author to think about the benign before deployment.",
          },
        },
      },
      {
        title: {
          ar: "وثّق نتيجة اختبار Atomic",
          en: "Document an Atomic test result",
        },
        prompt: {
          ar: "اكتب سجل نتيجة لاختبار إنشاء حساب تجريبي: تقنية ووقتا تنفيذ وتنبيه وقاعدة وحكم تغطية.",
          en: "Write a result record for a test-account creation test: technique, execution and alert times, rule, coverage verdict.",
        },
        solution: {
          language: "text",
          code: "التقنية: T1136.001 إنشاء حساب محلي. التنفيذ 10:00:00 في مختبر معزول بعد لقطة.\nالتنبيه: 10:02:30 بقاعدة admin-created-offhours بحقول حساب ومنفذ كاملة.\nالحكم: تغطية مختبَرة مثبتة بتاريخ اليوم، زمن كشف دقيقتان ونصف. التنظيف: حذف الحساب التجريبي.\nT1136.001, executed 10:00, alerted 10:02:30, tested coverage proven.",
          explanation: {
            ar: "سجل مؤرخ بزمن كشف وحقول وتنظيف يحول خلية خريطة من ملونة إلى مثبتة.",
            en: "A dated record with detection time, fields, and cleanup turns a map cell from coloured to proven.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكشف كشيفرة: Git ومراجعة زميل وCI ونشر بإصدار وتراجع.",
      "فحوص CI: صيغة وحقول واختبارا إيجابي وسلبي ووسوم.",
      "Atomic Red Team قياس كشف في مختبر معزول مصرح فقط بقراءة وتنظيف.",
      "تغطية مختبَرة مؤرخة بزمن تنبيه إثبات، ورقم تقنية وحده ادعاء.",
    ],
    takeawaysEn: [
      "Detection as code: Git, peer review, CI, versioned deployment, rollback.",
      "CI checks: syntax, fields, positive and negative tests, tags.",
      "Atomic Red Team measures detection in an authorized isolated lab only, with reading and cleanup.",
      "Dated tested coverage with alert time is proof; a technique number alone is a claim.",
    ],
    glossary: [
      {
        term: "Detection as Code",
        termAr: "الكشف كشيفرة",
        definition: {
          ar: "معاملة قواعد الكشف كمنتج برمجي بإصدارات ومراجعة واختبار آلي.",
          en: "Treating detection rules as a software product with versioning, review, automated testing.",
        },
      },
      {
        term: "CI",
        termAr: "التكامل المستمر",
        definition: {
          ar: "خط أنابيب آلي يشغّل فحوصًا عند كل تعديل ويمنع دمج المكسور.",
          en: "Automated pipeline running checks on every change, blocking broken merges.",
        },
      },
      {
        term: "Pull Request",
        termAr: "طلب الدمج",
        definition: {
          ar: "اقتراح تعديل بفرع يراجعه زميل قبل دمجه في الرئيسي.",
          en: "A branch change proposal a peer reviews before merging to main.",
        },
      },
      {
        term: "Atomic Red Team",
        termAr: "فريق Atomic الأحمر",
        definition: {
          ar: "مكتبة اختبارات ذرية صغيرة لكل تقنية ATT&CK لقياس الكشف.",
          en: "Library of small atomic tests per ATT&CK technique to measure detection.",
        },
      },
      {
        term: "Rollback",
        termAr: "التراجع",
        definition: {
          ar: "عودة فورية لإصدار قواعد سابق مجرّب عند انفجار ضجيج أو عمى.",
          en: "Instant return to a previous tested rule version when noise or blindness explodes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مختبر الدرس: هيكل مستودع كشف كشيفرة وفحص محلي\n# detection-pack/\n#   rules/            قواعد Sigma بصيغة YAML\n#   docs/             وثائق حالات استخدام\n#   tests/            أحداث إيجابية وسلبية لكل قاعدة\n#   ci/check_rules.py فحص صيغة وحقول واختبارات\n#   CHANGELOG.md      سجل إصدارات وتغييرات\n# شغّل الفحص محليًا قبل كل طلب دمج:\n#   python3 ci/check_rules.py && echo PIPELINE GREEN",
    quiz: [
      {
        questionAr: "ما جوهر الكشف كشيفرة؟",
        questionEn: "What is detection as code's essence?",
        optionsAr: [
          "معاملة القواعد كمنتج بإصدارات ومراجعة واختبار آلي",
          "كتابة القواعد بلغة برمجة عامة كاملة دائمًا في بيئة العمل المعتادة دون تحقق إضافي",
          "حذف واجهة SIEM والعمل بالطرفية فقط أبدًا",
          "نشر كل تعديل إنتاجيًا فورًا دون أي مراجعة",
        ],
        optionsEn: [
          "Treating rules as a product with versioning, review, automated testing",
          "Writing rules in a full general programming language always in the usual work environment without extra checking",
          "Deleting the SIEM interface and working only by terminal forever",
          "Deploying every change to production immediately without review",
        ],
        answer: 0,
        explanationAr:
          "هندسة برمجيات كاملة على قواعد الكشف: تاريخ ومراجعة وفحص ونشر مضبوط.",
        explanationEn:
          "Full software engineering on detection rules: history, review, checks, controlled deployment.",
      },
      {
        questionAr: "اختبارا CI الإلزاميان لكل قاعدة؟",
        questionEn: "The two mandatory CI tests per rule?",
        optionsAr: [
          "سرعة وألوان واجهة عرض التنبيه للمحلل",
          "إيجابي ينبّه وسلبي بريء لا ينبّه",
          "حجم ملف وعدد أسطر وثيقة القاعدة",
          "ترجمة عربية وإنجليزية لعنوان القاعدة",
        ],
        optionsEn: [
          "Speed and colours of the analyst alert display interface",
          "Positive alerts; benign negative does not alert",
          "File size and document line count of the rule",
          "Arabic and English translation of the rule title",
        ],
        answer: 1,
        explanationAr: "إيجابي يثبت الصيد وسلبي يثبت حدود الاتساع.",
        explanationEn:
          "Positive proves catching; negative proves breadth boundaries.",
      },
      {
        questionAr: "شرط استخدام Atomic Red Team هنا؟",
        questionEn: "Condition for Atomic Red Team use here?",
        optionsAr: [
          "أي نظام مفتوح يبدو ضعيفًا ونيتك حسنة",
          "بعد إخبار صديق يعمل بالشركة شفهيًا فقط",
          "مختبر معزول تملكه بقراءة ولقطة وتنظيف وتوثيق",
          "شبكة إنتاج ليلًا حين يقل عدد المستخدمين عند الاعتماد على الانطباع الأول وحده دائمًا",
        ],
        optionsEn: [
          "Any open system that looks weak with good intent",
          "After verbally telling a friend at the company only",
          "An isolated lab you own, with reading, snapshot, cleanup, documentation",
          "A production network at night when users are fewer when relying on first impression alone, always",
        ],
        answer: 2,
        explanationAr:
          "ملكية مختبر معزول وقراءة ولقطة وتنظيف وتوثيق شروط لا استثناء لها.",
        explanationEn:
          "Owned isolated lab, reading, snapshot, cleanup, documentation — no exceptions.",
      },
      {
        questionAr: "تغطية مختبَرة مثبتة تتميز بـ؟",
        questionEn: "Proven tested coverage is distinguished by?",
        optionsAr: [
          "رقم تقنية مكتوب في عنوان القاعدة فقط",
          "لون أخضر جميل في خريطة العرض للإدارة",
          "ثقة كاتب القاعدة العالية بمنطقه الشخصي في أغلب أيام العمل العادية دون مراجعة",
          "سجل مؤرخ بتنفيذ وتنبيه وزمن كشف وحقول",
        ],
        optionsEn: [
          "A technique number written in the rule title only",
          "A pretty green colour in the management display map",
          "The rule author's high confidence in their personal logic on most ordinary working days without review",
          "A dated record with execution, alert, detection time, and fields",
        ],
        answer: 3,
        explanationAr: "إثبات مؤرخ بزمن وحقول، لا ادعاء رقم أو لون.",
        explanationEn:
          "Dated proof with time and fields, not a number or colour claim.",
      },
    ],
  },
  {
    slug: "alert-triage-escalation-playbooks",
    titleAr:
      "فرز التنبيهات والتصعيد (Alert Triage and Escalation): كتيبات تشغيل تنقذ الليل",
    titleEn: "Alert Triage and Escalation: Playbooks That Save the Night",
    summaryAr:
      "تنبيه فجرًا ومحلل متعب: كتيب تشغيل (Playbook) واضح يحول الذعر إلى خطوات. تتعلم فرزًا بخمسة أسئلة، وتصعيدًا بمعايير خطورة ويقين، وكتابة كتيب لقاعدة واحدة، وتسليم مناوبة لا يضيّع سياقًا.",
    summaryEn:
      "A dawn alert and a tired analyst: a clear playbook turns panic into steps. Learn five-question triage, escalation by severity and certainty criteria, writing a playbook for one rule, and shift handover that loses no context.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/resources-tools/resources/blue-team",
    prerequisitesAr: [
      "مستويات SOC وسلسلة تنبيه وفرز من الدرس الأول.",
      "قواعد وحالات استخدام بضجيجها المعروف من الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "SOC tiers and alert-triage chain from Lesson 1.",
      "Rules and use cases with known noise from Unit 2.",
    ],
    objectivesAr: [
      "فرز تنبيه بخمسة أسئلة مرتبة في دقائق معدودة.",
      "تصعيد بمعايير خطورة ويقين وأثر لا بانطباع لحظي.",
      "كتابة كتيب تشغيل صفحة واحدة لقاعدة كشف.",
      "تسليم مناوبة موثق يحفظ سياقًا وقرارات مفتوحة.",
    ],
    objectivesEn: [
      "Triage an alert with five ordered questions in minutes.",
      "Escalate by severity, certainty, and impact criteria, not momentary impression.",
      "Write a one-page playbook for a detection rule.",
      "Hand over a shift documented, preserving context and open decisions.",
    ],
    explanationAr: [
      "الفرز الأولي (Triage) قرار سريع تحت ضغط: حقيقي أم ضجيج؟ خطير أم محتمل؟ أنا أم تصعيد؟ كتيب التشغيل (Playbook) وثيقة خطوات مكتوبة قبل الحادث بعقل بارد، تُقرأ أثناءه بعقل متعب. كتيب جيد صفحة واحدة: ماذا يعني التنبيه، وأسئلة تحقق مرتبة، وأين تبحث في SIEM وEDR، ومعايير تصعيد رقمية، وأفعال احتواء مسموحة لسلطتك، ومن تتصل به، وكيف توثق. كتيب بلا معايير تصعيد رقمية رأي مؤجل لوقت الذعر.",
      "أسئلة فرز خمسة مرتبة: (1) هل البيانات سليمة والحدث حقيقي لا خطأ جمع؟ (2) من الفاعل والهدف: حساب وجهاز وصلاحية؟ (3) هل له تفسير بريء معروف بسياق موثق؟ (4) ما حوله زمنيًا: قبل الحدث وبعده على الجهاز والحساب والشبكة؟ (5) ما الأثر إن صح: بيانات أم صلاحية أم انتشار؟ إجابات موثقة بجمل قصيرة وأدلة، لا انطباعات. تنبيه واحد قد يكون طرف خيط حادث كامل؛ سؤال «ما حوله» يفرق محللًا من مغلق تنبيهات.",
      "التصعيد (Escalation) نقل قرار ومسؤولية لمستوى أعلى بمعايير: خطورة عالية ويقين متوسط فأعلى، أو أثر شركة محتمل، أو سلطة احتواء فوق صلاحيتك، أو وقت فرز تجاوز حدًا بلا حسم. تصعيد جيد حزمة سياق: تنبيه وأدلة وأسئلة مجابة وما لم يُعرف وطلب قرار محدد. «يوجد شيء غريب تعال انظر» تصعيد رديء يهدر وقت المستوى الثاني ويعيد عملك من الصفر.",
    ],
    explanationEn: [
      "Triage is a fast decision under pressure: real or noise, severe or tolerable, mine or escalate? A playbook is steps written before the incident with a cool mind, read during it with a tired one. A good playbook is one page: what the alert means, ordered verification questions, where to search in SIEM and EDR, numeric escalation criteria, containment actions within your authority, who to call, and how to document. A playbook without numeric escalation criteria is an opinion postponed to panic time.",
      "Five ordered triage questions: (1) Is the data sound and event real, not a collection error? (2) Who are actor and target: account, device, privilege? (3) Is there a known benign explanation with documented context? (4) What surrounds it in time: before and after on device, account, and network? (5) What is the impact if true: data, privilege, or spread? Answers documented in short sentences with evidence, not impressions. One alert may be a whole incident's thread end; 'what surrounds it' distinguishes an analyst from an alert closer.",
      "Escalation transfers decision and responsibility upward by criteria: high severity with medium-plus certainty, potential company impact, containment authority beyond yours, or triage time exceeded without resolution. Good escalation is a context package: alert, evidence, answered questions, unknowns, and a specific decision request. 'Something strange, come look' is poor escalation wasting Tier 2 time and redoing your work from zero.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فرز تنبيه بدرجات خطورة ويقين",
          en: "From zero: triaging an alert by severity and certainty grades",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: تنبيه تجريبي بدرجات. (1) خطورة من أثر محتمل واحد إلى خمسة. (2) يقين من قوة أدلة واحد إلى خمسة. (3) قرار بجدول: عالٍ وعالٍ احتواء وتصعيد فوري، عالٍ ومنخفض تحقيق عاجل، منخفض ومنخفض إغلاق موثق. غيّر درجة وشغّل مجددًا. أرقام بسيطة تمنع قرارات مزاج فجرًا.",
            "الدرجات تقدير موثق السبب لا حقيقة فيزيائية؛ جملة تبرير بجانب كل درجة تجعل قرارك قابلًا لمراجعة زميل وتصحيحه.",
          ],
          en: [
            "A small working example: a sample alert with grades. (1) Severity from potential impact, one to five. (2) Certainty from evidence strength, one to five. (3) Decision table: high-high contain and escalate now, high-low urgent investigation, low-low documented closure. Change a grade and rerun. Simple numbers prevent dawn-mood decisions.",
            "Grades are documented-reason estimates, not physical truth; a justification sentence beside each grade makes your decision peer-reviewable and correctable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فرز بدرجتي خطورة ويقين وقرار موثق\ndef triage(severity, certainty):  # كل درجة من 1 إلى 5\n    if severity >= 4 and certainty >= 3:\n        return "ESCALATE + CONTAIN now (Tier 2 / IR)"\n    if severity >= 4 and certainty < 3:\n        return "URGENT INVESTIGATE (Tier 2, 30 min limit)"\n    if severity <= 2 and certainty <= 2:\n        return "CLOSE documented noise (Tier 1)"\n    return "INVESTIGATE (Tier 1, escalate if unresolved in 1h)"\n\ncases = [(5, 4, "domain-admin added, no change window"),\n         (5, 2, "possible exfiltration, backup unknown"),\n         (1, 1, "known update tool noise"),\n         (3, 3, "encoded PowerShell, admin user")]\nfor sev, cer, name in cases:\n    print(f"sev={sev} cer={cer} {name} -> {triage(sev, cer)}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) دالة قرار بدرجتين. (2) عالٍ ومتوسط يقين فأعلى تصعيد واحتواء. (3) عالٍ ومنخفض يقين تحقيق عاجل بحد زمني. (4) منخفض ومنخفض إغلاق موثق. أربعة أمثلة تريك الجدول كاملًا بقرارات مختلفة.",
            en: "Line by line: (1) decision function with two grades. (2) high severity with medium-plus certainty escalates and contains. (3) high with low certainty investigates urgently with a time limit. (4) low-low closes documented. Four examples show the full table with different decisions.",
          },
          expectedOutput:
            "sev=5 cer=4 domain-admin added, no change window -> ESCALATE + CONTAIN now (Tier 2 / IR)\nsev=5 cer=2 possible exfiltration, backup unknown -> URGENT INVESTIGATE (Tier 2, 30 min limit)\nsev=1 cer=1 known update tool noise -> CLOSE documented noise (Tier 1)\nsev=3 cer=3 encoded PowerShell, admin user -> INVESTIGATE (Tier 1, escalate if unresolved in 1h)",
        },
      },
      {
        title: {
          ar: "كتابة كتيب تشغيل لقاعدة واحدة",
          en: "Writing a playbook for one rule",
        },
        paragraphs: {
          ar: [
            "خذ قاعدة PowerShell مرمّز واكتب كتيبها: معنى التنبيه وتقنيته، تحقق بخمسة أسئلة خاصة بها (حساب؟ جهاز؟ أب؟ سطر أوامر مفكوك بأمان؟ وجهة شبكية؟)، بحث جاهز بنسخ ولصق في SIEM وEDR، تصعيد إن حساب عادي على محطة عمل بعملية أب متصفح، احتواء مسموح حجر ملف وعزل محطة بموافقة ثانٍ، توثيق بزمن وأدلة وقرار. صفحة واحدة بلغة آمرة قصيرة.",
            "اختبر كتيبك بزميل لم يكتبه على تنبيه تجريبي ووقّت فرزه؛ تعثره عند خطوة غامضة إصلاح مجاني قبل حادث حقيقي.",
          ],
          en: [
            "Take the encoded-PowerShell rule and write its playbook: alert meaning and technique, verification with five rule-specific questions (account? device? parent? safely decoded command line? network destination?), ready copy-paste searches in SIEM and EDR, escalate if ordinary account on workstation with browser parent, allowed containment file quarantine and workstation isolation with Tier 2 approval, documentation with time, evidence, decision. One page in short imperative language.",
            "Test your playbook with a colleague who did not write it on a sample alert and time their triage; their stumble at an ambiguous step is a free fix before a real incident.",
          ],
        },
        table: {
          title: {
            ar: "قرار: إغلاق أم تحقيق أم تصعيد؟",
            en: "Decision: close, investigate, or escalate?",
          },
          headers: {
            ar: ["الحالة", "القرار", "لماذا"],
            en: ["Case", "Decision", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ضجيج موثق معروف المصدر والسياق كاملًا",
                "إغلاق بملاحظة وأدلة",
                "يقين براءة عالٍ وخطورة منخفضة",
              ],
              cellsEn: [
                "Documented noise, known source, full context",
                "Close with note and evidence",
                "High benign certainty, low severity",
              ],
            },
            {
              cellsAr: [
                "خطورة عالية ويقين منخفض وأدلة ناقصة",
                "تحقيق عاجل بحد زمني ثم تصعيد",
                "أثر محتمل كبير لا ينتظر يقينًا كاملًا",
              ],
              cellsEn: [
                "High severity, low certainty, incomplete evidence",
                "Urgent investigation, time limit, then escalate",
                "Large potential impact cannot wait for full certainty",
              ],
            },
            {
              cellsAr: [
                "اختراق مؤكد وانتشار أو تسريب جارٍ",
                "تصعيد فوري واحتواء بسلطة حادث",
                "كل دقيقة تأخير ضرر إضافي موثق",
              ],
              cellsEn: [
                "Confirmed compromise with spread or ongoing exfiltration",
                "Immediate escalation and incident-authority containment",
                "Every minute of delay is documented extra damage",
              ],
            },
            {
              cellsAr: [
                "فرز تجاوز حده الزمني بلا حسم موثق",
                "تصعيد بحزمة سياق وطلب قرار",
                "الوقت نفسه معيار تصعيد لا فشل شخصي",
              ],
              cellsEn: [
                "Triage exceeded its time limit unresolved",
                "Escalate with context package and decision request",
                "Time itself is an escalation criterion, not personal failure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تسليم مناوبة وتوثيق قرار",
          en: "Shift handover and decision documentation",
        },
        paragraphs: {
          ar: [
            "تسليم مناوبة وثيقة قصيرة: تنبيهات مفتوحة بحالتها، وقرارات منتظرة ومالكوها، ومصادر بيانات عاطلة، وتغييرات قواعد حديثة، وحوادث جارية بآخر حالة. مناوبة تبدأ بلا تسليم تعيد اكتشاف الليل كله وتضيّع خيوطًا حية. اقرأ التسليم بصوت عالٍ مع المستلم خمس دقائق؛ أسئلته تكشف غموض كتابتك.",
            "توثيق قرار فرز بجمل: رأيت كذا، تحققت من كذا، قررت كذا لسبب كذا، والخطوة التالية كذا بمالك ووقت. بعد أشهر يقرأ مدقق أو محلل حادث قصتك ويفهمها دون سؤالك.",
          ],
          en: [
            "Shift handover is a short document: open alerts with state, pending decisions and owners, broken data sources, recent rule changes, ongoing incidents with latest state. A shift starting without handover rediscovers the whole night and loses live threads. Read the handover aloud with the receiver for five minutes; their questions reveal your writing's ambiguity.",
            "Document a triage decision in sentences: I saw this, verified that, decided this for this reason, next step is that with owner and time. Months later an auditor or incident analyst reads your story and understands without asking you.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "كتيب يختبره غير كاتبه",
            en: "A playbook tested by a non-author",
          },
          body: {
            ar: "زميل يفرز تنبيهًا تجريبيًا بكتيبك موقوتًا؛ كل تعثر خطوة غامضة تُصلح قبل أن تكلفك ليلة حادث.",
            en: "A colleague triages a sample alert with your playbook, timed; every stumble is an ambiguous step fixed before it costs an incident night.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إغلاق تنبيه بلا سؤال ما حوله",
          en: "Closing without the surroundings question",
        },
        body: {
          ar: "تنبيه وحيد قد يكون طرف حادث كامل؛ قبل وبعد على جهاز وحساب وشبكة شرط إغلاق واعٍ.",
          en: "A lone alert may be a whole incident's end; before-and-after on device, account, and network gate conscious closure.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تصعيد بلا حزمة سياق",
          en: "Escalation without context package",
        },
        body: {
          ar: "«شيء غريب» يعيد عملك من صفر عند المستوى الثاني؛ أدلة وأسئلة مجابة وطلب قرار محدد.",
          en: "'Something strange' restarts your work at Tier 2; evidence, answered questions, specific decision request.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "افرز ثلاثة تنبيهات", en: "Triage three alerts" },
        prompt: {
          ar: "لكل تنبيه درجة خطورة ويقين وقرار بجملة: (أ) تحديث معروف، (ب) مدير نطاق أضيف فجرًا، (ج) حجم صادر ضخم وجهة مجهولة.",
          en: "For each alert give severity, certainty, and one-sentence decision: (a) known update, (b) domain admin added at dawn, (c) huge outbound volume, unknown destination.",
        },
        solution: {
          language: "text",
          code: "(أ) خطورة 1 يقين براءة عالٍ: إغلاق موثق.\n(ب) خطورة 5 يقين 4: تصعيد واحتواء فوري بتحقق تغيير.\n(ج) خطورة 5 يقين 2: تحقيق عاجل بحد 30 دقيقة ثم تصعيد إن لم يُفسر.\n(a) close, (b) escalate+contain, (c) urgent investigate then escalate.",
          explanation: {
            ar: "الجدول نفسه يقرر بدرجتين مبررتين، لا بمزاج مناوبة أو صوت منبه.",
            en: "The same table decides by two justified grades, not shift mood or alarm volume.",
          },
        },
      },
      {
        title: { ar: "اكتب تسليم مناوبة", en: "Write a shift handover" },
        prompt: {
          ar: "اكتب تسليمًا من خمسة أسطر: تنبيه مفتوح وقرار منتظر ومصدر عاطل وتغيير قاعدة وحادث جارٍ.",
          en: "Write a five-line handover: open alert, pending decision, broken source, rule change, ongoing incident.",
        },
        solution: {
          language: "text",
          code: "مفتوح: تنبيه تسريب WS-114 قيد تحقيق ثانٍ، نتيجة نسخ احتياطي منتظرة 09:00.\nقرار منتظر: عزل SRV-01 بموافقة قيادة حادث إن تأكد انتشار.\nمصدر عاطل: DNS فرع ثانٍ صامت منذ 02:00، تذكرة تشغيل مفتوحة.\nتغيير: استثناء أداة إدارة ضيق نُشر أمس، راقب ضجيج قاعدة PowerShell.\nحادث: لا حادث مؤكد جارٍ؛ آخر تصعيد أُغلق بريئًا موثقًا.\nOpen alert, pending decision, broken source, rule change, incident state.",
          explanation: {
            ar: "خمسة أسطر تحمل ليلًا كاملًا لمناوبة تالية بلا إعادة اكتشاف أو خيوط ضائعة.",
            en: "Five lines carry a whole night to the next shift without rediscovery or lost threads.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فرز بخمسة أسئلة: سلامة وفاعل وتفسير بريء ومحيط وأثر.",
      "كتيب صفحة بمعايير تصعيد رقمية يختبره غير كاتبه.",
      "تصعيد بحزمة سياق وطلب قرار، ووقت فرز حد تصعيد بذاته.",
      "تسليم مناوبة وتوثيق قرار يحفظان خيوطًا حية وقصة مفهومة.",
    ],
    takeawaysEn: [
      "Triage with five questions: soundness, actor, benign explanation, surroundings, impact.",
      "One-page playbook with numeric escalation criteria, tested by a non-author.",
      "Escalate with context package and decision request; triage time itself is a criterion.",
      "Shift handover and decision documentation preserve live threads and a comprehensible story.",
    ],
    glossary: [
      {
        term: "Playbook",
        termAr: "كتيب التشغيل",
        definition: {
          ar: "وثيقة خطوات صفحة واحدة لفرز تنبيه وتصعيده واحتوائه وتوثيقه.",
          en: "One-page step document for triaging, escalating, containing, and documenting an alert.",
        },
      },
      {
        term: "Escalation",
        termAr: "التصعيد",
        definition: {
          ar: "نقل قرار ومسؤولية لمستوى أعلى بمعايير وحزمة سياق.",
          en: "Transferring decision and responsibility upward by criteria with a context package.",
        },
      },
      {
        term: "Severity",
        termAr: "الخطورة",
        definition: {
          ar: "حجم أثر محتمل إن صح التنبيه على بيانات وصلاحية وانتشار.",
          en: "Potential impact size if the alert is true: data, privilege, spread.",
        },
      },
      {
        term: "Certainty",
        termAr: "اليقين",
        definition: {
          ar: "قوة أدلة صحة التنبيه من تحقق وسياق وشواهد مستقلة.",
          en: "Evidence strength for alert truth from verification, context, independent witnesses.",
        },
      },
      {
        term: "Handover",
        termAr: "تسليم المناوبة",
        definition: {
          ar: "وثيقة قصيرة تنقل تنبيهات مفتوحة وقرارات ومصادر عاطلة لمناوبة تالية.",
          en: "Short document transferring open alerts, decisions, and broken sources to the next shift.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: قائمة فرز آلية مبسطة لتنبيه تجريبي\n# python3 triage_checklist.py\nquestions = [\n    "1 data sound and event real?",\n    "2 actor and target: account, device, privilege?",\n    "3 known benign explanation with documented context?",\n    "4 surroundings: before/after on device, account, network?",\n    "5 impact if true: data, privilege, spread?",\n]\nfor q in questions:\n    print(q, "-> document answer + evidence")\nprint("decide: close / investigate / escalate with context package")',
    quiz: [
      {
        questionAr: "أول سؤال فرز تنبيه؟",
        questionEn: "First alert-triage question?",
        optionsAr: [
          "هل البيانات سليمة والحدث حقيقي لا خطأ جمع؟",
          "من يتحمل لوم هذا التنبيه في الفريق؟ بحسب ما تقوله الواجهة في لحظتها الأولى",
          "كم لونًا في لوحة عرض مركز العمليات؟",
          "هل انتهت المناوبة وحان وقت التسليم؟",
        ],
        optionsEn: [
          "Is the data sound and event real, not a collection error?",
          "Who bears blame for this alert in the team? according to what the interface says at first glance",
          "How many colours are in the SOC display dashboard?",
          "Has the shift ended and handover time arrived?",
        ],
        answer: 0,
        explanationAr: "سلامة البيانات وحقيقة الحدث قبل أي حكم أو قرار.",
        explanationEn:
          "Data soundness and event reality before any judgement or decision.",
      },
      {
        questionAr: "خطورة عالية ويقين منخفض. القرار؟",
        questionEn: "High severity, low certainty. Decision?",
        optionsAr: [
          "إغلاق موثق لأن اليقين منخفض وحده يكفي",
          "تحقيق عاجل بحد زمني ثم تصعيد إن لم يُحسم",
          "تجاهل حتى يرتفع اليقين من تلقاء نفسه",
          "حذف القاعدة فورًا لأنها أزعجت المناوبة دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
        ],
        optionsEn: [
          "Documented closure because low certainty alone suffices",
          "Urgent investigation with time limit, then escalate if unresolved",
          "Ignore it until certainty rises by itself",
          "Delete the rule immediately because it disturbed the shift with no need to check extra data or context ever",
        ],
        answer: 1,
        explanationAr: "أثر محتمل كبير يستوجب تحقيقًا عاجلًا موقوتًا لا انتظارًا.",
        explanationEn:
          "Large potential impact demands urgent timed investigation, not waiting.",
      },
      {
        questionAr: "تصعيد جيد يحتوي؟",
        questionEn: "Good escalation contains?",
        optionsAr: [
          "عبارة شيء غريب تعال انظر بسرعة فقط",
          "اسم محلل المناوبة السابقة ولومه كاملًا في بيئة العمل المعتادة دون تحقق إضافي",
          "أدلة وأسئلة مجابة ومجهولات وطلب قرار محدد",
          "نسخة من كل سجلات الشهر الماضي كاملة",
        ],
        optionsEn: [
          "Only the phrase 'something strange, come look quickly'",
          "Previous shift analyst's name and full blame in the usual work environment without extra checking",
          "Evidence, answered questions, unknowns, and a specific decision request",
          "A complete copy of all last month's logs",
        ],
        answer: 2,
        explanationAr: "حزمة سياق وطلب قرار ينقلان عملك لا يعيدانه من صفر.",
        explanationEn:
          "Context package and decision request transfer your work, not restart it.",
      },
      {
        questionAr: "كتيب تشغيل جيد يختبره؟",
        questionEn: "A good playbook is tested by?",
        optionsAr: [
          "كاتبه وحده بعين راضية عن صياغته",
          "مدير لم يفرز تنبيهًا في حياته أبدًا",
          "لا أحد، الكتيبات لا تحتاج اختبارًا أصلًا",
          "زميل غير كاتبه على تنبيه تجريبي موقوت",
        ],
        optionsEn: [
          "Its author alone, with eyes pleased by their wording",
          "A manager who never triaged an alert in their life",
          "Nobody; playbooks need no testing at all",
          "A non-author colleague on a timed sample alert",
        ],
        answer: 3,
        explanationAr: "تعثر غير الكاتب يكشف غموضًا يُصلح قبل حادث حقيقي.",
        explanationEn:
          "A non-author's stumble reveals ambiguity fixed before a real incident.",
      },
    ],
  },
];
