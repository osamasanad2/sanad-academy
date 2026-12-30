import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Platform Engineering lessons. */
export const platformEngineeringLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "platform-engineering/what-is-platform-engineering": {
    title: {
      ar: "محاكاة: مسار ذهبي لخدمة جديدة (Golden Path)",
      en: "Simulation: golden path for a new service",
    },
    intro: {
      ar: "تابع مطورة تنشئ خدمة دفع عبر مسار ذهبي: اختيار قالب، توليد مستودع ونشر ومراقبة، أول نشر آمن، ثم قياس زمن الإعداد.",
      en: "Follow a developer creating a payment service via a golden path: choose a template, generate repo, deployment, and monitoring, first safe deployment, then measure setup time.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "اختيار قالب",
          en: "Choose template",
        },
        role: {
          ar: "خدمة ويب من الكتالوج",
          en: "Web service from catalog",
        },
        detail: {
          ar: "تملأ الاسم والمالك فقط؛ القرارات ذات المعنى بشرية والباقي آلي.",
          en: "She fills only name and owner; meaningful decisions are human, the rest automated.",
        },
        examples: ["payments", "team-checkout"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "توليد مستودع",
          en: "Generate repository",
        },
        role: {
          ar: "كود واختبارات وخط بناء",
          en: "Code, tests, pipeline",
        },
        detail: {
          ar: "سقالات تولد مستودعًا بفحص ثغرات وحدود موارد آمنة افتراضيًا.",
          en: "Scaffolding generates a repository with vulnerability scanning and safe resource limits by default.",
        },
        examples: ["repo", "CI"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "نشر GitOps",
          en: "GitOps deployment",
        },
        role: {
          ar: "مصالحة من Git للعنقود",
          en: "Reconcile Git to cluster",
        },
        detail: {
          ar: "وكيل يسحب الحالة المرغوبة ويطبقها؛ أول نشر قبل منطق العمل.",
          en: "An agent pulls desired state and applies it; first deployment before business logic.",
        },
        examples: ["sync", "healthy"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "مراقبة جاهزة",
          en: "Ready monitoring",
        },
        role: {
          ar: "لوحة وتنبيهات ووثائق",
          en: "Dashboard, alerts, runbook",
        },
        detail: {
          ar: "تولد لوحة صحة وتنبيهات ووثائق تشغيل مع الخدمة لا بعدها.",
          en: "Health dashboard, alerts, and runbook are generated with the service, not after it.",
        },
        examples: ["dashboard", "alerts"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قياس الإعداد",
          en: "Measure setup",
        },
        role: {
          ar: "من أسبوع لساعة",
          en: "From a week to an hour",
        },
        detail: {
          ar: "يقاس زمن الإعداد ويقارن بما قبل المنصة لإثبات القيمة.",
          en: "Setup time is measured and compared with pre-platform to prove value.",
        },
        examples: ["1h", "adoption"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اختيار قالب (Choose template)",
          en: "1 · Choose template",
        },
        body: {
          ar: "تملأ الاسم والمالك فقط؛ القرارات ذات المعنى بشرية والباقي آلي.",
          en: "She fills only name and owner; meaningful decisions are human, the rest automated.",
        },
        nodeIndex: 0,
        payload: "payments",
      },
      {
        title: {
          ar: "2 · توليد مستودع (Generate repository)",
          en: "2 · Generate repository",
        },
        body: {
          ar: "سقالات تولد مستودعًا بفحص ثغرات وحدود موارد آمنة افتراضيًا.",
          en: "Scaffolding generates a repository with vulnerability scanning and safe resource limits by default.",
        },
        nodeIndex: 1,
        payload: "repo",
      },
      {
        title: {
          ar: "3 · نشر GitOps (GitOps deployment)",
          en: "3 · GitOps deployment",
        },
        body: {
          ar: "وكيل يسحب الحالة المرغوبة ويطبقها؛ أول نشر قبل منطق العمل.",
          en: "An agent pulls desired state and applies it; first deployment before business logic.",
        },
        nodeIndex: 2,
        payload: "sync",
      },
      {
        title: {
          ar: "4 · مراقبة جاهزة (Ready monitoring)",
          en: "4 · Ready monitoring",
        },
        body: {
          ar: "تولد لوحة صحة وتنبيهات ووثائق تشغيل مع الخدمة لا بعدها.",
          en: "Health dashboard, alerts, and runbook are generated with the service, not after it.",
        },
        nodeIndex: 3,
        payload: "dashboard",
      },
      {
        title: {
          ar: "5 · قياس الإعداد (Measure setup)",
          en: "5 · Measure setup",
        },
        body: {
          ar: "يقاس زمن الإعداد ويقارن بما قبل المنصة لإثبات القيمة.",
          en: "Setup time is measured and compared with pre-platform to prove value.",
        },
        nodeIndex: 4,
        payload: "1h",
      },
    ],
  },
  "platform-engineering/gitops-principles-reconciliation-loop": {
    title: {
      ar: "محاكاة: حلقة مصالحة GitOps (Reconciliation Loop)",
      en: "Simulation: GitOps reconciliation loop",
    },
    intro: {
      ar: "تابع حالة مرغوبة في Git تنحرف بعبث يدوي ثم يصححها الوكيل، وتراجعًا هادئًا بعودة التزام.",
      en: "Follow desired state in Git drifting by manual tampering, corrected by the agent, and a calm rollback by reverting a commit.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "حالة مرغوبة",
          en: "Desired state",
        },
        role: {
          ar: "ثلاث نسخ في Git",
          en: "Three replicas in Git",
        },
        detail: {
          ar: "المكتوب مصدر حقيقة وحيد مراجع وموثق بمن ومتى ولماذا.",
          en: "The written state is the single reviewed source of truth, documented with who, when, why.",
        },
        examples: ["replicas: 3"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "انحراف يدوي",
          en: "Manual drift",
        },
        role: {
          ar: "عبث يخفض النسخ لواحدة",
          en: "Tampering drops replicas to one",
        },
        detail: {
          ar: "تعديل داخل العنقود يخالف المكتوب؛ خطر صامت بلا GitOps.",
          en: "An in-cluster edit contradicts the written state; a silent danger without GitOps.",
        },
        examples: ["actual: 1"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "اكتشاف الوكيل",
          en: "Agent detects",
        },
        role: {
          ar: "مقارنة دورية",
          en: "Periodic comparison",
        },
        detail: {
          ar: "الوكيل يقارن الواقع بالمكتوب في دورته التالية ويعلن انحرافًا.",
          en: "The agent compares reality with written state next cycle and declares drift.",
        },
        examples: ["OutOfSync"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "إصلاح ذاتي",
          en: "Self-heal",
        },
        role: {
          ar: "عودة لثلاث نسخ",
          en: "Back to three replicas",
        },
        detail: {
          ar: "المصالحة تعيد الواقع للمرغوب آليًا؛ اليدوي لا يدوم.",
          en: "Reconciliation restores reality to desired automatically; manual does not last.",
        },
        examples: ["actual: 3"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تراجع Git",
          en: "Git rollback",
        },
        role: {
          ar: "عودة التزام إصدار معيب",
          en: "Revert a flawed release commit",
        },
        detail: {
          ar: "إصدار معيب يتراجع بعودة التزامه فيصالح الوكيل على السابق.",
          en: "A flawed release rolls back by reverting its commit; the agent reconciles to previous.",
        },
        examples: ["revert", "1.4.1"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حالة مرغوبة (Desired state)",
          en: "1 · Desired state",
        },
        body: {
          ar: "المكتوب مصدر حقيقة وحيد مراجع وموثق بمن ومتى ولماذا.",
          en: "The written state is the single reviewed source of truth, documented with who, when, why.",
        },
        nodeIndex: 0,
        payload: "replicas: 3",
      },
      {
        title: {
          ar: "2 · انحراف يدوي (Manual drift)",
          en: "2 · Manual drift",
        },
        body: {
          ar: "تعديل داخل العنقود يخالف المكتوب؛ خطر صامت بلا GitOps.",
          en: "An in-cluster edit contradicts the written state; a silent danger without GitOps.",
        },
        nodeIndex: 1,
        payload: "actual: 1",
      },
      {
        title: {
          ar: "3 · اكتشاف الوكيل (Agent detects)",
          en: "3 · Agent detects",
        },
        body: {
          ar: "الوكيل يقارن الواقع بالمكتوب في دورته التالية ويعلن انحرافًا.",
          en: "The agent compares reality with written state next cycle and declares drift.",
        },
        nodeIndex: 2,
        payload: "OutOfSync",
      },
      {
        title: {
          ar: "4 · إصلاح ذاتي (Self-heal)",
          en: "4 · Self-heal",
        },
        body: {
          ar: "المصالحة تعيد الواقع للمرغوب آليًا؛ اليدوي لا يدوم.",
          en: "Reconciliation restores reality to desired automatically; manual does not last.",
        },
        nodeIndex: 3,
        payload: "actual: 3",
      },
      {
        title: {
          ar: "5 · تراجع Git (Git rollback)",
          en: "5 · Git rollback",
        },
        body: {
          ar: "إصدار معيب يتراجع بعودة التزامه فيصالح الوكيل على السابق.",
          en: "A flawed release rolls back by reverting its commit; the agent reconciles to previous.",
        },
        nodeIndex: 4,
        payload: "revert",
      },
    ],
  },
  "platform-engineering/environments-promotion-gitops": {
    title: {
      ar: "محاكاة: ترويج بيئات (Environment Promotion)",
      en: "Simulation: environment promotion",
    },
    intro: {
      ar: "تابع صورة واحدة مختبرة تروّج من تجهيز لإنتاج ببوابات أرقام وطلب دمج بسطر إصدار واحد.",
      en: "Follow one tested image promoted from staging to production through numeric gates and a one-line version pull request.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "قطعة واحدة",
          en: "One artifact",
        },
        role: {
          ar: "صورة 1.4.2 مثبتة",
          en: "Pinned image 1.4.2",
        },
        detail: {
          ar: "تبنى مرة واحدة ولا يعاد بناؤها لكل بيئة أبدًا.",
          en: "Built once and never rebuilt per environment.",
        },
        examples: ["1.4.2"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تجهيز صادق",
          en: "Honest staging",
        },
        role: {
          ar: "يشبه الإنتاج سلوكيًا",
          en: "Behaviorally like production",
        },
        detail: {
          ar: "نفس الإصدارات والإعدادات المؤثرة وبيانات وهمية آمنة.",
          en: "Same influential versions and configuration with safe fake data.",
        },
        examples: ["staging"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "بوابات أرقام",
          en: "Numeric gates",
        },
        role: {
          ar: "اختبارات وصحة وثغرات",
          en: "Tests, health, vulnerabilities",
        },
        detail: {
          ar: "أدلة أرقام لا انطباعات تفتح الترويج أو تغلقه بسبب واضح.",
          en: "Numeric evidence, not impressions, opens promotion or closes it with a clear reason.",
        },
        examples: ["errors 0.1%"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "طلب ترويج",
          en: "Promotion PR",
        },
        role: {
          ar: "سطر وسم واحد",
          en: "One tag line",
        },
        detail: {
          ar: "مراجع يرى رقمًا وسببًا ودليلًا في شاشة واحدة.",
          en: "A reviewer sees a number, a reason, and evidence on one screen.",
        },
        examples: ["1.4.1 -> 1.4.2"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "إنتاج وتراجع",
          en: "Production and rollback",
        },
        role: {
          ar: "نفس القطعة وعودة جاهزة",
          en: "Same artifact, ready revert",
        },
        detail: {
          ar: "إنتاج بنفس المختبرة وتراجع بعودة وسم Git موثقة مجربة.",
          en: "Production runs the tested artifact; rollback is a documented rehearsed Git tag revert.",
        },
        examples: ["production"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قطعة واحدة (One artifact)",
          en: "1 · One artifact",
        },
        body: {
          ar: "تبنى مرة واحدة ولا يعاد بناؤها لكل بيئة أبدًا.",
          en: "Built once and never rebuilt per environment.",
        },
        nodeIndex: 0,
        payload: "1.4.2",
      },
      {
        title: {
          ar: "2 · تجهيز صادق (Honest staging)",
          en: "2 · Honest staging",
        },
        body: {
          ar: "نفس الإصدارات والإعدادات المؤثرة وبيانات وهمية آمنة.",
          en: "Same influential versions and configuration with safe fake data.",
        },
        nodeIndex: 1,
        payload: "staging",
      },
      {
        title: {
          ar: "3 · بوابات أرقام (Numeric gates)",
          en: "3 · Numeric gates",
        },
        body: {
          ar: "أدلة أرقام لا انطباعات تفتح الترويج أو تغلقه بسبب واضح.",
          en: "Numeric evidence, not impressions, opens promotion or closes it with a clear reason.",
        },
        nodeIndex: 2,
        payload: "errors 0.1%",
      },
      {
        title: {
          ar: "4 · طلب ترويج (Promotion PR)",
          en: "4 · Promotion PR",
        },
        body: {
          ar: "مراجع يرى رقمًا وسببًا ودليلًا في شاشة واحدة.",
          en: "A reviewer sees a number, a reason, and evidence on one screen.",
        },
        nodeIndex: 3,
        payload: "1.4.1 -> 1.4.2",
      },
      {
        title: {
          ar: "5 · إنتاج وتراجع (Production and rollback)",
          en: "5 · Production and rollback",
        },
        body: {
          ar: "إنتاج بنفس المختبرة وتراجع بعودة وسم Git موثقة مجربة.",
          en: "Production runs the tested artifact; rollback is a documented rehearsed Git tag revert.",
        },
        nodeIndex: 4,
        payload: "production",
      },
    ],
  },
  "platform-engineering/backstage-catalog-software-templates": {
    title: {
      ar: "محاكاة: قالب Backstage يولد خدمة (Scaffolder)",
      en: "Simulation: Backstage template generates a service",
    },
    intro: {
      ar: "تابع قالبًا بمدخلات قليلة يولد مستودعًا ويسجل خدمة في الكتالوج بمالكها وروابطها فورًا.",
      en: "Follow a template with few inputs generating a repository and registering a service in the catalog with owner and links immediately.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نموذج مدخلات",
          en: "Input form",
        },
        role: {
          ar: "اسم ومالك إلزاميان",
          en: "Mandatory name and owner",
        },
        detail: {
          ar: "تحقق صيغة يمنع خدمة بلا مالك أو باسم مكرر.",
          en: "Format validation prevents an ownerless or duplicate-named service.",
        },
        examples: ["name", "owner"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "جلب قالب",
          en: "Fetch template",
        },
        role: {
          ar: "ملفات ومتغيرات",
          en: "Files and variables",
        },
        detail: {
          ar: "خطوة fetch تعبئ متغيرات القالب بقيم النموذج.",
          en: "The fetch step fills template variables with form values.",
        },
        examples: ["fetch:template"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "نشر مستودع",
          en: "Publish repository",
        },
        role: {
          ar: "مستودع جديد جاهز",
          en: "New ready repository",
        },
        detail: {
          ar: "خطوة publish تنشئ مستودعًا بكود وخط بناء ونشر.",
          en: "The publish step creates a repository with code, pipeline, and deployment.",
        },
        examples: ["publish:github"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "تسجيل كتالوج",
          en: "Catalog register",
        },
        role: {
          ar: "خدمة مرئية فورًا",
          en: "Service visible immediately",
        },
        detail: {
          ar: "خطوة register تسجل وصف الخدمة بمالكها وروابط صحتها.",
          en: "The register step records the service descriptor with owner and health links.",
        },
        examples: ["catalog:register"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "مالك واضح",
          en: "Clear owner",
        },
        role: {
          ar: "من يتصرف عند حادثة",
          en: "Who acts in an incident",
        },
        detail: {
          ar: "مناوب يجد المالك ولوحة المراقبة ووثائق التشغيل في ثوانٍ.",
          en: "On-call finds owner, dashboard, and runbook in seconds.",
        },
        examples: ["owner", "runbook"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نموذج مدخلات (Input form)",
          en: "1 · Input form",
        },
        body: {
          ar: "تحقق صيغة يمنع خدمة بلا مالك أو باسم مكرر.",
          en: "Format validation prevents an ownerless or duplicate-named service.",
        },
        nodeIndex: 0,
        payload: "name",
      },
      {
        title: {
          ar: "2 · جلب قالب (Fetch template)",
          en: "2 · Fetch template",
        },
        body: {
          ar: "خطوة fetch تعبئ متغيرات القالب بقيم النموذج.",
          en: "The fetch step fills template variables with form values.",
        },
        nodeIndex: 1,
        payload: "fetch:template",
      },
      {
        title: {
          ar: "3 · نشر مستودع (Publish repository)",
          en: "3 · Publish repository",
        },
        body: {
          ar: "خطوة publish تنشئ مستودعًا بكود وخط بناء ونشر.",
          en: "The publish step creates a repository with code, pipeline, and deployment.",
        },
        nodeIndex: 2,
        payload: "publish:github",
      },
      {
        title: {
          ar: "4 · تسجيل كتالوج (Catalog register)",
          en: "4 · Catalog register",
        },
        body: {
          ar: "خطوة register تسجل وصف الخدمة بمالكها وروابط صحتها.",
          en: "The register step records the service descriptor with owner and health links.",
        },
        nodeIndex: 3,
        payload: "catalog:register",
      },
      {
        title: {
          ar: "5 · مالك واضح (Clear owner)",
          en: "5 · Clear owner",
        },
        body: {
          ar: "مناوب يجد المالك ولوحة المراقبة ووثائق التشغيل في ثوانٍ.",
          en: "On-call finds owner, dashboard, and runbook in seconds.",
        },
        nodeIndex: 4,
        payload: "owner",
      },
    ],
  },
  "platform-engineering/policy-guardrails-kyverno-opa": {
    title: {
      ar: "محاكاة: ضابط قبول يرفض خطرًا (Admission Guardrail)",
      en: "Simulation: admission guardrail denies danger",
    },
    intro: {
      ar: "تابع موردًا بلا حدود موارد يرفض عند القبول برسالة معلمة، فيصلحه المطور بالقالب الذهبي ويمر.",
      en: "Follow a resource without limits denied at admission with a teaching message; the developer fixes it via the golden template and it passes.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "طلب نشر",
          en: "Deploy request",
        },
        role: {
          ar: "خدمة بلا حدود موارد",
          en: "Service without resource limits",
        },
        detail: {
          ar: "مطور يدمج ملف نشر ناقص حدود معالج وذاكرة.",
          en: "A developer merges a deployment file missing CPU and memory limits.",
        },
        examples: ["no limits"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "فحص قبول",
          en: "Admission check",
        },
        role: {
          ar: "سياسة قبل التشغيل",
          en: "Policy before running",
        },
        detail: {
          ar: "ضابط Kyverno يفحص المورد قبل حفظه وتشغيله في العنقود.",
          en: "A Kyverno guardrail inspects the resource before storing and running it.",
        },
        examples: ["admission"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "رفض معلم",
          en: "Teaching denial",
        },
        role: {
          ar: "سبب وبديل بمثال",
          en: "Reason and alternative with example",
        },
        detail: {
          ar: "رسالة تشرح حماية الجيران وقيم حدود مقترحة وقالبًا ذهبيًا.",
          en: "A message explains neighbor protection, suggested limit values, and the golden template.",
        },
        examples: ["cpu 500m"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "إصلاح بالقالب",
          en: "Fix via template",
        },
        role: {
          ar: "حدود آمنة افتراضيًا",
          en: "Safe limits by default",
        },
        detail: {
          ar: "المطور يستخدم قالب خدمة الويب فتولد حدود صحيحة.",
          en: "The developer uses the web-service template generating correct limits.",
        },
        examples: ["golden path"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قبول ونشر",
          en: "Admit and deploy",
        },
        role: {
          ar: "مورد آمن يعمل",
          en: "Safe resource runs",
        },
        detail: {
          ar: "الفحص يمر والمورد يعمل بلا خطر على جيرانه.",
          en: "The check passes and the resource runs without endangering neighbors.",
        },
        examples: ["admitted"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب نشر (Deploy request)",
          en: "1 · Deploy request",
        },
        body: {
          ar: "مطور يدمج ملف نشر ناقص حدود معالج وذاكرة.",
          en: "A developer merges a deployment file missing CPU and memory limits.",
        },
        nodeIndex: 0,
        payload: "no limits",
      },
      {
        title: {
          ar: "2 · فحص قبول (Admission check)",
          en: "2 · Admission check",
        },
        body: {
          ar: "ضابط Kyverno يفحص المورد قبل حفظه وتشغيله في العنقود.",
          en: "A Kyverno guardrail inspects the resource before storing and running it.",
        },
        nodeIndex: 1,
        payload: "admission",
      },
      {
        title: {
          ar: "3 · رفض معلم (Teaching denial)",
          en: "3 · Teaching denial",
        },
        body: {
          ar: "رسالة تشرح حماية الجيران وقيم حدود مقترحة وقالبًا ذهبيًا.",
          en: "A message explains neighbor protection, suggested limit values, and the golden template.",
        },
        nodeIndex: 2,
        payload: "cpu 500m",
      },
      {
        title: {
          ar: "4 · إصلاح بالقالب (Fix via template)",
          en: "4 · Fix via template",
        },
        body: {
          ar: "المطور يستخدم قالب خدمة الويب فتولد حدود صحيحة.",
          en: "The developer uses the web-service template generating correct limits.",
        },
        nodeIndex: 3,
        payload: "golden path",
      },
      {
        title: {
          ar: "5 · قبول ونشر (Admit and deploy)",
          en: "5 · Admit and deploy",
        },
        body: {
          ar: "الفحص يمر والمورد يعمل بلا خطر على جيرانه.",
          en: "The check passes and the resource runs without endangering neighbors.",
        },
        nodeIndex: 4,
        payload: "admitted",
      },
    ],
  },
  "platform-engineering/progressive-delivery-argo-rollouts": {
    title: {
      ar: "محاكاة: كناري بتحليل آلي (Canary Analysis)",
      en: "Simulation: canary with automated analysis",
    },
    intro: {
      ar: "تابع إصدارًا جديدًا يتقدم بنسب حركة وتحليل أخطاء يوقفه عند تدهور قبل أذى الأغلب.",
      en: "Follow a new release advancing by traffic shares with error analysis halting it on degradation before most users are hurt.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "كناري 5%",
          en: "Canary 5%",
        },
        role: {
          ar: "حركة صغيرة أولًا",
          en: "Small traffic first",
        },
        detail: {
          ar: "إصدار جديد يعرض لخمسة بالمئة ويقاس بحركة حقيقية.",
          en: "The new release is exposed to five percent and measured with real traffic.",
        },
        examples: ["weight 5%"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تحليل سليم",
          en: "Healthy analysis",
        },
        role: {
          ar: "أخطاء تحت العتبة",
          en: "Errors under threshold",
        },
        detail: {
          ar: "أخطاء 0.3% مقابل مستقر 0.4% فيستمر التقدم بثقة.",
          en: "Errors 0.3% versus stable 0.4%, so advancement continues confidently.",
        },
        examples: ["0.3%"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "تقدم 25%",
          en: "Advance 25%",
        },
        role: {
          ar: "نسبة أكبر وقياس جديد",
          en: "Larger share, new measurement",
        },
        detail: {
          ar: "خطوة أوسع بنافذة تحليل جديدة لا افتراض نجاح سابق.",
          en: "A wider step with a new analysis window, not assumed prior success.",
        },
        examples: ["weight 25%"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "تدهور مكتشف",
          en: "Degradation detected",
        },
        role: {
          ar: "أخطاء 2.8% فوق عتبة",
          en: "Errors 2.8% over threshold",
        },
        detail: {
          ar: "تحليل آلي يحكم فشلًا قبل وصول العيب لكل المستخدمين.",
          en: "Automated analysis judges failure before the flaw reaches all users.",
        },
        examples: ["2.8%"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "تراجع آلي",
          en: "Auto rollback",
        },
        role: {
          ar: "عودة حركة للمستقر",
          en: "Traffic returns to stable",
        },
        detail: {
          ar: "حركة تعود للإصدار المستقر والمعيب خارجها حتى يصلح في Git.",
          en: "Traffic returns to the stable release; the flawed one stays out until fixed in Git.",
        },
        examples: ["rollback"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كناري 5% (Canary 5%)",
          en: "1 · Canary 5%",
        },
        body: {
          ar: "إصدار جديد يعرض لخمسة بالمئة ويقاس بحركة حقيقية.",
          en: "The new release is exposed to five percent and measured with real traffic.",
        },
        nodeIndex: 0,
        payload: "weight 5%",
      },
      {
        title: {
          ar: "2 · تحليل سليم (Healthy analysis)",
          en: "2 · Healthy analysis",
        },
        body: {
          ar: "أخطاء 0.3% مقابل مستقر 0.4% فيستمر التقدم بثقة.",
          en: "Errors 0.3% versus stable 0.4%, so advancement continues confidently.",
        },
        nodeIndex: 1,
        payload: "0.3%",
      },
      {
        title: {
          ar: "3 · تقدم 25% (Advance 25%)",
          en: "3 · Advance 25%",
        },
        body: {
          ar: "خطوة أوسع بنافذة تحليل جديدة لا افتراض نجاح سابق.",
          en: "A wider step with a new analysis window, not assumed prior success.",
        },
        nodeIndex: 2,
        payload: "weight 25%",
      },
      {
        title: {
          ar: "4 · تدهور مكتشف (Degradation detected)",
          en: "4 · Degradation detected",
        },
        body: {
          ar: "تحليل آلي يحكم فشلًا قبل وصول العيب لكل المستخدمين.",
          en: "Automated analysis judges failure before the flaw reaches all users.",
        },
        nodeIndex: 3,
        payload: "2.8%",
      },
      {
        title: {
          ar: "5 · تراجع آلي (Auto rollback)",
          en: "5 · Auto rollback",
        },
        body: {
          ar: "حركة تعود للإصدار المستقر والمعيب خارجها حتى يصلح في Git.",
          en: "Traffic returns to the stable release; the flawed one stays out until fixed in Git.",
        },
        nodeIndex: 4,
        payload: "rollback",
      },
    ],
  },
  "platform-engineering/adoption-metrics-dora-space": {
    title: {
      ar: "محاكاة: لوحة قياسات متوازنة (Balanced Metrics)",
      en: "Simulation: balanced metrics board",
    },
    intro: {
      ar: "تابع ربع منصة بأرقام سرعة واستقرار ورضا وتبنٍّ تحرس بعضها من قانون غودهارت.",
      en: "Follow a platform quarter with speed, stability, satisfaction, and adoption numbers guarding each other from Goodhart's law.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "سرعة DORA",
          en: "DORA speed",
        },
        role: {
          ar: "نشر يومي وزمن ساعات",
          en: "Daily deploy, hours lead time",
        },
        detail: {
          ar: "تكرار نشر وزمن تغيير يقيسان سرعة تسليم حقيقية.",
          en: "Deployment frequency and lead time measure real delivery speed.",
        },
        examples: ["daily", "6h"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "استقرار DORA",
          en: "DORA stability",
        },
        role: {
          ar: "فشل منخفض واسترداد سريع",
          en: "Low failure, fast restore",
        },
        detail: {
          ar: "نسبة فشل تغيير وزمن استرداد يحرسان سرعة متهورة.",
          en: "Change failure rate and restore time guard reckless speed.",
        },
        examples: ["4%", "35m"],
        hue: 230,
      },
      {
        id: "node-3",
        label: {
          ar: "رضا SPACE",
          en: "SPACE satisfaction",
        },
        role: {
          ar: "رضا وتدفق بلا احتراق",
          en: "Satisfaction and flow, no burnout",
        },
        detail: {
          ar: "رضا مطورين وتدفق بلا مقاطعات يكشفان احتراقًا يخفيه نشاط.",
          en: "Developer satisfaction and uninterrupted flow reveal burnout activity hides.",
        },
        examples: ["4.1/5"],
        hue: 195,
      },
      {
        id: "node-4",
        label: {
          ar: "تبنٍّ طوعي",
          en: "Voluntary adoption",
        },
        role: {
          ar: "مسارات تستخدم بحب",
          en: "Paths used willingly",
        },
        detail: {
          ar: "نسبة خدمات على مسار ذهبي بلا إجبار تقيس منتجًا.",
          en: "Share of services on a golden path without coercion measures a product.",
        },
        examples: ["78%"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "حكم متوازن",
          en: "Balanced verdict",
        },
        role: {
          ar: "قصة لا رقم وحيد",
          en: "A story, not a lone number",
        },
        detail: {
          ar: "أرقام مجتمعة أصعب تزويرًا من مؤشر وحيد هدفًا.",
          en: "Combined numbers are harder to fake than a lone target metric.",
        },
        examples: ["balanced"],
        hue: 125,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · سرعة DORA (DORA speed)",
          en: "1 · DORA speed",
        },
        body: {
          ar: "تكرار نشر وزمن تغيير يقيسان سرعة تسليم حقيقية.",
          en: "Deployment frequency and lead time measure real delivery speed.",
        },
        nodeIndex: 0,
        payload: "daily",
      },
      {
        title: {
          ar: "2 · استقرار DORA (DORA stability)",
          en: "2 · DORA stability",
        },
        body: {
          ar: "نسبة فشل تغيير وزمن استرداد يحرسان سرعة متهورة.",
          en: "Change failure rate and restore time guard reckless speed.",
        },
        nodeIndex: 1,
        payload: "4%",
      },
      {
        title: {
          ar: "3 · رضا SPACE (SPACE satisfaction)",
          en: "3 · SPACE satisfaction",
        },
        body: {
          ar: "رضا مطورين وتدفق بلا مقاطعات يكشفان احتراقًا يخفيه نشاط.",
          en: "Developer satisfaction and uninterrupted flow reveal burnout activity hides.",
        },
        nodeIndex: 2,
        payload: "4.1/5",
      },
      {
        title: {
          ar: "4 · تبنٍّ طوعي (Voluntary adoption)",
          en: "4 · Voluntary adoption",
        },
        body: {
          ar: "نسبة خدمات على مسار ذهبي بلا إجبار تقيس منتجًا.",
          en: "Share of services on a golden path without coercion measures a product.",
        },
        nodeIndex: 3,
        payload: "78%",
      },
      {
        title: {
          ar: "5 · حكم متوازن (Balanced verdict)",
          en: "5 · Balanced verdict",
        },
        body: {
          ar: "أرقام مجتمعة أصعب تزويرًا من مؤشر وحيد هدفًا.",
          en: "Combined numbers are harder to fake than a lone target metric.",
        },
        nodeIndex: 4,
        payload: "balanced",
      },
    ],
  },
};
