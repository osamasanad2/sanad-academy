import type { CourseLesson } from "@/data/course-types";

export const ethicalUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "ethics-authorization-scope",
    titleAr:
      "الأخلاقيات والتفويض ونطاق الاختبار (Ethics, Authorization & Scope): لا مختبر بلا إذن مكتوب",
    titleEn:
      "Ethics, authorization, and scope: no lab without written permission",
    summaryAr:
      "مدخل مختبرات الأمن الأخلاقي: الفرق بين مختبر آمن مصرح به وبين عبث غير قانوني هو التفويض (Authorization) وحده. نبني هنا عقد العمل كاملًا: قواعد الاشتباك (Rules of Engagement)، تحديد النطاق (Scope) داخلًا وخارجًا، حدود البيانات والأشخاص، خطة الإيقاف الطارئ، والإفصاح المسؤول، بحيث يكون كل تمرين لاحق في الكورس على أنظمة تملكها أو أُذن لك صراحة باختبارها.",
    summaryEn:
      "Entry to Ethical Security Labs: the only difference between a safe authorized lab and unlawful tampering is authorization. We build the whole working contract here: rules of engagement, in-scope and out-of-scope boundaries, limits on data and people, an emergency stop plan, and responsible disclosure, so every later exercise in this course runs only on systems you own or are explicitly permitted to test.",
    duration: "60 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/115/final",
    prerequisitesAr: [
      "يفترض الكورس أساسيات الشبكات وLinux ومدخلًا إلى الأمن السيبراني وأمن تطبيقات الويب، أو خبرة مكافئة.",
      "قاعدة لا تُكسر: كل نشاط عملي هنا على جهازك أو مختبرك المعزول أو هدف مصرح به كتابة؛ لا استثناء للفضول أو حسن النية.",
      "الهدف دفاعي: فهم كيف تُختبر الأنظمة بأمان لتصميمها وتحصينها والتحقق من إصلاحها.",
    ],
    prerequisitesEn: [
      "The course assumes networking basics, Linux, an introduction to cybersecurity, and web application security, or equivalent experience.",
      "One unbreakable rule: every hands-on activity here targets your own machine, your isolated lab, or a target authorized in writing; curiosity and good intent are no exception.",
      "The goal is defensive: understand how systems are tested safely so you can design, harden, and verify fixes for them.",
    ],
    objectivesAr: [
      "التمييز بين الاختبار المصرح به والوصول غير المصرح به قانونًا ومهنيًا.",
      "كتابة قواعد اشتباك (Rules of Engagement) تحدد النطاق والوقت والأدوات والمحظورات.",
      "رسم حدود النطاق داخلًا وخارجًا (In Scope / Out of Scope) بأنظمة وعناوين وحسابات محددة.",
      "وضع حدود للبيانات والأشخاص: ما لا يُلمس أبدًا ومتى تتوقف فورًا.",
      "تجهيز خطة إيقاف طارئ وإفصاح مسؤول قبل أول اختبار.",
    ],
    objectivesEn: [
      "Distinguish authorized testing from unauthorized access, legally and professionally.",
      "Write rules of engagement defining scope, timing, tools, and prohibitions.",
      "Draw in-scope and out-of-scope boundaries with named systems, addresses, and accounts.",
      "Set limits for data and people: what is never touched and when to stop immediately.",
      "Prepare an emergency stop plan and responsible disclosure path before the first test.",
    ],
    explanationAr: [
      "الأمن الأخلاقي (Ethical Security) ليس وصفًا لنية المختبر بل لعلاقته القانونية بالهدف: مالك النظام يمنح إذنًا صريحًا مكتوبًا يحدد ما يجوز اختباره ومتى وكيف، فيتحول الفعل نفسه — فحص منفذ، تجربة إدخال غير معتاد، محاولة وصول بحساب اختبار — من انتهاك محتمل إلى عمل مهني مشروع. بلا هذا الإذن لا يهم أنك لم تُحدث ضررًا أو أنك أردت المساعدة؛ قوانين الوصول غير المصرح به في أغلب الدول لا تشترط نية الإضرار، والنية الحسنة لا تُكتب في محضر التحقيق دفاعًا كافيًا.",
      "وثيقة قواعد الاشتباك (Rules of Engagement) هي عقد المختبر: الأهداف المسموحة بعناوينها وأسمائها، الأهداف المحظورة صراحة، النوافذ الزمنية، أنواع الاختبارات المسموحة والممنوعة (مثلًا لا حجب خدمة ولا هندسة اجتماعية إلا بنص)، حدود الحمل على الأنظمة، حسابات الاختبار، جهة الاتصال عند الطوارئ، وكيفية التعامل مع بيانات حقيقية إن ظهرت. في مختبرك الشخصي تكتب نسخة مصغرة لنفسك: أجهزتي الافتراضية على شبكة معزولة فقط، لا أهداف خارجها، وأوقف كل شيء عند أي تسرب للشبكة المنزلية.",
      "النطاق (Scope) يُرسم بثلاث طبقات: أنظمة (خوادم وتطبيقات ونطاقات فرعية بأسمائها)، وحسابات (حسابات اختبار منشأة لهذا الغرض لا حسابات أشخاص حقيقيين)، وبيانات (بيانات وهمية مولّدة للمختبر لا نسخ من إنتاج حقيقي). كل ما لم يُذكر داخلًا فهو خارجًا افتراضيًا؛ اكتشاف نظام مجاور أثناء الاختبار لا يمنحك حق لمسه، بل واجب تسجيله وسؤال المالك. هذه القاعدة تحمي الناس قبل الأنظمة: خلف كل عنوان IP قد توجد خدمة طبية أو مالية لا تحتمل تجربة.",
      "الاختبار الأخلاقي ينتهي بقيمة لا بثغرة: تقرير يشرح الخطر بلغة يفهمها المالك، وخطوات إعادة إنتاج داخل المختبر، وإصلاح مقترح، وإعادة اختبار بعد الإصلاح. وإذا صادفت ثغرة في نظام لا تملكه دون قصد — أثناء تصفح عادي مثلًا — فالطريق المهني هو الإفصاح المسؤول (Responsible Disclosure): توقف، لا تستكشف أكثر، وثّق الحد الأدنى، وأبلغ المالك عبر قناته الرسمية وامنحه وقتًا معقولًا للإصلاح قبل أي نشر. بهذا العقد نبدأ الكورس، وكل درس لاحق يفترضه ساريًا.",
    ],
    explanationEn: [
      "Ethical security describes not the tester's intention but their legal relationship to the target: the system owner grants explicit written permission defining what may be tested, when, and how, turning the very same act—probing a port, trying unusual input, attempting access with a test account—from a potential violation into legitimate professional work. Without that permission it does not matter that you caused no harm or meant to help; unauthorized-access laws in most countries do not require intent to harm, and good intentions are not a sufficient defense.",
      "The rules of engagement document is the lab contract: allowed targets by address and name, explicitly forbidden targets, time windows, permitted and banned test types (for example no denial of service and no social engineering unless stated), load limits, test accounts, an emergency contact, and how to handle real data if it appears. In your personal lab you write a miniature version for yourself: my virtual machines on an isolated network only, no targets beyond it, and stop everything at any leak toward the home network.",
      "Scope is drawn in three layers: systems (servers, applications, and subdomains by name), accounts (test accounts created for this purpose, not real people's accounts), and data (synthetic lab data, never copies of real production). Anything not named in scope is out of scope by default; discovering a neighboring system during testing grants no right to touch it, only a duty to record it and ask the owner. This rule protects people before systems: behind any IP address may sit a medical or financial service that cannot tolerate experimentation.",
      "Ethical testing ends with value, not a trophy flaw: a report explaining the risk in language the owner understands, reproduction steps inside the lab, a proposed fix, and a retest after the fix. If you stumble on a flaw in a system you do not own—while browsing normally, say—the professional path is responsible disclosure: stop, explore no further, document the minimum, notify the owner through their official channel, and allow reasonable time to fix before any publication. With this contract the course begins, and every later lesson assumes it in force.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما مختبرات الأمن الأخلاقي؟",
            "en": "From zero, no background 1: what is ethical security labs?"
          },
          "paragraphs": {
            "ar": [
              "تدريب عملي آمن على أدوات الأمن داخل مختبرك الخاص المصرح، لا على أجهزة الآخرين أبدًا.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات مختبرات الأمن الأخلاقي خطوة بخطوة",
            "en": "From zero 2: set up ethical security labs tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Kali Linux داخل آلة افتراضية معزولة وتحقق من بصمة الملف، وكل الأهداف محلية من صنعك.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في مختبرات الأمن الأخلاقي",
            "en": "From zero 3: your first practical success in ethical security labs"
          },
          "paragraphs": {
            "ar": [
              "شغّل nmap على جهازك المحلي فقط ولاحظ المنافذ المفتوحة؛ أول استطلاع آمن لك.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: أساسيات الشبكات ولينكس ثم الاستطلاع والفحص ثم الأدوات واحدة واحدة ومعالجة الأخطاء ثم المحاكاة المتقدمة. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "كتابة قواعد الاشتباك لمختبرك الشخصي",
          en: "Writing rules of engagement for your personal lab",
        },
        paragraphs: {
          ar: [
            "ابدأ بصفحة واحدة: الغرض (تعلم دفاعي)، الأهداف (أسماء الأجهزة الافتراضية وعناوين شبكتها المعزولة)، المحظورات (أي عنوان خارج الشبكة المعزولة، أي حساب حقيقي، أي بيانات حقيقية)، وساعات العمل حتى لا تختبر وأنت مرهق فتخطئ الهدف. التوقيع هنا رمزي لكنه يحوّل العادة إلى التزام تراجعه قبل كل جلسة.",
            "أضف بند الإيقاف: عند ملاحظة حركة تخرج من الشبكة المعزولة أو بطء في شبكة المنزل أو ظهور بيانات غير وهمية، توقف فورًا، افصل الشبكة الافتراضية، وسجل ما حدث. وجود خطة إيقاف مكتوبة قبل الحاجة إليها هو الفرق بين حادث يُحتوى وذعر يفاقمه.",
          ],
          en: [
            "Start with one page: purpose (defensive learning), targets (virtual machine names and their isolated network addresses), prohibitions (any address outside the isolated network, any real account, any real data), and working hours so you never test while exhausted and mistarget. Signing is symbolic here, but it turns habit into a commitment you review before every session.",
            "Add a stop clause: if you notice traffic leaving the isolated network, slowness on the home network, or non-synthetic data appearing, stop immediately, disconnect the virtual network, and log what happened. A written stop plan before you need it is the difference between a contained incident and panic that worsens it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قواعد اشتباك كبيانات: افحص هدفًا قبل أي نشاط مختبر\nscope = {"lab-web-01", "lab-db-01", "192.168.56.10", "192.168.56.11"}\nforbidden = {"router.home", "192.168.1.1"}\n\ndef allowed(target):\n    return target in scope and target not in forbidden\n\nfor t in ["lab-web-01", "192.168.56.10", "192.168.1.1", "example.com"]:\n    print(t, "IN SCOPE" if allowed(t) else "STOP: out of scope")',
          explanation: {
            ar: "فحص النطاق آليًا قبل أي نشاط يجعل القاعدة عادة لا نية.",
            en: "Checking scope programmatically before any activity turns the rule into habit, not intention.",
          },
          expectedOutput: "lab-web-01 IN SCOPE\n192.168.56.10 IN SCOPE\n192.168.1.1 STOP: out of scope\nexample.com STOP: out of scope",
        },
        table: {
          title: {
            ar: "قرار: هل هذا الهدف داخل النطاق؟",
            en: "Decision: is this target in scope?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "جهاز افتراضي أنشأته على شبكة معزولة",
                "داخل النطاق",
                "تملكه وتسيطر على عزله",
              ],
              cellsEn: [
                "A VM you created on an isolated network",
                "In scope",
                "You own it and control its isolation",
              ],
            },
            {
              cellsAr: [
                "تطبيق تدريبي مصمم للاختبار يعمل محليًا عندك",
                "داخل النطاق",
                "صُمم لهذا الغرض ويعمل على جهازك",
              ],
              cellsEn: [
                "A training app designed for testing, running locally",
                "In scope",
                "Built for this purpose, on your machine",
              ],
            },
            {
              cellsAr: [
                "موقع شركة وجدت فيه سلوكًا غريبًا",
                "خارج النطاق",
                "لا إذن مكتوب؛ أبلغ ولا تستكشف",
              ],
              cellsEn: [
                "A company site behaving strangely",
                "Out of scope",
                "No written permission; report, do not explore",
              ],
            },
            {
              cellsAr: [
                "نظام مجاور ظهر أثناء فحص مختبرك",
                "خارج النطاق",
                "الاكتشاف لا يمنح حق اللمس",
              ],
              cellsEn: [
                "A neighboring system found while scanning your lab",
                "Out of scope",
                "Discovery grants no right to touch",
              ],
            },
            {
              cellsAr: [
                "منصة تحديات تعلن نطاقًا مسموحًا كتابة",
                "داخل حدود إعلانها فقط",
                "الإذن مقيد بما نصت عليه",
              ],
              cellsEn: [
                "A challenge platform publishing an allowed scope",
                "Only within its stated limits",
                "Permission is bounded by its text",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: «وجدتها صدفة» ليست إذنًا",
            en: "Warning: 'I found it by accident' is not permission",
          },
          body: {
            ar: "الصدفة تبرر التوقف والإبلاغ، لا الاستكشاف. كل خطوة إضافية بعد الاكتشاف قرار واعٍ تتحمل مسؤوليته.",
            en: "An accident justifies stopping and reporting, not exploring. Every step after discovery is a conscious decision you own.",
          },
        },
      },
      {
        title: {
          ar: "حدود البيانات والأشخاص: ما لا يُلمس أبدًا",
          en: "Limits on data and people: what is never touched",
        },
        paragraphs: {
          ar: [
            "في المختبر السليم البيانات وهمية بالكامل: أسماء مولّدة، بريد على نطاق مثال، أرقام بطاقات اختبار معروفة. نسخ قاعدة إنتاج «للواقعية» ينقل مخاطر حقيقية إلى بيئة أقل حماية ويعرّض أشخاصًا حقيقيين لتسرب لم يوافقوا عليه. الواقعية تأتي من شكل البيانات وحجمها لا من حقيقتها.",
            "الأشخاص خارج النطاق افتراضيًا: لا تجربة كلمات مرور على حسابات زملاء، لا رسائل تصيد «للتوعية» دون برنامج معتمد وإذن إداري، لا تسجيل لمحادثات. برامج التوعية الأمنية المشروعة تُدار بموافقة الإدارة وقواعد تحمي الموظفين من الإحراج والعقاب، وسنعود إليها في درس لاحق بحدودها الكاملة.",
          ],
          en: [
            "In a sound lab, data is entirely synthetic: generated names, mail on example domains, known test card numbers. Copying a production database 'for realism' moves real risk into a less protected environment and exposes real people to a leak they never consented to. Realism comes from data shape and volume, not from its truth.",
            "People are out of scope by default: no password guessing on colleagues' accounts, no 'awareness' phishing messages without an approved program and management permission, no recording conversations. Legitimate security awareness programs run with management approval and rules protecting employees from embarrassment and punishment; we return to them later with their full boundaries.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ولّد مستخدمي مختبر اصطناعيين بدل نسخ بيانات حقيقية\nimport random\nrandom.seed(7)\nfirst = ["Sara", "Omar", "Lina", "Karim", "Nour"]\nfor i in range(3):\n    name = random.choice(first)\n    print(f"labuser{i+1}: {name} <{name.lower()}{i+1}@example.test> role=tester")',
          explanation: {
            ar: "بيانات وهمية بشكل واقعي تكفي لكل تمارين الكورس.",
            en: "Realistic-looking synthetic data suffices for every exercise in this course.",
          },
          expectedOutput: "labuser1: Lina <lina1@example.test> role=tester\nlabuser2: Omar <omar2@example.test> role=tester\nlabuser3: Karim <karim3@example.test> role=tester",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حسابات الاختبار تُنشأ وتُحذف بوثيقة",
            en: "Note: test accounts are created and deleted on record",
          },
          body: {
            ar: "سجل كل حساب اختبار ومالكه وتاريخ حذفه؛ الحسابات المنسية أبواب خلفية صامتة.",
            en: "Record every test account, its owner, and its deletion date; forgotten accounts are silent back doors.",
          },
        },
      },
      {
        title: {
          ar: "الإفصاح المسؤول وخطة الإيقاف الطارئ",
          en: "Responsible disclosure and the emergency stop plan",
        },
        paragraphs: {
          ar: [
            "إذا اكتشفت ثغرة في نظام خارج مختبرك: توقف عند الحد الأدنى الذي يؤكد وجودها دون الوصول لبيانات أحد، وثّق الوقت والمسار والسلوك الملاحظ، ثم ابحث عن قناة الإبلاغ الرسمية (صفحة أمان، بريد security@، برنامج مكافآت معلن) وأرسل وصفًا هادئًا بلا تهديد وبلا مطالبة بمقابل ما لم يكن برنامجًا معلنًا. امنح وقتًا معقولًا، وتابع بأدب، ولا تنشر تفاصيل قابلة للاستغلال قبل الإصلاح أو انقضاء مهلة متفق عليها.",
            "خطة الإيقاف داخل المختبر أبسط وأسرع: زر فصل الشبكة الافتراضية، إيقاف الأجهزة الهدف، نسخة من السجلات قبل أي تنظيف، ثم تحليل هادئ لسبب التسرب أو الخلل. تدرب على الإيقاف مرة واحدة على الأقل قبل أن تحتاجه؛ الخطوات التي لم تُجرّب لا تعمل تحت الضغط.",
          ],
          en: [
            "If you discover a flaw in a system outside your lab: stop at the minimum confirming it exists without reaching anyone's data, document time, path, and observed behavior, then find the official reporting channel (a security page, security@ mail, a published bounty program) and send a calm description with no threats and no demand for payment unless a program is published. Allow reasonable time, follow up politely, and never publish exploitable details before a fix or an agreed deadline.",
            "The stop plan inside the lab is simpler and faster: disconnect the virtual network, halt target machines, copy logs before any cleanup, then calmly analyze the cause of the leak or fault. Rehearse stopping at least once before you need it; unpracticed steps fail under pressure.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة تمرين إيقاف طوارئ (اطبع وعلّق قرب مختبرك)\ncat <<'EOF'\nSTOP PLAN\n1. Disconnect the lab virtual network (host-only adapter off)\n2. Pause/halt target VMs, keep attacker VM logs\n3. Copy logs + timestamps before cleanup\n4. Note what leaked or broke, then fix isolation\n5. Resume only after the cause is understood\nEOF",
          explanation: {
            ar: "خطة مكتوبة ومجربة تختصر زمن الاحتواء من دقائق ذعر إلى ثوانٍ تنفيذ.",
            en: "A written, rehearsed plan cuts containment from minutes of panic to seconds of execution.",
          },
          expectedOutput: "STOP PLAN",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احتفظ بسجل جلسات المختبر",
            en: "Tip: keep a lab session log",
          },
          body: {
            ar: "تاريخ وهدف ونشاط ونتيجة لكل جلسة؛ السجل يحميك ويثبت حدود عملك ويغذي تقاريرك لاحقًا.",
            en: "Date, target, activity, and result for every session; the log protects you, proves your boundaries, and feeds later reports.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: الاختبار بحسن نية دون إذن",
          en: "Mistake: testing in good faith without permission",
        },
        body: {
          ar: "النية لا تصنع تفويضًا؛ موقع لا تملكه خارج النطاق مهما بدت الثغرة واضحة.",
          en: "Intent creates no authorization; a site you do not own is out of scope however obvious the flaw.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق شفهي غامض",
          en: "Mistake: a vague verbal scope",
        },
        body: {
          ar: "«اختبر موقعنا» لا تحدد أنظمة ولا محظورات ولا وقتًا؛ اطلبها مكتوبة قبل البدء.",
          en: "'Test our site' names no systems, prohibitions, or timing; get it in writing before starting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات إنتاج حقيقية في المختبر",
          en: "Mistake: real production data in the lab",
        },
        body: {
          ar: "الواقعية لا تبرر تعريض أشخاص حقيقيين؛ بيانات وهمية بالشكل نفسه تكفي.",
          en: "Realism never justifies exposing real people; synthetic data of the same shape suffices.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب قواعد اشتباك مختبرك",
          en: "Exercise: write your lab rules of engagement",
        },
        prompt: {
          ar: "اكتب صفحة قواعد اشتباك لمختبرك الشخصي: غرض، أهداف مسموحة بالاسم والعنوان، محظورات صريحة، حدود بيانات وأشخاص، وخطة إيقاف من خمس خطوات.",
          en: "Write a one-page rules of engagement for your personal lab: purpose, allowed targets by name and address, explicit prohibitions, data and people limits, and a five-step stop plan.",
        },
        requirements: {
          ar: [
            "أهداف مسماة لا وصف عام.",
            "محظورات تشمل الأشخاص والبيانات الحقيقية.",
          ],
          en: [
            "Named targets, not a general description.",
            "Prohibitions covering people and real data.",
          ],
        },
        hint: {
          ar: "تخيل أن شخصًا آخر سيقرأها ويفهم الحدود دون سؤالك.",
          en: "Imagine someone else reading it and understanding the boundaries without asking you.",
        },
        solution: {
          language: "bash",
          code: "cat > rules-of-engagement.txt <<'EOF'\nPurpose: defensive learning on my own isolated lab\nIn scope: lab-web-01 (192.168.56.10), lab-db-01 (192.168.56.11)\nOut of scope: home network, internet targets, real accounts/data\nProhibited: DoS, social engineering, touching discovered neighbors\nStop plan: disconnect vnet -> halt targets -> copy logs -> analyze -> resume\nEOF\ncat rules-of-engagement.txt",
          explanation: {
            ar: "صفحة واحدة واضحة تحكم كل جلسات الكورس اللاحقة.",
            en: "One clear page governing every later session in this course.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حكم النطاق على خمسة سيناريوهات",
          en: "Exercise: scope verdicts on five scenarios",
        },
        prompt: {
          ar: "صنّف كل سيناريو داخلًا أو خارجًا مع تعليل بسطر: جهازك الافتراضي، موقع جامعتك، منصة تحديات بنطاق معلن، تطبيق صديق طلب شفهيًا اختباره، خادمك الشخصي المستأجر.",
          en: "Classify each scenario in or out with a one-line reason: your VM, your university site, a challenge platform with published scope, a friend's app with a verbal request, your own rented server.",
        },
        requirements: {
          ar: ["حكم وتعليل لكل سيناريو.", "معالجة الطلب الشفهي بطلب كتابة."],
          en: [
            "A verdict and reason per scenario.",
            "Handle the verbal request by asking for writing.",
          ],
        },
        hint: {
          ar: "اسأل دائمًا: من المالك؟ وأين الإذن المكتوب؟ وما حدوده؟",
          en: "Always ask: who owns it, where is the written permission, and what are its limits?",
        },
        solution: {
          language: "python",
          code: 'scenarios = {\n "my VM": ("IN", "owned and isolated"),\n "university site": ("OUT", "no written permission"),\n "challenge platform": ("IN*", "only inside published scope"),\n "friend app verbal": ("OUT", "until permission is written"),\n "my rented server": ("IN*", "check provider terms first"),\n}\nfor name, (verdict, why) in scenarios.items():\n    print(f"{name:22s} {verdict:4s} {why}")',
          explanation: {
            ar: "الحكم السريع الصحيح عادة تُبنى بالتدريب على سيناريوهات.",
            en: "Fast correct verdicts are a habit built by scenario practice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التفويض المكتوب وحده يفصل المختبر الأخلاقي عن الانتهاك.",
      "قواعد الاشتباك تحدد الأهداف والمحظورات والوقت وخطة الإيقاف قبل البدء.",
      "كل ما لم يُذكر داخل النطاق فهو خارجه افتراضيًا.",
      "البيانات وهمية والأشخاص خارج النطاق دائمًا إلا ببرنامج معتمد.",
      "الاكتشاف الصدفي يقود للتوقف والإفصاح المسؤول لا للاستكشاف.",
    ],
    takeawaysEn: [
      "Written authorization alone separates an ethical lab from a violation.",
      "Rules of engagement define targets, prohibitions, timing, and the stop plan before starting.",
      "Anything not named in scope is out of scope by default.",
      "Data is synthetic and people are always out of scope except under an approved program.",
      "Accidental discovery leads to stopping and responsible disclosure, not exploration.",
    ],
    glossary: [
      {
        term: "التفويض (Authorization)",
        definition: {
          ar: "إذن صريح مكتوب من مالك النظام بحدود واضحة.",
          en: "Explicit written permission from the system owner with clear limits.",
        },
      },
      {
        term: "قواعد الاشتباك (Rules of Engagement)",
        definition: {
          ar: "وثيقة تحدد النطاق والمحظورات والوقت والطوارئ.",
          en: "A document defining scope, prohibitions, timing, and emergencies.",
        },
      },
      {
        term: "النطاق (Scope)",
        definition: {
          ar: "الأنظمة والحسابات والبيانات المسموح باختبارها.",
          en: "The systems, accounts, and data permitted for testing.",
        },
      },
      {
        term: "الإفصاح المسؤول (Responsible Disclosure)",
        definition: {
          ar: "إبلاغ المالك ومنحه وقتًا للإصلاح قبل النشر.",
          en: "Notifying the owner and allowing fix time before publication.",
        },
      },
      {
        term: "خطة الإيقاف (Stop Plan)",
        definition: {
          ar: "خطوات مجربة لفصل المختبر واحتواء أي تسرب.",
          en: "Rehearsed steps to disconnect the lab and contain any leak.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة نطاق: شغّل قبل كل جلسة مختبر\nIN_SCOPE = {"lab-web-01", "lab-db-01"}\ndef check(target):\n    ok = target in IN_SCOPE\n    print(target, "->", "proceed" if ok else "STOP: out of scope")\n    return ok\ncheck("lab-web-01")\ncheck("university.example")',
    quiz: [
      {
        questionAr:
          "وجدت أثناء تصفح عادي أن موقع شركة يعرض بيانات مستخدمين آخرين بتغيير رقم في الرابط. التصرف المهني؟",
        questionEn:
          "While browsing normally you notice a company site exposes other users' data when a number in the URL changes. Professional action?",
        optionsAr: [
          "التوقف وعدم استكشاف بيانات أحد وإبلاغ الشركة عبر قناتها الرسمية",
          "تجربة أرقام أكثر لقياس حجم التسرب",
          "تنزيل عينة كبيرة كدليل ثم إبلاغهم",
          "نشر الثغرة فورًا للضغط عليهم",
        ],
        optionsEn: [
          "Stop, explore nobody's data, and report to the company via its official channel",
          "Try more numbers to measure the leak size",
          "Download a large sample as proof, then report",
          "Publish the flaw immediately to pressure them",
        ],
        answer: 0,
        explanationAr:
          "الاكتشاف الصدفي يوجب التوقف والإفصاح المسؤول دون لمس بيانات أشخاص.",
        explanationEn:
          "Accidental discovery requires stopping and responsible disclosure without touching people's data.",
      },
      {
        questionAr:
          "صديق يملك متجرًا إلكترونيًا قال شفهيًا: «جرّب تخترق متجري». ما الخطوة الصحيحة قبل أي اختبار؟",
        questionEn:
          "A friend who owns an online store says verbally: 'try to hack my store'. Correct step before any testing?",
        optionsAr: [
          "البدء فورًا فالإذن الشفهي من المالك يكفي",
          "طلب إذن مكتوب يحدد الأنظمة والمحظورات والوقت وخطة الإيقاف",
          "اختبار نسخة الإنتاج ليلًا حتى لا يزعج الزبائن",
          "اختبار بوابة الدفع أولًا لأنها الأهم",
        ],
        optionsEn: [
          "Start immediately; verbal owner permission suffices",
          "Ask for written permission defining systems, prohibitions, timing, and stop plan",
          "Test production at night to avoid bothering customers",
          "Test the payment gateway first because it matters most",
        ],
        answer: 1,
        explanationAr:
          "النطاق الشفهي الغامض لا يحمي أحدًا؛ الكتابة تحدد الحدود والمسؤوليات.",
        explanationEn:
          "A vague verbal scope protects nobody; writing defines boundaries and responsibilities.",
      },
      {
        questionAr:
          "أثناء فحص جهازك الافتراضي ظهر عنوان غريب على الشبكة لم تنشئه. الحكم؟",
        questionEn:
          "While scanning your VM an unfamiliar address appears on the network that you did not create. Verdict?",
        optionsAr: [
          "داخل النطاق لأنه ظهر في فحصك",
          "افحص منافذه بسرعة لتعرف ما هو",
          "خارج النطاق: سجّله وتحقق من عزل شبكتك دون لمسه",
          "جرّب تسجيل الدخول الافتراضي عليه",
        ],
        optionsEn: [
          "In scope because it appeared in your scan",
          "Scan its ports quickly to identify it",
          "Out of scope: record it and verify your network isolation without touching it",
          "Try default login on it",
        ],
        answer: 2,
        explanationAr:
          "الاكتشاف لا يمنح حق اللمس، وظهور غريب إشارة لمراجعة العزل أولًا.",
        explanationEn:
          "Discovery grants no right to touch, and a stranger signals reviewing isolation first.",
      },
      {
        questionAr:
          "لماذا تُستخدم بيانات وهمية في المختبر بدل نسخة من قاعدة الإنتاج؟",
        questionEn:
          "Why use synthetic data in the lab instead of a production database copy?",
        optionsAr: [
          "لأن البيانات الوهمية أسرع دائمًا",
          "لأن قواعد الإنتاج لا تُنسخ تقنيًا",
          "لأن الاختبار لا يحتاج بيانات أصلًا",
          "لحماية أشخاص حقيقيين من تسرب في بيئة أقل حماية دون فقدان واقعية الشكل",
        ],
        optionsEn: [
          "Because synthetic data is always faster",
          "Because production databases cannot be copied technically",
          "Because testing needs no data at all",
          "To protect real people from a leak in a less protected environment without losing realistic shape",
        ],
        answer: 3,
        explanationAr:
          "الواقعية من شكل البيانات وحجمها، لا من حقيقتها التي تعرّض أصحابها للخطر.",
        explanationEn:
          "Realism comes from data shape and volume, not truth that endangers its owners.",
      },
    ],
  },
  {
    slug: "lab-architecture-isolation",
    titleAr:
      "معمارية المختبر والعزل (Lab Architecture & Isolation): شبكة لا تخرج منها حركة",
    titleEn: "Lab architecture and isolation: a network no traffic escapes",
    summaryAr:
      "نبني المختبر نفسه: أجهزة افتراضية (Virtual Machines) وحاويات (Containers) على شبكة مضيف فقط (Host-Only) بلا بوابة للإنترنت، لقطات (Snapshots) للعودة لحالة نظيفة، تقسيم أدوار بين جهاز الاختبار والأهداف وأجهزة المراقبة، وجدران نارية تتحقق أن العزل حقيقي لا مفترض. العزل الجيد يجعل أخطاء التعلم رخيصة ومحصورة.",
    summaryEn:
      "We build the lab itself: virtual machines and containers on a host-only network with no internet gateway, snapshots to return to a clean state, role separation between the testing machine, targets, and monitoring, and firewalls verifying isolation is real, not assumed. Good isolation makes learning mistakes cheap and contained.",
    duration: "65 دقيقة",
    source: "https://www.virtualbox.org/manual/",
    prerequisitesAr: [
      "الدرس السابق: قواعد الاشتباك ونطاق مكتوب لمختبرك.",
      "جهاز بذاكرة كافية لتشغيل جهازين افتراضيين خفيفين على الأقل، أو حاويات بديلًا أخف.",
      "لا حاجة لشراء أي شيء: VirtualBox أو VMware أو KVM وDocker كلها مجانية للاستخدام الشخصي.",
    ],
    prerequisitesEn: [
      "Previous lesson: rules of engagement and a written scope for your lab.",
      "A machine with enough memory for at least two light VMs, or containers as a lighter alternative.",
      "No purchases needed: VirtualBox, VMware, KVM, and Docker are free for personal use.",
    ],
    objectivesAr: [
      "تصميم شبكة مختبر معزولة بأنماط الشبكة الافتراضية واختيار الصحيح منها.",
      "الفصل بين أدوار الأجهزة: اختبار وهدف ومراقبة وتخزين أدلة.",
      "استخدام اللقطات (Snapshots) والنسخ الاحتياطي للعودة لحالة نظيفة معروفة.",
      "التحقق عمليًا من العزل باختبارات اتصال سلبية وإيجابية.",
      "موازنة الموارد: متى تكفي الحاويات ومتى تلزم أجهزة افتراضية كاملة.",
    ],
    objectivesEn: [
      "Design an isolated lab network with virtual network modes, choosing the right one.",
      "Separate machine roles: testing, target, monitoring, and evidence storage.",
      "Use snapshots and backups to return to a known clean state.",
      "Verify isolation practically with negative and positive connectivity tests.",
      "Balance resources: when containers suffice and when full VMs are required.",
    ],
    explanationAr: [
      "قلب المختبر الآمن هو شبكته: شبكة مضيف فقط (Host-Only Network) تصل الأجهزة الافتراضية ببعضها وبجهازك المضيف دون أي بوابة (Gateway) نحو شبكة المنزل أو الإنترنت. قارنها بالأنماط الأخرى: الجسر (Bridged) يضع الجهاز الافتراضي على شبكة منزلك كأنه جهاز حقيقي فيها — خطير لأهداف ضعيفة عمدًا؛ وNAT يمنحه خروجًا للإنترنت — مفيد للتحديثات مؤقتًا وخطر إن بقي مفتوحًا أثناء التجارب. القاعدة: الهدف الضعيف لا يرى الإنترنت أبدًا، وجهاز الاختبار يخرج للتحديث فقط ثم يُغلق.",
      "الأدوار منفصلة لأن الخلط يفسد التعلم والدليل معًا: جهاز اختبار (Testing Machine) بأدواتك وسجلاتك، وأهداف (Targets) ضعيفة عمدًا لا تحتوي شيئًا يهمك، وجهاز مراقبة (Monitoring) يجمع السجلات وحركة الشبكة إن أردت رؤية الدفاع، ومجلد أدلة (Evidence) على المضيف خارج الأهداف حتى لا يضيع الدليل عند إعادة بناء هدف. حين ينهار هدف أو يتلوث، تعيده من لقطة ولا تخسر عملك.",
      "اللقطة (Snapshot) صورة لحالة الجهاز في لحظة: خذها بعد التثبيت النظيف والإعداد الأساسي وقبل كل تجربة مدمرة، وسمّها باسم يشرح حالتها وتاريخها. اللقطات ليست نسخًا احتياطيًا كاملًا — سلسلة لقطات طويلة تبطئ الجهاز وتتعقد — فاجمع بين لقطة أساسية نظيفة ونسخة مصدّرة (Export) محفوظة خارج الجهاز. وقبل أي تمرين اسأل: لو فسد كل شيء الآن، كم دقيقة أحتاج للعودة؟ إن زادت عن عشر، حسّن خطتك.",
      "العزل يُتحقق منه لا يُفترض: من داخل الهدف جرّب الوصول لعنوان إنترنت عام ولجهاز على شبكة منزلك وللمضيف نفسه خارج نطاق المختبر؛ كلها يجب أن تفشل، بينما ينجح الوصول لجهاز الاختبار داخل الشبكة المعزولة. سجل نتائج اختبار العزل بتاريخها وكرره بعد كل تغيير في إعدادات الشبكة أو تحديث برنامج الافتراضية. مختبر لم يُختبر عزله مختبر يفترض الأمان افتراضًا.",
    ],
    explanationEn: [
      "The heart of a safe lab is its network: a host-only network connects VMs to each other and to your host with no gateway toward the home network or internet. Compare the other modes: bridged puts the VM on your home network like a real device—dangerous for deliberately weak targets; NAT grants internet egress—useful temporarily for updates, risky if left open during experiments. The rule: a weak target never sees the internet, and the testing machine goes online only to update, then closes.",
      "Roles are separated because mixing them corrupts both learning and evidence: a testing machine with your tools and logs, deliberately weak targets containing nothing you care about, a monitoring machine collecting logs and traffic when you want to see the defense, and an evidence folder on the host outside targets so proof survives rebuilding a target. When a target crashes or gets polluted, you restore it from a snapshot and lose none of your work.",
      "A snapshot is a picture of machine state at a moment: take it after clean installation and base setup, before every destructive experiment, and name it to explain its state and date. Snapshots are not full backups—a long snapshot chain slows the machine and complicates recovery—so combine a clean base snapshot with an exported copy stored off the machine. Before any exercise ask: if everything broke now, how many minutes to return? If more than ten, improve the plan.",
      "Isolation is verified, never assumed: from inside the target try reaching a public internet address, a device on your home network, and the host outside the lab range; all must fail, while reaching the testing machine inside the isolated network succeeds. Record isolation test results with dates and repeat after every network change or hypervisor update. A lab whose isolation was never tested merely assumes safety.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار نمط الشبكة الافتراضية الصحيح",
          en: "Choosing the right virtual network mode",
        },
        paragraphs: {
          ar: [
            "لكل جهاز افتراضي اسأل سؤالين: هل يحتاج رؤية أجهزة المختبر الأخرى؟ وهل يحتاج الإنترنت؟ الهدف الضعيف: نعم للأول ولا قاطعة للثاني، فشبكة مضيف فقط. جهاز الاختبار: مضيف فقط للعمل، وبطاقة NAT ثانية تُفعّل للتحديث ثم تُعطّل. جهاز المراقبة: مضيف فقط مع وضع تنصت (Promiscuous) إن دعمته المنصة لالتقاط حركة المختبر.",
            "عناوين المختبر ثابتة وموثقة في جدول: اسم الجهاز ودوره وعنوانه ونظامه ولقطته الأساسية. العناوين الثابتة تمنع خطأ الهدف الأشهر — اختبار عنوان تغيّر فأصبح جهازًا آخر — وتجعل سجلاتك قابلة للمقارنة عبر الجلسات.",
          ],
          en: [
            "For each VM ask two questions: must it see other lab machines, and must it reach the internet? The weak target: yes to the first, a firm no to the second—host-only. The testing machine: host-only for work, plus a second NAT adapter enabled for updates then disabled. The monitoring machine: host-only with promiscuous mode if the platform supports it, to capture lab traffic.",
            "Lab addresses are static and documented in a table: machine name, role, address, system, and base snapshot. Static addresses prevent the most common targeting error—testing an address that changed and became another machine—and make your logs comparable across sessions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# وثّق جرد مختبرك (شغّل على مضيف)\ncat > lab-inventory.txt <<'EOF'\nname          role       address         network    base-snapshot\nlab-attacker  testing    192.168.56.5    host-only  clean-tools-v1\nlab-web-01    target     192.168.56.10   host-only  clean-web-v1\nlab-db-01     target     192.168.56.11   host-only  clean-db-v1\nlab-monitor   monitoring 192.168.56.20   host-only  clean-monitor-v1\nEOF\ncolumn -t lab-inventory.txt",
          explanation: {
            ar: "جدول مخزون واحد يمنع خطأ الهدف ويوثق المعمارية.",
            en: "One inventory table prevents mistargeting and documents the architecture.",
          },
          expectedOutput: "lab-attacker  testing",
        },
        table: {
          title: {
            ar: "قرار: أي نمط شبكة لأي دور؟",
            en: "Decision: which network mode for which role?",
          },
          headers: {
            ar: ["الدور", "النمط", "التعليل"],
            en: ["Role", "Mode", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "هدف ضعيف عمدًا",
                "مضيف فقط",
                "يرى المختبر ولا يرى الإنترنت أبدًا",
              ],
              cellsEn: [
                "Deliberately weak target",
                "Host-only",
                "Sees the lab, never the internet",
              ],
            },
            {
              cellsAr: [
                "جهاز اختبار أثناء التحديث",
                "NAT مؤقتًا ثم إغلاق",
                "خروج مقيد بزمن وغرض",
              ],
              cellsEn: [
                "Testing machine while updating",
                "Temporary NAT, then off",
                "Egress bounded by time and purpose",
              ],
            },
            {
              cellsAr: [
                "جهاز اختبار أثناء التمارين",
                "مضيف فقط",
                "لا حاجة للخارج أثناء العمل",
              ],
              cellsEn: [
                "Testing machine during exercises",
                "Host-only",
                "No need for outside during work",
              ],
            },
            {
              cellsAr: [
                "أي جهاز مختبر على شبكة المنزل",
                "جسر محظور",
                "يعرّض المنزل لهدف ضعيف",
              ],
              cellsEn: [
                "Any lab machine on the home network",
                "Bridged forbidden",
                "Exposes the home to a weak target",
              ],
            },
            {
              cellsAr: [
                "مراقبة حركة المختبر",
                "مضيف فقط مع تنصت",
                "رؤية داخلية بلا خروج",
              ],
              cellsEn: [
                "Monitoring lab traffic",
                "Host-only with promiscuous",
                "Internal visibility, no egress",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: الجسر يحوّل هدفك الضعيف إلى جار لمنزلك",
            en: "Warning: bridged mode makes your weak target a neighbor to your home",
          },
          body: {
            ar: "هدف مصمم ليُخترق على شبكة فيها هواتف العائلة وملفاتك مخاطرة لا يقبلها مختبر سليم.",
            en: "A target designed to be broken, on a network with family phones and your files, is a risk no sound lab accepts.",
          },
        },
      },
      {
        title: {
          ar: "اللقطات والعودة للحالة النظيفة",
          en: "Snapshots and returning to a clean state",
        },
        paragraphs: {
          ar: [
            "روتين اللقطات: تثبيت نظيف، تحديثات، إعداد أساسي، حسابات اختبار، ثم لقطة «أساسية نظيفة» لا تُمس. قبل تجربة مدمرة لقطة مؤقتة، وبعدها إما عودة للمؤقتة أو حذفها وتوثيق النتيجة. سمّ اللقطات بفعل وحالة وتاريخ: clean-web-2026-12-28 أبلغ من Snapshot 7.",
            "الحاويات أخف وأسرع إعادة بناء: ملف Compose واحد يعيد الهدف لحالته في ثوانٍ، لكنها تشارك نواة المضيف فعزلها أضعف من جهاز افتراضي كامل. القاعدة العملية: تطبيقات ويب ضعيفة في حاويات على شبكة معزولة، وأنظمة كاملة وخدمات شبكية في أجهزة افتراضية، ولا حاويات بامتيازات موسعة (Privileged) أبدًا في مختبر تعلم.",
          ],
          en: [
            "Snapshot routine: clean install, updates, base setup, test accounts, then an untouchable 'clean base' snapshot. Before a destructive experiment a temporary snapshot; after it, either revert or delete it and document the result. Name snapshots with state and date: clean-web-2026-12-28 says more than Snapshot 7.",
            "Containers are lighter and faster to rebuild: one Compose file restores a target in seconds, but they share the host kernel so isolation is weaker than a full VM. Practical rule: weak web apps in containers on an isolated network, full systems and network services in VMs, and never privileged containers in a learning lab.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قائمة انضباط لقطة (كيّف أسماء لمشرفك الافتراضي)\ncat <<'EOF'\n[ ] clean base snapshot taken after setup, named with date\n[ ] exported copy stored outside the VM folder\n[ ] temporary snapshot before destructive exercise\n[ ] revert or delete temporary snapshot after, result logged\n[ ] recovery time tested: under 10 minutes\nEOF",
          explanation: {
            ar: "قائمة قصيرة تجعل العودة للحالة النظيفة عادة لا مغامرة.",
            en: "A short checklist makes returning to clean state a habit, not an adventure.",
          },
          expectedOutput: "[ ] clean base snapshot",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الاستعادة قبل أن تحتاجها",
            en: "Tip: test recovery before you need it",
          },
          body: {
            ar: "لقطة لم تُستعد قط وعدٌ غير مجرب؛ جرّب العودة مرة على هدف تجريبي.",
            en: "A snapshot never restored is an untested promise; rehearse reverting once on a throwaway target.",
          },
        },
      },
      {
        title: {
          ar: "التحقق من العزل باختبارات سلبية وإيجابية",
          en: "Verifying isolation with negative and positive tests",
        },
        paragraphs: {
          ar: [
            "من داخل الهدف نفّذ ثلاثة اختبارات سلبية يجب أن تفشل: عنوان إنترنت عام، عنوان جهاز منزلي، واسم نطاق خارجي عبر DNS. ثم اختبارًا إيجابيًا يجب أن ينجح: الوصول لجهاز الاختبار داخل الشبكة المعزولة. فشل الإيجابي يعني شبكة مكسورة، ونجاح أي سلبي يعني عزلًا مكسورًا — الثاني أخطر ويوقف العمل فورًا.",
            "وثّق الاختبار بنتيجته وتاريخه في سجل المختبر، وأعده بعد تحديث برنامج الافتراضية أو تغيير بطاقات الشبكة أو نقل المختبر لجهاز آخر. كثير من تسربات المختبرات حدثت بعد «تعديل صغير» لم يُعاد التحقق بعده.",
          ],
          en: [
            "From inside the target run three negative tests that must fail: a public internet address, a home device address, and an external domain name via DNS. Then one positive test that must succeed: reaching the testing machine inside the isolated network. A failed positive means a broken network; a successful negative means broken isolation—the second is graver and stops work immediately.",
            "Document the test with result and date in the lab log, and repeat it after hypervisor updates, adapter changes, or moving the lab to another machine. Many lab leaks happened after a 'small change' nobody re-verified.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# تحقق عزل من داخل VM هدف\necho "negative tests (all must FAIL):"\nping -c1 -W2 8.8.8.8        || echo "  internet: blocked OK"\nping -c1 -W2 192.168.1.1    || echo "  home router: blocked OK"\ngetent hosts example.com    || echo "  external DNS: blocked OK"\necho "positive test (must SUCCEED):"\nping -c1 -W2 192.168.56.5   && echo "  lab peer: reachable OK"',
          explanation: {
            ar: "اختبارات سلبية وإيجابية معًا تثبت العزل والعمل في آن.",
            en: "Negative and positive tests together prove both isolation and function.",
          },
          expectedOutput: "internet: blocked OK",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نجاح اختبار سلبي واحد يوقف الجلسة",
            en: "Warning: one successful negative test stops the session",
          },
          body: {
            ar: "لا تكمل التمرين على أمل أن التسرب بسيط؛ أصلح العزل أولًا ثم استأنف.",
            en: "Do not continue hoping the leak is minor; fix isolation first, then resume.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: هدف ضعيف على نمط الجسر",
          en: "Mistake: weak target in bridged mode",
        },
        body: {
          ar: "يصبح الهدف المصمم للاختراق جارًا لأجهزة منزلك الحقيقية.",
          en: "The target designed to be broken becomes a neighbor to your real home devices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطات بلا أسماء ولا استعادة مجربة",
          en: "Mistake: unnamed snapshots, untested recovery",
        },
        body: {
          ar: "عند الحاجة لن تعرف أي لقطة نظيفة ولا إن كانت الاستعادة تعمل.",
          en: "When needed, you will not know which snapshot is clean or whether restore works.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض العزل دون اختباره",
          en: "Mistake: assuming isolation without testing it",
        },
        body: {
          ar: "إعداد واحد خاطئ يفتح بوابة صامتة؛ الاختبار السلبي يكشفها في ثوانٍ.",
          en: "One wrong setting opens a silent gateway; the negative test reveals it in seconds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مختبرك على ورقة",
          en: "Exercise: design your lab on paper",
        },
        prompt: {
          ar: "ارسم مختبرك: أجهزة بأدوارها وعناوين ثابتة وأنماط شبكة ولقطات أساسية، مع تعليل كل اختيار بسطر.",
          en: "Draw your lab: machines with roles, static addresses, network modes, and base snapshots, justifying each choice in one line.",
        },
        requirements: {
          ar: [
            "أربعة أدوار على الأقل أو تعليل دمجها.",
            "لا جسر ولا خروج إنترنت للأهداف.",
          ],
          en: [
            "At least four roles or a justification for merging.",
            "No bridged mode and no internet egress for targets.",
          ],
        },
        hint: {
          ar: "ابدأ من سؤالَي كل جهاز: يرى المختبر؟ يرى الإنترنت؟",
          en: "Start from the two questions per machine: sees the lab? sees the internet?",
        },
        solution: {
          language: "bash",
          code: "cat > lab-design.txt <<'EOF'\nlab-attacker 192.168.56.5  host-only (+NAT only to update)\nlab-web-01   192.168.56.10 host-only, weak web target\nlab-db-01    192.168.56.11 host-only, weak db target\nlab-monitor  192.168.56.20 host-only, logs + traffic\nevidence/ on host, outside all targets\nEOF\ncat lab-design.txt",
          explanation: {
            ar: "تصميم مكتوب قبل البناء يمنع قرارات شبكية مرتجلة خطيرة.",
            en: "A written design before building prevents improvised dangerous network decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نفّذ اختبار العزل وسجّله",
          en: "Exercise: run and record the isolation test",
        },
        prompt: {
          ar: "من داخل هدفك نفّذ الاختبارات السلبية الثلاثة والإيجابي، وسجل النتائج بالتاريخ في سجل المختبر، واكتب حكمك على العزل.",
          en: "From inside your target run the three negative tests and the positive one, record dated results in the lab log, and write your isolation verdict.",
        },
        requirements: {
          ar: ["نتائج فعلية لا متوقعة.", "حكم صريح: عزل سليم أو إصلاح مطلوب."],
          en: [
            "Actual results, not expected ones.",
            "An explicit verdict: isolation sound or fix required.",
          ],
        },
        hint: {
          ar: "إن نجح اختبار سلبي، توقف وأصلح قبل أي تمرين آخر.",
          en: "If a negative test succeeds, stop and fix before any other exercise.",
        },
        solution: {
          language: "bash",
          code: '# سجّل حكمًا بطابع زمني\necho "$(date +%F) isolation test: internet=blocked home=blocked dns=blocked peer=ok verdict=SOUND" >> lab-log.txt\ntail -1 lab-log.txt',
          explanation: {
            ar: "سجل مؤرخ يجعل العزل حالة موثقة لا انطباعًا.",
            en: "A dated record makes isolation a documented state, not an impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شبكة مضيف فقط بلا بوابة هي قلب المختبر الآمن.",
      "الأدوار منفصلة: اختبار وهدف ومراقبة وأدلة خارج الأهداف.",
      "لقطة أساسية نظيفة مسماة ومجربة الاستعادة قبل كل تجربة مدمرة.",
      "العزل يُتحقق منه باختبارات سلبية وإيجابية موثقة ومكررة بعد كل تغيير.",
      "الحاويات للتطبيقات الخفيفة والأجهزة الافتراضية للأنظمة الكاملة.",
    ],
    takeawaysEn: [
      "A host-only network with no gateway is the heart of a safe lab.",
      "Roles are separate: testing, target, monitoring, and evidence outside targets.",
      "A named clean base snapshot with tested recovery before every destructive experiment.",
      "Isolation is verified with documented negative and positive tests, repeated after every change.",
      "Containers for light apps, virtual machines for full systems.",
    ],
    glossary: [
      {
        term: "شبكة مضيف فقط (Host-Only Network)",
        definition: {
          ar: "شبكة افتراضية بلا بوابة للخارج تصل المختبر بالمضيف فقط.",
          en: "A virtual network with no outside gateway, connecting lab and host only.",
        },
      },
      {
        term: "اللقطة (Snapshot)",
        definition: {
          ar: "صورة حالة جهاز افتراضي للعودة إليها لاحقًا.",
          en: "A picture of VM state to return to later.",
        },
      },
      {
        term: "نمط الجسر (Bridged Mode)",
        definition: {
          ar: "وضع الجهاز الافتراضي على شبكة المنزل مباشرة.",
          en: "Placing the VM directly on the home network.",
        },
      },
      {
        term: "اختبار سلبي (Negative Test)",
        definition: {
          ar: "اختبار يجب أن يفشل لإثبات العزل.",
          en: "A test that must fail to prove isolation.",
        },
      },
      {
        term: "الحاوية (Container)",
        definition: {
          ar: "بيئة معزولة خفيفة تشارك نواة المضيف.",
          en: "A light isolated environment sharing the host kernel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص سلامة جرد مختبر\nlab = {"lab-attacker": "192.168.56.5", "lab-web-01": "192.168.56.10",\n       "lab-db-01": "192.168.56.11", "lab-monitor": "192.168.56.20"}\nfor name, ip in lab.items():\n    inside = ip.startswith("192.168.56.")\n    print(name, ip, "isolated-range" if inside else "WARNING: outside lab range")',
    quiz: [
      {
        questionAr: "هدف ويب ضعيف عمدًا لتمرين اليوم. أي إعداد شبكة صحيح؟",
        questionEn:
          "A deliberately weak web target for today's exercise. Correct network setup?",
        optionsAr: [
          "نمط جسر ليراه هاتفك أيضًا",
          "شبكة مضيف فقط بلا بوابة إنترنت",
          "NAT دائم ليحدّث نفسه",
          "شبكة المنزل مع كلمة مرور قوية",
        ],
        optionsEn: [
          "Bridged mode so your phone sees it too",
          "Host-only network with no internet gateway",
          "Permanent NAT so it updates itself",
          "Home network with a strong password",
        ],
        answer: 1,
        explanationAr:
          "الهدف الضعيف يرى المختبر فقط ولا يرى الإنترنت أو المنزل أبدًا.",
        explanationEn:
          "The weak target sees only the lab, never the internet or home.",
      },
      {
        questionAr:
          "من داخل الهدف نجح ping إلى عنوان إنترنت عام. الحكم والإجراء؟",
        questionEn:
          "From inside the target, ping to a public internet address succeeds. Verdict and action?",
        optionsAr: [
          "طبيعي، الأهداف تحتاج إنترنت",
          "أكمل التمرين وأصلح لاحقًا",
          "العزل مكسور: أوقف الجلسة وأصلح الشبكة قبل أي تمرين",
          "أعد تشغيل الهدف فقط",
        ],
        optionsEn: [
          "Normal, targets need internet",
          "Finish the exercise and fix later",
          "Isolation is broken: stop the session and fix the network before any exercise",
          "Just reboot the target",
        ],
        answer: 2,
        explanationAr:
          "نجاح اختبار سلبي يعني بوابة مفتوحة؛ الإصلاح يسبق الاستئناف.",
        explanationEn:
          "A successful negative test means an open gateway; fixing precedes resuming.",
      },
      {
        questionAr: "أين تُحفظ أدلة وسجلات جلساتك؟",
        questionEn: "Where do you keep session evidence and logs?",
        optionsAr: [
          "داخل الهدف الضعيف نفسه",
          "على سطح مكتب الهدف",
          "لا حاجة لحفظها",
          "على المضيف خارج الأهداف حتى تنجو من إعادة بنائها",
        ],
        optionsEn: [
          "Inside the weak target itself",
          "On the target's desktop",
          "No need to keep them",
          "On the host outside targets so they survive rebuilding them",
        ],
        answer: 3,
        explanationAr:
          "الدليل داخل هدف يُعاد بناؤه دليل ضائع؛ الفصل يحمي السجل.",
        explanationEn:
          "Evidence inside a rebuilt target is lost evidence; separation protects the record.",
      },
      {
        questionAr: "متى تفضل جهازًا افتراضيًا كاملًا على حاوية لهدفك؟",
        questionEn:
          "When do you prefer a full VM over a container for a target?",
        optionsAr: [
          "عند اختبار نظام كامل أو خدمات شبكية تحتاج عزل نواة مستقلة",
          "دائمًا، الحاويات ممنوعة",
          "عندما تريد سرعة إعادة بناء فقط",
          "لا فرق أمنيًا بينهما",
        ],
        optionsEn: [
          "When testing a full system or network services needing independent kernel isolation",
          "Always; containers are forbidden",
          "When you only want fast rebuilds",
          "There is no security difference",
        ],
        answer: 0,
        explanationAr:
          "الحاويات تشارك نواة المضيف؛ الأنظمة الكاملة تستحق عزل الجهاز الافتراضي.",
        explanationEn:
          "Containers share the host kernel; full systems deserve VM isolation.",
      },
    ],
  },
  {
    slug: "vulnerable-targets-local",
    titleAr:
      "أهداف تدريبية ضعيفة محليًا (Local Vulnerable Targets): تطبيقات صُممت لتُختبر",
    titleEn: "Local vulnerable targets: applications designed to be tested",
    summaryAr:
      "نجهز أهدافًا مشروعة للتدريب: تطبيقات ضعيفة عمدًا (Intentionally Vulnerable Apps) مثل OWASP Juice Shop وWebGoat وDVWA تعمل محليًا على شبكتك المعزولة مربوطة بعنوان محلي فقط، مع بيانات وهمية وحسابات اختبار، ونقارن بينها وبين منصات تحديات مصرحة، ونتعلم إعادة بنائها نظيفة بعد كل جلسة.",
    summaryEn:
      "We prepare legitimate training targets: intentionally vulnerable applications such as OWASP Juice Shop, WebGoat, and DVWA running locally on your isolated network bound to a local address only, with synthetic data and test accounts. We compare them with authorized challenge platforms and learn to rebuild them clean after every session.",
    duration: "60 دقيقة",
    source: "https://owasp.org/www-project-juice-shop/",
    prerequisitesAr: [
      "مختبر معزول متحقق من عزله من الدرس السابق.",
      "أساسيات Docker أو القدرة على تثبيت تطبيق محليًا.",
      "هذه التطبيقات ضعيفة عمدًا: لا تُنشر على إنترنت ولا شبكة منزل أبدًا.",
    ],
    prerequisitesEn: [
      "An isolated lab with verified isolation from the previous lesson.",
      "Docker basics or the ability to install an app locally.",
      "These apps are deliberately weak: never expose them to the internet or home network.",
    ],
    objectivesAr: [
      "اختيار هدف تدريبي مناسب لهدف التعلم ومستواك.",
      "تشغيل هدف ضعيف مربوطًا محليًا فقط على الشبكة المعزولة.",
      "تهيئة حسابات وبيانات اختبار وهمية وإعادة البناء النظيف.",
      "التمييز بين هدف محلي ومنصة تحديات مصرحة وحدود كل منهما.",
      "توثيق إصدار الهدف وإعداداته لقابلية إعادة الإنتاج.",
    ],
    objectivesEn: [
      "Choose a training target fitting your learning goal and level.",
      "Run a weak target bound locally only on the isolated network.",
      "Set up synthetic test accounts and data and rebuild cleanly.",
      "Distinguish a local target from an authorized challenge platform and each one's limits.",
      "Document target version and settings for reproducibility.",
    ],
    explanationAr: [
      "التطبيقات الضعيفة عمدًا (Intentionally Vulnerable Applications) هدية المختبر الأخلاقي: برامج كتبها باحثون لتُخترق بأمان، بثغرات مزروعة وموثقة وتحديات متدرجة وبيانات وهمية. OWASP Juice Shop متجر إلكتروني حديث بثغرات ويب شاملة، وWebGoat دروس موجهة خطوة بخطوة، وDVWA تطبيق PHP كلاسيكي بمستويات صعوبة. لأنها صُممت للاختبار وتعمل على جهازك، فهي داخل النطاق بلا جدال — بشرط أن تبقى محلية معزولة كما صممها أصحابها.",
      "التشغيل الآمن له ثلاث قواعد: اربط الخدمة بعنوان المختبر أو المحلي فقط (127.0.0.1 أو عنوان الشبكة المعزولة) لا بكل الواجهات، وشغّلها على شبكة المختبر المعزولة لا على شبكة المنزل، ولا تفتح لها منفذًا في موجه المنزل أبدًا. صورة Docker رسمية من مصدر المشروع نفسه مع التحقق من وسم الإصدار (Version Tag) أفضل من نسخ مجهولة المصدر؛ سجل الإصدار في مخزون مختبرك لأن الثغرات والتحديات تتغير بين الإصدارات.",
      "منصات التحديات المصرحة (Authorized Challenge Platforms) مثل مختبرات التدريب السحابية بديل مشروع آخر: إذنها مكتوب في شروطها ونطاقها محدد بأهدافها، لكنها تفرض قواعدها — لا مشاركة حلول إن منعت، لا هجوم على بنيتها أو مستخدميها، لا أدوات محظورة في شروطها. ميزتها بيئات جاهزة متنوعة، وعيبها أنك لا ترى الإعداد ولا تملك إعادة البناء. المختبر المحلي والمنصات المصرحة يكملان بعضهما، وكلاهما بعيد كل البعد عن أي هدف حقيقي غير مصرح.",
      "دورة حياة الهدف: بناء نظيف، حسابات اختبار وهمية، جلسة موثقة، ثم إعادة بناء أو عودة للقطة قبل الجلسة التالية. لا تترك هدفًا ضعيفًا يعمل بين الجلسات «لأنه محلي»؛ أوقفه عند انتهاء العمل كما تغلق باب مختبر حقيقي. ومع كل هدف احتفظ بملف إعداد (Compose أو أوامر تثبيت) في مستودع مختبرك حتى تعيد بناء البيئة نفسها بعد سنة بنفس الإصدار.",
    ],
    explanationEn: [
      "Intentionally vulnerable applications are the ethical lab's gift: software written by researchers to be broken safely, with planted documented flaws, graded challenges, and synthetic data. OWASP Juice Shop is a modern store with comprehensive web flaws, WebGoat offers guided step-by-step lessons, and DVWA is a classic PHP app with difficulty levels. Because they are designed for testing and run on your machine, they are unambiguously in scope—provided they stay local and isolated as their authors intended.",
      "Safe running has three rules: bind the service to the lab or local address only (127.0.0.1 or the isolated network address), not all interfaces; run it on the isolated lab network, not the home network; and never open a port for it on the home router. An official Docker image from the project itself, with the version tag recorded, beats copies of unknown origin; log the version in your lab inventory because flaws and challenges change between releases.",
      "Authorized challenge platforms, such as cloud training labs, are another legitimate option: their permission is written in their terms and scope is bounded to their targets, but they impose their rules—no sharing solutions if banned, no attacking their infrastructure or users, no tools their terms prohibit. Their advantage is varied ready-made environments; their drawback is you neither see the setup nor own the rebuild. Local lab and authorized platforms complement each other, and both are worlds away from any real unauthorized target.",
      "Target lifecycle: clean build, synthetic test accounts, documented session, then rebuild or snapshot revert before the next session. Never leave a weak target running between sessions 'because it is local'; stop it when work ends, as you would lock a real lab door. With each target keep its setup file (Compose or install commands) in your lab repository so you can rebuild the same environment a year later at the same version.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار الهدف المناسب لهدفك التعليمي",
          en: "Choosing the target for your learning goal",
        },
        paragraphs: {
          ar: [
            "اسأل ماذا تريد أن تتعلم هذا الأسبوع: ثغرات ويب حديثة بمتجر واقعي؟ Juice Shop. دروس موجهة بمفاهيم مرتبة؟ WebGoat. أساسيات حقن وXSS بمستويات صعوبة واضحة؟ DVWA. شبكات وخدمات؟ أجهزة افتراضية ضعيفة مخصصة من مكتبات تدريبية معروفة تعمل محليًا. هدف واحد تتقنه خير من خمسة تلمسها سطحيًا.",
            "تحقق من مصدر الهدف قبل تنزيله: صفحة المشروع الرسمية، إصدار حديث، بصمة أو توقيع إن توفر، ومراجعة ملف الإعداد قبل التشغيل — خاصة ربط المنافذ والامتيازات. تنزيل «أداة اختراق» من مصدر مجهول أسرع طريق لاختراق جهازك أنت.",
          ],
          en: [
            "Ask what you want to learn this week: modern web flaws in a realistic store? Juice Shop. Guided lessons with ordered concepts? WebGoat. Injection and XSS basics with clear difficulty levels? DVWA. Networks and services? Dedicated weak VMs from known training libraries running locally. One target mastered beats five touched superficially.",
            "Verify the target's source before downloading: the official project page, a recent release, a checksum or signature if available, and review the setup file before running—especially port bindings and privileges. Downloading a 'hacking tool' from an unknown source is the fastest way to get your own machine compromised.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجّل مصدر هدف قبل تشغيل أول\ncat >> lab-inventory.txt <<'EOF'\ntarget: OWASP Juice Shop (official image, version recorded at pull)\nbind:   127.0.0.1 only, lab network, stopped between sessions\ndata:   synthetic accounts only, rebuild clean each session\nEOF\ntail -3 lab-inventory.txt",
          explanation: {
            ar: "توثيق المصدر والإصدار والربط قبل التشغيل عادة مهنية.",
            en: "Documenting source, version, and binding before running is a professional habit.",
          },
          expectedOutput: "target: OWASP Juice Shop",
        },
        table: {
          title: {
            ar: "قرار: أي هدف لأي هدف تعليمي؟",
            en: "Decision: which target for which learning goal?",
          },
          headers: {
            ar: ["هدف التعلم", "الهدف التدريبي", "لماذا"],
            en: ["Learning goal", "Training target", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ثغرات ويب حديثة بسياق متجر",
                "Juice Shop",
                "تحديات شاملة وبيانات وهمية",
              ],
              cellsEn: [
                "Modern web flaws in a store context",
                "Juice Shop",
                "Comprehensive challenges, synthetic data",
              ],
            },
            {
              cellsAr: [
                "مفاهيم مرتبة بتوجيه خطوة بخطوة",
                "WebGoat",
                "دروس تعليمية مدمجة",
              ],
              cellsEn: [
                "Ordered concepts with step-by-step guidance",
                "WebGoat",
                "Built-in teaching lessons",
              ],
            },
            {
              cellsAr: [
                "أساسيات بمستويات صعوبة",
                "DVWA",
                "من السهل إلى المستحيل تقريبًا",
              ],
              cellsEn: [
                "Basics with difficulty levels",
                "DVWA",
                "From easy to near-impossible",
              ],
            },
            {
              cellsAr: [
                "خدمات شبكية ونظام كامل",
                "جهاز افتراضي ضعيف محلي",
                "سطح أوسع من تطبيق ويب",
              ],
              cellsEn: [
                "Network services and a full system",
                "Local weak VM",
                "Broader surface than a web app",
              ],
            },
            {
              cellsAr: [
                "تنوع جاهز بلا إعداد",
                "منصة تحديات مصرحة",
                "إذن مكتوب ونطاق محدد بشروطها",
              ],
              cellsEn: [
                "Ready variety without setup",
                "Authorized challenge platform",
                "Written permission, scope set by its terms",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الضعيف عمدًا لا يعني آمنًا للنشر",
            en: "Warning: deliberately weak does not mean safe to publish",
          },
          body: {
            ar: "نشر هدف ضعيف على الإنترنت أو شبكة المنزل يحوّله إلى بوابة لجهازك؛ محلي معزول فقط.",
            en: "Publishing a weak target to the internet or home network turns it into a gateway to your machine; local and isolated only.",
          },
        },
      },
      {
        title: {
          ar: "التشغيل المحلي الآمن بحاويات معزولة",
          en: "Safe local running with isolated containers",
        },
        paragraphs: {
          ar: [
            "ملف Compose الجيد للمختبر يعلن قيوده بنفسه: ربط المنفذ بالعنوان المحلي صراحة، شبكة داخلية بلا خروج، بلا امتيازات موسعة، حدود موارد، وإعادة تشغيل يدوية لا تلقائية. قراءة الملف قبل التشغيل جزء من التمرين؛ إن رأيت ربطًا بكل الواجهات أو وضع امتياز، عدّله أو ارفضه.",
            "بعد التشغيل تحقق من خارج الحاوية: المنفذ يستمع على العنوان المحلي فقط، والهدف لا يصل للإنترنت، وجهاز آخر على شبكة المنزل لا يراه. ثلاثة فحوص سريعة تؤكد أن نيتك في ملف الإعداد أصبحت واقعًا على الشبكة.",
          ],
          en: [
            "A good lab Compose file declares its own limits: port bound explicitly to the local address, an internal network with no egress, no expanded privileges, resource limits, and manual rather than automatic restart. Reading the file before running is part of the exercise; if you see binding to all interfaces or privileged mode, fix it or refuse it.",
            "After starting, verify from outside the container: the port listens on the local address only, the target cannot reach the internet, and another home-network device cannot see it. Three quick checks confirm your intent in the setup file became network reality.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# مثال هيكل compose آمن مختبر (راجع قبل أي استخدام)\ncat > compose.lab.yml <<\'EOF\'\nservices:\n  target:\n    image: example/vulnerable-app:PINNED-VERSION\n    ports:\n      - "127.0.0.1:3000:3000"   # محلي فقط، أبدًا كل واجهات\n    networks: [labnet]\n    restart: "no"               # بدء يدوي، موقف بين جلسات\nnetworks:\n  labnet:\n    internal: true              # لا خروج إنترنت\nEOF\ncat compose.lab.yml',
          explanation: {
            ar: "هيكل إعداد يعلن قيوده: ربط محلي وشبكة داخلية وتشغيل يدوي.",
            en: "A setup skeleton declaring its limits: local binding, internal network, manual start.",
          },
          expectedOutput: "127.0.0.1:3000:3000",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا امتيازات موسعة في مختبر تعلم",
            en: "Warning: no privileged mode in a learning lab",
          },
          body: {
            ar: "الحاوية المميزة تلغي معظم عزل الحاويات؛ إن طلبها هدف تدريبي فابحث عن بديل أو جهاز افتراضي.",
            en: "A privileged container cancels most container isolation; if a target demands it, find an alternative or use a VM.",
          },
        },
      },
      {
        title: {
          ar: "إعادة البناء النظيف وإغلاق الجلسة",
          en: "Clean rebuild and closing the session",
        },
        paragraphs: {
          ar: [
            "نهاية الجلسة روتين ثابت: حفظ الأدلة والملاحظات خارج الهدف، إيقاف الهدف، إعادة بنائه أو العودة للقطة النظيفة، والتحقق أن لا خدمة ضعيفة ما زالت تستمع. الجلسة التالية تبدأ من حالة معروفة قابلة للمقارنة، فتتعلم أثر كل خطوة بدل تراكم فوضى جلسات سابقة.",
            "وثّق ما تعلمته بلغة دفاعية: الثغرة، شرط حدوثها، أثرها، والإصلاح الذي يمنعها، وكيف تتحقق من الإصلاح. هدف تدريبي بلا ملاحظات دفاعية تسلية؛ بملاحظات يصبح مادة تقرير ومهارة قابلة للنقل لأنظمة حقيقية تصممها أو تحميها.",
          ],
          en: [
            "Session end is a fixed routine: save evidence and notes outside the target, stop the target, rebuild it or revert to the clean snapshot, and verify no weak service still listens. The next session starts from a known comparable state, so you learn each step's effect instead of accumulated chaos from past sessions.",
            "Document what you learned in defensive language: the flaw, its preconditions, its impact, the fix that prevents it, and how you verify the fix. A training target without defensive notes is entertainment; with notes it becomes report material and a skill transferable to real systems you design or protect.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# أغلق جلسة: أوقف أهدافًا، تحقق لا ضعيف ما زال يستمع\n# docker compose -f compose.lab.yml down\nss -tln | grep -E ':(3000|8080|80) ' || echo \"no lab target listening: session closed cleanly\"",
          explanation: {
            ar: "التحقق من إغلاق الخدمات الضعيفة نهاية كل جلسة.",
            en: "Verifying weak services are closed at every session end.",
          },
          expectedOutput: "session closed cleanly",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ملاحظة دفاعية لكل تحدٍّ تنجزه",
            en: "Tip: a defensive note for every challenge you solve",
          },
          body: {
            ar: "اكتب الإصلاح والتحقق منه فور النجاح؛ الذاكرة بعد أسبوع لا تستعيد التفاصيل.",
            en: "Write the fix and its verification immediately after success; memory a week later will not recover details.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: نشر هدف ضعيف على شبكة المنزل",
          en: "Mistake: publishing a weak target on the home network",
        },
        body: {
          ar: "يصبح بابًا مفتوحًا لأي جهاز مخترق في المنزل أو قربه.",
          en: "It becomes an open door for any compromised device in or near the home.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنزيل أهداف وأدوات من مصادر مجهولة",
          en: "Mistake: downloading targets and tools from unknown sources",
        },
        body: {
          ar: "المصدر المجهول قد يزرع في جهازك ما جئت تتعلم الدفاع ضده.",
          en: "An unknown source may plant on your machine exactly what you came to learn defense against.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترك الهدف يعمل بين الجلسات",
          en: "Mistake: leaving the target running between sessions",
        },
        body: {
          ar: "خدمة ضعيفة منسية تستمع بصمت؛ أوقفها وتحقق من الإغلاق.",
          en: "A forgotten weak service listens silently; stop it and verify closure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جهّز هدفًا تدريبيًا محليًا بأمان",
          en: "Exercise: set up a local training target safely",
        },
        prompt: {
          ar: "اختر هدفًا ضعيفًا رسمي المصدر، شغّله مربوطًا محليًا على شبكتك المعزولة، وتحقق بثلاثة فحوص: ربط محلي، لا خروج إنترنت، لا رؤية من شبكة المنزل. وثّق الإصدار والمصدر.",
          en: "Choose an official-source weak target, run it bound locally on your isolated network, and verify with three checks: local binding, no internet egress, invisible from the home network. Document version and source.",
        },
        requirements: {
          ar: ["مصدر رسمي وإصدار مسجل.", "نتائج الفحوص الثلاثة موثقة."],
          en: [
            "Official source and recorded version.",
            "The three check results documented.",
          ],
        },
        hint: {
          ar: "اقرأ ملف الإعداد قبل التشغيل لا بعده.",
          en: "Read the setup file before running, not after.",
        },
        solution: {
          language: "bash",
          code: '# ثلاثي تحقق بعد بدء هدفك محلي\nss -tln | grep 3000            # توقع 127.0.0.1:3000 فقط\nping -c1 -W2 8.8.8.8 || echo "target egress: blocked OK"\necho "from a home device: target must be unreachable (test manually)"',
          explanation: {
            ar: "ثلاثة فحوص تحول نية العزل إلى دليل.",
            en: "Three checks turn isolation intent into evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن هدفًا محليًا بمنصة مصرحة",
          en: "Exercise: compare a local target with an authorized platform",
        },
        prompt: {
          ar: "اكتب مقارنة من خمسة بنود بين مختبرك المحلي ومنصة تحديات مصرحة: الإذن، النطاق، التحكم بالإعداد، إعادة البناء، وقواعد مشاركة الحلول.",
          en: "Write a five-point comparison between your local lab and an authorized challenge platform: permission, scope, setup control, rebuild, and solution-sharing rules.",
        },
        requirements: {
          ar: ["خمسة بنود مقارنة صريحة.", "استنتاج متى تستخدم كلًا منهما."],
          en: [
            "Five explicit comparison points.",
            "A conclusion on when to use each.",
          ],
        },
        hint: {
          ar: "اقرأ شروط المنصة فعلًا لا تخمنها.",
          en: "Actually read the platform terms; do not guess them.",
        },
        solution: {
          language: "python",
          code: 'rows = [\n ("permission", "you own it", "platform terms"),\n ("scope", "your isolated network", "platform targets only"),\n ("setup control", "full, visible", "hidden, ready-made"),\n ("rebuild", "any time, clean", "platform resets"),\n ("sharing", "your notes freely", "often restricted"),\n]\nfor k, local, plat in rows:\n    print(f"{k:16s} local: {local:24s} platform: {plat}")',
          explanation: {
            ar: "المقارنة الواعية تجعل كل بيئة في مكانها الصحيح.",
            en: "Conscious comparison puts each environment in its right place.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأهداف الضعيفة عمدًا مشروعة لأنها صُممت للاختبار وتعمل على جهازك.",
      "ربط محلي وشبكة معزولة وإيقاف بين الجلسات قواعد لا تُكسر.",
      "المصدر الرسمي والإصدار المسجل قبل أول تشغيل.",
      "منصات التحديات المصرحة إذنها بشروطها ونطاقها أهدافها فقط.",
      "كل تحدٍّ ينتهي بملاحظة دفاعية: إصلاح وتحقق.",
    ],
    takeawaysEn: [
      "Deliberately weak targets are legitimate because they are designed for testing and run on your machine.",
      "Local binding, isolated network, and stopping between sessions are unbreakable rules.",
      "Official source and recorded version before first run.",
      "Authorized challenge platforms grant permission by their terms, scoped to their targets only.",
      "Every challenge ends with a defensive note: fix and verification.",
    ],
    glossary: [
      {
        term: "تطبيق ضعيف عمدًا (Intentionally Vulnerable App)",
        definition: {
          ar: "برنامج بثغرات مزروعة للتدريب الآمن.",
          en: "Software with planted flaws for safe training.",
        },
      },
      {
        term: "الربط المحلي (Local Binding)",
        definition: {
          ar: "استماع الخدمة على العنوان المحلي فقط.",
          en: "A service listening on the local address only.",
        },
      },
      {
        term: "منصة تحديات مصرحة (Authorized Challenge Platform)",
        definition: {
          ar: "بيئة تدريب بإذن مكتوب ونطاق محدد بشروطها.",
          en: "A training environment with written permission and term-defined scope.",
        },
      },
      {
        term: "إعادة البناء النظيف (Clean Rebuild)",
        definition: {
          ar: "إعادة الهدف لحالة ابتدائية معروفة بعد الجلسة.",
          en: "Returning the target to a known initial state after a session.",
        },
      },
      {
        term: "وسم الإصدار (Version Tag)",
        definition: {
          ar: "معرّف إصدار دقيق يوثق ما شغّلته فعلًا.",
          en: "An exact release identifier documenting what you actually ran.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة سلامة هدف قبل جلسة\ntarget = {"name": "juice-shop", "bind": "127.0.0.1", "network": "host-only",\n          "source": "official", "data": "synthetic"}\nchecks = [target["bind"] == "127.0.0.1", target["network"] == "host-only",\n          target["source"] == "official", target["data"] == "synthetic"]\nprint(target["name"], "READY" if all(checks) else "STOP: fix setup first")',
    quiz: [
      {
        questionAr:
          "شغّلت هدفًا ضعيفًا مربوطًا بكل الواجهات على شبكة المنزل «ليصل إليه هاتفك». الحكم؟",
        questionEn:
          "You ran a weak target bound to all interfaces on the home network 'so your phone can reach it'. Verdict?",
        optionsAr: [
          "مقبول إن كانت كلمة مرور Wi-Fi قوية",
          "مقبول مؤقتًا أثناء الجلسة",
          "خطأ خطير: ربط محلي على شبكة معزولة فقط",
          "مقبول إن أوقفته ليلًا",
        ],
        optionsEn: [
          "Acceptable if the Wi-Fi password is strong",
          "Acceptable temporarily during the session",
          "A serious mistake: local binding on an isolated network only",
          "Acceptable if stopped at night",
        ],
        answer: 2,
        explanationAr:
          "الهدف الضعيف على شبكة المنزل باب مفتوح مهما كانت النية أو المدة.",
        explanationEn:
          "A weak target on the home network is an open door regardless of intent or duration.",
      },
      {
        questionAr: "منصة تحديات مصرحة تمنع مشاركة الحلول في شروطها. موقفك؟",
        questionEn:
          "An authorized challenge platform bans sharing solutions in its terms. Your stance?",
        optionsAr: [
          "المشاركة بعد إكمال التحدي مسموحة دائمًا",
          "الشروط إرشادية لا ملزمة",
          "المشاركة باسم مستعار تحل المشكلة",
          "الالتزام بشروطها؛ الإذن مشروط بها",
        ],
        optionsEn: [
          "Sharing after completion is always allowed",
          "Terms are guidance, not binding",
          "Sharing under an alias solves it",
          "Comply with its terms; permission is conditioned on them",
        ],
        answer: 3,
        explanationAr:
          "إذن المنصة عقد بشروطه؛ كسر الشرط يخرجك من النطاق المصرح.",
        explanationEn:
          "Platform permission is a contract with conditions; breaking them leaves the authorized scope.",
      },
      {
        questionAr: "لماذا تسجل إصدار الهدف التدريبي ومصدره؟",
        questionEn: "Why record the training target's version and source?",
        optionsAr: [
          "لإعادة إنتاج البيئة نفسها والتحقق أن ما شغّلته هو الأصلي",
          "لأغراض شكلية فقط",
          "لأن الإصدارات الأقدم أضعف دائمًا",
          "لا حاجة إن عمل الهدف",
        ],
        optionsEn: [
          "To reproduce the same environment and verify what you ran is genuine",
          "For formality only",
          "Because older versions are always weaker",
          "No need if the target works",
        ],
        answer: 0,
        explanationAr:
          "الثغرات تتغير بين الإصدارات، والمصدر المجهول خطر على جهازك أنت.",
        explanationEn:
          "Flaws change between versions, and unknown sources endanger your own machine.",
      },
      {
        questionAr:
          "انتهت جلستك والهدف الضعيف ما زال يعمل محليًا. التصرف الصحيح؟",
        questionEn:
          "Your session ended and the weak target still runs locally. Correct action?",
        optionsAr: [
          "تركه فهو محلي آمن",
          "إيقافه والتحقق أن لا خدمة ضعيفة تستمع، ثم إعادة بناء نظيف للجلسة التالية",
          "تركه ليوفر وقت البدء غدًا",
          "إخفاء نافذته فقط",
        ],
        optionsEn: [
          "Leave it; local means safe",
          "Stop it, verify no weak service listens, and rebuild clean for the next session",
          "Leave it to save startup time tomorrow",
          "Just hide its window",
        ],
        answer: 1,
        explanationAr:
          "الخدمة الضعيفة المنسية خطر صامت؛ الإغلاق الموثق جزء من الجلسة.",
        explanationEn:
          "A forgotten weak service is a silent risk; verified closure is part of the session.",
      },
    ],
  },
];
