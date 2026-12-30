import type { CourseLesson } from "@/data/course-types";

export const observabilityUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "data-driven-troubleshooting-incidents",
    titleAr:
      "استكشاف أعطال بالبيانات (Data-Driven Troubleshooting): منهج حادث من عرض إلى سبب إلى إصلاح متحقق",
    titleEn:
      "Data-Driven Troubleshooting: An Incident Method From Symptom to Cause to Verified Fix",
    summaryAr:
      "الحادث لا يُحل بتخمين أذكى بل بمنهج: ثبّت عرض مستخدم، حدد نطاقًا وزمن بداية، قارن ما تغير، ضيّق بطبقات ركائز، صغ فرضية قابلة للدحض، أصلح أو خفف، وتحقّق ببيانات قبل إعلان انتهاء. درس يجمع كل الكورس في ممارسة مناوبة حقيقية.",
    summaryEn:
      "Incidents are not solved by smarter guessing but by method: pin the user symptom, scope and start time, compare what changed, narrow by pillar layers, form a falsifiable hypothesis, fix or mitigate, and verify with data before declaring done. A lesson joining the whole course into real on-call practice.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/effective-troubleshooting/",
    prerequisitesAr: [
      "ركائز وتنبيهات ولوحات وتتبع وسجلات.",
      "SLI/SLO واحتراق ميزانية.",
    ],
    prerequisitesEn: [
      "Pillars, alerts, dashboards, traces, logs.",
      "SLI/SLO and budget burn.",
    ],
    objectivesAr: [
      "تثبيت عرض مستخدم ونطاقه وزمن بدايته قبل أي فرضية سبب.",
      "مقارنة ما تغير: نشر وإعداد وحركة واعتماد خارجي.",
      "تضييق بطبقات: مقاييس مكان، تتبع أين، سجلات لماذا.",
      "صياغة فرضية قابلة للدحض واختبارها ببيانات لا تأكيد انحياز.",
      "تخفيف ثم إصلاح ثم تحقق بSLI وتوثيق دروس بلا لوم.",
    ],
    objectivesEn: [
      "Pin user symptom, scope, and start time before any cause hypothesis.",
      "Compare what changed: deploy, config, traffic, external dependency.",
      "Narrow by layers: metrics where, traces where exactly, logs why.",
      "Form a falsifiable hypothesis and test it with data, not confirmation bias.",
      "Mitigate, fix, verify by SLI, and document blameless lessons.",
    ],
    explanationAr: [
      "أول خطأ حادث: قفز لسبب مفضل («قاعدة البيانات دائمًا») قبل تثبيت عرض: أي مستخدمين؟ أي رحلة؟ نسبة ومدة؟ منذ متى بالضبط؟ نطاق ضيق يمنع إصلاح عالم لا يعاني. لوحة صحة وSLI واحتراق يثبتون عرضًا، وعلامات نشر وحركة يرسمان زمن بداية وسياق تغيير.",
      "تضييق طبقي: مقاييس تقطع بخدمة ومسار وإصدار ومنطقة فتحدد مكانًا؛ مثال رابط يقود تتبعًا بطيئًا فيحدد امتدادًا؛ سجلات ذلك الامتداد بمعرّف تتبع تشرح سببًا. كل طبقة سؤال واحد، وكل انتقال بمعرّف أو وسم مشترك لا بحث أعمى جديد. قارن سليمًا بمريض: إصدار قبل/بعد، منطقة سليمة/مريضة، مسار يعمل/يفشل.",
      "فرضية جيدة قابلة للدحض: «نشر 14:00 رفع زمن مخزون لأن استعلامًا جديدًا بلا فهرس؛ إن صح، زمن قاعدة يرتفع للإصدار الجديد فقط وينخفض بتراجع». اختبر تنبؤها قبل إصلاح كبير. خفف ضرر مستخدم أولًا (تراجع، علم ميزة، سعة، حد حركة) ثم أصلح سببًا، وتحقّق بعودة SLI واحتراق طبيعي مدة كافية، ووثّق خطًا زمنيًا ودروسًا بلا لوم أشخاص.",
    ],
    explanationEn: [
      "First incident mistake: jumping to a favorite cause ('always the database') before pinning the symptom: which users? which journey? ratio and duration? since exactly when? Narrow scope prevents fixing a world not suffering. Health dashboard, SLI, and burn pin the symptom; deploy and traffic annotations draw start time and change context.",
      "Layered narrowing: metrics sliced by service, route, version, region locate place; an exemplar leads to a slow trace locating a span; that span's logs by trace ID explain cause. Each layer one question, each transition by shared ID or label, not a new blind search. Compare healthy with sick: before/after version, healthy/sick region, working/failing route.",
      "A good hypothesis is falsifiable: '14:00 deploy raised inventory latency via a new unindexed query; if true, database time rises only for the new version and falls on rollback.' Test its prediction before a big fix. Mitigate user harm first (rollback, feature flag, capacity, traffic limit), then fix cause, verify SLI and burn returning normal for sufficient duration, and document timeline and lessons without blaming people.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: حادث دفع بمنهج كامل في أرقام",
          en: "Easy example first: a payment incident by full method in numbers",
        },
        paragraphs: {
          ar: [
            "(1) عرض: أخطاء دفع 6% منذ 14:03. (2) نطاق: إصدار جديد فقط. (3) تتبع: مخزون 3.9s. (4) سجل: مهلة قاعدة. (5) تراجع فتحقق SLI. غيّر النطاق لكل الإصدارات ولاحظ الفرضية تنتقل من نشر إلى اعتماد مشترك.",
            "كل خطوة برقم أو معرّف، لا انطباع غرفة حادث.",
          ],
          en: [
            "(1) Symptom: payment errors 6% since 14:03. (2) Scope: new version only. (3) Trace: inventory 3.9s. (4) Log: database timeout. (5) Rollback, verify SLI. Change scope to all versions and the hypothesis moves from deploy to shared dependency.",
            "Every step with a number or ID, not incident-room impression.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# خط زمني حادث بأرقام ومعرّفات لا انطباعات\ncat <<'EOF'\n14:00 deploy checkout v1.4.2 (annotation)\n14:03 payment error ratio 0.3% -> 6.2%, burn 14.4 (page)\n14:07 scope: v1.4.2 only; v1.4.1 healthy\n14:10 exemplar trace 4bf92f: inventory.reserve 3.9s\n14:12 logs trace_id=4bf92f: db timeout, unindexed query\n14:15 rollback v1.4.2; error ratio falling\n14:35 SLI normal 20m, burn <1; incident closed, lessons owned\nEOF",
          explanation: {
            ar: "شرح سطرًا سطرًا: نشر وعرض واحتراق ونطاق ومثال رابط وسجل سبب وتخفيف تراجع وتحقق زمني. منهج كامل في سبعة أسطر قابلة للمراجعة.",
            en: "Line by line: deploy, symptom, burn, scope, exemplar, cause log, rollback mitigation, timed verification. Full method in seven reviewable lines.",
          },
          expectedOutput:
            "14:35 SLI normal 20m, burn <1; incident closed, lessons owned",
        },
      },
      {
        title: {
          ar: "مقارنة سليم بمريض تدحض وتؤكد",
          en: "Healthy-versus-sick comparison refutes and confirms",
        },
        paragraphs: {
          ar: [
            "إصدار جديد مريض وقديم سليم: نشر متهم. منطقتان مريضتان معًا: اعتماد مشترك. مسار واحد مريض: كود أو بيانات مسار. مقارنة واحدة جيدة تختصر عشر فرضيات؛ ابحث عن بعد يفصل السليم عن المريض نظيفًا.",
            "احذر ارتباطًا بلا آلية: تغير متزامن قد يكون صدفة؛ فرضية بآلية وتنبؤ قابل اختبار.",
          ],
          en: [
            "New version sick, old healthy: deploy accused. Two regions sick together: shared dependency. One route sick: route code or data. One good comparison shortens ten hypotheses; seek a dimension cleanly separating healthy from sick.",
            "Beware correlation without mechanism: simultaneous change may be coincidence; hypothesis needs mechanism and testable prediction.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ملاحظة وفرضية واختبارها",
            en: "Decision: observation, hypothesis, its test",
          },
          headers: {
            ar: ["الملاحظة", "الفرضية", "اختبار دحض"],
            en: ["Observation", "Hypothesis", "Refutation test"],
          },
          rows: [
            {
              cellsAr: [
                "إصدار جديد فقط مريض",
                "نشر سبب",
                "تراجع يعيد SLI طبيعيًا",
              ],
              cellsEn: [
                "Only new version sick",
                "Deploy caused it",
                "Rollback restores normal SLI",
              ],
            },
            {
              cellsAr: [
                "كل مناطق مريضة معًا",
                "اعتماد مشترك",
                "فحص اعتماد خارجي وحالته",
              ],
              cellsEn: [
                "All regions sick together",
                "Shared dependency",
                "Check external dependency status",
              ],
            },
            {
              cellsAr: [
                "مسار واحد بطيء",
                "كود/بيانات مسار",
                "تتبع مسار مقابل سليم",
              ],
              cellsEn: [
                "One route slow",
                "Route code/data",
                "Trace route versus healthy one",
              ],
            },
            {
              cellsAr: [
                "حركة تضاعفت فجأة",
                "حملة أو هجوم أو عميل",
                "مصدر حركة ووسوم عميل",
              ],
              cellsEn: [
                "Traffic suddenly doubled",
                "Campaign, attack, or client",
                "Traffic source and client labels",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تخفيف قبل إصلاح كامل وتحقق قبل إعلان",
          en: "Mitigate before full fix, verify before declaring",
        },
        paragraphs: {
          ar: [
            "مستخدم يتضرر الآن: تراجع أو علم ميزة أو سعة إضافية أو حد حركة يوقف النزيف بينما تحقق سببًا. إعلان انتهاء يحتاج SLI طبيعيًا مدة ذات معنى واحتراقًا هابطًا، لا لحظة هدوء واحدة. ثم دروس: ما كشفه قياس؟ ما أعمى؟ تنبيه أو لوحة أو قياس يضاف بمالك وموعد.",
            "بلا لوم أشخاص: نظام سمح بخطأ يصل مستخدمًا هو موضوع الإصلاح.",
          ],
          en: [
            "Users harmed now: rollback, feature flag, added capacity, or traffic limit stops bleeding while you investigate cause. Declaring done needs normal SLI for a meaningful duration and falling burn, not one calm moment. Then lessons: what did telemetry reveal? what was blind? Alert, dashboard, or instrumentation added with owner and date.",
            "No blaming people: the system that let an error reach users is the fix subject.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة سليم بمريض تدحض فرضية نشر أو تؤكدها\nerr = {"v1.4.1": 0.003, "v1.4.2": 0.062}\nfor version, ratio in err.items():\n    print(version, f"{ratio:.1%}")\nprint("verdict: deploy-correlated; test rollback prediction")',
          explanation: {
            ar: "بعد إصدار يفصل سليمًا عن مريض نظيفًا فيوجه فرضية قابلة اختبار بتراجع.",
            en: "Version dimension cleanly separates healthy from sick, directing a rollback-testable hypothesis.",
          },
          expectedOutput:
            "v1.4.1 0.3%\nv1.4.2 6.2%\nverdict: deploy-correlated; test rollback prediction",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب فرضيتك وتنبؤها قبل الإصلاح",
            en: "Tip: write your hypothesis and prediction before fixing",
          },
          body: {
            ar: "تنبؤ مكتوب يمنع إعادة تفسير أي نتيجة نجاحًا؛ دحض سريع تقدم لا فشل شخصي.",
            en: "A written prediction prevents reinterpreting any result as success; fast refutation is progress, not personal failure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفز لسبب مفضل قبل تثبيت عرض ونطاق",
          en: "Mistake: jumping to favorite cause before pinning symptom and scope",
        },
        body: {
          ar: "إصلاح عالم لا يعاني وهدر زمن نزيف؛ عرض ونطاق وزمن بداية أولًا.",
          en: "Fixing a world not suffering, wasting bleeding time; symptom, scope, start time first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ارتباط متزامن بلا آلية وتنبؤ",
          en: "Mistake: simultaneous correlation without mechanism and prediction",
        },
        body: {
          ar: "صدفة تقود إصلاحًا خاطئًا؛ فرضية بآلية قابلة دحض واختبار.",
          en: "Coincidence leads a wrong fix; hypothesis with mechanism, falsifiable and tested.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان انتهاء عند أول هدوء",
          en: "Mistake: declaring done at first calm moment",
        },
        body: {
          ar: "انتكاس بعد إعلان يدمر ثقة؛ تحقق SLI واحتراق مدة ذات معنى.",
          en: "Relapse after declaring destroys trust; verify SLI and burn for meaningful duration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منهج حادث بحث بطيء",
          en: "Exercise: slow-search incident method",
        },
        prompt: {
          ar: "بحث p95 من 400ms إلى 3s منذ 09:10، إصدار لم يتغير، حركة طبيعية، منطقة واحدة. اكتب عرضًا ونطاقًا وفرضيتين واختبار كل وتخفيفًا.",
          en: "Search p95 from 400ms to 3s since 09:10, no version change, normal traffic, one region. Write symptom, scope, two hypotheses with tests, and mitigation.",
        },
        requirements: {
          ar: ["عرض ونطاق وزمن بأرقام.", "فرضية قابلة دحض لكل اختبار."],
          en: [
            "Symptom, scope, time in numbers.",
            "Falsifiable hypothesis per test.",
          ],
        },
        hint: {
          ar: "منطقة واحدة بلا نشر توجه لاعتماد أو بنية منطقة.",
          en: "One region without deploy points to regional dependency/infrastructure.",
        },
        solution: {
          language: "bash",
          code: "cat > incident.txt <<'EOF'\nsymptom: search p95 3s since 09:10, one region, traffic normal\nh1 regional index node degraded -> compare node metrics vs healthy region\nh2 regional dependency slow -> exemplar trace span breakdown\nmitigate: shift search traffic to healthy region, verify SLI\nEOF\ncat incident.txt",
          explanation: {
            ar: "منهج يضيّق ببعد منطقة قبل تخمين كود.",
            en: "Method narrowing by region dimension before guessing code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة حادث بلا لوم",
          en: "Exercise: blameless incident review",
        },
        prompt: {
          ar: "اكتب مراجعة حادث دفع الدرس: خط زمني وأثر مستخدم وكشف قياس وعمى ودروس بمالكين ومواعيد، بلا لوم أشخاص.",
          en: "Write the lesson payment incident review: timeline, user impact, telemetry revealed/blindness, lessons with owners/dates, no blaming people.",
        },
        requirements: {
          ar: ["أثر بSLI وميزانية محروقة.", "درس قياس ودرس عملية بمالك."],
          en: [
            "Impact in SLI and budget burned.",
            "A telemetry lesson and process lesson with owners.",
          ],
        },
        hint: {
          ar: "نظام سمح بخطأ هو موضوع إصلاح.",
          en: "The system that allowed the error is the fix subject.",
        },
        solution: {
          language: "bash",
          code: "cat > review.txt <<'EOF'\nimpact: payment errors 6.2% 32m, budget burn 14.4 peak\nrevealed: deploy annotation + exemplar trace found cause in 12m\nblind: no alert on unindexed query plan in CI\nlessons: query-plan check in CI (platform, 2w); burn alert kept\nEOF\ncat review.txt",
          explanation: {
            ar: "مراجعة تحول حادثًا إلى قياس وعملية أقوى لا خوف أشخاص.",
            en: "Review turns an incident into stronger telemetry and process, not personal fear.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عرض ونطاق وزمن بداية قبل فرضية سبب.",
      "مقاييس مكان وتتبع أين وسجلات لماذا بمعرّفات مشتركة.",
      "سليم مقابل مريض مقارنة تدحض وتؤكد.",
      "فرضية بآلية وتنبؤ مكتوب قابل دحض.",
      "خفف، أصلح، تحقق بSLI، ووثق بلا لوم.",
    ],
    takeawaysEn: [
      "Symptom, scope, start time before cause hypothesis.",
      "Metrics where, traces where exactly, logs why, by shared IDs.",
      "Healthy versus sick comparison refutes and confirms.",
      "Hypothesis with mechanism and written falsifiable prediction.",
      "Mitigate, fix, verify by SLI, document blamelessly.",
    ],
    glossary: [
      {
        term: "العرض (Symptom)",
        definition: {
          ar: "ضرر مستخدم مقاس بنسبة ومدة ونطاق.",
          en: "Measured user harm by ratio, duration, scope.",
        },
      },
      {
        term: "النطاق (Scope)",
        definition: {
          ar: "من وأين وأي إصدار يتأثر بالحادث.",
          en: "Who, where, which version is affected.",
        },
      },
      {
        term: "الفرضية القابلة للدحض (Falsifiable Hypothesis)",
        definition: {
          ar: "تفسير بآلية وتنبؤ يمكن إثبات خطئه.",
          en: "Explanation with mechanism and prediction that can be proven wrong.",
        },
      },
      {
        term: "التخفيف (Mitigation)",
        definition: {
          ar: "وقف نزيف مستخدم قبل إصلاح سبب كامل.",
          en: "Stopping user bleeding before full cause fix.",
        },
      },
      {
        term: "مراجعة بلا لوم (Blameless Review)",
        definition: {
          ar: "تحليل نظام ودروس بلا إدانة أشخاص.",
          en: "System analysis and lessons without condemning people.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('symptom -> scope -> change -> layers -> hypothesis -> mitigate -> verify')",
    quiz: [
      {
        questionAr: "أول خطوة حادث منهجية؟",
        questionEn: "First methodical incident step?",
        optionsAr: [
          "تثبيت عرض مستخدم ونطاقه وزمن بدايته",
          "إعادة تشغيل كل شيء",
          "لوم آخر ناشر",
          "حذف سجلات",
        ],
        optionsEn: [
          "Pin user symptom, scope, start time",
          "Restart everything",
          "Blame last deployer",
          "Delete logs",
        ],
        answer: 0,
        explanationAr: "عرض مضبوط يمنع إصلاح عالم سليم.",
        explanationEn: "Pinned symptom prevents fixing a healthy world.",
      },
      {
        questionAr: "إصدار جديد مريض وقديم سليم يعني؟",
        questionEn: "New version sick, old healthy means?",
        optionsAr: [
          "اعتماد خارجي حتمًا",
          "فرضية نشر قوية تختبر بتراجع",
          "مستخدمون مخطئون",
          "قياس كاذب دائمًا",
        ],
        optionsEn: [
          "Certainly external dependency",
          "Strong deploy hypothesis tested by rollback",
          "Users are wrong",
          "Measurement always lying",
        ],
        answer: 1,
        explanationAr: "بعد يفصل سليمًا عن مريض يوجه اختبارًا.",
        explanationEn: "A dimension separating healthy/sick directs a test.",
      },
      {
        questionAr: "فرضية جيدة تتميز بـ؟",
        questionEn: "A good hypothesis is distinguished by?",
        optionsAr: [
          "ثقة صاحبها العالية",
          "طول شرحها",
          "آلية وتنبؤ قابل دحض ببيانات",
          "اتفاق الغرفة",
        ],
        optionsEn: [
          "Author's high confidence",
          "Length of explanation",
          "Mechanism and data-falsifiable prediction",
          "Room agreement",
        ],
        answer: 2,
        explanationAr: "دحض سريع تقدم منهجي لا فشل.",
        explanationEn: "Fast refutation is methodical progress, not failure.",
      },
      {
        questionAr: "إعلان انتهاء حادث يشترط؟",
        questionEn: "Declaring an incident done requires?",
        optionsAr: [
          "لحظة هدوء واحدة",
          "إغلاق تذكرة",
          "انتهاء مناوبة",
          "SLI طبيعي واحتراق هابط مدة ذات معنى",
        ],
        optionsEn: [
          "One calm moment",
          "Closing a ticket",
          "Shift ending",
          "Normal SLI and falling burn for meaningful duration",
        ],
        answer: 3,
        explanationAr: "تحقق ببيانات قبل إعلان يحمي ثقة.",
        explanationEn: "Data verification before declaring protects trust.",
      },
    ],
  },
  {
    slug: "observability-platform-ops-security-synthetic",
    titleAr:
      "تشغيل منظومة الملاحظة وأمنها (Platform Ops & Security): توفر وخصوصية وفحص اصطناعي وبروفايلينغ",
    titleEn:
      "Observability Platform Operations and Security: Availability, Privacy, Synthetic Checks, and Profiling",
    summaryAr:
      "منظومة الملاحظة بنية إنتاجية حساسة: توفرها وقت الحادث، وصلاحيات وصول لبيانات قد تحمل أسرارًا، وفحص اصطناعي (Synthetic) يختبر رحلات مستخدم من الخارج، وبروفايلينغ مستمر (Continuous Profiling) يري أين يحترق معالج داخل كود. درس نضج تشغيلي قبل المشروع الختامي.",
    summaryEn:
      "The observability system is sensitive production infrastructure: its availability during incidents, access permissions to data that may carry secrets, synthetic checks testing user journeys from outside, and continuous profiling showing where CPU burns inside code. An operational-maturity lesson before the capstone.",
    duration: "85 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/signals/profiles/",
    prerequisitesAr: [
      "خط قياس ومراقبة مراقب وتنبيه غياب.",
      "خصوصية سجلات وسمات آمنة.",
    ],
    prerequisitesEn: [
      "Telemetry pipeline, meta-monitoring, absent-data alerts.",
      "Log privacy and safe attributes.",
    ],
    objectivesAr: [
      "تصميم توفر منظومة ملاحظة لا تعمى وقت حادث إنتاج.",
      "ضبط وصول وخصوصية بيانات قياس بصلاحيات وتدقيق واحتفاظ.",
      "بناء فحص اصطناعي لرحلة مستخدم حرجة من خارج النظام.",
      "شرح بروفايلينغ مستمر وقراءة رسم لهب (Flame Graph) أساسيًا.",
      "حوكمة إشارات: مالك وسؤال ومراجعة وحذف عبر فرق.",
    ],
    objectivesEn: [
      "Design observability availability that never blinds during production incidents.",
      "Control telemetry access and privacy with permissions, audit, retention.",
      "Build a synthetic check for a critical user journey from outside the system.",
      "Explain continuous profiling and read a flame graph basically.",
      "Govern signals: owner, question, review, deletion across teams.",
    ],
    explanationAr: [
      "منظومة ملاحظة تموت مع إنتاجها عمى مضاعف: مجمّعات وبوابات مكررة، تخزين بتوفر معروف، ومسار تنبيه مستقل قدر الإمكان عن بنية يراقبها، وصفحة حالة خارجية وفحص اصطناعي من شبكة أخرى. اختبر موت منظومة الملاحظة نفسها بفوضى مجدولة؛ تنبيه غياب بيانات آخر خط دفاع.",
      "بيانات قياس قد تحمل أسرارًا وبيانات شخصية رغم سياسات إخفاء؛ عاملها أصلًا حساسًا: صلاحيات قراءة بأقل امتياز بحسب فريق وخدمة، تدقيق وصول، تشفير نقل وتخزين، احتفاظ وحذف معلنان، ومسح دوري عن أنماط أسرار تسربت. مطور يقرأ سجلات كل العملاء بلا حاجة مخاطرة امتثال وسمعة.",
      "فحص اصطناعي (Synthetic Monitoring) روبوت ينفذ رحلة مستخدم من الخارج دوريًا: تسجيل دخول وبحث ودفع تجريبي من مناطق متعددة، فيكشف عطلًا قبل مستخدمين أو حين صمت قياس داخلي. بروفايلينغ مستمر (Continuous Profiling) عينات مكدس استدعاءات دورية ترسم لهبًا (Flame Graph) أين يقضي معالج وقته داخل دوال؛ يكمل تتبعًا يقول أي خدمة بطيئة بجواب أي كود يحترق.",
    ],
    explanationEn: [
      "An observability system dying with its production is double blindness: replicated collectors/gateways, storage with known availability, alert path as independent as possible from monitored infrastructure, external status page and synthetic checks from another network. Test the observability system's own death with scheduled chaos; absent-data alerts are the last defense line.",
      "Telemetry may carry secrets and personal data despite redaction policies; treat it as a sensitive asset: least-privilege read permissions by team/service, access audit, encryption in transit/at rest, declared retention/deletion, periodic scanning for leaked secret patterns. A developer reading all customers' logs without need is a compliance and reputation risk.",
      "Synthetic monitoring is a robot executing a user journey from outside periodically — login, search, trial payment from multiple regions — detecting failure before users or when internal telemetry is silent. Continuous profiling samples call stacks periodically drawing a flame graph of where CPU spends time inside functions; it complements traces saying which service is slow with which code burns.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: فحص اصطناعي رحلة دفع",
          en: "Easy example first: synthetic payment-journey check",
        },
        paragraphs: {
          ar: [
            "(1) خطوات رحلة من خارج: صفحة ودخول وسلة ودفع تجريبي. (2) زمن ونجاح كل خطوة مقياسًا. (3) تنبيه فشل من منطقتين. غيّر خطوة دفع لفشل ولاحظ التنبيه يسبق شكاوى مستخدمين إن كان الفحص دوريًا قصيرًا.",
            "حساب تجريبي معزول بلا مال حقيقي ولا بيانات عميل؛ فحص اصطناعي آمن تصميمًا.",
          ],
          en: [
            "(1) Journey steps from outside: page, login, cart, trial payment. (2) Each step's time/success as metrics. (3) Failure alert from two regions. Make the payment step fail and the alert precedes user complaints if checks are frequent.",
            "Isolated trial account with no real money or customer data; synthetic checks are safe by design.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص اصطناعي مبسط: رحلة خطوات بزمن ونجاح\nsteps = [("home", 180, True), ("login", 240, True),\n         ("cart", 150, True), ("pay_trial", 900, False)]\nfor name, ms, ok in steps:\n    print(f"{name:10s} {ms:4d}ms {\'OK\' if ok else \'FAIL\'}")\nprint("alert: synthetic payment journey failing")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-3) خطوات رحلة بزمن ونجاح. (4-5) طباعة كل خطوة. (6) تنبيه فشل رحلة قبل شكاوى. إنتاجيًا من مناطق متعددة بحساب تجريبي معزول.",
            en: "Line by line: (1) comment. (2-3) journey steps with time/success. (4-5) print each step. (6) journey-failure alert before complaints. In production from multiple regions with isolated trial account.",
          },
          expectedOutput:
            "home        180ms OK\nlogin       240ms OK\ncart        150ms OK\npay_trial   900ms FAIL\nalert: synthetic payment journey failing",
        },
      },
      {
        title: {
          ar: "صلاحيات وخصوصية بلا شلل تحقيق",
          en: "Permissions and privacy without paralyzing investigation",
        },
        paragraphs: {
          ar: [
            "قراءة واسعة لمقاييس مجمعة، أضيق لسجلات وتتبع تحمل سياقًا حساسًا، ووصول طارئ موثق مدقق وقت حادث (Break-glass) بلا انتظار موافقات بطيئة. توازن أمن وسرعة تحقيق بقواعد مكتوبة قبل حادث لا تفاوض أثناءه.",
            "مسح أسرار دوري في سجلات وسمات مع تنبيه مالك وحذف وتدوير سر تسرب؛ إخفاء عند مصدر أصل ومسح شبكة أمان.",
          ],
          en: [
            "Wide read for aggregated metrics, narrower for logs/traces carrying sensitive context, documented audited break-glass access during incidents without slow approvals. Security/investigation-speed balance by rules written before incidents, not negotiated during them.",
            "Periodic secret scanning in logs/attributes with owner alert, deletion, and leaked-secret rotation; source redaction is primary, scanning is the safety net.",
          ],
        },
        table: {
          title: {
            ar: "قرار: طبقة حماية منظومة ملاحظة",
            en: "Decision: observability protection layer",
          },
          headers: {
            ar: ["المخاطرة", "الحماية", "الدليل"],
            en: ["Risk", "Protection", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مجمّع يموت مع إنتاج",
                "تكرار وبوابات وغياب بيانات",
                "فوضى مجدولة ناجحة",
              ],
              cellsEn: [
                "Collector dies with production",
                "Replication, gateways, absent-data",
                "Successful scheduled chaos",
              ],
            },
            {
              cellsAr: [
                "أسرار تسربت لسجلات",
                "إخفاء مصدر ومسح وتدوير",
                "مسح دوري نظيف موثق",
              ],
              cellsEn: [
                "Secrets leaked to logs",
                "Source redaction, scan, rotation",
                "Documented clean periodic scan",
              ],
            },
            {
              cellsAr: [
                "قياس داخلي صامت",
                "فحص اصطناعي خارجي",
                "تنبيه رحلة من منطقتين",
              ],
              cellsEn: [
                "Silent internal telemetry",
                "External synthetic check",
                "Journey alert from two regions",
              ],
            },
            {
              cellsAr: [
                "معالج يحترق مجهول دالة",
                "بروفايلينغ مستمر",
                "رسم لهب هدف تحسين",
              ],
              cellsEn: [
                "CPU burns, function unknown",
                "Continuous profiling",
                "Flame graph optimization target",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بروفايلينغ: من خدمة بطيئة إلى دالة محترقة",
          en: "Profiling: from slow service to burning function",
        },
        paragraphs: {
          ar: [
            "تتبع يقول خدمة بحث 3s، بروفايل يقول 70% معالج في دالة ترتيب نتائج بلا ذاكرة مؤقتة. رسم لهب عرضه زمن معالج وارتفاعه عمق استدعاء؛ أعراض مسطحة عريضة أهداف تحسين أولى. كلفة عينات مستمرة تقاس وتضبط ترددًا ونطاق خدمات.",
            "بروفايل ذاكرة يري تخصيصات تنمو؛ تسرب يظهر اتجاهًا لا لقطة واحدة.",
          ],
          en: [
            "Trace says search service 3s; profile says 70% CPU in a result-ranking function without caching. Flame graph width is CPU time, height call depth; wide flat plateaus are first optimization targets. Continuous sampling cost is measured and tuned by frequency and service scope.",
            "Memory profiling shows growing allocations; a leak appears as trend, not one snapshot.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# حوكمة إشارة في سطر مراجعة واحد\ncat <<'EOF'\nsignal: checkout_error_ratio | owner: payments | question: user harm?\nreads: dashboard+alert | cost: 3.2k series | review: quarterly\ndecision: keep; delete debug log stream unused 2 quarters\nEOF",
          explanation: {
            ar: "مالك وسؤال وقراءة وكلفة ومراجعة وقرار: حوكمة إشارة كاملة مختصرة.",
            en: "Owner, question, reads, cost, review, decision: complete signal governance abbreviated.",
          },
          expectedOutput:
            "decision: keep; delete debug log stream unused 2 quarters",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: بيانات قياس أصل حساس بصلاحيات وتدقيق",
            en: "Security: telemetry is a sensitive asset with permissions and audit",
          },
          body: {
            ar: "سجلات وتتبع قد تحمل سياق عميل وأسرارًا مسربة؛ أقل امتياز وتدقيق وصول ووصول طارئ موثق.",
            en: "Logs and traces may carry customer context and leaked secrets; least privilege, access audit, documented break-glass.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منظومة ملاحظة بنقطة فشل واحدة مع إنتاج",
          en: "Mistake: observability with single failure point shared with production",
        },
        body: {
          ar: "عمى مضاعف وقت حادث؛ تكرار واستقلال مسار تنبيه وفحص خارجي.",
          en: "Double blindness during incidents; replication, independent alert path, external checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة سجلات كل العملاء لكل مطور",
          en: "Mistake: all-customer log read for every developer",
        },
        body: {
          ar: "مخاطرة خصوصية وامتثال؛ أقل امتياز وتدقيق ووصول طارئ موثق.",
          en: "Privacy/compliance risk; least privilege, audit, documented break-glass.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص اصطناعي بحساب ومال حقيقيين",
          en: "Mistake: synthetic check with real account and money",
        },
        body: {
          ar: "تلوث بيانات ومخاطرة مالية؛ حساب تجريبي معزول مصمم آمنًا.",
          en: "Data pollution and financial risk; isolated trial account designed safely.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص اصطناعي رحلة تسجيل ودفع",
          en: "Exercise: synthetic signup-and-payment journey",
        },
        prompt: {
          ar: "صمم فحصًا اصطناعيًا: خطوات ومناطق وتردد وتنبيه وحساب تجريبي آمن ومقاييس نجاح وزمن.",
          en: "Design a synthetic check: steps, regions, frequency, alert, safe trial account, success/latency metrics.",
        },
        requirements: {
          ar: ["رحلة مستخدم حقيقية من خارج.", "أمان حساب وبيانات صريح."],
          en: [
            "Real user journey from outside.",
            "Explicit account/data safety.",
          ],
        },
        hint: {
          ar: "فشل منطقتين تنبيه لا منطقة واحدة عابرة.",
          en: "Two-region failure alerts, not one transient region.",
        },
        solution: {
          language: "bash",
          code: "cat > synthetic.txt <<'EOF'\nsteps: home, signup_trial, search, cart, pay_trial (isolated account)\nregions: eu, me; every 1m; alert if both fail 3 checks\nmetrics: journey_success, step_duration_ms by step/region\nEOF\ncat synthetic.txt",
          explanation: {
            ar: "فحص خارجي يكشف عمى داخليًا قبل مستخدمين.",
            en: "External check reveals internal blindness before users.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة توفر وخصوصية منظومة",
          en: "Exercise: observability availability and privacy plan",
        },
        prompt: {
          ar: "اكتب خطة: تكرار جمع وتخزين وتنبيه غياب وصلاحيات وتدقيق ومسح أسرار واحتفاظ وحذف.",
          en: "Write a plan: collection/storage replication, absent-data alert, permissions, audit, secret scanning, retention/deletion.",
        },
        requirements: {
          ar: ["استقلال عن إنتاج قدر الإمكان.", "وصول طارئ موثق لا شلل تحقيق."],
          en: [
            "Independence from production as far as possible.",
            "Documented break-glass, not investigation paralysis.",
          ],
        },
        hint: {
          ar: "اختبر موت منظومة بفوضى مجدولة.",
          en: "Test system death with scheduled chaos.",
        },
        solution: {
          language: "bash",
          code: "cat > platform.txt <<'EOF'\ncollectors/gateways replicated; alert path independent; absent-data pages\nmetrics wide read; logs/traces team-scoped; break-glass audited\nsecret scan weekly + rotate leaked; retention declared, deletion automated\nchaos: kill collector quarterly, verify alerts still arrive\nEOF\ncat platform.txt",
          explanation: {
            ar: "منظومة تُختبر موتها لا تفترض حياتها.",
            en: "A system whose death is tested, not life assumed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منظومة ملاحظة مكررة مستقلة لا تعمى مع إنتاجها.",
      "بيانات قياس حساسة بصلاحيات وتدقيق وإخفاء ومسح.",
      "فحص اصطناعي رحلة خارجية يكشف صمتًا داخليًا.",
      "بروفايلينغ من خدمة بطيئة إلى دالة محترقة.",
      "حوكمة إشارة مالك وسؤال ومراجعة وحذف.",
    ],
    takeawaysEn: [
      "Replicated independent observability never blinds with production.",
      "Sensitive telemetry with permissions, audit, redaction, scanning.",
      "Synthetic external journey reveals internal silence.",
      "Profiling from slow service to burning function.",
      "Signal governance: owner, question, review, deletion.",
    ],
    glossary: [
      {
        term: "الفحص الاصطناعي (Synthetic Monitoring)",
        definition: {
          ar: "روبوت رحلة مستخدم خارجي دوري بتنبيه فشل.",
          en: "Periodic external user-journey robot with failure alert.",
        },
      },
      {
        term: "البروفايلينغ المستمر (Continuous Profiling)",
        definition: {
          ar: "عينات مكدس دورية لزمن معالج وذاكرة دوال.",
          en: "Periodic stack samples for function CPU/memory time.",
        },
      },
      {
        term: "رسم اللهب (Flame Graph)",
        definition: {
          ar: "عرض عرض زمن وارتفاع عمق استدعاءات.",
          en: "Display of time width and call-depth height.",
        },
      },
      {
        term: "الوصول الطارئ (Break-glass)",
        definition: {
          ar: "وصول حادث موثق مدقق بلا موافقات بطيئة.",
          en: "Documented audited incident access without slow approvals.",
        },
      },
      {
        term: "حوكمة الإشارات (Signal Governance)",
        definition: {
          ar: "مالك وسؤال ومراجعة وحذف لكل إشارة.",
          en: "Owner, question, review, deletion per signal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('synthetic journey FAIL -> alert before user complaints')",
    quiz: [
      {
        questionAr: "منظومة ملاحظة تموت مع إنتاجها خطرها؟",
        questionEn: "Observability dying with production: risk?",
        optionsAr: [
          "عمى مضاعف وقت الحادث بالذات",
          "توفير كلفة فقط",
          "رسوم أجمل",
          "لا خطر",
        ],
        optionsEn: [
          "Double blindness exactly during the incident",
          "Only cost saving",
          "Prettier charts",
          "No risk",
        ],
        answer: 0,
        explanationAr: "تكرار واستقلال وفحص خارجي حماية.",
        explanationEn: "Replication, independence, external checks protect.",
      },
      {
        questionAr: "فحص اصطناعي يكشف ما لا يكشفه قياس داخلي؟",
        questionEn: "Synthetic check reveals what internal telemetry may miss?",
        optionsAr: [
          "حرارة معالج فقط",
          "رحلة مستخدم فاشلة من خارج وصمت داخلي",
          "أسماء دوال",
          "كلفة تخزين",
        ],
        optionsEn: [
          "CPU temperature only",
          "Failing user journey from outside and internal silence",
          "Function names",
          "Storage cost",
        ],
        answer: 1,
        explanationAr: "منظور مستخدم خارجي مستقل.",
        explanationEn: "Independent external user viewpoint.",
      },
      {
        questionAr: "رسم لهب عريض مسطح يعني؟",
        questionEn: "Wide flat flame-graph plateau means?",
        optionsAr: [
          "خطأ رسم دائمًا",
          "ذاكرة فارغة",
          "دالة تستهلك زمن معالج كبيرًا هدف تحسين",
          "شبكة سريعة",
        ],
        optionsEn: [
          "Always drawing error",
          "Empty memory",
          "Function consuming large CPU time, optimization target",
          "Fast network",
        ],
        answer: 2,
        explanationAr: "العرض زمن معالج؛ العريض محترق.",
        explanationEn: "Width is CPU time; wide is burning.",
      },
      {
        questionAr: "قراءة سجلات كل العملاء لكل مطور حكمها؟",
        questionEn: "All-customer log read for every developer: verdict?",
        optionsAr: [
          "ضرورة تحقيق دائمة",
          "بلا أثر امتثال",
          "أسرع دائمًا بلا ثمن",
          "مخاطرة خصوصية؛ أقل امتياز وتدقيق وطارئ موثق",
        ],
        optionsEn: [
          "Permanent investigation necessity",
          "No compliance effect",
          "Always faster at no cost",
          "Privacy risk; least privilege, audit, documented break-glass",
        ],
        answer: 3,
        explanationAr: "أمن وسرعة تحقيق بتوازن مكتوب.",
        explanationEn: "Security and investigation speed in written balance.",
      },
    ],
  },
  {
    slug: "observability-capstone-full-system",
    titleAr:
      "مشروع ختامي: منظومة ملاحظة كاملة (Capstone) من قياس خدمة إلى تنبيه SLO وحادث محاكى وسلّم تقييم",
    titleEn:
      "Capstone: A Complete Observability System From Service Instrumentation to SLO Alert, Simulated Incident, and Rubric",
    summaryAr:
      "تجمع كل الكورس في منظومة تعمل: خدمة مقاسة OpenTelemetry، مجمّع، Prometheus وGrafana وAlertmanager، سجلات Loki أو OpenSearch، تتبع Tempo أو Jaeger، SLI/SLO واحتراق، فحص اصطناعي، وحادث محاكى يتشخص بالبيانات ويوثق، بسلّم تقييم 100 نقطة وشهادة إتمام.",
    summaryEn:
      "Join the whole course into a working system: OpenTelemetry-instrumented service, Collector, Prometheus, Grafana, Alertmanager, Loki or OpenSearch logs, Tempo or Jaeger traces, SLI/SLO burn, synthetic check, and a simulated incident diagnosed with data and documented, with a 100-point rubric and completion certificate.",
    duration: "240 دقيقة",
    source: "https://opentelemetry.io/docs/demo/",
    prerequisitesAr: [
      "كل دروس الكورس: ركائز وأدوات وSLO وكلفة وحادث.",
      "Docker Compose أساسي لتشغيل منظومة محلية.",
    ],
    prerequisitesEn: [
      "All course lessons: pillars, tools, SLO, cost, incidents.",
      "Basic Docker Compose to run a local system.",
    ],
    objectivesAr: [
      "بناء منظومة ملاحظة محلية كاملة بCompose وخدمة مقاسة.",
      "إثبات ركائز مترابطة: مقياس ومثال رابط وتتبع وسجل بمعرّف واحد.",
      "تعريف SLI/SLO وتنبيه احتراق ولوحة صحة مستخدم أولًا.",
      "تنفيذ حادث محاكى وتشخيصه بمنهج وتخفيف وتحقق وتوثيق.",
      "تقييم عملك بسلّم 100 نقطة وخطة تحسين مالك وموعد.",
    ],
    objectivesEn: [
      "Build a complete local observability system with Compose and an instrumented service.",
      "Prove correlated pillars: metric, exemplar, trace, log with one ID.",
      "Define SLI/SLO, burn alert, and user-health-first dashboard.",
      "Run a simulated incident, diagnose by method, mitigate, verify, document.",
      "Assess your work with a 100-point rubric and improvement plan with owner/date.",
    ],
    explanationAr: [
      "المشروع منظومة لا لقطات: خدمة متجر صغيرة مقاسة OpenTelemetry تصدر مقاييس وسجلات وتتبعات OTLP لمجمّع يوزع Prometheus وLoki وTempo، Grafana بلوحة صحة وروابط ركائز، Alertmanager بتوجيه خطورة، وفحص اصطناعي رحلة. كل مكوّن بسؤال يجيبه ومالك، وكل إعداد في Git قابل إعادة بناء من الصفر بأمر واحد موثق.",
      "إثبات الترابط قلب التقييم: من قفزة نسبة أخطاء في لوحة إلى مثال رابط لتتبع بطيء إلى سجلات بمعرّف تتبع تشرح سببًا، في أقل من خمس دقائق وبروابط محفوظة. SLI رحلة دفع وSLO وميزانية واحتراق متعدد نوافذ ينبّه محاكاة، وسياسة عينة ذيل واحتفاظ وكلفة مقدرة بأرقام لا انطباعات.",
      "حادث محاكى مخطط: حقن بطء أو خطأ اعتماد، تنبيه يصل، منهج عرض ونطاق ومقارنة وفرضية وتخفيف وتحقق SLI، ومراجعة بلا لوم بدروس مالكين. سلّم 100 نقطة يوزع قياسًا وترابطًا ولوحات وتنبيهات وSLO وكلفة وأمنًا وتوثيقًا؛ نجاح 60% بوابة وحدة و85% وسام إتقان كمعيار المنصة.",
    ],
    explanationEn: [
      "The project is a system, not screenshots: a small store service instrumented with OpenTelemetry emitting metrics, logs, traces via OTLP to a Collector distributing to Prometheus, Loki, Tempo; Grafana with health dashboard and pillar links; Alertmanager with severity routing; synthetic journey check. Every component with a question it answers and an owner, every config in Git rebuildable from zero with one documented command.",
      "Proving correlation is the assessment heart: from an error-ratio spike on the dashboard to an exemplar slow trace to logs by trace ID explaining cause, in under five minutes with saved links. Payment-journey SLI, SLO, budget, and multi-window burn alerting on simulation, plus tail-sampling, retention, and cost policies estimated in numbers, not impressions.",
      "A planned simulated incident: inject dependency slowness or error, alert arrives, method of symptom/scope/comparison/hypothesis/mitigation/SLI verification, blameless review with owned lessons. A 100-point rubric distributes instrumentation, correlation, dashboards, alerts, SLO, cost, security, documentation; 60% is the unit gate and 85% mastery badge per platform standard.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: هيكل منظومة Compose في خدمات",
          en: "Easy example first: Compose system skeleton in services",
        },
        paragraphs: {
          ar: [
            "(1) خدمة متجر مقاسة. (2) مجمّع OTel. (3) Prometheus وGrafana وAlertmanager. (4) Loki وTempo. شغّل وافتح لوحة صحة قبل أي حادث: منظومة حية ببيانات حقيقية من خدمتك لا صور جاهزة.",
            "أمر إعادة بناء واحد موثق في README المشروع شرط قبول.",
          ],
          en: [
            "(1) Instrumented store service. (2) OTel Collector. (3) Prometheus, Grafana, Alertmanager. (4) Loki and Tempo. Run and open the health dashboard before any incident: a live system with real data from your service, not ready-made pictures.",
            "One documented rebuild command in the project README is an acceptance condition.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# هيكل منظومة ملاحظة ختامية بCompose (خدمات أساسية)\nservices:\n  store:\n    build: ./store\n    environment:\n      OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4317\n      OTEL_SERVICE_NAME: checkout\n  otel-collector:\n    image: otel/opentelemetry-collector-contrib:latest\n    volumes: ["./otel-collector.yaml:/etc/otelcol-contrib/config.yaml"]\n  prometheus:\n    image: prom/prometheus:latest\n    volumes: ["./prometheus.yml:/etc/prometheus/prometheus.yml"]\n  grafana:\n    image: grafana/grafana:latest\n    ports: ["3000:3000"]\n  alertmanager:\n    image: prom/alertmanager:latest\n  loki:\n    image: grafana/loki:latest\n  tempo:\n    image: grafana/tempo:latest',
          explanation: {
            ar: "شرح سطرًا سطرًا: خدمة مقاسة تصدر OTLP بمورد اسم خدمة، مجمّع بإعداد Git، Prometheus وGrafana وAlertmanager للقياس والعرض والتنبيه، Loki سجلات وTempo تتبع. إعادة بناء بأمر Compose واحد موثق.",
            en: "Line by line: instrumented service exporting OTLP with service-name resource, Collector with Git config, Prometheus/Grafana/Alertmanager for metrics/display/alerting, Loki logs and Tempo traces. Rebuild with one documented Compose command.",
          },
          expectedOutput:
            "docker compose up -d -> Grafana localhost:3000, health dashboard live",
        },
      },
      {
        title: {
          ar: "سلّم تقييم 100 نقطة",
          en: "100-point assessment rubric",
        },
        paragraphs: {
          ar: [
            "قياس وترابط ركائز 25، لوحات أسئلة وروابط 15، تنبيهات أعراض وتوجيه 15، SLI/SLO واحتراق وسياسة ميزانية 15، سجلات وتتبع بحث وتشخيص حادث 15، كلفة وعينات واحتفاظ وعددية 8، أمن وخصوصية وفحص اصطناعي 7. كل بند بدليل رابط أو أمر أو لقطة استعلام حرفية.",
            "بوابة 60% إتمام و85% إتقان؛ بند بلا دليل صفر مهما حسنت النية.",
          ],
          en: [
            "Instrumentation and pillar correlation 25, question dashboards and links 15, symptom alerts and routing 15, SLI/SLO, burn, budget policy 15, logs/traces search and incident diagnosis 15, cost/sampling/retention/cardinality 8, security/privacy/synthetic 7. Every item with link, command, or literal query evidence.",
            "60% completion gate and 85% mastery; an item without evidence scores zero however good the intention.",
          ],
        },
        table: {
          title: {
            ar: "قرار: بند سلّم ودليله المقبول",
            en: "Decision: rubric item and accepted evidence",
          },
          headers: {
            ar: ["البند", "النقاط", "الدليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "قياس وترابط ركائز",
                "25",
                "مثال رابط لتتبع وسجل بمعرّف واحد",
              ],
              cellsEn: [
                "Instrumentation and correlation",
                "25",
                "Exemplar to trace and log with one ID",
              ],
            },
            {
              cellsAr: [
                "لوحات أسئلة وروابط",
                "15",
                "لوحة صحة أولًا بمتغير وعلامات نشر",
              ],
              cellsEn: [
                "Question dashboards and links",
                "15",
                "Health-first dashboard with variable and deploy annotations",
              ],
            },
            {
              cellsAr: [
                "تنبيهات وSLO واحتراق",
                "30",
                "قواعد وتوجيه ومحاكاة تنبيه واصلة",
              ],
              cellsEn: [
                "Alerts, SLO, burn",
                "30",
                "Rules, routing, arrived simulated alert",
              ],
            },
            {
              cellsAr: [
                "حادث وكلفة وأمن",
                "30",
                "مراجعة موثقة وسياسات بأرقام وفحص اصطناعي",
              ],
              cellsEn: [
                "Incident, cost, security",
                "30",
                "Documented review, numeric policies, synthetic check",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حادث محاكى وتوثيق يثبت المنظومة",
          en: "Simulated incident and documentation proving the system",
        },
        paragraphs: {
          ar: [
            "احقن عطلًا مخططًا بزمن معلوم، وثّق تنبيهًا وعرضًا ونطاقًا وفرضية وتخفيفًا وتحقق SLI ومراجعة بلا لوم. منظومة لم تواجه حادثًا محاكى أمنية؛ حادث موثق بأرقام ومعرّفات برهان عمل.",
            "اختم بخطة تحسين: عمى اكتشفته المحاكاة بمالك وموعد وبند سلّم يرفعه.",
          ],
          en: [
            "Inject a planned fault at a known time; document alert, symptom, scope, hypothesis, mitigation, SLI verification, blameless review. A system never facing a simulated incident is a wish; a documented incident with numbers and IDs is proof of work.",
            "Close with an improvement plan: blindness the simulation revealed, with owner, date, and rubric item it raises.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سلّم تقييم ذاتي بأدلة لا انطباعات\ncat <<'EOF'\ninstrumentation+correlation 25 | dashboards 15 | alerts 15\nslo+burn+policy 15 | incident diagnosis 15 | cost 8 | security 7\ntotal 100 | gate 60 | mastery 85 | evidence link per item\nEOF",
          explanation: {
            ar: "توزيع نقاط صريح وبوابة وإتقان ودليل لكل بند؛ تقييم قابل مراجعة خارجية.",
            en: "Explicit point distribution, gate, mastery, evidence per item; externally reviewable assessment.",
          },
          expectedOutput:
            "total 100 | gate 60 | mastery 85 | evidence link per item",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد بناء منظومتك من الصفر قبل التسليم",
            en: "Tip: rebuild your system from zero before submission",
          },
          body: {
            ar: "منظومة لا تعود بأمر واحد موثق من Git ليست منتجًا بل حالة جهاز؛ اختبار إعادة بناء جزء التقييم.",
            en: "A system not returning with one documented command from Git is not a product but a machine state; rebuild test is part of assessment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطات لوحات بلا منظومة قابلة إعادة بناء",
          en: "Mistake: dashboard screenshots without rebuildable system",
        },
        body: {
          ar: "إعدادات Git وأمر واحد وبيانات خدمة حقيقية شرط قبول لا زخرفة.",
          en: "Git configs, one command, real service data are acceptance conditions, not decoration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ركائز منفصلة بلا ترابط معرّفات",
          en: "Mistake: separate pillars without ID correlation",
        },
        body: {
          ar: "مقياس وتتبع وسجل جزر لا منظومة؛ مثال رابط ومعرّف واحد إثبات قلب المشروع.",
          en: "Metric, trace, log islands are not a system; exemplar and one ID prove the project heart.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لا حادث محاكى ولا تحقق SLI",
          en: "Mistake: no simulated incident or SLI verification",
        },
        body: {
          ar: "منظومة لم تواجه عطلًا أمنية؛ حقن مخطط وتوثيق أرقام برهان.",
          en: "A system never facing failure is a wish; planned injection and numeric documentation are proof.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ المنظومة وأثبت الترابط",
          en: "Exercise: build the system and prove correlation",
        },
        prompt: {
          ar: "ابنِ منظومة الدرس كاملة، ووثق انتقالًا من قفزة مقياس لمثال رابط لتتبع لسجل بمعرّف واحد بروابط وأزمنة.",
          en: "Build the full lesson system and document a jump from metric spike to exemplar to trace to log with one ID, with links and times.",
        },
        requirements: {
          ar: [
            "إعادة بناء بأمر واحد من Git.",
            "انتقال ركائز بأقل من خمس دقائق موثق.",
          ],
          en: [
            "One-command rebuild from Git.",
            "Pillar jump under five minutes documented.",
          ],
        },
        hint: {
          ar: "ابدأ هيكل Compose ثم قياس خدمة ثم ربط لوحات.",
          en: "Start Compose skeleton, then service instrumentation, then dashboard links.",
        },
        solution: {
          language: "bash",
          code: "cat > proof.txt <<'EOF'\nrebuild: docker compose up -d (from git, documented)\nspike: checkout error ratio 6.2% 14:03 dashboard link\nexemplar trace 4bf92f -> Tempo waterfall inventory 3.9s\nlogs trace_id=4bf92f -> db timeout reason; total jump 3 minutes\nEOF\ncat proof.txt",
          explanation: {
            ar: "ترابط موثق بزمن ومعرّف هو قلب تقييم المشروع.",
            en: "Correlation documented by time and ID is the project assessment heart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حادث محاكى ومراجعة وسلّم",
          en: "Exercise: simulated incident, review, and rubric",
        },
        prompt: {
          ar: "احقن عطل اعتماد، وثق تنبيهًا ومنهجًا وتخفيفًا وتحقق SLI ومراجعة بلا لوم، وقيّم بسلّم 100 بدليل لكل بند.",
          en: "Inject a dependency fault; document alert, method, mitigation, SLI verification, blameless review; assess with 100-point rubric and evidence per item.",
        },
        requirements: {
          ar: [
            "خط زمني بأرقام ومعرّفات.",
            "نقاط بدليل لا انطباع وخطة تحسين مالك.",
          ],
          en: [
            "Timeline with numbers and IDs.",
            "Points with evidence, not impression, and owned improvement plan.",
          ],
        },
        hint: {
          ar: "عطل مخطط بزمن معلوم يجعل قياس كشف صادقًا.",
          en: "Planned fault at known time makes detection measurement honest.",
        },
        solution: {
          language: "bash",
          code: "cat > capstone.txt <<'EOF'\ninject 14:00 inventory latency; page 14:03 burn 14.4\nscope new version; exemplar trace; log db timeout; rollback 14:15\nSLI normal 20m verified; review lessons owned with dates\nrubric: 88/100 with evidence links; mastery above 85\nEOF\ncat capstone.txt",
          explanation: {
            ar: "حادث موثق وسلّم بدليل يختم كورسًا بمهارة مثبتة لا شهادة حضور.",
            en: "Documented incident and evidence rubric close the course with proven skill, not attendance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منظومة كاملة قابلة إعادة بناء من Git بأمر واحد.",
      "ترابط ركائز بمثال رابط ومعرّف واحد قلب الإثبات.",
      "SLO واحتراق وتنبيه أعراض ولوحة صحة أولًا.",
      "حادث محاكى موثق بمنهج وتحقق SLI وبلا لوم.",
      "سلّم 100 بدليل وبوابة 60 وإتقان 85.",
    ],
    takeawaysEn: [
      "Complete system rebuildable from Git with one command.",
      "Pillar correlation by exemplar and one ID is the proof heart.",
      "SLO, burn, symptom alerts, health-first dashboard.",
      "Simulated incident documented by method, SLI verification, blamelessly.",
      "100-point rubric with evidence, 60 gate, 85 mastery.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "منظومة كاملة تجمع مهارات الكورس بدليل عمل.",
          en: "Complete system joining course skills with work evidence.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "توزيع نقاط وبنود وأدلة قبول صريحة.",
          en: "Point distribution, items, explicit accepted evidence.",
        },
      },
      {
        term: "حقن عطل (Fault Injection)",
        definition: {
          ar: "إدخال عطل مخطط لاختبار كشف وتشخيص.",
          en: "Introducing a planned fault to test detection and diagnosis.",
        },
      },
      {
        term: "إعادة بناء (Rebuild)",
        definition: {
          ar: "عودة منظومة من Git بأمر موثق واحد.",
          en: "System returning from Git with one documented command.",
        },
      },
      {
        term: "وسام الإتقان (Mastery Badge)",
        definition: {
          ar: "تقدير عند 85% فأعلى بمعيار المنصة.",
          en: "Recognition at 85% or above per platform standard.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('capstone: instrument -> correlate -> SLO alert -> incident -> rubric 100')",
    quiz: [
      {
        questionAr: "قلب إثبات مشروع منظومة ملاحظة؟",
        questionEn: "Heart of proving an observability-system project?",
        optionsAr: [
          "انتقال مقياس لمثال رابط لتتبع لسجل بمعرّف واحد",
          "ألوان لوحات جميلة",
          "عدد أدوات مثبتة",
          "حجم سجلات ضخم",
        ],
        optionsEn: [
          "Metric to exemplar to trace to log with one ID",
          "Pretty dashboard colors",
          "Number of installed tools",
          "Huge log volume",
        ],
        answer: 0,
        explanationAr: "ترابط ركائز هو المنظومة لا جزر أدوات.",
        explanationEn: "Pillar correlation is the system, not tool islands.",
      },
      {
        questionAr: "منظومة لا تعاد من Git بأمر واحد حكمها؟",
        questionEn:
          "System not rebuildable from Git with one command: verdict?",
        optionsAr: [
          "إتقان كامل",
          "حالة جهاز لا منتج قابل تسليم",
          "أمن أعلى",
          "كلفة أقل حتمًا",
        ],
        optionsEn: [
          "Full mastery",
          "Machine state, not a deliverable product",
          "Higher security",
          "Certainly lower cost",
        ],
        answer: 1,
        explanationAr: "إعادة بناء شرط قبول وتشغيل مستدام.",
        explanationEn:
          "Rebuild is an acceptance and sustainable-operations condition.",
      },
      {
        questionAr: "حادث محاكى مخطط يثبت ماذا؟",
        questionEn: "A planned simulated incident proves what?",
        optionsAr: [
          "لا حاجة لتنبيهات",
          "مستخدمون لا يتضررون أبدًا",
          "كشف وتشخيص وتخفيف وتحقق ببيانات فعلية",
          "كلفة صفر",
        ],
        optionsEn: [
          "No need for alerts",
          "Users never harmed",
          "Detection, diagnosis, mitigation, verification with real data",
          "Zero cost",
        ],
        answer: 2,
        explanationAr: "منظومة تواجه عطلًا موثقًا برهان عمل.",
        explanationEn: "A system facing documented failure is proof of work.",
      },
      {
        questionAr: "بوابة إتمام وإتقان بمعيار المنصة؟",
        questionEn: "Completion gate and mastery per platform standard?",
        optionsAr: [
          "10% و20%",
          "100% فقط دائمًا",
          "بلا تقييم",
          "60% إتمام و85% إتقان بسلّم 100 بدليل",
        ],
        optionsEn: [
          "10% and 20%",
          "Always 100% only",
          "No assessment",
          "60% completion and 85% mastery on evidence rubric 100",
        ],
        answer: 3,
        explanationAr: "نقاط بدليل لا انطباع حضور.",
        explanationEn: "Points with evidence, not attendance impression.",
      },
    ],
  },
];
