import type { CourseLesson } from "@/data/course-types";

export const platformEngineeringUnit2Lessons: CourseLesson[] = [
  {
    slug: "flux-gitops-vs-argocd",
    titleAr: "Flux مقابل Argo CD: مقارنة GitOps عملية (Flux vs Argo CD)",
    titleEn: "Flux vs Argo CD: A Practical GitOps Comparison",
    summaryAr:
      "Flux من CNCF: مصادر (Sources) وKustomization وHelmRelease ومتحكمات صغيرة متخصصة، مقارنة عادلة مع Argo CD في الواجهة والنموذج والتشغيل، وكيف تختار بمعايير فريقك لا بضجيج السوق.",
    summaryEn:
      "Flux from the CNCF: Sources, Kustomization, HelmRelease, and small specialized controllers, a fair comparison with Argo CD in interface, model, and operations, and choosing by your team's criteria, not market noise.",
    duration: "80 دقيقة",
    source: "https://fluxcd.io/flux/concepts/",
    prerequisitesAr: [
      "GitOps وArgo CD Application من الوحدة 1.",
      "فكرة Helm وKustomize العامة؛ تعمقهما درسان قادمان.",
    ],
    prerequisitesEn: [
      "GitOps and the Argo CD Application from Unit 1.",
      "A general idea of Helm and Kustomize; deep dives come next.",
    ],
    objectivesAr: [
      "شرح نموذج Flux: مصادر ومتحكمات متخصصة.",
      "كتابة GitRepository وKustomization مترابطين.",
      "مقارنة Flux وArgo CD بمعايير تشغيلية عادلة.",
      "اختيار أداة GitOps بمعايير فريق موثقة.",
    ],
    objectivesEn: [
      "Explain Flux's model: sources and specialized controllers.",
      "Write a linked GitRepository and Kustomization.",
      "Compare Flux and Argo CD by fair operational criteria.",
      "Choose a GitOps tool by documented team criteria.",
    ],
    explanationAr: [
      "Flux وكيل GitOps آخر متخرج من CNCF، وفلسفته مختلفة: بدل تطبيق واحد كبير بواجهة غنية، مجموعة متحكمات (Controllers) صغيرة متخصصة على نمط Kubernetes نفسه. متحكم المصدر (Source Controller) يجلب من Git أو مستودعات Helm، ومتحكم Kustomize يطبق المجلدات، ومتحكم Helm يدير إصدارات الرسوم، ومتحكم إشعارات يرسل تنبيهات. كل قطعة مورد Kubernetes أصلي تراه بأدوات العنقود المعتادة.",
      "وحدتا Flux الأساسيتان: المصدر (Source) مثل GitRepository يصف مستودعًا وفرعًا وفترة فحص، والتطبيق Kustomization يربط مصدرًا بمسار ووجهة وفترة مصالحة وتقليم. لا واجهة رسومية مدمجة غنية كArgo CD؛ التجربة سطر أوامر وموارد وصفية، وهو ما يفضله فرق تحب نموذج Kubernetes الصرف وتكره واجهات إضافية تصان وتؤمن.",
      "المقارنة العادلة: Argo CD يتفوق بواجهة بصرية وشجرة موارد وتجربة فرق تطبيق كثيرة ومشاريع حدود جاهزة؛ Flux يتفوق ببساطة متحكمات وتركيب Kubernetes أصلي وتكامل Helm وKustomize عميق وبصمة تشغيل أخف. كلاهما GitOps صحيح بمصالحة وإصلاح ذاتي. الاختيار الخاطئ الحقيقي هو التبديل كل سنة بلا سبب؛ اختر بمعايير فريقك واثبت وعمّق.",
      "في مثال مستودع GitOps يزامنه Flux كل دقيقة اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما زمن من دمج Git حتى التطبيق الذي سيتحرك، وما أسوأ فشل محتمل مثل فترة فحص طويلة فتتأخر التغييرات وتظن النشر معطلًا؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير فترة المصالحة interval في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "Flux is another graduated CNCF GitOps agent with a different philosophy: instead of one big application with a rich interface, a set of small specialized controllers in Kubernetes' own style. The source controller fetches from Git or Helm repositories, the kustomize controller applies folders, the helm controller manages chart releases, and a notification controller sends alerts. Every piece is a native Kubernetes resource seen with usual cluster tools.",
      "Flux's two core units: a source such as GitRepository describing a repository, branch, and check interval, and a Kustomization binding a source to a path, destination, reconciliation interval, and prune. There is no rich built-in graphical interface like Argo CD; the experience is command line and declarative resources, which teams loving the pure Kubernetes model and disliking extra interfaces to maintain and secure prefer.",
      "The fair comparison: Argo CD wins on visual interface, resource tree, many application teams' experience, and ready project boundaries; Flux wins on controller simplicity, native Kubernetes composition, deep Helm and Kustomize integration, and a lighter operational footprint. Both are correct GitOps with reconciliation and self-heal. The truly wrong choice is switching yearly without cause; choose by your team's criteria, then commit and deepen.",
      "In the example of a GitOps repository Flux syncs every minute, ask three questions before any decision: who benefits, which time from Git merge to application will move, and what is the worst plausible failure such as a long check interval delaying changes so deployment looks broken? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing the reconciliation interval in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "GitRepository وKustomization مترابطان",
          en: "Linked GitRepository and Kustomization",
        },
        paragraphs: {
          ar: [
            "المورد الأول يصف المصدر: مستودع وفرع وفترة فحص دقيقة. الثاني يصف التطبيق: من هذا المصدر خذ مجلد الإنتاج وطبقه في مساحة الأسماء وصالح كل خمس دقائق وقلّم اليتيم. لاحظ أن كل شيء موارد Kubernetes بمساحة أسماء flux-system غالبًا، تراجعها وتدققها بأدوات العنقود نفسها بلا واجهة خاصة.",
            "فترة المصالحة (interval) مقايضة: قصيرة تعني استجابة سريعة وحمل فحص أعلى، وطويلة تعني هدوءًا وتأخرًا. خطافات الويب (Webhooks) تحل المقايضة بإشعار فوري عند الدمج مع فحص دوري احتياطي. ابدأ بدقيقة للمصدر وخمس للتطبيق وراقب الحمل.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — فترة المصالحة interval — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The first resource describes the source: repository, branch, one-minute check interval. The second describes application: from this source take the production folder, apply it in the namespace, reconcile every five minutes, prune orphans. Notice everything is Kubernetes resources, usually in flux-system namespace, reviewed and audited with cluster tools themselves, no special interface.",
            "The reconciliation interval is a trade-off: short means fast response and higher check load, long means calm and delay. Webhooks dissolve the trade-off with instant notification on merge plus periodic fallback checks. Start with one minute for source and five for application, and watch load.",
            "Try it yourself now: change one value in the example above — the reconciliation interval — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# مصدر Flux: مستودع Git يُفحص كل دقيقة\napiVersion: source.toolkit.fluxcd.io/v1\nkind: GitRepository\nmetadata:\n  name: gitops\n  namespace: flux-system\nspec:\n  interval: 1m                 # فترة فحص المصدر\n  url: https://github.com/example/gitops.git\n  ref:\n    branch: main\n---\n# تطبيق Flux: مجلد إنتاج يصالح كل خمس دقائق\napiVersion: kustomize.toolkit.fluxcd.io/v1\nkind: Kustomization\nmetadata:\n  name: payments\n  namespace: flux-system\nspec:\n  interval: 5m                 # فترة المصالحة\n  path: ./apps/payments/production\n  prune: true                  # تقليم اليتيم\n  sourceRef:\n    kind: GitRepository\n    name: gitops\n  targetNamespace: production",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "source=gitops interval=1m kustomization=payments prune=true (تحقق YAML محلي؛ عنقود موثق)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "Flux بلا واجهة غنية قرار لا نقص",
            en: "Flux's lack of a rich UI is a decision, not a gap",
          },
          body: {
            ar: "فرق تحب نموذج Kubernetes الصرف تراه ميزة؛ فرق تطبيق كثيرة تحتاج الواجهة.",
            en: "Teams loving the pure Kubernetes model see it as a feature; many application teams need the UI.",
          },
        },
      },
      {
        title: {
          ar: "قرار الاختيار بمعايير فريقك",
          en: "Choosing by your team's criteria",
        },
        paragraphs: {
          ar: [
            "اكتب معاييرك قبل رؤية العروض: كم فريق تطبيق سيستخدم الواجهة؟ هل لديك خبرة Kubernetes عميقة؟ هل تحتاج حدود مشاريع جاهزة؟ هل تفضل بصمة تشغيل خفيفة؟ قيّم كل أداة من 1 إلى 5 في كل معيار بوزن، ووثق القرار وسببه وتاريخ مراجعته. قرار موثق بمعايير يصمد أمام موجات السوق ويعلم الفريق الجديد لماذا اخترنا.",
            "الكود التالي نموذج تقييم مرجح بسيط؛ غيّر الأوزان لتعكس فريقك وستتغير النتيجة بصدق. لا توجد أداة فائزة مطلقًا؛ توجد أداة أنسب لسياق.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — فترة المصالحة interval — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Write your criteria before seeing demos: how many application teams will use the interface? Do you have deep Kubernetes expertise? Do you need ready project boundaries? Do you prefer a light operational footprint? Score each tool 1–5 per weighted criterion, and document the decision, its reason, and review date. A criteria-documented decision withstands market waves and teaches new teammates why we chose.",
            "The code below is a simple weighted scoring model; change the weights to reflect your team and the result changes honestly. There is no absolute winning tool; there is a tool fitting a context.",
            "Try it yourself now: change one value in the example above — the reconciliation interval — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم مرجح لأداتي GitOps بمعايير فريق\ncriteria = {"ui": (3, 5, 2), "k8s_native": (2, 3, 5), "boundaries": (2, 5, 3)}\nargo = sum(w * a for w, a, f in criteria.values())\nflux = sum(w * f for w, a, f in criteria.values())\nprint(f"argo={argo} flux={flux}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "argo=31 flux=22",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اثبت وعمّق بعد الاختيار",
            en: "Commit and deepen after choosing",
          },
          body: {
            ar: "التبديل السنوي بلا سبب أغلى من أي فرق بين الأداتين.",
            en: "Yearly switching without cause costs more than any difference between the two tools.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول مقارنة: Flux وArgo CD",
          en: "Comparison table: Flux and Argo CD",
        },
        headers: {
          ar: ["الوجه", "Argo CD", "Flux"],
          en: ["Aspect", "Argo CD", "Flux"],
        },
        rows: [
          {
            cellsAr: [
              "الواجهة",
              "بصرية غنية وشجرة موارد",
              "سطر أوامر وموارد وصفية",
            ],
            cellsEn: [
              "Interface",
              "Rich visual, resource tree",
              "Command line, declarative resources",
            ],
          },
          {
            cellsAr: [
              "النموذج",
              "تطبيق Application ومشاريع",
              "مصادر ومتحكمات متخصصة",
            ],
            cellsEn: [
              "Model",
              "Application and Projects",
              "Sources and specialized controllers",
            ],
          },
          {
            cellsAr: [
              "حدود الفرق",
              "Projects جاهزة",
              "RBAC ومساحات أسماء Kubernetes",
            ],
            cellsEn: [
              "Team boundaries",
              "Ready Projects",
              "Kubernetes RBAC and namespaces",
            ],
          },
          {
            cellsAr: [
              "بصمة التشغيل",
              "أكبر بواجهة وخدمات",
              "أخف بمتحكمات صغيرة",
            ],
            cellsEn: [
              "Operational footprint",
              "Larger with UI and services",
              "Lighter with small controllers",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار بالأشهر لا بالأنسب",
          en: "Mistake: choosing by fame, not fit",
        },
        body: {
          ar: "الشهرة لا تنشر خدمتك؛ معايير فريقك المكتوبة تنشرها.",
          en: "Fame does not deploy your service; your written team criteria do.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أداتا GitOps على نفس الموارد",
          en: "Mistake: two GitOps tools on the same resources",
        },
        body: {
          ar: "وكيلان يصالحان نفس الهدف يتصارعان؛ مالك واحد لكل مورد.",
          en: "Two agents reconciling one target fight; one owner per resource.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فترة مصالحة بلا قياس",
          en: "Mistake: reconciliation interval without measurement",
        },
        body: {
          ar: "قصيرة جدًا حمل، طويلة جدًا تأخر محير؛ قِس واضبط وفعّل خطافات.",
          en: "Too short is load, too long is confusing delay; measure, tune, enable webhooks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب مصدرًا وتطبيقًا",
          en: "Exercise: write a source and application",
        },
        prompt: {
          ar: "اكتب GitRepository لمستودع gitops فرع main فحص دقيقتين، وKustomization لخدمة search مجلد production مصالحة خمس دقائق وتقليم مفعل.",
          en: "Write a GitRepository for the gitops repo, main branch, two-minute check, and a Kustomization for search, production folder, five-minute reconciliation, prune on.",
        },
        requirements: {
          ar: ["موردان مترابطان بالاسم", "فترات وتقليم واضحان"],
          en: ["Two resources linked by name", "Clear intervals and prune"],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وعدّل القيم.",
          en: "Copy the lesson structure and change values.",
        },
        solution: {
          language: "yaml",
          code: "apiVersion: source.toolkit.fluxcd.io/v1\nkind: GitRepository\nmetadata: {name: gitops, namespace: flux-system}\nspec:\n  interval: 2m\n  url: https://github.com/example/gitops.git\n  ref: {branch: main}\n---\napiVersion: kustomize.toolkit.fluxcd.io/v1\nkind: Kustomization\nmetadata: {name: search, namespace: flux-system}\nspec:\n  interval: 5m\n  path: ./apps/search/production\n  prune: true\n  sourceRef: {kind: GitRepository, name: gitops}\n  targetNamespace: production",
          explanation: {
            ar: "مصدران مترابطان جاهزان للمصالحة.",
            en: "Two linked resources ready to reconcile.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم بمعاييرك",
          en: "Exercise: score with your criteria",
        },
        prompt: {
          ar: "فريقك: 30 فريق تطبيق قليل خبرة Kubernetes، يحتاج واجهة وحدودًا جاهزة. قيّم الأداتين بثلاثة معايير مرجحة واختر مع تعليل.",
          en: "Your team: 30 application teams with little Kubernetes experience, needing a UI and ready boundaries. Score both tools on three weighted criteria and choose with reasoning.",
        },
        requirements: {
          ar: ["معايير مرجحة مكتوبة", "اختيار معلل بالسياق"],
          en: ["Written weighted criteria", "Context-justified choice"],
        },
        hint: {
          ar: "الواجهة والحدود وزنها عالٍ هنا.",
          en: "UI and boundaries weigh heavily here.",
        },
        solution: {
          language: "text",
          code: "واجهة وزن3: Argo5 Flux2 | حدود وزن3: Argo5 Flux3\nبساطة وزن1: Argo3 Flux5\nArgo=33 Flux=20 القرار: Argo CD لهذا السياق",
          explanation: {
            ar: "سياق فرق كثيرة قليلة خبرة يرجح الواجهة والحدود الجاهزة.",
            en: "Many low-experience teams tilt toward UI and ready boundaries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Flux متحكمات صغيرة متخصصة على نمط Kubernetes الصرف.",
      "المصدر GitRepository والتطبيق Kustomization وحدتاه الأساسيتان.",
      "Argo CD واجهة وحدود جاهزة؛ Flux خفة وتركيب أصلي.",
      "كلاهما GitOps صحيح؛ الاختيار بمعايير فريق موثقة.",
      "وكيل واحد لكل مورد؛ التبديل السنوي أغلى خطأ.",
    ],
    takeawaysEn: [
      "Flux is small specialized controllers in pure Kubernetes style.",
      "GitRepository source and Kustomization application are its core units.",
      "Argo CD offers UI and ready boundaries; Flux offers lightness and native composition.",
      "Both are correct GitOps; choose by documented team criteria.",
      "One agent per resource; yearly switching is the costliest mistake.",
    ],
    glossary: [
      {
        term: "المتحكم (Controller)",
        definition: {
          ar: "مكون يراقب حالة ويصالحها نحو المرغوب باستمرار.",
          en: "A component watching state and continuously reconciling toward desired.",
        },
      },
      {
        term: "المصدر (Source)",
        definition: {
          ar: "وصف مستودع Git أو Helm يجلب منه Flux.",
          en: "Description of a Git or Helm repository Flux fetches from.",
        },
      },
      {
        term: "فترة المصالحة (Interval)",
        definition: {
          ar: "كل كم يعيد الوكيل الفحص والمصالحة.",
          en: "How often the agent re-checks and reconciles.",
        },
      },
      {
        term: "خطاف الويب (Webhook)",
        definition: {
          ar: "إشعار فوري عند حدث كدمج Git.",
          en: "Instant notification on an event like a Git merge.",
        },
      },
      {
        term: "البصمة التشغيلية (Operational Footprint)",
        definition: {
          ar: "كلفة تشغيل الأداة وصيانتها وتأمينها.",
          en: "Cost of running, maintaining, and securing a tool.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فترات مصالحة نموذجية\nfor name, minutes in [("source", 1), ("app", 5)]:\n    print(f"{name} every {minutes}m")',
    quiz: [
      {
        questionAr: "فريق Kubernetes خبير يكره واجهات إضافية. الترجيح الأقرب؟",
        questionEn:
          "A Kubernetes-expert team dislikes extra interfaces. Closest tilt?",
        optionsAr: [
          "Argo CD لواجهته البصرية الغنية وشجرة موارده",
          "لا أداة GitOps أصلًا والعودة للنشر اليدوي",
          "أداتان معًا على نفس الموارد لضمان الأمان",
          "Flux لمتحكماته الصغيرة ونموذجه الأصلي الخفيف",
        ],
        optionsEn: [
          "Argo CD for its rich visual interface and resource tree",
          "No GitOps tool at all and return to manual deployment",
          "Both tools together on same resources for safety",
          "Flux for its small controllers and light native model",
        ],
        answer: 3,
        explanationAr: "السياق يرجح Flux هنا.",
        explanationEn: "Context tilts to Flux here.",
      },
      {
        questionAr: "ما وحدتا Flux الأساسيتان؟",
        questionEn: "What are Flux's two core units?",
        optionsAr: [
          "مصدر GitRepository وتطبيق Kustomization",
          "تطبيق ومشروع بحدود فرق ومستودعات جاهزة",
          "قالب وكتالوج في بوابة مطور موحدة الواجهة",
          "رسم Helm وقيم بيئات متعددة الطبقات فقط",
        ],
        optionsEn: [
          "A GitRepository source and Kustomization application",
          "An application and project with ready team boundaries",
          "A template and catalog in a unified developer portal",
          "A Helm chart and multi-layer environment values only",
        ],
        answer: 0,
        explanationAr: "مصدر وتطبيق مترابطان بالاسم.",
        explanationEn: "A source and application linked by name.",
      },
      {
        questionAr: "تغييرات Git تصل بعد ساعة في Flux. أول فحص؟",
        questionEn: "Git changes arrive after an hour in Flux. First check?",
        optionsAr: [
          "ألوان سجل المتحكم وشكل رسائل الخطأ فيه",
          "فترة مصالحة المصدر وغياب خطافات الويب",
          "اسم مساحة الأسماء وعدد حروفها الكاملة",
          "لغة كتابة ملفات YAML في المستودع نفسه",
        ],
        optionsEn: [
          "Colors of the controller log and shape of its error messages",
          "Source reconciliation interval and missing webhooks",
          "Namespace name and its complete letter count",
          "Language of YAML files in the repository itself",
        ],
        answer: 1,
        explanationAr: "الفترة الطويلة بلا خطافات تأخير متوقع.",
        explanationEn: "Long interval without webhooks means expected delay.",
      },
      {
        questionAr: "وكيلا GitOps يصالحان نفس الخدمة. النتيجة المتوقعة؟",
        questionEn:
          "Two GitOps agents reconcile the same service. Expected result?",
        optionsAr: [
          "أمان مضاعف وسرعة نشر أعلى في كل مرة",
          "لا أثر إطلاقًا لأن الوكلاء يتعاونون تلقائيًا",
          "صراع مصالحة وتذبذب حالة يصعب تشخيصه",
          "حذف تلقائي للمستودع من GitHub فورًا",
        ],
        optionsEn: [
          "Doubled safety and higher deployment speed every time in all cases without any exception",
          "No effect at all because agents cooperate automatically",
          "Reconciliation conflict and state oscillation hard to diagnose",
          "Automatic repository deletion from GitHub immediately",
        ],
        answer: 2,
        explanationAr: "مالك واحد لكل مورد قاعدة ذهبية.",
        explanationEn: "One owner per resource is a golden rule.",
      },
    ],
  },
  {
    slug: "helm-charts-values-releases",
    titleAr: "Helm: الرسوم والقيم والإصدارات (Helm Charts & Values)",
    titleEn: "Helm: Charts, Values, and Releases",
    summaryAr:
      "Helm مدير حزم Kubernetes: رسم (Chart) بقوالب وقيم (Values) لكل بيئة، إصدار (Release) قابل للتراجع، مستودعات رسوم، وHelmRelease في Flux أو مصدر Helm في Argo CD، ومخاطر قوالب معقدة لا يفهمها أحد.",
    summaryEn:
      "Helm, the Kubernetes package manager: a chart with templates and per-environment values, a rollback-able release, chart repositories, HelmRelease in Flux or Helm source in Argo CD, and the risks of over-complex templates nobody understands.",
    duration: "85 دقيقة",
    source: "https://helm.sh/docs/",
    prerequisitesAr: [
      "وصف Deployment وYAML.",
      "GitOps: المكتوب في Git يطبق آليًا.",
    ],
    prerequisitesEn: [
      "Deployment descriptors and YAML.",
      "GitOps: what is written in Git applies automatically.",
    ],
    objectivesAr: [
      "شرح رسم Helm وبنيته: Chart.yaml وقوالب وقيم.",
      "كتابة قيم بيئة إنتاج لخدمة بلا لمس القوالب.",
      "التمييز بين رسم وإصدار وقيم افتراضية ومتجاوزة.",
      "ربط Helm بGitOps عبر Argo CD أو Flux بأمان.",
    ],
    objectivesEn: [
      "Explain a Helm chart's structure: Chart.yaml, templates, values.",
      "Write production values for a service without touching templates.",
      "Distinguish chart, release, default values, and overrides.",
      "Bind Helm to GitOps via Argo CD or Flux safely.",
    ],
    explanationAr: [
      "Helm مدير حزم (Package Manager) لKubernetes كما أن apt لينكس: بدل نسخ ملفات YAML لكل خدمة وبيئة وتعديلها يدويًا، تصنع رسمًا (Chart) واحدًا فيه قوالب (Templates) بمتغيرات، وملف قيم (Values) يعبئ المتغيرات لكل بيئة: نسخ قليلة في تطوير وكثيرة في إنتاج، صورة مختلفة، حدود موارد مختلفة. الرسم الواحد يولد ملفات صحيحة لكل بيئة، والتعديل في مكان واحد يصل للجميع.",
      "بنية الرسم بسيطة: Chart.yaml فيه الاسم والإصدار، مجلد templates فيه ملفات Kubernetes بقوالب Go، وvalues.yaml قيم افتراضية آمنة. حين تثبت رسمًا ينشأ إصدار (Release) مسمى بتاريخه، والتراجع (Rollback) عودة لإصدار سابق بأمر واحد. لكن في GitOps لا تثبت يدويًا؛ Argo CD أو Flux يقرأ الرسم والقيم من Git ويطبق، فتبقى الحقيقة في Git لا في ذاكرة أوامر.",
      "خطر Helm الأكبر قوالب تتحول لغة برمجة كاملة بشروط وحلقات متداخلة لا يجرؤ أحد على لمسها. القاعدة: قوالب بسيطة وقيم واضحة، وتعقيد في القيم لا في المنطق. ورسوم الطرف الثالث من مستودعات (Chart Repositories) مريحة لكنها كود غريب يعمل في عنقودك: ثبت إصدارها وراجع قيمها وافحص صورها قبل الثقة.",
      "الخلاصة العملية من رسم خدمة ويب بقيم تطوير وإنتاج أن عدد النسخ في قيم الإنتاج ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في زمن توليد ملفات بيئة جديدة من الرسم وفي ثقة الفرق وفي كلفة الحوادث. احذر قالب معقد بشروط متداخلة يكسر بيئة واحدة صامتًا بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "Helm is a package manager for Kubernetes as apt is for Linux: instead of copying YAML files per service and environment and hand-editing them, you make one chart with templates containing variables, and a values file filling variables per environment: few replicas in dev, many in production, different image, different resource limits. One chart generates correct files for every environment, and a change in one place reaches all.",
      "A chart's structure is simple: Chart.yaml holds name and version, a templates folder holds Kubernetes files with Go templates, and values.yaml holds safe defaults. Installing a chart creates a named release with history, and rollback returns to a previous release in one command. But in GitOps you do not install by hand; Argo CD or Flux reads chart and values from Git and applies, keeping truth in Git, not command memory.",
      "Helm's biggest risk is templates becoming a full programming language with nested conditions and loops nobody dares touch. The rule: simple templates, clear values, complexity in values not logic. Third-party charts from repositories are convenient but foreign code running in your cluster: pin their version, review their values, and scan their images before trusting.",
      "The practical summary from a web-service chart with dev and production values is that replica count in production values is not a technical detail but a product and operations decision together: it affects time to generate a new environment's files from the chart, team trust, and incident cost. Guard against a complex nested-condition template silently breaking one environment with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "رسم وقيم إنتاج سطرًا سطرًا",
          en: "A chart and production values, line by line",
        },
        paragraphs: {
          ar: [
            "ملف Chart.yaml هوية الرسم وإصداره، وقيم الإنتاج تتجاوز الافتراضيات: خمس نسخ وصورة مثبتة وحدود موارد سخية. لاحظ أنك لا تلمس القوالب إطلاقًا لتغيير بيئة؛ القيم وحدها تتغير وتراجع في Git كأي كود. هذا الفصل بين الشكل (قالب) والقرار (قيم) هو قيمة Helm الحقيقية.",
            "القيم الافتراضية في الرسم يجب أن تكون آمنة ومحافظة: نسخة واحدة وحدود صغيرة، فمن يثبت بلا قيم لا يحرق ميزانية ولا يفتح بابًا. قيم الإنتاج صريحة وكاملة ومراجعة، لأنها قرار تشغيل لا تفصيل تقني.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — عدد النسخ في قيم الإنتاج — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Chart.yaml is the chart's identity and version, and production values override defaults: five replicas, pinned image, generous resource limits. Notice you never touch templates to change an environment; only values change, reviewed in Git like any code. This separation of shape (template) from decision (values) is Helm's real value.",
            "A chart's default values must be safe and conservative: one replica, small limits, so installing without values burns no budget and opens no door. Production values are explicit, complete, and reviewed, because they are an operational decision, not a technical detail.",
            "Try it yourself now: change one value in the example above — replica count in production values — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# هوية رسم Helm وإصداره\napiVersion: v2\nname: web-service\ndescription: رسم خدمة ويب قياسي للمسار الذهبي\ntype: application\nversion: 1.2.0        # إصدار الرسم نفسه\nappVersion: "1.4.2"   # إصدار التطبيق الافتراضي\n---\n# قيم إنتاج: تتجاوز الافتراضيات دون لمس القوالب\nreplicaCount: 5\nimage:\n  repository: registry.example.io/payments\n  tag: "1.4.2"        # إصدار مثبت لا latest\nresources:\n  limits: {cpu: "500m", memory: "512Mi"}\n  requests: {cpu: "250m", memory: "256Mi"}',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "chart=web-service version=1.2.0 replicas=5 tag=1.4.2 (تحقق YAML محلي؛ توليد موثق)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا latest في الإنتاج أبدًا",
            en: "Never latest in production",
          },
          body: {
            ar: "وسم متحرك يعني نشرًا لا تعرف محتواه ولا تستطيع التراجع عنه بدقة.",
            en: "A moving tag means a deployment whose content you do not know and cannot precisely roll back.",
          },
        },
      },
      {
        title: {
          ar: "Helm داخل GitOps بلا أوامر يدوية",
          en: "Helm inside GitOps without manual commands",
        },
        paragraphs: {
          ar: [
            "في Argo CD مصدر Helm يشير لرسم في Git أو مستودع مع ملفات قيم بيئة، فيولد ويزامن كأي تطبيق. في Flux مورد HelmRelease يصف الرسم والقيم وفترة المصالحة والتراجع التلقائي عند فشل ترقية. في الحالتين تغيير قيم الإنتاج طلب دمج مراجع، لا أمر helm upgrade من حاسوب مهندس منتصف الليل.",
            "المثال التالي HelmRelease لFlux بقيم إنتاج وتراجع تلقائي عند فشل الترقية (remediation). لاحظ تثبيت إصدار الرسم بنطاق محافظ: ترقيات صغيرة تلقائية وكبيرة بقرار واعٍ.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — عدد النسخ في قيم الإنتاج — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "In Argo CD a Helm source points at a chart in Git or a repository with environment values files, generating and syncing like any application. In Flux a HelmRelease resource describes chart, values, reconciliation interval, and automatic rollback on upgrade failure. Either way, changing production values is a reviewed pull request, not a helm upgrade command from an engineer's laptop at midnight.",
            "The example below is a Flux HelmRelease with production values and automatic remediation on upgrade failure. Note the chart version pinned to a conservative range: small upgrades automatic, major ones by deliberate decision.",
            "Try it yourself now: change one value in the example above — replica count in production values — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# HelmRelease في Flux: رسم وقيم ومصالحة وتراجع\napiVersion: helm.toolkit.fluxcd.io/v2\nkind: HelmRelease\nmetadata:\n  name: payments\n  namespace: production\nspec:\n  interval: 5m\n  chart:\n    spec:\n      chart: web-service\n      version: "1.2.x"          # ترقيات صغيرة فقط تلقائيًا\n      sourceRef:\n        kind: HelmRepository\n        name: platform-charts\n        namespace: flux-system\n  values:\n    replicaCount: 5\n    image: {tag: "1.4.2"}\n  upgrade:\n    remediation:\n      retries: 3                # تراجع تلقائي عند فشل الترقية',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "helmrelease=payments chart=web-service@1.2.x retries=3 (تحقق YAML محلي؛ عنقود موثق)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تعقيد في القيم لا في القوالب",
            en: "Complexity in values, not templates",
          },
          body: {
            ar: "قالب يقرأه مبتدئ وقيم صريحة خير من منطق عبقري غامض.",
            en: "A template a beginner can read with explicit values beats brilliant opaque logic.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: Helm أم YAML خام؟",
          en: "Decision table: Helm or raw YAML?",
        },
        headers: {
          ar: ["الوضع", "الاختيار", "السبب"],
          en: ["Situation", "Choice", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "خدمات كثيرة متشابهة وبيئات متعددة",
              "رسم Helm واحد بقيم",
              "تعديل واحد يصل للجميع",
            ],
            cellsEn: [
              "Many similar services, multiple environments",
              "One Helm chart with values",
              "One change reaches all",
            ],
          },
          {
            cellsAr: [
              "خدمة وحيدة بسيطة ثابتة",
              "YAML خام في GitOps",
              "لا حاجة لطبقة قوالب",
            ],
            cellsEn: [
              "One simple stable service",
              "Raw YAML in GitOps",
              "No template layer needed",
            ],
          },
          {
            cellsAr: [
              "برنامج طرف ثالث معقد",
              "رسمه الرسمي مثبت الإصدار",
              "خبرة صانعيه في تشغيله",
            ],
            cellsEn: [
              "Complex third-party software",
              "Its official chart, pinned",
              "Makers' expertise in running it",
            ],
          },
          {
            cellsAr: [
              "قوالب بشروط متداخلة كثيرة",
              "تبسيط أو تقسيم رسوم",
              "تعقيد القالب دين صيانة",
            ],
            cellsEn: [
              "Templates with many nested conditions",
              "Simplify or split charts",
              "Template complexity is maintenance debt",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيم افتراضية خطرة",
          en: "Mistake: dangerous default values",
        },
        body: {
          ar: "افتراضي بسخاء وصلاحيات واسعة يفاجئ من يثبت بلا قيم؛ الافتراضي محافظ آمن.",
          en: "Generous defaults with wide permissions surprise value-less installs; defaults must be conservative and safe.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: helm upgrade يدوي في GitOps",
          en: "Mistake: manual helm upgrade inside GitOps",
        },
        body: {
          ar: "أمر يدوي يكسر مصدر الحقيقة ويختفي أو يتصارع مع المصالحة؛ غيّر Git.",
          en: "A manual command breaks the source of truth and vanishes or fights reconciliation; change Git.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم طرف ثالث بلا مراجعة",
          en: "Mistake: third-party chart without review",
        },
        body: {
          ar: "كود غريب بصلاحيات عنقودك؛ ثبت وراجع وافحص قبل الثقة.",
          en: "Foreign code with your cluster's permissions; pin, review, and scan before trusting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيم بيئة تطوير",
          en: "Exercise: dev environment values",
        },
        prompt: {
          ar: "اكتب قيم تطوير لنفس رسم web-service: نسخة واحدة، صورة payments وسم dev-2026.01، حدود موارد صغيرة. قارن بسطرين مع قيم الإنتاج في الدرس.",
          en: "Write dev values for the same web-service chart: one replica, payments image tag dev-2026.01, small resource limits. Compare in two lines with the lesson's production values.",
        },
        requirements: {
          ar: ["قيم كاملة صالحة YAML", "مقارنة واعية بالفرق"],
          en: [
            "Complete valid YAML values",
            "Conscious comparison of differences",
          ],
        },
        hint: {
          ar: "القيم تتغير والقالب ثابت.",
          en: "Values change, template stays.",
        },
        solution: {
          language: "yaml",
          code: 'replicaCount: 1\nimage:\n  repository: registry.example.io/payments\n  tag: "dev-2026.01"\nresources:\n  limits: {cpu: "200m", memory: "256Mi"}\n  requests: {cpu: "100m", memory: "128Mi"}',
          explanation: {
            ar: "تطوير خفيف رخيص وإنتاج قوي سخي من رسم واحد.",
            en: "Light cheap dev and strong generous production from one chart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب أثر تعديل قالب",
          en: "Exercise: compute a template change's reach",
        },
        prompt: {
          ar: "رسم واحد يخدم 40 خدمة في 3 بيئات. تعديل أمني في القالب يصل لكل التركيبات. كم تركيبة تستفيد؟ وما خطر نفس الرقم؟",
          en: "One chart serves 40 services in 3 environments. A security template fix reaches all combinations. How many benefit? What is the same number's risk?",
        },
        requirements: {
          ar: ["عدد صحيح", "خطر التكاثر وعلاجه"],
          en: ["Correct count", "Multiplication risk and cure"],
        },
        hint: {
          ar: "اضرب الخدمات في البيئات.",
          en: "Multiply services by environments.",
        },
        solution: {
          language: "python",
          code: '# تركيبات يخدمها رسم واحد\nprint(f"combinations={40*3}")',
          explanation: {
            ar: "120 تركيبة تستفيد، وخطأ قالب واحد يمس 120: اختبار وترويج تدريجي.",
            en: "120 combinations benefit, and one template flaw touches 120: test and promote gradually.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Helm رسم بقوالب وقيم تولد ملفات كل بيئة من مصدر واحد.",
      "القالب شكل والقيم قرار؛ تغيير بيئة لا يلمس القوالب.",
      "الافتراضيات محافظة آمنة وقيم الإنتاج صريحة مراجعة.",
      "داخل GitOps لا أوامر يدوية؛ تغيير القيم طلب دمج.",
      "قوالب بسيطة ورسوم غريبة مثبتة مراجعة مفحوصة.",
    ],
    takeawaysEn: [
      "Helm is a chart with templates and values generating every environment from one source.",
      "Template is shape, values are decision; changing environment never touches templates.",
      "Defaults are conservative and safe; production values are explicit and reviewed.",
      "Inside GitOps no manual commands; changing values is a pull request.",
      "Simple templates; foreign charts pinned, reviewed, and scanned.",
    ],
    glossary: [
      {
        term: "الرسم (Chart)",
        definition: {
          ar: "حزمة قوالب وقيم افتراضية لتطبيق Kubernetes.",
          en: "A package of templates and default values for a Kubernetes app.",
        },
      },
      {
        term: "القيم (Values)",
        definition: {
          ar: "متغيرات تعبئ قوالب الرسم لكل بيئة.",
          en: "Variables filling chart templates per environment.",
        },
      },
      {
        term: "الإصدار (Release)",
        definition: {
          ar: "تثبيت مسمى لرسم بقيم محددة وتاريخ تراجع.",
          en: "A named chart installation with specific values and rollback history.",
        },
      },
      {
        term: "مستودع الرسوم (Chart Repository)",
        definition: {
          ar: "مصدر نشر رسوم Helm وإصداراتها.",
          en: "A source publishing Helm charts and their versions.",
        },
      },
      {
        term: "التراجع (Rollback)",
        definition: {
          ar: "عودة لإصدار سابق معروف السلامة.",
          en: "Returning to a previous known-good release.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قيم بيئات من رسم واحد\nfor env, replicas in [("dev", 1), ("staging", 2), ("production", 5)]:\n    print(f"{env} replicas={replicas}")',
    quiz: [
      {
        questionAr: "تغيير عدد نسخ الإنتاج في Helm الصحيح يكون في؟",
        questionEn:
          "Changing production replica count in Helm correctly happens in?",
        optionsAr: [
          "قيم بيئة الإنتاج المراجعة في Git وحده",
          "قوالب الرسم بشروط جديدة معقدة متداخلة كثيرة",
          "أمر يدوي من حاسوب مهندس وقت الحادثة فقط",
          "اسم الرسم وإصداره في ملف Chart.yaml نفسه",
        ],
        optionsEn: [
          "Reviewed production environment values in Git alone",
          "Chart templates with many new complex nested conditions",
          "A manual command from an engineer's laptop during incident only",
          "Chart name and version in Chart.yaml file itself",
        ],
        answer: 0,
        explanationAr: "القيم قرار والقالب شكل.",
        explanationEn: "Values are decision, template is shape.",
      },
      {
        questionAr: "وسم صورة latest في إنتاج GitOps خطره؟",
        questionEn: "Risk of image tag latest in GitOps production?",
        optionsAr: [
          "اسم قصير جدًا لا يفهمه فريق التشغيل ليلًا",
          "محتوى متحرك لا تعرفه ولا تتراجع عنه بدقة",
          "يستهلك مساحة تخزين أكبر من الوسوم المرقمة",
          "يمنع Kubernetes من تشغيل الحاويات أصلًا",
        ],
        optionsEn: [
          "A short name the operations team cannot understand at night in all cases without any exception",
          "Moving content you do not know and cannot precisely roll back",
          "It consumes more storage than numbered tags do",
          "It prevents Kubernetes from running containers at all",
        ],
        answer: 1,
        explanationAr: "الثبات شرط إعادة وتراجع.",
        explanationEn: "Pinning is required for reproducibility and rollback.",
      },
      {
        questionAr: "رسم طرف ثالث قبل تثبيته في عنقودك يجب؟",
        questionEn:
          "Before installing a third-party chart in your cluster you must?",
        optionsAr: [
          "الثقة به لأنه مشهور وعدد نجومه كبير جدًا",
          "تثبيته بصلاحيات واسعة لتجنب أخطاء التشغيل",
          "تثبيت إصداره ومراجعة قيمه وفحص صوره",
          "حذف قيمه الافتراضية كلها دون قراءتها أبدًا",
        ],
        optionsEn: [
          "Trust it because it is famous with very many stars",
          "Install it with wide permissions to avoid runtime errors",
          "Pin its version, review its values, scan its images",
          "Delete all its default values without ever reading them",
        ],
        answer: 2,
        explanationAr: "كود غريب بصلاحياتك يستحق تدقيقًا.",
        explanationEn: "Foreign code with your permissions deserves audit.",
      },
      {
        questionAr: "قوالب رسم بشروط متداخلة لا يفهمها أحد. الحكم؟",
        questionEn:
          "Chart templates with nested conditions nobody understands. Verdict?",
        optionsAr: [
          "عبقرية هندسية يجب الاحتفال بها وتعميمها",
          "دليل أن Helm لا يصلح لأي استخدام عملي",
          "مشكلة ألوان محرر فقط لا علاقة لها بالصيانة",
          "دين صيانة؛ بسّط القوالب وانقل التعقيد للقيم",
        ],
        optionsEn: [
          "Engineering genius to celebrate and generalize everywhere in all cases without any exception",
          "Proof Helm fits no practical use whatsoever",
          "Only an editor-color problem unrelated to maintenance",
          "Maintenance debt; simplify templates, move complexity to values",
        ],
        answer: 3,
        explanationAr: "البساطة في القالب شرط صيانة.",
        explanationEn: "Template simplicity is a maintenance requirement.",
      },
    ],
  },
  {
    slug: "kustomize-overlays-packaging-decision",
    titleAr: "Kustomize: الطبقات وقرار التغليف (Kustomize Overlays)",
    titleEn: "Kustomize: Overlays and the Packaging Decision",
    summaryAr:
      "Kustomize بلا قوالب: قاعدة (Base) YAML خام وطبقات (Overlays) لكل بيئة ترقّع (Patch) الفروق فقط، مدمج في kubectl وArgo CD وFlux، وقرار عملي بين Helm وKustomize وYAML الخام بمعايير واضحة.",
    summaryEn:
      "Kustomize without templates: a raw YAML base and per-environment overlays patching only differences, built into kubectl, Argo CD, and Flux, and a practical Helm vs Kustomize vs raw YAML decision with clear criteria.",
    duration: "80 دقيقة",
    source: "https://kustomize.io/",
    prerequisitesAr: [
      "Helm رسم وقيم من الدرس السابق.",
      "YAML خام لوصف Deployment.",
    ],
    prerequisitesEn: [
      "Helm chart and values from the previous lesson.",
      "Raw YAML for a Deployment descriptor.",
    ],
    objectivesAr: [
      "شرح قاعدة وطبقات وترقيع في Kustomize.",
      "كتابة kustomization.yaml لبيئة إنتاج ترقّع النسخ والصورة.",
      "التمييز بين فلسفة Helm القالبية وKustomize الترقيعية.",
      "اتخاذ قرار تغليف موثق بمعايير خدمة وبيئة.",
    ],
    objectivesEn: [
      "Explain base, overlays, and patches in Kustomize.",
      "Write a production kustomization.yaml patching replicas and image.",
      "Distinguish Helm's template philosophy from Kustomize's patch philosophy.",
      "Make a documented packaging decision by service and environment criteria.",
    ],
    explanationAr: [
      "Kustomize أداة تغليف بفلسفة معاكسة لHelm: لا قوالب ولا متغيرات داخل الملفات، بل YAML خام صالح كما هو في قاعدة (Base) مشتركة، وطبقات (Overlays) لكل بيئة ترقّع (Patch) الفروق فقط: نسخ أكثر في إنتاج، صورة مختلفة، حدود أكبر. ما تراه في القاعدة هو ما يعمل تقريبًا، والفرق بين البيئات ملفات صغيرة صريحة تراجعها العين بسرعة.",
      "Kustomize مدمج في kubectl نفسه وفي Argo CD وFlux أصليًا، فلا طبقة تثبيت إضافية. ملف kustomization.yaml يعلن الموارد والطبقة والترقيعات ومحولات كوسوم مشتركة ومساحة أسماء. الناتج النهائي YAML كامل تولده الأداة وتراجعه قبل التطبيق، وهو ما يحبه فرق تريد رؤية الحقيقة النهائية لا تخيلها من قوالب.",
      "القرار بين Helm وKustomize ليس دينًا: Helm أقوى حين توزع برنامجًا لغيرك بقيم كثيرة أو تستهلك رسوم طرف ثالث؛ Kustomize أبسط حين خدماتك الداخلية ببيئات فروقها قليلة وفريقك يفضل YAML صريحًا؛ والخام يكفي خدمة وحيدة ثابتة. كثير من المنصات تستخدم الاثنين: Helm لبرامج الغير وKustomize لخدماتها، وكلاهما تحت GitOps واحد.",
      "طبّق هذا على قاعدة مدفوعات وطبقة إنتاج ترقّع النسخ: لو غيّرت ترقيع عدد النسخ في طبقة الإنتاج دون قياس، قد تظهر النتيجة في حجم فرق ملفات بيئة عن القاعدة متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو ترقيع يستهدف اسمًا تغير فيصمت الفرق عن البيئة؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "Kustomize is a packaging tool with the opposite philosophy to Helm: no templates or variables inside files, but raw valid YAML in a shared base, and per-environment overlays patching only differences: more replicas in production, a different image, bigger limits. What you see in the base is nearly what runs, and environment differences are small explicit files the eye reviews quickly.",
      "Kustomize is built into kubectl itself and natively into Argo CD and Flux, so no extra install layer. A kustomization.yaml declares resources, the base, patches, and transformers like common labels and namespace. The final output is complete YAML the tool generates for review before applying, which teams wanting to see final truth rather than imagine it from templates love.",
      "The Helm vs Kustomize decision is not religion: Helm is stronger when distributing software to others with many values or consuming third-party charts; Kustomize is simpler when your internal services have few environment differences and your team prefers explicit YAML; raw suffices for one stable service. Many platforms use both: Helm for others' software, Kustomize for their own services, both under one GitOps.",
      "Apply this to a payments base with a production overlay patching replicas: changing the replica patch in the production overlay without measurement may surface in size of an environment's diff from the base late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is a patch targeting a renamed resource silently missing the environment; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "قاعدة وطبقة إنتاج سطرًا سطرًا",
          en: "Base and production overlay, line by line",
        },
        paragraphs: {
          ar: [
            "القاعدة ملف Deployment عادي بنسختين وصورة افتراضية ووسوم. طبقة الإنتاج ملف kustomization.yaml يشير للقاعدة ويرقّع النسخ إلى خمس والصورة إلى إصدار مثبت ومساحة الأسماء إلى production. لاحظ أن فرق الإنتاج كله أسطر قليلة صريحة؛ مراجع طلب الدمج يرى قرار الإنتاج كاملًا في شاشة واحدة.",
            "الترقيع الاستراتيجي (Strategic Merge Patch) يدمج حقولًا محددة دون إعادة كتابة المورد كله. إن تغير اسم المورد في القاعدة ولم يتحدث الترقيع، قد يصمت الفرق؛ اختبار توليد الطبقات في خط البناء (CI) يكشف ذلك قبل النشر.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — ترقيع عدد النسخ في طبقة الإنتاج — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The base is an ordinary Deployment file with two replicas, a default image, and labels. The production overlay is a kustomization.yaml pointing at the base and patching replicas to five, image to a pinned version, and namespace to production. Notice the whole production difference is a few explicit lines; a pull-request reviewer sees the entire production decision on one screen.",
            "A strategic merge patch merges specific fields without rewriting the whole resource. If the base resource is renamed and the patch is not updated, the difference may silently vanish; testing overlay generation in CI catches that before deployment.",
            "Try it yourself now: change one value in the example above — the replica patch in the production overlay — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# طبقة إنتاج Kustomize: فروق صريحة قليلة عن القاعدة\napiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nnamespace: production          # مساحة أسماء الإنتاج\nresources:\n  - ../../base                 # القاعدة المشتركة\nimages:\n  - name: payments             # صورة القاعدة\n    newName: registry.example.io/payments\n    newTag: "1.4.2"           # إصدار إنتاج مثبت\npatches:\n  - patch: |-\n      apiVersion: apps/v1\n      kind: Deployment\n      metadata:\n        name: payments\n      spec:\n        replicas: 5            # فرق الإنتاج: خمس نسخ\ncommonLabels:\n  env: production              # وسم مشترك لكل الموارد',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "kustomization=production replicas=5 tag=1.4.2 (تحقق YAML محلي؛ توليد موثق)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "راجع الناتج النهائي لا النية",
            en: "Review final output, not intent",
          },
          body: {
            ar: "ولّد YAML الطبقة في CI واعرض فرقه؛ العين ترى الحقيقة كاملة.",
            en: "Generate the overlay YAML in CI and show its diff; the eye sees full truth.",
          },
        },
      },
      {
        title: {
          ar: "قرار التغليف بمعايير مكتوبة",
          en: "The packaging decision with written criteria",
        },
        paragraphs: {
          ar: [
            "اسأل أربعة أسئلة: هل توزع لغيرك أم تخدم نفسك؟ كم فرقًا بين البيئات؟ هل تستهلك رسوم طرف ثالث؟ ما خبرة فريقك وذوقه؟ إجاباتك ترسم القرار: توزيع وقيم كثيرة Helm، فروق قليلة وYAML صريح Kustomize، خدمة وحيدة خام. وثق القرار لكل فئة خدمة لا لكل خدمة على حدة، فتتوحد المنصة ولا تتشتت.",
            "الوصف التالي يوثق قرار تغليف منصة كبيانات قابلة للمراجعة والتحديث، بدل أن يعيش القرار في رؤوس مؤسسي الفريق ويضيع برحيلهم.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — ترقيع عدد النسخ في طبقة الإنتاج — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Ask four questions: distributing to others or serving yourself? How many environment differences? Consuming third-party charts? What is your team's experience and taste? Answers draw the decision: distribution and many values Helm, few differences and explicit YAML Kustomize, one service raw. Document the decision per service category, not per service, so the platform unifies instead of fragmenting.",
            "The descriptor below documents a platform packaging decision as reviewable, updatable data, instead of the decision living in founders' heads and vanishing when they leave.",
            "Try it yourself now: change one value in the example above — the replica patch in the production overlay — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# قرار تغليف منصة موثق كبيانات\npackaging_decision:\n  own_services: kustomize      # فروق بيئات قليلة وYAML صريح\n  third_party: helm            # رسوم رسمية مثبتة الإصدار\n  single_stable: raw-yaml      # خدمة وحيدة ثابتة\n  review_date: "2026-07-01"    # مراجعة دورية للقرار\n  owner: platform-team',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "decision own=kustomize third_party=helm raw=single (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الاثنان معًا قرار ناضج",
            en: "Both together is a mature decision",
          },
          body: {
            ar: "Helm لبرامج الغير وKustomize لخدماتك تحت GitOps واحد.",
            en: "Helm for others' software and Kustomize for your services under one GitOps.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: Helm وKustomize والخام",
          en: "Decision table: Helm, Kustomize, and raw",
        },
        headers: {
          ar: ["الوضع", "الاختيار", "السبب"],
          en: ["Situation", "Choice", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "توزيع برنامج لفرق أو عملاء",
              "Helm بقيم غنية",
              "واجهة إعداد للغير",
            ],
            cellsEn: [
              "Distributing software to teams or customers",
              "Helm with rich values",
              "Configuration interface for others",
            ],
          },
          {
            cellsAr: [
              "خدمات داخلية فروق بيئات قليلة",
              "Kustomize بطبقات",
              "فرق صريح يراجع بسرعة",
            ],
            cellsEn: [
              "Internal services, few env differences",
              "Kustomize overlays",
              "Explicit diff reviewed fast",
            ],
          },
          {
            cellsAr: ["خدمة وحيدة ثابتة", "YAML خام", "أبسط ما يعمل"],
            cellsEn: [
              "One stable service",
              "Raw YAML",
              "Simplest thing that works",
            ],
          },
          {
            cellsAr: ["برنامج طرف ثالث معقد", "رسم Helm الرسمي", "خبرة صانعيه"],
            cellsEn: [
              "Complex third-party software",
              "Official Helm chart",
              "Makers' expertise",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات ترث طبقات بعمق",
          en: "Mistake: overlays inheriting overlays deeply",
        },
        body: {
          ar: "سلسلة طبقات طويلة تخفي الناتج النهائي؛ قاعدة وطبقة بيئة واحدة غالبًا.",
          en: "Long overlay chains hide final output; base plus one environment overlay usually suffices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقيع بلا اختبار توليد",
          en: "Mistake: patches without generation tests",
        },
        body: {
          ar: "اسم تغير فيصمت الترقيع؛ ولّد كل الطبقات في CI عند كل تغيير.",
          en: "A renamed target silences the patch; generate all overlays in CI on every change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط الأداتين على نفس الخدمة",
          en: "Mistake: mixing both tools on one service",
        },
        body: {
          ar: "رسم يولد وطبقة ترقّع بلا حدود واضحة يضاعف الغموض؛ مالك تغليف واحد.",
          en: "A chart generating and overlay patching without clear boundaries doubles opacity; one packaging owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طبقة تطوير",
          en: "Exercise: a dev overlay",
        },
        prompt: {
          ar: "اكتب kustomization.yaml لبيئة تطوير من نفس القاعدة: مساحة أسماء dev، نسخة واحدة، صورة وسم dev-2026.01، وسم env=dev.",
          en: "Write a dev kustomization.yaml from the same base: dev namespace, one replica, image tag dev-2026.01, label env=dev.",
        },
        requirements: {
          ar: ["طبقة كاملة صالحة", "فروق صريحة قليلة"],
          en: ["Complete valid overlay", "Few explicit differences"],
        },
        hint: {
          ar: "انسخ طبقة الإنتاج وغيّر الفروق.",
          en: "Copy the production overlay and change differences.",
        },
        solution: {
          language: "yaml",
          code: 'apiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nnamespace: dev\nresources: [../../base]\nimages:\n  - name: payments\n    newName: registry.example.io/payments\n    newTag: "dev-2026.01"\npatches:\n  - patch: |-\n      apiVersion: apps/v1\n      kind: Deployment\n      metadata: {name: payments}\n      spec: {replicas: 1}\ncommonLabels: {env: dev}',
          explanation: {
            ar: "طبقة تطوير خفيفة بفروق صريحة عن القاعدة.",
            en: "A light dev overlay with explicit differences from the base.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرر لفئات خدمات",
          en: "Exercise: decide for service categories",
        },
        prompt: {
          ar: "قرر تغليف: (1) قاعدة بيانات طرف ثالث معقدة، (2) 30 خدمة داخلية بثلاث بيئات فروقها نسخ وصور، (3) أداة داخلية وحيدة ثابتة. علل كل قرار بسطر.",
          en: "Decide packaging for: (1) a complex third-party database, (2) 30 internal services in three environments differing in replicas and images, (3) one stable internal tool. Justify each in one line.",
        },
        requirements: {
          ar: ["ثلاثة قرارات معللة", "لا أداة واحدة قسرية للكل"],
          en: ["Three justified decisions", "No single forced tool for all"],
        },
        hint: {
          ar: "الفئة تقرر لا الذوق.",
          en: "Category decides, not taste.",
        },
        solution: {
          language: "text",
          code: "1 Helm رسمي مثبت: خبرة الصانعين\n2 Kustomize طبقات: فروق قليلة صريحة\n3 YAML خام: أبسط ما يعمل",
          explanation: {
            ar: "قرار لكل فئة يوحد المنصة دون قسر أداة واحدة.",
            en: "Per-category decisions unify the platform without forcing one tool.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Kustomize قاعدة YAML خام وطبقات ترقّع فروق البيئات فقط.",
      "لا قوالب: ما تراه في القاعدة قريب مما يعمل.",
      "مدمج في kubectl وArgo CD وFlux أصليًا.",
      "Helm للتوزيع ورسوم الغير، Kustomize لخدماتك الداخلية.",
      "قرار التغليف لكل فئة خدمة موثق ومراجع دوريًا.",
    ],
    takeawaysEn: [
      "Kustomize is a raw YAML base with overlays patching only environment differences.",
      "No templates: what you see in the base is close to what runs.",
      "Built into kubectl, Argo CD, and Flux natively.",
      "Helm for distribution and others' charts, Kustomize for your internal services.",
      "Packaging decisions per service category, documented and reviewed periodically.",
    ],
    glossary: [
      {
        term: "القاعدة (Base)",
        definition: {
          ar: "YAML مشترك صالح لكل البيئات قبل الفروق.",
          en: "Shared YAML valid for all environments before differences.",
        },
      },
      {
        term: "الطبقة (Overlay)",
        definition: {
          ar: "ملفات بيئة ترقّع فروقها عن القاعدة فقط.",
          en: "Environment files patching only its differences from the base.",
        },
      },
      {
        term: "الترقيع (Patch)",
        definition: {
          ar: "تعديل حقول محددة في مورد دون إعادة كتابته.",
          en: "Modifying specific fields in a resource without rewriting it.",
        },
      },
      {
        term: "المحول (Transformer)",
        definition: {
          ar: "تعديل جماعي كوسوم مشتركة أو مساحة أسماء.",
          en: "A bulk modification like common labels or namespace.",
        },
      },
      {
        term: "قرار التغليف (Packaging Decision)",
        definition: {
          ar: "اختيار أداة تغليف موثق بمعايير لكل فئة.",
          en: "A documented packaging-tool choice by criteria per category.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فروق بيئات عن قاعدة واحدة\nbase = 2\nfor env, replicas in [("dev", 1), ("staging", 2), ("production", 5)]:\n    print(f"{env} replicas={replicas} diff={replicas-base:+d}")',
    quiz: [
      {
        questionAr: "فلسفة Kustomize الأساسية؟",
        questionEn: "Kustomize's core philosophy?",
        optionsAr: [
          "قوالب بمتغيرات وشروط تولد كل البيئات آليًا",
          "قاعدة YAML خام وطبقات ترقّع الفروق فقط",
          "واجهة رسومية تسحب فيها الموارد وترتبها يدويًا",
          "لغة برمجة جديدة لكتابة إعدادات العناقيد كلها",
        ],
        optionsEn: [
          "Templates with variables and conditions generating all environments",
          "Raw YAML base and overlays patching only differences",
          "A graphical interface dragging and arranging resources manually",
          "A new programming language for all cluster configuration",
        ],
        answer: 1,
        explanationAr: "ترقيع صريح بلا قوالب.",
        explanationEn: "Explicit patching without templates.",
      },
      {
        questionAr: "برنامج طرف ثالث معقد برسم رسمي. الاختيار الأقرب؟",
        questionEn:
          "Complex third-party software with an official chart. Closest choice?",
        optionsAr: [
          "YAML خام تكتبه من الصفر بلا خبرة صانعيه",
          "طبقات Kustomize ترقّع رسمًا لا تملك قاعدته",
          "رسم Helm الرسمي مثبت الإصدار ومراجع القيم",
          "نسخ ملفات من مدونة قديمة دون أي مراجعة",
        ],
        optionsEn: [
          "Raw YAML you write from scratch without makers' expertise in all cases without any exception",
          "Kustomize overlays patching a chart whose base you lack",
          "Official Helm chart with pinned version and reviewed values",
          "Copying files from an old blog with no review",
        ],
        answer: 2,
        explanationAr: "خبرة الصانعين في رسمهم.",
        explanationEn: "Makers' expertise lives in their chart.",
      },
      {
        questionAr: "ترقيع صمت بعد إعادة تسمية مورد. العلاج الوقائي؟",
        questionEn:
          "A patch went silent after a resource rename. Preventive cure?",
        optionsAr: [
          "حذف كل الترقيعات والعودة لنسخ الملفات يدويًا",
          "إطالة أسماء الموارد حتى لا تتغير أبدًا لاحقًا",
          "تجاهل الفروق الصامتة لأنها لا تؤثر في الإنتاج",
          "توليد كل الطبقات واختبارها في CI عند كل تغيير",
        ],
        optionsEn: [
          "Delete all patches and return to copying files manually",
          "Lengthen resource names so they never change later",
          "Ignore silent differences because they never affect production",
          "Generate and test all overlays in CI on every change",
        ],
        answer: 3,
        explanationAr: "اختبار التوليد يكشف الصمت مبكرًا.",
        explanationEn: "Generation tests catch silence early.",
      },
      {
        questionAr: "30 خدمة داخلية فروق بيئاتها نسخ وصور فقط. ترجيح؟",
        questionEn:
          "30 internal services whose env differences are only replicas and images. Tilt?",
        optionsAr: [
          "Kustomize بطبقات فروق صريحة تراجع بسرعة",
          "رسم Helm بقيم غنية وشروط متداخلة معقدة كثيرة",
          "ملفات منسوخة لكل بيئة تعدل يدويًا عند الحاجة",
          "أداة جديدة كل خدمة حسب ذوق مطورها الحالي",
        ],
        optionsEn: [
          "Kustomize overlays with explicit differences reviewed fast",
          "Helm chart with rich values and many complex nested conditions",
          "Copied files per environment hand-edited when needed",
          "A new tool per service by its current developer's taste",
        ],
        answer: 0,
        explanationAr: "فروق قليلة صريحة تناسب الطبقات.",
        explanationEn: "Few explicit differences suit overlays.",
      },
    ],
  },
  {
    slug: "environments-promotion-gitops",
    titleAr: "البيئات والترويج بينها (Environments & Promotion)",
    titleEn: "Environments and Promotion Between Them",
    summaryAr:
      "بيئات تطوير وتجهيز وإنتاج (Dev, Staging, Production) في GitOps: نفس القطعة (Artifact) تروّج (Promotion) بإصدار مثبت لا إعادة بناء، بوابات تحقق بين البيئات، فروع أم مجلدات، وتراجع آمن لكل بيئة.",
    summaryEn:
      "Dev, staging, and production environments in GitOps: the same artifact promoted by pinned version, never rebuilt, verification gates between environments, branches vs folders, and safe rollback per environment.",
    duration: "85 دقيقة",
    source:
      "https://argo-cd.readthedocs.io/en/stable/operator-manual/declarative-setup/",
    prerequisitesAr: [
      "Helm وKustomize وتغليف بيئات.",
      "Argo CD أو Flux مصالحة من Git.",
    ],
    prerequisitesEn: [
      "Helm, Kustomize, and environment packaging.",
      "Argo CD or Flux reconciliation from Git.",
    ],
    objectivesAr: [
      "تعريف بيئات ثلاث ووظيفة كل منها بصدق.",
      "شرح الترويج: نفس القطعة تنتقل بإصدار مثبت.",
      "تصميم بوابات تحقق آلية وبشرية بين البيئات.",
      "الحكم بين فروع ومجلدات لتمثيل البيئات في Git.",
    ],
    objectivesEn: [
      "Define three environments and each one's honest job.",
      "Explain promotion: the same artifact moves by pinned version.",
      "Design automated and human verification gates between environments.",
      "Judge branches vs folders for representing environments in Git.",
    ],
    explanationAr: [
      "البيئة (Environment) نسخة معزولة من النظام لغرض: تطوير (Dev) للتجربة السريعة ببيانات وهمية، تجهيز (Staging) يشبه الإنتاج لاختبار التكامل والترحيلات، إنتاج (Production) للمستخدمين الحقيقيين ببياناتهم ومالهم. صدق البيئات شرط قيمتها: تجهيز لا يشبه الإنتاج في الإصدارات والإعدادات مسرحية تمنح ثقة كاذبة، وأخطر ما في النشر ثقة كاذبة.",
      "الترويج (Promotion) قلب النشر الناضج: القطعة (Artifact) أي صورة الحاوية المبنية مرة واحدة بإصدار مثبت، تنتقل كما هي من تطوير لتجهيز لإنتاج؛ لا إعادة بناء لكل بيئة، لأن المعاد بناؤه قطعة مختلفة لم تختبر. ما يتغير بين البيئات الإعدادات والقيم فقط، وما يتحرك هو رقم الإصدار في ملفات Git لكل بيئة بطلبات دمج مراجعة أو أتمتة بوابات.",
      "بين البيئات بوابات تحقق (Gates): اختبارات آلية وفحص ثغرات وتحقق صحة بعد النشر في تجهيز، وموافقة بشرية أو نافذة زمنية قبل إنتاج حساس. وفروع Git لكل بيئة تبدو طبيعية لكنها تتباعد وتتصارع عند الدمج؛ المجلدات في فرع واحد — apps/payments/dev وstaging وproduction — ترى فروق البيئات جنبًا لجنب في مراجعة واحدة، وهو ما تفضله منصات GitOps الناضجة غالبًا.",
      "في مثال صورة مدفوعات 1.4.2 تروّج من تجهيز لإنتاج اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما زمن من نجاح تجهيز حتى إنتاج آمن الذي سيتحرك، وما أسوأ فشل محتمل مثل إعادة بناء للإنتاج فتصل قطعة لم تختبر في تجهيز؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير رقم الإصدار في ملف بيئة الإنتاج في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "An environment is an isolated copy of the system for a purpose: dev for fast experimentation with fake data, staging resembling production for integration and migration testing, production for real users with their data and money. Environment honesty is the condition of their value: staging unlike production in versions and configuration is theater granting false confidence, and false confidence is deployment's most dangerous thing.",
      "Promotion is mature deployment's heart: the artifact — the container image built once with a pinned version — moves as-is from dev to staging to production; never rebuilt per environment, because a rebuild is a different, untested artifact. Only configuration and values change between environments; what moves is the version number in each environment's Git files via reviewed pull requests or gate automation.",
      "Between environments stand verification gates: automated tests, vulnerability scanning, and post-deploy health checks in staging, plus human approval or a time window before sensitive production. Git branches per environment seem natural but diverge and fight at merge time; folders in one branch — apps/payments/dev, staging, production — show environment differences side by side in one review, which mature GitOps platforms usually prefer.",
      "In the example of payments image 1.4.2 promoted from staging to production, ask three questions before any decision: who benefits, which time from staging success to safe production will move, and what is the worst plausible failure such as rebuilding for production so an untested artifact ships? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing the version number in the production environment file in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "نفس القطعة تتحرك: ملفات بيئات جنبًا لجنب",
          en: "Same artifact moves: environment files side by side",
        },
        paragraphs: {
          ar: [
            "لاحظ في الوصف التالي أن وسم الصورة واحد في تجهيز وإنتاج 1.4.2، والفروق نسخ وحدود فقط. طلب دمج الترويج يغير سطر وسم الإنتاج من 1.4.1 إلى 1.4.2، فيراجع المراجع رقمًا واحدًا وسببًا واحدًا: نجح في تجهيز ببواباته. بساطة المراجعة هذه هي أمان الترويج الحقيقي.",
            "أتمتة الترويج تفتح طلب الدمج آليًا عند نجاح بوابات تجهيز، ويبقى الدمج بشريًا أو آليًا حسب حساسية الخدمة. في الحالتين سجل Git يوثق من روّج ماذا ومتى وبأي دليل نجاح.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — رقم الإصدار في ملف بيئة الإنتاج — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Notice in the descriptor below the image tag is identical in staging and production, 1.4.2, with only replicas and limits differing. A promotion pull request changes production's tag line from 1.4.1 to 1.4.2, so the reviewer reviews one number and one reason: it passed staging gates. This review simplicity is promotion's real safety.",
            "Promotion automation opens the pull request automatically when staging gates pass; merging stays human or automated by service sensitivity. Either way Git history documents who promoted what, when, and with what success evidence.",
            "Try it yourself now: change one value in the example above — the version number in the production environment file — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# بيئات خدمة مدفوعات: نفس القطعة وفروق إعداد فقط\nservice: payments\nenvironments:\n  dev:\n    image_tag: "dev-2026.01"   # تجربة سريعة\n    replicas: 1\n  staging:\n    image_tag: "1.4.2"         # مرشح إنتاج يختبر الآن\n    replicas: 2\n  production:\n    image_tag: "1.4.2"         # نفس القطعة المختبرة\n    replicas: 5\npromotion:\n  artifact_rebuilt: false      # لا إعادة بناء أبدًا\n  gates: [tests, vuln_scan, staging_health]',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "service=payments staging=1.4.2 production=1.4.2 rebuilt=false (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "إعادة البناء لكل بيئة تكسر الترويج",
            en: "Rebuilding per environment breaks promotion",
          },
          body: {
            ar: "المعاد بناؤه لم يختبر؛ روّج القطعة نفسها أو لا تدعِ اختبارًا.",
            en: "A rebuild was not tested; promote the same artifact or do not claim testing.",
          },
        },
      },
      {
        title: {
          ar: "بوابات تحقق قبل الإنتاج",
          en: "Verification gates before production",
        },
        paragraphs: {
          ar: [
            "بوابة جيدة آلية وسريعة وصادقة: اختبارات وحدات وتكامل، فحص ثغرات صورة، تحقق أن تجهيز سليم بعد النشر بدقائق مراقبة، وترحيلات قاعدة بيانات مجربة على نسخة مشابهة. بوابة بطيئة أو كاذبة الإيجابيات تعلم الفرق تجاوزها، فتصبح زينة خطرة. قِس زمن البوابات ونسبة تجاوزها كما تقيس أي منتج.",
            "الكود التالي يحاكي قرار بوابة بأرقام: نجاح اختبارات وصحة تجهيز يفتحان الترويج، وفشل واحد يغلقه بسبب واضح. رسالة الرفض الواضحة جزء من البوابة لا ترف.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — رقم الإصدار في ملف بيئة الإنتاج — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A good gate is automated, fast, and honest: unit and integration tests, image vulnerability scanning, staging health verified with minutes of monitoring after deployment, and database migrations rehearsed on a similar copy. A slow or false-positive gate teaches teams to bypass it, becoming dangerous decoration. Measure gate time and bypass rate like any product.",
            "The code below simulates a gate decision with numbers: passing tests and staging health open promotion; one failure closes it with a clear reason. A clear denial message is part of the gate, not a luxury.",
            "Try it yourself now: change one value in the example above — the version number in the production environment file — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# قرار بوابة ترويج بأرقام\ntests_pass, staging_errors, vulns = True, 0.2, 0\npromote = tests_pass and staging_errors < 1.0 and vulns == 0\nprint(f\"promote={promote} reason={'gates green' if promote else 'gate failed'}\")",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "promote=True reason=gates green",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "بوابة سريعة صادقة أو لا بوابة",
            en: "A fast honest gate or no gate",
          },
          body: {
            ar: "بوابة بطيئة كاذبة تعلم التجاوز وتصنع خطرًا مقنعًا.",
            en: "A slow false gate teaches bypassing and creates disguised danger.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: فروع أم مجلدات للبيئات؟",
          en: "Decision table: branches or folders for environments?",
        },
        headers: {
          ar: ["الوجه", "فروع لكل بيئة", "مجلدات في فرع واحد"],
          en: ["Aspect", "Branches per environment", "Folders in one branch"],
        },
        rows: [
          {
            cellsAr: [
              "رؤية فروق البيئات",
              "صعبة عبر فروع متباعدة",
              "جنبًا لجنب في مراجعة واحدة",
            ],
            cellsEn: [
              "Seeing env differences",
              "Hard across diverged branches",
              "Side by side in one review",
            ],
          },
          {
            cellsAr: [
              "دمج الترويج",
              "صراعات دمج متكررة",
              "تغيير سطر إصدار واحد",
            ],
            cellsEn: [
              "Promotion merge",
              "Repeated merge conflicts",
              "One version-line change",
            ],
          },
          {
            cellsAr: [
              "عزل صلاحيات",
              "حماية فرع لكل بيئة",
              "قواعد مالكين لكل مجلد",
            ],
            cellsEn: [
              "Permission isolation",
              "Branch protection per environment",
              "Owner rules per folder",
            ],
          },
          {
            cellsAr: [
              "شيوع في GitOps الناضج",
              "أقل مع الوقت",
              "الأغلب في المنصات الحديثة",
            ],
            cellsEn: [
              "Mature GitOps prevalence",
              "Declining over time",
              "Majority in modern platforms",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجهيز لا يشبه الإنتاج",
          en: "Mistake: staging unlike production",
        },
        body: {
          ar: "إصدارات وإعدادات مختلفة تمنح ثقة كاذبة؛ شابه ما يؤثر في السلوك.",
          en: "Different versions and configuration grant false confidence; mirror what affects behavior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات إنتاج حقيقية في تطوير",
          en: "Mistake: real production data in dev",
        },
        body: {
          ar: "تسريب خصوصية وامتثال؛ بيانات وهمية أو مجهولة الهوية فقط.",
          en: "A privacy and compliance leak; fake or anonymized data only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترويج بلا تراجع مجرب",
          en: "Mistake: promotion without rehearsed rollback",
        },
        body: {
          ar: "تراجع لم يجرب وقت الحادثة مغامرة؛ جربه في تجهيز دوريًا.",
          en: "Unrehearsed rollback during an incident is gambling; rehearse it in staging periodically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طلب ترويج",
          en: "Exercise: a promotion request",
        },
        prompt: {
          ar: "اكتب وصف طلب دمج ترويج مدفوعات 1.4.3 من تجهيز لإنتاج: تغيير السطر، أدلة بوابات بأرقام، خطة تراجع، ونافذة نشر. في صيغة YAML موثقة.",
          en: "Write a promotion pull-request description for payments 1.4.3 from staging to production: the line change, gate evidence with numbers, rollback plan, and deploy window, as documented YAML.",
        },
        requirements: {
          ar: ["تغيير إصدار واحد واضح", "أدلة أرقام وتراجع"],
          en: ["One clear version change", "Numeric evidence and rollback"],
        },
        hint: {
          ar: "المراجع يرى رقمًا وسببًا ودليلًا.",
          en: "The reviewer sees a number, a reason, and evidence.",
        },
        solution: {
          language: "yaml",
          code: 'promotion:\n  service: payments\n  from: staging\n  to: production\n  image_tag: "1.4.3"\n  evidence: {tests: pass, staging_error_pct: 0.1, vulns: 0}\n  rollback: عودة وسم الإنتاج إلى 1.4.2 في Git\n  window: "2026-01-05 10:00 UTC"',
          explanation: {
            ar: "طلب ترويج كامل الدليل والتراجع والنافذة.",
            en: "A promotion request complete with evidence, rollback, and window.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف كذبة تجهيز",
          en: "Exercise: expose a staging lie",
        },
        prompt: {
          ar: "تجهيز يعمل بإصدار قاعدة بيانات أقدم وبلا حدود موارد، ونجح اختبار ترحيل فيه ثم فشل في إنتاج. اشرح السبب وثلاثة إصلاحات تشابه.",
          en: "Staging runs an older database version with no resource limits; a migration test passed there then failed in production. Explain the cause and three mirroring fixes.",
        },
        requirements: {
          ar: ["سبب الثقة الكاذبة", "ثلاثة إصلاحات تشابه محددة"],
          en: ["False-confidence cause", "Three specific mirroring fixes"],
        },
        hint: {
          ar: "شابه ما يؤثر في السلوك.",
          en: "Mirror what affects behavior.",
        },
        solution: {
          language: "text",
          code: "السبب: تجهيز لا يشبه إنتاج فاختبر عالمًا آخر\nإصلاحات: نفس إصدار قاعدة البيانات، حدود موارد مشابهة،\nحجم بيانات قريب وترحيل مجرب على نسخة مشابهة",
          explanation: {
            ar: "تشابه السلوك شرط صدق البوابة.",
            en: "Behavioral mirroring is the gate's honesty condition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيئات صادقة التشابه أو ثقة كاذبة خطرة.",
      "الترويج نقل نفس القطعة المختبرة بإصدار مثبت.",
      "لا إعادة بناء لكل بيئة أبدًا.",
      "بوابات سريعة صادقة بأدلة أرقام ورسائل واضحة.",
      "مجلدات في فرع واحد ترى فروق البيئات جنبًا لجنب.",
    ],
    takeawaysEn: [
      "Honestly similar environments or dangerous false confidence.",
      "Promotion moves the same tested artifact by pinned version.",
      "Never rebuild per environment.",
      "Fast honest gates with numeric evidence and clear messages.",
      "Folders in one branch show environment differences side by side.",
    ],
    glossary: [
      {
        term: "البيئة (Environment)",
        definition: {
          ar: "نسخة معزولة من النظام لغرض محدد.",
          en: "An isolated copy of the system for a specific purpose.",
        },
      },
      {
        term: "الترويج (Promotion)",
        definition: {
          ar: "نقل قطعة مختبرة لبيئة أعلى بإصدار مثبت.",
          en: "Moving a tested artifact to a higher environment by pinned version.",
        },
      },
      {
        term: "القطعة (Artifact)",
        definition: {
          ar: "صورة الحاوية المبنية مرة واحدة للانتقال بين البيئات.",
          en: "The container image built once to move between environments.",
        },
      },
      {
        term: "بوابة التحقق (Gate)",
        definition: {
          ar: "شرط آلي أو بشري يجب نجاحه قبل الترويج.",
          en: "An automated or human condition that must pass before promotion.",
        },
      },
      {
        term: "التجهيز (Staging)",
        definition: {
          ar: "بيئة تشبه الإنتاج لاختبار التكامل والترحيلات.",
          en: "A production-like environment for integration and migration testing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترويج نفس الإصدار عبر بيئات\ntag = "1.4.2"\nfor env in ["dev", "staging", "production"]:\n    print(f"{env} image={tag}")',
    quiz: [
      {
        questionAr: "بنيت صورة جديدة للإنتاج بعد نجاح تجهيز. المشكلة؟",
        questionEn:
          "You built a new image for production after staging passed. The problem?",
        optionsAr: [
          "الصورة الجديدة أجمل اسمًا من صورة تجهيز القديمة",
          "البناء المتكرر يستهلك كهرباء أكثر من اللازم فقط",
          "قطعة الإنتاج لم تختبر؛ الترويج ينقل نفس القطعة",
          "تجهيز سيغضب لأنه لم يختبر الصورة الجديدة بنفسه",
        ],
        optionsEn: [
          "The new image has a prettier name than staging's old image in all cases without any exception",
          "Repeated building only consumes more electricity than needed",
          "Production artifact was not tested; promotion moves same artifact",
          "Staging will be angry it did not test the new image itself",
        ],
        answer: 2,
        explanationAr: "المعاد بناؤه غير مختبر.",
        explanationEn: "A rebuild is untested.",
      },
      {
        questionAr: "تجهيز بلا حدود موارد وإصدارات قديمة وينجح دائمًا. الحكم؟",
        questionEn:
          "Staging has no resource limits and old versions and always passes. Verdict?",
        optionsAr: [
          "بيئة ممتازة لأن نجاحها الدائم يريح الفرق نفسيًا",
          "مشكلة ألوان لوحات مراقبة تجهيز وحدها فقط",
          "دليل أن الإنتاج يجب أن يلغى حدود موارده أيضًا",
          "ثقة كاذبة؛ لا يشبه الإنتاج في ما يؤثر بالسلوك",
        ],
        optionsEn: [
          "An excellent environment because constant success comforts teams",
          "Only a staging dashboard color problem and nothing else",
          "Proof production should also cancel its resource limits",
          "False confidence; it does not resemble production behaviorally",
        ],
        answer: 3,
        explanationAr: "التشابه السلوكي شرط الصدق.",
        explanationEn: "Behavioral similarity is the honesty condition.",
      },
      {
        questionAr: "ميزة مجلدات البيئات في فرع واحد الأبرز؟",
        questionEn: "Folders-per-environment in one branch: biggest advantage?",
        optionsAr: [
          "فروق البيئات جنبًا لجنب وترويج بسطر إصدار واحد",
          "أسماء مجلدات أطول وأوضح من أسماء الفروع دائمًا",
          "إلغاء الحاجة لمراجعة أي تغيير قبل الإنتاج نهائيًا",
          "تشفير تلقائي لملفات البيئات كلها دون إعداد",
        ],
        optionsEn: [
          "Environment differences side by side, promotion in one version line",
          "Folder names longer and clearer than branch names always in all cases without any exception",
          "Eliminating review of any change before production permanently",
          "Automatic encryption of all environment files with no setup",
        ],
        answer: 0,
        explanationAr: "الرؤية والبساطة أمان.",
        explanationEn: "Visibility and simplicity are safety.",
      },
      {
        questionAr: "بوابة تحقق بطيئة كاذبة الإيجابيات غالبًا. أثرها الحقيقي؟",
        questionEn:
          "A slow, often false-positive verification gate. Its real effect?",
        optionsAr: [
          "أمان أعلى لأن البطء يعني دقة أكبر دائمًا حتمًا",
          "تعلم الفرق تجاوزها فتصبح زينة خطرة مقنعة",
          "رضا مطورين أعلى بسبب وقت راحة أطول يوميًا",
          "إلغاء تلقائي لكل الحوادث المستقبلية في الإنتاج",
        ],
        optionsEn: [
          "Higher safety because slowness always necessarily means precision",
          "It teaches teams to bypass it, becoming dangerous decoration",
          "Higher developer satisfaction from longer daily rest time",
          "Automatic elimination of all future production incidents",
        ],
        answer: 1,
        explanationAr: "البوابة الكاذبة تصنع تجاوزًا.",
        explanationEn: "A false gate manufactures bypassing.",
      },
    ],
  },
  {
    slug: "secrets-certificates-external-secrets",
    titleAr: "الأسرار والشهادات في GitOps (Secrets & Certificates)",
    titleEn: "Secrets and Certificates in GitOps",
    summaryAr:
      "معضلة GitOps والأسرار: لا أسرار في Git أبدًا، External Secrets Operator يجلب من خزنة (Vault) أو سحابة، Sealed Secrets بديل مشفر، cert-manager يصدر شهادات TLS ويجددها آليًا، وتدوير (Rotation) بلا انقطاع.",
    summaryEn:
      "The GitOps secrets dilemma: never secrets in Git, External Secrets Operator fetching from a vault or cloud, Sealed Secrets as an encrypted alternative, cert-manager issuing and renewing TLS certificates automatically, and rotation without downtime.",
    duration: "85 دقيقة",
    source: "https://external-secrets.io/latest/",
    prerequisitesAr: [
      "GitOps: Git مصدر حقيقة الإعدادات.",
      "سر (Secret) كلمة مرور أو مفتاح وصول يجب حمايته.",
    ],
    prerequisitesEn: [
      "GitOps: Git is the configuration source of truth.",
      "A secret is a password or access key needing protection.",
    ],
    objectivesAr: [
      "شرح لماذا لا تدخل الأسرار Git ولو في مستودع خاص.",
      "كتابة ExternalSecret يجلب سر قاعدة بيانات من خزنة.",
      "التمييز بين External Secrets وSealed Secrets.",
      "إعداد شهادة cert-manager بتجديد آلي وتدوير آمن.",
    ],
    objectivesEn: [
      "Explain why secrets never enter Git, even private repos.",
      "Write an ExternalSecret fetching a database secret from a vault.",
      "Distinguish External Secrets from Sealed Secrets.",
      "Set up a cert-manager certificate with automatic renewal and safe rotation.",
    ],
    explanationAr: [
      "معضلة GitOps الشهيرة: كل شيء في Git إلا الأسرار (Secrets) — كلمات مرور قواعد البيانات ومفاتيح الواجهات وشهادات TLS الخاصة. سر في Git ولو مستودعًا خاصًا ينتشر في كل نسخة وتاريخ، وحذفه لاحقًا لا يمحوه من التاريخ ولا من حواسيب من نسخوه. القاعدة المطلقة: Git يحمل مرجع السر (Reference) لا قيمته، والقيمة تعيش في خزنة (Vault) متخصصة بصلاحيات وتدقيق وتدوير.",
      "المشغل الأشهر External Secrets Operator: مورد ExternalSecret في Git يقول «اجلب مفتاح كذا من خزنة كذا وضعه سر Kubernetes باسم كذا»، والمشغل داخل العنقود ينفذ ويحدّث عند التدوير. بديله Sealed Secrets يشفر السر بمفتاح العنقود العام فيدخل Git مشفرًا لا يفكه إلا متحكم داخل العنقود؛ أبسط لفرق صغيرة، لكن تدويره وإدارته عبر عناقيد كثيرة أصعب من خزنة مركزية.",
      "الشهادات (Certificates) لتشفير TLS بين المستخدم وخدمتك كانت تجدد يدويًا فتنتهي فجرًا وتسقط الموقع. cert-manager مشغل يطلب شهادة من جهة إصدار كLet's Encrypt ببروتوكول ACME ويجددها قبل انتهائها آليًا، وتعلنها بمورد Certificate في Git بلا أي مفتاح خاص مكتوب. التدوير (Rotation) المنظم — تغيير سر دوريًا أو عند اشتباه تسريب — يصبح عملية هادئة مجربة لا طارئًا مرعبًا.",
      "الخلاصة العملية من سر قاعدة بيانات مدفوعات يجلب من خزنة أن فترة تحديث السر refreshInterval ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في زمن تدوير سر مسرب حتى إبطاله وفي ثقة الفرق وفي كلفة الحوادث. احذر سر مسرب في تاريخ Git لا يمحوه حذف لاحق بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "GitOps' famous dilemma: everything in Git except secrets — database passwords, API keys, private TLS keys. A secret in Git, even a private repo, spreads into every clone and history; deleting it later erases neither history nor cloners' laptops. The absolute rule: Git holds a reference to the secret, never its value; the value lives in a specialized vault with permissions, audit, and rotation.",
      "The most popular operator is External Secrets Operator: an ExternalSecret resource in Git says 'fetch key X from vault Y and place it as a Kubernetes secret named Z', and the in-cluster operator executes and updates on rotation. Its alternative, Sealed Secrets, encrypts the secret with the cluster's public key so it enters Git encrypted, decryptable only by an in-cluster controller; simpler for small teams, but rotation and multi-cluster management are harder than a central vault.",
      "TLS certificates encrypting traffic between users and your service used to renew manually, expire at dawn, and drop the site. cert-manager is an operator requesting a certificate from an issuer like Let's Encrypt via the ACME protocol and renewing it automatically before expiry; you declare it with a Certificate resource in Git with no private key written anywhere. Organized rotation — changing a secret periodically or on suspected leak — becomes a calm rehearsed operation, not a terrifying emergency.",
      "The practical summary from a payments database secret fetched from a vault is that the secret refresh interval is not a technical detail but a product and operations decision together: it affects time to rotate and revoke a leaked secret, team trust, and incident cost. Guard against a leaked secret in Git history that later deletion cannot erase with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "ExternalSecret: مرجع في Git وقيمة في خزنة",
          en: "ExternalSecret: reference in Git, value in vault",
        },
        paragraphs: {
          ar: [
            "اقرأ المورد التالي وابحث عن قيمة السر: لن تجدها. تجد اسم خزنة ومفتاحًا واسم سر وجهة وفترة تحديث. هذا هو التصميم كله: Git يوثق العلاقة والصلاحية، والخزنة تحفظ القيمة وتدقق كل جلب. من يقرأ المستودع يعرف أن سرًا موجودًا وأين يعيش، ولا يعرف السر نفسه.",
            "فترة التحديث (refreshInterval) توازن بين سرعة التدوير وحمل الخزنة؛ ساعة نموذجية، وأقصر لأسرار حساسة. عند تدوير القيمة في الخزنة يحدّث المشغل سر Kubernetes، وتحتاج الخدمة إعادة قراءة أو إعادة تشغيل مدروسة حسب تصميمها؛ وثق سلوك خدمتك قبل أن تحتاجه وقت تسريب.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — فترة تحديث السر refreshInterval — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Read the resource below and search for the secret's value: you will not find it. You find a vault name, a key, a destination secret name, and a refresh interval. That is the whole design: Git documents the relationship and permission, the vault guards the value and audits every fetch. A repository reader knows a secret exists and where it lives, never the secret itself.",
            "The refresh interval balances rotation speed against vault load; an hour is typical, shorter for sensitive secrets. When the vault value rotates, the operator updates the Kubernetes secret, and the service needs a re-read or planned restart by its design; document your service's behavior before needing it during a leak.",
            "Try it yourself now: change one value in the example above — the secret refresh interval — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# مرجع سر في Git: لا قيمة سرية هنا إطلاقًا\napiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nmetadata:\n  name: payments-db\n  namespace: production\nspec:\n  refreshInterval: 1h            # تحديث دوري من الخزنة\n  secretStoreRef:\n    kind: ClusterSecretStore     # خزنة مركزية معرفة للعنقود\n    name: company-vault\n  target:\n    name: payments-db            # سر Kubernetes الناتج\n    creationPolicy: Owner\n  data:\n    - secretKey: password        # مفتاح داخل سر Kubernetes\n      remoteRef:\n        key: production/payments/db   # مسار السر في الخزنة\n        property: password",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "externalsecret=payments-db store=company-vault refresh=1h (تحقق YAML محلي؛ قيمة سر موثقة كمرجع لا معروضة)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "حذف سر من Git لا يمحوه",
            en: "Deleting a secret from Git does not erase it",
          },
          body: {
            ar: "التاريخ والنسخ تحتفظ به؛ دوّر السر فورًا واعتبر القديم مسربًا.",
            en: "History and clones retain it; rotate the secret immediately and treat the old as leaked.",
          },
        },
      },
      {
        title: {
          ar: "شهادة TLS بتجديد آلي مع cert-manager",
          en: "TLS certificate with automatic renewal via cert-manager",
        },
        paragraphs: {
          ar: [
            "مورد Certificate يعلن اسم نطاق وجهة إصدار واسم سر تخزن فيه الشهادة ومفتاحها المولدان داخل العنقود. cert-manager يثبت ملكية النطاق ويطلب ويجدد قبل الانتهاء بأسابيع، وينبه عند فشل التجديد. لا مفتاح خاص في Git ولا تقويم بشري يتذكر تاريخ انتهاء.",
            "جهة الإصدار (Issuer) قد تكون Let's Encrypt العامة أو سلطة داخلية لخدمات داخلية. اختر حسب الجمهور: متصفحات العالم تحتاج جهة موثوقة عامة، وخدمات داخلية تكتفي بسلطة الشركة. راقب انتهاء الشهادات كإشارة تشغيل حتى مع الأتمتة؛ الأتمتة الصامتة الفاشلة أسوأ من يدوية منتبهة.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — فترة تحديث السر refreshInterval — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A Certificate resource declares a domain name, an issuer, and a secret name where the generated certificate and key are stored inside the cluster. cert-manager proves domain ownership, requests, and renews weeks before expiry, alerting on renewal failure. No private key in Git and no human calendar remembering an expiry date.",
            "The issuer may be public Let's Encrypt or an internal authority for internal services. Choose by audience: world browsers need a publicly trusted authority; internal services suffice with the company authority. Monitor certificate expiry as an operational signal even with automation; silently failing automation is worse than attentive manual work.",
            "Try it yourself now: change one value in the example above — the secret refresh interval — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# شهادة TLS تصدر وتجدد آليًا بلا مفتاح في Git\napiVersion: cert-manager.io/v1\nkind: Certificate\nmetadata:\n  name: payments-tls\n  namespace: production\nspec:\n  secretName: payments-tls       # سر يولد داخل العنقود\n  dnsNames:\n    - payments.example.io        # اسم النطاق المشفر\n  issuerRef:\n    name: letsencrypt-prod       # جهة إصدار عامة\n    kind: ClusterIssuer\n  renewBefore: 360h              # تجديد قبل الانتهاء بخمسة عشر يومًا",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "certificate=payments-tls issuer=letsencrypt-prod renewBefore=360h (تحقق YAML محلي؛ إصدار موثق)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "راقب الأتمتة نفسها",
            en: "Monitor the automation itself",
          },
          body: {
            ar: "تنبيه انتهاء شهادة قريب رغم cert-manager يعني تجديدًا فاشلًا صامتًا.",
            en: "A near-expiry alert despite cert-manager means silently failing renewal.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: حلول الأسرار في GitOps",
          en: "Decision table: secrets solutions in GitOps",
        },
        headers: {
          ar: ["الحل", "يناسب", "احذر"],
          en: ["Solution", "Fits", "Beware"],
        },
        rows: [
          {
            cellsAr: [
              "External Secrets وخزنة مركزية",
              "شركات بعناقيد وفرق كثيرة",
              "تشغيل الخزنة وصلاحياتها بعناية",
            ],
            cellsEn: [
              "External Secrets + central vault",
              "Companies with many clusters and teams",
              "Operating the vault and its permissions carefully",
            ],
          },
          {
            cellsAr: [
              "Sealed Secrets مشفر في Git",
              "فرق صغيرة وعنقود واحد",
              "تدوير وإدارة عبر عناقيد أصعب",
            ],
            cellsEn: [
              "Sealed Secrets encrypted in Git",
              "Small teams, one cluster",
              "Rotation and multi-cluster management harder",
            ],
          },
          {
            cellsAr: [
              "أسرار سحابة مدارة",
              "بنية سحابية واحدة غالبة",
              "ارتباط بمزود وصلاحياته",
            ],
            cellsEn: [
              "Managed cloud secrets",
              "Mostly single-cloud infrastructure",
              "Provider lock-in and its permissions",
            ],
          },
          {
            cellsAr: [
              "سر صريح في Git خاص",
              "لا يناسب أبدًا",
              "تسريب دائم في التاريخ والنسخ",
            ],
            cellsEn: [
              "Plain secret in private Git",
              "Never fits",
              "Permanent leak in history and clones",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر في متغيرات خط بناء بلا تدقيق",
          en: "Mistake: secrets in pipeline variables without audit",
        },
        body: {
          ar: "من يقرأها ومتى؟ خزنة بصلاحيات وتدقيق وتدوير أصل لا رفاهية.",
          en: "Who reads them and when? A vault with permissions, audit, and rotation is a foundation, not luxury.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدوير بلا إعادة قراءة خدمة",
          en: "Mistake: rotation without service re-read",
        },
        body: {
          ar: "سر جديد وخدمة تقرأ القديم من الذاكرة؛ وثق واختبر سلوك التحديث.",
          en: "New secret, service still reading the old from memory; document and test update behavior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادات بلا مراقبة انتهاء",
          en: "Mistake: certificates without expiry monitoring",
        },
        body: {
          ar: "أتمتة فاشلة صامتة تسقط الموقع فجرًا؛ تنبيه قبل الانتهاء بأسابيع.",
          en: "Silently failing automation drops the site at dawn; alert weeks before expiry.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ExternalSecret لسر واجهة",
          en: "Exercise: ExternalSecret for an API secret",
        },
        prompt: {
          ar: "اكتب ExternalSecret يجلب مفتاح واجهة دفع من خزنة company-vault مسار production/payments/api خاصية key إلى سر payments-api تحديث كل 30 دقيقة.",
          en: "Write an ExternalSecret fetching a payment API key from company-vault path production/payments/api property key into secret payments-api, refreshing every 30 minutes.",
        },
        requirements: {
          ar: ["مرجع بلا قيمة سرية", "فترة تحديث ووجهة واضحتان"],
          en: [
            "Reference with no secret value",
            "Clear refresh interval and destination",
          ],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وغيّر المسار.",
          en: "Copy the lesson structure and change the path.",
        },
        solution: {
          language: "yaml",
          code: "apiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nmetadata: {name: payments-api, namespace: production}\nspec:\n  refreshInterval: 30m\n  secretStoreRef: {kind: ClusterSecretStore, name: company-vault}\n  target: {name: payments-api, creationPolicy: Owner}\n  data:\n    - secretKey: key\n      remoteRef: {key: production/payments/api, property: key}",
          explanation: {
            ar: "مرجع كامل بلا قيمة؛ القيمة في الخزنة وحدها.",
            en: "A complete reference with no value; the value lives only in the vault.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تسريب سر",
          en: "Exercise: leaked-secret plan",
        },
        prompt: {
          ar: "اكتشفت كلمة مرور قاعدة إنتاج في التزام Git قديم. اكتب خطة ساعة أولى بخمس خطوات مرتبة، ولماذا حذف الالتزام ليس خطوة كافية.",
          en: "You found a production database password in an old Git commit. Write a first-hour plan in five ordered steps, and why deleting the commit is not sufficient.",
        },
        requirements: {
          ar: ["تدوير وإبطال قبل تنظيف", "سبب عدم كفاية الحذف"],
          en: [
            "Rotate and revoke before cleanup",
            "Why deletion is insufficient",
          ],
        },
        hint: {
          ar: "اعتبر السر مسربًا فور رؤيته.",
          en: "Treat the secret as leaked the moment you see it.",
        },
        solution: {
          language: "text",
          code: "1 تدوير كلمة المرور في الخزنة وقاعدة البيانات فورًا\n2 إبطال الجلسات والتحقق من سجلات وصول مشبوهة\n3 تحديث الخدمات بالسر الجديد ومراقبة صحتها\n4 تنظيف تاريخ Git وإشعار الفريق بالحادثة\n5 مراجعة كيف دخل السر وإضافة فحص آلي يمنع تكراره\nالحذف وحده لا يمحو التاريخ ولا النسخ المنسوخة",
          explanation: {
            ar: "التدوير أولًا لأن القديم مسرب مهما نظفت التاريخ.",
            en: "Rotation first, because the old secret is leaked however you clean history.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Git يحمل مرجع السر لا قيمته أبدًا.",
      "External Secrets يجلب من خزنة بتدقيق وتدوير.",
      "Sealed Secrets أبسط لصغار الفرق وأصعب عبر عناقيد.",
      "cert-manager يصدر شهادات TLS ويجددها آليًا بمراقبة.",
      "سر مسرب يدور فورًا؛ الحذف لا يمحو التاريخ.",
    ],
    takeawaysEn: [
      "Git holds a secret reference, never its value.",
      "External Secrets fetches from a vault with audit and rotation.",
      "Sealed Secrets is simpler for small teams, harder across clusters.",
      "cert-manager issues and renews TLS certificates automatically, with monitoring.",
      "A leaked secret rotates immediately; deletion does not erase history.",
    ],
    glossary: [
      {
        term: "السر (Secret)",
        definition: {
          ar: "قيمة حساسة ككلمة مرور أو مفتاح وصول.",
          en: "A sensitive value like a password or access key.",
        },
      },
      {
        term: "الخزنة (Vault)",
        definition: {
          ar: "نظام متخصص لحفظ الأسرار بصلاحيات وتدقيق وتدوير.",
          en: "A specialized system guarding secrets with permissions, audit, and rotation.",
        },
      },
      {
        term: "التدوير (Rotation)",
        definition: {
          ar: "تغيير سر دوريًا أو عند اشتباه تسريب وإبطال القديم.",
          en: "Changing a secret periodically or on suspected leak and revoking the old.",
        },
      },
      {
        term: "جهة الإصدار (Issuer)",
        definition: {
          ar: "سلطة تصدر شهادات TLS وتوقعها.",
          en: "An authority issuing and signing TLS certificates.",
        },
      },
      {
        term: "مرجع السر (Secret Reference)",
        definition: {
          ar: "وصف مكان السر ومفتاحه دون قيمته.",
          en: "A description of a secret's location and key without its value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أيام حتى انتهاء شهادة وتنبيه تجديد\ndays_left = 12\nprint(f"cert_days_left={days_left} alert={days_left < 15}")',
    quiz: [
      {
        questionAr: "سر في مستودع Git خاص حذف بعد ساعة. الحكم الصحيح؟",
        questionEn:
          "A secret in a private Git repo was deleted after an hour. Correct verdict?",
        optionsAr: [
          "آمن تمامًا لأن المستودع خاص والحذف سريع بما يكفي",
          "آمن إن لم يره أحد من الفريق خلال تلك الساعة",
          "يحتاج فقط تغيير اسم الملف الذي احتواه سابقًا",
          "مسرب؛ التاريخ والنسخ تحتفظ به فيدور فورًا",
        ],
        optionsEn: [
          "Completely safe because repo is private and deletion was fast",
          "Safe if nobody on the team saw it during that hour",
          "Only needs renaming the file that previously contained it",
          "Leaked; history and clones retain it, so rotate immediately",
        ],
        answer: 3,
        explanationAr: "الحذف لا يمحو التاريخ ولا النسخ.",
        explanationEn: "Deletion erases neither history nor clones.",
      },
      {
        questionAr: "مورد ExternalSecret في Git يحتوي ماذا؟",
        questionEn: "An ExternalSecret resource in Git contains what?",
        optionsAr: [
          "مرجع خزنة ومفتاح ووجهة دون قيمة السر نفسها",
          "قيمة السر مشفرة بتشفير بسيط يعرفه الفريق",
          "كلمة مرور الخزنة الرئيسة لكل الأسرار معًا",
          "نسخة احتياطية من كل أسرار الإنتاج مجمعة",
        ],
        optionsEn: [
          "Vault reference, key, and destination without the secret value",
          "The secret value encrypted with simple team-known encryption in all cases without any exception",
          "The master vault password for all secrets together",
          "A backup copy of all production secrets gathered",
        ],
        answer: 0,
        explanationAr: "مرجع لا قيمة.",
        explanationEn: "Reference, not value.",
      },
      {
        questionAr: "شهادة TLS تنتهي رغم cert-manager. أول تحقيق؟",
        questionEn:
          "A TLS certificate expires despite cert-manager. First investigation?",
        optionsAr: [
          "لون شعار جهة الإصدار وشكل موقعها الرسمي",
          "فشل تجديد صامت وغياب تنبيه انتهاء مبكر",
          "اسم النطاق طويل أكثر من اللازم للشهادات",
          "المتصفحات لا تحب الشهادات الآلية أصلًا أبدًا",
        ],
        optionsEn: [
          "Color of the issuer's logo and shape of its official site",
          "Silent renewal failure and missing early expiry alert",
          "Domain name too long for certificates to handle",
          "Browsers never like automated certificates at all",
        ],
        answer: 1,
        explanationAr: "الأتمتة تحتاج مراقبة وتنبيهًا.",
        explanationEn: "Automation needs monitoring and alerts.",
      },
      {
        questionAr: "فرق صغيرة عنقود واحد بلا خزنة. بديل معقول؟",
        questionEn:
          "Small team, one cluster, no vault. Reasonable alternative?",
        optionsAr: [
          "أسرار صريحة في Git خاص بحذر وانتباه شديدين",
          "مشاركة الأسرار في محادثة الفريق عند الحاجة",
          "Sealed Secrets مشفرة لا تفك إلا داخل العنقود",
          "كلمات مرور واحدة لكل الخدمات تسهيلًا للإدارة",
        ],
        optionsEn: [
          "Plain secrets in private Git with extreme care and attention in all cases without any exception",
          "Sharing secrets in team chat when needed",
          "Sealed Secrets encrypted, decryptable only inside the cluster",
          "One password for all services to ease management",
        ],
        answer: 2,
        explanationAr: "تشفير للعنقود حل مرحلي مشروع.",
        explanationEn:
          "Cluster-sealed encryption is a legitimate interim solution.",
      },
    ],
  },
  {
    slug: "policy-guardrails-kyverno-opa",
    titleAr: "السياسات والضوابط: Kyverno وOPA (Policy Guardrails)",
    titleEn: "Policy Guardrails: Kyverno and OPA",
    summaryAr:
      "سياسة ككود (Policy as Code): ضوابط قبول (Admission) تمنع الخطر قبل دخوله العنقود، Kyverno بقواعد YAML مألوفة وOPA بلغة Rego القوية، أوضاع تدقيق وفرض، ورسائل رفض تعلم المطور البديل الصحيح.",
    summaryEn:
      "Policy as code: admission guardrails stopping danger before it enters the cluster, Kyverno with familiar YAML rules and OPA with the powerful Rego language, audit and enforce modes, and denial messages teaching developers the correct alternative.",
    duration: "85 دقيقة",
    source: "https://kyverno.io/docs/",
    prerequisitesAr: [
      "GitOps ونشر Kubernetes بوصفات YAML.",
      "أسرار وشهادات الدرس السابق.",
    ],
    prerequisitesEn: [
      "GitOps and Kubernetes deployment with YAML descriptors.",
      "Secrets and certificates from the previous lesson.",
    ],
    objectivesAr: [
      "شرح ضابط القبول ومتى يعمل في رحلة النشر.",
      "كتابة سياسة Kyverno تمنع حاويات بلا حدود موارد.",
      "قراءة قاعدة OPA Rego بسيطة وفهم منطقها.",
      "تصميم تدرج تدقيق ثم فرض برسائل رفض معلمة.",
    ],
    objectivesEn: [
      "Explain admission guardrails and when they act in deployment.",
      "Write a Kyverno policy denying containers without resource limits.",
      "Read a simple OPA Rego rule and understand its logic.",
      "Design an audit-then-enforce rollout with teaching denial messages.",
    ],
    explanationAr: [
      "الضوابط (Guardrails) وعد المنصة: طريق معبد آمن لا يحتاج شرطيًا بشريًا عند كل نشر. تقنيًا هي سياسة ككود (Policy as Code) تعمل عند القبول (Admission) في Kubernetes: كل مورد جديد يمر بفحص قبل حفظه وتشغيله، فيُرفض الخطر — حاوية بصلاحيات جذر، صورة بوسم latest، خدمة بلا حدود موارد — برسالة تشرح البديل الصحيح. الرفض المبكر عند الباب أرخص ألف مرة من حادثة في الإنتاج.",
      "أداتان مشهورتان: Kyverno سياساته YAML مألوفة لمن يعرف Kubernetes، بقواعد تحقق وتعديل وتوليد، ومنحنى تعلم لطيف. OPA (Open Policy Agent) محرك سياسات عام بلغة Rego قوية تعبيريًا يعمل في العنقود وخارجه — خطوط بناء وواجهات وخوادم — لكن Rego لغة جديدة تحتاج تعلمًا واختبارًا جادًا. كثير من المنصات تبدأ Kyverno لضوابط العنقود وتضيف OPA حيث تحتاج تعبيرًا أعقد أو سياقًا أوسع.",
      "التدرج الحكيم: وضع التدقيق (Audit) أولًا يسجل المخالفات دون رفض، فتكتشف حجم المشكلة وتصلح المسارات الذهبية والقوالب، ثم وضع الفرض (Enforce) يرفض الجديد الخطر مع استثناءات موثقة مؤقتة. فرض مفاجئ على أسطول مخالف يعطل النشر ويصنع أعداء للمنصة؛ تدقيق أبدي بلا فرض مسرحية. ورسالة الرفض درس مبسط: ماذا رفض، لماذا، وما البديل الصحيح بمثال.",
      "طبّق هذا على سياسة تمنع خدمة بلا حدود موارد: لو غيّرت وضع السياسة تدقيقًا أم فرضًا دون قياس، قد تظهر النتيجة في عدد مخالفات التدقيق قبل الفرض متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو فرض مفاجئ يعطل نشر أسطول مخالف كامل؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "Guardrails are the platform's promise: a safe paved road needing no human police at every deployment. Technically they are policy as code acting at Kubernetes admission: every new resource passes inspection before being stored and run, so danger is denied — a root-privileged container, a latest-tagged image, a service without resource limits — with a message explaining the correct alternative. Early denial at the door is a thousand times cheaper than a production incident.",
      "Two famous tools: Kyverno, whose policies are familiar YAML for Kubernetes knowers, with validate, mutate, and generate rules and a gentle learning curve. OPA (Open Policy Agent) is a general policy engine with the expressively powerful Rego language, working in and beyond the cluster — pipelines, APIs, servers — but Rego is a new language needing serious learning and testing. Many platforms start with Kyverno for cluster guardrails and add OPA where they need richer expression or wider context.",
      "The wise rollout: audit mode first records violations without denying, so you discover problem size and fix golden paths and templates, then enforce mode denies new danger with documented temporary exceptions. Sudden enforcement on a violating fleet halts deployment and makes platform enemies; eternal audit without enforcement is theater. And the denial message is a mini-lesson: what was denied, why, and the correct alternative with an example.",
      "Apply this to a policy denying a service without resource limits: changing the policy mode, audit or enforce without measurement may surface in audit violation count before enforcement late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is sudden enforcement halting a whole violating fleet's deployment; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "سياسة Kyverno تمنع بلا حدود موارد",
          en: "A Kyverno policy denying missing resource limits",
        },
        paragraphs: {
          ar: [
            "السياسة التالية تطابق كل Pod في مساحات إنتاج وتشترط حدود معالج وذاكرة لكل حاوية. لاحظ رسالة الرفض المعلمة في آخرها: تشرح السبب والبديل بمثال قيم. ولاحظ وضع الفرض Enforce؛ في التدرج الحكيم تبدأ Audit أسابيع وتصلح القوالب حتى تنخفض المخالفات، ثم تفرض بثقة.",
            "سياسات Kyverno نفسها موارد YAML في GitOps تراجع وتختبر وتروّج كأي كود. اختبار سياسة بموارد مثال مطابقة ومخالفة في خط البناء يمنع سياسة تكسر كل نشر أو تمرر كل خطر.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — وضع السياسة تدقيقًا أم فرضًا — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The policy below matches every Pod in production namespaces and requires CPU and memory limits on each container. Note the teaching denial message at its end: it explains the reason and alternative with example values. Note enforce mode; in a wise rollout you start in Audit for weeks, fix templates until violations fall, then enforce with confidence.",
            "Kyverno policies themselves are YAML resources in GitOps, reviewed, tested, and promoted like any code. Testing a policy with matching and violating example resources in the pipeline prevents a policy that breaks all deployment or passes all danger.",
            "Try it yourself now: change one value in the example above — the policy mode, audit or enforce — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# سياسة Kyverno: لا حاوية إنتاج بلا حدود موارد\napiVersion: kyverno.io/v1\nkind: ClusterPolicy\nmetadata:\n  name: require-resource-limits\nspec:\n  validationFailureAction: Enforce   # فرض بعد مرحلة تدقيق\n  background: true\n  rules:\n    - name: check-limits\n      match:\n        any:\n          - resources:\n              kinds: [Pod]\n              namespaces: [production]\n      validate:\n        message: >-\n          حدود الموارد إلزامية في الإنتاج لحماية الجيران.\n          أضف resources.limits مثل cpu: 500m وmemory: 512Mi\n          أو استخدم قالب خدمة الويب الذهبي.\n        pattern:\n          spec:\n            containers:\n              - resources:\n                  limits:\n                    cpu: "?*"\n                    memory: "?*"',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "policy=require-resource-limits action=Enforce (تحقق YAML محلي؛ قبول عنقود موثق)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "رسالة الرفض درس مبسط",
            en: "The denial message is a mini-lesson",
          },
          body: {
            ar: "ماذا رفض ولماذا وما البديل بمثال؛ رفض غامض يعلم الالتفاف.",
            en: "What was denied, why, and the alternative with an example; cryptic denial teaches workarounds.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة OPA Rego بسيطة تقرأ ببطء",
          en: "A simple OPA Rego rule, read slowly",
        },
        paragraphs: {
          ar: [
            "قاعدة Rego التالية ترفض صورة بوسم latest. اقرأها كمنطق: مجموعة رفض تحتوي رسالة إذا وجدت حاوية صورتها تنتهي ب:latest. Rego تصريحية كSQL: تصف شرط الخطر لا خطوات فحصه، وقوتها في شروط مركبة وسياق خارجي كبيانات فريق وبيئة. ثمنها لغة جديدة واختبارات وحدات للسياسات نفسها.",
            "اختر Kyverno حين فريقك Kubernetesي والضوابط عنقودية مألوفة، وOPA حين سياساتك تعبر أنظمة متعددة أو منطقها مركب حقًا. وفي الحالتين السياسة كود: مراجعة واختبار وتدرج تدقيق لفرض.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — وضع السياسة تدقيقًا أم فرضًا — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The Rego rule below denies a latest-tagged image. Read it as logic: the deny set contains a message if a container exists whose image ends with :latest. Rego is declarative like SQL: it describes the danger condition, not inspection steps, and its strength is compound conditions and external context like team and environment data. Its price is a new language and unit tests for the policies themselves.",
            "Choose Kyverno when your team is Kubernetes-fluent and guardrails are familiar cluster ones, and OPA when policies span multiple systems or their logic is truly compound. Either way policy is code: review, tests, and audit-to-enforce rollout.",
            "Try it yourself now: change one value in the example above — the policy mode, audit or enforce — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "rego",
          snippet:
            '# قاعدة OPA: رفض صورة بوسم متحرك latest\npackage platform.admission\n\ndeny contains msg if {\n    container := input.request.object.spec.containers[_]\n    endswith(container.image, ":latest")\n    msg := sprintf("صورة %v بوسم latest ممنوعة: ثبت إصدارًا محددًا", [container.image])\n}',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "deny=latest-tagged image with teaching message (منطق Rego موثق؛ لم ينفذ محرك OPA هنا)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "السياسة كود يختبر ويراجع",
            en: "Policy is code, tested and reviewed",
          },
          body: {
            ar: "سياسة بلا اختبار إما تكسر النشر أو تمرر الخطر صامتة.",
            en: "A policy without tests either breaks deployment or silently passes danger.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: Kyverno أم OPA؟",
          en: "Decision table: Kyverno or OPA?",
        },
        headers: {
          ar: ["الوجه", "Kyverno", "OPA"],
          en: ["Aspect", "Kyverno", "OPA"],
        },
        rows: [
          {
            cellsAr: [
              "لغة السياسة",
              "YAML مألوفة لKubernetes",
              "Rego قوية جديدة التعلم",
            ],
            cellsEn: [
              "Policy language",
              "Familiar Kubernetes YAML",
              "Powerful new-to-learn Rego",
            ],
          },
          {
            cellsAr: [
              "النطاق",
              "ضوابط عنقود أساسًا",
              "عنقود وخطوط وواجهات وخوادم",
            ],
            cellsEn: [
              "Scope",
              "Mainly cluster guardrails",
              "Cluster, pipelines, APIs, servers",
            ],
          },
          {
            cellsAr: [
              "قدرات إضافية",
              "تعديل وتوليد موارد",
              "منطق مركب وسياق خارجي",
            ],
            cellsEn: [
              "Extra abilities",
              "Mutate and generate resources",
              "Compound logic and external context",
            ],
          },
          {
            cellsAr: [
              "منحنى التعلم",
              "لطيف لفريق Kubernetes",
              "حاد لكنه استثمار واسع",
            ],
            cellsEn: [
              "Learning curve",
              "Gentle for Kubernetes teams",
              "Steep but a broad investment",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرض مفاجئ بلا تدقيق",
          en: "Mistake: sudden enforcement without audit",
        },
        body: {
          ar: "أسطول مخالف يتعطل نشره فيكره المنصة؛ دقق وأصلح ثم افرض.",
          en: "A violating fleet's deployment halts and hates the platform; audit, fix, then enforce.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناءات أبدية بلا مراجعة",
          en: "Mistake: eternal exceptions without review",
        },
        body: {
          ar: "استثناء بلا تاريخ انتهاء ثقب دائم؛ وثق مالكًا وسببًا ومراجعة.",
          en: "An exception without expiry is a permanent hole; document owner, reason, and review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة بلا اختبار مثالين",
          en: "Mistake: a policy without two example tests",
        },
        body: {
          ar: "مطابق يمر ومخالف يرفض؛ غير ذلك تخمين خطر.",
          en: "A compliant passes and a violating is denied; anything else is dangerous guessing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة وسم مالك",
          en: "Exercise: an owner-label policy",
        },
        prompt: {
          ar: "اكتب سياسة Kyverno تدقيقية Audit تشترط وسم owner على كل Deployment في production، برسالة رفض معلمة تذكر البديل.",
          en: "Write an audit-mode Kyverno policy requiring an owner label on every Deployment in production, with a teaching denial message naming the alternative.",
        },
        requirements: {
          ar: ["وضع تدقيق لا فرض", "رسالة معلمة واضحة"],
          en: ["Audit mode, not enforce", "Clear teaching message"],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وغيّر الشرط.",
          en: "Copy the lesson structure and change the condition.",
        },
        solution: {
          language: "yaml",
          code: 'apiVersion: kyverno.io/v1\nkind: ClusterPolicy\nmetadata: {name: require-owner-label}\nspec:\n  validationFailureAction: Audit\n  background: true\n  rules:\n    - name: check-owner\n      match:\n        any:\n          - resources: {kinds: [Deployment], namespaces: [production]}\n      validate:\n        message: "وسم owner إلزامي: أضف labels.owner باسم فريقك أو استخدم القالب الذهبي"\n        pattern:\n          metadata:\n            labels: {owner: "?*"}',
          explanation: {
            ar: "سياسة تدقيقية برسالة تعلم البديل الصحيح.",
            en: "An audit policy whose message teaches the correct alternative.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تدرج فرض",
          en: "Exercise: an enforcement rollout plan",
        },
        prompt: {
          ar: "تدقيق أظهر 80 مخالفة حدود موارد في 100 خدمة. اكتب خطة أربعة أسابيع حتى الفرض: إصلاح قوالب، دعم فرق، استثناءات، وقياس نجاح.",
          en: "Audit showed 80 resource-limit violations across 100 services. Write a four-week plan to enforcement: template fixes, team support, exceptions, and success measurement.",
        },
        requirements: {
          ar: ["خطة مرحلية واقعية", "قياس نجاح رقمي"],
          en: ["Realistic phased plan", "Numeric success measurement"],
        },
        hint: {
          ar: "أصلح المسار الذهبي قبل لوم الفرق.",
          en: "Fix the golden path before blaming teams.",
        },
        solution: {
          language: "text",
          code: "أسبوع1: حدود افتراضية في القالب الذهبي وإعلان الخطة\nأسبوع2: جلسات دعم وترحيل آلي للخدمات المخالفة\nأسبوع3: استثناءات موثقة مؤقتة لما تبقى وقياس الانخفاض\nأسبوع4: فرض Enforce عند مخالفات أقل من 5 ومراقبة نشر",
          explanation: {
            ar: "تدرج يصلح النظام قبل معاقبة الناس.",
            en: "A rollout fixing the system before punishing people.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الضوابط سياسة ككود عند قبول Kubernetes قبل التشغيل.",
      "Kyverno YAML مألوفة وOPA Rego قوية واسعة النطاق.",
      "تدقيق أولًا ثم فرض؛ المفاجأة تصنع أعداء.",
      "رسالة الرفض تعلم البديل الصحيح بمثال.",
      "السياسة كود يراجع ويختبر بمطابق ومخالف.",
    ],
    takeawaysEn: [
      "Guardrails are policy as code at Kubernetes admission, before running.",
      "Kyverno is familiar YAML; OPA Rego is powerful and wide-ranging.",
      "Audit first, then enforce; surprise makes enemies.",
      "Denial messages teach the correct alternative with an example.",
      "Policy is code, reviewed and tested with compliant and violating examples.",
    ],
    glossary: [
      {
        term: "سياسة ككود (Policy as Code)",
        definition: {
          ar: "ضوابط مكتوبة ومراجعة ومختبرة كبرمجيات.",
          en: "Guardrails written, reviewed, and tested like software.",
        },
      },
      {
        term: "القبول (Admission)",
        definition: {
          ar: "فحص مورد Kubernetes قبل حفظه وتشغيله.",
          en: "Inspecting a Kubernetes resource before storing and running it.",
        },
      },
      {
        term: "التدقيق (Audit Mode)",
        definition: {
          ar: "تسجيل المخالفات دون رفض لقياس المشكلة.",
          en: "Recording violations without denying, to size the problem.",
        },
      },
      {
        term: "الفرض (Enforce Mode)",
        definition: {
          ar: "رفض الموارد المخالفة فعليًا عند القبول.",
          en: "Actually denying violating resources at admission.",
        },
      },
      {
        term: "الاستثناء (Exception)",
        definition: {
          ar: "تجاوز موثق مؤقت لسياسة بمالك ومراجعة.",
          en: "A documented temporary policy bypass with owner and review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مخالفات تدقيق تنخفض قبل الفرض\nfor week, violations in enumerate([80, 45, 18, 4], 1):\n    print(f"week{week} violations={violations}")',
    quiz: [
      {
        questionAr: "متى يعمل ضابط قبول Kubernetes؟",
        questionEn: "When does a Kubernetes admission guardrail act?",
        optionsAr: [
          "عند إنشاء المورد قبل حفظه وتشغيله في العنقود",
          "بعد شهر من تشغيل المورد ووقوع الحادثة فعلًا",
          "عند حذف العنقود كله وإعادة بنائه من الصفر",
          "في متصفح المطور فقط دون أي أثر في العنقود",
        ],
        optionsEn: [
          "At resource creation before storing and running in cluster",
          "After a month of running the resource and an actual incident",
          "When deleting the whole cluster and rebuilding from zero",
          "In the developer's browser only with no cluster effect",
        ],
        answer: 0,
        explanationAr: "الرفض عند الباب قبل التشغيل.",
        explanationEn: "Denial at the door, before running.",
      },
      {
        questionAr: "تدقيق أظهر 80% مخالفات. الخطوة الأرشد؟",
        questionEn: "Audit shows 80% violations. Wisest step?",
        optionsAr: [
          "فرض فوري يعطل نشر الأسطول كله في يوم واحد",
          "إصلاح القوالب والمسار الذهبي ثم تدرج للفرض",
          "حذف السياسة لأن المخالفات كثيرة جدًا عليها",
          "معاقبة الفرق المخالفة قبل إصلاح أي قالب",
        ],
        optionsEn: [
          "Immediate enforcement halting the whole fleet's deployment in a day",
          "Fix templates and golden path, then roll out to enforcement",
          "Delete the policy because violations are too many for it",
          "Punish violating teams before fixing any template",
        ],
        answer: 1,
        explanationAr: "أصلح النظام قبل فرضه على الناس.",
        explanationEn: "Fix the system before enforcing on people.",
      },
      {
        questionAr: "رسالة رفض جيدة تحتوي؟",
        questionEn: "A good denial message contains?",
        optionsAr: [
          "رمز خطأ غامضًا فقط دون أي شرح أو بديل مقترح",
          "اسم مهندس المنصة ورقم هاتفه الشخصي للاتصال",
          "ما رفض ولماذا والبديل الصحيح بمثال واضح",
          "تهديدًا بإغلاق حساب المطور عند تكرار الخطأ",
        ],
        optionsEn: [
          "A cryptic error code only with no explanation or alternative in all cases without any exception",
          "Platform engineer's name and personal phone number to call",
          "What was denied, why, and the correct alternative with example",
          "A threat to close the developer's account on repeat",
        ],
        answer: 2,
        explanationAr: "الرفض درس مبسط.",
        explanationEn: "Denial is a mini-lesson.",
      },
      {
        questionAr: "سياسات تعبر عنقودًا وخطوط بناء وواجهات بمنطق مركب. ترجيح؟",
        questionEn:
          "Policies spanning cluster, pipelines, and APIs with compound logic. Tilt?",
        optionsAr: [
          "Kyverno وحده لأنه YAML مألوف لكل الفرق دائمًا",
          "لا سياسات أصلًا والاعتماد على ذاكرة المهندسين",
          "سياسة ورقية في وثيقة لا يقرأها أحد أبدًا",
          "OPA بلغة Rego لنطاقها الواسع وتعبيرها القوي",
        ],
        optionsEn: [
          "Kyverno alone because YAML is familiar to all teams always",
          "No policies at all, relying on engineers' memory",
          "A paper policy in a document nobody ever reads",
          "OPA with Rego for its wide scope and strong expression",
        ],
        answer: 3,
        explanationAr: "النطاق الواسع والمنطق المركب ميدان OPA.",
        explanationEn: "Wide scope and compound logic are OPA's field.",
      },
    ],
  },
  {
    slug: "unit-2-project-promotion-guardrails",
    titleAr: "مشروع الوحدة 2: ترويج آمن بضوابط كاملة (Unit 2 Project)",
    titleEn: "Unit 2 Project: Safe Promotion with Full Guardrails",
    summaryAr:
      "مشروع تطبيقي: خدمة واحدة بثلاث بيئات وترويج نفس القطعة، تغليف مبرر Helm أو Kustomize، أسرار بمرجع خزنة وشهادة آلية، وسياسة ضابط برسالة معلمة، بمعايير تقييم 100 نقطة.",
    summaryEn:
      "An applied project: one service in three environments promoting the same artifact, justified Helm or Kustomize packaging, vault-referenced secrets and an automated certificate, and a guardrail policy with a teaching message, scored by a 100-point rubric.",
    duration: "120 دقيقة",
    source: "https://external-secrets.io/latest/guides/introduction/",
    prerequisitesAr: [
      "دروس الوحدة 2: Flux وHelm وKustomize وترويج وأسرار وسياسات.",
      "مشروع الوحدة 1 أو خدمة خيالية جاهزة.",
    ],
    prerequisitesEn: [
      "Unit 2 lessons: Flux, Helm, Kustomize, promotion, secrets, policies.",
      "The Unit 1 project or a ready fictional service.",
    ],
    objectivesAr: [
      "بناء ثلاث بيئات تروّج نفس القطعة ببوابات.",
      "تبرير قرار تغليف وكتابة ملفاته باتساق.",
      "ربط أسرار بمرجع وشهادة آلية بلا قيم في Git.",
      "كتابة سياسة ضابط واختبارها بمطابق ومخالف.",
    ],
    objectivesEn: [
      "Build three environments promoting the same artifact with gates.",
      "Justify a packaging decision and write its files consistently.",
      "Bind secrets by reference and an automated certificate with no values in Git.",
      "Write a guardrail policy and test it with compliant and violating examples.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية يأخذ خدمة الوحدة الأولى وينضجها للإنتاج الحقيقي: ثلاث بيئات مجلدات في فرع واحد، نفس صورة مثبتة تروّج ببوابات، تغليف اخترته بمعايير مكتوبة، أسرار بمرجع خزنة لا قيمة في Git، شهادة TLS آلية، وسياسة ضابط واحدة على الأقل برسالة معلمة وتدرج تدقيق لفرض موثق. العمق في الاتساق والتعليل لا في عدد الأدوات.",
      "راجع مشروعك بعين مهاجم ومراجع ومناوب: مهاجم يبحث عن سر في Git أو صلاحية واسعة؛ مراجع يرى فروق البيئات وقرار الترويج في شاشة؛ مناوب يجد التراجع والشهادة والمالك في دقائق. إن نجحت العيون الثلاث، مشروعك منصة صغيرة ناضجة لا تمرين ملفات.",
      "معايير التقييم: بيئات وترويج وبوابات 30 نقطة؛ تغليف مبرر متسق 20؛ أسرار وشهادة آمنة 25؛ سياسة ضابط مختبرة 15؛ وثائق تراجع واستثناءات 10. المجموع 100. أي سر صريح في Git يصفر بند الأسرار كله مهما جمال الباقي؛ الأمان لا يعوض بالزخرفة.",
      "في مثال خدمة حجوزات بثلاث بيئات وترويج آمن اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما زمن ترويج من تجهيز لإنتاج ببوابات خضراء الذي سيتحرك، وما أسوأ فشل محتمل مثل سر صريح واحد في Git يصفر بند الأسرار كله؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير وسم الصورة المروج بين البيئات في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "The Unit 2 project matures the Unit 1 service for real production: three environment folders in one branch, the same pinned image promoted through gates, packaging chosen by written criteria, secrets by vault reference with no value in Git, an automated TLS certificate, and at least one guardrail policy with a teaching message and documented audit-to-enforce rollout. Depth is in consistency and justification, not tool count.",
      "Review your project with attacker, reviewer, and on-call eyes: an attacker hunts a secret in Git or a wide permission; a reviewer sees environment differences and the promotion decision on one screen; on-call finds rollback, certificate, and owner in minutes. If all three eyes succeed, your project is a mature miniature platform, not a file exercise.",
      "Rubric: environments, promotion, and gates 30 points; justified consistent packaging 20; safe secrets and certificate 25; tested guardrail policy 15; rollback and exception documentation 10. Total 100. Any plain secret in Git zeroes the entire secrets item however beautiful the rest; security is not compensated by decoration.",
      "In the example of a bookings service with three environments and safe promotion, ask three questions before any decision: who benefits, which promotion time from staging to production with green gates will move, and what is the worst plausible failure such as one plain secret in Git zeroing the whole secrets item? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing the image tag promoted between environments in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل مشروع الوحدة الثانية",
          en: "Unit 2 project structure",
        },
        paragraphs: {
          ar: [
            "نظم مجلدات بيئات ثلاث بجانب ملفات أسرار وشهادة وسياسة ووثيقة قرارات. الهيكل التالي خطة ملفات ومسؤوليات تراجعها قبل الكتابة، وكل ملف يجيب سؤال عين من العيون الثلاث: مهاجم ومراجع ومناوب.",
            "ابدأ بملفات البيئات والترويج لأنها قلب المشروع، ثم التغليف، ثم الأسرار والشهادة، ثم السياسة واختباراها، وأخيرًا وثيقة التراجع والاستثناءات. راجع الاتساق أخيرًا: اسم ومالك ووسم صورة ومساحات أسماء لا تتضارب.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — وسم الصورة المروج بين البيئات — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Organize three environment folders beside secrets, certificate, and policy files and a decisions document. The structure below is a file plan with responsibilities to review before writing; each file answers one of the three eyes: attacker, reviewer, on-call.",
            "Start with environment and promotion files as the project's heart, then packaging, then secrets and certificate, then the policy and its two tests, finally rollback and exception documentation. Review consistency last: name, owner, image tag, and namespaces must not conflict.",
            "Try it yourself now: change one value in the example above — the image tag promoted between environments — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# خطة ملفات مشروع الوحدة الثانية\nproject: safe-promotion-guardrails\nservice: bookings\nowner: team-bookings\nlayout:\n  - path: apps/bookings/dev\n    role: بيئة تطوير خفيفة\n  - path: apps/bookings/staging\n    role: تجهيز يشبه الإنتاج وبواباته\n  - path: apps/bookings/production\n    role: إنتاج بنفس القطعة المختبرة\n  - path: platform/externalsecret.yaml\n    role: مرجع سر خزنة بلا قيمة\n  - path: platform/certificate.yaml\n    role: شهادة TLS آلية التجديد\n  - path: platform/policy.yaml\n    role: ضابط قبول برسالة معلمة\n  - path: DECISIONS.md\n    role: تغليف وترويج وتراجع واستثناءات",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "project=safe-promotion-guardrails layout=7 (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سر صريح يصفر بند الأسرار",
            en: "A plain secret zeroes the secrets item",
          },
          body: {
            ar: "الأمان لا يعوض بالزخرفة؛ ابحث في ملفاتك كمهاجم قبل التسليم.",
            en: "Security is not compensated by decoration; search your files as an attacker before delivery.",
          },
        },
      },
      {
        title: {
          ar: "معايير التقييم وفحص العيون الثلاث",
          en: "Rubric and the three-eyes check",
        },
        paragraphs: {
          ar: [
            "قيّم: بيئات وترويج وبوابات 30، تغليف مبرر 20، أسرار وشهادة 25، سياسة مختبرة 15، وثائق 10. ثم فحص العيون: مهاجم لا يجد سرًا ولا صلاحية واسعة؛ مراجع يرى فرق إنتاج وترويجًا بسطر؛ مناوب يجد تراجعًا ومالكًا وشهادة في دقائق. وثق نتيجة كل عين بجملة ودليل ملف.",
            "الكود التالي يحسب درجة مثال ويطبع الحكم؛ استخدمه لتقييمك الصادق واكتب أضعف بند وخطوة إصلاحه قبل اعتبار المشروع منجزًا.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — وسم الصورة المروج بين البيئات — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Score: environments, promotion, gates 30; justified packaging 20; secrets and certificate 25; tested policy 15; documentation 10. Then the three-eyes check: attacker finds no secret and no wide permission; reviewer sees production diff and one-line promotion; on-call finds rollback, owner, and certificate in minutes. Document each eye's result in a sentence with file evidence.",
            "The code below totals an example score and prints a verdict; use it for honest self-assessment and write the weakest item and its fix before calling the project done.",
            "Try it yourself now: change one value in the example above — the image tag promoted between environments — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم مشروع الوحدة الثانية من 100\nscores = {"promotion": 27, "packaging": 18, "secrets": 25, "policy": 13, "docs": 9}\ntotal = sum(scores.values())\nprint(f"total={total}/100 verdict={\'ready\' if total >= 85 else \'improve\'}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "total=92/100 verdict=ready",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ثلاث عيون قبل التسليم",
            en: "Three eyes before delivery",
          },
          body: {
            ar: "مهاجم ومراجع ومناوب؛ كل عين سؤال مختلف عن نفس الملفات.",
            en: "Attacker, reviewer, on-call; each eye asks a different question of the same files.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: إصلاحات مشروع ذات أولوية",
          en: "Decision table: priority project fixes",
        },
        headers: {
          ar: ["الملاحظة", "الإصلاح الأول", "العين الكاشفة"],
          en: ["Observation", "First fix", "Revealing eye"],
        },
        rows: [
          {
            cellsAr: ["سر صريح في ملف", "مرجع خزنة وتدوير السر", "مهاجم"],
            cellsEn: [
              "Plain secret in a file",
              "Vault reference and rotate the secret",
              "Attacker",
            ],
          },
          {
            cellsAr: ["إعادة بناء للإنتاج", "ترويج نفس الوسم المختبر", "مراجع"],
            cellsEn: [
              "Rebuild for production",
              "Promote the same tested tag",
              "Reviewer",
            ],
          },
          {
            cellsAr: ["لا خطة تراجع", "عودة وسم Git موثقة مجربة", "مناوب"],
            cellsEn: [
              "No rollback plan",
              "Documented rehearsed Git tag revert",
              "On-call",
            ],
          },
          {
            cellsAr: [
              "سياسة بلا اختبار مخالف",
              "مثال مخالف يرفض فعلًا",
              "مراجع",
            ],
            cellsEn: [
              "Policy without violating test",
              "A violating example truly denied",
              "Reviewer",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أدوات كثيرة بلا اتساق",
          en: "Mistake: many tools without consistency",
        },
        body: {
          ar: "Flux وHelm وKustomize وسياسات بأسماء متضاربة فوضى لا منصة.",
          en: "Flux, Helm, Kustomize, and policies with conflicting names are chaos, not a platform.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابات شكلية بلا أرقام",
          en: "Mistake: ceremonial gates without numbers",
        },
        body: {
          ar: "بوابة بلا دليل أرقام رأي؛ وثق اختبارات وصحة وثغرات.",
          en: "A gate without numeric evidence is opinion; document tests, health, and vulnerabilities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناء سياسة بلا انتهاء",
          en: "Mistake: policy exception without expiry",
        },
        body: {
          ar: "ثقب دائم مقنع؛ مالك وسبب وتاريخ مراجعة إلزاميون.",
          en: "A disguised permanent hole; owner, reason, and review date are mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الأساسي",
          en: "Core project exercise",
        },
        prompt: {
          ar: "نفذ هيكل المشروع لخدمتك: ثلاث بيئات بنفس وسم صورة في تجهيز وإنتاج، تغليف مبرر، ExternalSecret وCertificate وسياسة ضابط، وDECISIONS.md بتراجع واستثناءات. سلّم تقييمك من 100 وفحص العيون الثلاث.",
          en: "Implement the project structure for your service: three environments with the same image tag in staging and production, justified packaging, an ExternalSecret, a Certificate, and a guardrail policy, plus DECISIONS.md with rollback and exceptions. Submit your score out of 100 and the three-eyes check.",
        },
        requirements: {
          ar: [
            "نفس القطعة في تجهيز وإنتاج",
            "لا سر صريح في أي ملف",
            "تقييم وفحص عيون موثقان",
          ],
          en: [
            "Same artifact in staging and production",
            "No plain secret in any file",
            "Documented score and three-eyes check",
          ],
        },
        hint: {
          ar: "ابدأ بملفات البيئات ووسم الصورة الموحد.",
          en: "Start with environment files and the unified image tag.",
        },
        solution: {
          language: "yaml",
          code: '# قلب المشروع: نفس القطعة تروّج\nservice: bookings\nstaging: {image_tag: "2.1.0", replicas: 2}\nproduction: {image_tag: "2.1.0", replicas: 5}\ngates: [tests, vuln_scan, staging_health]\nrollback: عودة وسم إنتاج إلى 2.0.4 في Git',
          explanation: {
            ar: "نفس الوسم وبوابات وتراجع موثقون في قلب المشروع.",
            en: "Same tag, gates, and rollback documented at the project's heart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص مهاجم",
          en: "Exercise: attacker check",
        },
        prompt: {
          ar: "افحص ملفات مشروعك كمهاجم: ابحث عن قيم أسرار وصلاحيات واسعة ووسوم latest وشهادات منتهية. وثق أربع نتائج وإصلاحًا واحدًا فوريًا.",
          en: "Inspect your project files as an attacker: hunt secret values, wide permissions, latest tags, and expired certificates. Document four findings and one immediate fix.",
        },
        requirements: {
          ar: ["أربع نتائج محددة بملفات", "إصلاح فوري منفذ"],
          en: [
            "Four specific findings with files",
            "One immediate fix implemented",
          ],
        },
        hint: {
          ar: "ابحث كلمات password وlatest وadmin.",
          en: "Search for password, latest, and admin.",
        },
        solution: {
          language: "text",
          code: "نتائج: لا قيم أسرار، لا latest، صلاحيات محدودة،\nشهادة تجدد قبل 15 يومًا بتنبيه مراقبة\nإصلاح فوري: إضافة تنبيه انتهاء شهادة لقائمة المراقبة",
          explanation: {
            ar: "فحص مهاجم نظيف بدليل ملفات لا بانطباع.",
            en: "A clean attacker check with file evidence, not impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع ينضج خدمة الوحدة 1 لإنتاج آمن كامل.",
      "نفس القطعة تروّج ببوابات أرقام وتراجع موثق.",
      "أسرار بمرجع وشهادة آلية وسياسة مختبرة.",
      "ثلاث عيون: مهاجم ومراجع ومناوب قبل التسليم.",
      "سر صريح واحد يصفر بند الأسرار كله.",
    ],
    takeawaysEn: [
      "The project matures the Unit 1 service for full safe production.",
      "The same artifact promotes through numeric gates with documented rollback.",
      "Secrets by reference, automated certificate, tested policy.",
      "Three eyes — attacker, reviewer, on-call — before delivery.",
      "One plain secret zeroes the entire secrets item.",
    ],
    glossary: [
      {
        term: "فحص العيون الثلاث (Three-Eyes Check)",
        definition: {
          ar: "مراجعة بمنظور مهاجم ومراجع ومناوب معًا.",
          en: "Reviewing from attacker, reviewer, and on-call perspectives together.",
        },
      },
      {
        term: "وثيقة القرارات (Decisions Document)",
        definition: {
          ar: "سجل تغليف وترويج وتراجع واستثناءات معللة.",
          en: "A record of justified packaging, promotion, rollback, and exceptions.",
        },
      },
      {
        term: "دليل البوابة (Gate Evidence)",
        definition: {
          ar: "أرقام اختبارات وصحة وثغرات تبرر الترويج.",
          en: "Test, health, and vulnerability numbers justifying promotion.",
        },
      },
      {
        term: "النضج الإنتاجي (Production Maturity)",
        definition: {
          ar: "جاهزية خدمة لمستخدمين ومال وحوادث حقيقية.",
          en: "A service's readiness for real users, money, and incidents.",
        },
      },
      {
        term: "الاتساق عبر البيئات (Cross-Environment Consistency)",
        definition: {
          ar: "تطابق قطعة واسم ومالك مع فروق إعداد فقط.",
          en: "Artifact, name, and owner matching with only configuration differences.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# درجات مشروع وحدة ثانية مثال\nparts = [27, 18, 25, 13, 9]\nprint(f"total={sum(parts)}/100")',
    quiz: [
      {
        questionAr: "سر صريح واحد في مشروع جميل الباقي. حكم بند الأسرار؟",
        questionEn:
          "One plain secret in an otherwise beautiful project. Secrets item verdict?",
        optionsAr: [
          "خصم نقطة واحدة فقط لجمال بقية الملفات كلها",
          "يصفر البند كله؛ الأمان لا يعوض بالزخرفة",
          "لا خصم إن كان المستودع خاصًا والفريق موثوقًا",
          "يضاف نقاط إضافية لصراحة المطور ووضوحه",
        ],
        optionsEn: [
          "Deduct one point only for the beauty of all other files in all cases without any exception",
          "Zero the whole item; security is not compensated by decoration",
          "No deduction if repo is private and team is trusted",
          "Add extra points for the developer's frankness and clarity",
        ],
        answer: 1,
        explanationAr: "قاعدة المشروع المعلنة منذ البداية.",
        explanationEn: "The project's stated rule from the start.",
      },
      {
        questionAr: "عين المناوب تبحث أولًا عن ماذا؟",
        questionEn: "The on-call eye searches first for what?",
        optionsAr: [
          "جمال تنسيق الوثائق وألوان عناوينها الفرعية",
          "عدد الأدوات المستخدمة في المشروع كله مجمعة",
          "تراجع ومالك وشهادة في دقائق وقت الحادثة",
          "أسماء مؤلفي كل ملف وتاريخ كتابته الأول",
        ],
        optionsEn: [
          "Beauty of documentation formatting and subheading colors in all cases without any exception",
          "Number of tools used in the whole project combined",
          "Rollback, owner, and certificate in minutes during incident",
          "Authors of every file and their first writing dates",
        ],
        answer: 2,
        explanationAr: "المناوب يحتاج حقيقة سريعة تحت ضغط.",
        explanationEn: "On-call needs fast truth under pressure.",
      },
      {
        questionAr: "بوابة ترويج بلا أرقام دليل. وصفها الأدق؟",
        questionEn:
          "A promotion gate without numeric evidence. Most accurate description?",
        optionsAr: [
          "بوابة ناضجة تثق بخبرة الفريق الطويلة دائمًا",
          "أمان أعلى لأن الأرقام تربك المراجعين عادة",
          "إلغاء كامل للحاجة إلى تجهيز وبيئات أخرى",
          "رأي مقنع؛ الدليل أرقام اختبارات وصحة وثغرات",
        ],
        optionsEn: [
          "A mature gate trusting the team's long experience always in all cases without any exception",
          "Higher safety because numbers usually confuse reviewers",
          "Complete elimination of need for staging and other environments",
          "A disguised opinion; evidence is test, health, vulnerability numbers",
        ],
        answer: 3,
        explanationAr: "الدليل أرقام لا انطباعات.",
        explanationEn: "Evidence is numbers, not impressions.",
      },
      {
        questionAr: "أدوات كثيرة بأسماء متضاربة في المشروع. الحكم؟",
        questionEn:
          "Many tools with conflicting names in the project. Verdict?",
        optionsAr: [
          "فوضى لا منصة؛ الاتساق والتعليل بطلان الجودة",
          "منصة متقدمة لأن كثرة الأدوات دليل نضج دائمًا",
          "مشكلة ذوق لغوي فقط لا أثر تشغيلي لها أبدًا",
          "دليل أن المشروع يحتاج أدوات أكثر لتوحيده",
        ],
        optionsEn: [
          "Chaos, not a platform; consistency and justification are quality heroes",
          "An advanced platform because many tools always prove maturity in all cases without any exception",
          "Only a language-taste problem with no operational effect ever",
          "Proof the project needs more tools to unify it",
        ],
        answer: 0,
        explanationAr: "الاتساق قبل العدد.",
        explanationEn: "Consistency before count.",
      },
    ],
  },
];
