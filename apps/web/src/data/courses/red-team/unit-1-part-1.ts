import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "red-team-vs-pentest-purple-team",
    titleAr:
      "الفريق الأحمر مقابل اختبار الاختراق والفريق البنفسجي (Red Team vs Pentest vs Purple Team): من الصفر",
    titleEn: "Red Team vs Penetration Testing vs Purple Team: From Zero",
    summaryAr:
      "ما الفرق بين الفريق الأحمر (Red Team) الذي يحاكي خصمًا حقيقيًا، واختبار الاختراق (Penetration Test) الذي يبحث عن ثغرات، والفريق البنفسجي (Purple Team) الذي يجمع المهاجم والمدافع للتعلم معًا؟ درس تأسيسي من الصفر المطلق يرسم دورة حياة الاشتباك (Engagement Lifecycle) كاملة ويضع قاعدة التصريح المكتوب قبل كل شيء.",
    summaryEn:
      "What separates a red team emulating a real adversary, a penetration test hunting vulnerabilities, and a purple team where attacker and defender learn together? A from-zero foundation lesson mapping the full engagement lifecycle and placing written authorization before everything.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/resources/getting-started/",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "فضول منظم واستعداد لتدوين ملاحظات في دفتر مختبر.",
    ],
    prerequisitesEn: [
      "No prior background at all: every term is explained in Arabic and English at first use.",
      "Organized curiosity and willingness to keep a lab notebook.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين الفريق الأحمر واختبار الاختراق والفريق البنفسجي والفريق الأزرق من حيث الهدف والمدة والنطاق.",
      "وصف دورة حياة الاشتباك من التصريح والتخطيط حتى التقرير وإعادة الاختبار.",
      "شرح لماذا التصريح المكتوب وقواعد الاشتباك شرط قانوني وأخلاقي لا إجراء شكلي.",
      "اختيار نوع الاشتباك المناسب لهدف منظمة معينة وتبرير الاختيار.",
      "بناء أول خطة اشتباك مختصرة على الورق وحساب تغطيتها برمجيًا.",
    ],
    objectivesEn: [
      "Distinguish red team, penetration test, purple team, and blue team by goal, duration, and scope.",
      "Describe the engagement lifecycle from authorization and planning to reporting and retest.",
      "Explain why written authorization and rules of engagement are a legal and ethical condition, not paperwork.",
      "Choose the right engagement type for a given organizational goal and justify it.",
      "Build a first miniature engagement plan on paper and compute its coverage in code.",
    ],
    explanationAr: [
      "تخيل مؤسسة تريد أن تعرف: «هل نحن آمنون؟» هذا سؤال واسع، والإجابة عنه بطرق مختلفة. اختبار الاختراق (Penetration Testing) يشبه مفتشًا يجرب كل الأبواب والنوافذ في مبنى خلال أسبوعين ويكتب قائمة بما وجده مفتوحًا أو ضعيفًا؛ هدفه اكتشاف أكبر عدد من الثغرات (Vulnerabilities) في نطاق محدد ووقت قصير. الفريق الأحمر (Red Team) يشبه تمثيلية واقعية طويلة: فريق يحاكي خصمًا (Adversary) حقيقيًا بعينه — مثل مجموعة إجرامية تستهدف البنوك — ويحاول تحقيق هدف محدد كالوصول إلى بيانات وهمية مزروعة، دون أن يعلم المدافعون بالتفاصيل، لقياس هل تكتشفه المنظومة وتستجيب في الوقت المناسب. الفرق الجوهري: الاختراق يسأل «ما الثغرات؟» والفريق الأحمر يسأل «هل نكتشف خصمًا حقيقيًا ونوقفه؟».",
      "الفريق الأزرق (Blue Team) هو المدافعون: محللو مركز العمليات الأمنية (Security Operations Center - SOC) ومهندسو الكشف (Detection Engineering) الذين يراقبون السجلات والتنبيهات ويستجيبون. الفريق البنفسجي (Purple Team) ليس فريقًا ثالثًا منفصلًا بالضرورة، بل أسلوب عمل تعاوني: الأحمر ينفذ خطوة محاكاة معلنة، والأزرق يراقب هل ظهرت في أدواته، ثم يجلسان معًا فورًا لتحسين الكشف، خطوة بخطوة. البنفسجي أسرع طريقة لبناء كشف حقيقي، والأحمر الصامت أصدق قياس للجاهزية، واختبار الاختراق أوسع مسح للثغرات؛ والمنظمات الناضجة تستخدم الثلاثة في أوقات مختلفة لا واحدًا بدل الباقي.",
      "كل اشتباك (Engagement) — أي عمل متفق عليه بين فريق الاختبار والمنظمة — يمر بدورة حياة ثابتة: (1) تصريح مكتوب وقواعد اشتباك تحدد النطاق والممنوعات وجهات الاتصال للطوارئ. (2) تخطيط ونمذجة تهديد (Threat Modeling) واختيار خصم لمحاكاته. (3) تنفيذ مضبوط داخل النطاق فقط مع توثيق كل خطوة بوقتها. (4) تنسيق أمني (Deconfliction) حتى لا يُخلط نشاط الاختبار بحادث حقيقي. (5) تقرير تنفيذي وتقني يربط كل نتيجة بأثرها على العمل. (6) معالجة (Remediation) ثم إعادة اختبار (Retest) للتحقق أن الإصلاح نجح فعلًا. من يقفز إلى التنفيذ قبل التصريح والتخطيط لا يمارس أمنًا، بل يعرض نفسه والمنظمة لخطر قانوني وتشغيلي.",
    ],
    explanationEn: [
      "Imagine an organization asking: 'Are we secure?' That is a broad question with different ways to answer it. A penetration test is like an inspector trying every door and window of a building over two weeks, listing what was open or weak; its goal is finding as many vulnerabilities as possible in a defined scope in a short time. A red team is like a long, realistic play: a team emulates one specific real adversary — say a criminal group targeting banks — and tries to reach a defined objective such as planted dummy data, without defenders knowing the details, to measure whether the organization detects and responds in time. The core difference: pentesting asks 'what are the vulnerabilities?' while red teaming asks 'do we detect and stop a real adversary?'",
      "The blue team is the defenders: security operations center (SOC) analysts and detection engineers who watch logs and alerts and respond. A purple team is not necessarily a separate third team but a collaborative way of working: red executes an announced emulation step, blue watches whether it appeared in their tools, then they sit together immediately to improve detection, step by step. Purple is the fastest way to build real detection, silent red is the most honest readiness measure, and pentesting is the broadest vulnerability sweep; mature organizations use all three at different times, not one instead of the others.",
      "Every engagement — agreed work between a testing team and an organization — follows a fixed lifecycle: (1) written authorization and rules of engagement defining scope, prohibitions, and emergency contacts. (2) Planning, threat modeling, and choosing an adversary to emulate. (3) Controlled execution inside scope only, documenting every step with its time. (4) Deconfliction so test activity is never confused with a real incident. (5) Executive and technical reporting tying each finding to business impact. (6) Remediation, then a retest verifying the fix actually worked. Jumping to execution before authorization and planning is not security practice; it exposes you and the organization to legal and operational risk.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح الأنواع الثلاثة بمثال واحد",
          en: "Anatomy of the three types through one example",
        },
        paragraphs: {
          ar: [
            "خذ بنكًا رقميًا صغيرًا. اختبار اختراق سنوي على تطبيقه وشبكته: أسبوعان، نطاق معلن، قائمة ثغرات مرتبة بالخطورة تُصلح وتُعاد. اشتباك فريق أحمر: ستة أسابيع، هدف واحد هو الوصول إلى خادم بيانات وهمي، والمدافعون لا يعرفون التوقيت؛ النتيجة قياس زمن الاكتشاف والاحتواء لا عدد الثغرات. تمرين بنفسجي شهري: يومان، عشر تقنيات محاكاة معلنة واحدة تلو الأخرى، وكل تقنية تنتهي بقاعدة كشف محسنة أو فجوة موثقة. لاحظ أن الأسئلة مختلفة، فلا يصح الحكم على أحدهم بمعايير الآخر.",
            "خطأ شائع: تسمية أي اختبار «فريقًا أحمر» تسويقيًا. اسأل دائمًا أربعة أسئلة: ما الهدف؟ هل المدافعون يعلمون؟ كم المدة؟ وما مقياس النجاح؟ إن كان الهدف قائمة ثغرات في أسبوعين فهو اختبار اختراق مهما سُمي، وإن كان التعاون معلنًا خطوة بخطوة فهو بنفسجي، وإن كان محاكاة خصم بهدف وسرية مضبوطة فهو أحمر.",
          ],
          en: [
            "Take a small digital bank. An annual penetration test on its app and network: two weeks, announced scope, a severity-ranked vulnerability list that gets fixed and retested. A red team engagement: six weeks, one objective — reach a dummy data server — defenders unaware of timing; the result measures detection and containment time, not vulnerability count. A monthly purple exercise: two days, ten announced emulation techniques one by one, each ending in an improved detection rule or a documented gap. Notice the questions differ, so judging one by another's criteria is wrong.",
            "A common error: calling any test a 'red team' for marketing. Always ask four questions: What is the objective? Do defenders know? How long? What is the success metric? If the goal is a vulnerability list in two weeks it is a pentest whatever it is called; if collaboration is announced step by step it is purple; if it is adversary emulation with an objective and controlled secrecy it is red.",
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
          ar: "دورة حياة الاشتباك خطوة بخطوة",
          en: "The engagement lifecycle step by step",
        },
        paragraphs: {
          ar: [
            "قبل التنفيذ: عقد وتصريح موقع من صاحب صلاحية، وقواعد اشتباك تحدد الأنظمة داخل النطاق وخارجه، وساعات العمل المسموحة، والبيانات المحظور لمسها، وخطاب حماية قانونية (Get-Out-of-Jail Letter) يحمله الفريق يثبت أن نشاطه مصرح إن ساءله أحد. أثناء التنفيذ: سجل زمني دقيق لكل إجراء، ونقطة اتصال موثوقة داخل المنظمة تعرف الحقيقة كاملة لفض الاشتباك عند أي إنذار. بعد التنفيذ: إفصاح منظم، وحذف أي بيانات اختبار، وتقرير، وخطة معالجة بمالكين ومواعيد، ثم إعادة اختبار.",
            "السلامة (Safety) جزء من المنهجية لا إضافة: لا تعطيل لخدمات إنتاجية، ولا لمس لبيانات حقيقية حساسة، وأهداف وهمية مزروعة (Canary Data) تثبت الوصول دون تعريض بيانات الناس. الفريق الذي «ينتصر» بكسر خدمة أو تسريب بيانات حقيقية فشل مهنيًا حتى لو نجح تقنيًا.",
          ],
          en: [
            "Before execution: a contract and authorization signed by someone with authority, rules of engagement defining in-scope and out-of-scope systems, allowed hours, data that must never be touched, and a get-out-of-jail letter the team carries proving its activity is authorized if questioned. During execution: a precise timestamped log of every action, and a trusted point of contact inside the organization who knows the full truth for deconfliction at any alarm. After execution: organized disclosure, removal of any test data, a report, a remediation plan with owners and dates, then a retest.",
            "Safety is part of the methodology, not an add-on: no disrupting production services, no touching real sensitive data, and planted canary data that proves access without exposing people's data. A team that 'wins' by breaking a service or leaking real data has failed professionally even if it succeeded technically.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: خطة اشتباك مختصرة وحساب تغطيتها",
          en: "Safe hands-on lab: a miniature engagement plan and its coverage",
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
            '# خطة اشتباك مختصرة: مراحل دورة الحياة وحالة إنجازها (بيانات تخطيط من صنعك)\nphases = [\n    ("authorization", True),   # تصريح مكتوب وقواعد اشتباك\n    ("planning", True),        # تخطيط ونمذجة تهديد\n    ("execution", False),      # تنفيذ داخل النطاق فقط\n    ("deconfliction", False),  # تنسيق حتى لا يُخلط بحادث حقيقي\n    ("reporting", False),      # تقرير تنفيذي وتقني\n    ("retest", False),         # إعادة اختبار بعد المعالجة\n]\ndone = sum(1 for _, ok in phases if ok)  # عدّ المراحل المنجزة\nfor name, ok in phases:\n    print(f"{name}: {\'done\' if ok else \'pending\'}")\nprint(f"progress={done}/{len(phases)} ({done/len(phases):.0%})")\n# قاعدة صارمة: لا تنفيذ قبل اكتمال التصريح\nprint("execution_allowed=", phases[0][1] and phases[1][1])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قائمة مراحل دورة الحياة مع حالة كل مرحلة. (2) عدّ المنجز بجمع واحد عن كل حالة صحيحة. (3-4) طباعة كل مرحلة وحالتها. (5) نسبة التقدم: مرحلتان من ست أي 33%. (6) بوابة أمان برمجية: التنفيذ مسموح فقط إن اكتمل التصريح والتخطيط معًا؛ جرّب جعل authorization قيمة False ولاحظ أن البوابة تغلق مهما كانت بقية المراحل.",
            en: "Line by line: (1) the lifecycle phases with each status. (2) count completed by summing one per true status. (3-4) print each phase and status. (5) progress ratio: two of six, 33%. (6) a programmatic safety gate: execution allowed only if authorization and planning are both complete; try setting authorization to False and watch the gate close regardless of other phases.",
          },
          expectedOutput:
            "authorization: done\nplanning: done\nexecution: pending\ndeconfliction: pending\nreporting: pending\nretest: pending\nprogress=2/6 (33%)\nexecution_allowed= True",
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
          ar: "جدول قرار: أي نوع اشتباك تختار؟",
          en: "Decision table: which engagement type do you choose?",
        },
        headers: {
          ar: ["هدف المنظمة", "الاختيار", "لماذا"],
          en: ["Organizational goal", "Choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "معرفة الثغرات قبل إطلاق منتج",
              "اختبار اختراق",
              "مسح واسع سريع بقائمة قابلة للإصلاح",
            ],
            cellsEn: [
              "Knowing vulnerabilities before a launch",
              "Penetration test",
              "Broad fast sweep with a fixable list",
            ],
          },
          {
            cellsAr: [
              "قياس اكتشاف خصم واقعي والاستجابة له",
              "فريق أحمر",
              "محاكاة هدف وسرية مضبوطة تقيس الجاهزية",
            ],
            cellsEn: [
              "Measuring detection of a realistic adversary",
              "Red team",
              "Objective-driven emulation with controlled secrecy",
            ],
          },
          {
            cellsAr: [
              "بناء قواعد كشف وتحسينها بسرعة",
              "فريق بنفسجي",
              "تعاون معلن خطوة بخطوة يغلق الفجوات فورًا",
            ],
            cellsEn: [
              "Building and improving detection rules fast",
              "Purple team",
              "Announced step-by-step collaboration closes gaps now",
            ],
          },
          {
            cellsAr: [
              "الامتثال لمتطلب تدقيق سنوي",
              "اختبار اختراق موثق",
              "نطاق وتقرير بصيغة يقبلها المدقق",
            ],
            cellsEn: [
              "Meeting an annual audit requirement",
              "Documented pentest",
              "Scope and report in a form auditors accept",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تسمية كل شيء فريقًا أحمر",
          en: "Calling everything a red team",
        },
        body: {
          ar: "التضخيم التسويقي يضلل الإدارة عن ما قيس فعلًا. سمِّ الاشتباك باسمه الحقيقي واذكر هدفه ومقياس نجاحه صراحة في العقد والتقرير.",
          en: "Marketing inflation misleads management about what was actually measured. Name the engagement truthfully and state its objective and success metric explicitly in contract and report.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التنفيذ قبل اكتمال التصريح",
          en: "Executing before authorization is complete",
        },
        body: {
          ar: "موافقة شفهية أو بريد غامض لا يحميك قانونيًا. لا خطوة واحدة قبل توقيع صاحب الصلاحية على النطاق وقواعد الاشتباك وخطاب الحماية.",
          en: "Verbal approval or a vague email does not protect you legally. Not one step before an authorized signer approves scope, rules of engagement, and the protection letter.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صنّف ثلاثة اشتباكات",
          en: "Classify three engagements",
        },
        prompt: {
          ar: "اقرأ ثلاثة أوصاف من صنعك: مسح ثغرات أسبوعين، محاكاة صامتة ستة أسابيع بهدف، جلسة تعاونية معلنة. صنّف كلًا وبرر بأربعة أسئلة الدرس.",
          en: "Write three descriptions of your own: a two-week vulnerability sweep, a silent six-week objective emulation, an announced collaborative session. Classify each and justify with the lesson's four questions.",
        },
        requirements: {
          ar: ["تصنيف وسبب لكل وصف", "ذكر مقياس نجاح كل نوع"],
          en: [
            "A classification and reason per description",
            "Each type's success metric",
          ],
        },
        hint: {
          ar: "اسأل: الهدف؟ علم المدافعين؟ المدة؟ مقياس النجاح؟",
          en: "Ask: objective? defender knowledge? duration? success metric?",
        },
        solution: {
          language: "text",
          code: "1) أسبوعان وقائمة ثغرات = اختبار اختراق؛ نجاحه تغطية وإصلاح.\n2) ستة أسابيع صامتة بهدف = فريق أحمر؛ نجاحه زمن الاكتشاف والاحتواء.\n3) تعاون معلن = بنفسجي؛ نجاحه قواعد كشف محسنة وفجوات موثقة.",
          explanation: {
            ar: "التبرير بالأسئلة الأربعة يجعل التصنيف قابلًا للدفاع أمام إدارة أو مدقق.",
            en: "Justifying with the four questions makes the classification defensible to management or an auditor.",
          },
        },
      },
      {
        title: {
          ar: "بوابة تصريح برمجية",
          en: "A programmatic authorization gate",
        },
        prompt: {
          ar: "عدّل شيفرة المختبر لتطبع سبب المنع عندما يكون التصريح ناقصًا، وجرّب الحالتين.",
          en: "Modify the lab code to print the blocking reason when authorization is incomplete, and try both cases.",
        },
        requirements: {
          ar: ["رسالة منع واضحة عند النقص", "رسالة سماح عند الاكتمال"],
          en: [
            "A clear block message when incomplete",
            "An allow message when complete",
          ],
        },
        hint: {
          ar: "استخدم if/else على شرط التصريح والتخطيط معًا.",
          en: "Use if/else on authorization and planning together.",
        },
        solution: {
          language: "python",
          code: "# بوابة تصريح: لا تنفيذ دون تصريح وتخطيط\napproved = False\nplanned = True\nif approved and planned:\n    print('execution allowed')\nelse:\n    print('BLOCKED: complete authorization and planning first')",
          explanation: {
            ar: "المخرجات: BLOCKED... لأن شرطًا واحدًا ناقصًا يكفي لإغلاق البوابة؛ هكذا تعمل قواعد الاشتباك في الواقع.",
            en: "Output: BLOCKED... because one missing condition closes the gate; that is how rules of engagement work in reality.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار الاختراق يبحث عن ثغرات، والفريق الأحمر يحاكي خصمًا بهدف، والبنفسجي يبني الكشف تعاونيًا.",
      "لا نشاط دون تصريح مكتوب ونطاق وقواعد اشتباك وخطاب حماية قانونية.",
      "دورة الحياة: تصريح، تخطيط، تنفيذ مضبوط، تنسيق، تقرير، معالجة وإعادة اختبار.",
      "السلامة وعدم لمس بيانات حقيقية جزء من النجاح المهني لا قيد عليه.",
    ],
    takeawaysEn: [
      "Pentesting hunts vulnerabilities, red teaming emulates an objective-driven adversary, purple builds detection collaboratively.",
      "No activity without written authorization, scope, rules of engagement, and a protection letter.",
      "Lifecycle: authorization, planning, controlled execution, deconfliction, reporting, remediation and retest.",
      "Safety and never touching real data are part of professional success, not a constraint on it.",
    ],
    glossary: [
      {
        term: "Red Team",
        termAr: "الفريق الأحمر",
        definition: {
          ar: "فريق مصرح يحاكي خصمًا حقيقيًا لتحقيق هدف وقياس الاكتشاف والاستجابة.",
          en: "An authorized team emulating a real adversary toward an objective to measure detection and response.",
        },
      },
      {
        term: "Penetration Test",
        termAr: "اختبار الاختراق",
        definition: {
          ar: "فحص مصرح محدود الوقت والنطاق لاكتشاف الثغرات وقابليتها للاستغلال.",
          en: "An authorized, time- and scope-limited examination to find vulnerabilities and their exploitability.",
        },
      },
      {
        term: "Purple Team",
        termAr: "الفريق البنفسجي",
        definition: {
          ar: "أسلوب تعاوني معلن بين الأحمر والأزرق لتحسين الكشف خطوة بخطوة.",
          en: "An announced collaborative mode between red and blue to improve detection step by step.",
        },
      },
      {
        term: "Rules of Engagement (RoE)",
        termAr: "قواعد الاشتباك",
        definition: {
          ar: "وثيقة موقعة تحدد النطاق والممنوعات والساعات وجهات الاتصال والسلامة.",
          en: "A signed document defining scope, prohibitions, hours, contacts, and safety.",
        },
      },
      {
        term: "Deconfliction",
        termAr: "فض الاشتباك / التنسيق الأمني",
        definition: {
          ar: "تنسيق يضمن عدم الخلط بين نشاط الاختبار المصرح وحادث حقيقي.",
          en: "Coordination ensuring authorized test activity is never confused with a real incident.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خطة اشتباك مختصرة: مراحل دورة الحياة وحالة إنجازها (بيانات تخطيط من صنعك)\nphases = [\n    ("authorization", True),   # تصريح مكتوب وقواعد اشتباك\n    ("planning", True),        # تخطيط ونمذجة تهديد\n    ("execution", False),      # تنفيذ داخل النطاق فقط\n    ("deconfliction", False),  # تنسيق حتى لا يُخلط بحادث حقيقي\n    ("reporting", False),      # تقرير تنفيذي وتقني\n    ("retest", False),         # إعادة اختبار بعد المعالجة\n]\ndone = sum(1 for _, ok in phases if ok)  # عدّ المراحل المنجزة\nfor name, ok in phases:\n    print(f"{name}: {\'done\' if ok else \'pending\'}")\nprint(f"progress={done}/{len(phases)} ({done/len(phases):.0%})")\n# قاعدة صارمة: لا تنفيذ قبل اكتمال التصريح\nprint("execution_allowed=", phases[0][1] and phases[1][1])',
    quiz: [
      {
        questionAr: "ما السؤال المركزي للفريق الأحمر؟",
        questionEn: "What is the red team's central question?",
        optionsAr: [
          "هل نكتشف خصمًا واقعيًا ونوقفه؟",
          "كم ثغرة في التطبيق؟، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "هل كلمات المرور طويلة؟، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "هل الخوادم محدثة؟، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Do we detect and stop a realistic adversary?",
          "How many app vulnerabilities exist?, in all cases without any exception or later verification",
          "Are passwords long enough?, with no need for documentation, review, measurement, or follow-up at all",
          "Are servers patched?, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr:
          "الأحمر يقيس الاكتشاف والاستجابة ضد خصم محاكى بهدف محدد.",
        explanationEn:
          "Red measures detection and response against an objective-driven emulated adversary.",
      },
      {
        questionAr: "أي وصف ينطبق على الفريق البنفسجي؟",
        questionEn: "Which description fits a purple team?",
        optionsAr: [
          "تدقيق امتثال سنوي فقط، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "تعاون معلن بين الأحمر والأزرق",
          "مسح آلي للثغرات فقط، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "هجوم صامت طويل دون علم أحد، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "An annual compliance audit only, with no need for documentation, review, measurement, or follow-up at all",
          "Announced red-blue collaboration",
          "Automated vulnerability scanning only, in all cases without any exception or later verification",
          "A long silent attack nobody knows about, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr:
          "البنفسجي تعاون معلن خطوة بخطوة لبناء الكشف وتحسينه فورًا.",
        explanationEn:
          "Purple is announced step-by-step collaboration to build and improve detection immediately.",
      },
      {
        questionAr: "ما أول خطوة في أي اشتباك؟",
        questionEn: "What is the first step of any engagement?",
        optionsAr: [
          "اختيار لون شعار الفريق، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تشغيل أدوات الفحص على الشبكة، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "تصريح مكتوب وقواعد اشتباك موقعة",
          "كتابة التقرير التنفيذي النهائي، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "Choosing the team logo color, whatever the context, scope, or potential risk level to the organization",
          "Running scanning tools on the network, regardless of data source, detection state, or current response time",
          "Signed written authorization and rules of engagement",
          "Writing the final executive report, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "لا خطوة تنفيذية قبل التصريح المكتوب من صاحب صلاحية.",
        explanationEn:
          "No execution step before written authorization from someone with authority.",
      },
      {
        questionAr: "لماذا تُستخدم بيانات وهمية مزروعة (Canary)؟",
        questionEn: "Why use planted canary data?",
        optionsAr: [
          "لإبطاء الفريق الأحمر عمدًا",
          "لزيادة حجم قاعدة البيانات",
          "لإخفاء نشاط الاختبار عن الجميع",
          "لإثبات الوصول دون تعريض بيانات حقيقية",
        ],
        optionsEn: [
          "To deliberately slow the red team",
          "To grow the database size",
          "To hide test activity from everyone",
          "To prove access without exposing real data",
        ],
        answer: 3,
        explanationAr:
          "البيانات الوهمية تثبت بلوغ الهدف بأمان دون لمس بيانات الناس.",
        explanationEn:
          "Canary data proves reaching the objective safely without touching people's data.",
      },
    ],
  },
  {
    slug: "authorization-rules-of-engagement-scope",
    titleAr:
      "التصريح وقواعد الاشتباك والنطاق (Authorization, RoE & Scope): العقد الذي يحمي الجميع",
    titleEn:
      "Authorization, Rules of Engagement and Scope: The Contract That Protects Everyone",
    summaryAr:
      "كيف تُكتب قواعد اشتباك (Rules of Engagement) محكمة: النطاق داخلًا وخارجًا، الممنوعات، ساعات العمل، خطاب الحماية القانونية (Get-Out-of-Jail Letter)، إيقاف الطوارئ، والتنسيق الأمني (Deconfliction)؟ درس قانوني وأخلاقي تأسيسي قبل أي تقنية.",
    summaryEn:
      "How are airtight rules of engagement written: in- and out-of-scope, prohibitions, working hours, the get-out-of-jail letter, emergency stop, and deconfliction? A foundational legal and ethical lesson before any technique.",
    duration: "75 دقيقة",
    source:
      "https://www.nist.gov/publications/technical-guide-information-security-testing-and-assessment",
    prerequisitesAr: ["الدرس الأول: أنواع الاشتباكات ودورة حياتها."],
    prerequisitesEn: ["Lesson 1: engagement types and lifecycle."],
    objectivesAr: [
      "صياغة بنود قواعد اشتباك كاملة: نطاق، ممنوعات، ساعات، بيانات، اتصالات، إيقاف.",
      "التمييز بين داخل النطاق وخارجه والتعامل الصحيح مع اكتشاف خارج النطاق.",
      "شرح دور خطاب الحماية القانونية وحدوده.",
      "تصميم إجراء إيقاف طارئ وتنسيق أمني قابل للتنفيذ.",
      "التحقق برمجيًا أن كل هدف مقترح داخل النطاق المصرح.",
    ],
    objectivesEn: [
      "Draft complete rules-of-engagement clauses: scope, prohibitions, hours, data, contacts, stop.",
      "Distinguish in-scope from out-of-scope and handle out-of-scope discoveries correctly.",
      "Explain the role and limits of the get-out-of-jail letter.",
      "Design an executable emergency-stop and deconfliction procedure.",
      "Verify in code that every proposed target is inside authorized scope.",
    ],
    explanationAr: [
      "التصريح (Authorization) هو الفرق القانوني الوحيد بين مختبر أمني ومخترق غير مصرح؛ الأدوات نفسها والمهارات نفسها، لكن الورقة الموقعة تغير الوصف القانوني والأخلاقي كاملًا. لذلك لا يكفي «قال لي المدير جرّب» ولا بريد من موظف لا يملك صلاحية الأنظمة. التصريح الصحيح يصدر ممن يملك قانونيًا حق منح الإذن على الأصول المعنية، ويحدد من المصرح لهم بالاسم أو الشركة، والفترة الزمنية، والأصول بالاسم أو النطاق الشبكي، ويُحفظ مع العقد قبل أول حزمة بيانات.",
      "قواعد الاشتباك (Rules of Engagement - RoE) هي دستور الاشتباك التفصيلي: ما داخل النطاق (In Scope) وما خارجه (Out of Scope) صراحة، والتقنيات الممنوعة كتعطيل الخدمة (Denial of Service) أو الهندسة الاجتماعية ضد أفراد بعينهم إن لم تُصرح، وساعات النشاط المسموحة، وكيفية التعامل مع البيانات الحساسة إن ظهرت عرضًا (توقف، لا تنسخ، أبلغ فورًا)، وجهات اتصال الطوارئ على مدار الساعة، وإجراء الإيقاف الفوري (Emergency Stop) بكلمة أو اتصال واحد، وحدود السرية ومن يعلم بالاشتباك داخل المنظمة. كل غموض في هذه الوثيقة يتحول لاحقًا إلى نزاع أو خطر.",
      "خطاب الحماية القانونية (Get-Out-of-Jail Letter) وثيقة قصيرة يحملها أعضاء الفريق تثبت أن نشاطهم مصرح، فيها جهة اتصال للتحقق الفوري؛ هو لا يمنح حصانة مطلقة ولا يغطي تجاوز النطاق، لكنه يمنع تصعيدًا خطيرًا إن أوقفهم أمن مبنى أو مزود خدمة. ويكمله التنسيق الأمني (Deconfliction): شخص موثوق واحد على الأقل داخل المنظمة — غالبًا مسؤول أمن رفيع — يعرف الحقيقة كاملة، فيميز تنبيهات الاختبار من حادث حقيقي ويمنع إهدار استجابة طارئة أو إخفاء هجوم فعلي خلف ضجيج الاختبار. الأخلاقيات هنا عملية: احترام النطاق حتى لو رأيت بابًا مفتوحًا خارجه، لأن الفضول خارج التصريح خيانة للثقة التي بُني عليها العمل كله.",
    ],
    explanationEn: [
      "Authorization is the only legal difference between a security tester and an unauthorized intruder; same tools, same skills, but the signed paper changes the legal and ethical description completely. So 'my manager said try it' is not enough, nor an email from an employee without authority over the systems. Valid authorization comes from whoever legally may grant permission over the assets, names the authorized people or firm, the time window, and the assets by name or network range, and is filed with the contract before the first packet.",
      "Rules of engagement (RoE) are the engagement's detailed constitution: what is explicitly in scope and out of scope, prohibited techniques such as denial of service or social engineering against named individuals unless authorized, allowed activity hours, how to handle sensitive data encountered incidentally (stop, do not copy, report immediately), round-the-clock emergency contacts, an emergency-stop procedure triggered by one word or call, and confidentiality limits — who inside the organization knows. Every ambiguity in this document later becomes a dispute or a risk.",
      "The get-out-of-jail letter is a short document team members carry proving their activity is authorized, with a contact for immediate verification; it grants no absolute immunity and does not cover exceeding scope, but prevents dangerous escalation if building security or a provider stops them. Deconfliction complements it: at least one trusted person inside the organization — usually a senior security officer — knows the full truth, distinguishing test alerts from a real incident and preventing a wasted emergency response or a real attack hiding behind test noise. Ethics here are practical: respect scope even if you see an open door outside it, because curiosity beyond authorization betrays the trust the whole work is built on.",
    ],
    sections: [
      {
        title: {
          ar: "بنود قواعد اشتباك محكمة بندًا بندًا",
          en: "Airtight RoE clauses, one by one",
        },
        paragraphs: {
          ar: [
            "اكتب النطاق بصيغتين متكاملتين: قائمة إيجابية بما هو داخل (نطاقات شبكية، تطبيقات، حسابات اختبار) وقائمة سلبية صريحة بما هو خارج (أنظمة دفع، أجهزة طبية، شركاء خارجيون). أضف: أنواع النشاط المسموحة والممنوعة، ونافذة زمنية بتوقيت واضح، وحدود البيانات (بيانات وهمية فقط، لا نسخ لبيانات حقيقية)، ومتطلبات التوثيق الزمني، وطريقة الإبلاغ الفوري عن ثغرة حرجة أو بيانات مكشوفة، وشروط إنهاء الاشتباك.",
            "راجع الوثيقة مع ثلاثة أطراف قبل التوقيع: صاحب الأصل، ومسؤول الأمن، ومستشار قانوني عند الحاجة. واختبر أرقام الطوارئ فعليًا باتصال تجريبي؛ رقم لا يرد في الثالثة فجرًا ليس إجراء إيقاف بل أمنية.",
          ],
          en: [
            "Write scope in two complementary forms: a positive list of what is in (network ranges, applications, test accounts) and an explicit negative list of what is out (payment systems, medical devices, external partners). Add: allowed and prohibited activity types, a time window with a clear timezone, data limits (dummy data only, no copying real data), timestamped documentation requirements, immediate reporting for a critical flaw or exposed data, and engagement termination conditions.",
            "Review the document with three parties before signing: the asset owner, the security lead, and legal counsel when needed. Actually test emergency numbers with a trial call; a number unanswered at 3 a.m. is not a stop procedure but a wish.",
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
          ar: "عندما تجد شيئًا خارج النطاق",
          en: "When you find something out of scope",
        },
        paragraphs: {
          ar: [
            "سيناريو واقعي: أثناء عمل مصرح لاحظت خادمًا غير مدرج يبدو مكشوفًا. التصرف المهني الوحيد: توقف عن لمسه، وثّق ما رأيته عرضًا دون استكشاف إضافي، وأبلغ نقطة الاتصال الموثوقة فورًا، وانتظر تعديلًا مكتوبًا للنطاق إن أرادت المنظمة شموله. «كنت أحاول المساعدة» لا يبرر تجاوز التصريح، وقد يبطل التغطية القانونية للاشتباك كله ويعرضك لمساءلة.",
            "الأمر نفسه عند ظهور بيانات حقيقية حساسة داخل النطاق: لا تقرأ أكثر مما يلزم لإثبات الوجود، لا تنسخ، أبلغ، واتبع تعليمات المالك في الحذف أو الحفظ الآمن. الثقة التي تمنحك المنظمة إياها أثمن من أي اكتشاف إضافي.",
          ],
          en: [
            "A realistic scenario: during authorized work you notice an unlisted server that looks exposed. The only professional action: stop touching it, document what you incidentally saw without further exploration, notify the trusted contact immediately, and wait for a written scope amendment if the organization wants it included. 'I was trying to help' does not justify exceeding authorization and may void the engagement's legal cover and expose you to liability.",
            "The same applies when real sensitive data appears in scope: read no more than needed to prove existence, do not copy, report, and follow the owner's instructions on deletion or safe retention. The trust the organization grants you is worth more than any extra discovery.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: التحقق من النطاق قبل أي نشاط",
          en: "Safe hands-on lab: scope verification before any activity",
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
            '# التحقق من النطاق: كل هدف مقترح يجب أن يكون داخل القائمة المصرحة حرفيًا\nin_scope = {"lab-web-01", "lab-db-01", "lab-ad-01"}      # أصول مصرحة بالاسم\nout_scope = {"prod-payments", "partner-vpn"}              # ممنوعة صراحة\nproposed = ["lab-web-01", "prod-payments", "lab-db-01", "unknown-host"]\nfor target in proposed:\n    if target in out_scope:\n        verdict = "FORBIDDEN (explicitly out of scope)"\n    elif target in in_scope:\n        verdict = "allowed"\n    else:\n        verdict = "STOP: not listed, needs written amendment"\n    print(f"{target}: {verdict}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مجموعة الأصول المصرحة بالاسم. (2) مجموعة الممنوعة صراحة. (3) أهداف مقترحة للفحص. (4-10) لكل هدف: إن كان ممنوعًا صراحة فالحكم حظر، وإن كان مصرحًا فسماح، وإن لم يكن في أي قائمة فتوقف واطلب تعديلًا مكتوبًا — لا افتراض سماح أبدًا. هذه القاعدة الأخيرة هي قلب أخلاقيات النطاق: غير المذكور غير مصرح.",
            en: "Line by line: (1) the set of assets authorized by name. (2) the explicitly forbidden set. (3) proposed targets to check. (4-10) for each: if explicitly forbidden, verdict is forbidden; if authorized, allowed; if in neither list, stop and request a written amendment — never assume permission. That last rule is the heart of scope ethics: unlisted means unauthorized.",
          },
          expectedOutput:
            "lab-web-01: allowed\nprod-payments: FORBIDDEN (explicitly out of scope)\nlab-db-01: allowed\nunknown-host: STOP: not listed, needs written amendment",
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
          ar: "جدول قرار: موقف غامض؟ هذا قرارك",
          en: "Decision table: ambiguous situation? this is your decision",
        },
        headers: {
          ar: ["الموقف", "القرار الصحيح", "السبب"],
          en: ["Situation", "Correct decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "هدف غير مذكور في أي قائمة",
              "توقف واطلب تعديلًا مكتوبًا",
              "غير المذكور غير مصرح قانونيًا",
            ],
            cellsEn: [
              "Target in neither list",
              "Stop and request a written amendment",
              "Unlisted means legally unauthorized",
            ],
          },
          {
            cellsAr: [
              "بيانات حقيقية حساسة ظهرت عرضًا",
              "لا تنسخ، أبلغ فورًا",
              "حماية الناس قبل إثبات النتيجة",
            ],
            cellsEn: [
              "Real sensitive data appeared incidentally",
              "Do not copy, report immediately",
              "Protecting people before proving a result",
            ],
          },
          {
            cellsAr: [
              "تنبيه أمني أثناء نشاطك",
              "نسّق مع نقطة الاتصال الموثوقة",
              "تمييز الاختبار من حادث حقيقي",
            ],
            cellsEn: [
              "A security alert during your activity",
              "Deconflict with the trusted contact",
              "Distinguish test from real incident",
            ],
          },
          {
            cellsAr: [
              "طلب شفهي بتوسيع النطاق",
              "انتظر توقيعًا مكتوبًا",
              "الشفهية لا تحمي أي طرف",
            ],
            cellsEn: [
              "Verbal request to expand scope",
              "Wait for written signature",
              "Verbal requests protect nobody",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تصريح من غير صاحب صلاحية",
          en: "Authorization from someone without authority",
        },
        body: {
          ar: "موافقة مدير مشروع لا تملك أنظمة الشركاء أو السحابة لا تغطيها. تحقق أن الموقع يملك حق الإذن على كل أصل مدرج، خاصة أصول الطرف الثالث.",
          en: "A project manager's approval does not cover partner or cloud systems they do not own. Verify the signer may grant permission over every listed asset, especially third-party ones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نطاق فضفاض بلا قوائم صريحة",
          en: "Vague scope without explicit lists",
        },
        body: {
          ar: "عبارة «اختبر شبكتنا» دعوة للنزاع. قوائم إيجابية وسلبية بالأسماء والنطاقات، ونافذة زمنية، وممنوعات مكتوبة.",
          en: "'Test our network' invites disputes. Positive and negative lists by name and range, a time window, and written prohibitions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب قواعد اشتباك مختصرة",
          en: "Write miniature rules of engagement",
        },
        prompt: {
          ar: "لمنظمة وهمية من صنعك، اكتب وثيقة من صفحة: نطاق داخل/خارج، ممنوعات، ساعات، بيانات، طوارئ، إيقاف، تنسيق.",
          en: "For a fictional organization of your making, write a one-page document: in/out scope, prohibitions, hours, data, emergencies, stop, deconfliction.",
        },
        requirements: {
          ar: ["كل البنود السبعة حاضرة", "أسماء أصول وهمية صريحة"],
          en: ["All seven clauses present", "Explicit fictional asset names"],
        },
        hint: {
          ar: "استخدم بنود قسم الدرس الأول قائمة تحقق.",
          en: "Use the first section's clauses as a checklist.",
        },
        solution: {
          language: "text",
          code: "النطاق الداخل: lab-web-01, lab-ad-01 (مختبر معزول).\nالخارج: أي نظام إنتاج أو شريك. الممنوع: تعطيل خدمة، لمس بيانات حقيقية.\nالساعات: 09:00-17:00 بتوقيت المنظمة. البيانات: وهمية فقط.\nالطوارئ: اتصال بمسؤول الأمن. الإيقاف: كلمة STOP توقف كل شيء فورًا.\nالتنسيق: مسؤول الأمن يعرف الحقيقة كاملة ويميز تنبيهات الاختبار.",
          explanation: {
            ar: "وثيقة قصيرة كاملة خير من طويلة ناقصة بند إيقاف أو طوارئ.",
            en: "A short complete document beats a long one missing stop or emergency clauses.",
          },
        },
      },
      {
        title: {
          ar: "وسّع مدقق النطاق",
          en: "Extend the scope checker",
        },
        prompt: {
          ar: "عدّل شيفرة المختبر لعدّ الأهداف المسموحة والمحظورة وغير المدرجة وطباعة ملخص.",
          en: "Modify the lab code to count allowed, forbidden, and unlisted targets and print a summary.",
        },
        requirements: {
          ar: ["عدّادات ثلاثة صحيحة", "ملخص مطبوع في النهاية"],
          en: ["Three correct counters", "A summary printed at the end"],
        },
        hint: {
          ar: "عرّف ثلاثة عدادات وزد المناسب في كل فرع.",
          en: "Define three counters and increment the right one per branch.",
        },
        solution: {
          language: "python",
          code: "# ملخص فحص النطاق بعدّادات\nin_scope = {'lab-web-01', 'lab-db-01'}\nout_scope = {'prod-payments'}\nproposed = ['lab-web-01', 'prod-payments', 'mystery']\nallowed = forbidden = unlisted = 0\nfor t in proposed:\n    if t in out_scope: forbidden += 1\n    elif t in in_scope: allowed += 1\n    else: unlisted += 1\nprint(f'allowed={allowed} forbidden={forbidden} unlisted={unlisted}')",
          explanation: {
            ar: "المخرجات allowed=1 forbidden=1 unlisted=1؛ غير المدرج واحد يستوجب تعديلًا مكتوبًا قبل أي لمس.",
            en: "Output allowed=1 forbidden=1 unlisted=1; the one unlisted target requires a written amendment before any touch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصريح المكتوب من صاحب صلاحية هو الحد القانوني بين الاختبار والاختراق غير المصرح.",
      "قواعد الاشتباك: نطاق صريح داخل/خارج، ممنوعات، ساعات، بيانات، طوارئ، إيقاف، تنسيق.",
      "غير المذكور في النطاق غير مصرح، مهما بدا مكشوفًا أو مفيدًا.",
      "خطاب الحماية والتنسيق الأمني يمنعان التصعيد والخلط بحادث حقيقي.",
    ],
    takeawaysEn: [
      "Written authorization from someone with authority is the legal line between testing and unauthorized intrusion.",
      "RoE: explicit in/out scope, prohibitions, hours, data, emergencies, stop, deconfliction.",
      "Whatever is unlisted in scope is unauthorized, however exposed or useful it looks.",
      "The protection letter and deconfliction prevent escalation and confusion with a real incident.",
    ],
    glossary: [
      {
        term: "Authorization",
        termAr: "التصريح",
        definition: {
          ar: "إذن مكتوب من صاحب صلاحية يمنح نشاطًا محددًا على أصول محددة لفترة محددة.",
          en: "Written permission from someone with authority granting defined activity on defined assets for a defined period.",
        },
      },
      {
        term: "Scope",
        termAr: "النطاق",
        definition: {
          ar: "حدود ما يجوز لمسه وما لا يجوز، بأسماء ونطاقات صريحة.",
          en: "The boundary of what may and may not be touched, in explicit names and ranges.",
        },
      },
      {
        term: "Get-Out-of-Jail Letter",
        termAr: "خطاب الحماية القانونية",
        definition: {
          ar: "وثيقة يحملها الفريق تثبت التصريح مع جهة تحقق فورية.",
          en: "A document the team carries proving authorization with an immediate verification contact.",
        },
      },
      {
        term: "Emergency Stop",
        termAr: "إيقاف الطوارئ",
        definition: {
          ar: "إجراء متفق عليه يوقف كل نشاط فورًا عند خطر أو طلب المالك.",
          en: "An agreed procedure halting all activity immediately on danger or owner request.",
        },
      },
      {
        term: "Canary Data",
        termAr: "بيانات وهمية مزروعة",
        definition: {
          ar: "بيانات مصطنعة تثبت بلوغ هدف دون تعريض بيانات حقيقية.",
          en: "Fabricated data proving an objective was reached without exposing real data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# التحقق من النطاق: كل هدف مقترح يجب أن يكون داخل القائمة المصرحة حرفيًا\nin_scope = {"lab-web-01", "lab-db-01", "lab-ad-01"}      # أصول مصرحة بالاسم\nout_scope = {"prod-payments", "partner-vpn"}              # ممنوعة صراحة\nproposed = ["lab-web-01", "prod-payments", "lab-db-01", "unknown-host"]\nfor target in proposed:\n    if target in out_scope:\n        verdict = "FORBIDDEN (explicitly out of scope)"\n    elif target in in_scope:\n        verdict = "allowed"\n    else:\n        verdict = "STOP: not listed, needs written amendment"\n    print(f"{target}: {verdict}")',
    quiz: [
      {
        questionAr: "من يمنح تصريحًا صالحًا؟",
        questionEn: "Who grants valid authorization?",
        optionsAr: [
          "صاحب صلاحية على الأصول المعنية",
          "زميل في فريق الاختبار نفسه",
          "متابع على وسائل التواصل",
          "أي موظف متحمس للفكرة",
        ],
        optionsEn: [
          "Someone with authority over the assets",
          "A teammate on the testing team",
          "A social media follower",
          "Any enthusiastic employee",
        ],
        answer: 0,
        explanationAr:
          "التصريح يصدر ممن يملك قانونيًا حق الإذن على الأصول المدرجة.",
        explanationEn:
          "Authorization comes from whoever legally may grant permission over the listed assets.",
      },
      {
        questionAr: "وجدت هدفًا غير مذكور في النطاق، ماذا تفعل؟",
        questionEn: "You found a target unlisted in scope; what do you do?",
        optionsAr: [
          "تشاركه مع فريق آخر، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تتوقف وتطلب تعديلًا مكتوبًا",
          "تفحصه بسرعة قبل الإبلاغ، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تتجاهل الأمر وتكمل عملك، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "Share it with another team, in all cases without any exception or later verification",
          "Stop and request a written amendment",
          "Check it quickly before reporting, whatever the context, scope, or potential risk level to the organization",
          "Ignore it and continue your work, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 1,
        explanationAr:
          "غير المذكور غير مصرح؛ التوقف وطلب تعديل مكتوب هو التصرف المهني الوحيد.",
        explanationEn:
          "Unlisted means unauthorized; stopping and requesting a written amendment is the only professional action.",
      },
      {
        questionAr: "ما وظيفة التنسيق الأمني (Deconfliction)؟",
        questionEn: "What is deconfliction for?",
        optionsAr: [
          "تسريع تنفيذ الاختبار، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "إخفاء التقرير عن الإدارة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تمييز نشاط الاختبار من حادث حقيقي",
          "اختيار أدوات المحاكاة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Speeding up test execution, with no need for documentation, review, measurement, or follow-up at all",
          "Hiding the report from management, in all cases without any exception or later verification",
          "Distinguishing test activity from a real incident",
          "Choosing emulation tools, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr:
          "شخص موثوق يعرف الحقيقة فيميز تنبيهات الاختبار من هجوم فعلي.",
        explanationEn:
          "A trusted person knows the truth and distinguishes test alerts from a real attack.",
      },
      {
        questionAr: "ظهرت بيانات حقيقية حساسة عرضًا، التصرف الصحيح؟",
        questionEn:
          "Real sensitive data appeared incidentally; correct action?",
        optionsAr: [
          "قراءتها كلها للفهم، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "نشر ملخصها في التقرير، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "نسخها كدليل كامل، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "عدم النسخ والإبلاغ فورًا",
        ],
        optionsEn: [
          "Read it all to understand, in all cases without any exception or later verification",
          "Publish a summary in the report, with no need for documentation, review, measurement, or follow-up at all",
          "Copy it as full evidence, regardless of data source, detection state, or current response time",
          "Do not copy; report immediately",
        ],
        answer: 3,
        explanationAr:
          "حماية بيانات الناس أولًا: لا نسخ، إبلاغ فوري، اتباع تعليمات المالك.",
        explanationEn:
          "Protect people's data first: no copying, immediate report, follow owner instructions.",
      },
    ],
  },
];
