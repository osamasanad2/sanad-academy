import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "detection-validation-coverage",
    titleAr:
      "التحقق من الكشف وقياس التغطية (Detection Validation & Coverage): أرقام صادقة لا تلوين مصفوفة",
    titleEn:
      "Detection Validation and Coverage Measurement: Honest Numbers, Not Matrix Coloring",
    summaryAr:
      "كيف تقيس تغطية كشف حقيقية: اختبارات محاكاة آمنة لكل تقنية، مصفوفة تغطية (Coverage Matrix)، زمن اكتشاف واحتواء، إيجابيات كاذبة، وإعادة تحقق دورية حتى لا تموت القواعد صامتة.",
    summaryEn:
      "How to measure real detection coverage: safe emulation tests per technique, a coverage matrix, detection and containment times, false positives, and periodic revalidation so rules do not die silently.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/resources/getting-started/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "تصميم تحقق دوري لقواعد كشف باختبارات محاكاة آمنة.",
      "بناء مصفوفة تغطية قابلة للتدقيق بمقام وتواريخ معلنة.",
      "قياس زمن اكتشاف واحتواء وضجيج معًا لا نسبة وحيدة.",
      "ضبط إيجابيات كاذبة بسياق وإعادة اختبار يثبت نجاة الكشف.",
    ],
    objectivesEn: [
      "Design periodic detection validation with safe emulation tests.",
      "Build an auditable coverage matrix with declared denominator and dates.",
      "Measure detection time, containment time, and noise together, not one rate.",
      "Tune false positives with context and retest proving detection survived.",
    ],
    explanationAr: [
      "التحقق من الكشف (Detection Validation) إثبات عملي أن قاعدة كشف تعمل اليوم على بيانات اليوم، لا أنها كُتبت يومًا ما. قاعدة بلا اختبار افتراض: قد يكون مصدر بياناتها توقف، أو صيغة سجل تغيرت بعد تحديث، أو عتبتها لا تنطلق أبدًا. التحقق دورة: اختبار محاكاة آمن لتقنية، رصد تنبيه، قياس زمن، توثيق تاريخ، وإعادة دورية أو بعد كل تغيير كبير. تغطية الكشف (Detection Coverage) نسبة تقنيات مختبرة فعلًا رُصدت، بمقام معلن: من تقنيات ملف خصمك ذات الصلة، لا من كل تقنيات ATT&CK المئتين.",
      "مصفوفة تغطية (Coverage Matrix) جدول صفوفه تقنيات وأعمدته: مصدر بيانات مفعّل؟ قاعدة موجودة؟ آخر اختبار وتاريخه؟ نتيجة؟ زمن اكتشاف؟ إيجابيات كاذبة (False Positives) أي تنبيهات على نشاط شرعي؟ مالك إصلاح؟ هذه الأعمدة تحول التغطية من لون أخضر غامض إلى حالة قابلة للتدقيق. إيجابيات كاذبة عالية تقتل قاعدة جيدة عمليًا لأن المحللين يتجاهلونها؛ ضبط القاعدة بسياق واستثناءات موثقة جزء من التحقق لا تجميل لاحق.",
      "مقاييس زمنية تكمل الصورة: زمن الاكتشاف (Time to Detect) من حدث لتنبيه يصل محللًا، وزمن الاحتواء (Time to Contain) من تنبيه لعزل أثر. تغطية عالية باكتشاف بعد أسبوع أضعف من تغطية متوسطة باكتشاف في دقائق واحتواء في ساعة، بحسب هدف الخصم وسرعته. اعرض المقاييس معًا دائمًا: نسبة، زمن، ضجيج، تاريخ تحقق. رقم وحيد مبهر غالبًا يخفي مقايضة خطيرة.",
    ],
    explanationEn: [
      "Detection validation is practical proof a detection rule works today on today's data, not that it was once written. An untested rule is an assumption: its data source may have stopped, a log format changed after an update, or its threshold never fires. Validation is a cycle: safe emulation test for a technique, observe alert, measure time, document date, repeat periodically or after major change. Detection coverage is the share of actually tested techniques observed, with a declared denominator: your adversary profile's relevant techniques, not all two hundred ATT&CK techniques.",
      "A coverage matrix is a table whose rows are techniques and columns: data source enabled? rule exists? last test and date? result? detection time? false positives — alerts on legitimate activity? fix owner? These columns turn coverage from a vague green color into an auditable state. High false positives practically kill a good rule because analysts ignore it; tuning with context and documented exceptions is part of validation, not later cosmetics.",
      "Time metrics complete the picture: time to detect, from event to alert reaching an analyst, and time to contain, from alert to isolating impact. High coverage detecting after a week is weaker than medium coverage detecting in minutes and containing in an hour, depending on adversary objective and speed. Always present metrics together: rate, time, noise, validation date. A single impressive number usually hides a dangerous trade-off.",
    ],
    sections: [
      {
        title: {
          ar: "بناء مصفوفة تغطية قابلة للتدقيق",
          en: "Building an auditable coverage matrix",
        },
        paragraphs: {
          ar: [
            "ابدأ بتقنيات ملف خصمك العشر الأهم، لا بكل المصفوفة. لكل تقنية املأ الأعمدة بصدق ولو كانت فارغة؛ الفراغ المعلن خطة إصلاح، واللون الأخضر الكاذب خطر. رتب الصفوف بخطورة فجوة: لا مصدر، لا قاعدة، قاعدة بلا اختبار حديث، اختبار فاشل، مكشوفة بضجيج عالٍ، مكشوفة نظيفة. هذا الترتيب هو خطة عمل فريق الكشف للأشهر التالية.",
            "حدّث المصفوفة بعد كل اختبار وإصلاح وتغيير مصدر، واحتفظ بنسخ مؤرخة لترى التقدم أو التراجع عبر الزمن. مصفوفة بلا تاريخ وثيقة ميتة.",
          ],
          en: [
            "Start with your profile's ten most important techniques, not the whole matrix. Fill columns honestly per technique even if empty; declared emptiness is a fix plan, false green is danger. Rank rows by gap severity: no source, no rule, rule without recent test, failed test, detected with high noise, cleanly detected. That ranking is the detection team's work plan for coming months.",
            "Update the matrix after every test, fix, and source change, keeping dated versions to see progress or regression over time. A matrix without dates is a dead document.",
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
          ar: "ضبط إيجابيات كاذبة بلا قتل الكشف",
          en: "Tuning false positives without killing detection",
        },
        paragraphs: {
          ar: [
            "قاعدة تنبه مئة مرة يوميًا على عمل شرعي ستُتجاهل أو تُعطل. الضبط يضيف سياقًا: حسابات وأجهزة وأوقات معتادة، استثناءات ضيقة موثقة بمالك وتاريخ انتهاء، وعتبات مدروسة ببيانات مختبر وتاريخ. بعد كل ضبط أعد اختبار المحاكاة نفسه لتثبت أن الكشف الحقيقي نجا؛ ضبط بلا إعادة اختبار قد يكون إطفاءً مقنعًا.",
            "قِس الضجيج رقمًا: تنبيهات كاذبة لكل أسبوع لكل قاعدة، وهدف خفض معلن. قاعدة نظيفة مكشوفة بثقة أثمن من عشر قواعد صاخبة.",
          ],
          en: [
            "A rule alerting a hundred times daily on legitimate work will be ignored or disabled. Tuning adds context: usual accounts, machines, times; narrow documented exceptions with owner and expiry; thresholds studied with lab and historical data. After each tuning rerun the same emulation test to prove real detection survived; tuning without retest may be disguised switch-off.",
            "Measure noise numerically: false alerts per week per rule, with a declared reduction target. One clean confidently detected rule is worth ten noisy ones.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: توليد مصفوفة تغطية وحساب مقاييسها",
          en: "Safe hands-on lab: generating a coverage matrix and its metrics",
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
            '# مصفوفة تغطية وهمية: حالة كل تقنية وزمن اكتشافها وضجيجها\nmatrix = [\n    ("T1566", "detected", 5, 2),\n    ("T1059", "detected", 8, 12),   # مكشوفة لكن ضجيج عالٍ\n    ("T1547", "rule-gap", None, 0),\n    ("T1021", "visibility-gap", None, 0),\n    ("T1071", "detected", 6, 1),\n]\nfor tech, state, minutes, false_pos in matrix:\n    print(f"{tech}: {state} detect_min={minutes} false_pos_week={false_pos}")\ndetected = [m for m in matrix if m[1] == "detected"]\nprint(f"coverage={len(detected)}/{len(matrix)} ({len(detected)/len(matrix):.0%})")\nprint(f"mean_detect_min={sum(m[2] for m in detected)/len(detected):.1f}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مصفوفة خمس تقنيات بحالة وزمن وضجيج أسبوعي. (2-3) طباعة كل صف. (4) تصفية المكشوفة. (5) تغطية 3 من 5 أي 60% بمقام معلن هو تقنيات الملف الخمس. (6) متوسط زمن اكتشاف 6.3 دقيقة. لاحظ T1059 مكشوفة بضجيج 12 أسبوعيًا تحتاج ضبطًا وإعادة اختبار؛ أرقام معًا لا رقم وحيد.",
            en: "Line by line: (1) five-technique matrix with state, time, weekly noise. (2-3) print each row. (4) filter detected. (5) coverage 3 of 5, 60%, denominator declared as the profile's five. (6) mean detection 6.3 minutes. Note T1059 detected with noise 12/week needs tuning and retest; numbers together, never one alone.",
          },
          expectedOutput:
            "T1566: detected detect_min=5 false_pos_week=2\nT1059: detected detect_min=8 false_pos_week=12\nT1547: rule-gap detect_min=None false_pos_week=0\nT1021: visibility-gap detect_min=None false_pos_week=0\nT1071: detected detect_min=6 false_pos_week=1\ncoverage=3/5 (60%)\nmean_detect_min=6.3",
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
          ar: "جدول قرار: حالة تقنية في المصفوفة: أولويتها؟",
          en: "Decision table: A technique's matrix state: its priority?",
        },
        headers: {
          ar: ["الحالة", "الأولوية", "السبب"],
          en: ["State", "Priority", "Why"],
        },
        rows: [
          {
            cellsAr: ["لا مصدر بيانات", "قصوى", "كشف مستحيل أصلًا"],
            cellsEn: [
              "No data source",
              "Highest",
              "Detection impossible at all",
            ],
          },
          {
            cellsAr: ["مصدر بلا قاعدة", "عالية", "بيانات تنتظر كشفًا"],
            cellsEn: ["Source without rule", "High", "Data awaiting detection"],
          },
          {
            cellsAr: ["مكشوفة بضجيج عالٍ جدًا", "عالية ضبطًا", "ستُتجاهل عمليًا"],
            cellsEn: [
              "Detected with very high noise",
              "High tuning",
              "Will be ignored in practice",
            ],
          },
          {
            cellsAr: [
              "مكشوفة نظيفة مختبرة حديثًا",
              "مراقبة دورية",
              "حالة صحية يعاد تحققها",
            ],
            cellsEn: [
              "Cleanly detected, recently tested",
              "Periodic monitoring",
              "Healthy state, revalidate",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تغطية بمقام مخفي",
          en: "Coverage with a hidden denominator",
        },
        body: {
          ar: "نسبة بلا مقام معلن تضليل: 90% من ماذا؟ أعلن تقنيات ملف الخصم المختبرة وتاريخها دائمًا بجانب أي نسبة.",
          en: "A rate without declared denominator misleads: 90% of what? Always declare tested profile techniques and dates beside any rate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قاعدة مكتوبة بلا اختبار حديث",
          en: "A written rule without recent test",
        },
        body: {
          ar: "تغيرات مصادر وصيغ تقتل قواعد صامتة. اختبار محاكاة دوري وتاريخ تحقق لكل قاعدة في المصفوفة.",
          en: "Source and format changes kill rules silently. Periodic emulation testing and a validation date per rule in the matrix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مصفوفة تغطية عشر تقنيات",
          en: "Ten-technique coverage matrix",
        },
        prompt: {
          ar: "ابنِ مصفوفة وهمية لعشر تقنيات ملف خصم: حالة وزمن وضجيج ومالك إصلاح، ورتب الفجوات.",
          en: "Build a fictional matrix for ten profile techniques: state, time, noise, fix owner; rank gaps.",
        },
        requirements: {
          ar: ["عشرة صفوف كاملة الأعمدة", "ترتيب فجوات مبرر"],
          en: ["Ten rows, complete columns", "Justified gap ranking"],
        },
        hint: {
          ar: "ابدأ بالأهم لملف خصمك لا بكل ATT&CK.",
          en: "Start with your profile's most important, not all ATT&CK.",
        },
        solution: {
          language: "text",
          code: "T1566 مكشوفة 5د ضجيج2 | T1059 مكشوفة 8د ضجيج12 ضبط أولًا\nT1547 فجوة قاعدة مالك كشف | T1021 فجوة رؤية مالك أنظمة أولوية قصوى\nT1071 مكشوفة 6د | T1078 مكشوفة 4د | T1053 غير مختبرة منذ 6 أشهر\nT1005 فجوة قاعدة | T1041 مكشوفة 15د بطيئة | T1486 غير مختبرة\nترتيب: رؤية T1021، ضبط T1059، اختبار القديمتين، قواعد الفجوتين.",
          explanation: {
            ar: "مصفوفة مرتبة كهذه خطة عمل فريق كشف كاملة في صفحة.",
            en: "A ranked matrix like this is a detection team's full work plan on one page.",
          },
        },
      },
      {
        title: {
          ar: "ضجيج قاعدة",
          en: "Rule noise",
        },
        prompt: {
          ar: "اكتب شيفرة تنبه على قواعد وهمية ضجيجها الأسبوعي فوق عتبة وتطبع هدف خفض.",
          en: "Write code flagging fictional rules whose weekly noise exceeds a threshold, printing a reduction target.",
        },
        requirements: {
          ar: ["عتبة معلنة", "هدف خفض مطبوع"],
          en: ["Declared threshold", "Printed reduction target"],
        },
        hint: {
          ar: "قارن ضجيج كل قاعدة بعتبة عشرة أسبوعيًا.",
          en: "Compare each rule's noise to ten per week.",
        },
        solution: {
          language: "python",
          code: "# كشف قواعد صاخبة تحتاج ضبطًا وإعادة اختبار\nrules = [('T1566',2),('T1059',12),('T1071',1),('T1078',25)]\nfor tech, noise in rules:\n    print(tech, f'false_pos_week={noise}', 'TUNE+RETEST' if noise > 10 else 'ok')",
          explanation: {
            ar: "قاعدتان فوق العتبة تحتاجان ضبط سياق وإعادة اختبار محاكاة.",
            en: "Two rules over threshold need context tuning and emulation retest.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحقق إثبات عملي دوري أن قاعدة تعمل اليوم، بتاريخ موثق.",
      "التغطية نسبة بمقام معلن من تقنيات ملف خصم مختبرة فعلًا.",
      "مصفوفة بأعمدة مصدر وقاعدة واختبار وزمن وضجيج ومالك قابلة للتدقيق.",
      "ضبط ضجيج بسياق وإعادة اختبار يحفظ الكشف من التجاهل والإطفاء.",
    ],
    takeawaysEn: [
      "Validation is periodic practical proof a rule works today, with documented date.",
      "Coverage is a rate with declared denominator of actually tested profile techniques.",
      "A matrix with source, rule, test, time, noise, owner columns is auditable.",
      "Noise tuning with context and retest saves detection from being ignored or switched off.",
    ],
    glossary: [
      {
        term: "Detection Validation",
        termAr: "التحقق من الكشف",
        definition: {
          ar: "إثبات عملي دوري باختبار محاكاة أن قاعدة كشف تعمل اليوم.",
          en: "Periodic practical proof via emulation testing that a detection rule works today.",
        },
      },
      {
        term: "Coverage Matrix",
        termAr: "مصفوفة التغطية",
        definition: {
          ar: "جدول تقنيات بحالة مصدر وقاعدة واختبار وزمن وضجيج ومالك.",
          en: "A technique table with source, rule, test, time, noise, owner states.",
        },
      },
      {
        term: "False Positive",
        termAr: "الإيجابية الكاذبة",
        definition: {
          ar: "تنبيه على نشاط شرعي، ضجيجه العالي يقتل ثقة المحللين.",
          en: "An alert on legitimate activity; high noise kills analyst trust.",
        },
      },
      {
        term: "Time to Detect",
        termAr: "زمن الاكتشاف",
        definition: {
          ar: "من حدث حتى تنبيه يصل محللًا قابلًا للفرز.",
          en: "From event to an alert reaching an analyst for triage.",
        },
      },
      {
        term: "Time to Contain",
        termAr: "زمن الاحتواء",
        definition: {
          ar: "من تنبيه حتى عزل أثر الحادث ومنع انتشاره.",
          en: "From alert to isolating incident impact and preventing spread.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مصفوفة تغطية وهمية: حالة كل تقنية وزمن اكتشافها وضجيجها\nmatrix = [\n    ("T1566", "detected", 5, 2),\n    ("T1059", "detected", 8, 12),   # مكشوفة لكن ضجيج عالٍ\n    ("T1547", "rule-gap", None, 0),\n    ("T1021", "visibility-gap", None, 0),\n    ("T1071", "detected", 6, 1),\n]\nfor tech, state, minutes, false_pos in matrix:\n    print(f"{tech}: {state} detect_min={minutes} false_pos_week={false_pos}")\ndetected = [m for m in matrix if m[1] == "detected"]\nprint(f"coverage={len(detected)}/{len(matrix)} ({len(detected)/len(matrix):.0%})")\nprint(f"mean_detect_min={sum(m[2] for m in detected)/len(detected):.1f}")',
    quiz: [
      {
        questionAr: "تغطية صادقة تحتاج مقامًا:",
        questionEn: "Honest coverage needs a denominator of:",
        optionsAr: [
          "تقنيات ملف خصم مختبرة فعلًا معلنة",
          "كل تقنيات ATT&CK دائمًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تقنيات مشهورة فقط، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "لا مقام، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Declared actually-tested profile techniques",
          "All ATT&CK techniques always, in all cases without any exception or later verification",
          "Only famous techniques, with no need for documentation, review, measurement, or follow-up at all",
          "No denominator, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr: "نسبة بلا مقام وتاريخ تضليل مهني.",
        explanationEn:
          "A rate without denominator and date is professional misleading.",
      },
      {
        questionAr: "قاعدة بلا اختبار منذ سنة:",
        questionEn: "A rule untested for a year:",
        optionsAr: [
          "أقوى من مختبرة، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "افتراض قد مات صامتًا بتغير مصدر أو صيغة",
          "لا تحتاج تاريخًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "مضمونة العمل، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Stronger than tested, regardless of data source, detection state, or current response time",
          "An assumption possibly dead silently from source or format change",
          "Needs no date, in all cases without any exception or later verification",
          "Guaranteed working, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr: "التحقق الدوري وتاريخه شرط ثقة بأي قاعدة.",
        explanationEn:
          "Periodic validation and its date condition trust in any rule.",
      },
      {
        questionAr: "ضجيج عالٍ جدًا في قاعدة مكشوفة:",
        questionEn: "Very high noise in a detected rule:",
        optionsAr: [
          "يخفي الفجوات، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "نجاح كامل، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "خطر تجاهل يحتاج ضبطًا وإعادة اختبار",
          "يزيد الأمان، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "Hides gaps, whatever the context, scope, or potential risk level to the organization",
          "Complete success, with no need for documentation, review, measurement, or follow-up at all",
          "Ignore-risk needing tuning and retest",
          "Increases security, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "تنبيه يتجاهله المحللون لا يحمي مهما صحت قاعدته.",
        explanationEn:
          "An alert analysts ignore protects nobody however correct its rule.",
      },
      {
        questionAr: "مقاييس تعرض معًا:",
        questionEn: "Metrics presented together:",
        optionsAr: [
          "نسبة فقط",
          "لون فقط",
          "عدد أدوات",
          "نسبة وزمن وضجيج وتاريخ تحقق",
        ],
        optionsEn: [
          "Rate only",
          "Color only",
          "Tool count",
          "Rate, time, noise, validation date",
        ],
        answer: 3,
        explanationAr: "رقم وحيد يخفي مقايضات خطيرة بين تغطية وسرعة وضجيج.",
        explanationEn:
          "One number hides dangerous trade-offs among coverage, speed, noise.",
      },
    ],
  },
  {
    slug: "purple-team-exercise-design",
    titleAr:
      "تصميم تمرين فريق بنفسجي (Purple Team Exercise Design): حلقة تعلم الأحمر والأزرق",
    titleEn: "Purple Team Exercise Design: The Red-Blue Learning Loop",
    summaryAr:
      "تمرين بنفسجي معلن خطوة بخطوة: أحمر ينفذ محاكاة آمنة، أزرق يراقب، معًا يحسنان كشفًا فورًا. تصميم جلسة بأهداف وتقنيات وأدوار وقياس قبل وبعد ومتابعة إصلاحات حتى الإغلاق.",
    summaryEn:
      "An announced step-by-step purple exercise: red runs safe emulation, blue watches, together they improve detection immediately. Designing a session with objectives, techniques, roles, before/after measurement, and fix follow-up to closure.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/resources/adversary-emulation-plans/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "تصميم جلسة بنفسجية بأهداف وتقنيات وأدوار وإيقاع وقياس.",
      "إدارة خطوة ونقاش وإصلاح وإعادة بعزو دقيق لكل تنبيه.",
      "بناء سجل إصلاحات ومتابعته حتى إغلاق وإعادة اختبار.",
      "حماية أمان نفسي وثقافة تعلم مشترك ضد خصم وهمي.",
    ],
    objectivesEn: [
      "Design a purple session with objectives, techniques, roles, rhythm, measurement.",
      "Run step, discussion, fix, rerun with precise alert attribution.",
      "Build a fix log and follow it to closure and retest.",
      "Protect psychological safety and shared learning culture against a fictional adversary.",
    ],
    explanationAr: [
      "تمرين الفريق البنفسجي (Purple Team Exercise) جلسة تعاونية معلنة: فريق أحمر أو ميسر ينفذ خطوة محاكاة آمنة واحدة من خطة موثقة، فريق أزرق يراقب أدواته وسجلاته مباشرة، ثم نقاش فوري: هل ظهرت؟ هل نبهت؟ لماذا أو لماذا لا؟ ويُصلح كشف أو يوثق فجوة بمالك قبل الخطوة التالية. لا مفاجآت ولا انتصارات؛ الهدف تعلم مشترك سريع يبني كشفًا حقيقيًا في أيام بدل أشهر من تقارير متبادلة.",
      "تصميم جلسة ناجحة يبدأ قبلها: أهداف وتقنيات مختارة من مصفوفة تغطية وفجواتها، بيئة مختبر أو نطاق مصرح آمن، أدوار معلنة (ميسر، منفذ محاكاة، محللو أزرق، موثق، صاحب قرار إصلاح)، جدول خطوات بزمن لكل خطوة ونقاشها، وقياس قبل: حالة كشف كل تقنية الحالية. أثناء الجلسة قاعدة ذهبية: خطوة واحدة ثم توقف ونقاش؛ تنفيذ سلسلة كاملة بلا توقف يضيع عزو كل تنبيه لخطوته ويحول التعلم لعرض.",
      "بعد الجلسة: سجل إصلاحات (Fix Log) بكل فجوة ومالك وموعد وإعادة اختبار، وقياس بعد يقارن تغطية قبل، وتقرير قصير يشارك بلا لوم أشخاص. تمرين بنفسجي بلا متابعة إصلاحات اجتماع ممتع بلا أثر؛ وبلا أمان نفسي — لا سخرية من فجوة ولا احتفال بإحراج مدافع — يتوقف الناس عن إظهار الحقيقة. الثقافة هنا تقنية بقدر الأدوات: فضول مشترك ضد خصم وهمي، لا أحمر ضد أزرق.",
    ],
    explanationEn: [
      "A purple team exercise is an announced collaborative session: a red team or facilitator executes one safe emulation step from a documented plan, the blue team watches its tools and logs live, then immediate discussion: did it appear? Did it alert? Why or why not? Detection is fixed or a gap documented with owner before the next step. No surprises, no victories; the goal is fast shared learning building real detection in days instead of months of exchanged reports.",
      "Successful session design starts beforehand: objectives and techniques chosen from the coverage matrix and its gaps, a safe lab or authorized scope, declared roles (facilitator, emulation operator, blue analysts, documenter, fix decision-maker), a step schedule with time per step and discussion, and before-measurement: each technique's current detection state. During the session, a golden rule: one step, then stop and discuss; running a full chain without stopping loses attribution of each alert to its step and turns learning into show.",
      "After the session: a fix log with every gap, owner, date, and retest; after-measurement comparing coverage before; and a short report shared without blaming people. A purple exercise without fix follow-up is a pleasant meeting without impact; without psychological safety — no mocking gaps, no celebrating defender embarrassment — people stop showing truth. Culture here is as technical as tools: shared curiosity against a fictional adversary, not red versus blue.",
    ],
    sections: [
      {
        title: {
          ar: "إيقاع جلسة بنفسجية خطوة بخطوة",
          en: "Rhythm of a step-by-step purple session",
        },
        paragraphs: {
          ar: [
            "إيقاع مجرب: تقديم خطوة وهدف كشفها دقيقتان، تنفيذ آمن موثق، مراقبة أزرق صامتة قصيرة، نقاش ماذا ظهر وأين، إصلاح فوري إن أمكن أو توثيق فجوة بمالك، إعادة خطوة نفسها بعد إصلاح لترى التنبيه يولد، ثم انتقال. عشر خطوات بهذا الإيقاع في يوم تبني كشفًا أكثر من مئة خطوة صامتة بلا نقاش.",
            "وثق كل خطوة بسطر: تقنية، نتيجة قبل، إصلاح، نتيجة بعد، مالك متابعة. هذا السطر يحدث مصفوفة تغطيتك مباشرة.",
          ],
          en: [
            "A proven rhythm: present step and detection goal in two minutes, documented safe execution, short silent blue observation, discuss what appeared where, immediate fix if possible or document gap with owner, rerun the same step after fixing to watch the alert be born, then move on. Ten steps at this rhythm in a day build more detection than a hundred silent steps without discussion.",
            "Document each step in one line: technique, before result, fix, after result, follow-up owner. That line updates your coverage matrix directly.",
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
          ar: "أمان نفسي وقياس قبل وبعد",
          en: "Psychological safety and before/after measurement",
        },
        paragraphs: {
          ar: [
            "اتفق صراحة في الافتتاح: لا لوم أشخاص، فجوة اليوم اكتشاف مشترك لا فشل فرد، وأسئلة «لماذا لم نرَ؟» عن أنظمة وعمليات لا عن كفاءة أفراد. ميسر يحمي الإيقاع والثقافة معًا، ويوقف أي استعراض انتصار. فرق تثق ببعضها تظهر فجواتها مبكرًا فتصلحها رخيصًا.",
            "قياس قبل وبعد بأرقام مصفوفة التغطية نفسها: تقنيات مكشوفة قبل الجلسة وبعد إصلاحاتها وإعادة اختباراتها، وزمن اكتشاف وضجيج. أثر جلسة يقاس بتغير أرقام لا بانطباع حماس.",
          ],
          en: [
            "Agree explicitly at opening: no blaming people, today's gap is a shared discovery not individual failure, and 'why did we not see?' questions target systems and processes, not individual competence. A facilitator protects rhythm and culture together and stops any victory showmanship. Teams trusting each other reveal gaps early and fix them cheaply.",
            "Before/after measurement uses the coverage matrix's own numbers: techniques detected before the session and after its fixes and retests, detection time, and noise. A session's impact is measured by changed numbers, not enthusiasm impressions.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: قياس أثر جلسة بنفسجية قبل وبعد",
          en: "Safe hands-on lab: measuring a purple session's before/after impact",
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
            '# أثر جلسة بنفسجية وهمية: كشف قبل وبعد لكل تقنية\nsession = [\n    ("T1566", True, True),    # مكشوفة قبل وبعد\n    ("T1547", False, True),   # أصلحت أثناء الجلسة\n    ("T1021", False, False),  # فجوة رؤية بقيت بمالك وموعد\n    ("T1071", False, True),   # أصلحت أثناء الجلسة\n    ("T1059", True, True),\n]\nbefore = sum(1 for _, b, _ in session if b)\nafter = sum(1 for _, _, a in session if a)\nfor tech, b, a in session:\n    print(f"{tech}: before={b} after={a}")\nprint(f"coverage_before={before}/{len(session)} coverage_after={after}/{len(session)}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نتائج خمس تقنيات قبل جلسة وبعدها. (2-3) عدّ مكشوفة قبل وبعد. (4-5) طباعة كل تقنية. (6) تغطية من 2 إلى 4 من 5. فجوة T1021 الباقية لا تخفى؛ تدخل سجل إصلاحات بمالك وموعد وإعادة اختبار. أثر جلسة بأرقام مقارنة لا بانطباع.",
            en: "Line by line: (1) five techniques' before/after session results. (2-3) count detected before and after. (4-5) print each technique. (6) coverage from 2 to 4 of 5. Remaining T1021 gap is not hidden; it enters the fix log with owner, date, retest. Session impact in comparative numbers, not impression.",
          },
          expectedOutput:
            "T1566: before=True after=True\nT1547: before=False after=True\nT1021: before=False after=False\nT1071: before=False after=True\nT1059: before=True after=True\ncoverage_before=2/5 coverage_after=4/5",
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
          ar: "جدول قرار: قرار تصميم جلسة بنفسجية؟",
          en: "Decision table: A purple session design decision?",
        },
        headers: {
          ar: ["الموقف", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "خطوة لم تُكشف أثناء جلسة",
              "توقف وناقش وأصلح أو وثق بمالك",
              "عزو وتعلم فوري جوهر البنفسجي",
            ],
            cellsEn: [
              "Step undetected during session",
              "Stop, discuss, fix or document with owner",
              "Attribution and immediate learning are purple's core",
            ],
          },
          {
            cellsAr: [
              "حماس لتنفيذ سلسلة كاملة بلا توقف",
              "خطوة واحدة ثم نقاش دائمًا",
              "بلا توقف يضيع عزو التنبيهات",
            ],
            cellsEn: [
              "Enthusiasm to run full chain unstopped",
              "One step then discussion, always",
              "Without stopping, alert attribution is lost",
            ],
          },
          {
            cellsAr: [
              "فجوة أحرجت محللًا أمام زملائه",
              "حماية أمان نفسي بلا لوم",
              "ثقة تظهر الفجوات مبكرًا",
            ],
            cellsEn: [
              "Gap embarrassed an analyst before peers",
              "Protect psychological safety, no blame",
              "Trust reveals gaps early",
            ],
          },
          {
            cellsAr: [
              "إصلاحات جلسة بلا مالك وموعد",
              "سجل إصلاحات ومتابعة وإعادة اختبار",
              "بلا متابعة لا أثر للجلسة",
            ],
            cellsEn: [
              "Session fixes without owner/date",
              "Fix log, follow-up, retest",
              "Without follow-up, no session impact",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بنفسجي بلا متابعة إصلاحات",
          en: "Purple without fix follow-up",
        },
        body: {
          ar: "جلسة تنتهي بحماس وفجوات بلا مالك وموعد وإعادة اختبار اجتماع لا تحسين. سجل إصلاحات يراجع حتى إغلاق كل بند.",
          en: "A session ending in enthusiasm with ownerless, dateless gaps and no retest is a meeting, not improvement. A fix log reviewed until every item closes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ثقافة لوم وانتصار",
          en: "Blame and victory culture",
        },
        body: {
          ar: "سخرية من فجوة أو احتفال بإحراج مدافع يقتل إظهار الحقيقة. خصم وهمي مشترك وأمان نفسي صريح من الافتتاح.",
          en: "Mocking a gap or celebrating defender embarrassment kills truth-showing. A shared fictional adversary and explicit psychological safety from opening.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة جلسة بنفسجية",
          en: "Purple session plan",
        },
        prompt: {
          ar: "صمم جلسة وهمية: خمس تقنيات من مصفوفة تغطية، أدوار، إيقاع خطوة ونقاش، قياس قبل وبعد، سجل إصلاحات.",
          en: "Design a fictional session: five techniques from a coverage matrix, roles, step-discussion rhythm, before/after measurement, fix log.",
        },
        requirements: {
          ar: ["خمس تقنيات وأدوار وإيقاع", "قياس وسجل إصلاحات"],
          en: ["Five techniques, roles, rhythm", "Measurement and fix log"],
        },
        hint: {
          ar: "اختر تقنيات فجوات مصفوفتك الأهم لا أسهلها.",
          en: "Choose your matrix's most important gap techniques, not easiest.",
        },
        solution: {
          language: "text",
          code: "تقنيات: T1547, T1021, T1071, T1053, T1005 من فجوات المصفوفة.\nأدوار: ميسر، منفذ محاكاة مختبر، محللان أزرق، موثق، صاحب قرار إصلاح.\nإيقاع: خطوة، مراقبة، نقاش، إصلاح/توثيق، إعادة خطوة.\nقياس: تغطية قبل وبعد. سجل إصلاحات بمالك وموعد وإعادة اختبار لكل فجوة باقية.",
          explanation: {
            ar: "خطة بهذا الإيقاع والقياس جلسة تعلم لا عرض مهارات.",
            en: "A plan with this rhythm and measurement is a learning session, not a skills show.",
          },
        },
      },
      {
        title: {
          ar: "سجل إصلاحات",
          en: "Fix log",
        },
        prompt: {
          ar: "اكتب شيفرة سجل إصلاحات وهمي تطبع بنودًا مفتوحة تجاوزت موعدها.",
          en: "Write fictional fix-log code printing open items past their date.",
        },
        requirements: {
          ar: ["بنود بمالك وموعد وحالة", "متأخرة مطبوعة بوضوح"],
          en: ["Items with owner, date, status", "Overdue printed clearly"],
        },
        hint: {
          ar: "قارن يوم الموعد بيوم حالي وهمي.",
          en: "Compare due day to a fictional current day.",
        },
        solution: {
          language: "python",
          code: "# سجل إصلاحات بنفسجي: بنود مفتوحة متأخرة\ntoday = 20\nfixes = [('T1021 visibility','systems',15,'open'),('T1547 rule','detection',25,'open'),('T1071 rule','detection',10,'closed')]\nfor name, owner, due, status in fixes:\n    overdue = status == 'open' and due < today\n    print(name, owner, f'due_day={due}', status, 'OVERDUE' if overdue else '')",
          explanation: {
            ar: "بند رؤية متأخر يظهر بوضوح لمتابعة قيادة لا لنسيان جماعي.",
            en: "An overdue visibility item shows clearly for leadership follow-up, not collective forgetting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنفسجي تعاون معلن: خطوة محاكاة آمنة، مراقبة، نقاش، إصلاح فوري.",
      "إيقاع خطوة ونقاش يحفظ عزو التنبيهات ويبني تعلمًا سريعًا.",
      "قياس قبل وبعد بأرقام مصفوفة وسجل إصلاحات بمالك وموعد وإعادة.",
      "أمان نفسي بلا لوم شرط إظهار فجوات وإصلاحها مبكرًا.",
    ],
    takeawaysEn: [
      "Purple is announced collaboration: safe emulation step, observation, discussion, immediate fix.",
      "Step-discussion rhythm preserves alert attribution and builds fast learning.",
      "Before/after measurement in matrix numbers; fix log with owner, date, retest.",
      "Psychological safety without blame conditions revealing and fixing gaps early.",
    ],
    glossary: [
      {
        term: "Purple Team Exercise",
        termAr: "تمرين الفريق البنفسجي",
        definition: {
          ar: "جلسة تعاونية معلنة خطوة بخطوة لبناء كشف وتحسينه فورًا.",
          en: "An announced step-by-step collaborative session building and improving detection immediately.",
        },
      },
      {
        term: "Facilitator",
        termAr: "الميسر",
        definition: {
          ar: "من يحمي إيقاع الجلسة وثقافتها وأهداف قياسها.",
          en: "Who protects session rhythm, culture, and measurement goals.",
        },
      },
      {
        term: "Fix Log",
        termAr: "سجل الإصلاحات",
        definition: {
          ar: "قائمة فجوات بمالك وموعد وإعادة اختبار تراجع حتى الإغلاق.",
          en: "A gap list with owner, date, retest, reviewed until closure.",
        },
      },
      {
        term: "Psychological Safety",
        termAr: "الأمان النفسي",
        definition: {
          ar: "ثقة أن إظهار فجوة أو خطأ لا يقابل بلوم أو سخرية.",
          en: "Trust that revealing a gap or error meets no blame or mockery.",
        },
      },
      {
        term: "Before/After Measurement",
        termAr: "قياس قبل وبعد",
        definition: {
          ar: "مقارنة تغطية وزمن وضجيج قبل جلسة وبعد إصلاحاتها.",
          en: "Comparing coverage, time, noise before a session and after its fixes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أثر جلسة بنفسجية وهمية: كشف قبل وبعد لكل تقنية\nsession = [\n    ("T1566", True, True),    # مكشوفة قبل وبعد\n    ("T1547", False, True),   # أصلحت أثناء الجلسة\n    ("T1021", False, False),  # فجوة رؤية بقيت بمالك وموعد\n    ("T1071", False, True),   # أصلحت أثناء الجلسة\n    ("T1059", True, True),\n]\nbefore = sum(1 for _, b, _ in session if b)\nafter = sum(1 for _, _, a in session if a)\nfor tech, b, a in session:\n    print(f"{tech}: before={b} after={a}")\nprint(f"coverage_before={before}/{len(session)} coverage_after={after}/{len(session)}")',
    quiz: [
      {
        questionAr: "قلب تمرين بنفسجي:",
        questionEn: "Purple exercise's heart:",
        optionsAr: [
          "خطوة معلنة ونقاش وإصلاح فوري",
          "انتصار أحمر صامت",
          "تقرير بعد أشهر",
          "مفاجأة المدافعين",
        ],
        optionsEn: [
          "Announced step, discussion, immediate fix",
          "Silent red victory",
          "Report months later",
          "Surprising defenders",
        ],
        answer: 0,
        explanationAr: "تعاون معلن خطوة بخطوة يبني كشفًا بسرعة وعزو دقيق.",
        explanationEn:
          "Announced step-by-step collaboration builds detection fast with precise attribution.",
      },
      {
        questionAr: "تنفيذ سلسلة كاملة بلا توقف يضيع:",
        questionEn: "Running a full chain unstopped loses:",
        optionsAr: [
          "وقت الغداء، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "عزو كل تنبيه لخطوته",
          "حماس الفريق، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "لون المصفوفة، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Lunch time, in all cases without any exception or later verification",
          "Attribution of each alert to its step",
          "Team enthusiasm, whatever the context, scope, or potential risk level to the organization",
          "Matrix color, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "بلا توقف ونقاش لا تعرف أي خطوة ولدت أي تنبيه.",
        explanationEn:
          "Without stopping and discussion you cannot know which step generated which alert.",
      },
      {
        questionAr: "جلسة بلا سجل إصلاحات ومتابعة:",
        questionEn: "A session without fix log and follow-up:",
        optionsAr: [
          "تحسين كامل، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "قياس صادق، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "اجتماع بلا أثر مضمون",
          "ثقافة مثالية، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Complete improvement, with no need for documentation, review, measurement, or follow-up at all",
          "Honest measurement, in all cases without any exception or later verification",
          "A meeting with no guaranteed impact",
          "Perfect culture, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "فجوات بلا مالك وموعد وإعادة اختبار تنسى ولا تغلق.",
        explanationEn:
          "Gaps without owner, date, retest are forgotten, never closed.",
      },
      {
        questionAr: "أمان نفسي في جلسة يعني:",
        questionEn: "Psychological safety in a session means:",
        optionsAr: [
          "مدح كل شيء، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "منع الأسئلة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "إخفاء الفجوات، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "إظهار حقيقة بلا لوم أشخاص",
        ],
        optionsEn: [
          "Praising everything, whatever the context, scope, or potential risk level to the organization",
          "Banning questions, with no need for documentation, review, measurement, or follow-up at all",
          "Hiding gaps, regardless of data source, detection state, or current response time",
          "Showing truth without blaming people",
        ],
        answer: 3,
        explanationAr: "ثقة إظهار فجوة مبكرًا لإصلاح رخيص مشترك.",
        explanationEn: "Trust to reveal gaps early for cheap shared fixing.",
      },
    ],
  },
  {
    slug: "bloodhound-defensive-reading",
    titleAr:
      "قراءة BloodHound الدفاعية (Defensive BloodHound Reading): خريطة علاقات Active Directory",
    titleEn:
      "Defensive BloodHound Reading: The Active Directory Relationship Map",
    summaryAr:
      "BloodHound أداة تحليل علاقات في Active Directory ترسم طرقًا من حسابات عادية لصلاحيات عليا عبر عضويات وصلاحيات. قراءة دفاعية مصرحة: جمع بيانات تدقيق، فهم عقد وحواف ومسارات، قطع الطرق الخطرة، دون أي استغلال.",
    summaryEn:
      "BloodHound is an Active Directory relationship-analysis tool mapping paths from ordinary accounts to high privilege via memberships and permissions. Authorized defensive reading: audit data collection, understanding nodes, edges, paths, cutting dangerous routes, with no exploitation.",
    duration: "75 دقيقة",
    source: "https://github.com/BloodHoundAD/BloodHound",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "قراءة خريطة علاقات AD: عقد وحواف ومسارات وهدف عليا.",
      "ترتيب مسارات خطرة وقطع أرخص حافة بتحقق عمل وإعادة رسم.",
      "حماية بيانات خريطة صلاحيات وحذفها موثقًا بعد تدقيق مصرح.",
      "تمييز مسار شرعي موثق يراقب من منسي يقطع.",
    ],
    objectivesEn: [
      "Read an AD relationship map: nodes, edges, paths, high target.",
      "Rank dangerous paths and cut cheapest edge with business verification and redraw.",
      "Protect privilege-map data and documented-delete it after authorized audit.",
      "Distinguish a documented legitimate path to monitor from a forgotten one to cut.",
    ],
    explanationAr: [
      "BloodHound أداة مفتوحة المصدر تحلل علاقات Active Directory — خدمة هويات الشركات — وترسمها رسمًا بيانيًا (Graph): عقد (Nodes) هي حسابات ومجموعات وأجهزة، وحواف (Edges) هي علاقات كعضوية مجموعة أو صلاحية على جهاز أو حق تغيير كلمة حساب. بسؤال الرسم «ما أقصر طريق من هذا الحساب العادي إلى مسؤولي المجال؟» تظهر مسارات (Paths) غير مباشرة لا تراها قوائم الصلاحيات المنفصلة. في هذا الكورس تقرأ الخريطة دفاعيًا وبتصريح تدقيق صريح أو في مختبر AD وهمي تملكه، لتقطع الطرق الخطرة قبل خصم، دون تنفيذ أي خطوة استغلال على بيئة حقيقية.",
      "مفاهيم قراءة أساسية: عقدة بداية حساب عادي، عقدة هدف مجموعة عليا كمسؤولي المجال (Domain Admins)، حافة عضوية تعني انتماء لمجموعة ترث صلاحياتها، حافة صلاحية تعني قدرة تحكم بجهاز أو حساب، ومسار سلسلة حواف متصلة. طريق من ثلاث حواف عبر مجموعة منسية وحساب خدمة مفرط الصلاحية أخطر من صلاحية مباشرة واحدة معروفة ومراقبة، لأن لا أحد يراه كاملًا. مهمة المدافع تحويل كل مسار خطر لقرار: إزالة عضوية، تقليص صلاحية، فصل حساب، أو مراقبة مشددة مبررة.",
      "جمع بيانات BloodHound في بيئة حقيقية نشاط تدقيق حساس يحتاج تصريحًا مكتوبًا صريحًا يشمله، لأنه يكشف خريطة صلاحيات كاملة هي نفسها معلومات خطرة يجب حمايتها وتشفيرها وحذفها بعد التدقيق. في مختبرك الوهمي بمفهوم GOAD تتعلم القراءة بأمان كامل. واذكر سياق أدوات تجارية مشابهة وأدوات إطار محاكاة كـCobalt Strike تذكر هنا كسياق صناعي فقط يعرفه المدافعون اسمًا، لا موضوع تدريب تنفيذي في هذا الكورس إطلاقًا.",
    ],
    explanationEn: [
      "BloodHound is an open-source tool analyzing Active Directory relationships — the corporate identity service — drawing them as a graph: nodes are accounts, groups, and machines; edges are relationships such as group membership, permission on a machine, or right to change an account's password. Asking the graph 'what is the shortest path from this ordinary account to Domain Admins?' reveals indirect paths separate permission lists never show. In this course you read the map defensively with explicit audit authorization or in a fictional AD lab you own, cutting dangerous paths before an adversary, executing no exploitation step on a real environment.",
      "Core reading concepts: a start node ordinary account, a target node high group such as Domain Admins, a membership edge meaning belonging to a group inheriting its privileges, a permission edge meaning control capability over a machine or account, and a path as a connected edge chain. A three-edge path via a forgotten group and an over-privileged service account is more dangerous than one known monitored direct privilege, because nobody sees it whole. The defender's job turns each dangerous path into a decision: remove membership, reduce permission, separate account, or justified strict monitoring.",
      "Collecting BloodHound data in a real environment is sensitive audit activity needing explicit written authorization covering it, because it reveals a complete privilege map that is itself dangerous information to protect, encrypt, and delete after audit. In your fictional GOAD-spirit lab you learn reading in complete safety. Commercial similar tools and emulation frameworks such as Cobalt Strike are mentioned here as industry context defenders know by name only, never operational training subjects in this course.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة مسار خطر وتحويله لقرار قطع",
          en: "Reading a dangerous path into a cut decision",
        },
        paragraphs: {
          ar: [
            "مسار وهمي: حساب مستخدم عادي عضو في مجموعة دعم قديمة، المجموعة تملك صلاحية إدارية على خادم، على الخادم حساب خدمة بصلاحية مجال عليا. ثلاث حواف تصل العادي بالعليا. قرارات قطع متعددة: إزالة عضوية قديمة، تقليص صلاحية مجموعة على خادم، فصل حساب خدمة وتقليصه. قطع حافة واحدة يكسر المسار؛ اختر الأرخص عملًا والأقل كسرًا لعمل شرعي، ثم أعد رسم الخريطة لتثبت اختفاء المسار وظهور بدائل محتملة.",
            "رتّب المسارات بقصرها وحساسية هدفها وعدد حسابات بدايتها؛ مسار قصير من حسابات كثيرة لهدف عليا أولوية قصوى. وثق كل قطع بمالك وموعد وإعادة رسم.",
          ],
          en: [
            "Fictional path: ordinary user account member of an old support group; the group holds admin permission on a server; on the server a service account holds high domain privilege. Three edges connect ordinary to high. Multiple cut decisions: remove old membership, reduce group permission on server, separate and reduce service account. Cutting one edge breaks the path; choose cheapest for business, least breaking legitimate work, then redraw the map proving the path vanished and revealing possible alternatives.",
            "Rank paths by shortness, target sensitivity, and number of start accounts; a short path from many accounts to a high target is top priority. Document each cut with owner, date, and redraw.",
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
          ar: "حماية خريطة الصلاحيات نفسها",
          en: "Protecting the privilege map itself",
        },
        paragraphs: {
          ar: [
            "بيانات علاقات AD خريطة كنز لخصم إن تسربت. عاملها كبيانات حساسة قصوى: جمع مصرح فقط، تخزين مشفر بمحطة تدقيق معزولة، وصول محدود بأسماء، حذف موثق بعد إصلاحات وإعادة رسم، ولا مشاركة في تقارير واسعة إلا بملخصات مسارات مقطوعة دون خريطة كاملة. تدقيق يخلق خطرًا أكبر مما يصلح فشل مهني.",
            "في مختبرك الوهمي تعلم القراءة والقطع وإعادة الرسم ببيانات مصطنعة كاملة الأمان، وهي مهارة تنتقل لتدقيق مصرح لاحقًا بإشراف وخبرة.",
          ],
          en: [
            "AD relationship data is a treasure map for an adversary if leaked. Treat it as maximally sensitive: authorized collection only, encrypted storage on an isolated audit workstation, named limited access, documented deletion after fixes and redraw, and no wide report sharing beyond cut-path summaries without the full map. An audit creating more risk than it fixes is professional failure.",
            "In your fictional lab learn reading, cutting, and redrawing with fully safe fabricated data — a skill transferring later to authorized audit under supervision and experience.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: تحليل مسار صلاحيات وهمي وقطع حافة منه",
          en: "Safe hands-on lab: analyzing a fictional privilege path and cutting an edge",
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
            '# مسار صلاحيات وهمي في رسم علاقات: عقد وحواف وقطع حافة خطرة\nedges = [\n    ("lab-user", "old-support-group"),\n    ("old-support-group", "lab-server"),\n    ("lab-server", "svc-high-privilege"),\n    ("svc-high-privilege", "domain-admins"),\n]\nprint("path:", " -> ".join([edges[0][0]] + [dst for _, dst in edges]))\nprint("path_length_edges=", len(edges))\n# قرار قطع دفاعي: إزالة عضوية قديمة تكسر المسار كاملًا\nedges_after = [e for e in edges if e != ("lab-user", "old-support-group")]\nreachable = any(dst == "domain-admins" for _, dst in edges_after) and len(edges_after) == len(edges)\nprint("edges_after_cut=", len(edges_after), "full_path_intact=", reachable)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حواف مسار وهمي من مستخدم عادي لمسؤولي مجال عبر مجموعة قديمة وخادم وحساب خدمة. (2) طباعة المسار كاملًا بسلسلة أسهم. (3) طوله أربع حواف. (4) قطع حافة العضوية القديمة دفاعيًا. (5) فحص بقاء مسار كامل: لا. قطع حافة واحدة رخيصة يكسر سلسلة خطرة كاملة؛ أعد الرسم بعد كل قطع لكشف مسارات بديلة.",
            en: "Line by line: (1) fictional path edges from ordinary user to Domain Admins via old group, server, service account. (2) print full path as arrow chain. (3) length four edges. (4) defensively cut the old membership edge. (5) check full path intact: no. Cutting one cheap edge breaks a whole dangerous chain; redraw after each cut to reveal alternative paths.",
          },
          expectedOutput:
            "path: lab-user -> old-support-group -> lab-server -> svc-high-privilege -> domain-admins\npath_length_edges= 4\nedges_after_cut= 3 full_path_intact= False",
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
          ar: "جدول قرار: مسار خطر ظهر في خريطة: قرارك؟",
          en: "Decision table: A dangerous path appeared in the map: your decision?",
        },
        headers: {
          ar: ["الحالة", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مسار قصير من حسابات كثيرة لهدف عليا",
              "قطع أرخص حافة فورًا وإعادة رسم",
              "أولوية قصوى بخطر واسع",
            ],
            cellsEn: [
              "Short path from many accounts to high target",
              "Cut cheapest edge now, redraw",
              "Top priority, wide risk",
            ],
          },
          {
            cellsAr: [
              "عضوية مجموعة قديمة بلا مالك في مسار",
              "إزالة بعد تحقق عمل",
              "حافة منسية تكسر مسارًا كاملًا",
            ],
            cellsEn: [
              "Old group membership, no owner, in path",
              "Remove after business verification",
              "Forgotten edge breaks whole path",
            ],
          },
          {
            cellsAr: [
              "مسار شرعي موثق لمهندسي إدارة",
              "مراقبة مشددة وتوثيق لا قطع أعمى",
              "عمل حقيقي يحتاج طريقًا مضبوطًا",
            ],
            cellsEn: [
              "Documented legitimate path for admin engineers",
              "Strict monitoring and documentation, no blind cut",
              "Real work needs a controlled path",
            ],
          },
          {
            cellsAr: [
              "خريطة صلاحيات كاملة في تقرير واسع",
              "ملخص مسارات مقطوعة فقط وحماية خريطة",
              "الخريطة نفسها معلومات خطرة",
            ],
            cellsEn: [
              "Full privilege map in wide report",
              "Cut-path summary only, protect map",
              "The map itself is dangerous information",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "جمع بيانات علاقات بلا تصريح صريح",
          en: "Collecting relationship data without explicit authorization",
        },
        body: {
          ar: "خريطة صلاحيات كاملة نشاط تدقيق حساس لا يدخل نطاقًا ضمنيًا. تصريح مكتوب يشمله وحماية وحذف موثقان، أو مختبر وهمي فقط.",
          en: "A complete privilege map is sensitive audit activity never implicitly in scope. Written authorization covering it with documented protection and deletion, or fictional lab only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قطع مسارات بلا تحقق عمل شرعي",
          en: "Cutting paths without verifying legitimate work",
        },
        body: {
          ar: "حافة قد تحمل عمل إدارة حقيقيًا؛ قطع أعمى يكسر عملًا ويدفع التفافات. تحقق مالك وبديل، اقطع الأرخص، أعد رسم وقياس.",
          en: "An edge may carry real admin work; blind cutting breaks work and drives workarounds. Verify owner and alternative, cut cheapest, redraw and measure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خريطة مسارات وهمية وقرارات قطع",
          en: "Fictional path map and cut decisions",
        },
        prompt: {
          ar: "ارسم ثلاثة مسارات وهمية لهدف عليا، رتبها بخطورة، واختر حافة قطع لكل بمبرر عمل.",
          en: "Draw three fictional paths to a high target, rank by danger, choose a cut edge per path with business rationale.",
        },
        requirements: {
          ar: ["ثلاثة مسارات مرتبة", "حافة قطع مبررة لكل مسار"],
          en: ["Three ranked paths", "Justified cut edge per path"],
        },
        hint: {
          ar: "الأقصر والأوسع بداية والأعلى هدفًا أولًا.",
          en: "Shortest, widest start, highest target first.",
        },
        solution: {
          language: "text",
          code: "مسار1 (أخطر): مستخدمون كثر ← مجموعة قديمة ← خادم ← حساب خدمة عليا ← مسؤولون. قطع: عضوية قديمة.\nمسار2: مكتب مساعدة ← صلاحية خادم ← حساب خدمة. قطع: تقليص صلاحية خادم.\nمسار3: مهندس إدارة موثق ← مسؤولون. لا قطع؛ مراقبة مشددة وحساب منفصل.",
          explanation: {
            ar: "قرار لكل مسار بين قطع ومراقبة مبررة نضج تدقيق دفاعي.",
            en: "A per-path decision between cut and justified monitoring is defensive audit maturity.",
          },
        },
      },
      {
        title: {
          ar: "أقصر مسار برمجيًا",
          en: "Shortest path in code",
        },
        prompt: {
          ar: "اكتب شيفرة تحسب طول أقصر مسار وهمي بين عقدتين في رسم صغير.",
          en: "Write code computing shortest fictional path length between two nodes in a small graph.",
        },
        requirements: {
          ar: ["رسم حواف وهمي", "طول أقصر مسار مطبوع"],
          en: ["Fictional edge graph", "Printed shortest path length"],
        },
        hint: {
          ar: "بحث بالعرض أولًا من عقدة البداية.",
          en: "Breadth-first search from the start node.",
        },
        solution: {
          language: "python",
          code: "# أقصر مسار في رسم علاقات وهمي صغير\nfrom collections import deque\ngraph = {'user':['group'],'group':['server','helpdesk'],'server':['admins'],'helpdesk':['server'],'admins':[]}\ndef shortest(start, goal):\n    queue = deque([(start,0)]); seen={start}\n    while queue:\n        node, dist = queue.popleft()\n        if node == goal: return dist\n        for nxt in graph[node]:\n            if nxt not in seen:\n                seen.add(nxt); queue.append((nxt,dist+1))\n    return None\nprint('shortest_edges=', shortest('user','admins'))",
          explanation: {
            ar: "أقصر مسار ثلاث حواف؛ قصر المسار واتساع بدايته يحددان أولوية قطعه.",
            en: "Shortest path is three edges; path shortness and start width set cut priority.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BloodHound خريطة علاقات AD: عقد وحواف ومسارات غير مباشرة لصلاحية عليا.",
      "قراءة دفاعية مصرحة أو مختبر وهمي فقط، وقطع أرخص حافة وإعادة رسم.",
      "خريطة الصلاحيات معلومات خطرة تحمى وتشفر وتحذف موثقًا.",
      "مسار شرعي موثق يراقب بشدة ولا يقطع أعمى كسرًا للعمل.",
    ],
    takeawaysEn: [
      "BloodHound is an AD relationship map: nodes, edges, indirect paths to high privilege.",
      "Authorized defensive reading or fictional lab only; cut cheapest edge and redraw.",
      "The privilege map is dangerous information: protect, encrypt, documented deletion.",
      "A documented legitimate path is strictly monitored, not blindly cut breaking work.",
    ],
    glossary: [
      {
        term: "Graph",
        termAr: "الرسم البياني للعلاقات",
        definition: {
          ar: "عقد وحواف تمثل حسابات ومجموعات وعلاقات صلاحية بينها.",
          en: "Nodes and edges representing accounts, groups, and permission relationships.",
        },
      },
      {
        term: "Node",
        termAr: "العقدة",
        definition: {
          ar: "حساب أو مجموعة أو جهاز في خريطة علاقات.",
          en: "An account, group, or machine in a relationship map.",
        },
      },
      {
        term: "Edge",
        termAr: "الحافة",
        definition: {
          ar: "علاقة عضوية أو صلاحية تصل عقدتين في مسار.",
          en: "A membership or permission relationship connecting two nodes in a path.",
        },
      },
      {
        term: "Path",
        termAr: "المسار",
        definition: {
          ar: "سلسلة حواف متصلة من بداية لهدف صلاحية.",
          en: "A connected edge chain from start to privilege target.",
        },
      },
      {
        term: "Domain Admins",
        termAr: "مسؤولي المجال",
        definition: {
          ar: "مجموعة صلاحية عليا في Active Directory هدف مسارات خطرة.",
          en: "A high-privilege Active Directory group, target of dangerous paths.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مسار صلاحيات وهمي في رسم علاقات: عقد وحواف وقطع حافة خطرة\nedges = [\n    ("lab-user", "old-support-group"),\n    ("old-support-group", "lab-server"),\n    ("lab-server", "svc-high-privilege"),\n    ("svc-high-privilege", "domain-admins"),\n]\nprint("path:", " -> ".join([edges[0][0]] + [dst for _, dst in edges]))\nprint("path_length_edges=", len(edges))\n# قرار قطع دفاعي: إزالة عضوية قديمة تكسر المسار كاملًا\nedges_after = [e for e in edges if e != ("lab-user", "old-support-group")]\nreachable = any(dst == "domain-admins" for _, dst in edges_after) and len(edges_after) == len(edges)\nprint("edges_after_cut=", len(edges_after), "full_path_intact=", reachable)',
    quiz: [
      {
        questionAr: "عقدة في خريطة BloodHound قد تكون:",
        questionEn: "A BloodHound map node can be:",
        optionsAr: [
          "حسابًا أو مجموعة أو جهازًا",
          "شعارًا",
          "لون تقرير",
          "موعد اجتماع",
        ],
        optionsEn: [
          "Account, group, or machine",
          "Logo",
          "Report color",
          "Meeting time",
        ],
        answer: 0,
        explanationAr: "العقد كيانات هوية وأجهزة تصلها حواف علاقات.",
        explanationEn:
          "Nodes are identity entities and machines connected by relationship edges.",
      },
      {
        questionAr: "مسار قصير من حسابات كثيرة لهدف عليا:",
        questionEn: "A short path from many accounts to a high target:",
        optionsAr: [
          "أولوية دنيا",
          "أولوية قصوى لقطع أرخص حافة",
          "يخفى عن التقرير",
          "يوسع أكثر",
        ],
        optionsEn: [
          "Lowest priority",
          "Top priority to cut cheapest edge",
          "Hidden from report",
          "Widened further",
        ],
        answer: 1,
        explanationAr: "قصر واتساع وحساسية هدف تجعل الخطر واسعًا وسهلًا.",
        explanationEn:
          "Shortness, width, and target sensitivity make risk wide and easy.",
      },
      {
        questionAr: "جمع بيانات علاقات AD يحتاج:",
        questionEn: "Collecting AD relationship data needs:",
        optionsAr: [
          "نشرًا واسعًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "لا شيء، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تصريح تدقيق صريح وحماية وحذفًا موثقًا",
          "فضولًا فقط، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "Wide publishing, in all cases without any exception or later verification",
          "Nothing, whatever the context, scope, or potential risk level to the organization",
          "Explicit audit authorization, protection, documented deletion",
          "Curiosity only, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 2,
        explanationAr: "الخريطة الكاملة معلومات خطرة ونشاط حساس لا ضمني.",
        explanationEn:
          "The complete map is dangerous information and sensitive, non-implicit activity.",
      },
      {
        questionAr: "قطع حافة واحدة في مسار:",
        questionEn: "Cutting one edge in a path:",
        optionsAr: [
          "يمحو السجلات، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "لا يغير شيئًا، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "يزيد الصلاحيات، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "يكسر المسار كاملًا إن لم يوجد بديل",
        ],
        optionsEn: [
          "Wipes logs, with no need for documentation, review, measurement, or follow-up at all",
          "Changes nothing, regardless of data source, detection state, or current response time",
          "Increases privileges, whatever the context, scope, or potential risk level to the organization",
          "Breaks the whole path if no alternative exists",
        ],
        answer: 3,
        explanationAr: "سلسلة تنكسر بحلقة مقطوعة؛ أعد الرسم لكشف بدائل.",
        explanationEn:
          "A chain breaks at a cut link; redraw to reveal alternatives.",
      },
    ],
  },
];
