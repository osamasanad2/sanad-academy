import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "atomic-red-team-caldera-lab",
    titleAr:
      "Atomic Red Team وCALDERA في المختبر (Atomic Red Team & CALDERA): محاكاة آمنة قابلة للتكرار",
    titleEn:
      "Atomic Red Team and CALDERA in the Lab: Safe, Repeatable Emulation",
    summaryAr:
      "أدوات محاكاة مفتوحة لقياس الكشف داخل مختبرك: Atomic Red Team اختبارات صغيرة مرقمة بتقنيات ATT&CK، وMITRE CALDERA منصة محاكاة خصم آلية. تشغيل آمن معزول، قراءة YAML، وقياس تنبيه لكل اختبار.",
    summaryEn:
      "Open emulation tools for measuring detection in your lab: Atomic Red Team small tests numbered by ATT&CK techniques, and MITRE CALDERA an automated adversary-emulation platform. Safe isolated operation, reading YAML, and measuring alerts per test.",
    duration: "75 دقيقة",
    source: "https://github.com/redcanaryco/atomic-red-team",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "شرح Atomic وCALDERA وفلسفة قياس كل منهما.",
      "قراءة YAML اختبار وتحليله وبوابة جاهزية قبل تشغيل.",
      "تطبيق منهجية قياس آمنة: لقطة واختبار ورصد وتنظيف وتوثيق.",
      "اختيار أداة بحسب سؤال قياس لا حماس.",
    ],
    objectivesEn: [
      "Explain Atomic and CALDERA and each measurement philosophy.",
      "Read and parse test YAML with a readiness gate before running.",
      "Apply safe measurement methodology: snapshot, test, observe, clean, document.",
      "Choose tools by measurement question, not enthusiasm.",
    ],
    explanationAr: [
      "Atomic Red Team مشروع مفتوح المصدر من Red Canary: مكتبة اختبارات صغيرة (Atomic Tests) كل منها يمثل تقنية ATT&CK واحدة مرقمة، بوصف ومتطلبات وأمر تنفيذ وطريقة تنظيف، مكتوبة بصيغة YAML — صيغة نصية منظمة لوصف بيانات بمفاتيح وقيم. فلسفته: اختبار ذري واحد، سؤال كشف واحد: هل رُصد؟ تشغله داخل مختبرك المعزول على جهاز تملكه، تراقب سجلاتك وتنبيهاتك، تنظف، وتوثق. صغر الاختبار يجعل النتيجة قابلة للعزو: تنبيه أو غيابه يخص هذه التقنية بعينها.",
      "MITRE CALDERA منصة محاكاة خصم آلية مفتوحة المصدر من MITRE نفسها: خادم يدير وكلاء (Agents) على أجهزة مختبر، وعمليات (Operations) تنفذ سلسلة قدرات (Abilities) مرتبطة بتقنيات ATT&CK، وخصوم معرفون (Adversaries) بملفات خطوات. قيمتها تكرارية وأتمتة قياس كشف عبر سلسلة كاملة، وخطرها إن أسيء استخدامها خارج مختبر أو تصريح كأي أداة محاكاة. في هذا الكورس: مختبر معزول فقط، أجهزة وهمية، قدرات بريئة القياس، وتنظيف وتوثيق كاملان.",
      "منهجية قياس آمنة ثابتة لأي أداة: (1) لقطة نظيفة وخط أساس سجلات. (2) اختبار واحد أو عملية قصيرة موثقة الهدف. (3) مراقبة ظهور وتنبيه وزمن. (4) تنظيف بأداة الاختبار نفسها وتحقق عودة الأساس. (5) توثيق تقنية ونتيجة وفجوة وإصلاح مقترح. كرر بعد إصلاح كشف لترى التنبيه يولد؛ هذه الحلقة — محاكاة، قياس، إصلاح، إعادة — هي قلب الفريق البنفسجي وستبني عليها الوحدة الثالثة.",
    ],
    explanationEn: [
      "Atomic Red Team is an open-source project by Red Canary: a library of small Atomic Tests, each representing one numbered ATT&CK technique, with description, prerequisites, execution command, and cleanup, written in YAML — a structured text format describing data with keys and values. Its philosophy: one atomic test, one detection question: was it observed? You run it in your isolated lab on a machine you own, watch logs and alerts, clean up, and document. The test's smallness makes results attributable: an alert or its absence belongs to this exact technique.",
      "MITRE CALDERA is an open-source automated adversary-emulation platform by MITRE itself: a server managing agents on lab machines, operations executing ability chains linked to ATT&CK techniques, and defined adversaries with step profiles. Its value is repeatability and automated detection measurement across a full chain; its risk if misused outside a lab or authorization is like any emulation tool. In this course: isolated lab only, fictional machines, benign measurement abilities, complete cleanup and documentation.",
      "A fixed safe measurement methodology for any tool: (1) clean snapshot and log baseline. (2) One test or short documented operation. (3) Observe appearance, alert, and time. (4) Clean up with the test's own method and verify baseline return. (5) Document technique, result, gap, proposed fix. Repeat after fixing detection to watch the alert be born; this loop — emulate, measure, fix, repeat — is the purple team's heart and unit three builds on it.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة اختبار ذري قبل تشغيله",
          en: "Reading an atomic test before running it",
        },
        paragraphs: {
          ar: [
            "لا تشغل اختبارًا لم تقرأه كاملًا: التقنية ورقمها، الوصف، المتطلبات، الأمر المنفذ حرفيًا، ما يغيره على الجهاز، وطريقة التنظيف. إن لم تفهم أثره أو لم يناسب مختبرك، لا تشغله. اختر اختبارات بريئة الأثر قابلة للعكس، على جهاز افتراضي بلقطة نظيفة، ووثق إصدار المكتبة وتاريخ الاختبار.",
            "في مختبر الدرس نقرأ YAML اختبار وهمي ونحلله برمجيًا دون تنفيذ أي أمر نظام؛ عادة القراءة قبل التشغيل هي الدرس العملي الأهم هنا.",
          ],
          en: [
            "Never run a test you have not read fully: technique and ID, description, prerequisites, the exact command, what it changes on the machine, and cleanup method. If you do not understand its effect or it does not fit your lab, do not run it. Choose benign, reversible tests, on a VM with a clean snapshot, and document library version and test date.",
            "In the lesson lab we read a fictional test's YAML and parse it in code without executing any system command; read-before-run is the most important practical habit here.",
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
          ar: "CALDERA في مختبر معزول: حدود صارمة",
          en: "CALDERA in an isolated lab: strict limits",
        },
        paragraphs: {
          ar: [
            "خادم CALDERA ووكلاؤه داخل شبكة مختبرك الداخلية فقط، بلا أي اتصال خارجي، وحسابات وهمية، وعمليات قصيرة موثقة الهدف تقيس كشفًا. أوقف الخادم والوكلاء عند الانتهاء، احذف بيانات العملية التجريبية، وعد بلقطة نظيفة. أي استخدام خارج مختبر تملكه أو نطاق مصرح مكتوب ممنوع منعًا باتًا في هذا الكورس.",
            "قارن الأداتين: Atomic لاختبار تقنية واحدة بعزو دقيق، CALDERA لسلسلة آلية متكررة بقياس شامل. اختر بحسب سؤال القياس لا بحسب حماس الأداة.",
          ],
          en: [
            "CALDERA server and agents inside your lab's internal network only, no external connection, fictional accounts, short documented operations measuring detection. Stop server and agents when done, delete trial operation data, restore clean snapshot. Any use outside a lab you own or written authorized scope is strictly forbidden in this course.",
            "Compare the tools: Atomic for one technique with precise attribution, CALDERA for a repeatable automated chain with comprehensive measurement. Choose by measurement question, not tool enthusiasm.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: قراءة اختبار YAML وهمي وتحليله دون تنفيذ",
          en: "Safe hands-on lab: reading and parsing a fictional YAML test without execution",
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
            '# قراءة اختبار ذري وهمي بصيغة YAML مبسطة وتحليله دون تنفيذ أي أمر\nyaml_text = """name: Lab detection check\ntechnique: T1059\nplatform: lab-vm\ncleanup: documented\n"""\ntest = {}\nfor line in yaml_text.strip().splitlines():\n    key, value = line.split(": ", 1)   # فصل مفتاح وقيمة\n    test[key] = value\nfor key in ["name", "technique", "platform", "cleanup"]:\n    print(f"{key}={test[key]}")\nprint("ready_to_run=", test["platform"] == "lab-vm" and test["cleanup"] == "documented")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نص YAML وهمي بأربعة مفاتيح. (2) قاموس فارغ. (3-5) فصل كل سطر لمفتاح وقيمة وتخزينه. (6-7) طباعة الحقول بترتيب معروف. (8) بوابة جاهزية: منصة مختبر وتنظيف موثق شرطان قبل أي تشغيل. نقرأ ونحلل فقط هنا؛ التشغيل الفعلي لأي اختبار داخل مختبرك المعزول بعد قراءته كاملًا ولقطة نظيفة.",
            en: "Line by line: (1) fictional YAML text with four keys. (2) empty dict. (3-5) split each line into key and value, store. (6-7) print fields in known order. (8) readiness gate: lab platform and documented cleanup are conditions before any run. We only read and parse here; actually running any test belongs in your isolated lab after full reading and a clean snapshot.",
          },
          expectedOutput:
            "name=Lab detection check\ntechnique=T1059\nplatform=lab-vm\ncleanup=documented\nready_to_run= True",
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
          ar: "جدول قرار: أي أداة محاكاة لسؤالك؟",
          en: "Decision table: Which emulation tool for your question?",
        },
        headers: {
          ar: ["سؤال القياس", "الأداة", "لماذا"],
          en: ["Measurement question", "Tool", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "هل تُكشف تقنية واحدة بعينها؟",
              "Atomic Red Team",
              "اختبار ذري بعزو دقيق",
            ],
            cellsEn: [
              "Is one exact technique detected?",
              "Atomic Red Team",
              "Atomic test, precise attribution",
            ],
          },
          {
            cellsAr: [
              "هل تُكشف سلسلة خصم كاملة تكراريًا؟",
              "CALDERA في مختبر",
              "عملية آلية بسلسلة قدرات",
            ],
            cellsEn: [
              "Is a full adversary chain detected repeatably?",
              "CALDERA in lab",
              "Automated operation, ability chain",
            ],
          },
          {
            cellsAr: [
              "ما فجوات رؤية مصادرنا؟",
              "خريطة رؤية قبل أدوات",
              "لا قياس بلا مصادر مفعلة",
            ],
            cellsEn: [
              "What are our source visibility gaps?",
              "Visibility map before tools",
              "No measurement without enabled sources",
            ],
          },
          {
            cellsAr: [
              "هل يعمل تنبيه بعد إصلاحه؟",
              "إعادة الاختبار الذري نفسه",
              "مقارنة قبل وبعد بعزو واحد",
            ],
            cellsEn: [
              "Does an alert work after fixing?",
              "Rerun the same atomic test",
              "Before/after comparison, one attribution",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تشغيل اختبار لم تقرأه",
          en: "Running an unread test",
        },
        body: {
          ar: "أمر لا تفهم أثره وتنظيفه لا يشغل حتى في مختبر. اقرأ كاملًا، اختر بريئًا قابلًا للعكس، لقطة نظيفة، ثم شغل وراقب ونظف ووثق.",
          en: "A command whose effect and cleanup you do not understand is not run even in a lab. Read fully, choose benign reversible, clean snapshot, then run, observe, clean, document.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أداة محاكاة خارج مختبر أو تصريح",
          en: "Emulation tool outside lab or authorization",
        },
        body: {
          ar: "Atomic وCALDERA أدوات قياس مشروعة في سياقها وممنوعة خارجه. مختبر معزول تملكه أو نطاق مكتوب صريح، بلا أي استثناء حماسي.",
          en: "Atomic and CALDERA are legitimate measurement tools in context and forbidden outside it. An isolated lab you own or explicit written scope, no enthusiastic exceptions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقة اختبار ذري",
          en: "Atomic test card",
        },
        prompt: {
          ar: "اختر تقنية واكتب بطاقة اختبار وهمي: رقم وهدف كشف ومتطلبات وتنظيف ونتيجة متوقعة، دون أمر تنفيذي حقيقي.",
          en: "Pick a technique and write a fictional test card: ID, detection goal, prerequisites, cleanup, expected result, no real execution command.",
        },
        requirements: {
          ar: ["بطاقة كاملة بلا أمر حقيقي", "تنظيف ونتيجة متوقعة"],
          en: ["Complete card, no real command", "Cleanup and expected result"],
        },
        hint: {
          ar: "ركز على سؤال الكشف: ماذا يجب أن يرى المدافع؟",
          en: "Focus on the detection question: what should defenders see?",
        },
        solution: {
          language: "text",
          code: "تقنية: T1059 مفسر أوامر (مفهوم قياس كشف).\nهدف: هل يظهر تنفيذ مفسر شاذ في سجلات طرفية مختبر وينبه؟\nمتطلبات: جهاز مختبر معزول بلقطة نظيفة وسجلات مفعلة.\nتنظيف: حذف ملفات تجريبية وعودة لقطة. نتيجة متوقعة: سجل عملية وتنبيه خلال دقائق.",
          explanation: {
            ar: "بطاقة قياس كشف كاملة دون أي تعليم تنفيذي ضد هدف حقيقي.",
            en: "A complete detection-measurement card with no operational instruction against a real target.",
          },
        },
      },
      {
        title: {
          ar: "نتائج اختبارات متعددة",
          en: "Multiple test results",
        },
        prompt: {
          ar: "اكتب شيفرة تلخص نتائج اختبارات وهمية: مكشوف وغير مكشوف ونسبة كشف.",
          en: "Write code summarizing fictional test results: detected, undetected, detection rate.",
        },
        requirements: {
          ar: ["عدّ مكشوف وغير مكشوف", "نسبة كشف مطبوعة"],
          en: ["Detected and undetected counts", "Printed detection rate"],
        },
        hint: {
          ar: "قائمة أزواج تقنية ونتيجة منطقية.",
          en: "List of technique and boolean result pairs.",
        },
        solution: {
          language: "python",
          code: "# ملخص نتائج اختبارات ذرية وهمية في مختبر\nresults = [('T1566',True),('T1059',True),('T1021',False),('T1071',False),('T1547',True)]\ndetected = sum(1 for _,ok in results if ok)\nprint(f'detected={detected}/{len(results)} ({detected/len(results):.0%})')\nprint('gaps=', [t for t,ok in results if not ok])",
          explanation: {
            ar: "كشف 3 من 5 أي 60%، وفجوتان محددتان بالإصلاح التالي.",
            en: "Detection 3 of 5, 60%, with two gaps named for next fixing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Atomic اختبارات ذرية مرقمة لقياس كشف تقنية واحدة بعزو دقيق.",
      "CALDERA محاكاة سلسلة آلية تكرارية داخل مختبر معزول فقط.",
      "اقرأ أي اختبار كاملًا قبل تشغيله: أثر وتنظيف ولقطة نظيفة.",
      "حلقة محاكاة وقياس وإصلاح وإعادة هي قلب تحسين الكشف.",
    ],
    takeawaysEn: [
      "Atomic is numbered atomic tests measuring one technique's detection with precise attribution.",
      "CALDERA is repeatable automated chain emulation inside an isolated lab only.",
      "Read any test fully before running: effect, cleanup, clean snapshot.",
      "Emulate, measure, fix, repeat is detection improvement's heart.",
    ],
    glossary: [
      {
        term: "Atomic Test",
        termAr: "الاختبار الذري",
        definition: {
          ar: "اختبار صغير يمثل تقنية ATT&CK واحدة لسؤال كشف واحد.",
          en: "A small test representing one ATT&CK technique for one detection question.",
        },
      },
      {
        term: "YAML",
        termAr: "صيغة YAML",
        definition: {
          ar: "صيغة نصية منظمة بمفاتيح وقيم لوصف بيانات وإعدادات.",
          en: "A structured text format with keys and values describing data and settings.",
        },
      },
      {
        term: "CALDERA",
        termAr: "منصة CALDERA",
        definition: {
          ar: "منصة MITRE لمحاكاة خصم آلية بسلسلة قدرات في مختبر مصرح.",
          en: "MITRE's automated adversary-emulation platform with ability chains in an authorized lab.",
        },
      },
      {
        term: "Ability",
        termAr: "القدرة في CALDERA",
        definition: {
          ar: "خطوة محاكاة معرفة مرتبطة بتقنية ATT&CK داخل عملية.",
          en: "A defined emulation step linked to an ATT&CK technique within an operation.",
        },
      },
      {
        term: "Cleanup",
        termAr: "التنظيف",
        definition: {
          ar: "إزالة آثار اختبار وعودة لخط أساس موثق بعد القياس.",
          en: "Removing test traces and returning to documented baseline after measurement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قراءة اختبار ذري وهمي بصيغة YAML مبسطة وتحليله دون تنفيذ أي أمر\nyaml_text = """name: Lab detection check\ntechnique: T1059\nplatform: lab-vm\ncleanup: documented\n"""\ntest = {}\nfor line in yaml_text.strip().splitlines():\n    key, value = line.split(": ", 1)   # فصل مفتاح وقيمة\n    test[key] = value\nfor key in ["name", "technique", "platform", "cleanup"]:\n    print(f"{key}={test[key]}")\nprint("ready_to_run=", test["platform"] == "lab-vm" and test["cleanup"] == "documented")',
    quiz: [
      {
        questionAr: "اختبار ذري يقيس:",
        questionEn: "An atomic test measures:",
        optionsAr: [
          "كشف تقنية واحدة بعزو دقيق",
          "كل الدفاع دفعة واحدة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "سمعة الشركة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "سرعة الإنترنت، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "One technique's detection with precise attribution",
          "All defense at once, in all cases without any exception or later verification",
          "Company reputation, with no need for documentation, review, measurement, or follow-up at all",
          "Internet speed, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr:
          "صغر الاختبار يجعل التنبيه أو غيابه منسوبًا لتقنية بعينها.",
        explanationEn:
          "Test smallness attributes alert or absence to one exact technique.",
      },
      {
        questionAr: "قبل تشغيل أي اختبار محاكاة:",
        questionEn: "Before running any emulation test:",
        optionsAr: [
          "عطّل السجلات، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "اقرأه كاملًا ولقطة نظيفة وتنظيف معروف",
          "شاركه علنًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "شغله فورًا بحماس، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
        ],
        optionsEn: [
          "Disable logs, regardless of data source, detection state, or current response time",
          "Read fully, clean snapshot, known cleanup",
          "Share it publicly, in all cases without any exception or later verification",
          "Run immediately with enthusiasm, with no need for documentation, review, measurement, or follow-up at all",
        ],
        answer: 1,
        explanationAr: "فهم الأثر والتنظيف والعزل شروط تشغيل لا إضافات.",
        explanationEn:
          "Understanding effect, cleanup, and isolation are run conditions, not extras.",
      },
      {
        questionAr: "CALDERA تستخدم في هذا الكورس:",
        questionEn: "CALDERA is used in this course:",
        optionsAr: [
          "ضد أشخاص حقيقيين، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "على شبكات حقيقية، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "في مختبر معزول تملكه فقط",
          "بلا توثيق، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "Against real people, whatever the context, scope, or potential risk level to the organization",
          "On real networks, with no need for documentation, review, measurement, or follow-up at all",
          "In an isolated lab you own only",
          "Undocumented, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "أداة قياس مشروعة في سياق مختبر أو تصريح مكتوب حصرًا.",
        explanationEn:
          "A legitimate measurement tool strictly in lab or written-authorization context.",
      },
      {
        questionAr: "حلقة تحسين الكشف الصحيحة:",
        questionEn: "The correct detection-improvement loop:",
        optionsAr: [
          "محاكاة ثم نسيان",
          "شراء أداة ثم صمت",
          "تقرير بلا قياس",
          "محاكاة وقياس وإصلاح وإعادة اختبار",
        ],
        optionsEn: [
          "Emulate then forget",
          "Buy a tool then silence",
          "Report without measurement",
          "Emulate, measure, fix, retest",
        ],
        answer: 3,
        explanationAr: "إعادة الاختبار نفسه بعد الإصلاح تثبت ولادة التنبيه.",
        explanationEn:
          "Rerunning the same test after fixing proves the alert's birth.",
      },
    ],
  },
  {
    slug: "unit2-project-detection-chain",
    titleAr:
      "مشروع الوحدة الثانية: سلسلة كشف مختبرية (Unit 2 Project: Lab Detection Chain)",
    titleEn: "Unit 2 Project: Lab Detection Chain",
    summaryAr:
      "تجميع مفاهيم الوصول والاستمرارية والصلاحية والحركة وC2 والرؤية في مشروع مختبر آمن: سلسلة خطوات وهمية موثقة، خريطة رؤية، قياس تنبيه لكل خطوة، وفجوات وإصلاحات مرتبة بالأولوية.",
    summaryEn:
      "Synthesizing access, persistence, privilege, movement, C2, and visibility concepts in a safe lab project: a documented fictional step chain, visibility map, alert measurement per step, and prioritized gaps and fixes.",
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
      "بناء سلسلة خمس خطوات موثقة بهدف وخصم وهميين.",
      "قياس ظهور وتنبيه وزمن وتشخيص نوع كل فجوة.",
      "ترتيب إصلاحات بمالك وإعادة اختبار وتقييم ذاتي مبرر.",
      "توثيق أدلة وحدود قياس بصدق مهني.",
    ],
    objectivesEn: [
      "Build a documented five-step chain with fictional objective and adversary.",
      "Measure appearance, alert, time; diagnose each gap type.",
      "Rank fixes with owner, retest, justified self-grade.",
      "Document evidence and measurement limits with professional honesty.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية يجمع مفاهيمها في عمل مختبر واحد آمن: سلسلة محاكاة تخطيطية من خمس خطوات على الأقل تمثل رحلة خصم وهمي — وصول أولي، استمرارية، رفع صلاحية، حركة جانبية، قيادة وتحكم — كل خطوة بتقنية مرقمة ومصدر بيانات وإشارة كشف متوقعة وحد سلامة. التنفيذ الفعلي مقصور على أفعال بريئة موثقة على أجهزة مختبرك المعزول بصفتك مالكه، أو قياس حسابي ببيانات وهمية إن لم يتوفر مختبر أجهزة. الهدف قياس رؤية وكشف، لا إثبات اختراق.",
      "سلّم المشروع وثيقة فيها: هدف وخصم وهميان، سلسلة خطوات بجدول، خريطة رؤية بحالة مصادر، نتائج قياس لكل خطوة (ظهر؟ نبه؟ كم استغرق؟)، فجوات مرتبة بخطورة وإصلاح مقترح ومالك، وتقييم ذاتي من مئة: سلسلة منطقية 25، رؤية وكشف 25، سلامة وتوثيق 25، فجوات وإصلاحات 25. احتفظ بالمشروع؛ سيغذي تمرين الفريق البنفسجي والكابستون في الوحدة الثالثة مباشرة.",
      "راجع مشروعك بأسئلة الوحدة كلها: هل كل خطوة موثقة لملف خصمك؟ هل مصادر البيانات مفعلة فعلًا أم مفترضة؟ هل فسرت عدم الكشف بتشخيص مصدر أو قاعدة أو فرز؟ هل نظفت وعدت لخط أساس ووثقت؟ مشروع صادق بفجوات معلنة أقوى مهنيًا من سلسلة «ناجحة» بلا أدلة.",
    ],
    explanationEn: [
      "Unit two's project synthesizes its concepts in one safe lab work: a planning emulation chain of at least five steps representing a fictional adversary journey — initial access, persistence, privilege escalation, lateral movement, command and control — each step with numbered technique, data source, expected detection signal, and safety limit. Actual execution is limited to documented benign actions on your isolated lab machines as owner, or computational measurement with fictional data if no machine lab is available. The goal is measuring visibility and detection, not proving intrusion.",
      "Deliver a document containing: fictional objective and adversary, step chain table, visibility map with source states, measurement results per step (appeared? alerted? how long?), gaps ranked by severity with proposed fix and owner, and a self-grade out of 100: logical chain 25, visibility and detection 25, safety and documentation 25, gaps and fixes 25. Keep the project; it feeds unit three's purple exercise and capstone directly.",
      "Review your project with the whole unit's questions: is every step documented for your profile? Are data sources actually enabled or assumed? Did you interpret non-detection by source, rule, or triage diagnosis? Did you clean, return to baseline, and document? An honest project with declared gaps is professionally stronger than a 'successful' chain without evidence.",
    ],
    sections: [
      {
        title: {
          ar: "بناء سلسلة المشروع خطوة خطوة",
          en: "Building the project chain step by step",
        },
        paragraphs: {
          ar: [
            "ابدأ من هدف وهمي وخصم واقعي، ثم رتب خمس خطوات منطقيًا بحيث تعتمد كل خطوة على سابقتها سرديًا. لكل خطوة بطاقة: تقنية، مصدر بيانات، إشارة، تنبيه متوقع، سلامة، تنظيف. إن تعذر تنفيذ بريء آمن لخطوة في مختبرك، قسها حسابيًا ببيانات وهمية وصرّح بذلك؛ الصدق في حدود القياس جزء من الدرجة.",
            "وثق زمن كل قياس وساعة بدايته ونهايته، واحتفظ بلقطات سجلات وهمية أو حقيقية من مختبرك كأدلة. تقرير بلا أدلة رأي، وأدلة بلا تفسير ضجيج؛ اربط كل دليل بنتيجة وفجوة.",
          ],
          en: [
            "Start from a fictional objective and realistic adversary, then order five steps logically so each narratively depends on the previous. Per step a card: technique, data source, signal, expected alert, safety, cleanup. If safe benign execution of a step is impossible in your lab, measure it computationally with fictional data and declare so; honesty about measurement limits is part of the grade.",
            "Document each measurement's start and end times, keep log excerpts from your lab as evidence. A report without evidence is opinion; evidence without interpretation is noise; tie each evidence item to a result and gap.",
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
          ar: "ترتيب الفجوات والإصلاحات",
          en: "Ranking gaps and fixes",
        },
        paragraphs: {
          ar: [
            "رتّب الفجوات بأثرها على رؤية السلسلة كلها: مصدر بيانات معطل يخفي خطوات كثيرة يسبق قاعدة ناقصة لخطوة واحدة، وفجوة فرز تغرق تنبيهات موجودة قد تسبق الاثنين. لكل إصلاح: مالك وكلفة تقريبية وزمن واختبار إعادة يثبت نجاحه. إصلاح بلا إعادة اختبار أمنية لا نتيجة.",
            "اختم بتقييم ذاتي مبرر وخطة تحسين واحدة للأسبوع التالي؛ مشاريع متراكمة بتحسين واحد صادق كل مرة تبني خبرة حقيقية.",
          ],
          en: [
            "Rank gaps by impact on whole-chain visibility: a disabled data source hiding many steps precedes a missing rule for one step, and a triage gap drowning existing alerts may precede both. Per fix: owner, approximate cost, time, and a retest proving success. A fix without retest is a wish, not a result.",
            "Close with a justified self-grade and one improvement plan for next week; accumulated projects with one honest improvement each build real expertise.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: مصفوفة نتائج سلسلة وحساب تغطية كشفها",
          en: "Safe hands-on lab: chain results matrix and detection coverage",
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
            '# مصفوفة نتائج سلسلة مختبر وهمية: ظهور وتنبيه لكل خطوة\nchain = [\n    ("T1566", True, True),    # ظهر ونبه\n    ("T1547", True, False),   # ظهر بلا تنبيه: فجوة قاعدة\n    ("T1078", True, True),\n    ("T1021", False, False),  # لم يظهر: فجوة رؤية\n    ("T1071", True, True),\n]\nfor tech, appeared, alerted in chain:\n    state = "detected" if alerted else ("rule-gap" if appeared else "visibility-gap")\n    print(f"{tech}: appeared={appeared} alerted={alerted} -> {state}")\ndetected = sum(1 for _, _, a in chain if a)\nprint(f"detection_coverage={detected}/{len(chain)} ({detected/len(chain):.0%})")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سلسلة خمس خطوات بحالتي ظهور وتنبيه. (2-4) تصنيف كل خطوة: مكشوفة، أو ظهرت بلا تنبيه ففجوة قاعدة، أو لم تظهر ففجوة رؤية. (5) عدّ المكشوف. (6) تغطية 3 من 5 أي 60%. هذا التشخيص الثلاثي هو لغة مشروعك وتقريرك: لا «نجحنا وفشلنا» بل فجوة محددة النوع والإصلاح.",
            en: "Line by line: (1) five-step chain with appeared and alerted states. (2-4) classify each: detected, appeared without alert meaning rule gap, or never appeared meaning visibility gap. (5) count detected. (6) coverage 3 of 5, 60%. This three-way diagnosis is your project and report language: not 'we won/lost' but a gap of defined type and fix.",
          },
          expectedOutput:
            "T1566: appeared=True alerted=True -> detected\nT1547: appeared=True alerted=False -> rule-gap\nT1078: appeared=True alerted=True -> detected\nT1021: appeared=False alerted=False -> visibility-gap\nT1071: appeared=True alerted=True -> detected\ndetection_coverage=3/5 (60%)",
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
          ar: "جدول قرار: فجوات متعددة: أي إصلاح أولًا؟",
          en: "Decision table: Multiple gaps: which fix first?",
        },
        headers: {
          ar: ["الفجوة", "الأولوية", "السبب"],
          en: ["Gap", "Priority", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مصدر مصادقة معطل يخفي خطوات",
              "أولًا",
              "رؤية قبل قواعد وفرز",
            ],
            cellsEn: [
              "Disabled auth source hiding steps",
              "First",
              "Visibility before rules and triage",
            ],
          },
          {
            cellsAr: [
              "تنبيهات موجودة تغرق بلا فرز",
              "عالية جدًا",
              "كشف بلا وصول لمحلل لا يحمي",
            ],
            cellsEn: [
              "Existing alerts drowning untriaged",
              "Very high",
              "Detection not reaching analysts does not protect",
            ],
          },
          {
            cellsAr: [
              "قاعدة ناقصة لخطوة واحدة ظاهرة",
              "بعد الرؤية والفرز",
              "بيانات موجودة تنتظر قاعدة",
            ],
            cellsEn: [
              "Missing rule for one visible step",
              "After visibility and triage",
              "Data present awaiting a rule",
            ],
          },
          {
            cellsAr: ["لون تقرير غير متناسق", "أخيرًا", "تجميلي لا يغير حماية"],
            cellsEn: [
              "Inconsistent report color",
              "Last",
              "Cosmetic, changes no protection",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "سلسلة بلا أدلة قياس",
          en: "A chain without measurement evidence",
        },
        body: {
          ar: "ادعاء نتائج بلا سجلات وأزمنة ولقطات رأي لا مشروع. وثق كل قياس بدليل وتفسير وحدود صدق.",
          en: "Claiming results without logs, times, and excerpts is opinion, not a project. Document each measurement with evidence, interpretation, honest limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنفيذ يتجاوز أفعالًا بريئة في مختبر",
          en: "Execution beyond benign lab actions",
        },
        body: {
          ar: "مشروع الوحدة قياس رؤية بأفعال بريئة موثقة أو حساب وهمي. أي تجاوز لمختبرك أو تصريحك يبطل المشروع أخلاقيًا وقانونيًا.",
          en: "The unit project measures visibility with documented benign actions or fictional computation. Any transgression beyond your lab or authorization voids the project ethically and legally.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروع الوحدة كاملًا",
          en: "The full unit project",
        },
        prompt: {
          ar: "نفذ مشروع الوحدة كما في شرحه: وثيقة بسلسلة خمس خطوات وخريطة رؤية ونتائج وفجوات مرتبة وتقييم ذاتي من مئة.",
          en: "Execute the unit project as described: document with five-step chain, visibility map, results, ranked gaps, self-grade out of 100.",
        },
        requirements: {
          ar: ["سلسلة وخريطة ونتائج كاملة", "فجوات مرتبة بإصلاح ومالك"],
          en: [
            "Complete chain, map, results",
            "Ranked gaps with fix and owner",
          ],
        },
        hint: {
          ar: "استخدم تشخيص مختبر الدرس: مكشوفة أو فجوة قاعدة أو فجوة رؤية.",
          en: "Use the lesson lab diagnosis: detected, rule gap, or visibility gap.",
        },
        solution: {
          language: "text",
          code: "هدف وهمي: خادم بيانات مختبر. سلسلة: T1566 مكشوفة، T1547 فجوة قاعدة،\nT1078 مكشوفة، T1021 فجوة رؤية (مصدر مصادقة غير مرسل)، T1071 مكشوفة.\nتغطية 60%. إصلاح أول: إرسال سجلات مصادقة مركزيًا ثم إعادة قياس T1021.\nتقييم ذاتي 78/100: أضعف قسم فرز التنبيهات زمنيًا.",
          explanation: {
            ar: "تشخيص نوع الفجوة وترتيب إصلاحها قلب قيمة المشروع.",
            en: "Diagnosing gap type and ranking fixes is the project's core value.",
          },
        },
      },
      {
        title: {
          ar: "أزمنة اكتشاف",
          en: "Detection times",
        },
        prompt: {
          ar: "وسّع شيفرة المختبر بأزمنة تنبيه وهمية واحسب متوسط زمن الاكتشاف للمكشوفة.",
          en: "Extend the lab code with fictional alert times and compute mean detection time for detected steps.",
        },
        requirements: {
          ar: ["متوسط زمن مطبوع", "استبعاد غير المكشوفة من المتوسط"],
          en: ["Mean time printed", "Undetected excluded from mean"],
        },
        hint: {
          ar: "اجمع أزمنة المكشوفة فقط واقسم على عددها.",
          en: "Sum detected times only, divide by their count.",
        },
        solution: {
          language: "python",
          code: "# متوسط زمن اكتشاف خطوات مكشوفة وهمية بالدقائق\nresults = [('T1566',True,4),('T1547',False,None),('T1078',True,9),('T1071',True,6)]\ntimes = [t for _,ok,t in results if ok]\nprint(f'detected={len(times)} mean_detection_min={sum(times)/len(times):.1f}')",
          explanation: {
            ar: "متوسط 6.3 دقيقة للمكشوفة؛ غير المكشوفة فجوة لا صفر زمني.",
            en: "Mean 6.3 minutes for detected; undetected is a gap, not zero time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة سلسلة خمس خطوات بقياس ظهور وتنبيه وزمن لكل خطوة.",
      "تشخيص ثلاثي: مكشوفة، فجوة قاعدة، فجوة رؤية.",
      "ترتيب إصلاحات بأثرها على رؤية السلسلة كلها ومالك وإعادة اختبار.",
      "صدق حدود القياس والأدلة أقوى من ادعاء نجاح بلا دليل.",
    ],
    takeawaysEn: [
      "The unit project is a five-step chain measuring appearance, alert, and time per step.",
      "Three-way diagnosis: detected, rule gap, visibility gap.",
      "Rank fixes by whole-chain visibility impact, with owner and retest.",
      "Honest measurement limits and evidence beat unsupported success claims.",
    ],
    glossary: [
      {
        term: "Detection Coverage",
        termAr: "تغطية الكشف",
        definition: {
          ar: "نسبة خطوات أو تقنيات مختبرة رُصد تنبيهها فعلًا.",
          en: "Share of tested steps or techniques whose alert was actually observed.",
        },
      },
      {
        term: "Rule Gap",
        termAr: "فجوة القاعدة",
        definition: {
          ar: "حدث ظهر في سجل ولم يتحول لتنبيه لغياب قاعدة كشف.",
          en: "An event appearing in logs but not alerting for lack of a detection rule.",
        },
      },
      {
        term: "Mean Detection Time",
        termAr: "متوسط زمن الاكتشاف",
        definition: {
          ar: "متوسط زمن من حدث مكشوف حتى تنبيه يصل محللًا.",
          en: "Average time from detected event to an alert reaching an analyst.",
        },
      },
      {
        term: "Evidence",
        termAr: "الدليل",
        definition: {
          ar: "سجل أو لقطة أو زمن موثق يدعم نتيجة قياس.",
          en: "A log, excerpt, or documented time supporting a measurement result.",
        },
      },
      {
        term: "Prioritization",
        termAr: "ترتيب الأولويات",
        definition: {
          ar: "تقديم إصلاح بأثره على الحماية الكلية وكلفته وزمنه.",
          en: "Ordering fixes by total protection impact, cost, and time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مصفوفة نتائج سلسلة مختبر وهمية: ظهور وتنبيه لكل خطوة\nchain = [\n    ("T1566", True, True),    # ظهر ونبه\n    ("T1547", True, False),   # ظهر بلا تنبيه: فجوة قاعدة\n    ("T1078", True, True),\n    ("T1021", False, False),  # لم يظهر: فجوة رؤية\n    ("T1071", True, True),\n]\nfor tech, appeared, alerted in chain:\n    state = "detected" if alerted else ("rule-gap" if appeared else "visibility-gap")\n    print(f"{tech}: appeared={appeared} alerted={alerted} -> {state}")\ndetected = sum(1 for _, _, a in chain if a)\nprint(f"detection_coverage={detected}/{len(chain)} ({detected/len(chain):.0%})")',
    quiz: [
      {
        questionAr: "خطوة ظهرت بلا تنبيه تشخيصها:",
        questionEn: "A step appearing without alert is diagnosed as:",
        optionsAr: ["فجوة قاعدة", "نجاح كامل", "خطأ طباعة", "فجوة رؤية"],
        optionsEn: ["Rule gap", "Complete success", "Typo", "Visibility gap"],
        answer: 0,
        explanationAr: "بيانات موجودة وقاعدة كشف غائبة أو غير مضبوطة.",
        explanationEn: "Data present, detection rule absent or untuned.",
      },
      {
        questionAr: "خطوة لم تظهر أصلًا تشخيصها:",
        questionEn: "A step never appearing is diagnosed as:",
        optionsAr: [
          "تنبيه سريع",
          "فجوة رؤية",
          "فجوة قاعدة",
          "فرز ممتاز، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Fast alert",
          "Visibility gap",
          "Rule gap",
          "Excellent triage, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "مصدر غائب أو معطل يجعل الكشف مستحيلًا قبل القواعد.",
        explanationEn:
          "A missing or disabled source makes detection impossible before rules.",
      },
      {
        questionAr: "إصلاح أول عادة:",
        questionEn: "Usually the first fix:",
        optionsAr: [
          "لون التقرير، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "شعار الفريق، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "مصدر رؤية معطل يخفي خطوات",
          "عنوان الوثيقة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Report color, with no need for documentation, review, measurement, or follow-up at all",
          "Team logo, in all cases without any exception or later verification",
          "Disabled visibility source hiding steps",
          "Document title, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "الرؤية أساس كل كشف وفرز لاحق.",
        explanationEn: "Visibility underlies all later detection and triage.",
      },
      {
        questionAr: "مشروع صادق بفجوات معلنة:",
        questionEn: "An honest project with declared gaps:",
        optionsAr: [
          "ممنوع، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "بلا قيمة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "أضعف مهنيًا، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "أقوى من نجاح مدعى بلا أدلة",
        ],
        optionsEn: [
          "Forbidden, whatever the context, scope, or potential risk level to the organization",
          "Worthless, with no need for documentation, review, measurement, or follow-up at all",
          "Professionally weaker, regardless of data source, detection state, or current response time",
          "Stronger than unsupported claimed success",
        ],
        answer: 3,
        explanationAr: "أدلة وحدود صدق وتشخيص قابل للإصلاح قيمة حقيقية.",
        explanationEn:
          "Evidence, honest limits, and fixable diagnosis are real value.",
      },
    ],
  },
];
