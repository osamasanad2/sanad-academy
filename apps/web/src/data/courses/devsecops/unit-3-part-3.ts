import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "devsecops-governance-metrics-champions",
    titleAr: "حوكمة DevSecOps ومقاييسه وأبطال الأمن: من الصفر",
    titleEn: "DevSecOps Governance, Metrics, and Security Champions: From Zero",
    summaryAr:
      "أدوات وبوابات بلا حوكمة تتحلل استثناءات وضجيجًا وتجاوزات صامتة. حوكمة DevSecOps (Governance) سياسات ومالكون ومقاييس ومراجعات تبقي المنظومة حية، وأبطال الأمن (Security Champions) جسور بشرية داخل فرق التطوير. تتعلم مقاييس صادقة وسياسات استثناء وبرنامج أبطال عمليًا.",
    summaryEn:
      "Tools and gates without governance decay into exceptions, noise, and silent overrides. DevSecOps governance is policies, owners, metrics, and reviews keeping the system alive, and security champions are human bridges inside development teams. You learn honest metrics, exception policy, and a practical champions program.",
    duration: "80 دقيقة",
    source: "https://owasp.org/www-project-devsecops-guideline/",
    prerequisitesAr: [
      "دروس بوابات وفرز وإدارة ثغرات وSLA.",
      "فهم أن فرقًا بشرية تشغل الأدوات وتتجاوزها أو تثق بها.",
    ],
    prerequisitesEn: [
      "Gate, triage, vulnerability-management, and SLA lessons.",
      "Understanding human teams operate tools and override or trust them.",
    ],
    objectivesAr: [
      "تصميم حوكمة خفيفة: سياسات ومالكون ومراجعات دورية.",
      "اختيار مقاييس صادقة تقاوم التلاعب وتعرض دينًا ومخاطر.",
      "بناء برنامج أبطال أمن بمهام ووقت ودعم حقيقي.",
      "إدارة استثناءات وتجاوزات بوابات بمهلة وتدقيق.",
      "عرض حالة أمن سلسلة إمداد لإدارة بلغة أثر وقرار.",
    ],
    objectivesEn: [
      "Design light governance: policies, owners, and periodic reviews.",
      "Choose honest metrics resisting gaming, showing debt and risk.",
      "Build a security champions program with duties, time, and real support.",
      "Govern gate exceptions and overrides with deadlines and audit.",
      "Present supply-chain security posture to management in impact and decision language.",
    ],
    explanationAr: [
      "حوكمة DevSecOps (Governance) ليست بيروقراطية اجتماعات بل نظام إبقاء طبقاتك حية بعد حماس الإطلاق: سياسة مكتوبة لكل بوابة بمالك، عتبات تراجع بقياس، استثناءات بمهلة تنتهي، ومقاييس تعرض دينًا ومخاطر بصدق لإدارة تقرر استثمارًا. بلا حوكمة تتحلل المنظومة ببطء صامت: قواعد تعطل، استثناءات تتأبد، بوابات تتجاوز حتى تصبح ديكور امتثال لا حماية فعلية.",
      "المقاييس الصادقة تقاوم التلاعب (Goodhart): عدد ثغرات مغلقة وحده يشجع إغلاق تافه وتجاهل حرج، ونسبة امتثال وحدها تخفي دينًا قديمًا. لوحة ناضجة تجمع: زمن إصلاح مستغلة وحرجة، امتثال SLA، أقدم دين مفتوح، تجاوزات بوابات واستثناءات منتهية، نسبة تنبيهات كاذبة، وتغطية SBOM وتوقيع إصدارات. أرقام قليلة بتعريف ثابت واتجاه زمني أفضل من لوحة مبهرة تتغير تعريفاتها كل ربع.",
      "أبطال الأمن (Security Champions) مطورون داخل كل فريق باهتمام ووقت مخصص ودعم فريق أمن مركزي: أول مرجع لأسئلة زملائهم، مراجعو نمذجة تهديدات ميزاتهم، وناقلو ألم البوابات والضجيج لفريق المنصة بصدق. بطل بلا وقت رسمي أو تقدير لقب فارغ يحترق صاحبه؛ بطل بوقت محمي وتدريب ومسار نمو جسر يضاعف فريق أمن صغير عبر المنظمة كلها.",
    ],
    explanationEn: [
      "DevSecOps governance is not meeting bureaucracy but the system keeping your layers alive after launch enthusiasm: written policy per gate with an owner, thresholds reviewed by measurement, exceptions expiring by deadline, and metrics honestly showing debt and risk to management deciding investment. Without governance the system decays silently: rules disabled, exceptions eternal, gates overridden until they become compliance decoration, not real protection.",
      "Honest metrics resist gaming (Goodhart): closed-vulnerability count alone encourages closing trivia and ignoring criticals; compliance ratio alone hides old debt. A mature dashboard combines: exploited and critical fix time, SLA compliance, oldest open debt, gate overrides and expired exceptions, false-alert rate, and SBOM/signature release coverage. Few numbers with fixed definitions and time trends beat a dazzling dashboard whose definitions change quarterly.",
      "Security champions are developers inside each team with interest, allocated time, and central security-team support: first reference for teammates' questions, reviewers of their features' threat models, and honest carriers of gate pain and noise to the platform team. A champion with no official time or recognition is an empty title burning its holder; a champion with protected time, training, and growth path is a bridge multiplying a small security team across the whole organization.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: لوحة مقاييس صادقة مبسّطة",
          en: "From zero: a miniature honest metrics dashboard",
        },
        paragraphs: {
          ar: [
            "ابنِ لوحة من ستة مؤشرات بتعريف ثابت: امتثال SLA، أقدم دين حرج، تجاوزات بوابات، استثناءات منتهية، كاذبة تنبيهات، تغطية توقيع إصدارات. اقرأها كقصة مترابطة: امتثال يتحسن لكن تجاوزات تتضاعف يعني ضغط مواعيد يولد التفافًا، لا نضجًا. المحاكاة مشغّلة فعليًا بأرقام توضيحية.",
            "عرض المقاييس باتجاه زمني وسياق قرار: ماذا تغير، لماذا، وما الاستثمار أو القرار المطلوب. رقم بلا قرار مقترح تقرير أرشيفي لا حوكمة.",
          ],
          en: [
            "Build a dashboard of six fixed-definition indicators: SLA compliance, oldest critical debt, gate overrides, expired exceptions, alert false rate, release-signing coverage. Read it as a connected story: improving compliance with doubling overrides means deadline pressure breeding workarounds, not maturity. The simulation actually ran with illustrative numbers.",
            "Present metrics with time trend and decision context: what changed, why, and what investment or decision is requested. A number with no proposed decision is an archive report, not governance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# لوحة مقاييس DevSecOps مبسّطة بتعريفات ثابتة\nmetrics = {\n    "sla_compliance_pct": 82,\n    "oldest_critical_days": 47,\n    "gate_overrides_month": 9,\n    "expired_exceptions": 3,\n    "false_alert_pct": 18,\n    "signed_releases_pct": 100,\n}\nfor name, value in metrics.items():\n    print(f"{name}: {value}")\nprint("story: compliance improving but overrides and expired exceptions need decisions")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ستة مؤشرات بتعريف ثابت عبر الزمن. (2) طباعة لوحة مختصرة. (3) قراءة قصصية تربط أرقامًا بقرار. أرقام توضيحية؛ لوحتك من أنظمتك الفعلية بتعريفات موثقة لا تتغير صامتًا.",
            en: "Line by line: (1) six fixed-definition indicators over time. (2) print a compact dashboard. (3) narrative reading linking numbers to decision. Illustrative numbers; your dashboard comes from actual systems with documented definitions never silently changing.",
          },
          expectedOutput:
            "sla_compliance_pct: 82\noldest_critical_days: 47\ngate_overrides_month: 9\nexpired_exceptions: 3\nfalse_alert_pct: 18\nsigned_releases_pct: 100\nstory: compliance improving but overrides and expired exceptions need decisions",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تعريف ثابت أو لا مقارنة",
            en: "Fixed definition or no comparison",
          },
          body: {
            ar: "تغيير تعريف مؤشر صامتًا يصنع تحسنًا وهميًا. وثق تعريف كل مقياس وغيّره بإعلان وخط أساس جديد صريح.",
            en: "Silently changing a metric definition manufactures illusory improvement. Document each metric's definition; change it by announcement with an explicit new baseline.",
          },
        },
      },
      {
        title: {
          ar: "برنامج أبطال أمن عملي",
          en: "A practical security champions program",
        },
        paragraphs: {
          ar: [
            "ابدأ بمتطوعين مهتمين من فرق منتجات حقيقية، وقت محمي أسبوعي متفق مع مديريهم، تدريب مركز على نمذجة تهديدات وفرز نتائج وأدوات فريقهم، وقناة دعم سريع من فريق أمن مركزي لا يتركهم وحدهم أمام أسئلة صعبة. مهام واضحة محدودة: مراجعة نموذج تهديدات ميزة حساسة، فرز أولي لنتائج فريق، نقل ضجيج بوابات، وتوعية قصيرة باجتماع فريق.",
            "وقدّر الأبطال علنًا بمسار نمو واعتراف أداء، وقِس أثر البرنامج بزمن فرز وأسئلة تحل داخل فرق لا بعدد ألقاب موزعة. بطل محترق بلا وقت أسوأ من غياب برنامج لأنه يعلم أن الأمن عبء إضافي غير مقدر.",
          ],
          en: [
            "Start with interested volunteers from real product teams, protected weekly time agreed with their managers, focused training on threat modeling, findings triage, and their team's tools, and a fast support channel from the central security team never leaving them alone with hard questions. Clear limited duties: reviewing sensitive-feature threat models, first triage of team findings, carrying gate noise, and short awareness in team meetings.",
            "Recognize champions publicly with growth path and performance credit, and measure program impact by triage time and questions resolved inside teams, not titles distributed. A burned-out champion without time is worse than no program because it teaches security is unappreciated extra burden.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# ميثاق بطل أمن — عناصر إلزامية\n# وقت محمي أسبوعي متفق مع مدير مباشر وتقدير أداء\n# مهام: نمذجة ميزات حساسة وفرز أولي ونقل ضجيج بوابات\n# دعم: تدريب وقناة فريق أمن سريعة واجتماع أبطال دوري\n# قياس: زمن فرز وأسئلة محلولة داخل فريق لا عدد ألقاب",
          explanation: {
            ar: "شرح سطرًا سطرًا: وقت وتقدير، مهام محدودة، دعم وتدريب، وقياس أثر حقيقي. غياب أي عنصر يحول البرنامج للقب فارغ يحترق صاحبه ويضر ثقافة الأمن.",
            en: "Line by line: time and recognition, limited duties, support and training, real impact measurement. Missing any element turns the program into an empty title burning its holder and harming security culture.",
          },
          expectedOutput:
            "# مخرجات توضيحية: ميثاق قابل لاعتماد إدارة وفرق\n# بطل بوقت ودعم لا لقب إضافي بلا موارد",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "بطل بلا وقت رسمي احتراق مؤجل",
            en: "A champion without official time is deferred burnout",
          },
          body: {
            ar: "مهام أمن فوق عمل كامل بلا حماية وقت أو تقدير تستنزف متحمسين وتقتل البرنامج. وقت محمي شرط إطلاق لا تحسين لاحق.",
            en: "Security duties atop full work without protected time or recognition exhaust enthusiasts and kill the program. Protected time is a launch condition, not later improvement.",
          },
        },
      },
      {
        title: {
          ar: "استثناءات وتجاوزات محكومة وعرض إدارة",
          en: "Governed exceptions, overrides, and management reporting",
        },
        paragraphs: {
          ar: [
            "كل تجاوز بوابة واستثناء سياسة بسجل: سبب ومالك ومهلة وانتهاء يصعد آليًا، ومراجعة شهرية تنهي منتهيًا أو تجدده بقرار واعٍ. تجاوزات متكررة من فريق أو قاعدة إشارة نظام: عتبة غير واقعية أو ضجيج قاعدة أو ضغط مواعيد، تعالج سببًا لا تلوم أفرادًا فقط.",
            "وعرض إدارة بلغة أثر وقرار: دين مستغل مفتوح وخطر عمل، تغطية توقيع وSBOM وثقة عملاء، استثمار مطلوب بعائد مخاطرة. إدارة لا تقرر بأسماء أدوات بل بأثر وكلفة وخيار واضح بين قبول مخاطرة وتمويل إغلاقها.",
          ],
          en: [
            "Every gate override and policy exception is logged: reason, owner, deadline, and expiry escalating automatically, with monthly review ending expired ones or renewing by conscious decision. Repeated overrides from a team or rule signal a system issue: unrealistic threshold, rule noise, or deadline pressure, treated at cause not only blaming individuals.",
            "Management reporting in impact and decision language: open exploited debt and business risk, signing and SBOM coverage and customer trust, requested investment with risk return. Management does not decide by tool names but by impact, cost, and a clear choice between accepting risk and funding its closure.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# تقرير إدارة شهري — هيكل قرار لا أرشيف أدوات\n# خطر مفتوح: دين مستغل وحرج بأقدم عمر وأثر عمل\n# ثقة إصدار: تغطية توقيع وSBOM ومنشأ وتجاوزات بوابات\n# قرار مطلوب: تمويل إغلاق أو قبول مخاطرة موقع بمهلة",
          explanation: {
            ar: "شرح سطرًا سطرًا: خطر بأثر، ثقة إصدار بأدلة، وقرار صريح بين تمويل وقبول مخاطرة. تقرير بلا قرار مطلوب اجتماع يستهلك وقتًا ولا يحرك أمنًا.",
            en: "Line by line: risk with impact, release trust with evidence, and an explicit decision between funding and risk acceptance. A report with no requested decision consumes time and moves no security.",
          },
          expectedOutput:
            "# مخرجات توضيحية: صفحة إدارة واحدة بقرار واضح\n# أرقام بتعريف ثابت واتجاه زمني وسياق أثر",
        },
        callout: {
          kind: "note",
          title: {
            ar: "حوكمة خفيفة حية خير من ثقيلة ميتة",
            en: "Light living governance beats heavy dead governance",
          },
          body: {
            ar: "سياسات قليلة بمالكين ومراجعة دورية ومقاييس ثابتة تنفذ فعلًا، لا مجلدات امتثال لا يقرأها أحد ولا تحرس شيئًا.",
            en: "Few policies with owners, periodic review, and fixed metrics actually executed — not compliance folders nobody reads guarding nothing.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مقاييس ناضجة ومقاييس مضللة",
          en: "Mature metrics and misleading metrics",
        },
        headers: {
          ar: ["مقياس ناضج", "لماذا يصدق", "مضلل يقابله"],
          en: ["Mature metric", "Why it is honest", "Misleading counterpart"],
        },
        rows: [
          {
            cellsAr: [
              "زمن إصلاح مستغلة وحرجة",
              "يركز على خطر فعلي وسرعة استجابة",
              "عدد ثغرات مغلقة إجمالي",
            ],
            cellsEn: [
              "Exploited/critical fix time",
              "Focuses on real danger and response speed",
              "Total closed-vulnerability count",
            ],
          },
          {
            cellsAr: [
              "أقدم دين مفتوح بخطورته",
              "يكشف إهمالًا يخفيه متوسط",
              "نسبة امتثال وحدها",
            ],
            cellsEn: [
              "Oldest open debt by severity",
              "Exposes neglect averages hide",
              "Compliance ratio alone",
            ],
          },
          {
            cellsAr: [
              "تجاوزات بوابات واستثناءات منتهية",
              "يكشف التفافًا وتحلل حوكمة",
              "عدد بوابات مفعلة",
            ],
            cellsEn: [
              "Gate overrides and expired exceptions",
              "Reveals workarounds and governance decay",
              "Number of enabled gates",
            ],
          },
          {
            cellsAr: [
              "نسبة تنبيهات كاذبة",
              "يقيس ثقة فرق بالأدوات",
              "عدد تنبيهات مولدة",
            ],
            cellsEn: [
              "False-alert rate",
              "Measures team trust in tools",
              "Number of alerts generated",
            ],
          },
          {
            cellsAr: [
              "تغطية توقيع وSBOM إصدارات",
              "يقيس ثقة قابلة لتحقق عميل",
              "عدد أدوات مثبتة",
            ],
            cellsEn: [
              "Release signing/SBOM coverage",
              "Measures customer-verifiable trust",
              "Number of installed tools",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مقاييس تلاعب تشجع إغلاق تافه",
          en: "Gaming metrics encouraging trivial closure",
        },
        body: {
          ar: "عدد مغلق إجمالي يكافئ تجاهل حرج صعب. زمن مستغلة وحرجة وأقدم دين مؤشرات أصعب تلاعبًا.",
          en: "Total closed count rewards ignoring hard criticals. Exploited/critical time and oldest debt are harder to game.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أبطال بلا وقت ودعم وتقدير",
          en: "Champions without time, support, recognition",
        },
        body: {
          ar: "لقب فارغ يحترق متحمسين ويعلم أن الأمن عبء غير مقدر. وقت محمي شرط إطلاق برنامج.",
          en: "An empty title burns enthusiasts and teaches security is unappreciated burden. Protected time is a program launch condition.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استثناءات وتجاوزات بلا انتهاء ومراجعة",
          en: "Exceptions and overrides with no expiry or review",
        },
        body: {
          ar: "تحلل صامت يحول بوابات لديكور امتثال. سجل ومهلة وتصعيد ومراجعة شهرية تنهي أو تجدد بوعي.",
          en: "Silent decay turns gates into compliance decoration. Logging, deadlines, escalation, and monthly review ending or consciously renewing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "لوحة مقاييس لفريق منتج",
          en: "Metrics dashboard for a product team",
        },
        prompt: {
          ar: "صمم لوحة ستة مؤشرات بتعريف ثابت ومصدر بيانات وقرار يرتبط بكل مؤشر، وحذر تلاعب محتمل بكل منها وعلاجه.",
          en: "Design a six-indicator dashboard with fixed definition, data source, and decision tied to each indicator, plus possible gaming and its cure.",
        },
        requirements: {
          ar: [
            "ستة مؤشرات بتعريف ومصدر",
            "قرار مرتبط بكل مؤشر",
            "تحذير تلاعب وعلاج لكل منها",
          ],
          en: [
            "Six indicators with definition and source",
            "Decision tied to each indicator",
            "Gaming warning and cure per indicator",
          ],
        },
        hint: {
          ar: "مؤشر بلا قرار يغيره زخرفة؛ اسأل عن كل رقم: ماذا نفعل إن ساء أسبوعين متتاليين؟",
          en: "An indicator with no decision it changes is decoration; ask of each number: what do we do if it worsens two weeks running?",
        },
        solution: {
          language: "text",
          code: "# امتثال SLA وأقدم حرج: قرار تصعيد وتمويل إصلاح\n# تجاوزات واستثناءات منتهية: قرار ضبط عتبة أو إنهاء استثناء\n# كاذبة تنبيهات وتغطية توقيع: قرار ضبط أداة أو إكمال سلسلة ثقة",
          explanation: {
            ar: "ربط مؤشر بقرار مسبق يحول لوحة من عرض أرقام لأداة حوكمة تحرك مالًا ووقتًا وأولويات فعلًا.",
            en: "Binding indicators to pre-agreed decisions turns a dashboard from number display into governance moving money, time, and priorities.",
          },
        },
      },
      {
        title: {
          ar: "إطلاق برنامج أبطال بثلاث فرق",
          en: "Launch a champions program in three teams",
        },
        prompt: {
          ar: "خطة إطلاق 90 يومًا: اختيار ووقت محمي وتدريب ومهام وقياس أثر وتقدير، بمخاطر احتراق وعلاجها.",
          en: "A 90-day launch plan: selection, protected time, training, duties, impact measurement, and recognition, with burnout risks and cures.",
        },
        requirements: {
          ar: [
            "اختيار متطوعين ووقت متفق مع مديرين",
            "تدريب ومهام محدودة ودعم مركزي",
            "قياس أثر وتقدير علني",
          ],
          en: [
            "Volunteer selection and manager-agreed time",
            "Training, limited duties, central support",
            "Impact measurement and public recognition",
          ],
        },
        hint: {
          ar: "ابدأ صغيرًا بثلاث فرق متحمسة ونجاحات مرئية سريعة قبل تعميم قسري على منظمة كاملة.",
          en: "Start small with three enthusiastic teams and quick visible wins before forced organization-wide rollout.",
        },
        solution: {
          language: "text",
          code: "# أيام 1-30: اختيار ووقت محمي وتدريب نمذجة وفرز\n# 31-60: مهام فرق حقيقية ودعم مركزي سريع واجتماع أبطال\n# 61-90: قياس زمن فرز وأسئلة محلولة وتقدير علني وقرار توسع",
          explanation: {
            ar: "تدرج صغير ناجح يبني طلبًا عضويًا على البرنامج، وتعميم قسري مبكر يولد ألقابًا فارغة ومقاومة.",
            en: "Small successful graduation builds organic program demand; early forced rollout breeds empty titles and resistance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حوكمة خفيفة حية: سياسة بمالك وعتبة تراجع واستثناء ينتهي ومقياس ثابت.",
      "مقاييس صادقة تقاوم تلاعبًا: زمن مستغلة وأقدم دين وتجاوزات وتغطية توقيع.",
      "أبطال أمن بوقت محمي وتدريب ودعم وتقدير جسور تضاعف فريقًا مركزيًا صغيرًا.",
      "تجاوزات متكررة إشارة نظام تعالج سببًا لا لوم أفراد فقط.",
      "عرض إدارة بلغة أثر وقرار بين تمويل إغلاق وقبول مخاطرة موقع.",
    ],
    takeawaysEn: [
      "Light living governance: policy with owner, reviewed thresholds, expiring exceptions, fixed metrics.",
      "Honest gaming-resistant metrics: exploited fix time, oldest debt, overrides, signing coverage.",
      "Security champions with protected time, training, support, and recognition multiply a small central team.",
      "Repeated overrides signal a system issue treated at cause, not only blaming individuals.",
      "Management reporting in impact and decision language: fund closure or signed risk acceptance.",
    ],
    glossary: [
      {
        term: "Governance",
        termAr: "الحوكمة",
        definition: {
          ar: "سياسات ومالكون ومقاييس ومراجعات تبقي منظومة حية محكومة.",
          en: "Policies, owners, metrics, and reviews keeping a system alive and governed.",
        },
      },
      {
        term: "Security Champion",
        termAr: "بطل الأمن",
        definition: {
          ar: "مطور داخل فريق بوقت ودعم مرجع أمن أول لزملائه.",
          en: "A developer inside a team with time and support, first security reference for teammates.",
        },
      },
      {
        term: "Goodhart's Law",
        termAr: "قانون غودهارت",
        definition: {
          ar: "حين يصبح مقياس هدفًا يفقد صدقه بتلاعب تحسينه ظاهريًا.",
          en: "When a measure becomes a target it loses honesty through gaming.",
        },
      },
      {
        term: "Gate Override",
        termAr: "تجاوز البوابة",
        definition: {
          ar: "سماح استثنائي بدمج أو نشر رغم فشل فحص موثق.",
          en: "Exceptional allowance to merge or deploy despite documented check failure.",
        },
      },
      {
        term: "Paved Road",
        termAr: "الطريق المعبد",
        definition: {
          ar: "قوالب وأدوات جاهزة تجعل الطريق الآمن أسهل طريق للمطور.",
          en: "Ready templates and tools making the secure path the easiest developer path.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# لوحة مقاييس حوكمة مبسّطة\nmetrics = {"sla_compliance_pct": 82, "oldest_critical_days": 47, "gate_overrides_month": 9, "expired_exceptions": 3, "false_alert_pct": 18, "signed_releases_pct": 100}\nfor name, value in metrics.items():\n    print(f"{name}: {value}")\nprint("decision needed: expired exceptions and overrides")\n# المخرجات الحرفية عند التشغيل:\n# sla_compliance_pct: 82\n# oldest_critical_days: 47\n# gate_overrides_month: 9\n# expired_exceptions: 3\n# false_alert_pct: 18\n# signed_releases_pct: 100\n# decision needed: expired exceptions and overrides',
    quiz: [
      {
        questionAr: "حوكمة DevSecOps الناضجة أساسًا:",
        questionEn: "Mature DevSecOps governance fundamentally is:",
        optionsAr: [
          "سياسات بمالكين ومقاييس ثابتة واستثناءات تنتهي ومراجعات تحرك قرارات",
          "مجلدات امتثال ثقيلة لا تقرأ",
          "اجتماعات يومية طويلة",
          "إلغاء بوابات لتسريع نشر",
        ],
        optionsEn: [
          "Policies with owners, fixed metrics, expiring exceptions, and reviews moving decisions",
          "Heavy unread compliance folders",
          "Long daily meetings",
          "Abolishing gates to speed deployment",
        ],
        answer: 0,
        explanationAr:
          "نظام إبقاء طبقات حية بعد حماس إطلاق، لا بيروقراطية عرض ولا تحلل صامت.",
        explanationEn:
          "A system keeping layers alive after launch enthusiasm, not display bureaucracy or silent decay.",
      },
      {
        questionAr: "مقياس يقاوم التلاعب أفضل:",
        questionEn: "A more gaming-resistant metric:",
        optionsAr: [
          "عدد ثغرات مغلقة إجمالي، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "زمن إصلاح مستغلة وحرجة مع أقدم دين مفتوح",
          "عدد أدوات مثبتة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "عدد اجتماعات أمنية، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Total closed-vulnerability count in all cases and contexts without any exception",
          "Exploited/critical fix time with oldest open debt",
          "Number of installed tools whatever the system size or runtime environment",
          "Number of security meetings as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "يركز خطرًا فعليًا وإهمالًا قديمًا يصعب إخفاؤهما بإغلاق تافه سريع.",
        explanationEn:
          "It focuses real danger and old neglect hard to hide by fast trivial closure.",
      },
      {
        questionAr: "شرط إطلاق برنامج أبطال أمن:",
        questionEn: "A security champions program launch condition:",
        optionsAr: [
          "ألقاب توزع على كل مطور، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "مهام إضافية فوق عمل كامل بصمت، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "وقت محمي وتدريب ودعم مركزي وتقدير متفق عليها",
          "إلغاء فريق أمن مركزي، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Titles distributed to every developer in all cases and contexts without any exception",
          "Extra duties atop full work silently whatever the system size or runtime environment",
          "Agreed protected time, training, central support, and recognition",
          "Abolishing the central security team as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "بلا وقت ودعم لقب فارغ يحترق صاحبه ويضر ثقافة أمن بدل بنائها.",
        explanationEn:
          "Without time and support, an empty title burns its holder and harms security culture instead of building it.",
      },
      {
        questionAr: "تجاوزات بوابات متكررة من قاعدة واحدة تشير غالبًا:",
        questionEn: "Repeated gate overrides from one rule usually signal:",
        optionsAr: [
          "مطورين أشرار فقط، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "حاجة لإلغاء كل بوابات، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "نجاح حوكمة كامل، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "مشكلة نظام: عتبة أو ضجيج قاعدة أو ضغط مواعيد يعالج سببًا",
        ],
        optionsEn: [
          "Only malicious developers in all cases and contexts without any exception",
          "Need to abolish all gates whatever the system size or runtime environment",
          "Complete governance success as an absolute rule allowing no tuning, graduation, or review",
          "A system problem: threshold, rule noise, or deadline pressure treated at cause",
        ],
        answer: 3,
        explanationAr:
          "نمط متكرر بيانات نظام لا حوادث فردية؛ عالج عتبة وضجيجًا وضغطًا لا لومًا فقط.",
        explanationEn:
          "A repeated pattern is system data, not individual incidents; treat threshold, noise, and pressure, not blame only.",
      },
    ],
  },
  {
    slug: "incident-response-compromised-dependency",
    titleAr: "الاستجابة لحادث مكون مخترق: احتواء وتدوير وإعادة إصدار من الصفر",
    titleEn:
      "Compromised-Dependency Incident Response: Contain, Rotate, Re-release from Zero",
    summaryAr:
      "اكتشفت أن مكتبة أو صورة أو أنبوبًا في منتجك مخترق: ماذا تفعل في الساعات الأولى؟ استجابة حوادث سلسلة إمداد (Supply Chain Incident Response) احتواء وتحديد نطاق وتدوير أسرار معرضة وإعادة إصدار نظيف موقّع وإبلاغ عملاء بصدق، ثم دروس تصلح النظام لا تلوم أفرادًا.",
    summaryEn:
      "You discovered a library, image, or pipeline in your product is compromised: what do you do in the first hours? Supply-chain incident response is containment, scoping, rotating exposed secrets, clean signed re-release, and honest customer notification, then lessons fixing the system, not blaming individuals.",
    duration: "90 دقيقة",
    source: "https://www.cisa.gov/incident-response",
    prerequisitesAr: [
      "دروس SBOM وتوقيع ومنشأ وكشف تشغيل وإدارة ثغرات.",
      "فهم أن سرعة احتواء وصدق إبلاغ يحميان عملاء وسمعة.",
    ],
    prerequisitesEn: [
      "SBOM, signing, provenance, runtime detection, and vulnerability lessons.",
      "Understanding containment speed and honest notification protect customers and reputation.",
    ],
    objectivesAr: [
      "تنفيذ خطوات ساعات أولى: تأكيد واحتواء وتحديد نطاق.",
      "استخدام SBOM وإثبات منشأ لتحديد إصدارات وعملاء متأثرين.",
      "تدوير أسرار وشهادات معرضة وإلغاء ثقة مخترقة.",
      "إعادة إصدار نظيف موقّع موثق من بناء محصن.",
      "إبلاغ عملاء وجهات بصدق وحدود معرفة، ودروس بلا لوم.",
    ],
    objectivesEn: [
      "Execute first-hours steps: confirm, contain, and scope.",
      "Use SBOM and provenance to identify affected releases and customers.",
      "Rotate exposed secrets and certificates and revoke compromised trust.",
      "Clean signed documented re-release from a hardened build.",
      "Notify customers and authorities honestly with knowledge limits, and blameless lessons.",
    ],
    explanationAr: [
      "حادث سلسلة إمداد يبدأ غالبًا إشارة غامضة: تنبيه كشف تشغيل، إعلان مورد، أو باحث أمني يراسلك. الساعات الأولى تصنع الفرق بين احتواء محدود وكارثة منتشرة: تأكيد سريع بلا إنكار، احتواء يوقف انتشارًا مع حفظ أدلة، وتحديد نطاق بSBOM وإثبات منشأ وسجلات نشر يعرف أي إصدارات وعملاء وبيئات لمسها الخبث. ذعر بلا خطة يهدر ساعات، وإنكار متفائل يمنح مهاجمًا وقتًا مجانيًا.",
      "الاحتواء والتدوير توأمان: اعزل أنظمة وإصدارات مصابة، أوقف توزيع قطعة مشتبهة، ودوّر كل سر وشهادة ومفتاح قد تعرض لبناء أو مكون مخترق — أسرار نشر وتوقيع ووصول سحابة — لأن افتراض سلامتها بعد اختراق منبع تفاؤل خطير. ثم إعادة إصدار نظيف من شيفرة مراجعة وبناء محصن، موقّع بإثبات منشأ وSBOM جديدة، بمسار ترقية واضح لعملاء متأثرين.",
      "والإبلاغ الصادق بحدود معرفة يحمي عملاء وسمعة وقانونًا: ماذا حدث، من تأثر، ماذا فعلنا، ماذا يفعل العميل، وما لا نعرفه بعد ومتى نحدث. إخفاء أو تجميل ينكشف غالبًا فيضاعف ضرر ثقة. وبعد الاحتواء دروس بلا لوم (Blameless Postmortem) تصلح نظامًا سمح بالحادث: بوابة غائبة، جرد ناقص، صلاحية واسعة — لا كبش فداء ينهي تعلمًا.",
    ],
    explanationEn: [
      "A supply-chain incident often starts as a vague signal: a runtime detection alert, vendor announcement, or security researcher contacting you. First hours make the difference between limited containment and spreading disaster: fast confirmation without denial, containment stopping spread while preserving evidence, and scoping with SBOM, provenance, and deployment records knowing which releases, customers, and environments the malice touched. Planless panic wastes hours; optimistic denial gives an attacker free time.",
      "Containment and rotation are twins: isolate affected systems and releases, stop distributing the suspect artifact, and rotate every secret, certificate, and key possibly exposed to a compromised build or component — deployment, signing, and cloud-access secrets — because assuming their safety after source compromise is dangerous optimism. Then clean re-release from reviewed code and hardened build, signed with provenance and fresh SBOM, with a clear upgrade path for affected customers.",
      "Honest notification with knowledge limits protects customers, reputation, and legal standing: what happened, who is affected, what we did, what the customer should do, what we do not know yet and when we update. Concealment or beautification usually surfaces and multiplies trust damage. After containment, a blameless postmortem fixes the system that allowed the incident: missing gate, incomplete inventory, broad privilege — not a scapegoat ending learning.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: الساعات الأولى بخريطة قرار",
          en: "From zero: first hours with a decision map",
        },
        paragraphs: {
          ar: [
            "إشارة أولى لا تعني تأكيدًا ولا تجاهلًا: عيّن قائد حادث، أكد إشارة بمصدرين، احتوِ انتشارًا محتملًا بإيقاف توزيع مشتبه وعزل أنظمة، وابدأ تحديد نطاق بSBOM إصدارات وسجلات نشر. كل قرار ووقته يوثق؛ ذاكرة مرعوبة لا تصلح سجل تحقيق أو إبلاغ عميل.",
            "محاكاة تحديد نطاق تالية مشغّلة فعليًا بأرقام توضيحية؛ حادثك الحقيقي يستخدم SBOM إصداراتك وسجلات نشرك الفعلية.",
          ],
          en: [
            "A first signal means neither confirmation nor ignoring: appoint an incident lead, confirm the signal from two sources, contain possible spread by stopping suspect distribution and isolating systems, and start scoping with release SBOMs and deployment records. Every decision and its time is documented; frightened memory is no investigation record or customer notification.",
            "The scoping simulation below actually ran with illustrative numbers; your real incident uses your releases' SBOMs and actual deployment records.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحديد نطاق حادث: إصدارات تحمل مكوّنًا مخترقًا\nreleases = {\n    "1.4.0": {"libx": "2.1.0", "customers": 120},\n    "1.4.1": {"libx": "2.1.1", "customers": 340},  # إصدار مخترق معروف\n    "1.3.9": {"libx": "2.0.9", "customers": 45},\n}\ncompromised = "2.1.1"\nfor rel, info in releases.items():\n    status = "AFFECTED" if info["libx"] == compromised else "clean"\n    print(f"{rel}: libx {info[\'libx\']} customers={info[\'customers\']} {status}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) إصدارات بمكون وعملاء من SBOM وسجلات نشر. (2) إصدار مخترق معروف من إعلان مورد. (3) مطابقة تحدد متأثرًا وسليمًا وعدد عملاء يحتاج إبلاغًا وترقية. سرعة هذا الاستعلام عائد جردك كله يوم الحادث.",
            en: "Line by line: (1) releases with component and customers from SBOM and deployment records. (2) known compromised version from vendor announcement. (3) matching identifies affected and clean plus customers needing notification and upgrade. This query's speed is your whole inventory's return on incident day.",
          },
          expectedOutput:
            "1.4.0: libx 2.1.0 customers=120 clean\n1.4.1: libx 2.1.1 customers=340 AFFECTED\n1.3.9: libx 2.0.9 customers=45 clean",
        },
        callout: {
          kind: "security",
          title: {
            ar: "احتوِ مع حفظ أدلة لا تدميرها",
            en: "Contain while preserving evidence, not destroying it",
          },
          body: {
            ar: "قتل أنظمة مصابة فورًا بلا لقطات وسجلات قد يمحو نطاق اختراق وسببه. عزل شبكي وحفظ أدلة أولًا، ثم إزالة بقرار تحقيق.",
            en: "Killing affected systems immediately without snapshots and logs may erase breach scope and cause. Network isolation and evidence preservation first, then removal by investigation decision.",
          },
        },
      },
      {
        title: {
          ar: "تدوير أسرار وإلغاء ثقة مخترقة",
          en: "Rotating secrets and revoking compromised trust",
        },
        paragraphs: {
          ar: [
            "كل سر لمسه بناء أو مكون مخترق يعامل معرضًا: مفاتيح نشر وسحابة وشهادات و رموز وصول، تدوّر وتلغى قديماتها وتراقب استخدامها بعد إلغاء كإشارة مهاجم نشط. وإن اشتبه بهوية توقيع أو أنبوب، ألغِ ثقتها في سياسات قبول عملاء وأصدر هوية جديدة موثقة؛ توقيع بهوية مخترقة أخطر من غياب توقيع لأنه يمنح خبثًا ثقة شرعية.",
            "وقائمة أسرار معرضة تبنى من جرد صلاحيات أنبوب وبناء لا ذاكرة فريق مرعوب؛ جرد هوية وأسرار محدث قبل حادث يختصر ساعات تحقيق حرجة.",
          ],
          en: [
            "Every secret touched by a compromised build or component is treated exposed: deployment and cloud keys, certificates, and access tokens are rotated, old ones revoked, and post-revocation use monitored as an active-attacker signal. If a signing or pipeline identity is suspect, revoke its trust in customer acceptance policies and issue a new documented identity; signing with a compromised identity is worse than no signature because it grants malice legitimate trust.",
            "An exposed-secrets list is built from pipeline and build permission inventory, not frightened team memory; an updated identity and secrets inventory before an incident shortens critical investigation hours.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# تدوير بعد اختراق بناء — قائمة تحقق\n# إلغاء وتدوير: مفاتيح سحابة ونشر ورموز وصول وشهادات\n# هوية توقيع مشتبهة: إلغاء ثقة قبول وإصدار هوية جديدة موثقة\n# مراقبة استخدام ملغيات بعد إلغاء كإشارة مهاجم نشط\n# توثيق كل تدوير بوقت ومالك وتحقق إلغاء فعلي",
          explanation: {
            ar: "شرح سطرًا سطرًا: أسرار تشغيل، هوية توقيع، مراقبة ملغيات، وتوثيق تحقق. تدوير مدعى بلا تحقق إلغاء فعلي قد يبقي باب مهاجم مفتوحًا بثقة زائفة.",
            en: "Line by line: operational secrets, signing identity, revoked-use monitoring, and verification documentation. Claimed rotation without actual revocation verification may leave an attacker door open with false confidence.",
          },
          expectedOutput:
            "# مخرجات توضيحية: أسرار مدورة وملغيات مراقبة\n# هوية توقيع جديدة موثقة لعملاء وسياسات قبول محدثة",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "افترض تعرضًا ودوّر بسخاء",
            en: "Assume exposure and rotate generously",
          },
          body: {
            ar: "كلفة تدوير سر سليم ساعات عمل؛ كلفة بقاء سر مخترق اختراق ثانٍ كامل. عند شك معقول دوّر ولا تنتظر يقينًا مثاليًا.",
            en: "Rotating a healthy secret costs work hours; leaving a compromised secret costs a second full breach. On reasonable doubt, rotate; do not wait for perfect certainty.",
          },
        },
      },
      {
        title: {
          ar: "إعادة إصدار نظيف وإبلاغ ودروس بلا لوم",
          en: "Clean re-release, notification, and blameless lessons",
        },
        paragraphs: {
          ar: [
            "إصدار نظيف من شيفرة مراجعة ومكونات مفحوصة وبناء محصن، موقّع بإثبات منشأ وSBOM جديدة، ومسار ترقية عاجل واضح لمتأثرين مع تحقق إزالة نسخ مصابة. لا تعيد توزيع قطعة مشتبهة بوسم جديد تجميلي؛ نظافة تثبت بسلسلة بناء وفحص وتوقيع موثقة يستطيع عميل فحصها بنفسه.",
            "إبلاغ بحدود معرفة وتحديثات مجدولة، ثم دروس بلا لوم تصلح نظامًا: جرد أو بوابة أو صلاحية أو كشف غائب، بمهام ومالكين ومواعيد تتبع حتى إغلاق. حادث بلا إصلاح نظامي دعوة تكرار بثوب جديد.",
          ],
          en: [
            "A clean release from reviewed code, scanned components, and hardened build, signed with provenance and fresh SBOM, and a clear urgent upgrade path for affected customers with verification that compromised copies are removed. Never redistribute a suspect artifact under a cosmetic new tag; cleanliness is proven by a documented build, scan, and signing chain customers can inspect themselves.",
            "Notification with knowledge limits and scheduled updates, then blameless lessons fixing the system: missing inventory, gate, privilege, or detection, with tasks, owners, and dates tracked to closure. An incident without systemic fixing invites recurrence in new clothing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# إبلاغ عميل — هيكل صدق وحدود معرفة\n# ماذا حدث ومتى اكتشفنا وأي إصدارات وعملاء تأثروا\n# ماذا فعلنا: احتواء وتدوير وإصدار نظيف موقّع ومسار ترقية\n# ماذا تفعل أنت الآن وموعد تحديثنا التالي وما لا نعرفه بعد",
          explanation: {
            ar: "شرح سطرًا سطرًا: حدث ونطاق، إجراءات منفذة، فعل عميل وموعد تحديث وحدود معرفة. صدق منظم يبني ثقة حتى في كارثة؛ تجميل ينكشف يهدمها مضاعفًا.",
            en: "Line by line: event and scope, actions taken, customer action, update time, and knowledge limits. Organized honesty builds trust even in disaster; exposed beautification destroys it multiplied.",
          },
          expectedOutput:
            "# مخرجات توضيحية: إبلاغ واضح قابل لتنفيذ عميل\n# تحديثات مجدولة حتى إغلاق ودروس نظامية موثقة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "دروس بلا لوم تصلح نظامًا لا كبش فداء",
            en: "Blameless lessons fix systems, not scapegoats",
          },
          body: {
            ar: "سؤال لماذا سمح نظامنا بهذا أعمق من من أخطأ. إصلاح بوابة وجرد وصلاحية يمنع تكرارًا؛ لوم فرد يخفي عيوب نظام باقية.",
            en: "Why did our system allow this is deeper than who erred. Fixing gate, inventory, and privilege prevents recurrence; blaming a person hides remaining system flaws.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مراحل استجابة حادث سلسلة إمداد",
          en: "Supply-chain incident response stages",
        },
        headers: {
          ar: ["المرحلة", "هدفها", "دليل إنجازها"],
          en: ["Stage", "Goal", "Completion evidence"],
        },
        rows: [
          {
            cellsAr: [
              "تأكيد وقائد حادث",
              "إشارة موثقة وقيادة واضحة",
              "سجل قرارات بأوقات",
            ],
            cellsEn: [
              "Confirm and incident lead",
              "Verified signal, clear leadership",
              "Timed decision log",
            ],
          },
          {
            cellsAr: [
              "احتواء حافظ أدلة",
              "وقف انتشار دون محو تحقيق",
              "عزل وسجلات ولقطات محفوظة",
            ],
            cellsEn: [
              "Evidence-preserving containment",
              "Stop spread without erasing investigation",
              "Isolation, logs, snapshots preserved",
            ],
          },
          {
            cellsAr: [
              "تحديد نطاق",
              "إصدارات وعملاء وبيئات متأثرة",
              "استعلام SBOM وسجلات نشر",
            ],
            cellsEn: [
              "Scoping",
              "Affected releases, customers, environments",
              "SBOM query and deployment records",
            ],
          },
          {
            cellsAr: [
              "تدوير وإلغاء ثقة",
              "إغلاق أبواب أسرار وهويات معرضة",
              "تحقق إلغاء ومراقبة ملغيات",
            ],
            cellsEn: [
              "Rotate and revoke trust",
              "Close exposed secret and identity doors",
              "Revocation verification, revoked-use monitoring",
            ],
          },
          {
            cellsAr: [
              "إصدار نظيف وإبلاغ",
              "ترقية آمنة وثقة عميل صادقة",
              "قطعة موقعة موثقة وإبلاغ بحدود معرفة",
            ],
            cellsEn: [
              "Clean release and notification",
              "Safe upgrade and honest customer trust",
              "Signed documented artifact, knowledge-limit notice",
            ],
          },
          {
            cellsAr: [
              "دروس نظامية",
              "منع تكرار بمهام محكومة",
              "إصلاحات بمالكين ومواعيد مغلقة",
            ],
            cellsEn: [
              "Systemic lessons",
              "Prevent recurrence with governed tasks",
              "Fixes with owners and closed dates",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إنكار متفائل وتأجيل احتواء",
          en: "Optimistic denial and delayed containment",
        },
        body: {
          ar: "انتظار يقين مثالي يمنح مهاجمًا انتشارًا مجانيًا. احتوِ بشك معقول وحقق بالتوازي ووثق قرارات.",
          en: "Waiting for perfect certainty grants an attacker free spread. Contain on reasonable doubt, investigate in parallel, document decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تدمير أدلة بقتل متسرع",
          en: "Destroying evidence by hasty killing",
        },
        body: {
          ar: "أنظمة مقتولة بلا سجلات تمحو نطاقًا وسببًا. عزل وحفظ أدلة أولًا ثم إزالة بقرار تحقيق.",
          en: "Killed systems without logs erase scope and cause. Isolate and preserve evidence first, then remove by investigation decision.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إخفاء أو تجميل إبلاغ عملاء",
          en: "Hiding or beautifying customer notification",
        },
        body: {
          ar: "انكشاف لاحق يضاعف ضرر ثقة وقانون. صدق بحدود معرفة وتحديثات مجدولة من أول إبلاغ.",
          en: "Later exposure multiplies trust and legal damage. Honesty with knowledge limits and scheduled updates from first notification.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين حادث مكتبي كامل",
          en: "Full tabletop incident drill",
        },
        prompt: {
          ar: "محاكاة مكتبية اختراق مكتبة أساسية: أدوار وقائد وساعات أولى ونطاق وتدوير وإصدار نظيف وإبلاغ، بفجوات مكتشفة ومهام إصلاح.",
          en: "Tabletop simulation of a core-library compromise: roles, lead, first hours, scoping, rotation, clean release, and notification, with discovered gaps and fix tasks.",
        },
        requirements: {
          ar: [
            "أدوار وقائد وقرارات موقوتة",
            "نطاق SBOM وتدوير وإصدار نظيف",
            "فجوات بمهام ومالكين ومواعيد",
          ],
          en: [
            "Roles, lead, and timed decisions",
            "SBOM scoping, rotation, clean release",
            "Gaps with tasks, owners, and dates",
          ],
        },
        hint: {
          ar: "أدخل مفاجآت تمرين: هوية توقيع مشتبهة وعميل كبير يطلب إبلاغًا فوريًا، لتختبر قرارات لا نصًا محفوظًا.",
          en: "Inject drill surprises: suspect signing identity and a major customer demanding immediate notification, testing decisions not memorized script.",
        },
        solution: {
          language: "text",
          code: "# ساعة 0-1: قائد وتأكيد واحتواء توزيع وعزل\n# 1-4: نطاق SBOM وتدوير أسرار وإلغاء هوية مشتبهة\n# 4-24: إصدار نظيف موقّع وإبلاغ عملاء وتحديثات مجدولة\n# بعد: دروس بلا لوم ومهام نظامية تتبع حتى إغلاق",
          explanation: {
            ar: "تمرين بمفاجآت يكشف فجوات صلاحيات واتصال وجرد حقيقية، فيصلحها بهدوء قبل أن يكشفها مهاجم بصخب.",
            en: "A surprise-injected drill reveals real permission, communication, and inventory gaps, fixing them calmly before an attacker reveals them loudly.",
          },
        },
      },
      {
        title: {
          ar: "صياغة إبلاغ عميل حادث",
          en: "Draft a customer incident notification",
        },
        prompt: {
          ar: "اكتب إبلاغًا لعملاء متأثرين بإصدار مخترق: حدث ونطاق وإجراءات وفعل عميل وحدود معرفة وموعد تحديث، بلغة مهنية صادقة بلا تجميل.",
          en: "Write a notification to customers affected by a compromised release: event, scope, actions, customer action, knowledge limits, and update time, in honest professional language without beautification.",
        },
        requirements: {
          ar: [
            "نطاق إصدارات وعملاء واضح",
            "فعل عميل محدد ومسار ترقية نظيف",
            "حدود معرفة وموعد تحديث تالٍ",
          ],
          en: [
            "Clear release and customer scope",
            "Specific customer action and clean upgrade path",
            "Knowledge limits and next update time",
          ],
        },
        hint: {
          ar: "قل ما تعرفه وما لا تعرفه بصراحة؛ عميل يثق بصدق منظم أكثر من طمأنينة مطلقة تنهار لاحقًا.",
          en: "State what you know and do not know plainly; customers trust organized honesty more than absolute reassurance collapsing later.",
        },
        solution: {
          language: "text",
          code: "# اكتشفنا إصدارًا متأثرًا بمكون مخترق وحددنا نطاقه بجردنا\n# احتوينا ودوّرنا أسرارًا وأصدرنا نسخة نظيفة موقعة للترقية الفورية\n# ما لا نعرفه بعد موثق هنا، وتحديثنا التالي بموعد محدد",
          explanation: {
            ar: "إبلاغ صادق منظم يحمي عملاء بفعل واضح ويحفظ ثقة حتى وسط حادث، وهو جزء من الاستجابة لا علاقات عامة لاحقة.",
            en: "Organized honest notification protects customers with clear action and preserves trust amid incident; it is part of response, not later public relations.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ساعات أولى: قائد وتأكيد واحتواء حافظ أدلة وتحديد نطاق بSBOM وسجلات.",
      "دوّر كل سر وهوية معرضة بسخاء عند شك معقول وراقب ملغيات بعد إلغاء.",
      "إصدار نظيف موقّع موثق من بناء محصن ومسار ترقية واضح لمتأثرين.",
      "إبلاغ صادق بحدود معرفة وتحديثات مجدولة يحمي عملاء وثقة وقانونًا.",
      "دروس بلا لوم تصلح جردًا وبوابة وصلاحية وكشفًا بمهام تتبع حتى إغلاق.",
    ],
    takeawaysEn: [
      "First hours: lead, confirmation, evidence-preserving containment, scoping by SBOM and records.",
      "Rotate every exposed secret and identity generously on reasonable doubt; monitor revoked use.",
      "Clean signed documented release from hardened build with clear affected-customer upgrade path.",
      "Honest notification with knowledge limits and scheduled updates protects customers, trust, and legal standing.",
      "Blameless lessons fix inventory, gate, privilege, and detection with tasks tracked to closure.",
    ],
    glossary: [
      {
        term: "Incident Response",
        termAr: "الاستجابة للحوادث",
        definition: {
          ar: "قيادة واحتواء وتحقيق وإصلاح وإبلاغ منظم عند اختراق.",
          en: "Organized leadership, containment, investigation, fixing, and notification on breach.",
        },
      },
      {
        term: "Containment",
        termAr: "الاحتواء",
        definition: {
          ar: "وقف انتشار حادث بعزل أنظمة وإيقاف توزيع مشتبه.",
          en: "Stopping incident spread by isolating systems and halting suspect distribution.",
        },
      },
      {
        term: "Scoping",
        termAr: "تحديد النطاق",
        definition: {
          ar: "معرفة إصدارات وعملاء وبيئات لمسها حادث بدقة.",
          en: "Precisely knowing releases, customers, and environments an incident touched.",
        },
      },
      {
        term: "Blameless Postmortem",
        termAr: "مراجعة ما بعد حادث بلا لوم",
        definition: {
          ar: "تحليل نظام سمح بحادث وإصلاحه دون كبش فداء فردي.",
          en: "Analyzing and fixing the system that allowed an incident without individual scapegoat.",
        },
      },
      {
        term: "Revocation",
        termAr: "الإلغاء",
        definition: {
          ar: "إبطال سر أو شهادة أو هوية ثقة فلا تقبل بعدها.",
          en: "Invalidating a secret, certificate, or trust identity so it is no longer accepted.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تحديد نطاق حادث من SBOM إصدارات\nreleases = {"1.4.0": ("2.1.0", 120), "1.4.1": ("2.1.1", 340), "1.3.9": ("2.0.9", 45)}\ncompromised = "2.1.1"\nfor rel, (lib, customers) in releases.items():\n    print(f"{rel}: libx {lib} customers={customers} {\'AFFECTED\' if lib == compromised else \'clean\'}")\n# المخرجات الحرفية عند التشغيل:\n# 1.4.0: libx 2.1.0 customers=120 clean\n# 1.4.1: libx 2.1.1 customers=340 AFFECTED\n# 1.3.9: libx 2.0.9 customers=45 clean',
    quiz: [
      {
        questionAr: "أولويات ساعات أولى في حادث مكون مخترق:",
        questionEn:
          "First-hours priorities in a compromised-component incident:",
        optionsAr: [
          "قائد وتأكيد واحتواء حافظ أدلة وتحديد نطاق بSBOM",
          "إخفاء إشارة حتى يقين مثالي، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "حذف كل سجلات فورًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "إعلان براءة منتج قبل تحقيق، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Lead, confirmation, evidence-preserving containment, SBOM scoping",
          "Hiding the signal until perfect certainty in all cases and contexts without any exception",
          "Deleting all logs immediately whatever the system size or runtime environment",
          "Declaring product innocence before investigation as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "احتواء سريع ونطاق دقيق يحدان انتشارًا وضرر عملاء قبل اكتمال كل إجابات.",
        explanationEn:
          "Fast containment and precise scoping limit spread and customer harm before all answers complete.",
      },
      {
        questionAr: "أسرار لمسها بناء مخترق تعامل:",
        questionEn: "Secrets touched by a compromised build are treated as:",
        optionsAr: [
          "سليمة حتى يثبت عكسها بيقين، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "معرضة تدوّر وتلغى وتراقب بعد إلغاء عند شك معقول",
          "تغير أسماؤها فقط، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تشارك مع عملاء للتحقق، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Safe until proven otherwise with certainty in all cases and contexts without any exception",
          "Exposed: rotated, revoked, and monitored after revocation on reasonable doubt",
          "Merely renamed whatever the system size or runtime environment",
          "Shared with customers for verification as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "كلفة تدوير سليم ساعات؛ بقاء مخترق اختراق ثانٍ كامل بثقة زائفة.",
        explanationEn:
          "Rotating a healthy secret costs hours; leaving a compromised one is a second full breach with false confidence.",
      },
      {
        questionAr: "إبلاغ عملاء ناضج عند حادث:",
        questionEn: "Mature customer notification at an incident:",
        optionsAr: [
          "طمأنينة مطلقة بلا حدود معرفة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "صمت حتى تنسى صحافة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "صدق منظم بنطاق وفعل عميل وحدود معرفة وموعد تحديث",
          "لوم مورد وحده وإغلاق ملف، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Absolute reassurance with no knowledge limits in all cases and contexts without any exception",
          "Silence until press forgets whatever the system size or runtime environment",
          "Organized honesty with scope, customer action, knowledge limits, and update time",
          "Blaming only the vendor and closing the file as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr: "صدق منظم يحمي عملاء بفعل واضح ويحفظ ثقة حتى وسط كارثة.",
        explanationEn:
          "Organized honesty protects customers with clear action and preserves trust amid disaster.",
      },
      {
        questionAr: "مراجعة ما بعد حادث بلا لوم تركز:",
        questionEn: "Blameless postmortem focuses on:",
        optionsAr: [
          "كبش فداء فردي ينهي تعلمًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "حذف وثائق حادث، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "احتفال بانتهاء أزمة فقط، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "نظام سمح بحادث: جرد وبوابة وصلاحية وكشف تصلح بمهام محكومة",
        ],
        optionsEn: [
          "An individual scapegoat ending learning in all cases and contexts without any exception",
          "Deleting incident documents whatever the system size or runtime environment",
          "Celebrating crisis end only as an absolute rule allowing no tuning, graduation, or review",
          "The system that allowed it: inventory, gate, privilege, detection fixed with governed tasks",
        ],
        answer: 3,
        explanationAr:
          "إصلاح نظام يمنع تكرارًا بثوب جديد؛ لوم فرد يخفي عيوبًا باقية تنتظر حادثًا تاليًا.",
        explanationEn:
          "Fixing the system prevents recurrence in new clothing; blaming a person hides remaining flaws awaiting the next incident.",
      },
    ],
  },
];
