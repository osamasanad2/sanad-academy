import type { CourseLesson } from "@/data/course-types";

export const googleCloudUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "gke-kubernetes-basics",
    titleAr:
      "GKE وKubernetes: عنقود وحاويات (Pods) ونشر (Deployment) وخدمة وتوسع بلا إدارة عقد",
    titleEn:
      "GKE and Kubernetes: cluster, pods, deployment, service, and scaling without node management",
    summaryAr:
      "تنشر تطبيق متجر سند على GKE Autopilot: عنقود ونشر حاويات وخدمة وفحوص صحة وتوسع أفقي ومساحات أسماء وحدود موارد، وتفهم متى Kubernetes يستحق تعقيده مقابل Cloud Run.",
    summaryEn:
      "You deploy the Sanad Store app on GKE Autopilot: cluster, container deployment, service, health probes, horizontal scaling, namespaces, and resource limits, understanding when Kubernetes earns its complexity versus Cloud Run.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/kubernetes-engine/docs",
    prerequisitesAr: [
      "الدرس السابق: نشر أول تطبيق (First Deploy): Cloud Run وحاويات ومراجعات (Revisions) وحركة مرور آمنة.",
      "Cloud Run وحاويات وVPC وIAM.",
    ],
    prerequisitesEn: [
      "Previous lesson: First deployment: Cloud Run, containers, revisions, and safe traffic.",
      "Cloud Run, containers, VPC, IAM.",
    ],
    objectivesAr: [
      "شرح Pod وDeployment وService وNamespace.",
      "إنشاء عنقود GKE Autopilot ونشر تطبيق.",
      "فحوص جاهزية وحيوية وحدود موارد.",
      "توسع أفقي تلقائي بحسب حمل.",
      "اختيار GKE أو Cloud Run بمعايير تشغيل.",
    ],
    objectivesEn: [
      "Explain Pod, Deployment, Service, Namespace.",
      "Create a GKE Autopilot cluster and deploy an app.",
      "Readiness and liveness probes and resource limits.",
      "Horizontal autoscaling by load.",
      "Choose GKE or Cloud Run by operations criteria.",
    ],
    explanationAr: [
      "Kubernetes منسق حاويات: Pod أصغر وحدة تشغيل بحاوية أو أكثر، Deployment يحافظ عدد نسخ مرغوب ويستبدل فاشلًا ويحدث تدريجيًا، Service عنوان ثابت يوازن لنسخ متغيرة، Namespace عزل منطقي لفرق وبيئات داخل عنقود.",
      "GKE Autopilot يدير عقدًا وأمنها وتوسعها، فتدفع موارد Pod وتكتب عبء عمل لا بنية عقد. Standard يعطي سيطرة عقد بتشغيل أكثر. فريق صغير يبدأ Autopilot غالبًا إن احتاج Kubernetes أصلًا.",
      "فحص جاهزية (Readiness) يمنع حركة لنسخة غير جاهزة، وحيوية (Liveness) يعيد تشغيل معلقة. حدود موارد (Requests/Limits) تمنع حاوية جائعة تخنق جيرانها وتمكن جدولة وتوسعًا صادقين.",
      "Kubernetes يستحق تعقيده عند خدمات كثيرة مترابطة وتحكم شبكي وتشغيلي دقيق وقابلية نقل. تطبيق ويب واحد قياسي Cloud Run أبسط وأرخص تشغيلًا؛ لا تشترِ عنقودًا لسمعة.",
    ],
    explanationEn: [
      "Kubernetes orchestrates containers: a Pod is the smallest run unit with one or more containers; a Deployment maintains desired replicas, replaces failures, updates gradually; a Service is a stable address balancing to changing replicas; a Namespace logically isolates teams and environments in a cluster.",
      "GKE Autopilot manages nodes, their security and scaling; you pay Pod resources and write workloads, not node infrastructure. Standard gives node control with more operations. A small team starts Autopilot usually—if it needs Kubernetes at all.",
      "Readiness probes keep traffic from unready replicas; liveness restarts hung ones. Resource requests/limits stop a hungry container choking neighbors and enable honest scheduling and scaling.",
      "Kubernetes earns complexity with many interrelated services, fine network/operations control, portability. One standard web app is simpler and cheaper on Cloud Run; don't buy a cluster for reputation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نشر نسختين وخدمة",
          en: "Start here: an easy example first—deploy two replicas and a service",
        },
        paragraphs: {
          ar: [
            "نشر تطبيق متجر بنسختين وخدمة موازنة على Autopilot. نسخة تسقط وأخرى تخدم.",
            "احذف Pod ولاحظ Deployment يعيد إنشاءه للحفاظ على العدد المرغوب.",
          ],
          en: [
            "Deploy the store app with two replicas and a balancing service on Autopilot. One replica falls, another serves.",
            "Delete a Pod and watch Deployment recreate it maintaining desired count.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud container clusters create-auto sanad-gke --region=europe-west1\ngcloud container clusters get-credentials sanad-gke --region=europe-west1\nkubectl create deployment sanad-web --image=nginx --replicas=2\nkubectl expose deployment sanad-web --type=LoadBalancer --port=80\nkubectl get pods,service",
          explanation: {
            ar: "(1) عنقود Autopilot إقليمي بلا إدارة عقد. (2) بيانات اعتماد kubectl للعنقود. (3) نشر نسختين من صورة. (4) خدمة موازنة حمل عامة بمنفذ 80. (5) تحقق نسخ وخدمة وعنوان خارجي.",
            en: "(1) Regional Autopilot cluster, no node management. (2) kubectl credentials for cluster. (3) Deploy two replicas from image. (4) Public load-balancer service port 80. (5) Verify replicas, service, external address.",
          },
          expectedOutput: "2 pods Running; service external IP assigned",
        },
        table: {
          title: {
            ar: "قرار: GKE أم Cloud Run؟",
            en: "Decision: GKE or Cloud Run?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تطبيق ويب واحد قياسي", "Cloud Run", "أبسط وخمول صفر"],
              cellsEn: [
                "One standard web app",
                "Cloud Run",
                "Simplest, zero idle",
              ],
            },
            {
              cellsAr: [
                "خدمات كثيرة مترابطة وتحكم دقيق",
                "GKE Autopilot",
                "منسق كامل بلا عقد تديرها",
              ],
              cellsEn: [
                "Many interrelated services, fine control",
                "GKE Autopilot",
                "Full orchestrator, no node management",
              ],
            },
            {
              cellsAr: [
                "عبء دائم ضخم بسيطرة عقد",
                "GKE Standard بحساب",
                "سيطرة بتشغيل أكثر",
              ],
              cellsEn: [
                "Huge steady workload, node control",
                "GKE Standard by calculation",
                "Control with more operations",
              ],
            },
            {
              cellsAr: [
                "قابلية نقل متعدد سحابات",
                "Kubernetes",
                "بيانات معلنة محمولة نسبيًا",
              ],
              cellsEn: [
                "Multi-cloud portability",
                "Kubernetes",
                "Relatively portable declared manifests",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بيان نشر بفحوص وحدود",
          en: "Deployment manifest with probes and limits",
        },
        paragraphs: {
          ar: [
            "YAML معلن بمراجعة Git: نسخ وموارد وفحص جاهزية وحساب خدمة. بيان قابل تكرار خير أوامر يدوية منسية.",
            "طلب موارد صادق بقياس حمل؛ مبالغة تهدر وقلة تخنق وتقتل OOM.",
          ],
          en: [
            "Declared YAML reviewed in Git: replicas, resources, readiness probe, service account. Repeatable manifest beats forgotten manual commands.",
            "Honest resource requests from load measurement; excess wastes, too little chokes and OOM-kills.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: apps/v1\nkind: Deployment\nmetadata: {name: sanad-web, namespace: production}\nspec:\n  replicas: 3\n  selector: {matchLabels: {app: sanad-web}}\n  template:\n    metadata: {labels: {app: sanad-web}}\n    spec:\n      serviceAccountName: sanad-store-app\n      containers:\n      - name: web\n        image: REGION-docker.pkg.dev/PROJECT/sanad/web:v2\n        resources: {requests: {cpu: 250m, memory: 256Mi}, limits: {memory: 512Mi}}\n        readinessProbe: {httpGet: {path: /healthz, port: 8080}, initialDelaySeconds: 5}",
          explanation: {
            ar: "(1-3) نشر بمساحة إنتاج. (5) ثلاث نسخ مرغوبة. (10) حساب خدمة تطبيق ضيق. (12-14) صورة بإصدار وموارد طلب وحد وفحص جاهزية صحة قبل حركة.",
            en: "(1-3) Deployment in production namespace. (5) Three desired replicas. (10) Narrow app service account. (12-14) Versioned image, resource requests/limits, readiness health probe before traffic.",
          },
          expectedOutput: "deployment sanad-web: 3/3 ready",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: Kubernetes تعقيد يشترى بحاجة",
            en: "Warning: Kubernetes complexity is bought with need",
          },
          body: {
            ar: "عنقود لتطبيق واحد بسيط كلفة تعلم وتشغيل وأمن بلا عائد؛ Cloud Run أولًا وGKE عند خدمات وتحكم يبرران.",
            en: "A cluster for one simple app is learning, operations, security cost without return; Cloud Run first, GKE when services and control justify.",
          },
        },
      },
      {
        title: {
          ar: "توسع أفقي ومساحات عزل",
          en: "Horizontal scaling and namespace isolation",
        },
        paragraphs: {
          ar: [
            "موسّع أفقي يضيف نسخًا بحسب معالج أو طلبات بحد أدنى وأقصى يحمي كلفة. مساحات إنتاج واختبار بحدود موارد وصلاحيات منفصلة.",
            "توسع بلا فحص جاهزية يضيف نسخًا غير جاهزة لحركة؛ فحص أولًا.",
          ],
          en: [
            "Horizontal autoscaler adds replicas by CPU or requests with min/max protecting cost. Production and test namespaces with separate resource quotas and permissions.",
            "Scaling without readiness adds unready replicas to traffic; probes first.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl autoscale deployment sanad-web --cpu-percent=70 --min=3 --max=10\nkubectl get hpa sanad-web\nkubectl create namespace staging",
          explanation: {
            ar: "(1) توسع عند معالج 70% بين ثلاث وعشر نسخ. (2) حالة موسّع ونسخ حالية. (3) مساحة اختبار معزولة منطقيًا عن إنتاج بصلاحيات وحدود لاحقة.",
            en: "(1) Scale at 70% CPU between three and ten replicas. (2) Autoscaler state and current replicas. (3) Staging namespace logically isolated from production with later permissions and quotas.",
          },
          expectedOutput: "hpa sanad-web: min 3 max 10, current 3",
        },
      },
      {
        title: {
          ar: "عنقود مدارة العقد ونشر يشفى ويتوسع",
          en: "Managed-node cluster and deployment that heals and scales",
        },
        paragraphs: {
          ar: [
            "GKE Kubernetes مدارة بعنقود عقد وحاويات Pods ونشر Deployment يحافظ عدد نسخ وخدمة Service توزع طلبات. في الكود نشر تطبيق وتعريضه وفحص نسخ؛ سقوط Pod يعيد نشر إنشاءه، وتحديث صورة تدريجي بلا توقف كامل. ووضع Autopilot يدير عقدًا وموارد فيقل تشغيل، وقياسي تحكم أوسع بكلفة إدارة. Kubernetes قوة تنسيق بتعقيد يبرره حجم وخدمات كثيرة.",
            "وحدود موارد وفحوص صحة وتوسع أفقي بمقاييس، وأسرار وإعدادات منفصلة عن صورة، ومساحات أسماء بيئات وصلاحيات. وسجلات ومقاييس عنقود ونسخ إعدادات ككود. ولا تنشر قاعدة حالة معقدة في عنقود بلا خبرة تخزين ونسخ؛ خدمة مدارة خارجية أسلم غالبًا. GKE خيار منصة فرق كثيرة، وCloud Run أبسط لخدمة أو قليل.",
          ],
          en: [
            "GKE is managed Kubernetes with a node cluster, Pods containers, a Deployment maintaining replica count, and a Service distributing requests. In the code, deploying an app, exposing it, and checking replicas; a Pod fall is recreated by the deployment, and image update is gradual without full downtime. Autopilot mode manages nodes and resources reducing operations, and Standard is broader control at management cost. Kubernetes is orchestration power with complexity justified by scale and many services.",
            "Resource limits, health probes, horizontal scaling by metrics, secrets and configuration separate from image, and namespaces for environments and permissions. Cluster logs and metrics and configuration as code. Do not deploy a complex stateful database in a cluster without storage and backup expertise; an external managed service is usually safer. GKE is a many-team platform choice, and Cloud Run is simpler for one or few services.",
          ],
        },
        code: {
          language: "bash",
          snippet: "kubectl create deployment store --image=registry.example.com/store:1.4.2 --replicas=3\nkubectl expose deployment store --port=80 --target-port=8000 --type=LoadBalancer\nkubectl get pods\n# store-xxxx  1/1  Running\nkubectl rollout status deployment/store\n# deployment \"store\" successfully rolled out",
          explanation: {
            ar: "نشر ثلاث نسخ وتعريض خدمة وفحص Pods وحالة تدحرج يثبت تنسيقًا يشفي ويحدث تدريجيًا.",
            en: "Deploying three replicas, exposing a service, and checking Pods and rollout status proves orchestration that heals and updates gradually.",
          },
          expectedOutput: "deployment \"store\" successfully rolled out",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا فحص جاهزية",
          en: "Mistake: no readiness probe",
        },
        body: {
          ar: "حركة لنسخ غير جاهزة وأخطاء نشر؛ فحص صحة قبل حركة دائمًا.",
          en: "Traffic to unready replicas and deploy errors; health probe before traffic always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا حدود موارد",
          en: "Mistake: no resource limits",
        },
        body: {
          ar: "حاوية جائعة تخنق جيرانًا وجدولة كاذبة؛ طلب وحد بقياس حمل.",
          en: "Hungry container chokes neighbors, false scheduling; measured requests and limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنقود تعلم منسي يعمل",
          en: "Mistake: forgotten learning cluster running",
        },
        body: {
          ar: "كلفة نسخ وموازنة صامتة؛ حذف عنقود تجربة مؤكد وميزانية تنبيه.",
          en: "Silent replica and balancer cost; confirmed trial cluster deletion and budget alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نشر وتوسع وحذف",
          en: "Exercise: deploy, scale, delete",
        },
        prompt: {
          ar: "أنشئ Autopilot وانشر نسختين وخدمة وموسّعًا، احذف Pod ولاحظ استبدالًا، ثم احذف عنقود تعلم.",
          en: "Create Autopilot, deploy two replicas, service, autoscaler; delete a Pod watching replacement; delete learning cluster.",
        },
        requirements: {
          ar: ["فحص جاهزية وحدود موارد.", "حذف عنقود مؤكد."],
          en: [
            "Readiness probe and resource limits.",
            "Confirmed cluster deletion.",
          ],
        },
        hint: {
          ar: "بيان YAML محفوظ بـGit لا أوامر فقط.",
          en: "YAML manifest saved in Git, not commands only.",
        },
        solution: {
          language: "bash",
          code: "kubectl get pods -w\n# delete one pod in another terminal; watch replacement\nkubectl delete pod POD_NAME",
          explanation: {
            ar: "استبدال آلي يحافظ عددًا مرغوبًا قلب Kubernetes.",
            en: "Automatic replacement maintaining desired count is Kubernetes' heart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار منصة",
          en: "Exercise: platform decision",
        },
        prompt: {
          ar: "وثق اختيار Cloud Run أو GKE لثلاثة سيناريوهات بتشغيل وكلفة وتحكم وقابلية نقل.",
          en: "Document Cloud Run versus GKE choice for three scenarios by operations, cost, control, portability.",
        },
        requirements: {
          ar: ["مقايضة معلنة لكل اختيار.", "كلفة خمول وتشغيل معتبرة."],
          en: [
            "Declared trade-off per choice.",
            "Idle and operations cost considered.",
          ],
        },
        hint: {
          ar: "ابدأ بعدد خدمات وترابطها.",
          en: "Start from service count and interrelation.",
        },
        solution: {
          language: "text",
          code: "Single web app: Cloud Run. 20 microservices + fine networking: GKE Autopilot. Batch jobs: Cloud Run Jobs or GKE Jobs by duration/control.",
          explanation: {
            ar: "منصة بحاجة تشغيل لا سمعة تقنية.",
            en: "Platform by operations need, not technology reputation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Pod وحدة وDeployment عدد وService عنوان ثابت.",
      "Autopilot عقد مدارة وعبء عمل مسؤوليتك.",
      "فحص جاهزية وحدود موارد قبل توسع.",
      "توسع أفقي بحدود يحمي كلفة وحملًا.",
      "Cloud Run لبسيط وGKE لتعقيد مبرر.",
    ],
    takeawaysEn: [
      "Pod unit, Deployment count, Service stable address.",
      "Autopilot managed nodes; workload your responsibility.",
      "Readiness probes and resource limits before scaling.",
      "Horizontal scaling with bounds protects cost and load.",
      "Cloud Run for simple; GKE for justified complexity.",
    ],
    glossary: [
      {
        term: "Pod",
        termAr: "وحدة تشغيل",
        definition: {
          ar: "أصغر وحدة Kubernetes بحاوية أو أكثر.",
          en: "Smallest Kubernetes unit with one or more containers.",
        },
      },
      {
        term: "Deployment",
        termAr: "نشر",
        definition: {
          ar: "يحافظ نسخًا مرغوبة ويحدث تدريجيًا.",
          en: "Maintains desired replicas, updates gradually.",
        },
      },
      {
        term: "Service",
        termAr: "خدمة شبكية",
        definition: {
          ar: "عنوان ثابت يوازن لنسخ متغيرة.",
          en: "Stable address balancing to changing replicas.",
        },
      },
      {
        term: "Namespace",
        termAr: "مساحة أسماء",
        definition: {
          ar: "عزل منطقي فرق وبيئات داخل عنقود.",
          en: "Logical isolation of teams/environments in a cluster.",
        },
      },
      {
        term: "HPA",
        termAr: "موسّع أفقي",
        definition: {
          ar: "يضيف نسخًا بحسب حمل بحدود معلنة.",
          en: "Adds replicas by load within declared bounds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: GKE Autopilot\ngcloud container clusters create-auto sanad-gke --region=europe-west1\nkubectl create deployment sanad-web --image=nginx --replicas=2\nkubectl expose deployment sanad-web --type=LoadBalancer --port=80",
    quiz: [
      {
        questionAr: "نسخة تطبيق سقطت وDeployment أنشأ بديلة. المفهوم؟",
        questionEn:
          "App replica fell and Deployment created a replacement. Concept?",
        optionsAr: [
          "حفاظ عدد مرغوب باستبدال آلي",
          "نسخ يدوي",
          "موازنة فقط",
          "مساحة أسماء",
        ],
        optionsEn: [
          "Desired-count maintenance by automatic replacement",
          "Manual copying",
          "Only balancing",
          "Namespace",
        ],
        answer: 0,
        explanationAr: "حالة مرغوبة معلنة ومنسق يصلح انحرافها.",
        explanationEn: "Declared desired state; orchestrator repairs drift.",
      },
      {
        questionAr: "حركة تصل نسخًا بدأت ولم تجهز فتخطئ. الغائب؟",
        questionEn:
          "Traffic reaches started-but-unready replicas and errors. Missing?",
        optionsAr: [
          "نسخ أكثر",
          "فحص جاهزية صحة قبل حركة",
          "عنقود أكبر",
          "خدمة ثانية",
        ],
        optionsEn: [
          "More replicas",
          "Readiness health probe before traffic",
          "Bigger cluster",
          "Second service",
        ],
        answer: 1,
        explanationAr: "جاهزية بوابة حركة لا بدء عملية.",
        explanationEn: "Readiness gates traffic, not process start.",
      },
      {
        questionAr: "تطبيق ويب واحد بسيط وفريق صغير. اختيار أرشد غالبًا؟",
        questionEn: "One simple web app, small team. Usually wisest choice?",
        optionsAr: [
          "GKE Standard بعقد تديرها",
          "VM دائمة كبيرة",
          "Cloud Run أبسط وخمول صفر",
          "عنقود لكل صفحة",
        ],
        optionsEn: [
          "GKE Standard with nodes you manage",
          "Large always-on VM",
          "Cloud Run simpler, zero idle",
          "Cluster per page",
        ],
        answer: 2,
        explanationAr: "تعقيد Kubernetes يشترى بخدمات وتحكم مبررين.",
        explanationEn:
          "Kubernetes complexity is bought with justified services and control.",
      },
      {
        questionAr: "حاوية تستهلك كل ذاكرة عقدة وتخنق جيرانًا. الوقاية؟",
        questionEn:
          "Container consumes all node memory choking neighbors. Prevention?",
        optionsAr: [
          "نسخ أكثر بلا حدود",
          "مساحة أسماء جديدة فقط",
          "خدمة أسرع",
          "طلبات وحدود موارد بقياس حمل",
        ],
        optionsEn: [
          "More replicas unbounded",
          "Only new namespace",
          "Faster service",
          "Measured resource requests and limits",
        ],
        answer: 3,
        explanationAr: "حدود تجعل جدولة وعزل موارد صادقين.",
        explanationEn: "Limits make scheduling and resource isolation honest.",
      },
    ],
  },
  {
    slug: "cloud-functions-event-driven",
    titleAr:
      "دوال سحابية وأحداث (Cloud Functions & Events): مشغلات وتكرار آمن ومهام قصيرة بلا خادم",
    titleEn:
      "Cloud Functions and events: triggers, idempotent handling, and short serverless tasks",
    summaryAr:
      "تبني معالجات أحداث متجر سند بدوال Cloud Functions: مشغل HTTP وPub/Sub وتخزين، تكرار آمن بمفتاح حدث، أسرار وصلاحيات ضيقة، وحدود زمن وذاكرة وكلفة استدعاء.",
    summaryEn:
      "You build Sanad Store event handlers with Cloud Functions: HTTP, Pub/Sub, and storage triggers, idempotent handling by event key, narrow secrets and permissions, and time, memory, and invocation cost limits.",
    duration: "85 دقيقة",
    source: "https://cloud.google.com/functions/docs",
    prerequisitesAr: [
      "الدرس السابق: GKE وKubernetes: عنقود وحاويات (Pods) ونشر (Deployment) وخدمة وتوسع بلا إدارة عقد.",
      "Cloud Run وحاويات وأحداث أساسية.",
    ],
    prerequisitesEn: [
      "Previous lesson: GKE and Kubernetes: cluster, pods, deployment, service, and scaling without node management.",
      "Cloud Run, containers, basic events.",
    ],
    objectivesAr: [
      "دالة HTTP ومشغل حدث Pub/Sub وتخزين.",
      "معالجة تكرار آمنة بمفتاح حدث.",
      "حساب خدمة ضيق وسر محقون للدالة.",
      "مهلة وذاكرة وحد نسخ وكلفة استدعاء.",
      "اختيار دالة أو Cloud Run أو مهمة دفعية.",
    ],
    objectivesEn: [
      "HTTP function and Pub/Sub/storage event triggers.",
      "Idempotent handling by event key.",
      "Narrow service account and injected secret.",
      "Timeout, memory, instance cap, invocation cost.",
      "Choose function, Cloud Run, or batch job.",
    ],
    explanationAr: [
      "دالة سحابية كود قصير يعمل عند مشغل: طلب HTTP أو رسالة Pub/Sub أو ملف جديد بدلو أو جدولة. بلا خادم تديره وتدفع استدعاءً وموارد زمن تنفيذ غالبًا؛ مثالية غراء أحداث ومعالجات صغيرة محددة.",
      "أحداث قد تتكرر وتتأخر وتخرج عن ترتيب؛ معالج آمن إعادة بمفتاح حدث يخزن معالجًا ويتجاهل مكررًا، ولا يفترض ترتيبًا إلا بمفتاح كيان وتصميم. تكرار حدث دفع بلا حماية خصم مضاعف.",
      "دالة بحساب خدمة ضيق لهدفها فقط وسر محقون ومهلة وذاكرة مضبوطتين وحد نسخ يحمي فاتورة حلقة حدث تطلق نفسها. دالة تطلق حدثًا يطلقها بلا شرط حلقة كلفة كلاسيكية.",
      "مهمة طويلة أو حاوية معقدة أو بروتوكول خاص Cloud Run أو وظيفة دفعية أنسب؛ دالة قصيرة محددة المشغل مجالها. اختيار بزمن وحجم وتعقيد لا لأن بلا خادم لفظ جذاب.",
    ],
    explanationEn: [
      "A cloud function is short code running on a trigger: HTTP request, Pub/Sub message, new bucket file, or schedule. No server to manage; you pay invocation and execution resources usually. Ideal event glue and small bounded handlers.",
      "Events may duplicate, delay, arrive out of order; an idempotent handler by event key records processed and skips duplicates, assuming no order without entity key and design. Duplicate payment event unprotected means double charge.",
      "A function with narrow service account for its target only, injected secret, tuned timeout and memory, instance cap protecting against an event loop triggering itself. A function emitting an event that triggers itself unconditionally is a classic cost loop.",
      "Long tasks, complex containers, or special protocols fit Cloud Run or batch jobs better; short trigger-bounded functions are their domain. Choose by duration, size, complexity—not because serverless sounds attractive.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دالة ترحيب HTTP",
          en: "Start here: an easy example first—HTTP welcome function",
        },
        paragraphs: {
          ar: [
            "انشر دالة Python صغيرة ترد بترحيب متجر وافتح رابطها. حدث طلب ومعالج بلا خادم.",
            "لاحظ سجل استدعاء وزمن تنفيذ؛ كلفة بطلب لا خمول آلة.",
          ],
          en: [
            "Deploy a small Python function replying with a store welcome and open its URL. Request event and handler, no server.",
            "Notice invocation log and execution time; cost by request, not machine idle.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import functions_framework\n@functions_framework.http\ndef hello(request):\n    name = request.args.get('name', 'Sanad Store')\n    return f'Welcome to {name}'",
          explanation: {
            ar: "(1) إطار دوال Google. (2) مشغل HTTP يربط دالة بطلب ويب. (3-5) اسم من معامل أو افتراضي ورد نصي. نشرها gcloud functions deploy بمنطقة وحساب ضيق.",
            en: "(1) Google functions framework. (2) HTTP trigger binding function to web request. (3-5) Name from parameter or default, text reply. Deploy via gcloud functions deploy with region and narrow account.",
          },
          expectedOutput: "Welcome to Sanad Store",
        },
        table: {
          title: {
            ar: "قرار: دالة أم Cloud Run أم وظيفة؟",
            en: "Decision: function, Cloud Run, or job?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "معالج حدث قصير محدد",
                "Cloud Function",
                "مشغل واستدعاء بلا خادم",
              ],
              cellsEn: [
                "Short bounded event handler",
                "Cloud Function",
                "Trigger and invocation, serverless",
              ],
            },
            {
              cellsAr: [
                "تطبيق ويب حاوية كامل",
                "Cloud Run",
                "بروتوكول ومراجعات وحركة",
              ],
              cellsEn: [
                "Full container web app",
                "Cloud Run",
                "Protocol, revisions, traffic",
              ],
            },
            {
              cellsAr: [
                "معالجة دفعية ساعات",
                "وظيفة دفعية أو Dataflow",
                "زمن طويل بلا مهلة دالة",
              ],
              cellsEn: [
                "Hours-long batch processing",
                "Batch job or Dataflow",
                "Long duration beyond function timeout",
              ],
            },
            {
              cellsAr: [
                "جدولة تقرير يومي قصير",
                "دالة بمجدول أو وظيفة",
                "مشغل زمني بسيط",
              ],
              cellsEn: [
                "Short daily report schedule",
                "Scheduled function or job",
                "Simple time trigger",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشغل Pub/Sub وتكرار آمن",
          en: "Pub/Sub trigger and idempotency",
        },
        paragraphs: {
          ar: [
            "رسالة طلب مدفوع تعالج مرة بمفتاح حدث مخزن؛ مكرر يتجاهل بلا أثر مضاعف. قلب معالج حدث موثوق.",
            "فشل مؤقت يعاد بسياسة مشغل وموضوع رسائل ميتة لاحقًا؛ فشل دائم لا يعاد للأبد.",
          ],
          en: [
            "Paid-order message processed once by stored event key; duplicate skipped with no double effect. Heart of reliable event handling.",
            "Transient failure retries by trigger policy and dead-letter topic later; permanent failure doesn't retry forever.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def on_order_paid(event, context):\n    event_id = context.event_id\n    if already_processed(event_id):\n        return\n    apply_payment_effect(event)\n    mark_processed(event_id)",
          explanation: {
            ar: "(1) معالج حدث بسياق يحمل معرفًا. (2-4) مكرر معالج سابقًا يتجاهل فورًا. (5-6) أثر دفع ثم وسم معالج؛ ترتيب وذرية مخزن مفاتيح يصممان بعناية إنتاجيًا.",
            en: "(1) Event handler with context carrying ID. (2-4) Previously processed duplicate skipped immediately. (5-6) Payment effect then mark processed; ordering and key-store atomicity designed carefully in production.",
          },
          expectedOutput: "duplicate event skipped; payment applied once",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حلقة حدث تطلق نفسها فاتورة",
            en: "Warning: self-triggering event loop is a bill",
          },
          body: {
            ar: "دالة تكتب دلوًا يطلقها أو تنشر موضوعًا تستهلكه بلا شرط وحد نسخ حلقة استدعاء مكلفة؛ افصل إدخالًا وإخراجًا وحدد نسخًا وميزانية.",
            en: "A function writing a bucket that triggers it or publishing a topic it consumes unconditionally without instance cap is a costly invocation loop; separate input/output, cap instances, budget-alert.",
          },
        },
      },
      {
        title: {
          ar: "نشر بحدود وسر ضيق",
          en: "Deploy with bounds and narrow secret",
        },
        paragraphs: {
          ar: [
            "انشر بمهلة وذاكرة وحد نسخ وحساب خدمة وسر محقون. حدود تحمي كلفة وحلقة حدث.",
            "مشغل تخزين على دلو تكتبه الدالة نفسها بلا بادئة مميزة حلقة محتملة؛ افصل دلو إدخال وإخراج.",
          ],
          en: [
            "Deploy with timeout, memory, instance cap, service account, injected secret. Bounds protect cost and event loops.",
            "Storage trigger on a bucket the function itself writes without distinct prefix is a possible loop; separate input and output buckets.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud functions deploy on-order-paid --gen2 --region=europe-west1 \\\n  --runtime=python312 --trigger-topic=order-paid \\\n  --service-account=sanad-store-app@sanad-store-demo.iam.gserviceaccount.com \\\n  --timeout=60s --memory=256Mi --max-instances=5 \\\n  --set-secrets=API_KEY=sanad-api-key:latest",
          explanation: {
            ar: "(1) نشر دالة جيل ثانٍ بمنطقة. (2) بيئة Python ومشغل موضوع Pub/Sub. (3) حساب خدمة ضيق. (4) مهلة وذاكرة وحد نسخ خمسة. (5) سر محقون مرجعًا لا قيمة مكشوفة.",
            en: "(1) Deploy second-generation function in region. (2) Python runtime, Pub/Sub topic trigger. (3) Narrow service account. (4) Timeout, memory, five-instance cap. (5) Secret injected by reference, no exposed value.",
          },
          expectedOutput:
            "function on-order-paid deployed; trigger topic order-paid",
        },
      },
      {
        title: {
          ar: "دالة حدث قصيرة بتكرار آمن ومهلة وحدود",
          en: "Short event function with safe retry, timeout, and limits",
        },
        paragraphs: {
          ar: [
            "دوال سحابية كود قصير يستجيب حدثًا: رفع ملف أو رسالة أو طلب HTTP، بتوسع تلقائي ودفع بتشغيل. حدث قد يسلم أكثر مرة، فدالة آمنة تكرار idempotent بمعرّف حدث أو عملية لا تكرر أثرًا. في الكود دالة معالجة ملف مرفوع تسجل وتصغر صورة؛ إعادة تشغيل نفس ملف لا تنشئ نسخًا مكررة بفحص وجود ناتج. ومهلة وذاكرة ونسخ قصوى تحمي كلفة واعتماديات خلفية.",
            "ومهام طويلة أو حالة معقدة تناسب Cloud Run أو طابور وعامل لا دالة بمهلة. وأسرار وصلاحيات حساب خدمة ضيقة، وسجلات بمعرّف حدث لتتبع. واختبار محلي بمحاكي حدث ونشر بمراجعات. دوال أحداث غراء أتمتة خفيف بين خدمات، وقوتها بساطة مهمة واحدة واضحة المدخل والمخرج والفشل.",
          ],
          en: [
            "Cloud Functions are short code responding to an event: file upload, message, or HTTP request, with automatic scaling and pay per execution. An event may deliver more than once, so a retry-safe idempotent function by event id or an operation not repeating effect. In the code, an uploaded-file processing function logs and resizes an image; rerunning the same file creates no duplicate copies by checking output existence. Timeout, memory, and maximum instances protect cost and backend dependencies.",
            "Long tasks or complex state suit Cloud Run or a queue and worker, not a timed function. Secrets and narrow service-account permissions, and logs with event id for tracing. Local testing with an event emulator and deployment with revisions. Event functions are light automation glue between services, and their strength is one simple task with clear input, output, and failure.",
          ],
        },
        code: {
          language: "python",
          snippet: "def process_upload(event, context):\n    bucket, name = event[\"bucket\"], event[\"name\"]\n    output = f\"thumbs/{name}\"\n    # idempotent: skip if this event already produced output\n    if output_exists(bucket, output):\n        print(\"already processed\", name)\n        return\n    make_thumbnail(bucket, name, output)\n    print(\"processed\", name, \"->\", output)",
          explanation: {
            ar: "دالة حدث رفع بفحص ناتج موجود تجعل إعادة تسليم حدث آمنة بلا نسخ مكررة أو أثر مضاعف.",
            en: "An upload-event function checking existing output makes event redelivery safe without duplicate copies or doubled effect.",
          },
          expectedOutput: "processed photo.jpg -> thumbs/photo.jpg",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج حدث بلا آمن إعادة",
          en: "Mistake: event handler without idempotency",
        },
        body: {
          ar: "تكرار تسليم يضاعف أثرًا ماليًا؛ مفتاح حدث مخزن وتجاهل مكرر.",
          en: "Duplicate delivery doubles financial effect; stored event key, skip duplicates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دالة بحساب واسع وسر مكشوف",
          en: "Mistake: function with broad account and exposed secret",
        },
        body: {
          ar: "اختراق دالة صغيرة يفتح مشروعًا؛ حساب ضيق وسر محقون.",
          en: "Compromised small function opens project; narrow account, injected secret.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا حد نسخ ومهلة",
          en: "Mistake: no instance cap or timeout",
        },
        body: {
          ar: "حلقة أو انفجار فاتورة؛ حدود وميزانية تنبيه من أول نشر.",
          en: "Loop or explosion bill; bounds and budget alert from first deploy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة حدث آمنة إعادة",
          en: "Exercise: idempotent event function",
        },
        prompt: {
          ar: "ابنِ معالج Pub/Sub بمفتاح حدث واختبر رسالة مكررة لا تضاعف أثرًا وسجل تجاهلها.",
          en: "Build a Pub/Sub handler with event key; test a duplicate message doesn't double effect and logs skipping.",
        },
        requirements: {
          ar: ["مفتاح حدث مخزن.", "مكرر مثبت بتجاهل."],
          en: ["Stored event key.", "Duplicate proven skipped."],
        },
        hint: {
          ar: "ابدأ بمخزن مفاتيح بسيط للتعلم ثم قاعدة إنتاجية.",
          en: "Start with simple key store for learning, production database later.",
        },
        solution: {
          language: "python",
          code: "def handle(event):\n    if event['id'] in processed: return 'duplicate skipped'\n    processed.add(event['id']); apply(event); return 'applied'",
          explanation: {
            ar: "مكرر يتجاهل بلا أثر ثانٍ قلب موثوقية حدث.",
            en: "Duplicate skipped with no second effect: event reliability's heart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نشر محدود آمن",
          en: "Exercise: bounded safe deploy",
        },
        prompt: {
          ar: "انشر دالة بمهلة وذاكرة وحد نسخ وحساب ضيق وسر محقون ووثق حدودًا وسببها.",
          en: "Deploy a function with timeout, memory, instance cap, narrow account, injected secret; document bounds and reasons.",
        },
        requirements: {
          ar: ["لا سر مكشوف بوصف أو شيفرة.", "حد نسخ يحمي حلقة."],
          en: [
            "No exposed secret in description or code.",
            "Instance cap guards loops.",
          ],
        },
        hint: {
          ar: "حد نسخ صغير تعلمًا يرفع بقياس حمل.",
          en: "Small learning cap raised by load measurement.",
        },
        solution: {
          language: "bash",
          code: "gcloud functions describe on-order-paid --gen2 --region=europe-west1",
          explanation: {
            ar: "وصف موثق حدود وحساب ومشغل أساس تدقيق نشر.",
            en: "Documented bounds, account, trigger ground deployment audit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دالة معالج قصير بمشغل حدث أو طلب.",
      "تكرار حدث يتحمل بمفتاح آمن إعادة.",
      "حساب ضيق وسر محقون وحدود نسخ ومهلة.",
      "حلقة حدث ذاتية خطر كلفة يفصل إدخالها وإخراجها.",
      "طويل أو معقد Cloud Run أو وظيفة لا دالة.",
    ],
    takeawaysEn: [
      "Function: short handler on event or request trigger.",
      "Event duplication tolerated by idempotency key.",
      "Narrow account, injected secret, instance and timeout bounds.",
      "Self event loop is cost danger; separate input and output.",
      "Long or complex: Cloud Run or job, not function.",
    ],
    glossary: [
      {
        term: "Trigger",
        termAr: "مشغل",
        definition: {
          ar: "حدث يبدأ دالة: طلب أو رسالة أو ملف أو جدولة.",
          en: "Event starting a function: request, message, file, schedule.",
        },
      },
      {
        term: "Idempotency",
        termAr: "آمن إعادة",
        definition: {
          ar: "تكرار معالجة بلا أثر مضاعف بمفتاح حدث.",
          en: "Repeated processing without double effect via event key.",
        },
      },
      {
        term: "Serverless",
        termAr: "بلا خادم",
        definition: {
          ar: "مزود يدير تشغيلًا وتدفع استدعاء وموارد.",
          en: "Provider manages runtime; pay invocation and resources.",
        },
      },
      {
        term: "Cold start",
        termAr: "بدء بارد",
        definition: {
          ar: "زمن أول استدعاء بعد خمول.",
          en: "First invocation latency after idle.",
        },
      },
      {
        term: "Dead-letter topic",
        termAr: "موضوع رسائل ميتة",
        definition: {
          ar: "رسائل فشلت نهائيًا للتحقيق لا إعادة أبدية.",
          en: "Finally-failed messages for investigation, not eternal retry.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Cloud Function\nimport functions_framework\n@functions_framework.http\ndef hello(request):\n    return 'Welcome to Sanad Store'",
    quiz: [
      {
        questionAr: "حدث دفع سلم مرتين وخصم مرتين. الغائب؟",
        questionEn: "Payment event delivered twice, charged twice. Missing?",
        optionsAr: [
          "مفتاح حدث آمن إعادة يتجاهل مكررًا",
          "دالة أسرع",
          "ذاكرة أكبر",
          "مشغل آخر",
        ],
        optionsEn: [
          "Idempotency event key skipping duplicates",
          "Faster function",
          "More memory",
          "Another trigger",
        ],
        answer: 0,
        explanationAr: "تسليم مكرر واقع حدث؛ أثر يجب أن يتحمله.",
        explanationEn:
          "Duplicate delivery is event reality; effect must tolerate it.",
      },
      {
        questionAr: "دالة تكتب دلوًا يطلقها بلا شرط وبلا حد نسخ. الخطر؟",
        questionEn:
          "Function writes bucket triggering it unconditionally, no instance cap. Risk?",
        optionsAr: [
          "تخزين أسرع",
          "حلقة استدعاء ذاتية وفاتورة انفجار",
          "أمن تلقائي",
          "توسع مجاني",
        ],
        optionsEn: [
          "Faster storage",
          "Self-invocation loop and explosion bill",
          "Automatic security",
          "Free scaling",
        ],
        answer: 1,
        explanationAr: "فصل إدخال وإخراج وحد نسخ وميزانية حماية.",
        explanationEn:
          "Separate input/output, instance cap, budget protection.",
      },
      {
        questionAr: "معالجة ثلاث ساعات بملفات ضخمة. الأداة؟",
        questionEn: "Three-hour processing of huge files. Tool?",
        optionsAr: [
          "دالة بمهلة أطول بلا حد",
          "HTTP دالة",
          "وظيفة دفعية أو Dataflow لا دالة قصيرة",
          "جدولة كل دقيقة",
        ],
        optionsEn: [
          "Function with unbounded timeout",
          "HTTP function",
          "Batch job or Dataflow, not short function",
          "Every-minute schedule",
        ],
        answer: 2,
        explanationAr: "زمن وحجم يحسمان دالة أو وظيفة.",
        explanationEn: "Duration and size decide function versus job.",
      },
      {
        questionAr: "دالة صغيرة بحساب Owner مشروع. الحكم؟",
        questionEn: "Small function with project Owner account. Verdict?",
        optionsAr: [
          "راحة نشر",
          "سرعة استدعاء",
          "أمن بلا خادم",
          "امتياز مفرط؛ حساب ضيق لهدفها فقط",
        ],
        optionsEn: [
          "Deploy convenience",
          "Invocation speed",
          "Serverless security",
          "Excess privilege; narrow account for its target only",
        ],
        answer: 3,
        explanationAr: "صغر كود لا يبرر واسع صلاحية.",
        explanationEn: "Small code doesn't justify broad permission.",
      },
    ],
  },
  {
    slug: "pubsub-messaging",
    titleAr:
      "Pub/Sub: موضوعات واشتراكات وإقرار ومهلة ورسائل ميتة وتسليم مرة على الأقل",
    titleEn:
      "Pub/Sub: topics, subscriptions, acknowledgement, deadlines, dead letters, and at-least-once delivery",
    summaryAr:
      "تبني رسائل متجر سند بـPub/Sub: نشر أحداث طلب واشتراكات مستقلة وإقرار بعد معالجة ومهلة إقرار وإعادة ورسائل ميتة وترتيب بمفتاح، بمعالج آمن إعادة.",
    summaryEn:
      "You build Sanad Store messaging with Pub/Sub: publish order events, independent subscriptions, acknowledgement after processing, ack deadlines and retry, dead-letter topics, and keyed ordering, with idempotent handlers.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/pubsub/docs",
    prerequisitesAr: [
      "الدرس السابق: دوال سحابية وأحداث (Cloud Functions & Events): مشغلات وتكرار آمن ومهام قصيرة بلا خادم.",
      "دوال أحداث وKafka مفاهيم رسائل.",
    ],
    prerequisitesEn: [
      "Previous lesson: Cloud Functions and events: triggers, idempotent handling, and short serverless tasks.",
      "Event functions and Kafka messaging concepts.",
    ],
    objectivesAr: [
      "نشر رسالة بموضوع وسمات ومفتاح ترتيب.",
      "اشتراك سحب ودفع وإقرار بعد معالجة.",
      "مهلة إقرار وإعادة وموضوع رسائل ميتة.",
      "اشتراكات مستقلة لأغراض متعددة.",
      "آمن إعادة وترتيب حدوده الواقعية.",
    ],
    objectivesEn: [
      "Publish a message with topic, attributes, ordering key.",
      "Pull and push subscriptions, ack after processing.",
      "Ack deadline, retry, dead-letter topic.",
      "Independent subscriptions for multiple purposes.",
      "Idempotency and realistic ordering limits.",
    ],
    explanationAr: [
      "Pub/Sub رسائل مدارة: ناشر يرسل لموضوع (Topic) بلا معرفة مستهلكين، واشتراكات (Subscriptions) كل منها نسخة رسائل لغرض: فوترة وتحليل وتنبيه تستقل بإقرارها وتأخرها. فصل ناشر عن مستهلك يفك اقتران أنظمة.",
      "إقرار (Ack) بعد معالجة ناجحة يزيل رسالة من اشتراك؛ فشل أو مهلة إقرار منتهية يعيد تسليمها. تسليم مرة على الأقل يعني تكرارًا محتملًا دائمًا، ومعالج آمن إعادة شرط لا تحسين اختياري.",
      "موضوع رسائل ميتة (Dead-Letter Topic) يستقبل رسالة فشلت محاولات قصوى لتحقيق يدوي أو إعادة مدروسة، بدل إعادة أبدية تسد اشتراكًا أو إسقاط صامت يفقد حدثًا مهمًا.",
      "ترتيب بمفتاح (Ordering Key) يحفظ ترتيب رسائل كيان واحد عند تفعيله بقيود إنتاجية، ولا ترتيب شاملًا لكل رسائل. صمم على تكرار وتأخر وترتيب جزئي كواقع رسائل موزعة.",
    ],
    explanationEn: [
      "Pub/Sub is managed messaging: publishers send to a topic without knowing consumers; subscriptions each receive a copy for a purpose—billing, analytics, alerting—independent in ack and lag. Publisher-consumer separation decouples systems.",
      "Acknowledgement after successful processing removes a message from a subscription; failure or expired ack deadline redelivers it. At-least-once delivery means duplicates always possible; idempotent handling is a requirement, not optional improvement.",
      "A dead-letter topic receives messages failing maximum attempts for manual investigation or considered replay, instead of eternal retry clogging a subscription or silent dropping losing an important event.",
      "An ordering key preserves one entity's message order when enabled with throughput constraints; no global order across all messages. Design for duplication, delay, and partial order as distributed-messaging reality.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — انشر واسحب واقرأ",
          en: "Start here: an easy example first—publish, pull, read",
        },
        paragraphs: {
          ar: [
            "أنشئ موضوع طلبات واشتراك تحليل وانشر رسالة واسحبها وأقرها بعد قراءة. دورة رسالة كاملة.",
            "لاحظ معرف رسالة وسماتها؛ إقرار بعد معالجة لا قبلها.",
          ],
          en: [
            "Create orders topic and analytics subscription, publish a message, pull and ack after reading. Complete message cycle.",
            "Notice message ID and attributes; ack after processing, not before.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'gcloud pubsub topics create order-paid\ngcloud pubsub subscriptions create order-paid-analytics --topic=order-paid\ngcloud pubsub topics publish order-paid \\\n  --message=\'{"order_id":1042,"amount":"300.00"}\' \\\n  --attribute=type=order.paid,version=2\ngcloud pubsub subscriptions pull order-paid-analytics --auto-ack --limit=1',
          explanation: {
            ar: "(1) موضوع حدث طلب مدفوع. (2) اشتراك تحليل مستقل. (3-5) نشر JSON بسمات نوع وإصدار للترشيح والتطور. (6) سحب رسالة وإقرار آلي للتجربة فقط؛ إنتاج يقر بعد معالجة ناجحة يدويًا.",
            en: "(1) Paid-order event topic. (2) Independent analytics subscription. (3-5) Publish JSON with type/version attributes for filtering and evolution. (6) Pull one message auto-ack for trial only; production acks manually after successful processing.",
          },
          expectedOutput:
            "messageId: 123456789; pulled order 1042 amount 300.00",
        },
        table: {
          title: {
            ar: "قرار: سحب أم دفع وترتيب؟",
            en: "Decision: pull or push, and ordering?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عامل دفعي يتحكم وتيرة",
                "اشتراك سحب",
                "مستهلك يسحب بقدرته",
              ],
              cellsEn: [
                "Batch worker controlling pace",
                "Pull subscription",
                "Consumer pulls at its capacity",
              ],
            },
            {
              cellsAr: [
                "دالة أو خدمة HTTP جاهزة",
                "اشتراك دفع",
                "رسالة تصل نقطة نهاية",
              ],
              cellsEn: [
                "Ready function or HTTP service",
                "Push subscription",
                "Message arrives at endpoint",
              ],
            },
            {
              cellsAr: [
                "ترتيب أحداث طلب واحد حاسم",
                "مفتاح ترتيب order_id",
                "ترتيب كيان بقيود إنتاجية",
              ],
              cellsEn: [
                "One order's event order critical",
                "Ordering key order_id",
                "Entity order with throughput constraints",
              ],
            },
            {
              cellsAr: [
                "تحليل بلا ترتيب",
                "بلا مفتاح ترتيب",
                "توازٍ أقصى وتكرار آمن",
              ],
              cellsEn: [
                "Analytics without order",
                "No ordering key",
                "Maximum parallelism, idempotent",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إقرار ومهلة ورسائل ميتة",
          en: "Ack, deadline, and dead letters",
        },
        paragraphs: {
          ar: [
            "اشتراك بمهلة إقرار تناسب معالجة وموضوع ميت بعد محاولات قصوى وتنبيه تأخر اشتراك. رسالة عالقة مرئية لا صامتة.",
            "تمديد مهلة أثناء معالجة طويلة أو تقسيم عمل؛ انتهاء مهلة يعيد رسالة أثناء معالجتها فيكرر أثرًا بلا آمن إعادة.",
          ],
          en: [
            "Subscription with ack deadline fitting processing, dead-letter topic after max attempts, subscription-lag alert. A stuck message is visible, not silent.",
            "Extend deadline during long processing or split work; deadline expiry redelivers mid-processing, duplicating effect without idempotency.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud pubsub topics create order-paid-dead\ngcloud pubsub subscriptions update order-paid-analytics \\\n  --ack-deadline=60 --dead-letter-topic=order-paid-dead \\\n  --max-delivery-attempts=5",
          explanation: {
            ar: "(1) موضوع رسائل ميتة لتحقيق فاشل نهائي. (2-4) مهلة إقرار ستين ثانية وخمس محاولات قصوى ثم ميت. حدود معلنة تمنع إعادة أبدية وفقدًا صامتًا.",
            en: "(1) Dead-letter topic for finally-failed investigation. (2-4) Sixty-second ack deadline, five max attempts, then dead-letter. Declared bounds prevent eternal retry and silent loss.",
          },
          expectedOutput:
            "subscription updated: ack 60s, dead-letter after 5 attempts",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إقرار قبل معالجة فقد رسالة",
            en: "Warning: ack before processing loses the message",
          },
          body: {
            ar: "إقرار وعد إتمام؛ انهيار بعده وقبل أثر يفقد حدثًا نهائيًا. عالج آمن إعادة ثم أقر، ومهلة تناسب زمن معالجة.",
            en: "Ack is a completion promise; crash after it before effect loses the event permanently. Process idempotently, then ack, with deadline fitting processing time.",
          },
        },
      },
      {
        title: {
          ar: "اشتراكات مستقلة وترتيب مفتاح",
          en: "Independent subscriptions and ordering keys",
        },
        paragraphs: {
          ar: [
            "فوترة وتحليل وتنبيه اشتراكات منفصلة على موضوع واحد؛ تأخر تحليل لا يعطل فوترة. مفتاح ترتيب order_id لأحداث طلب عند حاجة ترتيب كيان.",
            "ترشيح اشتراك بسمات يقلل رسائل لا تهم غرضًا وكلفة معالجة.",
          ],
          en: [
            "Billing, analytics, alerting as separate subscriptions on one topic; analytics lag doesn't block billing. Ordering key order_id for order events when entity order matters.",
            "Subscription attribute filtering reduces messages irrelevant to a purpose and processing cost.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud pubsub subscriptions create order-paid-billing --topic=order-paid\ngcloud pubsub subscriptions create order-paid-alerts --topic=order-paid \\\n  --message-filter='attributes.type=\"order.paid\"'",
          explanation: {
            ar: "(1) اشتراك فوترة مستقل بإقراره وتأخره. (2-3) اشتراك تنبيه مرشح بسمة نوع حدث. موضوع واحد وأغراض مستقلة بلا اقتران مستهلكين.",
            en: "(1) Independent billing subscription with own ack and lag. (2-3) Alert subscription filtered by event-type attribute. One topic, independent purposes, no consumer coupling.",
          },
          expectedOutput:
            "3 subscriptions on order-paid: analytics, billing, alerts",
        },
      },
      {
        title: {
          ar: "رسالة تسلم مرة على الأقل وميتة بعد فشل متكرر",
          en: "Message delivered at least once and dead after repeated failure",
        },
        paragraphs: {
          ar: [
            "Pub/Sub رسائل بين ناشر ومشتركين بموضوع واشتراكات مستقلة، تسليم مرة على الأقل يعني تكرارًا ممكنًا فمستهلك آمن تكرار بمعرّف رسالة. إقرار بعد معالجة ناجحة، ومهلة إقرار تعيد رسالة لمستهلك آخر عند تعثر. في الكود نشر طلب وإقرار؛ ترتيب رسائل لا يضمن افتراضيًا إلا بمفاتيح ترتيب وكلفة. ورسائل ميتة بعد محاولات فاشلة تحفظ لفحص وإعادة مدروسة لا ضياع صامت.",
            "وفصل ناشر عن مستهلكين يمتص ذروة ويضيف مستهلكين جدد بلا تعديل ناشر، لكنه تعقيد تتبع واتساق نهائي يقبل بوعي. وحجم رسالة صغير بمرجع ملف كبير في تخزين. ومراقبة عمر أقدم رسالة غير مقرة تنذر مستهلكًا متعثرًا قبل تراكم. رسائل أداة مرونة وذروة، لا بديل استدعاء متزامن بسيط يحتاج ردًا فوريًا.",
          ],
          en: [
            "Pub/Sub is messaging between publisher and subscribers with a topic and independent subscriptions; at-least-once delivery means duplication is possible, so a retry-safe consumer by message id. Acknowledgement after successful processing, and an acknowledgement deadline redelivers a message to another consumer on stalling. In the code, publishing an order and acknowledging; message order is not guaranteed by default except with ordering keys and cost. Dead-letter messages after failed attempts are kept for inspection and studied replay, not silent loss.",
            "Decoupling publisher from consumers absorbs peaks and adds new consumers without modifying the publisher, but it is tracing complexity and eventual consistency accepted consciously. A small message size with a large-file reference in storage. Monitoring the age of the oldest unacknowledged message warns of a stalled consumer before accumulation. Messaging is a resilience and peak tool, not a substitute for a simple synchronous call needing an immediate response.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud pubsub topics create orders\ngcloud pubsub subscriptions create orders-worker --topic=orders \\\n  --ack-deadline=60 \\\n  --dead-letter-topic=orders-dead --max-delivery-attempts=5\ngcloud pubsub topics publish orders --message='{\"order_id\": 123}'\n# messageId: 987654321",
          explanation: {
            ar: "موضوع واشتراك بمهلة إقرار ورسائل ميتة بعد خمس محاولات ونشر طلب يثبت رسائل مرنة قابلة فحص فشل.",
            en: "A topic and subscription with acknowledgement deadline, dead letters after five attempts, and publishing an order proves resilient messaging with inspectable failure.",
          },
          expectedOutput: "messageId: 987654321",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج بلا آمن إعادة",
          en: "Mistake: handler without idempotency",
        },
        body: {
          ar: "تكرار مرة على الأقل يضاعف أثرًا؛ مفتاح حدث وتجاهل مكرر دائمًا.",
          en: "At-least-once duplication doubles effect; event key and skip duplicates always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا موضوع رسائل ميتة",
          en: "Mistake: no dead-letter topic",
        },
        body: {
          ar: "رسالة سامة تعيد أبدًا أو تسقط صامتًا؛ محاولات قصوى وميت وتنبيه.",
          en: "Poison message retries eternally or drops silently; max attempts, dead-letter, alert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهلة إقرار أقصر من معالجة",
          en: "Mistake: ack deadline shorter than processing",
        },
        body: {
          ar: "إعادة أثناء معالجة وتكرار أثر؛ مهلة مقاسة أو تمديد أثناء عمل.",
          en: "Redelivery mid-processing duplicating effect; measured deadline or extension during work.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نشر واشتراكان",
          en: "Exercise: publish and two subscriptions",
        },
        prompt: {
          ar: "انشر حدث طلب لموضوع واسحبه من اشتراكي تحليل وفوترة مستقلين وأقر بعد معالجة محاكاة.",
          en: "Publish an order event to a topic; pull from independent analytics and billing subscriptions; ack after simulated processing.",
        },
        requirements: {
          ar: ["استقلال إقرار وتأخر مثبت.", "سمات نوع وإصدار بالرسالة."],
          en: [
            "Proven independent ack and lag.",
            "Type and version attributes on message.",
          ],
        },
        hint: {
          ar: "اشتراك يقر وآخر يبقى رسالته دليل استقلال.",
          en: "One subscription acks while other's message remains: independence proof.",
        },
        solution: {
          language: "bash",
          code: "gcloud pubsub topics publish order-paid --message='{\"order_id\":1042}' --attribute=type=order.paid,version=2",
          explanation: {
            ar: "موضوع واحد يخدم أغراضًا مستقلة بلا اقتران.",
            en: "One topic serves independent purposes without coupling.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رسالة سامة وميتة",
          en: "Exercise: poison message and dead letter",
        },
        prompt: {
          ar: "حاكِ رسالة فاشلة دائمًا بحد محاولات وموضوع ميت وتنبيه، ووثق تحقيقًا وإعادة مدروسة.",
          en: "Simulate a permanently failing message with attempt cap, dead-letter topic, alert; document investigation and considered replay.",
        },
        requirements: {
          ar: ["محاولات قصوى معلنة.", "لا إعادة أبدية ولا إسقاط صامت."],
          en: ["Declared max attempts.", "No eternal retry, no silent drop."],
        },
        hint: {
          ar: "رسالة بمخطط كاسر مثال سام واقعي.",
          en: "Breaking-schema message is a realistic poison example.",
        },
        solution: {
          language: "bash",
          code: "gcloud pubsub subscriptions pull order-paid-dead --limit=5",
          explanation: {
            ar: "ميت مرئي قابل تحقيق خير عالق صامت.",
            en: "Visible investigable dead-letter beats silent stuck.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضوع ينشر واشتراكات مستقلة لأغراض.",
      "إقرار بعد معالجة ومهلة تناسب زمنها.",
      "مرة على الأقل تكرار يتحمل بآمن إعادة.",
      "رسائل ميتة لمحاولات قصوى وتحقيق مرئي.",
      "ترتيب مفتاح كيان لا ترتيب شامل وهمي.",
    ],
    takeawaysEn: [
      "Topic publishes; independent subscriptions per purpose.",
      "Ack after processing; deadline fits its duration.",
      "At-least-once duplication tolerated idempotently.",
      "Dead letters for max attempts and visible investigation.",
      "Entity ordering key, not illusory global order.",
    ],
    glossary: [
      {
        term: "Topic",
        termAr: "موضوع رسائل",
        definition: {
          ar: "قناة نشر أحداث بلا معرفة مستهلكين.",
          en: "Event publishing channel without knowing consumers.",
        },
      },
      {
        term: "Subscription",
        termAr: "اشتراك",
        definition: {
          ar: "نسخة رسائل موضوع لغرض وإقرار مستقلين.",
          en: "Topic message copy for independent purpose and ack.",
        },
      },
      {
        term: "Ack",
        termAr: "إقرار",
        definition: {
          ar: "تأكيد إتمام معالجة يزيل رسالة اشتراك.",
          en: "Processing-completion confirmation removing subscription message.",
        },
      },
      {
        term: "Dead-letter topic",
        termAr: "موضوع ميت",
        definition: {
          ar: "وجهة رسائل فشلت محاولات قصوى لتحقيق.",
          en: "Destination for max-attempt failed messages to investigate.",
        },
      },
      {
        term: "Ordering key",
        termAr: "مفتاح ترتيب",
        definition: {
          ar: "يحفظ ترتيب رسائل كيان واحد عند تفعيل.",
          en: "Preserves one entity's message order when enabled.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Google Cloud demo: Pub/Sub\ngcloud pubsub topics create order-paid\ngcloud pubsub subscriptions create order-paid-analytics --topic=order-paid\ngcloud pubsub topics publish order-paid --message=\'{"order_id":1042,"amount":"300.00"}\' --attribute=type=order.paid,version=2',
    quiz: [
      {
        questionAr:
          "رسالة عولجت وانهار مستهلك قبل إقرار فعادت. التصميم الصحيح؟",
        questionEn:
          "Message processed, consumer crashed before ack, redelivered. Correct design?",
        optionsAr: [
          "معالج آمن إعادة بمفتاح حدث يتجاهل مكررًا",
          "إقرار قبل معالجة",
          "حذف اشتراك",
          "مهلة صفر",
        ],
        optionsEn: [
          "Idempotent handler by event key skipping duplicate",
          "Ack before processing",
          "Delete subscription",
          "Zero deadline",
        ],
        answer: 0,
        explanationAr: "مرة على الأقل تعني عودة محتملة دائمًا.",
        explanationEn: "At-least-once means redelivery always possible.",
      },
      {
        questionAr: "رسالة مخطط كاسر تفشل كل مرة وتسد اشتراكًا. الحل؟",
        questionEn:
          "Breaking-schema message fails every time clogging subscription. Solution?",
        optionsAr: [
          "إعادة أبدية",
          "محاولات قصوى وموضوع ميت وتنبيه تحقيق",
          "إقرار صامت وحذف",
          "اشتراك أكبر",
        ],
        optionsEn: [
          "Eternal retry",
          "Max attempts, dead-letter topic, investigation alert",
          "Silent ack and delete",
          "Bigger subscription",
        ],
        answer: 1,
        explanationAr: "سام مرئي محقق خير عالق أو مفقود صامت.",
        explanationEn:
          "Visible investigated poison beats stuck or silently lost.",
      },
      {
        questionAr: "تحليل متأخر يعطل فوترة على اشتراك واحد مشترك. الإصلاح؟",
        questionEn:
          "Lagging analytics blocks billing on one shared subscription. Fix?",
        optionsAr: [
          "موضوع ثانٍ منسوخ يدويًا",
          "إقرار أسرع قسرًا",
          "اشتراك مستقل لكل غرض بإقرار وتأخر منفصلين",
          "حذف تحليل",
        ],
        optionsEn: [
          "Manually copied second topic",
          "Forced faster ack",
          "Independent subscription per purpose, separate ack and lag",
          "Delete analytics",
        ],
        answer: 2,
        explanationAr: "استقلال اشتراكات يفك اقتران أغراض.",
        explanationEn: "Subscription independence decouples purposes.",
      },
      {
        questionAr: "مهلة إقرار 10 ثوانٍ ومعالجة 60. الأثر؟",
        questionEn: "Ack deadline 10 seconds, processing 60. Effect?",
        optionsAr: [
          "سرعة أفضل",
          "ترتيب شامل",
          "حذف رسالة",
          "إعادة أثناء معالجة وتكرار أثر بلا آمن إعادة",
        ],
        optionsEn: [
          "Better speed",
          "Global order",
          "Message deletion",
          "Redelivery mid-processing duplicating effect without idempotency",
        ],
        answer: 3,
        explanationAr: "مهلة تقاس بزمن معالجة أو تمدد أثناء عمل.",
        explanationEn:
          "Deadline measured by processing time or extended during work.",
      },
    ],
  },
  {
    slug: "bigquery-analytics",
    titleAr:
      "BigQuery: مستودع تحليلي بلا خادم وتقسيم وتجميع وكلفة مسح وتجربة جافة",
    titleEn:
      "BigQuery: serverless analytical warehouse, partitioning, clustering, scan cost, and dry runs",
    summaryAr:
      "تحلل بيانات متجر سند في BigQuery: مجموعات وجداول مقسمة مجمعة واستعلامات SQL وتجربة جافة تقدّر مسحًا وجداول مجمعة وصلاحيات، بكلفة مرئية قبل تشغيل.",
    summaryEn:
      "You analyze Sanad Store data in BigQuery: datasets, partitioned and clustered tables, SQL queries, dry runs estimating scan, aggregate tables, and permissions, with visible cost before execution.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/bigquery/docs",
    prerequisitesAr: [
      "الدرس السابق: Pub/Sub: موضوعات واشتراكات وإقرار ومهلة ورسائل ميتة وتسليم مرة على الأقل.",
      "SQL وبحيرة وكلفة مسح وتقسيم.",
    ],
    prerequisitesEn: [
      "Previous lesson: Pub/Sub: topics, subscriptions, acknowledgement, deadlines, dead letters, and at-least-once delivery.",
      "SQL, lakehouse, scan cost, partitioning.",
    ],
    objectivesAr: [
      "إنشاء مجموعة وجدول مقسم مجمع بمنطقة.",
      "تحميل واستعلام SQL تحليلي بنوافذ وتجميع.",
      "تجربة جافة تقدّر مسحًا قبل دفع.",
      "جدول مجمع مجدول لتقارير شائعة.",
      "صلاحيات مجموعة وجدول وعرض مصرح.",
    ],
    objectivesEn: [
      "Create dataset and partitioned clustered table by location.",
      "Load and query analytical SQL with windows and aggregation.",
      "Dry run estimating scan before paying.",
      "Scheduled aggregate table for common reports.",
      "Dataset, table, and authorized-view permissions.",
    ],
    explanationAr: [
      "BigQuery مستودع تحليلي بلا خادم: تخزن جداول عمودية وتستعلم SQL بقوة موزعة تدفع مسحًا أو خانات حساب بحسب نموذج. لا عنقود تديره؛ تصميم تقسيم وتجميع واستعلام يحدد سرعة وفاتورة.",
      "تقسيم بتاريخ يقلم أيامًا بمرشح، وتجميع بمفاتيح استعلام كمدينة وفئة يرتب داخل قسم لتخطي كتل. جدول بلا تقسيم يستعلم يومًا بمسح سنوات كلفة تصميم لا قدر سحابة.",
      "تجربة جافة (Dry Run) تقدّر بايتات مسح قبل تشغيل فتقرر بوعي، وحد مسح أقصى لاستعلام يحمي من خطأ يمسح TB. كلفة مرئية قبل تنفيذ عادة مستودع مسؤول.",
      "عرض مصرح (Authorized View) يشارك نتيجة مجمعة مقنعة بلا منح جدول خام، وصلاحيات مجموعة وجدول بأقل امتياز. تحليل واسع لا يعني خام شخصي واسع.",
    ],
    explanationEn: [
      "BigQuery is a serverless analytical warehouse: columnar tables queried with SQL on distributed power, paying scan or compute slots by model. No cluster to manage; partitioning, clustering, and query design determine speed and bill.",
      "Date partitioning prunes days by filter; clustering by query keys like city and category orders within partitions to skip blocks. An unpartitioned table querying one day scanning years is design cost, not cloud fate.",
      "A dry run estimates bytes scanned before execution so you decide consciously; a maximum-bytes-billed cap protects against a TB-scanning mistake. Visible cost before execution is a responsible warehouse habit.",
      "An authorized view shares a masked aggregate result without granting the raw table; dataset and table permissions least-privilege. Broad analytics doesn't mean broad personal raw access.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — استعلام يوم مقسم",
          en: "Start here: an easy example first—partitioned day query",
        },
        paragraphs: {
          ar: [
            "استعلم إيراد فئات يوم واحد من جدول مقسم ولاحظ مسحًا صغيرًا بتجربة جافة أولًا.",
            "احذف مرشح تاريخ بتجربة جافة فقط وقارن تقدير مسح بلا دفع تشغيل كامل.",
          ],
          en: [
            "Query one day's category revenue from a partitioned table, noticing small scan via dry run first.",
            "Remove the date filter in dry run only and compare scan estimate without paying full execution.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT category, SUM(amount) AS revenue, COUNT(*) AS orders\nFROM `sanad-store-demo.marts.fact_sales`\nWHERE sale_date = DATE '2026-12-27'\nGROUP BY category ORDER BY revenue DESC;",
          explanation: {
            ar: "(1) إيراد وطلبات بحسب فئة. (2) جدول مستودع بمشروع ومجموعة marts. (3) مرشح قسم تاريخ يقلم مسحًا وكلفة. (4) تجميع وترتيب إيراد. تجربة جافة قبلها تقدّر بايتات.",
            en: "(1) Revenue and orders by category. (2) Warehouse table by project and marts dataset. (3) Date partition filter prunes scan and cost. (4) Aggregate and rank revenue. Dry run before estimates bytes.",
          },
          expectedOutput:
            "books 12500.00 (420 orders); phones 9800.50 (310 orders); dry-run scan 38 MB",
        },
        table: {
          title: {
            ar: "قرار: استعلام مباشر أم مجمع أم عرض؟",
            en: "Decision: direct query, aggregate, or view?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سؤال استكشافي مرة",
                "مباشر مقسم بتجربة جافة",
                "كلفة مرئية قبل دفع",
              ],
              cellsEn: [
                "One-off exploratory question",
                "Direct partitioned with dry run",
                "Visible cost before paying",
              ],
            },
            {
              cellsAr: [
                "تقرير يومي متكرر",
                "جدول مجمع مجدول",
                "لا مسح حقيقة متكرر",
              ],
              cellsEn: [
                "Repeated daily report",
                "Scheduled aggregate table",
                "No repeated fact scan",
              ],
            },
            {
              cellsAr: [
                "مشاركة مدينة وإيراد لفريق",
                "عرض مصرح مقنع",
                "بلا منح خام عميل",
              ],
              cellsEn: [
                "Share city/revenue with team",
                "Authorized masked view",
                "No customer raw grant",
              ],
            },
            {
              cellsAr: [
                "استعلام فريق بلا حد مسح",
                "حد بايتات قصوى",
                "حماية فاتورة خطأ ضخم",
              ],
              cellsEn: [
                "Team query without scan cap",
                "Maximum bytes billed cap",
                "Protect against huge-mistake bill",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جدول مقسم مجمع وتحميل",
          en: "Partitioned clustered table and loading",
        },
        paragraphs: {
          ar: [
            "أنشئ حقيقة مبيعات مقسمة بتاريخ مجمعة بفئة ومدينة من استعلامات حقيقية، وحمّل من دلو Parquet أو بث بحسب حداثة.",
            "انتهاء قسم باحتفاظ معلن يحذف قديمًا آليًا بسياسة لا نسيان.",
          ],
          en: [
            "Create sales fact partitioned by date, clustered by category and city from real queries; load from bucket Parquet or streaming by freshness need.",
            "Partition expiry by declared retention auto-deletes old data by policy, not forgetting.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE `sanad-store-demo.marts.fact_sales`\nPARTITION BY sale_date\nCLUSTER BY category, city\nAS SELECT * FROM `sanad-store-demo.staging.sales`;",
          explanation: {
            ar: "(1) جدول حقيقة بمجموعة marts. (2) تقسيم بتاريخ بيع لتقليم يومي. (3) تجميع بفئة ومدينة مفاتيح استعلام شائعة. (4) بناء من مرحلي منظم. تصميم فيزيائي يخدم أسئلة حقيقية.",
            en: "(1) Fact table in marts dataset. (2) Partition by sale date for daily pruning. (3) Cluster by category and city, common query keys. (4) Build from organized staging. Physical design serving real questions.",
          },
          expectedOutput:
            "fact_sales created partitioned by sale_date, clustered by category, city",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: SELECT * بلا مرشح قسم فاتورة",
            en: "Warning: SELECT * without partition filter is a bill",
          },
          body: {
            ar: "مسح أعمدة وسنوات بلا حاجة يدفع بايتات؛ أعمدة صريحة ومرشح قسم وتجربة جافة وحد مسح عادات قبل تشغيل.",
            en: "Scanning unneeded columns and years pays bytes; explicit columns, partition filter, dry run, and scan cap are pre-execution habits.",
          },
        },
      },
      {
        title: {
          ar: "جدول مجمع مجدول وعرض مصرح",
          en: "Scheduled aggregate and authorized view",
        },
        paragraphs: {
          ar: [
            "استعلام مجدول يبني مجمعًا يوميًا لتقارير، وعرض مصرح يشارك مدينة وإيرادًا بلا خام عميل. سرعة وكلفة وخصوصية معًا.",
            "حد مسح أقصى على استعلامات فريق يحمي فاتورة خطأ واحد ضخم.",
          ],
          en: [
            "Scheduled query builds a daily aggregate for reports; authorized view shares city and revenue without customer raw. Speed, cost, privacy together.",
            "Maximum bytes billed on team queries protects against one huge mistake's bill.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE OR REPLACE TABLE `sanad-store-demo.marts.agg_daily_category`\nPARTITION BY sale_date AS\nSELECT sale_date, category, SUM(amount) AS revenue\nFROM `sanad-store-demo.marts.fact_sales`\nGROUP BY sale_date, category;",
          explanation: {
            ar: "(1) جدول مجمع يومي يستبدل أو يبنى مجدولًا. (2) مقسم بتاريخ لتقليم تقرير. (3-5) تجميع فئة من حقيقة مرة بدل مسح متكرر لكل تقرير. حبيبية معلنة يوم وفئة.",
            en: "(1) Daily aggregate table replaced or built on schedule. (2) Date-partitioned for report pruning. (3-5) Category aggregation from fact once instead of repeated scan per report. Declared day-category grain.",
          },
          expectedOutput:
            "agg_daily_category built; reports read aggregate not fact",
        },
      },
      {
        title: {
          ar: "استعلام تحليلي بكلفة مسح وتقسيم يقللها",
          en: "Analytical query with scan cost and partitioning reducing it",
        },
        paragraphs: {
          ar: [
            "BigQuery مستودع تحليلي بلا خادم يستعلم SQL على بيانات ضخمة، وكلفة غالبًا بحجم بيانات ممسوحة. تقسيم جدول بتاريخ وتجميع بمفاتيح متكررة يقللان مسحًا، واختيار أعمدة لازمة لا نجمة شاملة. في الكود استعلام مبيعات شهر بتقسيم وتجربة جافة تقدّر مسحًا قبل تشغيل؛ تجربة جافة عادة مهنية تمنع فاتورة استعلام مفاجئة. وجداول خارجية ومواد مجمعة لاستعلامات متكررة.",
            "ونموذج بيانات تحليلي نجمي أو مسطح بحسب استعلام، لا نسخ نموذج معاملات كما هو دائمًا. وصلاحيات مجموعات بيانات وصفوف وأعمدة حساسة، وسجل استعلامات وتدقيق. وحدود كلفة مشروع واستعلام تحمي ميزانية. BigQuery لقرارات تحليل وتقارير واسعة، لا معاملات تطبيق منخفضة زمن بآلاف كتابات صغيرة.",
          ],
          en: [
            "BigQuery is a serverless analytical warehouse querying SQL over huge data, with cost often by scanned data volume. Partitioning a table by date and clustering by repeated keys reduce scanning, and selecting needed columns, not a blanket star. In the code, a month-sales query with partition and a dry run estimating scan before execution; a dry run is a professional habit preventing a surprise query bill. External tables and materialized aggregates for repeated queries.",
            "An analytical data model, star or flat by query, not copying a transaction model as-is always. Dataset, row, and sensitive-column permissions, and query logging and audit. Project and query cost limits protect budget. BigQuery is for wide analysis and reporting decisions, not low-latency application transactions with thousands of small writes.",
          ],
        },
        code: {
          language: "sql",
          snippet: "-- dry run first: estimate bytes scanned before paying\nSELECT DATE(created_at) AS day, SUM(amount) AS revenue\nFROM `my-store-prod.sales.orders`\nWHERE DATE(created_at) BETWEEN '2026-12-01' AND '2026-12-31'\nGROUP BY day\nORDER BY day;",
          explanation: {
            ar: "استعلام شهر بأعمدة لازمة وشرط تاريخ يستغل تقسيمًا فيقلل مسحًا وكلفة، وتجربة جافة تسبق تشغيلًا.",
            en: "A month query with needed columns and a date condition exploits partitioning reducing scan and cost, with a dry run before execution.",
          },
          expectedOutput: "day | revenue rows for December, scanned bytes estimated first",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدول ضخم بلا تقسيم",
          en: "Mistake: huge table without partitioning",
        },
        body: {
          ar: "استعلام يوم يمسح سنوات؛ تقسيم تاريخ ومرشح مباشر وتجميع مفاتيح.",
          en: "Day query scans years; date partition, direct filter, key clustering.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل غالٍ بلا تجربة جافة",
          en: "Mistake: expensive run without dry run",
        },
        body: {
          ar: "فاتورة مفاجأة بخطأ مرشح؛ تقدير مسح وحد بايتات قبل تنفيذ.",
          en: "Surprise bill from filter mistake; scan estimate and byte cap before execution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منح خام لمشاركة مجمع",
          en: "Mistake: granting raw to share an aggregate",
        },
        body: {
          ar: "خصوصية تنكشف بلا حاجة؛ عرض مصرح مقنع بأقل امتياز.",
          en: "Privacy exposed needlessly; authorized masked view least-privilege.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقسيم وتجربة جافة",
          en: "Exercise: partition and dry run",
        },
        prompt: {
          ar: "أنشئ جدولًا مقسمًا مجمعًا وقارن تجربة جافة بمرشح يوم وبدونه ووثق مسحين.",
          en: "Create a partitioned clustered table; compare dry run with and without day filter; document both scans.",
        },
        requirements: {
          ar: ["تقديران قبل تشغيل كامل.", "مرشح قسم مباشر."],
          en: ["Two estimates before full run.", "Direct partition filter."],
        },
        hint: {
          ar: "bq query --dry_run أو واجهة BigQuery.",
          en: "bq query --dry_run or BigQuery UI.",
        },
        solution: {
          language: "bash",
          code: "bq query --dry_run --use_legacy_sql=false 'SELECT category, SUM(amount) FROM `sanad-store-demo.marts.fact_sales` WHERE sale_date = DATE \"2026-12-27\" GROUP BY category'",
          explanation: {
            ar: "مسح مقدر برقم قرار تشغيل واعٍ بالكلفة.",
            en: "Estimated scan in numbers: cost-conscious execution decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مجمع وعرض مصرح",
          en: "Exercise: aggregate and authorized view",
        },
        prompt: {
          ar: "ابنِ مجمعًا يوميًا وعرضًا مصرحًا مدينة وإيرادًا وامنح فريقًا عرضًا لا خامًا واختبر رفض خام.",
          en: "Build daily aggregate and authorized city-revenue view; grant team the view not raw; test raw denial.",
        },
        requirements: {
          ar: ["حبيبية مجمع معلنة.", "رفض خام مثبت."],
          en: ["Declared aggregate grain.", "Proven raw denial."],
        },
        hint: {
          ar: "عرض مصرح يصل مصدرًا بصلاحية عرض لا قارئ.",
          en: "Authorized view accesses source by view permission, not reader.",
        },
        solution: {
          language: "sql",
          code: "CREATE VIEW `sanad-store-demo.marts.city_revenue` AS SELECT city, SUM(amount) AS revenue FROM `sanad-store-demo.marts.fact_sales` GROUP BY city;",
          explanation: {
            ar: "مشاركة مجمعة بلا كشف عميل خام.",
            en: "Aggregate sharing without exposing customer raw.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BigQuery مستودع عمودي بلا خادم بمسح محسوب.",
      "تقسيم تاريخ وتجميع مفاتيح يقلم ويخطي كتلًا.",
      "تجربة جافة وحد مسح قبل تشغيل غالٍ.",
      "مجمع مجدول لتقرير متكرر لا مسح حقيقة.",
      "عرض مصرح يشارك مجمعًا بلا خام.",
    ],
    takeawaysEn: [
      "BigQuery: serverless columnar warehouse, measured scan.",
      "Date partitioning and key clustering prune and skip blocks.",
      "Dry run and scan cap before expensive execution.",
      "Scheduled aggregate for repeated reports, not fact scans.",
      "Authorized view shares aggregate without raw.",
    ],
    glossary: [
      {
        term: "BigQuery",
        termAr: "مستودع تحليلي",
        definition: {
          ar: "SQL عمودي بلا خادم بمسح أو خانات حساب.",
          en: "Serverless columnar SQL by scan or compute slots.",
        },
      },
      {
        term: "Dataset",
        termAr: "مجموعة بيانات",
        definition: {
          ar: "حاوية جداول وصلاحيات ومنطقة في BigQuery.",
          en: "Container of tables, permissions, location in BigQuery.",
        },
      },
      {
        term: "Dry run",
        termAr: "تجربة جافة",
        definition: {
          ar: "تقدير مسح استعلام بلا تنفيذ أو دفع كامل.",
          en: "Estimating query scan without execution or full payment.",
        },
      },
      {
        term: "Clustering",
        termAr: "تجميع وترتيب",
        definition: {
          ar: "ترتيب داخل قسم بمفاتيح لتخطي كتل.",
          en: "Ordering within partition by keys to skip blocks.",
        },
      },
      {
        term: "Authorized view",
        termAr: "عرض مصرح",
        definition: {
          ar: "مشاركة نتيجة بلا منح جدول مصدر خام.",
          en: "Sharing result without granting raw source table.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Google Cloud demo: BigQuery\nSELECT category, SUM(amount) AS revenue\nFROM `sanad-store-demo.marts.fact_sales`\nWHERE sale_date = DATE '2026-12-27'\nGROUP BY category ORDER BY revenue DESC;",
    quiz: [
      {
        questionAr: "استعلام يوم يمسح ثلاث سنوات وفاتورة ضخمة. الإصلاح؟",
        questionEn: "Day query scans three years, huge bill. Fix?",
        optionsAr: [
          "تقسيم تاريخ ومرشح مباشر وتجربة جافة وحد مسح",
          "SELECT * أسرع",
          "جدول أكبر",
          "حذف تاريخ بلا سياسة",
        ],
        optionsEn: [
          "Date partition, direct filter, dry run, scan cap",
          "Faster SELECT *",
          "Bigger table",
          "Delete history without policy",
        ],
        answer: 0,
        explanationAr: "تقليم وكلفة مرئية قبل تنفيذ يمنعان مسحًا عبثيًا.",
        explanationEn:
          "Pruning and visible cost before execution prevent wasteful scanning.",
      },
      {
        questionAr: "تقرير نفسه يمسح حقيقة كل ساعة. بنية أرشد؟",
        questionEn: "Same report scans fact hourly. Wiser structure?",
        optionsAr: [
          "مسح أسرع بشعار",
          "جدول مجمع مجدول بحبيبية تقرير",
          "نسخ حقيقة",
          "حذف تقرير",
        ],
        optionsEn: [
          "Faster scan by slogan",
          "Scheduled aggregate table at report grain",
          "Copy fact",
          "Delete report",
        ],
        answer: 1,
        explanationAr: "تجميع مسبق يستبدل مسحًا متكررًا بقراءة صغيرة.",
        explanationEn:
          "Pre-aggregation replaces repeated scanning with small reads.",
      },
      {
        questionAr: "مشاركة إيراد مدينة لفريق بلا عميل خام. الأداة؟",
        questionEn: "Share city revenue with team without customer raw. Tool?",
        optionsAr: [
          "منح جدول خام",
          "نسخة بريد",
          "عرض مصرح مقنع بأقل امتياز",
          "صلاحية Owner",
        ],
        optionsEn: [
          "Grant raw table",
          "Email copy",
          "Authorized masked view least-privilege",
          "Owner permission",
        ],
        answer: 2,
        explanationAr: "نتيجة مشتركة لا مصدر حساس مكشوف.",
        explanationEn: "Shared result, not exposed sensitive source.",
      },
      {
        questionAr: "قبل استعلام استكشافي مجهول كلفة. عادة؟",
        questionEn: "Before an exploratory query of unknown cost. Habit?",
        optionsAr: [
          "تشغيل واكتشاف فاتورة",
          "SELECT * شامل",
          "بلا مرشح قسم",
          "تجربة جافة تقدّر مسحًا وحد بايتات قصوى",
        ],
        optionsEn: [
          "Run and discover bill",
          "Comprehensive SELECT *",
          "No partition filter",
          "Dry run estimating scan and maximum bytes cap",
        ],
        answer: 3,
        explanationAr: "كلفة مرئية وحد حماية قبل تنفيذ.",
        explanationEn: "Visible cost and protective cap before execution.",
      },
    ],
  },
];
