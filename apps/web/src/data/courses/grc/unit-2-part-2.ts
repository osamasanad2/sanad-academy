import type { CourseLesson } from "@/data/course-types";

export const grcUnit2LessonsPart2: CourseLesson[] = [
  {
    slug: "nist-csf-2-functions-profiles",
    titleAr:
      "إطار NIST للأمن السيبراني CSF 2.0: الوظائف الست والملفات التعريفية",
    titleEn: "NIST Cybersecurity Framework CSF 2.0: Six Functions and Profiles",
    summaryAr:
      "إطار NIST CSF 2.0 ينظم الأمن في ست وظائف: الحوكمة (Govern) والتحديد (Identify) والحماية (Protect) والكشف (Detect) والاستجابة (Respond) والاستعادة (Recover). في هذا الدرس تبني ملفًا تعريفيًا حاليًا ومستهدفًا لمتجر نور، وتفهم فئات كل وظيفة بلغة عمل، وتستخدم الإطار لغة مشتركة مع الإدارة والعملاء لا قائمة فحص جامدة.",
    summaryEn:
      "NIST CSF 2.0 organizes security into six functions: Govern, Identify, Protect, Detect, Respond, and Recover. In this lesson you build current and target profiles for Noor Store, understand each function's categories in business language, and use the framework as a shared language with management and customers, not a rigid checklist.",
    duration: "80 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: ["دروس الضوابط وISO 27001 وسجل مخاطر الوحدة الأولى."],
    prerequisitesEn: [
      "Controls and ISO 27001 lessons and the unit-one risk register.",
    ],
    objectivesAr: [
      "تسمية وظائف CSF الست وسؤال كل وظيفة بلغة عمل بسيطة.",
      "ربط مخاطر وضوابط متجر نور الحالية بالوظائف الست.",
      "بناء ملف حالي ومستهدف وفجوات مرتبة أولوية بكلفة تقريبية.",
      "شرح أن CSF إطار تنظيم واتصال لا شهادة ولا قائمة إلزامية حرفية.",
      "استخدام الوظائف في تقرير إدارة من صفحة واحدة.",
    ],
    objectivesEn: [
      "Name the six CSF functions and each one's question in plain business language.",
      "Map Noor Store's current risks and controls to the six functions.",
      "Build current and target profiles with prioritized gaps and rough cost.",
      "Explain CSF as an organizing and communication framework, not a certificate or literal mandate.",
      "Use the functions in a one-page management report.",
    ],
    explanationAr: [
      "إطار الأمن السيبراني من المعهد الوطني الأمريكي للمعايير والتقنية (NIST Cybersecurity Framework — CSF) في إصداره 2.0 ينظم برنامج أمن كاملًا في ست وظائف بلغة يفهمها مدير غير تقني. الحوكمة (Govern — GV) أضيفت صريحة في 2.0: استراتيجية وسياسات وأدوار وشهية مخاطر وسلسلة إمداد — كل ما بنيناه في الوحدة الأولى. التحديد (Identify — ID): ماذا عندنا وما مخاطرنا؟ أصول وتقييم مخاطر وتحسين. الحماية (Protect — PR): منع الحوادث بوصول وتدريب وحماية بيانات وصيانة. الكشف (Detect — DE): رؤية الحوادث بمراقبة وتحليل. الاستجابة (Respond — RS): إدارة حادث وقع واحتواؤه وإبلاغه. الاستعادة (Recover — RC): عودة العمل والتعلم والتواصل بعدها.",
      "تحت كل وظيفة فئات وفئات فرعية بصيغة نتائج لا أدوات: «هويات وبيانات اعتماد تُدار» نتيجة، وMFA وسيلة واحدة لتحقيقها. هذا مقصود: CSF يقول ماذا يجب أن يتحقق ويترك كيف لشركتك وحجمها وأدواتها، لذلك يصلح متجرًا صغيرًا وبنكًا ضخمًا بلغة واحدة. ليس شهادة تُمنح ولا قانونًا بذاته؛ قيمته لغة مشتركة وخريطة تنظيم تقارن بها حالك وهدفك وتتواصل مع إدارة وعملاء وموردين.",
      "الملف التعريفي (Profile) صورة نتائجك في الوظائف: ملف حالي (Current Profile) أين نحن اليوم بصدق، وملف مستهدف (Target Profile) أين نريد بعد سنة بما يناسب مخاطرنا ومواردنا، والفجوة بينهما خطة عمل مرتبة. متجر نور حاليًا: حوكمة وتحديد وحماية متوسطة بفضل الوحدة الأولى، وكشف ضعيف (مراجعة سجلات أسبوعية فقط)، واستجابة واستعادة جزئيتان (نسخ مختبرة بلا خطة حادث مكتوبة). مستهدف سنة: كشف بتنبيهات آلية أساسية، وخطة استجابة مكتوبة ومتمرّن عليها، واستعادة موثقة بزمن مستهدف. فجوات مرتبة بكلفة وأثر لا أمنيات متساوية.",
    ],
    explanationEn: [
      "The NIST Cybersecurity Framework (CSF) version 2.0 organizes a whole security program into six functions in language a non-technical manager understands. Govern (GV), made explicit in 2.0: strategy, policies, roles, risk appetite, supply chain — everything we built in unit one. Identify (ID): what do we have and what are our risks? Assets, risk assessment, improvement. Protect (PR): prevent incidents with access, training, data protection, maintenance. Detect (DE): see incidents through monitoring and analysis. Respond (RS): manage an incident that happened, contain and report it. Recover (RC): restore operations, learn, and communicate afterwards.",
      "Under each function sit categories and subcategories phrased as outcomes, not tools: 'identities and credentials are managed' is an outcome; MFA is one means to achieve it. This is deliberate: CSF says what must be achieved and leaves how to your company, size, and tools, so it fits a small store and a huge bank in one language. It is not a granted certificate nor a law by itself; its value is shared language and an organizing map to compare current and target and communicate with management, customers, and suppliers.",
      "A profile pictures your outcomes across functions: a current profile — where we honestly are today; a target profile — where we want to be in a year given risks and resources; and the gap between them is a prioritized work plan. Noor Store today: govern, identify, protect medium thanks to unit one; detect weak (weekly log review only); respond and recover partial (tested backups, no written incident plan). One-year target: basic automated alerting for detect, a written exercised response plan, documented recovery with a time objective. Gaps ranked by cost and impact, not equal wishes.",
    ],
    sections: [
      {
        title: {
          ar: "وظائف ست بأسئلة عمل لا مصطلحات",
          en: "Six functions as business questions, not jargon",
        },
        paragraphs: {
          ar: [
            "اسأل بلسان المالكة: من يقرر ويتحمل؟ حوكمة. ماذا عندنا وما يهددنا؟ تحديد. كيف نمنع؟ حماية. كيف نرى إن حدث؟ كشف. ماذا نفعل حين يحدث؟ استجابة. كيف نعود ونتعلم؟ استعادة. أي برنامج أمن يجيب الأسئلة الستة بتوازن؛ برنامج حماية فقط بلا كشف واستجابة واستعادة ينكسر عند أول حادث ناجح، وكل حماية تُخترق يومًا ما بدرجة ما.",
            "اربط ضوابطك الحالية: MFA حماية، جرد أصول تحديد، سياسة وسجل مخاطر حوكمة وتحديد، مراجعة سجلات كشف، نسخ واستعادة استعادة. الفراغات على الخريطة هي خطتك القادمة بلا بحث طويل.",
          ],
          en: [
            "Ask in the owner's tongue: who decides and bears? Govern. What do we have and what threatens us? Identify. How do we prevent? Protect. How do we see if it happens? Detect. What do we do when it happens? Respond. How do we return and learn? Recover. Any security program answers all six in balance; a protect-only program with no detect, respond, recover breaks at the first successful incident — and every protection is someday breached to some degree.",
            "Map your current controls: MFA is protect, asset inventory identify, policy and risk register govern and identify, log review detect, backup and restore recover. Blanks on the map are your next plan without long searching.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# خريطة متجر نور على وظائف CSF 2.0 الست: حالي ومستهدف وفجوة\nfunction,current,target,gap_action\nGV Govern,Medium,Medium-High,Quarterly owner risk review formalized\nID Identify,Medium,Medium-High,Quarterly asset hunt for shadow IT\nPR Protect,Medium,High,MFA all staff; patch SLA 95%\nDE Detect,Weak,Medium,Automated alerts on admin logins\nRS Respond,Weak,Medium,Written incident plan + tabletop exercise\nRC Recover,Partial,Medium-High,Documented RTO; restore test evidence",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة ملف حالي ومستهدف وفجوة. (3-8) ست وظائف بحالة صادقة وهدف سنة وإجراء فجوة واحد لكل وظيفة؛ الكشف والاستجابة أضعفنا فأولويتنا القادمة.",
            en: "Line by line: (1) comment. (2) current, target, gap columns. (3-8) six functions with honest state, one-year target, one gap action each; detect and respond are our weakest, hence next priority.",
          },
          expectedOutput: "6 functions mapped; weakest: DE Detect, RS Respond",
        },
      },
      {
        title: {
          ar: "ملف حالي ومستهدف: فجوات مرتبة بكلفة وأثر",
          en: "Current and target profiles: gaps ranked by cost and impact",
        },
        paragraphs: {
          ar: [
            "لا تستهدف «عالي» في كل شيء؛ موارد شركة صغيرة محدودة والمخاطر متفاوتة. رتّب الفجوات بأثرها على مخاطر حمراء وكلفتها: تنبيهات دخول إدارة آلية كلفة منخفضة وأثر كشف عالٍ، خطة استجابة مكتوبة وتمرين طاولة (Tabletop Exercise: محاكاة نقاشية لحادث) كلفة وقت فقط وأثر استجابة كبير، أداة مراقبة مؤسسية غالية تؤجل. ملف مستهدف واقعي بسنة واحدة خير من ملف مثالي لا يتحقق.",
            "مستويات تنظيمية وصفية في CSF تساعد حوار النضج لكنها ليست درجات شهادة؛ لا تطارد رقمًا بل نتائج تخفض مخاطر سجلك.",
          ],
          en: [
            "Do not target 'high' everywhere; a small company's resources are limited and risks unequal. Rank gaps by impact on red risks and cost: automated admin-login alerts are low cost, high detect impact; a written response plan and tabletop exercise (a discussion simulation of an incident) cost only time with large respond impact; an expensive enterprise monitoring tool is deferred. A realistic one-year target profile beats a perfect profile never achieved.",
            "CSF's descriptive organizational tiers aid maturity dialogue but are not certificate grades; chase outcomes reducing your register risks, not a number.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي وظيفة يخدمها هذا الإجراء؟",
            en: "Decision: which function does this action serve?",
          },
          headers: {
            ar: ["الإجراء", "الوظيفة", "لماذا"],
            en: ["Action", "Function", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "اعتماد شهية مخاطر وسياسة أمن من المالكة",
                "حوكمة GV",
                "قرار ومساءلة أعلى مستوى",
              ],
              cellsEn: [
                "Owner approves risk appetite and security policy",
                "Govern GV",
                "Top-level decision and accountability",
              ],
            },
            {
              cellsAr: [
                "جرد أصول وبحث تقنية ظل ربع سنوي",
                "تحديد ID",
                "معرفة ما عندنا ومخاطره",
              ],
              cellsEn: [
                "Quarterly asset inventory and shadow-IT hunt",
                "Identify ID",
                "Knowing what we have and its risks",
              ],
            },
            {
              cellsAr: [
                "تنبيه آلي عند دخول إدارة من بلد غريب",
                "كشف DE",
                "رؤية حدث محتمل بسرعة",
              ],
              cellsEn: [
                "Automated alert on admin login from a strange country",
                "Detect DE",
                "Seeing a possible event fast",
              ],
            },
            {
              cellsAr: [
                "عزل حساب مخترق وإبلاغ العملاء المتأثرين",
                "استجابة RS",
                "إدارة حادث وقع واحتواؤه",
              ],
              cellsEn: [
                "Isolate a compromised account and notify affected customers",
                "Respond RS",
                "Managing and containing an occurred incident",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: CSF لغة اجتماع إدارة مثالية",
            en: "Tip: CSF is ideal management-meeting language",
          },
          body: {
            ar: "ست وظائف بأسئلة عمل تختصر برنامجًا كاملًا في صفحة تفهمها المالكة وتقرر مواردها، بينما تفاصيل الضوابط في سجلاتك وجداول ربطك.",
            en: "Six functions as business questions compress a whole program into a page the owner understands and funds, while control detail lives in your registers and mapping tables.",
          },
        },
      },
      {
        title: {
          ar: "CSF مع ISO وCIS: خريطة لا منافس",
          en: "CSF with ISO and CIS: a map, not a rival",
        },
        paragraphs: {
          ar: [
            "لا تختار بين CSF وISO وCIS كفرق رياضية؛ أدوارها مختلفة وتتكامل بالربط الذي تعلمته. CSF خريطة تنظيم واتصال بست وظائف، وISO 27001 منظومة إدارة وشهادة محتملة، وCIS ضوابط عملية مرتبة. متجر نور يستخدم CSF لتقرير المالكة وملفي حالي ومستهدف، وCIS لاختيار ضوابط حماية عملية، وروح ISO لسياساته وسجله ومراجعاته، وجدول ربط واحد يصلها كلها بدليل واحد.",
            "حين يطلب عميل إطارًا بعينه، ترجم ملفك الحالي إليه بالربط وابنِ الفجوات فقط؛ لا تبدأ برنامجًا موازيًا من صفر لكل طلب.",
          ],
          en: [
            "Do not choose among CSF, ISO, and CIS like sports teams; their roles differ and they integrate through the mapping you learned. CSF is an organizing and communication map of six functions, ISO 27001 a management system and possible certificate, CIS prioritized practical controls. Noor Store uses CSF for the owner report and current/target profiles, CIS to choose practical protect controls, ISO's spirit for policies, register, and reviews, and one mapping table connecting them all with single evidence.",
            "When a customer demands a specific framework, translate your current profile to it by mapping and build only gaps; never start a parallel program from zero per request.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فجوات ملف متجر نور مرتبة بأولوية بسيطة: أثر ناقص كلفة\n# كل فجوة: الاسم، الوظيفة، أثر 1-5، كلفة 1-5 (الأقل أرخص)\ngaps = [\n    ('Admin login alerts', 'DE', 5, 1),\n    ('Incident plan + tabletop', 'RS', 5, 1),\n    ('MFA all staff', 'PR', 4, 2),\n    ('Enterprise SIEM', 'DE', 4, 5),\n]\nfor name, fn, impact, cost in sorted(gaps, key=lambda g: -(g[2]-g[3])):\n    print(f'{fn} {name}: priority={impact-cost}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) تعليقات تشرح النموذج. (3-8) أربع فجوات بأثر وكلفة. (9) ترتيب تنازلي بأولوية أثر ناقص كلفة. (10) طباعة مرتبة؛ تنبيهات وخطة استجابة أولًا، وSIEM غالٍ أخيرًا رغم فائدته.",
            en: "Line by line: (1-2) comments explaining the model. (3-8) four gaps with impact and cost. (9) sort descending by impact-minus-cost priority. (10) print ranked; alerts and response plan first, expensive SIEM last despite its value.",
          },
          expectedOutput:
            "DE Admin login alerts: priority=4\nRS Incident plan + tabletop: priority=4\nPR MFA all staff: priority=2\nDE Enterprise SIEM: priority=-1",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: CSF شهادة أو قانون ملزم بذاته",
          en: "Mistake: CSF is a certificate or binding law by itself",
        },
        body: {
          ar: "CSF إطار تنظيم واتصال طوعي غالبًا؛ قد يفرضه عقد أو جهة، لكنه بذاته لا يمنح شهادة ولا يغني عن قانون منطبق.",
          en: "CSF is mostly a voluntary organizing and communication framework; a contract or authority may impose it, but alone it grants no certificate and replaces no applicable law.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استهداف عالٍ في الوظائف الست كلها فورًا",
          en: "Mistake: targeting high in all six functions immediately",
        },
        body: {
          ar: "موارد محدودة ومخاطر متفاوتة؛ ملف مستهدف واقعي بسنة وفجوات مرتبة بأثر وكلفة أصدق وأنجح.",
          en: "Limited resources, unequal risks; a realistic one-year target with gaps ranked by impact and cost is honester and more successful.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حماية قوية بلا كشف واستجابة واستعادة",
          en: "Mistake: strong protect with no detect, respond, recover",
        },
        body: {
          ar: "كل حماية تُخترق بدرجة ما يومًا؛ من لا يرى ولا يستجيب ولا يستعيد يخسر أضعافًا. وازن الوظائف الست.",
          en: "Every protection is someday breached to some degree; who cannot see, respond, or recover loses multiples. Balance the six functions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملف حالي ومستهدف لشركة صغيرة",
          en: "Exercise: current and target profile for a small company",
        },
        prompt: {
          ar: "لشركة تختارها أو متجر نور اكتب ملفًا حاليًا ومستهدفًا للوظائف الست بحالة صادقة وإجراء فجوة واحد لكل وظيفة، ورتب الفجوات بأثر وكلفة.",
          en: "For a company of your choice or Noor Store, write current and target profiles for the six functions with honest state and one gap action each, ranking gaps by impact and cost.",
        },
        requirements: {
          ar: [
            "ست وظائف بحالي ومستهدف وفجوة.",
            "أضعف وظيفتين مشخصتان بأدلة لا انطباع.",
            "ترتيب فجوات بأثر وكلفة صريحين.",
          ],
          en: [
            "Six functions with current, target, gap.",
            "Two weakest functions diagnosed with evidence, not impression.",
            "Gaps ranked with explicit impact and cost.",
          ],
        },
        hint: {
          ar: "اسأل أسئلة الوظائف الست بلسان مالك الشركة.",
          en: "Ask the six function questions in the owner's tongue.",
        },
        solution: {
          language: "csv",
          code: "function,current,target,gap_action\nDE Detect,Weak,Medium,Automated admin-login alerts this quarter\nRS Respond,Weak,Medium,Written incident plan and tabletop exercise",
          explanation: {
            ar: "سطرا أضعف وظيفتين بفجوات عملية رخيصة؛ أكمل الوظائف الأربع الأخرى.",
            en: "Rows for the two weakest functions with practical cheap gaps; complete the other four.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير إدارة بصفحة بلغة الوظائف الست",
          en: "Exercise: one-page management report in six-function language",
        },
        prompt: {
          ar: "اكتب تقرير صفحة للمالكة: سطر حالة لكل وظيفة، أعلى خطر متبقٍّ، فجوتان أولويتان بكلفة، وقرار موارد واحد مطلوب ببدائل.",
          en: "Write a one-page owner report: one status line per function, top residual risk, two priority gaps with cost, and one resource decision needed with options.",
        },
        requirements: {
          ar: [
            "ستة أسطر وظائف بلغة عمل.",
            "فجوتان بكلفة وأثر على خطر أحمر.",
            "قرار ببدائل وعاقبة عدم اتخاذه.",
          ],
          en: [
            "Six function lines in business language.",
            "Two gaps with cost and red-risk impact.",
            "A decision with options and consequence of inaction.",
          ],
        },
        hint: {
          ar: "صفحة واحدة تقرأها المالكة في ثلاث دقائق وتقرر.",
          en: "One page the owner reads in three minutes and decides.",
        },
        solution: {
          language: "markdown",
          code: "Govern: policy and risk appetite approved. Identify: inventory current. Protect: MFA admins done, staff next.\nDetect: weak, weekly log review only. Respond: no written plan yet. Recover: backups restore-tested.\nDecision: approve alerting tool $300/yr + half-day tabletop, or accept slow detection another quarter.",
          explanation: {
            ar: "تقرير مضغوط بلغة وظائف وقرار موارد واضح؛ وسّعه لصفحة كاملة بأعلى خطر وفجوتين.",
            en: "A compact function-language report with a clear resource decision; expand to a full page with top risk and two gaps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CSF 2.0 ست وظائف: حوكمة وتحديد وحماية وكشف واستجابة واستعادة.",
      "نتائج لا أدوات: الإطار يقول ماذا يتحقق وشركتك تختار كيف.",
      "ملف حالي صادق ومستهدف واقعي وفجوات مرتبة بأثر وكلفة.",
      "CSF خريطة اتصال تتكامل مع ISO وCIS بالربط لا تنافسهما.",
    ],
    takeawaysEn: [
      "CSF 2.0 has six functions: Govern, Identify, Protect, Detect, Respond, Recover.",
      "Outcomes, not tools: the framework says what must be achieved; your company chooses how.",
      "Honest current profile, realistic target, gaps ranked by impact and cost.",
      "CSF is a communication map integrating with ISO and CIS by mapping, not rivaling them.",
    ],
    glossary: [
      {
        term: "Govern (GV)",
        termAr: "الحوكمة",
        definition: {
          ar: "وظيفة CSF للاستراتيجية والسياسات والأدوار وشهية المخاطر وسلسلة الإمداد.",
          en: "CSF function for strategy, policies, roles, risk appetite, and supply chain.",
        },
      },
      {
        term: "Identify (ID)",
        termAr: "التحديد",
        definition: {
          ar: "وظيفة معرفة الأصول والمخاطر وفرص التحسين قبل الحماية.",
          en: "Function for knowing assets, risks, and improvement opportunities before protection.",
        },
      },
      {
        term: "Detect (DE)",
        termAr: "الكشف",
        definition: {
          ar: "وظيفة رؤية الحوادث بمراقبة مستمرة وتحليل أحداث وتنبيه.",
          en: "Function for seeing incidents through continuous monitoring, event analysis, and alerting.",
        },
      },
      {
        term: "Respond / Recover (RS/RC)",
        termAr: "الاستجابة / الاستعادة",
        definition: {
          ar: "إدارة حادث وقع واحتواؤه، ثم عودة العمل والتعلم والتواصل.",
          en: "Managing and containing an occurred incident, then restoring operations, learning, communicating.",
        },
      },
      {
        term: "Profile",
        termAr: "الملف التعريفي",
        definition: {
          ar: "صورة نتائج حالية أو مستهدفة عبر الوظائف، وفجوتهما خطة عمل مرتبة.",
          en: "Picture of current or target outcomes across functions; their gap is a prioritized work plan.",
        },
      },
    ],
    code: "# وظائف CSF الست\nprint('GV ID PR DE RS RC')",
    quiz: [
      {
        questionAr: "أي وظيفة أضافها CSF 2.0 صريحة فوق الخمس الأصلية؟",
        questionEn:
          "Which function did CSF 2.0 add explicitly above the original five?",
        optionsAr: [
          "الحوكمة Govern باستراتيجية وأدوار وشهية مخاطر",
          "الحماية Protect بضوابط الوصول والتدريب",
          "الكشف Detect بمراقبة وتنبيه مستمرين",
          "الاستعادة Recover بعودة العمل والتعلم، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
        ],
        optionsEn: [
          "Govern, with strategy, roles, and risk appetite",
          "Protect, with access controls and training",
          "Detect, with continuous monitoring and alerting",
          "Recover, with restoring operations and learning, regardless of the real size of the risk or its actual effect on business continuity",
        ],
        answer: 0,
        explanationAr:
          "الحوكمة GV صريحة في 2.0 اعترافًا بأن القرار والمساءلة أساس البرنامج.",
        explanationEn:
          "Govern (GV) is explicit in 2.0, recognizing decision and accountability as the program's base.",
      },
      {
        questionAr:
          "متجر حمايته قوية لكنه لا يرى الحوادث ولا خطة استجابة لديه. التشخيص؟",
        questionEn:
          "A store protects strongly but cannot see incidents and has no response plan. Diagnosis?",
        optionsAr: [
          "برنامج ناضج لأن الوقاية أهم من كل شيء، دون أي حاجة لتوثيق القرار أو تعيين مالك مسؤول أو موعد للمراجعة",
          "خلل توازن: كشف واستجابة ضعيفتان رغم حماية قوية",
          "يحتاج شهادة CSF رسمية لتصحيح الوضع",
          "يجب إلغاء الحماية والتركيز على الكشف فقط",
        ],
        optionsEn: [
          "A mature program because prevention matters most, with no need to document the decision, assign an accountable owner, or set a review date",
          "Imbalance: weak detect and respond despite strong protect",
          "It needs an official CSF certificate to fix this",
          "Abolish protect and focus on detect only",
        ],
        answer: 1,
        explanationAr:
          "الوظائف الست متوازنة؛ اختراق غير مرئي بلا استجابة كارثة مضاعفة.",
        explanationEn:
          "The six functions balance; an unseen breach with no response is a multiplied disaster.",
      },
      {
        questionAr: "ما فائدة ملف حالي ومستهدف عمليًا لإدارة صغيرة؟",
        questionEn:
          "Practical value of current and target profiles for small management?",
        optionsAr: [
          "درجة شهادة رسمية تُعلّق على الحائط",
          "إعفاء من قوانين الخصوصية والدفع المنطبقة، لأن المظهر العام يبدو مطمئنًا بما يكفي ولا يستدعي تحققًا إضافيًا",
          "فجوات مرتبة بأثر وكلفة تتحول خطة عمل وقرارات موارد",
          "قائمة أدوات إلزامية يجب شراؤها كلها فورًا",
        ],
        optionsEn: [
          "An official certificate grade for the wall",
          "Exemption from applicable privacy and payment laws, because the general appearance seems reassuring enough and needs no further verification",
          "Gaps ranked by impact and cost becoming a work plan and resource decisions",
          "A mandatory tool list to buy entirely at once",
        ],
        answer: 2,
        explanationAr:
          "الفجوة بين حالي ومستهدف خطة مرتبة بلغة تفهمها الإدارة وتمولها.",
        explanationEn:
          "The current-target gap is a prioritized plan in language management understands and funds.",
      },
      {
        questionAr: "CSF يصيغ فئاته نتائج لا أدوات. ما معنى ذلك لمتجر صغير؟",
        questionEn:
          "CSF phrases categories as outcomes, not tools. Meaning for a small store?",
        optionsAr: [
          "يجب شراء أغلى أداة لكل فئة مذكورة",
          "النتائج اختيارية ولا تحتاج إثباتًا أبدًا",
          "الأدوات ممنوعة ويكفي كتابة النتائج ورقيًا",
          "يحقق النتيجة بوسيلة تناسب حجمه وموارده ومخاطره",
        ],
        optionsEn: [
          "Must buy the most expensive tool per category",
          "Outcomes are optional and never need proof",
          "Tools are forbidden; writing outcomes on paper suffices",
          "Achieve the outcome by means fitting its size, resources, and risks",
        ],
        answer: 3,
        explanationAr:
          "ماذا يتحقق ثابت، وكيف يتناسب مع الحجم؛ MFA مثال وسيلة لا نتيجة بذاتها.",
        explanationEn:
          "What must be achieved is fixed; how scales with size — MFA is a means, not the outcome itself.",
      },
    ],
  },
  {
    slug: "soc2-trust-services-criteria",
    titleAr: "SOC 2: معايير خدمات الثقة وتقارير المدقق للعملاء",
    titleEn: "SOC 2: Trust Services Criteria and Auditor Reports for Customers",
    summaryAr:
      "SOC 2 تقرير مدقق مستقل يثبت لعملاء شركة خدمية أن ضوابطها مصممة وتعمل، وفق معايير خدمات الثقة: الأمن والتوفر وسلامة المعالجة والسرية والخصوصية. في هذا الدرس تفرّق بين النوع الأول والثاني، وتفهم لماذا يطلبه العملاء الكبار، وتجهز متجر نور — لو باع خدمة لشركات — لأدلة تشغيل لا لقطة يوم واحد.",
    summaryEn:
      "SOC 2 is an independent auditor's report proving to a service company's customers that its controls are designed and operating, against the Trust Services Criteria: security, availability, processing integrity, confidentiality, and privacy. In this lesson you distinguish Type I from Type II, understand why large customers demand it, and prepare Noor Store — if it sold services to companies — for operating evidence, not a one-day snapshot.",
    duration: "80 دقيقة",
    source:
      "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
    prerequisitesAr: ["دروس الضوابط والربط وISO وCSF."],
    prerequisitesEn: ["Controls, mapping, ISO, and CSF lessons."],
    objectivesAr: [
      "شرح SOC 2: من يصدره ولمن ولماذا يطلبه العملاء الكبار.",
      "تسمية معايير الثقة الخمسة وسؤال كل معيار بمثال متجر.",
      "التمييز بين تقرير نوع أول تصميم ونوع ثانٍ تشغيل عبر فترة.",
      "تجهيز أدلة تشغيل مستمرة: عينات وتذاكر وسجلات لا لقطة تدقيق.",
      "قراءة تقرير SOC 2 لمورد: نطاق وفترة واستثناءات وضوابط مكملة عندك.",
    ],
    objectivesEn: [
      "Explain SOC 2: who issues it, for whom, and why large customers demand it.",
      "Name the five Trust Services Criteria and each one's question with a store example.",
      "Distinguish Type I design reports from Type II operating-over-a-period reports.",
      "Prepare continuous operating evidence: samples, tickets, logs, not an audit snapshot.",
      "Read a supplier's SOC 2 report: scope, period, exceptions, and complementary controls on you.",
    ],
    explanationAr: [
      "SOC 2 إطار تقارير من المعهد الأمريكي للمحاسبين القانونيين (AICPA) لشركات تقدم خدمات لعملاء يعتمدون على أنظمتها: استضافة، برمجيات سحابية، معالجة دفع، دعم تقني. العميل الكبير لا يستطيع تدقيق كل مورد بنفسه، فيطلب تقرير مدقق مستقل مرخص يفحص ضوابط المورد ويصدر رأيًا. متجر نور بائع تجزئة لا يحتاج SOC 2 لبيع منتجات لأفراد غالبًا؛ لكنه سيقرأ تقارير مورديه كبوابة الدفع والاستضافة، ولو أطلق خدمة للشركات غدًا سيُطلب منه. فهم SOC 2 مهارة قراءة وشراء قبل أن تكون مهارة إصدار.",
      "معايير خدمات الثقة (Trust Services Criteria) خمسة: الأمن (Security) إلزامي دائمًا — حماية من وصول غير مصرح؛ التوفر (Availability) — النظام يعمل كما وُعد؛ سلامة المعالجة (Processing Integrity) — المعالجة كاملة وصحيحة وفي وقتها؛ السرية (Confidentiality) — معلومات سرية محمية كما اتُّفق؛ الخصوصية (Privacy) — معلومات شخصية تُجمع وتُستخدم وتُحفظ وتُحذف كما أُعلن ووُوفق. تختار الشركة المعايير المنطبقة على خدمتها عدا الأمن الأساسي، وتصمم ضوابطها الخاصة لتحقيقها — SOC 2 لا يفرض قائمة ضوابط حرفية بل معايير نتائج يفحصها المدقق.",
      "النوع الأول (Type I) يفحص تصميم الضوابط في لحظة: هل الضوابط المصممة مناسبة لو عملت؟ النوع الثاني (Type II) يفحص تشغيلها الفعلي عبر فترة كثلاثة إلى اثني عشر شهرًا بعينات أدلة: هل عملت فعلًا باستمرار؟ الثاني أقوى وأصعب لأنه يكشف ضابطًا يُفعّل ليلة التدقيق ويُنسى بعدها. الاستثناءات في التقرير ليست فشلًا تلقائيًا؛ اقرأها: كم؟ هل تكررت؟ ما رد الإدارة وخطة الإصلاح؟ تقرير بلا استثناءات ونطاق ضيق قد يخفي أكثر مما يظهر.",
    ],
    explanationEn: [
      "SOC 2 is a reporting framework from the American Institute of Certified Public Accountants (AICPA) for companies providing services to customers who rely on their systems: hosting, cloud software, payment processing, technical support. A large customer cannot audit every supplier itself, so it demands a report from an independent licensed auditor examining the supplier's controls and issuing an opinion. Noor Store as a retailer generally needs no SOC 2 to sell products to individuals; but it will read its suppliers' reports — payment gateway, hosting — and if it launches a business service tomorrow, it will be asked. Understanding SOC 2 is a reading and buying skill before an issuing one.",
      "The Trust Services Criteria are five: security, always mandatory — protection from unauthorized access; availability — the system operates as committed; processing integrity — processing is complete, accurate, and timely; confidentiality — confidential information protected as agreed; privacy — personal information collected, used, retained, and disposed as announced and consented. The company selects applicable criteria beyond core security and designs its own controls to meet them — SOC 2 imposes outcome criteria examined by the auditor, not a literal control list.",
      "Type I examines control design at a point in time: are designed controls suitable if operated? Type II examines actual operation over a period such as three to twelve months with evidence samples: did they truly operate consistently? Type II is stronger and harder because it exposes a control switched on audit eve and forgotten after. Exceptions in a report are not automatic failure; read them: how many? repeated? management's response and fix plan? A report with no exceptions and a narrow scope may hide more than it shows.",
    ],
    sections: [
      {
        title: {
          ar: "اقرأ تقرير SOC 2 لموردك كبوابة الدفع",
          en: "Read your supplier's SOC 2 report, such as the payment gateway",
        },
        paragraphs: {
          ar: [
            "عند تقييم بوابة دفع متجر نور اطلب تقريرها واقرأ خمسة أشياء: النطاق — هل يشمل خدمة الدفع التي نستخدمها فعلًا أم منتجًا آخر للشركة؟ الفترة — هل حديثة أم انتهت قبل سنة؟ المعايير المشمولة — أمن فقط أم توفر وسرية أيضًا؟ الاستثناءات ورد الإدارة عليها. والضوابط المكملة عند العميل (Complementary User Entity Controls): ما الذي يفترض التقرير أن نفعله نحن كـMFA على حسابنا عندهم ومراجعة تقارير التسوية؟ مورد ممتاز مع حسابنا بلا MFA ثغرة عندنا لا عنده.",
            "تقرير SOC 2 وثيقة سرية غالبًا تُشارك باتفاقية عدم إفصاح؛ عامله بتصنيف سري ولا تنشره.",
          ],
          en: [
            "Evaluating Noor Store's payment gateway, request its report and read five things: scope — does it cover the payment service we actually use or another company product? Period — recent or ended a year ago? Criteria included — security only or availability and confidentiality too? Exceptions and management's response. And complementary user entity controls: what the report assumes we do, such as MFA on our account with them and reviewing settlement reports? An excellent supplier with our account lacking MFA is a hole at us, not them.",
            "A SOC 2 report is usually confidential, shared under a non-disclosure agreement; treat it as confidential and never publish it.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "# قائمة قراءة تقرير SOC 2 لمورد متجر نور قبل التجديد\ncheck,question,answer_example\nScope,Does it cover the service we use?,Yes payment processing\nPeriod,Is it recent and Type II?,Type II last 12 months\nExceptions,How many and management response?,2 minor with fix plan\nOur duties,Complementary controls on us?,MFA on our account; review settlements",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) أعمدة الفحص. (3) النطاق يشمل خدمتنا فعلًا. (4) نوع ثانٍ حديث أقوى من لقطة قديمة. (5) استثناءان بسيطان بخطة إصلاح مقبولان. (6) واجباتنا المكملة مسؤوليتنا لا المورد.",
            en: "Line by line: (1) comment. (2) check columns. (3) scope truly covers our service. (4) recent Type II stronger than an old snapshot. (5) two minor exceptions with a fix plan are acceptable. (6) our complementary duties are our responsibility, not the supplier's.",
          },
          expectedOutput:
            "Supplier SOC 2 read: scope ok, Type II, 2 exceptions, our MFA duty noted",
        },
      },
      {
        title: {
          ar: "جهّز أدلة تشغيل لا مسرح تدقيق",
          en: "Prepare operating evidence, not audit theater",
        },
        paragraphs: {
          ar: [
            "لو احتاج متجر نور SOC 2 لخدمة شركات مستقبلًا، فالتجهيز يبدأ قبل فترة الفحص بأشهر: ضوابط مكتوبة بمالكين، وأدلة تنتجها العمليات الطبيعية — تذاكر منح وصول وإلغائه، تقارير مراجعة حسابات ربع سنوية، سجلات تحديثات، محاضر مراجعة إدارة، سجل حوادث ولو فارغًا بصدق. المدقق يعيّن عينات عبر الفترة؛ دليل مصنوع بأثر رجعي ينكشف بتوارخه ويهدم الثقة كلها.",
            "جاهزية (Readiness) بتقييم فجوات قبل المدقق الرسمي توفر مالًا وحرجًا: اكتشف ضوابط ناقصة وأصلحها واجمع أدلة تشغيل كافية قبل بدء فترة النوع الثاني.",
          ],
          en: [
            "If Noor Store needs SOC 2 for a future business service, preparation starts months before the examination period: written controls with owners, and evidence natural operations produce — access grant/revoke tickets, quarterly account-review reports, patch logs, management-review minutes, an incident register even if honestly empty. The auditor samples across the period; backdated manufactured evidence is exposed by its timestamps and destroys all trust.",
            "A readiness gap assessment before the official auditor saves money and embarrassment: find missing controls, fix them, and collect enough operating evidence before the Type II period starts.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي معيار ثقة يسأل هذا السؤال؟",
            en: "Decision: which trust criterion asks this question?",
          },
          headers: {
            ar: ["السؤال", "المعيار", "مثال متجر"],
            en: ["Question", "Criterion", "Store example"],
          },
          rows: [
            {
              cellsAr: [
                "هل يُمنع الوصول غير المصرح لبيانات العملاء؟",
                "الأمن Security",
                "MFA وأقل صلاحية وتشفير",
              ],
              cellsEn: [
                "Is unauthorized access to customer data prevented?",
                "Security",
                "MFA, least privilege, encryption",
              ],
            },
            {
              cellsAr: [
                "هل يعمل الموقع كما وعدنا العملاء؟",
                "التوفر Availability",
                "نسخ واستعادة ومراقبة توقف",
              ],
              cellsEn: [
                "Does the website operate as promised to customers?",
                "Availability",
                "Backup, recovery, outage monitoring",
              ],
            },
            {
              cellsAr: [
                "هل تُعالج الطلبات كاملة وصحيحة وفي وقتها؟",
                "سلامة المعالجة",
                "مطابقة طلبات ودفع وشحن",
              ],
              cellsEn: [
                "Are orders processed completely, accurately, timely?",
                "Processing integrity",
                "Order, payment, shipping reconciliation",
              ],
            },
            {
              cellsAr: [
                "هل تُحذف بيانات شخصية كما أعلنا ووافق العميل؟",
                "الخصوصية Privacy",
                "احتفاظ وحذف وحقوق أفراد",
              ],
              cellsEn: [
                "Is personal data deleted as announced and consented?",
                "Privacy",
                "Retention, deletion, individual rights",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تشترِ تقريرًا ولا تصنع أدلة",
            en: "Warning: never buy a report or manufacture evidence",
          },
          body: {
            ar: "مدقق يعد بنتيجة مضمونة بلا فحص حقيقي، أو أدلة مؤرخة بأثر رجعي، احتيال ينهار عند أول عميل جاد أو حادث. الثقة هي المنتج؛ تزويرها إلغاء لقيمتها.",
            en: "An auditor promising a guaranteed result without real examination, or backdated evidence, is fraud collapsing at the first serious customer or incident. Trust is the product; forging it cancels its value.",
          },
        },
      },
      {
        title: {
          ar: "SOC 2 وISO 27001: تقرير عملاء أم شهادة منظومة؟",
          en: "SOC 2 vs ISO 27001: customer report or system certificate?",
        },
        paragraphs: {
          ar: [
            "ISO 27001 شهادة منظومة إدارة معترف بها عالميًا تناسب أسواقًا كثيرة، وSOC 2 تقرير مدقق لعملاء يطلبونه خاصة في سوق أمريكا الشمالية والشركات الخدمية. كثير من الشركات تنفذ ضوابط واحدة وتربطها بالإطارين كما تعلمنا، وتختار الإثبات بحسب سوقها وعملائها لا بحسب الموضة. متجر نور اليوم يقرأ تقارير مورديه، ويبني ضوابطه بروح ISO وCIS وCSF، ولو دخل سوق خدمات شركات يطلب SOC 2 أضاف التقرير على الأساس نفسه.",
            "اسأل عملاءك المستهدفين ماذا يطلبون فعلًا قبل دفع كلفة أي إثبات؛ إثبات لا يطلبه سوقك زخرفة غالية.",
          ],
          en: [
            "ISO 27001 is a globally recognized management-system certificate fitting many markets; SOC 2 is an auditor report for customers demanding it, especially in North American and service-company markets. Many companies implement one control set and map it to both frameworks, as we learned, choosing proof by market and customers, not fashion. Noor Store today reads suppliers' reports and builds controls in ISO, CIS, and CSF spirit; if it enters a business-services market demanding SOC 2, it adds the report on the same foundation.",
            "Ask your target customers what they actually require before paying for any proof; proof your market does not demand is expensive decoration.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# عينة أدلة تشغيل: هل عمل ضابط مراجعة الحسابات كل ربع؟\nquarters = {'Q1': True, 'Q2': True, 'Q3': False, 'Q4': True}\ndone = sum(quarters.values())\nprint(f'account reviews evidenced: {done}/4 quarters')\nfor q, ok in quarters.items():\n    if not ok:\n        print(f'EXCEPTION RISK: missing evidence in {q}')",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) حالة دليل مراجعة حسابات كل ربع. (3) عدّ المنجز. (4) طباعة النسبة. (5-7) تنبيه لربع بلا دليل؛ في نوع ثانٍ هذا استثناء محتمل ولو نُفذت المراجعة دون توثيق.",
            en: "Line by line: (1) comment. (2) account-review evidence per quarter. (3) count completed. (4) print ratio. (5-7) warn on a quarter without evidence; in Type II that is a likely exception even if the review happened undocumented.",
          },
          expectedOutput:
            "account reviews evidenced: 3/4 quarters\nEXCEPTION RISK: missing evidence in Q3",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوع أول يكفي دائمًا كإثبات تشغيل",
          en: "Mistake: Type I always suffices as operating proof",
        },
        body: {
          ar: "النوع الأول تصميم لحظة؛ عميل جاد يريد نوعًا ثانيًا يثبت تشغيلًا عبر فترة بعينات أدلة.",
          en: "Type I is design at a moment; a serious customer wants Type II proving operation over a period with evidence samples.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير مورد ممتاز يعني أننا آمنون تلقائيًا",
          en: "Mistake: an excellent supplier report means we are automatically safe",
        },
        body: {
          ar: "الضوابط المكملة عندك كـMFA حسابك ومراجعة التسويات مسؤوليتك؛ إهمالها ثغرة عندك لا عند المورد.",
          en: "Complementary controls on you — your account MFA, settlement reviews — are your duty; neglecting them is your hole, not the supplier's.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أدلة تُصنع ليلة التدقيق بأثر رجعي",
          en: "Mistake: evidence manufactured audit eve, backdated",
        },
        body: {
          ar: "العينات عبر الفترة والتوارخ تكشف التصنيع وتهدم الثقة كلها. أدلة طبيعية مستمرة أو لا شيء.",
          en: "Period samples and timestamps expose manufacturing and destroy all trust. Continuous natural evidence or nothing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ تقرير مورد افتراضي واحكم",
          en: "Exercise: read a hypothetical supplier report and judge",
        },
        prompt: {
          ar: "مورد استضافة يعرض SOC 2 نوع أول قبل سنتين، نطاقه منتج آخر، وثلاثة استثناءات بلا رد إدارة. اكتب حكمك وأسئلة متابعة وقرار شراء مشروطًا.",
          en: "A hosting supplier shows a two-year-old SOC 2 Type I, scope covering another product, three exceptions with no management response. Write your judgment, follow-up questions, and a conditional purchase decision.",
        },
        requirements: {
          ar: [
            "حكم على النطاق والفترة والنوع والاستثناءات.",
            "ثلاثة أسئلة متابعة محددة للمورد.",
            "قرار مشروط ببدائل لا رفض أو قبول أعمى.",
          ],
          en: [
            "Judgment on scope, period, type, exceptions.",
            "Three specific follow-up questions for the supplier.",
            "Conditional decision with alternatives, not blind accept/reject.",
          ],
        },
        hint: {
          ar: "تقرير قديم خارج النطاق لا يثبت شيئًا عن خدمتك اليوم.",
          en: "An old out-of-scope report proves nothing about your service today.",
        },
        solution: {
          language: "markdown",
          code: "Judgment: Type I, 2 years old, wrong product scope = no assurance for our hosting.\nQuestions: current Type II? scope covering our service? exception responses and fixes?\nDecision: conditional pilot only; production after current in-scope Type II or equivalent evidence.",
          explanation: {
            ar: "حكم مهني يفرق بين وجود تقرير وقيمة إثباته الفعلية لخدمتك.",
            en: "Professional judgment distinguishing a report's existence from its actual proof value for your service.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة أدلة تشغيل لربع سنة",
          en: "Exercise: a quarter of operating-evidence plan",
        },
        prompt: {
          ar: "صمم خطة أدلة ربع سنوية لخمسة ضوابط متجر نور: الضابط ومالكه ودليله الطبيعي وتكراره ومكان حفظه، بحيث تنتجها العمليات لا ليلة تدقيق.",
          en: "Design a quarterly evidence plan for five Noor Store controls: control, owner, natural evidence, frequency, storage place — produced by operations, not audit eve.",
        },
        requirements: {
          ar: [
            "خمسة ضوابط بأدلة طبيعية متكررة.",
            "مالك ومكان حفظ لكل دليل.",
            "لا دليل يعتمد ذاكرة بشرية فقط.",
          ],
          en: [
            "Five controls with recurring natural evidence.",
            "Owner and storage place per evidence.",
            "No evidence depending on human memory alone.",
          ],
        },
        hint: {
          ar: "تذكرة وسجل نظام وتقرير آلي أقوى من تأكيد شفهي.",
          en: "Tickets, system logs, and automated reports beat verbal assurance.",
        },
        solution: {
          language: "csv",
          code: "control,owner,evidence,frequency,storage\nAccount review,IT Manager,Signed review report,Quarterly,GRC evidence folder\nAccess grant/revoke,IT Manager,Ticket with manager approval,Per event,Ticket system",
          explanation: {
            ar: "سطران بأدلة طبيعية؛ أكمل ثلاثة ضوابط أخرى بنفس الانضباط.",
            en: "Two rows with natural evidence; complete three more controls with the same discipline.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SOC 2 تقرير مدقق لعملاء شركة خدمية، مهارة قراءته تسبق إصداره.",
      "معايير الثقة خمسة والأمن أساسي دائمًا، والضوابط تصممها الشركة.",
      "نوع أول تصميم لحظة ونوع ثانٍ تشغيل عبر فترة بعينات أدلة.",
      "اقرأ نطاقًا وفترة واستثناءات وضوابط مكملة عندك قبل الثقة بمورد.",
    ],
    takeawaysEn: [
      "SOC 2 is an auditor report for a service company's customers; reading it precedes issuing it.",
      "Five trust criteria, security always core; the company designs its controls.",
      "Type I is design at a moment; Type II is operation over a period with evidence samples.",
      "Read scope, period, exceptions, and your complementary controls before trusting a supplier.",
    ],
    glossary: [
      {
        term: "SOC 2",
        termAr: "سوك 2",
        definition: {
          ar: "تقرير مدقق مستقل عن ضوابط شركة خدمية وفق معايير خدمات الثقة لعملائها.",
          en: "Independent auditor report on a service company's controls against Trust Services Criteria, for its customers.",
        },
      },
      {
        term: "Trust Services Criteria",
        termAr: "معايير خدمات الثقة",
        definition: {
          ar: "أمن وتوفر وسلامة معالجة وسرية وخصوصية: نتائج يفحصها مدقق SOC 2.",
          en: "Security, availability, processing integrity, confidentiality, privacy: outcomes a SOC 2 auditor examines.",
        },
      },
      {
        term: "Type I / Type II",
        termAr: "النوع الأول / الثاني",
        definition: {
          ar: "تصميم ضوابط في لحظة، مقابل تشغيلها الفعلي عبر فترة بعينات أدلة.",
          en: "Control design at a moment, versus actual operation over a period with evidence samples.",
        },
      },
      {
        term: "Complementary user controls",
        termAr: "الضوابط المكملة عند العميل",
        definition: {
          ar: "ما يفترض تقرير المورد أن ينفذه العميل بنفسه كـMFA على حسابه.",
          en: "What a supplier report assumes the customer implements itself, such as MFA on its account.",
        },
      },
      {
        term: "Readiness assessment",
        termAr: "تقييم الجاهزية",
        definition: {
          ar: "فحص فجوات قبل المدقق الرسمي لإصلاح الضوابط وجمع أدلة تشغيل كافية.",
          en: "Gap check before the official auditor to fix controls and collect enough operating evidence.",
        },
      },
    ],
    code: "# SOC 2 باختصار\nprint('Type I = design | Type II = operating over period')",
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين SOC 2 نوع أول ونوع ثانٍ؟",
        questionEn: "Core difference between SOC 2 Type I and Type II?",
        optionsAr: [
          "الأول تصميم لحظة والثاني تشغيل عبر فترة بعينات",
          "الأول للشركات الصغيرة والثاني للكبيرة فقط",
          "الأول بلا مدقق والثاني بمدقق مستقل مرخص، مع الاعتماد على ذلك وحده دون أي مراجعة أو دليل إضافي يثبت صحته",
          "الأول أمن فقط والثاني خصوصية فقط دائمًا",
        ],
        optionsEn: [
          "Type I design at a moment; Type II operation over a period with samples",
          "Type I for small companies, Type II only for large",
          "Type I has no auditor; Type II has a licensed independent auditor, relying on that alone without any further review or additional supporting evidence",
          "Type I security only; Type II privacy only, always",
        ],
        answer: 0,
        explanationAr: "التشغيل المثبت عبر فترة أقوى من تصميم لحظة واحدة.",
        explanationEn:
          "Proven operation over a period is stronger than one moment's design.",
      },
      {
        questionAr: "أي معيار ثقة إلزامي دائمًا في SOC 2؟",
        questionEn: "Which trust criterion is always mandatory in SOC 2?",
        optionsAr: [
          "التوفر Availability بلا استثناء أبدًا",
          "الأمن Security أساسي وتُختار البقية بانطباقها",
          "الخصوصية Privacy في كل تقرير مهما كانت الخدمة، واعتبار الأمر محسومًا نهائيًا دون متابعة لاحقة أو قياس لأثره الفعلي",
          "سلامة المعالجة في كل خدمة بلا نقاش",
        ],
        optionsEn: [
          "Availability, with no exception ever",
          "Security is core; the rest are selected by applicability",
          "Privacy in every report whatever the service, treating the matter as finally settled with no later follow-up or impact measurement",
          "Processing integrity in every service, no discussion",
        ],
        answer: 1,
        explanationAr:
          "الأمن قاعدة كل تقرير، وبقية المعايير بحسب طبيعة الخدمة.",
        explanationEn:
          "Security grounds every report; other criteria follow the service's nature.",
      },
      {
        questionAr: "تقرير مورد ممتاز لكن حسابنا عنده بلا MFA. أين الثغرة؟",
        questionEn:
          "Excellent supplier report, but our account there lacks MFA. Where is the hole?",
        optionsAr: [
          "عند المورد لأنه لم يجبرنا تقنيًا بعد",
          "لا ثغرة لأن التقرير يغطي كل شيء تلقائيًا، بصرف النظر تمامًا عن حجم الخطر الحقيقي أو أثره على استمرار العمل",
          "عندنا: ضابط مكمل عند العميل أهملناه نحن",
          "عند المدقق الذي أصدر تقرير المورد أصلًا",
        ],
        optionsEn: [
          "At the supplier, for not forcing us technically yet",
          "No hole; the report automatically covers everything, regardless of the real size of the risk or its actual effect on business continuity",
          "At us: a complementary user control we neglected",
          "At the auditor who issued the supplier's report",
        ],
        answer: 2,
        explanationAr:
          "الضوابط المكملة مسؤولية العميل؛ تقرير المورد لا ينفذها عنه.",
        explanationEn:
          "Complementary controls are the customer's duty; the supplier report does not execute them.",
      },
      {
        questionAr: "متجر تجزئة يبيع لأفراد ولا يقدم خدمة لشركات. SOC 2 له؟",
        questionEn:
          "A retailer selling to individuals, no business service. SOC 2 for it?",
        optionsAr: [
          "إلزامي قانونًا لكل متجر إلكتروني في العالم",
          "بديل كامل عن كل ضوابط الأمن الداخلية",
          "شهادة تعلق في المتجر لطمأنة الزبائن الأفراد",
          "غالبًا لا يحتاج إصداره، لكنه يقرأ تقارير مورديه",
        ],
        optionsEn: [
          "Legally mandatory for every online store worldwide",
          "A complete substitute for all internal security controls",
          "A certificate hung in-store to reassure individual shoppers",
          "Usually need not issue it, but reads its suppliers' reports",
        ],
        answer: 3,
        explanationAr:
          "SOC 2 لشركات خدمية يعتمد عملاؤها على أنظمتها؛ قراءته مهارة شراء عامة.",
        explanationEn:
          "SOC 2 serves service companies whose customers rely on their systems; reading it is a general buying skill.",
      },
    ],
  },
];
