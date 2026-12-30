import type { CourseLesson } from "@/data/course-types";

export const grcUnit1LessonsPart2: CourseLesson[] = [
  {
    slug: "risk-management-lifecycle",
    titleAr: "إدارة المخاطر: دورة الحياة كاملة (Risk Management Lifecycle)",
    titleEn: "Risk Management: The Full Lifecycle",
    summaryAr:
      "إدارة المخاطر (Risk Management) دورة لا حدث: تحديد السياق، التعرف على المخاطر، تحليلها وتقييمها، معالجتها، ثم المراقبة والتواصل المستمر. في هذا الدرس تطبق الدورة على متجر نور من ورشة تعرف على مخاطر إلى خطة معالجة بمالكين ومواعيد، مستلهمًا روح ISO 31000 دون حفظ أرقام بنود.",
    summaryEn:
      "Risk management is a cycle, not an event: establish context, identify risks, analyze and evaluate them, treat them, then monitor and communicate continuously. In this lesson you apply the cycle to Noor Store, from a risk-identification workshop to a treatment plan with owners and dates, in the spirit of ISO 31000 without memorizing clause numbers.",
    duration: "80 دقيقة",
    source: "https://www.iso.org/iso-31000-risk-management.html",
    prerequisitesAr: ["الدرسان السابقان: أدوار GRC وهرم الوثائق."],
    prerequisitesEn: [
      "Previous two lessons: GRC roles and the document hierarchy.",
    ],
    objectivesAr: [
      "شرح مراحل دورة إدارة المخاطر وترتيبها ولماذا لا تنتهي.",
      "التعرف على مخاطر بطرق متعددة: ورشة، حوادث سابقة، تهديدات، تغييرات قادمة.",
      "كتابة خطر بصيغة سبب وحدث وأثر قابلة للتقييم والمعالجة.",
      "اختيار معالجة من أربع: تخفيف، نقل، تجنب، قبول موثق.",
      "بناء خطة معالجة بمالك وموعد ومؤشر إغلاق لكل خطر عالٍ.",
    ],
    objectivesEn: [
      "Explain the risk-management cycle stages, their order, and why it never ends.",
      "Identify risks by several methods: workshop, past incidents, threats, upcoming changes.",
      "Write a risk in cause-event-impact form that can be assessed and treated.",
      "Choose among four treatments: mitigate, transfer, avoid, documented acceptance.",
      "Build a treatment plan with owner, date, and closure indicator for each high risk.",
    ],
    explanationAr: [
      "إدارة المخاطر (Risk Management) ليست اجتماعًا سنويًا ينتج جدولًا يُنسى؛ هي دورة حياة مستمرة تشبه روح معيار ISO 31000 لإدارة المخاطر عمومًا. تبدأ بتحديد السياق (Context): ما أهداف متجر نور؟ بيع مستمر وثقة عملاء. ما شهية المخاطر؟ لا توقف بيع أكثر من يوم، ولا تسرب بيانات عملاء مقبول. ما النطاق؟ الموقع والمخزن والموردون والموظفون. دون سياق يصبح كل خطر «مهمًا» فلا شيء مهمًا فعلًا، وتضيع الموارد على مخاطر لا تمس الهدف.",
      "ثم التعرف على المخاطر (Risk Identification): ماذا قد يحدث؟ طرق عملية: ورشة قصيرة بأسئلة «ما الذي يوقف البيع؟ ما الذي يسرّب البيانات؟ ما الذي يكلفنا غرامة؟»، مراجعة حوادث سابقة ولو صغيرة، قائمة تهديدات معروفة كالتصيد وبرامج الفدية (Ransomware: برمجية تشفّر البيانات وتطلب فدية)، والتغييرات القادمة كمورد جديد أو منتج جديد. كل خطر يُكتب سببًا وحدثًا وأثرًا: «بسبب نسخ احتياطي غير مختبر، قد نفشل في الاستعادة بعد هجوم فدية، فيتوقف البيع أيامًا». صيغة «خطر الاختراق» وحدها غامضة لا تُقيّم ولا تُعالج.",
      "بعد التعرف يأتي التحليل والتقييم (Analysis and Evaluation) بدرجات احتمالية وأثر سنفصّلها الدرس القادم، ثم المعالجة (Treatment) بأربع عائلات: التخفيف (Mitigate) بضوابط تخفض الاحتمالية أو الأثر، والنقل (Transfer) كالتأمين أو عقد مورد يتحمل جزءًا، والتجنب (Avoid) بإيقاف النشاط الخطر أصلًا، والقبول (Accept) الموثق بقرار مالك يتحمل الأثر. وأخيرًا المراقبة والمراجعة والتواصل (Monitor, Review, Communicate): مخاطر جديدة تظهر، وضوابط تضعف، ومواعيد تنتهي؛ لذلك تقرير شهري قصير ومراجعة ربع سنوية للسجل كاملًا.",
    ],
    explanationEn: [
      "Risk management is not a yearly meeting producing a forgotten table; it is a continuous lifecycle in the spirit of ISO 31000, the general risk-management standard. It starts by establishing context: what are Noor Store's goals? Continuous sales and customer trust. What is the risk appetite? No sales stoppage over a day; no customer-data leak is acceptable. What is the scope? Website, warehouse, suppliers, staff. Without context every risk is 'important', so nothing truly is, and resources scatter onto risks that never touch the goal.",
      "Then risk identification: what could happen? Practical methods: a short workshop asking 'what stops sales? what leaks data? what costs us a fine?', reviewing past incidents however small, a known-threat list such as phishing and ransomware (malware that encrypts data and demands payment), and upcoming changes like a new supplier or product. Each risk is written as cause, event, impact: 'Because backups are untested, we may fail to restore after a ransomware attack, stopping sales for days.' A bare phrase like 'hacking risk' is too vague to assess or treat.",
      "After identification comes analysis and evaluation with likelihood and impact scores, detailed next lesson, then treatment in four families: mitigate with controls lowering likelihood or impact; transfer, such as insurance or a supplier contract bearing part; avoid by stopping the risky activity entirely; and documented acceptance by an owner who bears the impact. Finally monitor, review, and communicate: new risks appear, controls weaken, dates expire — hence a short monthly report and a quarterly full-register review.",
    ],
    sections: [
      {
        title: {
          ar: "ورشة تعرف على مخاطر في ساعة واحدة لمتجر نور",
          en: "A one-hour risk-identification workshop for Noor Store",
        },
        paragraphs: {
          ar: [
            "اجمع المالكة ومدير التقنية ومديرة العمليات والمحاسب. ثلاثة أسئلة على لوح: ما الذي يوقف البيع؟ ما الذي يضر العملاء؟ ما الذي يكلفنا مالًا أو غرامة؟ كل إجابة تتحول خطرًا بصيغة سبب وحدث وأثر ومالك. في ساعة ستحصل على عشرة إلى خمسة عشر خطرًا حقيقيًا، وهو أثمن من قائمة مئة خطر منسوخة من الإنترنت لا تشبه متجرك.",
            "أضف مصادر أخرى: حادث العام الماضي حين توقف الموقع نصف يوم، ورسائل تصيد وصلت فعلًا، وتغيير قادم: إطلاق تطبيق جوال. المخاطر المرتبطة بتغيير قادم تُكتب قبل إطلاقه لا بعد أول حادث.",
          ],
          en: [
            "Gather the owner, IT manager, operations manager, and accountant. Three questions on a board: what stops sales? what harms customers? what costs us money or a fine? Each answer becomes a cause-event-impact risk with an owner. In one hour you get ten to fifteen real risks — worth more than a hundred copied internet risks that do not resemble your store.",
            "Add other sources: last year's half-day website outage, phishing messages that actually arrived, and an upcoming change: launching a mobile app. Risks tied to an upcoming change are written before launch, not after the first incident.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# مخرجات ورشة مخاطر متجر نور: مخاطر بصيغة سبب وحدث وأثر\nid,risk,owner\nR-05,Untested backups may fail restore after ransomware stopping sales for days,IT Manager\nR-06,New mobile app may expose customer data through weak API checks,IT Manager\nR-07,Single payment provider outage may halt all card sales,Finance Manager",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يوضح المصدر. (2) أعمدة مختصرة لمرحلة التعرف. (3) خطر نسخ غير مختبر. (4) خطر تغيير قادم قبل إطلاقه. (5) خطر اعتماد على مورد وحيد؛ التقييم والمعالجة في الخطوات التالية لا هنا.",
            en: "Line by line: (1) a comment noting the source. (2) short columns for the identification stage. (3) untested-backup risk. (4) upcoming-change risk before launch. (5) single-provider dependency; assessment and treatment come in later steps, not here.",
          },
          expectedOutput: "3 risks identified with owners; assessment pending",
        },
      },
      {
        title: {
          ar: "المعالجات الأربع: تخفيف ونقل وتجنب وقبول",
          en: "The four treatments: mitigate, transfer, avoid, accept",
        },
        paragraphs: {
          ar: [
            "لكل خطر عالٍ اختر عائلة معالجة واحدة أساسية على الأقل. تخفيف R-01 بتفعيل MFA وتدريب تصيد. نقل جزء من خطر الفدية بتأمين سيبراني يغطي كلفة الاستجابة — مع الانتباه أن التأمين لا يعيد سمعة ولا يمنع توقفًا. تجنب خطر تخزين أرقام بطاقات عندنا أصلًا باستخدام بوابة دفع خارجية فلا نمس أرقام البطاقات. قبول خطر صغير كتأخر شحنة نادر بقرار موثق من مديرة العمليات.",
            "المعالجة خطة لا نية: إجراء محدد، ومالك، وموعد، وكلفة تقريبية، ومؤشر إغلاق يثبت التنفيذ كتقرير تفعيل MFA على كل الحسابات. «سنحسّن الأمن» ليست خطة معالجة.",
          ],
          en: [
            "For each high risk choose at least one main treatment family. Mitigate R-01 by enabling MFA and phishing training. Transfer part of ransomware risk with cyber insurance covering response cost — noting insurance restores neither reputation nor lost sales days. Avoid card-number storage risk entirely by using an external payment gateway so we never touch card numbers. Accept a small risk such as rare shipment delay by documented decision of the operations manager.",
            "Treatment is a plan, not an intention: a specific action, owner, date, rough cost, and a closure indicator proving execution, such as a report showing MFA enabled on all accounts. 'We will improve security' is not a treatment plan.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي معالجة لهذا الخطر؟",
            en: "Decision: which treatment for this risk?",
          },
          headers: {
            ar: ["الخطر", "المعالجة الأنسب", "لماذا"],
            en: ["Risk", "Best-fit treatment", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حسابات إدارة بلا MFA",
                "تخفيف (Mitigate)",
                "ضابط رخيص يخفض الاحتمالية بشدة",
              ],
              cellsEn: [
                "Admin accounts without MFA",
                "Mitigate",
                "A cheap control sharply lowers likelihood",
              ],
            },
            {
              cellsAr: [
                "كلفة استجابة حادث كبير نادر",
                "نقل (Transfer) بتأمين",
                "أثر مالي ضخم نادر يناسبه التأمين جزئيًا",
              ],
              cellsEn: [
                "Cost of a rare major incident response",
                "Transfer via insurance",
                "Rare huge financial impact partly fits insurance",
              ],
            },
            {
              cellsAr: [
                "تخزين أرقام بطاقات العملاء عندنا",
                "تجنب (Avoid)",
                "بوابة دفع خارجية تلغي الخطر من أصله",
              ],
              cellsEn: [
                "Storing customer card numbers ourselves",
                "Avoid",
                "An external payment gateway removes the risk at its root",
              ],
            },
            {
              cellsAr: [
                "تأخر شحنة نادر بيوم واحد",
                "قبول موثق (Accept)",
                "أثر صغير وكلفة منعه أعلى من ضرره",
              ],
              cellsEn: [
                "Rare one-day shipment delay",
                "Documented accept",
                "Small impact; prevention costs more than harm",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: القبول الصامت ليس معالجة",
            en: "Warning: silent acceptance is not a treatment",
          },
          body: {
            ar: "خطر عالٍ بلا خطة ولا قرار قبول موقّع هو قبول صامت من شخص قد لا يملك صلاحية تحمل أثره. وثّق أو عالج.",
            en: "A high risk with no plan and no signed acceptance is silent acceptance by someone who may lack authority to bear it. Document or treat.",
          },
        },
      },
      {
        title: {
          ar: "المراقبة والتواصل: السجل الحي لا الأرشيف",
          en: "Monitoring and communication: a living register, not an archive",
        },
        paragraphs: {
          ar: [
            "كل شهر: تقرير صفحة واحدة للمالكة — أعلى خمسة مخاطر بدرجاتها، معالجات تأخرت، استثناءات تنتهي، حوادث أو محاولات وقعت، قرارات مطلوبة. كل ربع سنة: مراجعة السجل كاملًا، حذف ما زال سببه، وإضافة مخاطر تغييرات قادمة، وإعادة تقييم درجات تغيرت ضوابطها.",
            "مؤشرات بسيطة تراقب صحة الدورة نفسها: نسبة المعالجات المنجزة في موعدها، وعدد المخاطر العالية بلا مالك (يجب أن يكون صفرًا)، ومتوسط عمر الاستثناءات المنتهية. سنبني مؤشرات مخاطر رئيسية أعمق في درس المقاييس.",
          ],
          en: [
            "Monthly: a one-page report to the owner — top five risks with scores, late treatments, expiring exceptions, incidents or attempts that occurred, decisions needed. Quarterly: review the whole register, remove risks whose cause vanished, add upcoming-change risks, and re-score risks whose controls changed.",
            "Simple indicators monitor the cycle's own health: percentage of treatments finished on time, number of high risks without an owner (must be zero), average age of expired exceptions. We build deeper key risk indicators in the metrics lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# متابعة معالجات متجر نور: كم أنجز في موعده؟\ntreatments = [('R-01 MFA', True), ('R-05 restore test', True), ('R-07 second gateway', False)]\ndone = sum(1 for _, ok in treatments if ok)\nprint(f'treatments done on time: {done}/{len(treatments)}')\nfor name, ok in treatments:\n    if not ok:\n        print(f'LATE: {name}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) قائمة معالجات وحالة إنجازها في الموعد. (3) عدّ المنجز. (4) طباعة النسبة. (5-7) طباعة المتأخر بالاسم ليدخل تقرير الشهر وقرار المالكة.",
            en: "Line by line: (1) comment. (2) treatments with on-time status. (3) count completed. (4) print the ratio. (5-7) print late items by name for the monthly report and owner's decision.",
          },
          expectedOutput:
            "treatments done on time: 2/3\nLATE: R-07 second gateway",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطر مكتوب كلمة واحدة «اختراق»",
          en: "Mistake: a risk written as one word, 'hacking'",
        },
        body: {
          ar: "كلمة واحدة لا تُقيّم ولا تُعالج ولا تُملّك. اكتب سببًا وحدثًا وأثرًا محددين بمتجرك.",
          en: "One word cannot be assessed, treated, or owned. Write a specific cause, event, and impact for your store.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل مخاطر يُكتب مرة ويُنسى سنة",
          en: "Mistake: a register written once and forgotten for a year",
        },
        body: {
          ar: "المخاطر والضوابط تتغير شهريًا. تقرير شهري ومراجعة ربع سنوية حد أدنى لدورة حية.",
          en: "Risks and controls change monthly. A monthly report and quarterly review are the minimum for a living cycle.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التأمين يلغي الخطر",
          en: "Mistake: insurance eliminates the risk",
        },
        body: {
          ar: "التأمين ينقل جزءًا من الكلفة المالية فقط؛ التوقف والسمعة وضرر العملاء تبقى عندك وتحتاج تخفيفًا.",
          en: "Insurance transfers part of financial cost only; downtime, reputation, and customer harm stay with you and need mitigation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ورشة مخاطر مدمجة لمتجر نور",
          en: "Exercise: a mini risk workshop for Noor Store",
        },
        prompt: {
          ar: "بأسئلة الورشة الثلاثة اكتب ستة مخاطر جديدة لم ترد في الدرس، بصيغة سبب وحدث وأثر ومالك لكل منها، ووزعها على تقنية وموردين وبشر وماليات.",
          en: "Using the three workshop questions, write six new risks not in the lesson, in cause-event-impact form with an owner each, spread across technology, suppliers, people, and finance.",
        },
        requirements: {
          ar: [
            "ستة مخاطر بصيغة كاملة ومالك مسمى.",
            "تنوع حقيقي لا ستة مخاطر تقنية متشابهة.",
            "خطر واحد مرتبط بتغيير قادم.",
          ],
          en: [
            "Six risks in full form with named owners.",
            "Real variety, not six similar technical risks.",
            "One risk tied to an upcoming change.",
          ],
        },
        hint: {
          ar: "ما يوقف البيع؟ ما يضر العملاء؟ ما يكلف مالًا أو غرامة؟",
          en: "What stops sales? What harms customers? What costs money or a fine?",
        },
        solution: {
          language: "csv",
          code: "id,risk,owner\nR-08,Expired domain renewal may take store offline,IT Manager\nR-09,Key accountant resignation may halt payroll and tax filings,Store Owner\nR-10,Ad account takeover may spend budget on fraudulent ads,Marketing Lead",
          explanation: {
            ar: "أمثلة لثلاثة مخاطر متنوعة؛ أكمل ثلاثة أخرى بنفس الصيغة والمالك الواضح.",
            en: "Examples of three varied risks; complete three more in the same form with clear owners.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة معالجة لخطر عالٍ",
          en: "Exercise: a treatment plan for a high risk",
        },
        prompt: {
          ar: "اختر خطر النسخ الاحتياطي غير المختبر R-05 واكتب خطة معالجة: عائلة المعالجة، إجراءات محددة، مالك، موعد، كلفة تقريبية، مؤشر إغلاق قابل للفحص.",
          en: "Take the untested-backup risk R-05 and write a treatment plan: treatment family, specific actions, owner, date, rough cost, and an inspectable closure indicator.",
        },
        requirements: {
          ar: [
            "إجراءات محددة لا «تحسين النسخ».",
            "مؤشر إغلاق بدليل كتقرير استعادة ناجح.",
            "موعد ومالك وكلفة تقريبية.",
          ],
          en: [
            "Specific actions, not 'improve backups'.",
            "Closure indicator with evidence such as a successful restore report.",
            "Date, owner, and rough cost.",
          ],
        },
        hint: {
          ar: "اختبار استعادة فعلي على بيئة معزولة أقوى من قراءة سجل نجاح.",
          en: "An actual restore test in an isolated environment beats reading a success log.",
        },
        solution: {
          language: "markdown",
          code: "Risk R-05 treatment: Mitigate\nActions: weekly backup-log check; quarterly restore test to isolated VM; one immutable copy\nOwner: IT Manager | Due: 2027-02-15 | Cost: low (storage)\nClosure evidence: dated restore-test report with sample orders verified",
          explanation: {
            ar: "خطة قابلة للمتابعة والإغلاق بدليل، لا نية عامة بتحسين النسخ الاحتياطي.",
            en: "A plan that can be tracked and closed with evidence, not a vague intention to improve backups.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دورة المخاطر: سياق، تعرف، تحليل وتقييم، معالجة، مراقبة وتواصل — ولا تنتهي.",
      "الخطر الجيد سبب وحدث وأثر ومالك، لا كلمة غامضة واحدة.",
      "المعالجات أربع: تخفيف ونقل وتجنب وقبول موثق؛ والقبول الصامت ليس معالجة.",
      "السجل الحي يُراجع شهريًا بتقرير صفحة وربع سنويًا بمراجعة كاملة.",
    ],
    takeawaysEn: [
      "The risk cycle: context, identify, analyze/evaluate, treat, monitor/communicate — it never ends.",
      "A good risk is cause, event, impact, and owner, not one vague word.",
      "Four treatments: mitigate, transfer, avoid, documented accept; silent acceptance is not treatment.",
      "A living register is reviewed monthly in one page and quarterly in full.",
    ],
    glossary: [
      {
        term: "Risk identification",
        termAr: "التعرف على المخاطر",
        definition: {
          ar: "اكتشاف ما قد يحدث وكتابته سببًا وحدثًا وأثرًا قبل تقييمه.",
          en: "Discovering what could happen and writing it as cause, event, and impact before assessing it.",
        },
      },
      {
        term: "Risk treatment",
        termAr: "معالجة المخاطر",
        definition: {
          ar: "اختيار وتنفيذ تخفيف أو نقل أو تجنب أو قبول موثق لخطر مقيّم.",
          en: "Choosing and executing mitigation, transfer, avoidance, or documented acceptance for an assessed risk.",
        },
      },
      {
        term: "Ransomware",
        termAr: "برامج الفدية",
        definition: {
          ar: "برمجية ضارة تشفّر البيانات أو تعطلها وتطلب فدية مقابل فكها.",
          en: "Malware that encrypts or disables data and demands payment to restore it.",
        },
      },
      {
        term: "Risk appetite",
        termAr: "شهية المخاطر",
        definition: {
          ar: "حدود الخطر المقبول لتحقيق الهدف كما تقررها المالكة أو مجلس الإدارة.",
          en: "The bounds of acceptable risk for reaching goals, as decided by the owner or board.",
        },
      },
      {
        term: "ISO 31000",
        termAr: "آيزو 31000",
        definition: {
          ar: "معيار دولي إرشادي لمبادئ إدارة المخاطر ودورتها عمومًا لا للأمن فقط.",
          en: "An international guidance standard for risk-management principles and cycle in general, not only security.",
        },
      },
    ],
    code: "# دورة إدارة المخاطر\ncycle = ['context','identify','assess','treat','monitor']\nprint(' -> '.join(cycle) + ' -> (repeat)')",
    quiz: [
      {
        questionAr: "ما أول مرحلة قبل كتابة أي خطر في سجل متجر نور؟",
        questionEn:
          "What is the first stage before writing any risk in Noor Store's register?",
        optionsAr: [
          "تحديد السياق: الأهداف وشهية المخاطر والنطاق",
          "شراء أداة GRC غالية من مورد معروف عالميًا",
          "تدقيق خارجي كامل لكل أنظمة المتجر الحالية",
          "كتابة مئة خطر منسوخ من قوائم الإنترنت الجاهزة، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "Establishing context: goals, risk appetite, and scope",
          "Buying an expensive GRC tool from a famous vendor",
          "A full external audit of all current store systems",
          "Writing a hundred risks copied from ready internet lists, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 0,
        explanationAr:
          "السياق يجعل تقييم «مهم» مرتبطًا بهدف العمل لا ذوقًا شخصيًا.",
        explanationEn:
          "Context ties 'important' to business goals, not personal taste.",
      },
      {
        questionAr: "أي صياغة خطر صالحة للتقييم والمعالجة؟",
        questionEn: "Which risk wording is fit for assessment and treatment?",
        optionsAr: [
          "خطر الاختراق العام في العصر الرقمي الحديث",
          "بسبب نسخ غير مختبر قد تفشل الاستعادة فيتوقف البيع أيامًا",
          "الأمن السيبراني مهم جدًا لكل الشركات الصغيرة، دون أي حاجة لتوثيق القرار أو تعيين مالك مسؤول أو موعد للمراجعة",
          "القراصنة خطر متزايد على كل المتاجر الإلكترونية",
        ],
        optionsEn: [
          "The general hacking risk in the modern digital age",
          "Because backups are untested, restore may fail and stop sales for days",
          "Cybersecurity is very important for all small companies, with no need to document the decision, assign an accountable owner, or set a review date",
          "Hackers are a growing danger to all online stores",
        ],
        answer: 1,
        explanationAr: "سبب وحدث وأثر محددون بمتجرك هم ما يُقيّم ويُعالج ويُملّك.",
        explanationEn:
          "Specific cause, event, and impact for your store are what get assessed, treated, owned.",
      },
      {
        questionAr:
          "استخدام بوابة دفع خارجية فلا نمس أرقام البطاقات أصلًا. أي معالجة؟",
        questionEn:
          "Using an external payment gateway so we never touch card numbers. Which treatment?",
        optionsAr: [
          "تخفيف بضابط تقني إضافي على خوادمنا، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "نقل بتأمين سيبراني شامل لكل الحوادث",
          "تجنب بإلغاء النشاط الخطر من أصله",
          "قبول موثق بقرار مالك يتحمل الأثر",
        ],
        optionsEn: [
          "Mitigation with an extra technical control on our servers, because the general appearance seems reassuring enough and needs no further verification",
          "Transfer via comprehensive cyber insurance",
          "Avoidance by eliminating the risky activity at its root",
          "Documented acceptance by an owner bearing impact",
        ],
        answer: 2,
        explanationAr:
          "حين لا نمس البيانات أصلًا يزول خطر تسربها من عندنا: تجنب.",
        explanationEn:
          "When we never touch the data, its leak-from-us risk vanishes: avoidance.",
      },
      {
        questionAr: "خطر عالٍ في السجل منذ ستة أشهر بلا خطة ولا قرار. ما وصفه؟",
        questionEn:
          "A high risk sits in the register six months with no plan or decision. What is it?",
        optionsAr: [
          "معالجة بالتخفيف البطيء الحكيم المتدرج",
          "نقل تلقائي للخطر إلى المدقق الخارجي",
          "تجنب ناجح لأن الحادث لم يقع بعد فعلًا",
          "قبول صامت قد لا يملك صاحبه صلاحية تحمله",
        ],
        optionsEn: [
          "Slow, wise, gradual mitigation treatment",
          "Automatic transfer of risk to the external auditor",
          "Successful avoidance because no incident happened yet",
          "Silent acceptance whose owner may lack authority to bear it",
        ],
        answer: 3,
        explanationAr: "غياب الخطة والقرار قبول صامت خطير؛ وثّق أو عالج بموعد.",
        explanationEn:
          "No plan and no decision is dangerous silent acceptance; document or treat with a date.",
      },
    ],
  },
  {
    slug: "risk-assessment-quantitative-qualitative",
    titleAr:
      "تقييم المخاطر: النوعي والكمي وحساب الخسارة المتوقعة (Qualitative vs Quantitative)",
    titleEn: "Risk Assessment: Qualitative vs Quantitative and Expected Loss",
    summaryAr:
      "التقييم النوعي (Qualitative) درجات كاحتمالية 4×أثر 5، والتقييم الكمي (Quantitative) مال واحتمال: الخسارة المتوقعة السنوية ALE = SLE × ARO. في هذا الدرس تبني مقياسًا نوعيًا منضبطًا لمتجر نور، وتحسب كميًا خطر توقف الموقع وتسرب البيانات، وتتعلم متى يكفي النوعي ومتى يستحق الكمي جهده، مع آلة حاسبة Python قابلة للتشغيل.",
    summaryEn:
      "Qualitative assessment uses scores such as likelihood 4 × impact 5; quantitative assessment uses money and probability: annual loss expectancy ALE = SLE × ARO. In this lesson you build a disciplined qualitative scale for Noor Store, quantify website-outage and data-leak risks, and learn when qualitative suffices and when quantitative earns its effort, with a runnable Python calculator.",
    duration: "85 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/30/r1/upd1/final",
    prerequisitesAr: [
      "الدرس السابق: دورة إدارة المخاطر والمعالجات الأربع.",
      "حساب بسيط: ضرب ونسب مئوية.",
    ],
    prerequisitesEn: [
      "Previous lesson: the risk cycle and four treatments.",
      "Basic arithmetic: multiplication and percentages.",
    ],
    objectivesAr: [
      "بناء مقياس احتمالية وأثر 1–5 بتعريفات مكتوبة لا انطباعات.",
      "حساب درجة خطر وخطر متبقٍّ بعد الضوابط (Residual Risk).",
      "حساب SLE وARO وALE لخطرين بمال حقيقي تقريبي.",
      "مقارنة كلفة ضابط بالخسارة المتوقعة التي يخفضها لاتخاذ قرار شراء.",
      "معرفة حدود كل طريقة: دقة زائفة في الكمي وذاتية في النوعي.",
    ],
    objectivesEn: [
      "Build a 1–5 likelihood and impact scale with written definitions, not impressions.",
      "Compute a risk score and residual risk after controls.",
      "Compute SLE, ARO, and ALE for two risks in approximate real money.",
      "Compare a control's cost with the expected loss it reduces to decide a purchase.",
      "Know each method's limits: false precision in quantitative, subjectivity in qualitative.",
    ],
    explanationAr: [
      "التقييم النوعي (Qualitative Assessment) يصف الخطر بدرجات مرتبة: احتمالية من 1 نادر إلى 5 شبه مؤكد، وأثر من 1 بسيط إلى 5 كارثي، والدرجة حاصل ضربهما. قوته السرعة والمقارنة بين مخاطر مختلفة الطبيعة؛ ضعفه الذاتية إن غابت تعريفات مكتوبة. لذلك نعرّف كل درجة بلغة متجر نور: أثر 5 يعني توقف بيع أكثر من يوم أو تسرب بيانات عملاء واسع، وأثر 3 يعني تعطل جزئي ساعات، واحتمالية 4 تعني حدثًا نراه أو محاولاته شهريًا كرسائل التصيد، واحتمالية 2 تعني مرة كل بضع سنوات. التعريف المكتوب يجعل درجتين من شخصين متقاربتين.",
      "التقييم الكمي (Quantitative Assessment) يترجم الخطر مالًا: قيمة الأصل وكلفة الحادث الواحد تسمى الخسارة المتوقعة المفردة (Single Loss Expectancy — SLE)، وعدد مرات الحدوث سنويًا المعدل السنوي للحدوث (Annualized Rate of Occurrence — ARO) وقد يكون كسرًا كـ0.2 أي مرة كل خمس سنوات، وحاصل ضربهما الخسارة المتوقعة السنوية (Annualized Loss Expectancy — ALE). مثال توقف موقع متجر نور: يوم توقف يكلف مبيعات ضائعة وكلفة إصلاح نحو 4000 دولار (SLE)، ويحدث مرتين سنويًا (ARO=2)، فـALE=8000 دولار سنويًا. رقم كهذا يبرر خدمة مراقبة واستضافة احتياطية بكلفة 2000 سنويًا إن خفضت التوقف للنصف.",
      "الخطر الكامن (Inherent Risk) درجته قبل الضوابط، والخطر المتبقي (Residual Risk) بعدها: R-01 كامن 20، وبعد MFA وتدريب تنخفض الاحتمالية من 4 إلى 2 فيصبح متبقيًا 10. قرارات الشراء تقارن كلفة الضابط سنويًا بانخفاض ALE أو الدرجة؛ ضابط يكلف أكثر مما يوفّر قد يُرفض إلا إن فرضه امتثال ملزم أو حمى سمعة لا تُقاس بسهولة. احذر الدقة الزائفة: ALE برقم كسري دقيق من تقديرات خشنة وهم؛ اعرضه مجالًا وتقريبًا وافتراضات مكتوبة.",
    ],
    explanationEn: [
      "Qualitative assessment describes risk with ordered scores: likelihood 1 rare to 5 almost certain, impact 1 minor to 5 catastrophic, score their product. Its strength is speed and comparing unlike risks; its weakness is subjectivity without written definitions. So we define each level in Noor Store language: impact 5 means sales stopped over a day or a wide customer-data leak, impact 3 means partial outage for hours, likelihood 4 means an event or its attempts seen monthly like phishing mail, likelihood 2 means once every few years. Written definitions make two people's scores converge.",
      "Quantitative assessment translates risk into money: one incident's cost is the single loss expectancy (SLE), occurrences per year the annualized rate of occurrence (ARO) — possibly a fraction like 0.2, once in five years — and their product the annualized loss expectancy (ALE). Noor Store website outage: one day costs lost sales plus repair about $4,000 (SLE), occurring twice a year (ARO=2), so ALE=$8,000 per year. Such a number justifies monitoring and backup hosting at $2,000 yearly if it halves outages.",
      "Inherent risk is the score before controls; residual risk after them: R-01 inherent 20, and after MFA plus training likelihood falls from 4 to 2, residual 10. Purchase decisions compare a control's yearly cost with the ALE or score reduction; a control costing more than it saves may be rejected unless binding compliance requires it or it protects hard-to-measure reputation. Beware false precision: an ALE with exact decimals from rough estimates is an illusion; present a range, rounding, and written assumptions.",
    ],
    sections: [
      {
        title: {
          ar: "مقياس منضبط: تعريفات مكتوبة قبل الدرجات",
          en: "A disciplined scale: written definitions before scores",
        },
        paragraphs: {
          ar: [
            "قبل تقييم أي خطر، اكتب تعريف كل درجة. احتمالية: 1 مرة كل عشر سنوات، 2 كل بضع سنوات، 3 سنويًا، 4 شهريًا أو محاولاته، 5 أسبوعيًا. أثر: 1 إزعاج داخلي، 2 تعطل جزئي ساعة، 3 توقف بيع ساعات أو ضرر عملاء محدود، 4 توقف يوم أو تسرب محدود، 5 توقف أكثر من يوم أو تسرب واسع أو غرامة كبيرة. بهذه التعريفات يقيّم المحاسب ومدير التقنية الخطر نفسه بدرجات متقاربة.",
            "مصفوفة الحرارة (Heat Map) شبكة احتمالية×أثر ملونة أخضر وأصفر وأحمر تعرض المخاطر بصريًا للمالكة في ثوانٍ. الأحمر أعلى يمينًا يُعالج أولًا أو يُقبل بقرار أعلى مستوى.",
          ],
          en: [
            "Before scoring any risk, write each level's definition. Likelihood: 1 once a decade, 2 every few years, 3 yearly, 4 monthly or its attempts, 5 weekly. Impact: 1 internal annoyance, 2 partial outage an hour, 3 sales stopped hours or limited customer harm, 4 a day stopped or limited leak, 5 over a day stopped, wide leak, or large fine. With these definitions the accountant and IT manager score the same risk similarly.",
            "A heat map is a likelihood-by-impact grid colored green, yellow, red, showing risks to the owner in seconds. Red at top-right is treated first or accepted by the highest level.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# آلة درجات مخاطر متجر نور: كامن ومتبقٍ بعد الضوابط\nrisks = [\n    ('R-01 account takeover', 4, 5, 2),  # الاسم، احتمالية قبل، أثر، احتمالية بعد MFA\n    ('R-05 backup restore fail', 3, 5, 1),\n    ('R-07 payment provider outage', 2, 4, 2),\n]\nfor name, like_before, impact, like_after in risks:\n    print(f'{name}: inherent={like_before*impact} residual={like_after*impact}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-6) قائمة مخاطر باحتمالية قبل الضابط وأثر واحتمالية بعده. (7) حلقة على كل خطر. (8) طباعة الكامن والمتبقي؛ لاحظ R-07 لم يتغير لأن لا ضابط بعد، فهو مرشح معالجة قادمة.",
            en: "Line by line: (1) comment. (2-6) risks with likelihood before control, impact, likelihood after. (7) loop over each risk. (8) print inherent and residual; note R-07 unchanged because no control yet — a candidate for next treatment.",
          },
          expectedOutput:
            "R-01 account takeover: inherent=20 residual=10\nR-05 backup restore fail: inherent=15 residual=5\nR-07 payment provider outage: inherent=8 residual=8",
        },
      },
      {
        title: {
          ar: "الكمي بمال حقيقي: هل يستحق الضابط ثمنه؟",
          en: "Quantitative in real money: is the control worth its price?",
        },
        paragraphs: {
          ar: [
            "خطر تسرب بيانات: حادث واحد يكلف إشعار عملاء ودعمًا وغرامة محتملة ومبيعات ضائعة نحو 30000 دولار (SLE)، واحتماله مرة كل عشر سنوات (ARO=0.1)، فـALE=3000 سنويًا. حزمة MFA وتدريب ومراقبة بكلفة 1500 سنويًا تخفض الاحتمال للنصف فتوفر نحو 1500 متوقعة سنويًا وتخفض خطرًا أحمر نوعيًا أيضًا: قرار شراء مبرر. أما أداة بكلفة 20000 سنويًا لنفس الخطر فتحتاج مبرر امتثال أو سمعة لا حساب ALE وحده.",
            "اكتب افتراضاتك دائمًا: من أين جاء SLE؟ ما مصدر ARO: حوادثنا أم قطاعنا أم تخمين؟ التقدير الشفاف القابل للنقاش أفضل من رقم دقيق مجهول المصدر.",
          ],
          en: [
            "Data-leak risk: one incident costs customer notification, support, possible fine, and lost sales about $30,000 (SLE), probability once a decade (ARO=0.1), so ALE=$3,000 yearly. An MFA, training, and monitoring bundle at $1,500 yearly halving probability saves about $1,500 expected yearly and also lowers a qualitative red risk: a justified purchase. A $20,000 yearly tool for the same risk needs compliance or reputation justification, not ALE alone.",
            "Always write assumptions: where did SLE come from? What is ARO's source: our incidents, our sector, or a guess? A transparent estimate open to debate beats an exact number of unknown origin.",
          ],
        },
        table: {
          title: {
            ar: "قرار: نوعي أم كمي لهذا السؤال؟",
            en: "Decision: qualitative or quantitative for this question?",
          },
          headers: {
            ar: ["السؤال", "الطريقة الأنسب", "لماذا"],
            en: ["Question", "Best-fit method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أي مخاطرنا العشرة نعالج أولًا هذا الربع؟",
                "نوعي بمصفوفة حرارة",
                "مقارنة سريعة بين مخاطر مختلفة",
              ],
              cellsEn: [
                "Which of our ten risks do we treat first this quarter?",
                "Qualitative heat map",
                "Fast comparison across unlike risks",
              ],
            },
            {
              cellsAr: [
                "هل نشتري استضافة احتياطية بـ2000 سنويًا؟",
                "كمي ALE قبل وبعد",
                "قرار مال يقارن كلفة بخسارة متوقعة",
              ],
              cellsEn: [
                "Buy backup hosting at $2,000 yearly?",
                "Quantitative ALE before/after",
                "A money decision comparing cost with expected loss",
              ],
            },
            {
              cellsAr: [
                "خطر جديد لا بيانات تاريخية عنه إطلاقًا",
                "نوعي بتعريفات وافتراضات",
                "كمي بلا بيانات دقة زائفة مضللة",
              ],
              cellsEn: [
                "A brand-new risk with zero historical data",
                "Qualitative with definitions and assumptions",
                "Quantitative without data is misleading false precision",
              ],
            },
            {
              cellsAr: [
                "تأمين سيبراني: كم تغطية نحتاج؟",
                "كمي SLE لأسوأ حادث معقول",
                "حجم التغطية قرار مال وحادث مفرد",
              ],
              cellsEn: [
                "Cyber insurance: how much coverage?",
                "Quantitative SLE of worst plausible incident",
                "Coverage size is a money and single-incident decision",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضرب الدرجات ليس فيزياء",
            en: "Warning: multiplying scores is not physics",
          },
          body: {
            ar: "درجة 20 ليست «ضعف» درجة 10 بالمعنى الرياضي الدقيق؛ الدرجات ترتيبية للمقارنة والأولوية. لا تبنِ قرار مال كبير على درجة نوعية وحدها دون فحص كمي أو افتراضات.",
            en: "A score of 20 is not mathematically 'double' a score of 10; scores are ordinal, for comparison and priority. Do not base a large money decision on a qualitative score alone without quantitative checks or assumptions.",
          },
        },
      },
      {
        title: {
          ar: "آلة حاسبة ALE قابلة للتشغيل والتعديل",
          en: "A runnable, editable ALE calculator",
        },
        paragraphs: {
          ar: [
            "شغّل المثال وغيّر الأرقام لمتجرك: SLE وARO قبل الضابط وبعده وكلفة الضابط السنوية. النتيجة صافي فائدة متوقعة سنويًا. جرّب ARO أصغر ولاحظ كيف ينقلب القرار: حساسية النتيجة للافتراضات درس بحد ذاته، واعرض على المالكة مجالًا لا رقمًا واحدًا مقدسًا.",
          ],
          en: [
            "Run the example and change numbers for your store: SLE, ARO before and after the control, and yearly control cost. The result is expected net yearly benefit. Try a smaller ARO and watch the decision flip: sensitivity to assumptions is itself a lesson; show the owner a range, not one sacred number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# حاسبة ALE: هل يستحق الضابط ثمنه لمتجر نور؟\nsle = 4000          # كلفة يوم توقف موقع واحد بالدولار\naro_before = 2.0    # مرتا توقف سنويًا قبل الضابط\naro_after = 1.0     # مرة واحدة بعد استضافة احتياطية ومراقبة\ncontrol_cost = 2000 # كلفة الضابط سنويًا\nale_before = sle * aro_before\nale_after = sle * aro_after\nprint(f'ALE before=${ale_before:.0f}/yr after=${ale_after:.0f}/yr')\nprint(f'expected saving=${ale_before-ale_after:.0f} cost=${control_cost} net=${ale_before-ale_after-control_cost:.0f}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) كلفة الحادث المفرد. (3-4) معدل الحدوث قبل الضابط وبعده. (5) كلفة الضابط. (6-7) ALE قبل وبعد. (8-9) طباعة التوفير المتوقع والصافي؛ صافي موجب يعني الضابط يبرر ماليًا بهذه الافتراضات.",
            en: "Line by line: (1) comment. (2) single-incident cost. (3-4) occurrence rate before and after control. (5) control cost. (6-7) ALE before and after. (8-9) print expected saving and net; positive net means the control is financially justified under these assumptions.",
          },
          expectedOutput:
            "ALE before=$8000/yr after=$4000/yr\nexpected saving=$4000 cost=$2000 net=$2000",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجات بلا تعريفات مكتوبة",
          en: "Mistake: scores without written definitions",
        },
        body: {
          ar: "«احتمالية 4» عند شخص تعني شهريًا وعند آخر سنويًا فتنهار المقارنة. عرّف الدرجات بلغة عملك أولًا.",
          en: "'Likelihood 4' means monthly to one person and yearly to another, collapsing comparison. Define levels in your business language first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ALE دقيق الكسور من تخمينات خشنة",
          en: "Mistake: decimal-exact ALE from rough guesses",
        },
        body: {
          ar: "رقم مثل 3,472.18 دولار من تقديرات تقريبية يوهم بدقة غير موجودة. قرّب واعرض مجالًا وافتراضات.",
          en: "A figure like $3,472.18 from rough estimates fakes precision. Round, show a range and assumptions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان الخطر المتبقي بعد الضابط",
          en: "Mistake: forgetting residual risk after the control",
        },
        body: {
          ar: "الضابط يخفض الخطر نادرًا ما يلغيه. سجّل المتبقي وراقبه؛ أحمر متبقٍّ يحتاج قرار قبول أعلى مستوى.",
          en: "Controls reduce risk, rarely erase it. Record and monitor residual; a red residual needs higher-level acceptance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيّم خمسة مخاطر نوعيًا بتعريفات الدرس",
          en: "Exercise: score five risks qualitatively with the lesson definitions",
        },
        prompt: {
          ar: "قيّم مخاطر R-02 إلى R-06 من الدروس السابقة: احتمالية وأثر ودرجة، مع تعليل سطر لكل درجة مستندًا لتعريفات المقياس، ورتبها أولوية معالجة.",
          en: "Score risks R-02 to R-06 from earlier lessons: likelihood, impact, score, one-line reasoning per level citing scale definitions, and rank treatment priority.",
        },
        requirements: {
          ar: [
            "درجات بتعليل مرتبط بالتعريفات لا انطباع.",
            "ترتيب أولوية مع سبب للخطر الأول.",
            "خطر واحد على الأقل درجته تتغير بضابط مقترح.",
          ],
          en: [
            "Scores reasoned from definitions, not impression.",
            "Priority ranking with reason for the top risk.",
            "At least one risk whose score changes with a proposed control.",
          ],
        },
        hint: {
          ar: "أثر 5 توقف أكثر من يوم أو تسرب واسع؛ احتمالية 4 محاولات شهرية.",
          en: "Impact 5: over a day stopped or wide leak; likelihood 4: monthly attempts.",
        },
        solution: {
          language: "csv",
          code: "id,likelihood,impact,score,note\nR-04 phishing password share,4,4,16,Attempts monthly; mailbox takeover harms customers\nR-02 unpatched plugin,3,4,12,Yearly exploit chance; day of defacement\nR-03 single shipper,2,4,8,Rare outage; day of halted deliveries",
          explanation: {
            ar: "ثلاثة أمثلة معللة بالتعريفات؛ أكمل R-05 وR-06 ورتب الخمسة أولوية.",
            en: "Three examples reasoned from definitions; complete R-05 and R-06 and rank all five.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حساب ALE لقرار شراء حقيقي",
          en: "Exercise: ALE calculation for a real purchase decision",
        },
        prompt: {
          ar: "متجر نور يفكر في خدمة نسخ احتياطي سحابي بـ1200 دولار سنويًا تخفض احتمال فشل الاستعادة بعد فدية من مرة كل خمس سنوات إلى مرة كل عشرين، وكلفة الحادث 25000 دولار. احسب ALE قبل وبعد والصافي وقرر مع افتراضاتك.",
          en: "Noor Store considers cloud backup at $1,200 yearly, cutting restore-failure-after-ransomware from once in five years to once in twenty; incident cost $25,000. Compute ALE before/after and net, decide, with assumptions.",
        },
        requirements: {
          ar: [
            "SLE وARO قبل وبعد مكتوبة صراحة.",
            "صافي فائدة متوقعة محسوب.",
            "قرار مع ذكر ما لا يقيسه ALE كالسمعة.",
          ],
          en: [
            "SLE and ARO before/after written explicitly.",
            "Expected net benefit computed.",
            "Decision noting what ALE does not measure, such as reputation.",
          ],
        },
        hint: {
          ar: "ARO مرة كل خمس سنوات = 0.2؛ مرة كل عشرين = 0.05.",
          en: "ARO once in five years = 0.2; once in twenty = 0.05.",
        },
        solution: {
          language: "python",
          code: "sle=25000\nale_before=sle*0.2\nale_after=sle*0.05\nprint(f'before=${ale_before:.0f} after=${ale_after:.0f} saving=${ale_before-ale_after:.0f} net=${ale_before-ale_after-1200:.0f}')",
          explanation: {
            ar: "التوفير المتوقع يفوق الكلفة بهذه الافتراضات، ويضاف له خفض خطر أحمر نوعيًا وسمعة لا يقيسها الرقم.",
            en: "Expected saving exceeds cost under these assumptions, plus lowering a qualitative red risk and reputation the number does not measure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النوعي درجات بتعريفات مكتوبة للمقارنة والأولوية بسرعة.",
      "الكمي مال: ALE = SLE × ARO لقرارات شراء وتأمين.",
      "الكامن قبل الضوابط والمتبقي بعدها؛ والضابط نادرًا ما يلغي الخطر.",
      "اعرض افتراضات ومجالًا لا دقة زائفة، ودرجة 20 ليست ضعف 10 رياضيًا.",
    ],
    takeawaysEn: [
      "Qualitative is defined scores for fast comparison and priority.",
      "Quantitative is money: ALE = SLE × ARO for purchase and insurance decisions.",
      "Inherent before controls, residual after; controls rarely erase risk.",
      "Show assumptions and a range, not false precision; 20 is not mathematically double 10.",
    ],
    glossary: [
      {
        term: "Qualitative assessment",
        termAr: "التقييم النوعي",
        definition: {
          ar: "درجات احتمالية وأثر مرتبة بتعريفات مكتوبة لمقارنة المخاطر وأولويتها.",
          en: "Ordered likelihood and impact scores with written definitions to compare and prioritize risks.",
        },
      },
      {
        term: "SLE",
        termAr: "الخسارة المتوقعة المفردة",
        definition: {
          ar: "كلفة حادث واحد بالمال شاملة التوقف والإصلاح والغرامات المتوقعة.",
          en: "One incident's money cost including downtime, repair, and expected fines.",
        },
      },
      {
        term: "ARO",
        termAr: "المعدل السنوي للحدوث",
        definition: {
          ar: "عدد مرات حدوث الحادث سنويًا وقد يكون كسرًا كـ0.2 مرة كل خمس سنوات.",
          en: "Occurrences per year, possibly a fraction like 0.2 for once in five years.",
        },
      },
      {
        term: "ALE",
        termAr: "الخسارة المتوقعة السنوية",
        definition: {
          ar: "حاصل SLE في ARO: متوسط الخسارة السنوية المتوقعة من خطر ما.",
          en: "SLE times ARO: the expected average yearly loss from a risk.",
        },
      },
      {
        term: "Residual risk",
        termAr: "الخطر المتبقي",
        definition: {
          ar: "درجة الخطر بعد تطبيق الضوابط، وتحتاج مراقبة وقبولًا بمستوى مناسب.",
          en: "The risk score after controls are applied, needing monitoring and acceptance at the right level.",
        },
      },
    ],
    code: '# ALE سريع لمتجر نور\nsle, aro = 4000, 2.0\nprint(f"ALE=${sle*aro:.0f}/yr")',
    quiz: [
      {
        questionAr: "حادث يكلف 10000 دولار ويحدث مرة كل أربع سنوات. ما ALE؟",
        questionEn:
          "An incident costs $10,000 and occurs once every four years. ALE?",
        optionsAr: [
          "2500 دولار سنويًا لأن ARO يساوي 0.25",
          "10000 دولار سنويًا لأن الحادث كبير جدًا",
          "40000 دولار سنويًا بضرب الكلفة في السنوات، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "لا يمكن حسابه دون معرفة اسم الشركة",
        ],
        optionsEn: [
          "$2,500 yearly because ARO is 0.25",
          "$10,000 yearly because the incident is large",
          "$40,000 yearly by multiplying cost by years, relying on that alone without any further review or additional supporting evidence",
          "Cannot compute without the company name",
        ],
        answer: 0,
        explanationAr: "ALE = SLE × ARO = 10000 × 0.25 = 2500 سنويًا.",
        explanationEn: "ALE = SLE × ARO = 10000 × 0.25 = 2500 yearly.",
      },
      {
        questionAr: "لماذا نكتب تعريفات درجات الاحتمالية والأثر قبل التقييم؟",
        questionEn:
          "Why write likelihood and impact level definitions before scoring?",
        optionsAr: [
          "لإطالة وثيقة السجل وإبهار المدقق الخارجي",
          "ليقيّم أشخاص مختلفون الخطر نفسه بدرجات متقاربة قابلة للمقارنة",
          "لأن المعايير الدولية تفرض صيغة حرفية واحدة",
          "لتحويل الدرجات النوعية إلى مال دقيق تلقائيًا، واعتبار الأمر محسومًا نهائيًا دون متابعة لاحقة أو قياس لأثره الفعلي",
        ],
        optionsEn: [
          "To lengthen the register and impress the external auditor",
          "So different people score the same risk similarly and comparably",
          "Because international standards mandate one literal wording",
          "To convert qualitative scores into exact money automatically, treating the matter as finally settled with no later follow-up or impact measurement",
        ],
        answer: 1,
        explanationAr:
          "التعريفات المكتوبة تخفض الذاتية وتجعل المقارنة والأولوية موثوقة.",
        explanationEn:
          "Written definitions reduce subjectivity and make comparison and priority trustworthy.",
      },
      {
        questionAr: "خطر كامن 20 أصبح بعد MFA درجته 10. ما اسم الدرجة 10؟",
        questionEn:
          "An inherent risk of 20 becomes 10 after MFA. What is the 10 called?",
        optionsAr: [
          "شهية المخاطر المعتمدة من المالكة",
          "الخسارة المتوقعة السنوية بالدولار",
          "الخطر المتبقي بعد تطبيق الضابط",
          "معدل الحدوث السنوي للحادث نفسه، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "The owner-approved risk appetite",
          "Annualized loss expectancy in dollars",
          "Residual risk after applying the control",
          "The incident's annualized rate of occurrence, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 2,
        explanationAr:
          "المتبقي ما يبقى بعد الضوابط ويحتاج مراقبة وقبولًا مناسبًا.",
        explanationEn:
          "Residual is what remains after controls, needing monitoring and suitable acceptance.",
      },
      {
        questionAr: "ALE محسوب 3472.18 دولار من تخمينات خشنة. ما العرض الصحيح؟",
        questionEn:
          "ALE computed as $3,472.18 from rough guesses. Correct presentation?",
        optionsAr: [
          "عرضه كما هو لأنه ناتج حاسبة دقيقة",
          "مضاعفته احتياطًا دون إخبار صانع القرار",
          "إخفاؤه واستخدام درجة نوعية فقط دائمًا",
          "تقريبه لمجال مع كتابة الافتراضات ومصادرها",
        ],
        optionsEn: [
          "Show it as-is because a precise calculator produced it",
          "Double it as precaution without telling the decision-maker",
          "Hide it and always use qualitative scores only",
          "Round it to a range with written assumptions and sources",
        ],
        answer: 3,
        explanationAr:
          "الدقة الزائفة تضلل القرار؛ المجال والافتراضات الشفافة أصدق.",
        explanationEn:
          "False precision misleads decisions; a range with transparent assumptions is honester.",
      },
    ],
  },
];
