import type { CourseLesson } from "@/data/course-types";

export const azureUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "azure-kubernetes-aks-container-apps",
    titleAr:
      "الحاويات وKubernetes: AKS وContainer Apps وسجل الحاويات (Containers, AKS & Container Apps)",
    titleEn:
      "Containers and Kubernetes: AKS, Container Apps, and container registry",
    summaryAr:
      "تشغيل حاويات في Azure: سجل حاويات Azure (Azure Container Registry) بفحص ثغرات، وخدمة Kubernetes (AKS) بعقد وتجمعات وتوسع ودخول (Ingress)، وتطبيقات حاويات (Container Apps) بلا إدارة Kubernetes وتوسع حدثي KEDA، ومثيلات حاويات (Container Instances) لمهام سريعة، باختيار منصة بحسب تعقيد فريقك.",
    summaryEn:
      "Running containers in Azure: Azure Container Registry with vulnerability scanning, Kubernetes Service (AKS) with nodes, pools, scaling, and Ingress, Container Apps without Kubernetes management and KEDA event scaling, and Container Instances for quick tasks, choosing a platform by team complexity.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/aks/intro-kubernetes",
    prerequisitesAr: [
      "إكمال وحدة التخزين والشبكات والبيانات وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the storage, networking, and data unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "بناء صورة حاوية ودفعها لسجل ACR بفحص ثغرات وتوقيع.",
      "نشر تطبيق على AKS ببودات وخدمة ودخول Ingress وشهادة TLS.",
      "توسع AKS أفقيًا ببودات وعقد عبر مناطق توافر.",
      "اختيار Container Apps لميكروسيرفس بلا إدارة Kubernetes وتوسع KEDA.",
      "تأمين حاويات بهوية مُدارة وأسرار وشبكة وسياسات قبول.",
    ],
    objectivesEn: [
      "Build a container image and push to ACR with vulnerability scanning and signing.",
      "Deploy an app on AKS with pods, service, Ingress, TLS certificate.",
      "Scale AKS horizontally by pods and nodes across AZs.",
      "Choose Container Apps for microservices without Kubernetes management and KEDA scaling.",
      "Secure containers with managed identity, secrets, networking, admission policies.",
    ],
    explanationAr: [
      "الحاوية (Container) حزمة شيفرة وتبعيات وبيئة تشغيل بصورة (Image) ثابتة تعمل نفسها محليًا وسحابيًا. سجل حاويات Azure (Azure Container Registry - ACR) مخزن صور خاص بصلاحيات هوية ونسخ جغرافي وفحص ثغرات (Vulnerability Scanning) وتنظيف صور قديمة وتوقيع محتوى. صورة بوسم أحدث (latest) متغير خطر نشر؛ وسم بإصدار وبصمة (Digest) يجعل نشرًا قابل تكرار وتراجع.",
      "خدمة Kubernetes في Azure (AKS) عنقود مُدار: مستوى تحكم (Control Plane) من مايكروسوفت وتجمعات عقد (Node Pools) آلاتك بمناطق توافر وأحجام وSpot، وبودات (Pods) وحدات تشغيل حاويات، ونشرات (Deployments) نسخ مرغوبة وتحديث متدرج، وخدمات (Services) عناوين ثابتة، ودخول (Ingress) توجيه HTTP وTLS. Kubernetes قوة هائلة وتعقيد هائل؛ فريق بلا خبرة تشغيله قد يبني منصة بدل منتج.",
      "تطبيقات حاويات Azure (Azure Container Apps) منصة حاويات مُدارة بلا Kubernetes ظاهر: تنشر حاوية بمراجعات (Revisions) وتقسيم حركة وتوسع حدثي بمقياس KEDA على طلبات HTTP وقوائم وCPU حتى صفر، وشبكة ودخول وشهادات وهوية مُدارة. مثيلات حاويات (Container Instances) حاوية واحدة سريعة لمهمة أو تجربة بلا عنقود. اختيارك سلم تعقيد: مثيلات لمهمة، وتطبيقات حاويات لميكروسيرفس، وAKS لتحكم Kubernetes كامل.",
      "أمن حاويات طبقات: صورة أساسية صغيرة محدثة ومستخدم غير جذر وفحص ثغرات في خط نشر يمنع خطيرة، وأسرار من خزنة مفاتيح بهوية لا في صورة، وشبكة خاصة وسياسات شبكة (Network Policies) بين بودات، وسياسات قبول (Admission Policies) تمنع حاويات مميزة وصورًا غير موقعة، وحدود موارد (Resource Limits) تمنع بودًا جائعًا من تجويع عقدة. حاوية مخترقة بصلاحيات عنقود واسعة كارثة أكبر من تطبيق وحده.",
    ],
    explanationEn: [
      "A container packages code, dependencies, and runtime in a fixed image running the same locally and in cloud. Azure Container Registry (ACR) is a private image store with identity permissions, geo-replication, vulnerability scanning, old-image cleanup, and content signing. A mutable latest tag is a deployment risk; version and digest tags make deployment reproducible and reversible.",
      "Azure Kubernetes Service (AKS) is a managed cluster: Microsoft control plane, your node pools across AZs with sizes and Spot, pods as container run units, deployments with desired replicas and rolling updates, services with stable addresses, Ingress for HTTP routing and TLS. Kubernetes is immense power and immense complexity; a team without operating experience may build a platform instead of a product.",
      "Azure Container Apps is a managed container platform with no visible Kubernetes: deploy a container with revisions, traffic splitting, KEDA event scaling on HTTP, queues, and CPU to zero, networking, ingress, certificates, managed identity. Container Instances run one quick container for a task or experiment with no cluster. Your choice is a complexity ladder: Instances for a task, Container Apps for microservices, AKS for full Kubernetes control.",
      "Container security is layered: small updated base image, non-root user, vulnerability scanning in pipeline blocking criticals, secrets from Key Vault by identity never in image, private networking and network policies between pods, admission policies denying privileged containers and unsigned images, resource limits preventing a hungry pod starving a node. A compromised container with broad cluster permissions is a bigger disaster than one app alone.",
    ],
    sections: [
      {
        title: {
          ar: "صورة وسجل وفحص (Image, Registry & Scanning)",
          en: "Image, registry, and scanning",
        },
        paragraphs: {
          ar: [
            "ملف Dockerfile متعدد مراحل يبني ببيئة غنية ويشغل بصورة صغيرة، وطبقات مرتبة لتخزين مؤقت، ووسم إصدار وبصمة، ودفع لACR بهوية خط نشر OIDC لا كلمة مرور. فحص ثغرات عند دفع وباستمرار، وسياسة تمنع نشر صورة بثغرة حرجة قابلة إصلاح، وتحديث صورة أساسية أسبوعيًا حتى بلا تغيير شيفرة. سجل عام لصور إنتاج دعوة لتسريب شيفرة وسر مضمن.",
          ],
          en: [
            "A multi-stage Dockerfile builds in a rich environment and runs in a small image, layers ordered for caching, version and digest tags, push to ACR by pipeline OIDC identity not password. Vulnerability scanning on push and continuously, policy blocking deploy of fixable critical images, base image updates weekly even without code change. A public registry for production images invites code and embedded-secret leakage.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az acr create -g rg-shop-prod -n acrshopprod --sku Premium\naz acr build -r acrshopprod -t shop-api:1.4.2 .\naz acr repository show-tags -n acrshopprod --repository shop-api --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الحاويات وKubernetes: AKS وContainer Apps وسجل الحاويات.",
            en: "A runnable, reviewable practical example for: Containers and Kubernetes: AKS, Container Apps, and container registry.",
          },
          expectedOutput: "shop-api:1.4.2  pushed",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "وسم latest في إنتاج يعني لا تعرف ماذا يعمل الآن ولا كيف ترجع.",
            en: "A latest tag in production means you know neither what runs now nor how to roll back.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي منصة حاويات؟ (Decision Guide)",
            en: "Decision: which container platform?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Container Instances",
                "مهمة أو تجربة حاوية واحدة سريعة",
                "لا توسع ولا توافر إنتاجي",
              ],
              cellsEn: [
                "Container Instances",
                "Quick single-container task or experiment",
                "No production scaling or availability",
              ],
            },
            {
              cellsAr: [
                "Container Apps",
                "ميكروسيرفس وتوسع حدثي بلا Kubernetes",
                "تحكم عنقود أقل من AKS",
              ],
              cellsEn: [
                "Container Apps",
                "Microservices and event scaling without Kubernetes",
                "Less cluster control than AKS",
              ],
            },
            {
              cellsAr: [
                "AKS",
                "تحكم Kubernetes كامل ومنظومة أدواته",
                "عبء تشغيل وترقية وأمن عنقود",
              ],
              cellsEn: [
                "AKS",
                "Full Kubernetes control and ecosystem",
                "Cluster operations, upgrade, security burden",
              ],
            },
            {
              cellsAr: [
                "App Service حاوية",
                "ويب واحد بفتحات وشبكة بسيطة",
                "لا تنسيق ميكروسيرفس معقد",
              ],
              cellsEn: [
                "App Service container",
                "One web app with slots and simple networking",
                "No complex microservice orchestration",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "AKS نشر وتوسع ودخول (AKS Deploy & Scale)",
          en: "AKS deployment, scaling, and ingress",
        },
        paragraphs: {
          ar: [
            "عنقود AKS بتجمع نظام صغير وتجمع مستخدم عبر مناطق توافر وSpot لعبء متقطع، ونشر بثلاث نسخ وفحوص جاهزية وحيوية (Readiness/Liveness) وحدود موارد وتوسع بودات أفقي (HPA) على CPU وطلبات، وموسع عنقود (Cluster Autoscaler) يضيف عقدًا عند بودات معلقة. دخول Ingress بشهادة تلقائية وWAF أو Front Door أمامه، ومساحات أسماء (Namespaces) وصلاحيات RBAC Kubernetes لفرق وبيئات.",
          ],
          en: [
            "An AKS cluster with small system pool and user pool across AZs and Spot for interruptible load, deployment with three replicas, readiness and liveness probes, resource limits, horizontal pod autoscaling on CPU and requests, cluster autoscaler adding nodes for pending pods. Ingress with automatic certificate and WAF or Front Door before it, namespaces and Kubernetes RBAC for teams and environments.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az aks create -g rg-shop-prod -n aks-shop --node-count 3 --zones 1 2 3 \\\n  --enable-managed-identity --attach-acr acrshopprod\naz aks get-credentials -g rg-shop-prod -n aks-shop\nkubectl get pods -A",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الحاويات وKubernetes: AKS وContainer Apps وسجل الحاويات.",
            en: "A runnable, reviewable practical example for: Containers and Kubernetes: AKS, Container Apps, and container registry.",
          },
          expectedOutput: "aks-shop  Succeeded",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "بود بلا حدود موارد وفحص جاهزية يستهلك عقدة ويستقبل حركة وهو مريض.",
            en: "A pod without resource limits and readiness probe consumes a node and receives traffic while sick.",
          },
        },
      },
      {
        title: {
          ar: "Container Apps وتوسع حدثي (Container Apps & KEDA)",
          en: "Container Apps and KEDA scaling",
        },
        paragraphs: {
          ar: [
            "خدمة API ومعالج قائمة ومهام مجدولة في بيئة Container Apps واحدة بشبكة افتراضية وLog Analytics: API يتوسع بطلبات HTTP، ومعالج برسائل قائمة Service Bus عبر KEDA حتى صفر عند فراغ، ومراجعات تقسم حركة 10 بالمئة لإصدار جديد ثم كاملة أو تراجع. أسرار بمراجع خزنة وهوية مُدارة، ودخول خارجي لواجهة وداخلي لميكروسيرفس. بلا عقد وترقيات Kubernetes تديرها، تركز فريقك على تطبيق.",
          ],
          en: [
            "An API, queue processor, and scheduled jobs in one Container Apps environment with VNet and Log Analytics: API scales by HTTP requests, processor by Service Bus queue messages via KEDA to zero when empty, revisions split 10 percent traffic to a new version then full or rollback. Secrets by Key Vault references and managed identity, external ingress for front and internal for microservices. No nodes or Kubernetes upgrades to manage; your team focuses on the app.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az containerapp env create -g rg-shop-prod -n env-shop -l uaenorth\naz containerapp create -g rg-shop-prod -n shop-api --environment env-shop \\\n  --image acrshopprod.azurecr.io/shop-api:1.4.2 --target-port 8080 \\\n  --ingress external --min-replicas 1 --max-replicas 10",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الحاويات وKubernetes: AKS وContainer Apps وسجل الحاويات.",
            en: "A runnable, reviewable practical example for: Containers and Kubernetes: AKS, Container Apps, and container registry.",
          },
          expectedOutput: "shop-api  Succeeded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "توسع لصفر لمعالج قائمة توفير، ولواجهة دفع حساسة بداية باردة خطر.",
            en: "Scale to zero saves for a queue processor; for sensitive checkout cold start is risk.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Kubernetes لكل تطبيق صغير",
          en: "Mistake: Kubernetes for every small app",
        },
        body: {
          ar: "تعقيد عنقود يلتهم فريقًا ومنتجًا؛ Container Apps أو App Service أبسط غالبًا.",
          en: "Cluster complexity devours team and product; Container Apps or App Service is usually simpler.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة latest وأسرار داخل صورة",
          en: "Mistake: latest image and secrets inside image",
        },
        body: {
          ar: "نشر غير قابل تكرار وسر يتسرب مع كل سحب؛ إصدار وبصمة وخزنة بهوية.",
          en: "Irreproducible deployment and secret leaking with every pull; version, digest, vault by identity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بودات بلا حدود موارد وفحوص صحة",
          en: "Mistake: pods without resource limits and health probes",
        },
        body: {
          ar: "بود جائع يجوع عقدة ومريض يستقبل حركة؛ حدود وجاهزية وحيوية شرط إنتاج.",
          en: "A hungry pod starves a node and a sick one receives traffic; limits, readiness, liveness are production requirements.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انشر API على Container Apps (Deploy API to Container Apps)",
          en: "Exercise: deploy API to Container Apps",
        },
        prompt: {
          ar: "صورة لACR بفحص، تطبيق بمراجعات وتوسع HTTP وهوية وخزنة، تقسيم حركة لإصدار جديد وتراجع.",
          en: "Image to ACR with scanning, app with revisions, HTTP scaling, identity, vault, traffic split to new version and rollback.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az acr build -r acrshopprod -t shop-api:1.4.2 .\naz containerapp create -g rg-shop-prod -n shop-api --environment env-shop \\\n  --image acrshopprod.azurecr.io/shop-api:1.4.2 --ingress external --target-port 8080\naz containerapp revision list -g rg-shop-prod -n shop-api --output table",
          explanation: {
            ar: "ميكروسيرفس مُدار بلا عنقود تديره.",
            en: "Managed microservice with no cluster to operate.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عنقود AKS إنتاجي مصغر (Mini Production AKS)",
          en: "Exercise: mini production AKS cluster",
        },
        prompt: {
          ar: "عنقود بمناطق توافر وتجمعي عقد ونشر ثلاث نسخ ودخول TLS وHPA وحدود موارد وسياسات شبكة.",
          en: "Cluster across AZs, two node pools, three-replica deployment, TLS ingress, HPA, resource limits, network policies.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az aks create -g rg-shop-prod -n aks-shop --node-count 3 --zones 1 2 3 \\\n  --enable-managed-identity --attach-acr acrshopprod --network-plugin azure\nkubectl apply -f k8s/shop-api.yaml && kubectl get pods,svc,ingress -n shop",
          explanation: {
            ar: "AKS بتوافر وتوسع وأمن أساسي موثق.",
            en: "AKS with availability, scaling, documented baseline security.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حاوية صورة ثابتة، وACR سجل خاص مفحوص موقّع.",
      "AKS قوة Kubernetes كاملة بعبء تشغيل عنقود.",
      "Container Apps ميكروسيرفس وتوسع KEDA بلا Kubernetes ظاهر.",
      "وسم إصدار وبصمة وفحص ثغرات شرط نشر إنتاجي.",
      "حدود موارد وفحوص صحة وسياسات شبكة تحمي عنقودًا من بود واحد.",
    ],
    takeawaysEn: [
      "A container is a fixed image; ACR is a private scanned signed registry.",
      "AKS is full Kubernetes power with cluster operations burden.",
      "Container Apps are microservices and KEDA scaling without visible Kubernetes.",
      "Version tag, digest, vulnerability scanning are production deploy requirements.",
      "Resource limits, health probes, network policies protect a cluster from one pod.",
    ],
    glossary: [
      {
        term: "حاوية (Container)",
        definition: {
          ar: "حزمة شيفرة وتبعيات وبيئة تشغيل بصورة ثابتة.",
          en: "Package of code, dependencies, runtime in a fixed image.",
        },
      },
      {
        term: "سجل حاويات Azure (ACR)",
        definition: {
          ar: "سجل حاويات Azure خاص بفحص ثغرات ونسخ جغرافي.",
          en: "Private Azure container registry with vulnerability scanning and geo-replication.",
        },
      },
      {
        term: "خدمة Kubernetes في Azure (AKS)",
        definition: {
          ar: "خدمة Kubernetes مُدارة بمستوى تحكم من مايكروسوفت.",
          en: "Managed Kubernetes service with Microsoft control plane.",
        },
      },
      {
        term: "تطبيقات حاويات (Container Apps)",
        definition: {
          ar: "منصة حاويات مُدارة بمراجعات وتوسع حدثي KEDA بلا عنقود ظاهر.",
          en: "Managed container platform with revisions and KEDA event scaling, no visible cluster.",
        },
      },
      {
        term: "بود (Pod)",
        definition: {
          ar: "أصغر وحدة تشغيل Kubernetes تحمل حاوية أو أكثر مترابطة.",
          en: "Smallest Kubernetes run unit holding one or more related containers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: containers at a glance\naz acr list -g rg-shop-prod --output table\naz aks list -g rg-shop-prod --output table\naz containerapp list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "فريق صغير بميكروسيرفس ومعالج قائمة يريد توسعًا حدثيًا بلا إدارة Kubernetes. الاختيار؟",
        questionEn:
          "A small team with microservices and a queue processor wants event scaling without managing Kubernetes. Choice?",
        optionsAr: [
          "AKS كامل بلا خبرة تشغيل",
          "Azure Container Apps بتوسع KEDA ومراجعات وهوية مُدارة",
          "آلات افتراضية يدوية",
          "مثيلات حاويات منفردة للإنتاج",
        ],
        optionsEn: [
          "Full AKS without operations experience",
          "Azure Container Apps with KEDA scaling, revisions, managed identity",
          "Manual VMs",
          "Single Container Instances for production",
        ],
        answer: 1,
        explanationAr: "Container Apps تعطي حاويات وتوسع حدث بلا عبء عنقود.",
        explanationEn:
          "Container Apps give containers and event scaling without cluster burden.",
      },
      {
        questionAr:
          "نشر إنتاجي بصورة latest تغيرت فجأة ولا يعرف فريق ماذا يعمل أو كيف يرجع. الإصلاح؟",
        questionEn:
          "Production deployed with latest image changed suddenly; team knows neither what runs nor how to roll back. Fix?",
        optionsAr: [
          "وسم إصدار وبصمة صورة ثابتة في سجل خاص مفحوص",
          "وسم latest أحدث",
          "حذف سجل صور",
          "تشغيل محلي فقط",
        ],
        optionsEn: [
          "Version tag and fixed image digest in a private scanned registry",
          "Newer latest tag",
          "Delete image registry",
          "Run locally only",
        ],
        answer: 0,
        explanationAr: "البصمة تثبت صورة بعينها قابلة تكرار وتراجع.",
        explanationEn:
          "Digest pins an exact image, reproducible and reversible.",
      },
      {
        questionAr: "بود واحد استهلك ذاكرة عقدة كاملة وأسقط جيرانه. ضابط غائب؟",
        questionEn:
          "One pod consumed a whole node memory and dropped neighbors. Missing control?",
        optionsAr: [
          "نسخ بودات أكثر فقط",
          "صورة أكبر",
          "حدود موارد وطلبات موارد وفحوص جاهزية وحيوية لكل بود",
          "حذف مساحة أسماء",
        ],
        optionsEn: [
          "Only more pod replicas",
          "Bigger image",
          "Resource limits and requests plus readiness and liveness probes per pod",
          "Delete namespace",
        ],
        answer: 2,
        explanationAr: "حدود موارد تعزل بودًا جائعًا وفحوص تخرج مريضًا من حركة.",
        explanationEn:
          "Resource limits isolate a hungry pod; probes remove sick ones from traffic.",
      },
      {
        questionAr:
          "منظمة تحتاج تحكم Kubernetes كاملًا وأدوات منظومته ولديها فريق منصة خبير. الاختيار؟",
        questionEn:
          "An organization needs full Kubernetes control and ecosystem tooling with an expert platform team. Choice?",
        optionsAr: [
          "Static Web Apps",
          "Container Instances مهمة واحدة",
          "قاعدة Cosmos فقط",
          "AKS بتجمعات عقد ومناطق توافر وسياسات وأمن عنقود",
        ],
        optionsEn: [
          "Static Web Apps",
          "Single-task Container Instances",
          "Cosmos DB alone",
          "AKS with node pools, AZs, policies, cluster security",
        ],
        answer: 3,
        explanationAr: "AKS لمن يحتاج Kubernetes فعلًا ويقدر على تشغيله.",
        explanationEn:
          "AKS is for those truly needing Kubernetes and able to operate it.",
      },
    ],
  },
  {
    slug: "azure-bicep-arm-terraform-iac",
    titleAr:
      "البنية التحتية ككود: Bicep وقوالب ARM وTerraform (Infrastructure as Code)",
    titleEn: "Infrastructure as code: Bicep, ARM templates, and Terraform",
    summaryAr:
      "بنية Azure قابلة تكرار ومراجعة: قوالب ARM إعلانية ولغة Bicep الأوضح ووحدات (Modules) وملفات معلمات وWhat-If، وTerraform بمزود AzureRM وحالة (State) بعيدة وقفل، مع انحراف تهيئة (Drift) وبيئات متطابقة وخطوط نشر وسياسات واختبار بنية.",
    summaryEn:
      "Repeatable reviewable Azure infrastructure: declarative ARM templates, clearer Bicep language, modules, parameter files, and What-If, plus Terraform with AzureRM provider, remote state and locking, configuration drift, identical environments, pipelines, policies, and infrastructure testing.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview",
    prerequisitesAr: [
      "إكمال وحدة التخزين والشبكات والبيانات وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the storage, networking, and data unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "كتابة Bicep لموارد بمعلمات ووحدات ومخرجات بلا أسرار صريحة.",
      "معاينة تغيير بـWhat-If قبل نشر إنتاج ومراجعة أثره.",
      "إدارة حالة Terraform بعيدة مقفلة ومشفرة بلا ملف محلي مشترك.",
      "كشف انحراف تهيئة (Drift) بين كود وواقع وإصلاحه من كود.",
      "بناء بيئات تطوير وتجهيز وإنتاج متطابقة بمعلمات مختلفة فقط.",
    ],
    objectivesEn: [
      "Write Bicep for resources with parameters, modules, outputs, no plain secrets.",
      "Preview change with What-If before production deployment and review impact.",
      "Manage remote locked encrypted Terraform state, no shared local file.",
      "Detect configuration drift between code and reality and fix from code.",
      "Build identical dev, staging, production environments differing only by parameters.",
    ],
    explanationAr: [
      "البنية التحتية ككود (Infrastructure as Code - IaC) وصف موارد Azure في ملفات إعلانية تراجع في Git وتنشر بخط آلي، فتصبح بيئة قابلة إعادة إنشاء بعد كارثة ومراجعة تغيير قبل حدوثه. قوالب ARM JSON إعلانية أصلية، وBicep لغة أوضح تترجم لقوالب ARM بوحدات (Modules) ومعلمات وأنواع وشروط وحلقات. نقر بوابة يدوي بلا كود معرفة في رأس مهندس وبيئة لا تتكرر.",
      "نشر Bicep بمعاينة What-If يريك إنشاء وتعديل وحذف قبل تنفيذ، ووضع نشر تزايدي (Incremental) يضيف ويعدل دون حذف غائب، وكامل (Complete) يحذف ما ليس في قالب على نطاق مجموعة موارد وهو خطر يجب حصره. أكوام نشر (Deployment Stacks) تدير موارد كوحدة بحماية حذف ورفض تعديل. أسرار لا تدخل معلمات صريحة؛ مراجع خزنة مفاتيح وهوية مُدارة وملفات معلمات بيئة بلا قيم حساسة.",
      "Terraform أداة IaC متعددة سحابات بمزود AzureRM وموارد وبيانات ووحدات، وحالة (State) ملف يربط كودًا بموارد حقيقية يجب أن يكون بعيدًا في تخزين Azure مشفرًا بقفل (State Locking) وصلاحيات ضيقة ونسخ إصدارات، لأن حالة محلية متعارضة أو مسربة بأسرار كارثة. خطة Terraform (Plan) معاينة تغيير كـWhat-If، وتطبيقها (Apply) بعد مراجعة وموافقة إنتاج. اختيار Bicep لAzure فقط وبساطة أصلية، وTerraform لمنظمة متعددة سحابات وخبرة قائمة.",
      "انحراف التهيئة (Configuration Drift) اختلاف واقع عن كود بسبب تعديل يدوي طارئ أو أداة أخرى، يكشف بمعاينة دورية وسياسات Azure ومهام إصلاح، ويعالج بإعادة نشر كود أو تحديث كود ليعكس قرارًا مقصودًا موثقًا، لا بترك الاثنين كاذبين. اختبار بنية بفحص قالب وتحليل ثابت (Lint) وسياسات ونشر بيئة مؤقتة واختبار دخان ثم حذف، يجعل IaC شيفرة إنتاج بمعايير شيفرة تطبيق.",
    ],
    explanationEn: [
      "Infrastructure as Code describes Azure resources in declarative files reviewed in Git and deployed by pipeline, making an environment recreatable after disaster and changes reviewable before they happen. ARM templates are native declarative JSON; Bicep is a clearer language compiling to ARM with modules, parameters, types, conditions, loops. Manual portal clicking without code is knowledge in one engineer head and an environment that never repeats.",
      "Bicep deployment with What-If preview shows create, modify, delete before execution; incremental mode adds and modifies without deleting absent resources, complete mode deletes what is not in template at resource-group scope and is dangerous to confine. Deployment Stacks manage resources as a unit with delete protection and deny settings. Secrets never enter plain parameters; Key Vault references, managed identity, environment parameter files without sensitive values.",
      "Terraform is multi-cloud IaC with AzureRM provider, resources, data sources, modules, and state mapping code to real resources that must be remote in encrypted Azure storage with locking, narrow permissions, and versioning, because conflicting or secret-leaking local state is disaster. Terraform plan previews change like What-If; apply follows review and production approval. Choose Bicep for Azure-only native simplicity, Terraform for multi-cloud organizations with existing expertise.",
      "Configuration drift is reality differing from code from emergency manual change or another tool, detected by periodic preview, Azure Policy, and remediation, fixed by redeploying code or updating code to reflect a documented intentional decision, never leaving both lying. Infrastructure testing with template validation, lint, policies, temporary environment deployment, smoke tests, then deletion makes IaC production code with application-code standards.",
    ],
    sections: [
      {
        title: {
          ar: "Bicep وحدات ومعلمات وبيئات (Bicep Modules & Environments)",
          en: "Bicep modules, parameters, environments",
        },
        paragraphs: {
          ar: [
            "وحدة شبكة ووحدة تطبيق ووحدة بيانات بمعلمات اسم وبيئة ومنطقة وأحجام، وملف معلمات لكل بيئة يختلف حجمًا وعدد نسخ لا بنية. أسماء موارد باتفاقية ووسوم مالك وبيئة ومركز كلفة من معلمات، ومخرجات معرفات لخطوات لاحقة بلا أسرار. انشر لنطاق مجموعة موارد أو اشتراك أو مجموعة إدارة بحسب مورد، واختبر What-If في طلب سحب يعرض أثر تغيير لمراجع قبل دمج.",
          ],
          en: [
            "Network, app, and data modules with name, environment, Region, size parameters, and a parameter file per environment differing in size and replica count, not structure. Resource names by convention and owner, environment, cost-center tags from parameters, outputs of IDs for later steps without secrets. Deploy at resource-group, subscription, or management-group scope by resource, and run What-If in a pull request showing change impact to reviewers before merge.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az bicep build --file main.bicep\naz deployment group what-if -g rg-shop-prod --template-file main.bicep \\\n  --parameters @prod.parameters.json\naz deployment group create -g rg-shop-prod --template-file main.bicep \\\n  --parameters @prod.parameters.json",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: البنية التحتية ككود: Bicep وقوالب ARM وTerraform.",
            en: "A runnable, reviewable practical example for: Infrastructure as code: Bicep, ARM templates, and Terraform.",
          },
          expectedOutput: "What-If: 3 to create, 1 to modify",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "نشر إنتاج بلا What-If ومراجعة طلب سحب قفزة بلا نظر لما سيتغير.",
            en: "Production deployment without What-If and pull-request review is jumping without looking at what changes.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي أداة IaC؟ (Decision Guide)",
            en: "Decision: which IaC tool?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Bicep",
                "Azure فقط وبساطة أصلية وWhat-If ووحدات",
                "لا متعدد سحابات",
              ],
              cellsEn: [
                "Bicep",
                "Azure-only, native simplicity, What-If, modules",
                "Not multi-cloud",
              ],
            },
            {
              cellsAr: [
                "Terraform",
                "متعدد سحابات وخبرة فريق ومنظومة وحدات",
                "حالة بعيدة وقفل يجب إدارتهما",
              ],
              cellsEn: [
                "Terraform",
                "Multi-cloud, team expertise, module ecosystem",
                "Remote state and locking to manage",
              ],
            },
            {
              cellsAr: [
                "قوالب ARM JSON",
                "توافق أدوات قديمة أو توليد آلي",
                "قراءة وكتابة بشرية صعبة",
              ],
              cellsEn: [
                "ARM JSON templates",
                "Legacy tool compatibility or machine generation",
                "Hard human reading and writing",
              ],
            },
            {
              cellsAr: [
                "بوابة يدوية",
                "تجربة تعلم سريعة مؤقتة فقط",
                "لا تكرار ولا مراجعة ولا استرداد",
              ],
              cellsEn: [
                "Manual portal",
                "Quick temporary learning experiment only",
                "No repeatability, review, or recovery",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Terraform حالة وخطة وموافقة (Terraform State & Plan)",
          en: "Terraform state, plan, and approval",
        },
        paragraphs: {
          ar: [
            "حالة بعيدة في حساب تخزين مخصص مقفل شبكيًا ومشفر ومصدّر إصدارات، وقفل حالة يمنع تطبيقين متزامنين يفسدان خريطة موارد. خط نشر يشغل fmt وvalidate وplan في طلب سحب، وتطبيق إنتاج بموافقة بشرية على خطة محفوظة بعينها لا خطة جديدة وقت تطبيق. استيراد موارد قائمة لحالة (Import) تدريجيًا بوحدات، ورفض حذف موارد بيانات بحماية prevent_destroy وسياسات.",
          ],
          en: [
            "Remote state in a dedicated storage account network-locked, encrypted, versioned; state locking prevents two concurrent applies corrupting the resource map. Pipeline runs fmt, validate, plan in pull request; production apply needs human approval on the exact saved plan, not a new plan at apply time. Import existing resources into state gradually by module, and protect data resources with prevent_destroy and policies.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform fmt -check && terraform validate\nterraform plan -out=tfplan -var-file=prod.tfvars\nterraform apply tfplan",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: البنية التحتية ككود: Bicep وقوالب ARM وTerraform.",
            en: "A runnable, reviewable practical example for: Infrastructure as code: Bicep, ARM templates, and Terraform.",
          },
          expectedOutput: "Plan: 3 to add, 1 to change, 0 to destroy",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "ملف حالة Terraform قد يحمل أسرارًا؛ عامله كقاعدة بيانات حساسة لا ملف مشروع عادي.",
            en: "Terraform state may hold secrets; treat it as a sensitive database, not an ordinary project file.",
          },
        },
      },
      {
        title: {
          ar: "انحراف وسياسات واختبار بنية (Drift, Policy & Testing)",
          en: "Drift, policy, and infrastructure testing",
        },
        paragraphs: {
          ar: [
            "معاينة مجدولة أسبوعية تكشف انحرافًا وتنشئ قضية لمالك بيئة، وسياسات Azure تمنع موارد مخالفة حتى لو جاءت من كود، وفحص أمني ثابت لقوالب يكشف تخزينًا عامًا ومنافذ مفتوحة قبل نشر. بيئة مؤقتة لكل طلب سحب كبير تختبر نشرًا ودخانًا ثم تحذف تلقائيًا بكلفة محدودة. تعديل يدوي طارئ في حادث يوثق ويعاد لكود في يوم عمل تالٍ، وإلا أصبح طارئًا دائمًا مجهولًا.",
          ],
          en: [
            "Scheduled weekly preview detects drift and opens an issue for the environment owner; Azure Policy denies violating resources even from code; static security scanning of templates catches public storage and open ports before deployment. A temporary environment per large pull request tests deployment and smoke then auto-deletes at bounded cost. Emergency manual change in an incident is documented and returned to code next business day, or it becomes permanent unknown emergency.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az deployment group what-if -g rg-shop-prod --template-file main.bicep \\\n  --parameters @prod.parameters.json --no-pretty-print > drift.json\naz policy state list -g rg-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: البنية التحتية ككود: Bicep وقوالب ARM وTerraform.",
            en: "A runnable, reviewable practical example for: Infrastructure as code: Bicep, ARM templates, and Terraform.",
          },
          expectedOutput: "Drift: 0 changes expected",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "انحراف صامت يعني كودك لم يعد يصف إنتاجك، وإعادة إنشائه بعد كارثة ستفاجئك.",
            en: "Silent drift means code no longer describes production; recreating it after disaster will surprise you.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار صريحة في معلمات IaC ومستودع",
          en: "Mistake: plain secrets in IaC parameters and repository",
        },
        body: {
          ar: "تتسرب للأبد في تاريخ Git؛ مراجع خزنة وهوية ومعلمات بلا قيم حساسة.",
          en: "They leak forever in Git history; Key Vault references, identity, parameter files without sensitive values.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة Terraform محلية مشتركة بلا قفل",
          en: "Mistake: shared local Terraform state without locking",
        },
        body: {
          ar: "تطبيقان متزامنان يفسدان موارد وحالة تحمل أسرارًا؛ بعيدة مشفرة مقفلة ضيقة.",
          en: "Two concurrent applies corrupt resources and state holds secrets; remote encrypted locked narrow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل يدوي إنتاجي لا يعود لكود",
          en: "Mistake: manual production change never returning to code",
        },
        body: {
          ar: "انحراف صامت يجعل إعادة إنشاء بيئة مفاجأة؛ وثق وأعد لكود فورًا.",
          en: "Silent drift makes environment recreation a surprise; document and return to code immediately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Bicep لبيئة متجر (Bicep Store Environment)",
          en: "Exercise: Bicep store environment",
        },
        prompt: {
          ar: "وحدات شبكة وتطبيق وقاعدة بمعلمات بيئتين وWhat-If ونشر تجربة وحذفها.",
          en: "Network, app, database modules with two environment parameter sets, What-If, sandbox deploy and delete.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az bicep build --file main.bicep\naz deployment group what-if -g rg-sandbox --template-file main.bicep --parameters @dev.parameters.json\naz deployment group create -g rg-sandbox --template-file main.bicep --parameters @dev.parameters.json\naz group delete -n rg-sandbox --yes --no-wait",
          explanation: {
            ar: "بيئة قابلة إنشاء وحذف من كود مراجع.",
            en: "Environment recreatable and deletable from reviewed code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Terraform بحالة بعيدة وخطة موافقة (Terraform Remote State)",
          en: "Exercise: Terraform remote state and approved plan",
        },
        prompt: {
          ar: "هيئ حالة بعيدة مقفلة وخطة طلب سحب وتطبيق إنتاج بموافقة على خطة محفوظة وحماية حذف قاعدة.",
          en: "Configure remote locked state, pull-request plan, production apply approved on saved plan, database delete protection.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "terraform init -backend-config=prod.backend.hcl\nterraform plan -out=tfplan -var-file=prod.tfvars\n# human approves exact tfplan artifact, then:\nterraform apply tfplan",
          explanation: {
            ar: "بنية متعددة سحابات بحالة آمنة وموافقة دقيقة.",
            en: "Multi-cloud infrastructure with safe state and precise approval.",
          },
        },
      },
    ],
    takeawaysAr: [
      "IaC بيئة قابلة تكرار ومراجعة واسترداد من Git.",
      "Bicep أوضح لAzure، وTerraform لمتعدد سحابات بخبرة فريق.",
      "What-If وخطة Terraform معاينة قبل تغيير إنتاج.",
      "حالة Terraform بعيدة مشفرة مقفلة كبيانات حساسة.",
      "انحراف يدوي يعود لكود فورًا أو يكذب الكود عن إنتاج.",
    ],
    takeawaysEn: [
      "IaC makes environments repeatable, reviewable, recoverable from Git.",
      "Bicep is clearer for Azure; Terraform for multi-cloud team expertise.",
      "What-If and Terraform plan preview before production change.",
      "Terraform state is remote, encrypted, locked sensitive data.",
      "Manual drift returns to code immediately or code lies about production.",
    ],
    glossary: [
      {
        term: "بنية تحتية ككود (IaC)",
        definition: {
          ar: "بنية تحتية ككود إعلاني مراجع في Git وينشر آليًا.",
          en: "Declarative infrastructure as code reviewed in Git and deployed automatically.",
        },
      },
      {
        term: "لغة بايسب (Bicep)",
        definition: {
          ar: "لغة Azure أصلية أوضح تترجم لقوالب ARM بوحدات ومعلمات.",
          en: "Native clearer Azure language compiling to ARM with modules and parameters.",
        },
      },
      {
        term: "معاينة ماذا لو (What-If)",
        definition: {
          ar: "معاينة أثر نشر Bicep إنشاء وتعديل وحذف قبل تنفيذ.",
          en: "Preview of Bicep deployment create, modify, delete before execution.",
        },
      },
      {
        term: "حالة Terraform (State)",
        definition: {
          ar: "خريطة كود لموارد حقيقية بعيدة مشفرة مقفلة.",
          en: "Map of code to real resources, remote encrypted and locked.",
        },
      },
      {
        term: "انحراف (Drift)",
        definition: {
          ar: "اختلاف واقع موارد عن كودها بسبب تغيير خارجي.",
          en: "Resource reality differing from code due to external change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Bicep and Terraform preview before production\naz deployment group what-if -g rg-shop-prod --template-file main.bicep --parameters @prod.parameters.json\nterraform plan -var-file=prod.tfvars",
    quiz: [
      {
        questionAr:
          "منظمة Azure فقط تريد IaC أصليًا بسيطًا ومعاينة تغيير ووحدات. الاختيار؟",
        questionEn:
          "An Azure-only organization wants simple native IaC with change preview and modules. Choice?",
        optionsAr: [
          "Bicep بـWhat-If ووحدات ومعلمات بيئات",
          "نقر بوابة يدوي موثق بلقطات",
          "Terraform بلا خبرة ولا حاجة تعدد",
          "قوالب JSON يدوية طويلة",
        ],
        optionsEn: [
          "Bicep with What-If, modules, environment parameters",
          "Manual portal clicking documented by screenshots",
          "Terraform with no expertise or multi-cloud need",
          "Long hand-written JSON templates",
        ],
        answer: 0,
        explanationAr: "Bicep لغة Azure الأصلية الأوضح لبيئاتها وحدها.",
        explanationEn:
          "Bicep is the clearest native Azure language for Azure-only environments.",
      },
      {
        questionAr:
          "مهندسان طبّقا Terraform معًا ففسدت خريطة موارد وحالة على حاسوب محلي. الإصلاح؟",
        questionEn:
          "Two engineers applied Terraform together, corrupting resource map and state on a local laptop. Fix?",
        optionsAr: [
          "نسخ حالة بالبريد",
          "حالة بعيدة مشفرة بقفل وصلاحيات ضيقة وخط نشر بموافقة خطة محفوظة",
          "تطبيق أسرع من مهندس واحد",
          "حذف حالة وإعادة إنشاء كل شيء",
        ],
        optionsEn: [
          "Email state copies",
          "Remote encrypted locked state, narrow permissions, pipeline with saved-plan approval",
          "Faster apply by one engineer",
          "Delete state and recreate everything",
        ],
        answer: 1,
        explanationAr:
          "القفل يمنع تزامنًا مفسدًا والحالة البعيدة مصدر حقيقة واحد آمن.",
        explanationEn:
          "Locking prevents corrupting concurrency; remote state is one safe truth.",
      },
      {
        questionAr:
          "تعديل يدوي طارئ فتح منفذًا في إنتاج ونسيه فريق، وكود لا يصفه. الخطر والعلاج؟",
        questionEn:
          "An emergency manual change opened a production port, team forgot it, code does not describe it. Risk and cure?",
        optionsAr: [
          "لا خطر ما دام تطبيق يعمل",
          "حذف مستودع كود",
          "انحراف صامت؛ كشف بمعاينة دورية وإعادة قرار لكود أو إغلاق منفذ فورًا",
          "زيادة منافذ مفتوحة",
        ],
        optionsEn: [
          "No risk while app works",
          "Delete code repository",
          "Silent drift; detect by periodic preview and return decision to code or close port immediately",
          "Open more ports",
        ],
        answer: 2,
        explanationAr: "كود كاذب عن إنتاج يجعل استردادًا ومراجعة أمن مفاجآت.",
        explanationEn:
          "Code lying about production makes recovery and security review surprises.",
      },
      {
        questionAr:
          "سر قاعدة في ملف معلمات Bicep داخل Git اكتُشف بعد سنة. تصرف صحيح؟",
        questionEn:
          "A database secret in a Bicep parameter file in Git discovered after a year. Correct action?",
        optionsAr: [
          "حذف سطر واعتبار أمر منتهيًا",
          "تسمية ملف باسم آخر",
          "مشاركة مستودع أوسع",
          "تدوير سر فورًا وإلغاء قديم ونقله لمرجع خزنة بهوية، فحذف ملف لا يمحو تاريخًا",
        ],
        optionsEn: [
          "Delete line and consider it done",
          "Rename file",
          "Share repository wider",
          "Rotate secret immediately, revoke old, move to Key Vault reference by identity; deleting file does not erase history",
        ],
        answer: 3,
        explanationAr: "سر في Git مكشوف تاريخيًا ويجب تدويره لا إخفاؤه فقط.",
        explanationEn:
          "A secret in Git is historically exposed and must be rotated, not merely hidden.",
      },
    ],
  },
  {
    slug: "azure-devops-github-actions-cicd",
    titleAr:
      "التكامل والنشر المستمران: Azure DevOps وGitHub Actions وOIDC (CI/CD & OIDC Federation)",
    titleEn:
      "Continuous integration and delivery: Azure DevOps, GitHub Actions, and OIDC federation",
    summaryAr:
      "خطوط بناء واختبار ونشر آمنة: Azure Pipelines وGitHub Actions، واتحاد هوية OIDC بلا أسرار طويلة، وقطع أثرية (Artifacts) وبيئات وموافقات، ونشر كناري وأزرق أخضر وفتحات وتراجع تلقائي وأعلام ميزات (Feature Flags) وفحص أمن سلسلة إمداد.",
    summaryEn:
      "Safe build, test, and deployment pipelines: Azure Pipelines and GitHub Actions, OIDC identity federation without long-lived secrets, artifacts, environments and approvals, canary and blue-green deployment, automatic rollback, feature flags, and supply-chain security scanning.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines",
    prerequisitesAr: [
      "إكمال وحدة التخزين والشبكات والبيانات وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the storage, networking, and data unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "بناء خط CI باختبارات وفحص أمن وقطع أثرية موقعة قابلة تتبع.",
      "اتحاد OIDC من GitHub أو Azure DevOps لAzure بلا سر طويل العمر.",
      "نشر لبيئات بموافقات وفتحات وكناري وتراجع تلقائي عند تدهور.",
      "فصل نشر شيفرة عن إطلاق ميزة بأعلام ميزات (Feature Flags).",
      "حماية سلسلة إمداد بتبعيات مقفلة وفحص ثغرات وتوقيع صور.",
    ],
    objectivesEn: [
      "Build a CI pipeline with tests, security scanning, signed traceable artifacts.",
      "Federate OIDC from GitHub or Azure DevOps to Azure with no long-lived secret.",
      "Deploy to environments with approvals, slots, canary, automatic rollback on degradation.",
      "Separate code deployment from feature release with feature flags.",
      "Protect supply chain with locked dependencies, vulnerability scanning, image signing.",
    ],
    explanationAr: [
      "تكامل مستمر (Continuous Integration - CI) بناء واختبار كل تغيير عند دمجه: تجميع واختبارات وحدة وتكامل وفحص شيفرة وتبعيات وصور، وقطعة أثرية (Artifact) واحدة بإصدار وبصمة تنتقل بين بيئات دون إعادة بناء. نشر مستمر (Continuous Delivery/Deployment) إيصال قطعة مختبرة لبيئات بموافقات وفحوص صحة، وتسليم مستمر بموافقة بشرية قبل إنتاج ونشر مستمر تلقائي كامل لفريق ناضج بمراقبة وتراجع سريع.",
      "اتحاد هوية عبء عمل (Workload Identity Federation) عبر OIDC يثق Azure بهوية خط نشر GitHub Actions أو Azure DevOps بشروط مستودع وفرع وبيئة، فيحصل خط على رمز قصير العمر بصلاحية RBAC ضيقة دون سر خدمة طويل مخزن في إعدادات خط يتسرب. كيان خدمة بسر قديم يجب تدويره وحذفه بعد اتحاد. صلاحية خط نشر على مجموعة موارد تطبيق فقط، لا مالك اشتراك، وبيئة إنتاج بموافقة ومراجعين مطلوبين.",
      "استراتيجيات إطلاق تقلل انفجار عطل: فتحة تجهيز وتبديل، وأزرق أخضر (Blue-Green) بيئتان كاملتان وتحويل حركة، وكناري (Canary) نسبة صغيرة مستخدمين أولًا بمراقبة أخطاء وزمن ومقارنة إصدارين، وتراجع تلقائي عند تجاوز عتبة. أعلام ميزات (Feature Flags) تفصل نشر شيفرة عن إطلاق ميزة لمستخدمين، فتطفأ ميزة مكسورة بلا نشر عكسي. قاعدة بيانات بترحيلات متوافقة خلفيًا حتى يعمل إصداران أثناء انتقال وتراجع.",
      "أمن سلسلة إمداد (Supply Chain Security) يثق بقطعة من شيفرة لتشغيل: تبعيات مقفلة بإصدارات وبصمات وفحص ثغرات وتراخيص، وبناء معزول بلا أسرار إنتاج، وتوقيع صورة وقطعة (Signing) وتحقق قبول قبل نشر، وقائمة مكونات برمجية (SBOM) تعرف ما داخل إصدار عند ثغرة جديدة. خط نشر مخترق بصلاحية واسعة ينشر بابًا خلفيًا لكل بيئة، فحمايته كحماية إنتاج نفسه.",
    ],
    explanationEn: [
      "Continuous Integration builds and tests every change on merge: compile, unit and integration tests, code, dependency, and image scanning, and one artifact with version and digest promoted between environments without rebuild. Continuous Delivery or Deployment moves a tested artifact to environments with approvals and health checks; delivery keeps human approval before production, deployment is fully automatic for a mature team with monitoring and fast rollback.",
      "Workload Identity Federation via OIDC lets Azure trust a GitHub Actions or Azure DevOps pipeline identity conditioned on repository, branch, and environment, obtaining a short-lived token with narrow RBAC and no long-lived service secret stored in pipeline settings to leak. Old service-principal secrets must rotate and delete after federation. Pipeline permission only on the app resource group, not subscription Owner, and production environment with required reviewers and approval.",
      "Release strategies shrink failure blast: staging slot and swap, blue-green two full environments with traffic shift, canary a small user percentage first watching errors and latency comparing versions, automatic rollback past thresholds. Feature flags separate code deployment from feature release to users, switching off a broken feature without reverse deployment. Database migrations stay backward compatible so two versions run during transition and rollback.",
      "Supply-chain security trusts an artifact from code to runtime: locked dependencies with versions and digests, vulnerability and license scanning, isolated build without production secrets, image and artifact signing with admission verification before deployment, and an SBOM knowing what is inside a release when a new vulnerability appears. A compromised pipeline with broad permission deploys a backdoor to every environment, so protecting it equals protecting production itself.",
    ],
    sections: [
      {
        title: {
          ar: "خط CI قطعة واحدة لكل بيئات (One Artifact Pipeline)",
          en: "One artifact for all environments",
        },
        paragraphs: {
          ar: [
            "يبني خط مرة واحدة وينتج صورة أو حزمة بإصدار وبصمة وتقرير اختبار وفحص، ثم يرقّي القطعة نفسها لتطوير وتجهيز وإنتاج بمعلمات بيئة فقط. إعادة بناء لكل بيئة تختبر شيئًا وتنشر آخر بتبعيات تغيرت. ذاكرة تخزين مؤقت تبعيات تسرع بناء بلا إخفاء فشل، واختبارات متوازية وتقسيم ذكي يبقي خطًا تحت عشر دقائق حتى لا يتجاوزه مطورون. خط بطيء مهمل أخطر من خط صارم سريع.",
          ],
          en: [
            "A pipeline builds once producing an image or package with version, digest, test and scan reports, then promotes the same artifact to development, staging, production with only environment parameters differing. Rebuilding per environment tests one thing and deploys another with changed dependencies. Dependency caching speeds builds without hiding failure; parallel tests and smart splitting keep pipelines under ten minutes so developers do not bypass them. A slow ignored pipeline is more dangerous than a strict fast one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# GitHub Actions: build once, push signed image to ACR\n# - uses: azure/login@v2 with OIDC (no client secret)\n# - docker build -t acrshopprod.azurecr.io/shop-api:${{ github.sha }} .\n# - scan image, sign digest, upload SBOM and test reports as artifacts\naz acr repository show-tags -n acrshopprod --repository shop-api --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: التكامل والنشر المستمران: Azure DevOps وGitHub Actions وOIDC.",
            en: "A runnable, reviewable practical example for: Continuous integration and delivery: Azure DevOps, GitHub Actions, and OIDC federation.",
          },
          expectedOutput: "shop-api:$GIT_SHA  pushed",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "قطعة أثرية بلا بصمة وتقرير اختبار وفحص لا تعرف ماذا نشرت ولا لماذا وثقت به.",
            en: "An artifact without digest, test report, and scan leaves you knowing neither what deployed nor why you trusted it.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي إطلاق آمن؟ (Decision Guide)",
            en: "Decision: which safe release?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "فتحة تجهيز وتبديل",
                "ويب App Service بتراجع فوري بسيط",
                "بيئة واحدة وتبديل كامل دفعة",
              ],
              cellsEn: [
                "Staging slot and swap",
                "App Service web with simple instant rollback",
                "One environment, full swap at once",
              ],
            },
            {
              cellsAr: [
                "كناري تدريجي",
                "مستخدمون كثيرون وخطر إصدار يحتاج قياسًا حيًا",
                "مراقبة مقارنة وتراجع تلقائي لازم",
              ],
              cellsEn: [
                "Gradual canary",
                "Many users, release risk needing live measurement",
                "Comparative monitoring and auto-rollback required",
              ],
            },
            {
              cellsAr: [
                "أزرق أخضر",
                "بيئتان كاملتان وتحويل حركة وتراجع بيئة",
                "كلفة بيئة مزدوجة وبيانات متزامنة",
              ],
              cellsEn: [
                "Blue-green",
                "Two full environments, traffic shift, environment rollback",
                "Double environment cost and data sync",
              ],
            },
            {
              cellsAr: [
                "علم ميزة",
                "فصل نشر شيفرة عن إطلاق ميزة وإطفاء فوري",
                "أعلام قديمة يجب تنظيفها",
              ],
              cellsEn: [
                "Feature flag",
                "Separate code deploy from feature release, instant off",
                "Old flags must be cleaned up",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "OIDC وبيئات وموافقات (OIDC, Environments & Approvals)",
          en: "OIDC, environments, and approvals",
        },
        paragraphs: {
          ar: [
            "اعتماد اتحادي (Federated Credential) على هوية مُدارة أو تسجيل تطبيق بشروط مستودع وبيئة إنتاج وفرع رئيسي، وصلاحية مساهم على مجموعة موارد تطبيق ومساهم بيانات سجل صور فقط. بيئة GitHub أو Azure DevOps إنتاجية بمراجعين مطلوبين ومهلة وسر بيئة منفصل، وفرع محمي بمراجعة وفحوص ناجحة قبل دمج. سر خط قديم بعد اتحاد يُحذف ويُدور، وإلا بقي باب خلفي بلا مراقبة.",
          ],
          en: [
            "A federated credential on a managed identity or app registration conditioned on repository, production environment, and main branch, with Contributor only on the app resource group and image-registry data roles. A GitHub or Azure DevOps production environment with required reviewers, wait timer, separate environment secrets, and a protected branch with review and passing checks before merge. An old pipeline secret after federation is deleted and rotated, or it remains an unmonitored back door.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az identity federated-credential create -g rg-shop-prod \\\n  --identity-name id-github-shop -n github-prod \\\n  --issuer https://token.actions.githubusercontent.com \\\n  --subject repo:org/shop:environment:production \\\n  --audiences api://AzureADTokenExchange",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: التكامل والنشر المستمران: Azure DevOps وGitHub Actions وOIDC.",
            en: "A runnable, reviewable practical example for: Continuous integration and delivery: Azure DevOps, GitHub Actions, and OIDC federation.",
          },
          expectedOutput: "github-prod  created",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "سر خدمة طويل في إعدادات خط نشر تسريب واحد يفتح إنتاجًا حتى اكتشافه.",
            en: "A long-lived service secret in pipeline settings is one leak opening production until discovered.",
          },
        },
      },
      {
        title: {
          ar: "كناري وتراجع وأعلام ميزات (Canary, Rollback & Flags)",
          en: "Canary, rollback, and feature flags",
        },
        paragraphs: {
          ar: [
            "إطلاق كناري بنسبة 5 بالمئة حركة حقيقية ومراقبة معدل خطأ وزمن ومقاييس عمل مقارنة بضابط، وتوسيع تدريجي أو تراجع تلقائي عند تدهور إحصائي لا انطباع. علم ميزة لمستخدمين داخليين ثم نسبة ثم كل، وإطفاء فوري عند عطل دون نشر. ترحيل قاعدة بمراحل توسع ثم ترحيل ثم تقليص (Expand-Migrate-Contract) حتى يعمل قديم وجديد معًا. تمرين تراجع دوري يثبت أن زر عودة يعمل قبل حادث حقيقي.",
          ],
          en: [
            "Canary release at 5 percent real traffic watching error rate, latency, and business metrics against control, gradually expanding or automatically rolling back on statistical degradation, not impression. A feature flag for internal users, then percentage, then all, switched off instantly on failure without deployment. Database migration in expand, migrate, contract phases so old and new run together. Periodic rollback drills prove the return button works before a real incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az containerapp ingress traffic set -g rg-shop-prod -n shop-api \\\n  --revision-weight shop-api--v142=95 shop-api--v143=5\naz monitor metrics list --resource $APP_ID --metric Requests --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: التكامل والنشر المستمران: Azure DevOps وGitHub Actions وOIDC.",
            en: "A runnable, reviewable practical example for: Continuous integration and delivery: Azure DevOps, GitHub Actions, and OIDC federation.",
          },
          expectedOutput: "canary 5%  error-rate nominal",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "إطلاق لكل مستخدمين دفعة واحدة اختبار إنتاج بلا مجموعة ضابطة ولا تراجع محسوب.",
            en: "Releasing to all users at once is production testing with no control group and no calculated rollback.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر خدمة طويل في خط نشر",
          en: "Mistake: long-lived service secret in pipeline",
        },
        body: {
          ar: "يتسرب من إعدادات أو سجل ويفتح إنتاجًا؛ اتحاد OIDC برمز قصير وصلاحية ضيقة.",
          en: "It leaks from settings or logs and opens production; OIDC federation with short token and narrow permission.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة بناء قطعة لكل بيئة",
          en: "Mistake: rebuilding artifact for each environment",
        },
        body: {
          ar: "تختبر شيئًا وتنشر آخر بتبعيات مختلفة؛ قطعة واحدة ببصمة ترقى بين بيئات.",
          en: "You test one thing and deploy another with different dependencies; one digest artifact promotes across environments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق كامل بلا كناري أو تراجع مختبر",
          en: "Mistake: full release without canary or tested rollback",
        },
        body: {
          ar: "عطل يصل كل مستخدم وعودة مرتجلة؛ كناري ومراقبة وتراجع تلقائي وتمارين.",
          en: "Failure reaches every user with improvised return; canary, monitoring, auto-rollback, drills.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط GitHub Actions بـOIDC (GitHub Actions OIDC Pipeline)",
          en: "Exercise: GitHub Actions OIDC pipeline",
        },
        prompt: {
          ar: "بناء واختبار وفحص صورة ودفع ACR ونشر تجهيز وموافقة إنتاج بلا سر طويل، بصلاحية ضيقة.",
          en: "Build, test, scan image, push ACR, deploy staging, approve production with no long secret and narrow permission.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nPR: build + unit/integration tests + dependency/image scan\nMain: build once by git SHA, sign digest, push ACR via OIDC\nStaging: deploy same digest, smoke tests\nProduction environment: required reviewers, canary 5% -> 100% or auto-rollback\nEOF",
          explanation: {
            ar: "خط نشر آمن بقطعة واحدة وهوية قصيرة وموافقة إنتاج.",
            en: "Safe pipeline with one artifact, short identity, production approval.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إطلاق كناري وتراجع تلقائي (Canary & Auto-Rollback)",
          en: "Exercise: canary release and automatic rollback",
        },
        prompt: {
          ar: "إصدار جديد بنسبة حركة ومراقبة أخطاء وزمن وعتبة تراجع وعلم ميزة وإطفاء فوري عند عطل.",
          en: "New release by traffic percentage, error and latency monitoring, rollback threshold, feature flag, instant off on failure.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az containerapp ingress traffic set -g rg-shop-prod -n shop-api \\\n  --revision-weight shop-api--v142=90 shop-api--v143=10\n# watch error rate/latency 15m vs control; auto-rollback if errors +2%\n# feature flag off instantly if business metric degrades",
          explanation: {
            ar: "إطلاق مقاس بمجموعة ضابطة وعودة محسوبة.",
            en: "Measured release with control group and calculated return.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CI يبني ويختبر مرة، وقطعة واحدة ببصمة ترقى بين بيئات.",
      "OIDC اتحاد هوية برمز قصير يلغي سر خط طويلًا.",
      "كناري وأزرق أخضر وفتحات تقلل انفجار عطل إصدار.",
      "أعلام ميزات تفصل نشر شيفرة عن إطلاق ميزة.",
      "سلسلة إمداد مفحوصة موقعة بـSBOM تحمي خطًا وإنتاجًا.",
    ],
    takeawaysEn: [
      "CI builds and tests once; one digest artifact promotes across environments.",
      "OIDC federation with short token removes long pipeline secrets.",
      "Canary, blue-green, and slots shrink release failure blast.",
      "Feature flags separate code deployment from feature release.",
      "Scanned signed supply chain with SBOM protects pipeline and production.",
    ],
    glossary: [
      {
        term: "تكامل ونشر مستمران (CI/CD)",
        definition: {
          ar: "تكامل ونشر مستمران ببناء واختبار ونشر آلي مراقب.",
          en: "Continuous integration and delivery with automated monitored build, test, deployment.",
        },
      },
      {
        term: "اتحاد هوية OIDC (OIDC Federation)",
        definition: {
          ar: "ثقة هوية خط نشر برمز قصير بشروط مستودع وبيئة بلا سر طويل.",
          en: "Pipeline identity trust with short token conditioned on repo and environment, no long secret.",
        },
      },
      {
        term: "كناري (Canary)",
        definition: {
          ar: "إطلاق إصدار لنسبة صغيرة ومراقبة قبل تعميم أو تراجع.",
          en: "Releasing to a small percentage and monitoring before full rollout or rollback.",
        },
      },
      {
        term: "علم ميزة (Feature Flag)",
        definition: {
          ar: "مفتاح تشغيل ميزة لمستخدمين بلا نشر شيفرة جديد.",
          en: "Switch enabling a feature for users without new code deployment.",
        },
      },
      {
        term: "قائمة مكونات برمجية (SBOM)",
        definition: {
          ar: "قائمة مكونات برمجية داخل قطعة أثرية وإصداراتها.",
          en: "Software bill of materials inside an artifact and its versions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Pipeline identity without long-lived secrets\naz identity federated-credential list -g rg-shop-prod --identity-name id-github-shop --output table\naz acr repository show-tags -n acrshopprod --repository shop-api --output table",
    quiz: [
      {
        questionAr:
          "خط GitHub Actions يحتاج نشر Azure بلا سر خدمة طويل يتسرب. الآلية الصحيحة؟",
        questionEn:
          "GitHub Actions pipeline must deploy to Azure with no long-lived service secret to leak. Correct mechanism?",
        optionsAr: [
          "سر مالك اشتراك في إعدادات خط",
          "اتحاد OIDC باعتماد اتحادي مشروط بمستودع وبيئة وصلاحية RBAC ضيقة",
          "كلمة مرور مسؤول في مستودع",
          "مفتاح تخزين عام",
        ],
        optionsEn: [
          "Subscription Owner secret in pipeline settings",
          "OIDC federation with credential conditioned on repository and environment and narrow RBAC",
          "Admin password in repository",
          "Public storage key",
        ],
        answer: 1,
        explanationAr: "OIDC يعطي رمزًا قصيرًا مشروطًا بلا سر مخزن طويل.",
        explanationEn:
          "OIDC gives a short conditioned token with no stored long secret.",
      },
      {
        questionAr:
          "إصدار جديد خطر لمستخدمين كثيرين وتريد قياس أخطاء حقيقي قبل تعميم. إطلاق؟",
        questionEn:
          "A risky new release for many users needs real error measurement before full rollout. Release?",
        optionsAr: [
          "نشر كامل فجر جمعة",
          "حذف مراقبة لتقليل ضجيج",
          "إطلاق بلا تراجع",
          "كناري بنسبة صغيرة ومراقبة مقارنة وتراجع تلقائي عند تدهور",
        ],
        optionsEn: [
          "Full deploy Friday dawn",
          "Remove monitoring to reduce noise",
          "Release with no rollback",
          "Canary at small percentage with comparative monitoring and automatic rollback on degradation",
        ],
        answer: 3,
        explanationAr: "الكناري يحد انفجار عطل ويقيس أثرًا حيًا بمجموعة ضابطة.",
        explanationEn:
          "Canary bounds failure blast and measures live impact against control.",
      },
      {
        questionAr:
          "ميزة منشورة بشيفرة لكن يجب إطفاؤها فورًا عند عطل دون نشر عكسي. أداة؟",
        questionEn:
          "A feature deployed in code must switch off instantly on failure without reverse deployment. Tool?",
        optionsAr: [
          "علم ميزة (Feature Flag) بإطفاء فوري ونسبة إطلاق تدريجية",
          "حذف قاعدة بيانات",
          "تبديل فتحة كامل",
          "شهادة TLS جديدة",
        ],
        optionsEn: [
          "Feature flag with instant off and gradual rollout percentage",
          "Delete database",
          "Full slot swap",
          "New TLS certificate",
        ],
        answer: 0,
        explanationAr: "العلم يفصل إطلاق ميزة عن نشر شيفرتها.",
        explanationEn: "A flag separates feature release from code deployment.",
      },
      {
        questionAr:
          "قطعة اختُبرت في تجهيز ثم أعيد بناؤها لإنتاج بتبعيات أحدث فانكسرت. الدرس؟",
        questionEn:
          "An artifact tested in staging was rebuilt for production with newer dependencies and broke. Lesson?",
        optionsAr: [
          "بناء أسرع لكل بيئة",
          "حذف اختبارات تجهيز",
          "قطعة واحدة ببصمة تبنى مرة وترقى بين بيئات بمعلمات فقط",
          "وسم latest دائمًا",
        ],
        optionsEn: [
          "Faster build per environment",
          "Remove staging tests",
          "One digest artifact built once and promoted across environments with parameters only",
          "Always latest tag",
        ],
        answer: 2,
        explanationAr: "إعادة بناء تنشر شيئًا لم يُختبر بعينه.",
        explanationEn: "Rebuilding deploys something not tested as itself.",
      },
    ],
  },
];
