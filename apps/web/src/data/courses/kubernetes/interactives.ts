import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Kubernetes lesson, keyed by course/lesson. */
export const kubernetesLessonInteractives: Record<string, LessonInteractive> = {
  "kubernetes/containers-why-kubernetes": {
    title: {
      ar: "محاكاة: رحلة الصندوق من القالب إلى التشغيل",
      en: "Simulation: The box journey from mold to running",
    },
    intro: {
      ar: "تتبّع صورة تُسحب من السجل وتصبح حاوية تعمل، ثم اسأل: من يراقبها إن سقطت؟",
      en: "Follow an image pulled from the registry becoming a running container, then ask: who watches it if it falls?",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "السجل (Registry)",
          en: "Registry",
        },
        role: {
          ar: "مخزن الصور",
          en: "Image warehouse",
        },
        detail: {
          ar: "يحفظ قوالب الصور بإصداراتها لتسحبها الفرق.",
          en: "Stores image templates with versions for teams to pull.",
        },
        examples: ["Docker Hub", "nginx:1.27"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الصورة (Image)",
          en: "Image",
        },
        role: {
          ar: "قالب جامد",
          en: "Frozen mold",
        },
        detail: {
          ar: "برنامج ومكتباته مجمّدة في قالب لا يتغير.",
          en: "Program and libraries frozen in an unchanging template.",
        },
        examples: ["hello-world"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "الحاوية (Container)",
          en: "Container",
        },
        role: {
          ar: "نسخة تعمل",
          en: "Running copy",
        },
        detail: {
          ar: "عملية معزولة تشارك نواة المضيف وتبدأ في ثوانٍ.",
          en: "Isolated process sharing the host kernel, starting in seconds.",
        },
        examples: ["docker run"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "المنسّق (Orchestrator)",
          en: "Orchestrator",
        },
        role: {
          ar: "حارس الحالة المطلوبة",
          en: "Desired-state guardian",
        },
        detail: {
          ar: "يراقب النسخ ويعيد ما سقط ويضيف عند الحمل.",
          en: "Watches copies, restarts the fallen, adds under load.",
        },
        examples: ["Kubernetes", "replicas: 3"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السحب",
          en: "1 · Pull",
        },
        body: {
          ar: "تُسحب الصورة من السجل إلى الجهاز.",
          en: "The image is pulled from the registry to the machine.",
        },
        nodeIndex: 0,
        payload: "pull nginx:1.27",
      },
      {
        title: {
          ar: "2 · الصنع",
          en: "2 · Create",
        },
        body: {
          ar: "تُصنع حاوية من القالب.",
          en: "A container is created from the mold.",
        },
        nodeIndex: 1,
        payload: "docker run",
      },
      {
        title: {
          ar: "3 · التشغيل",
          en: "3 · Run",
        },
        body: {
          ar: "الحاوية تعمل وتخدم الطلبات.",
          en: "The container runs and serves requests.",
        },
        nodeIndex: 2,
        payload: "Up 2 hours",
      },
      {
        title: {
          ar: "4 · الحراسة",
          en: "4 · Guard",
        },
        body: {
          ar: "المنسّق يراقب: إن سقطت نسخة صنع غيرها.",
          en: "The orchestrator watches: if a copy falls it makes another.",
        },
        nodeIndex: 3,
        payload: "replicas: 3",
      },
    ],
  },
  "kubernetes/install-local-cluster-kubectl": {
    title: {
      ar: "محاكاة: من جهازك إلى العنقود",
      en: "Simulation: From your machine to the cluster",
    },
    intro: {
      ar: "تتبّع أمرك من kubectl عبر السياق إلى العقدة الجاهزة.",
      en: "Follow your command from kubectl through the context to the ready node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "جهازك",
          en: "Your machine",
        },
        role: {
          ar: "مكان العمل",
          en: "Workspace",
        },
        detail: {
          ar: "عليه Docker وkind وkubectl وملفاتك.",
          en: "Hosts Docker, kind, kubectl, and your files.",
        },
        examples: ["kind", "kubectl"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "kubectl",
          en: "kubectl",
        },
        role: {
          ar: "الرسول",
          en: "Messenger",
        },
        detail: {
          ar: "يرسل أوامرك ويعرض الردود.",
          en: "Sends your commands, shows replies.",
        },
        examples: ["get nodes"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "السياق (Context)",
          en: "Context",
        },
        role: {
          ar: "العنوان والهوية",
          en: "Address and identity",
        },
        detail: {
          ar: "يحدد أي عنقود تتكلم معه وبأي هوية.",
          en: "Decides which cluster you talk to and as whom.",
        },
        examples: ["kind-sanad"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "العقدة (Node)",
          en: "Node",
        },
        role: {
          ar: "جهاز العنقود",
          en: "Cluster machine",
        },
        detail: {
          ar: "تستقبل العمل عندما تكون Ready.",
          en: "Accepts work when Ready.",
        },
        examples: ["sanad-control-plane"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الإنشاء",
          en: "1 · Create",
        },
        body: {
          ar: "kind يصنع عنقودًا داخل حاوية.",
          en: "kind builds a cluster inside a container.",
        },
        nodeIndex: 0,
        payload: "kind create cluster",
      },
      {
        title: {
          ar: "2 · الضبط",
          en: "2 · Configure",
        },
        body: {
          ar: "يُكتب السياق في ملف الإعدادات.",
          en: "The context is written to kubeconfig.",
        },
        nodeIndex: 1,
        payload: "kind-sanad",
      },
      {
        title: {
          ar: "3 · السؤال",
          en: "3 · Ask",
        },
        body: {
          ar: "kubectl يسأل عن العقد.",
          en: "kubectl asks about nodes.",
        },
        nodeIndex: 2,
        payload: "kubectl get nodes",
      },
      {
        title: {
          ar: "4 · الجاهزية",
          en: "4 · Ready",
        },
        body: {
          ar: "العقدة Ready تستقبل عملك.",
          en: "The Ready node accepts your work.",
        },
        nodeIndex: 3,
        payload: "Ready",
      },
    ],
  },
  "kubernetes/architecture-control-worker": {
    title: {
      ar: "محاكاة: المكتب والسائقون",
      en: "Simulation: The office and the drivers",
    },
    intro: {
      ar: "تتبّع طلبًا من الباب إلى الدفتر إلى المجدوِل إلى kubelet.",
      en: "Follow a request from the door to the ledger to the scheduler to kubelet.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "API Server",
          en: "API Server",
        },
        role: {
          ar: "الباب الوحيد",
          en: "The only door",
        },
        detail: {
          ar: "يتحقق من الهوية والصلاحية ويستقبل كل الطلبات.",
          en: "Checks identity and permission, receives all requests.",
        },
        examples: ["kubectl → API"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "etcd",
          en: "etcd",
        },
        role: {
          ar: "دفتر الحالة",
          en: "State ledger",
        },
        detail: {
          ar: "يحفظ المطلوب والواقع لكل شيء.",
          en: "Stores desired and actual for everything.",
        },
        examples: ["desired: 3"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "Scheduler",
          en: "Scheduler",
        },
        role: {
          ar: "يختار العقدة",
          en: "Picks the node",
        },
        detail: {
          ar: "يوازن الموارد والقواعد لاختيار مكان العمل.",
          en: "Balances resources and rules to place work.",
        },
        examples: ["node: sanad-1"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "kubelet",
          en: "kubelet",
        },
        role: {
          ar: "مشرف العقدة",
          en: "Node supervisor",
        },
        detail: {
          ar: "يشغّل الحاويات ويراقب صحتها ويبلغ.",
          en: "Runs containers, watches health, reports.",
        },
        examples: ["Running"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الطلب",
          en: "1 · Request",
        },
        body: {
          ar: "طلبك يدخل من الباب الوحيد.",
          en: "Your request enters through the only door.",
        },
        nodeIndex: 0,
        payload: "apply",
      },
      {
        title: {
          ar: "2 · الحفظ",
          en: "2 · Store",
        },
        body: {
          ar: "يُحفظ المطلوب في الدفتر.",
          en: "Desired state is saved in the ledger.",
        },
        nodeIndex: 1,
        payload: "desired: 3",
      },
      {
        title: {
          ar: "3 · الاختيار",
          en: "3 · Schedule",
        },
        body: {
          ar: "المجدوِل يختار عقدة مناسبة.",
          en: "The scheduler picks a fitting node.",
        },
        nodeIndex: 2,
        payload: "sanad-1",
      },
      {
        title: {
          ar: "4 · التنفيذ",
          en: "4 · Run",
        },
        body: {
          ar: "kubelet يشغّل ويبلغ عن الصحة.",
          en: "kubelet runs it and reports health.",
        },
        nodeIndex: 3,
        payload: "Running",
      },
    ],
  },
  "kubernetes/first-pod-yaml": {
    title: {
      ar: "محاكاة: غرفة تشغيل واحدة",
      en: "Simulation: One running room",
    },
    intro: {
      ar: "تتبّع ملف YAML يصبح Pod يعمل ويخدم صفحة.",
      en: "Follow a YAML file becoming a running Pod serving a page.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "ملف YAML",
          en: "YAML file",
        },
        role: {
          ar: "الوصف المحفوظ",
          en: "Saved description",
        },
        detail: {
          ar: "الأصل القابل لإعادة الصنع في مستودعك.",
          en: "The recreatable source in your repository.",
        },
        examples: ["pod.yaml"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "apply",
          en: "apply",
        },
        role: {
          ar: "جعل الواقع يطابق",
          en: "Make reality match",
        },
        detail: {
          ar: "يرسل الوصف إلى API Server.",
          en: "Sends the description to the API server.",
        },
        examples: ["kubectl apply -f"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "Pod",
          en: "Pod",
        },
        role: {
          ar: "غرفة التشغيل",
          en: "Running room",
        },
        detail: {
          ar: "تحمل الحاوية وتشاركها الشبكة.",
          en: "Holds the container and shares its network.",
        },
        examples: ["store-web", "Running"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "الحاوية",
          en: "Container",
        },
        role: {
          ar: "البرنامج العامل",
          en: "Running program",
        },
        detail: {
          ar: "nginx يستمع على المنفذ 80.",
          en: "nginx listening on port 80.",
        },
        examples: ["nginx:1.27-alpine", ":80"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الوصف",
          en: "1 · Describe",
        },
        body: {
          ar: "تكتب الغرفة في ملف YAML.",
          en: "You write the room in a YAML file.",
        },
        nodeIndex: 0,
        payload: "kind: Pod",
      },
      {
        title: {
          ar: "2 · التطبيق",
          en: "2 · Apply",
        },
        body: {
          ar: "apply يرسل الوصف للعنقود.",
          en: "apply sends the description to the cluster.",
        },
        nodeIndex: 1,
        payload: "pod/store-web created",
      },
      {
        title: {
          ar: "3 · التشغيل",
          en: "3 · Run",
        },
        body: {
          ar: "الحاوية تعمل داخل Pod.",
          en: "The container runs inside the Pod.",
        },
        nodeIndex: 2,
        payload: "Running",
      },
      {
        title: {
          ar: "4 · الخدمة",
          en: "4 · Serve",
        },
        body: {
          ar: "تطلب الصفحة عبر منفذ مؤقت.",
          en: "You fetch the page via a temporary port.",
        },
        nodeIndex: 3,
        payload: "Welcome to nginx!",
      },
    ],
  },
  "kubernetes/kubectl-namespaces-labels": {
    title: {
      ar: "محاكاة: غرف وملصقات ومجموعات",
      en: "Simulation: Rooms, stickers, and sets",
    },
    intro: {
      ar: "تتبّع كائنًا موسومًا داخل غرفته يُختار بمحدد واحد.",
      en: "Follow a labeled object inside its room chosen by one selector.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "العنقود",
          en: "Cluster",
        },
        role: {
          ar: "المبنى كله",
          en: "The whole building",
        },
        detail: {
          ar: "يضم غرفًا كثيرة لفرق ومشاريع.",
          en: "Holds many rooms for teams and projects.",
        },
        examples: ["kind-sanad"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "مساحة sanad",
          en: "sanad namespace",
        },
        role: {
          ar: "غرفتك",
          en: "Your room",
        },
        detail: {
          ar: "تفصل أسماءك وصلاحياتك وحدودك.",
          en: "Separates your names, permissions, limits.",
        },
        examples: ["-n sanad"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "Pod موسوم",
          en: "Labeled Pod",
        },
        role: {
          ar: "كائن بملصقات",
          en: "Object with stickers",
        },
        detail: {
          ar: "app=store وtier=web وenv=dev.",
          en: "app=store, tier=web, env=dev.",
        },
        examples: ["app=store"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "المحدد",
          en: "Selector",
        },
        role: {
          ar: "سؤال الاختيار",
          en: "Selection question",
        },
        detail: {
          ar: "يختار المجموعة بأمر واحد.",
          en: "Chooses the set in one command.",
        },
        examples: ["-l app=store"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الغرفة",
          en: "1 · Room",
        },
        body: {
          ar: "تنشئ مساحتك وتجعلها افتراضية.",
          en: "You create your namespace and default it.",
        },
        nodeIndex: 0,
        payload: "namespace/sanad created",
      },
      {
        title: {
          ar: "2 · الوسم",
          en: "2 · Label",
        },
        body: {
          ar: "تلصق app وtier وenv على الكائن.",
          en: "You stick app, tier, env on the object.",
        },
        nodeIndex: 1,
        payload: "app=store",
      },
      {
        title: {
          ar: "3 · الاختيار",
          en: "3 · Select",
        },
        body: {
          ar: "المحدد يجمع المطابقين.",
          en: "The selector gathers matches.",
        },
        nodeIndex: 2,
        payload: "-l app=store",
      },
      {
        title: {
          ar: "4 · العمل الجماعي",
          en: "4 · Bulk action",
        },
        body: {
          ar: "عرض أو حذف للمجموعة كلها بأمان.",
          en: "List or delete the whole set safely.",
        },
        nodeIndex: 3,
        payload: "pod deleted",
      },
    ],
  },
  "kubernetes/deployments-replicas-rollouts": {
    title: {
      ar: "محاكاة: المدير والمساعد والغرف",
      en: "Simulation: Manager, assistant, and rooms",
    },
    intro: {
      ar: "تتبّع نسخة تسقط فيصنع الحارس بديلها، وتحديثًا ينتشر تدريجيًا.",
      en: "Follow a falling copy replaced by the guardian and an update rolling gradually.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "Deployment",
          en: "Deployment",
        },
        role: {
          ar: "مدير الخدمة",
          en: "Service manager",
        },
        detail: {
          ar: "يقرر الإصدار وعدد النسخ المطلوب.",
          en: "Decides version and desired copy count.",
        },
        examples: ["replicas: 3"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "ReplicaSet",
          en: "ReplicaSet",
        },
        role: {
          ar: "عدّاد النسخ",
          en: "Copy counter",
        },
        detail: {
          ar: "يصنع الناقص ويحذف الزائد.",
          en: "Makes the missing, removes excess.",
        },
        examples: ["3/3"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "Pods",
          en: "Pods",
        },
        role: {
          ar: "الغرف العاملة",
          en: "Running rooms",
        },
        detail: {
          ar: "نسخ متطابقة تخدم الطلبات.",
          en: "Identical copies serving requests.",
        },
        examples: ["store-web-…-abc12"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "تاريخ الإصدارات",
          en: "Revision history",
        },
        role: {
          ar: "خطة النجاة",
          en: "Rescue plan",
        },
        detail: {
          ar: "يحفظ الوصف السابق للتراجع السريع.",
          en: "Saves prior description for fast rollback.",
        },
        examples: ["rollout undo"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الوصف",
          en: "1 · Describe",
        },
        body: {
          ar: "ثلاث نسخ من قالب واحد.",
          en: "Three copies of one template.",
        },
        nodeIndex: 0,
        payload: "replicas: 3",
      },
      {
        title: {
          ar: "2 · الحراسة",
          en: "2 · Guard",
        },
        body: {
          ar: "سقطت نسخة فصُنع بديل.",
          en: "A copy fell, a replacement was made.",
        },
        nodeIndex: 1,
        payload: "3/3",
      },
      {
        title: {
          ar: "3 · التحديث",
          en: "3 · Roll",
        },
        body: {
          ar: "استبدال تدريجي بلا توقف.",
          en: "Gradual replacement, no downtime.",
        },
        nodeIndex: 2,
        payload: "rolling update",
      },
      {
        title: {
          ar: "4 · التراجع",
          en: "4 · Roll back",
        },
        body: {
          ar: "عودة للإصدار السابق عند الحاجة.",
          en: "Return to previous version when needed.",
        },
        nodeIndex: 3,
        payload: "rollout undo",
      },
    ],
  },
  "kubernetes/services-dns-discovery": {
    title: {
      ar: "محاكاة: باب ثابت ونسخ متبدلة",
      en: "Simulation: A stable door, rotating copies",
    },
    intro: {
      ar: "تتبّع طلبًا بالاسم يوزع على نسخة سليمة خلف الخدمة.",
      en: "Follow a by-name request spread to a healthy copy behind the service.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المنادي",
          en: "Caller",
        },
        role: {
          ar: "خدمة أو زائر",
          en: "Service or visitor",
        },
        detail: {
          ar: "ينادي الاسم الثابت لا عنوان نسخة.",
          en: "Calls the stable name, not a copy address.",
        },
        examples: ["http://store-web"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "DNS الداخلي",
          en: "Internal DNS",
        },
        role: {
          ar: "مترجم الأسماء",
          en: "Name translator",
        },
        detail: {
          ar: "يحوّل الاسم إلى عنوان الخدمة.",
          en: "Turns the name into the service address.",
        },
        examples: ["store-web.sanad"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "الخدمة",
          en: "Service",
        },
        role: {
          ar: "واجهة ثابتة",
          en: "Stable front",
        },
        detail: {
          ar: "توزع على الأهداف السليمة فقط.",
          en: "Spreads over healthy targets only.",
        },
        examples: ["ClusterIP", "80"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "النسخ",
          en: "Copies",
        },
        role: {
          ar: "أهداف متبدلة",
          en: "Rotating targets",
        },
        detail: {
          ar: "تولد وتموت خلف الواجهة بحرية.",
          en: "Born and die freely behind the front.",
        },
        examples: ["endpoints: 3"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النداء بالاسم",
          en: "1 · Call by name",
        },
        body: {
          ar: "المنادي يعرف الاسم فقط.",
          en: "The caller knows only the name.",
        },
        nodeIndex: 0,
        payload: "store-web",
      },
      {
        title: {
          ar: "2 · الترجمة",
          en: "2 · Resolve",
        },
        body: {
          ar: "DNS يعطي عنوان الخدمة الثابت.",
          en: "DNS gives the stable service address.",
        },
        nodeIndex: 1,
        payload: "10.96.12.34",
      },
      {
        title: {
          ar: "3 · التوزيع",
          en: "3 · Spread",
        },
        body: {
          ar: "الطلب يذهب لنسخة سليمة.",
          en: "The request goes to a healthy copy.",
        },
        nodeIndex: 2,
        payload: "endpoints",
      },
      {
        title: {
          ar: "4 · الرد",
          en: "4 · Reply",
        },
        body: {
          ar: "الصفحة تعود دون معرفة أي نسخة ردّت.",
          en: "The page returns without knowing which copy answered.",
        },
        nodeIndex: 3,
        payload: "Welcome to nginx!",
      },
    ],
  },
  "kubernetes/configmaps-secrets-env": {
    title: {
      ar: "محاكاة: صورة واحدة وإعدادات حولها",
      en: "Simulation: One image, settings around it",
    },
    intro: {
      ar: "تتبّع إعدادًا من صندوقه إلى متغير داخل نسخة عاملة.",
      en: "Follow a setting from its box to a variable inside a running copy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الصورة",
          en: "Image",
        },
        role: {
          ar: "قالب واحد",
          en: "One mold",
        },
        detail: {
          ar: "نفسها في كل البيئات بلا إعدادات مخبوزة.",
          en: "Same in all environments, no baked settings.",
        },
        examples: ["nginx:1.27-alpine"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "ConfigMap",
          en: "ConfigMap",
        },
        role: {
          ar: "إعدادات عادية",
          en: "Ordinary settings",
        },
        detail: {
          ar: "اسم وبيئة ومستوى سجلات.",
          en: "Name, environment, log level.",
        },
        examples: ["APP_ENV=dev"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "Secret",
          en: "Secret",
        },
        role: {
          ar: "قيم حساسة",
          en: "Sensitive values",
        },
        detail: {
          ar: "مفاتيح بصلاحيات ضيقة وتدوير.",
          en: "Keys with tight permissions and rotation.",
        },
        examples: ["API_KEY=•••"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "النسخة",
          en: "Copy",
        },
        role: {
          ar: "تقرأ عند البدء",
          en: "Reads at startup",
        },
        detail: {
          ar: "متغيرات بيئة وملفات محقونة.",
          en: "Injected variables and files.",
        },
        examples: ["printenv APP_ENV"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الفصل",
          en: "1 · Separate",
        },
        body: {
          ar: "الإعدادات خارج الصورة في صناديق.",
          en: "Settings outside the image in boxes.",
        },
        nodeIndex: 0,
        payload: "ConfigMap + Secret",
      },
      {
        title: {
          ar: "2 · الحقن",
          en: "2 · Inject",
        },
        body: {
          ar: "envFrom يحول المفاتيح متغيرات.",
          en: "envFrom turns keys into variables.",
        },
        nodeIndex: 1,
        payload: "envFrom",
      },
      {
        title: {
          ar: "3 · الانتشار",
          en: "3 · Roll",
        },
        body: {
          ar: "نسخ جديدة تقرأ الإعداد الجديد.",
          en: "New copies read the new settings.",
        },
        nodeIndex: 2,
        payload: "rollout status",
      },
      {
        title: {
          ar: "4 · التحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "قراءة متغير بلا كشف سرّ.",
          en: "Read a variable without exposing a secret.",
        },
        nodeIndex: 3,
        payload: "printenv APP_ENV",
      },
    ],
  },
  "kubernetes/probes-resources-limits": {
    title: {
      ar: "محاكاة: حية؟ جاهزة؟ محدودة؟",
      en: "Simulation: Alive? Ready? Bounded?",
    },
    intro: {
      ar: "تتبّع نسخة تُفحص جاهزيتها قبل الزوار وتُحاسب على مواردها.",
      en: "Follow a copy checked for readiness before visitors and bounded in resources.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "kubelet",
          en: "kubelet",
        },
        role: {
          ar: "السائل الدوري",
          en: "Periodic asker",
        },
        detail: {
          ar: "يطرح أسئلة الصحة على الحاوية.",
          en: "Asks the container health questions.",
        },
        examples: ["readiness", "liveness"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الحاوية",
          en: "Container",
        },
        role: {
          ar: "تجيب بصدق",
          en: "Answers honestly",
        },
        detail: {
          ar: "مسار صحي يعكس اتصالها وتهيئتها.",
          en: "A health path reflecting connection and setup.",
        },
        examples: ["GET / 200"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "الخدمة",
          en: "Service",
        },
        role: {
          ar: "بوابة الزوار",
          en: "Visitor gate",
        },
        detail: {
          ar: "توزع على الجاهزة فقط.",
          en: "Spreads only to ready copies.",
        },
        examples: ["endpoints"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "العقدة",
          en: "Node",
        },
        role: {
          ar: "محاسبة الموارد",
          en: "Resource accounting",
        },
        detail: {
          ar: "وعد طلب وسقف حد لكل حاوية.",
          en: "Request promise and limit ceiling per container.",
        },
        examples: ["100m", "256Mi"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البدء",
          en: "1 · Start",
        },
        body: {
          ar: "الحاوية تبدأ وتهيئ اتصالاتها.",
          en: "Container starts and initializes connections.",
        },
        nodeIndex: 0,
        payload: "initialDelay",
      },
      {
        title: {
          ar: "2 · الجاهزية",
          en: "2 · Readiness",
        },
        body: {
          ar: "فحص ناجح يدخلها أهداف الخدمة.",
          en: "Passing check enters it into service targets.",
        },
        nodeIndex: 1,
        payload: "READY 1/1",
      },
      {
        title: {
          ar: "3 · الحياة",
          en: "3 · Liveness",
        },
        body: {
          ar: "فحص متسامح يراقب العلق فقط.",
          en: "Forgiving check watches only for stuckness.",
        },
        nodeIndex: 2,
        payload: "period 10s",
      },
      {
        title: {
          ar: "4 · الحدود",
          en: "4 · Limits",
        },
        body: {
          ar: "معالج يخنق وذاكرة تقتل عند التجاوز.",
          en: "CPU throttles, memory kills on excess.",
        },
        nodeIndex: 3,
        payload: "OOMKilled",
      },
    ],
  },
  "kubernetes/storage-pv-pvc-statefulset": {
    title: {
      ar: "محاكاة: نسخ تموت وبيانات تبقى",
      en: "Simulation: Copies die, data remains",
    },
    intro: {
      ar: "تتبّع مطالبة تصبح قرصًا يُركّب وينجو ببياناته من موت نسخة.",
      en: "Follow a claim becoming a disk that is mounted and survives copy death with its data.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المطالبة PVC",
          en: "PVC claim",
        },
        role: {
          ar: "طلب قرص",
          en: "Disk request",
        },
        detail: {
          ar: "حجم ونمط وفئة في وصفك.",
          en: "Size, mode, and class in your description.",
        },
        examples: ["1Gi", "ReadWriteOnce"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "فئة التخزين",
          en: "StorageClass",
        },
        role: {
          ar: "نوع القرص",
          en: "Disk type",
        },
        detail: {
          ar: "سرعة وثمن وتوفير ديناميكي.",
          en: "Speed, price, dynamic provisioning.",
        },
        examples: ["standard", "fast"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "القرص PV",
          en: "PV disk",
        },
        role: {
          ar: "بيانات باقية",
          en: "Remaining data",
        },
        detail: {
          ar: "يعيش خارج النسخ ويُربط بالمطالبة.",
          en: "Lives outside copies, bound to the claim.",
        },
        examples: ["Bound"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "النسخة",
          en: "Copy",
        },
        role: {
          ar: "تركّب وتكتب",
          en: "Mounts and writes",
        },
        detail: {
          ar: "تموت ويبقى القرص لخليفتها.",
          en: "Dies; the disk remains for its successor.",
        },
        examples: ["/data/orders.txt"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المطالبة",
          en: "1 · Claim",
        },
        body: {
          ar: "تطلب قرصًا بحجم ونمط.",
          en: "You request a disk by size and mode.",
        },
        nodeIndex: 0,
        payload: "storage: 1Gi",
      },
      {
        title: {
          ar: "2 · الربط",
          en: "2 · Bind",
        },
        body: {
          ar: "العنقود يصنع القرص ويربطه.",
          en: "The cluster creates and binds the disk.",
        },
        nodeIndex: 1,
        payload: "Bound",
      },
      {
        title: {
          ar: "3 · التركيب",
          en: "3 · Mount",
        },
        body: {
          ar: "النسخة تركّبه مجلدًا وتكتب.",
          en: "The copy mounts it as a folder and writes.",
        },
        nodeIndex: 2,
        payload: "/data",
      },
      {
        title: {
          ar: "4 · النجاة",
          en: "4 · Survive",
        },
        body: {
          ar: "النسخة تموت والملف باقٍ.",
          en: "The copy dies, the file remains.",
        },
        nodeIndex: 3,
        payload: "sanad-order-1",
      },
    ],
  },
  "kubernetes/ingress-tls-routing": {
    title: {
      ar: "محاكاة: باب المتجر على الإنترنت",
      en: "Simulation: The store door to the internet",
    },
    intro: {
      ar: "تتبّع زائرًا مشفرًا يوجّه بنطاقه ومساره إلى خدمة داخلية.",
      en: "Follow an encrypted visitor routed by host and path to an internal service.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الزائر",
          en: "Visitor",
        },
        role: {
          ar: "متصفح إنترنت",
          en: "Internet browser",
        },
        detail: {
          ar: "يطلب نطاقًا ومسارًا عبر HTTPS.",
          en: "Requests a domain and path over HTTPS.",
        },
        examples: ["https://store.example.com/api"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "البوابة Ingress",
          en: "Ingress gateway",
        },
        role: {
          ar: "باب عام واحد",
          en: "One public door",
        },
        detail: {
          ar: "قواعد نطاق ومسار وشهادة TLS.",
          en: "Host/path rules and TLS certificate.",
        },
        examples: ["/api → store-api"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "المتحكم",
          en: "Controller",
        },
        role: {
          ar: "منفّذ القواعد",
          en: "Rules executor",
        },
        detail: {
          ar: "يقرأ القواعد ويوجّه الحركة فعلًا.",
          en: "Reads rules and actually routes traffic.",
        },
        examples: ["nginx controller"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "الخدمات الداخلية",
          en: "Internal services",
        },
        role: {
          ar: "خلف الباب بأمان",
          en: "Safely behind the door",
        },
        detail: {
          ar: "ClusterIP لا يراها الإنترنت مباشرة.",
          en: "ClusterIP, invisible directly to the internet.",
        },
        examples: ["store-web", "store-api"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الطلب المشفر",
          en: "1 · Encrypted request",
        },
        body: {
          ar: "الزائر يتصل بشهادة موثوقة.",
          en: "Visitor connects with a trusted certificate.",
        },
        nodeIndex: 0,
        payload: "HTTPS",
      },
      {
        title: {
          ar: "2 · مطابقة القاعدة",
          en: "2 · Rule match",
        },
        body: {
          ar: "النطاق والمسار يختاران الخدمة.",
          en: "Host and path choose the service.",
        },
        nodeIndex: 1,
        payload: "/api",
      },
      {
        title: {
          ar: "3 · التوجيه",
          en: "3 · Route",
        },
        body: {
          ar: "المتحكم يمرر الطلب داخليًا.",
          en: "Controller passes the request inside.",
        },
        nodeIndex: 2,
        payload: "store-api:80",
      },
      {
        title: {
          ar: "4 · الرد",
          en: "4 · Reply",
        },
        body: {
          ar: "النسخة السليمة ترد عبر الباب.",
          en: "A healthy copy replies through the door.",
        },
        nodeIndex: 3,
        payload: "200 OK",
      },
    ],
  },
  "kubernetes/jobs-cronjobs-workload-types": {
    title: {
      ar: "محاكاة: كل عمل وقالبُه",
      en: "Simulation: Every work and its mold",
    },
    intro: {
      ar: "تتبّع مهمة تولد بموعد وتنتهي بنجاح دون تداخل.",
      en: "Follow a task born on schedule and finishing successfully without overlap.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الجدول CronJob",
          en: "CronJob schedule",
        },
        role: {
          ar: "مواعيد دورية",
          en: "Periodic appointments",
        },
        detail: {
          ar: "الثانية فجرًا كل يوم بمنع تداخل.",
          en: "2 a.m. daily with overlap prevention.",
        },
        examples: ["0 2 * * *", "Forbid"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "المهمة Job",
          en: "Job",
        },
        role: {
          ar: "تنتهي بنجاح",
          en: "Finishes successfully",
        },
        detail: {
          ar: "محاولات محدودة وسجل إتمام.",
          en: "Bounded retries and completion record.",
        },
        examples: ["backoffLimit: 2"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "النسخة",
          en: "Copy",
        },
        role: {
          ar: "تنفّذ وتموت",
          en: "Executes and dies",
        },
        detail: {
          ar: "تعمل دقائق ثم تخرج بصفر.",
          en: "Runs minutes then exits zero.",
        },
        examples: ["Complete"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "الخدمة الدائمة",
          en: "Permanent service",
        },
        role: {
          ar: "تقارن لا تخلط",
          en: "Compare, do not confuse",
        },
        detail: {
          ar: "الواجهة تبقى والمهمة تنتهي.",
          en: "Frontend remains; task ends.",
        },
        examples: ["Deployment"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الموعد",
          en: "1 · Appointment",
        },
        body: {
          ar: "الجدول يولّد مهمة جديدة.",
          en: "Schedule births a new job.",
        },
        nodeIndex: 0,
        payload: "0 2 * * *",
      },
      {
        title: {
          ar: "2 · التنفيذ",
          en: "2 · Execute",
        },
        body: {
          ar: "النسخة تعمل وتطبع تقريرها.",
          en: "Copy runs and prints its report.",
        },
        nodeIndex: 1,
        payload: "report done",
      },
      {
        title: {
          ar: "3 · الإتمام",
          en: "3 · Complete",
        },
        body: {
          ar: "خروج ناجح وحالة Complete.",
          en: "Successful exit, status Complete.",
        },
        nodeIndex: 2,
        payload: "1/1",
      },
      {
        title: {
          ar: "4 · الانتظار",
          en: "4 · Wait",
        },
        body: {
          ar: "لا إعادة حتى الموعد التالي.",
          en: "No restart until next appointment.",
        },
        nodeIndex: 3,
        payload: "ACTIVE 0",
      },
    ],
  },
  "kubernetes/helm-charts-values": {
    title: {
      ar: "محاكاة: حزمة واحدة وقيم لكل بيئة",
      en: "Simulation: One package, values per environment",
    },
    intro: {
      ar: "تتبّع قيمًا تملأ قالبًا يصبح إصدارًا قابلًا للتراجع.",
      en: "Follow values filling a template becoming a rollbackable release.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الحزمة Chart",
          en: "Chart",
        },
        role: {
          ar: "قالب التطبيق",
          en: "Application template",
        },
        detail: {
          ar: "بنية ملفاتك مرة واحدة بقوالب.",
          en: "Your files' structure once, as templates.",
        },
        examples: ["templates/"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "القيم Values",
          en: "Values",
        },
        role: {
          ar: "ضبط البيئة",
          en: "Environment tuning",
        },
        detail: {
          ar: "عدد نسخ وصورة ونطاق لكل بيئة.",
          en: "Replicas, image, domain per environment.",
        },
        examples: ["replicaCount: 3"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "المعاينة",
          en: "Preview",
        },
        role: {
          ar: "YAML نهائي",
          en: "Final YAML",
        },
        detail: {
          ar: "ترى ما سيُطبّق قبل تطبيقه.",
          en: "See what will apply before applying.",
        },
        examples: ["helm template"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "الإصدار Release",
          en: "Release",
        },
        role: {
          ar: "نشر بتاريخ",
          en: "Deployment with history",
        },
        detail: {
          ar: "ترقية وتراجع كوحدة واحدة.",
          en: "Upgrade and rollback as one unit.",
        },
        examples: ["revision 1", "rollback"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحزم",
          en: "1 · Package",
        },
        body: {
          ar: "ملفاتك قالب واحد منظم.",
          en: "Your files as one organized template.",
        },
        nodeIndex: 0,
        payload: "helm create",
      },
      {
        title: {
          ar: "2 · الضبط",
          en: "2 · Tune",
        },
        body: {
          ar: "قيم بيئة تملأ المواضع.",
          en: "Environment values fill placeholders.",
        },
        nodeIndex: 1,
        payload: "replicaCount: 3",
      },
      {
        title: {
          ar: "3 · المعاينة",
          en: "3 · Preview",
        },
        body: {
          ar: "YAML نهائي أمام عينيك.",
          en: "Final YAML before your eyes.",
        },
        nodeIndex: 2,
        payload: "helm template",
      },
      {
        title: {
          ar: "4 · النشر والتراجع",
          en: "4 · Deploy and roll back",
        },
        body: {
          ar: "إصدار يتحرك ويرجع كله.",
          en: "A release moves and returns whole.",
        },
        nodeIndex: 3,
        payload: "helm rollback",
      },
    ],
  },
  "kubernetes/troubleshooting-debugging": {
    title: {
      ar: "محاكاة: من العرض إلى السبب",
      en: "Simulation: From symptom to cause",
    },
    intro: {
      ar: "تتبّع نسخة مريضة عبر الحالة والأحداث والسجل حتى إصلاح موثق.",
      en: "Follow a sick copy through status, events, and logs to a documented fix.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الحالة",
          en: "Status",
        },
        role: {
          ar: "وجه العطل",
          en: "Fault face",
        },
        detail: {
          ar: "Pending أو سحب أو حلقة سقوط.",
          en: "Pending, pull, or crash loop.",
        },
        examples: ["CrashLoopBackOff"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الأحداث",
          en: "Events",
        },
        role: {
          ar: "قصة العنقود",
          en: "Cluster story",
        },
        detail: {
          ar: "ماذا حاول وفشل ومتى.",
          en: "What was tried, failed, and when.",
        },
        examples: ["describe | tail"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "السجل",
          en: "Logs",
        },
        role: {
          ar: "كلام البرنامج",
          en: "Program's words",
        },
        detail: {
          ar: "سبب السقوط من فم صاحبه.",
          en: "Crash cause from its owner's mouth.",
        },
        examples: ["--previous"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "الإصلاح والوقاية",
          en: "Fix and prevention",
        },
        role: {
          ar: "سبب لا عرض",
          en: "Cause, not symptom",
        },
        detail: {
          ar: "وصف مصحح وحارس يمنع التكرار.",
          en: "Corrected description and a guard against recurrence.",
        },
        examples: ["rollout status"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحالة",
          en: "1 · Status",
        },
        body: {
          ar: "اعرف وجه العطل أولًا.",
          en: "Know the fault face first.",
        },
        nodeIndex: 0,
        payload: "get pods",
      },
      {
        title: {
          ar: "2 · الأحداث",
          en: "2 · Events",
        },
        body: {
          ar: "اقرأ قصة المحاولات والفشل.",
          en: "Read the story of attempts and failures.",
        },
        nodeIndex: 1,
        payload: "describe",
      },
      {
        title: {
          ar: "3 · السجل",
          en: "3 · Logs",
        },
        body: {
          ar: "اسمع البرنامج نفسه.",
          en: "Hear the program itself.",
        },
        nodeIndex: 2,
        payload: "logs --previous",
      },
      {
        title: {
          ar: "4 · الإصلاح الموثق",
          en: "4 · Documented fix",
        },
        body: {
          ar: "سبب مثبت ووقاية مكتوبة.",
          en: "Proven cause, written prevention.",
        },
        nodeIndex: 3,
        payload: "incident record",
      },
    ],
  },
  "kubernetes/observability-metrics-logs-traces": {
    title: {
      ar: "محاكاة: ثلاث عدسات لقصة واحدة",
      en: "Simulation: Three lenses on one story",
    },
    intro: {
      ar: "تتبّع تدهورًا من رقم مقياس إلى سجل مفسر إلى محطة تتبع.",
      en: "Follow degradation from a metric number to an explaining log to a trace stop.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المقاييس",
          en: "Metrics",
        },
        role: {
          ar: "أرقام عبر الزمن",
          en: "Numbers over time",
        },
        detail: {
          ar: "أخطاء واستجابة وتشبع ترسم البداية والحجم.",
          en: "Errors, response, saturation draw start and size.",
        },
        examples: ["5xx rate", "p95 latency"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "السجلات",
          en: "Logs",
        },
        role: {
          ar: "نصوص أحداث",
          en: "Event texts",
        },
        detail: {
          ar: "ماذا قال البرنامج عند الفشل.",
          en: "What the program said at failure.",
        },
        examples: ["connection refused"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "التتبع",
          en: "Traces",
        },
        role: {
          ar: "رحلة طلب",
          en: "Request journey",
        },
        detail: {
          ar: "زمن كل محطة عبر الخدمات.",
          en: "Each stop's time across services.",
        },
        examples: ["payment 2s"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "التنبيه واللوحة",
          en: "Alert and dashboard",
        },
        role: {
          ar: "إيقاظ بإجراء",
          en: "Wake with action",
        },
        detail: {
          ar: "عرض زائر مستمر ودليل تشخيص مرتب.",
          en: "Sustained visitor symptom and ordered runbook.",
        },
        examples: ["SLO", "runbook"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الرقم يوقظ",
          en: "1 · Number wakes",
        },
        body: {
          ar: "نسبة أخطاء فوق الحد لعشر دقائق.",
          en: "Error ratio above threshold for ten minutes.",
        },
        nodeIndex: 0,
        payload: "StoreHighErrorRate",
      },
      {
        title: {
          ar: "2 · السجل يفسر",
          en: "2 · Log explains",
        },
        body: {
          ar: "اتصال قاعدة رُفض بمعرف طلب.",
          en: "Database connection refused with request ID.",
        },
        nodeIndex: 1,
        payload: "refused",
      },
      {
        title: {
          ar: "3 · التتبع يحدد",
          en: "3 · Trace locates",
        },
        body: {
          ar: "البطء في محطة الدفع.",
          en: "Slowness in the payment stop.",
        },
        nodeIndex: 2,
        payload: "2s",
      },
      {
        title: {
          ar: "4 · الإصلاح والوقاية",
          en: "4 · Fix and prevent",
        },
        body: {
          ar: "إجراء موثق وتنبيه أصدق.",
          en: "Documented action and a truer alert.",
        },
        nodeIndex: 3,
        payload: "runbook",
      },
    ],
  },
  "kubernetes/security-rbac-network-policies": {
    title: {
      ar: "محاكاة: طبقات حماية متداخلة",
      en: "Simulation: Layered protections",
    },
    intro: {
      ar: "تتبّع نسخة مخترقة تصطدم بصلاحية ضيقة وجدار شبكة وتقييد تشغيل.",
      en: "Follow a compromised copy hitting narrow permission, network wall, and runtime restriction.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الهوية",
          en: "Identity",
        },
        role: {
          ar: "حساب خدمة",
          en: "Service account",
        },
        detail: {
          ar: "رمز نسخة بصلاحيات دور ضيق.",
          en: "Copy token with narrow role permissions.",
        },
        examples: ["store-app", "get pods"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الصلاحيات RBAC",
          en: "RBAC",
        },
        role: {
          ar: "أفعال محدودة",
          en: "Bounded verbs",
        },
        detail: {
          ar: "قراءة نسخ مساحة واحدة فقط.",
          en: "Read copies in one namespace only.",
        },
        examples: ["no secrets"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "جدار الشبكة",
          en: "Network wall",
        },
        role: {
          ar: "طرق لازمة فقط",
          en: "Necessary paths only",
        },
        detail: {
          ar: "القاعدة من الخادم وحده.",
          en: "Database from API alone.",
        },
        examples: ["tier=api → db:5432"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "تقييد النسخة",
          en: "Copy restriction",
        },
        role: {
          ar: "لا جذر ولا زائد",
          en: "No root, no excess",
        },
        detail: {
          ar: "قدرات مسقطة وملفات للقراءة.",
          en: "Dropped capabilities, read-only files.",
        },
        examples: ["runAsNonRoot"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هوية ضيقة",
          en: "1 · Narrow identity",
        },
        body: {
          ar: "النسخة بهوية لا مدير عنقود.",
          en: "Copy with an identity, not cluster-admin.",
        },
        nodeIndex: 0,
        payload: "store-app",
      },
      {
        title: {
          ar: "2 · فعل مرفوض",
          en: "2 · Verb denied",
        },
        body: {
          ar: "قراءة أسرار تُرفض بالدور.",
          en: "Secret reading denied by role.",
        },
        nodeIndex: 1,
        payload: "can-i: no",
      },
      {
        title: {
          ar: "3 · طريق مغلق",
          en: "3 · Path closed",
        },
        body: {
          ar: "الواجهة لا تصل للقاعدة.",
          en: "Frontend cannot reach database.",
        },
        nodeIndex: 2,
        payload: "NetworkPolicy",
      },
      {
        title: {
          ar: "4 · ثمن أقل",
          en: "4 · Lower cost",
        },
        body: {
          ar: "اختراق محصور لا ابتلاع عنقود.",
          en: "Contained compromise, not cluster swallowing.",
        },
        nodeIndex: 3,
        payload: "least privilege",
      },
    ],
  },
  "kubernetes/autoscaling-scheduling": {
    title: {
      ar: "محاكاة: نسخ تتنفس مع الحمل",
      en: "Simulation: Copies breathing with load",
    },
    intro: {
      ar: "تتبّع ذروة ترفع مقياسًا فيزيد HPA النسخ مفرقة على العقد.",
      en: "Follow a peak raising a metric so HPA adds copies scattered across nodes.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الحمل",
          en: "Load",
        },
        role: {
          ar: "زوار الذروة",
          en: "Peak visitors",
        },
        detail: {
          ar: "طلبات ترفع استهلاك المعالج.",
          en: "Requests raising CPU consumption.",
        },
        examples: ["sale peak"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "المقياس",
          en: "Metric",
        },
        role: {
          ar: "نسبة للطلب",
          en: "Ratio to request",
        },
        detail: {
          ar: "استهلاك مقارنة بطلب صادق.",
          en: "Consumption versus honest request.",
        },
        examples: ["85%/70%"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "HPA",
          en: "HPA",
        },
        role: {
          ar: "قرار عدد النسخ",
          en: "Copy-count decision",
        },
        detail: {
          ar: "يزيد ضمن سقف وينقص بالهدوء.",
          en: "Adds within ceiling, removes in calm.",
        },
        examples: ["2 → 6 copies"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "العقد",
          en: "Nodes",
        },
        role: {
          ar: "أماكن مفرقة",
          en: "Scattered places",
        },
        detail: {
          ar: "نسخ لا تسقط معًا بسقوط عقدة.",
          en: "Copies not falling together with a node.",
        },
        examples: ["anti-affinity"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذروة",
          en: "1 · Peak",
        },
        body: {
          ar: "الحمل يرفع الاستهلاك فوق الهدف.",
          en: "Load raises consumption above target.",
        },
        nodeIndex: 0,
        payload: "85%/70%",
      },
      {
        title: {
          ar: "2 · قرار",
          en: "2 · Decide",
        },
        body: {
          ar: "HPA يحسب نسخًا لازمة ضمن السقف.",
          en: "HPA computes needed copies within ceiling.",
        },
        nodeIndex: 1,
        payload: "max 10",
      },
      {
        title: {
          ar: "3 · انتشار",
          en: "3 · Spread",
        },
        body: {
          ar: "نسخ جديدة على عقد مختلفة.",
          en: "New copies on different nodes.",
        },
        nodeIndex: 2,
        payload: "anti-affinity",
      },
      {
        title: {
          ar: "4 · هدوء",
          en: "4 · Calm",
        },
        body: {
          ar: "الحمل ينخفض والنسخ تنقص تدريجيًا.",
          en: "Load falls, copies gradually shrink.",
        },
        nodeIndex: 3,
        payload: "min 2",
      },
    ],
  },
  "kubernetes/upgrades-backup-disaster-recovery": {
    title: {
      ar: "محاكاة: عودة مجربة لا أمل",
      en: "Simulation: Drilled return, not hope",
    },
    intro: {
      ar: "تتبّع نسخًا ثلاثي الطبقات يُستعاد في تمرين مقاس بالزمن.",
      en: "Follow a three-layer backup restored in a timed drill.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الوصف في Git",
          en: "Description in Git",
        },
        role: {
          ar: "بنية قابلة للبناء",
          en: "Rebuildable structure",
        },
        detail: {
          ar: "ملفات وحزم تعيد شكل المتجر.",
          en: "Files and charts restoring store shape.",
        },
        examples: ["store-backup.yaml"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "بيانات الأقراص",
          en: "Disk data",
        },
        role: {
          ar: "طلبات وعملاء",
          en: "Orders and customers",
        },
        detail: {
          ar: "قلب المتجر الذي لا تصنعه الملفات.",
          en: "Store heart files cannot recreate.",
        },
        examples: ["PVC snapshot"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "حالة العنقود",
          en: "Cluster state",
        },
        role: {
          ar: "أسرار وإصدارات",
          en: "Secrets and releases",
        },
        detail: {
          ar: "ما لا في الملفات من حالة حية.",
          en: "Live state not in files.",
        },
        examples: ["etcd backup"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "تمرين الاستعادة",
          en: "Restore drill",
        },
        role: {
          ar: "قياس حقيقي",
          en: "Real measurement",
        },
        detail: {
          ar: "زمن فعلي يقارن بهدف RTO.",
          en: "Actual time compared with RTO.",
        },
        examples: ["sanad-drill"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجرد",
          en: "1 · Inventory",
        },
        body: {
          ar: "صنّف وصفًا وبيانات وحالة.",
          en: "Classify description, data, state.",
        },
        nodeIndex: 0,
        payload: "kubectl get all,pvc",
      },
      {
        title: {
          ar: "2 · النسخ",
          en: "2 · Back up",
        },
        body: {
          ar: "ثلاث طبقات مشفرة خارج العنقود.",
          en: "Three encrypted layers outside cluster.",
        },
        nodeIndex: 1,
        payload: "off-cluster",
      },
      {
        title: {
          ar: "3 · التمرين",
          en: "3 · Drill",
        },
        body: {
          ar: "استعادة معزولة مقاسة.",
          en: "Isolated timed restore.",
        },
        nodeIndex: 2,
        payload: "sanad-drill",
      },
      {
        title: {
          ar: "4 · سد الفجوة",
          en: "4 · Close gap",
        },
        body: {
          ar: "قارن بهدف وأصلح الخطة.",
          en: "Compare with objective, fix plan.",
        },
        nodeIndex: 3,
        payload: "RTO/RPO",
      },
    ],
  },
  "kubernetes/gitops-cicd-delivery": {
    title: {
      ar: "محاكاة: خط إنتاج الشيفرة",
      en: "Simulation: The code production line",
    },
    intro: {
      ar: "تتبّع تعديلًا عبر بوابات اختبار وبناء وفحص إلى مزامنة مراقبة.",
      en: "Follow a change through test, build, and scan gates to watched sync.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "التعديل والاختبار",
          en: "Change and tests",
        },
        role: {
          ar: "بوابة أولى",
          en: "First gate",
        },
        detail: {
          ar: "اختبارات ناجحة قبل أي بناء نشر.",
          en: "Passing tests before any deployment build.",
        },
        examples: ["tests pass"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الصورة المفحوصة",
          en: "Scanned image",
        },
        role: {
          ar: "إصدار فريد",
          en: "Unique version",
        },
        detail: {
          ar: "بصمة تعديل وفحص ثغرات بوابة.",
          en: "Change fingerprint and vulnerability gate.",
        },
        examples: ["store-web:a1b2c3d"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "مستودع Git",
          en: "Git repository",
        },
        role: {
          ar: "مصدر الحقيقة",
          en: "Source of truth",
        },
        detail: {
          ar: "قيم حزمة بدمج مراجع وتاريخ مقروء.",
          en: "Chart values via reviewed merge, readable history.",
        },
        examples: ["values.yaml"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "وكيل GitOps والعنقود",
          en: "GitOps agent and cluster",
        },
        role: {
          ar: "مزامنة ومراقبة",
          en: "Sync and watch",
        },
        detail: {
          ar: "انحراف مرصود وانتشار مراقب وتراجع سريع.",
          en: "Detected drift, watched rollout, fast rollback.",
        },
        examples: ["Argo CD", "rollout status"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بوابة اختبار",
          en: "1 · Test gate",
        },
        body: {
          ar: "فشل يوقف الخط قبل الزوار.",
          en: "Failure stops the line before visitors.",
        },
        nodeIndex: 0,
        payload: "tests pass?",
      },
      {
        title: {
          ar: "2 · بناء وفحص",
          en: "2 · Build and scan",
        },
        body: {
          ar: "صورة فريدة بلا ثغرات حرجة.",
          en: "Unique image, no critical vulnerabilities.",
        },
        nodeIndex: 1,
        payload: "<git-sha>",
      },
      {
        title: {
          ar: "3 · حقيقة Git",
          en: "3 · Git truth",
        },
        body: {
          ar: "قيم محدثة بدمج مراجع.",
          en: "Values updated by reviewed merge.",
        },
        nodeIndex: 2,
        payload: "values.yaml",
      },
      {
        title: {
          ar: "4 · مزامنة ومراقبة",
          en: "4 · Sync and watch",
        },
        body: {
          ar: "انتشار وأخطاء تحت العين وتراجع جاهز.",
          en: "Rollout and errors watched, rollback ready.",
        },
        nodeIndex: 3,
        payload: "revert",
      },
    ],
  },
  "kubernetes/production-readiness-managed-cost": {
    title: {
      ar: "محاكاة: قبل أول زائر حقيقي",
      en: "Simulation: Before the first real visitor",
    },
    intro: {
      ar: "تتبّع متجرًا يمر بقائمة جاهزية وقرار عنقود وإطلاق تدريجي.",
      en: "Follow a store through readiness checklist, cluster decision, and gradual launch.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "قائمة الجاهزية",
          en: "Readiness checklist",
        },
        role: {
          ar: "تصنيف صادق",
          en: "Honest classification",
        },
        detail: {
          ar: "أمن ومراقبة ونسخ وتوسع وتسليم مختبرة أو فجوات.",
          en: "Security, observability, backup, scaling, delivery tested or gaps.",
        },
        examples: ["tested / present / absent"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "قرار العنقود",
          en: "Cluster decision",
        },
        role: {
          ar: "مُدار أم ذاتي",
          en: "Managed or self-run",
        },
        detail: {
          ar: "ثمن كامل ومسؤوليات ومراجعة.",
          en: "Full cost, responsibilities, review.",
        },
        examples: ["managed"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "التكلفة",
          en: "Cost",
        },
        role: {
          ar: "فاتورة مراقبة",
          en: "Watched bill",
        },
        detail: {
          ar: "سقف توسع واحتفاظ مدروس وسيناريو ذروة.",
          en: "Scaling ceiling, considered retention, peak scenario.",
        },
        examples: ["calm / peak"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "الإطلاق التدريجي",
          en: "Gradual launch",
        },
        role: {
          ar: "مراحل وتراجع",
          en: "Stages and rollback",
        },
        detail: {
          ar: "نسبة صغيرة وشرط إيقاف ومناوبة.",
          en: "Small share, stop condition, on-call.",
        },
        examples: ["5% → 25% → 100%"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجرد والتصنيف",
          en: "1 · Inventory and classify",
        },
        body: {
          ar: "كل بند مختبر أو موجود أو غائب.",
          en: "Each item tested, present, or absent.",
        },
        nodeIndex: 0,
        payload: "checklist",
      },
      {
        title: {
          ar: "2 · سد الخطير",
          en: "2 · Close dangerous gaps",
        },
        body: {
          ar: "أسرار ونسخ وتنبيه قبل زوار.",
          en: "Secrets, backup, alerts before visitors.",
        },
        nodeIndex: 1,
        payload: "gaps first",
      },
      {
        title: {
          ar: "3 · قرار وتكلفة",
          en: "3 · Decision and cost",
        },
        body: {
          ar: "مُدار بثمن كامل وسقف توسع.",
          en: "Managed at full cost with scaling ceiling.",
        },
        nodeIndex: 2,
        payload: "managed",
      },
      {
        title: {
          ar: "4 · إطلاق مراقب",
          en: "4 · Watched launch",
        },
        body: {
          ar: "مراحل وتراجع وشرط إيقاف.",
          en: "Stages, rollback, stop condition.",
        },
        nodeIndex: 3,
        payload: "5% visitors",
      },
    ],
  },
  "kubernetes/capstone-store-platform": {
    title: {
      ar: "محاكاة: منصة متجر كاملة",
      en: "Simulation: A complete store platform",
    },
    intro: {
      ar: "تتبّع زائرًا عبر بوابة لواجهة لخادم لقاعدة، وحادثًا يوثق ويصلح.",
      en: "Follow a visitor through gateway to frontend to API to database, and an incident documented and fixed.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "البوابة TLS",
          en: "TLS gateway",
        },
        role: {
          ar: "باب عام مشفر",
          en: "Encrypted public door",
        },
        detail: {
          ar: "نطاق ومسارات وشهادة مجددة.",
          en: "Domain, paths, renewed certificate.",
        },
        examples: ["store.example.com"],
        hue: 210,
      },
      {
        id: "n1",
        label: {
          ar: "الواجهة والخادم",
          en: "Frontend and API",
        },
        role: {
          ar: "نسخ متطابقة موسعة",
          en: "Scaled identical copies",
        },
        detail: {
          ar: "فحوص وموارد وHPA بحدين وخدمات داخلية.",
          en: "Probes, resources, bounded HPA, internal services.",
        },
        examples: ["Deployment", "HPA 2-10"],
        hue: 180,
      },
      {
        id: "n2",
        label: {
          ar: "القاعدة والأقراص",
          en: "Database and disks",
        },
        role: {
          ar: "هوية وبيانات باقية",
          en: "Identity and remaining data",
        },
        detail: {
          ar: "StatefulSet وقرص لكل نسخة وجدار شبكة.",
          en: "StatefulSet, per-copy disk, network wall.",
        },
        examples: ["StatefulSet", "PVC"],
        hue: 150,
      },
      {
        id: "n3",
        label: {
          ar: "التشغيل والتسليم",
          en: "Operations and delivery",
        },
        role: {
          ar: "مراقبة ونسخ وGitOps",
          en: "Observability, backup, GitOps",
        },
        detail: {
          ar: "تنبيه إجراء واستعادة مقاسة وتراجع مجرب.",
          en: "Actionable alert, timed restore, tested rollback.",
        },
        examples: ["alert", "rollback"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · زائر مشفر",
          en: "1 · Encrypted visitor",
        },
        body: {
          ar: "بوابة توجّه بنطاق ومسار.",
          en: "Gateway routes by domain and path.",
        },
        nodeIndex: 0,
        payload: "HTTPS /api",
      },
      {
        title: {
          ar: "2 · سلسلة خدمات",
          en: "2 · Service chain",
        },
        body: {
          ar: "واجهة لخادم لقاعدة بالاسم.",
          en: "Frontend to API to database by name.",
        },
        nodeIndex: 1,
        payload: "store-api → store-db",
      },
      {
        title: {
          ar: "3 · حادث موثق",
          en: "3 · Documented incident",
        },
        body: {
          ar: "تشخيص مرتب وإصلاح ووقاية.",
          en: "Ordered diagnosis, fix, prevention.",
        },
        nodeIndex: 2,
        payload: "incident record",
      },
      {
        title: {
          ar: "4 · جاهزية صادقة",
          en: "4 · Honest readiness",
        },
        body: {
          ar: "روبرك بدليل وفجوات وخطة سدها.",
          en: "Rubric with evidence, gaps, closing plan.",
        },
        nodeIndex: 3,
        payload: "100 points",
      },
    ],
  },
};
