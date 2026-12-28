import type { CourseLesson } from "@/data/course-types";

export const cicdUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "observability-deployment-verification",
    titleAr:
      "مراقبة النشر والتحقق منه (Observability & Deployment Verification): صحة ومقاييس وسجلّات وتراجع آلي",
    titleEn:
      "Observability and deployment verification: health, metrics, logs, and automatic rollback",
    summaryAr:
      "نشر بلا تحقق أمنية. هذا الدرس يغلق حلقة التسليم: فحوص صحة (Health Checks) واختبارات دخان (Smoke Tests) بعد النشر، مقاييس وسجلّات وتتبع (Metrics, Logs, Traces) موسومة برقم الإصدار، وتنبيهات وتراجع آلي عند تدهور، حتى يعرف النظام بنفسه أن النشر نجح أو يتراجع قبل أن يشتكي مستخدم.",
    summaryEn:
      "Deployment without verification is a wish. This lesson closes the delivery loop: health checks and smoke tests after deployment, metrics, logs, and traces tagged with the release version, and alerts with automatic rollback on degradation, so the system itself knows a deployment succeeded or rolls back before a user complains.",
    duration: "55 دقيقة",
    source: "https://sre.google/sre-book/monitoring-distributed-systems/",
    prerequisitesAr: [
      "استراتيجيات نشر وكناري بمقاييس حكم.",
      "فكرة سجلّات ومقاييس أساسية.",
    ],
    prerequisitesEn: [
      "Deployment strategies and canary judgment metrics.",
      "Basic logs and metrics concepts.",
    ],
    objectivesAr: [
      "تصميم فحوص حيوية وجاهزية (Liveness/Readiness) واختبارات دخان بعد النشر.",
      "وسم مقاييس وسجلّات وتتبع برقم إصدار وبصمة لمقارنة قبل/بعد.",
      "تعريف مؤشرات صحة نشر وحدود تدهور تطلق تراجعًا آليًا.",
      "بناء تنبيهات قابلة للتنفيذ بلا إرهاق تنبيه (Alert Fatigue).",
      "إجراء تحقق نشر منهجي وتوثيق نتيجته في سجل تدقيق.",
    ],
    objectivesEn: [
      "Design liveness/readiness checks and post-deployment smoke tests.",
      "Tag metrics, logs, and traces with version and digest for before/after comparison.",
      "Define deployment health indicators and degradation bounds triggering automatic rollback.",
      "Build actionable alerts without alert fatigue.",
      "Run systematic deployment verification and document its result in an audit trail.",
    ],
    explanationAr: [
      "فحص الحيوية (Liveness) يجيب هل العملية حية أم عالقة تحتاج إعادة تشغيل، وفحص الجاهزية (Readiness) هل تستقبل حركة الآن: تبعيات متصلة وتهيئة مكتملة. خلطهما خطير: جاهزية تفشل عند انقطاع قاعدة مؤقت فتخرج النسخة من الحركة بهدوء، وحيوية تفشل فتعيد تشغيلها. فحص صحة عميق يفحص كل تبعية قد يسقط الأسطول كله عند اهتزاز تبعية واحدة.",
      "اختبار الدخان (Smoke Test) بعد النشر يتحقق من مسارات حرجة قليلة في البيئة الحقيقية: صفحة رئيسية، تسجيل دخول بحساب اختبار، إنشاء طلب تجريبي بلا دفع حقيقي. هو ليس مجموعة اختبارات كاملة تعاد في الإنتاج، بل نبض سريع يقول إن الأساسيات تعمل بهذا الإصدار وهذه الإعدادات وهذه البيانات.",
      "مراقبة بلا وسم إصدار عمياء عن النشر: مقاييس وسجلّات وتتبع (Traces) تحمل رقم نسخة وبصمة وبيئة في كل إشارة، فيقارن لوحة النشر خطأ الإصدار الجديد بالقديم جنبًا لجنب أثناء كناري وبعده. سجلّات منظمة (Structured Logs) بحقول قابلة للبحث ومعرف طلب يربط رحلة واحدة عبر خدمات، لا نصوص حرة تحفر فيها أثناء حادث.",
      "تراجع آلي يحتاج حكمًا معلنًا قبل النشر: مؤشرات (معدل خطأ، زمن استجابة، إتمام شراء) وحد تدهور مقابل خط أساس أو مجموعة تحكم، ونافذة زمن عينة كافية، وإجراء تراجع مجرّب. تنبيهات قابلة للتنفيذ تسمي الأثر والمستخدم المتأثر وخطوة أولى ولوحة متابعة؛ تنبيه بلا إجراء ضجيج يدرّب الفريق على التجاهل حتى يفوت الحقيقي.",
    ],
    explanationEn: [
      "Liveness answers whether the process is alive or hung needing restart; readiness whether it can receive traffic now: dependencies connected and initialization complete. Confusing them is dangerous: readiness failing on a temporary database blip quietly removes the instance from traffic; liveness failing restarts it. An overly deep health check probing every dependency can drop the whole fleet on one dependency's wobble.",
      "A post-deployment smoke test verifies a few critical paths in the real environment: homepage, login with a test account, creating a trial order without real payment. It is not the full test suite rerun in production, but a quick pulse saying the basics work with this release, these settings, and this data.",
      "Observability without version tagging is blind to deployment: metrics, logs, and traces carry version, digest, and environment in every signal, so a deployment dashboard compares new-release errors against old side by side during and after canary. Structured logs with searchable fields and a request id linking one journey across services, not free text you excavate during an incident.",
      "Automatic rollback needs judgment declared before deployment: indicators (error rate, latency, checkout completion), a degradation bound against baseline or control group, a sufficient sample window, and a rehearsed rollback action. Actionable alerts name impact, affected users, first step, and dashboard; an alert without action is noise training the team to ignore until the real one is missed.",
    ],
    sections: [
      {
        title: {
          ar: "فحوص صحة ودخان بعد كل نشر",
          en: "Health and smoke checks after every deployment",
        },
        paragraphs: {
          ar: [
            "وظيفة تحقق بعد النشر تنتظر جاهزية النسخ، تشغّل دخانًا على مسارات حرجة بحساب اختبار وبيانات معزولة، وتتحقق أن رقم الإصدار المعلن في نقطة ‎/version‎ يطابق البصمة المنشورة. فشل أيٍّ يوقف تقدم كناري أو يطلق تراجعًا بحسب السياسة، وينبه بتقرير يسمي الفحص الفاشل.",
            "حساب دخان في إنتاج صلاحياته ضيقة وبياناته موسومة تستبعد من تقارير العمل؛ اختبار يلوث إيرادًا أو يرسل بريدًا حقيقيًا ضرره أكبر من نفعه.",
          ],
          en: [
            "A post-deployment verification job waits for instance readiness, runs smoke on critical paths with a test account and isolated data, and verifies the version reported at /version matches the deployed digest. Any failure halts canary advancement or triggers rollback by policy, alerting with a report naming the failed check.",
            "A production smoke account has narrow permissions and tagged data excluded from business reports; a test polluting revenue or sending real email does more harm than good.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  verify:\n    needs: deploy\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./scripts/wait-ready.sh https://store.example.com/health/ready\n      - run: ./scripts/smoke.sh --env production --account smoke-test\n      - run: |\n          v=$(curl -sf https://store.example.com/version)\n          echo "$v" | grep -q "${{ github.sha }}"',
          explanation: {
            ar: "جاهزية ثم دخان مسارات حرجة ثم مطابقة إصدار معلن للبصمة.",
            en: "Readiness, then critical-path smoke, then reported version matching the digest.",
          },
          expectedOutput: "ready ✓ smoke 5/5 ✓ version matches 9f2c1ab ✓",
        },
        table: {
          title: {
            ar: "قرار: أي إشارة لأي سؤال؟",
            en: "Decision: which signal for which question?",
          },
          headers: {
            ar: ["السؤال", "الإشارة", "مثال", "الإجراء"],
            en: ["Question", "Signal", "Example", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "هل النسخة تستقبل حركة؟",
                "جاهزية Readiness",
                "تبعيات متصلة وتهيئة كاملة",
                "إدخال أو إخراج من موازن",
              ],
              cellsEn: [
                "Can the instance take traffic?",
                "Readiness",
                "Dependencies connected, init complete",
                "Add or remove from balancer",
              ],
            },
            {
              cellsAr: [
                "هل الإصدار الجديد أسوأ؟",
                "مقاييس موسومة بإصدار",
                "خطأ دفع جديد مقابل تحكم",
                "تقدم كناري أو تراجع",
              ],
              cellsEn: [
                "Is the new release worse?",
                "Version-tagged metrics",
                "New payment errors vs control",
                "Advance canary or roll back",
              ],
            },
            {
              cellsAr: [
                "ماذا حدث لطلب بعينه؟",
                "سجلّات منظمة وتتبع",
                "معرف طلب عبر خدمات",
                "تشخيص جذر محدد",
              ],
              cellsEn: [
                "What happened to one request?",
                "Structured logs and traces",
                "Request id across services",
                "Specific root diagnosis",
              ],
            },
            {
              cellsAr: [
                "هل المستخدمون متأثرون الآن؟",
                "تنبيه أثر عمل",
                "إتمام شراء منخفض",
                "حادث وخطوة أولى معلنة",
              ],
              cellsEn: [
                "Are users affected now?",
                "Business-impact alert",
                "Checkout completion down",
                "Incident with declared first step",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقاييس موسومة بإصدار ومقارنة قبل/بعد",
          en: "Version-tagged metrics and before/after comparison",
        },
        paragraphs: {
          ar: [
            "كل مقياس يحمل وسوم خدمة وبيئة ونسخة، ولوحة نشر تعرض خطأ وزمن وتحويل الجديد مقابل القديم أثناء كناري وبعده بساعة. علامة نشر (Deployment Marker) على الرسوم تربط قفزة خطأ بلحظة إصدار فلا تخمن العلاقة أثناء حادث.",
            "مؤشرات ذهبية أربعة لخدمة ويب: زمن استجابة، حركة، أخطاء، تشبع موارد. راقبها بحسب إصدار ومسار حرج لا متوسطًا عامًا يخفي كسر دفع خلف تصفح سليم.",
          ],
          en: [
            "Every metric carries service, environment, and version tags, and a deployment dashboard shows new versus old error, latency, and conversion during canary and for an hour after. A deployment marker on charts ties an error jump to a release moment so you do not guess causality during an incident.",
            "Four golden signals for a web service: latency, traffic, errors, saturation. Watch them by version and critical path, not a global average hiding broken payment behind healthy browsing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            '# لوحة نشر: جديد مقابل قديم موسومًا بالإصدار\nerror_rate{service="store",version="1.5.0"} 0.21%\nerror_rate{service="store",version="1.4.2"} 0.19%\np95_latency{path="/checkout",version="1.5.0"} 340ms\ncheckout_completion{version="1.5.0"} 68.2%  (control 68.5%)',
          explanation: {
            ar: "مقارنة إصدار بإصدار على مسار حرج لا متوسط عام مضلل.",
            en: "Version-versus-version comparison on a critical path, not a misleading global average.",
          },
          expectedOutput: "canary within bounds → advance to 25%",
        },
      },
      {
        title: {
          ar: "تراجع آلي وتنبيه قابل للتنفيذ",
          en: "Automatic rollback and actionable alerting",
        },
        paragraphs: {
          ar: [
            "حكم تراجع معلن: خطأ دفع يتجاوز التحكم بنقطة مئوية لعشر دقائق أو إتمام شراء ينقص ٣٪، فيعاد توجيه الحركة للسابق آليًا ويفتح حادث بتقرير مقارنة وسجلّات موسومة بالإصدار الفاشل. تراجع آلي بلا تقرير يعلم الفريق أن شيئًا حدث ولا يعلمه ماذا؛ التقرير جزء من الإجراء.",
            "راجع تنبيهات شهريًا: ما أطلق بلا إجراء يحذف أو يضبط حدّه، وما فات حادثًا يضاف بمؤشر أثر مستخدم لا سبب داخلي وحده. إرهاق التنبيه عدو الاستجابة الحقيقية.",
          ],
          en: [
            "Declared rollback judgment: payment errors exceed control by one percentage point for ten minutes or checkout completion drops 3%, traffic returns to previous automatically and an incident opens with comparison report and logs tagged with the failed version. Automatic rollback without a report teaches the team something happened, not what; the report is part of the action.",
            "Review alerts monthly: what fired without action gets deleted or retuned, what missed an incident gets added by user-impact indicator, not internal cause alone. Alert fatigue is the enemy of real response.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# حكم تراجع معلن قبل النشر لا مرتجل أثناء الحادث\nrollback:\n  when:\n    - payment_error_rate > control + 1.0% for 10m\n    - checkout_completion < control - 3.0% for 10m\n  action: route-to-previous-digest\n  notify: [oncall, incident-channel]\n  report: [metric-comparison, version-tagged-logs]",
          explanation: {
            ar: "حدود تدهور وإجراء وتقرير معلنة قبل أن يحتاجها أحد.",
            en: "Degradation bounds, action, and report declared before anyone needs them.",
          },
          expectedOutput:
            "rollback armed: bounds set, previous digest 7be1 ready",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علامة نشر على كل رسم",
            en: "Tip: a deployment marker on every chart",
          },
          body: {
            ar: "خط عمودي عند لحظة كل إصدار على لوحات الخطأ والزمن والتحويل يحوّل سؤال «هل النشر السبب؟» من تخمين لقراءة فورية أثناء حادث.",
            en: "A vertical line at each release moment on error, latency, and conversion dashboards turns 'did the deployment cause this?' from guessing into instant reading during an incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص صحة عميق يسقط الأسطول",
          en: "Mistake: a deep health check dropping the fleet",
        },
        body: {
          ar: "فحص جاهزية يفحص كل تبعية بصرامة يخرج كل النسخ عند اهتزاز تبعية واحدة؛ جاهزية بقدر استقبال حركة وتدهور رشيق.",
          en: "A readiness check strictly probing every dependency removes all instances on one dependency's wobble; readiness sized to taking traffic with graceful degradation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاييس بلا وسم إصدار",
          en: "Mistake: metrics without version tags",
        },
        body: {
          ar: "متوسط عام يخفي كسر إصدار جديد خلف قديم سليم؛ وسم نسخة وبصمة في كل إشارة ولوحة مقارنة.",
          en: "A global average hides a new release's breakage behind a healthy old one; tag version and digest in every signal with a comparison dashboard.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سجلّات تحمل أسرارًا وبيانات شخصية",
          en: "Mistake: logs carrying secrets and personal data",
        },
        body: {
          ar: "سجل موسع للتشخيص قد يسرّب رموزًا وبيانات دفع؛ حقول منظمة منقحة واحتفاظ محدود وصلاحية قراءة ضيقة.",
          en: "Verbose diagnostic logs may leak tokens and payment data; redacted structured fields, limited retention, and narrow read permission.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم تحقق نشر متجر",
          en: "Exercise: design store deployment verification",
        },
        prompt: {
          ar: "صمم تحققًا بعد نشر إصدار دفع: جاهزية، دخان مسارات، مطابقة إصدار، مقاييس حكم ساعة، وحد تراجع. حدد بيانات حساب الدخان وعزلها.",
          en: "Design verification after a payment release: readiness, path smoke, version match, one-hour judgment metrics, rollback bound. Specify smoke account data isolation.",
        },
        requirements: {
          ar: [
            "مقياس عمل بجانب تقني في الحكم.",
            "تقرير تراجع آلي عند تجاوز الحد.",
          ],
          en: [
            "Business metric beside technical in judgment.",
            "Automatic rollback report on bound breach.",
          ],
        },
        hint: {
          ar: "إتمام الشراء أصدق حكم على إصدار دفع من زمن استجابة وحده.",
          en: "Checkout completion judges a payment release more truly than latency alone.",
        },
        solution: {
          language: "text",
          code: "جاهزية نسخ → دخان: رئيسية، دخول، سلة، طلب تجريبي بلا دفع حقيقي\nمطابقة /version للبصمة → مراقبة ساعة: خطأ دفع وإتمام شراء مقابل تحكم\nحد: خطأ +1 نقطة أو إتمام -3% لعشر دقائق → تراجع آلي وتقرير حادث",
          explanation: {
            ar: "تحقق متسلسل من نبض لمسار لمقياس عمل بحد تراجع معلن.",
            en: "Sequential verification from pulse to path to business metric with declared rollback bound.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نظّف تنبيهات مرهقة",
          en: "Exercise: clean up fatiguing alerts",
        },
        prompt: {
          ar: "فريق يتلقى ٨٠ تنبيهًا أسبوعيًا يتجاهل أغلبها وفاته حادث دفع حقيقي. ضع خطة مراجعة: تصنيف، حذف أو ضبط، وإضافة تنبيه أثر مستخدم.",
          en: "A team receives 80 alerts weekly, ignores most, and missed a real payment incident. Plan a review: classify, delete or retune, and add a user-impact alert.",
        },
        requirements: {
          ar: [
            "كل تنبيه باقٍ بإجراء أول معلن ومالك.",
            "مؤشر أثر عمل لا سبب داخلي وحده.",
          ],
          en: [
            "Every surviving alert with a declared first action and owner.",
            "Business-impact indicator, not internal cause alone.",
          ],
        },
        hint: {
          ar: "تنبيه بلا إجراء ضجيج؛ احذفه أو حوّله لتقرير دوري.",
          en: "An alert without action is noise; delete it or turn it into a periodic report.",
        },
        solution: {
          language: "text",
          code: "تصنيف شهر: قابل تنفيذ/ضجيج/مكرر؛ حذف ضجيج وضبط حدود متذبذبة\nإضافة: إتمام شراء وإيراد ساعي مقابل أساس موسمي بتنبيه حادث\nكل باقٍ: أثر وخطوة أولى ولوحة ومالك؛ مراجعة شهرية بمعدل إصابة",
          explanation: {
            ar: "تنبيهات أقل وأصدق تستعيد ثقة المناوب واستجابته.",
            en: "Fewer, truer alerts restore on-call trust and response.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حيوية للعملية وجاهزية للحركة؛ خلطهما يسقط أسطولًا أو يخفي عطلًا.",
      "دخان مسارات حرجة ومطابقة إصدار بعد كل نشر ببيانات معزولة.",
      "مقاييس وسجلّات وتتبع موسومة بإصدار لمقارنة قبل/بعد صادقة.",
      "تراجع آلي بحدود معلنة قبل النشر وتقرير مقارنة بعده.",
      "تنبيه بلا إجراء ضجيج؛ أثر مستخدم وخطوة أولى ومالك أو حذف.",
    ],
    takeawaysEn: [
      "Liveness for the process, readiness for traffic; confusing them drops a fleet or hides failure.",
      "Critical-path smoke and version match after every deployment with isolated data.",
      "Version-tagged metrics, logs, and traces for honest before/after comparison.",
      "Automatic rollback with bounds declared before deployment and a comparison report after.",
      "An alert without action is noise; user impact, first step, and owner—or delete it.",
    ],
    glossary: [
      {
        term: "Readiness",
        definition: {
          ar: "جاهزية: قدرة نسخة على استقبال حركة الآن.",
          en: "An instance's ability to receive traffic now.",
        },
      },
      {
        term: "Smoke test",
        definition: {
          ar: "اختبار دخان: نبض مسارات حرجة بعد نشر في بيئة حقيقية.",
          en: "Critical-path pulse after deployment in the real environment.",
        },
      },
      {
        term: "Golden signals",
        definition: {
          ar: "مؤشرات ذهبية: زمن وحركة وأخطاء وتشبع لخدمة.",
          en: "Latency, traffic, errors, and saturation for a service.",
        },
      },
      {
        term: "Structured logs",
        definition: {
          ar: "سجلّات منظمة: حقول قابلة للبحث بمعرف طلب وإصدار.",
          en: "Searchable fields with request id and version.",
        },
      },
      {
        term: "Alert fatigue",
        definition: {
          ar: "إرهاق تنبيه: تجاهل متعلم من كثرة ضجيج بلا إجراء.",
          en: "Learned ignoring from excessive actionless noise.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Deployment verification (summary)\n# readiness → smoke critical paths → version match\n# version-tagged metrics/logs/traces, deploy markers on charts\n# declared rollback bounds + report · alerts with first action",
    quiz: [
      {
        questionAr:
          "فحص جاهزية يفشل عند اهتزاز تبعية فيخرج الأسطول كله. العلة؟",
        questionEn:
          "Readiness fails on a dependency wobble, removing the whole fleet. The flaw?",
        optionsAr: [
          "الجاهزية يجب أن تكون أعمق دائمًا",
          "الحيوية والجاهزية شيء واحد",
          "فحص عميق صارم بلا تدهور رشيق؛ جاهزية بقدر استقبال حركة",
          "موازن الحمل معطوب",
        ],
        optionsEn: [
          "Readiness must always be deeper",
          "Liveness and readiness are one thing",
          "Overly strict deep check without graceful degradation; readiness sized to taking traffic",
          "The load balancer is broken",
        ],
        answer: 2,
        explanationAr:
          "جاهزية تسقط الكل عند اهتزاز واحد تحول عطلًا جزئيًا لانقطاع كامل.",
        explanationEn:
          "Readiness dropping everyone on one wobble turns partial failure into total outage.",
      },
      {
        questionAr: "لماذا وسم مقاييس برقم إصدار حاسم أثناء كناري؟",
        questionEn: "Why is version-tagging metrics decisive during a canary?",
        optionsAr: [
          "لجمال اللوحات",
          "لتقليل حجم المقاييس",
          "لإلغاء السجلّات",
          "لمقارنة خطأ الجديد بالتحكم بدل متوسط عام يخفي الكسر",
        ],
        optionsEn: [
          "For dashboard beauty",
          "To reduce metric volume",
          "To eliminate logs",
          "To compare new errors against control instead of a global average hiding breakage",
        ],
        answer: 3,
        explanationAr: "حكم كناري مقارنة إصدارين؛ بلا وسم لا مقارنة ولا حكم.",
        explanationEn:
          "Canary judgment compares two versions; without tags there is no comparison and no judgment.",
      },
      {
        questionAr: "تراجع آلي بلا حدود معلنة مسبقًا. الخطر؟",
        questionEn: "Automatic rollback without pre-declared bounds. The risk?",
        optionsAr: [
          "ارتجال حكم أثناء حادث أو تراجع متذبذب بلا عينة كافية",
          "سرعة زائدة فقط",
          "لا خطر ما دام آليًا",
          "إلغاء الحاجة لمراقبة",
        ],
        optionsEn: [
          "Improvised judgment during an incident or flapping rollback without sufficient sample",
          "Excess speed only",
          "No risk as long as it is automatic",
          "Eliminates the need for monitoring",
        ],
        answer: 0,
        explanationAr:
          "حدود وعينة وإجراء تعلن قبل النشر؛ الأتمتة تنفذ حكمًا مدروسًا لا تخترعه.",
        explanationEn:
          "Bounds, sample, and action are declared before deployment; automation executes considered judgment, not invents it.",
      },
      {
        questionAr: "تنبيه يطلق أسبوعيًا بلا إجراء يتخذه أحد. التصرف الصحيح؟",
        questionEn:
          "An alert fires weekly with no action anyone takes. Correct handling?",
        optionsAr: [
          "إبقاؤه احتياطًا",
          "حذفه أو ضبط حدّه أو تحويله لتقرير؛ ضجيجه يدرّب على التجاهل",
          "تكراره لقنوات أكثر",
          "رفع شدته ليلفت الانتباه",
        ],
        optionsEn: [
          "Keep it just in case",
          "Delete it, retune its bound, or make it a report; its noise trains ignoring",
          "Repeat it to more channels",
          "Raise its severity to get attention",
        ],
        answer: 1,
        explanationAr:
          "تنبيه بلا إجراء إرهاق يقتل الاستجابة للحقيقي؛ كل باقٍ بأثر وخطوة ومالك.",
        explanationEn:
          "An actionless alert is fatigue killing real response; every survivor needs impact, step, and owner.",
      },
    ],
  },
  {
    slug: "supply-chain-security",
    titleAr:
      "أمن سلسلة الإمداد (Supply Chain Security): قائمة مكونات (SBOM) وتوقيع (Signing) ومصدر بناء (Provenance) وSLSA",
    titleEn: "Supply chain security: SBOM, signing, build provenance, and SLSA",
    summaryAr:
      "خط أنابيبك يبني من شيفرة وإجراءات وصور أساس وتبعيات كتبها آخرون، ومهاجم ذكي يضرب الحلقة الأضعف لا تطبيقك مباشرة. هذا الدرس يبني سلسلة ثقة قابلة للتحقق: تثبيت إجراءات ببصمة، قائمة مكونات SBOM، توقيع أثر ومصدر بناء Provenance، ومستويات SLSA، وتحقق قبل النشر لا بعده.",
    summaryEn:
      "Your pipeline builds from code, actions, base images, and dependencies written by others, and a smart attacker strikes the weakest link, not your app directly. This lesson builds a verifiable trust chain: pinning actions by digest, an SBOM component list, artifact signing and build provenance, SLSA levels, and verification before deployment, not after.",
    duration: "55 دقيقة",
    source: "https://slsa.dev/",
    prerequisitesAr: [
      "بوابات أمان SAST وSCA وأسرار من درس الجودة.",
      "صورة بالبصمة وسجل من درس الحاويات.",
    ],
    prerequisitesEn: [
      "SAST, SCA, and secret gates from the quality lesson.",
      "Digest-pinned image and registry from the containers lesson.",
    ],
    objectivesAr: [
      "رسم سطح هجوم سلسلة إمداد خط أنابيب من شيفرة لنشر.",
      "تثبيت إجراءات وصور أساس ببصمة التزام وتحديثها بطلبات مراجعة.",
      "توليد قائمة مكونات SBOM وربطها بالأثر واستخدامها عند ثغرة جديدة.",
      "توقيع صورة ومصدر بناء Provenance والتحقق منهما قبل النشر.",
      "تقييم نضج سلسلة الإمداد بمستويات SLSA وخطة ترقية واقعية.",
    ],
    objectivesEn: [
      "Map a pipeline supply-chain attack surface from code to deployment.",
      "Pin actions and base images by commit digest and update them via reviewed PRs.",
      "Generate an SBOM, tie it to the artifact, and use it when a new vulnerability lands.",
      "Sign an image and build provenance and verify both before deployment.",
      "Assess supply-chain maturity with SLSA levels and a realistic upgrade plan.",
    ],
    explanationAr: [
      "سلسلة الإمداد (Supply Chain) كل ما يدخل أثرك دون أن تكتبه: تبعيات مباشرة وعابرة، إجراءات خط أنابيب، صورة أساس، أدوات بناء، وحتى حساب مطور مخترق يدمج شيفرة خبيثة. هجمات شهيرة سممت تبعية أو أداة بناء فوزعت خبيثًا بتوقيع شرعي ظاهريًا. الدفاع ليس ثقة عمياء ولا رفض كل خارجي، بل تحقق قابل للإثبات من ماذا دخل ومن بنى وبأي مصدر.",
      "تثبيت ببصمة (Pinning by Digest) يجعل مرجعًا متحركًا ثابتًا: إجراء ببصمة التزام كاملة لا وسم v4، صورة أساس ببصمة لا latest. تحديث المثبت طلب دمج مجدول يراجع فرقًا ويختبر، فلا يتغير ما ينفذ خطّك صامتًا بين تشغيلين. تثبيت بلا تحديث مجدول يجمد ثغرات قديمة؛ الثبات والحداثة معًا بعملية لا بصدفة.",
      "قائمة المكونات (SBOM — Software Bill of Materials) جرد آلي بكل حزمة وإصدار وترخيص داخل الأثر بصيغة قياسية كـSPDX أو CycloneDX. قيمتها يوم ثغرة حرجة جديدة: سؤال «هل نحن متأثرون وأين؟» يجاب ببحث قوائم آثار منشورة دقائق لا بحفر مستودعات أيامًا. تولد في البناء وتربط ببصمة الأثر وتحتفظ بها كأثر تدقيق.",
      "توقيع الأثر (Signing) بأدوات كـSigstore/Cosign يثبت أن بصمة بعينها وقعها خطّك بهوية OIDC، ومصدر البناء (Provenance) شهادة موقعة تربط الأثر بمستودع والتزام وسير عمل وبانٍ. تحقق قبل النشر يرفض صورة غير موقعة أو مصدرها لا يطابق مستودعك وفرعك. SLSA إطار مستويات نضج من مصدر موثق لبناء معزول مقاوم للعبث؛ اصعد تدريجيًا بما يقلل خطرك الفعلي.",
    ],
    explanationEn: [
      "The supply chain is everything entering your artifact that you did not write: direct and transitive dependencies, pipeline actions, base image, build tools, even a compromised developer account merging malicious code. Famous attacks poisoned a dependency or build tool and distributed malware with apparently legitimate signing. Defense is neither blind trust nor rejecting all externals, but provable verification of what entered, who built it, and from what source.",
      "Pinning by digest makes a moving reference fixed: an action by full commit SHA not a v4 tag, a base image by digest not latest. Updating a pin is a scheduled PR reviewing the diff and testing, so what your pipeline executes never changes silently between runs. Pinning without scheduled updates freezes old vulnerabilities; stability and freshness together by process, not chance.",
      "An SBOM (software bill of materials) is a machine inventory of every package, version, and license inside the artifact in a standard format like SPDX or CycloneDX. Its value lands the day a new critical vulnerability drops: 'are we affected and where?' is answered by searching published artifact SBOMs in minutes, not excavating repositories for days. It is generated in the build, tied to the artifact digest, and kept as an audit artifact.",
      "Artifact signing with tools like Sigstore/Cosign proves a specific digest was signed by your pipeline under OIDC identity, and build provenance is a signed attestation tying the artifact to repository, commit, workflow, and builder. Pre-deployment verification rejects an unsigned image or one whose provenance does not match your repository and branch. SLSA is a maturity-level framework from documented provenance to isolated tamper-resistant builds; climb gradually by what reduces your actual risk.",
    ],
    sections: [
      {
        title: {
          ar: "تثبيت إجراءات وأساس ببصمة وتحديث مجدول",
          en: "Pinning actions and base by digest with scheduled updates",
        },
        paragraphs: {
          ar: [
            "كل uses في سير العمل ببصمة التزام كاملة وتعليق إصدار مقروء، وصورة أساس ببصمة، وتحديثات Dependabot أسبوعية تفتح طلبات ترفع البصمات بمراجعة فرق وفحوص. هكذا ما ينفذ اليوم معروف حرفيًا، وحداثته عملية مجدولة لا حركة وسم صامتة.",
            "إجراء طرف ثالث يعمل داخل خطك بصلاحياته؛ عامله كتبعية شيفرة: مصدر موثوق، صيانة نشطة، صلاحيات معلنة، وبديل رسمي مفضل عند توفره.",
          ],
          en: [
            "Every uses in the workflow carries a full commit SHA with a readable version comment, the base image a digest, and weekly Dependabot updates open PRs bumping digests with diff review and checks. What executes today is known literally, and its freshness is a scheduled process, not silent tag movement.",
            "A third-party action runs inside your pipeline with its permissions; treat it as a code dependency: trusted source, active maintenance, declared permissions, official alternative preferred when available.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "steps:\n  # بصمة التزام كاملة + تعليق إصدار؛ التحديث طلب مراجع\n  - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2\n  - uses: docker/build-push-action@ca052bb54ab2195c7f2471a7f8c1c1e0f0e0e0e0 # v6\n# صورة أساس مثبتة ببصمة في Dockerfile:\n# FROM node:22-bookworm-slim@sha256:1a2b3c...",
          explanation: {
            ar: "مراجع ثابتة حرفيًا وتحديثها قرار مراجع مجدول.",
            en: "Literally fixed references whose update is a scheduled reviewed decision.",
          },
          expectedOutput: "all actions pinned by SHA · dependabot weekly ✓",
        },
        table: {
          title: {
            ar: "قرار: أي حلقة سلسلة تقوّي أولًا؟",
            en: "Decision: which supply-chain link to strengthen first?",
          },
          headers: {
            ar: ["الحلقة", "الخطر", "التقوية", "الأولوية"],
            en: ["Link", "Risk", "Strengthening", "Priority"],
          },
          rows: [
            {
              cellsAr: [
                "إجراءات بوسم متحرك",
                "استبدال محتوى صامت بصلاحيات خط",
                "تثبيت ببصمة وتحديث مجدول",
                "فورية: رخيصة وحاسمة",
              ],
              cellsEn: [
                "Actions on moving tags",
                "Silent content replacement with pipeline permissions",
                "Pin by digest, scheduled updates",
                "Immediate: cheap and decisive",
              ],
            },
            {
              cellsAr: [
                "تبعيات بلا جرد",
                "ثغرة جديدة وسؤال متأثرون؟ بلا جواب",
                "SBOM مربوط ببصمة كل أثر",
                "عالية",
              ],
              cellsEn: [
                "Dependencies without inventory",
                "New vulnerability, 'affected?' unanswered",
                "SBOM tied to every artifact digest",
                "High",
              ],
            },
            {
              cellsAr: [
                "صورة غير موقعة",
                "نشر أثر لم يبنه خطّك",
                "توقيع OIDC وتحقق قبل نشر",
                "عالية",
              ],
              cellsEn: [
                "Unsigned image",
                "Deploying an artifact your pipeline did not build",
                "OIDC signing, verify before deploy",
                "High",
              ],
            },
            {
              cellsAr: [
                "بناء غير معزول",
                "عبث بمصدر بناء أو ذاكرة مشتركة",
                "بانٍ معزول ومصدر موثق SLSA أعلى",
                "تدريجية بحسب خطر",
              ],
              cellsEn: [
                "Non-isolated build",
                "Provenance or shared-cache tampering",
                "Isolated builder, higher SLSA provenance",
                "Gradual by risk",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "SBOM وتوقيع ومصدر بناء في خط واحد",
          en: "SBOM, signing, and provenance in one pipeline",
        },
        paragraphs: {
          ar: [
            "بعد بناء الصورة: توليد SBOM ورفعه أثرًا وربطه بالبصمة، توقيع الصورة بهوية OIDC للخط بلا مفتاح مخزن، وإصدار شهادة مصدر بناء تربط بصمة بمستودع والتزام وسير عمل. كلها آلية في نفس التشغيل فلا تنسى خطوة يدوية عند إصدار مستعجل.",
            "احتفظ بـSBOM وشهادات آثار منشورة مدة تدقيق معلنة؛ قيمتها عند ثغرة مستقبلية أو سؤال عميل امتثال بعد شهور من النشر.",
          ],
          en: [
            "After building the image: generate the SBOM, upload it as an artifact tied to the digest, sign the image under the pipeline's OIDC identity with no stored key, and issue a build provenance attestation tying digest to repository, commit, and workflow. All automated in the same run so no manual step is forgotten on a rushed release.",
            "Keep SBOMs and attestations of published artifacts for a declared audit period; their value arrives at a future vulnerability or a customer compliance question months after deployment.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "permissions: { contents: read, packages: write, id-token: write }\nsteps:\n  - uses: anchore/sbom-action@v0\n    with:\n      image: ghcr.io/sanad/store@${{ steps.push.outputs.digest }}\n      format: spdx-json\n  - uses: sigstore/cosign-installer@v3\n  - run: cosign sign --yes ghcr.io/sanad/store@${{ steps.push.outputs.digest }}\n  # مصدر بناء موقّع يربط بصمة بمستودع والتزام وسير عمل",
          explanation: {
            ar: "جرد مكونات وتوقيع بهوية خط بلا مفتاح مخزن ومصدر بناء موثق.",
            en: "Component inventory, pipeline-identity signing with no stored key, documented provenance.",
          },
          expectedOutput:
            "SBOM attached · image signed (OIDC) · provenance attested",
        },
      },
      {
        title: {
          ar: "تحقق قبل النشر: لا توقيع لا إنتاج",
          en: "Verify before deployment: no signature, no production",
        },
        paragraphs: {
          ar: [
            "بوابة تحقق في وظيفة النشر أو قبول عنقود تتحقق من توقيع الصورة وهوية الموقع ومصدر بنائها يطابق مستودعنا وسير عملنا وفرعنا، وترفض غير ذلك قبل أي حركة. تحقق بعد النشر توثيق؛ تحقق قبله حماية. سياسة قبول (Admission Policy) في العنقود تفرضها حتى لو تجاوز أحدهم خط الأنابيب.",
            "اختبر الرفض صراحة: صورة غير موقعة أو موقعة بهوية أخرى يجب أن تفشل البوابة في تجريبي، وإلا فسياسة تحقق شكلية لا تحمي.",
          ],
          en: [
            "A verification gate in the deploy job or cluster admission verifies the image signature, signer identity, and build provenance matching our repository, workflow, and branch, rejecting anything else before any traffic. Verification after deployment is documentation; before it is protection. A cluster admission policy enforces it even if someone bypasses the pipeline.",
            "Test rejection explicitly: an unsigned image or one signed by another identity must fail the gate in staging, or the verification policy is decorative, not protective.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقق توقيع وهوية موقع قبل أي نشر\ncosign verify ghcr.io/sanad/store@sha256:9f2c1ab \\\n  --certificate-identity-regexp 'github.com/sanad/store/.github/workflows/.*' \\\n  --certificate-oidc-issuer https://token.actions.githubusercontent.com\n# فشل التحقق = لا نشر، مهما كان وسم الصورة مقنعًا",
          explanation: {
            ar: "هوية موقع ومصدر بناء يطابقان مستودعنا أو رفض فوري.",
            en: "Signer identity and provenance matching our repository, or immediate rejection.",
          },
          expectedOutput:
            "Verification for ghcr.io/sanad/store@sha256:9f2c… — OK",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: توقيع بلا تحقق زينة",
            en: "Security: signing without verification is decoration",
          },
          body: {
            ar: "قيمة التوقيع والمصدر في بوابة ترفض غير المطابق قبل النشر وتختبر رفضها صراحة. شهادات تولد ولا يتحقق منها أحد طمأنينة ورقية.",
            en: "The value of signing and provenance is a gate rejecting non-matching artifacts before deployment, with rejection explicitly tested. Attestations generated and verified by nobody are paper reassurance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تثبيت ببصمة بلا تحديث مجدول",
          en: "Mistake: digest pinning without scheduled updates",
        },
        body: {
          ar: "ثبات يجمد ثغرات وإجراءات مهجورة؛ تحديث أسبوعي بطلبات مراجعة يجمع ثباتًا وحداثة.",
          en: "Stability freezes vulnerabilities and abandoned actions; weekly reviewed update PRs combine stability with freshness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SBOM يولد ولا يربط ببصمة أثر",
          en: "Mistake: an SBOM generated but not tied to the artifact digest",
        },
        body: {
          ar: "جرد لا يعرف لأي صورة ينتمي لا يجيب سؤال تأثر عند ثغرة؛ اربطه ببصمة واحتفظ به مدة تدقيق.",
          en: "An inventory not knowing which image it belongs to cannot answer impact at vulnerability time; tie it to the digest and keep it for the audit period.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تحقق توقيع بعد النشر أو بلا هوية موقع",
          en: "Mistake: signature verification after deployment or without signer identity",
        },
        body: {
          ar: "أي توقيع من أي هوية لا يثبت أن خطّك بنى؛ تحقق قبل نشر من توقيع وهوية ومصدر مطابقين.",
          en: "Any signature from any identity does not prove your pipeline built it; verify signature, identity, and provenance matching before deployment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دقق سلسلة إمداد خطك",
          en: "Exercise: audit your pipeline supply chain",
        },
        prompt: {
          ar: "افحص سير عمل متجر: إجراءات بوسوم متحركة؟ صورة أساس بـlatest؟ تبعيات بلا SBOM؟ صورة غير موقعة؟ رتب إصلاحات بأولوية خطر وكلفة.",
          en: "Inspect a store workflow: actions on moving tags? Base image on latest? Dependencies without SBOM? Unsigned image? Order fixes by risk and cost.",
        },
        requirements: {
          ar: [
            "تثبيت بصمات وتحديث مجدول أولًا لرخضه وحسمه.",
            "تحقق قبل نشر لا توقيع وحده.",
          ],
          en: [
            "Digest pinning with scheduled updates first for cheap decisiveness.",
            "Verification before deployment, not signing alone.",
          ],
        },
        hint: {
          ar: "ابدأ بما ينفذ بصلاحيات خطك ويتغير صامتًا: إجراءات وأساس.",
          en: "Start with what executes with pipeline permissions and changes silently: actions and base.",
        },
        solution: {
          language: "text",
          code: "1) تثبيت إجراءات وأساس ببصمة + Dependabot أسبوعي.\n2) SBOM مربوط ببصمة كل صورة واحتفاظ تدقيق.\n3) توقيع OIDC ومصدر بناء + بوابة تحقق قبل نشر تختبر رفضها.\n4) تقييم SLSA وخطة عزل بانٍ تدريجية.",
          explanation: {
            ar: "أولوية بخطر وكلفة: ثبات فوري ثم جرد ثم توقيع متحقق ثم نضج.",
            en: "Priority by risk and cost: immediate pinning, then inventory, then verified signing, then maturity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أجب سؤال ثغرة حرجة بـSBOM",
          en: "Exercise: answer a critical-vulnerability question with SBOM",
        },
        prompt: {
          ar: "ثغرة حرجة في حزمة تشفير أعلنت اليوم. اشرح كيف يجيب SBOM مربوط ببصمات منشورة خلال دقائق: هل نتأثر، أي بيئات، وما خطة إعادة بناء ونشر؟",
          en: "A critical vulnerability in a crypto package was announced today. Explain how digest-tied SBOMs answer within minutes: are we affected, which environments, and what rebuild/redeploy plan?",
        },
        requirements: {
          ar: [
            "بحث قوائم آثار منشورة لا حفر مستودعات.",
            "إعادة بناء وتوقيع وتحقق ونشر كناري كأي إصدار.",
          ],
          en: [
            "Search published artifact SBOMs, not excavate repositories.",
            "Rebuild, sign, verify, canary deploy like any release.",
          ],
        },
        hint: {
          ar: "الجرد المربوط ببصمة يحول سؤال تأثر لبحث آلي فوري.",
          en: "Digest-tied inventory turns the impact question into an instant automated search.",
        },
        solution: {
          language: "text",
          code: "بحث SBOM آثار إنتاج وتجريبي عن الحزمة وإصدارها المتأثر.\nمتأثر إنتاج؟ تحديث تبعية أو أساس، إعادة بناء وتوقيع وSBOM جديد.\nنشر كناري بمقاييس وتراجع جاهز، وتوثيق زمن استجابة للتدقيق.",
          explanation: {
            ar: "جرد جاهز قبل الأزمة هو الفرق بين دقائق بحث وأيام حفر.",
            en: "Inventory ready before the crisis is the difference between minutes of search and days of excavation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة إمدادك كل ما لم تكتبه ويدخل أثرك بصلاحياته.",
      "تثبيت ببصمة وتحديث مجدول مراجع: ثبات وحداثة معًا.",
      "SBOM مربوط ببصمة يجيب سؤال تأثر بثغرة في دقائق.",
      "توقيع ومصدر بناء بهوية خط، وتحقق رافض قبل النشر.",
      "SLSA سلّم نضج يصعد بحسب خطر فعلي لا شعار امتثال.",
    ],
    takeawaysEn: [
      "Your supply chain is everything you did not write entering your artifact with its privileges.",
      "Digest pinning with scheduled reviewed updates: stability and freshness together.",
      "Digest-tied SBOM answers vulnerability impact in minutes.",
      "Signing and provenance under pipeline identity, with rejecting verification before deployment.",
      "SLSA is a maturity ladder climbed by actual risk, not a compliance slogan.",
    ],
    glossary: [
      {
        term: "SBOM",
        definition: {
          ar: "قائمة مكونات: جرد آلي بحزم أثر وإصداراتها وتراخيصها.",
          en: "Machine inventory of an artifact's packages, versions, licenses.",
        },
      },
      {
        term: "Signing",
        definition: {
          ar: "توقيع: إثبات تشفيري أن بصمة وقعها خط بهوية معروفة.",
          en: "Cryptographic proof a digest was signed by a known pipeline identity.",
        },
      },
      {
        term: "Provenance",
        definition: {
          ar: "مصدر بناء: شهادة موقعة تربط أثرًا بمستودع والتزام وبانٍ.",
          en: "Signed attestation tying artifact to repository, commit, builder.",
        },
      },
      {
        term: "Pinning",
        definition: {
          ar: "تثبيت: مرجع ببصمة ثابتة بدل وسم متحرك.",
          en: "Reference by fixed digest instead of a moving tag.",
        },
      },
      {
        term: "SLSA",
        definition: {
          ar: "إطار مستويات نضج أمن سلسلة إمداد ومصدر بناء.",
          en: "Supply-chain and provenance maturity-level framework.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Supply chain security (summary)\n# pin actions/base by digest + scheduled reviewed updates\n# SBOM tied to digest · sign (OIDC) + provenance attestation\n# verify signer+provenance BEFORE deploy, test rejection",
    quiz: [
      {
        questionAr: "إجراء بوسم v4 في خط إنتاج. الخطر الجوهري؟",
        questionEn:
          "An action on a v4 tag in a production pipeline. Core risk?",
        optionsAr: [
          "بطء تنزيل",
          "اسم قصير مربك",
          "لا خطر؛ الوسوم ثابتة بطبيعتها",
          "محتوى الوسم قد يستبدل صامتًا فينفذ خطّك شيفرة لم تراجعها",
        ],
        optionsEn: [
          "Slow download",
          "Confusing short name",
          "No risk; tags are inherently fixed",
          "Tag content can be silently replaced, executing code you never reviewed",
        ],
        answer: 3,
        explanationAr:
          "وسم متحرك مرجع غير ثابت؛ بصمة التزام كاملة وتحديث مراجع مجدول هو الحل.",
        explanationEn:
          "A moving tag is an unfixed reference; full commit SHA with scheduled reviewed updates is the fix.",
      },
      {
        questionAr: "قيمة SBOM يوم إعلان ثغرة حرجة؟",
        questionEn: "SBOM value the day a critical vulnerability is announced?",
        optionsAr: [
          "بحث فوري في جرد آثار منشورة يجيب هل نتأثر وأين بدقائق",
          "زينة امتثال فقط",
          "يصلح الثغرة آليًا",
          "يغني عن تحديث تبعيات",
        ],
        optionsEn: [
          "Instant search of published artifact inventories answers affected-and-where in minutes",
          "Compliance decoration only",
          "It fixes the vulnerability automatically",
          "It replaces dependency updates",
        ],
        answer: 0,
        explanationAr:
          "جرد مربوط ببصمات يحول سؤال تأثر من حفر أيام لبحث دقائق.",
        explanationEn:
          "Digest-tied inventory turns the impact question from days of excavation into minutes of search.",
      },
      {
        questionAr: "صورة موقعة بهوية مجهولة اجتازت بوابة توقيع فقط. العلة؟",
        questionEn:
          "An image signed by an unknown identity passed a signature-only gate. The flaw?",
        optionsAr: [
          "لا علة؛ أي توقيع يكفي",
          "التحقق يجب أن يطابق هوية موقع ومصدر بناء مستودعنا وسير عملنا قبل النشر",
          "التوقيع يجب أن يكون أطول",
          "الصورة تحتاج وسم latest",
        ],
        optionsEn: [
          "No flaw; any signature suffices",
          "Verification must match signer identity and provenance to our repository and workflow before deployment",
          "The signature must be longer",
          "The image needs a latest tag",
        ],
        answer: 1,
        explanationAr: "توقيع بلا هوية متوقعة يثبت أن أحدًا وقع لا أن خطّك بنى.",
        explanationEn:
          "A signature without expected identity proves someone signed, not that your pipeline built it.",
      },
      {
        questionAr: "تثبيت كل شيء ببصمة منذ سنتين بلا تحديث. الحكم؟",
        questionEn:
          "Everything pinned by digest for two years without updates. Verdict?",
        optionsAr: [
          "أمان مثالي بالثبات",
          "يجب العودة لوسوم متحركة",
          "ثبات يجمد ثغرات؛ تحديث مجدول بطلبات مراجعة يجمع ثباتًا وحداثة",
          "التثبيت يلغي الحاجة لمسح",
        ],
        optionsEn: [
          "Perfect security through stability",
          "Return to moving tags",
          "Stability freezing vulnerabilities; scheduled reviewed updates combine stability with freshness",
          "Pinning eliminates scanning need",
        ],
        answer: 2,
        explanationAr:
          "الثبات بلا حداثة دين أمني متراكم؛ العملية المجدولة المراجعة هي الحل.",
        explanationEn:
          "Stability without freshness is accumulated security debt; scheduled reviewed process is the answer.",
      },
    ],
  },
  {
    slug: "monorepo-and-matrix-pipelines",
    titleAr:
      "خطوط المستودع الأحادي والمصفوفات (Monorepo & Matrix Pipelines): متأثر فقط وإعادة استخدام بلا نسخ",
    titleEn:
      "Monorepo and matrix pipelines: affected-only runs and reuse without copying",
    summaryAr:
      "حين يكبر المستودع لخدمات وحزم كثيرة، تشغيل كل شيء لكل تغيير يحرق زمنًا ومالًا، ونسخ سير عمل لكل خدمة يصنع انحرافًا. هذا الدرس يبني خطوط مستودع أحادي ذكية: كشف متأثر (Affected) بمسارات واعتماديات، مصفوفات (Matrix) منظمة، وسير عمل قابل لإعادة الاستخدام (Reusable Workflows) وإجراءات مركبة (Composite Actions).",
    summaryEn:
      "When a repository grows to many services and packages, running everything for every change burns time and money, and copying a workflow per service creates drift. This lesson builds smart monorepo pipelines: affected detection by paths and dependencies, organized matrices, and reusable workflows with composite actions.",
    duration: "55 دقيقة",
    source:
      "https://docs.github.com/en/actions/using-workflows/reusing-workflows",
    prerequisitesAr: [
      "سير عمل ووظائف وخطوات من درس خط الأنابيب ككود.",
      "فكرة حزم وخدمات متعددة في مستودع واحد.",
    ],
    prerequisitesEn: [
      "Workflows, jobs, and steps from the pipeline-as-code lesson.",
      "Multiple packages and services in one repository.",
    ],
    objectivesAr: [
      "كشف خدمات وحزم متأثرة بتغيير بمسارات ورسم اعتماديات.",
      "تصميم مصفوفة (Matrix) اختبار إصدارات وأنظمة بلا انفجار تركيبات.",
      "استخراج سير عمل قابل لإعادة استخدام وإجراء مركب بمدخلات وأسرار منضبطة.",
      "تخزين مؤقت وتوازٍ بحسب خدمة لزمن تغذية راجعة ثابت مع النمو.",
      "حراسة بوابات مطلوبة ديناميكية لا تحجب تغييرًا بفحص لا يعنيه.",
    ],
    objectivesEn: [
      "Detect services and packages affected by a change via paths and dependency graph.",
      "Design a test matrix of versions and operating systems without combination explosion.",
      "Extract reusable workflows and composite actions with disciplined inputs and secrets.",
      "Cache and parallelize per service for feedback time stable as you grow.",
      "Guard dynamic required checks that never block a change with an irrelevant check.",
    ],
    explanationAr: [
      "المستودع الأحادي (Monorepo) يجمع خدمات وحزمًا تشترك شيفرة وأدوات، ومكسبه تغيير ذري عبر حدود ومشاركة سهلة، وثمنه خط أنابيب يجب أن يفهم ما تأثر. تشغيل كل اختبارات كل الخدمات لكل تغيير وثائق حرق دقائق وتغذية بطيئة تعلّم الفريق تجاهل CI. كشف المتأثر (Affected Detection) يبدأ بمسارات ملفات متغيرة ثم يتوسع برسم اعتماديات: حزمة مشتركة تغيرت فكل مستهلكيها متأثرون ولو لم تتغير ملفاتهم.",
      "المصفوفة (Matrix) تولد وظائف من تركيبات أبعاد: إصدارات Node وأنظمة تشغيل وحزم. قوتها تغطية توافق واسعة، وخطرها انفجار تركيبات يضرب الزمن والتكلفة: ثلاثة إصدارات وثلاثة أنظمة وعشر حزم مئتان وسبعون وظيفة. صمم بمصفوفة مقصودة: تركيبات مدعومة فعلًا، استبعاد غير المدعوم، وتشغيل شامل ليلي ومختصر في طلب الدمج.",
      "إعادة الاستخدام مستويان: إجراء مركب (Composite Action) يجمع خطوات متكررة كإعداد بيئة وتثبيت، وسير عمل قابل لإعادة الاستخدام (Reusable Workflow) يجمع وظائف كاملة بمدخلات ومخرجات وأسرار معلنة تستدعيه مستودعات أو خدمات. نسخ YAML بين عشر خدمات يضمن انحراف بواباتها؛ مصدر واحد موسّع بمراجعة يجعل تحسين بوابة يصل الجميع دفعة واحدة وبخطر واحد يراجع جيدًا.",
      "بوابات مطلوبة ديناميكية فخ شائع: فحص خدمة لم تتأثر لم يعمل فيبقى طلب الدمج منتظرًا فحصًا لن يأتي أبدًا. الحل وظيفة بوابة جامعة تعمل دائمًا وتتحقق من نتائج المتأثر فقط، أو قواعد حماية تفهم تخطي وظائف مشروطة. خط ذكي لا يحجب تغييرًا بفحص لا يعنيه ولا يمرر متأثرًا بلا فحص.",
    ],
    explanationEn: [
      "A monorepo gathers services and packages sharing code and tools; its gain is atomic cross-boundary change and easy sharing, its price a pipeline that must understand what is affected. Running every service's tests for a docs change burns minutes and slow feedback teaches the team to ignore CI. Affected detection starts with changed file paths then expands via the dependency graph: a shared package changed means all its consumers are affected even if their files did not change.",
      "A matrix generates jobs from dimension combinations: Node versions, operating systems, packages. Its strength is broad compatibility coverage; its danger is combination explosion hitting time and cost: three versions, three systems, ten packages is 270 jobs. Design an intentional matrix: actually supported combinations, exclude unsupported, full run nightly and reduced on PRs.",
      "Reuse has two levels: a composite action bundles repeated steps like environment setup and install, and a reusable workflow bundles whole jobs with declared inputs, outputs, and secrets called by repositories or services. Copying YAML across ten services guarantees gate drift; one versioned reviewed source makes a gate improvement reach everyone at once, with one risk reviewed well.",
      "Dynamic required checks are a common trap: an unaffected service's check never ran, so the PR waits forever for a check that will never come. The solution is an always-running gate job verifying only affected results, or protection rules understanding skipped conditional jobs. A smart pipeline never blocks a change with an irrelevant check and never passes an affected one unchecked.",
    ],
    sections: [
      {
        title: {
          ar: "كشف متأثر بمسارات واعتماديات",
          en: "Affected detection by paths and dependencies",
        },
        paragraphs: {
          ar: [
            "وظيفة كشف أولى تحسب ملفات متغيرة وترسم خدمات متأثرة مباشرة ومستهلكي حزم مشتركة متغيرة، وتخرج مصفوفة ديناميكية لوظائف اختبار وبناء لكل متأثر فقط. تغيير وثائق لا يشغل شيئًا ثقيلًا، وتغيير حزمة مصادقة مشتركة يشغل كل مستهلكيها ولو لم يمس ملفاتهم.",
            "أدوات مستودع أحادي كـNx وTurborepo تحسب رسم اعتماديات وذاكرة مهام بعيدة تعيد نتائج مهام لم تتغير مدخلاتها. فهم المبدأ قبل الأداة: مدخلات محددة بدقة تعني ذاكرة آمنة، ومدخل منسي يعني نتيجة قديمة خضراء كاذبة.",
          ],
          en: [
            "A first detection job computes changed files and maps directly affected services plus consumers of changed shared packages, outputting a dynamic matrix of test and build jobs for affected only. A docs change runs nothing heavy; a shared auth package change runs all its consumers even though their files were untouched.",
            "Monorepo tools like Nx and Turborepo compute the dependency graph and remote task cache reusing results whose inputs did not change. Understand the principle before the tool: precisely declared inputs mean safe cache; a forgotten input means a false-green stale result.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  affected:\n    runs-on: ubuntu-latest\n    outputs: { services: "${{ steps.detect.outputs.services }}" }\n    steps:\n      - uses: actions/checkout@v4\n        with: { fetch-depth: 0 }\n      - id: detect\n        run: node scripts/affected.js >> "$GITHUB_OUTPUT"\n  test:\n    needs: affected\n    if: needs.affected.outputs.services != \'[]\'\n    strategy:\n      matrix: { service: "${{ fromJSON(needs.affected.outputs.services) }}" }\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm test --workspace=${{ matrix.service }}',
          explanation: {
            ar: "كشف متأثر يولد مصفوفة اختبار ديناميكية للمتأثر فقط.",
            en: "Affected detection generating a dynamic test matrix for affected services only.",
          },
          expectedOutput:
            "changed: packages/auth → affected: [store, admin, api]",
        },
        table: {
          title: {
            ar: "قرار: تشغيل كامل أم متأثر أم ليلي؟",
            en: "Decision: full run, affected run, or nightly?",
          },
          headers: {
            ar: ["التغيير", "التشغيل", "لماذا", "البوابة"],
            en: ["Change", "Run", "Why", "Gate"],
          },
          rows: [
            {
              cellsAr: [
                "وثائق فقط",
                "فحص روابط وتنسيق",
                "لا شيفرة تأثرت",
                "بوابة جامعة خضراء",
              ],
              cellsEn: [
                "Docs only",
                "Link and format check",
                "No code affected",
                "Green aggregate gate",
              ],
            },
            {
              cellsAr: [
                "خدمة واحدة",
                "متأثر ومستهلكوها",
                "تغذية سريعة مركزة",
                "فحوص متأثر مطلوبة",
              ],
              cellsEn: [
                "One service",
                "Affected plus consumers",
                "Fast focused feedback",
                "Affected checks required",
              ],
            },
            {
              cellsAr: [
                "حزمة مشتركة حرجة",
                "كل مستهلكيها",
                "أثر عابر واسع",
                "مصفوفة مستهلكين كاملة",
              ],
              cellsEn: [
                "Critical shared package",
                "All its consumers",
                "Wide transitive impact",
                "Full consumer matrix",
              ],
            },
            {
              cellsAr: [
                "توافق إصدارات واسع",
                "مصفوفة ليلية شاملة",
                "كلفة عالية وبطء",
                "تقرير صباحي وتذكرة كسر",
              ],
              cellsEn: [
                "Wide version compatibility",
                "Full nightly matrix",
                "High cost and slowness",
                "Morning report and breakage ticket",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مصفوفة مقصودة بلا انفجار تركيبات",
          en: "An intentional matrix without combination explosion",
        },
        paragraphs: {
          ar: [
            "مصفوفة طلب دمج مختصرة: إصدار مدعوم رئيسي ونظام إنتاج فعلي، ومصفوفة ليلية شاملة لإصدارات وأنظمة مدعومة كلها مع استبعاد تركيبات غير مدعومة صراحة. فشل تركيبة واحدة لا يلغي الباقي عند جمع أدلة توافق، لكن بوابة الدمج تفشل بأي تركيبة مدعومة مكسورة.",
            "راجع مصفوفة عند تغير دعم إصدار: تركيبة لم تعد مدعومة تحذف، وجديدة تضاف قبل إعلان دعمها لا بعد شكوى مستخدم.",
          ],
          en: [
            "A reduced PR matrix: main supported version and actual production OS; a comprehensive nightly matrix of all supported versions and systems with unsupported combinations explicitly excluded. One combination failing does not cancel the rest when gathering compatibility evidence, but the merge gate fails on any broken supported combination.",
            "Review the matrix when version support changes: an unsupported combination is removed, a new one added before announcing its support, not after a user complaint.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "strategy:\n  fail-fast: false\n  matrix:\n    node: [20, 22]\n    os: [ubuntu-latest, windows-latest]\n    exclude:\n      - { node: 20, os: windows-latest }  # غير مدعومة معلنة\n# طلب دمج: node 22 + ubuntu فقط · ليلي: المصفوفة كاملة",
          explanation: {
            ar: "تركيبات مدعومة معلنة واستبعاد صريح ومختصر طلب وشامل ليلي.",
            en: "Declared supported combinations, explicit exclusion, reduced PR and full nightly.",
          },
          expectedOutput: "matrix: 3 combinations ✓ (nightly full: 8)",
        },
      },
      {
        title: {
          ar: "سير عمل قابل لإعادة استخدام بلا نسخ منحرف",
          en: "Reusable workflow without drifting copies",
        },
        paragraphs: {
          ar: [
            "سير عمل مركزي يعرّف بوابات خدمة قياسية — فحص واختبار وبناء صورة ومسح — بمدخلات اسم خدمة ومسارها وأسرار معلنة بالاسم لا وراثة شاملة. كل خدمة تستدعيه بسطور قليلة وبنسخة مثبتة، وتحسين بوابة مركزية يصل الجميع بطلب مراجع واحد وترقية نسخ متدرجة.",
            "أسرار سير عمل قابل لإعادة استخدام تمرر بالاسم وبأقل قدر؛ وراثة كل الأسرار (secrets: inherit) راحة توسع سطح تسرب لكل مستدعٍ. مدخلات نصية حرة تعامل كبيانات غير موثوقة لا تلصق في أوامر.",
          ],
          en: [
            "A central workflow defines standard service gates—check, test, image build, scan—with inputs for service name and path and secrets declared by name, not blanket inheritance. Each service calls it in a few lines at a pinned version, and a central gate improvement reaches everyone via one reviewed PR and gradual version upgrades.",
            "Reusable workflow secrets pass by name and least amount; inheriting all secrets is convenience widening leak surface to every caller. Free-text inputs are treated as untrusted data, never pasted into commands.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/workflows/service-ci.yml — قابل لإعادة الاستخدام\non:\n  workflow_call:\n    inputs:\n      service: { type: string, required: true }\n    secrets:\n      registry-token: { required: true }\njobs:\n  gates:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm test --workspace=${{ inputs.service }}\n# استدعاء خدمة: uses: ./.github/workflows/service-ci.yml",
          explanation: {
            ar: "بوابات مركزية واحدة بمدخلات وأسرار معلنة تستدعيها كل خدمة.",
            en: "One central gate set with declared inputs and secrets every service calls.",
          },
          expectedOutput: "store/admin/api all call service-ci@v3 ✓",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بوابة مطلوبة تنتظر فحصًا لن يعمل",
            en: "Warning: a required check waiting for a job that will never run",
          },
          body: {
            ar: "فحص مشروط متخطى قد يبقي طلب دمج محجوبًا للأبد إن كان مطلوبًا بالاسم. وظيفة بوابة جامعة تعمل دائمًا وتتحقق من نتائج المتأثر تحل الفخ دون إضعاف البوابات.",
            en: "A skipped conditional check can block a PR forever if required by name. An always-running aggregate gate job verifying affected results solves the trap without weakening gates.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسارات فقط بلا رسم اعتماديات",
          en: "Mistake: paths only without a dependency graph",
        },
        body: {
          ar: "حزمة مشتركة تغيرت ومستهلكوها لم يختبروا لأن ملفاتهم لم تتغير؛ متأثر يعني مباشرًا وعابرًا بالاعتماديات.",
          en: "A shared package changed and its consumers were not tested because their files did not change; affected means direct and transitive via dependencies.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفة كل تركيبة ممكنة في كل طلب",
          en: "Mistake: every possible matrix combination on every PR",
        },
        body: {
          ar: "مئات وظائف تحرق زمنًا ومالًا وتخفي فشلًا حقيقيًا في ضجيج؛ مختصر طلب وشامل ليلي بتركيبات مدعومة معلنة.",
          en: "Hundreds of jobs burn time and money and hide real failure in noise; reduced PR and full nightly with declared supported combinations.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: وراثة كل الأسرار لسير عمل معاد استخدامه",
          en: "Mistake: inheriting all secrets into a reusable workflow",
        },
        body: {
          ar: "كل مستدعٍ يصل أسرارًا لا يحتاجها فيتسع سطح التسرب؛ أسرار بالاسم وبأقل قدر لكل استدعاء.",
          en: "Every caller reaches secrets it does not need, widening leak surface; secrets by name and least amount per call.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب متأثرين بتغيير حزمة",
          en: "Exercise: compute affected by a package change",
        },
        prompt: {
          ar: "مستودع فيه حزمة auth يستخدمها store وadmin، وحزمة ui يستخدمها store فقط، وخدمة reports مستقلة. تغيير في auth وآخر في وثائق: ما الذي يعمل في كل حالة ولماذا؟",
          en: "A repo has an auth package used by store and admin, a ui package used by store only, and an independent reports service. A change in auth and another in docs: what runs in each case and why?",
        },
        requirements: {
          ar: [
            "مستهلكون عابرون ضمن المتأثر.",
            "بوابة جامعة خضراء لتغيير وثائق بلا حجب.",
          ],
          en: [
            "Transitive consumers included in affected.",
            "Green aggregate gate for docs change without blocking.",
          ],
        },
        hint: {
          ar: "متأثر يسير عكس أسهم الاعتماد من الحزمة لمستهلكيها.",
          en: "Affected walks dependency arrows backward from package to consumers.",
        },
        solution: {
          language: "text",
          code: "تغيير auth: اختبار auth + store + admin (مستهلكان)، لا reports ولا ui وحدها.\nتغيير وثائق: فحص روابط وتنسيق وبوابة جامعة خضراء، لا اختبارات خدمات.",
          explanation: {
            ar: "رسم اعتماديات يحول تغييرًا محليًا لمتأثرين حقيقيين بدقة.",
            en: "The dependency graph turns a local change into precisely real affected sets.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قلّص مصفوفة منفجرة",
          en: "Exercise: shrink an exploded matrix",
        },
        prompt: {
          ar: "مصفوفة ٤ إصدارات و٣ أنظمة و٨ حزم تعمل كاملة في كل طلب دمج. أعد تصميمها مختصر طلب وشامل ليلي بتركيبات مدعومة واستبعادات معلنة واحسب الوظائف.",
          en: "A matrix of 4 versions, 3 systems, 8 packages runs fully on every PR. Redesign it reduced-PR and full-nightly with supported combinations and declared exclusions, and count jobs.",
        },
        requirements: {
          ar: [
            "حساب وظائف قبل وبعد.",
            "بوابة دمج تفشل بأي تركيبة مدعومة مكسورة في المختصر.",
          ],
          en: [
            "Job counts before and after.",
            "Merge gate fails on any broken supported combination in the reduced set.",
          ],
        },
        hint: {
          ar: "طلب الدمج يحتاج إثبات توافق رئيسي؛ الشمول الليلي يكشف الباقي قبل إصدار.",
          en: "PR needs main compatibility proof; nightly comprehensiveness reveals the rest before release.",
        },
        solution: {
          language: "text",
          code: "قبل: 4×3×8=96 وظيفة كل طلب.\nطلب: إصدار رئيسي ونظام إنتاج ومتأثر فقط (نحو 8 كحد أقصى).\nليلي: تركيبات مدعومة معلنة باستبعاد غير المدعوم (نحو 64) وتقرير صباحي.",
          explanation: {
            ar: "مصفوفة مقصودة بزمن طلب سريع وتغطية ليلية واسعة.",
            en: "An intentional matrix with fast PR time and wide nightly coverage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متأثر بمسارات ورسم اعتماديات: مباشر وعابر معًا.",
      "مصفوفة مقصودة: مختصر طلب وشامل ليلي وتركيبات مدعومة معلنة.",
      "سير عمل قابل لإعادة استخدام يمنع انحراف بوابات منسوخة.",
      "أسرار بالاسم وبأقل قدر، لا وراثة شاملة مريحة.",
      "بوابة جامعة دائمة تمنع حجب فحص متخطى بلا إضعاف بوابات.",
    ],
    takeawaysEn: [
      "Affected by paths and dependency graph: direct and transitive together.",
      "Intentional matrix: reduced PR, full nightly, declared supported combinations.",
      "Reusable workflows prevent copied-gate drift.",
      "Secrets by name and least amount, not convenient blanket inheritance.",
      "An always-running aggregate gate prevents skipped-check blocking without weakening gates.",
    ],
    glossary: [
      {
        term: "Monorepo",
        definition: {
          ar: "مستودع أحادي: خدمات وحزم كثيرة تشترك شيفرة وأدوات.",
          en: "Many services and packages sharing code and tools.",
        },
      },
      {
        term: "Affected detection",
        definition: {
          ar: "كشف متأثر: حساب ما تغير مباشرة وعبر اعتماديات.",
          en: "Computing what changed directly and via dependencies.",
        },
      },
      {
        term: "Matrix",
        definition: {
          ar: "مصفوفة: وظائف مولدة من تركيبات أبعاد كإصدار ونظام.",
          en: "Jobs generated from dimension combinations like version and OS.",
        },
      },
      {
        term: "Reusable workflow",
        definition: {
          ar: "سير عمل معاد استخدامه: وظائف مركزية تستدعى بمدخلات معلنة.",
          en: "Central jobs called with declared inputs.",
        },
      },
      {
        term: "Composite action",
        definition: {
          ar: "إجراء مركب: خطوات متكررة مجمعة في مكوّن واحد.",
          en: "Repeated steps bundled into one component.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Monorepo & matrix pipelines (summary)\n# affected = changed paths + dependency-graph consumers\n# matrix: reduced on PR, full nightly, supported combos only\n# reusable workflow/composite action, secrets by name, aggregate gate",
    quiz: [
      {
        questionAr:
          "حزمة مصادقة مشتركة تغيرت وملفات مستهلكيها لم تتغير. من يختبر؟",
        questionEn:
          "A shared auth package changed; consumers' files did not. Who tests?",
        optionsAr: [
          "الحزمة وكل مستهلكيها عبر رسم الاعتماديات",
          "الحزمة وحدها",
          "لا أحد حتى تتغير ملفاتهم",
          "كل المستودع دائمًا بلا تمييز",
        ],
        optionsEn: [
          "The package and all its consumers via the dependency graph",
          "The package alone",
          "Nobody until their files change",
          "The whole repo always, indiscriminately",
        ],
        answer: 0,
        explanationAr:
          "متأثر عابر بالاعتماديات؛ مسارات ملفات وحدها تخفي كسر مستهلكين.",
        explanationEn:
          "Affected is transitive via dependencies; file paths alone hide consumer breakage.",
      },
      {
        questionAr: "طلب دمج محجوب بفحص مطلوب متخطى لم يعمل. الحل النظامي؟",
        questionEn:
          "A PR is blocked by a required skipped check that never ran. Systemic fix?",
        optionsAr: [
          "إلغاء حماية الفرع",
          "وظيفة بوابة جامعة تعمل دائمًا وتتحقق من نتائج المتأثر",
          "تشغيل كل شيء دائمًا",
          "دمج قسري بلا فحوص",
        ],
        optionsEn: [
          "Remove branch protection",
          "An always-running aggregate gate job verifying affected results",
          "Run everything always",
          "Force merge without checks",
        ],
        answer: 1,
        explanationAr:
          "بوابة جامعة دائمة تحل فخ المتخطى دون إضعاف فحوص المتأثر الفعلية.",
        explanationEn:
          "An always-running aggregate gate solves the skipped trap without weakening actual affected checks.",
      },
      {
        questionAr: "مصفوفة ٩٦ وظيفة في كل طلب دمج. إعادة التصميم الصحيحة؟",
        questionEn: "A 96-job matrix on every PR. Correct redesign?",
        optionsAr: [
          "حذف اختبار توافق كليًا",
          "مضاعفة المشغّلات فقط",
          "مختصر تركيبات مدعومة رئيسية للطلب وشامل ليلي باستبعادات معلنة",
          "تشغيلها عند الإصدار فقط",
        ],
        optionsEn: [
          "Delete compatibility testing entirely",
          "Only double the runners",
          "Reduced main supported combinations for PR, full nightly with declared exclusions",
          "Run it only at release",
        ],
        answer: 2,
        explanationAr:
          "مصفوفة مقصودة توازن تغذية طلب سريعة وتغطية ليلية واسعة قبل إصدار.",
        explanationEn:
          "An intentional matrix balances fast PR feedback with wide nightly coverage before release.",
      },
      {
        questionAr: "سير عمل معاد استخدامه يرث كل الأسرار راحة. الحكم؟",
        questionEn:
          "A reusable workflow inherits all secrets for convenience. Verdict?",
        optionsAr: [
          "ممارسة موصى بها",
          "آمن لأن الأسرار مخفية في سجلّات",
          "مطلوب لعمل إعادة الاستخدام",
          "سطح تسرب واسع؛ أسرار بالاسم وبأقل قدر لكل استدعاء",
        ],
        optionsEn: [
          "Recommended practice",
          "Safe because secrets are masked in logs",
          "Required for reuse to work",
          "Wide leak surface; secrets by name and least amount per call",
        ],
        answer: 3,
        explanationAr:
          "أقل امتياز ينطبق على إعادة الاستخدام: كل مستدعٍ بقدر حاجته فقط.",
        explanationEn:
          "Least privilege applies to reuse: every caller gets only what it needs.",
      },
    ],
  },
];
