import type { CourseLesson } from "@/data/course-types";

export const kubernetesUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "kubectl-namespaces-labels",
    titleAr:
      "إتقان kubectl: مساحات الأسماء (Namespaces) والوسوم (Labels) والمحددات (Selectors)",
    titleEn: "Mastering kubectl: namespaces, labels, and selectors",
    summaryAr:
      "تنظّم عملك داخل العنقود: مساحات أسماء تفصل المشاريع كغرف في مبنى، ووسوم تلصقها على الكائنات لتجدها وتجمّعها، ومحددات تختار بها مجموعات بأمر واحد.",
    summaryEn:
      "You organize work inside the cluster: namespaces separating projects like rooms in a building, labels you stick on objects to find and group them, and selectors choosing sets with one command.",
    duration: "85 دقيقة",
    source: "https://kubernetes.io/docs/reference/kubectl/",
    prerequisitesAr: ["Pod أول يعمل وحُذف بالملف.", "قراءة YAML أساسية."],
    prerequisitesEn: [
      "A first Pod run and deleted by file.",
      "Basic YAML reading.",
    ],
    objectivesAr: [
      "شرح مساحة الأسماء وحدودها وما لا تعزله.",
      "إنشاء مساحة sanad والعمل داخلها افتراضيًا.",
      "لصق وسوم ذات معنى على الكائنات.",
      "اختيار مجموعات بالمحددات للعرض والحذف الآمن.",
      "استخدام get بصيغ عرض مختلفة و-o yaml.",
    ],
    objectivesEn: [
      "Explain namespaces, their limits, and what they do not isolate.",
      "Create a sanad namespace and work inside it by default.",
      "Stick meaningful labels on objects.",
      "Select sets with selectors for safe listing and deletion.",
      "Use get with different output formats and -o yaml.",
    ],
    explanationAr: [
      "عنقود واحد قد يخدم فرقًا ومشاريع كثيرة، فتحتاج تقسيمًا داخليًا: مساحة الأسماء (Namespace) غرفة داخل المبنى تفصل أسماء الكائنات وصلاحياتها وحدود مواردها. كائن اسمه web في غرفة المتجر وآخر بنفس الاسم في غرفة الاختبار لا يتصادمان. لكن الغرفة ليست جدار أمن كاملًا؛ الشبكة بين الغرف مفتوحة افتراضيًا وسنغلقها بسياسات لاحقًا.",
      "الوسم (Label) ملصق مفتاح وقيمة تلصقه على أي كائن: app=store وtier=web وenv=dev. الوسوم ليست زينة؛ هي طريقة Kubernetes الأساسية في التجميع والاختيار. الخدمات تجد نسخها بالوسوم، والمتحكمات تحرس نسخها بالوسوم، وأنت تبحث بها.",
      "المحدد (Selector) سؤال تطرحه على الوسوم: «اعرض كل ما وسه app=store». بأمر واحد تعرض مجموعة أو تحذفها أو تراقبها، دون حفظ أسماء فردية تتغير كل مرة تُصنع نسخة. فكّر بالمجموعات لا بالأفراد، فهذا تفكير العنقود كله.",
      "kubectl له صيغ عرض: الجدول الافتراضي للعين، و-o wide لتفاصيل أكثر، و-o yaml لترى الكائن كما يحفظه العنقود كاملًا، و--show-labels لترى الوسوم في الجدول. ومراقبة حية بـ-w تريك التغيرات لحظة حدوثها، وهي صديقتك وقت النشر والتشخيص.",
    ],
    explanationEn: [
      "One cluster may serve many teams and projects, so it needs internal division: a namespace is a room in the building separating object names, permissions, and resource limits. An object named web in the store room and another with the same name in the test room do not collide. But a room is not a full security wall; networking between rooms is open by default and we close it with policies later.",
      "A label is a key-value sticker you put on any object: app=store, tier=web, env=dev. Labels are not decoration; they are Kubernetes' core grouping and selection mechanism. Services find their copies by labels, controllers guard copies by labels, and you search by them.",
      "A selector is a question you ask of labels: “show everything labeled app=store.” With one command you list, delete, or watch a set, without memorizing individual names that change each time a copy is made. Think in sets, not individuals—that is cluster thinking throughout.",
      "kubectl has output formats: the default table for eyes, -o wide for more detail, -o yaml to see the object exactly as the cluster stores it, and --show-labels to see labels in the table. Live watching with -w shows changes as they happen, your friend during deploys and diagnosis.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: غرفتك الخاصة في العنقود",
          en: "Start here: your own room in the cluster",
        },
        paragraphs: {
          ar: [
            "أنشئ مساحة اسمها sanad واجعلها افتراضية لسياقك حتى لا تكرر ‎-n sanad‎ في كل أمر. من الآن كل عمل الكورس داخل هذه الغرفة، وحذف الغرفة ينظف كل شيء دفعة واحدة عند الحاجة.",
            "تحقق بعرض المساحات؛ سترى default وkube-system وغرفتك الجديدة.",
          ],
          en: [
            "Create a namespace named sanad and make it your context default so you do not repeat -n sanad in every command. From now all course work lives in this room, and deleting the room cleans everything at once when needed.",
            "Verify by listing namespaces; you will see default, kube-system, and your new room.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl create namespace sanad\nkubectl config set-context --current --namespace=sanad\nkubectl get namespaces",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أنشئ غرفة اسمها sanad. (2) اجعلها الغرفة الافتراضية لسياقك الحالي، فكل أوامرك القادمة داخلها دون كتابة ‎-n‎. (3) اعرض الغرف كلها للتأكد. لاحظ أن kube-system غرفة المحرك وdefault الغرفة العامة التي بدأت فيها.",
            en: "Line by line: (1) create a room named sanad. (2) make it your current context's default room, so coming commands act inside it without -n. (3) list all rooms to confirm. Notice kube-system is the engine room and default the public room you started in.",
          },
          expectedOutput:
            'namespace/sanad created\nContext "kind-sanad" modified.\nNAME              STATUS   AGE\ndefault           Active   1h\nkube-system       Active   1h\nsanad             Active   5s',
        },
      },
      {
        title: {
          ar: "وسوم تبحث بها لا أسماء تحفظها",
          en: "Labels you search by, not names you memorize",
        },
        paragraphs: {
          ar: [
            "أعد صنع Pod المتجر بوسوم هذه المرة داخل غرفتك، ثم ابحث بالمحدد. الوسوم في metadata.labels، وكل وسم مفتاح وقيمة نصية.",
            "جرّب محددًا لا يطابق شيئًا ولاحظ الرسالة الهادئة؛ الفراغ جواب صحيح أحيانًا.",
          ],
          en: [
            "Recreate the store Pod with labels this time inside your room, then search by selector. Labels live in metadata.labels; each is a key with a text value.",
            "Try a selector matching nothing and notice the calm message; emptiness is sometimes a correct answer.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: v1\nkind: Pod\nmetadata:\n  name: store-web\n  labels:\n    app: store\n    tier: web\n    env: dev\nspec:\n  containers:\n    - name: web\n      image: nginx:1.27-alpine\n      ports:\n        - containerPort: 80",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) الإصدار والنوع كما عرفت. (3-4) بيانات التعريف والاسم. (5) labels بداية الملصقات. (6) app: store هذا من تطبيق المتجر. (7) tier: web طبقة الواجهة. (8) env: dev بيئة تطوير. (9-15) المواصفات والحاوية كما في الدرس السابق. ثلاث ملصقات تجعل هذا الكائن قابلًا للتجميع والبحث والحذف الجماعي.",
            en: "Line by line: (1-2) version and kind as you know. (3-4) metadata and name. (5) labels starts the stickers. (6) app: store, belongs to the store app. (7) tier: web, the frontend layer. (8) env: dev, development environment. (9-15) spec and container as last lesson. Three stickers make this object groupable, searchable, and bulk-deletable.",
          },
          expectedOutput: "pod/store-web created",
        },
        table: {
          title: {
            ar: "قرار: فصل بمساحة أم بوسم أم بعنقود؟",
            en: "Decision: separate by namespace, label, or cluster?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مشاريع فرق مختلفة بصلاحيات",
                "مساحات أسماء",
                "فصل أسماء وصلاحيات وحدود",
              ],
              cellsEn: [
                "Different teams' projects with permissions",
                "Namespaces",
                "Name, permission, limit separation",
              ],
            },
            {
              cellsAr: [
                "تجميع نسخ خدمة واحدة",
                "وسوم ومحددات",
                "اختيار جماعي مرن",
              ],
              cellsEn: [
                "Grouping one service's copies",
                "Labels and selectors",
                "Flexible set selection",
              ],
            },
            {
              cellsAr: [
                "عزل أمني صارم بين عملاء",
                "عناقيد منفصلة",
                "المساحة ليست جدارًا كاملًا",
              ],
              cellsEn: [
                "Strict security isolation between clients",
                "Separate clusters",
                "A namespace is not a full wall",
              ],
            },
            {
              cellsAr: [
                "بيئات تطوير واختبار لفريق",
                "مساحتان أو وسما env",
                "بحسب الصلاحيات المطلوبة",
              ],
              cellsEn: [
                "Dev and test for one team",
                "Two namespaces or env labels",
                "By permissions needed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختر بالمحدد وراقب حيًا",
          en: "Select and watch live",
        },
        paragraphs: {
          ar: [
            "طبّق الملف ثم اعرض بالمحدد مع إظهار الوسوم، وراقب بـ-w في طرفية بينما تحذف في أخرى لترى التغير لحظيًا. المراقبة الحية تختصر نصف زمن التشخيص.",
            "الحذف بالمحدد قوي وخطير معًا: اعرض أولًا بالمحدد نفسه، فإذا كانت القائمة هي المقصودة احذف بالمحدد نفسه. قاعدة: نفس السؤال للعرض والحذف.",
          ],
          en: [
            "Apply the file, list by selector showing labels, and watch with -w in one terminal while deleting in another to see change live. Live watching halves diagnosis time.",
            "Deleting by selector is powerful and dangerous together: list first with the same selector, and if the list is exactly intended, delete with the same selector. Rule: same question for listing and deleting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl apply -f pod.yaml\nkubectl get pods -l app=store --show-labels\nkubectl get pods -l app=store -w\nkubectl delete pods -l app=store",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) طبّق الملف داخل غرفة sanad الافتراضية. (2) اعرض ما وسه app=store مع عمود الوسوم. (3) راقب المجموعة حيًا؛ أي تغيير يظهر سطرًا جديدًا. (4) احذف المجموعة بالمحدد نفسه بعد التأكد من قائمتها. لاحظ أنك لم تكتب اسم Pod في أوامر الاختيار أبدًا.",
            en: "Line by line: (1) apply the file inside the default sanad room. (2) list what is labeled app=store with a labels column. (3) watch the set live; any change appears as a new line. (4) delete the set with the same selector after confirming its list. Notice you never typed the Pod name in selection commands.",
          },
          expectedOutput:
            'NAME        READY   STATUS    LABELS\nstore-web   1/1     Running   app=store,env=dev,tier=web\npod "store-web" deleted',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: اعرض قبل أن تحذف بالمحدد",
            en: "Security: list before deleting by selector",
          },
          body: {
            ar: "محدد واسع قد يحذف أكثر مما قصدت. اعرض بالمحدد نفسه أولًا، واقرأ القائمة، ثم احذف. ثوانٍ تحميك من حادث.",
            en: "A broad selector may delete more than intended. List with the same selector first, read the list, then delete. Seconds protect you from an incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن المساحة عزل شبكي كامل",
          en: "Mistake: thinking a namespace is full network isolation",
        },
        body: {
          ar: "الشبكة مفتوحة بين المساحات افتراضيًا؛ الإغلاق بسياسات شبكة لاحقًا.",
          en: "Networking is open between namespaces by default; closing needs network policies later.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسوم بلا نظام تسمية",
          en: "Mistake: labels with no naming system",
        },
        body: {
          ar: "app وtier وenv باتفاق الفريق؛ العشوائية تقتل البحث.",
          en: "app, tier, env by team agreement; randomness kills search.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حذف بمحدد لم تعرضه أولًا",
          en: "Mistake: deleting by a selector you never listed",
        },
        body: {
          ar: "نفس السؤال للعرض والحذف دائمًا.",
          en: "Same question for listing and deleting, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: غرفة ووسوم ومحدد",
          en: "Exercise: room, labels, selector",
        },
        prompt: {
          ar: "أنشئ مساحة sanad إن لم توجد، وطبّق Pod موسومًا، واعرضه بالمحدد مع الوسوم، ثم احذفه بالمحدد بعد العرض.",
          en: "Create the sanad namespace if absent, apply a labeled Pod, list it by selector with labels, then delete by selector after listing.",
        },
        requirements: {
          ar: ["الغرفة افتراضية لسياقك.", "العرض قبل الحذف بالمحدد نفسه."],
          en: [
            "Room is your context default.",
            "List before deleting with the same selector.",
          ],
        },
        hint: {
          ar: "ملف الدرس جاهز للنسخ.",
          en: "The lesson file is ready to copy.",
        },
        solution: {
          language: "bash",
          code: "kubectl create namespace sanad\nkubectl config set-context --current --namespace=sanad\nkubectl apply -f pod.yaml\nkubectl get pods -l app=store --show-labels\nkubectl delete pods -l app=store",
          explanation: {
            ar: "تنظيم وبحث وحذف جماعي بلا حفظ أسماء.",
            en: "Organization, search, and bulk deletion without memorizing names.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اقرأ الكائن كاملًا",
          en: "Exercise: read the whole object",
        },
        prompt: {
          ar: "طبّق Pod ثم اعرضه بـ-o yaml وحدد أين كتبت أنت وأين أضاف العنقود حقولًا كالحالة والعنوان.",
          en: "Apply a Pod, show it with -o yaml, and identify what you wrote versus fields the cluster added like status and address.",
        },
        requirements: {
          ar: ["ابحث عن status وpodIP.", "اكتب فرقين لاحظتهما."],
          en: ["Find status and podIP.", "Write two differences you noticed."],
        },
        hint: {
          ar: "قارن بالملف الأصلي سطرًا سطرًا.",
          en: "Compare with the original file line by line.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f pod.yaml\nkubectl get pod store-web -o yaml | head -40",
          explanation: {
            ar: "العنقود يضيف حالة وعنوانًا وتوقيتًا؛ وصفك يبقى قلب الكائن.",
            en: "The cluster adds status, address, and timing; your description stays the object's heart.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مساحة الأسماء غرفة تفصل الأسماء والصلاحيات والحدود.",
      "الوسم ملصق مفتاح وقيمة للتجميع والبحث.",
      "المحدد سؤال على الوسوم يختار مجموعة بأمر واحد.",
      "فكّر بالمجموعات لا بأسماء فردية تتغير.",
      "اعرض بالمحدد نفسه قبل الحذف به دائمًا.",
    ],
    takeawaysEn: [
      "A namespace is a room separating names, permissions, and limits.",
      "A label is a key-value sticker for grouping and search.",
      "A selector questions labels to choose a set in one command.",
      "Think in sets, not changing individual names.",
      "Always list with the same selector before deleting with it.",
    ],
    glossary: [
      {
        term: "Namespace",
        definition: {
          ar: "مساحة أسماء: غرفة داخل العنقود تفصل المشاريع.",
          en: "Room inside the cluster separating projects.",
        },
      },
      {
        term: "Label",
        definition: {
          ar: "وسم: ملصق مفتاح وقيمة على كائن.",
          en: "Key-value sticker on an object.",
        },
      },
      {
        term: "Selector",
        definition: {
          ar: "محدد: سؤال يختار كائنات بوسومها.",
          en: "Question selecting objects by labels.",
        },
      },
      {
        term: "Context default namespace",
        definition: {
          ar: "الغرفة الافتراضية لسياق اتصالك.",
          en: "Your context's default room.",
        },
      },
      {
        term: "Watch",
        definition: {
          ar: "مراقبة حية تعرض التغيرات لحظيًا.",
          en: "Live watching showing changes instantly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: namespaces & labels\nkubectl create namespace sanad\nkubectl config set-context --current --namespace=sanad\nkubectl get pods -l app=store --show-labels",
    quiz: [
      {
        questionAr:
          "فريقان على عنقود واحد يريدان نفس أسماء الكائنات بلا تصادم. الحل؟",
        questionEn:
          "Two teams on one cluster want identical object names without collision. Solution?",
        optionsAr: [
          "مساحة أسماء لكل فريق",
          "وسم أطول",
          "عنقود لكل كائن",
          "تسمية بأرقام عشوائية",
        ],
        optionsEn: [
          "A namespace per team",
          "A longer label",
          "A cluster per object",
          "Random-number names",
        ],
        answer: 0,
        explanationAr: "الغرف تفصل الأسماء والصلاحيات داخل عنقود واحد.",
        explanationEn:
          "Rooms separate names and permissions inside one cluster.",
      },
      {
        questionAr: "تريد حذف كل نسخ المتجر دون معرفة أسمائها الحالية. الأداة؟",
        questionEn:
          "Delete all store copies without knowing current names. The tool?",
        optionsAr: [
          "حذف العنقود كله",
          "محدد وسوم بعد عرض المجموعة به",
          "تخمين الأسماء",
          "إطفاء العقد",
        ],
        optionsEn: [
          "Delete the whole cluster",
          "A label selector, after listing the set with it",
          "Guess the names",
          "Power off nodes",
        ],
        answer: 1,
        explanationAr: "المحدد يختار بالمجموعة، والعرض قبله أمان.",
        explanationEn: "The selector chooses by set; listing first is safety.",
      },
      {
        questionAr: "مساحة أسماء جديدة، هل شبكتها معزولة تلقائيًا عن غيرها؟",
        questionEn:
          "A new namespace—is its network automatically isolated from others?",
        optionsAr: [
          "نعم عزل كامل دائمًا",
          "لا شبكة لها أصلًا",
          "لا، مفتوحة افتراضيًا وتُغلق بسياسات",
          "معزولة نهارًا فقط",
        ],
        optionsEn: [
          "Yes, always fully isolated",
          "It has no network at all",
          "No, open by default; policies close it",
          "Isolated only in daytime",
        ],
        answer: 2,
        explanationAr: "المساحة تنظيم وصلاحيات، لا جدار شبكي تلقائي.",
        explanationEn:
          "A namespace is organization and permissions, not an automatic network wall.",
      },
      {
        questionAr: "وسوم فريقك: app وtier وenv باتفاق. قيمة الاتفاق؟",
        questionEn:
          "Your team's labels: app, tier, env by agreement. Value of the agreement?",
        optionsAr: [
          "زخرفة في الجدول فقط",
          "تسريع المعالج",
          "تقليل الذاكرة",
          "بحث واختيار موثوق عبر كل الخدمات",
        ],
        optionsEn: [
          "Table decoration only",
          "Faster CPU",
          "Less memory",
          "Reliable search and selection across all services",
        ],
        answer: 3,
        explanationAr: "نظام الوسوم لغة مشتركة بين الإنسان والمتحكمات.",
        explanationEn:
          "A label system is a shared language between humans and controllers.",
      },
    ],
  },
  {
    slug: "deployments-replicas-rollouts",
    titleAr:
      "النشر (Deployment): نسخ متعددة وتحديث تدريجي (Rollout) وتراجع (Rollback)",
    titleEn: "Deployments: replicas, rolling updates, and rollback",
    summaryAr:
      "تصنع الحارس الذي وعدنا به: Deployment يحافظ على عدد نسخك، يعيد ما سقط، يحدّث النسخ تدريجيًا دون توقف، ويتراجع إن ساء التحديث. هذا قلب تشغيل الخدمات اليومي.",
    summaryEn:
      "You build the guardian we promised: a Deployment maintaining your copy count, restoring the fallen, updating copies gradually without downtime, and rolling back if an update goes bad. This is the heart of daily service operation.",
    duration: "100 دقيقة",
    source:
      "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    prerequisitesAr: [
      "Pod ووسوم ومحددات ومساحة sanad.",
      "حلقة المصالحة من درس المعمارية.",
    ],
    prerequisitesEn: [
      "Pod, labels, selectors, and the sanad namespace.",
      "The reconciliation loop from architecture.",
    ],
    objectivesAr: [
      "شرح Deployment وعلاقته بـReplicaSet وPod.",
      "كتابة ملف نشر بثلاث نسخ وقالب Pod.",
      "إثبات الإصلاح الذاتي بحذف نسخة ومراقبة عودتها.",
      "تحديث الصورة تدريجيًا ومراقبة الانتشار.",
      "التراجع عن تحديث سيئ بأمر واحد.",
    ],
    objectivesEn: [
      "Explain Deployment and its relation to ReplicaSet and Pod.",
      "Write a deployment file with three replicas and a Pod template.",
      "Prove self-healing by deleting a copy and watching it return.",
      "Update the image gradually and watch the rollout.",
      "Roll back a bad update with one command.",
    ],
    explanationAr: [
      "Deployment مدير خدمة: تقول له «أريد 3 نسخ من قالب Pod هذا دائمًا» فيحرس العدد. تحته مساعد اسمه ReplicaSet مهمته عدّ النسخ وصنع الناقص وحذف الزائد، وتحت المساعد الـPods نفسها. سلسلة مسؤولية واضحة: المدير يقرر الإصدار، والمساعد يعدّ، والغرف تعمل.",
      "في ملف النشر جزء جديد: قالب Pod (Template) وهو وصف الغرفة التي تُنسخ، ومحدد (Selector) يطابق وسوم القالب ليعرف المدير نسخَه. تطابق المحدد مع وسوم القالب شرط صارم؛ إن اختلفا رفض العنقود الملف، وهذا رفض يحميك من مدير لا يجد نسخَه.",
      "التحديث التدريجي (Rolling Update) يستبدل النسخ واحدة تلو الأخرى: يصنع نسخة جديدة، ينتظر صحتها، يحذف قديمة، وهكذا حتى تتبدل كلها دون لحظة توقف كاملة. وإن فشل الجديد توقف الانتشار وبقي القديم يخدم، فلا يسقط موقعك بتحديث سيئ واحد.",
      "كل تحديث يحفظ نسخة من الوصف السابق، فالتراجع (Rollback) أمر واحد يعيد الإصدار الماضي. هذه ليست رفاهية بل خطة نجاة: حدّث بثقة لأن العودة سريعة، وراقب الانتشار حتى يكتمل قبل أن تعلن النجاح.",
    ],
    explanationEn: [
      "A Deployment is a service manager: you say “always 3 copies of this Pod template” and it guards the count. Beneath it an assistant, ReplicaSet, counts copies, makes the missing, removes excess; beneath the assistant, the Pods themselves. A clear chain: manager decides version, assistant counts, rooms run.",
      "The deployment file has a new part: a Pod template, the room description to copy, and a selector matching the template's labels so the manager knows its copies. Selector-template label match is strict; if they differ the cluster rejects the file—a rejection protecting you from a manager that cannot find its copies.",
      "A rolling update replaces copies one by one: make a new copy, wait for its health, delete an old one, until all are swapped with no moment of full downtime. If the new fails, the rollout stalls and the old keeps serving, so one bad update does not drop your site.",
      "Each update saves the previous description, so rollback is one command restoring the past version. This is not luxury but a rescue plan: update confidently because return is fast, and watch the rollout complete before declaring success.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: نشر بثلاث نسخ",
          en: "Start here: a deployment with three copies",
        },
        paragraphs: {
          ar: [
            "ملف نشر المتجر: ثلاث نسخ واجهة. اقرأه ببطء؛ أغلبه قالب Pod الذي تعرفه، والجديد حوله: عدد النسخ والمحدد والقالب.",
            "طبّقه ثم اعرض النشر والنسخ؛ سترى ثلاث غرف بأسماء مولّدة تحمل اسم النشر.",
          ],
          en: [
            "The store deployment file: three frontend copies. Read slowly; most is the Pod template you know, the new parts wrap it: replica count, selector, template.",
            "Apply it and list deployment and copies; you will see three rooms with generated names carrying the deployment name.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: store-web\n  labels:\n    app: store\n    tier: web\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: store\n      tier: web\n  template:\n    metadata:\n      labels:\n        app: store\n        tier: web\n    spec:\n      containers:\n        - name: web\n          image: nginx:1.27-alpine\n          ports:\n            - containerPort: 80",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion: apps/v1 لأن النشر من مجموعة التطبيقات. (2) kind: Deployment مدير خدمة. (3-7) اسم النشر ووسماه. (8) spec المواصفات. (9) replicas: 3 العدد المطلوب دائمًا. (10-13) selector بمحدد matchLabels يطابق وسوم القالب حرفيًا. (14) template قالب الغرفة التي تُنسخ. (15-18) وسوم القالب نفس وسوم المحدد. (19-25) مواصفات القالب: حاوية nginx على المنفذ 80 كما عرفت. لاحظ التطابق الثلاثي: محدد ووسوم قالب واسم متسق.",
            en: "Line by line: (1) apiVersion: apps/v1 because deployments are in the apps group. (2) kind: Deployment, a service manager. (3-7) deployment name and its two labels. (8) spec. (9) replicas: 3, the always-desired count. (10-13) selector with matchLabels matching template labels exactly. (14) template, the room blueprint to copy. (15-18) template labels, identical to the selector. (19-25) template spec: nginx container on port 80 as you know. Notice the triple match: selector, template labels, consistent name.",
          },
          expectedOutput:
            "deployment.apps/store-web created\nNAME        READY   UP-TO-DATE   AVAILABLE\nstore-web   3/3     3            3",
        },
      },
      {
        title: {
          ar: "احذف نسخة وشاهد الإصلاح الذاتي",
          en: "Delete a copy and watch self-healing",
        },
        paragraphs: {
          ar: [
            "الآن البرهان الذي وعدنا به: احذف Pod واحدًا من الثلاثة وراقب. خلال ثوانٍ تولد نسخة جديدة باسم جديد ويعود العدد 3. لم تأمر أحدًا؛ الحارس رأى الفرق وسدّه.",
            "كرر الحذف مرة ثانية لتترسخ الثقة: هذا سلوك النظام لا صدفة.",
          ],
          en: [
            "Now the promised proof: delete one of the three Pods and watch. Within seconds a new copy is born with a new name and the count returns to 3. You commanded nobody; the guardian saw the gap and closed it.",
            "Repeat the deletion once more to cement trust: this is system behavior, not luck.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get pods -l app=store\nkubectl delete pod -l app=store --field-selector=status.phase=Running --wait=false\nkubectl get pods -l app=store -w",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اعرض النسخ الثلاث وأسماءها المولّدة. (2) احذف نسخ المجموعة العاملة دون انتظار، أو احذف اسمًا واحدًا بعينه من القائمة وهو الأوضح للتعلم. (3) راقب حيًا: نسخة تختفي وأخرى تولد حتى يستقر العدد 3. الاسم الجديد دليل أن الغرفة جديدة لا عودة القديمة.",
            en: "Line by line: (1) list the three copies and generated names. (2) delete running copies of the set without waiting—or delete one specific name from the list, clearer for learning. (3) watch live: a copy vanishes, another is born, count settles at 3. The new name proves a new room, not the old one's return.",
          },
          expectedOutput:
            "NAME                         READY   STATUS\nstore-web-7d9c8f6b5-abc12    1/1     Running\nstore-web-7d9c8f6b5-def34    1/1     Running\nstore-web-7d9c8f6b5-ghi56    1/1     Running",
        },
        table: {
          title: {
            ar: "قرار: كم نسخة وكيف أُحدّث؟",
            en: "Decision: how many copies and how to update?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تطوير محلي خفيف",
                "نسخة أو نسختان",
                "توفير موارد الجهاز",
              ],
              cellsEn: [
                "Light local development",
                "One or two copies",
                "Save machine resources",
              ],
            },
            {
              cellsAr: [
                "خدمة إنتاج تتحمل سقوط عقدة",
                "3 نسخ فأكثر موزعة",
                "بقاء عند الفشل",
              ],
              cellsEn: [
                "Production surviving a node fall",
                "3+ copies spread out",
                "Survival through failure",
              ],
            },
            {
              cellsAr: ["تحديث آمن معتاد", "تدريجي افتراضي", "لا توقف كامل"],
              cellsEn: [
                "Routine safe update",
                "Rolling by default",
                "No full downtime",
              ],
            },
            {
              cellsAr: [
                "تحديث قاعدة بيانات حساسة",
                "خطة خاصة لا تدريجي أعمى",
                "توافق المخطط أولًا",
              ],
              cellsEn: [
                "Sensitive database update",
                "Special plan, not blind rolling",
                "Schema compatibility first",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدّث تدريجيًا وتراجع عند الحاجة",
          en: "Update gradually and roll back when needed",
        },
        paragraphs: {
          ar: [
            "غيّر الصورة في الملف إلى إصدار آخر وطبّق، ثم راقب حالة الانتشار حتى يكتمل. بعدها جرّب صورة غير موجودة لترى الانتشار يتوقف والقديم يخدم، ثم تراجع بأمر واحد.",
            "سجلّ الانتشارات يحفظ التاريخ؛ اعرضه قبل التراجع لتعرف إلى أين تعود.",
          ],
          en: [
            "Change the image in the file to another version, apply, and watch rollout status until complete. Then try a nonexistent image to see the rollout stall while the old serves, and roll back with one command.",
            "Rollout history keeps the record; view it before rolling back to know where you return to.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl set image deployment/store-web web=nginx:1.26-alpine\nkubectl rollout status deployment/store-web\nkubectl rollout history deployment/store-web\nkubectl rollout undo deployment/store-web",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) غيّر صورة حاوية web في النشر إلى إصدار أقدم للتجربة، فيبدأ استبدال تدريجي. (2) راقب الانتشار حتى رسالة الاكتمال؛ لا تعلن نجاحًا قبلها. (3) اعرض تاريخ الإصدارات المحفوظة. (4) تراجع إلى الإصدار السابق بأمر واحد، فينتشر العودة تدريجيًا أيضًا.",
            en: "Line by line: (1) change the web container image in the deployment to an older version for practice; gradual replacement begins. (2) watch the rollout until the completion message; declare no success before it. (3) show saved revision history. (4) roll back to the previous version in one command; the return also rolls gradually.",
          },
          expectedOutput:
            'deployment.apps/store-web image updated\ndeployment "store-web" successfully rolled out',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب الانتشار حتى يكتمل",
            en: "Tip: watch the rollout to completion",
          },
          body: {
            ar: "أمر التحديث لا يعني نجاحه. rollout status هو إعلان النجاح الحقيقي، وغيابه يعني انتشارًا متوقفًا يحتاج تشخيصًا.",
            en: "An update command is not its success. rollout status is the real success declaration; its absence means a stalled rollout needing diagnosis.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محدد لا يطابق وسوم القالب",
          en: "Mistake: selector not matching template labels",
        },
        body: {
          ar: "يرفض العنقود الملف؛ طابق الوسوم حرفيًا في الموضعين.",
          en: "The cluster rejects the file; match labels exactly in both places.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل Pod مولّد بدل النشر",
          en: "Mistake: editing a generated Pod instead of the deployment",
        },
        body: {
          ar: "تعديلك يزول مع النسخة التالية؛ غيّر وصف المدير.",
          en: "Your edit vanishes with the next copy; change the manager's description.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إعلان نجاح تحديث قبل اكتمال الانتشار",
          en: "Mistake: declaring update success before rollout completes",
        },
        body: {
          ar: "انتظر rollout status وافحص النسخ الجديدة.",
          en: "Wait for rollout status and inspect the new copies.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إصلاح ذاتي موثق",
          en: "Exercise: documented self-healing",
        },
        prompt: {
          ar: "طبّق نشرًا بثلاث نسخ، سجّل الأسماء، احذف نسخة باسمها، وراقب حتى عودة العدد وسجّل الاسم الجديد.",
          en: "Apply a three-copy deployment, record names, delete one copy by name, watch until count returns, record the new name.",
        },
        requirements: {
          ar: ["أسماء قبل وبعد في ملاحظاتك.", "شرح بجملة من صنع البديل."],
          en: [
            "Names before and after in your notes.",
            "One sentence on who made the replacement.",
          ],
        },
        hint: {
          ar: "المراقبة بـ-w أثناء الحذف في طرفية ثانية.",
          en: "Watch with -w while deleting in a second terminal.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f deployment.yaml\nkubectl get pods -l app=store\nkubectl delete pod <one-pod-name>\nkubectl get pods -l app=store -w",
          explanation: {
            ar: "الحارس سد الفرق دون أمر منك؛ هذا قلب Kubernetes.",
            en: "The guardian closed the gap without your command; that is Kubernetes' heart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحديث فاشل وتراجع",
          en: "Exercise: failed update and rollback",
        },
        prompt: {
          ar: "حدّث الصورة إلى اسم غير موجود، لاحظ توقف الانتشار وبقاء القديم، ثم تراجع وتحقق من الاكتمال.",
          en: "Update the image to a nonexistent name, notice the stalled rollout and old copies serving, then roll back and verify completion.",
        },
        requirements: {
          ar: ["لا تحذف النشر كله.", "تحقق بـrollout status بعد التراجع."],
          en: [
            "Do not delete the whole deployment.",
            "Verify with rollout status after rollback.",
          ],
        },
        hint: {
          ar: "صورة مثل nginx:does-not-exist تكفي.",
          en: "An image like nginx:does-not-exist suffices.",
        },
        solution: {
          language: "bash",
          code: "kubectl set image deployment/store-web web=nginx:does-not-exist\nkubectl rollout status deployment/store-web --timeout=30s\nkubectl rollout undo deployment/store-web\nkubectl rollout status deployment/store-web",
          explanation: {
            ar: "فشل آمن وعودة سريعة؛ لهذا نحدّث بثقة.",
            en: "Safe failure and fast return; that is why we update confidently.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Deployment مدير يحرس عدد نسخ قالب Pod.",
      "المحدد يجب أن يطابق وسوم القالب حرفيًا.",
      "حذف نسخة يولّد بديلًا تلقائيًا باسم جديد.",
      "التحديث التدريجي يستبدل بلا توقف كامل.",
      "التراجع أمر واحد إلى الإصدار السابق.",
    ],
    takeawaysEn: [
      "A Deployment guards the copy count of a Pod template.",
      "The selector must match template labels exactly.",
      "Deleting a copy automatically births a replacement with a new name.",
      "Rolling updates replace without full downtime.",
      "Rollback is one command to the previous version.",
    ],
    glossary: [
      {
        term: "Deployment",
        definition: {
          ar: "نشر: مدير يحرس نسخ خدمة ويحدّثها.",
          en: "Manager guarding and updating service copies.",
        },
      },
      {
        term: "ReplicaSet",
        definition: {
          ar: "مساعد يعدّ النسخ ويصنع الناقص.",
          en: "Assistant counting copies and making the missing.",
        },
      },
      {
        term: "Replicas",
        definition: {
          ar: "عدد النسخ المطلوب دائمًا.",
          en: "The always-desired copy count.",
        },
      },
      {
        term: "Rolling update",
        definition: {
          ar: "تحديث تدريجي يستبدل النسخ تباعًا.",
          en: "Gradual update replacing copies in turn.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "تراجع إلى إصدار سابق محفوظ.",
          en: "Return to a saved previous version.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: deployment\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: store-web\nspec:\n  replicas: 3\n  selector:\n    matchLabels: {app: store, tier: web}\n  template:\n    metadata:\n      labels: {app: store, tier: web}\n    spec:\n      containers:\n        - name: web\n          image: nginx:1.27-alpine\n          ports: [{containerPort: 80}]",
    quiz: [
      {
        questionAr:
          "حذفت Pod من نشر بثلاث نسخ فعاد العدد 3 باسم جديد. من صنع البديل؟",
        questionEn:
          "You deleted a Pod from a three-copy deployment and count returned to 3 with a new name. Who made the replacement?",
        optionsAr: [
          "متحكم النشر عبر ReplicaSet سد فرق العدد",
          "الـPod نفسه عاد من الحذف",
          "المتصفح أعاد التحميل",
          "السجل أرسل نسخة",
        ],
        optionsEn: [
          "The deployment controller via ReplicaSet closed the count gap",
          "The Pod itself returned from deletion",
          "The browser reloaded",
          "The registry sent a copy",
        ],
        answer: 0,
        explanationAr: "الحارس يعدّ ويصنع الناقص؛ الغرفة جديدة باسم جديد.",
        explanationEn:
          "The guardian counts and makes the missing; the room is new with a new name.",
      },
      {
        questionAr:
          "ملف نشر رُفض لأن المحدد لا يطابق وسوم القالب. قيمة هذا الرفض؟",
        questionEn:
          "A deployment file was rejected because selector mismatches template labels. Value of this rejection?",
        optionsAr: [
          "إزعاج بلا فائدة",
          "يحميك من مدير لا يجد نسخَه فيفقد السيطرة",
          "يجعل الملف أطول",
          "يخفي الخطأ الحقيقي",
        ],
        optionsEn: [
          "Pointless annoyance",
          "Protects you from a manager that cannot find its copies and loses control",
          "Makes the file longer",
          "Hides the real error",
        ],
        answer: 1,
        explanationAr: "رفض مبكر واضح خير من فوضى صامتة.",
        explanationEn: "Early clear rejection beats silent chaos.",
      },
      {
        questionAr: "تحديث صورة فشل والنسخ القديمة تخدم. التصرف المهني؟",
        questionEn:
          "An image update failed and old copies serve. Professional action?",
        optionsAr: [
          "حذف النشر كله فورًا",
          "تجاهل الأمر ما دام الموقع يعمل",
          "فحص سبب الفشل ثم تراجع أو إصلاح ومراقبة الانتشار",
          "زيادة النسخ عشوائيًا",
        ],
        optionsEn: [
          "Delete the whole deployment at once",
          "Ignore it while the site works",
          "Inspect the failure, then roll back or fix and watch the rollout",
          "Randomly increase copies",
        ],
        answer: 2,
        explanationAr: "الانتشار المتوقف حالة تحتاج قرارًا موثقًا لا تجاهلًا.",
        explanationEn:
          "A stalled rollout needs a documented decision, not ignoring.",
      },
      {
        questionAr: "تريد تعديل صورة خدمة منشورة. أين تعدّل؟",
        questionEn:
          "You want to change a deployed service's image. Where do you edit?",
        optionsAr: [
          "Pod واحد مولّد مباشرة",
          "اسم العقدة",
          "ملف إعدادات جهازك فقط",
          "وصف Deployment ثم تطبيق ومراقبة انتشار",
        ],
        optionsEn: [
          "One generated Pod directly",
          "The node name",
          "Only your machine's config file",
          "The Deployment description, then apply and watch rollout",
        ],
        answer: 3,
        explanationAr: "غيّر وصف المدير فيتغير كل النسخ بانتظام.",
        explanationEn:
          "Change the manager's description and all copies change in order.",
      },
    ],
  },
  {
    slug: "services-dns-discovery",
    titleAr: "الخدمات (Services) واكتشاف الأسماء (DNS): عنوان ثابت لنسخ تتغير",
    titleEn: "Services and DNS discovery: a stable address for changing copies",
    summaryAr:
      "النسخ تولد وتموت وعناوينها تتغير، فكيف يجدها الزوار وبعضها بعضًا؟ خدمة (Service) تعطي عنوانًا واسمًا ثابتين وتوزع الطلبات على النسخ السليمة، وتتعلم أنواعها ومتى تستخدم كلًا.",
    summaryEn:
      "Copies are born, die, and change addresses—how do visitors and copies find each other? A Service gives a stable address and name and spreads requests over healthy copies; you learn its types and when to use each.",
    duration: "95 دقيقة",
    source: "https://kubernetes.io/docs/concepts/services-networking/service/",
    prerequisitesAr: [
      "نشر بثلاث نسخ ووسوم ومحددات.",
      "فهم أن Pod عابر وعنوانه يتغير.",
    ],
    prerequisitesEn: [
      "Three-copy deployment, labels, selectors.",
      "Understanding Pods are transient and addresses change.",
    ],
    objectivesAr: [
      "شرح مشكلة العناوين المتغيرة وحل الخدمة.",
      "كتابة خدمة ClusterIP بمحدد ومنفذين.",
      "التمييز بين ClusterIP وNodePort وLoadBalancer.",
      "استخدام اسم DNS الداخلي للوصول لخدمة.",
      "تشخيص خدمة بلا نسخ خلفها عبر endpoints.",
    ],
    objectivesEn: [
      "Explain the changing-address problem and the Service solution.",
      "Write a ClusterIP service with selector and ports.",
      "Distinguish ClusterIP, NodePort, and LoadBalancer.",
      "Use the internal DNS name to reach a service.",
      "Diagnose a service with no copies behind it via endpoints.",
    ],
    explanationAr: [
      "كل Pod له عنوان شبكي (IP) خاص، لكن النسخ تولد وتموت فتتغير العناوين باستمرار. لو حفظ الزائر عنوان نسخة بعينها لانقطع عند موتها. الخدمة (Service) واجهة ثابتة: اسم وعنوان لا يتغيران، خلفهما مجموعة نسخ تتغير بحرية، والطلبات توزع على السليمة منها فقط.",
      "الخدمة تجد نسخها بالوسوم كما تعلمت: محدد يقول app=store وtier=web فتصبح كل نسخة مطابقة وسليمة هدفًا. قائمة الأهداف الحالية تسمى نقاط النهاية (Endpoints)، وفحصها أول خطوة عند خدمة لا ترد: إن كانت فارغة فالمحدد لا يطابق نسخًا سليمة.",
      "أنواع الخدمة بحسب من يصل إليها: ClusterIP داخلية فقط داخل العنقود وهي الافتراضية والأكثر أمانًا، وNodePort تفتح منفذًا على كل عقدة للوصول من الخارج ببساطة للتعلم، وLoadBalancer تطلب موزّع حمل من مزود السحابة لزوار الإنترنت في الإنتاج. ابدأ بالأضيق ووسّع عند الحاجة فقط.",
      "داخل العنقود تنادي الخدمات بعضها بالاسم لا العنوان: اسم الخدمة وحده داخل نفس المساحة، أو الاسم الكامل مع المساحة. نظام أسماء داخلي (DNS) يترجم الاسم إلى عنوان الخدمة الثابت. هكذا يكتب برنامجك «اتصل بـstore-api» ولا يعرف ولا يهتم كم نسخة خلف الاسم.",
    ],
    explanationEn: [
      "Each Pod has its own IP address, but copies are born and die so addresses constantly change. If a visitor memorized one copy's address, its death would cut them off. A Service is a stable front: an unchanging name and address, behind which copies change freely, with requests spread over healthy ones only.",
      "The service finds copies by labels as you learned: a selector saying app=store and tier=web makes every matching healthy copy a target. The current target list is called endpoints, and checking it is the first step when a service does not answer: if empty, the selector matches no healthy copies.",
      "Service types follow who may reach them: ClusterIP is internal-only inside the cluster, the default and safest; NodePort opens a port on every node for simple external access while learning; LoadBalancer asks the cloud provider for a load balancer for internet visitors in production. Start narrowest and widen only when needed.",
      "Inside the cluster, services call each other by name, not address: the service name alone within the same namespace, or the full name with namespace. An internal DNS translates the name to the service's stable address. So your program writes “connect to store-api” and neither knows nor cares how many copies stand behind the name.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: خدمة داخلية ثابتة",
          en: "Start here: a stable internal service",
        },
        paragraphs: {
          ar: [
            "ملف خدمة لواجهة المتجر داخل العنقود فقط. لاحظ المحدد يطابق وسوم نسخ النشر، والمنفذ الذي تناديه الخدمات والمنفذ الهدف داخل الحاوية.",
            "طبّقه مع النشر السابق واعرض الخدمة ونقاط نهايتها؛ يجب أن ترى ثلاث نسخ أهدافًا.",
          ],
          en: [
            "A service file for the store frontend, internal to the cluster only. Notice the selector matches the deployment copies' labels, plus the port services call and the target port inside the container.",
            "Apply it with the previous deployment and list the service and its endpoints; you should see three copy targets.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: v1\nkind: Service\nmetadata:\n  name: store-web\n  labels:\n    app: store\n    tier: web\nspec:\n  type: ClusterIP\n  selector:\n    app: store\n    tier: web\n  ports:\n    - port: 80\n      targetPort: 80",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion: v1. (2) kind: Service واجهة ثابتة. (3-7) الاسم والوسمان. (8) spec المواصفات. (9) type: ClusterIP داخلية فقط. (10-12) selector يختار النسخ بوسمي app وtier. (13) ports قائمة المنافذ. (14) port: 80 المنفذ الذي تناديه الخدمات على اسم الخدمة. (15) targetPort: 80 المنفذ داخل الحاوية الذي يستقبل فعلًا. تطابق الرقمين هنا صدفة تعليمية؛ قد يختلفان.",
            en: "Line by line: (1) apiVersion: v1. (2) kind: Service, a stable front. (3-7) name and two labels. (8) spec. (9) type: ClusterIP, internal only. (10-12) selector choosing copies by app and tier labels. (13) ports list. (14) port: 80, the port services call on the service name. (15) targetPort: 80, the port inside the container actually receiving. Equal numbers here are a teaching coincidence; they may differ.",
          },
          expectedOutput:
            "service/store-web created\nNAME        TYPE        CLUSTER-IP     PORT(S)\nstore-web   ClusterIP   10.96.12.34    80/TCP",
        },
      },
      {
        title: {
          ar: "نادِ الخدمة بالاسم من الداخل",
          en: "Call the service by name from inside",
        },
        paragraphs: {
          ar: [
            "شغّل Pod أدوات مؤقتًا داخل العنقود واطلب اسم الخدمة. ستحصل على صفحة nginx دون معرفة أي نسخة ردّت، وهذا هو المقصود: الاسم ثابت والنسخ خلفه تتبدل.",
            "كرر الطلب مرات ولاحظ في سجلات النسخ توزع الردود عليها.",
          ],
          en: [
            "Run a temporary tools Pod inside the cluster and request the service name. You get the nginx page without knowing which copy answered—that is the point: the name is stable, copies behind it rotate.",
            "Repeat the request and notice replies spreading across copies in their logs.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl run tools --rm -it --image=busybox:1.36 --restart=Never -- wget -qO- http://store-web | head -5\nkubectl get endpoints store-web",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) kubectl run يشغّل Pod مؤقتًا اسمه tools بصورة أدوات busybox، و--rm يحذفه بعد الانتهاء، و-it تفاعلي، و--restart=Never لا يعاد، وبعد الشرطتين الأمر داخل الحاوية: wget يطلب http://store-web بالاسم فقط، و-qO- يطبع الصفحة، وhead يعرض أول أسطر. (2) اعرض نقاط النهاية: عناوين النسخ السليمة خلف الخدمة الآن.",
            en: "Line by line: (1) kubectl run starts a temporary Pod named tools with the busybox tools image; --rm deletes it after; -it is interactive; --restart=Never means no restart; after the double dash is the in-container command: wget requests http://store-web by name only, -qO- prints the page, head shows first lines. (2) list endpoints: addresses of healthy copies behind the service now.",
          },
          expectedOutput:
            "<title>Welcome to nginx!</title>\nNAME        ENDPOINTS\nstore-web   10.244.0.5:80,10.244.0.6:80,10.244.0.7:80",
        },
        table: {
          title: {
            ar: "قرار: أي نوع خدمة؟",
            en: "Decision: which service type?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة تناديها خدمات داخلية فقط",
                "ClusterIP",
                "أضيق كشف وأأمنه",
              ],
              cellsEn: [
                "Service called only by internal services",
                "ClusterIP",
                "Narrowest, safest exposure",
              ],
            },
            {
              cellsAr: [
                "تجربة محلية من المتصفح",
                "NodePort أو port-forward",
                "بساطة تعلم",
              ],
              cellsEn: [
                "Local browser experiment",
                "NodePort or port-forward",
                "Learning simplicity",
              ],
            },
            {
              cellsAr: [
                "زوار إنترنت في إنتاج سحابي",
                "LoadBalancer أو Ingress",
                "باب مُدار وحماية",
              ],
              cellsEn: [
                "Internet visitors in cloud production",
                "LoadBalancer or Ingress",
                "Managed, protected door",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات داخلية",
                "ClusterIP حتمًا",
                "لا تكشف البيانات للخارج",
              ],
              cellsEn: [
                "Internal database",
                "ClusterIP, certainly",
                "Never expose data outward",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اكشف للخارج بحذر: NodePort للتعلم",
          en: "Expose outward carefully: NodePort for learning",
        },
        paragraphs: {
          ar: [
            "لزيارة الخدمة من متصفحك على العنقود المحلي، نوع NodePort يفتح منفذًا عاليًا على العقدة. في الإنتاج الحقيقي الباب هو LoadBalancer أو Ingress في درس قادم، لا منافذ عقد مكشوفة بلا حماية.",
            "غيّر النوع في الملف وطبّق واعرض الخدمة لترى المنفذ المفتوح، ثم أعدها داخلية بعد التجربة.",
          ],
          en: [
            "To visit the service from your browser on the local cluster, NodePort opens a high port on the node. In real production the door is a LoadBalancer or Ingress in a coming lesson, not unprotected exposed node ports.",
            "Change the type in the file, apply, and list the service to see the opened port, then return it to internal after experimenting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl patch service store-web -p \'{"spec":{"type":"NodePort"}}\'\nkubectl get service store-web\nkubectl patch service store-web -p \'{"spec":{"type":"ClusterIP"}}\'',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) patch يعدّل حقلًا واحدًا في الخدمة: النوع إلى NodePort فيفتح منفذ عقدة. (2) اعرض الخدمة لترى المنفذ بصيغة 80:3xxxx. (3) أعد النوع داخليًا بعد التجربة؛ عادة إغلاق ما فتحته للتعلم. التعديل بالملف وتطبيقه أفضل مهنيًا من patch، وهنا للسرعة التعليمية فقط.",
            en: "Line by line: (1) patch edits one field: type to NodePort, opening a node port. (2) list the service to see the port as 80:3xxxx. (3) return the type to internal after experimenting; the habit of closing what you opened to learn. Editing the file and applying is professionally better than patch; here it is only for teaching speed.",
          },
          expectedOutput:
            "service/store-web patched\nNAME        TYPE       CLUSTER-IP     PORT(S)\nstore-web   NodePort   10.96.12.34    80:31234/TCP",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: ابدأ بالأضيق",
            en: "Security: start narrowest",
          },
          body: {
            ar: "كل كشف خارجي باب يجب حراسته. اجعل الافتراضي ClusterIP، واكشف فقط ما يحتاج زوارًا فعلًا وبأداة الباب الصحيحة.",
            en: "Every external exposure is a door to guard. Default to ClusterIP and expose only what truly needs visitors, through the right door tool.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محدد خدمة لا يطابق وسوم النسخ",
          en: "Mistake: service selector mismatching copy labels",
        },
        body: {
          ar: "نقاط نهاية فارغة وخدمة صامتة؛ طابق الوسوم وافحص endpoints.",
          en: "Empty endpoints and a silent service; match labels and check endpoints.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كشف قاعدة بيانات بـNodePort",
          en: "Mistake: exposing a database via NodePort",
        },
        body: {
          ar: "البيانات داخلية دائمًا؛ الباب للواجهة فقط.",
          en: "Data stays internal always; the door is for the frontend only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مناداة Pod بعنوانه في الشيفرة",
          en: "Mistake: calling a Pod by address in code",
        },
        body: {
          ar: "العنوان يموت مع النسخة؛ نادِ اسم الخدمة الثابت.",
          en: "The address dies with the copy; call the stable service name.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خدمة واسم ونقاط نهاية",
          en: "Exercise: service, name, endpoints",
        },
        prompt: {
          ar: "طبّق نشرًا وخدمة ClusterIP، واطلب الاسم من Pod أدوات، واعرض نقاط النهاية وعددها.",
          en: "Apply a deployment and ClusterIP service, request the name from a tools Pod, and list endpoints with their count.",
        },
        requirements: {
          ar: [
            "الرد صفحة nginx بالاسم فقط.",
            "نقاط النهاية بعدد النسخ السليمة.",
          ],
          en: [
            "Reply is the nginx page by name only.",
            "Endpoints equal healthy copy count.",
          ],
        },
        hint: {
          ar: "أوامر الدرس بالترتيب.",
          en: "Lesson commands in order.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f deployment.yaml\nkubectl apply -f service.yaml\nkubectl get endpoints store-web\nkubectl run tools --rm -it --image=busybox:1.36 --restart=Never -- wget -qO- http://store-web | head -5",
          explanation: {
            ar: "اسم ثابت خلفه نسخ متبدلة؛ هكذا تتكلم الخدمات.",
            en: "A stable name with rotating copies behind it; so services talk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خدمة صامتة شخّصها",
          en: "Exercise: diagnose a silent service",
        },
        prompt: {
          ar: "غيّر وسم محدد الخدمة عمدًا لقيمة لا تطابق، وافحص نقاط النهاية، ثم أصلح وتحقق من عودة الأهداف.",
          en: "Deliberately change the service selector label to a non-matching value, inspect endpoints, fix it, and verify targets return.",
        },
        requirements: {
          ar: ["سجّل endpoints فارغة حرفيًا.", "أصلح بالملف لا بأمر عابر."],
          en: [
            "Record the empty endpoints literally.",
            "Fix via the file, not a transient command.",
          ],
        },
        hint: {
          ar: "قارن وسوم النسخ بمحدد الخدمة.",
          en: "Compare copy labels with the service selector.",
        },
        solution: {
          language: "bash",
          code: "kubectl get endpoints store-web\nkubectl get pods --show-labels\n# fix selector in service.yaml, then:\nkubectl apply -f service.yaml\nkubectl get endpoints store-web",
          explanation: {
            ar: "أول فحص لخدمة صامتة: هل خلفها أهداف أصلًا؟",
            en: "First check for a silent service: are there targets behind it at all?",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخدمة اسم وعنوان ثابتان خلفهما نسخ متبدلة.",
      "المحدد بالوسوم يبني قائمة الأهداف السليمة.",
      "ClusterIP داخلي وNodePort تعليمي وLoadBalancer إنتاجي.",
      "الخدمات تنادي بعضها بالاسم عبر DNS الداخلي.",
      "خدمة صامتة؟ افحص نقاط النهاية أولًا.",
    ],
    takeawaysEn: [
      "A Service is a stable name and address with rotating copies behind.",
      "The label selector builds the healthy target list.",
      "ClusterIP internal, NodePort for learning, LoadBalancer for production.",
      "Services call each other by name via internal DNS.",
      "Silent service? Check endpoints first.",
    ],
    glossary: [
      {
        term: "Service",
        definition: {
          ar: "خدمة: واجهة ثابتة أمام نسخ متبدلة.",
          en: "Stable front before rotating copies.",
        },
      },
      {
        term: "ClusterIP",
        definition: {
          ar: "نوع خدمة داخلي فقط داخل العنقود.",
          en: "Internal-only service type inside the cluster.",
        },
      },
      {
        term: "Endpoints",
        definition: {
          ar: "نقاط نهاية: عناوين النسخ السليمة خلف خدمة.",
          en: "Addresses of healthy copies behind a service.",
        },
      },
      {
        term: "DNS discovery",
        definition: {
          ar: "اكتشاف بالأسماء: ترجمة اسم خدمة لعنوانها.",
          en: "Translating a service name to its address.",
        },
      },
      {
        term: "targetPort",
        definition: {
          ar: "منفذ الحاوية المستقبل فعلًا خلف الخدمة.",
          en: "The container port actually receiving behind the service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: service\napiVersion: v1\nkind: Service\nmetadata:\n  name: store-web\nspec:\n  type: ClusterIP\n  selector: {app: store, tier: web}\n  ports:\n    - port: 80\n      targetPort: 80",
    quiz: [
      {
        questionAr:
          "نسخة ماتت وولدت أخرى بعنوان جديد، والزوار لم يشعروا. لماذا؟",
        questionEn:
          "A copy died, another was born with a new address, visitors noticed nothing. Why?",
        optionsAr: [
          "الخدمة اسم ثابت يوزع على السليمة الحالية",
          "الزوار حفظوا كل العناوين",
          "المتصفح أصلح العنوان",
          "النسخة لم تمت حقًا",
        ],
        optionsEn: [
          "The service is a stable name spreading over current healthy copies",
          "Visitors memorized all addresses",
          "The browser fixed the address",
          "The copy never really died",
        ],
        answer: 0,
        explanationAr: "الثبات في الواجهة والتبدل خلفها.",
        explanationEn: "Stability at the front, rotation behind it.",
      },
      {
        questionAr: "خدمة لا ترد ونقاط نهايتها فارغة. السبب الأرجح؟",
        questionEn:
          "A service does not answer and endpoints are empty. Most likely cause?",
        optionsAr: [
          "الإنترنت مقطوع عالميًا",
          "محددها لا يطابق وسوم نسخ سليمة",
          "اسم الخدمة طويل",
          "العنقود يحتاج إعادة تسمية",
        ],
        optionsEn: [
          "The internet is globally down",
          "Its selector matches no healthy copy labels",
          "The service name is long",
          "The cluster needs renaming",
        ],
        answer: 1,
        explanationAr: "لا أهداف يعني لا رد؛ طابق الوسوم.",
        explanationEn: "No targets means no answer; match the labels.",
      },
      {
        questionAr: "قاعدة بيانات يناديها خادمك الداخلي فقط. نوع خدمتها؟",
        questionEn:
          "A database called only by your internal server. Its service type?",
        optionsAr: [
          "NodePort مكشوف",
          "LoadBalancer للإنترنت",
          "ClusterIP داخلي فقط",
          "بلا خدمة وعنوان Pod مباشر",
        ],
        optionsEn: [
          "Exposed NodePort",
          "LoadBalancer to the internet",
          "ClusterIP, internal only",
          "No service, direct Pod address",
        ],
        answer: 2,
        explanationAr: "البيانات لا تُكشف؛ أضيق باب يكفي.",
        explanationEn: "Data is never exposed; the narrowest door suffices.",
      },
      {
        questionAr:
          "برنامجك يتصل بـstore-api بالاسم داخل العنقود. من يترجم الاسم؟",
        questionEn:
          "Your program connects to store-api by name inside the cluster. Who translates the name?",
        optionsAr: [
          "كل نسخة بنفسها",
          "متصفح الزائر",
          "السجل Registry",
          "DNS الداخلي إلى عنوان الخدمة الثابت",
        ],
        optionsEn: [
          "Each copy by itself",
          "The visitor's browser",
          "The registry",
          "Internal DNS to the service's stable address",
        ],
        answer: 3,
        explanationAr: "اكتشاف الأسماء قلب تواصل الخدمات.",
        explanationEn: "Name discovery is the heart of service communication.",
      },
    ],
  },
];
