import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 1 part 1: roles and telemetry sources. */
export const blueTeamDetectionUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "blue-team-soc-roles-first-alert",
    titleAr:
      "الفريق الأزرق ومركز العمليات الأمنية (Blue Team and SOC): من الصفر إلى أول تنبيه",
    titleEn: "Blue Team and SOC: From Zero to Your First Alert",
    summaryAr:
      "الفريق الأزرق (Blue Team) هو فريق الدفاع الذي يرصد الهجمات ويوقفها، ومركز العمليات الأمنية (Security Operations Center - SOC) هو غرفة عمله اليومية. من الصفر المطلق تتتبع حدث تسجيل دخول واحدًا من سجل الجهاز حتى قرار المحلل، وتتعرف مستويات المحللين والأدوار المجاورة وحدود العمل الأخلاقي والقانوني.",
    summaryEn:
      "The blue team defends: it detects and stops attacks. The Security Operations Center (SOC) is its daily workplace. From absolute zero you follow one logon event from device log to analyst decision, and learn analyst tiers, neighbouring roles, and the ethical and legal boundaries of the work.",
    duration: "75 دقيقة",
    source: "https://www.cisa.gov/resources-tools/resources/blue-team",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح بالعربية مع الإنجليزية عند أول ظهوره.",
      "حاسوب ومحرر نصوص وطرفية (Terminal) لتشغيل مثال Python قصير.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "A computer, text editor, and terminal to run a short Python example.",
    ],
    objectivesAr: [
      "تعريف الفريق الأزرق (Blue Team) وتمييزه عن الفريق الأحمر (Red Team) والفريق البنفسجي (Purple Team).",
      "شرح مستويات محللي مركز العمليات الأمنية (SOC Tiers) وما يصعّده كل مستوى.",
      "تتبع حدث واحد عبر السلسلة: سجل (Log) ثم تجميع (SIEM) ثم تنبيه (Alert) ثم فرز (Triage).",
      "تطبيق قاعدة التفويض: لا اختبار ولا وصول إلا في مختبر تملكه أو لديك تصريح مكتوب به.",
    ],
    objectivesEn: [
      "Define the blue team and distinguish it from red and purple teams.",
      "Explain SOC analyst tiers and what each tier escalates.",
      "Trace one event through log, SIEM, alert, and triage.",
      "Apply the authorization rule: test only in a lab you own or are explicitly authorized to use.",
    ],
    explanationAr: [
      "تخيل مبنى له حراس وكاميرات وغرفة مراقبة. الفريق الأزرق (Blue Team) هم الحراس ومشغلو الكاميرات ومن يصمم أماكنها: عملهم الدفاع، أي اكتشاف الدخيل مبكرًا وإيقافه وتقليل الضرر. يقابله الفريق الأحمر (Red Team) الذي يمثل دور المهاجم بتصريح رسمي لاختبار الدفاع، والفريق البنفسجي (Purple Team) جلسة تعاون بينهما يتعلم فيها كل طرف من الآخر. في هذا الكورس أنت في الفريق الأزرق طوال الوقت: تبني الكشف وتحسّنه، وأي محاكاة هجوم لاحقًا تكون داخل مختبر معزول تملكه وبتصريح واضح، لا على أنظمة الآخرين أبدًا.",
      "مركز العمليات الأمنية (Security Operations Center) ويُختصر SOC هو الفريق أو الغرفة التي تراقب التنبيهات على مدار الساعة غالبًا. يصل إليه سيل من السجلات (Logs) وهي أسطر مختومة بالوقت تسجل ما حدث: من سجّل دخوله، أي برنامج اشتغل، أي اتصال شبكي فُتح. لا يستطيع إنسان قراءة ملايين الأسطر، لذا يجمعها نظام إدارة معلومات وأحداث الأمن (Security Information and Event Management) ويُختصر SIEM، يوحّد صيغها ويطبق قواعد كشف (Detection Rules) عليها، فإذا طابق حدث قاعدةً أطلق تنبيهًا (Alert) يراه المحلل. الفرز الأولي (Triage) هو قرار المحلل السريع: هل التنبيه حقيقي أم ضجيج؟ وما خطورته؟ ومن يعالجه؟",
      "مستويات المحللين تنظّم هذا القرار. المستوى الأول (Tier 1) يفرز التنبيهات الواضحة ويغلق الضجيج المعروف ويصعّد (Escalate) ما لا يفهمه. المستوى الثاني (Tier 2) يحقق بعمق: يربط التنبيه بأحداث أخرى ويقرر الاحتواء. المستوى الثالث (Tier 3) يصيد التهديدات الخفية ويبني قواعد كشف جديدة ويقود الحوادث الكبيرة. حولهم أدوار مجاورة: مهندس الكشف (Detection Engineer) يبني القواعد ويختبرها، وفريق الاستجابة للحوادث (Incident Response - IR) يحتوي الاختراق المؤكد ويزيله، ومهندس الأمن يبني الضوابط الوقائية. هذا الكورس يركز على هندسة الكشف والفرز، وهي قلب عمل الفريق الأزرق الحديث.",
    ],
    explanationEn: [
      "Picture a building with guards, cameras, and a monitoring room. The blue team are the guards, the camera operators, and the people who decide where cameras go: their job is defence — spot the intruder early, stop them, and limit damage. The red team plays the attacker under formal authorization to test that defence, and a purple team session is structured collaboration between the two. In this course you stay blue throughout: you build and improve detection, and any later attack simulation happens only in an isolated lab you own, with clear authorization, never on other people's systems.",
      "The Security Operations Center (SOC) is the team or room that watches alerts, often around the clock. It receives a flood of logs — timestamped lines recording what happened: who logged on, which program ran, which network connection opened. No human can read millions of lines, so a Security Information and Event Management system (SIEM) collects them, normalizes their formats, and applies detection rules. When an event matches a rule, the SIEM raises an alert for an analyst. Triage is the analyst's fast decision: is this real or noise, how severe is it, and who handles it?",
      "Analyst tiers organize that decision. Tier 1 triages clear alerts, closes known noise, and escalates what it cannot explain. Tier 2 investigates deeply, correlates the alert with other events, and decides containment. Tier 3 hunts hidden threats, builds new detection rules, and leads major incidents. Neighbouring roles surround them: the detection engineer builds and tests rules, incident response (IR) contains and removes confirmed compromise, and security engineering builds preventive controls. This course focuses on detection engineering and triage, the core of modern blue-team work.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول نجاح عملي — حدث يصبح تنبيهًا بيدك",
          en: "From zero: first win — an event becomes an alert by hand",
        },
        paragraphs: {
          ar: [
            "قبل أي أداة، افهم الفكرة بمثال صغير يعمل. (1) قائمة أحداث تسجيل دخول: كل حدث قاموس فيه المستخدم والنتيجة. (2) قاعدة كشف بسيطة: ثلاث محاولات فاشلة للمستخدم نفسه تعني تنبيهًا. (3) نعدّ الفشل لكل مستخدم. (4) نطبع التنبيه إن تجاوز العتبة. غيّر اسم مستخدم واحد وشغّل مجددًا ولاحظ اختفاء التنبيه: القاعدة لا ترى «هجومًا» بل نمطًا رقميًا حددته أنت.",
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. كل أمثلة الكورس الأولى تعمل محليًا بلا خوادم ولا حسابات، والبيانات تجريبية مخترعة للتعليم.",
          ],
          en: [
            "Before any tool, grasp the idea with a small working example. (1) A list of logon events, each a dictionary with user and result. (2) A simple detection rule: three failures for the same user means alert. (3) Count failures per user. (4) Print the alert if the threshold is crossed. Change one username, rerun, and watch the alert vanish: the rule sees not an 'attack' but a numeric pattern you defined.",
            "Tooling: install Python from python.org and VS Code, open a terminal, and run python3 --version; a version number means you are ready. Early course examples run locally with no servers or accounts, on invented teaching data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أول قاعدة كشف: ثلاث محاولات دخول فاشلة للمستخدم نفسه\nfrom collections import Counter  # عدّاد جاهز من مكتبة Python\n\nevents = [\n    {"user": "sara", "result": "failure"},  # محاولة فاشلة أولى\n    {"user": "omar", "result": "success"},  # دخول ناجح عادي\n    {"user": "sara", "result": "failure"},  # محاولة فاشلة ثانية\n    {"user": "sara", "result": "failure"},  # محاولة فاشلة ثالثة\n]\nfailures = Counter(e["user"] for e in events if e["result"] == "failure")\nfor user, count in failures.items():\n    if count >= 3:  # العتبة (Threshold) التي حددناها\n        print(f"ALERT brute-force-suspect user={user} failures={count}")\nprint("done")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نستورد عدّادًا. (2) أربعة أحداث تجريبية. (3) نعدّ الفشل فقط لكل مستخدم. (4) من بلغ ثلاثًا يُطبع تنبيه باسمه وعدده. النتيجة تنبيه واحد لسارة، لأن عمر نجح مرة ولم يفشل. هذه هي روح كل قاعدة كشف مهما كبرت الأدوات: بيانات، شرط، تنبيه.",
            en: "Line by line: (1) import a counter. (2) four sample events. (3) count only failures per user. (4) anyone reaching three prints an alert with name and count. The result is one alert for sara, because omar succeeded once and never failed. This is the soul of every detection rule however large the tooling: data, condition, alert.",
          },
          expectedOutput:
            "ALERT brute-force-suspect user=sara failures=3\ndone",
        },
      },
      {
        title: {
          ar: "السلسلة كاملة: من سجل الجهاز إلى قرار المحلل",
          en: "The full chain: device log to analyst decision",
        },
        paragraphs: {
          ar: [
            "سيناريو واقعي: الساعة 02:14 فشل دخول حساب «sara» خمس مرات ثم نجح من عنوان شبكي غريب. جهازها سجّل الأحداث، ووكيل التجميع أرسلها إلى SIEM، وقاعدة «فشل متكرر ثم نجاح» أطلقت تنبيهًا عالي الخطورة، ففتح محلل المستوى الأول التنبيه وسأل: هل سارة تعمل ليلًا عادة؟ هل العنوان من بلدها؟ هل نجاح الدخول تبعه تشغيل أدوات غريبة؟ إجاباته تحدد: إغلاق كضجيج، أو تصعيد للمستوى الثاني، أو احتواء فوري بتعطيل الحساب.",
            "لاحظ أن كل مرحلة تضيف قيمة وتفقد شيئًا: السجل الخام غني لكنه مبعثر، وSIEM يوحّد ويربط لكنه قد يفقد حقلًا في التحويل، والتنبيه مختصر لكنه قد يخفي سياقًا. لذلك يعود المحلل الجيد دائمًا من التنبيه إلى الأحداث الخام قبل الحكم، ولا يثق بعنوان التنبيه وحده.",
          ],
          en: [
            "A real scenario: at 02:14 the account 'sara' fails five logons, then succeeds from an unfamiliar network address. Her device logged the events, a collection agent shipped them to the SIEM, and a 'repeated failure then success' rule raised a high-severity alert. The Tier 1 analyst asks: does sara normally work at night? Is the address from her country? Did strange tools run after the success? The answers decide: close as noise, escalate to Tier 2, or contain immediately by disabling the account.",
            "Notice each stage adds value and loses something: raw logs are rich but scattered, the SIEM normalizes and correlates but may drop a field in conversion, and the alert is concise but may hide context. A good analyst always walks back from the alert to the raw events before judging, and never trusts the alert title alone.",
          ],
        },
        table: {
          title: {
            ar: "قرار: من يعالج هذا التنبيه؟",
            en: "Decision: who handles this alert?",
          },
          headers: {
            ar: ["الحالة", "المعالج الأول", "لماذا"],
            en: ["Situation", "First handler", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تنبيه معروف يتكرر يوميًا بسبب برنامج نسخ احتياطي",
                "المستوى الأول (Tier 1)",
                "ضجيج موثق يُغلق بملاحظة واضحة",
              ],
              cellsEn: [
                "Known daily alert from backup software",
                "Tier 1",
                "Documented noise, closed with a clear note",
              ],
            },
            {
              cellsAr: [
                "فشل دخول متكرر ثم نجاح من عنوان غريب ليلًا",
                "المستوى الثاني (Tier 2)",
                "يحتاج ربط أحداث وقرار احتواء",
              ],
              cellsEn: [
                "Repeated failures then success from a strange address at night",
                "Tier 2",
                "Needs correlation and a containment decision",
              ],
            },
            {
              cellsAr: [
                "لا تنبيه، لكن فرضية صيد تقول إن مهاجمًا قد يكون صامتًا",
                "المستوى الثالث (Tier 3)",
                "صيد استباقي بلا تنبيه جاهز",
              ],
              cellsEn: [
                "No alert, but a hunting hypothesis suggests a silent intruder",
                "Tier 3",
                "Proactive hunting without a ready alert",
              ],
            },
            {
              cellsAr: [
                "اختراق مؤكد وبيانات تُسرّب الآن",
                "الاستجابة للحوادث (IR)",
                "احتواء وإزالة قبل أي تحليل إضافي",
              ],
              cellsEn: [
                "Confirmed compromise with data leaving now",
                "Incident Response (IR)",
                "Contain and remove before further analysis",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأخلاق والقانون وحدود المختبر",
          en: "Ethics, law, and lab boundaries",
        },
        paragraphs: {
          ar: [
            "كل ما في هذا الكورس دفاعي: قراءة سجلات أنظمتك، كتابة قواعد كشف، ومحاكاة آمنة داخل مختبر معزول تملكه أو لديك تصريح مكتوب صريح به من مالكه. الوصول إلى نظام غيرك أو اختباره دون تصريح جريمة في معظم الدول حتى لو كانت النية حسنة، و«وجدته مفتوحًا» ليست تصريحًا. في العمل الحقيقي يأتي التصريح من عقد ونطاق مكتوب (Scope) يحدد الأنظمة والوقت والممنوعات.",
            "قاعدة عملية تحميك: إذا لم تستطع إظهار ورقة التصريح أو إثبات ملكية المختبر، لا تنفّذ. وبيانات السجلات نفسها حساسة: فيها أسماء وعناوين وسلوك أشخاص، فعاملها بسرية، وقلّل جمعها لما تحتاجه الكشف فعلًا، واحذف بيانات التدريب بعد انتهاء الدرس.",
          ],
          en: [
            "Everything in this course is defensive: reading logs of your own systems, writing detection rules, and safe simulation inside an isolated lab you own or have explicit written authorization for. Accessing or testing someone else's system without authorization is a crime in most countries even with good intent, and 'I found it open' is not authorization. In real work, authorization comes from a contract and a written scope naming systems, times, and prohibitions.",
            "A practical rule that protects you: if you cannot show the authorization paper or prove lab ownership, do not run it. Log data itself is sensitive — names, addresses, people's behaviour — so handle it confidentially, collect only what detection truly needs, and delete training data after the lesson.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "التصريح قبل أي اختبار (Authorization First)",
            en: "Authorization first",
          },
          body: {
            ar: "أي محاكاة هجوم في هذا الكورس، مثل Atomic Red Team لاحقًا، تُنفّذ فقط على جهاز مختبر معزول تملكه، بعد لقطة استرجاع (Snapshot)، ودون بيانات حقيقية. لا استثناءات.",
            en: "Any attack simulation in this course, such as Atomic Red Team later, runs only on an isolated lab machine you own, after a snapshot, with no real data. No exceptions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تنبيه بلا سياق يُغلق خطأً",
          en: "Context-free alerts get wrongly closed",
        },
        body: {
          ar: "إغلاق تنبيه لأن عنوانه مألوف دون فتح الأحداث الخام عادة خطيرة؛ المهاجم يختبئ داخل الضجيج المألوف عمدًا.",
          en: "Closing an alert because its title looks familiar, without opening raw events, is dangerous; attackers deliberately hide inside familiar noise.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الأزرق ليس «ضد» الأحمر",
          en: "Blue is not 'against' red",
        },
        body: {
          ar: "الهدف المشترك تقليل الخطر الحقيقي؛ تقرير الفريق الأحمر الجيد هدية للفريق الأزرق لأنه يكشف ثغرة كشف قبل مهاجم حقيقي.",
          en: "The shared goal is reducing real risk; a good red-team report is a gift to blue because it reveals a detection gap before a real attacker does.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "غيّر العتبة ولاحظ",
          en: "Change the threshold and observe",
        },
        prompt: {
          ar: "عدّل مثال الدرس: اجعل العتبة محاولتين بدل ثلاث، وأضف فشلًا واحدًا لعمر. ما التنبيهات المتوقعة قبل التشغيل؟ ثم شغّل وقارن.",
          en: "Modify the lesson example: set the threshold to two instead of three and add one failure for omar. Predict the alerts before running, then run and compare.",
        },
        solution: {
          language: "python",
          code: '# العتبة الآن 2، وعمر فشل مرة واحدة فقط\nfrom collections import Counter\nevents = [\n    {"user": "sara", "result": "failure"},\n    {"user": "omar", "result": "failure"},\n    {"user": "sara", "result": "failure"},\n]\nfailures = Counter(e["user"] for e in events if e["result"] == "failure")\nfor user, count in sorted(failures.items()):\n    if count >= 2:\n        print(f"ALERT user={user} failures={count}")\nprint("done")',
          explanation: {
            ar: "سارة وحدها تبلغ محاولتين فتُنبَّه، وعمر بمحاولة واحدة لا يبلغ العتبة. خفض العتبة يزيد الحساسية والضجيج معًا، وهي مقايضة ستعود في درس الضبط.",
            en: "Only sara reaches two and alerts; omar with one failure stays below. Lowering a threshold raises sensitivity and noise together — a trade-off that returns in the tuning lesson.",
          },
        },
      },
      {
        title: { ar: "صنّف ثلاثة تنبيهات", en: "Classify three alerts" },
        prompt: {
          ar: "لكل حالة حدد المعالج الأول وسببك بجملة: (أ) تنبيه تحديث برنامج معروف، (ب) حساب مدير يُنشأ فجرًا، (ج) فرضية صيد عن أدوات إدارة عن بُعد غير معتمدة.",
          en: "For each case name the first handler and your reason in one sentence: (a) known software-update alert, (b) an admin account created at dawn, (c) a hunting hypothesis about unapproved remote-admin tools.",
        },
        solution: {
          language: "text",
          code: "(أ) Tier 1: ضجيج موثق يُغلق بملاحظة.\n(ب) Tier 2 فورًا: إنشاء حساب مدير حدث عالي الخطورة يحتاج تحقيقًا وربما احتواء.\n(ج) Tier 3: صيد استباقي بلا تنبيه جاهز.\n(a) Tier 1: documented noise. (b) Tier 2 now: admin creation is high severity. (c) Tier 3: proactive hunt.",
          explanation: {
            ar: "التصنيف يعتمد على الخطورة واليقين معًا: المعروف الآمن للمستوى الأول، والمريب عالي الأثر للثاني، والافتراضي الاستباقي للثالث.",
            en: "Classification depends on severity and certainty together: known-safe to Tier 1, suspicious high-impact to Tier 2, hypothetical proactive work to Tier 3.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفريق الأزرق يدافع: يكتشف ويوقف ويقلل الضرر، والأحمر يختبر بتصريح، والبنفسجي تعاون بينهما.",
      "السلسلة الأساسية: سجل (Log) ثم SIEM ثم قاعدة كشف ثم تنبيه (Alert) ثم فرز (Triage) ثم قرار.",
      "المستويات: الأول يفرز، والثاني يحقق، والثالث يصيد ويبني الكشف.",
      "لا اختبار إلا في مختبر تملكه أو بتصريح مكتوب؛ وبيانات السجلات سرية تُعامل بحذر.",
    ],
    takeawaysEn: [
      "Blue defends — detect, stop, limit damage; red tests with authorization; purple is their collaboration.",
      "The core chain: log, SIEM, detection rule, alert, triage, decision.",
      "Tiers: Tier 1 triages, Tier 2 investigates, Tier 3 hunts and builds detection.",
      "Test only in a lab you own or with written authorization; log data is confidential.",
    ],
    glossary: [
      {
        term: "Blue Team",
        termAr: "الفريق الأزرق",
        definition: {
          ar: "فريق الدفاع المسؤول عن اكتشاف الهجمات وإيقافها وتقليل ضررها.",
          en: "The defensive team responsible for detecting and stopping attacks and limiting damage.",
        },
      },
      {
        term: "SOC",
        termAr: "مركز العمليات الأمنية",
        definition: {
          ar: "فريق مراقبة التنبيهات والاستجابة الأولية، غالبًا على مدار الساعة.",
          en: "The team monitoring alerts and first response, often around the clock.",
        },
      },
      {
        term: "SIEM",
        termAr: "إدارة معلومات وأحداث الأمن",
        definition: {
          ar: "نظام يجمع السجلات ويوحّدها ويطبق قواعد الكشف ويطلق التنبيهات.",
          en: "A system that collects and normalizes logs, applies detection rules, and raises alerts.",
        },
      },
      {
        term: "Alert",
        termAr: "تنبيه",
        definition: {
          ar: "إشارة يطلقها نظام الكشف عند مطابقة حدث لقاعدة، تحتاج قرار محلل.",
          en: "A signal raised when an event matches a rule, needing an analyst decision.",
        },
      },
      {
        term: "Triage",
        termAr: "الفرز الأولي",
        definition: {
          ar: "قرار سريع: هل التنبيه حقيقي؟ ما خطورته؟ من يعالجه؟",
          en: "The fast decision: is the alert real, how severe, and who handles it?",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: محاكاة مبسطة لسلسلة سجل -> قاعدة -> تنبيه -> فرز\n# شغّله محليًا: python3 first_alert.py  (بيانات تجريبية فقط)\nfrom collections import Counter\n\nevents = [\n    {"time": "02:10", "user": "sara", "result": "failure", "src": "203.0.113.9"},\n    {"time": "02:11", "user": "sara", "result": "failure", "src": "203.0.113.9"},\n    {"time": "02:12", "user": "sara", "result": "failure", "src": "203.0.113.9"},\n    {"time": "02:14", "user": "sara", "result": "success", "src": "203.0.113.9"},\n    {"time": "09:00", "user": "omar", "result": "success", "src": "10.0.0.7"},\n]\nfailures = Counter(e["user"] for e in events if e["result"] == "failure")\nfor e in events:\n    if e["result"] == "success" and failures[e["user"]] >= 3:\n        print(f"ALERT failure-then-success user={e[\'user\']} src={e[\'src\']} -> Tier 2")\nprint("triage: escalate, verify with user, consider disabling account")',
    quiz: [
      {
        questionAr: "ما عمل الفريق الأزرق (Blue Team) الأساسي؟",
        questionEn: "What is the blue team's core job?",
        optionsAr: [
          "الدفاع: اكتشاف الهجمات وإيقافها وتقليل الضرر",
          "تمثيل دور المهاجم لاختبار الدفاع بتصريح رسمي مكتوب",
          "كتابة تقارير الامتثال السنوية للإدارة العليا فقط",
          "بيع أدوات الأمن للعملاء وتدريبهم على استخدامها",
        ],
        optionsEn: [
          "Defence: detecting and stopping attacks and limiting damage",
          "Playing the attacker to test defence under formal written authorization",
          "Writing only annual compliance reports for senior management",
          "Selling security tools to customers and training them to use them",
        ],
        answer: 0,
        explanationAr:
          "الفريق الأزرق يدافع؛ تمثيل المهاجم عمل الفريق الأحمر بتصريح.",
        explanationEn:
          "Blue defends; playing the attacker is the authorized red team's job.",
      },
      {
        questionAr: "أي ترتيب يصف سلسلة الكشف الصحيحة؟",
        questionEn: "Which order describes the detection chain?",
        optionsAr: [
          "تنبيه ثم سجل ثم SIEM ثم فرز أولي كما يبدو من أول نظرة سريعة على التنبيه",
          "سجل ثم SIEM ثم قاعدة كشف ثم تنبيه ثم فرز",
          "فرز ثم تنبيه ثم سجل ثم قاعدة كشف",
          "SIEM ثم فرز ثم سجل ثم تنبيه أخير",
        ],
        optionsEn: [
          "Alert, then log, then SIEM, then triage as it appears from a first quick look at the alert",
          "Log, SIEM, detection rule, alert, then triage",
          "Triage, then alert, then log, then detection rule",
          "SIEM, then triage, then log, then final alert",
        ],
        answer: 1,
        explanationAr:
          "تبدأ الأحداث سجلات، يجمعها SIEM، تطبق القاعدة، يخرج تنبيه، ثم يفرزه المحلل.",
        explanationEn:
          "Events start as logs, the SIEM collects them, a rule fires, an alert emerges, then triage.",
      },
      {
        questionAr:
          "تنبيه معروف يتكرر يوميًا من برنامج النسخ الاحتياطي الموثق. من يعالجه أولًا؟",
        questionEn:
          "A known daily alert from documented backup software. Who handles it first?",
        optionsAr: [
          "المستوى الثالث ليصيد تهديدًا خفيًا خلفه فورًا",
          "فريق الاستجابة للحوادث لاحتواء اختراق مؤكد الآن",
          "المستوى الأول (Tier 1) ويغلقه بملاحظة واضحة",
          "لا أحد، تُحذف التنبيهات المعروفة تلقائيًا دون توثيق",
        ],
        optionsEn: [
          "Tier 3, to hunt a hidden threat behind it immediately",
          "Incident response, to contain a confirmed compromise now",
          "Tier 1, closing it with a clear documented note",
          "Nobody; known alerts are auto-deleted without documentation",
        ],
        answer: 2,
        explanationAr: "الضجيج الموثق عمل المستوى الأول مع توثيق سبب الإغلاق.",
        explanationEn:
          "Documented noise is Tier 1 work, with the closure reason recorded.",
      },
      {
        questionAr: "متى يجوز تنفيذ محاكاة هجوم للتدريب؟",
        questionEn: "When may you run an attack simulation for training?",
        optionsAr: [
          "على أي نظام يبدو ضعيفًا ما دامت النية تعليمية حسنة في أغلب أيام العمل العادية دون مراجعة",
          "بعد إخبار صديق يعمل في الشركة دون وثيقة رسمية",
          "إذا كان النظام متاحًا على الإنترنت دون كلمة مرور",
          "فقط في مختبر تملكه أو بتصريح مكتوب صريح من المالك",
        ],
        optionsEn: [
          "On any system that looks weak if intent is educational on most ordinary working days without review",
          "After telling a friend at the company, with no formal document",
          "If the system is internet-facing without a password",
          "Only in a lab you own or with explicit written owner authorization",
        ],
        answer: 3,
        explanationAr: "التصريح المكتوب أو ملكية المختبر شرط لا استثناء له.",
        explanationEn:
          "Written authorization or lab ownership is a condition with no exceptions.",
      },
    ],
  },
  {
    slug: "logs-telemetry-sources-windows-sysmon",
    titleAr:
      "السجلات ومصادر القياس (Logs and Telemetry): أحداث Windows وSysmon",
    titleEn: "Logs and Telemetry: Windows Events and Sysmon",
    summaryAr:
      "لا كشف بلا بيانات. تتعلم ما السجل (Log) وما القياس عن بُعد (Telemetry)، وأهم أحداث Windows الأمنية بأرقامها، ولماذا يضيف Sysmon عينًا أعمق على العمليات والشبكة والملفات، وكيف تقرأ حدثًا واحدًا حقلًا حقلًا قبل أي قاعدة.",
    summaryEn:
      "No detection without data. Learn what a log and telemetry are, the key Windows security events by ID, why Sysmon adds a deeper eye on processes, network, and files, and how to read one event field by field before writing any rule.",
    duration: "80 دقيقة",
    source: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
    prerequisitesAr: [
      "الدرس الأول: سلسلة سجل ثم SIEM ثم تنبيه ثم فرز.",
      "معرفة أساسية بنظام Windows وفتح عارض الأحداث (Event Viewer).",
    ],
    prerequisitesEn: [
      "Lesson 1: the log, SIEM, alert, triage chain.",
      "Basic Windows familiarity and opening Event Viewer.",
    ],
    objectivesAr: [
      "تعريف السجل (Log) والقياس عن بُعد (Telemetry) والفرق بينهما.",
      "قراءة أحداث Windows الأساسية: 4624 و4625 و4688 و4720 و1102 ومعنى كل منها.",
      "شرح ما يضيفه Sysmon: إنشاء عملية واتصال شبكي وإنشاء ملف مع التجزئة (Hash).",
      "تحليل حدث JSON حقلًا حقلًا واستخراج أسئلة التحقيق منه.",
    ],
    objectivesEn: [
      "Define log and telemetry and the difference between them.",
      "Read core Windows events 4624, 4625, 4688, 4720, 1102 and their meanings.",
      "Explain what Sysmon adds: process creation, network connection, file creation with hash.",
      "Parse a JSON event field by field and derive investigation questions.",
    ],
    explanationAr: [
      "السجل (Log) سطر أو سجل منظم يكتبه نظام أو برنامج ليقول: حدث كذا في وقت كذا. القياس عن بُعد (Telemetry) أوسع: كل البيانات التي ترسلها الأنظمة عن نفسها للمراقبة، وتشمل السجلات والمقاييس الرقمية وبيانات العمليات والشبكة. تشبيه بسيط: السجل دفتر يوميات الحارس، والقياس عن بُعد كل حساسات المبنى مجتمعة. قاعدة ذهبية في الكشف: جودة التنبيه لا تتجاوز جودة البيانات التي بُني عليها؛ قاعدة ذكية على سجلات ناقصة تعطي ثقة زائفة.",
      "في Windows تسكن الأحداث الأمنية في قناة Security داخل عارض الأحداث (Event Viewer)، ولكل نوع رقم معرّف (Event ID). أهم خمسة تبدأ بها: 4624 تسجيل دخول ناجح، و4625 تسجيل دخول فاشل، و4688 إنشاء عملية جديدة (يتطلب تفعيل تدقيق إنشاء العمليات ويفضل مع سطر الأوامر)، و4720 إنشاء حساب مستخدم، و1102 مسح سجل التدقيق نفسه وهو حدث يصرخ «أحدهم يخفي أثره». الأرقام وحدها لا تكفي؛ الحقول داخل الحدث هي الذهب: من؟ من أي عنوان؟ بأي نوع دخول؟ وما العملية الأب؟",
      "أداة Sysmon من حزمة Sysinternals التابعة لمايكروسوفت خدمة مجانية تراقب النظام بعمق أكبر من السجلات المدمجة وتكتب في قناة خاصة بها. حدثها 1 إنشاء عملية مع سطر الأوامر الكامل والتجزئة (Hash) وهي بصمة رقمية للملف، و3 اتصال شبكي من عملية بعينها، و11 إنشاء ملف، و22 استعلام DNS وهو سؤال ترجمة اسم نطاق إلى عنوان. بهذه الحقول تستطيع الإجابة: أي عملية اتصلت بأي عنوان؟ وأي ملف أُنشئ ومن أنشأه؟ وهي أسئلة يعجز عنها سجل الدخول وحده. Sysmon يحتاج ملف إعدادات (Config) يقرر ما يُسجل، لأن تسجيل كل شيء يغرقك حجمًا وكلفة.",
    ],
    explanationEn: [
      "A log is a line or structured record a system or program writes to say: this happened at this time. Telemetry is broader: all data systems send about themselves for monitoring, including logs, numeric metrics, and process and network data. Simple analogy: the log is the guard's diary; telemetry is every sensor in the building together. A golden detection rule: alert quality never exceeds the quality of the data beneath it; a clever rule on incomplete logs gives false confidence.",
      "In Windows, security events live in the Security channel of Event Viewer, each type with an Event ID. Start with five: 4624 successful logon, 4625 failed logon, 4688 new process creation (requires process-creation auditing, ideally with command line), 4720 user account created, and 1102 the audit log itself cleared — an event that screams 'someone is hiding tracks'. IDs alone are not enough; the fields inside are gold: who, from which address, with what logon type, and what parent process?",
      "Sysmon, from Microsoft's Sysinternals suite, is a free service that watches the system more deeply than built-in logs and writes to its own channel. Its event 1 is process creation with full command line and hash — a file fingerprint; 3 is a network connection by a specific process; 11 is file creation; 22 is a DNS query, translating a domain name to an address. With these fields you can answer: which process connected where, and which file was created by whom — questions logon logs alone cannot answer. Sysmon needs a config file deciding what to record, because recording everything drowns you in volume and cost.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اقرأ حدثًا واحدًا حقلًا حقلًا",
          en: "From zero: read one event field by field",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: حدث Sysmon تجريبي بصيغة JSON وهي صيغة نصية منظمة بمفاتيح وقيم. (1) نعرّف الحدث قاموسًا. (2) نطبع الحقول الحاسمة: العملية وأبوها وسطر الأوامر. (3) نسأل سؤال تحقيق: هل العملية الأب متوقعة؟ برنامج معالجة نصوص يولّد موجه أوامر نمط يستحق التنبيه. غيّر اسم الأب إلى مستكشف ملفات وشغّل مجددًا ولاحظ تغير الحكم.",
            "على جهاز Windows حقيقي تفتح عارض الأحداث ثم Windows Logs ثم Security وتصفّي برقم الحدث. في مختبرك فقط، وبعد لقطة استرجاع، يمكنك تثبيت Sysmon من موقع Sysinternals الرسمي بملف إعدادات مجتمعي معروف ثم توليد حدث بتشغيل برنامج عادي ومراقبة ظهوره.",
          ],
          en: [
            "A small working example: a sample Sysmon event in JSON, a structured text format of keys and values. (1) Define the event as a dictionary. (2) Print the decisive fields: process, parent, command line. (3) Ask an investigation question: is the parent expected? A word processor spawning a command shell is a pattern worth alerting. Change the parent to File Explorer, rerun, and watch the verdict change.",
            "On a real Windows machine you open Event Viewer, then Windows Logs, then Security, and filter by Event ID. In your lab only, after a snapshot, you may install Sysmon from the official Sysinternals site with a known community config, run an ordinary program, and watch its event appear.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قراءة حدث Sysmon تجريبي: عملية وأبوها وسطر أوامرها\nevent = {\n    "EventID": 1,  # إنشاء عملية في Sysmon\n    "Image": r"C:\\Windows\\System32\\cmd.exe",  # العملية الجديدة\n    "ParentImage": r"C:\\Program Files\\Office\\WINWORD.EXE",  # العملية الأب\n    "CommandLine": "cmd.exe /c whoami",  # سطر الأوامر الكامل\n    "User": "LAB\\\\sara",\n}\nprint("process:", event["Image"].split("\\\\")[-1])\nprint("parent :", event["ParentImage"].split("\\\\")[-1])\nprint("cmdline:", event["CommandLine"])\nif "WINWORD" in event["ParentImage"] and "cmd.exe" in event["Image"]:\n    print("VERDICT: suspicious parent-child pair, investigate")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حدث إنشاء عملية. (2-4) نستخرج اسم العملية والأب وسطر الأوامر. (5) قاعدة حكم بسيطة: معالج نصوص يولّد موجه أوامر زوج مريب يستحق التحقيق، لأنه نمط مستندات ضارة كلاسيكي، وإن كان له تفسيرات بريئة نادرة تتحقق منها قبل الاحتواء.",
            en: "Line by line: (1) a process-creation event. (2-4) extract process, parent, command line. (5) a simple verdict rule: a word processor spawning a shell is a suspicious pair worth investigating — a classic malicious-document pattern, though rare benign explanations must be checked before containment.",
          },
          expectedOutput:
            "process: cmd.exe\nparent : WINWORD.EXE\ncmdline: cmd.exe /c whoami\nVERDICT: suspicious parent-child pair, investigate",
        },
      },
      {
        title: {
          ar: "خريطة المصادر: ماذا يرى كل مصدر وماذا يفوته؟",
          en: "Source map: what each source sees and misses",
        },
        paragraphs: {
          ar: [
            "لا مصدر واحد يرى كل شيء. سجلات الدخول ترى الهوية ولا ترى ما فعله المستخدم بعد الدخول. Sysmon يرى العمليات والملفات والاتصالات على الجهاز ولا يرى محتوى حركة مشفرة. سجلات الشبكة ترى من كلّم من ولا ترى أي عملية على الجهاز. لذلك يبني مهندس الكشف خريطة تغطية (Coverage Map): لكل تقنية هجوم، أي مصدر يراها؟ وأين العمى؟",
            "قرار عملي عند بدء أي بيئة: فعّل أولًا تدقيق الدخول وإنشاء العمليات مع سطر الأوامر، وثبّت Sysmon بإعدادات متوازنة، واجمع كل ذلك مركزيًا قبل شراء أي أداة جديدة؛ البيانات المركزية المحفوظة بمدة كافية أثمن من لوحات جميلة على بيانات ناقصة.",
          ],
          en: [
            "No single source sees everything. Logon logs see identity, not what the user did after logging on. Sysmon sees processes, files, and connections on the device, not encrypted traffic content. Network logs see who talked to whom, not which process on the device. So the detection engineer builds a coverage map: for each attack technique, which source sees it, and where is the blindness?",
            "A practical decision when starting any environment: first enable logon and process-creation auditing with command line, install Sysmon with a balanced config, and collect it all centrally before buying any new tool; centrally retained data with enough history beats pretty dashboards on incomplete data.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مصدر يجيب سؤالك؟",
            en: "Decision: which source answers your question?",
          },
          headers: {
            ar: ["السؤال", "المصدر الأول", "لماذا"],
            en: ["Question", "First source", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "من فشل دخوله خمس مرات ثم نجح؟",
                "Security 4625 ثم 4624",
                "أحداث هوية مباشرة بالحساب والعنوان",
              ],
              cellsEn: [
                "Who failed five logons then succeeded?",
                "Security 4625 then 4624",
                "Direct identity events with account and address",
              ],
            },
            {
              cellsAr: [
                "أي عملية اتصلت بعنوان خارجي غريب؟",
                "Sysmon 3",
                "يربط الاتصال بالعملية وسطر أوامرها",
              ],
              cellsEn: [
                "Which process connected to a strange external address?",
                "Sysmon 3",
                "Binds the connection to the process and its command line",
              ],
            },
            {
              cellsAr: [
                "من أنشأ حساب مدير جديدًا فجرًا؟",
                "Security 4720 و4732",
                "إنشاء الحساب وإضافته لمجموعة",
              ],
              cellsEn: [
                "Who created a new admin account at dawn?",
                "Security 4720 and 4732",
                "Account creation and group addition",
              ],
            },
            {
              cellsAr: [
                "هل مُسح سجل التدقيق لإخفاء أثر؟",
                "Security 1102",
                "حدث مسح السجل نفسه إنذار أحمر",
              ],
              cellsEn: [
                "Was the audit log cleared to hide tracks?",
                "Security 1102",
                "The log-clear event itself is a red flag",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حجم البيانات ومدة الاحتفاظ",
          en: "Data volume and retention",
        },
        paragraphs: {
          ar: [
            "كل مصدر جديد يكلف حجمًا وتخزينًا ومالًا، وSysmon بإعدادات واسعة قد يولّد آلاف الأحداث يوميًا على جهاز واحد. التوازن المهني: سجّل ما يخدم حالات كشف مسماة، وراجع الحجم أسبوعيًا، واحتفظ بالبيانات مدة تكفي التحقيق في اختراق اكتُشف متأخرًا، فكثير من الاختراقات تُكتشف بعد أسابيع من بدئها. حذف البيانات بعد يومين يجعل التحقيق مستحيلًا مهما كانت القواعد ذكية.",
            "اختبر دائمًا أن البيانات تصل فعلًا: ولّد حدثًا معروفًا في المختبر وابحث عنه في النظام المركزي خلال دقائق. مصدر صامت بسبب وكيل ميت أو إعدادات خاطئة ثغرة كشف صامتة، وهي أخطر من غياب المصدر أصلًا لأنها تمنح ثقة زائفة.",
          ],
          en: [
            "Every new source costs volume, storage, and money; Sysmon with a broad config can generate thousands of events daily on one device. The professional balance: record what serves named detection use cases, review volume weekly, and retain data long enough to investigate a late-discovered compromise — many are found weeks after they began. Deleting data after two days makes investigation impossible however clever the rules.",
            "Always test that data actually arrives: generate a known event in the lab and find it in the central system within minutes. A silent source from a dead agent or wrong config is a silent detection gap — worse than no source, because it grants false confidence.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختبر وصول البيانات لا وجودها فقط",
            en: "Test data arrival, not just existence",
          },
          body: {
            ar: "أضف تنبيه صحة (Health Alert) يصرخ إذا صمت مصدر مهم أكثر من ساعة؛ صمت السجلات حدث أمني بحد ذاته.",
            en: "Add a health alert that fires if an important source goes silent for over an hour; log silence is itself a security event.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تفعيل كل شيء دفعة واحدة",
          en: "Enabling everything at once",
        },
        body: {
          ar: "تسجيل كل حدث ممكن يغرق التخزين والميزانية ويخفي الإشارة في الضجيج؛ ابدأ بحالات كشف مسماة ثم وسّع.",
          en: "Recording every possible event drowns storage and budget and hides signal in noise; start from named use cases, then expand.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "رقم الحدث ليس الحكم",
          en: "The Event ID is not the verdict",
        },
        body: {
          ar: "الحدث 4625 فشل دخول قد يكون نسيان كلمة مرور؛ الحكم يأتي من النمط والسياق: العدد والوقت والعنوان وما تبعه.",
          en: "A 4625 failure may be a forgotten password; verdict comes from pattern and context: count, time, address, and what followed.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "عدّ أحداث الدخول", en: "Count logon events" },
        prompt: {
          ar: "لديك قائمة أرقام أحداث تجريبية. عدّ كل رقم واطبع إن وُجد 1102 تحذيرًا خاصًا.",
          en: "Given a list of sample event IDs, count each and print a special warning if 1102 exists.",
        },
        solution: {
          language: "python",
          code: '# عدّ أرقام الأحداث والتنبيه لمسح السجل\nfrom collections import Counter\nids = [4624, 4625, 4625, 4688, 4624, 1102]\ncounts = Counter(ids)\nfor event_id, n in sorted(counts.items()):\n    print(event_id, n)\nif counts.get(1102):\n    print("WARNING audit log cleared")',
          explanation: {
            ar: "المخرجات تعدّ كل رقم، ووجود 1102 يطبع تحذير مسح السجل لأنه حدث إخفاء أثر محتمل.",
            en: "Output counts each ID, and 1102 triggers the log-cleared warning as possible track-hiding.",
          },
        },
      },
      {
        title: { ar: "اختر المصدر", en: "Choose the source" },
        prompt: {
          ar: "لكل سؤال اختر المصدر الأول: (أ) أي ملف أُنشئ في مجلد التنزيلات؟ (ب) من أضاف مستخدمًا لمجموعة المديرين؟ (ج) أي عملية استعلمت عن نطاق غريب؟",
          en: "For each question choose the first source: (a) which file was created in Downloads? (b) who added a user to admins? (c) which process queried a strange domain?",
        },
        solution: {
          language: "text",
          code: "(أ) Sysmon 11 إنشاء ملف. (ب) Security 4732 إضافة لمجموعة. (ج) Sysmon 22 استعلام DNS.\n(a) Sysmon 11 file creation. (b) Security 4732 group addition. (c) Sysmon 22 DNS query.",
          explanation: {
            ar: "كل سؤال له مصدر يراه مباشرة؛ اختيار المصدر الصحيح نصف التحقيق.",
            en: "Each question has a source that sees it directly; choosing the right source is half the investigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السجل حدث مختوم بالوقت، والقياس عن بُعد كل بيانات المراقبة مجتمعة.",
      "أحداث Windows المفتاحية: 4624 نجاح، 4625 فشل، 4688 عملية، 4720 حساب، 1102 مسح سجل.",
      "Sysmon يضيف العملية والأب وسطر الأوامر والاتصال والملف والتجزئة.",
      "اختبر وصول البيانات فعليًا، وراقب صمت المصادر كحدث أمني.",
    ],
    takeawaysEn: [
      "A log is a timestamped event; telemetry is all monitoring data together.",
      "Key Windows events: 4624 success, 4625 failure, 4688 process, 4720 account, 1102 log cleared.",
      "Sysmon adds process, parent, command line, connection, file, and hash.",
      "Test that data actually arrives; treat source silence as a security event.",
    ],
    glossary: [
      {
        term: "Telemetry",
        termAr: "القياس عن بُعد",
        definition: {
          ar: "كل البيانات التي ترسلها الأنظمة عن نفسها للمراقبة: سجلات ومقاييس وعمليات وشبكة.",
          en: "All data systems send about themselves for monitoring: logs, metrics, process and network data.",
        },
      },
      {
        term: "Event ID",
        termAr: "معرّف الحدث",
        definition: {
          ar: "رقم يميز نوع الحدث في Windows مثل 4625 لفشل الدخول.",
          en: "A number identifying the event type in Windows, such as 4625 for logon failure.",
        },
      },
      {
        term: "Sysmon",
        termAr: "سيستم مونيتور",
        definition: {
          ar: "خدمة مجانية من Sysinternals تراقب العمليات والشبكة والملفات بعمق.",
          en: "A free Sysinternals service monitoring processes, network, and files deeply.",
        },
      },
      {
        term: "Hash",
        termAr: "التجزئة / البصمة",
        definition: {
          ar: "بصمة رقمية قصيرة تمثل محتوى ملف وتميزه عن غيره.",
          en: "A short digital fingerprint representing a file's content.",
        },
      },
      {
        term: "Coverage Map",
        termAr: "خريطة التغطية",
        definition: {
          ar: "جدول يربط كل تقنية هجوم بالمصدر الذي يراها ويكشف نقاط العمى.",
          en: "A table mapping each attack technique to the source that sees it, revealing blind spots.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: تحليل دفعة أحداث Windows تجريبية وتصنيف خطورتها\n# python3 windows_events.py  (بيانات مخترعة للتعليم)\nfrom collections import Counter\n\nevents = [\n    {"id": 4625, "user": "sara", "src": "203.0.113.9"},\n    {"id": 4625, "user": "sara", "src": "203.0.113.9"},\n    {"id": 4624, "user": "sara", "src": "203.0.113.9"},\n    {"id": 4720, "user": "svc-backup2", "src": "10.0.0.5"},\n    {"id": 1102, "user": "sara", "src": "10.0.0.5"},\n]\ncounts = Counter(e["id"] for e in events)\nprint("counts:", dict(sorted(counts.items())))\nfor e in events:\n    if e["id"] in (4720, 1102):\n        print(f"HIGH event={e[\'id\']} user={e[\'user\']} src={e[\'src\']}")',
    quiz: [
      {
        questionAr: "ما الفرق بين السجل (Log) والقياس عن بُعد (Telemetry)؟",
        questionEn: "What distinguishes a log from telemetry?",
        optionsAr: [
          "السجل حدث واحد، والقياس كل بيانات المراقبة مجتمعة",
          "لا فرق، المصطلحان مترادفان تمامًا في كل السياقات",
          "القياس حدث واحد، والسجل كل بيانات المراقبة مجتمعة بحسب ما تقوله الواجهة في لحظتها الأولى",
          "السجل للشبكة فقط والقياس للأجهزة فقط دائمًا",
        ],
        optionsEn: [
          "A log is one event; telemetry is all monitoring data together",
          "No difference; the terms are exact synonyms in every context",
          "Telemetry is one event; a log is all monitoring data together according to what the interface says at first glance",
          "Logs are only for networks and telemetry only for devices, always",
        ],
        answer: 0,
        explanationAr: "القياس عن بُعد المظلة الأوسع وتشمل السجلات وغيرها.",
        explanationEn:
          "Telemetry is the wider umbrella including logs and more.",
      },
      {
        questionAr: "أي حدث يعني تسجيل دخول فاشلًا في Windows؟",
        questionEn: "Which event means a failed Windows logon?",
        optionsAr: ["4624 — خيار مطروح للفحص والتحقق", "4625", "4688", "1102"],
        optionsEn: [
          "4624 — an option to examine and verify",
          "4625",
          "4688",
          "1102",
        ],
        answer: 1,
        explanationAr:
          "4625 فشل دخول، و4624 نجاحه، و4688 إنشاء عملية، و1102 مسح السجل.",
        explanationEn:
          "4625 is logon failure; 4624 success, 4688 process creation, 1102 log cleared.",
      },
      {
        questionAr: "ماذا يضيف Sysmon فوق سجلات Windows المدمجة؟",
        questionEn: "What does Sysmon add beyond built-in Windows logs?",
        optionsAr: [
          "يستبدل جدار الحماية ويمنع الاتصالات الضارة تلقائيًا في بيئة العمل المعتادة دون تحقق إضافي",
          "يخزن كلمات مرور المستخدمين لاستعادتها عند النسيان",
          "سطر الأوامر الكامل والأب والاتصال بالعملية والتجزئة",
          "يرسم لوحات ملونة دون أي بيانات إضافية جديدة",
        ],
        optionsEn: [
          "It replaces the firewall and blocks harmful connections automatically in the usual work environment without extra checking",
          "It stores user passwords for recovery when forgotten",
          "Full command line, parent, process connection, and hash",
          "It draws coloured dashboards with no new data at all",
        ],
        answer: 2,
        explanationAr:
          "قيمة Sysmon في حقول العملية والأب والشبكة والملف والتجزئة.",
        explanationEn:
          "Sysmon's value is process, parent, network, file, and hash fields.",
      },
      {
        questionAr: "لماذا يُعد صمت مصدر سجلات مهم حدثًا أمنيًا؟",
        questionEn:
          "Why is silence from an important log source a security event?",
        optionsAr: [
          "لأن الصمت يثبت دائمًا حدوث اختراق مؤكد كامل",
          "لأنه يوقف عمل نظام التشغيل نفسه فورًا دائمًا",
          "لا يُعد حدثًا أمنيًا، الصمت علامة سلامة مطلقة كما يبدو من أول نظرة سريعة على التنبيه",
          "قد يعني وكيلًا ميتًا أو إخفاء أثر، ويمنح ثقة زائفة",
        ],
        optionsEn: [
          "Because silence always proves a complete confirmed compromise",
          "Because it immediately stops the operating system itself, always",
          "It is not a security event; silence means absolute safety as it appears from a first quick look at the alert",
          "It may mean a dead agent or track-hiding, granting false confidence",
        ],
        answer: 3,
        explanationAr:
          "المصدر الصامت ثغرة كشف خفية؛ لذلك توجد تنبيهات صحة المصادر.",
        explanationEn:
          "A silent source is a hidden detection gap; hence source-health alerts.",
      },
    ],
  },
  {
    slug: "linux-auditd-network-telemetry",
    titleAr:
      "قياس Linux والشبكة (Linux and Network Telemetry): auditd وسجلات الدخول والتدفقات",
    titleEn: "Linux and Network Telemetry: auditd, Auth Logs, and Flows",
    summaryAr:
      "الخوادم غالبًا Linux، والشبكة شاهد لا يكذب بسهولة. تتعلم سجلات المصادقة، ونظام التدقيق auditd وقواعده، وسجلات التدفق (Flow Logs) وDNS والوكيل (Proxy)، وكيف تكمل هذه المصادر صورة الجهاز الواحد.",
    summaryEn:
      "Servers often run Linux, and the network is a witness that rarely lies. Learn authentication logs, the auditd auditing system and its rules, flow logs, DNS and proxy logs, and how these sources complete the single-device picture.",
    duration: "80 دقيقة",
    source: "https://man7.org/linux/man-pages/man8/auditd.8.html",
    prerequisitesAr: [
      "الدرس السابق: مصادر Windows وSysmon وخريطة التغطية.",
      "أساسيات طرفية Linux: قراءة ملفات نصية وأوامر grep وtail.",
    ],
    prerequisitesEn: [
      "Previous lesson: Windows sources, Sysmon, coverage map.",
      "Basic Linux terminal: reading text files, grep and tail.",
    ],
    objectivesAr: [
      "قراءة سجلات مصادقة Linux وتمييز نجاح SSH وفشله ومحاولات sudo.",
      "شرح auditd: القواعد (Rules) وأنواع السجلات وكيف يراقب ملفًا أو استدعاء نظام.",
      "استخدام سجلات التدفق وDNS والوكيل للإجابة عن أسئلة شبكية.",
      "تحليل أسطر سجل نصية ببرنامج Python واستخراج نمط هجوم تخمين.",
    ],
    objectivesEn: [
      "Read Linux authentication logs and distinguish SSH success, failure, and sudo attempts.",
      "Explain auditd: rules, record types, watching a file or a system call.",
      "Use flow, DNS, and proxy logs to answer network questions.",
      "Parse text log lines with Python and extract a guessing-attack pattern.",
    ],
    explanationAr: [
      "في Linux لا يوجد عارض أحداث واحد؛ السجلات ملفات نصية أو عبر خدمة journald. أهمها للمحلل سجل المصادقة: /var/log/auth.log في عائلة Debian و/var/log/secure في عائلة Red Hat. فيه أسطر مثل Failed password for sara وAccepted publickey وsudo: ... COMMAND= وهي تخبرك من حاول الدخول عبر SSH وهو بروتوكول الإدارة عن بُعد المشفر، ومن رفع صلاحيته بأمر sudo. النص الحر مرن لكنه هش: صيغته تتغير بين الإصدارات، لذا يحوّله التجميع المركزي إلى حقول منظمة قبل القواعد.",
      "نظام التدقيق auditd إطار مدمج في نواة Linux يسجل أحداثًا دقيقة بقواعد تكتبها أنت: راقب ملف كلمات المرور /etc/shadow عند الكتابة، أو سجّل كل تنفيذ لبرنامج معين، أو كل استدعاء نظام (System Call) وهو طلب البرنامج خدمة من النواة. أدواته auditctl لإدارة القواعد وausearch للبحث وaureport للتقارير. قوته الدقة والثقة لأنه من النواة، وثمنه الحجم والأداء إن بالغت، لذا تُكتب قواعده لحالات كشف مسماة لا لفضول عام.",
      "الشبكة تضيف شاهدًا مستقلًا عن الجهاز: سجلات التدفق (Flow Logs) مثل NetFlow تلخص كل محادثة: من كلّم من، متى، كم بايت، دون محتوى. سجلات DNS تكشف أسماء النطاقات التي سأل عنها الجهاز حتى لو كان المحتوى مشفرًا، وسجلات الوكيل (Proxy) تكشف عناوين الويب المطلوبة. إذا اخترق مهاجم جهازًا ومسح سجلاته المحلية، تبقى سجلات الشبكة المركزية شاهدة. لذلك يوزع مهندس الكشف مصادره بين الجهاز والشبكة والهوية ولا يضع بيضه في سلة واحدة.",
    ],
    explanationEn: [
      "Linux has no single Event Viewer; logs are text files or via the journald service. The analyst's key file is the authentication log: /var/log/auth.log on Debian family, /var/log/secure on Red Hat family. Lines like 'Failed password for sara', 'Accepted publickey', and 'sudo: ... COMMAND=' tell you who tried SSH — the encrypted remote-administration protocol — and who elevated with sudo. Free text is flexible but fragile: formats shift between versions, so central collection converts it to structured fields before rules run.",
      "The auditd auditing framework is built into the Linux kernel and records precise events by rules you write: watch the password file /etc/shadow on write, log every execution of a program, or every system call — a program's request for a kernel service. Its tools are auditctl for rules, ausearch for searching, and aureport for reports. Its strength is precision and trust because it comes from the kernel; its price is volume and performance if you overdo it, so rules are written for named use cases, not general curiosity.",
      "The network adds a witness independent of the device: flow logs such as NetFlow summarize each conversation — who talked to whom, when, how many bytes — without content. DNS logs reveal domain names a device asked about even when content is encrypted, and proxy logs reveal requested web addresses. If an attacker compromises a device and wipes its local logs, central network logs still testify. So the detection engineer spreads sources across device, network, and identity, never one basket.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اقرأ سجل مصادقة واستخرج النمط",
          en: "From zero: read an auth log and extract the pattern",
        },
        paragraphs: {
          ar: [
            'مثال صغير يعمل: أسطر auth.log تجريبية. (1) نعرّف الأسطر قائمة نصوص. (2) نبحث في كل سطر عن Failed password ونستخرج اسم المستخدم. (3) نعدّ الفشل لكل مستخدم. (4) نطبع من تجاوز ثلاثًا. غيّر اسمًا في سطر وشغّل مجددًا. على خادم مختبرك الحقيقي الأمر المكافئ: grep "Failed password" /var/log/auth.log | tail، وتقرأ الناتج بنفس المنطق.',
            "لاحظ أن التحليل النصي يعتمد على صيغة السطر؛ لو تغيرت الصيغة انكسر الاستخراج بصمت. لذلك تختبر قواعد التحليل (Parsers) بأمثلة ثابتة وتُنبَّه عند ظهور صيغ لا تُحلَّل، وهي فكرة تعود بقوة في درس جودة البيانات.",
          ],
          en: [
            "A small working example: sample auth.log lines. (1) Define lines as text list. (2) Search each for 'Failed password' and extract the username. (3) Count failures per user. (4) Print whoever exceeds three. Change a name in one line and rerun. On your real lab server the equivalent is grep \"Failed password\" /var/log/auth.log | tail, read with the same logic.",
            "Notice text parsing depends on line format; if the format changes, extraction breaks silently. So parsers are tested with fixed samples and alerted on unparsed formats — an idea that returns strongly in the data-quality lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحليل أسطر auth.log تجريبية: عدّ فشل SSH لكل مستخدم\nfrom collections import Counter\nlines = [\n    "sshd[101]: Failed password for sara from 203.0.113.9 port 51001",\n    "sshd[102]: Failed password for sara from 203.0.113.9 port 51002",\n    "sshd[103]: Failed password for root from 203.0.113.9 port 51003",\n    "sshd[104]: Failed password for sara from 203.0.113.9 port 51004",\n    "sshd[105]: Accepted publickey for omar from 10.0.0.7 port 51005",\n]\nfailures = Counter()\nfor line in lines:\n    if "Failed password for " in line:  # سطر فشل فقط\n        user = line.split("Failed password for ")[1].split(" ")[0]\n        failures[user] += 1\nfor user, n in sorted(failures.items()):\n    print(user, n)\n    if n >= 3:\n        print(f"ALERT ssh-guessing user={user}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خمسة أسطر تجريبية. (2) نلتقط أسطر الفشل ونستخرج الاسم بعد عبارة Failed password for. (3) نعدّ لكل مستخدم. (4) سارة بثلاثة فشل تُنبَّه، وroot بمحاولة واحدة يبقى ملاحظة. النجاح بمفتاح لعمر لا يدخل العدّ أصلًا.",
            en: "Line by line: (1) five sample lines. (2) capture failure lines and extract the name after 'Failed password for'. (3) count per user. (4) sara with three failures alerts; root with one stays a note. Omar's key success never enters the count.",
          },
          expectedOutput: "root 1\nsara 3\nALERT ssh-guessing user=sara",
        },
      },
      {
        title: {
          ar: "قواعد auditd: راقب ما يهم الكشف فقط",
          en: "auditd rules: watch only what detection needs",
        },
        paragraphs: {
          ar: [
            "قاعدة مراقبة ملف تكتب هكذا في مختبرك: auditctl -w /etc/shadow -p wa -k shadow-watch، ومعناها: راقب ملف كلمات المرور عند الكتابة وتغيير الصلاحيات ووسم الأحداث بمفتاح shadow-watch لتسهيل البحث بـausearch -k shadow-watch. قاعدة تنفيذ برنامج: auditctl -a always,exit -F path=/usr/bin/sudo -F perm=x -k sudo-exec. كل قاعدة يجب أن تجيب قبل كتابتها: أي حالة كشف تخدم؟ ومن سيقرأ تنبيهها؟",
            "تنبيه أداء: قواعد استدعاءات النظام الواسعة على خادم مزدحم قد تبطئه وتغرق القرص. ابدأ بقواعد ملفات وبرامج محددة، وقس الحجم يومًا كاملًا في المختبر، ثم قرر التوسع برقم لا بانطباع.",
          ],
          en: [
            "A file-watch rule in your lab looks like: auditctl -w /etc/shadow -p wa -k shadow-watch — watch the password file on write and attribute change, tagging events with key shadow-watch for easy ausearch -k shadow-watch lookup. A program-execution rule: auditctl -a always,exit -F path=/usr/bin/sudo -F perm=x -k sudo-exec. Every rule must answer before being written: which use case does it serve, and who reads its alert?",
            "Performance warning: broad system-call rules on a busy server can slow it and flood disk. Start with specific file and program rules, measure volume for a full day in the lab, then decide expansion by number, not impression.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مصدر Linux أو شبكة؟",
            en: "Decision: which Linux or network source?",
          },
          headers: {
            ar: ["السؤال", "المصدر الأول", "لماذا"],
            en: ["Question", "First source", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "من خمّن كلمات مرور SSH الليلة؟",
                "auth.log / secure",
                "أسطر فشل ونجاح بالمستخدم والعنوان",
              ],
              cellsEn: [
                "Who guessed SSH passwords tonight?",
                "auth.log / secure",
                "Failure and success lines with user and address",
              ],
            },
            {
              cellsAr: [
                "من عدّل ملف كلمات المرور؟",
                "auditd بقاعدة مراقبة",
                "حدث نواة دقيق بالفاعل والوقت",
              ],
              cellsEn: [
                "Who modified the password file?",
                "auditd watch rule",
                "Precise kernel event with actor and time",
              ],
            },
            {
              cellsAr: [
                "كم بايت خرج لعنوان خارجي غريب؟",
                "سجلات التدفق Flow",
                "ملخص محادثات بالحجم دون محتوى",
              ],
              cellsEn: [
                "How many bytes left to a strange external address?",
                "Flow logs",
                "Conversation summaries with volume, no content",
              ],
            },
            {
              cellsAr: [
                "أي نطاقات سأل عنها جهاز مصاب؟",
                "سجلات DNS",
                "الأسماء مكشوفة حتى مع تشفير المحتوى",
              ],
              cellsEn: [
                "Which domains did an infected device query?",
                "DNS logs",
                "Names visible even when content is encrypted",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توحيد الوقت والهوية عبر المصادر",
          en: "Unifying time and identity across sources",
        },
        paragraphs: {
          ar: [
            "ربط حدث جهاز بحدث شبكة يحتاج ساعتين متفقتين: مزامنة وقت الشبكة NTP على كل الأنظمة شرط كشف لا رفاهية إدارة. انحراف خمس دقائق يجعل تسلسل الهجوم يبدو معكوسًا ويضيّع التحقيق. كذلك توحيد الهوية: اسم المستخدم نفسه وعنوان الجهاز نفسه في كل المصادر، وإلا صار الربط تخمينًا.",
            "قاعدة تحقيق عملية: عند أي تنبيه اسأل فورًا عن شاهد ثانٍ مستقل: تنبيه جهاز تؤكده الشبكة، وتنبيه شبكة يؤكده الجهاز أو الهوية. شاهدان مستقلان يرفعان الثقة أكثر من عشرة أسطر من المصدر نفسه.",
          ],
          en: [
            "Correlating a device event with a network event needs agreeing clocks: NTP time synchronization on every system is a detection requirement, not an admin luxury. Five minutes of drift makes an attack sequence look reversed and wastes the investigation. Likewise unify identity: same username and device address across sources, or correlation becomes guessing.",
            "A practical investigation rule: for any alert, immediately seek a second independent witness — a device alert confirmed by the network, a network alert confirmed by device or identity. Two independent witnesses raise confidence more than ten lines from the same source.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "ساعة منحرفة تكذب عليك",
            en: "A drifting clock lies to you",
          },
          body: {
            ar: "قبل لوم القواعد على تنبيه غريب الترتيب، تحقق من مزامنة NTP على الجهاز والمجمّع؛ نصف ألغاز التسلسل الزمني ساعات لا هجمات.",
            en: "Before blaming rules for oddly ordered alerts, check NTP sync on device and collector; half of timeline mysteries are clocks, not attacks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قواعد auditd واسعة على إنتاج مزدحم",
          en: "Broad auditd rules on busy production",
        },
        body: {
          ar: "قد تبطئ الخادم وتملأ القرص وتوقف الخدمة؛ جرّب وقس في المختبر أولًا دائمًا.",
          en: "They can slow the server, fill disk, and stop service; always test and measure in the lab first.",
        },
      },
      {
        kind: "note",
        title: { ar: "النص الحر يتغير بصمت", en: "Free text changes silently" },
        body: {
          ar: "تحديث نظام قد يغير صيغة سطر فينكسر التحليل دون خطأ ظاهر؛ اختبر المحللات ونبّه على غير المحلَّل.",
          en: "A system update may change a line format and break parsing silently; test parsers and alert on unparsed data.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "استخرج عناوين الفشل", en: "Extract failure addresses" },
        prompt: {
          ar: "عدّل مثال الدرس ليعدّ الفشل لكل عنوان مصدر بدل المستخدم، واطبع العنوان الأعلى.",
          en: "Modify the lesson example to count failures per source address instead of user, and print the top address.",
        },
        solution: {
          language: "python",
          code: '# عدّ فشل SSH لكل عنوان مصدر\nfrom collections import Counter\nlines = [\n    "Failed password for sara from 203.0.113.9 port 1",\n    "Failed password for root from 203.0.113.9 port 2",\n    "Failed password for omar from 198.51.100.4 port 3",\n]\nby_src = Counter(l.split(" from ")[1].split(" ")[0] for l in lines)\nprint(by_src.most_common(1))',
          explanation: {
            ar: "العنوان 203.0.113.9 يتصدر بمحاولتين؛ العدّ بالعنوان يكشف مصدر التخمين حتى لو بدّل أسماء المستخدمين.",
            en: "Address 203.0.113.9 leads with two; counting by address reveals the guessing source even if usernames rotate.",
          },
        },
      },
      {
        title: { ar: "اكتب قاعدة مراقبة", en: "Write a watch rule" },
        prompt: {
          ar: "اكتب قاعدة auditctl لمراقبة ملف إعدادات SSH عند الكتابة بمفتاح sshd-config، واشرح كل جزء.",
          en: "Write an auditctl rule watching the SSH config file on write with key sshd-config, and explain each part.",
        },
        solution: {
          language: "bash",
          code: "# مراقبة ملف إعدادات SSH عند الكتابة فقط\nsudo auditctl -w /etc/ssh/sshd_config -p w -k sshd-config\n# البحث لاحقًا:\nsudo ausearch -k sshd-config",
          explanation: {
            ar: "-w للمراقبة، و-p w للكتابة، و-k مفتاح بحث. القاعدة تخدم حالة كشف: تعديل إعدادات SSH قد يفتح بابًا خلفيًا.",
            en: "-w watches, -p w is write, -k is the search key. It serves a use case: SSH config edits can open a backdoor.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجل المصادقة يرى SSH وsudo، وauditd يرى الملفات والتنفيذ بدقة النواة.",
      "التدفق وDNS والوكيل شهود شبكة مستقلون عن الجهاز.",
      "مزامنة NTP وتوحيد الهوية شرطان لربط المصادر بثقة.",
      "كل قاعدة جمع يجب أن تخدم حالة كشف مسماة وتُقاس كلفتها.",
    ],
    takeawaysEn: [
      "Auth logs see SSH and sudo; auditd sees files and execution with kernel precision.",
      "Flow, DNS, and proxy are network witnesses independent of the device.",
      "NTP sync and unified identity are prerequisites for confident correlation.",
      "Every collection rule must serve a named use case with measured cost.",
    ],
    glossary: [
      {
        term: "auditd",
        termAr: "نظام التدقيق",
        definition: {
          ar: "إطار تدقيق في نواة Linux يسجل أحداث ملفات وتنفيذ واستدعاءات نظام بقواعد.",
          en: "Linux kernel auditing framework recording file, execution, and syscall events by rules.",
        },
      },
      {
        term: "Flow Logs",
        termAr: "سجلات التدفق",
        definition: {
          ar: "ملخصات محادثات شبكية: الطرفان والوقت والحجم دون محتوى.",
          en: "Network conversation summaries: both ends, time, and volume, without content.",
        },
      },
      {
        term: "SSH",
        termAr: "بروتوكول الإدارة المشفر",
        definition: {
          ar: "بروتوكول إدارة خوادم عن بُعد بتشفير ومصادقة بكلمة مرور أو مفتاح.",
          en: "Encrypted remote server administration protocol with password or key authentication.",
        },
      },
      {
        term: "System Call",
        termAr: "استدعاء النظام",
        definition: {
          ar: "طلب برنامج خدمة من نواة نظام التشغيل مثل فتح ملف أو اتصال.",
          en: "A program's request for a kernel service such as opening a file or connection.",
        },
      },
      {
        term: "NTP",
        termAr: "بروتوكول مزامنة الوقت",
        definition: {
          ar: "بروتوكول يزامن ساعات الأنظمة لتتفق الطوابع الزمنية عبر المصادر.",
          en: "Protocol synchronizing system clocks so timestamps agree across sources.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: تقرير مصادقة Linux مبسط من أسطر تجريبية\n# python3 linux_auth.py\nfrom collections import Counter\nlines = [\n    "Failed password for sara from 203.0.113.9",\n    "Failed password for sara from 203.0.113.9",\n    "Failed password for sara from 203.0.113.9",\n    "Accepted password for sara from 203.0.113.9",\n    "Accepted publickey for omar from 10.0.0.7",\n    "sudo: omar : COMMAND=/usr/bin/systemctl restart nginx",\n]\nfailed = Counter(l.split("for ")[1].split(" ")[0] for l in lines if l.startswith("Failed"))\nprint("failed:", dict(failed))\nfor l in lines:\n    if l.startswith("Accepted password") and failed.get("sara", 0) >= 3:\n        print("ALERT failure-then-success user=sara -> investigate now")\nprint("sudo lines:", sum(1 for l in lines if l.startswith("sudo")))',
    quiz: [
      {
        questionAr: "أين تجد محاولات دخول SSH على خادم Debian؟",
        questionEn: "Where do you find SSH logon attempts on a Debian server?",
        optionsAr: [
          "/var/log/auth.log",
          "/etc/passwd",
          "/var/www/html — خيار مطروح للفحص والتحقق",
          "/proc/cpuinfo",
        ],
        optionsEn: [
          "/var/log/auth.log",
          "/etc/passwd",
          "/var/www/html — an option to examine and verify",
          "/proc/cpuinfo",
        ],
        answer: 0,
        explanationAr:
          "سجل المصادقة auth.log في عائلة Debian وsecure في Red Hat.",
        explanationEn:
          "The auth log is auth.log on Debian family and secure on Red Hat.",
      },
      {
        questionAr: "ما ميزة auditd الأساسية؟",
        questionEn: "What is auditd's core advantage?",
        optionsAr: [
          "يرسم رسومًا بيانية ملونة لحركة الشبكة الحية",
          "أحداث دقيقة من النواة بقواعد ملفات وتنفيذ",
          "يستبدل جدار الحماية ويحجب المهاجمين تلقائيًا",
          "يخزن نسخًا احتياطية مشفرة من ملفات النظام",
        ],
        optionsEn: [
          "It draws coloured charts of live network traffic",
          "Precise kernel events with file and execution rules",
          "It replaces the firewall and blocks attackers automatically",
          "It stores encrypted backups of system files",
        ],
        answer: 1,
        explanationAr: "قوته دقة أحداث النواة لملفات وبرامج محددة.",
        explanationEn:
          "Its strength is precise kernel events for specific files and programs.",
      },
      {
        questionAr: "جهاز مصاب مسح سجلاته المحلية. أي شاهد يبقى؟",
        questionEn:
          "An infected device wiped its local logs. Which witness remains?",
        optionsAr: [
          "سجلات الجهاز نفسه بعد المسح الكامل النهائي",
          "ذاكرة الشاشة على مكتب المستخدم المجاور",
          "سجلات تدفق وDNS مركزية على الشبكة",
          "لا شاهد ممكن إطلاقًا بعد أي مسح محلي",
        ],
        optionsEn: [
          "The device's own logs after complete final wiping",
          "Screen memory on the neighbouring user's desk",
          "Central network flow and DNS logs",
          "No possible witness after any local wiping",
        ],
        answer: 2,
        explanationAr: "شهود الشبكة المركزيون مستقلون عن الجهاز المصاب.",
        explanationEn:
          "Central network witnesses are independent of the infected device.",
      },
      {
        questionAr: "لماذا مزامنة NTP شرط كشف؟",
        questionEn: "Why is NTP sync a detection requirement?",
        optionsAr: [
          "تسرّع تشغيل قواعد الكشف على المعالج المركزي دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "تمنع المهاجم من تسجيل الدخول ليلًا نهائيًا",
          "تخفي عناوين الأجهزة عن سجلات الشبكة العامة",
          "بدونها يختل ترتيب الأحداث بين المصادر والتحقيق",
        ],
        optionsEn: [
          "It speeds detection rules on the central processor with no need to check extra data or context ever",
          "It permanently prevents attackers logging on at night",
          "It hides device addresses from public network logs",
          "Without it, event order across sources and investigation breaks",
        ],
        answer: 3,
        explanationAr:
          "انحراف الساعات يعكس تسلسل الهجوم ويضيّع الربط بين المصادر.",
        explanationEn:
          "Clock drift reverses attack sequence and breaks cross-source correlation.",
      },
    ],
  },
];
