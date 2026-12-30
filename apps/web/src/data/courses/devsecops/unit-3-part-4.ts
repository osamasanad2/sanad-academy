import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit3Part4Lessons: CourseLesson[] = [
  {
    slug: "capstone-secure-pipeline-sample-app",
    titleAr:
      "المشروع الختامي: أنبوب آمن كامل لتطبيق نموذجي من الصفر إلى الإنتاج",
    titleEn:
      "Capstone: A Complete Secure Pipeline for a Sample App, Zero to Production",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: تطبيق نموذجي بأنبوب آمن من نمذجة تهديدات وفحوص شيفرة وتبعيات وأسرار وبنية وصور، وبناء واحد محصّن، وSBOM وتوقيع Cosign وإثبات منشأ SLSA، وفحص ديناميكي، وقبول Kyverno وكشف Falco، وإدارة ثغرات وحوكمة واستجابة مجربة — بمعايير تقييم 100 نقطة وتقرير ثقة مستهلك.",
    summaryEn:
      "A capstone combining the whole course: a sample app with a secure pipeline from threat modeling and code, dependency, secrets, infrastructure, and image scanning, one hardened build, SBOM, Cosign signing, SLSA provenance, dynamic scanning, Kyverno admission, Falco detection, vulnerability management, governance, and drilled response — with a 100-point rubric and consumer trust report.",
    duration: "240 دقيقة",
    source: "https://slsa.dev/",
    prerequisitesAr: [
      "وحدات الكورس الثلاث ومشروعا الوحدتين الأولى والثانية.",
      "تطبيق نموذجي صغير تملكه وحساب GitHub وبيئة اختبار معزولة.",
    ],
    prerequisitesEn: [
      "All three course units and the unit-one and unit-two projects.",
      "A small sample app you own, a GitHub account, and an isolated test environment.",
    ],
    objectivesAr: [
      "تركيب منظومة DevSecOps كاملة على تطبيق واحد بلا حلقات مفقودة.",
      "إثبات كل طبقة بدليل واختبار منع سلبي موثق.",
      "نشر قطعة موقعة موثقة المنشأ والمكونات ببيئة محمية وقبول صارم.",
      "تشغيل كشف وإدارة ثغرات وحوكمة بإيقاع أسبوعي حقيقي.",
      "تقديم تقرير ثقة مستهلك وملف أعمال مهني قابل لتدقيق مستقل.",
    ],
    objectivesEn: [
      "Assemble a complete DevSecOps system on one app with no missing links.",
      "Prove each layer with evidence and a documented negative block test.",
      "Deploy a signed, provenance- and component-documented artifact behind protected environment and strict admission.",
      "Operate detection, vulnerability management, and governance on a real weekly rhythm.",
      "Present a consumer trust report and professional portfolio independently auditable.",
    ],
    explanationAr: [
      "المشروع الختامي ليس تجميع أدوات في أنبوب طويل بل إثبات منظومة: تطبيق نموذجي واحد يمر رحلة كاملة من فكرة لنموذج تهديدات، لشيفرة تفحص، لبناء واحد محصّن، لقطعة موقعة موثقة مكونات ومنشأ، لتشغيل محروس قبولًا وكشفًا، لحوكمة تقيس وتستجيب. كل طبقة بدليل واختبار منع، وكل فجوة معلنة بخطة — هذا ملف أعمال مهندس DevSecOps حقيقي لا شهادة حضور.",
      "اختر تطبيقًا صغيرًا ذا معنى: واجهة مهام بمصادقة وقاعدة بيانات وواجهة ويب بسيطة، ببنية IaC وصورة حاوية ونشر عنقود تعليمي أو بيئة اختبار معزولة. صغر التطبيق مقصود حتى يذهب جهدك لعمق المنظومة لا حجم ميزات، واكتمال الرحلة أهم من تعقيد منتج يبتلع المشروع.",
      "ومعيار التقييم 100 نقطة موزعة على طبقات وأدلة وصدق فجوات، لا على عدد أدوات مثبتة. مشروع بثمانين نقطة موثقة وفجوات معلنة بخطط أنضج مهنيًا من مئة مدعاة بلا اختبارات منع. قدمه كما تقدمه لعميل مؤسسي يدقق بأدواته: أوامر تحقق منشورة، هوية حرفية، وحدود صادقة لما تثبته منظومتك وما لا تثبته.",
    ],
    explanationEn: [
      "The capstone is not assembling tools in a long pipeline but proving a system: one sample app journeys fully from idea to threat model, scanned code, one hardened build, a signed artifact with documented components and provenance, runtime guarded by admission and detection, and governance measuring and responding. Each layer with evidence and a block test, each gap declared with a plan — a real DevSecOps engineer's portfolio, not an attendance certificate.",
      "Choose a small meaningful app: a tasks API with authentication, database, and simple web interface, with IaC infrastructure, a container image, and deployment to a learning cluster or isolated test environment. Smallness is deliberate so effort goes to system depth, not feature volume; journey completeness matters more than product complexity swallowing the project.",
      "The 100-point rubric distributes across layers, evidence, and gap honesty, not installed-tool count. An eighty-point documented project with declared gaps and plans is professionally maturer than a claimed hundred with no block tests. Present it as to an enterprise customer auditing with their tools: published verification commands, literal identity, and honest limits of what your system proves and does not.",
    ],
    sections: [
      {
        title: {
          ar: "المرحلة 1: تصميم ونمذجة وبوابات ما قبل بناء",
          en: "Stage 1: design, modeling, and pre-build gates",
        },
        paragraphs: {
          ar: [
            "ابدأ بصفحة نموذج تهديدات STRIDE لتطبيقك تبرر كل بوابة لاحقة، ثم أنبوب طلب سحب بأربع بوابات وحدة أولى مضافًا Checkov بنية: أسرار وSAST وتبعيات وبنية، بعتبات مدروسة وحماية فرع واختبارا منع سلبيان موثقان. خط أساس مقاس قبل إصلاح يجعل تحسنك قابلًا للإثبات من أول يوم.",
            "ملاحظة صدق: المشروع ينفذ على حسابك وبيئتك؛ الهياكل هنا موجهة والمخرجات توضيحية الشكل، وكل قيم أسرار مزيفة وبيئات اختبار تملكها فقط.",
          ],
          en: [
            "Start with a one-page STRIDE threat model for your app justifying every later gate, then a pull-request pipeline with unit-one's four gates plus Checkov infrastructure: secrets, SAST, dependencies, infrastructure, with considered thresholds, branch protection, and two documented negative block tests. A measured baseline before fixing makes improvement provable from day one.",
            "Honesty note: the project runs on your account and environment; skeletons here are guided with illustrative output, all secret values fake and test environments yours only.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# هيكل أنبوب ختامي — مراحل بصلاحيات دنيا وفصل وظائف\nname: capstone-secure-pipeline\non: [pull_request, push]\npermissions: {}\njobs:\n  gates:      # أسرار وSAST وتبعيات وبنية IaC\n    permissions: { contents: read, security-events: write }\n    runs-on: ubuntu-latest\n    steps: [{ uses: actions/checkout@v4 }]  # + بوابات الدروس\n  build:      # بناء واحد وصورة نحيفة غير جذرية وفحصها\n    needs: gates\n    permissions: { contents: read, packages: write }\n    runs-on: ubuntu-latest\n    steps: [{ uses: actions/checkout@v4 }]  # + بناء وفحص وSBOM",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صفر صلاحيات افتراضية ووظائف منفصلة. (2) بوابات ما قبل بناء بقراءة وتقارير. (3) بناء واحد بعد نجاح بوابات. هيكل يوسع بمراحل توقيع وتحقق ونشر في أقسام تالية. لم يُشغّل هنا؛ موجه لمشروعك.",
            en: "Line by line: (1) zero default permissions, separated jobs. (2) pre-build gates with read and reports. (3) one build after gates pass. The skeleton expands with sign, verify, and deploy stages next. Not run here; guided for your project.",
          },
          expectedOutput:
            "# مخرجات توضيحية: بوابات خضراء واختبارا منع موثقان\n# خط أساس قبل/بعد محفوظ تقاريره في المستودع",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تطبيق صغير ومنظومة كاملة",
            en: "Small app, complete system",
          },
          body: {
            ar: "قاوم تضخيم ميزات تطبيقك؛ عمق طبقات وأدلة واختبارات منع هو ما يقيمه المشروع ويراه صاحب عمل أو عميل.",
            en: "Resist inflating app features; layer depth, evidence, and block tests are what the project grades and employers or customers see.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 2: بناء موثوق وSBOM وتوقيع ومنشأ وديناميكي",
          en: "Stage 2: trusted build, SBOM, signing, provenance, dynamic",
        },
        paragraphs: {
          ar: [
            "بناء واحد محصّن بهوية OIDC وصلاحيات دنيا وإجراءات مثبتة بالبصمة ينتج صورة نحيفة غير جذرية ببصمة مصدرة، تفحص Trivy وتولد SBOM بصيغتين وتفحص نسخة مؤقتة ZAP أساسيًا، ثم توقيع Cosign بلا مفاتيح وإثبات منشأ SLSA وإرفاق SBOM شهادة — كلها للبصمة نفسها بعد نجاح فحوص. سلسلة ثقة وحدة ثانية كاملة على قطعة حقيقية من تطبيقك.",
            "ثلاثة اختبارات منع سلسلة موثقة إلزامية: معدل وغريب الهوية ومفقود إثبات، كلها مرفوضة قبل نشر. بلا رفض موثق سلسلتك ادعاء غير مختبر.",
          ],
          en: [
            "One hardened build with OIDC identity, least privilege, and SHA-pinned actions produces a slim non-root image with emitted digest, Trivy-scanned, SBOM-generated in both formats, ephemeral-copy ZAP-baseline scanned, then keyless Cosign signing, SLSA provenance, and SBOM attached as attestation — all for the same digest after scans pass. Unit two's complete trust chain on a real artifact from your app.",
            "Three documented chain block tests are mandatory: modified, foreign-identity, and provenance-missing, all rejected before deployment. Without documented rejection your chain is an untested claim.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# تحقق سلسلة ثقة قطعة ختامية — أوامر تقرير مستهلك\ncosign verify ghcr.io/org/capstone@sha256:<digest> \\\n  --certificate-identity-regexp "https://github.com/org/capstone/.github/workflows/release.yml@refs/heads/main" \\\n  --certificate-oidc-issuer "https://token.actions.githubusercontent.com"\ngh attestation verify oci://ghcr.io/org/capstone@sha256:<digest> --repo org/capstone\n# SBOM مرفقة شهادة موقعة تفحص بGrype عند كل تحديث قاعدة ثغرات',
          explanation: {
            ar: "شرح سطرًا سطرًا: تحقق توقيع هوية حرفية، تحقق إثبات منشأ مستودع متوقع، وSBOM مفحوصة دوريًا. أوامر ينفذها مدقق مستقل بنفسه من تقرير ثقتك. لم تُشغّل هنا؛ موجهة لمشروعك.",
            en: "Line by line: literal-identity signature verification, expected-repository provenance verification, and periodically scanned SBOM. Commands an independent auditor runs themselves from your trust report. Not run here; guided for your project.",
          },
          expectedOutput:
            "# مخرجات توضيحية: تحققان ناجحان وSBOM نظيفة عند عتبة\n# اختبارات منع ثلاث موثقة برفض قبل نشر",
        },
        callout: {
          kind: "security",
          title: {
            ar: "وقّع واثبت بعد فحوص لا قبلها",
            en: "Sign and attest after scans, not before",
          },
          body: {
            ar: "توقيع خلاصة فحوص ناجحة موثقة على بصمة واحدة، لا وعد مبكر يلتصق بقطعة مجهولة الحالة لاحقًا.",
            en: "Signing summarizes passed documented scans on one digest, not an early promise sticking to an artifact of later unknown state.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 3: نشر محروس وتشغيل وحوكمة واستجابة",
          en: "Stage 3: guarded deployment, runtime, governance, response",
        },
        paragraphs: {
          ar: [
            "نشر ببيئة محمية وموافقة وتحقق حرفي قبل تشغيل، وسياسات Kyverno قبول: مصدر موثوق وتوقيع وغير جذري وحدود موارد، وFalco كشف تشغيل بقواعد مضبوطة السياق وتنبيه مناوب، وإدارة ثغرات بSLA وتذاكر ولوحة مقاييس أسبوعية، وتمرين استجابة مكتبي حادث مكون مخترق موثق بفجوات ومهام. منظومة تعيش بإيقاع لا عرض تسليم ينطفئ بعده.",
            "تقرير ثقة مستهلك وملف أعمال يختم المشروع: رحلة قطعة من نموذج تهديدات لتشغيل محروس، أدلة واختبارات منع، أوامر تحقق مستقل، فجوات معلنة بخطط ومواعيد، وحدود صادقة. قدمه بثقة من يعرف أن مدققًا جادًا سيختبر كل ادعاء.",
          ],
          en: [
            "Deployment behind protected environment, approval, and literal verification before running; Kyverno admission policies: trusted source, signature, non-root, resource limits; Falco runtime detection with context-tuned rules and on-call alerting; vulnerability management with SLA, tickets, and weekly metrics dashboard; and a documented compromised-component tabletop response drill with gaps and tasks. A system living on rhythm, not a delivery show extinguishing afterward.",
            "A consumer trust report and portfolio close the project: artifact journey from threat model to guarded runtime, evidence and block tests, independent verification commands, declared gaps with plans and dates, and honest limits. Present it with the confidence of knowing a serious auditor will test every claim.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# لوحة ختامية: تغطية طبقات وأدلة مشروع\nlayers = {\n    "threat_model": True, "prebuild_gates": True,\n    "sbom_signed": True, "provenance": True,\n    "admission": True, "runtime_detection": True,\n    "vuln_sla": True, "response_drill": True,\n}\ndone = sum(layers.values())\nprint(f"layers proven: {done}/{len(layers)}")\nfor name, ok in layers.items():\n    print(f"{name}: {\'evidence\' if ok else \'GAP with plan\'}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثماني طبقات منظومة بحالة إثبات. (2) عد مكتمل بدليل. (3) كل طبقة إما دليل أو فجوة معلنة بخطة — لا حالة ثالثة صامتة. أرقام هيكل توضيحي؛ مشروعك بأدلتك الفعلية.",
            en: "Line by line: (1) eight system layers with proof state. (2) count completed with evidence. (3) each layer either evidence or declared gap with plan — no silent third state. Illustrative skeleton numbers; your project with actual evidence.",
          },
          expectedOutput:
            "layers proven: 8/8\nthreat_model: evidence\nprebuild_gates: evidence\nsbom_signed: evidence\nprovenance: evidence\nadmission: evidence\nruntime_detection: evidence\nvuln_sla: evidence\nresponse_drill: evidence",
        },
        callout: {
          kind: "note",
          title: {
            ar: "فجوة معلنة بخطة أنضج من كمال مدعى",
            en: "Declared gap with plan is maturer than claimed perfection",
          },
          body: {
            ar: "تقييم صادق بفجوات ومواعيد يثق به مدقق وعملاء؛ مئة بلا اختبارات منع تنهار عند أول فحص مستقل جاد.",
            en: "Honest assessment with gaps and dates earns auditor and customer trust; a hundred with no block tests collapses at first serious independent check.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير تقييم المشروع الختامي (100 نقطة)",
          en: "Capstone rubric (100 points)",
        },
        headers: {
          ar: ["العنصر", "النقاط", "دليل الإنجاز"],
          en: ["Element", "Points", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "نموذج تهديدات وبوابات ما قبل بناء وخط أساس",
              "15",
              "صفحة STRIDE وأنبوب أخضر واختبارا منع وتقارير قبل/بعد",
            ],
            cellsEn: [
              "Threat model, pre-build gates, baseline",
              "15",
              "STRIDE page, green pipeline, two block tests, before/after reports",
            ],
          },
          {
            cellsAr: [
              "بناء محصّن واحد وصورة نحيفة مفحوصة",
              "15",
              "OIDC وصلاحيات دنيا وإجراءات مثبتة وبصمة مصدرة",
            ],
            cellsEn: [
              "One hardened build, scanned slim image",
              "15",
              "OIDC, least privilege, pinned actions, emitted digest",
            ],
          },
          {
            cellsAr: [
              "SBOM وتوقيع ومنشأ مربوطة ببصمة",
              "20",
              "شهادات مسجلة وتحقق هوية حرفية وثلاثة اختبارات منع سلسلة",
            ],
            cellsEn: [
              "SBOM, signing, provenance bound to digest",
              "20",
              "Recorded attestations, literal-identity verification, three chain block tests",
            ],
          },
          {
            cellsAr: [
              "فحص ديناميكي نسخة مؤقتة وفرز موثق",
              "10",
              "تقرير ZAP وتحقق بشري لعالٍ ومواعيد إصلاح",
            ],
            cellsEn: [
              "Ephemeral dynamic scan, documented triage",
              "10",
              "ZAP report, human verification of highs, fix dates",
            ],
          },
          {
            cellsAr: [
              "نشر محمي وقبول Kyverno وكشف Falco",
              "15",
              "بيئة محمية وسياسات منع وقواعد كشف مضبوطة وتنبيه مجرب",
            ],
            cellsEn: [
              "Protected deploy, Kyverno admission, Falco detection",
              "15",
              "Protected environment, enforcement policies, tuned detection rules, tested alert",
            ],
          },
          {
            cellsAr: [
              "إدارة ثغرات وحوكمة ومقاييس أسبوعية",
              "10",
              "SLA وتذاكر ولوحة تعريف ثابت واستثناءات بمهلة",
            ],
            cellsEn: [
              "Vulnerability management, governance, weekly metrics",
              "10",
              "SLA, tickets, fixed-definition dashboard, time-boxed exceptions",
            ],
          },
          {
            cellsAr: [
              "تمرين استجابة حادث موثق بفجوات ومهام",
              "5",
              "محاكاة مكتبية بقرارات موقوتة ومهام نظامية",
            ],
            cellsEn: [
              "Documented incident response drill with gaps and tasks",
              "5",
              "Tabletop simulation with timed decisions and systemic tasks",
            ],
          },
          {
            cellsAr: [
              "تقرير ثقة مستهلك وملف أعمال قابل لتدقيق",
              "10",
              "أوامر تحقق مستقل وهوية حرفية وفجوات وحدود صادقة",
            ],
            cellsEn: [
              "Consumer trust report and auditable portfolio",
              "10",
              "Independent verification commands, literal identity, honest gaps and limits",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تضخيم تطبيق وابتلاع منظومة",
          en: "Inflating the app and swallowing the system",
        },
        body: {
          ar: "ميزات كثيرة تستهلك مشروعًا كان لعمق طبقات وأدلة. تطبيق صغير ذو معنى ورحلة كاملة محروسة.",
          en: "Many features consume a project meant for layer depth and evidence. A small meaningful app and a complete guarded journey.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أدوات مثبتة بلا اختبارات منع وأدلة",
          en: "Installed tools with no block tests or evidence",
        },
        body: {
          ar: "قائمة أدوات ادعاء؛ رفض موثق لمعدل وغريب ومخالف دليل منظومة تعمل فعلًا.",
          en: "A tool list is a claim; documented rejection of modified, foreign, and violating artifacts proves a working system.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "كمال مدعى وفجوات مخفية",
          en: "Claimed perfection and hidden gaps",
        },
        body: {
          ar: "مدقق مستقل يكشف فجوة مخفية فينهار ثقة كاملة. فجوة معلنة بخطة وموعد نضج مهني يثق به عملاء.",
          en: "An independent auditor exposing a hidden gap collapses total trust. A declared gap with plan and date is professional maturity customers trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عرض دفاع مشروع أمام مدقق متشكك",
          en: "Defend the project before a skeptical auditor",
        },
        prompt: {
          ar: "حضّر عرضًا بأسئلة مدقق صعبة: أرني رفضًا، تحقق بنفسي، أين فجواتك، ماذا لو اخترق أنبوبك؟ أجب بأدلة وأوامر وحدود صادقة.",
          en: "Prepare a presentation for hard auditor questions: show me a rejection, let me verify myself, where are your gaps, what if your pipeline is compromised? Answer with evidence, commands, and honest limits.",
        },
        requirements: {
          ar: [
            "أدلة رفض موثقة لكل طبقة حرجة",
            "أوامر تحقق مستقل جاهزة تنفيذ",
            "فجوات وحدود معلنة بخطط",
          ],
          en: [
            "Documented rejection evidence per critical layer",
            "Ready-to-run independent verification commands",
            "Declared gaps and limits with plans",
          ],
        },
        hint: {
          ar: "مدقق متشكك صديق منظومتك إن أجبت بأدلة؛ أسئلته تكشف فجوات قبل مهاجم أو عميل خاسر.",
          en: "A skeptical auditor is your system's friend if you answer with evidence; their questions reveal gaps before an attacker or lost customer.",
        },
        solution: {
          language: "text",
          code: "# أرني رفضًا: ثلاث حالات سلسلة وقبول موثقة بأدلة بوابات\n# تحقق بنفسك: أوامر توقيع ومنشأ وهوية حرفية منشورة\n# فجواتي وحدودي: معلنة بخطط ومواعيد لا مخفية بتجميل",
          explanation: {
            ar: "عرض بأدلة قابلة لفحص مستقل وصدق حدود يحول مشروع تخرج لملف أعمال يثق به صاحب عمل وعميل مؤسسي.",
            en: "An evidence presentation checkable independently with honest limits turns a graduation project into a portfolio employers and enterprise customers trust.",
          },
        },
      },
      {
        title: {
          ar: "خطة تشغيل 90 يومًا بعد تسليم",
          en: "90-day operations plan after delivery",
        },
        prompt: {
          ar: "اكتب خطة إبقاء منظومتك حية 90 يومًا: إيقاع فحوص وترقيات ومقاييس ومراجعة سياسات واستثناءات وتمرين استجابة، بمالكين ومؤشرات نجاح.",
          en: "Write a 90-day plan keeping your system alive: scan and upgrade rhythm, metrics, policy and exception review, and response drill, with owners and success indicators.",
        },
        requirements: {
          ar: [
            "إيقاع أسبوعي وشهري محدد بمالكين",
            "مؤشرات نجاح بتعريف ثابت",
            "مراجعة سياسات واستثناءات وتمرين مجدول",
          ],
          en: [
            "Defined weekly and monthly rhythm with owners",
            "Success indicators with fixed definitions",
            "Scheduled policy/exception review and drill",
          ],
        },
        hint: {
          ar: "منظومة بلا إيقاع تشغيل تتحلل بعد عرض تسليم؛ خطة 90 يومًا تثبت نضج تشغيل لا حماس بناء فقط.",
          en: "A system with no operating rhythm decays after delivery show; a 90-day plan proves operations maturity, not only build enthusiasm.",
        },
        solution: {
          language: "text",
          code: "# أسبوعيًا: فحوص مجدولة وفرز ومقاييس وترقيات تبعيات مجمعة\n# شهريًا: مراجعة سياسات واستثناءات وتجاوزات وعتبات بوابات\n# ربعيًا: تمرين استجابة وتدقيق سلسلة ثقة وتقرير ثقة محدث",
          explanation: {
            ar: "إيقاع محكوم بمالكين ومؤشرات يحول مشروعًا ختاميًا لنظام تشغيل أمني مستدام قابل لنقل لفريق حقيقي.",
            en: "A governed rhythm with owners and indicators turns a capstone into a sustainable security operating system transferable to a real team.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منظومة كاملة على تطبيق صغير: نموذج وبوابات وبناء موثوق وتشغيل محروس وحوكمة.",
      "كل طبقة بدليل واختبار منع موثق؛ أدوات بلا رفض مثبت ادعاء غير مختبر.",
      "بصمة واحدة تربط SBOM وتوقيعًا ومنشأ ونشرًا وقبولًا عبر الرحلة كلها.",
      "تقرير ثقة بأوامر تحقق مستقل وفجوات معلنة ملف أعمال يثق به مدقق وعملاء.",
      "إيقاع تشغيل 90 يومًا بمقاييس واستثناءات وتمارين يبقي المنظومة حية بعد تسليم.",
    ],
    takeawaysEn: [
      "A complete system on a small app: model, gates, trusted build, guarded runtime, governance.",
      "Each layer with evidence and documented block test; tools without proven rejection are untested claims.",
      "One digest binds SBOM, signature, provenance, deployment, and admission across the whole journey.",
      "A trust report with independent verification commands and declared gaps is a portfolio auditors and customers trust.",
      "A 90-day operating rhythm with metrics, exceptions, and drills keeps the system alive after delivery.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع تجميعي يثبت منظومة كاملة بأدلة قابلة لتدقيق.",
          en: "An integrative project proving a complete system with auditable evidence.",
        },
      },
      {
        term: "Trust Chain",
        termAr: "سلسلة الثقة",
        definition: {
          ar: "حلقات فحص وبناء وتوقيع وإثبات وقبول وكشف متصلة ببصمة.",
          en: "Connected scan, build, sign, attest, admission, and detection links bound by digest.",
        },
      },
      {
        term: "Portfolio",
        termAr: "ملف الأعمال",
        definition: {
          ar: "أدلة مشروع وتقارير تثبت مهارة لصاحب عمل أو عميل.",
          en: "Project evidence and reports proving skill to employer or customer.",
        },
      },
      {
        term: "Operating Rhythm",
        termAr: "إيقاع التشغيل",
        definition: {
          ar: "جدول دوري فحوص ومراجعات ومقاييس يبقي منظومة حية.",
          en: "Periodic schedule of scans, reviews, and metrics keeping a system alive.",
        },
      },
      {
        term: "Negative Block Test",
        termAr: "اختبار المنع السلبي",
        definition: {
          ar: "إدخال خطر متعمد لإثبات أن بوابة ترفضه فعلًا.",
          en: "Deliberately introducing danger to prove a gate truly rejects it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# لوحة طبقات مشروع ختامي بأدلة أو فجوات معلنة\nlayers = ["threat_model", "prebuild_gates", "sbom_signed", "provenance", "admission", "runtime_detection", "vuln_sla", "response_drill"]\nfor layer in layers:\n    print(f"{layer}: evidence")\nprint(f"layers proven: {len(layers)}/{len(layers)}")\n# المخرجات الحرفية عند التشغيل:\n# threat_model: evidence\n# prebuild_gates: evidence\n# sbom_signed: evidence\n# provenance: evidence\n# admission: evidence\n# runtime_detection: evidence\n# vuln_sla: evidence\n# response_drill: evidence\n# layers proven: 8/8',
    quiz: [
      {
        questionAr: "جوهر مشروع ختامي ناضج:",
        questionEn: "The essence of a mature capstone:",
        optionsAr: [
          "منظومة كاملة على تطبيق صغير بأدلة واختبارات منع وفجوات معلنة",
          "أكبر تطبيق ممكن بميزات كثيرة",
          "أطول قائمة أدوات مثبتة",
          "عرض شرائح بلا تشغيل فعلي",
        ],
        optionsEn: [
          "A complete system on a small app with evidence, block tests, and declared gaps",
          "The largest possible app with many features",
          "The longest installed-tool list",
          "Slides with no actual running",
        ],
        answer: 0,
        explanationAr:
          "عمق طبقات وأدلة قابلة لتدقيق مستقل يميزان مهندس منظومة من مجمع أدوات.",
        explanationEn:
          "Layer depth and independently auditable evidence distinguish a systems engineer from a tool assembler.",
      },
      {
        questionAr: "بصمة واحدة عبر رحلة قطعة تربط:",
        questionEn: "One digest across the artifact journey binds:",
        optionsAr: [
          "ألوان واجهة وتسويق",
          "SBOM وتوقيعًا ومنشأ ونشرًا وقبولًا بقطعة بعينها مفحوصة",
          "أسماء مطورين فقط",
          "سرعة شبكة عملاء",
        ],
        optionsEn: [
          "Interface and marketing colors",
          "SBOM, signature, provenance, deployment, and admission to one exact scanned artifact",
          "Developer names only",
          "Customer network speed",
        ],
        answer: 1,
        explanationAr:
          "هوية قطعة ثابتة تجعل كل شهادة وبوابة تتحدث عن الشيء نفسه لا نسخ متبدلة.",
        explanationEn:
          "A fixed artifact identity makes every attestation and gate speak of the same thing, not shifting copies.",
      },
      {
        questionAr: "أقوى دليل طبقة تعمل فعلًا:",
        questionEn: "Strongest evidence a layer truly works:",
        optionsAr: [
          "أداة مثبتة في أنبوب",
          "شعار أداة على موقع",
          "اختبار منع موثق لخطر متعمد يرفض عند بوابتها",
          "اجتماع فريق عنها",
        ],
        optionsEn: [
          "A tool installed in the pipeline",
          "A tool logo on the website",
          "A documented block test of deliberate danger rejected at its gate",
          "A team meeting about it",
        ],
        answer: 2,
        explanationAr:
          "رفض مثبت يفرق منظومة عاملة من ادعاء إعداد لم يختبر عند خطر حقيقي الشكل.",
        explanationEn:
          "Proven rejection distinguishes a working system from a configuration claim never tested against realistic danger.",
      },
      {
        questionAr: "بعد تسليم مشروع ختامي، نضج تشغيل يثبته:",
        questionEn:
          "After capstone delivery, operations maturity is proven by:",
        optionsAr: [
          "إيقاف كل فحوص احتفالًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "حذف تقارير قديمة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تجميد تبعيات نهائيًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "إيقاع 90 يومًا فحوص ومقاييس ومراجعة استثناءات وتمرين استجابة بمالكين",
        ],
        optionsEn: [
          "Stopping all scans in celebration in all cases and contexts without any exception",
          "Deleting old reports whatever the system size or runtime environment",
          "Freezing dependencies forever as an absolute rule allowing no tuning, graduation, or review",
          "A 90-day rhythm of scans, metrics, exception review, and response drill with owners",
        ],
        answer: 3,
        explanationAr:
          "منظومة حية بإيقاع محكوم لا عرض تسليم ينطفئ؛ التشغيل المستدام هو المنتج الحقيقي.",
        explanationEn:
          "A living system on governed rhythm, not an extinguishing delivery show; sustainable operation is the real product.",
      },
    ],
  },
];
