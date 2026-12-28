import type { CourseLesson } from "@/data/course-types";

export const cicdUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "self-hosted-runners-and-scale",
    titleAr:
      "المشغّلات ذاتية الاستضافة والتوسع (Self-Hosted Runners & Scale): أمان وتكلفة وسرعة بلا مفاجآت",
    titleEn:
      "Self-hosted runners and scale: security, cost, and speed without surprises",
    summaryAr:
      "مشغّلات مستضافة تكفي فرقًا كثيرة، لكن شبكة خاصة أو عتاد خاص أو تكلفة دقائق قد تفرض مشغّلات ذاتية الاستضافة (Self-Hosted Runners). هذا الدرس يقرر متى تستحق، ويبنيها مؤقتة معزولة (Ephemeral) تتوسع تلقائيًا، ويحذر من فخها الأمني الأكبر: شيفرة غير موثوقة على بنية داخلية.",
    summaryEn:
      "Hosted runners suffice for many teams, but a private network, special hardware, or minute costs may demand self-hosted runners. This lesson decides when they are worth it, builds them ephemeral and isolated with autoscaling, and warns of their biggest security trap: untrusted code on internal infrastructure.",
    duration: "50 دقيقة",
    source: "https://docs.github.com/en/actions/hosting-your-own-runners",
    prerequisitesAr: [
      "مشغّل نظيف ووظائف من درس خط الأنابيب ككود.",
      "فكرة شبكة خاصة وعزل أساسية.",
    ],
    prerequisitesEn: [
      "Clean runner and jobs from the pipeline-as-code lesson.",
      "Basic private network and isolation concepts.",
    ],
    objectivesAr: [
      "قرار مستضاف مقابل ذاتي بمعايير شبكة وعتاد وتكلفة وصيانة وأمان.",
      "بناء مشغّلات مؤقتة (Ephemeral) نظيفة لكل وظيفة بلا حالة متبقية.",
      "توسيع تلقائي (Autoscaling) بحسب طابور وظائف وحدود تكلفة.",
      "عزل شيفرة طلبات شوكات غير موثوقة عن بنية داخلية نهائيًا.",
      "قياس زمن انتظار وتشغيل وتكلفة لكل تشغيل وتحسين اختناق حقيقي.",
    ],
    objectivesEn: [
      "Decide hosted versus self-hosted by network, hardware, cost, maintenance, and security criteria.",
      "Build ephemeral runners clean per job with no leftover state.",
      "Autoscale by job queue with cost bounds.",
      "Isolate untrusted fork PR code from internal infrastructure absolutely.",
      "Measure queue time, run time, and cost per run and fix the real bottleneck.",
    ],
    explanationAr: [
      "مشغّل مستضاف (Hosted Runner) آلة نظيفة يديرها المزود تدفع دقائقها ولا تصانها، وهو الافتراضي الصحيح لأغلب الفرق. ذاتي الاستضافة يستحق عند حاجة حقيقية: وصول شبكة خاصة لاختبار أو نشر داخلي، عتاد خاص كـGPU أو معمارية، صور ضخمة وذاكرة محلية تختصر زمنًا، أو حجم دقائق يجعل بنية خاصة أرخص بعد حساب صيانتها وأمانها لا قبلها.",
      "مشغّل ذاتي دائم يعيد استخدام آلة بين وظائف يحمل حالة متبقية: ملفات وذاكرة واعتمادات وظيفة سابقة قد تسمم أو تسرّب لوظيفة تالية. النمط الآمن مؤقت (Ephemeral): مشغّل يسجل لوظيفة واحدة ثم يدمر، ويفضل داخل حاوية أو آلة افتراضية معزولة بصورة معروفة. نظافة المشغّل المستضاف فضيلة يجب إعادة بنائها ذاتيًا لا افتراضها.",
      "فخ أمني حاسم: طلب دمج من شوكة خارجية يشغّل شيفرة غريب على مشغّلك الداخلي بوصول شبكتك الخاصة وربما أسرار بيئة. قواعد صارمة: مشغّلات ذاتية لمستودعات خاصة وفرق موثوقة فقط، لا شيفرة شوكات عليها أبدًا، موافقة يدوية لتشغيلات مساهمين جدد، وعزل شبكي يمنع وصولًا داخليًا غير لازم للمهمة.",
      "توسيع تلقائي (Autoscaling) يراقب طابور وظائف منتظرة وينشئ مشغّلات مؤقتة عند ازدحام ويزيلها عند خفة، بحدود قصوى تكلفة ومهلات انتظار تنبه عند اختناق. قِس زمن طابور منفصلًا عن زمن تشغيل: بطء تغذية راجعة قد يكون انتظار مشغّل لا اختبارات بطيئة، وعلاجه سعة لا تحسين شيفرة.",
    ],
    explanationEn: [
      "A hosted runner is a clean provider-managed machine you pay minutes for and never maintain, the correct default for most teams. Self-hosted earns its place on real need: private-network access for internal testing or deployment, special hardware like GPU or architecture, huge images and local cache saving time, or minute volume making private infrastructure cheaper after counting its maintenance and security, not before.",
      "A permanent self-hosted runner reusing a machine between jobs carries leftover state: files, cache, and credentials from a previous job can poison or leak into the next. The safe pattern is ephemeral: a runner registers for one job then is destroyed, preferably inside an isolated container or VM from a known image. Hosted-runner cleanliness is a virtue to rebuild yourself, not assume.",
      "A decisive security trap: a fork PR runs a stranger's code on your internal runner with private-network access and possibly environment secrets. Strict rules: self-hosted runners for private repositories and trusted teams only, never fork code on them, manual approval for new contributors' runs, and network isolation denying internal access unnecessary for the task.",
      "Autoscaling watches the queued-job backlog, creating ephemeral runners under load and removing them when light, with maximum cost bounds and queue-timeout alerts on bottlenecks. Measure queue time separately from run time: slow feedback may be runner waiting, not slow tests, and its cure is capacity, not code optimization.",
    ],
    sections: [
      {
        title: {
          ar: "قرار ذاتي بمعايير لا بانطباع تكلفة",
          en: "Self-hosted decision by criteria, not cost impression",
        },
        paragraphs: {
          ar: [
            "احسب تكلفة ذاتي كاملة: عتاد أو سحابة، صيانة صور وتحديثات أمان، مراقبة وتوسيع، ووقت مهندس عند عطل مشغّل يعطل فريقًا. قارنها بدقائق مستضافة وزمن تغذية راجعة. فرق صغير بلا حاجة شبكة أو عتاد غالبًا يخسر ذاتيًا ولو بدت الدقيقة أرخص.",
            "حل هجين شائع: CI عام مستضاف، ووظيفة نشر داخلي أو اختبار عتاد خاص ذاتية معزولة ضيقة النطاق. لا تنقل كل شيء ذاتيًا لحاجة وظيفة واحدة.",
          ],
          en: [
            "Count full self-hosted cost: hardware or cloud, image maintenance and security updates, monitoring and scaling, and engineer time when a runner outage blocks a team. Compare against hosted minutes and feedback time. A small team without network or hardware need usually loses self-hosted even if the minute looks cheaper.",
            "A common hybrid: general CI hosted, and an internal-deploy or special-hardware test job self-hosted narrowly scoped. Do not move everything self-hosted for one job's need.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "قرار مشغّل متجرنا:\n- CI عام: مستضاف (نظيف، بلا صيانة)\n- نشر شبكة خاصة: ذاتي مؤقت معزول، مستودع خاص فقط\n- لا شيفرة شوكات على ذاتي أبدًا\nتكلفة ذاتي = بنية + صيانة + أمان + وقت عطل، لا دقيقة فقط",
          explanation: {
            ar: "هجين بحاجة حقيقية ونطاق ضيق لا نقل شامل بانطباع.",
            en: "Hybrid by real need and narrow scope, not wholesale move by impression.",
          },
          expectedOutput: "hosted CI 92% · self-hosted deploy-only 8%",
        },
        table: {
          title: {
            ar: "قرار: مستضاف أم ذاتي أم هجين؟",
            en: "Decision: hosted, self-hosted, or hybrid?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا", "احذر"],
            en: ["Need", "Choice", "Why", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "CI عام فريق صغير",
                "مستضاف",
                "نظيف بلا صيانة وأمان مدروس",
                "تكلفة دقائق تراقب",
              ],
              cellsEn: [
                "General CI, small team",
                "Hosted",
                "Clean, no maintenance, considered security",
                "Watch minute cost",
              ],
            },
            {
              cellsAr: [
                "شبكة خاصة أو عتاد خاص",
                "ذاتي مؤقت معزول",
                "وصول لا يملكه مستضاف",
                "لا شوكات وعزل شبكي",
              ],
              cellsEn: [
                "Private network or special hardware",
                "Ephemeral isolated self-hosted",
                "Access hosted cannot have",
                "No forks, network isolation",
              ],
            },
            {
              cellsAr: [
                "حجم دقائق ضخم ثابت",
                "ذاتي محسوب كاملًا",
                "اقتصاد حجم بعد صيانة وأمان",
                "تكلفة خفية وقت مهندس",
              ],
              cellsEn: [
                "Huge steady minute volume",
                "Fully costed self-hosted",
                "Scale economy after maintenance/security",
                "Hidden engineer-time cost",
              ],
            },
            {
              cellsAr: [
                "حاجة وظيفة واحدة خاصة",
                "هجين ضيق النطاق",
                "لا نقل شامل لحاجة جزئية",
                "وسوم توجيه دقيقة",
              ],
              cellsEn: [
                "One special job need",
                "Narrow hybrid",
                "No wholesale move for partial need",
                "Precise routing labels",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مؤقت معزول يتوسع بحسب طابور",
          en: "Ephemeral isolated, scaling by queue",
        },
        paragraphs: {
          ar: [
            "متحكم توسع يراقب وظائف موسومة بمشغّل ذاتي وينشئ حاوية أو آلة لكل وظيفة بصورة مثبتة، تسجل مؤقتًا وتنفذ وتدمر بلا حالة تالية. حدود قصوى عدد وتكلفة ومهلة طابور تنبه، وصورة مشغّل تحدث مجدولًا كأي تبعية أمنية.",
            "وسوم مشغّل (Labels) توجه وظيفة لعتاد أو شبكة محددة بدقة؛ وسم واسع يرسل نشرًا داخليًا لمشغّل عام أو اختبار عتاد لمشغّل بلا عتاد. صمم وسومًا قليلة واضحة وراجع توجيهها.",
          ],
          en: [
            "A scaling controller watches jobs labeled for self-hosted and creates a container or VM per job from a pinned image, registering ephemerally, executing, and destroying with no next state. Maximum count and cost bounds and queue-timeout alerts, and the runner image updates scheduled like any security dependency.",
            "Runner labels route a job to specific hardware or network precisely; a broad label sends internal deployment to a general runner or a hardware test to a runner without hardware. Design few clear labels and review their routing.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  deploy-internal:\n    # مشغّل ذاتي مؤقت معزول داخل شبكة خاصة، مستودع خاص فقط\n    runs-on: [self-hosted, linux, store-deploy]\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./scripts/deploy-internal.sh "${{ github.sha }}"',
          explanation: {
            ar: "وظيفة داخلية ضيقة على مشغّل مؤقت موسوم بدقة.",
            en: "A narrow internal job on a precisely labeled ephemeral runner.",
          },
          expectedOutput:
            "runner store-deploy-7f3 ephemeral → job ✓ → destroyed",
        },
      },
      {
        title: {
          ar: "قياس طابور وتشغيل وتكلفة",
          en: "Measuring queue, run, and cost",
        },
        paragraphs: {
          ar: [
            "لوحة خط تعرض زمن طابور وسيطًا وذروة، زمن تشغيل بحسب وظيفة، نسبة نجاح، وتكلفة دقائق أو بنية لكل دمج. اختناق يعالج بسببه: طابور طويل سعة أو توازٍ، تشغيل طويل اختبارات أو ذاكرة، فشل متكرر متذبذب أو بوابة ضجيج. بلا قياس منفصل يعالج الفريق العرض الخطأ.",
            "حد تكلفة وتزامن يحمي من حلقة تشغيلات هاربة أو مصفوفة منفجرة تحرق ميزانية ليلة. تنبيه تكلفة شاذ كتنبيه أمني: قد يكون خطأ إعداد أو إساءة استخدام.",
          ],
          en: [
            "A pipeline dashboard shows median and peak queue time, run time by job, success rate, and minute or infrastructure cost per merge. A bottleneck is treated by cause: long queue means capacity or parallelism, long run means tests or cache, repeated failure means flakiness or noisy gates. Without separate measurement the team treats the wrong symptom.",
            "Cost and concurrency bounds protect against runaway run loops or an exploded matrix burning a night's budget. Anomalous-cost alerting is like security alerting: it may be misconfiguration or abuse.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# صحة خط أسبوعية\nqueue p50 38s · p95 4m10s  ← اختناق سعة ذروة\nrun p50 6m20s · success 94% · flaky 0.7%\ncost/merge hosted $0.42 · self-hosted deploy $0.05\nإجراء: +2 مشغّل مؤقت ذروة صباحية بحد تكلفة",
          explanation: {
            ar: "طابور وتشغيل وتكلفة منفصلة توجه إصلاحًا لسبب حقيقي.",
            en: "Separate queue, run, and cost direct fixes to the real cause.",
          },
          expectedOutput: "queue p95 target < 2m after capacity change",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا شيفرة غريب على بنية داخلية",
            en: "Security: no stranger code on internal infrastructure",
          },
          body: {
            ar: "طلب شوكة على مشغّل ذاتي تنفيذ شيفرة غير موثوقة داخل شبكتك. مستودعات خاصة وفرق موثوقة وموافقة مساهمين جدد وعزل شبكي قواعد لا استثناءات مريحة لها.",
            en: "A fork PR on a self-hosted runner executes untrusted code inside your network. Private repositories, trusted teams, new-contributor approval, and network isolation are rules without convenient exceptions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشغّل ذاتي دائم بحالة متراكمة",
          en: "Mistake: permanent self-hosted runner with accumulated state",
        },
        body: {
          ar: "ملفات واعتمادات وظيفة تسمم أو تسرّب لتالية؛ مؤقت يدمر بعد وظيفة واحدة بصورة معروفة.",
          en: "One job's files and credentials poison or leak into the next; ephemeral destroys after one job from a known image.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاتي لتوفير دقائق بلا حساب صيانة",
          en: "Mistake: self-hosted to save minutes without maintenance accounting",
        },
        body: {
          ar: "عتاد وصور وأمان وعطل ووقت مهندس قد يفوق دقائق مستضافة؛ احسب كاملًا وقارن زمن تغذية راجعة.",
          en: "Hardware, images, security, outages, and engineer time may exceed hosted minutes; count fully and compare feedback time.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: شوكات خارجية على مشغّل داخلي",
          en: "Mistake: external forks on an internal runner",
        },
        body: {
          ar: "شيفرة غريب داخل شبكة خاصة وربما أسرار؛ ذاتي لخاص وموثوق فقط وموافقة مساهم جديد وعزل شبكي.",
          en: "Stranger code inside a private network, possibly with secrets; self-hosted for private trusted only, new-contributor approval, network isolation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرر مشغّلات ثلاث فرق",
          en: "Exercise: decide runners for three teams",
        },
        prompt: {
          ar: "قرر وبرر: (١) فريق خمسة تطبيق ويب عام، (٢) خدمة تنشر لشبكة بنك خاصة، (٣) اختبار نموذج GPU ساعتين يوميًا. حدد هجينًا وعزلًا حيث يلزم.",
          en: "Decide and justify: (1) five-person public web app team, (2) a service deploying to a bank's private network, (3) GPU model testing two hours daily. Specify hybrid and isolation where needed.",
        },
        requirements: {
          ar: ["تكلفة كاملة لا دقيقة فقط في القرار.", "لا شوكات على أي ذاتي."],
          en: [
            "Full cost, not minute only, in the decision.",
            "No forks on any self-hosted.",
          ],
        },
        hint: {
          ar: "حاجة شبكة أو عتاد تبرر ذاتيًا ضيقًا؛ غيرها مستضاف افتراضيًا.",
          en: "Network or hardware need justifies narrow self-hosted; otherwise hosted by default.",
        },
        solution: {
          language: "text",
          code: "1) مستضاف كامل: نظيف بلا صيانة لفريق صغير.\n2) هجين: CI مستضاف ونشر ذاتي مؤقت معزول داخل شبكة بنك، خاص وموثوق فقط.\n3) هجين: وظيفة GPU ذاتية مؤقتة موسومة، بقية CI مستضافة.",
          explanation: {
            ar: "ذاتي بحاجة حقيقية ونطاق ضيق لا نقل شامل.",
            en: "Self-hosted by real need and narrow scope, not wholesale move.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص تغذية راجعة بطيئة",
          en: "Exercise: diagnose slow feedback",
        },
        prompt: {
          ar: "زمن من دفع لنتيجة ٣٥ دقيقة: طابور ذروة ٢٠، اختبارات ١٢، بناء ٣. حدد اختناقًا وإصلاحين بقياس قبل/بعد وحد تكلفة.",
          en: "Push-to-result time is 35 minutes: peak queue 20, tests 12, build 3. Identify the bottleneck and two fixes with before/after measurement and a cost bound.",
        },
        requirements: {
          ar: [
            "فصل طابور عن تشغيل في التشخيص.",
            "هدف زمني قابل للقياس بعد الإصلاح.",
          ],
          en: [
            "Separate queue from run in diagnosis.",
            "Measurable time target after the fix.",
          ],
        },
        hint: {
          ar: "أكبر مكوّن زمن هو الاختناق؛ إصلاح الأصغر لا يحرك المجموع كثيرًا.",
          en: "The largest time component is the bottleneck; fixing the smallest barely moves the total.",
        },
        solution: {
          language: "text",
          code: "اختناق: طابور ذروة 20د لا اختبارات.\nإصلاح: توسع مؤقت ذروة بحد عدد/تكلفة + إلغاء تشغيلات متقادمة طلبات دمج.\nهدف: طابور p95 تحت دقيقتين ومجموع تحت 15د، يقاس أسبوعًا قبل/بعد.",
          explanation: {
            ar: "قياس منفصل يوجه سعة لطابور لا تحسين شيفرة لاختبار سليم.",
            en: "Separate measurement directs capacity to the queue, not code optimization to healthy tests.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستضاف افتراضي صحيح؛ ذاتي لحاجة شبكة أو عتاد أو حجم محسوب كاملًا.",
      "مؤقت معزول يدمر بعد وظيفة واحدة بلا حالة متبقية.",
      "لا شيفرة شوكات على بنية داخلية أبدًا؛ خاص وموثوق وعزل شبكي.",
      "توسيع بحسب طابور بحدود تكلفة ومهلات تنبيه اختناق.",
      "طابور وتشغيل وتكلفة تقاس منفصلة ليعالج سبب حقيقي.",
    ],
    takeawaysEn: [
      "Hosted is the correct default; self-hosted for network, hardware, or fully costed volume.",
      "Ephemeral isolated destroys after one job with no leftover state.",
      "Never fork code on internal infrastructure; private, trusted, network-isolated.",
      "Scale by queue with cost bounds and bottleneck alert timeouts.",
      "Queue, run, and cost measured separately so the real cause is treated.",
    ],
    glossary: [
      {
        term: "Self-hosted runner",
        definition: {
          ar: "مشغّل ذاتي: آلة فريق تنفذ وظائف خط داخل بنيته.",
          en: "Team machine executing pipeline jobs inside its infrastructure.",
        },
      },
      {
        term: "Ephemeral runner",
        definition: {
          ar: "مشغّل مؤقت: يسجل لوظيفة واحدة ثم يدمر بلا حالة.",
          en: "Registers for one job then destroys with no state.",
        },
      },
      {
        term: "Autoscaling",
        definition: {
          ar: "توسيع تلقائي: إنشاء مشغّلات بحسب طابور وإزالتها عند خفة.",
          en: "Creating runners by queue and removing them when light.",
        },
      },
      {
        term: "Queue time",
        definition: {
          ar: "زمن طابور: انتظار وظيفة مشغّلًا قبل بدء تنفيذها.",
          en: "A job waiting for a runner before execution starts.",
        },
      },
      {
        term: "Runner label",
        definition: {
          ar: "وسم مشغّل: توجيه وظيفة لعتاد أو شبكة محددة.",
          en: "Routing a job to specific hardware or network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Self-hosted runners (summary)\n# hosted default · self-hosted only for network/hardware/scale\n# ephemeral isolated per job · NEVER fork code internally\n# autoscale by queue with cost bounds · measure queue vs run",
    quiz: [
      {
        questionAr: "طلب شوكة خارجية على مشغّل ذاتي داخلي. الحكم؟",
        questionEn:
          "An external fork PR on an internal self-hosted runner. Verdict?",
        optionsAr: [
          "آمن إن نجحت الاختبارات",
          "ممنوع: شيفرة غريب داخل شبكة خاصة وربما أسرار",
          "آمن بوسم مشغّل واضح",
          "مطلوب لمساهمات مفتوحة",
        ],
        optionsEn: [
          "Safe if tests pass",
          "Forbidden: stranger code inside a private network, possibly with secrets",
          "Safe with a clear runner label",
          "Required for open contributions",
        ],
        answer: 1,
        explanationAr:
          "ذاتي لخاص وموثوق فقط؛ شيفرة غير موثوقة على بنية داخلية فخ أمني حاسم.",
        explanationEn:
          "Self-hosted for private trusted only; untrusted code on internal infrastructure is a decisive security trap.",
      },
      {
        questionAr: "لماذا مشغّل مؤقت يدمر بعد وظيفة واحدة؟",
        questionEn: "Why does an ephemeral runner destroy after one job?",
        optionsAr: [
          "لتوفير أسماء آلات",
          "تسريع شبكة",
          "منع حالة واعتمادات وظيفة من تسميم أو تسريب لتالية",
          "إلغاء ذاكرة مؤقتة",
        ],
        optionsEn: [
          "To save machine names",
          "Network speed",
          "Prevent one job's state and credentials poisoning or leaking into the next",
          "Eliminate caching",
        ],
        answer: 2,
        explanationAr:
          "نظافة مشغّل لكل وظيفة فضيلة أمان وحتمية يجب إعادة بنائها ذاتيًا.",
        explanationEn:
          "Per-job runner cleanliness is a security and determinism virtue to rebuild yourself.",
      },
      {
        questionAr: "تغذية راجعة ٣٥ دقيقة طابورها ٢٠. الإصلاح الأول؟",
        questionEn: "Feedback is 35 minutes with a 20-minute queue. First fix?",
        optionsAr: [
          "تحسين اختبارات ١٢ دقيقة أولًا",
          "حذف بوابات جودة",
          "مشغّل دائم واحد أكبر",
          "سعة وتوسع ذروة وإلغاء متقادم؛ اختناق طابور لا تشغيل",
        ],
        optionsEn: [
          "Optimize the 12-minute tests first",
          "Delete quality gates",
          "One bigger permanent runner",
          "Peak capacity/scaling and stale cancellation; bottleneck is queue, not run",
        ],
        answer: 3,
        explanationAr:
          "أكبر مكوّن زمن اختناق؛ قياس طابور منفصل يوجه علاج سعة لا شيفرة.",
        explanationEn:
          "The largest time component is the bottleneck; separate queue measurement directs capacity treatment, not code.",
      },
      {
        questionAr: "ذاتي أرخص دقيقة من مستضاف. قرار كافٍ؟",
        questionEn:
          "Self-hosted is cheaper per minute than hosted. Sufficient decision?",
        optionsAr: [
          "لا؛ احسب بنية وصيانة صور وأمان وعطل ووقت مهندس وزمن تغذية",
          "نعم؛ الدقيقة هي التكلفة",
          "نعم لفريق صغير دائمًا",
          "لا حاجة لحساب إن كان العتاد موجودًا",
        ],
        optionsEn: [
          "No; count infrastructure, image maintenance, security, outages, engineer time, and feedback time",
          "Yes; the minute is the cost",
          "Yes always for a small team",
          "No counting needed if hardware exists",
        ],
        answer: 0,
        explanationAr:
          "تكلفة ذاتي الكاملة خفية غالبًا؛ قرار بمعايير شاملة لا سعر دقيقة.",
        explanationEn:
          "Full self-hosted cost is often hidden; decide by comprehensive criteria, not minute price.",
      },
    ],
  },
  {
    slug: "pipeline-troubleshooting-optimization",
    titleAr:
      "تشخيص خط الأنابيب وتحسينه (Pipeline Troubleshooting & Optimization): فشل وسرعة ومقاييس DORA عملية",
    titleEn:
      "Pipeline troubleshooting and optimization: failure, speed, and practical DORA metrics",
    summaryAr:
      "خط أنابيب بطيء أو متذبذب أو غامض الفشل يقتل عادة التسليم التي بناها. هذا الدرس منهج تشخيص منظم: تصنيف فشل، قراءة سجلّات، إعادة إنتاج محلية، قياس زمن مراحل، وتحسين بأكبر اختناق أولًا، وربط كل ذلك بمقاييس DORA تتحسن فعلًا لا لوحة زينة.",
    summaryEn:
      "A slow, flaky, or opaquely failing pipeline kills the delivery habit it built. This lesson is a systematic diagnosis method: failure classification, log reading, local reproduction, stage-time measurement, and improvement by biggest bottleneck first, tying it all to DORA metrics that actually improve, not a decorative dashboard.",
    duration: "55 دقيقة",
    source: "https://dora.dev/research/",
    prerequisitesAr: [
      "خط كامل ببوابات واختبارات ونشر من دروس الكورس.",
      "مقاييس DORA من الدرس الأول.",
    ],
    prerequisitesEn: [
      "A complete pipeline with gates, tests, and deployment from course lessons.",
      "DORA metrics from the first lesson.",
    ],
    objectivesAr: [
      "تصنيف فشل خط: شيفرة وبيئة وبنية ومتذبذب وصلاحية بسرعة.",
      "إعادة إنتاج فشل CI محليًا أو بتشغيل معزول بأدلة لا تخمين.",
      "قياس زمن مراحل وطابور وتكلفة وتحديد أكبر اختناق.",
      "تحسين سرعة بتوازٍ وذاكرة وتقسيم ومتأثر بلا إضعاف بوابات.",
      "تتبع DORA واتخاذ قرار تحسين ربعي ببيانات خط فريقك.",
    ],
    objectivesEn: [
      "Classify pipeline failure: code, environment, infrastructure, flaky, permission—fast.",
      "Reproduce a CI failure locally or in an isolated run with evidence, not guessing.",
      "Measure stage time, queue, and cost and identify the biggest bottleneck.",
      "Improve speed with parallelism, cache, sharding, and affected runs without weakening gates.",
      "Track DORA and make a quarterly improvement decision from your team's pipeline data.",
    ],
    explanationAr: [
      "تشخيص منظم يبدأ بتصنيف: فشل شيفرة حقيقي صيدته بوابة (نجاح نظام)، فشل بيئة كإصدار أداة أو متغير مفقود، فشل بنية كشبكة أو سجل أو مشغّل، متذبذب بنتيجة مختلفة على نفس التزام، أو صلاحية كسر منتهٍ أو دور ضيق. كل صنف علاج ومالك مختلف؛ إعادة تشغيل عمياء تخلطها كلها وتدفن إشارة.",
      "قراءة سجلّات بمهارة: أول خطأ حقيقي لا آخر ضجيج متسلسل، خطوة فاشلة ومدخلاتها وإصدارات أدواتها، فرق بين تشغيل ناجح وفاشل على التزامين، وآثار تقارير مرفوعة. إعادة إنتاج محلية بأمر CI نفسه وبيئة معلنة أو حاوية مشغّل مشابهة؛ «يعمل عندي» بلا مطابقة بيئة ليست دليلًا.",
      "تحسين سرعة بقياس مراحل: زمن طابور وكل وظيفة وخطوة، أبطأ اختبارات، إصابات ذاكرة، وتكلفة. أكبر اختناق أولًا: توازي مستقل، تقسيم اختبارات، ذاكرة تبعيات وطبقات، متأثر فقط، إلغاء متقادم، وصور أصغر. لا تحسين يضعف بوابة صامتًا: حذف اختبار بطيء حاسم أو تخطي مسح أمان سرعة مقترضة من خطر مستقبلي.",
      "DORA عملية لفريقك: تكرار نشر وزمن توصيل ومعدل فشل تغيير وزمن استعادة تقاس من بيانات خط ونشر حقيقية لا استبيان انطباع. راجع ربعيًا باتجاه لا رقم مطلق: أين أكبر خسارة زمن أو خطر؟ اختر تحسينًا واحدًا مؤثرًا — متذبذب يخفض، طابور يقلص، كناري يعمم — وقِس أثره. لوحة بلا قرار تحسين زينة إدارية.",
    ],
    explanationEn: [
      "Systematic diagnosis starts with classification: real code failure caught by a gate (system success), environment failure like tool version or missing variable, infrastructure failure like network, registry, or runner, flaky with different results on the same commit, or permission like an expired secret or narrow role. Each class has a different cure and owner; blind rerunning mixes them all and buries signal.",
      "Skilled log reading: the first real error, not the last cascading noise; the failing step with its inputs and tool versions; the diff between passing and failing runs on two commits; and uploaded report artifacts. Local reproduction with the same CI command and declared environment or a similar runner container; 'works on my machine' without environment matching is not evidence.",
      "Speed improvement by stage measurement: queue time and every job and step, slowest tests, cache hits, and cost. Biggest bottleneck first: independent parallelism, test sharding, dependency and layer cache, affected-only, stale cancellation, smaller images. No optimization silently weakens a gate: deleting a slow decisive test or skipping security scanning is speed borrowed from future risk.",
      "Practical DORA for your team: deployment frequency, lead time, change failure rate, and restore time measured from real pipeline and deployment data, not impression surveys. Review quarterly by trend, not absolute number: where is the biggest time loss or risk? Choose one impactful improvement—reduce flakiness, shrink queue, generalize canary—and measure its effect. A dashboard without an improvement decision is management decoration.",
    ],
    sections: [
      {
        title: {
          ar: "منهج تشخيص فشل في عشر دقائق",
          en: "A ten-minute failure diagnosis method",
        },
        paragraphs: {
          ar: [
            "خطوات ثابتة: ما أول خطأ حقيقي؟ هل تغيرت شيفرة أم بيئة أم بنية بين آخر نجاح؟ هل نفس الالتزام يعيد النتيجة؟ هل الفشل في خطوة واحدة أم متسلسل؟ ما مالك الصنف؟ إجابات موثقة في تذكرة أو تعليق طلب تمنع إعادة تشخيص نفس الفشل كل مرة.",
            "إعادة تشغيل واحدة مقصودة أداة تشخيص لتمييز متذبذب من حتمي، لا علاجًا. سجل نتيجتها؛ نجاح بعد فشل على نفس التزام تعريف تذبذب يفتح تذكرة حجر لا احتفال خضرة.",
          ],
          en: [
            "Fixed steps: what is the first real error? Did code, environment, or infrastructure change since last success? Does the same commit reproduce the result? Is failure in one step or cascading? Who owns the class? Documented answers in a ticket or PR comment prevent rediagnosing the same failure every time.",
            "One deliberate rerun is a diagnostic tool distinguishing flaky from deterministic, not a cure. Record its result; success after failure on the same commit defines flakiness and opens a quarantine ticket, not a green celebration.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مقارنة تشغيل ناجح وفاشل وتصنيف أول خطأ\ngh run view <failed-run-id> --log-failed | head -100\ngh run list --workflow CI --limit 10\n# نفس الالتزام بنتيجتين = متذبذب → تذكرة حجر بمالك ومهلة",
          explanation: {
            ar: "أول خطأ حقيقي ومقارنة تشغيلات تصنف قبل أي إعادة تشغيل.",
            en: "First real error and run comparison classify before any rerun.",
          },
          expectedOutput:
            "class: environment — node 20 vs pinned 22 in one job",
        },
        table: {
          title: {
            ar: "قرار: صنّف الفشل وعالج صنفه",
            en: "Decision: classify failure and treat its class",
          },
          headers: {
            ar: ["الصنف", "علامته", "العلاج", "المالك"],
            en: ["Class", "Sign", "Cure", "Owner"],
          },
          rows: [
            {
              cellsAr: [
                "شيفرة حقيقية",
                "بوابة صادت كسر تغيير",
                "إصلاح شيفرة واختبار يمنع عودة",
                "صاحب التغيير",
              ],
              cellsEn: [
                "Real code",
                "Gate caught a change break",
                "Fix code plus a test preventing return",
                "Change author",
              ],
            },
            {
              cellsAr: [
                "بيئة",
                "إصدار أداة أو متغير يختلف",
                "تثبيت وإعلان بيئة ومطابقة محلية",
                "مالك خط أنابيب",
              ],
              cellsEn: [
                "Environment",
                "Tool version or variable differs",
                "Pin and declare environment, match locally",
                "Pipeline owner",
              ],
            },
            {
              cellsAr: [
                "بنية",
                "شبكة أو سجل أو مشغّل عابر",
                "إعادة مجدولة وتنبيه مزود وسعة",
                "منصة/مناوب",
              ],
              cellsEn: [
                "Infrastructure",
                "Transient network, registry, runner",
                "Scheduled retry, provider alert, capacity",
                "Platform/on-call",
              ],
            },
            {
              cellsAr: [
                "متذبذب",
                "نفس التزام بنتيجتين",
                "حجر ومالك ومهلة وإصلاح جذر",
                "مالك اختبار",
              ],
              cellsEn: [
                "Flaky",
                "Same commit, two results",
                "Quarantine, owner, deadline, root fix",
                "Test owner",
              ],
            },
            {
              cellsAr: [
                "صلاحية",
                "سر منتهٍ أو دور ضيق",
                "تدوير أو توسيع أقل امتياز مقصود",
                "مالك أمان/بيئة",
              ],
              cellsEn: [
                "Permission",
                "Expired secret or narrow role",
                "Rotation or deliberate least-privilege widening",
                "Security/environment owner",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خريطة زمن مراحل وأكبر اختناق",
          en: "Stage-time map and biggest bottleneck",
        },
        paragraphs: {
          ar: [
            "ارسم زمن خط من دفع لنتيجة: طابور، فحص، اختبار، بناء صورة، مسح، نشر، تحقق، مع توازٍ فعلي لا مجموع وظائف. اختناق مسار حرج وحده يحدد زمن تغذية؛ تسريع وظيفة متوازية قصيرة لا يحرك نتيجة. هدف عملي تغذية طلب دمج تحت عشر دقائق ونشر إنتاج متوقع الزمن.",
            "ذاكرة إصابتها منخفضة أو مفتاحها يتغير دائمًا تكلفة بلا مكسب؛ قِس إصابة ووفّر زمنًا فعليًا أو أصلح مفتاحًا أو احذف ذاكرة. كل تحسين يقاس قبل/بعد وإلا فهو تغيير مزاجي.",
          ],
          en: [
            "Map pipeline time from push to result: queue, check, test, image build, scan, deploy, verify, with actual parallelism not job sum. Only the critical-path bottleneck determines feedback time; speeding a short parallel job does not move the result. A practical target is PR feedback under ten minutes and predictable production deployment time.",
            "Cache with low hit rate or an always-changing key is cost without gain; measure hits and actual time saved, fix the key, or delete the cache. Every optimization is measured before/after or it is a mood change.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "مسار حرج طلب دمج: طابور 1د + فحص/اختبار متوازٍ 6د + بناء 3د = 10د\nأبطأ اختبارات: 10 اختبارات = 55% زمن مجموعة\nذاكرة تبعيات: إصابة 92% توفر 60ث · ذاكرة طبقات: إصابة 40% تحتاج إصلاح ترتيب نسخ\nإجراء: تقسيم اختبارات x3 + إصلاح ذاكرة طبقات → هدف 6د",
          explanation: {
            ar: "مسار حرج وأبطأ عناصر وإصابة ذاكرة توجه تحسينًا مقاسًا.",
            en: "Critical path, slowest items, and cache hits direct measured optimization.",
          },
          expectedOutput: "PR feedback p50 10m → target 6m",
        },
      },
      {
        title: {
          ar: "DORA ربعية بقرار تحسين واحد",
          en: "Quarterly DORA with one improvement decision",
        },
        paragraphs: {
          ar: [
            "اجمع ربعًا: نشر كم مرة، زمن التزام لإنتاج وسيطًا، نسبة نشر سبب حادثًا أو تراجعًا، وزمن استعادة حوادث. قارن باتجاه فريقك السابق وسياق تغييراته لا بجدول نخبة عالمي وحده. اختر قيدًا واحدًا — أبطأ مرحلة أو أعلى فشل — وخطة مالك وقياس أثر بعد ربع.",
            "مقاييس تلاعب بها إن صارت هدفًا فرديًا: نشر تافه متكرر يرفع تكرارًا بلا قيمة. قِس منظومة فريق لتحسين نظام، لا أفرادًا لمحاسبة تشوه سلوكًا.",
          ],
          en: [
            "Gather a quarter: how many deployments, median commit-to-production lead time, percentage of deployments causing incident or rollback, and incident restore time. Compare against your team's previous trend and change context, not a global elite table alone. Choose one constraint—slowest stage or highest failure—with an owner plan and effect measurement next quarter.",
            "Metrics get gamed if they become individual targets: trivial repeated deployments raise frequency without value. Measure the team system to improve the system, not individuals for accountability that distorts behavior.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "DORA ربعي متجرنا: نشر 3.2/يوم · زمن توصيل وسيط 4.5 ساعة\nفشل تغيير 9% · استعادة وسيط 38 دقيقة\nقيد الربع: متذبذب 2.1% يهدر إعادة تشغيل وثقة\nقرار: حجر وإصلاح أعلى 5 متذبذبة، هدف تحت 1% وقياس أثر",
          explanation: {
            ar: "اتجاه فريق وقيد واحد وقرار مالك وقياس أثر ربعي.",
            en: "Team trend, one constraint, owner decision, quarterly effect measurement.",
          },
          expectedOutput: "next quarter: flaky 2.1% → <1% target",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فشل بوابة صائب نجاح نظام",
            en: "Tip: a correct gate failure is system success",
          },
          body: {
            ar: "حين تصيد بوابة كسرًا قبل إنتاج فقد عمل النظام كما صمم؛ احتفل بالصيد واصلح الشيفرة، ولا تعامل كل أحمر كعطل خط يجب تجاوزه.",
            en: "When a gate catches a break before production the system worked as designed; celebrate the catch and fix the code, and never treat every red as a pipeline fault to bypass.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تشغيل عمياء حتى خضرة",
          en: "Mistake: blind rerunning until green",
        },
        body: {
          ar: "تخلط أصناف فشل وتدفن متذبذبًا وكسرًا حقيقيًا؛ صنّف أول خطأ وأعد مرة مقصودة للتشخيص فقط.",
          en: "It mixes failure classes and buries flakiness and real breakage; classify the first error and rerun once deliberately for diagnosis only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسريع بإضعاف بوابات صامتًا",
          en: "Mistake: speeding up by silently weakening gates",
        },
        body: {
          ar: "حذف اختبار حاسم أو مسح أمان سرعة مقترضة من خطر؛ سرّع بتوازٍ وذاكرة ومتأثر وتقسيم مقاس.",
          en: "Deleting a decisive test or security scan is speed borrowed from risk; speed with measured parallelism, cache, affected runs, and sharding.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سجلّات تشخيص مكشوفة بأسرار",
          en: "Mistake: diagnostic logs exposed with secrets",
        },
        body: {
          ar: "رفع سجلّات كاملة أثرًا قد يحمل رموزًا وبيانات؛ تنقيح واحتفاظ محدود وصلاحية قراءة ضيقة للتشخيص.",
          en: "Uploading full logs as artifacts may carry tokens and data; redaction, limited retention, and narrow read permission for diagnosis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف ثلاثة فشلات",
          en: "Exercise: classify three failures",
        },
        prompt: {
          ar: "صنّف وعالج: (١) اختبار خصم فشل بعد تغيير حساب، (٢) نفس التزام نجح عند إعادة، (٣) دفع صورة رفض لانتهاء رمز سجل. حدد مالك كلٍّ وخطوة تالية.",
          en: "Classify and treat: (1) discount test failed after calculation change, (2) same commit passed on rerun, (3) image push rejected for expired registry token. Name each owner and next step.",
        },
        requirements: {
          ar: [
            "تمييز نجاح بوابة من عطل نظام.",
            "متذبذب بحجر ومهلة لا احتفال خضرة.",
          ],
          en: [
            "Distinguish gate success from system fault.",
            "Flaky with quarantine and deadline, not green celebration.",
          ],
        },
        hint: {
          ar: "أول خطأ وعلاقته بتغيير أخير يصنفان أغلب الفشل.",
          en: "First error and its relation to the latest change classify most failures.",
        },
        solution: {
          language: "text",
          code: "1) شيفرة حقيقية: صاحب تغيير يصلح ويضيف اختبار حدود.\n2) متذبذب: حجر ومالك ومهلة وإصلاح جذر انتظار/حالة.\n3) صلاحية: تدوير رمز أو هوية OIDC وفحص انتهاء مجدول، مالك بيئة.",
          explanation: {
            ar: "كل صنف علاج ومالك مختلف؛ إعادة عمياء تخفيها كلها.",
            en: "Each class has a different cure and owner; blind rerunning hides them all.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تسريع مقاسة",
          en: "Exercise: a measured speed-up plan",
        },
        prompt: {
          ar: "خط طلب دمج ٢٤ دقيقة: طابور ٦، اختبارات متصفح ١٤ متسلسلة، بناء صورة ٤ بلا ذاكرة طبقات. ضع خطة بثلاثة تحسينات وهدف وقياس قبل/بعد بلا إضعاف بوابة.",
          en: "A PR pipeline takes 24 minutes: queue 6, sequential browser tests 14, image build 4 without layer cache. Plan three optimizations with target and before/after measurement without weakening a gate.",
        },
        requirements: {
          ar: [
            "أكبر اختناق أولًا بمسار حرج.",
            "هدف زمني وقياس إصابة ذاكرة وتكلفة توازٍ.",
          ],
          en: [
            "Biggest bottleneck first by critical path.",
            "Time target and cache-hit and parallelism-cost measurement.",
          ],
        },
        hint: {
          ar: "تقسيم متصفح وذاكرة طبقات وسعة طابور تعالج مكونات الزمن الثلاثة.",
          en: "Browser sharding, layer cache, and queue capacity treat all three time components.",
        },
        solution: {
          language: "text",
          code: "1) تقسيم متصفح x4 متوازنة زمنيًا: 14→4د تقريبًا.\n2) ترتيب نسخ وذاكرة طبقات بعيدة: بناء 4→1.5د، قياس إصابة.\n3) إلغاء متقادم وسعة ذروة: طابور 6→1د بحد تكلفة.\nهدف p50 تحت 8د، قياس أسبوع قبل/بعد وبوابات كما هي.",
          explanation: {
            ar: "تحسينات لمسار حرج مقاسة الأثر والتكلفة بلا حذف بوابة.",
            en: "Critical-path optimizations with measured effect and cost, no gate deleted.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف فشلًا قبل علاجه: شيفرة وبيئة وبنية ومتذبذب وصلاحية.",
      "أول خطأ حقيقي ومقارنة تشغيلات وإعادة إنتاج ببيئة مطابقة.",
      "أكبر اختناق مسار حرج أولًا بقياس طابور ومراحل وذاكرة.",
      "سرعة بتوازٍ وتقسيم ومتأثر وذاكرة، لا بإضعاف بوابات.",
      "DORA اتجاه فريق وقيد واحد وقرار تحسين يقاس أثره.",
    ],
    takeawaysEn: [
      "Classify failure before treating: code, environment, infrastructure, flaky, permission.",
      "First real error, run comparison, and reproduction in a matched environment.",
      "Biggest critical-path bottleneck first, measuring queue, stages, and cache.",
      "Speed by parallelism, sharding, affected runs, and cache—not weakened gates.",
      "DORA as team trend, one constraint, and an improvement decision with measured effect.",
    ],
    glossary: [
      {
        term: "Failure classification",
        definition: {
          ar: "تصنيف فشل: شيفرة أو بيئة أو بنية أو متذبذب أو صلاحية.",
          en: "Code, environment, infrastructure, flaky, or permission.",
        },
      },
      {
        term: "Critical path",
        definition: {
          ar: "مسار حرج: سلسلة أطول تحدد زمن نتيجة خط كله.",
          en: "Longest chain determining whole pipeline result time.",
        },
      },
      {
        term: "DORA metrics",
        definition: {
          ar: "مقاييس DORA: تكرار نشر وزمن توصيل وفشل تغيير واستعادة.",
          en: "Deployment frequency, lead time, change failure, restore time.",
        },
      },
      {
        term: "Cache hit rate",
        definition: {
          ar: "نسبة إصابة ذاكرة: مرات استرجاع ناجح يوفر زمنًا فعليًا.",
          en: "How often restore succeeds saving actual time.",
        },
      },
      {
        term: "Constraint",
        definition: {
          ar: "قيد: اختناق واحد يحد أداء منظومة التسليم كلها.",
          en: "One bottleneck limiting the whole delivery system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Pipeline troubleshooting (summary)\n# classify first: code/env/infra/flaky/permission\n# first real error + run diff + matched-env reproduction\n# measure queue/stages/cache · biggest bottleneck first\n# DORA trend → one constraint → measured improvement",
    quiz: [
      {
        questionAr: "نفس التزام فشل ثم نجح عند إعادة تشغيل. التصنيف والإجراء؟",
        questionEn:
          "Same commit failed then passed on rerun. Classification and action?",
        optionsAr: [
          "نجاح؛ ادمج فورًا بلا تذكرة",
          "بنية دائمًا؛ تجاهل",
          "متذبذب؛ حجر بمالك ومهلة وإصلاح جذر",
          "شيفرة سليمة قطعًا",
        ],
        optionsEn: [
          "Success; merge immediately without a ticket",
          "Always infrastructure; ignore",
          "Flaky; quarantine with owner, deadline, root fix",
          "Code is certainly sound",
        ],
        answer: 2,
        explanationAr:
          "نتيجتان على نفس التزام تعريف تذبذب يقتل ثقة بوابة إن دفن بإعادة.",
        explanationEn:
          "Two results on the same commit define flakiness that kills gate trust if buried by rerunning.",
      },
      {
        questionAr: "أين يبدأ تحسين سرعة خط ٢٤ دقيقة؟",
        questionEn: "Where does speeding a 24-minute pipeline start?",
        optionsAr: [
          "حذف أبطأ اختبار",
          "شراء مشغّلات أكبر فورًا",
          "إطفاء مسح أمان",
          "قياس طابور ومراحل ومسار حرج وتحديد أكبر اختناق",
        ],
        optionsEn: [
          "Deleting the slowest test",
          "Buying bigger runners immediately",
          "Disabling security scanning",
          "Measuring queue, stages, and critical path to find the biggest bottleneck",
        ],
        answer: 3,
        explanationAr:
          "قياس منفصل يوجه علاجًا لسبب حقيقي بلا إضعاف بوابة صامتًا.",
        explanationEn:
          "Separate measurement directs treatment to the real cause without silently weakening a gate.",
      },
      {
        questionAr: "بوابة صادت كسر خصم قبل إنتاج فاحمر الخط. الحكم؟",
        questionEn:
          "A gate caught a discount break before production and the pipeline went red. Verdict?",
        optionsAr: [
          "نجاح نظام؛ إصلاح شيفرة واختبار يمنع عودة",
          "عطل خط يجب تجاوزه",
          "سبب لحذف البوابة",
          "متذبذب حتمًا",
        ],
        optionsEn: [
          "System success; fix code with a test preventing return",
          "Pipeline fault to bypass",
          "Reason to delete the gate",
          "Certainly flaky",
        ],
        answer: 0,
        explanationAr:
          "أحمر صائب قبل إنتاج أرخص بكثير من كسر عند مستخدم؛ البوابة عملت.",
        explanationEn:
          "A correct red before production is far cheaper than breakage at users; the gate worked.",
      },
      {
        questionAr: "لوحة DORA جميلة بلا قرار تحسين ربعي. قيمتها؟",
        questionEn:
          "A beautiful DORA dashboard with no quarterly improvement decision. Its value?",
        optionsAr: [
          "تحسين تلقائي بالعرض",
          "زينة إدارية؛ قيمة مقاييس في قيد واحد يعالج ويقاس أثره",
          "شهادة نخبة فريق",
          "بديل عن بوابات",
        ],
        optionsEn: [
          "Automatic improvement by display",
          "Management decoration; metrics value is one constraint treated with measured effect",
          "Team elite certification",
          "A substitute for gates",
        ],
        answer: 1,
        explanationAr:
          "مقاييس بلا قرار لا تحسن نظامًا؛ اتجاه وقيد ومالك وقياس أثر هي الحلقة.",
        explanationEn:
          "Metrics without a decision improve no system; trend, constraint, owner, and effect measurement are the loop.",
      },
    ],
  },
  {
    slug: "capstone-production-pipeline",
    titleAr:
      "المشروع الختامي (Capstone): خط إنتاج كامل لمتجر من طلب دمج إلى نشر مراقب قابل للتراجع",
    titleEn:
      "Capstone: a complete production pipeline for a store, from pull request to monitored reversible deployment",
    summaryAr:
      "تتويج الكورس: تبني خط إنتاج كاملًا لتطبيق متجر حقيقي أو مشروعك، من جذع محمي وبوابات جودة واختبارات هرمية إلى صورة موقعة وSBOM ونشر كناري مراقب وتراجع مجرّب، وتوثقه بمعمارية وقرارات وتشغيل، ويقيّم بروبرك ١٠٠ نقطة وشهادة إتمام.",
    summaryEn:
      "Course culmination: build a complete production pipeline for a real store app or your own project, from protected trunk, quality gates, and pyramid tests to a signed image with SBOM, monitored canary deployment, and rehearsed rollback, documented with architecture, decisions, and operations, assessed by a 100-point rubric and completion certificate.",
    duration: "90 دقيقة",
    source: "https://dora.dev/research/",
    prerequisitesAr: [
      "كل دروس الكورس: جذع وبوابات وأثر وبيئات ونشر ومراقبة وأمان سلسلة.",
      "مشروع ويب أو خدمة قابلة للنشر تملكها أو متجر الكورس.",
    ],
    prerequisitesEn: [
      "All course lessons: trunk, gates, artifact, environments, deployment, observability, supply chain.",
      "A deployable web project or service you own, or the course store.",
    ],
    objectivesAr: [
      "بناء خط كامل من طلب دمج لبوابات وأثر موقّع ونشر مراقب.",
      "إثبات تراجع مجرّب وترحيل بيانات متوافق بلا توقف.",
      "توثيق معمارية خط وقرارات وكلاء تشغيل (Runbook) حادث ونشر.",
      "قياس DORA خطّك وخطة تحسين قيد واحد ببيانات حقيقية.",
      "تقديم مشروع بمعرض أعمال يشرح خطرًا عولج لا أدوات استخدمت فقط.",
    ],
    objectivesEn: [
      "Build a complete pipeline from PR to gates, signed artifact, and monitored deployment.",
      "Prove rehearsed rollback and compatible zero-downtime data migration.",
      "Document pipeline architecture, decisions, and incident/deployment runbooks.",
      "Measure your pipeline DORA and a one-constraint improvement plan from real data.",
      "Present a portfolio project explaining risk treated, not only tools used.",
    ],
    explanationAr: [
      "المشروع الختامي ليس تجميع YAML بل إثبات منظومة تسليم: تغيير صغير يدخل جذعًا محميًا، بوابات سريعة واختبارات هرمية تحكم، أثر واحد يبنى ويمسح ويوقع مع SBOM ومصدر بناء، يرقّى لبيئة تجريبية ثم إنتاج بكناري أو أزرق-أخضر بحسب خطر، مراقبة موسومة بإصدار تحكم تقدمًا أو تراجعًا آليًا، وترحيل بيانات توسعة-انكماش لا يكسر تعايشًا.",
      "أدلة لا ادعاءات: روابط تشغيلات ناجحة وفاشلة صائبة، تقرير مسح وSBOM وبصمة موقعة متحقق منها، لوحة مقاييس إصدار مقابل تحكم، سجل تراجع مجرّب بزمن مقاس، وخطة ترحيل بتوافق نسختين. مشروع يعرض فشلًا صيد وتراجعًا عمل أصدق من عرض خضرة مثالية لم تختبر حدودها.",
      "توثيق تشغيل (Runbook) يجعل غيرك ينشر ويتراجع ويشخص حادثًا دونك: معمارية خط ورسم مراحل وبوابات، قرارات استراتيجية نشر وهوية وأسرار ومبرراتها، خطوات نشر وتراجع وترحيل، تنبيهات وخطوات أولى، وجرد أسرار ومالكين وتدوير. خط لا يفهمه إلا بانٍ واحد خطر تشغيلي مهما خضرّت تشغيلاته.",
      "قياس ختامي DORA لخطّك من بيانات حقيقية ولو فترة قصيرة: تكرار نشر وزمن توصيل وفشل تغيير واستعادة، وقيد واحد تالي بمالك وهدف. معرض أعمالك يروي قصة خطر عولج — دمج مؤلم صار يوميًا، نشر مرعب صار كناريًا مراقبًا، سر دائم صار هوية دقائق — بأدلة أرقام وروابط، وهي لغة مقابلة عمل DevOps الحقيقية.",
    ],
    explanationEn: [
      "The capstone is not assembling YAML but proving a delivery system: a small change enters a protected trunk, fast gates and pyramid tests judge, one artifact is built, scanned, and signed with SBOM and provenance, promoted to staging then production by canary or blue-green according to risk, version-tagged observability governs advancement or automatic rollback, and data migration by expand-contract breaks no coexistence.",
      "Evidence, not claims: links to successful and correctly failing runs, scan report, SBOM, and verified signed digest, version-versus-control metrics dashboard, rehearsed rollback record with measured time, and a migration plan with two-version compatibility. A project showing a caught failure and a working rollback is truer than a perfect-green display whose limits were never tested.",
      "A runbook lets others deploy, roll back, and diagnose an incident without you: pipeline architecture with stage and gate diagram, deployment strategy and identity/secret decisions with justifications, deployment, rollback, and migration steps, alerts with first actions, and a secret inventory with owners and rotation. A pipeline only its builder understands is an operational risk however green its runs.",
      "Final DORA measurement of your pipeline from real data, even a short period: deployment frequency, lead time, change failure, and restore, with one next constraint, owner, and target. Your portfolio tells a risk-treated story—painful merging became daily, terrifying deployment became monitored canary, a permanent secret became minutes-long identity—with numeric evidence and links, the real language of a DevOps job interview.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط مشروعك الختامي ومراحل بنائه",
          en: "Your capstone blueprint and build stages",
        },
        paragraphs: {
          ar: [
            "ابنِ بمراحل قابلة إثبات كلٌّ وحدها: (١) جذع محمي وبوابات سريعة واختبارات هرمية، (٢) أثر صورة بوسم التزام ومسح وSBOM وتوقيع وتحقق، (٣) بيئات محمية وهوية OIDC أو أسرار نطاق ضيق، (٤) نشر تجريبي وإنتاج باستراتيجية خطر ومراقبة إصدار وتراجع آلي أو مجرّب، (٥) ترحيل توسعة-انكماش وتوثيق وقياس DORA. لا تبدأ بكل شيء دفعة واحدة فتضيع أدلة كل مرحلة.",
            "اختر تطبيقًا بمسار حرج واضح كدفع أو حجز أو طلب، لأن مقياس عمل في حكم كناري ودخان يجعل المشروع واقعيًا لا تمرين YAML مجردًا.",
          ],
          en: [
            "Build in individually provable stages: (1) protected trunk, fast gates, pyramid tests; (2) image artifact with commit tag, scan, SBOM, signing, verification; (3) protected environments and OIDC identity or narrow-scope secrets; (4) staging and production deployment by risk strategy with version observability and automatic or rehearsed rollback; (5) expand-contract migration, documentation, and DORA measurement. Do not start everything at once and lose each stage's evidence.",
            "Choose an app with a clear critical path like payment, booking, or ordering, because a business metric in canary judgment and smoke makes the project realistic, not an abstract YAML exercise.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Capstone pipeline:\nPR → lint/types/secrets → unit+integration → build image:SHA\n   → scan + SBOM + sign + provenance → staging + smoke\n   → approval/tag → canary 5→25→50→100 (metrics gate)\n   → verify version/health → DORA record · rollback armed",
          explanation: {
            ar: "منظومة كاملة ببوابات وأثر موقّع ونشر مراقب وتراجع مسلح.",
            en: "A complete system with gates, signed artifact, monitored deployment, and armed rollback.",
          },
          expectedOutput: "capstone run: all gates ✓ canary ✓ verified ✓",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي ١٠٠ نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل كامل", "خصم حاسم"],
            en: ["Axis", "Points", "Full evidence", "Decisive deduction"],
          },
          rows: [
            {
              cellsAr: [
                "جذع وبوابات واختبارات",
                "٢٠",
                "حماية فرع وبوابات سريعة وهرم متوازن وتشغيلات",
                "بوابة شكلية أو متذبذب مدفون",
              ],
              cellsEn: [
                "Trunk, gates, tests",
                "20",
                "Branch protection, fast gates, balanced pyramid, runs",
                "Decorative gate or buried flakiness",
              ],
            },
            {
              cellsAr: [
                "أثر وأمان سلسلة",
                "٢٠",
                "صورة بصمة ومسح وSBOM وتوقيع وتحقق رافض",
                "نشر latest أو توقيع بلا تحقق",
              ],
              cellsEn: [
                "Artifact and supply chain",
                "20",
                "Digest image, scan, SBOM, signing, rejecting verification",
                "Deploying latest or signing without verification",
              ],
            },
            {
              cellsAr: [
                "بيئات وهوية وأسرار",
                "١٥",
                "بيئات محمية وOIDC أو نطاق ضيق وتدوير",
                "سر دائم واسع أو شخصي",
              ],
              cellsEn: [
                "Environments, identity, secrets",
                "15",
                "Protected environments, OIDC or narrow scope, rotation",
                "Broad permanent or personal secret",
              ],
            },
            {
              cellsAr: [
                "نشر ومراقبة وتراجع",
                "٢٠",
                "استراتيجية خطر ومقاييس إصدار وتراجع مجرّب بزمن",
                "تراجع غير مجرّب أو كناري بلا مقاييس",
              ],
              cellsEn: [
                "Deployment, observability, rollback",
                "20",
                "Risk strategy, version metrics, timed rehearsed rollback",
                "Unrehearsed rollback or metric-less canary",
              ],
            },
            {
              cellsAr: [
                "ترحيل ونسخ",
                "١٠",
                "توسعة-انكماش وتوافق نسختين واستعادة مجرّبة",
                "حذف كاسر مع نشر أو نسخ غير مجرّب",
              ],
              cellsEn: [
                "Migration and backup",
                "10",
                "Expand-contract, two-version compatibility, tested restore",
                "Breaking delete with deployment or untested backup",
              ],
            },
            {
              cellsAr: [
                "توثيق وقياس وعرض",
                "١٥",
                "Runbook وقرارات وDORA وقيد تالٍ وعرض أدلة",
                "ادعاء بلا دليل أو خط يفهمه بانٍ واحد",
              ],
              cellsEn: [
                "Docs, measurement, presentation",
                "15",
                "Runbook, decisions, DORA, next constraint, evidence presentation",
                "Claim without evidence or one-builder-only pipeline",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "روبرك ١٠٠ نقطة: أين تكسب وأين تخسر؟",
          en: "The 100-point rubric: where do you gain and lose?",
        },
        paragraphs: {
          ar: [
            "توزيع روبرك: جذع وبوابات واختبارات ٢٠، أثر وصورة ومسح وSBOM وتوقيع وتحقق ٢٠، بيئات وهوية وأسرار أقل امتياز ١٥، استراتيجية نشر ومراقبة وتراجع مجرّب ٢٠، ترحيل بيانات متوافق ونسخ مجرّب ١٠، توثيق وتشغيل وقياس DORA وعرض ١٥. خصومات حاسمة: سر دائم واسع، نشر latest، تراجع غير مجرّب، بوابة شكلية لا ترفض، أو ادعاء بلا دليل تشغيل.",
            "قيّم نفسك بصدق قبل تقديم: كل نقطة بدليل رابط أو تقرير أو سجل، وكل فجوة بخطة قيد تالٍ لا إخفاء. روبرك أداة تحسين لا حكم نهائي على قيمتك.",
          ],
          en: [
            "Rubric distribution: trunk, gates, and tests 20; artifact, image, scan, SBOM, signing, and verification 20; environments, identity, and least-privilege secrets 15; deployment strategy, observability, and rehearsed rollback 20; compatible data migration and tested backup 10; documentation, operations, DORA measurement, and presentation 15. Decisive deductions: a broad permanent secret, deploying latest, unrehearsed rollback, a decorative gate that never rejects, or claims without run evidence.",
            "Self-assess honestly before presenting: every point with link, report, or record evidence, and every gap with a next-constraint plan, not concealment. The rubric is an improvement tool, not a final verdict on your worth.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Rubric 100:\n- trunk/gates/tests 20\n- artifact/image/scan/SBOM/sign/verify 20\n- environments/identity/secrets 15\n- deploy strategy/observability/rollback 20\n- migration/backup 10\n- docs/runbook/DORA/presentation 15",
          explanation: {
            ar: "روبرك متوازن بين بناء ونشر وأمان وتشغيل وتوثيق.",
            en: "A rubric balanced across build, deployment, security, operations, and documentation.",
          },
          expectedOutput: "self-score with evidence links per rubric line",
        },
      },
      {
        title: {
          ar: "عرض معرض أعمال وشهادة وخطوة مهنية تالية",
          en: "Portfolio presentation, certificate, and next career step",
        },
        paragraphs: {
          ar: [
            "عرضك في عشر دقائق: مشكلة تسليم أصلية بأرقام، معمارية خط ورسم بوابات، عرض حي تغيير صغير من طلب دمج لكناري مراقب، فشل صيد وتراجع مجرّب، مقاييس قبل/بعد وقيد تالٍ. أسئلة مقابلة متوقعة: لماذا هذه استراتيجية نشر؟ أين أسرارك وهويتك؟ كيف تتحقق من أثر؟ ماذا لو فشل ترحيل منتصفه؟ إجابات بأدلة مشروعك لا تعريفات محفوظة.",
            "بعد شهادة إتمام الكورس خطوات طبيعية: Docker وKubernetes وTerraform وهندسة موثوقية مواقع تعمق منصات نشرت عليها، وشهادات مهنية كـGitHub Actions أو سحابة تختار بحسب سوقك بعد مشروع حقيقي لا قبله. مهارتك المثبتة بمشروع أسبق من شارة بلا دليل.",
          ],
          en: [
            "Your ten-minute presentation: original delivery problem in numbers, pipeline architecture and gate diagram, live demo of a small change from PR to monitored canary, a caught failure and rehearsed rollback, before/after metrics and next constraint. Expected interview questions: why this deployment strategy? Where are your secrets and identity? How do you verify an artifact? What if a migration fails midway? Answers from project evidence, not memorized definitions.",
            "After the course completion certificate, natural next steps: Docker, Kubernetes, Terraform, and SRE deepen platforms you deployed on, and professional certifications like GitHub Actions or cloud chosen by your market after a real project, not before. Skill proven by a project precedes a badge without evidence.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Portfolio story:\nBefore: monthly manual release, 2h, fear, no rollback proof\nAfter: daily PR gates, signed digest, canary metrics, rollback 90s\nEvidence: run links · SBOM · dashboard · rollback record · DORA\nNext constraint: flaky 1.8% → <1% with owner and date",
          explanation: {
            ar: "قصة خطر عولج بأرقام وأدلة وقيد تالٍ هي عرضك المهني.",
            en: "A risk-treated story in numbers and evidence with a next constraint is your professional presentation.",
          },
          expectedOutput: "capstone presented · certificate earned",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض فشلًا صيد وتراجعًا عمل",
            en: "Tip: show a caught failure and a working rollback",
          },
          body: {
            ar: "أقوى لحظة عرض ليست خضرة كاملة بل بوابة صادت كسرًا قبل مستخدم وتراجع أعاد خدمة بزمن مقاس. منظومة تثبت حدودها أصدق من منظومة تدعي كمالها.",
            en: "The strongest presentation moment is not complete green but a gate catching a break before users and a rollback restoring service in measured time. A system proving its limits is truer than one claiming perfection.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع أدوات بلا قصة خطر",
          en: "Mistake: a tools project without a risk story",
        },
        body: {
          ar: "قائمة GitHub Actions وDocker وArgo بلا مشكلة وأرقام وأدلة لا تقنع مقيّمًا؛ اربط كل أداة بخطر عولج ومقياس تحسن.",
          en: "A list of GitHub Actions, Docker, and Argo without problem, numbers, and evidence convinces no assessor; tie every tool to risk treated and metric improved.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء دفعة واحدة بلا أدلة مرحلية",
          en: "Mistake: everything at once without stage evidence",
        },
        body: {
          ar: "خط ضخم أول تشغيل يفشل غامضًا؛ مراحل قابلة إثبات كلٌّ وحدها بأدلة تشغيل وتقارير.",
          en: "A huge pipeline's first run fails opaquely; individually provable stages with run evidence and reports.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار عرض حقيقية في مستودع مشروع",
          en: "Mistake: real presentation secrets in the project repository",
        },
        body: {
          ar: "مشروع معرض أعمال عام بمفتاح حقيقي تسريب دائم؛ أسرار بيئة وOIDC وبيانات اختبار معزولة وعرض بلا قيم سرية.",
          en: "A public portfolio project with a real key is a permanent leak; environment secrets, OIDC, isolated test data, and presentation without secret values.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ خطك الختامي بمراحل",
          en: "Exercise: build your capstone pipeline in stages",
        },
        prompt: {
          ar: "نفذ مراحل المشروع الخمس على تطبيقك أو متجر الكورس، ووثق دليل كل مرحلة: رابط تشغيل أو تقرير أو لوحة أو سجل تراجع. لا تنتقل لمرحلة قبل إثبات سابقتها.",
          en: "Execute the five project stages on your app or the course store, documenting each stage's evidence: run link, report, dashboard, or rollback record. Do not move to a stage before proving the previous.",
        },
        requirements: {
          ar: [
            "بوابة رافضة مختبرة وتراجع مجرّب بزمن مقاس.",
            "أثر موقّع متحقق منه وSBOM مربوط ببصمة.",
          ],
          en: [
            "A tested rejecting gate and timed rehearsed rollback.",
            "Signed verified artifact and digest-tied SBOM.",
          ],
        },
        hint: {
          ar: "ابدأ بجذع وبوابات واختبارات؛ أثر ونشر فوق أساس مهتز يضاعف غموض فشل.",
          en: "Start with trunk, gates, tests; artifact and deployment on a shaky base multiply failure opacity.",
        },
        solution: {
          language: "text",
          code: "1) جذع محمي وبوابات وهرم اختبارات — دليل تشغيلات.\n2) صورة بصمة ومسح وSBOM وتوقيع وتحقق رافض — تقارير.\n3) بيئات وهوية أقل امتياز — إعدادات موثقة بلا قيم سرية.\n4) كناري/أزرق-أخضر ومراقبة إصدار وتراجع مجرّب — لوحة وسجل زمن.\n5) ترحيل متوافق وRunbook وDORA — وثائق وقيد تالٍ.",
          explanation: {
            ar: "مراحل مثبتة بأدلة تبني منظومة لا تجميع YAML غامضًا.",
            en: "Evidence-proven stages build a system, not an opaque YAML assembly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم نفسك بالروبرك واعرض",
          en: "Exercise: self-assess by rubric and present",
        },
        prompt: {
          ar: "قيّم مشروعك بمحاور الروبرك الستة بدليل لكل نقطة، حدد أكبر فجوة وقيدًا تاليًا بمالك وهدف، وجهز عرض عشر دقائق بقصة قبل/بعد وفشل صيد وتراجع عمل.",
          en: "Assess your project on the six rubric axes with evidence per point, identify the biggest gap and next constraint with owner and target, and prepare a ten-minute presentation with before/after story, caught failure, and working rollback.",
        },
        requirements: {
          ar: [
            "كل نقطة بدليل رابط أو تقرير لا ادعاء.",
            "فجوة معلنة بخطة لا مخفية.",
          ],
          en: [
            "Every point with link or report evidence, not a claim.",
            "A declared gap with a plan, not hidden.",
          ],
        },
        hint: {
          ar: "صدق فجوة وخطة قيد يقنع مقيّمًا أكثر من كمال مدعى بلا دليل.",
          en: "An honest gap with a constraint plan convinces an assessor more than claimed perfection without evidence.",
        },
        solution: {
          language: "text",
          code: "تقييم ذاتي: جذع/بوابات 18/20 · أثر/سلسلة 16/20 · بيئات/هوية 13/15\nنشر/مراقبة/تراجع 17/20 · ترحيل/نسخ 8/10 · توثيق/DORA 12/15 = 84/100\nفجوة كبرى: تحقق توقيع عند قبول عنقود؛ قيد تالٍ بمالك وهدف ربعي.\nعرض: قبل/بعد أرقام، تغيير حي، فشل صيد، تراجع 90 ثانية.",
          explanation: {
            ar: "روبرك بدليل وفجوة معلنة وقيد تالٍ عرض مهني ناضج.",
            en: "Rubric with evidence, declared gap, and next constraint is a mature professional presentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ختامي منظومة تسليم مثبتة بأدلة لا تجميع YAML.",
      "مراحل قابلة إثبات: بوابات ثم أثر موقّع ثم بيئات ثم نشر مراقب ثم ترحيل وتوثيق.",
      "روبرك ١٠٠ يوازن بناء ونشرًا وأمانًا وتشغيلًا وتوثيقًا وقياسًا.",
      "فشل صيد وتراجع مجرّب أقوى أدلة نضج من خضرة مثالية.",
      "قصة خطر عولج بأرقام وDORA وقيد تالٍ هي معرض أعمالك المهني.",
    ],
    takeawaysEn: [
      "Capstone is an evidence-proven delivery system, not YAML assembly.",
      "Provable stages: gates, signed artifact, environments, monitored deployment, migration and docs.",
      "The 100-point rubric balances build, deployment, security, operations, documentation, and measurement.",
      "A caught failure and rehearsed rollback are stronger maturity evidence than perfect green.",
      "A risk-treated story in numbers, DORA, and a next constraint is your professional portfolio.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي: منظومة كاملة مثبتة بأدلة وروبرك تقييم.",
          en: "Complete system proven by evidence and an assessment rubric.",
        },
      },
      {
        term: "Runbook",
        definition: {
          ar: "دليل تشغيل: نشر وتراجع وتشخيص حادث بخطوات لغير الباني.",
          en: "Deployment, rollback, and incident diagnosis steps for non-builders.",
        },
      },
      {
        term: "Evidence",
        definition: {
          ar: "دليل: رابط تشغيل أو تقرير أو لوحة أو سجل يثبت ادعاء.",
          en: "Run link, report, dashboard, or record proving a claim.",
        },
      },
      {
        term: "Portfolio story",
        definition: {
          ar: "قصة معرض: خطر قبل وبعد بأرقام وأدلة وقيد تالٍ.",
          en: "Before/after risk in numbers and evidence with a next constraint.",
        },
      },
      {
        term: "Certificate",
        definition: {
          ar: "شهادة إتمام: إثبات إكمال كورس ومشروع بروبرك معلن.",
          en: "Proof of course and project completion by a declared rubric.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Capstone production pipeline (summary)\n# protected trunk → gates/tests → signed digest + SBOM\n# protected envs/OIDC → canary metrics → verified rollback\n# expand-contract migration · runbook · DORA · rubric 100",
    quiz: [
      {
        questionAr: "أقوى دليل نضج في عرض مشروع ختامي؟",
        questionEn: "Strongest maturity evidence in a capstone presentation?",
        optionsAr: [
          "قائمة أدوات حديثة كثيرة",
          "خضرة مثالية لم تختبر حدودها",
          "YAML طويل معقد",
          "بوابة صادت كسرًا وتراجع مجرّب بزمن مقاس وأدلة تشغيل",
        ],
        optionsEn: [
          "A long list of modern tools",
          "Perfect green whose limits were never tested",
          "Long complex YAML",
          "A gate that caught a break and a timed rehearsed rollback with run evidence",
        ],
        answer: 3,
        explanationAr:
          "منظومة تثبت حدودها بفشل صيد وتراجع عمل أصدق من ادعاء كمال.",
        explanationEn:
          "A system proving its limits with a caught failure and working rollback is truer than claimed perfection.",
      },
      {
        questionAr: "خصم حاسم في روبرك ختامي؟",
        questionEn: "A decisive deduction in the capstone rubric?",
        optionsAr: [
          "نشر latest أو سر دائم واسع أو تراجع غير مجرّب",
          "اختيار كناري بدل أزرق-أخضر مبررًا",
          "توثيق فجوة بخطة قيد",
          "قياس DORA فترة قصيرة بصدق",
        ],
        optionsEn: [
          "Deploying latest, a broad permanent secret, or unrehearsed rollback",
          "Choosing canary over blue-green with justification",
          "Documenting a gap with a constraint plan",
          "Honestly measuring DORA over a short period",
        ],
        answer: 0,
        explanationAr:
          "هوية غير ثابتة أو سر واسع أو تراجع مجهول تنقض أمان منظومة التسليم كلها.",
        explanationEn:
          "Unfixed identity, broad secret, or unknown rollback undermines the whole delivery system's safety.",
      },
      {
        questionAr: "ترتيب بناء ختامي أصح؟",
        questionEn: "Correct capstone build order?",
        optionsAr: [
          "نشر إنتاج أولًا ثم بوابات لاحقًا",
          "جذع وبوابات ثم أثر موقّع ثم بيئات ثم نشر مراقب ثم ترحيل وتوثيق",
          "كل شيء دفعة واحدة أول تشغيل",
          "توثيق فقط بلا تشغيلات",
        ],
        optionsEn: [
          "Production deployment first, gates later",
          "Trunk and gates, signed artifact, environments, monitored deployment, migration and docs",
          "Everything at once on first run",
          "Documentation only without runs",
        ],
        answer: 1,
        explanationAr:
          "مراحل قابلة إثبات كلٌّ وحدها تمنع غموض فشل خط ضخم دفعة واحدة.",
        explanationEn:
          "Individually provable stages prevent opaque failure of a huge pipeline all at once.",
      },
      {
        questionAr: "عرض معرض أعمال مقنع يروي أساسًا؟",
        questionEn: "A convincing portfolio presentation primarily tells?",
        optionsAr: [
          "أسماء أدوات استخدمت",
          "عدد أسطر YAML",
          "خطر تسليم قبل وبعد بأرقام وأدلة وقيد تالٍ بمالك وهدف",
          "شهادات بلا مشروع",
        ],
        optionsEn: [
          "Names of tools used",
          "YAML line count",
          "Delivery risk before and after in numbers and evidence, with a next constraint, owner, and target",
          "Certificates without a project",
        ],
        answer: 2,
        explanationAr:
          "لغة مهنية حقيقية أثر مقاس على خطر وزمن وفشل، لا جرد أدوات.",
        explanationEn:
          "Real professional language is measured effect on risk, time, and failure, not a tool inventory.",
      },
    ],
  },
];
