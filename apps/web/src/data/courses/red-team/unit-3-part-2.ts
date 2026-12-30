import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "reporting-executive-technical",
    titleAr:
      "التقارير التنفيذية والتقنية (Executive & Technical Reporting): تحويل نتائج محاكاة إلى قرارات",
    titleEn:
      "Executive and Technical Reporting: Turning Emulation Results into Decisions",
    summaryAr:
      "تقرير اشتباك يقنع إدارة ويمكّن مدافعين: ملخص تنفيذي بلغة أثر عمل، سرد قصة خصم، نتائج مرتبة بخطورة وأدلة، مصفوفة تغطية، توصيات بمالك وموعد وكلفة، وملحق تقني قابل لإعادة الإنتاج والتدقيق.",
    summaryEn:
      "An engagement report persuading management and empowering defenders: executive summary in business-impact language, adversary story, severity-ranked findings with evidence, coverage matrix, recommendations with owner, date, cost, and a reproducible auditable technical appendix.",
    duration: "75 دقيقة",
    source:
      "https://www.nist.gov/publications/technical-guide-information-security-testing-and-assessment",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "كتابة ملخص تنفيذي بأثر عمل وقرارات مطلوبة بمواعيد.",
      "بناء نتائج مرتبة بخطورة مبررة وبطاقات توصية كاملة.",
      "ربط سرد قصة ومصفوفة تغطية وملحق تقني بحقيقة واحدة.",
      "حماية تقرير حساس وذكر نجاح دفاعي بلا تضخيم أو لوم.",
    ],
    objectivesEn: [
      "Write an executive summary in business impact with dated required decisions.",
      "Build severity-ranked findings with justified complete recommendation cards.",
      "Link story narrative, coverage matrix, technical appendix in one truth.",
      "Protect a sensitive report and state defensive success without inflation or blame.",
    ],
    explanationAr: [
      "تقرير الفريق الأحمر منتج نهائي يقاس به عمل أسابيع؛ محاكاة بلا تقرير مقنع ذكرى فريق لا تحسين منظمة. جمهوران مختلفان: إدارة تقرر تمويلًا وأولويات بلغة أثر عمل — مال وبيانات وخدمة وسمعة وتنظيم — ومدافعون يصلحون بتفاصيل تقنية: تقنيات مرقمة ومصادر بيانات وأدلة وأزمنة. تقرير واحد بطبقتين: ملخص تنفيذي قصير في المقدمة، وجسم تقني كامل بعده، وحقيقة واحدة لا تتغير بين الطبقتين. من يكتب تقنية فقط يخسر التمويل، ومن يكتب انطباعات فقط يخسر الإصلاح.",
      "هيكل مجرب: (1) ملخص تنفيذي: هدف وخصم ونتيجة رئيسة وأثر وخطر متبقٍ وقرارات مطلوبة. (2) نطاق ومنهجية وحدود صدق: ما اختبر وما لم يختبر ولماذا. (3) سرد قصة خصم مرحلي يربط خطوات بأثر. (4) نتائج مرتبة بخطورة مبررة: وصف ودليل وتقنية وأثر وتوصية. (5) مصفوفة تغطية كشف بأرقام وتواريخ. (6) خطة معالجة بمالك وموعد وكلفة تقريبية وإعادة اختبار. (7) ملحق تقني: سجل زمني وأدلة وخطوات قابلة لإعادة إنتاج في مختبر. خطورة نتيجة تقاس بأثر عمل وقابلية حدوث وسياق ضوابط موجودة، لا بغرابة تقنية.",
      "كتابة مهنية صادقة: لا تضخيم «اخترقنا كل شيء» ولا تهوين فجوة خطرة، لا لوم أشخاص بل أنظمة وعمليات، لا بيانات حقيقية حساسة في تقرير واسع التوزيع، وحماية تقرير نفسه كوثيقة حساسة بتصنيف وتوزيع محدود وتشفير. اذكر ما نجح دفاعيًا أيضًا؛ إدارة تسمع فشلًا فقط تفقد ثقة، ومدافع يرى نجاحه موثقًا يبني عليه. تقرير يختم بقرارات واضحة مطلوبة من أسماء ومواعيد، لا بأمنيات عامة.",
    ],
    explanationEn: [
      "A red team report is the final product by which weeks of work are judged; emulation without a persuasive report is a team memory, not organizational improvement. Two audiences: management deciding funding and priorities in business-impact language — money, data, service, reputation, regulation — and defenders fixing with technical detail: numbered techniques, data sources, evidence, times. One report, two layers: a short executive summary first, full technical body after, one truth unchanged between layers. Writing only technique loses funding; only impressions loses fixing.",
      "A proven structure: (1) executive summary: objective, adversary, headline result, impact, residual risk, decisions required. (2) Scope, methodology, honesty limits: what was and was not tested and why. (3) Phase adversary story tying steps to impact. (4) Severity-ranked findings: description, evidence, technique, impact, recommendation. (5) Detection coverage matrix with numbers and dates. (6) Remediation plan with owner, date, approximate cost, retest. (7) Technical appendix: timeline, evidence, lab-reproducible steps. Finding severity is measured by business impact, likelihood, and existing-control context, not technical exoticness.",
      "Honest professional writing: no inflating 'we hacked everything' nor minimizing a dangerous gap, no blaming people but systems and processes, no real sensitive data in a widely distributed report, and protecting the report itself as a sensitive document with classification, limited distribution, encryption. State what defended successfully too; management hearing only failure loses trust, and defenders seeing success documented build on it. A report closes with clear decisions required from named people by dates, not general wishes.",
    ],
    sections: [
      {
        title: {
          ar: "ملخص تنفيذي في صفحة يقنع قرارًا",
          en: "A one-page executive summary persuading a decision",
        },
        paragraphs: {
          ar: [
            "اكتب الملخص آخرًا بعد اكتمال النتائج، واجعله صفحة: لماذا اختبرنا؟ خصم من؟ ماذا حدث بثلاث جمل قصة؟ ما الأثر لو كان حقيقيًا ببيانات وهمية أثبتته؟ ما الخطر المتبقي؟ ما القرارات الثلاثة المطلوبة وبأي مواعيد وكلفة؟ مدير يقرأ صفحة ويقرر، ومن يريد دليلًا ينزل للجسم التقني.",
            "ترجم تقنية لأثر: لا «T1021 نجحت» بل «حساب عادي وصل لخادم بيانات وهمي دون تنبيه، ما يعني في حادث حقيقي وقتًا كافيًا لسرقة بيانات عملاء قبل اكتشاف». الرقم التقني يبقى في الجسم والملحق ليربط المدافع.",
          ],
          en: [
            "Write the summary last after findings complete, one page: why did we test? Which adversary? What happened in three story sentences? What impact if real, proven with dummy data? What residual risk? What three decisions are required, by when, at what cost? A manager reads a page and decides; whoever wants evidence descends to the technical body.",
            "Translate technique to impact: not 'T1021 succeeded' but 'an ordinary account reached a dummy data server without alert, meaning in a real incident enough time to steal customer data before discovery'. The technique ID stays in body and appendix for defender linkage.",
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
          ar: "نتيجة مرتبة بخطورة قابلة للدفاع",
          en: "A defensibly severity-ranked finding",
        },
        paragraphs: {
          ar: [
            "كل نتيجة بطاقة: عنوان أثر، خطورة ومبررها (أثر × قابلية × سياق ضوابط)، وصف ما حدث بزمن، دليل، تقنية مرقمة، لماذا لم يُكشف أو احتُوي، توصية محددة، مالك وموعد وإعادة اختبار. نتيجة بلا توصية قابلة للتنفيذ شكوى، وتوصية بلا مالك وموعد أمنية.",
            "رتب النتائج بخطورة عمل لا بترتيب اكتشافها؛ أول نتيجة يقرأها مدير يجب أن تكون أهم قرار. واذكر نتائج إيجابية دفاعية في موضعها بلا دفن.",
          ],
          en: [
            "Each finding a card: impact title, severity and justification (impact × likelihood × control context), what happened with times, evidence, numbered technique, why not detected or contained, specific recommendation, owner, date, retest. A finding without executable recommendation is a complaint; a recommendation without owner and date is a wish.",
            "Rank findings by business severity, not discovery order; the first finding a manager reads must be the most important decision. State positive defensive results in place, not buried.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: ترتيب نتائج وهمية بخطورة وحساب درجاتها",
          en: "Safe hands-on lab: ranking fictional findings by severity",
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
            '# ترتيب نتائج تقرير وهمية: درجة خطورة = أثر × قابلية حدوث\nfindings = [\n    ("ordinary-account-to-data-server", 5, 4),\n    ("missing-mail-log-retention", 3, 3),\n    ("noisy-detection-rule", 2, 5),\n    ("forgotten-admin-group", 5, 3),\n]\nranked = sorted(findings, key=lambda f: f[1] * f[2], reverse=True)\nfor name, impact, likelihood in ranked:\n    print(f"{name}: severity={impact*likelihood} (impact={impact} likelihood={likelihood})")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) نتائج وهمية بأثر وقابلية من 1 ل5 موثقة المبرر في تقرير حقيقي. (2) فرز تنازلي بحاصل الضرب. (3-4) طباعة درجة ومكونيها حتى لا تخفي الدرجة افتراضاتها. أعلى نتيجة وصول حساب عادي لخادم بيانات بدرجة 20. درجات بلا مبرر مكتوب وسياق ضوابط أرقام زخرفية؛ وثق لماذا كل رقم.",
            en: "Line by line: (1) fictional findings with impact and likelihood 1-5, justification documented in a real report. (2) sort descending by product. (3-4) print score and components so it never hides assumptions. Top finding: ordinary account to data server at 20. Scores without written justification and control context are decorative numbers; document why each number.",
          },
          expectedOutput:
            "ordinary-account-to-data-server: severity=20 (impact=5 likelihood=4)\nforgotten-admin-group: severity=15 (impact=5 likelihood=3)\nnoisy-detection-rule: severity=10 (impact=2 likelihood=5)\nmissing-mail-log-retention: severity=9 (impact=3 likelihood=3)",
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
          ar: "جدول قرار: صياغة نتيجة لإدارة؟",
          en: "Decision table: Framing a finding for management?",
        },
        headers: {
          ar: ["الصياغة", "الحكم", "السبب"],
          en: ["Framing", "Verdict", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "T1021 نجحت في خطوة 4",
              "ضعيفة تنفيذيًا",
              "تقنية بلا أثر عمل",
            ],
            cellsEn: [
              "T1021 succeeded at step 4",
              "Weak executively",
              "Technique without business impact",
            ],
          },
          {
            cellsAr: [
              "حساب عادي بلغ بيانات وهمية بلا تنبيه",
              "قوية",
              "أثر وخطر يفهمان ويقرران",
            ],
            cellsEn: [
              "Ordinary account reached dummy data unalerted",
              "Strong",
              "Impact and risk understood and decided",
            ],
          },
          {
            cellsAr: [
              "اخترقنا كل شيء بسهولة",
              "مضخمة وغير مهنية",
              "ادعاء بلا حدود نطاق ودليل",
            ],
            cellsEn: [
              "We hacked everything easily",
              "Inflated, unprofessional",
              "Claim without scope limits and evidence",
            ],
          },
          {
            cellsAr: [
              "فجوة خطرة لكن لا تقلقوا",
              "تهوين خطر",
              "يخفي قرارًا مطلوبًا",
            ],
            cellsEn: [
              "Dangerous gap but do not worry",
              "Risk minimization",
              "Hides a required decision",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تقرير تقني فقط بلا أثر عمل",
          en: "Technical-only report without business impact",
        },
        body: {
          ar: "إدارة لا تمول أرقام تقنيات لا تفهم أثرها. ملخص تنفيذي بلغة مال وبيانات وخدمة وقرارات مطلوبة في المقدمة دائمًا.",
          en: "Management does not fund technique IDs whose impact it does not grasp. An executive summary in money, data, service, and required decisions first, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقرير واسع التوزيع ببيانات حساسة",
          en: "Widely distributed report with sensitive data",
        },
        body: {
          ar: "خريطة فجوات وبيانات حقيقية في تقرير متداول خطر بحد ذاته. تصنيف وتوزيع محدود وتشفير وبيانات وهمية وملخصات آمنة للواسع.",
          en: "A gap map and real data in a circulating report are a danger themselves. Classification, limited distribution, encryption, dummy data, safe summaries for wide audiences.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ملخص تنفيذي وهمي",
          en: "Fictional executive summary",
        },
        prompt: {
          ar: "اكتب ملخصًا تنفيذيًا من فقرة لاشتباك وهمي: هدف وخصم ونتيجة وأثر وقرارات ثلاثة بمواعيد.",
          en: "Write a one-paragraph executive summary for a fictional engagement: objective, adversary, result, impact, three decisions with dates.",
        },
        requirements: {
          ar: ["أثر عمل واضح", "ثلاثة قرارات بمواعيد"],
          en: ["Clear business impact", "Three decisions with dates"],
        },
        hint: {
          ar: "ترجم كل تقنية لأثر مال أو بيانات أو خدمة.",
          en: "Translate each technique to money, data, or service impact.",
        },
        solution: {
          language: "text",
          code: "حاكينا خصم ابتزاز إجرامي ضد شركة لوجستيات وهمية بهدف خادم تتبع وهمي.\nبلغ حساب عادي الخادم دون تنبيه، ما يعني وقتًا كافيًا لتعطيل شحنات في حادث حقيقي.\nقرارات: إرسال سجلات مصادقة مركزيًا خلال أسبوعين، تجزئة خادم تتبع خلال شهر،\nإعادة اختبار بنفسجي بعد الإصلاحين وقياس زمن اكتشاف مستهدف أقل من 15 دقيقة.",
          explanation: {
            ar: "ملخص يقرأ في دقيقة ويطلب قرارات محددة بمواعيد.",
            en: "A summary read in a minute requesting specific dated decisions.",
          },
        },
      },
      {
        title: {
          ar: "بطاقة نتيجة كاملة",
          en: "Complete finding card",
        },
        prompt: {
          ar: "اكتب بطاقة نتيجة وهمية كاملة: عنوان أثر وخطورة مبررة ودليل وتقنية وتوصية ومالك وموعد وإعادة.",
          en: "Write a complete fictional finding card: impact title, justified severity, evidence, technique, recommendation, owner, date, retest.",
        },
        requirements: {
          ar: ["كل عناصر البطاقة حاضرة", "توصية قابلة للتنفيذ"],
          en: ["All card elements present", "Executable recommendation"],
        },
        hint: {
          ar: "نتيجة بلا مالك وموعد وإعادة أمنية لا خطة.",
          en: "A finding without owner, date, retest is a wish, not a plan.",
        },
        solution: {
          language: "text",
          code: "العنوان: حساب عادي يبلغ خادم بيانات وهميًا بلا تنبيه. خطورة عالية (أثر5×قابلية4).\nدليل: سجل مختبر زمني وعلاقة جهاز جديدة. تقنية T1021. سبب: مصدر مصادقة غير مرسل.\nتوصية: إرسال مركزي وتنبيه علاقة جديدة. مالك: إدارة أنظمة. موعد: أسبوعان.\nإعادة: خطوة بنفسجية نفسها وقياس تنبيه وزمن.",
          explanation: {
            ar: "بطاقة بهذا الاكتمال تتحول لعمل مجدول قابل للمتابعة والإغلاق.",
            en: "A card this complete becomes scheduled, trackable, closable work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقرير بطبقتين: ملخص تنفيذي بأثر عمل وجسم تقني بأدلة، وحقيقة واحدة.",
      "نتائج مرتبة بخطورة مبررة وبطاقة كاملة بتوصية ومالك وموعد وإعادة.",
      "نطاق وحدود صدق وما نجح دفاعيًا يذكر بلا تضخيم أو تهوين أو لوم.",
      "تقرير وثيقة حساسة تصنف وتوزع محدودًا وتشفّر.",
    ],
    takeawaysEn: [
      "Two-layer report: executive summary in business impact, technical body with evidence, one truth.",
      "Severity-ranked findings with justified cards: recommendation, owner, date, retest.",
      "Scope, honesty limits, and defensive successes stated without inflation, minimization, or blame.",
      "The report is a sensitive document: classified, limited distribution, encrypted.",
    ],
    glossary: [
      {
        term: "Executive Summary",
        termAr: "الملخص التنفيذي",
        definition: {
          ar: "صفحة هدف ونتيجة وأثر وقرارات مطلوبة بلغة عمل للإدارة.",
          en: "One page of objective, result, impact, required decisions in business language.",
        },
      },
      {
        term: "Finding",
        termAr: "النتيجة / الملاحظة",
        definition: {
          ar: "فجوة موثقة بدليل وخطورة وتوصية ومالك وموعد وإعادة اختبار.",
          en: "A documented gap with evidence, severity, recommendation, owner, date, retest.",
        },
      },
      {
        term: "Residual Risk",
        termAr: "الخطر المتبقي",
        definition: {
          ar: "خطر يبقى بعد ضوابط وإصلاحات مخططة، يعلن للإدارة لقرار قبول أو معالجة.",
          en: "Risk remaining after controls and planned fixes, declared for accept-or-treat decision.",
        },
      },
      {
        term: "Severity",
        termAr: "الخطورة",
        definition: {
          ar: "درجة نتيجة بأثر عمل وقابلية حدوث وسياق ضوابط، بمبرر مكتوب.",
          en: "A finding's grade by business impact, likelihood, control context, written justification.",
        },
      },
      {
        term: "Technical Appendix",
        termAr: "الملحق التقني",
        definition: {
          ar: "سجل زمني وأدلة وخطوات قابلة لإعادة إنتاج وتدقيق للمدافعين.",
          en: "Timeline, evidence, reproducible auditable steps for defenders.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب نتائج تقرير وهمية: درجة خطورة = أثر × قابلية حدوث\nfindings = [\n    ("ordinary-account-to-data-server", 5, 4),\n    ("missing-mail-log-retention", 3, 3),\n    ("noisy-detection-rule", 2, 5),\n    ("forgotten-admin-group", 5, 3),\n]\nranked = sorted(findings, key=lambda f: f[1] * f[2], reverse=True)\nfor name, impact, likelihood in ranked:\n    print(f"{name}: severity={impact*likelihood} (impact={impact} likelihood={likelihood})")',
    quiz: [
      {
        questionAr: "أول ما يقرأه مدير في تقرير:",
        questionEn: "First thing a manager reads in a report:",
        optionsAr: [
          "ملخص تنفيذي بأثر وقرارات",
          "ملحق تقني، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "سجل أدوات، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "قائمة أسماء فريق، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Executive summary with impact and decisions",
          "Technical appendix, in all cases without any exception or later verification",
          "Tool log, with no need for documentation, review, measurement, or follow-up at all",
          "Team name list, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr: "قرار تمويل وأولوية يحتاج أثر عمل أولًا ودليلًا بعده.",
        explanationEn:
          "Funding and priority decisions need business impact first, evidence after.",
      },
      {
        questionAr: "خطورة نتيجة تقاس أساسًا بـ:",
        questionEn: "Finding severity is measured mainly by:",
        optionsAr: [
          "طول وصفها، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "أثر عمل وقابلية وسياق ضوابط",
          "حماس كاتبها، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "غرابة تقنية، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Description length, regardless of data source, detection state, or current response time",
          "Business impact, likelihood, control context",
          "Author enthusiasm, in all cases without any exception or later verification",
          "Technical exoticness, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr: "درجة مبررة مكتوبة لا انطباع أو استعراض.",
        explanationEn:
          "A written justified grade, not impression or showmanship.",
      },
      {
        questionAr: "توصية بلا مالك وموعد:",
        questionEn: "A recommendation without owner and date:",
        optionsAr: [
          "إعادة اختبار، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "خطة كاملة، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "أمنية لا عمل مجدول",
          "قرار إدارة، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
        ],
        optionsEn: [
          "Retest, whatever the context, scope, or potential risk level to the organization",
          "Complete plan, with no need for documentation, review, measurement, or follow-up at all",
          "A wish, not scheduled work",
          "Management decision, in all cases without any exception or later verification",
        ],
        answer: 2,
        explanationAr: "مالك وموعد وكلفة وإعادة تحول توصية لعمل قابل إغلاق.",
        explanationEn:
          "Owner, date, cost, and retest turn a recommendation into closable work.",
      },
      {
        questionAr: "تقرير اشتباك يعامل كوثيقة:",
        questionEn: "An engagement report is treated as a document that is:",
        optionsAr: [
          "عامة تنشر فورًا",
          "بلا قيمة بعد اجتماع",
          "توزع ببيانات حقيقية واسعًا",
          "حساسة تصنف وتوزع محدودًا وتشفّر",
        ],
        optionsEn: [
          "Public, published immediately",
          "Worthless after a meeting",
          "Widely distributed with real data",
          "Sensitive: classified, limited distribution, encrypted",
        ],
        answer: 3,
        explanationAr: "خريطة فجوات منظمة خطر إن تسربت كأي بيانات حساسة.",
        explanationEn:
          "An organization's gap map is a danger if leaked, like any sensitive data.",
      },
    ],
  },
  {
    slug: "remediation-guidance-retest",
    titleAr:
      "إرشاد المعالجة وإعادة الاختبار (Remediation Guidance & Retest): إغلاق الفجوات وإثباته",
    titleEn: "Remediation Guidance and Retest: Closing Gaps and Proving It",
    summaryAr:
      "معالجة بلا إعادة اختبار ادعاء إصلاح: أولويات إصلاح بحسب خطر وكلفة، حلول جذرية لا ترقيع، مالكون ومواعيد، إعادة محاكاة نفسها للتحقق، وقبول خطر موثق لما لا يصلح الآن.",
    summaryEn:
      "Remediation without retest is a fix claim: fix priorities by risk and cost, root-cause solutions not patches, owners and dates, rerunning the same emulation to verify, and documented risk acceptance for what is not fixed now.",
    duration: "75 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "تحليل سبب جذري وتصميم إصلاحات طبقات لكل نتيجة.",
      "ترتيب معالجة بخطر وكلفة ومالك وموعد وخطر متبقٍ.",
      "إعادة اختبار عادلة وإغلاق أو إعادة فتح بلا لوم.",
      "توثيق قبول خطر موقع منتهٍ بضوابط تعويضية.",
    ],
    objectivesEn: [
      "Analyze root cause and design layered fixes per finding.",
      "Rank remediation by risk, cost, owner, date, residual risk.",
      "Fair retesting with closure or reopening without blame.",
      "Document signed expiring risk acceptance with compensating controls.",
    ],
    explanationAr: [
      "المعالجة (Remediation) إغلاق فجوة كشفها اشتباك بإصلاح سببها الجذري، لا إخفاء عرضها. فجوة «حساب عادي بلغ خادم بيانات» سببها قد يكون تجزئة غائبة ومصدر مصادقة غير مرسل وصلاحية مفرطة معًا؛ إصلاح واحد سطحي كحظر حساب بعينه يترك الطريق لغيره. إرشاد معالجة جيد يحدد لكل نتيجة: سبب جذري، إصلاحات طبقات (منع وكشف واستجابة)، مالك، موعد، كلفة تقريبية، وخطر متبقٍ بعد إصلاح. أولوية بأثر خطر وكلفة وزمن: إصلاح رخيص يغلق طرقًا كثيرة يسبق مشروعًا ضخمًا يغلق طريقًا واحدًا.",
      "إعادة الاختبار (Retest) إعادة محاكاة الخطوة نفسها بالطريقة نفسها بعد إصلاح، في مختبر أو نطاق مصرح، لقياس هل ولد تنبيه أو انقطع طريق فعلًا. بلا إعادة، إصلاحات كثيرة وهمية: قاعدة كتبت ولم تنطلق، تجزئة رسمت ولم تطبق على تدفق، صلاحية قلصت وعادت بعملية آلية. نتيجة إعادة توثق بتاريخ ودليل وتحدث مصفوفة تغطية وسجل إصلاحات حتى إغلاق. فشل إعادة ليس إحراجًا بل معلومة مبكرة رخيصة مقارنة بحادث حقيقي.",
      "ما لا يصلح الآن لقرار عمل أو كلفة يوثق قبول خطر (Risk Acceptance): فجوة معروفة، أثر محتمل، ضوابط تعويضية مؤقتة، صاحب قرار موقع، وتاريخ مراجعة ينتهي عنده القبول. قبول صامت بلا وثيقة وتاريخ إهمال متنكر. ومتابعة معالجة دورية باجتماع قصير وسجل واحد يمنعان موت توصيات تقرير في درج. قيمة فريق أحمر تقاس بفجوات أغلقت وأثبتت، لا بفجوات اكتشفت فقط.",
    ],
    explanationEn: [
      "Remediation closes an engagement-discovered gap by fixing its root cause, not hiding its symptom. A gap 'ordinary account reached data server' may root in absent segmentation, non-forwarding auth source, and excess privilege together; one superficial fix like blocking that specific account leaves the path for others. Good remediation guidance defines per finding: root cause, layered fixes (prevent, detect, respond), owner, date, approximate cost, residual risk after fixing. Priority by risk impact, cost, and time: a cheap fix closing many paths precedes a huge project closing one.",
      "Retest reruns the same emulation step the same way after fixing, in a lab or authorized scope, measuring whether an alert was born or a path truly cut. Without retest, many fixes are illusory: a rule written never firing, segmentation drawn never applied to a flow, privilege reduced then restored by automation. Retest results are documented with date and evidence, updating coverage matrix and fix log to closure. A failed retest is not embarrassment but cheap early information compared with a real incident.",
      "What is not fixed now for business or cost decision is documented risk acceptance: known gap, potential impact, temporary compensating controls, signed decision-maker, and a review date where acceptance expires. Silent acceptance without document and date is disguised neglect. Periodic remediation follow-up with a short meeting and one log prevents report recommendations dying in a drawer. A red team's value is measured by gaps closed and proven, not only gaps discovered.",
    ],
    sections: [
      {
        title: {
          ar: "سبب جذري وإصلاح طبقات",
          en: "Root cause and layered fixes",
        },
        paragraphs: {
          ar: [
            "لكل نتيجة اسأل لماذا خمس مرات حتى تصل لسبب نظامي: لماذا بلغ حساب خادمًا؟ لا تجزئة. لماذا لا تجزئة؟ شبكة نمت بلا تصميم مناطق. لماذا لم نرَ؟ مصدر مصادقة لا يرسل. إصلاحات طبقات: منع بالتجزئة وأقل صلاحية، كشف بتنبيه علاقة جديدة، استجابة بإجراء احتواء حساب موثق. طبقة واحدة تفشل يومًا؛ طبقات معًا تصمد.",
            "وثق خطرًا متبقيًا بعد إصلاحات بصدق؛ لا إصلاح يلغي خطرًا كاملًا، وإدارة تقرر قبول متبقٍ بعين مفتوحة.",
          ],
          en: [
            "Per finding ask why five times to a systemic cause: why did an account reach a server? No segmentation. Why no segmentation? Network grew without zone design. Why did we not see? Auth source not forwarding. Layered fixes: prevent with segmentation and least privilege, detect with new-relationship alert, respond with documented account-containment procedure. One layer fails someday; layers together endure.",
            "Document residual risk after fixes honestly; no fix eliminates risk completely, and management decides accepting the remainder with open eyes.",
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
          ar: "إعادة اختبار عادلة قابلة للمقارنة",
          en: "Fair, comparable retesting",
        },
        paragraphs: {
          ar: [
            "أعد الخطوة نفسها بظروف نفسها قدر الإمكان: تقنية وحساب وهمي وجهاز مختبر وقياس ظهور وتنبيه وزمن. تغيير كل شيء ثم ادعاء تحسن مقارنة باطلة. إن تغير سياق مشروع — مصدر جديد أو تجزئة — وثقه وافسر أثره. نتيجة إعادة تدخل مصفوفة تغطية بتاريخ جديد، وفشلها يعيد فتح بند إصلاح بمالك وموعد جديدين بلا لوم.",
            "جدول إعادة اختبار عند كتابة توصية لا بعد نسيانها؛ موعد إعادة جزء من خطة إصلاح لا فكرة لاحقة.",
          ],
          en: [
            "Rerun the same step under the same conditions as far as possible: technique, fictional account, lab machine, measuring appearance, alert, time. Changing everything then claiming improvement is invalid comparison. If context legitimately changed — new source or segmentation — document and interpret its effect. Retest results enter the coverage matrix with a new date; failure reopens the fix item with new owner and date, without blame.",
            "Schedule retest when writing the recommendation, not after forgetting it; a retest date is part of the fix plan, not a later idea.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: تتبع إصلاحات وإعادة اختبار وحساب إغلاقها",
          en: "Safe hands-on lab: tracking fixes and retests and closure rate",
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
            '# تتبع معالجة وهمية: إصلاح وإعادة اختبار وحالة إغلاق لكل فجوة\nfixes = [\n    ("auth-log-forwarding", True, True),    # أصلح وأعيد ونجح: مغلق\n    ("segmentation-data-zone", True, False),# أصلح وأعيد وفشل: يعاد فتحه\n    ("noisy-rule-tuning", False, False),    # لم يصلح بعد\n    ("forgotten-group-removal", True, True),\n]\nfor name, fixed, retest_pass in fixes:\n    state = "closed" if fixed and retest_pass else ("reopen" if fixed else "open")\n    print(f"{name}: fixed={fixed} retest_pass={retest_pass} -> {state}")\nclosed = sum(1 for _, f, r in fixes if f and r)\nprint(f"closure_rate={closed}/{len(fixes)} ({closed/len(fixes):.0%})")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) إصلاحات وهمية بحالتي تنفيذ وإعادة اختبار. (2-4) تصنيف: مغلق إن أصلح ونجحت إعادة، يعاد فتحه إن أصلح وفشلت، مفتوح إن لم يصلح. (5) عدّ مغلق. (6) نسبة إغلاق 2 من 4 أي 50%. إصلاح بلا إعادة ناجحة لا يعد مغلقًا في حساب صادق.",
            en: "Line by line: (1) fictional fixes with implemented and retest states. (2-4) classify: closed if fixed and retest passed, reopen if fixed and failed, open if unfixed. (5) count closed. (6) closure rate 2 of 4, 50%. A fix without successful retest is not closed in honest accounting.",
          },
          expectedOutput:
            "auth-log-forwarding: fixed=True retest_pass=True -> closed\nsegmentation-data-zone: fixed=True retest_pass=False -> reopen\nnoisy-rule-tuning: fixed=False retest_pass=False -> open\nforgotten-group-removal: fixed=True retest_pass=True -> closed\nclosure_rate=2/4 (50%)",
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
          ar: "جدول قرار: حالة إصلاح ظهرت: حكمك؟",
          en: "Decision table: A fix state appeared: your verdict?",
        },
        headers: {
          ar: ["الحالة", "الحكم", "السبب"],
          en: ["State", "Verdict", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أصلح ونجحت إعادة اختبار موثقة",
              "مغلق وتحديث مصفوفة",
              "إثبات عملي بتاريخ ودليل",
            ],
            cellsEn: [
              "Fixed, documented retest passed",
              "Closed, update matrix",
              "Practical proof with date and evidence",
            ],
          },
          {
            cellsAr: [
              "أصلح وفشلت إعادة اختبار",
              "يعاد فتحه بمالك وموعد جديدين",
              "إصلاح لم يغلق طريقًا فعليًا",
            ],
            cellsEn: [
              "Fixed, retest failed",
              "Reopen with new owner and date",
              "Fix did not actually close path",
            ],
          },
          {
            cellsAr: [
              "وعد إصلاح بلا موعد",
              "مفتوح ومتابعة قيادة",
              "أمنية لا خطة",
            ],
            cellsEn: [
              "Fix promise without date",
              "Open, leadership follow-up",
              "Wish, not plan",
            ],
          },
          {
            cellsAr: [
              "فجوة مؤجلة بقبول خطر موقع ومراجعة",
              "مقبولة مؤقتًا بضوابط تعويضية",
              "قرار موثق منتهي بتاريخ",
            ],
            cellsEn: [
              "Gap deferred with signed risk acceptance and review",
              "Temporarily accepted with compensating controls",
              "Documented decision expiring by date",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إصلاح عرض لا سبب جذري",
          en: "Fixing symptom, not root cause",
        },
        body: {
          ar: "حظر حساب بعينه يترك طريقًا لغيره. اسأل لماذا حتى سبب نظامي وأصلح طبقات منع وكشف واستجابة معًا.",
          en: "Blocking one specific account leaves the path for others. Ask why to a systemic cause and fix prevent, detect, respond layers together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إغلاق بلا إعادة اختبار",
          en: "Closure without retest",
        },
        body: {
          ar: "قاعدة أو تجزئة أو تقليص صلاحية بلا إعادة محاكاة ادعاء. أعد الخطوة نفسها ووثق نتيجة وتاريخًا قبل أي إغلاق.",
          en: "A rule, segmentation, or privilege reduction without rerun emulation is a claim. Rerun the same step and document result and date before any closure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة معالجة ثلاث نتائج",
          en: "Three-finding remediation plan",
        },
        prompt: {
          ar: "اكتب خطة معالجة لثلاث نتائج وهمية: سبب جذري وإصلاحات طبقات ومالك وموعد وكلفة وإعادة وخطر متبقٍ.",
          en: "Write a remediation plan for three fictional findings: root cause, layered fixes, owner, date, cost, retest, residual risk.",
        },
        requirements: {
          ar: ["ثلاث نتائج كاملة العناصر", "أولوية مبررة بخطر وكلفة"],
          en: [
            "Three findings, complete elements",
            "Priority justified by risk and cost",
          ],
        },
        hint: {
          ar: "إصلاح رخيص يغلق طرقًا كثيرة يسبق مشروعًا ضخمًا ضيقًا.",
          en: "A cheap fix closing many paths precedes a huge narrow project.",
        },
        solution: {
          language: "text",
          code: "1) مصدر مصادقة لا يرسل: سبب غياب تجميع مركزي. إصلاح إرسال وتنبيه علاقة.\nمالك أنظمة، أسبوعان، كلفة منخفضة، إعادة خطوة T1021. أولوية قصوى.\n2) لا تجزئة بيانات: تصميم مناطق وحظر افتراضي. مالك شبكات، شهر، كلفة متوسطة.\n3) قاعدة صاخبة: ضبط سياق وإعادة اختبار. مالك كشف، أسبوع. خطر متبقٍ موثق لكل بند.",
          explanation: {
            ar: "خطة بأولوية ومالك وإعادة تحول تقريرًا لتحسين مقاس.",
            en: "A plan with priority, owner, and retest turns a report into measured improvement.",
          },
        },
      },
      {
        title: {
          ar: "قبول خطر موثق",
          en: "Documented risk acceptance",
        },
        prompt: {
          ar: "اكتب وثيقة قبول خطر وهمية: فجوة وأثر وضوابط تعويضية وصاحب قرار وتاريخ مراجعة.",
          en: "Write a fictional risk-acceptance document: gap, impact, compensating controls, decision-maker, review date.",
        },
        requirements: {
          ar: ["كل عناصر القبول حاضرة", "تاريخ مراجعة منتهٍ واضح"],
          en: ["All acceptance elements present", "Clear expiring review date"],
        },
        hint: {
          ar: "قبول بلا تاريخ مراجعة إهمال متنكر.",
          en: "Acceptance without review date is disguised neglect.",
        },
        solution: {
          language: "text",
          code: "فجوة: تجزئة خادم قديم مؤجلة لاستبداله بعد 3 أشهر.\nأثر محتمل: حركة جانبية لبيانات وهمية النطاق. ضوابط تعويضية: مراقبة علاقات وتنبيه فوري وعزل حسابات.\nصاحب قرار: مدير تقنية معلومات موقع. مراجعة وانتهاء قبول: بعد 3 أشهر أو عند حادث، أيهما أول.",
          explanation: {
            ar: "قبول موقع منتهٍ بضوابط تعويضية قرار إدارة لا نسيان فريق.",
            en: "Signed expiring acceptance with compensating controls is a management decision, not team forgetting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معالجة سبب جذري بطبقات منع وكشف واستجابة، لا ترقيع عرض.",
      "إعادة اختبار الخطوة نفسها شرط إغلاق صادق بتاريخ ودليل.",
      "أولوية بخطر وكلفة وزمن ومالك وموعد وخطر متبقٍ معلن.",
      "قبول خطر موقع بضوابط تعويضية وتاريخ مراجعة منتهٍ.",
    ],
    takeawaysEn: [
      "Remediate root cause with prevent, detect, respond layers, not symptom patches.",
      "Retesting the same step conditions honest closure with date and evidence.",
      "Priority by risk, cost, time, with owner, date, declared residual risk.",
      "Signed risk acceptance with compensating controls and expiring review date.",
    ],
    glossary: [
      {
        term: "Remediation",
        termAr: "المعالجة",
        definition: {
          ar: "إغلاق فجوة بإصلاح سببها الجذري بطبقات منع وكشف واستجابة.",
          en: "Closing a gap by fixing root cause with prevent, detect, respond layers.",
        },
      },
      {
        term: "Retest",
        termAr: "إعادة الاختبار",
        definition: {
          ar: "إعادة محاكاة الخطوة نفسها بعد إصلاح لإثبات إغلاق فعلي.",
          en: "Rerunning the same emulation step after fixing to prove actual closure.",
        },
      },
      {
        term: "Root Cause",
        termAr: "السبب الجذري",
        definition: {
          ar: "سبب نظامي عميق يولد فجوة، إصلاحه يغلق طرقًا متعددة.",
          en: "A deep systemic cause generating a gap; fixing it closes multiple paths.",
        },
      },
      {
        term: "Risk Acceptance",
        termAr: "قبول الخطر",
        definition: {
          ar: "قرار موقع بتحمل فجوة مؤقتًا بضوابط تعويضية وتاريخ مراجعة.",
          en: "A signed decision bearing a gap temporarily with compensating controls and review date.",
        },
      },
      {
        term: "Compensating Control",
        termAr: "الضابط التعويضي",
        definition: {
          ar: "إجراء مؤقت يخفف خطر فجوة لا تصلح الآن حتى إصلاحها.",
          en: "A temporary measure reducing risk of a gap not fixed now until remediation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تتبع معالجة وهمية: إصلاح وإعادة اختبار وحالة إغلاق لكل فجوة\nfixes = [\n    ("auth-log-forwarding", True, True),    # أصلح وأعيد ونجح: مغلق\n    ("segmentation-data-zone", True, False),# أصلح وأعيد وفشل: يعاد فتحه\n    ("noisy-rule-tuning", False, False),    # لم يصلح بعد\n    ("forgotten-group-removal", True, True),\n]\nfor name, fixed, retest_pass in fixes:\n    state = "closed" if fixed and retest_pass else ("reopen" if fixed else "open")\n    print(f"{name}: fixed={fixed} retest_pass={retest_pass} -> {state}")\nclosed = sum(1 for _, f, r in fixes if f and r)\nprint(f"closure_rate={closed}/{len(fixes)} ({closed/len(fixes):.0%})")',
    quiz: [
      {
        questionAr: "إصلاح يعد مغلقًا عندما:",
        questionEn: "A fix counts closed when:",
        optionsAr: [
          "أصلح ونجحت إعادة اختبار موثقة",
          "كتب في تقرير",
          "مر شهر",
          "وُعد به",
        ],
        optionsEn: [
          "Fixed and documented retest passed",
          "Written in a report",
          "A month passed",
          "Promised",
        ],
        answer: 0,
        explanationAr: "إثبات عملي بإعادة الخطوة نفسها شرط إغلاق صادق.",
        explanationEn:
          "Practical proof rerunning the same step conditions honest closure.",
      },
      {
        questionAr: "حظر حساب بعينه دون سبب جذري:",
        questionEn: "Blocking one account without root cause:",
        optionsAr: [
          "قبول خطر، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "ترقيع عرض يترك طريقًا لغيره",
          "معالجة كاملة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "تجزئة، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Risk acceptance, in all cases without any exception or later verification",
          "Symptom patch leaving path for others",
          "Complete remediation, whatever the context, scope, or potential risk level to the organization",
          "Segmentation, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "سبب نظامي كغياب تجزئة أو صلاحية مفرطة يولد طرقًا جديدة.",
        explanationEn:
          "A systemic cause like absent segmentation or excess privilege generates new paths.",
      },
      {
        questionAr: "قبول خطر صحيح يحتاج:",
        questionEn: "Valid risk acceptance needs:",
        optionsAr: [
          "صمتًا جماعيًا، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "نسيان تقرير، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "توقيع صاحب قرار وضوابط تعويضية وتاريخ مراجعة",
          "إخفاء فجوة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Collective silence, with no need for documentation, review, measurement, or follow-up at all",
          "Forgetting the report, in all cases without any exception or later verification",
          "Signed decision-maker, compensating controls, review date",
          "Hiding the gap, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "قرار موثق منتهٍ لا إهمال متنكر بلا تاريخ.",
        explanationEn:
          "A documented expiring decision, not disguised dateless neglect.",
      },
      {
        questionAr: "فشل إعادة اختبار يعني:",
        questionEn: "A failed retest means:",
        optionsAr: [
          "نجاح إصلاح، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "إغلاق فوري، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "إحراج يجب إخفاؤه، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "معلومة مبكرة رخيصة يعاد فتح بند بها",
        ],
        optionsEn: [
          "Fix success, whatever the context, scope, or potential risk level to the organization",
          "Immediate closure, with no need for documentation, review, measurement, or follow-up at all",
          "Embarrassment to hide, regardless of data source, detection state, or current response time",
          "Cheap early information reopening the item",
        ],
        answer: 3,
        explanationAr: "اكتشاف إصلاح وهمي بمحاكاة أرخص من اكتشافه بحادث.",
        explanationEn:
          "Discovering an illusory fix by emulation is cheaper than by incident.",
      },
    ],
  },
];
