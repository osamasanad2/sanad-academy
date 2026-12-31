import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "initial-access-concepts-detection",
    titleAr:
      "مفاهيم الوصول الأولي وكشفه (Initial Access Concepts & Detection): كيف يدخل الخصم وكيف نراه؟",
    titleEn:
      "Initial Access Concepts and Detection: How Adversaries Enter and How We See It",
    summaryAr:
      "الوصول الأولي (Initial Access) تكتيك الدخول الأول لبيئة الهدف: تصيد (Phishing)، حسابات صالحة مسروقة، خدمات مكشوفة. درس مفاهيمي دفاعي: ما الصور الموثقة، ما مصادر بيانات كشفها، وما التخفيفات، دون أي تعليم تنفيذي ضد أهداف حقيقية.",
    summaryEn:
      "Initial Access is the tactic of first entry into a target environment: phishing, stolen valid accounts, exposed services. A defensive conceptual lesson: documented forms, detection data sources, and mitigations, with no operational instruction against real targets.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/tactics/TA0001/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح صور الوصول الأولي الموثقة وأرقام تقنياتها.",
      "ربط كل صورة بمصدر بيانات وإشارة سياقية وتخفيف.",
      "تصميم منطق كشف سياقي واختباره على بيانات وهمية.",
      "قياس محاكاة آمنة: ظهور وتنبيه وزمن وصول لمحلل.",
    ],
    objectivesEn: [
      "Explain documented initial-access forms and technique IDs.",
      "Tie each form to a data source, contextual signal, and mitigation.",
      "Design contextual detection logic and test it on fictional data.",
      "Measure safe emulation: appearance, alert, time to analyst.",
    ],
    explanationAr: [
      "الوصول الأولي (Initial Access) أول موطئ قدم للخصم داخل بيئة الهدف، وهو تكتيك ATT&CK رقم TA0001. الصور الموثقة الأشهر: تصيد (Phishing T1566) رسائل خادعة تحمل مرفقًا أو رابطًا، حسابات صالحة (Valid Accounts T1078) دخول ببيانات مسروقة أو مخمنة يبدو شرعيًا، استغلال خدمة مكشوفة على الإنترنت (Exploit Public-Facing Application T1190)، ووسائط قابلة للإزالة وعلاقات ثقة مع شركاء. فهم الصور مفاهيميًا يكفي لتخطيط محاكاة آمنة وكشفها؛ لا تحتاج ولا يجوز أن تتدرب على تنفيذها ضد أنظمة أو أشخاص حقيقيين خارج مختبرك المصرح.",
      "لماذا يصعب كشف الوصول الأولي؟ لأنه غالبًا يستخدم قنوات شرعية: بريد يصل كل يوم، تسجيل دخول صحيح الشكل، طلب ويب عادي المظهر. الكشف إذن سياقي: رسالة من مرسل جديد بمرفق غير معتاد لدور المستلم، تسجيل دخول من بلد أو جهاز أو وقت شاذ لحساب معروف، طلبات استكشاف متكررة لخدمة مكشوفة قبل طلب غريب. مصادر البيانات: سجلات بوابة البريد، سجلات الهوية وتسجيل الدخول، سجلات جدار الحماية والويب، وتنفيذ العمليات على الطرفيات. قاعدة كشف بلا سياق تولد ضجيجًا، وبسياق جيد تولد تنبيهًا يستحق محللًا.",
      "التخفيف (Mitigation) يسبق الكشف قيمة: مصادقة متعددة العوامل (Multi-Factor Authentication - MFA) تضعف قيمة كلمة مسروقة، تصفية بريد وتدريب إبلاغ يقللان نجاح التصيد، تحديث الخدمات المكشوفة وتقليل سطحها يغلقان أبوابًا، وأقل صلاحية (Least Privilege) يحد أثر أي دخول ناجح. في المحاكاة المصرحة داخل مختبر، تقاس هذه الطبقات بسؤال واحد: هل رُصدت محاولة الدخول المحاكاة الآمنة وتنبه محلل في وقت مفيد، أم مرت صامتة؟ النتيجة تحسن دفاعًا حقيقيًا لا تستعرض مهارة دخول.",
    ],
    explanationEn: [
      "Initial Access is an adversary's first foothold in a target environment, ATT&CK tactic TA0001. The best-documented forms: Phishing (T1566), deceptive messages carrying an attachment or link; Valid Accounts (T1078), entry with stolen or guessed credentials that looks legitimate; Exploit Public-Facing Application (T1190); removable media and trusted partner relationships. Understanding the forms conceptually suffices to plan safe emulation and detection; you neither need nor may practice executing them against real systems or people outside your authorized lab.",
      "Why is initial access hard to detect? Because it usually uses legitimate channels: everyday mail, a correctly shaped logon, an ordinary-looking web request. Detection is therefore contextual: mail from a new sender with an attachment unusual for the recipient's role, a logon from an anomalous country, device, or time for a known account, repeated probing of an exposed service before an odd request. Data sources: mail gateway logs, identity and logon logs, firewall and web logs, endpoint process execution. A context-free detection rule generates noise; with good context it generates an alert worth an analyst.",
      "Mitigation outvalues detection: multi-factor authentication (MFA) weakens a stolen password's value, mail filtering and reporting training reduce phishing success, patching exposed services and shrinking their surface close doors, and least privilege limits any successful entry's impact. In authorized lab emulation these layers are measured by one question: was the safe simulated entry attempt observed and an analyst alerted in useful time, or did it pass silently? The result improves real defense rather than showcasing entry skill.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة إشارات الدخول في السجلات",
          en: "Reading entry signals in logs",
        },
        paragraphs: {
          ar: [
            "مثال مختبر: حساب وهمي يسجل دخولًا ناجحًا من عنوان داخلي جديد في الثالثة فجرًا بعد عشر محاولات فاشلة. كل حدث وحده عادي، لكن اجتماع الفشل المتكرر ثم النجاح ووقت شاذ وجهاز جديد إشارة قوية. هكذا يفكر مهندس الكشف: يربط أحداث الهوية والجهاز والوقت والسلوك المعتاد للحساب، ويختبر قاعدته ببيانات مختبر آمنة قبل اعتمادها.",
            "وثّق لكل صورة وصول أولي في خطتك: مصدر البيانات، الإشارة السياقية، التنبيه المتوقع، ومن يستجيب. إن غاب مصدر بيانات — لا سجلات بوابة بريد مثلًا — فالفجوة نفسها نتيجة تقرير مهمة تسبق أي حديث عن قواعد.",
          ],
          en: [
            "Lab example: a fictional account logs on successfully from a new internal address at 3 a.m. after ten failures. Each event alone is ordinary, but repeated failure then success, anomalous time, and new device together are a strong signal. That is how a detection engineer thinks: joining identity, device, time, and the account's usual behavior, testing the rule on safe lab data before adopting it.",
            "Document per initial-access form in your plan: data source, contextual signal, expected alert, who responds. If a data source is missing — no mail gateway logs, say — the gap itself is an important report finding preceding any rule discussion.",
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
          ar: "محاكاة آمنة للوصول الأولي في مختبر",
          en: "Safe initial-access emulation in a lab",
        },
        paragraphs: {
          ar: [
            "المحاكاة المشروعة هنا قياس كشف لا إثبات اختراق: رسالة اختبار داخلية مصرحة لأجهزة مختبر وهمية، تسجيلات دخول تجريبية بحسابات وهمية بأنماط شاذة مضبوطة، وفحص خدمة مختبر مكشوفة داخليًا. كلها داخل عزلك أو نطاق مكتوب، بهدف واحد: هل تنبه المنظومة؟ لا رسائل لأشخاص حقيقيين دون تصريح صريح يشملهم، ولا لمس لخدمات خارجية.",
            "قِس ثلاث قيم: هل ظهر الحدث في مصدر البيانات؟ هل تحول لتنبيه؟ كم استغرق وصوله لمحلل؟ فجوة في أي قيمة إصلاحها مختلف: تفعيل سجل، كتابة قاعدة، أو تحسين فرز التنبيهات (Triage).",
          ],
          en: [
            "Legitimate emulation here measures detection, not proving intrusion: authorized internal test mail to fictional lab machines, trial logons with fictional accounts in controlled anomalous patterns, and probing an internally exposed lab service. All inside your isolation or written scope, with one goal: does the system alert? No messages to real people without explicit authorization covering them, no touching external services.",
            "Measure three values: did the event appear in the data source? Did it become an alert? How long until it reached an analyst? A gap in each has a different fix: enable a log, write a rule, or improve alert triage.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: تحليل إشارات تسجيل دخول وهمية",
          en: "Safe hands-on lab: analyzing fictional logon signals",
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
            '# تحليل إشارات دخول وهمية في مختبر: فشل متكرر ثم نجاح في وقت شاذ\nevents = [\n    ("lab-user", "fail", 2), ("lab-user", "fail", 2), ("lab-user", "fail", 2),\n    ("lab-user", "success", 3),          # نجاح بعد فشل، فجرًا\n    ("lab-admin", "success", 10),        # نجاح في وقت عمل معتاد\n]\nfrom collections import Counter\nfails = Counter(u for u, r, h in events if r == "fail")\nfor user, result, hour in events:\n    suspicious = result == "success" and (fails[user] >= 3 or hour < 6)\n    print(f"{user} {result} hour={hour} alert={suspicious}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أحداث وهمية: مستخدم و نتيجة وساعة. (2) عدّ الفشل لكل مستخدم. (3-5) لكل حدث: تنبيه إن كان نجاحًا بعد ثلاث محاولات فاشلة فأكثر أو في ساعة فجرية. النتيجة: نجاح lab-user ينبه، ونجاح lab-admin في وقت العمل لا ينبه. هذه منطق كشف سياقي مبسط تختبره على بيانات مختبر قبل أي اعتماد إنتاجي.",
            en: "Line by line: (1) fictional events: user, result, hour. (2) count failures per user. (3-5) per event: alert if success after three or more failures or in early hours. Result: lab-user's success alerts; lab-admin's work-hour success does not. Simplified contextual detection logic to test on lab data before any production adoption.",
          },
          expectedOutput:
            "lab-user fail hour=2 alert=False\nlab-user fail hour=2 alert=False\nlab-user fail hour=2 alert=False\nlab-user success hour=3 alert=True\nlab-admin success hour=10 alert=False",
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
          ar: "جدول قرار: أي إشارة تستحق تنبيهًا؟",
          en: "Decision table: Which signal deserves an alert?",
        },
        headers: {
          ar: ["الإشارة", "الحكم", "السبب"],
          en: ["Signal", "Verdict", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "نجاح بعد فشل متكرر فجرًا",
              "تنبيه فوري",
              "اجتماع سياقات شاذة متعددة",
            ],
            cellsEn: [
              "Success after repeated failures at dawn",
              "Immediate alert",
              "Multiple anomalous contexts combined",
            ],
          },
          {
            cellsAr: [
              "نجاح معتاد وقت العمل من جهاز معروف",
              "تسجيل فقط",
              "سلوك طبيعي موثق للحساب",
            ],
            cellsEn: [
              "Usual work-hour success from known device",
              "Log only",
              "Account's documented normal behavior",
            ],
          },
          {
            cellsAr: [
              "رسالة من مرسل جديد بمرفق غير معتاد",
              "تنبيه وفحص",
              "سياق تصيد محتمل يحتاج تحققًا",
            ],
            cellsEn: [
              "New-sender mail with unusual attachment",
              "Alert and inspect",
              "Possible phishing context needing verification",
            ],
          },
          {
            cellsAr: [
              "طلب ويب واحد عادي لخدمة مكشوفة",
              "تسجيل ومراقبة نمط",
              "وحده لا يعني هجومًا",
            ],
            cellsEn: [
              "One ordinary web request to exposed service",
              "Log and watch pattern",
              "Alone it does not mean attack",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كشف بلا سياق يغرق المحللين",
          en: "Context-free detection drowns analysts",
        },
        body: {
          ar: "تنبيه على كل تسجيل دخول ناجح ضجيج يقتل الثقة بالتنبيهات. اربط الهوية والجهاز والوقت والسلوك المعتاد، وقس معدل الإيجابيات الكاذبة في مختبر قبل الاعتماد.",
          en: "Alerting on every successful logon is noise killing trust in alerts. Join identity, device, time, and usual behavior, and measure false-positive rate in a lab before adoption.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محاكاة تصيد لأشخاص حقيقيين بلا تصريح صريح",
          en: "Phishing simulation against real people without explicit authorization",
        },
        body: {
          ar: "رسائل خادعة لموظفين نشاط حساس قانونيًا وأخلاقيًا ولا يدخل أي نطاق ضمنيًا. مختبر وهمي أو تصريح مكتوب يشمل الأشخاص والغرض والحماية من الإحراج.",
          en: "Deceptive messages to employees are legally and ethically sensitive and never implicitly in scope. Fictional lab, or written authorization covering people, purpose, and protection from embarrassment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقات صور الوصول الأولي",
          en: "Initial-access form cards",
        },
        prompt: {
          ar: "اكتب ثلاث بطاقات: تصيد، حسابات صالحة، خدمة مكشوفة — مصدر بيانات وإشارة سياقية وتخفيف لكل منها.",
          en: "Write three cards: phishing, valid accounts, exposed service — data source, contextual signal, mitigation each.",
        },
        requirements: {
          ar: ["ثلاث بطاقات كاملة", "تخفيف عملي لكل صورة"],
          en: ["Three complete cards", "A practical mitigation per form"],
        },
        hint: {
          ar: "راجع صفحات التقنيات T1566 وT1078 وT1190 في ATT&CK.",
          en: "Review technique pages T1566, T1078, T1190 in ATT&CK.",
        },
        solution: {
          language: "text",
          code: "T1566 تصيد: سجلات بوابة بريد؛ مرسل جديد ومرفق شاذ؛ تصفية وتدريب إبلاغ.\nT1078 حسابات صالحة: سجلات هوية؛ وقت/جهاز شاذ؛ MFA وأقل صلاحية.\nT1190 خدمة مكشوفة: سجلات ويب وجدار؛ استكشاف متكرر؛ تحديث وتقليل سطح مكشوف.",
          explanation: {
            ar: "بطاقات بهذا الشكل تدخل خطة المحاكاة ومصفوفة التغطية مباشرة.",
            en: "Cards like these enter the emulation plan and coverage matrix directly.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة كشف سياقية موسعة",
          en: "Extended contextual detection rule",
        },
        prompt: {
          ar: "وسّع شيفرة المختبر بإشارة جهاز جديد واطبع سبب كل تنبيه.",
          en: "Extend the lab code with a new-device signal and print each alert's reason.",
        },
        requirements: {
          ar: ["سبب مطبوع لكل تنبيه", "لا تنبيه للسلوك المعتاد"],
          en: ["Reason printed per alert", "No alert for usual behavior"],
        },
        hint: {
          ar: "اجمع الأسباب في قائمة واطبعها مع الحدث.",
          en: "Collect reasons in a list and print with the event.",
        },
        solution: {
          language: "python",
          code: "# كشف سياقي بأسباب معلنة\n# حدث وهمي: مستخدم، ساعة، جهاز جديد؟\nevents = [('lab-user',3,True),('lab-admin',10,False)]\nfor user,hour,new_device in events:\n    reasons=[]\n    if hour<6: reasons.append('odd-hour')\n    if new_device: reasons.append('new-device')\n    print(user, 'ALERT', reasons if reasons else 'ok')",
          explanation: {
            ar: "تنبيه lab-user بسببين معلنين، وlab-admin سليم؛ سبب التنبيه يساعد المحلل على الفرز السريع.",
            en: "lab-user alerts with two stated reasons, lab-admin is ok; stated reasons help analysts triage fast.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوصول الأولي صور موثقة: تصيد وحسابات صالحة وخدمات مكشوفة وغيرها.",
      "الكشف سياقي: هوية وجهاز ووقت وسلوك معتاد مجتمعة.",
      "MFA وتصفية البريد والتحديث وأقل صلاحية تخفيفات تسبق الكشف قيمة.",
      "المحاكاة الآمنة تقيس التنبيه في مختبر، لا تستعرض دخولًا حقيقيًا.",
    ],
    takeawaysEn: [
      "Initial access has documented forms: phishing, valid accounts, exposed services, and more.",
      "Detection is contextual: identity, device, time, and usual behavior combined.",
      "MFA, mail filtering, patching, and least privilege outvalue detection.",
      "Safe emulation measures alerting in a lab; it does not showcase real entry.",
    ],
    glossary: [
      {
        term: "Initial Access",
        termAr: "الوصول الأولي",
        definition: {
          ar: "أول موطئ قدم للخصم داخل بيئة الهدف، تكتيك TA0001.",
          en: "An adversary's first foothold in the target environment, tactic TA0001.",
        },
      },
      {
        term: "Phishing",
        termAr: "التصيد",
        definition: {
          ar: "رسائل خادعة تنتحل ثقة لحمل مرفق أو رابط ضار، T1566.",
          en: "Deceptive messages abusing trust to carry a malicious attachment or link, T1566.",
        },
      },
      {
        term: "Valid Accounts",
        termAr: "الحسابات الصالحة",
        definition: {
          ar: "دخول ببيانات مسروقة أو مخمنة يبدو شرعيًا، T1078.",
          en: "Entry with stolen or guessed credentials appearing legitimate, T1078.",
        },
      },
      {
        term: "MFA",
        termAr: "المصادقة متعددة العوامل",
        definition: {
          ar: "إثبات هوية بعاملين فأكثر يضعف قيمة كلمة مسروقة.",
          en: "Identity proof with two or more factors, weakening a stolen password.",
        },
      },
      {
        term: "Triage",
        termAr: "فرز التنبيهات",
        definition: {
          ar: "تصنيف التنبيهات وأولويتها لتصل الخطيرة لمحلل أولًا.",
          en: "Classifying and prioritizing alerts so dangerous ones reach analysts first.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تحليل إشارات دخول وهمية في مختبر: فشل متكرر ثم نجاح في وقت شاذ\nevents = [\n    ("lab-user", "fail", 2), ("lab-user", "fail", 2), ("lab-user", "fail", 2),\n    ("lab-user", "success", 3),          # نجاح بعد فشل، فجرًا\n    ("lab-admin", "success", 10),        # نجاح في وقت عمل معتاد\n]\nfrom collections import Counter\nfails = Counter(u for u, r, h in events if r == "fail")\nfor user, result, hour in events:\n    suspicious = result == "success" and (fails[user] >= 3 or hour < 6)\n    print(f"{user} {result} hour={hour} alert={suspicious}")',
    quiz: [
      {
        questionAr: "أي تقنية تعني دخولًا ببيانات مسروقة؟",
        questionEn: "Which technique means entry with stolen credentials?",
        optionsAr: [
          "T1078 حسابات صالحة",
          "T1566 تصيد، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "T1190 خدمة مكشوفة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "T1041 تسريب، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "T1078 Valid Accounts",
          "T1566 Phishing, in all cases without any exception or later verification",
          "T1190 Exposed service, with no need for documentation, review, measurement, or follow-up at all",
          "T1041 Exfiltration, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr:
          "الحسابات الصالحة T1078 دخول يبدو شرعيًا ببيانات غير مشروعة المصدر.",
        explanationEn:
          "Valid Accounts T1078 is apparently legitimate entry with illegitimately obtained credentials.",
      },
      {
        questionAr: "كشف الوصول الأولي الأقوى يعتمد على:",
        questionEn: "Strongest initial-access detection relies on:",
        optionsAr: [
          "حجم السجلات فقط، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "سياق هوية وجهاز ووقت وسلوك",
          "لون التنبيه، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "حدث واحد منعزل، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Log volume alone, regardless of data source, detection state, or current response time",
          "Identity, device, time, behavior context",
          "Alert color, in all cases without any exception or later verification",
          "One isolated event, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr:
          "اجتماع سياقات شاذة يميز الدخول المشبوه من العمل اليومي.",
        explanationEn:
          "Combined anomalous contexts distinguish suspicious entry from daily work.",
      },
      {
        questionAr: "أقوى تخفيف ضد كلمة مسروقة:",
        questionEn: "Strongest mitigation against a stolen password:",
        optionsAr: [
          "إخفاء صفحة الدخول، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "كلمة أطول فقط، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "مصادقة متعددة العوامل",
          "تغيير الشعار، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "Hiding the logon page, whatever the context, scope, or potential risk level to the organization",
          "Only a longer password, with no need for documentation, review, measurement, or follow-up at all",
          "Multi-factor authentication",
          "Changing the logo, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "عامل ثانٍ يجعل الكلمة وحدها غير كافية للدخول.",
        explanationEn:
          "A second factor makes the password alone insufficient for entry.",
      },
      {
        questionAr: "محاكاة تصيد مشروعة تكون:",
        questionEn: "Legitimate phishing emulation is:",
        optionsAr: [
          "لأي موظف دون علمه",
          "على بريدك الشخصي فقط دائمًا",
          "بلا توثيق",
          "في مختبر وهمي أو بتصريح صريح شامل",
        ],
        optionsEn: [
          "Against any employee unknowingly",
          "Always only on your personal mail",
          "Undocumented",
          "In a fictional lab or with explicit comprehensive authorization",
        ],
        answer: 3,
        explanationAr: "الأشخاص الحقيقيون لا يدخلون نطاقًا ضمنيًا أبدًا.",
        explanationEn: "Real people never enter scope implicitly.",
      },
    ],
  },
  {
    slug: "persistence-concepts-detection",
    titleAr:
      "مفاهيم الاستمرارية وكشفها (Persistence Concepts & Detection): بقاء الخصم بعد إعادة التشغيل",
    titleEn: "Persistence Concepts and Detection: Surviving Reboot and Logoff",
    summaryAr:
      "الاستمرارية (Persistence) تكتيك بقاء الخصم بعد إعادة تشغيل أو تسجيل خروج: تشغيل تلقائي، مهام مجدولة، حسابات جديدة. درس مفاهيمي دفاعي في مصادر كشفها وتخفيفها وقياسها بمحاكاة مختبر آمنة.",
    summaryEn:
      "Persistence is the tactic of surviving reboot or logoff: autostart, scheduled tasks, new accounts. A defensive conceptual lesson on its detection sources, mitigations, and safe lab measurement.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/tactics/TA0003/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح صور الاستمرارية الموثقة وأماكن آثارها القابلة للجرد.",
      "بناء خط أساس ومقارنته بجرد حالي لاكتشاف تغيير شاذ.",
      "ربط أقل صلاحية وإدارة تغيير بمنع الاستمرارية وكشفها.",
      "تنفيذ تمرين مختبر آمن كامل بالحذف والمطابقة والتوثيق.",
    ],
    objectivesEn: [
      "Explain documented persistence forms and where their traces are inventoried.",
      "Build a baseline and compare with current inventory to find anomalous change.",
      "Tie least privilege and change management to preventing and detecting persistence.",
      "Run a complete safe lab exercise with deletion, matching, documentation.",
    ],
    explanationAr: [
      "الاستمرارية (Persistence) تكتيك TA0003: أي آلية تجعل وجود الخصم ينجو من إعادة تشغيل الجهاز أو تسجيل خروج المستخدم أو تغيير كلمة مرور. صور موثقة: تشغيل تلقائي عند الإقلاع أو الدخول (Boot or Logon Autostart Execution T1547)، مهمة مجدولة (Scheduled Task T1053)، إنشاء حساب جديد (Create Account T1136)، وتعديل خدمات أو مفاتيح نظام. فهمها مفاهيميًا يخدم المدافع: كل آلية استمرارية تترك أثرًا في مكان معروف يمكن مراقبته وجرده، وهذا هو جوهر الدرس.",
      "الكشف يبدأ بجرد خط أساس (Baseline): ما مهام الجدولة الشرعية؟ ما برامج التشغيل التلقائي المعتادة؟ ما الحسابات الموجودة ومن أنشأها ومتى؟ ثم مراقبة التغيير: مهمة جديدة بمنشئ غريب، حساب بصلاحية عالية خارج عملية إنشاء معتادة، قيمة تشغيل تلقائي تشير لمسار غير معتاد. مصادر البيانات: سجلات إنشاء الحسابات والمهام والخدمات، جرد دوري يقارن بالأساس، وسجلات طرفيات. الاستمرارية صامتة بطبيعتها، فالكشف الناجح يقارن «ما يجب أن يكون» بـ«ما هو كائن» بانتظام.",
      "التخفيف: أقل صلاحية يمنع أغلب آليات الاستمرارية من الأساس، إدارة تغيير (Change Management) تجعل كل تعديل شرعي موثقًا فيبرز غير الموثق، ومراجعة دورية للحسابات والمهام والخدمات تحذف ما لا مالك له. في مختبرك، المحاكاة الآمنة قياس كشف: أنشئ مهمة مجدولة وهمية وحسابًا تجريبيًا على جهاز مختبرك بنفسك بصفتك مالكه، وراقب هل ظهرا في سجلاتك وتنبيهاتك، ثم احذفهما ووثق. تتعلم الكشف بيدك دون أي تقنية إخفاء أو تجاوز.",
    ],
    explanationEn: [
      "Persistence, tactic TA0003, is any mechanism letting an adversary's presence survive reboot, logoff, or password change. Documented forms: Boot or Logon Autostart Execution (T1547), Scheduled Task (T1053), Create Account (T1136), and modifying services or system keys. Understanding them conceptually serves defenders: every persistence mechanism leaves a trace in a known place that can be monitored and inventoried — the heart of this lesson.",
      "Detection starts with a baseline inventory: what scheduled tasks are legitimate? What autostart programs are usual? What accounts exist, created by whom and when? Then change monitoring: a new task with an odd creator, a high-privilege account outside the usual creation process, an autostart value pointing to an unusual path. Data sources: account, task, and service creation logs; periodic inventory compared to baseline; endpoint logs. Persistence is quiet by nature, so successful detection regularly compares 'what should be' with 'what is'.",
      "Mitigation: least privilege prevents most persistence mechanisms at the root, change management makes every legitimate modification documented so undocumented ones stand out, and periodic review of accounts, tasks, and services removes ownerless items. In your lab, safe emulation measures detection: create a fictional scheduled task and test account on your own lab machine as its owner, watch whether they appear in your logs and alerts, then delete and document. You learn detection hands-on with no hiding or bypass technique.",
    ],
    sections: [
      {
        title: {
          ar: "خط الأساس ثم مراقبة التغيير",
          en: "Baseline, then change monitoring",
        },
        paragraphs: {
          ar: [
            "ابنِ خط أساس مختبرك: قائمة مهام مجدولة وحسابات وبرامج تشغيل تلقائي في الحالة النظيفة بعد اللقطة. احفظها ملفًا مؤرخًا. بعد أي تجربة أو فترة، أعد الجرد وقارن؛ كل عنصر جديد بلا مالك وسبب موثق سؤال تحقيق. هذه المقارنة البسيطة أقوى من أدوات كثيرة غالية إن نُفذت بانضباط.",
            "في بيئة شركة، خط الأساس أصعب بسبب التغيير الشرعي المستمر، لذا تربط إدارة التغيير كل تعديل بتذكرة ومالك. ما لا تذكرة له يستحق سؤالًا، لا اتهامًا فوريًا: قد يكون نسيان توثيق، وقد يكون استمرارية خصم.",
          ],
          en: [
            "Build your lab baseline: scheduled tasks, accounts, and autostart programs in the clean state after snapshot. Save it as a dated file. After any experiment or period, re-inventory and compare; every new ownerless, unjustified item is an investigation question. This simple comparison beats many expensive tools if done with discipline.",
            "In a company, baselines are harder due to constant legitimate change, so change management ties each modification to a ticket and owner. Whatever lacks a ticket deserves a question, not instant accusation: it may be forgotten documentation, or adversary persistence.",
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
          ar: "قياس كشف الاستمرارية بأمان",
          en: "Measuring persistence detection safely",
        },
        paragraphs: {
          ar: [
            "تمرين مختبر: على جهازك الافتراضي المعزول، أنشئ حسابًا وهميًا باسم واضح ومهمة مجدولة تجريبية تشغل أمرًا بريئًا ككتابة سطر في ملف. راقب سجلات النظام: هل سُجل الإنشاء؟ هل تنبهت قاعدتك؟ كم استغرق؟ ثم احذف الحساب والمهمة، وأعد الجرد لمطابقة خط الأساس، ووثق النتيجة بلقطة عودة نظيفة.",
            "قِس كما في الوصول الأولي: ظهور في مصدر بيانات، تحول لتنبيه، زمن وصول لمحلل، وإغلاق بالحذف الموثق. فجوة في أي مرحلة إصلاح محدد: تفعيل تدقيق، قاعدة مقارنة أساس، أو مراجعة دورية.",
          ],
          en: [
            "Lab exercise: on your isolated VM, create a clearly named fictional account and a trial scheduled task running an innocent command like writing a line to a file. Watch system logs: was creation recorded? Did your rule alert? How long? Then delete account and task, re-inventory to match baseline, and document with a clean-restore snapshot.",
            "Measure as with initial access: appearance in a data source, conversion to alert, time to analyst, and closure by documented deletion. A gap at any stage has a specific fix: enable auditing, a baseline-comparison rule, or periodic review.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: مقارنة جرد بخط أساس واكتشاف عناصر جديدة",
          en: "Safe hands-on lab: comparing inventory to baseline and finding new items",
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
            '# مقارنة جرد حالي بخط أساس نظيف: عناصر جديدة بلا مالك تستحق تحقيقًا\nbaseline = {"task-backup", "task-update", "acct-lab-admin", "acct-lab-user"}\ncurrent = {"task-backup", "task-update", "acct-lab-admin", "acct-lab-user",\n           "task-unknown-01", "acct-guest-backup"}\nnew_items = sorted(current - baseline)      # ما ظهر ولم يكن في الأساس\nremoved = sorted(baseline - current)        # ما اختفى من الأساس\nprint("new_items=", new_items)\nprint("removed_items=", removed)\nprint("investigate=", len(new_items) > 0)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خط أساس نظيف: مهام وحسابات معروفة. (2) جرد حالي فيه عنصران جديدان. (3) طرح المجموعات يعطي الجديد. (4) طرح معكوس يعطي المختفي. (5-7) طباعة النتيجتين وحكم التحقيق. غيّر الجرد الحالي ليطابق الأساس ولاحظ اختفاء التحقيق: هكذا تعمل مراقبة تغيير الاستمرارية في أبسط صورها الفعالة.",
            en: "Line by line: (1) clean baseline: known tasks and accounts. (2) current inventory with two new items. (3) set difference gives new items. (4) reverse difference gives removed. (5-7) print both and the investigate verdict. Make current match baseline and watch investigation disappear: that is persistence change monitoring in its simplest effective form.",
          },
          expectedOutput:
            "new_items= ['acct-guest-backup', 'task-unknown-01']\nremoved_items= []\ninvestigate= True",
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
          ar: "جدول قرار: عنصر جديد ظهر في الجرد: قرارك؟",
          en: "Decision table: A new item appeared in inventory: your decision?",
        },
        headers: {
          ar: ["الحالة", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مهمة جديدة بتذكرة تغيير ومالك",
              "وثّق وحدّث خط الأساس",
              "تغيير شرعي موثق",
            ],
            cellsEn: [
              "New task with change ticket and owner",
              "Document and update baseline",
              "Documented legitimate change",
            ],
          },
          {
            cellsAr: [
              "حساب عالي الصلاحية بلا مالك",
              "تحقيق فوري واحتواء محتمل",
              "استمرارية محتملة خطيرة",
            ],
            cellsEn: [
              "High-privilege account, no owner",
              "Immediate investigation, possible containment",
              "Possible dangerous persistence",
            ],
          },
          {
            cellsAr: [
              "برنامج تشغيل تلقائي من تحديث معروف",
              "تحقق ووثّق المصدر",
              "شرعي غالبًا لكن يثبت بالمصدر",
            ],
            cellsEn: [
              "Autostart program from known update",
              "Verify and document source",
              "Likely legitimate, proven by source",
            ],
          },
          {
            cellsAr: [
              "عنصر اختفى من خط الأساس",
              "اسأل عن سبب الحذف",
              "قد يخفي عبثًا أو صيانة",
            ],
            cellsEn: [
              "Item vanished from baseline",
              "Ask deletion reason",
              "May hide tampering or maintenance",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "جرد بلا خط أساس موثق",
          en: "Inventory without a documented baseline",
        },
        body: {
          ar: "قائمة اليوم وحدها لا تقول ما الجديد. خط أساس مؤرخ من حالة نظيفة ومراجعة دورية هما ما يحولان الجرد لكشف.",
          en: "Today's list alone cannot say what is new. A dated baseline from a clean state and periodic review turn inventory into detection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ترك عناصر تجريبية في المختبر",
          en: "Leaving trial items in the lab",
        },
        body: {
          ar: "حساب أو مهمة تجريبية منسية تلوث خط أساسك وتشبه استمرارية حقيقية. احذف ووثق وأعد الجرد بعد كل تمرين.",
          en: "A forgotten trial account or task pollutes your baseline and resembles real persistence. Delete, document, and re-inventory after every exercise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خط أساس مختبرك",
          en: "Your lab baseline",
        },
        prompt: {
          ar: "اكتب خط أساس وهميًا: خمسة عناصر شرعية بمالك وسبب، ثم عنصرين مشبوهين وحكمك على كل.",
          en: "Write a fictional baseline: five legitimate items with owner and reason, then two suspicious items and your verdict on each.",
        },
        requirements: {
          ar: ["خمسة عناصر بمالك وسبب", "حكم مبرر للمشبوهين"],
          en: [
            "Five items with owner and reason",
            "Justified verdicts on suspicious items",
          ],
        },
        hint: {
          ar: "المالك والسبب وتذكرة التغيير هي أسئلة التحقيق الثلاثة.",
          en: "Owner, reason, and change ticket are the three investigation questions.",
        },
        solution: {
          language: "text",
          code: "أساس: task-backup (مالك: إدارة أنظمة، نسخ ليلي)، acct-lab-admin (مالك: أنا، إدارة مختبر)...\nمشبوه: acct-guest-backup بلا مالك وصلاحية عالية ← تحقيق فوري.\nمشبوه: task-unknown-01 بلا تذكرة ← سؤال مالك قبل أي حكم.",
          explanation: {
            ar: "الحكم المتدرج بين سؤال وتحقيق فوري نضج مهني لا تردد.",
            en: "Graduated verdicts between question and immediate investigation are professional maturity, not hesitation.",
          },
        },
      },
      {
        title: {
          ar: "مقارنة بمالكين",
          en: "Comparison with owners",
        },
        prompt: {
          ar: "وسّع شيفرة المختبر لتربط كل عنصر جديد بمالك أو غيابه وتطبع أولوية.",
          en: "Extend the lab code tying each new item to an owner or its absence, printing priority.",
        },
        requirements: {
          ar: ["أولوية لكل عنصر جديد", "بلا مالك أولوية أعلى"],
          en: ["Priority per new item", "Ownerless gets higher priority"],
        },
        hint: {
          ar: "قاموس عنصر إلى مالك، وNone يعني بلا مالك.",
          en: "A dict of item to owner; None means ownerless.",
        },
        solution: {
          language: "python",
          code: "# أولوية تحقيق بحسب وجود مالك\nnew_items = {'task-unknown-01': None, 'task-report': 'finance-it'}\nfor item, owner in new_items.items():\n    priority = 'HIGH' if owner is None else 'low'\n    print(item, 'owner=', owner, 'priority=', priority)",
          explanation: {
            ar: "بلا مالك أولوية عالية؛ وجود مالك يحول التحقيق لسؤال توثيق.",
            en: "Ownerless is high priority; an owner turns investigation into a documentation question.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستمرارية بقاء بعد إعادة تشغيل أو خروج، بآليات في أماكن معروفة قابلة للجرد.",
      "الكشف مقارنة خط أساس نظيف بجرد حالي ومراقبة تغيير موثقة.",
      "أقل صلاحية وإدارة تغيير ومراجعة دورية تخفيفات جوهرية.",
      "تمرين المختبر الآمن: إنشاء وهمي، رصد، حذف، مطابقة أساس، توثيق.",
    ],
    takeawaysEn: [
      "Persistence is surviving reboot or logoff via mechanisms in known, inventoried places.",
      "Detection compares a clean baseline with current inventory and documented change.",
      "Least privilege, change management, and periodic review are core mitigations.",
      "Safe lab exercise: fictional creation, observation, deletion, baseline match, documentation.",
    ],
    glossary: [
      {
        term: "Persistence",
        termAr: "الاستمرارية",
        definition: {
          ar: "بقاء وجود الخصم بعد إعادة تشغيل أو تسجيل خروج، TA0003.",
          en: "Adversary presence surviving reboot or logoff, TA0003.",
        },
      },
      {
        term: "Baseline",
        termAr: "خط الأساس",
        definition: {
          ar: "جرد مؤرخ لحالة نظيفة معروفة يقارن به الجرد الحالي.",
          en: "A dated inventory of a known clean state compared against current inventory.",
        },
      },
      {
        term: "Scheduled Task",
        termAr: "المهمة المجدولة",
        definition: {
          ar: "عمل ينفذه النظام تلقائيًا في وقت أو حدث محدد، T1053.",
          en: "Work the system runs automatically at a set time or event, T1053.",
        },
      },
      {
        term: "Change Management",
        termAr: "إدارة التغيير",
        definition: {
          ar: "عملية توثق كل تعديل شرعي بمالك وسبب وتذكرة.",
          en: "A process documenting every legitimate modification with owner, reason, ticket.",
        },
      },
      {
        term: "Autostart",
        termAr: "التشغيل التلقائي",
        definition: {
          ar: "برامج تعمل عند الإقلاع أو تسجيل الدخول تلقائيًا، T1547.",
          en: "Programs running automatically at boot or logon, T1547.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مقارنة جرد حالي بخط أساس نظيف: عناصر جديدة بلا مالك تستحق تحقيقًا\nbaseline = {"task-backup", "task-update", "acct-lab-admin", "acct-lab-user"}\ncurrent = {"task-backup", "task-update", "acct-lab-admin", "acct-lab-user",\n           "task-unknown-01", "acct-guest-backup"}\nnew_items = sorted(current - baseline)      # ما ظهر ولم يكن في الأساس\nremoved = sorted(baseline - current)        # ما اختفى من الأساس\nprint("new_items=", new_items)\nprint("removed_items=", removed)\nprint("investigate=", len(new_items) > 0)',
    quiz: [
      {
        questionAr: "الاستمرارية تعني بقاء الخصم بعد:",
        questionEn: "Persistence means adversary survival after:",
        optionsAr: [
          "إعادة تشغيل أو تسجيل خروج",
          "تغيير الشعار",
          "حذف التقرير",
          "إغلاق المتصفح",
        ],
        optionsEn: [
          "Reboot or logoff",
          "Changing the logo",
          "Deleting the report",
          "Closing the browser",
        ],
        answer: 0,
        explanationAr:
          "آليات الاستمرارية تنجو من الإقلاع والخروج وتغيير كلمة المرور.",
        explanationEn:
          "Persistence mechanisms survive boot, logoff, and password change.",
      },
      {
        questionAr: "أقوى بداية لكشف الاستمرارية:",
        questionEn: "Strongest start for persistence detection:",
        optionsAr: [
          "إيقاف السجلات، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "خط أساس نظيف ومقارنة دورية",
          "أداة غالية جديدة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تنبيه على كل عملية، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Disabling logs, in all cases without any exception or later verification",
          "Clean baseline and periodic comparison",
          "A new expensive tool, whatever the context, scope, or potential risk level to the organization",
          "Alerting on every process, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "معرفة ما يجب أن يكون تجعل الجديد الشاذ ظاهرًا.",
        explanationEn:
          "Knowing what should be makes anomalous new items visible.",
      },
      {
        questionAr: "حساب عالي الصلاحية بلا مالك يستحق:",
        questionEn: "A high-privilege ownerless account deserves:",
        optionsAr: [
          "تجاهلًا، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "ترقية صلاحية، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تحقيقًا فوريًا",
          "نشرًا علنيًا، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Ignoring, with no need for documentation, review, measurement, or follow-up at all",
          "Privilege promotion, in all cases without any exception or later verification",
          "Immediate investigation",
          "Public posting, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "استمرارية محتملة خطيرة حتى يثبت مالك وسبب شرعيان.",
        explanationEn:
          "Possible dangerous persistence until a legitimate owner and reason are proven.",
      },
      {
        questionAr: "تمرين استمرارية آمن في مختبر ينتهي بـ:",
        questionEn: "A safe lab persistence exercise ends with:",
        optionsAr: [
          "تعريض المختبر للإنترنت، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "نسخ الإعداد لشبكة حقيقية، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "ترك الحساب التجريبي، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "حذف ومطابقة خط أساس وتوثيق",
        ],
        optionsEn: [
          "Exposing the lab to the internet, whatever the context, scope, or potential risk level to the organization",
          "Copying settings to a real network, with no need for documentation, review, measurement, or follow-up at all",
          "Leaving the trial account, regardless of data source, detection state, or current response time",
          "Deletion, baseline match, documentation",
        ],
        answer: 3,
        explanationAr: "التنظيف الموثق جزء من التمرين لا خطوة اختيارية.",
        explanationEn:
          "Documented cleanup is part of the exercise, not optional.",
      },
    ],
  },
  {
    slug: "privilege-escalation-concepts",
    titleAr:
      "مفاهيم رفع الصلاحية وكشفه (Privilege Escalation Concepts): من مستخدم عادي إلى مدير",
    titleEn:
      "Privilege Escalation Concepts: From Ordinary User to Administrator",
    summaryAr:
      "رفع الصلاحية (Privilege Escalation) انتقال الخصم من صلاحية محدودة إلى أعلى: استغلال إعداد خاطئ، صلاحيات مفرطة، خدمات ضعيفة. درس مفاهيمي دفاعي في قراءة خريطة الصلاحيات وكشف الشذوذ وتخفيفه بأقل صلاحية.",
    summaryEn:
      "Privilege Escalation is an adversary moving from limited to higher privilege: misconfiguration, excessive permissions, weak services. A defensive conceptual lesson on reading permission maps, detecting anomalies, and mitigating with least privilege.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/tactics/TA0004/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح صور رفع الصلاحية مفاهيميًا وأرقامها دون تنفيذ استغلالي.",
      "رسم خريطة صلاحيات واكتشاف الفائض والطرق غير المباشرة.",
      "تصميم تنبيهات أحداث صلاحية سياقية واختبارها وهميًا.",
      "تطبيق أقل صلاحية وفصل حسابات ومراجعة دورية في مختبر.",
    ],
    objectivesEn: [
      "Explain privilege-escalation forms conceptually with IDs, no exploit execution.",
      "Map privileges and find excess and indirect paths.",
      "Design contextual privilege-event alerts and test them fictionally.",
      "Apply least privilege, account separation, and periodic review in a lab.",
    ],
    explanationAr: [
      "رفع الصلاحية (Privilege Escalation) تكتيك TA0004: انتقال من حساب أو عملية محدودة إلى صلاحية أعلى كمدير نظام أو مسؤول مجال. الصور الموثقة مفاهيميًا: استغلال ثغرة نظام (Exploitation for Privilege Escalation T1068)، إساءة آليات رفع شرعية أو إعدادات خاطئة في صلاحيات ملفات وخدمات (Abuse Elevation Control Mechanism T1548)، أو الوصول لحساب أعلى صلاحية أصلًا (Valid Accounts T1078 بصورة إدارية). الدرس دفاعي: تفهم أين تتراكم الصلاحيات الخطيرة في بيئتك وكيف تراقب تغيرها، دون أي تدريب على استغلال ثغرات أو تجاوز ضوابط في أنظمة حقيقية.",
      "خريطة الصلاحيات (Privilege Map) أداة المدافع الأولى: من يملك صلاحية إدارية على ماذا؟ أي حسابات خدمة (Service Accounts) تعمل بصلاحية مفرطة؟ أي مجموعات تمنح فعليًا تحكمًا بالمجال ولو لم يسمها أحد إدارية؟ في Active Directory تتشابك العضويات والصلاحيات الموروثة حتى يملك حساب عادي ظاهريًا طريقًا غير مباشر لصلاحية عليا؛ قراءة هذه الخريطة دفاعيًا — كما تفعل أدوات تحليل علاقات مثل BloodHound في سياق تدقيق مصرح — تكشف طرقًا يجب قطعها قبل أن يراها خصم. سنفصل قراءة BloodHound الدفاعية في درس لاحق.",
      "الكشف يراقب أحداث الصلاحية: إضافة عضو لمجموعة إدارية، منح حق حساس، تشغيل عملية بصلاحية مرتفعة من سياق غريب، تغيير صلاحيات ملف أو خدمة حساسة. التخفيف أعمق: أقل صلاحية (Least Privilege) مبدأ أن كل حساب وعملية يملكان فقط ما يحتاجانه، حسابات إدارية منفصلة عن حسابات العمل اليومي، إدارة صلاحيات مميزة (Privileged Access Management - PAM) بخزنة وجلسات مؤقتة، ومراجعة دورية تحذف الصلاحيات المنسية. كل صلاحية زائدة طريق محتمل؛ تقليصها تقليص لسطح الهجوم كله.",
    ],
    explanationEn: [
      "Privilege Escalation, tactic TA0004, is moving from a limited account or process to higher privilege such as system or domain administrator. Documented forms conceptually: Exploitation for Privilege Escalation (T1068), Abuse Elevation Control Mechanism (T1548) via legitimate elevation or misconfigured file and service permissions, or reaching an already higher-privilege account (Valid Accounts T1078, administrative form). This lesson is defensive: understand where dangerous privileges accumulate in your environment and how to monitor their change, with no training in exploiting flaws or bypassing controls on real systems.",
      "The privilege map is the defender's first tool: who holds administrative privilege over what? Which service accounts run with excessive privilege? Which groups effectively grant domain control though nobody calls them administrative? In Active Directory, memberships and inherited permissions interweave until an apparently ordinary account holds an indirect path to high privilege; reading this map defensively — as relationship-analysis tools like BloodHound do in authorized audit contexts — reveals paths to cut before an adversary sees them. We detail defensive BloodHound reading in a later lesson.",
      "Detection monitors privilege events: adding a member to an administrative group, granting a sensitive right, a process running elevated from an odd context, permission changes on sensitive files or services. Mitigation is deeper: least privilege — every account and process holds only what it needs; separate administrative accounts from daily work accounts; privileged access management (PAM) with vaulting and temporary sessions; periodic review removing forgotten privileges. Every excess privilege is a potential path; shrinking them shrinks the whole attack surface.",
    ],
    sections: [
      {
        title: {
          ar: "رسم خريطة صلاحيات مختبرك",
          en: "Mapping your lab's privileges",
        },
        paragraphs: {
          ar: [
            "في مختبرك الوهمي، اسرد الحسابات والمجموعات وصلاحيات كل منها في جدول: من إداري؟ من يستطيع تغيير عضوية مجموعة إدارية؟ أي حساب خدمة يعمل بصلاحية عليا ولماذا؟ ستفاجأ غالبًا بصلاحيات منحتها أثناء البناء ونسيتها. احذف ما لا مبرر له، ووثق الباقي بمالك وسبب، واجعل الجدول خط أساس صلاحيات يقارن دوريًا.",
            "اسأل عن كل صلاحية عليا ثلاثة أسئلة: هل يحتاجها صاحبها فعلًا؟ هل توجد بدائل أقل؟ هل نراقب استخدامها بتنبيه؟ صلاحية لا تجيب عن الثلاثة مرشحة تقليص أو مراقبة مشددة.",
          ],
          en: [
            "In your fictional lab, list accounts, groups, and each one's privileges in a table: who is administrative? Who can change an administrative group's membership? Which service account runs highly privileged and why? You will likely be surprised by privileges granted during building and forgotten. Remove unjustified ones, document the rest with owner and reason, and make the table a privilege baseline compared periodically.",
            "Ask three questions of every high privilege: does its holder truly need it? Is there a lesser alternative? Do we monitor its use with alerts? A privilege failing all three is a candidate for reduction or strict monitoring.",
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
          ar: "أحداث صلاحية تستحق تنبيهًا",
          en: "Privilege events deserving alerts",
        },
        paragraphs: {
          ar: [
            "أمثلة سياقية: إضافة حساب لمجموعة إدارية خارج نافذة تغيير موثقة، منح حق نسخ احتياطي أو تصحيح (Debug) لحساب عادي، خدمة جديدة تعمل بصلاحية نظام بمنشئ غير معتاد. كل حدث يربط بمن فعل، ومتى، وهل توجد تذكرة تغيير. تنبيه بلا سياق تغيير يغرق؛ وسياق كامل يجعل القرار دقائق.",
            "في تمرين مختبر آمن: بصفتك مالك مختبرك، أضف حسابًا وهميًا لمجموعة ذات صلاحية، راقب سجل الحدث وتنبيهك، ثم أزله ووثق ومطابق خط الأساس. تتعلم شكل الأثر الدفاعي دون أي تجاوز ضوابط.",
          ],
          en: [
            "Contextual examples: adding an account to an administrative group outside a documented change window, granting backup or debug rights to an ordinary account, a new service running as system with an unusual creator. Each event ties to who acted, when, and whether a change ticket exists. Context-free alerting drowns; full context makes decisions take minutes.",
            "In a safe lab exercise: as your lab's owner, add a fictional account to a privileged group, watch the event log and your alert, then remove it, document, and match baseline. You learn the defensive trace's shape with no control bypass.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: تحليل خريطة صلاحيات وهمية واكتشاف فائضها",
          en: "Safe hands-on lab: analyzing a fictional privilege map and its excess",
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
            '# خريطة صلاحيات وهمية: من يملك ماذا، وأين الفائض عن الحاجة؟\naccounts = [\n    ("lab-user", "user", "user"),\n    ("lab-helpdesk", "admin", "user"),      # يملك إدارية ويحتاج مستخدمًا فقط\n    ("svc-backup", "admin", "service"),     # حساب خدمة بصلاحية عليا\n    ("lab-admin", "admin", "admin"),\n]\nfor name, has, needs in accounts:\n    excess = has == "admin" and needs != "admin"\n    print(f"{name}: has={has} needs={needs} excess={excess}")\nprint("excess_count=", sum(1 for _, h, n in accounts if h == "admin" and n != "admin"))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حسابات وهمية بصلاحية ممنوحة ومحتاجة. (2-4) لكل حساب: فائض إن ملك إدارية واحتاج أقل. (5) عدّ الفائض: حسابان هنا. هذه مراجعة صلاحيات مبسطة؛ في بيئة حقيقية تضاف عضويات مجموعات وصلاحيات موروثة ومالك وسبب لكل منح. قلّص الفائض في مختبرك ووثق قبل وبعد.",
            en: "Line by line: (1) fictional accounts with granted and needed privilege. (2-4) per account: excess if holding admin while needing less. (5) count excess: two here. Simplified privilege review; real environments add group memberships, inherited permissions, owner and reason per grant. Reduce excess in your lab and document before/after.",
          },
          expectedOutput:
            "lab-user: has=user needs=user excess=False\nlab-helpdesk: has=admin needs=user excess=True\nsvc-backup: has=admin needs=service excess=True\nlab-admin: has=admin needs=admin excess=False\nexcess_count= 2",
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
          ar: "جدول قرار: صلاحية عليا ظهرت: قرارك؟",
          en: "Decision table: High privilege appeared: your decision?",
        },
        headers: {
          ar: ["الحالة", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "إضافة لمجموعة إدارية بتذكرة ومالك",
              "وثّق وحدّث الأساس",
              "تغيير شرعي موثق",
            ],
            cellsEn: [
              "Admin-group addition with ticket and owner",
              "Document, update baseline",
              "Documented legitimate change",
            ],
          },
          {
            cellsAr: [
              "إضافة إدارية ليلًا بلا تذكرة",
              "تنبيه وتحقيق فوري",
              "رفع صلاحية محتمل",
            ],
            cellsEn: [
              "Night admin addition, no ticket",
              "Alert and immediate investigation",
              "Possible privilege escalation",
            ],
          },
          {
            cellsAr: [
              "حساب خدمة قديم بصلاحية عليا منسية",
              "قلّص أو عطّل بعد تحقق",
              "فائض صلاحية طريق محتمل",
            ],
            cellsEn: [
              "Old service account, forgotten high privilege",
              "Reduce or disable after verification",
              "Excess privilege is a potential path",
            ],
          },
          {
            cellsAr: [
              "مدير يستخدم حسابه الإداري لبريده اليومي",
              "افصل الحسابات فورًا",
              "خلط يعرض الصلاحية العليا لتصيد",
            ],
            cellsEn: [
              "Admin using admin account for daily mail",
              "Separate accounts now",
              "Mixing exposes high privilege to phishing",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "صلاحيات مفرطة منسية",
          en: "Forgotten excessive privileges",
        },
        body: {
          ar: "كل صلاحية عليا بلا مالك وسبب ومراجعة دورية طريق مفتوح محتمل. جرد وقلّص ووثق، خاصة حسابات الخدمة والمجموعات المتداخلة.",
          en: "Every high privilege without owner, reason, and periodic review is a potential open path. Inventory, reduce, document — especially service accounts and nested groups.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حساب واحد لكل شيء",
          en: "One account for everything",
        },
        body: {
          ar: "استخدام الحساب الإداري للعمل اليومي يعرض أعلى صلاحية لأبسط تصيد. حسابات منفصلة: يومي محدود وإداري عند الحاجة فقط وبمراقبة.",
          en: "Using the admin account for daily work exposes top privilege to simplest phishing. Separate accounts: limited daily, admin only when needed and monitored.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مراجعة صلاحيات مختبر",
          en: "Lab privilege review",
        },
        prompt: {
          ar: "اكتب جدول خمسة حسابات وهمية: ممنوح ومحتاج ومالك وقرار تقليص أو إبقاء مبرر.",
          en: "Write a table of five fictional accounts: granted, needed, owner, and a reduce-or-keep justified decision.",
        },
        requirements: {
          ar: ["خمسة حسابات بقرارات", "مبرر لكل إبقاء عليا"],
          en: [
            "Five accounts with decisions",
            "Justification for each kept high privilege",
          ],
        },
        hint: {
          ar: "اسأل الأسئلة الثلاثة: حاجة؟ بديل أقل؟ مراقبة؟",
          en: "Ask the three questions: need? lesser alternative? monitoring?",
        },
        solution: {
          language: "text",
          code: "lab-helpdesk: ممنوح admin، محتاج user ← تقليص فوري.\nsvc-backup: ممنوح admin، محتاج service محدود ← تقليص ومراقبة.\nlab-admin: ممنوح ومحتاج admin، مالك أنا ← إبقاء مع تنبيه استخدام.\nlab-user وsvc-report: محدودان ← إبقاء ومراجعة دورية.",
          explanation: {
            ar: "قرار لكل حساب بمبرر هو مراجعة صلاحيات حقيقية لا قائمة أسماء.",
            en: "A justified decision per account is a real privilege review, not a name list.",
          },
        },
      },
      {
        title: {
          ar: "كشف تغيير عضوية إدارية",
          en: "Detecting admin membership change",
        },
        prompt: {
          ar: "اكتب شيفرة تقارن عضوية مجموعة إدارية قبل وبعد وتطبع المضافين مع تنبيه.",
          en: "Write code comparing admin group membership before/after, printing additions with an alert.",
        },
        requirements: {
          ar: ["مضافون مطبوعون", "تنبيه عند أي إضافة"],
          en: ["Additions printed", "Alert on any addition"],
        },
        hint: {
          ar: "طرح مجموعات كما في درس الاستمرارية.",
          en: "Set difference as in the persistence lesson.",
        },
        solution: {
          language: "python",
          code: "# كشف إضافة لمجموعة إدارية بمقارنة أساس\nbefore = {'lab-admin'}\nafter = {'lab-admin', 'lab-user'}\nadded = sorted(after - before)\nprint('added_to_admin=', added)\nprint('ALERT' if added else 'ok')",
          explanation: {
            ar: "إضافة واحدة تنبه؛ في بيئة حقيقية يربط التنبيه بمن أضاف وتذكرة التغيير.",
            en: "One addition alerts; in a real environment the alert ties to who added and the change ticket.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رفع الصلاحية انتقال لصلاحية أعلى بصور موثقة وإعدادات خاطئة وفائض منح.",
      "خريطة الصلاحيات تكشف طرقًا غير مباشرة يجب قطعها دفاعيًا.",
      "أقل صلاحية وفصل حسابات وPAM ومراجعة دورية تخفيفات جوهرية.",
      "أحداث عضوية المجموعات الإدارية ومنح الحقوق الحساسة تستحق تنبيهًا سياقيًا.",
    ],
    takeawaysEn: [
      "Privilege escalation is moving to higher privilege via documented forms, misconfiguration, excess grants.",
      "The privilege map reveals indirect paths to cut defensively.",
      "Least privilege, account separation, PAM, and periodic review are core mitigations.",
      "Admin-group membership and sensitive-right grants deserve contextual alerts.",
    ],
    glossary: [
      {
        term: "Privilege Escalation",
        termAr: "رفع الصلاحية",
        definition: {
          ar: "انتقال من صلاحية محدودة إلى أعلى، تكتيك TA0004.",
          en: "Moving from limited to higher privilege, tactic TA0004.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "أقل صلاحية",
        definition: {
          ar: "منح كل حساب وعملية فقط ما يحتاجانه لعملهما.",
          en: "Granting each account and process only what its work needs.",
        },
      },
      {
        term: "Service Account",
        termAr: "حساب الخدمة",
        definition: {
          ar: "حساب تعمل به خدمة أو تطبيق، لا شخص، وصلاحيته يجب أن تكون محدودة.",
          en: "An account a service or app runs as, not a person; its privilege must be limited.",
        },
      },
      {
        term: "PAM",
        termAr: "إدارة الصلاحيات المميزة",
        definition: {
          ar: "خزنة وجلسات مؤقتة ومراقبة لاستخدام الصلاحيات العليا.",
          en: "Vaulting, temporary sessions, and monitoring for high-privilege use.",
        },
      },
      {
        term: "Privilege Map",
        termAr: "خريطة الصلاحيات",
        definition: {
          ar: "رسم من يملك أي صلاحية على ماذا وطرق الوصول غير المباشرة.",
          en: "A map of who holds which privilege over what, and indirect paths.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خريطة صلاحيات وهمية: من يملك ماذا، وأين الفائض عن الحاجة؟\naccounts = [\n    ("lab-user", "user", "user"),\n    ("lab-helpdesk", "admin", "user"),      # يملك إدارية ويحتاج مستخدمًا فقط\n    ("svc-backup", "admin", "service"),     # حساب خدمة بصلاحية عليا\n    ("lab-admin", "admin", "admin"),\n]\nfor name, has, needs in accounts:\n    excess = has == "admin" and needs != "admin"\n    print(f"{name}: has={has} needs={needs} excess={excess}")\nprint("excess_count=", sum(1 for _, h, n in accounts if h == "admin" and n != "admin"))',
    quiz: [
      {
        questionAr: "رفع الصلاحية تكتيكه في ATT&CK:",
        questionEn: "Privilege escalation's ATT&CK tactic:",
        optionsAr: [
          "TA0004 رفع صلاحية",
          "TA0010 تسريب",
          "TA0001 وصول أولي",
          "TA0003 استمرارية",
        ],
        optionsEn: [
          "TA0004 Privilege Escalation",
          "TA0010 Exfiltration",
          "TA0001 Initial Access",
          "TA0003 Persistence",
        ],
        answer: 0,
        explanationAr: "TA0004 هو تكتيك الانتقال لصلاحية أعلى.",
        explanationEn: "TA0004 is the tactic of moving to higher privilege.",
      },
      {
        questionAr: "أقل صلاحية تعني:",
        questionEn: "Least privilege means:",
        optionsAr: [
          "لا صلاحيات لأحد",
          "فقط ما يحتاجه العمل",
          "إدارية للجميع مؤقتًا",
          "صلاحية بلا مراجعة",
        ],
        optionsEn: [
          "No privileges for anyone",
          "Only what the work needs",
          "Admin for everyone temporarily",
          "Privilege without review",
        ],
        answer: 1,
        explanationAr: "منح أدنى كافٍ للعمل يقلص طرق الرفع وأثر أي اختراق.",
        explanationEn:
          "Granting the minimum sufficient shrinks escalation paths and breach impact.",
      },
      {
        questionAr: "حدث يستحق تنبيهًا سياقيًا:",
        questionEn: "An event deserving contextual alert:",
        optionsAr: [
          "قراءة بريد يومي، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "طباعة مستند، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "إضافة ليلية لمجموعة إدارية بلا تذكرة",
          "دخول معتاد وقت العمل، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "Reading daily mail, in all cases without any exception or later verification",
          "Printing a document, whatever the context, scope, or potential risk level to the organization",
          "Night admin-group addition without ticket",
          "Usual work-hour logon, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 2,
        explanationAr: "تغيير صلاحية عليا بلا سياق تغيير موثق إشارة قوية.",
        explanationEn:
          "High-privilege change without documented change context is a strong signal.",
      },
      {
        questionAr: "حساب خدمة بصلاحية عليا منسية:",
        questionEn: "A forgotten high-privilege service account:",
        optionsAr: [
          "يخفى عن الجرد، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "أصل آمن، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "يمنح للجميع، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "فائض يجب تقليصه أو تعطيله بعد تحقق",
        ],
        optionsEn: [
          "Hidden from inventory, with no need for documentation, review, measurement, or follow-up at all",
          "A safe asset, regardless of data source, detection state, or current response time",
          "Granted to everyone, whatever the context, scope, or potential risk level to the organization",
          "Excess to reduce or disable after verification",
        ],
        answer: 3,
        explanationAr: "الصلاحيات المنسية طرق محتملة بلا مالك يراقبها.",
        explanationEn:
          "Forgotten privileges are potential paths with no owner watching.",
      },
    ],
  },
];
