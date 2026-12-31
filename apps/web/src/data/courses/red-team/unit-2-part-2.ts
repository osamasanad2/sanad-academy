import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "lateral-movement-concepts",
    titleAr:
      "مفاهيم الحركة الجانبية وكشفها (Lateral Movement Concepts): التنقل داخل الشبكة",
    titleEn: "Lateral Movement Concepts: Moving Inside the Network",
    summaryAr:
      "الحركة الجانبية (Lateral Movement) تنقل الخصم من جهاز لآخر داخل البيئة بحثًا عن هدف أثمن. درس مفاهيمي دفاعي: خدمات عن بعد موثقة، تجزئة شبكة، كشف تسجيلات دخول شاذة بين الأجهزة، وقياس آمن في مختبر.",
    summaryEn:
      "Lateral Movement is an adversary moving machine to machine inside the environment seeking a richer objective. A defensive conceptual lesson: documented remote services, network segmentation, detecting anomalous machine-to-machine logons, and safe lab measurement.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/tactics/TA0008/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح الحركة الجانبية وصورها الموثقة مفاهيميًا.",
      "تصميم تجزئة بمناطق وتدفقات موثقة وحظر افتراضي.",
      "كشف علاقات جديدة وسرعة تنقل حسابات من بيانات وهمية.",
      "ربط أسرار فريدة وأقل صلاحية بقطع طرق التنقل.",
    ],
    objectivesEn: [
      "Explain lateral movement and documented forms conceptually.",
      "Design segmentation with zones, documented flows, default-deny.",
      "Detect new relationships and account speed from fictional data.",
      "Tie unique secrets and least privilege to cutting movement paths.",
    ],
    explanationAr: [
      "الحركة الجانبية (Lateral Movement) تكتيك TA0008: بعد موطئ قدم أول، يتنقل الخصم داخل البيئة من جهاز لآخر لأن الهدف الثمين — خادم بيانات أو متحكم مجال — نادرًا يكون أول جهاز يصله. الصور الموثقة مفاهيميًا: خدمات عن بعد شرعية (Remote Services T1021) كإدارة عن بعد ومشاركة ملفات إدارية، حسابات صالحة تنتقل بين الأجهزة (T1078)، ووسائط أو محتوى مشترك. الدرس دفاعي بالكامل: تفهم لماذا يجب ألا تستطيع محطة عمل عادية الوصول لكل خادم، وكيف ترصد تنقلًا شاذًا في السجلات، دون أي تدريب تنفيذي على تنقل في شبكات حقيقية.",
      "التجزئة (Segmentation) هي التخفيف الأقوى: تقسيم الشبكة لمناطق — محطات عمل، خوادم تطبيقات، بيانات، إدارة — بقواعد تسمح فقط بتدفقات عمل موثقة. محطة موظف لا تحتاج إدارة خادم قاعدة بيانات عن بعد؛ حظر ذلك افتراضيًا يقطع طرق حركة جانبية كاملة حتى لو اختُرق جهاز. ويكملها جدار حماية داخلي، وحسابات إدارية محلية فريدة لكل جهاز حتى لا يفتح سر واحد كل الأبواب، وأقل صلاحية شبكية كما هي على الحسابات.",
      "الكشف يراقب علاقات الأجهزة: تسجيل دخول إداري من محطة عمل لخادم لم تتصل به من قبل، حساب واحد يظهر على أجهزة كثيرة في وقت قصير، اتصالات إدارة عن بعد خارج نوافذ صيانة موثقة. مصادر البيانات: سجلات مصادقة مركزية، سجلات جدران داخلية، وبيانات تدفق شبكة (Network Flow). في مختبرك المعزول، تمرين آمن: سجل دخولًا تجريبيًا بحساب وهمي من جهاز مختبر لآخر بصفتك المالك، وراقب أثره في سجلاتك وتنبيهك، ثم وثق وقارن بسلوك معتاد. تقيس رؤية المدافع لا مهارة تنقل.",
    ],
    explanationEn: [
      "Lateral Movement, tactic TA0008: after a first foothold, an adversary moves machine to machine inside the environment because the rich objective — a data server or domain controller — is rarely the first machine reached. Documented forms conceptually: legitimate Remote Services (T1021) such as remote administration and administrative file sharing, Valid Accounts moving between machines (T1078), and shared media or content. This lesson is fully defensive: understand why an ordinary workstation must not reach every server, and how to spot anomalous movement in logs, with no operational training in moving through real networks.",
      "Segmentation is the strongest mitigation: dividing the network into zones — workstations, application servers, data, management — with rules allowing only documented business flows. An employee workstation does not need remote administration of a database server; denying that by default cuts whole lateral paths even if one machine is compromised. Internal firewalls complement it, plus unique local administrative accounts per machine so one secret does not open every door, and least privilege on the network as on accounts.",
      "Detection watches machine relationships: an administrative logon from a workstation to a server it never contacted, one account appearing on many machines in a short time, remote-administration connections outside documented maintenance windows. Data sources: central authentication logs, internal firewall logs, network flow data. In your isolated lab, a safe exercise: trial-logon with a fictional account from one lab machine to another as owner, watch its trace in your logs and alert, then document and compare with usual behavior. You measure defender visibility, not movement skill.",
    ],
    sections: [
      {
        title: {
          ar: "تجزئة تمنع قبل أن تكشف",
          en: "Segmentation prevents before it detects",
        },
        paragraphs: {
          ar: [
            "ارسم مناطق مختبرك أو منظمة وهمية: محطات، تطبيقات، بيانات، إدارة. لكل تدفق بين منطقتين اكتب مبرر عمل: من يحتاج ماذا ولماذا؟ ما لا مبرر له يُحظر افتراضيًا. ستلاحظ أن أغلب طرق الحركة الجانبية المتخيلة تمر بتدفقات لا يحتاجها العمل أصلًا؛ إغلاقها أرخص من مراقبتها للأبد.",
            "التجزئة الدقيقة جدًا تعقد الإدارة وتكسر عملًا شرعيًا، فابدأ بمناطق قليلة واضحة وقواعد موثقة وراجع الحظر المكسور مع أصحاب العمل. أمن يعطل العمل يُتجاوز؛ أمن مصمم مع العمل يدوم.",
          ],
          en: [
            "Draw zones for your lab or a fictional organization: workstations, applications, data, management. For each flow between zones write a business justification: who needs what and why? Whatever lacks justification is denied by default. Most imagined lateral paths pass through flows the business never needed; closing them is cheaper than monitoring them forever.",
            "Overly fine segmentation complicates management and breaks legitimate work, so start with few clear zones and documented rules, reviewing broken flows with business owners. Security that breaks work gets bypassed; security designed with the business endures.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "علاقات أجهزة شاذة في السجلات",
          en: "Anomalous machine relationships in logs",
        },
        paragraphs: {
          ar: [
            "ابنِ خط أساس علاقات: أي محطة تتصل إداريًا بأي خادم عادة، وأي حساب يظهر أين. ثم تنبيه على علاقة جديدة تمامًا خاصة نحو مناطق بيانات أو إدارة، وحساب يتنقل بسرعة غير بشرية بين أجهزة. السياق يحسم: نافذة صيانة موثقة بمهندس معروف تختلف عن حساب مستخدم عادي يزور خوادم ليلًا.",
            "في مختبرك، سجل علاقات أجهزتك الثلاثة المعتادة، ثم نفذ اتصالًا تجريبيًا جديدًا بصفتك المالك وراقب هل ميزه منطق كشفك علاقة جديدة. وثق النتيجة وحدّث الأساس أو أصلح القاعدة.",
          ],
          en: [
            "Build a relationship baseline: which workstation usually administers which server, which account appears where. Then alert on a wholly new relationship, especially toward data or management zones, and an account moving at inhuman speed between machines. Context decides: a documented maintenance window with a known engineer differs from an ordinary user account visiting servers at night.",
            "In your lab, record your three machines' usual relationships, then make a new trial connection as owner and see whether your detection logic flagged a new relationship. Document the result and update baseline or fix the rule.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: اكتشاف علاقات أجهزة جديدة شاذة",
          en: "Safe hands-on lab: detecting anomalous new machine relationships",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كشف علاقات جديدة: اتصالات إدارية وهمية مقارنة بخط أساس علاقات\nbaseline = {("ws-01", "app-01"), ("admin-ws", "db-01")}\nobserved = [("ws-01", "app-01"), ("ws-01", "db-01"), ("admin-ws", "db-01")]\nfor src, dst in observed:\n    known = (src, dst) in baseline\n    print(f"{src} -> {dst}: {\'known\' if known else \'NEW RELATIONSHIP - investigate\'}")\nprint("new_count=", sum(1 for p in observed if p not in baseline))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خط أساس علاقات إدارية معتادة بين أجهزة وهمية. (2) علاقات مرصودة فيها واحدة جديدة: محطة عادية نحو قاعدة بيانات. (3-5) طباعة حكم كل علاقة. (6) عدّ الجديد: واحدة. هذه نواة كشف حركة جانبية: علاقة جديدة نحو منطقة حساسة تستحق تحقيقًا سياقيًا لا اتهامًا فوريًا.",
            en: "Line by line: (1) baseline of usual administrative machine relationships, fictional. (2) observed relationships with one new: ordinary workstation to database. (3-5) print each verdict. (6) count new: one. This is lateral-movement detection's core: a new relationship toward a sensitive zone deserves contextual investigation, not instant accusation.",
          },
          expectedOutput:
            "ws-01 -> app-01: known\nws-01 -> db-01: NEW RELATIONSHIP - investigate\nadmin-ws -> db-01: known\nnew_count= 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: علاقة جهاز جديدة ظهرت: قرارك؟",
          en: "Decision table: A new machine relationship appeared: your decision?",
        },
        headers: {
          ar: ["الحالة", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "محطة عادية نحو خادم بيانات ليلًا",
              "تحقيق فوري",
              "حركة جانبية محتملة لمنطقة حساسة",
            ],
            cellsEn: [
              "Ordinary workstation to data server at night",
              "Immediate investigation",
              "Possible lateral movement to sensitive zone",
            ],
          },
          {
            cellsAr: [
              "مهندس معروف في نافذة صيانة موثقة",
              "وثّق وحدّث الأساس إن تكرر",
              "سياق شرعي كامل",
            ],
            cellsEn: [
              "Known engineer in documented maintenance window",
              "Document; update baseline if recurring",
              "Full legitimate context",
            ],
          },
          {
            cellsAr: [
              "حساب واحد على عشرة أجهزة في دقائق",
              "تنبيه واحتواء محتمل",
              "سرعة غير بشرية لتنقل حساب",
            ],
            cellsEn: [
              "One account on ten machines in minutes",
              "Alert, possible containment",
              "Inhuman account-movement speed",
            ],
          },
          {
            cellsAr: [
              "علاقة معتادة موثقة في الأساس",
              "تسجيل فقط",
              "سلوك طبيعي معروف",
            ],
            cellsEn: [
              "Usual documented baseline relationship",
              "Log only",
              "Known normal behavior",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شبكة مسطحة بلا تجزئة",
          en: "A flat network without segmentation",
        },
        body: {
          ar: "إن استطاعت كل محطة الوصول لكل خادم، فاختراق جهاز واحد يهدد الكل. مناطق قليلة واضحة وتدفقات موثقة وحظر افتراضي لما لا مبرر له.",
          en: "If every workstation can reach every server, one compromised machine threatens all. Few clear zones, documented flows, default-deny for the unjustified.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سر إداري واحد لكل الأجهزة",
          en: "One administrative secret for all machines",
        },
        body: {
          ar: "كلمة إدارية محلية موحدة تفتح كل باب إن سُرقت من جهاز. حسابات إدارية محلية فريدة لكل جهاز وخزنة صلاحيات مميزة.",
          en: "A uniform local admin password opens every door if stolen from one machine. Unique local admin accounts per machine and a privileged vault.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خريطة تجزئة وهمية",
          en: "A fictional segmentation map",
        },
        prompt: {
          ar: "ارسم أربع مناطق وتدفقات مبررة بينها، واذكر تدفقين محظورين وسبب حظرهما.",
          en: "Draw four zones and justified flows between them; name two denied flows and why.",
        },
        requirements: {
          ar: ["أربع مناطق وتدفقات مبررة", "محظوران بمبرر عمل"],
          en: [
            "Four zones, justified flows",
            "Two denied with business rationale",
          ],
        },
        hint: {
          ar: "اسأل لكل تدفق: من يحتاج ماذا ولماذا؟",
          en: "Ask per flow: who needs what and why?",
        },
        solution: {
          language: "text",
          code: "محطات ← تطبيقات: استخدام تطبيق العمل فقط.\nتطبيقات ← بيانات: استعلامات التطبيق فقط.\nإدارة ← الكل: صيانة موثقة بنوافذ.\nمحظور: محطات ← بيانات مباشرة (لا حاجة عمل).\nمحظور: محطات ← إدارة (لا إدارة من أجهزة مستخدمين).",
          explanation: {
            ar: "حظر ما لا مبرر له يقطع طرق حركة جانبية قبل أي كشف.",
            en: "Denying the unjustified cuts lateral paths before any detection.",
          },
        },
      },
      {
        title: {
          ar: "سرعة تنقل حساب",
          en: "Account movement speed",
        },
        prompt: {
          ar: "اكتب شيفرة تعد أجهزة ظهر عليها حساب وهمي في ساعة وتنبه عند تجاوز عتبة.",
          en: "Write code counting machines a fictional account appeared on in an hour, alerting past a threshold.",
        },
        requirements: {
          ar: ["عدّ أجهزة فريدة", "تنبيه عند العتبة"],
          en: ["Unique machine count", "Alert at threshold"],
        },
        hint: {
          ar: "مجموعة أجهزة لكل حساب ثم طولها.",
          en: "A set of machines per account, then its length.",
        },
        solution: {
          language: "python",
          code: "# كشف تنقل حساب سريع بين أجهزة وهمية\nevents = [('lab-user','ws-01'),('lab-user','ws-02'),('lab-user','db-01'),('lab-user','app-01')]\nmachines = {m for u,m in events if u=='lab-user'}\nprint('machines=', sorted(machines), 'count=', len(machines))\nprint('ALERT' if len(machines) >= 4 else 'ok')",
          explanation: {
            ar: "أربعة أجهزة لحساب واحد في ساعة تنبيه سياقي يستحق تحقيقًا.",
            en: "Four machines for one account in an hour is a contextual alert deserving investigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحركة الجانبية تنقل داخلي نحو هدف أثمن، بخدمات وحسابات شرعية غالبًا.",
      "التجزئة بتدفقات موثقة وحظر افتراضي أقوى تخفيف.",
      "كشف العلاقات الجديدة وسرعة تنقل الحسابات سياقيًا من سجلات مصادقة وتدفق.",
      "أسرار إدارية فريدة لكل جهاز تمنع فتح كل الأبواب بسر واحد.",
    ],
    takeawaysEn: [
      "Lateral movement is internal travel toward a richer objective, often via legitimate services and accounts.",
      "Segmentation with documented flows and default-deny is the strongest mitigation.",
      "Detect new relationships and account-movement speed contextually from auth and flow logs.",
      "Unique admin secrets per machine prevent one secret opening every door.",
    ],
    glossary: [
      {
        term: "Lateral Movement",
        termAr: "الحركة الجانبية",
        definition: {
          ar: "تنقل الخصم داخل البيئة من جهاز لآخر نحو هدف أثمن، TA0008.",
          en: "Adversary travel inside the environment machine to machine toward a richer objective, TA0008.",
        },
      },
      {
        term: "Segmentation",
        termAr: "التجزئة",
        definition: {
          ar: "تقسيم الشبكة لمناطق بتدفقات موثقة وحظر افتراضي لغيرها.",
          en: "Dividing the network into zones with documented flows and default-deny otherwise.",
        },
      },
      {
        term: "Remote Services",
        termAr: "الخدمات عن بعد",
        definition: {
          ar: "خدمات شرعية للإدارة أو المشاركة عن بعد، T1021.",
          en: "Legitimate remote administration or sharing services, T1021.",
        },
      },
      {
        term: "Network Flow",
        termAr: "تدفق الشبكة",
        definition: {
          ar: "بيانات من اتصل بمن ومتى وكم، دون محتوى الاتصال.",
          en: "Data on who contacted whom, when, and how much, without content.",
        },
      },
      {
        term: "Flat Network",
        termAr: "الشبكة المسطحة",
        definition: {
          ar: "شبكة بلا تجزئة يستطيع فيها كل جهاز الوصول لكل جهاز.",
          en: "An unsegmented network where every machine can reach every machine.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# كشف علاقات جديدة: اتصالات إدارية وهمية مقارنة بخط أساس علاقات\nbaseline = {("ws-01", "app-01"), ("admin-ws", "db-01")}\nobserved = [("ws-01", "app-01"), ("ws-01", "db-01"), ("admin-ws", "db-01")]\nfor src, dst in observed:\n    known = (src, dst) in baseline\n    print(f"{src} -> {dst}: {\'known\' if known else \'NEW RELATIONSHIP - investigate\'}")\nprint("new_count=", sum(1 for p in observed if p not in baseline))',
    quiz: [
      {
        questionAr: "الحركة الجانبية تكتيكها:",
        questionEn: "Lateral movement's tactic:",
        optionsAr: [
          "TA0008",
          "TA0001، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "TA0003، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "TA0010، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "TA0008",
          "TA0001, whatever the context, scope, or potential risk level to the organization",
          "TA0003, with no need for documentation, review, measurement, or follow-up at all",
          "TA0010, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr: "TA0008 تكتيك التنقل الداخلي نحو هدف أثمن.",
        explanationEn: "TA0008 is internal travel toward a richer objective.",
      },
      {
        questionAr: "أقوى تخفيف للحركة الجانبية:",
        questionEn: "Strongest lateral-movement mitigation:",
        optionsAr: [
          "كلمات أطول فقط، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "تجزئة بتدفقات موثقة وحظر افتراضي",
          "إخفاء أسماء الخوادم، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "شعار أمني، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Only longer passwords, regardless of data source, detection state, or current response time",
          "Segmentation with documented flows, default-deny",
          "Hiding server names, in all cases without any exception or later verification",
          "A security slogan, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr: "قطع التدفقات غير المبررة يغلق طرقًا كاملة قبل الكشف.",
        explanationEn:
          "Cutting unjustified flows closes whole paths before detection.",
      },
      {
        questionAr: "إشارة حركة جانبية قوية:",
        questionEn: "A strong lateral-movement signal:",
        optionsAr: [
          "اجتماع فريق، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "علاقة معتادة موثقة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "محطة عادية تتصل إداريًا بخادم بيانات ليلًا أول مرة",
          "طباعة مستند، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "A team meeting, whatever the context, scope, or potential risk level to the organization",
          "Usual documented relationship, with no need for documentation, review, measurement, or follow-up at all",
          "Ordinary workstation administering a data server at night, first time",
          "Printing a document, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "علاقة جديدة لمنطقة حساسة بسياق شاذ تستحق تحقيقًا فوريًا.",
        explanationEn:
          "A new relationship to a sensitive zone in anomalous context deserves immediate investigation.",
      },
      {
        questionAr: "سر إداري موحد لكل الأجهزة:",
        questionEn: "A uniform admin secret for all machines:",
        optionsAr: [
          "ممارسة ممتازة",
          "يقلل السجلات",
          "يمنع التصيد",
          "خطر يفتح كل الأبواب إن سُرق",
        ],
        optionsEn: [
          "Excellent practice",
          "Reduces logs",
          "Prevents phishing",
          "A danger opening every door if stolen",
        ],
        answer: 3,
        explanationAr: "أسرار فريدة لكل جهاز تحد أثر سرقة واحد.",
        explanationEn: "Unique secrets per machine limit one theft's impact.",
      },
    ],
  },
  {
    slug: "c2-concepts-detection",
    titleAr:
      "مفاهيم القيادة والتحكم وكشفها (C2 Concepts & Detection): قناة الخصم الخفية في حركة عادية",
    titleEn:
      "C2 Concepts and Detection: The Adversary Channel Hidden in Ordinary Traffic",
    summaryAr:
      "القيادة والتحكم (Command and Control - C2) قناة تواصل الخصم مع وجوده داخل البيئة، غالبًا عبر بروتوكولات شرعية كالويب وDNS. درس مفاهيمي دفاعي في إشارات الخروج الشاذة ومراقبة DNS والوكيل وتخفيف قنوات الخروج.",
    summaryEn:
      "Command and Control (C2) is the adversary's channel to their presence inside the environment, often over legitimate protocols like web and DNS. A defensive conceptual lesson on anomalous egress signals, DNS and proxy monitoring, and egress mitigation.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/tactics/TA0011/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح C2 وصوره الموثقة مفاهيميًا دون بناء قنوات.",
      "تحليل إشارات ندرة وانتظام وحجم من بيانات وهمية.",
      "تصميم تضييق خروج وتسجيل وكيل وDNS لمنظمة وهمية.",
      "قياس رؤية الخروج في محاكاة مختبر آمنة.",
    ],
    objectivesEn: [
      "Explain C2 and documented forms conceptually, no channel building.",
      "Analyze rarity, regularity, volume signals from fictional data.",
      "Design egress narrowing and proxy/DNS logging for a fictional organization.",
      "Measure egress visibility in safe lab emulation.",
    ],
    explanationAr: [
      "القيادة والتحكم (Command and Control - C2) تكتيك TA0011: قناة يرسل عبرها الخصم تعليمات لوجوده داخل بيئة الهدف ويتلقى نتائج. الصورة الموثقة الأشهر بروتوكول طبقة تطبيق شرعي (Application Layer Protocol T1071): حركة ويب تبدو تصفحًا، أو DNS — نظام أسماء النطاقات الذي يترجم أسماء المواقع لعناوين — يحمل بيانات في استعلامات تبدو عادية (T1071.004). الدرس دفاعي مفاهيمي: تفهم لماذا الخروج للإنترنت سطح مراقبة حاسم، وما إشاراته الشاذة، دون أي بناء قنوات أو إخفاء حركة.",
      "إشارات C2 سياقية وإحصائية: جهاز يتصل بوجهة نادرة لا تزورها بقية الأجهزة، اتصالات دورية منتظمة كالنبض (Beaconing) بفواصل ثابتة لا تشبه تصفح بشر، استعلامات DNS طويلة أو كثيرة لنطاق واحد، حجم خروج غير متناسب مع دور الجهاز. لا إشارة وحدها حكم؛ اجتماع ندرة وانتظام وحجم شاذ يستحق تحقيقًا. مصادر البيانات: سجلات وكيل الويب (Proxy)، سجلات DNS، جدار حماية الخروج، وبيانات تدفق. منظمة لا تسجل خروجها أعمى عن قناة خصمها الأهم.",
      "التخفيف يضيق قنوات الخروج: خروج إنترنت عبر وكيل مراقب فقط، حظر DNS مباشر من محطات العمل وإلزامها بخادم DNS داخلي مسجل، قوائم وجهات مسموحة للخوادم بحسب عملها، وحظر فئات وجهات خطرة معروفة. كل قناة خروج موثقة ومبررة عمل؛ ما لا مبرر له يُغلق. في المحاكاة الآمنة بمختبر، تقاس الرؤية: اتصالات تجريبية من أجهزة مختبرك لوجهات وهمية داخلية، وهل ظهرت في سجلات وكيل وDNS وتنبيهاتك.",
    ],
    explanationEn: [
      "Command and Control (C2), tactic TA0011, is the channel through which an adversary sends instructions to their presence inside the target environment and receives results. The best-documented form is a legitimate Application Layer Protocol (T1071): web traffic resembling browsing, or DNS — the domain name system translating site names to addresses — carrying data in seemingly ordinary queries (T1071.004). This lesson is defensive and conceptual: understand why internet egress is a critical monitoring surface and its anomalous signals, with no channel building or traffic hiding.",
      "C2 signals are contextual and statistical: a machine contacting a rare destination no other machine visits, periodic regular connections like a heartbeat (beaconing) at fixed intervals unlike human browsing, long or numerous DNS queries to one domain, egress volume disproportionate to the machine's role. No signal alone is a verdict; rarity, regularity, and anomalous volume together deserve investigation. Data sources: web proxy logs, DNS logs, egress firewall, flow data. An organization not logging its egress is blind to its adversary's most important channel.",
      "Mitigation narrows egress channels: internet exit only via a monitored proxy, blocking direct DNS from workstations and forcing a logged internal DNS server, destination allowlists for servers by their work, and blocking known-dangerous destination categories. Every egress channel is documented and business-justified; the unjustified is closed. In safe lab emulation, visibility is measured: trial connections from your lab machines to fictional internal destinations, and whether they appeared in proxy and DNS logs and alerts.",
    ],
    sections: [
      {
        title: {
          ar: "النبض المنتظم مقابل تصفح البشر",
          en: "Regular beaconing vs human browsing",
        },
        paragraphs: {
          ar: [
            "تصفح البشر فوضوي: دفعات ووقفات وقراءات بأحجام متفاوتة. نبض آلي قد يتصل كل ستين ثانية بدقة ساعة لأيام. تحليل الفواصل الزمنية بين اتصالات جهاز لوجهة واحدة يكشف الانتظام الشاذ إحصائيًا، خاصة مع وجهة نادرة. الخصوم المتقدمون يضيفون عشوائية، فلا تعتمد إشارة واحدة؛ اجمع ندرة وانتظامًا وحجمًا ودور جهاز.",
            "في مختبرك، ولّد بيانات اتصال وهمية منتظمة وأخرى بشرية النمط وحللهما برمجيًا كما في مختبر الدرس؛ تتعلم شكل الإشارة دون أي قناة حقيقية.",
          ],
          en: [
            "Human browsing is messy: bursts, pauses, readings of varying sizes. Automated beaconing may connect every sixty seconds with clock precision for days. Analyzing intervals between a machine's connections to one destination reveals anomalous regularity statistically, especially with a rare destination. Advanced adversaries add randomness, so never rely on one signal; combine rarity, regularity, volume, and machine role.",
            "In your lab, generate fictional regular and human-pattern connection data and analyze both in code as in the lesson lab; you learn the signal's shape with no real channel.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "تضييق قنوات الخروج بلا كسر العمل",
          en: "Narrowing egress without breaking work",
        },
        paragraphs: {
          ar: [
            "اجرد خروج منظمة وهمية: أي أجهزة تخرج لأي وجهات ولماذا؟ خوادم تحتاج تحديثات من وجهات معروفة فقط، محطات تخرج عبر وكيل، لا جهاز يحتاج DNS مباشرًا للإنترنت. كل قاعدة خروج بمبرر ومالك ومراجعة؛ الاستثناءات المؤقتة تنتهي بتاريخ لا تعيش للأبد.",
            "راقب بعد التضييق ما انكسر واستمع لأصحاب العمل؛ خروج مصمم مع العمل يدوم، وحظر مفاجئ شامل يدفع الناس لالتفافات أخطر.",
          ],
          en: [
            "Inventory a fictional organization's egress: which machines exit to which destinations and why? Servers need updates from known destinations only, workstations exit via proxy, no machine needs direct internet DNS. Every egress rule has justification, owner, and review; temporary exceptions expire by date, never live forever.",
            "After narrowing, watch what broke and listen to business owners; egress designed with the business endures, while sudden total blocking pushes people to more dangerous workarounds.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: تحليل انتظام اتصالات وهمية واكتشاف نبض",
          en: "Safe hands-on lab: analyzing fictional connection regularity and detecting beaconing",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحليل فواصل اتصال وهمية: انتظام آلي مقابل نمط بشري\nbeacon = [60, 60, 61, 60, 59, 60]        # فواصل شبه ثابتة بالثواني\nhuman = [12, 240, 35, 900, 8, 420]       # فواصل بشرية متفاوتة\ndef spread(values):\n    return max(values) - min(values)     # مدى التفاوت\nfor name, intervals in [("beacon-like", beacon), ("human-like", human)]:\n    print(f"{name}: spread={spread(intervals)}s avg={sum(intervals)/len(intervals):.0f}s")\nprint("suspicious_regularity=", spread(beacon) <= 5)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) فواصل نبض وهمية شبه ثابتة. (2) فواصل بشرية متفاوتة جدًا. (3-4) دالة مدى التفاوت: أكبر ناقص أصغر. (5-6) طباعة المدى والمتوسط لكل نمط: نبض مداه ثانيتان، بشري مداه 892. (7) حكم انتظام مشبوه عند مدى صغير. إشارة واحدة لا تكفي حكمًا؛ اجمعها مع ندرة الوجهة وحجم الخروج ودور الجهاز.",
            en: "Line by line: (1) fictional near-constant beacon intervals. (2) wildly varying human intervals. (3-4) spread function: max minus min. (5-6) print spread and average per pattern: beacon spread 2s, human 892s. (7) suspicious-regularity verdict at small spread. One signal never suffices; combine with destination rarity, egress volume, machine role.",
          },
          expectedOutput:
            "beacon-like: spread=2s avg=60s\nhuman-like: spread=892s avg=269s\nsuspicious_regularity= True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: إشارة خروج ظهرت: قرارك؟",
          en: "Decision table: An egress signal appeared: your decision?",
        },
        headers: {
          ar: ["الحالة", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "نبض منتظم لوجهة نادرة من محطة",
              "تحقيق فوري",
              "اجتماع انتظام وندرة",
            ],
            cellsEn: [
              "Regular beacon to rare destination from workstation",
              "Immediate investigation",
              "Regularity plus rarity combined",
            ],
          },
          {
            cellsAr: [
              "تصفح بشري متفاوت لوجهات معروفة",
              "تسجيل فقط",
              "نمط طبيعي موثق",
            ],
            cellsEn: [
              "Varying human browsing to known destinations",
              "Log only",
              "Documented normal pattern",
            ],
          },
          {
            cellsAr: [
              "استعلامات DNS طويلة كثيرة لنطاق واحد",
              "تحقيق وفحص وجهة",
              "قناة DNS محتملة",
            ],
            cellsEn: [
              "Many long DNS queries to one domain",
              "Investigate, inspect destination",
              "Possible DNS channel",
            ],
          },
          {
            cellsAr: [
              "خادم يخرج لوجهة تحديث موثقة فقط",
              "تسجيل ومراجعة دورية",
              "خروج مبرر ومقيد",
            ],
            cellsEn: [
              "Server exiting only to documented update destination",
              "Log, periodic review",
              "Justified, restricted egress",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خروج غير مسجل",
          en: "Unlogged egress",
        },
        body: {
          ar: "منظمة لا تسجل وكيلها وDNS وخروجها لا ترى قناة خصمها. فعّل التسجيل المركزي واحتفظ به مدة كافية للتحقيق قبل أي قاعدة ذكية.",
          en: "An organization not logging proxy, DNS, and egress cannot see its adversary's channel. Enable central logging with sufficient retention before any clever rule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتماد إشارة نبض واحدة",
          en: "Relying on one beaconing signal",
        },
        body: {
          ar: "عشوائية مضافة تخفي الانتظام، وبرامج شرعية تنبض للتحديث. اجمع ندرة وانتظامًا وحجمًا ودورًا وسياقًا قبل الحكم.",
          en: "Added randomness hides regularity, and legitimate software beacons for updates. Combine rarity, regularity, volume, role, and context before verdict.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جرد خروج وهمي",
          en: "Fictional egress inventory",
        },
        prompt: {
          ar: "اكتب جرد خروج منظمة وهمية: أجهزة ووجهات ومبررات وقناتان يجب إغلاقهما.",
          en: "Write a fictional egress inventory: machines, destinations, justifications, and two channels to close.",
        },
        requirements: {
          ar: ["جرد بمبررات", "قناتان للإغلاق بمبرر"],
          en: ["Inventory with justifications", "Two closures justified"],
        },
        hint: {
          ar: "اسأل لكل خروج: من يحتاج ماذا ولماذا؟",
          en: "Ask per egress: who needs what and why?",
        },
        solution: {
          language: "text",
          code: "محطات ← وكيل ويب مراقب: تصفح عمل.\nخوادم ← وجهات تحديث معروفة فقط.\nالكل ← DNS داخلي مسجل فقط.\nإغلاق: DNS مباشر من محطات (لا حاجة، قناة خفية).\nإغلاق: خروج خادم بيانات للإنترنت (لا مبرر عمل).",
          explanation: {
            ar: "كل خروج مبرر ومسجل أو مغلق؛ هذا هو مبدأ تضييق القنوات.",
            en: "Every egress justified and logged or closed; that is channel narrowing.",
          },
        },
      },
      {
        title: {
          ar: "ندرة وجهة",
          en: "Destination rarity",
        },
        prompt: {
          ar: "اكتب شيفرة تعد أجهزة زارت كل وجهة وهمية وتنبه على وجهة زارها جهاز واحد بحجم كبير.",
          en: "Write code counting machines visiting each fictional destination, alerting on a single-machine high-volume destination.",
        },
        requirements: {
          ar: ["عدّ زوار كل وجهة", "تنبيه ندرة وحجم"],
          en: ["Visitor count per destination", "Rarity-plus-volume alert"],
        },
        hint: {
          ar: "قاموس وجهة إلى مجموعة أجهزة وحجم.",
          en: "Dict of destination to machine set and volume.",
        },
        solution: {
          language: "python",
          code: "# ندرة وجهة مع حجم خروج وهمي\nvisits = {'known-update': {'srv-01','srv-02'}, 'rare-dest': {'ws-01'}}\nvolume = {'known-update': 50, 'rare-dest': 900}\nfor dest, machines in visits.items():\n    alert = len(machines) == 1 and volume[dest] > 500\n    print(dest, 'visitors=', len(machines), 'MB=', volume[dest], 'alert=', alert)",
          explanation: {
            ar: "وجهة نادرة بحجم ضخم من جهاز واحد تنبيه تحقيق سياقي.",
            en: "A rare high-volume destination from one machine is a contextual investigation alert.",
          },
        },
      },
    ],
    takeawaysAr: [
      "C2 قناة خصم عبر بروتوكولات شرعية كالويب وDNS غالبًا.",
      "إشاراته ندرة وجهة وانتظام نبض وحجم شاذ مجتمعة لا منفردة.",
      "تسجيل وكيل وDNS وخروج شرط رؤية لا رفاهية.",
      "تضييق الخروج لقنوات مبررة مسجلة يغلق قنوات خفية.",
    ],
    takeawaysEn: [
      "C2 is an adversary channel usually over legitimate protocols like web and DNS.",
      "Its signals are destination rarity, beacon regularity, anomalous volume combined, not alone.",
      "Proxy, DNS, and egress logging are a visibility condition, not luxury.",
      "Narrowing egress to justified logged channels closes hidden ones.",
    ],
    glossary: [
      {
        term: "Command and Control (C2)",
        termAr: "القيادة والتحكم",
        definition: {
          ar: "قناة تعليمات الخصم لوجوده داخل البيئة وتلقي النتائج، TA0011.",
          en: "The adversary's instruction channel to their in-environment presence, TA0011.",
        },
      },
      {
        term: "Beaconing",
        termAr: "النبض",
        definition: {
          ar: "اتصالات دورية منتظمة من وجود خصم لقناة تحكمه.",
          en: "Periodic regular connections from adversary presence to its control channel.",
        },
      },
      {
        term: "Egress",
        termAr: "الخروج الشبكي",
        definition: {
          ar: "حركة خارجة من البيئة للإنترنت، سطح مراقبة وتضييق حاسم.",
          en: "Traffic leaving the environment to the internet, a critical monitoring surface.",
        },
      },
      {
        term: "Proxy",
        termAr: "الوكيل",
        definition: {
          ar: "وسيط يمر عبره خروج الويب فيسجل ويفحص ويقيد الوجهات.",
          en: "An intermediary web egress passes through for logging, inspection, restriction.",
        },
      },
      {
        term: "DNS",
        termAr: "نظام أسماء النطاقات",
        definition: {
          ar: "مترجم أسماء المواقع لعناوين، وقد يحمل قناة بيانات خفية إن لم يراقب.",
          en: "Translates site names to addresses; can carry a hidden data channel if unmonitored.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تحليل فواصل اتصال وهمية: انتظام آلي مقابل نمط بشري\nbeacon = [60, 60, 61, 60, 59, 60]        # فواصل شبه ثابتة بالثواني\nhuman = [12, 240, 35, 900, 8, 420]       # فواصل بشرية متفاوتة\ndef spread(values):\n    return max(values) - min(values)     # مدى التفاوت\nfor name, intervals in [("beacon-like", beacon), ("human-like", human)]:\n    print(f"{name}: spread={spread(intervals)}s avg={sum(intervals)/len(intervals):.0f}s")\nprint("suspicious_regularity=", spread(beacon) <= 5)',
    quiz: [
      {
        questionAr: "C2 تكتيكه في ATT&CK:",
        questionEn: "C2's ATT&CK tactic:",
        optionsAr: ["TA0011", "TA0008", "TA0003", "TA0001"],
        optionsEn: ["TA0011", "TA0008", "TA0003", "TA0001"],
        answer: 0,
        explanationAr: "TA0011 تكتيك قناة تعليمات الخصم ونتائجها.",
        explanationEn:
          "TA0011 is the adversary instruction-and-results channel tactic.",
      },
      {
        questionAr: "نبض منتظم لوجهة نادرة يعني:",
        questionEn: "Regular beaconing to a rare destination means:",
        optionsAr: [
          "لا شيء يستحق التسجيل، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "إشارة تحقيق قوية باجتماع الانتظام والندرة",
          "تصفحًا بشريًا أكيدًا، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تحديثًا شرعيًا دائمًا، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Nothing worth logging, in all cases without any exception or later verification",
          "A strong investigation signal combining regularity and rarity",
          "Certainly human browsing, whatever the context, scope, or potential risk level to the organization",
          "Always a legitimate update, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "اجتماع الإشارات يبني الحكم لا إشارة واحدة.",
        explanationEn: "Combined signals build the verdict, not one alone.",
      },
      {
        questionAr: "محطات العمل يجب أن تستخدم DNS:",
        questionEn: "Workstations should use DNS via:",
        optionsAr: [
          "أي خادم إنترنت مباشرة",
          "بلا DNS إطلاقًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "خادم داخلي مسجل فقط",
          "خادم الجيران، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Any internet server directly",
          "No DNS at all, in all cases without any exception or later verification",
          "Logged internal server only",
          "Neighbor's server, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "DNS داخلي مسجل يغلق قناة خفية ويمنح رؤية.",
        explanationEn:
          "Logged internal DNS closes a hidden channel and grants visibility.",
      },
      {
        questionAr: "خادم بيانات يخرج للإنترنت بلا مبرر:",
        questionEn: "A data server exiting to internet unjustified:",
        optionsAr: [
          "يزيد الأمان، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "يخفي السجلات، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "ممارسة ممتازة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "قناة يجب إغلاقها",
        ],
        optionsEn: [
          "Increases security, whatever the context, scope, or potential risk level to the organization",
          "Hides logs, with no need for documentation, review, measurement, or follow-up at all",
          "Excellent practice, in all cases without any exception or later verification",
          "A channel to close",
        ],
        answer: 3,
        explanationAr: "كل خروج بلا مبرر عمل قناة محتملة لخصم.",
        explanationEn:
          "Every unjustified egress is a potential adversary channel.",
      },
    ],
  },
  {
    slug: "opsec-visibility-blue-team",
    titleAr:
      "مفاهيم الأمن التشغيلي ورؤية المدافع (OPSEC & Blue-Team Visibility): ماذا يرى كل طرف؟",
    titleEn:
      "OPSEC Concepts and Blue-Team Visibility: What Does Each Side See?",
    summaryAr:
      "الأمن التشغيلي (Operational Security - OPSEC) إدارة ما يكشفه نشاطك من آثار، من منظور دفاعي: فهم ما يراه الفريق الأزرق في السجلات والتنبيهات، ولماذا التوثيق والتنسيق في الاشتباك المصرح أهم من التخفي، وحدود أخلاقية صارمة.",
    summaryEn:
      "Operational Security (OPSEC) is managing what your activity reveals, from a defensive view: understanding what the blue team sees in logs and alerts, why documentation and coordination in authorized engagements matter more than stealth, and strict ethical limits.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/resources/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح OPSEC دفاعيًا وحدوده الأخلاقية الصارمة.",
      "بناء خريطة رؤية واكتشاف فجوات مصادر واحتفاظ وتزامن.",
      "تفسير نتائج عدم كشف بتشخيص: مصدر أو قاعدة أو فرز.",
      "ربط توثيق وتنسيق باحتراف الاشتباك المصرح وسمعته.",
    ],
    objectivesEn: [
      "Explain defensive OPSEC and its strict ethical limits.",
      "Build a visibility map and find source, retention, synchronization gaps.",
      "Interpret non-detection by diagnosis: source, rule, or triage.",
      "Tie documentation and coordination to authorized-engagement professionalism.",
    ],
    explanationAr: [
      "الأمن التشغيلي (Operational Security - OPSEC) مفهوم عسكري الأصل: إدارة المعلومات والآثار التي يكشفها نشاطك لمن يراقب. في سياقنا الدفاعي والمصرح، فهم OPSEC يعني فهم ما يراه المدافع: كل تسجيل دخول واتصال وتغيير يترك أثرًا في سجل ما، وكل أثر إما موثق ومفهوم أو سؤال تحقيق. لا نتعلم هنا إخفاء آثار أو محو سجلات أو تنكرًا لتجاوز كشف في بيئات حقيقية؛ تلك أفعال هجومية خارج نطاق هذا الكورس الأخلاقي. نتعلم قراءة رؤية المدافع لتصميم محاكاة عادلة وقياس كشف صادق.",
      "رؤية الفريق الأزرق (Blue-Team Visibility) طبقات: سجلات هوية وطرفيات وشبكة ووكيل وDNS، أدوات كشف طرفيات (EDR)، تنبيهات قواعد، وفرز محللين في مركز عمليات (SOC). فجوات الرؤية شائعة: أجهزة لا ترسل سجلات، احتفاظ قصير يمحو الدليل قبل التحقيق، ساعات غير متزامنة تفسد ترتيب الأحداث، وتنبيهات بلا سياق تغرق المحلل. قياس هذه الفجوات بصدق هو قيمة المحاكاة الحقيقية؛ فريق أحمر يعلن «لم نُكشف» بينما السجلات لم تكن مفعلة أصلًا يبيع وهمًا.",
      "في الاشتباك المصرح، OPSEC المهني عكس التخفي عن العميل: توثيق زمني كامل لكل إجراء، تنسيق أمني (Deconfliction) مع نقطة موثوقة، احترام نطاق وسلامة، وحذف بيانات اختبار وإفصاح منظم في النهاية. السرية الوحيدة المشروعة هي عن المدافعين العامين أثناء قياس جاهزية متفق عليه، وبعلم قيادة المنظمة ومسؤول أمنها. من يخفي نشاطه عن صاحب التصريح نفسه خان العقد مهما كانت مهارته.",
    ],
    explanationEn: [
      "Operational Security (OPSEC) is a military-origin concept: managing information and traces your activity reveals to watchers. In our defensive, authorized context, understanding OPSEC means understanding what defenders see: every logon, connection, and change leaves a trace in some log, and each trace is either documented and understood or an investigation question. We do not learn hiding traces, wiping logs, or disguise to bypass detection in real environments; those are offensive acts outside this course's ethical scope. We learn reading defender visibility to design fair emulation and honest detection measurement.",
      "Blue-team visibility has layers: identity, endpoint, network, proxy, and DNS logs; endpoint detection (EDR); rule alerts; analyst triage in a SOC. Visibility gaps are common: machines not sending logs, short retention erasing evidence before investigation, unsynchronized clocks corrupting event order, context-free alerts drowning analysts. Honestly measuring these gaps is emulation's real value; a red team announcing 'we were not detected' while logs were never enabled sells illusion.",
      "In an authorized engagement, professional OPSEC is the opposite of hiding from the client: complete timestamped documentation of every action, deconfliction with a trusted contact, respect for scope and safety, test-data deletion, and organized disclosure at the end. The only legitimate secrecy is from general defenders during an agreed readiness measurement, with organization leadership and its security officer aware. Hiding activity from the authorizer themselves betrays the contract, whatever the skill.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة رؤية: أين يظهر كل فعل؟",
          en: "Visibility map: where does each action appear?",
        },
        paragraphs: {
          ar: [
            "لكل خطوة محاكاة مخططة اكتب: أين تظهر؟ سجل هوية؟ طرفية؟ شبكة؟ وكيل؟ هل المصدر مفعّل ويرسل لمركز تجميع؟ هل الاحتفاظ كافٍ؟ هل الساعة متزامنة؟ خريطة رؤية بهذا الشكل تكشف فجوات قبل التنفيذ، وتحول نتيجة «لم يُكشف» من ادعاء لغموض إلى تشخيص دقيق: لا مصدر، أو لا قاعدة، أو لا فرز.",
            "اختبر خريطتك في مختبرك: نفذ أفعالًا بريئة موثقة على أجهزتك — دخول تجريبي، إنشاء ملف، اتصال داخلي — وابحث عن أثر كل فعل في سجلاتك. ما لا تجده فجوة رؤية عندك أنت أولًا.",
          ],
          en: [
            "For each planned emulation step write: where does it appear? Identity log? Endpoint? Network? Proxy? Is the source enabled and forwarding to central collection? Is retention sufficient? Are clocks synchronized? A visibility map like this reveals gaps before execution and turns 'not detected' from a vague claim into precise diagnosis: no source, no rule, or no triage.",
            "Test your map in your lab: perform documented innocent actions on your machines — trial logon, file creation, internal connection — and find each action's trace in your logs. Whatever you cannot find is your own visibility gap first.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "حدود أخلاقية لا تُتجاوز",
          en: "Ethical limits never crossed",
        },
        paragraphs: {
          ar: [
            "لا محو سجلات، لا إخفاء آثار عن صاحب التصريح، لا تنكر ينتحل أشخاصًا حقيقيين، لا نشاط خارج نطاق بحجة الواقعية. تقنيات دفاع مراوغ (Defense Evasion) في ATT&CK تُدرس مفاهيميًا ليعرف المدافع ما يراقبه، لا لتُتدرب تنفيذيًا ضد بيئات حقيقية في هذا الكورس. من يحتاج واقعية أعلى يطلبها في العقد ونطاق مختبر مصرح صراحة، لا يسرقها تجاوزًا.",
            "سمعة الفريق الأحمر رأس ماله: منظمة تثق أنك وثقت كل شيء واحترمت كل حد ستدعوك مجددًا وتمنحك نطاقًا أوسع. تجاوز واحد متهور ينهي علاقة وسمعة مهنة.",
          ],
          en: [
            "No log wiping, no hiding traces from the authorizer, no disguise impersonating real people, no out-of-scope activity excused by realism. Defense Evasion techniques in ATT&CK are studied conceptually so defenders know what to monitor, not practiced operationally against real environments in this course. Whoever needs higher realism requests it in contract and explicitly authorized lab scope; they do not steal it by transgression.",
            "A red team's reputation is its capital: an organization trusting you documented everything and respected every limit will invite you again with wider scope. One reckless transgression ends a relationship and a professional reputation.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: خريطة رؤية وقياس فجوات مصادر بيانات",
          en: "Safe hands-on lab: visibility map and data-source gap measurement",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خريطة رؤية: خطوات محاكاة مخططة ومصادر بياناتها وحالة تفعيلها\nsteps = [\n    ("T1566", "mail-logs", True),\n    ("T1078", "identity-logs", True),\n    ("T1021", "auth-logs", False),   # مصدر غير مفعّل: فجوة رؤية\n    ("T1071", "proxy-logs", True),\n]\nfor tech, source, enabled in steps:\n    print(f"{tech}: {source} enabled={enabled} {\'OK\' if enabled else \'VISIBILITY GAP\'}")\ngaps = sum(1 for _, _, e in steps if not e)\nprint(f"visibility={len(steps)-gaps}/{len(steps)} gaps={gaps}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خطوات مخططة بمصدر بيانات كل منها وحالة تفعيله. (2-3) طباعة حكم كل خطوة. (4) عدّ الفجوات: واحدة هنا. (5) نسبة رؤية 3 من 4. نتيجة «لم تُكشف خطوة T1021» مع مصدر معطل ليست انتصارًا بل فجوة تسجيل يجب إصلاحها أولًا؛ هكذا تُقرأ نتائج المحاكاة بصدق.",
            en: "Line by line: (1) planned steps with data source and enabled state. (2-3) print each verdict. (4) count gaps: one here. (5) visibility 3 of 4. 'T1021 was not detected' with a disabled source is not victory but a logging gap to fix first; that is how emulation results are read honestly.",
          },
          expectedOutput:
            "T1566: mail-logs enabled=True OK\nT1078: identity-logs enabled=True OK\nT1021: auth-logs enabled=False VISIBILITY GAP\nT1071: proxy-logs enabled=True OK\nvisibility=3/4 gaps=1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: نتيجة محاكاة ظهرت: تفسيرك؟",
          en: "Decision table: An emulation result appeared: your interpretation?",
        },
        headers: {
          ar: ["الحالة", "التفسير الصحيح", "السبب"],
          en: ["Situation", "Correct interpretation", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "لم تُكشف خطوة ومصدر بياناتها معطل",
              "فجوة رؤية لا انتصار",
              "لا سجل يعني لا كشف ممكن أصلًا",
            ],
            cellsEn: [
              "Step undetected, its data source disabled",
              "Visibility gap, not victory",
              "No log means no detection possible",
            ],
          },
          {
            cellsAr: [
              "كُشفت خطوة بتنبيه وصل محللًا سريعًا",
              "دفاع يعمل ويقاس زمنه",
              "ظهور وتنبيه وفرز اكتملت",
            ],
            cellsEn: [
              "Step detected, alert reached analyst fast",
              "Working defense, time measured",
              "Appearance, alert, triage complete",
            ],
          },
          {
            cellsAr: [
              "ظهرت في سجل بلا تنبيه",
              "فجوة قاعدة كشف",
              "بيانات موجودة وقاعدة غائبة",
            ],
            cellsEn: [
              "Appeared in log, no alert",
              "Detection-rule gap",
              "Data present, rule absent",
            ],
          },
          {
            cellsAr: [
              "تنبيه غرق بين ألف تنبيه ضجيج",
              "فجوة فرز وسياق",
              "تنبيه بلا أولوية لا يحمي",
            ],
            cellsEn: [
              "Alert drowned among a thousand noise alerts",
              "Triage and context gap",
              "Unprioritized alerting does not protect",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ادعاء عدم كشف بلا فحص رؤية",
          en: "Claiming non-detection without visibility check",
        },
        body: {
          ar: "قبل أي ادعاء، تحقق أن مصادر البيانات مفعلة وترسل ومحتفظ بها وساعاتها متزامنة. غير ذلك وهم يضر العميل وسمعتك.",
          en: "Before any claim, verify data sources are enabled, forwarding, retained, clocks synchronized. Otherwise illusion harming client and your reputation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخفي عن صاحب التصريح",
          en: "Hiding from the authorizer",
        },
        body: {
          ar: "السرية المشروعة عن مدافعين عامين باتفاق قيادة فقط. إخفاء نشاط أو أثر عن نقطة التنسيق الموثوقة خيانة عقد لا مهارة.",
          en: "Legitimate secrecy is only from general defenders by leadership agreement. Hiding activity or traces from the trusted deconfliction contact is contract betrayal, not skill.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خريطة رؤية منظمة وهمية",
          en: "Fictional organization visibility map",
        },
        prompt: {
          ar: "اكتب خريطة رؤية: ست خطوات تقنية بمصدر بيانات وحالة تفعيل واحتفاظ وفجوة واحدة وخطة إصلاحها.",
          en: "Write a visibility map: six technique steps with data source, enabled state, retention, one gap and its fix plan.",
        },
        requirements: {
          ar: ["ست خطوات بمصادر", "فجوة وخطة إصلاح"],
          en: ["Six steps with sources", "A gap and fix plan"],
        },
        hint: {
          ar: "اسأل لكل خطوة: أين تظهر؟ هل المصدر يعمل ويرسل ويحتفظ؟",
          en: "Ask per step: where does it appear? Does the source work, forward, retain?",
        },
        solution: {
          language: "text",
          code: "T1566 بريد: مفعّل، احتفاظ 90 يومًا.\nT1078 هوية: مفعّل، 180 يومًا. T1021 مصادقة: غير مرسل مركزيًا ← فجوة.\nإصلاح: تفعيل إرسال سجلات مصادقة لمركز تجميع واختبار وصولها.\nT1071 وكيل: مفعّل. T1053 مهام: مفعّل جزئيًا. T1041 خروج: مفعّل.",
          explanation: {
            ar: "خريطة رؤية صادقة تحول التقرير من ادعاءات لتشخيص قابل للإصلاح.",
            en: "An honest visibility map turns a report from claims into fixable diagnosis.",
          },
        },
      },
      {
        title: {
          ar: "احتفاظ وساعات",
          en: "Retention and clocks",
        },
        prompt: {
          ar: "اكتب شيفرة تفحص مصادر وهمية: احتفاظ أقل من 30 يومًا أو ساعة غير متزامنة يعد فجوة.",
          en: "Write code checking fictional sources: retention under 30 days or unsynchronized clock counts as a gap.",
        },
        requirements: {
          ar: ["فحص شرطين لكل مصدر", "عدّ فجوات مطبوع"],
          en: ["Two conditions checked per source", "Gap count printed"],
        },
        hint: {
          ar: "فجوة إن نقص الاحتفاظ أو غاب التزامن.",
          en: "Gap if retention short or synchronization absent.",
        },
        solution: {
          language: "python",
          code: "# فحص احتفاظ وتزامن مصادر بيانات وهمية\nsources = [('mail',90,True),('identity',180,True),('auth',7,False),('proxy',60,True)]\nfor name, days, synced in sources:\n    gap = days < 30 or not synced\n    print(name, f'retention={days}d synced={synced}', 'GAP' if gap else 'ok')",
          explanation: {
            ar: "مصدر المصادقة فجوة مزدوجة: احتفاظ قصير وساعة غير متزامنة يفسدان التحقيق.",
            en: "The auth source is a double gap: short retention and unsynchronized clock corrupt investigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OPSEC دفاعيًا فهم ما يراه المدافع، لا إخفاء آثار أو محو سجلات.",
      "الرؤية طبقات: مصادر مفعلة مرسلة محتفظ بها متزامنة وقواعد وفرز.",
      "عدم الكشف مع مصدر معطل فجوة رؤية لا انتصار.",
      "توثيق كامل وتنسيق مع صاحب التصريح قلب الاحتراف والأخلاق.",
    ],
    takeawaysEn: [
      "Defensive OPSEC is understanding defender visibility, not hiding traces or wiping logs.",
      "Visibility is layered: enabled, forwarding, retained, synchronized sources, rules, triage.",
      "Non-detection with a disabled source is a visibility gap, not victory.",
      "Complete documentation and authorizer coordination are professionalism's heart.",
    ],
    glossary: [
      {
        term: "OPSEC",
        termAr: "الأمن التشغيلي",
        definition: {
          ar: "إدارة ما يكشفه نشاطك من آثار لمن يراقب؛ دفاعيًا فهم رؤية المدافع.",
          en: "Managing what your activity reveals to watchers; defensively, understanding defender visibility.",
        },
      },
      {
        term: "Visibility Gap",
        termAr: "فجوة الرؤية",
        definition: {
          ar: "مصدر بيانات غائب أو معطل أو غير مرسل يجعل كشفًا مستحيلًا.",
          en: "A missing, disabled, or non-forwarding data source making detection impossible.",
        },
      },
      {
        term: "Retention",
        termAr: "الاحتفاظ بالسجلات",
        definition: {
          ar: "مدة حفظ السجلات قبل حذفها، يجب أن تكفي للتحقيق المتأخر.",
          en: "How long logs are kept before deletion; must suffice for late investigation.",
        },
      },
      {
        term: "Defense Evasion",
        termAr: "مراوغة الدفاع",
        definition: {
          ar: "تكتيك إخفاء النشاط عن الكشف؛ يدرس مفاهيميًا للمراقبة لا للتنفيذ هنا.",
          en: "Hiding activity from detection; studied conceptually for monitoring, not execution here.",
        },
      },
      {
        term: "SOC",
        termAr: "مركز العمليات الأمنية",
        definition: {
          ar: "فريق يراقب التنبيهات ويفرزها ويستجيب على مدار الساعة غالبًا.",
          en: "A team monitoring, triaging, and responding to alerts, often around the clock.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خريطة رؤية: خطوات محاكاة مخططة ومصادر بياناتها وحالة تفعيلها\nsteps = [\n    ("T1566", "mail-logs", True),\n    ("T1078", "identity-logs", True),\n    ("T1021", "auth-logs", False),   # مصدر غير مفعّل: فجوة رؤية\n    ("T1071", "proxy-logs", True),\n]\nfor tech, source, enabled in steps:\n    print(f"{tech}: {source} enabled={enabled} {\'OK\' if enabled else \'VISIBILITY GAP\'}")\ngaps = sum(1 for _, _, e in steps if not e)\nprint(f"visibility={len(steps)-gaps}/{len(steps)} gaps={gaps}")',
    quiz: [
      {
        questionAr: "OPSEC في هذا الكورس يعني:",
        questionEn: "OPSEC in this course means:",
        optionsAr: [
          "فهم ما يراه المدافع لقياس كشف صادق",
          "تجاوز نطاق بواقعية",
          "محو سجلات بعد نشاط",
          "تنكر بشخص حقيقي",
        ],
        optionsEn: [
          "Understanding defender visibility for honest detection measurement",
          "Exceeding scope for realism",
          "Wiping logs after activity",
          "Disguising as a real person",
        ],
        answer: 0,
        explanationAr:
          "رؤية المدافع وقياسها الصادق جوهر الدرس وحدوده الأخلاقية.",
        explanationEn:
          "Defender visibility and honest measurement are the lesson's core and ethical limit.",
      },
      {
        questionAr: "خطوة لم تُكشف ومصدرها معطل:",
        questionEn: "A step undetected with disabled source:",
        optionsAr: [
          "انتصار فريق أحمر",
          "فجوة رؤية يجب إصلاحها",
          "دليل أمان كامل",
          "خطأ في التقرير فقط",
        ],
        optionsEn: [
          "Red team victory",
          "A visibility gap to fix",
          "Proof of complete security",
          "Only a report typo",
        ],
        answer: 1,
        explanationAr: "لا سجل يعني استحالة كشف، لا تفوق هجومي.",
        explanationEn:
          "No log means detection impossible, not offensive superiority.",
      },
      {
        questionAr: "سرية مشروعة في اشتباك مصرح:",
        questionEn: "Legitimate secrecy in an authorized engagement:",
        optionsAr: [
          "عن الجميع بلا استثناء، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "عن التقرير النهائي، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "عن مدافعين عامين باتفاق قيادة وتنسيق موثوق",
          "عن صاحب التصريح، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "From everyone without exception, in all cases without any exception or later verification",
          "From the final report, whatever the context, scope, or potential risk level to the organization",
          "From general defenders by leadership agreement with trusted deconfliction",
          "From the authorizer, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 2,
        explanationAr: "قيادة ونقطة تنسيق تعرفان الحقيقة دائمًا.",
        explanationEn:
          "Leadership and deconfliction contact always know the truth.",
      },
      {
        questionAr: "احتفاظ سجلات قصير جدًا يضر:",
        questionEn: "Very short log retention harms:",
        optionsAr: [
          "حجم الفريق، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "لون التنبيهات، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "سرعة الشبكة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تحقيقًا متأخرًا بعد محو الدليل",
        ],
        optionsEn: [
          "Team size, with no need for documentation, review, measurement, or follow-up at all",
          "Alert color, regardless of data source, detection state, or current response time",
          "Network speed, whatever the context, scope, or potential risk level to the organization",
          "Late investigation after evidence erasure",
        ],
        answer: 3,
        explanationAr: "دليل يمحى قبل اكتشاف الحادث يجعل التحقيق مستحيلًا.",
        explanationEn:
          "Evidence erased before incident discovery makes investigation impossible.",
      },
    ],
  },
];
