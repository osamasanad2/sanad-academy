import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "careers-ethics-law",
    titleAr:
      "المسارات المهنية والأخلاقيات والقانون (Careers, Ethics & Law): مهنة ثقة قبل مهارة",
    titleEn: "Careers, Ethics and Law: A Profession of Trust Before Skill",
    summaryAr:
      "كيف تبني مسارًا مهنيًا في فريق أحمر ومحاكاة خصم: مهارات وشهادات وخبرة دفاعية أولًا، حدود قانونية بحسب بلد، أخلاقيات تصريح وسرية وإفصاح مسؤول، وسمعة هي رأس مال مهنة كاملة.",
    summaryEn:
      "How to build a career in red teaming and adversary emulation: skills, certifications, defensive experience first, legal limits by country, ethics of authorization, confidentiality, responsible disclosure, and reputation as a whole profession's capital.",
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
      "رسم مسار مهني واقعي من أساس دفاعي لتخصص محاكاة بإشراف.",
      "تقييم مهارات ستة بمشاريع وخطة أضعف مجالين ربع سنة.",
      "شرح حدود قانونية وتصريح وإفصاح مسؤول وسرية ورفض تجاوز.",
      "بناء ملف أعمال مشروع بلا بيانات عميل أو نشاط غير مصرح.",
    ],
    objectivesEn: [
      "Map a realistic career path from defensive foundation to supervised emulation specialty.",
      "Assess six skills with projects and plan weakest two for a quarter.",
      "Explain legal limits, authorization, responsible disclosure, confidentiality, refusing transgression.",
      "Build a legitimate portfolio without client data or unauthorized activity.",
    ],
    explanationAr: [
      "مهنة الفريق الأحمر ومحاكاة الخصم تخصص متقدم يبنى على أساس دفاعي وتقني واسع: شبكات وأنظمة تشغيل وهوية وسحابة وبرمجة وكتابة تقارير وفهم كشف واستجابة. من لا يفهم كيف يدافع لا يحاكي خصمًا يقاس دفاعه بصدق. مسار واقعي: أساس تقني، خبرة دعم أو أنظمة أو شبكات، أمن دفاعي أو مركز عمليات أو هندسة كشف، اختبار اختراق مصرح بإشراف، ثم محاكاة خصم وفريق بنفسجي وأحمر. قفز للمسمى الأحمر بلا أساس ينتج استعراض أدوات لا قياس دفاع.",
      "شهادات مهنية معروفة في المجال تشمل مسارات اختبار اختراق وأمن هجومي ودفاعي من جهات متعددة؛ قيمتها إثبات دراسة منظم وفتح أبواب مقابلات، لا بديل خبرة مختبر موثقة وتقارير وكتابة. تحقق دائمًا من متطلبات كل شهادة وسعرها وسياسة مختبرها من جهتها الرسمية قبل أي التزام، ولا تدفع لمن يعدك بنجاح مضمون أو تسريب أسئلة؛ غش شهادة بداية سمعة مدمرة في مهنة ثقة. ابنِ ملف أعمال مشروعًا: خطط محاكاة وهمية، مصفوفات تغطية، تقارير مختبر، ومساهمات مجتمع أمني مشروعة.",
      "قانونيًا، نشاط غير مصرح على أنظمة أو بيانات أو أشخاص قد يكون جريمة حاسوب واتصالات وخصوصية تختلف عقوبتها وحدودها ببلد وولاية قضائية؛ لا توجد قاعدة عالمية واحدة ولا حماية بنية حسنة أو فضول تعليمي. تصريح مكتوب من صاحب صلاحية ونطاق وقواعد اشتباك شرط قبل أي نشاط، ومحامٍ مختص عند شك أو عمل عبر حدود أو قطاعات منظمة كصحة ومال. أخلاقيًا: سرية معلومات عميل، لا احتفاظ ببيانات بعد اشتباك، إفصاح مسؤول عن ثغرات تكتشف عرضًا لمالكها، ورفض عمل يطلب تجاوز قانون أو إيذاء أشخاص مهما كان المقابل.",
    ],
    explanationEn: [
      "Red teaming and adversary emulation are an advanced specialty built on broad defensive and technical foundations: networks, operating systems, identity, cloud, programming, report writing, and understanding detection and response. Whoever does not understand defense cannot honestly emulate an adversary whose defense measurement matters. A realistic path: technical foundation, support/systems/network experience, defensive security or SOC or detection engineering, supervised authorized pentesting, then adversary emulation, purple, and red. Jumping to the red title without foundation produces tool showmanship, not defense measurement.",
      "Known professional certifications span penetration testing and offensive/defensive security from multiple bodies; their value is proving structured study and opening interview doors, not replacing documented lab experience, reports, and writing. Always verify each certification's requirements, price, and lab policy from its official body before committing, and never pay anyone promising guaranteed pass or leaked questions; certification cheating starts a destroyed reputation in a trust profession. Build a legitimate portfolio: fictional emulation plans, coverage matrices, lab reports, and lawful security-community contributions.",
      "Legally, unauthorized activity on systems, data, or people may be computer, communications, and privacy crime whose penalties and limits vary by country and jurisdiction; there is no single global rule and no protection from good intent or educational curiosity. Written authorization from someone with authority, scope, and rules of engagement condition any activity, with a specialist lawyer when in doubt or working across borders or regulated sectors like health and finance. Ethically: client information confidentiality, no retaining data after engagement, responsible disclosure of incidentally discovered flaws to their owner, and refusing work demanding law-breaking or harming people whatever the pay.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة مهارات ومسار واقعي",
          en: "Skills map and realistic path",
        },
        paragraphs: {
          ar: [
            "قيّم نفسك بصدق في ستة مجالات: شبكات، أنظمة وهوية، برمجة وأتمتة، كشف واستجابة، تخطيط محاكاة، كتابة وتواصل. أضعف مجالين خطة تعلم ربع سنة بمختبر ومشروع موثق لكل منهما. مهارة كتابة تقرير وتقديمه لإدارة تميز كبار المهنة بقدر أي مهارة تقنية؛ تدرب عليها من أول مشروع وهمي.",
            "ابحث عن إشراف ومرشد ومجتمع مهني مشروع؛ عمل مصرح بإشراف خبير يعلم حدودًا لا تعلمها أدوات. لا تقبل أول عمل حقيقي وحدك فوق خبرتك وبلا تصريح وعقد وتأمين مهني مناسب لبلدك.",
          ],
          en: [
            "Assess yourself honestly in six areas: networks, systems and identity, programming and automation, detection and response, emulation planning, writing and communication. Your weakest two are a quarter's learning plan with a lab and documented project each. Report writing and presenting to management distinguish senior professionals as much as any technical skill; practice from your first fictional project.",
            "Seek supervision, a mentor, and a legitimate professional community; authorized work under expert supervision teaches limits tools never teach. Do not accept first real work alone beyond your experience without authorization, contract, and professional insurance appropriate to your country.",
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
          ar: "إفصاح مسؤول ورفض عمل غير أخلاقي",
          en: "Responsible disclosure and refusing unethical work",
        },
        paragraphs: {
          ar: [
            "اكتشفت ثغرة عرضًا خارج نطاق أو في منتج عام: لا تستغل ولا تنشر تفاصيل تضر مستخدمين قبل إصلاح؛ أبلغ مالكًا عبر قناة إفصاح معلنة بوصف كافٍ للإصلاح ومهلة معقولة متفق عليها، واحتفظ بسجل مراسلات. إفصاح مسؤول يحمي ناسًا ويبني سمعة باحث موثوق.",
            "طلب عميل تجاوز نطاق أو لمس بيانات أشخاص أو إخفاء حادث عن منظم: ارفض كتابة وانسحب إن أصر. مقابل واحد كبير لا يشتري مستقبل مهنة وسجلًا قانونيًا نظيفًا.",
          ],
          en: [
            "Discovered a flaw incidentally out of scope or in a public product: do not exploit or publish details harming users before fixing; notify the owner via a declared disclosure channel with sufficient fix description and reasonable agreed deadline, keeping correspondence records. Responsible disclosure protects people and builds a trusted researcher reputation.",
            "A client requesting scope transgression, touching people's data, or hiding an incident from a regulator: refuse in writing and withdraw if they insist. One large fee does not buy a career future and clean legal record.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: تقييم مهارات مهنية وتحديد أضعف مجالين",
          en: "Safe hands-on lab: assessing professional skills and weakest areas",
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
            '# تقييم مهارات ذاتي وهمي من 1 ل5 وتحديد أولويات تعلم\nskills = {\n    "networks": 3, "systems-identity": 2, "programming": 4,\n    "detection-response": 2, "emulation-planning": 3, "writing": 3,\n}\nfor name, level in sorted(skills.items(), key=lambda kv: kv[1]):\n    print(f"{name}: {level}/5")\nweakest = sorted(skills, key=skills.get)[:2]\nprint("focus_next_quarter=", weakest)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مهارات ست بمستوى ذاتي من 1 ل5 يجب تبريره بمشاريع لا انطباع. (2-3) طباعة مرتبة من الأضعف. (4) أضعف مجالين هنا أنظمة وهوية وكشف واستجابة. (5) تركيز ربع قادم بمختبر ومشروع موثق لكل منهما. أعد تقييم بعد مشاريع لا بعد مشاهدة فيديوهات فقط.",
            en: "Line by line: (1) six skills self-rated 1-5, justified by projects not impression. (2-3) print sorted weakest first. (4) weakest two here: systems-identity and detection-response. (5) next quarter focus with lab and documented project each. Reassess after projects, not after watching videos only.",
          },
          expectedOutput:
            "systems-identity: 2/5\ndetection-response: 2/5\nnetworks: 3/5\nemulation-planning: 3/5\nwriting: 3/5\nprogramming: 4/5\nfocus_next_quarter= ['systems-identity', 'detection-response']",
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
          ar: "جدول قرار: قرار مهني أخلاقي؟",
          en: "Decision table: An ethical career decision?",
        },
        headers: {
          ar: ["الموقف", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "عميل يطلب تجاوز نطاق مكتوب",
              "رفض كتابة وانسحاب إن أصر",
              "قانون وسمعة فوق مقابل",
            ],
            cellsEn: [
              "Client requests exceeding written scope",
              "Refuse in writing, withdraw if insists",
              "Law and reputation above fee",
            ],
          },
          {
            cellsAr: [
              "ثغرة عرضية في منتج عام",
              "إفصاح مسؤول لمالك بمهلة إصلاح",
              "حماية مستخدمين وسمعة موثوقة",
            ],
            cellsEn: [
              "Incidental flaw in public product",
              "Responsible disclosure to owner with fix deadline",
              "Protect users, trusted reputation",
            ],
          },
          {
            cellsAr: ["عرض أسئلة شهادة مسربة", "رفض كامل", "غش يدمر مهنة ثقة"],
            cellsEn: [
              "Offer of leaked certification questions",
              "Complete refusal",
              "Cheating destroys a trust profession",
            ],
          },
          {
            cellsAr: [
              "أول عمل حقيقي فوق خبرتك وحدك",
              "إشراف خبير وعقد وتصريح أو اعتذار",
              "سلامة عميل ومسؤولية قانونية",
            ],
            cellsEn: [
              "First real work beyond experience alone",
              "Expert supervision, contract, authorization, or decline",
              "Client safety and legal responsibility",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قفز لمسمى أحمر بلا أساس دفاعي",
          en: "Jumping to red title without defensive foundation",
        },
        body: {
          ar: "محاكاة بلا فهم كشف واستجابة استعراض أدوات. أساس شبكات وأنظمة وهوية ودفاع وكتابة أولًا، ثم تخصص بإشراف.",
          en: "Emulation without detection/response understanding is tool showmanship. Networks, systems, identity, defense, writing first, then supervised specialty.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نية حسنة بلا تصريح",
          en: "Good intent without authorization",
        },
        body: {
          ar: "قانون جرائم حاسوب لا يحمي فضولًا تعليميًا على أنظمة غيرك. تصريح مكتوب ونطاق وقواعد اشتباك قبل أي نشاط، ومحامٍ عند شك.",
          en: "Computer-crime law does not protect educational curiosity on others' systems. Written authorization, scope, RoE before any activity, lawyer when in doubt.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة مسار ربع سنة",
          en: "Quarter career plan",
        },
        prompt: {
          ar: "اكتب تقييم مهارات ستة بمبرر مشروع لكل، وأضعف مجالين وخطة مختبر ومشروع موثق لكل منهما.",
          en: "Write a six-skill assessment with project justification each, weakest two, and a lab plus documented project plan per area.",
        },
        requirements: {
          ar: ["ست مهارات بمبررات", "خطتا مشروع موثقتان"],
          en: ["Six justified skills", "Two documented project plans"],
        },
        hint: {
          ar: "مستوى بلا مشروع يثبته انطباع لا تقييم.",
          en: "A level without a proving project is impression, not assessment.",
        },
        solution: {
          language: "text",
          code: "شبكات3 (مختبر تجزئة)، أنظمة وهوية2، برمجة4 (أتمتة تقارير)،\nكشف2، تخطيط3 (مشروع وحدة)، كتابة3 (ملخص تنفيذي).\nتركيز: مختبر AD وهمي وقراءة علاقات، ومصفوفة تغطية وتمرين بنفسجي وهمي.\nإعادة تقييم بعد مشروعين موثقين وتقرير لكل منهما.",
          explanation: {
            ar: "خطة بأضعف مجالين ومشروعين قابلة تنفيذ وقياس في ربع سنة.",
            en: "A plan with weakest two areas and two projects is executable and measurable in a quarter.",
          },
        },
      },
      {
        title: {
          ar: "ملف أعمال مشروع",
          en: "Legitimate portfolio",
        },
        prompt: {
          ar: "اكتب قائمة ملف أعمال وهمي مشروع: خمس قطع بلا بيانات عميل أو نشاط غير مصرح، ووصف مهارة كل قطعة.",
          en: "Write a legitimate fictional portfolio list: five pieces with no client data or unauthorized activity, and each piece's skill.",
        },
        requirements: {
          ar: ["خمس قطع مشروعة", "مهارة موصوفة لكل قطعة"],
          en: ["Five legitimate pieces", "Skill described per piece"],
        },
        hint: {
          ar: "خطط ومصفوفات وتقارير مختبر وهمية تثبت مهارة بأمان.",
          en: "Fictional plans, matrices, and lab reports prove skill safely.",
        },
        solution: {
          language: "text",
          code: "1) خطة محاكاة وهمية كاملة: تخطيط وتصريح ونطاق.\n2) مصفوفة تغطية وتمرين بنفسجي: كشف وقياس.\n3) تقرير تنفيذي وتقني وهمي: كتابة أثر عمل.\n4) خريطة علاقات مختبر AD وقرارات قطع: هوية دفاعية.\n5) سجل إصلاحات وإعادة اختبار: معالجة وإثبات إغلاق.",
          explanation: {
            ar: "ملف أعمال مشروع يقنع مشغلًا دون أي مخاطرة قانونية أو سرية.",
            en: "A legitimate portfolio persuades an employer with no legal or confidentiality risk.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مهنة محاكاة تخصص متقدم على أساس دفاعي وتقني وكتابة واسع.",
      "شهادات إثبات دراسة لا بديل خبرة مختبر وتقارير وإشراف.",
      "قانون يختلف ببلد ونية حسنة لا تحمي نشاطًا غير مصرح.",
      "سرية وإفصاح مسؤول ورفض تجاوز وسمعة رأس مال مهنة ثقة.",
    ],
    takeawaysEn: [
      "Emulation career is an advanced specialty on broad defensive, technical, writing foundations.",
      "Certifications prove study, not replace lab experience, reports, supervision.",
      "Law varies by country; good intent does not protect unauthorized activity.",
      "Confidentiality, responsible disclosure, refusing transgression, reputation are trust-profession capital.",
    ],
    glossary: [
      {
        term: "Responsible Disclosure",
        termAr: "الإفصاح المسؤول",
        definition: {
          ar: "إبلاغ مالك ثغرة بقناة معلنة ومهلة إصلاح قبل نشر تفاصيل ضارة.",
          en: "Notifying a flaw's owner via declared channel with fix deadline before publishing harmful details.",
        },
      },
      {
        term: "Portfolio",
        termAr: "ملف الأعمال",
        definition: {
          ar: "مشاريع وتقارير مشروعة تثبت مهارة دون بيانات عميل أو نشاط غير مصرح.",
          en: "Legitimate projects and reports proving skill without client data or unauthorized activity.",
        },
      },
      {
        term: "Mentor",
        termAr: "المرشد المهني",
        definition: {
          ar: "خبير يشرف على عمل مصرح ويعلم حدودًا مهنية وقانونية.",
          en: "An expert supervising authorized work and teaching professional and legal limits.",
        },
      },
      {
        term: "Confidentiality",
        termAr: "السرية",
        definition: {
          ar: "حماية معلومات عميل وعدم احتفاظ بها أو مشاركتها بعد اشتباك.",
          en: "Protecting client information, not retaining or sharing it after engagement.",
        },
      },
      {
        term: "Jurisdiction",
        termAr: "الولاية القضائية",
        definition: {
          ar: "بلد أو منطقة تطبق قانونها على نشاط، وتختلف حدوده وعقوباته.",
          en: "A country or region whose law applies to activity; limits and penalties vary.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تقييم مهارات ذاتي وهمي من 1 ل5 وتحديد أولويات تعلم\nskills = {\n    "networks": 3, "systems-identity": 2, "programming": 4,\n    "detection-response": 2, "emulation-planning": 3, "writing": 3,\n}\nfor name, level in sorted(skills.items(), key=lambda kv: kv[1]):\n    print(f"{name}: {level}/5")\nweakest = sorted(skills, key=skills.get)[:2]\nprint("focus_next_quarter=", weakest)',
    quiz: [
      {
        questionAr: "أساس مهنة محاكاة خصم:",
        questionEn: "Foundation of an emulation career:",
        optionsAr: [
          "دفاع وتقنية وكتابة واسعة ثم تخصص بإشراف",
          "أدوات فقط، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "مسمى سريع، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "متابعون كثر، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Broad defense, technique, writing, then supervised specialty",
          "Tools only, in all cases without any exception or later verification",
          "Fast title, with no need for documentation, review, measurement, or follow-up at all",
          "Many followers, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr: "فهم كشف واستجابة يجعل قياس محاكاة صادقًا لا استعراضًا.",
        explanationEn:
          "Detection/response understanding makes emulation measurement honest, not showmanship.",
      },
      {
        questionAr: "نشاط غير مصرح بنية تعليمية:",
        questionEn: "Unauthorized activity with educational intent:",
        optionsAr: [
          "مسموح إن لم تضر، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "قد يكون جريمة تختلف ببلد",
          "يحتاج شعارًا فقط، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "محمي قانونًا دائمًا، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Allowed if no harm, regardless of data source, detection state, or current response time",
          "May be a crime varying by country",
          "Needs only a logo, in all cases without any exception or later verification",
          "Always legally protected, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr: "تصريح مكتوب شرط؛ نية حسنة لا تمنح إذنًا على أنظمة غيرك.",
        explanationEn:
          "Written authorization conditions activity; good intent grants no permission over others' systems.",
      },
      {
        questionAr: "ثغرة عرضية في منتج عام تعالج بـ:",
        questionEn: "An incidental public-product flaw is handled by:",
        optionsAr: [
          "بيع معلومات، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "نشر تفاصيل فوري، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "إفصاح مسؤول لمالك ومهلة إصلاح",
          "استغلال صامت، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "Selling information, whatever the context, scope, or potential risk level to the organization",
          "Immediate detail publishing, with no need for documentation, review, measurement, or follow-up at all",
          "Responsible disclosure to owner with fix deadline",
          "Silent exploitation, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "حماية مستخدمين وسمعة باحث موثوق بإفصاح منظم.",
        explanationEn:
          "Protect users and trusted-researcher reputation with organized disclosure.",
      },
      {
        questionAr: "قيمة شهادة مهنية:",
        questionEn: "A professional certification's value:",
        optionsAr: [
          "بديل خبرة كامل",
          "ضمان وظيفة",
          "حماية قانونية",
          "إثبات دراسة وفتح أبواب لا بديل مختبر وتقارير",
        ],
        optionsEn: [
          "Full experience replacement",
          "Job guarantee",
          "Legal protection",
          "Proof of study opening doors, not lab/report replacement",
        ],
        answer: 3,
        explanationAr: "تحقق من جهة رسمية وابنِ مشاريع موثقة بجانبها.",
        explanationEn:
          "Verify from the official body and build documented projects beside it.",
      },
    ],
  },
  {
    slug: "capstone-emulation-plan-purple-report",
    titleAr:
      "المشروع الختامي (Capstone): خطة محاكاة خصم كاملة وتمرين بنفسجي وتقرير تنفيذي وتقني",
    titleEn:
      "Capstone: Full Adversary-Emulation Plan, Purple Exercise, Executive and Technical Report",
    summaryAr:
      "تتويج الكورس: تصميم خطة محاكاة خصم كاملة لمنظمة وهمية، تمرين فريق بنفسجي، مصفوفة تغطية، تقرير تنفيذي وتقني، خطة معالجة وإعادة اختبار، بتقييم مئة نقطة ومعايير قبول واضحة.",
    summaryEn:
      "Course culmination: designing a full adversary-emulation plan for a fictional organization, a purple-team exercise, coverage matrix, executive and technical report, remediation and retest plan, graded out of 100 with clear acceptance criteria.",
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
      "تجميع تصريح وخصم وخطة وبنفسجي ومصفوفة وتقرير وإصلاح في حزمة واحدة.",
      "تقييم عمل بمعايير مئة نقطة وتحسين أضعف قسمين لإتقان.",
      "عرض قرارات ودفاع عنها بأرقام ومصادر وحدود قياس صادقة.",
      "حفظ حزمة ملف أعمال مشروع وبدء ممارسة مشرفة بأمان وقانون.",
    ],
    objectivesEn: [
      "Integrate authorization, adversary, plan, purple, matrix, report, remediation in one package.",
      "Grade work by 100-point rubric and improve weakest two sections to mastery.",
      "Present decisions and defend them with numbers, sources, honest measurement limits.",
      "Keep package as legitimate portfolio and begin supervised practice safely and legally.",
    ],
    explanationAr: [
      "المشروع الختامي (Capstone) يجمع كل الكورس في عمل واحد متكامل على منظمة وهمية تختارها أو مختبرك المعزول: تصريح وقواعد اشتباك ونطاق، نمذجة تهديد وملف خصم من مصدرين، هدف قابل للقياس، خطة محاكاة بسلسلة تقنيات مرقمة، تمرين بنفسجي معلن، مصفوفة تغطية كشف، تقرير تنفيذي وتقني، خطة معالجة وإعادة اختبار. لا نشاط على أنظمة أو أشخاص حقيقيين؛ تنفيذ فعلي مقصور على أفعال بريئة موثقة في مختبرك أو قياس حسابي وهمي مصرح به في وثيقتك. هذا هو إثبات إتقانك المنهجية كاملة لا مهارة منفردة.",
      "سلّم حزمة واحدة منظمة: (1) وثيقة تصريح وقواعد اشتباك مختصرة موقعة افتراضيًا. (2) ملف خصم وهدف. (3) خطة محاكاة بثمانية أقسام درس التخطيط. (4) سجل تمرين بنفسجي خطوة بخطوة بنتائج قبل وبعد. (5) مصفوفة تغطية بأرقام وتواريخ وضجيج. (6) تقرير ملخص تنفيذي صفحة وجسم تقني بنتائج مرتبة. (7) سجل إصلاحات بمالك وموعد وإعادة اختبار وقبول خطر لما يؤجل. احتفظ بالحزمة ملف أعمال مشروعًا يعرض مهارتك دون أي سرية عميل.",
      "تقييم مئة نقطة: تصريح ونطاق وسلامة 15، ملف خصم وهدف واقعي 15، خطة سلسلة تقنيات منطقية موثقة 20، تمرين بنفسجي وقياس قبل وبعد 20، مصفوفة تغطية صادقة بأرقام وتواريخ 10، تقرير تنفيذي وتقني مقنع 10، معالجة وإعادة اختبار وقبول خطر 10. قبول بدرجة 85 فأكثر إتقانًا، و60 حد إتمام يحتاج تحسين أضعف قسمين وإعادة تقييم. قيّم نفسك بصدق مبرر أو اطلب مراجعة زميل بمعايير نفسها؛ درجة بلا مبرر لا قيمة لها.",
    ],
    explanationEn: [
      "The capstone integrates the whole course in one complete work on a fictional organization you choose or your isolated lab: authorization, rules of engagement and scope; threat modeling and adversary profile from two sources; measurable objective; emulation plan with numbered technique chain; announced purple exercise; detection coverage matrix; executive and technical report; remediation and retest plan. No activity on real systems or people; actual execution is limited to documented benign actions in your lab or fictional computational measurement declared in your document. This proves mastery of the full methodology, not a single skill.",
      "Deliver one organized package: (1) miniature authorization and rules-of-engagement document, fictionally signed. (2) Adversary profile and objective. (3) Emulation plan with the planning lesson's eight sections. (4) Step-by-step purple exercise log with before/after results. (5) Coverage matrix with numbers, dates, noise. (6) Report: one-page executive summary and technical body with ranked findings. (7) Fix log with owner, date, retest, and risk acceptance for deferrals. Keep the package as a legitimate portfolio piece showing skill without any client confidentiality.",
      "Grading out of 100: authorization, scope, safety 15; adversary profile and realistic objective 15; documented logical technique-chain plan 20; purple exercise with before/after measurement 20; honest coverage matrix with numbers and dates 10; persuasive executive and technical report 10; remediation, retest, risk acceptance 10. Eighty-five or above is mastery; 60 is completion threshold requiring improving the weakest two sections and regrading. Grade yourself with honest justification or ask a peer to review by the same criteria; an unjustified grade is worthless.",
    ],
    sections: [
      {
        title: {
          ar: "خطة تنفيذ كابستون بأسبوعين",
          en: "Two-week capstone execution plan",
        },
        paragraphs: {
          ar: [
            "أسبوع أول تخطيط: اختيار منظمة وهمية وخصم، تصريح وقواعد، ملف وهدف، خطة سلسلة، خريطة رؤية ومصفوفة قبل. أسبوع ثانٍ قياس وكتابة: تمرين بنفسجي وهمي أو مختبر بريء خطوة بخطوة، مصفوفة بعد، تقرير تنفيذي وتقني، سجل إصلاحات وإعادة، تقييم ذاتي وتحسين أضعف قسم. جدول بمواعيد تسليم أجزاء يمنع كتابة كل شيء ليلة أخيرة بلا قياس.",
            "راجع حزمتك بأسئلة كل وحدة: تصريح؟ خصم واقعي؟ سلسلة موثقة؟ رؤية صادقة؟ قياس قبل وبعد؟ تقرير قرار؟ إصلاح بإعادة؟ أي سؤال بلا إجابة موثقة قسم ناقص قبل تسليم.",
          ],
          en: [
            "Week one planning: choose fictional organization and adversary, authorization and rules, profile and objective, chain plan, visibility map and before-matrix. Week two measurement and writing: fictional or benign-lab purple exercise step by step, after-matrix, executive and technical report, fix and retest log, self-grade and weakest-section improvement. A schedule with part deadlines prevents writing everything last night without measurement.",
            "Review your package with every unit's questions: authorization? realistic adversary? documented chain? honest visibility? before/after measurement? decision report? fix with retest? Any question without a documented answer is a missing section before delivery.",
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
          ar: "عرض كابستون ودفاع عن قراراتك",
          en: "Presenting the capstone and defending decisions",
        },
        paragraphs: {
          ar: [
            "اعرض في عشر دقائق: منظمة وخصم وهدف، قصة سلسلة، أهم فجوتين بأثر عمل، تغطية قبل وبعد، قرارات إصلاح مطلوبة. توقع أسئلة قاسية: لماذا هذا الخصم واقعي؟ لماذا مقام تغطيتك هذا؟ ما حدود قياسك الصادقة؟ ما أول إصلاح بكلفة محدودة؟ إجابات موثقة بأرقام ومصادر وحدود هي دفاع مهني كامل.",
            "اختم بعرض ما تعلمته وأضعف مهارة ستطورها تاليًا؛ كابستون بداية ممارسة مشرفة لا نهاية تعلم. احتفظ بحزمة وتقييم وعرض ملف أعمالك المشروع.",
          ],
          en: [
            "Present in ten minutes: organization, adversary, objective; chain story; two most important gaps in business impact; before/after coverage; required fix decisions. Expect hard questions: why is this adversary realistic? Why this coverage denominator? What are your honest measurement limits? What first fix under limited budget? Documented answers with numbers, sources, and limits are a complete professional defense.",
            "Close by presenting what you learned and the weakest skill you will develop next; a capstone begins supervised practice, not ends learning. Keep package, grade, and presentation as your legitimate portfolio.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: حساب درجة كابستون بمعايير مئة نقطة",
          en: "Safe hands-on lab: computing capstone grade by 100-point rubric",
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
            '# تقييم كابستون وهمي بمعايير مئة نقطة ودرجات أقسام مبررة\nrubric = [\n    ("authorization-scope-safety", 13, 15),\n    ("adversary-profile-objective", 12, 15),\n    ("emulation-chain-plan", 17, 20),\n    ("purple-exercise-measurement", 16, 20),\n    ("coverage-matrix", 8, 10),\n    ("executive-technical-report", 9, 10),\n    ("remediation-retest", 8, 10),\n]\ntotal = sum(score for _, score, _ in rubric)\nmaximum = sum(max_score for _, _, max_score in rubric)\nfor name, score, max_score in rubric:\n    print(f"{name}: {score}/{max_score}")\nprint(f"total={total}/{maximum} mastery={total >= 85}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) معايير سبعة بدرجة محققة وحد أقصى لكل قسم. (2-3) جمع المحقق والحد الأقصى. (4-5) طباعة كل قسم. (6) مجموع 83 من 100، دون عتبة إتقان 85 بقليل. حدد أضعف قسمين نسبة وحسّنهما وأعد تقييم؛ درجة مبررة بأدلة أقسام لا انطباع عام.",
            en: "Line by line: (1) seven criteria with achieved score and maximum per section. (2-3) sum achieved and maximum. (4-5) print each section. (6) total 83 of 100, just below mastery threshold 85. Identify two proportionally weakest sections, improve, regrade; a grade justified by section evidence, not general impression.",
          },
          expectedOutput:
            "authorization-scope-safety: 13/15\nadversary-profile-objective: 12/15\nemulation-chain-plan: 17/20\npurple-exercise-measurement: 16/20\ncoverage-matrix: 8/10\nexecutive-technical-report: 9/10\nremediation-retest: 8/10\ntotal=83/100 mastery=False",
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
          ar: "جدول قرار: حزمة كابستون ناقصة قسمًا: قرارك؟",
          en: "Decision table: A capstone package missing a section: your decision?",
        },
        headers: {
          ar: ["الحالة", "القرار", "السبب"],
          en: ["Situation", "Decision", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "لا تصريح وقواعد اشتباك",
              "لا تسليم حتى اكتمالهما",
              "سلامة وقانون أساس كل عمل",
            ],
            cellsEn: [
              "No authorization and RoE",
              "No delivery until complete",
              "Safety and law underlie all work",
            ],
          },
          {
            cellsAr: [
              "تغطية بلا مقام وتواريخ",
              "إعادة حساب صادقة قبل تقييم",
              "رقم بلا مقام تضليل",
            ],
            cellsEn: [
              "Coverage without denominator and dates",
              "Honest recalculation before grading",
              "Rate without denominator misleads",
            ],
          },
          {
            cellsAr: [
              "تقرير بلا قرارات إصلاح ومواعيد",
              "إكمال سجل إصلاحات وإعادة",
              "بلا قرار لا أثر للعمل",
            ],
            cellsEn: [
              "Report without fix decisions and dates",
              "Complete fix and retest log",
              "Without decisions, no work impact",
            ],
          },
          {
            cellsAr: [
              "درجة 83 وأضعف قسمان معروفان",
              "تحسينهما وإعادة تقييم لإتقان",
              "قريب من 85 بتحسين مركز",
            ],
            cellsEn: [
              "Grade 83, two weakest sections known",
              "Improve them and regrade for mastery",
              "Near 85 with focused improvement",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كابستون ادعاء بلا أدلة قياس",
          en: "Capstone claims without measurement evidence",
        },
        body: {
          ar: "حزمة بلا سجل تمرين ومصفوفة قبل وبعد وأزمنة وأدلة رأي منمق. وثق كل نتيجة وحدود قياسها بصدق.",
          en: "A package without exercise log, before/after matrix, times, and evidence is decorated opinion. Document every result and its measurement limits honestly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنفيذ كابستون على أنظمة أو أشخاص حقيقيين",
          en: "Capstone execution on real systems or people",
        },
        body: {
          ar: "منظمة وهمية أو مختبر معزول وأفعال بريئة موثقة فقط. أي تجاوز يبطل مشروعًا ويعرضك قانونيًا مهما كانت جودة وثائق.",
          en: "Fictional organization or isolated lab and documented benign actions only. Any transgression voids the project and exposes you legally however good the documents.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حزمة الكابستون كاملة",
          en: "The complete capstone package",
        },
        prompt: {
          ar: "سلّم حزمة الكابستون بسبعة مكونات كما في الشرح، وتقييم مئة نقطة مبررًا، وتحسين أضعف قسمين إن دون إتقان.",
          en: "Deliver the capstone package with seven components as described, justified 100-point grade, and improvement of weakest two sections if below mastery.",
        },
        requirements: {
          ar: ["سبعة مكونات منظمة كاملة", "تقييم مبرر بأدلة أقسام"],
          en: [
            "Seven complete organized components",
            "Grade justified by section evidence",
          ],
        },
        hint: {
          ar: "استخدم أسئلة مراجعة الوحدات قائمة تحقق قبل تسليم.",
          en: "Use unit review questions as a pre-delivery checklist.",
        },
        solution: {
          language: "text",
          code: "منظمة وهمية لوجستيات، خصم ابتزاز موثق بمصدرين، هدف خادم تتبع وهمي.\nتصريح وقواعد ونطاق، خطة سلسلة 6 تقنيات، تمرين بنفسجي قبل/بعد،\nمصفوفة تغطية 40% إلى 70% بتواريخ وضجيج، تقرير تنفيذي وتقني،\nسجل إصلاحات وإعادة وقبول خطر مؤجل. تقييم 87/100 بمبررات أقسام.",
          explanation: {
            ar: "حزمة متكاملة بأرقام قبل وبعد وتقييم مبرر إثبات إتقان منهجية.",
            en: "An integrated package with before/after numbers and justified grade proves methodology mastery.",
          },
        },
      },
      {
        title: {
          ar: "عرض عشر دقائق",
          en: "Ten-minute presentation",
        },
        prompt: {
          ar: "اكتب مخطط عرض كابستون عشر دقائق: قصة وفجوتان أثر وتغطية قبل وبعد وقرارات وأسئلة متوقعة بإجابات.",
          en: "Write a ten-minute capstone presentation outline: story, two impact gaps, before/after coverage, decisions, expected questions with answers.",
        },
        requirements: {
          ar: ["مخطط بزمن أقسام", "ثلاثة أسئلة قاسية بإجابات موثقة"],
          en: [
            "Outline with section times",
            "Three hard questions with documented answers",
          ],
        },
        hint: {
          ar: "دافع بأرقام ومصادر وحدود قياس صادقة لا حماس.",
          en: "Defend with numbers, sources, honest measurement limits, not enthusiasm.",
        },
        solution: {
          language: "text",
          code: "دقيقتان: منظمة وخصم وهدف. ثلاث: قصة سلسلة وفجوتا أثر.\nدقيقتان: تغطية قبل/بعد وأزمنة. دقيقتان: قرارات إصلاح وكلفة.\nدقيقة: تعلم ومهارة تالية. أسئلة: واقعية خصم؟ مقام تغطية؟ حدود قياس؟\nإجابات بمصدرين ومقام معلن وحدود وهمية/مختبر مصرح بها.",
          explanation: {
            ar: "عرض قرار بأدلة وحدود صادقة يختم كابستون مهنيًا.",
            en: "A decision presentation with evidence and honest limits closes a professional capstone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كابستون حزمة متكاملة: تصريح وخصم وخطة وبنفسجي ومصفوفة وتقرير وإصلاح.",
      "تقييم مئة نقطة بمعايير سبعة وإتقان 85 وإتمام 60 بتحسين أضعف قسمين.",
      "منظمة وهمية أو مختبر معزول وأفعال بريئة فقط، بلا أنظمة أو أشخاص حقيقيين.",
      "حزمة وعرض وتقييم ملف أعمال مشروع وبداية ممارسة مشرفة.",
    ],
    takeawaysEn: [
      "Capstone is an integrated package: authorization, adversary, plan, purple, matrix, report, remediation.",
      "100-point grading, seven criteria, mastery 85, completion 60 with weakest-two improvement.",
      "Fictional organization or isolated lab, benign actions only, no real systems or people.",
      "Package, presentation, and grade are a legitimate portfolio and start of supervised practice.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "عمل متكامل يثبت إتقان منهجية كاملة بحزمة وتقييم معايير.",
          en: "Integrated work proving full-methodology mastery with a package and rubric grade.",
        },
      },
      {
        term: "Rubric",
        termAr: "معايير التقييم",
        definition: {
          ar: "أقسام ودرجات قصوى معلنة يحكم بها على عمل بموضوعية.",
          en: "Declared sections and maximum scores judging work objectively.",
        },
      },
      {
        term: "Mastery Threshold",
        termAr: "عتبة الإتقان",
        definition: {
          ar: "درجة 85 من مئة فأكثر في كابستون هذا الكورس.",
          en: "Eighty-five of one hundred or above in this course's capstone.",
        },
      },
      {
        term: "Portfolio Package",
        termAr: "حزمة ملف أعمال",
        definition: {
          ar: "وثائق مشروع مشروعة تعرض مهارة دون سرية عميل.",
          en: "Legitimate project documents showing skill without client confidentiality.",
        },
      },
      {
        term: "Defense of Decisions",
        termAr: "الدفاع عن القرارات",
        definition: {
          ar: "تبرير اختيارات بأرقام ومصادر وحدود قياس أمام أسئلة قاسية.",
          en: "Justifying choices with numbers, sources, and measurement limits under hard questions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تقييم كابستون وهمي بمعايير مئة نقطة ودرجات أقسام مبررة\nrubric = [\n    ("authorization-scope-safety", 13, 15),\n    ("adversary-profile-objective", 12, 15),\n    ("emulation-chain-plan", 17, 20),\n    ("purple-exercise-measurement", 16, 20),\n    ("coverage-matrix", 8, 10),\n    ("executive-technical-report", 9, 10),\n    ("remediation-retest", 8, 10),\n]\ntotal = sum(score for _, score, _ in rubric)\nmaximum = sum(max_score for _, _, max_score in rubric)\nfor name, score, max_score in rubric:\n    print(f"{name}: {score}/{max_score}")\nprint(f"total={total}/{maximum} mastery={total >= 85}")',
    quiz: [
      {
        questionAr: "كابستون يثبت أساسًا:",
        questionEn: "A capstone primarily proves:",
        optionsAr: [
          "إتقان منهجية متكاملة من تصريح لإصلاح",
          "سرعة كتابة",
          "حفظ أرقام تقنيات",
          "مهارة أداة واحدة",
        ],
        optionsEn: [
          "Integrated methodology mastery from authorization to remediation",
          "Writing speed",
          "Memorizing technique IDs",
          "One tool skill",
        ],
        answer: 0,
        explanationAr: "حزمة سبعة مكونات بقياس وتقرير وإصلاح هي الإثبات.",
        explanationEn:
          "A seven-component package with measurement, report, remediation is the proof.",
      },
      {
        questionAr: "عتبة إتقان كابستون:",
        questionEn: "Capstone mastery threshold:",
        optionsAr: [
          "100 فقط، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "85 من مئة",
          "60 من مئة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "50 من مئة، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Only 100, in all cases without any exception or later verification",
          "85 of 100",
          "60 of 100, whatever the context, scope, or potential risk level to the organization",
          "50 of 100, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "85 إتقان و60 إتمام بتحسين أضعف قسمين وإعادة تقييم.",
        explanationEn:
          "85 mastery, 60 completion with weakest-two improvement and regrading.",
      },
      {
        questionAr: "تنفيذ كابستون مشروع يكون:",
        questionEn: "Legitimate capstone execution is:",
        optionsAr: [
          "على شركة حقيقية بلا تصريح، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "على أشخاص حقيقيين، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "منظمة وهمية أو مختبر معزول بأفعال بريئة موثقة",
          "بلا توثيق، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "On a real company unauthorized, with no need for documentation, review, measurement, or follow-up at all",
          "On real people, in all cases without any exception or later verification",
          "Fictional organization or isolated lab, documented benign actions",
          "Undocumented, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "سلامة وقانون وحدود قياس صادقة شرط تسليم.",
        explanationEn:
          "Safety, law, and honest measurement limits condition delivery.",
      },
      {
        questionAr: "درجة 83 في كابستون تعني:",
        questionEn: "A capstone grade of 83 means:",
        optionsAr: [
          "إتقان بلا تحسين، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "لا تقييم، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "فشل كامل، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "إتمام قريب من إتقان بتحسين أضعف قسمين",
        ],
        optionsEn: [
          "Mastery without improvement, whatever the context, scope, or potential risk level to the organization",
          "No grading, with no need for documentation, review, measurement, or follow-up at all",
          "Complete failure, regardless of data source, detection state, or current response time",
          "Completion near mastery; improve weakest two sections",
        ],
        answer: 3,
        explanationAr: "حسّن مركزًا وأعد تقييم بمعايير نفسها وأدلة أقسام.",
        explanationEn:
          "Improve focusedly and regrade by same criteria with section evidence.",
      },
    ],
  },
];
