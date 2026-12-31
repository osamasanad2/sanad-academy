import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "triage-kape-zimmerman-workflow",
    titleAr: "الفرز السريع (Triage) بسير عمل KAPE وأدوات Eric Zimmerman",
    titleEn: "Rapid Triage with KAPE and Eric Zimmerman Tools Workflow",
    summaryAr:
      "عندما الوقت ضيق والأجهزة كثيرة، الفرز (Triage) يقرر أين تعمق أولًا: KAPE يجمع آثارًا مهمة بدقائق، وأدوات Zimmerman تفكها جداول، وAutopsy يعمق عند الحاجة. تبني سير عمل فرز موثقًا من سؤال قضية إلى قرار تعميق أو إغلاق.",
    summaryEn:
      "When time is short and devices many, triage decides where to dig first: KAPE collects key artifacts in minutes, Zimmerman tools parse them into tables, Autopsy deepens when needed. Build a documented triage workflow from case question to deepen-or-close decision.",
    duration: "80 دقيقة",
    source:
      "https://www.kroll.com/en/services/cyber-risk/incident-response-litigation-support/kroll-artifact-parser-extractor-kape",
    prerequisitesAr: [
      "آثار Windows وسجلات وذاكرة وشبكة وحدود كل منها.",
      "تصريح وحيازة وبصمات؛ فرز لا يلغي منهجية.",
    ],
    prerequisitesEn: [
      "Windows artifacts, logs, memory, network, and their limits.",
      "Authorization, custody, hashes; triage never cancels method.",
    ],
    objectivesAr: [
      "شرح متى فرز سريع ومتى صورة كاملة فورية.",
      "استخدام KAPE: أهداف Targets ووحدات Modules ومخرجات موثقة.",
      "فك آثار بأدوات Zimmerman لجداول CSV قابلة لترشيح وربط.",
      "قرار تعميق أو إغلاق بمعايير إشارة وسياق ومخاطرة.",
      "توثيق فرز كامل قابل لإعادة إنتاج ومراجعة لاحقة.",
    ],
    objectivesEn: [
      "Explain when rapid triage vs immediate full imaging.",
      "Use KAPE: Targets, Modules, and documented outputs.",
      "Parse artifacts with Zimmerman tools into filterable, linkable CSV tables.",
      "Decide deepen or close by signal, context, and risk criteria.",
      "Document complete triage reproducibly for later review.",
    ],
    explanationAr: [
      "الفرز الجنائي (Triage) فحص سريع مركز يجيب: هل توجد إشارة تستحق تعميقًا هنا، وأين أولًا؟ أجهزة كثيرة ووقت حادث ضيق لا يسمحان بصورة كاملة لكل جهاز فورًا. KAPE أداة جمع وتحليل: أهداف (Targets) تحدد ما يجمع كخلايا سجل وPrefetch وLNK وJump Lists وسجلات أحداث و$MFT، ووحدات (Modules) تشغل محللات على مجمعات لجداول. جمع دقائق من جهاز حي مصرح أو صورة، ببصمات وسجل KAPE نفسه. فرز ليس بديل صورة كاملة عند إشارة قوية أو قضية محكمة؛ هو بوصلة أولوية تحفظ وقتًا وأدلة متطايرة.",
      "أدوات Eric Zimmerman عائلة محللات متخصصة: MFTECmd ل$MFT وUSN، PECmd لPrefetch، LECmd لLNK، JLECmd لJump Lists، EvtxECmd لسجلات، Registry Explorer وRECmd لسجل، وTimeline Explorer لعرض جداول زمنية ضخمة وترشيحها. قوتها تخصص وسرعة ومخرجات CSV موحدة؛ حدودها تحتاج إصدارات موثقة وتحقق عينة وربط يدوي بسياق. Autopsy يبقى بيئة تعميق شاملة بصورة وبحث ونحت وخط زمني عند قرار تعميق.",
      "قرار فرز ثلاثي: إغلاق بلا إشارة وسياق منخفض مخاطرة مع توثيق حدود بحثك، مراقبة/حفظ إضافي بإشارة ضعيفة، أو تعميق فوري بصورة كاملة وذاكرة وشبكة عند إشارة قوية أو مخاطرة عالية. معايير: قوة إشارة وتقاطعها، حساسية جهاز ودوره، زمن واقعة واحتفاظ أدلة، وكلفة تعميق مقابل مخاطرة فقدان. فرز سلبي لا يعني براءة مطلقة؛ يعني ضمن أهداف ووقت وحدود موثقة لم تظهر إشارة. صياغة الحدود تحمي قرار إغلاق من انهيار لاحق.",
    ],
    explanationEn: [
      "Forensic triage is a rapid focused examination answering: is there a signal worth deepening here, and where first? Many devices and tight incident time forbid full imaging everything immediately. KAPE is a collection/analysis tool: Targets define what to collect — registry hives, Prefetch, LNK, Jump Lists, event logs, $MFT — and Modules run parsers on collections into tables. Minutes-long collection from an authorized live machine or image, with hashes and KAPE's own log. Triage is not a full-image substitute on strong signal or court case; it is a priority compass preserving time and volatile evidence.",
      "Eric Zimmerman tools are a specialist parser family: MFTECmd for $MFT/USN, PECmd for Prefetch, LECmd for LNK, JLECmd for Jump Lists, EvtxECmd for logs, Registry Explorer and RECmd for registry, Timeline Explorer for viewing/filtering huge time tables. Strength is specialization, speed, and unified CSV outputs; limits require documented versions, sample verification, and manual context linking. Autopsy remains the comprehensive deepening environment with image, search, carving, and timeline on a deepen decision.",
      "Triage decision is three-way: close with no signal and low-risk context, documenting search limits; monitor/preserve more on weak signal; or deepen immediately with full image, memory, and network on strong signal or high risk. Criteria: signal strength and intersection, device sensitivity/role, incident time and evidence retention, deepening cost versus loss risk. Negative triage does not mean absolute innocence; it means within documented targets, time, and limits no signal appeared. Limit phrasing protects a close decision from later collapse.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قرار فرز بمعايير صريحة",
          en: "From zero: a triage decision with explicit criteria",
        },
        paragraphs: {
          ar: [
            "نموذج قرار تعليمي: إشارة وتقاطع ومخاطرة جهاز واحتفاظ. (1) درجات بسيطة. (2) قرار تعميق/مراقبة/إغلاق بحدود. غيّر مخاطرة جهاز لخادم حساس ولاحظ تغير قرار رغم إشارة متوسطة: فرز إدارة مخاطرة لا عدّ إشارات فقط.",
            "على قضية حقيقية درجاتك تقدير موثق بأسباب، لا رقم سحري؛ سجل من قرر ومتى وبأي أهداف KAPE ووقت بحث وحدود.",
          ],
          en: [
            "A teaching decision model: signal, intersection, device risk, retention. (1) Simple scores. (2) Deepen/monitor/close decision with limits. Change device risk to a sensitive server and watch the decision change despite medium signal: triage is risk management, not merely counting signals.",
            "In a real case your scores are documented estimates with reasons, not a magic number; record who decided, when, with which KAPE targets, search time, and limits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# نموذج قرار فرز تعليمي بمعايير صريحة\nsignal,intersection,device_risk=2,2,3  # درجات 0-3 تعليمية\ntotal=signal+intersection+device_risk\ndecision='deepen now' if total>=7 else 'monitor/preserve' if total>=4 else 'close with limits'\nprint('score',total,'decision',decision)",
          explanation: {
            ar: "مجموع 7 يعني تعميقًا فوريًا في نموذجنا التعليمي؛ قيمة النموذج إظهار أسباب قرار لا استبدال حكم محقق وسياق قضية.",
            en: "Total 7 means deepen now in our teaching model; the model's value is showing decision reasons, not replacing investigator judgment and case context.",
          },
          expectedOutput: "score 7 decision deepen now",
        },
      },
      {
        title: {
          ar: "سير KAPE وZimmerman خطوة خطوة",
          en: "KAPE and Zimmerman workflow step by step",
        },
        paragraphs: {
          ar: [
            "سير عملي: سؤال قضية يحدد أهداف KAPE لا العكس، جمع لوسيط قضية ببصمات وسجل، وحدات تحليل لمجلد مخرجات، جداول Zimmerman ترشح بوقت وكلمات وحساب، تقاطع إشارات، قرار موثق، وحفظ مجمعات فرز وبصماتها حتى لو أغلقت. جمع كل شيء بلا سؤال يصنع ضجيجًا وخصوصية زائدة؛ أهداف ضيقة مرتبطة بواقعة أسرع وأعدل.",
            "تحقق عينة: أثر تعرفه في جهاز تدريبي يجب أن يظهر بمخرجاتك؛ غيابه خطأ هدف أو وحدة أو إصدار اكتشفه قبل قرار إغلاق. فرز سلبي بأداة لم تتحقق منها قرار أعمى.",
          ],
          en: [
            "Practical workflow: case question defines KAPE targets, not reverse; collect to case media with hashes and log; analysis modules to an outputs folder; Zimmerman tables filtered by time, keywords, account; intersect signals; documented decision; preserve triage collections and hashes even if closing. Collecting everything questionlessly creates noise and excess privacy; narrow fact-tied targets are faster and fairer.",
            "Sample verification: an artifact you know on a practice machine must appear in outputs; its absence is a target, module, or version error to catch before a close decision. Negative triage with an unverified tool is a blind decision.",
          ],
        },
        table: {
          title: {
            ar: "قرار: فرز أم صورة كاملة فورية؟",
            en: "Decision: triage or immediate full image?",
          },
          headers: {
            ar: ["الحالة", "الخطوة", "لماذا"],
            en: ["Situation", "Step", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أجهزة كثيرة وإشارة غير مؤكدة",
                "فرز KAPE مرتب أولوية",
                "وقت ومتطاير يحفظان ببوصلة",
              ],
              cellsEn: [
                "Many devices, uncertain signal",
                "KAPE triage prioritized",
                "Time and volatile evidence preserved by compass",
              ],
            },
            {
              cellsAr: [
                "إشارة قوية متقاطعة أو محكمة",
                "صورة كاملة وذاكرة فورًا",
                "فرز لا يكفي عمقًا ودفاعًا",
              ],
              cellsEn: [
                "Strong intersecting signal or court",
                "Full image and memory now",
                "Triage lacks depth and defensibility",
              ],
            },
            {
              cellsAr: [
                "جهاز حساس دورًا وبيانات",
                "تعميق بعتبة إشارة أخفض",
                "مخاطرة فقدان أعلى من كلفة",
              ],
              cellsEn: [
                "Sensitive role/data device",
                "Deepen at lower signal threshold",
                "Loss risk exceeds cost",
              ],
            },
            {
              cellsAr: [
                "لا إشارة وسياق منخفض",
                "إغلاق موثق حدود بحث",
                "سلبي ضمن أهداف ووقت لا براءة مطلقة",
              ],
              cellsEn: [
                "No signal, low context",
                "Close with documented search limits",
                "Negative within targets/time, not absolute innocence",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توثيق فرز يصمد لمراجعة لاحقة",
          en: "Triage documentation surviving later review",
        },
        paragraphs: {
          ar: [
            "وثيقة فرز: سؤال، تصريح ونطاق، جهاز ووقت وساعة، أهداف KAPE ووحداته وإصدارات أدوات، بصمات مجمعات ومخرجات، ترشيحات، إشارات وتقاطعها، قرار ومسؤول وحدود. مراجع بعد سنة يجب أن يفهم لماذا عمقت أو أغلقت دون ذاكرتك. احفظ مجمعات فرز حتى قرار إغلاق؛ إعادة فتح بقضية جديدة تحتاجها.",
            "خصوصية فرز: أهداف ضيقة ووصول أقل وتقرير إشارات لازم فقط. جهاز موظف ليس وليمة بيانات لأن أداة تجمع بسرعة.",
          ],
          en: [
            "Triage document: question, authorization/scope, device/time/clock, KAPE targets/modules and tool versions, collection/output hashes, filters, signals and intersection, decision, owner, limits. A reviewer in a year must understand why you deepened or closed without your memory. Preserve triage collections even on close; reopening on a new fact needs them.",
            "Triage privacy: narrow targets, least access, report only necessary signals. An employee device is not a data feast because a tool collects fast.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# KAPE فرز مصرح (مثال أمر، راجع وثائق إصدارك وأهدافك)\n# kape.exe --tsource C: --tdest E:\\case\\triage --target RegistryHives,Prefetch,LNK,EventLogs\n# kape.exe --msource E:\\case\\triage --mdest E:\\case\\outputs --module PECmd,LECmd,EvtxECmd\n echo 'document targets, modules, versions, hashes, decision, limits'",
          explanation: {
            ar: "أوامر معلقة لجهاز مصرح وإصدار موثق؛ مبدأ ثابت: سؤال يحدد أهدافًا، جمع مبصوم، تحليل جداول، قرار بحدود.",
            en: "Commands commented for an authorized machine and documented version; fixed principle: question defines targets, hashed collection, table analysis, decision with limits.",
          },
          expectedOutput:
            "document targets, modules, versions, hashes, decision, limits",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فرز سلبي يحتاج تحقق أداة قبل إغلاق",
            en: "Tip: negative triage needs tool verification before closing",
          },
          body: {
            ar: "عينة معلومة تظهر بمخرجاتك تثبت أن غياب إشارة بحث حقيقي لا خطأ هدف أو وحدة. لا تغلق قضية بأداة لم تختبرها.",
            en: "A known sample appearing in outputs proves signal absence is a real search, not target/module error. Never close a case with an untested tool.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز بديل صورة كاملة عند إشارة قوية",
          en: "Mistake: triage substituting full image on strong signal",
        },
        body: {
          ar: "عمق ودفاع محكمة يحتاجان صورة وذاكرة. فرز بوصلة لا نهاية تحقيق.",
          en: "Depth and court defensibility need image and memory. Triage is a compass, not investigation's end.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع كل شيء بلا سؤال قضية",
          en: "Mistake: collecting everything without a case question",
        },
        body: {
          ar: "ضجيج وخصوصية زائدة وبطء. أهداف ضيقة مرتبطة بواقعة.",
          en: "Noise, excess privacy, slowness. Narrow fact-tied targets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إغلاق سلبي بلا حدود بحث موثقة",
          en: "Mistake: negative close without documented search limits",
        },
        body: {
          ar: "سلبي ضمن أهداف ووقت لا براءة مطلقة. وثّق لتصمد مراجعة لاحقة.",
          en: "Negative within targets/time is not absolute innocence. Document to survive later review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة فرز عشرة أجهزة",
          en: "Exercise: ten-device triage plan",
        },
        prompt: {
          ar: "عشرة أجهزة تجريبية وإشارة تسريب غير مؤكدة: خطة KAPE بأهداف مرتبطة بسؤال، ترتيب أولوية بمخاطرة، ومعايير تعميق/إغلاق.",
          en: "Ten practice devices, uncertain leak signal: KAPE plan with question-tied targets, risk prioritization, and deepen/close criteria.",
        },
        requirements: {
          ar: [
            "أهداف ضيقة مبررة بسؤال تسريب.",
            "معايير قرار صريحة وحدود إغلاق سلبي.",
          ],
          en: [
            "Narrow targets justified by leak question.",
            "Explicit decision criteria and negative-close limits.",
          ],
        },
        hint: {
          ar: "USB وPrefetch وLNK وسجلات ومتصفح تنزيل أهداف بداية مركزة.",
          en: "USB, Prefetch, LNK, logs, and browser downloads are focused starting targets.",
        },
        solution: {
          language: "bash",
          code: "cat > triage.txt <<'EOF'\nQuestion: USB leak signal on which device?\nTargets: USBSTOR, Prefetch, LNK, EventLogs, browser downloads\nDeepen: intersecting signal or sensitive device\nClose: no signal within targets/time, limits documented\nEOF\ncat triage.txt",
          explanation: {
            ar: "خطة فرز بسؤال وأهداف وقرار تمنع جمعًا عشوائيًا وإغلاقًا أعمى.",
            en: "A triage plan with question, targets, and decision prevents random collection and blind closing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وثيقة قرار فرز",
          en: "Exercise: triage decision document",
        },
        prompt: {
          ar: "اكتب وثيقة قرار فرز تعليمية: سؤال وتصريح وأهداف وإصدارات وبصمات وإشارات وقرار وحدود ومسؤول.",
          en: "Write a teaching triage decision document: question, authorization, targets, versions, hashes, signals, decision, limits, and owner.",
        },
        requirements: {
          ar: [
            "كل عناصر توثيق الدرس حاضرة.",
            "قرار مبرر بإشارة وسياق ومخاطرة.",
          ],
          en: [
            "All lesson documentation elements present.",
            "Decision justified by signal, context, and risk.",
          ],
        },
        hint: {
          ar: "مراجع بعد سنة يجب أن يفهم قرارك دون سؤالك.",
          en: "A reviewer in a year must understand your decision without asking you.",
        },
        solution: {
          language: "bash",
          code: "cat > decision.txt <<'EOF'\nQ: USB leak? Scope: 10 practice devices, case week\nKAPE targets/modules + versions logged, outputs hashed\nSignal: 1 device intersecting USB+Prefetch+LNK -> deepen full image\nOthers: close within targets/time limits, collections preserved\nEOF\ncat decision.txt",
          explanation: {
            ar: "وثيقة قرار قصيرة مغلقة الأسباب هي منتج فرز الحقيقي لا جداول وحده.",
            en: "A short decision document with closed reasoning is triage's real product, not tables alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فرز بوصلة أولوية بسؤال قضية لا جمع كل شيء.",
      "KAPE أهداف تجمع ووحدات تحلل، ببصمات وسجل موثق.",
      "Zimmerman محللات متخصصة جداول CSV بتحقق عينة.",
      "تعميق بإشارة قوية أو مخاطرة، وإغلاق سلبي بحدود بحث.",
      "وثّق قرارًا يصمد لمراجعة بعد سنة بلا ذاكرتك.",
    ],
    takeawaysEn: [
      "Triage is a priority compass driven by case question, not collect-everything.",
      "KAPE Targets collect, Modules analyze, with hashes and documented log.",
      "Zimmerman specialist parsers make CSV tables with sample verification.",
      "Deepen on strong signal or risk; close negative with search limits.",
      "Document a decision surviving review in a year without your memory.",
    ],
    glossary: [
      {
        term: "Triage",
        termAr: "الفرز الجنائي",
        definition: {
          ar: "فحص سريع مركز يقرر أين تعمق التحقيق أولًا.",
          en: "Rapid focused examination deciding where to deepen first.",
        },
      },
      {
        term: "KAPE",
        termAr: "أداة KAPE",
        definition: {
          ar: "أداة جمع وتحليل آثار Windows بأهداف ووحدات.",
          en: "Windows artifact collection/analysis tool with Targets and Modules.",
        },
      },
      {
        term: "Target",
        termAr: "هدف الجمع",
        definition: {
          ar: "تعريف KAPE لما يجمع من آثار محددة.",
          en: "KAPE definition of which specific artifacts to collect.",
        },
      },
      {
        term: "Module",
        termAr: "وحدة التحليل",
        definition: {
          ar: "محلل KAPE يشغل على مجمعات لإنتاج جداول.",
          en: "KAPE parser run on collections producing tables.",
        },
      },
      {
        term: "Negative Triage",
        termAr: "الفرز السلبي",
        definition: {
          ar: "لا إشارة ضمن أهداف ووقت وحدود موثقة، لا براءة مطلقة.",
          en: "No signal within documented targets/time/limits, not absolute innocence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# فرز: سؤال -> أهداف KAPE -> جداول Zimmerman -> قرار بحدود\nprint('triage is a compass, not a verdict')",
    quiz: [
      {
        questionAr: "عشرة أجهزة وإشارة غير مؤكدة ووقت ضيق. خطوة أولى؟",
        questionEn: "Ten devices, uncertain signal, tight time. First step?",
        optionsAr: [
          "صورة كاملة لكل جهاز قبل أي سؤال تحقيق",
          "إغلاق كل الأجهزة لأن الإشارة غير مؤكدة بعد",
          "فرز KAPE بأهداف مرتبطة بسؤال وأولوية مخاطرة",
          "جمع كل بيانات كل جهاز بلا نطاق أو ترتيب بوصفه قاعدة نهائية لا تقبل فحصًا مضادًا",
        ],
        optionsEn: [
          "Full image every device before any investigative question",
          "Close all devices because signal is still uncertain",
          "KAPE triage with question-tied targets and risk priority",
          "Collect all data from every device without scope or order as a final rule that admits no challenge or counter-check",
        ],
        answer: 2,
        explanationAr: "فرز بوصلة يحفظ وقتًا ومتطايرًا ويحدد تعميقًا مستحقًا.",
        explanationEn:
          "Triage compass preserves time and volatile evidence, identifying deserved deepening.",
      },
      {
        questionAr:
          "إشارة فرز قوية متقاطعة على جهاز حساس وقضية محكمة محتملة. قرار؟",
        questionEn:
          "Strong intersecting triage signal on sensitive device, possible court case. Decision?",
        optionsAr: [
          "تعميق فوري بصورة كاملة وذاكرة وتوثيق كامل",
          "إغلاق لأن فرزًا سريعًا وجد الإشارة وانتهى دوره",
          "الاكتفاء بجداول فرز وحدها دليل محكمة نهائي",
          "حذف مجمعات فرز بعد قراءتها لتوفير مساحة",
        ],
        optionsEn: [
          "Deepen immediately with full image, memory, complete documentation",
          "Close because rapid triage found signal and its role ended",
          "Rely on triage tables alone as final court evidence",
          "Delete triage collections after reading to save space",
        ],
        answer: 0,
        explanationAr:
          "فرز يحدد أين تعمق؛ عمق ودفاع يحتاجان صورة ومنهجية كاملة.",
        explanationEn:
          "Triage decides where to deepen; depth and defensibility need full image and method.",
      },
      {
        questionAr: "فرز سلبي بلا إشارة. صياغة إغلاق سليمة؟",
        questionEn: "Negative triage, no signal. Sound close phrasing?",
        optionsAr: [
          "الجهاز بريء قطعًا من كل فعل في تاريخه كله في كل قضية وجهاز ونظام تشغيل بلا تمييز",
          "لا إشارة ضمن أهداف ووقت وحدود موثقة؛ ليست براءة مطلقة",
          "لا حاجة لحفظ مجمعات أو توثيق أهداف بحث",
          "الأداة أخطأت حتمًا لأن كل جهاز فيه إشارة",
        ],
        optionsEn: [
          "Device is conclusively innocent of every act in its history in every case, device, and operating system without distinction",
          "No signal within documented targets/time/limits; not absolute innocence",
          "No need to preserve collections or document search targets",
          "Tool certainly erred because every device has a signal",
        ],
        answer: 1,
        explanationAr: "حدود بحث موثقة تجعل إغلاقًا سلبيًا قرارًا مهنيًا صامدًا.",
        explanationEn:
          "Documented search limits make a negative close a durable professional decision.",
      },
      {
        questionAr: "لماذا تحقق عينة معلومة قبل قرار فرز سلبي؟",
        questionEn:
          "Why known-sample verification before negative triage decision?",
        optionsAr: [
          "لأن عينة معلومة ترفع درجة فرز رقميًا دائمًا",
          "إثبات أن غياب إشارة بحث حقيقي لا خطأ هدف أو وحدة",
          "لأن أدوات Zimmerman لا تعمل بلا عينة تدريبية",
          "لأن إغلاقًا سلبيًا ممنوع دون عينة قانونيًا عالميًا دون حاجة لتوثيق أو تحقق أو مراجعة لاحقة",
        ],
        optionsEn: [
          "Known sample always raises a numeric triage score",
          "Prove signal absence is a real search, not target/module error",
          "Zimmerman tools never work without a practice sample",
          "Negative close is legally banned worldwide without a sample with no need for documentation, verification, or later review",
        ],
        answer: 1,
        explanationAr:
          "أداة غير مختبرة قد تخفي إشارة بخطأ إعداد؛ عينة تكشفه مبكرًا.",
        explanationEn:
          "An untested tool may hide a signal by setup error; a sample reveals it early.",
      },
    ],
  },
  {
    slug: "reporting-expert-testimony",
    titleAr:
      "كتابة التقارير والشهادة الخبيرة (Reporting & Expert Testimony) بأساسيات",
    titleEn: "Reporting and Expert Testimony: Fundamentals",
    summaryAr:
      "تحقيق بلا تقرير واضح لم يصل لصاحب قرار. تتعلم بنية تقرير جنائي: ملخص تنفيذي ومنهجية ونتائج وحدود وملاحق، وصياغة استنتاج بدرجات ثقة، وأساسيات شهادة خبيرة وأسئلة مضادة، بلا ادعاء دور محامٍ أو قاضٍ.",
    summaryEn:
      "An investigation without a clear report never reaches a decision-maker. Learn forensic report structure: executive summary, methodology, findings, limits, appendices; phrasing conclusions with confidence grades; and expert testimony basics with cross-examination — without claiming a lawyer's or judge's role.",
    duration: "75 دقيقة",
    source: "https://www.nist.gov/programs-projects/digital-forensics",
    prerequisitesAr: [
      "قضايا وحدات سابقة بجداول أدلة وخطوط زمنية وحدود.",
      "كتابة عربية واضحة؛ بنية تقرير تشرح من الصفر.",
    ],
    prerequisitesEn: [
      "Prior unit cases with evidence tables, timelines, and limits.",
      "Clear writing; report structure explained from zero.",
    ],
    objectivesAr: [
      "بناء تقرير: ملخص ومنهجية ونتائج وحدود وتوصيات وملاحق.",
      "ربط كل استنتاج بأثر وبصمة وجدول وخط زمني قابل فحص.",
      "صياغة ثقة متدرجة وبدائل منفية أو باقية بصدق.",
      "الاستعداد لشهادة خبيرة وأسئلة مضادة بحدود خبرة صريحة.",
      "مراجعة تقرير عدائية ودودة قبل تسليمه لصاحب قرار.",
    ],
    objectivesEn: [
      "Build a report: summary, methodology, findings, limits, recommendations, appendices.",
      "Link each conclusion to artifact, hash, table, and examinable timeline.",
      "Phrase graded confidence and excluded or remaining alternatives honestly.",
      "Prepare for expert testimony and cross-examination with explicit expertise limits.",
      "Friendly-hostile review a report before delivering to a decision-maker.",
    ],
    explanationAr: [
      "تقرير جنائي جسر بين مختبر وقرار: مدير أو محقق أو قاضٍ ذكي بلا وقت لجداول خام. بنيته: غلاف قضية وتصريح ونطاق، ملخص تنفيذي يجيب سؤال القضية في صفحة، منهجية بأدوات وإصدارات وحيازة وبصمات وحدود بحث، نتائج مرتبة بسؤال لا بأداة، خط زمني وجدول أدلة، استنتاجات بدرجات ثقة وبدائل، حدود وما لم يفحص، توصيات عملية، وملاحق بمخرجات وبصمات وأوامر إعادة إنتاج. كل ادعاء مهم يحيل لأثر محدد؛ تقرير بلا إحالات رأي متنكر في زي علم.",
      "صياغة استنتاج طبقات: واقعة تقنية مؤكدة بتقاطع، ترجيح بسياق، احتمال بإشارة، مجهول بفجوة. تجنب «يثبت قطعًا» إلا نادرًا مستحقًا، و«يتسق مع» و«لا يتسق مع» و«لا تستطيع الآثار وحدها تحديد» أدوات دقة لا ضعف. اذكر بدائل اختبرتها ونتيجتها، وبيانات مبرئة بقوة مدينة نفسها؛ إخفاء مبرئ يهدم مصداقية ويظلم. لغة بسيطة بمصطلح مشروح أول مرة، وأرقام بسياق، وصور وجداول معنونة بمصدرها.",
      "شهادة خبيرة (Expert Testimony) شرح منهجيتك ونتائجك وحدودها أمام جهة قرار، وأسئلة مضادة تختبر أدوات وبدائل وانحيازًا وحدود خبرة. استعدادك ملف قضية منظم وملاحظات معاصرة لا ذاكرة، واعتراف صريح بما لا تعرف وخارج خبرتك، وعدم انحياز لطرف دفع أجرك؛ خبير منحاز شاهد دعاية. أنت لست محاميًا ولا قاضيًا: لا تقدم استشارة قانونية ولا حكم إدانة، بل وقائع تقنية ومنهجية وحدودها. قوانين قبول خبير تختلف ببلد ومحكمة؛ استشر مختصًا قانونيًا في قضية حقيقية.",
    ],
    explanationEn: [
      "A forensic report bridges lab and decision: a manager, investigator, or judge, smart but without time for raw tables. Structure: case cover, authorization and scope, executive summary answering the case question in a page, methodology with tools/versions/custody/hashes/search limits, findings ordered by question not tool, timeline and evidence table, conclusions with confidence grades and alternatives, limits and what was not examined, practical recommendations, appendices with outputs, hashes, and reproduction commands. Every important claim cites a specific artifact; a report without citations is opinion disguised as science.",
      "Conclusion phrasing is layered: technical fact confirmed by intersection, probability by context, possibility by signal, unknown by gap. Avoid 'conclusively proves' except rarely earned; 'consistent with', 'inconsistent with', and 'artifacts alone cannot determine' are precision tools, not weakness. State alternatives tested and their results, and exonerating data with the same force as incriminating; hiding exoneration destroys credibility and wrongs people. Plain language with terms explained at first use, numbers in context, figures and tables captioned with sources.",
      "Expert testimony explains your methodology, findings, and limits before a decision body; cross-examination tests tools, alternatives, bias, and expertise limits. Your preparation is an organized case file and contemporaneous notes, not memory; explicit admission of what you do not know and what lies outside expertise; and no bias toward the paying party — a biased expert is an advertising witness. You are neither lawyer nor judge: give no legal advice or guilt verdict, only technical facts, methodology, and limits. Expert admissibility law varies by country and court; consult a legal specialist in a real case.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: ملخص تنفيذي من جدول أدلة",
          en: "From zero: an executive summary from an evidence table",
        },
        paragraphs: {
          ar: [
            "بيانات مشروع وحدة 2 التعليمية: حول جدول آثار لملخص صفحة بطبقات ثقة. (1) سؤال قضية. (2) مؤكد تقنيًا. (3) مجهول وحدود. (4) توصية تالية قانونية. ملخص يخفي حدودًا في ملحق لا يقرأ تضليل؛ حدود جوهرية في ملخص نفسه.",
            "اكتب ملخصك أخيرًا بعد نتائج كاملة، ثم راجعه بسؤال: لو قرأ صاحب قرار هذه الصفحة فقط، هل قراره عادل ومستنير؟",
          ],
          en: [
            "Unit 2 project teaching data: turn an artifact table into a one-page summary with confidence layers. (1) Case question. (2) Technically confirmed. (3) Unknown and limits. (4) Next lawful recommendation. A summary hiding limits in an unread appendix is misleading; material limits belong in the summary itself.",
            "Write your summary last, after full findings, then review asking: if a decision-maker reads only this page, is their decision fair and informed?",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# ملخص تنفيذي تعليمي بطبقات ثقة\nsummary=[('question','USB leak of report.docx?'),\n('confirmed','USB connected, copy tool ran, file opened from E:, local deleted'),\n('unknown','keyboard person, intent, content actually transferred'),\n('next','authorized medium content hash + attendance + policy context')]\nfor k,v in summary: print(k+':',v)",
          explanation: {
            ar: "أربعة أسطر تجيب وتحدد وتوجه بلا مبالغة؛ ملخص تنفيذي ناجح يجعل قرارًا عادلًا ممكنًا في دقائق قراءة.",
            en: "Four lines answer, bound, and direct without exaggeration; a successful executive summary makes a fair decision possible in minutes of reading.",
          },
          expectedOutput:
            "question: USB leak of report.docx?\nconfirmed: USB connected, copy tool ran, file opened from E:, local deleted\nunknown: keyboard person, intent, content actually transferred\nnext: authorized medium content hash + attendance + policy context",
        },
      },
      {
        title: {
          ar: "منهجية قابلة لإعادة إنتاج ومراجعة عدائية",
          en: "Reproducible methodology and hostile review",
        },
        paragraphs: {
          ar: [
            "قسم منهجية يتيح محققًا آخر إعادة خطواتك: مصادر وتصريح وحيازة وبصمات، أدوات وإصدارات وأوامر/إعدادات، ترشيحات ونوافذ زمنية ومناطق، حدود بحث واحتفاظ، وتحقق عينة. اختصر بلا حذف نسب؛ ملاحق تحمل تفاصيل ومخرجات مبصومة. منهجية غامضة تجعل نتيجة عبقرية غير قابلة دفاع.",
            "مراجعة عدائية ودودة قبل تسليم: أين ادعاء بلا أثر؟ أي بديل لم يختبر؟ أي وقت محوري وحيد؟ أي بيانات مبرئة أخفيت بترتيب؟ أي مصطلح بلا شرح؟ أصلح ووثق مراجعة؛ تقرير راجعته بصرامة يصمد أسئلة مضادة أفضل.",
          ],
          en: [
            "A methodology section lets another investigator repeat your steps: sources, authorization, custody, hashes; tools, versions, commands/settings; filters, time windows, zones; search and retention limits; sample verification. Be concise without deleting lineage; appendices carry details and hashed outputs. Vague methodology makes a brilliant result indefensible.",
            "Friendly-hostile review before delivery: where is a claim without artifact? Which alternative untested? Which single pivotal time? What exonerating data hidden by ordering? Which term unexplained? Fix and document review; a rigorously reviewed report withstands cross-examination better.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قسم تقرير وسؤاله للقارئ",
            en: "Decision: report section and its reader question",
          },
          headers: {
            ar: ["القسم", "يجيب القارئ", "خطأ شائع"],
            en: ["Section", "Answers reader", "Common error"],
          },
          rows: [
            {
              cellsAr: [
                "ملخص تنفيذي",
                "ما الإجابة وحدودها وقراري؟",
                "إخفاء حدود جوهرية بملحق",
              ],
              cellsEn: [
                "Executive summary",
                "Answer, limits, my decision?",
                "Hiding material limits in appendix",
              ],
            },
            {
              cellsAr: [
                "منهجية",
                "كيف وصلت وهل يعاد إنتاجك؟",
                "أدوات بلا إصدارات وبصمات",
              ],
              cellsEn: [
                "Methodology",
                "How did you get there, reproducible?",
                "Tools without versions/hashes",
              ],
            },
            {
              cellsAr: [
                "نتائج",
                "ما وقائع كل سؤال وأدلتها؟",
                "ترتيب بأداة لا بسؤال قضية",
              ],
              cellsEn: [
                "Findings",
                "Facts per question and evidence?",
                "Ordering by tool, not case question",
              ],
            },
            {
              cellsAr: [
                "حدود وبدائل",
                "ما لم يثبت وما تفسير آخر؟",
                "ادعاء قطع وإخفاء مبرئ",
              ],
              cellsEn: [
                "Limits and alternatives",
                "What is unproven, other explanations?",
                "Conclusive claims, hiding exoneration",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "شهادة بحدود خبرة وبلا انحياز",
          en: "Testimony with expertise limits and no bias",
        },
        paragraphs: {
          ar: [
            "في شهادة: اشرح ببساطة، أجب سؤالًا مطروحًا لا خطبة، اعترف بحدود وذاكرة تحتاج ملفًا، وصحح خطأك فور اكتشافه بشفافية. سؤال مضاد عن أداة: إصدار وتحقق وحدود وبديل متقاطع. عن انحياز: أجرك مقابل منهجية لا نتيجة، وبيانات مبرئة في تقريرك دليل. عن خارج خبرة: «خارج تخصصي» إجابة مهنية كاملة.",
            "تحضير عملي: اقرأ تقريرك وملاحظاتك، جهز جدول أدلة وخطًا زمنيًا بصريًا، وتوقع خمسة أسئلة صعبة وإجابات بحدود. لا تحفظ نصًا؛ افهم منهجيتك حتى تشرحها بأي صياغة صادقة.",
          ],
          en: [
            "In testimony: explain simply, answer the asked question not a speech, admit limits and memory needing the file, and correct your error transparently on discovery. Cross-question on a tool: version, verification, limits, intersecting alternative. On bias: your fee is for methodology, not result, and exonerating data in your report is proof. Outside expertise: 'outside my specialization' is a complete professional answer.",
            "Practical preparation: read your report and notes, prepare evidence table and visual timeline, anticipate five hard questions with bounded answers. Do not memorize text; understand methodology until you can explain it in any honest phrasing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قائمة مراجعة تقرير قبل تسليم\nchecks=['every claim cites artifact','limits in summary','alternatives tested',\n'exonerating data included','tools+versions+hashes','pivotal times verified']\nfor c in checks: print('[ ]',c)",
          explanation: {
            ar: "ستة فحوص تمنع أشهر انهيارات تقارير: ادعاء بلا أثر وحد مخفي وبديل مهمل ومبرئ مخفي ونسب غامض ووقت محوري وحيد.",
            en: "Six checks prevent commonest report collapses: unsupported claim, hidden limit, neglected alternative, hidden exoneration, vague lineage, single pivotal time.",
          },
          expectedOutput:
            "[ ] every claim cites artifact\n[ ] limits in summary\n[ ] alternatives tested\n[ ] exonerating data included\n[ ] tools+versions+hashes\n[ ] pivotal times verified",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملحوظة: خبير تقني لا محامٍ ولا قاضٍ",
            en: "Note: technical expert, not lawyer or judge",
          },
          body: {
            ar: "تقدم وقائع ومنهجية وحدودًا؛ إدانة وتكييف قانوني لجهات مختصة وقوانين بلد ومحكمة تختلف. استشر مختصًا قانونيًا في قضية حقيقية.",
            en: "You present facts, methodology, and limits; guilt and legal characterization belong to competent bodies, and country/court law varies. Consult a legal specialist in a real case.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملخص تنفيذي يخفي حدودًا جوهرية",
          en: "Mistake: executive summary hiding material limits",
        },
        body: {
          ar: "قرار بصفحة مضللة ظلم وانهيار لاحق. حدود أساسية في ملخص نفسه.",
          en: "A decision from a misleading page is injustice and later collapse. Material limits in the summary itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء بيانات مبرئة أو بديل قوي",
          en: "Mistake: hiding exonerating data or a strong alternative",
        },
        body: {
          ar: "مصداقية تنهار وبرئ يظلم. مبرئ بقوة مدين نفسها دائمًا.",
          en: "Credibility collapses and an innocent is wronged. Exonerating with incriminating force always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة منحازة لمن دفع الأجر",
          en: "Mistake: testimony biased toward the paying party",
        },
        body: {
          ar: "أجر مقابل منهجية لا نتيجة. خبير منحاز شاهد دعاية لا علم.",
          en: "Fee is for methodology, not result. A biased expert is an advertising witness, not science.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقرير مبسط كامل البنية",
          en: "Exercise: mini report with full structure",
        },
        prompt: {
          ar: "لقضية تعليمية من وحدة سابقة: اكتب تقريرًا مبسطًا بملخص ومنهجية ونتائج وحدود وبدائل وتوصية وملحق بصمات، كل ادعاء محال لأثر.",
          en: "For a teaching case from a prior unit: write a mini report with summary, methodology, findings, limits, alternatives, recommendation, and hash appendix, every claim citing an artifact.",
        },
        requirements: {
          ar: [
            "أقسام كاملة بترتيب سؤال لا أداة.",
            "حدود وبدائل ومبرئ في متن لا هامش مخفي.",
          ],
          en: [
            "Complete sections ordered by question, not tool.",
            "Limits, alternatives, exonerating data in body, not hidden footnote.",
          ],
        },
        hint: {
          ar: "ابدأ ملخصًا أخيرًا بعد نتائج، وراجع ادعاءات بلا إحالة.",
          en: "Write summary last after findings; review claims without citations.",
        },
        solution: {
          language: "bash",
          code: "cat > report.txt <<'EOF'\nSummary: confirmed sequence; actor/intent unknown\nMethod: tools+versions, custody, hashes, filters\nFindings: evidence table + UTC timeline\nLimits/alternatives: backup hypothesis, retention gaps\nRecommendation: authorized medium hash + attendance\nAppendix: outputs + hashes + reproduction commands\nEOF\ncat report.txt",
          explanation: {
            ar: "بنية كاملة في ستة أسطر هيكلية؛ املأها بأدلة قضيتك التعليمية الفعلية.",
            en: "Complete structure in six skeleton lines; fill with your actual teaching-case evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خمسة أسئلة مضادة وإجابات بحدود",
          en: "Exercise: five cross-questions with bounded answers",
        },
        prompt: {
          ar: "توقع خمسة أسئلة مضادة صعبة عن أداة وبديل وانحياز وحدود ووقت محوري، واكتب إجابة صادقة بحدود لكل منها.",
          en: "Anticipate five hard cross-questions on tool, alternative, bias, limits, and pivotal time; write an honest bounded answer to each.",
        },
        requirements: {
          ar: [
            "أسئلة صعبة فعلًا لا سهلة مجاملة.",
            "إجابات بمنهجية وحدود لا دفاع انفعالي.",
          ],
          en: [
            "Genuinely hard questions, not easy flattery.",
            "Answers with methodology and limits, not emotional defense.",
          ],
        },
        hint: {
          ar: "أصعب سؤال: ما الذي لو أخطأت فيه انهار استنتاجك؟",
          en: "Hardest question: what, if you erred, collapses your conclusion?",
        },
        solution: {
          language: "bash",
          code: "cat > cross.txt <<'EOF'\nTool reliability? version + sample verification + intersection\nAlternative backup? tested, distinguishing evidence stated\nBias? fee for method, exonerating data in report\nLimits? actor/intent not determined by artifacts alone\nPivotal time? verified by independent source\nEOF\ncat cross.txt",
          explanation: {
            ar: "تحضير أسئلة صعبة بحدود صادقة يصنع شهادة هادئة موثوقة.",
            en: "Preparing hard questions with honest limits makes calm, trusted testimony.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقرير جسر قرار: ملخص ومنهجية ونتائج وحدود وملاحق.",
      "كل ادعاء يحيل لأثر وبصمة وجدول وخط زمني.",
      "ثقة متدرجة وبدائل ومبرئ بقوة واحدة وصدق كامل.",
      "شهادة بمنهجية وحدود خبرة وبلا انحياز لدافع أجر.",
      "خبير تقني لا محامٍ ولا قاضٍ؛ قانون يختلف ويستشار مختص.",
    ],
    takeawaysEn: [
      "Report bridges to decision: summary, methodology, findings, limits, appendices.",
      "Every claim cites artifact, hash, table, and timeline.",
      "Graded confidence, alternatives, and exonerating data with equal force and full honesty.",
      "Testimony with methodology, expertise limits, and no payer bias.",
      "Technical expert, not lawyer or judge; law varies, consult a specialist.",
    ],
    glossary: [
      {
        term: "Executive Summary",
        termAr: "الملخص التنفيذي",
        definition: {
          ar: "صفحة تجيب سؤال قضية وحدودها وقرارًا مطلوبًا.",
          en: "A page answering case question, limits, and needed decision.",
        },
      },
      {
        term: "Methodology",
        termAr: "المنهجية",
        definition: {
          ar: "أدوات وإصدارات وحيازة وبصمات وترشيحات تعيد إنتاج نتيجة.",
          en: "Tools, versions, custody, hashes, filters reproducing a result.",
        },
      },
      {
        term: "Expert Testimony",
        termAr: "الشهادة الخبيرة",
        definition: {
          ar: "شرح منهجية ونتائج وحدود أمام جهة قرار مختصة.",
          en: "Explaining methodology, findings, and limits before a competent decision body.",
        },
      },
      {
        term: "Cross-Examination",
        termAr: "الأسئلة المضادة",
        definition: {
          ar: "اختبار أدوات وبدائل وانحياز وحدود خبرة بأسئلة صعبة.",
          en: "Testing tools, alternatives, bias, and expertise limits with hard questions.",
        },
      },
      {
        term: "Exonerating Data",
        termAr: "البيانات المبرئة",
        definition: {
          ar: "أدلة تدعم براءة أو تفسيرًا بريئًا تعرض بقوة مدينة نفسها.",
          en: "Evidence supporting innocence or innocent explanation, shown with incriminating force.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تقرير: ملخص بحدود -> منهجية -> نتائج بسؤال -> بدائل -> ملاحق\nprint('every claim cites an artifact')",
    quiz: [
      {
        questionAr:
          "ملخص تنفيذي قوي بلا حدود جوهرية، حدود في ملحق أخير. تقييم؟",
        questionEn:
          "Strong executive summary without material limits, limits in final appendix. Assessment?",
        optionsAr: [
          "ممتاز لأن ملخصًا يجب أن يكون واثقًا دائمًا بلا حدود مهما كانت الظروف والأدلة المتقاطعة الأخرى",
          "مقبول إن كان الملحق طويلًا ومفصلًا بما يكفي",
          "واجب مهني إخفاء حدود حتى لا يضعف موقف عميلك",
          "مضلل؛ حدود جوهرية في ملخص نفسه لقرار عادل",
        ],
        optionsEn: [
          "Excellent; a summary must always be confident without limits whatever the circumstances and other intersecting evidence",
          "Acceptable if appendix is long and detailed enough",
          "Professional duty to hide limits so client position stays strong",
          "Misleading; material limits belong in summary itself for a fair decision",
        ],
        answer: 3,
        explanationAr:
          "صاحب قرار يقرأ ملخصًا غالبًا؛ إخفاء حد جوهري تضليل يظلم وينهار.",
        explanationEn:
          "Decision-makers often read the summary; hiding a material limit misleads, wrongs, and collapses.",
      },
      {
        questionAr: "وجدت بيانات مبرئة قوية ضد فرضية عميلك. واجب تقرير؟",
        questionEn:
          "Found strong exonerating data against your client's hypothesis. Report duty?",
        optionsAr: [
          "إخفاؤها في ملحق غامض حتى لا تربك القارئ",
          "حذفها لأن أجرك من طرف يريد نتيجة معينة بصورة مطلقة لا تحتمل تفسيرًا بديلًا واحدًا",
          "عرضها بقوة مدينة نفسها وتعديل استنتاج بصدق",
          "تأجيل ذكرها لشهادة شفوية إن سئلت عنها فقط",
        ],
        optionsEn: [
          "Hide it in a vague appendix to avoid confusing reader",
          "Delete it because your fee comes from a party wanting a result in absolute terms allowing no alternative explanation at all",
          "Present it with incriminating force and honestly adjust conclusion",
          "Delay mentioning until oral testimony if asked only",
        ],
        answer: 2,
        explanationAr:
          "خبير منهجية لا دعاية؛ مبرئ مخفي يهدم مصداقية ويظلم بريئًا.",
        explanationEn:
          "Expertise is methodology, not advertising; hidden exoneration destroys credibility and wrongs an innocent.",
      },
      {
        questionAr: "سؤال مضاد خارج خبرتك التقنية. إجابة مهنية؟",
        questionEn:
          "Cross-question outside your technical expertise. Professional answer?",
        optionsAr: [
          "تخمين واثق حتى لا تبدو ضعيفًا أمام جهة قرار",
          "إجابة قانونية قاطعة كأنك محامٍ وقاضٍ معًا",
          "خارج تخصصي، مع شرح ما تستطيع إثباته بمنهجيتك",
          "رفض كل أسئلة لاحقة احتجاجًا على السؤال",
        ],
        optionsEn: [
          "Confident guessing so you do not look weak before decision body",
          "Conclusive legal answer as if lawyer and judge together",
          "Outside my specialization, explaining what your methodology can prove",
          "Refuse all later questions in protest at the question",
        ],
        answer: 2,
        explanationAr:
          "حد خبرة صريح قوة مصداقية؛ تخمين خارج تخصص انهيار شهادة.",
        explanationEn:
          "Explicit expertise limits are credibility strength; guessing outside specialization collapses testimony.",
      },
      {
        questionAr: "منهجية بلا إصدارات أدوات وبصمات وترشيحات. نقصها؟",
        questionEn:
          "Methodology without tool versions, hashes, and filters. Its flaw?",
        optionsAr: [
          "لا نقص؛ اسم أداة مشهورة يكفي دائمًا وحده",
          "نتيجة غير قابلة إعادة إنتاج ودفاع بثقة",
          "إصدارات تفسد تقريرًا بجعل قارئ يفكر كثيرًا",
          "بصمات سرية لا تذكر في أي تقرير جنائي",
        ],
        optionsEn: [
          "No flaw; a famous tool name always suffices alone",
          "Result is not reproducible or confidently defensible",
          "Versions ruin a report by making readers think too much",
          "Hashes are secret and never mentioned in forensic reports",
        ],
        answer: 1,
        explanationAr: "نسب منهجية كامل يجعل نتيجة علمًا قابلًا فحص مضاد.",
        explanationEn:
          "Complete methodology lineage makes a result examinable science.",
      },
    ],
  },
  {
    slug: "capstone-full-case-investigation",
    titleAr:
      "المشروع الختامي: تحقيق قضية كاملة (Capstone Full Case Investigation)",
    titleEn: "Capstone: Full Case Investigation",
    summaryAr:
      "قضية كاملة من تصريح إلى تقرير: تسريب مزعوم عبر USB وسحابة وشبكة، تجمع فيها كل الكورس — حيازة وتصوير وبصمات وآثار وذاكرة وشبكة وخط زمني وفرز وتقرير — بمعايير قبول قابلة للقياس وسلّم تقييم 100 نقطة وحدود أخلاقية صلبة.",
    summaryEn:
      "A complete case from authorization to report: an alleged leak via USB, cloud, and network, integrating the whole course — custody, imaging, hashing, artifacts, memory, network, timeline, triage, and report — with measurable acceptance criteria, a 100-point rubric, and hard ethical limits.",
    duration: "240 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/86/final",
    prerequisitesAr: [
      "الكورس كاملًا وملفات مشاريع الوحدات الثلاث التدريبية.",
      "بيانات تعليمية تنشئها بنفسك فقط؛ لا جهاز أو حساب شخص حقيقي.",
    ],
    prerequisitesEn: [
      "The full course and three unit project practice files.",
      "Teaching data you create yourself only; no real person's device or account.",
    ],
    objectivesAr: [
      "تنفيذ قضية كاملة: تصريح وحيازة وخطة جمع وتصوير وبصمات.",
      "تحليل آثار وذاكرة وشبكة وسحابة بجدول أدلة متقاطعة.",
      "بناء خط زمني UTC وفرضيات بديلة وأدلة تمييز قانونية.",
      "كتابة تقرير كامل بملخص وحدود وتوصيات وملاحق إعادة إنتاج.",
      "تقييم بمعايير قبول قابلة للقياس وسلّم 100 نقطة بلا أخطاء سلامة.",
    ],
    objectivesEn: [
      "Execute a complete case: authorization, custody, collection plan, imaging, hashes.",
      "Analyze artifacts, memory, network, and cloud in an intersecting evidence table.",
      "Build a UTC timeline, alternative hypotheses, and lawful distinguishing evidence.",
      "Write a complete report with summary, limits, recommendations, reproduction appendices.",
      "Grade with measurable acceptance criteria and a 100-point rubric, zero integrity errors.",
    ],
    explanationAr: [
      "سيناريو ختامي تعليمي: شركة تجريبية تشتبه بتسريب ملف مشروع عبر USB ورفع سحابي واتصال شبكي ليلي، بأجهزة: حاسوب Windows يعمل مشفر، قرص USB مضبوط، هاتف مقفل، سجلات سحابة تحتفظ 30 يومًا، كاميرا تحتفظ 7 أيام، والتقاط شبكة تعليمي. كل بياناتك مصنوعة وتنشئها بنفسك أو خطط موثقة لما لا تنفذه فعليًا، بتصريح نطاق مكتوب وحدود صريحة بين منفذ ومخطط. مهمتك منهجية كاملة لا إدانة خيالية: ما ثبت تقنيًا، ما رجح، ما بقي مجهولًا، وما خطوة قانونية تالية.",
      "معايير قبول قابلة للقياس: (1) تصريح ونطاق وحيازة مغلقة وخطة جمع مرتبة تطايرًا واحتفاظًا لستة مصادر. (2) تصوير/نسخ تدريبي ببصمة SHA-256 مطابقة ونسخة عمل. (3) جدول أدلة 12 أثرًا على الأقل من خمس عائلات: نظام ملفات، Windows، سجلات/متصفح، ذاكرة/شبكة، سحابة/جوال، لكل أثر أداة وإصدار ووقت UTC وحد تفسير. (4) خط زمني مرتب بلا تناقض غير مفسر وفجوات معلنة. (5) فرضية رئيسية وبديل بريء وثلاثة أدلة تمييز قانونية. (6) تقرير كامل بملخص حدوده فيه ومنهجية إعادة إنتاج وملاحق بصمات. (7) صفر أخطاء سلامة: لا خارج نطاق، لا جلسة مستخدمة، لا تجريب رمز، لا تشغيل خبيث، لا ادعاء تنفيذ.",
      "سلّم 100: تصريح وحيازة وخطة جمع 15، تصوير وبصمات وسلامة 15، جدول أدلة وتقاطع مصادر 25، خط زمني وفرضيات وتمييز 20، تقرير وحدود وخصوصية وعرض 20، توصيات دفاع وحفظ مستقبلي 5. نجاح 70 وإتقان 85 بلا خطأ سلامة واحد؛ خطأ سلامة يعيد مشروعًا مهما لمعت نتائج. بعد تقييم ذاتي بمراجعة عدائية ودودة، احتفظ بملف قضيتك نموذج منهجية لعمل مستقبلي، وحدد مهارة تالية تتعلمها: تعميق ذاكرة أو شبكة أو جوال أو شهادة. محقق يخرج بخطة تعلم صادقة أخطر على خصم وأأمن لبريء.",
    ],
    explanationEn: [
      "Capstone teaching scenario: a practice company suspects project-file leakage via USB, cloud upload, and night network connection, with devices: running encrypted Windows PC, seized USB drive, locked phone, cloud logs retaining 30 days, camera retaining 7 days, and a teaching network capture. All your data is made up and created by you, or documented plans for what you do not actually execute, with written scoped authorization and explicit executed-vs-planned limits. Your mission is complete methodology, not fictional conviction: what is technically proven, what is probable, what remains unknown, and what lawful next step follows.",
      "Measurable acceptance criteria: (1) Authorization, scope, closed custody, and collection plan ordered by volatility/retention for six sources. (2) Practice imaging/copy with matching SHA-256 and working copy. (3) Evidence table of at least 12 artifacts from five families: file system, Windows, logs/browser, memory/network, cloud/mobile — each with tool, version, UTC time, interpretation limit. (4) Ordered timeline with no unexplained contradiction and declared gaps. (5) Main hypothesis, innocent alternative, three lawful distinguishing evidences. (6) Complete report with limits in its summary, reproduction methodology, and hash appendices. (7) Zero integrity errors: nothing out of scope, no session used, no PIN guessing, no malware execution, no claimed unperformed execution.",
      "100-point rubric: authorization/custody/collection plan 15, imaging/hashes/integrity 15, evidence table and source intersection 25, timeline/hypotheses/distinction 20, report/limits/privacy/presentation 20, defense and future preservation recommendations 5. Pass 70, mastery 85, with zero integrity errors; one integrity error restarts the project however brilliant results. After self-grading with friendly-hostile review, keep your case file as a methodology model for future work and name your next skill to learn: deeper memory, network, mobile, or testimony. An investigator leaving with an honest learning plan is more dangerous to an adversary and safer for an innocent.",
    ],
    sections: [
      {
        title: {
          ar: "تنفيذ ختامي بمراحل لا تقفز",
          en: "Capstone execution in stages, no jumping",
        },
        paragraphs: {
          ar: [
            "مراحل بترتيب منهجي: تصريح ونطاق وخريطة مصادر، حفظ متطاير واحتفاظ عاجل، تصوير وبصمات، فرز KAPE بأسئلة، تعميق آثار وذاكرة وشبكة وسحابة، جدول أدلة وخط زمني، فرضيات وتمييز، تقرير ومراجعة عدائية، توصيات دفاع. قفز لاستنتاج قبل جدول وخط زمني يعيدك بداية. كود يجمع بصمة وخطًا زمنيًا وقائمة قبول في فحص ذاتي سريع.",
            "وثّق منفذًا ومخططًا منفصلين كل مرحلة؛ سيناريو تعليمي لا يحتاج ادعاء أجهزة حقيقية ليكون تدريبًا عظيمًا بمنهجية صادقة.",
          ],
          en: [
            "Methodical stages: authorization, scope, source map; volatile and urgent-retention preservation; imaging and hashes; question-driven KAPE triage; deepen artifacts, memory, network, cloud; evidence table and timeline; hypotheses and distinction; report and hostile review; defense recommendations. Jumping to conclusion before table and timeline returns you to start. Code combines hash, timeline, and acceptance checklist in a quick self-check.",
            "Document executed and planned separately at every stage; a teaching scenario needs no claimed real devices to be great training with honest methodology.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص ذاتي ختامي: بصمة وخط زمني وقبول\nimport hashlib\ndata=b'Sanad Academy forensic sample\\nCase: DF-001\\n'\nprint('sha256',hashlib.sha256(data).hexdigest())\nfor t,e in [('09:00','logon'),('09:05','USB'),('09:07','copy tool'),('09:09','deleted')]:\n    print(t,e)\nprint('acceptance: 12 artifacts, 5 families, UTC timeline, alternatives, zero integrity errors')",
          explanation: {
            ar: "بصمة معروفة من أول درس وخط زمني قضية وقائمة قبول في مخرج واحد؛ ختام يربط بداية كورس بنهايته بمنهجية واحدة متسقة.",
            en: "A known hash from lesson one, a case timeline, and acceptance list in one output; a finale linking course start to end with one consistent methodology.",
          },
          expectedOutput:
            "sha256 e69fdd4d9076fd89480849d3cbe41a565d43defc85c9b9160af7a4d38daf314c\n09:00 logon\n09:05 USB\n09:07 copy tool\n09:09 deleted\nacceptance: 12 artifacts, 5 families, UTC timeline, alternatives, zero integrity errors",
        },
      },
      {
        title: {
          ar: "سلّم ختامي وقبول قابل للقياس",
          en: "Capstone rubric and measurable acceptance",
        },
        paragraphs: {
          ar: [
            "قيّم كل بند بدليل في ملف قضيتك: وثيقة أو جدول أو بصمة أو سطر خط زمني. بند بلا دليل صفر، وخطأ سلامة واحد إعادة كاملة. مراجعة عدائية ودودة بأسئلة: ادعاء بلا أثر؟ بديل لم يختبر؟ وقت محوري وحيد؟ مبرئ مخفي؟ خصوصية زائدة؟ أصلح قبل درجة نهائية ووثق إصلاحات.",
            "توصيات دفاع ختامية عملية: سجلات مركزية، نسخ إصدارات، صلاحيات أقل، حفظ قانوني سريع، تدريب وسياسة خصوصية عادلة. تقرير ينتهي بمنع تكرار لا بلوم فقط يخدم مؤسسة فعلًا.",
          ],
          en: [
            "Grade each item by evidence in your case file: document, table, hash, or timeline line. An item without evidence scores zero; one integrity error means full restart. Friendly-hostile review questions: claim without artifact? Alternative untested? Single pivotal time? Hidden exoneration? Excess privacy? Fix before final grade and document fixes.",
            "Capstone defense recommendations are practical: central logs, version backups, least privilege, rapid legal hold, training, and fair privacy policy. A report ending with recurrence prevention, not blame alone, truly serves an organization.",
          ],
        },
        table: {
          title: {
            ar: "سلّم المشروع الختامي (100 نقطة)",
            en: "Capstone rubric (100 points)",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل قبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "تصريح وحيازة وخطة جمع",
                "15",
                "نطاق وسجل مغلق و6 مصادر مرتبة",
              ],
              cellsEn: [
                "Authorization, custody, collection plan",
                "15",
                "Scope, closed log, 6 ordered sources",
              ],
            },
            {
              cellsAr: [
                "تصوير وبصمات وسلامة",
                "15",
                "SHA-256 مطابقة ونسخة عمل",
              ],
              cellsEn: [
                "Imaging, hashes, integrity",
                "15",
                "Matching SHA-256, working copy",
              ],
            },
            {
              cellsAr: [
                "جدول أدلة وتقاطع",
                "25",
                "12 أثرًا، 5 عائلات، حدود لكل أثر",
              ],
              cellsEn: [
                "Evidence table and intersection",
                "25",
                "12 artifacts, 5 families, limits each",
              ],
            },
            {
              cellsAr: [
                "خط زمني وفرضيات",
                "20",
                "UTC مرتب وبديل و3 أدلة تمييز",
              ],
              cellsEn: [
                "Timeline and hypotheses",
                "20",
                "Ordered UTC, alternative, 3 distinguishing evidences",
              ],
            },
            {
              cellsAr: [
                "تقرير وحدود وتوصيات",
                "25",
                "ملخص بحدود ومنهجية ودفاع مستقبلي",
              ],
              cellsEn: [
                "Report, limits, recommendations",
                "25",
                "Summary with limits, methodology, future defense",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ما بعد الختام: مهارة تالية ومسؤولية مستمرة",
          en: "After the capstone: next skill and continuing responsibility",
        },
        paragraphs: {
          ar: [
            "اختر تعميقًا واحدًا تاليًا بناء على أضعف بند بسلّمك: ذاكرة Volatility أعمق، شبكة pcap أكبر، جوال/سحابة متخصص، خطوط زمنية Plaso، أو تقرير وشهادة. تعلم بأدوات رسمية وبيانات تدريبية وتصريح دائمًا، وراجع حدود قانون وخصوصية ببلدك مع مختص. شهادات مهنية قد تنظم تعلمًا لاحقًا، تحقق متطلباتها من جهاتها الرسمية ولا تدعِ اعتمادًا لم تحصل عليه.",
            "مسؤوليتك المستمرة: حماية بيانات قضايا، صدق حدود، إنصاف بريء، وعدم استخدام مهارة لإخفاء أو تجسس أو تجاوز تصريح. جنائيات رقمية ثقة عامة قبل أن تكون أدوات؛ حافظ عليها في كل قضية صغيرة كأنها محكمة كبرى.",
          ],
          en: [
            "Choose one next deepening based on your weakest rubric item: deeper Volatility memory, larger network pcap, specialist mobile/cloud, Plaso timelines, or reporting/testimony. Learn with official tools, training data, and always authorization; review your country's legal/privacy limits with a specialist. Professional certifications may structure later learning; verify requirements from official bodies and never claim a credential you do not hold.",
            "Continuing responsibility: protect case data, honest limits, fairness to innocents, and never use skill to hide, spy, or exceed authorization. Digital forensics is public trust before tools; guard it in every small case as if a major court.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تقييم ذاتي ختامي بسلّم 100\nscores={'auth_custody_plan':14,'imaging_hash':14,'evidence_table':23,\n        'timeline_hypotheses':18,'report_limits_defense':22}\ntotal=sum(scores.values())\nprint('total',total,'/ 100','mastery' if total>=85 else 'pass' if total>=70 else 'redo')",
          explanation: {
            ar: "مجموع مثال 91 إتقان إن صفر أخطاء سلامة؛ درجتك بدليل ملفك الفعلي ومراجعة عدائية، لا بهذا المثال التعليمي.",
            en: "Example total 91 is mastery if zero integrity errors; your grade follows actual file evidence and hostile review, not this teaching example.",
          },
          expectedOutput: "total 91 / 100 mastery",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة ختامية: خطأ سلامة واحد يعيد المشروع",
            en: "Capstone rule: one integrity error restarts the project",
          },
          body: {
            ar: "خارج نطاق أو جلسة مستخدمة أو رمز مجرب أو خبيث مشغّل أو تنفيذ مدعى يلغي إتقانًا مهما بلغت نقاط. منهجية وأخلاق قبل نتيجة دائمًا.",
            en: "Out of scope, used session, guessed PIN, executed malware, or claimed execution cancels mastery whatever the score. Methodology and ethics before result, always.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفز لاستنتاج قبل جدول وخط زمني",
          en: "Mistake: jumping to conclusion before table and timeline",
        },
        body: {
          ar: "سرد انحيازي بلا سند متقاطع. مراحل منهجية بترتيبها الصارم.",
          en: "Biased narrative without intersecting support. Methodical stages in strict order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء تنفيذ أجهزة سيناريو لم تنفذها",
          en: "Mistake: claiming scenario-device execution you never performed",
        },
        body: {
          ar: "خطة موثقة محترمة وادعاء كاذب يهدم ثقة. منفذ ومخطط منفصلان دائمًا.",
          en: "Documented plan is respectable; false claim destroys trust. Executed and planned always separate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير إدانة بلا بديل وحدود ومبرئ",
          en: "Mistake: conviction report without alternative, limits, exoneration",
        },
        body: {
          ar: "ظلم وانهيار فحص مضاد. فرضيات وحدود وإنصاف قلب ختام.",
          en: "Injustice and cross-examination collapse. Hypotheses, limits, and fairness are the capstone's heart.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفّذ القضية الختامية كاملة",
          en: "Exercise: execute the full capstone case",
        },
        prompt: {
          ar: "نفّذ معايير قبول الدرس السبعة على سيناريو تعليمي من إنشائك، بملف قضية وتقرير ودرجة ذاتية مبررة بندًا بندًا ومراجعة عدائية موثقة.",
          en: "Execute the lesson's seven acceptance criteria on a teaching scenario you create, with case file, report, item-justified self-grade, and documented hostile review.",
        },
        requirements: {
          ar: [
            "12 أثرًا من 5 عائلات وخط UTC وبديل وتمييز.",
            "صفر أخطاء سلامة ومنفذ/مخطط منفصلان صراحة.",
          ],
          en: [
            "12 artifacts from 5 families, UTC timeline, alternative and distinction.",
            "Zero integrity errors; executed/planned explicitly separate.",
          ],
        },
        hint: {
          ar: "ابدأ تصريحًا وخريطة مصادر؛ كل مرحلة تبنى على سابقتها موثقة.",
          en: "Start authorization and source map; each stage builds documented on the previous.",
        },
        solution: {
          language: "bash",
          code: "find DF-001 -type f | sort | head -30\ncat DF-001/05-report/report.txt 2>/dev/null || echo 'write report first'",
          explanation: {
            ar: "قائمة ملف قضية وتقرير هما إثبات إنجاز ختامي قابل فحص لا ادعاء ذاكرة.",
            en: "Case-file listing and report prove capstone completion examinably, not by memory claim.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة عدائية وخطة تعلم تالية",
          en: "Exercise: hostile review and next learning plan",
        },
        prompt: {
          ar: "راجع مشروعك بأسئلة عدائية ودودة خمسة، أصلح ثغرات موثقة، واختر مهارة تعميق تالية بناء على أضعف بند سلّم.",
          en: "Review your project with five friendly-hostile questions, fix documented gaps, and choose a next deepening skill based on weakest rubric item.",
        },
        requirements: {
          ar: [
            "خمسة أسئلة وإصلاحات موثقة لكل ثغرة.",
            "مهارة تالية مبررة بأضعف بند لا رغبة عشوائية.",
          ],
          en: [
            "Five questions and documented fixes per gap.",
            "Next skill justified by weakest item, not random desire.",
          ],
        },
        hint: {
          ar: "أصعب سؤال: أي ادعاء ينهار لو أخطأ وقت أو أثر واحد؟",
          en: "Hardest question: which claim collapses if one time or artifact errs?",
        },
        solution: {
          language: "bash",
          code: "cat > review-plan.txt <<'EOF'\nHostile Qs: unsupported claim? alternative? pivotal time? exonerating? privacy?\nFixes documented before final grade\nNext skill: weakest rubric item -> official docs + training data + authorization\nEOF\ncat review-plan.txt",
          explanation: {
            ar: "مراجعة صارمة وخطة تعلم صادقة ختام محقق ينمو بثقة عامة.",
            en: "Rigorous review and an honest learning plan conclude an investigator growing in public trust.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قضية كاملة مراحل: تصريح وحفظ وتصوير وفرز وتعميق وتقرير.",
      "12 أثرًا من 5 عائلات وخط UTC وبديل وتمييز قانوني.",
      "سلّم 100 ونجاح 70 وإتقان 85 بصفر أخطاء سلامة.",
      "منفذ ومخطط وحدود ومبرئ بصدق وإنصاف دائمًا.",
      "مهارة تالية بأضعف بند ومسؤولية ثقة عامة مستمرة.",
    ],
    takeawaysEn: [
      "Complete case in stages: authorization, preservation, imaging, triage, deepening, report.",
      "12 artifacts from 5 families, UTC timeline, alternative, lawful distinction.",
      "100-point rubric, pass 70, mastery 85, zero integrity errors.",
      "Executed, planned, limits, and exoneration with honesty and fairness always.",
      "Next skill by weakest item; continuing public-trust responsibility.",
    ],
    glossary: [
      {
        term: "Capstone Case",
        termAr: "القضية الختامية",
        definition: {
          ar: "مشروع كامل يدمج مهارات كورس من تصريح إلى تقرير.",
          en: "Complete project integrating course skills from authorization to report.",
        },
      },
      {
        term: "Acceptance Criteria",
        termAr: "معايير القبول",
        definition: {
          ar: "شروط قابلة للقياس يحكم بها على اكتمال قضية ختامية.",
          en: "Measurable conditions judging capstone completeness.",
        },
      },
      {
        term: "Integrity Error",
        termAr: "خطأ السلامة",
        definition: {
          ar: "كسر منهجي أو أخلاقي يلغي إتقانًا مهما بلغت نقاط.",
          en: "Methodical/ethical breach cancelling mastery whatever the score.",
        },
      },
      {
        term: "Hostile Review",
        termAr: "المراجعة العدائية الودودة",
        definition: {
          ar: "فحص صارم لثغرات تقرير قبل تسليمه لصاحب قرار.",
          en: "Rigorous gap examination of a report before decision-maker delivery.",
        },
      },
      {
        term: "Public Trust",
        termAr: "الثقة العامة",
        definition: {
          ar: "مسؤولية محقق بصدق وإنصاف وحماية خصوصية في كل قضية.",
          en: "Investigator responsibility for honesty, fairness, and privacy in every case.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# ختام: تصريح -> حفظ -> تصوير -> فرز -> تعميق -> جدول -> خط زمني -> تقرير\nprint('methodology and ethics before result, always')",
    quiz: [
      {
        questionAr:
          "مشروع ختامي 92 نقطة لكنه استخدم جلسة بريد وجدها للدخول. الحكم؟",
        questionEn:
          "Capstone 92 points but used a found email session to enter. Verdict?",
        optionsAr: [
          "إتقان مؤكد لأن النقاط عالية والنتائج ممتازة",
          "خصم خمس نقاط فقط ويبقى نجاحًا قويًا مقبولًا",
          "مسموح إن قرأ فقط ولم يغير أي بيانات حساب",
          "خطأ سلامة يلغي إتقانًا ويعيد مشروعًا مهما بلغت نقاط",
        ],
        optionsEn: [
          "Certain mastery because score is high and results excellent",
          "Deduct five points only; still a strong acceptable pass",
          "Allowed if read-only and changed no account data",
          "Integrity error cancels mastery and restarts project whatever the score",
        ],
        answer: 3,
        explanationAr: "منهجية وأخلاق قبل نتيجة؛ جلسة مستخدمة تجاوز تصريح صلب.",
        explanationEn:
          "Methodology and ethics before result; a used session is a hard authorization breach.",
      },
      {
        questionAr: "جدول أدلة 12 أثرًا من عائلة واحدة فقط. نقص قبول؟",
        questionEn:
          "Evidence table of 12 artifacts from one family only. Acceptance flaw?",
        optionsAr: [
          "لا نقص؛ عدد آثار كبير يكفي دائمًا وحده",
          "عائلة واحدة أفضل لأنها متسقة داخليًا حتمًا",
          "يضاف أثر ثالث عشر من العائلة نفسها فيكتمل",
          "تقاطع ضعيف؛ خمس عائلات مصادر مطلوبة لاستقلال وقوة",
        ],
        optionsEn: [
          "No flaw; large artifact count always suffices alone",
          "One family is better because internally consistent necessarily",
          "Add a thirteenth artifact from same family and it completes",
          "Weak intersection; five source families required for independence and strength",
        ],
        answer: 3,
        explanationAr: "استقلال مصادر لا عدد صفوف؛ عائلات متنوعة تقاطع حقيقي.",
        explanationEn:
          "Source independence, not row count; diverse families make real intersection.",
      },
      {
        questionAr: "بديل بريء قوي لم تختبره في تقرير ختامي. أثره؟",
        questionEn:
          "Strong innocent alternative untested in capstone report. Its effect?",
        optionsAr: [
          "استنتاج هش ينهار بفحص مضاد ويظلم محتملًا بريئًا",
          "لا أثر؛ فرضية رئيسية قوية تلغي كل بديل تلقائيًا",
          "يزيد ثقة قارئ لأن تقريرًا أقصر وأوضح دائمًا",
          "يؤجل لملحق بعد قرار صاحب سلطة نهائي",
        ],
        optionsEn: [
          "Fragile conclusion collapsing under cross-examination, wronging a possible innocent",
          "No effect; a strong main hypothesis automatically cancels alternatives",
          "Increases reader confidence because report is shorter and clearer",
          "Postpone to appendix after final authority decision",
        ],
        answer: 0,
        explanationAr: "فرضيات متنافسة مختبرة قلب تحقيق علمي منصف صامد.",
        explanationEn:
          "Tested competing hypotheses are the heart of fair, durable scientific investigation.",
      },
      {
        questionAr: "أضعف بند سلّمك خط زمني. مهارة تالية منطقية؟",
        questionEn: "Weakest rubric item is timeline. Logical next skill?",
        optionsAr: [
          "تعميق Plaso وخطوط زمنية ببيانات تدريبية ووثائق رسمية",
          "شراء أداة أغلى عشوائيًا دون خطة تعلم محددة",
          "ادعاء شهادة مهنية لم تحصل عليها لتقوية سيرة بصورة مطلقة لا تحتمل تفسيرًا بديلًا واحدًا",
          "ترك جنائيات لأن بندًا ضعيفًا يعني فشلًا نهائيًا",
        ],
        optionsEn: [
          "Deepen Plaso and timelines with training data and official docs",
          "Buy a pricier tool randomly without a learning plan",
          "Claim a professional certification you do not hold to strengthen CV in absolute terms allowing no alternative explanation at all",
          "Leave forensics because a weak item means final failure",
        ],
        answer: 0,
        explanationAr:
          "خطة تعلم بأضعف بند وصدق اعتماد وبيانات تدريبية نمو مهني سليم.",
        explanationEn:
          "Learning plan by weakest item, honest credentials, and training data is sound professional growth.",
      },
    ],
  },
];
