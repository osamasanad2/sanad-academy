import type { CourseLesson } from "@/data/course-types";

export const kubernetesUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "configmaps-secrets-env",
    titleAr: "الإعدادات والأسرار (ConfigMaps & Secrets): فصل الإعداد عن الصورة",
    titleEn: "ConfigMaps and Secrets: separating configuration from the image",
    summaryAr:
      "صورة واحدة تعمل في التطوير والإنتاج بإعدادات مختلفة: ConfigMap للإعدادات العادية وSecret للحساسة، تُحقن متغيرات بيئة أو ملفات، دون إعادة بناء الصورة ودون أسرار في Git.",
    summaryEn:
      "One image runs in development and production with different settings: ConfigMap for ordinary configuration and Secret for sensitive values, injected as environment variables or files—without rebuilding the image and without secrets in Git.",
    duration: "95 دقيقة",
    source: "https://kubernetes.io/docs/concepts/configuration/configmap/",
    prerequisitesAr: [
      "نشر وخدمة يعملان ووسوم.",
      "فهم متغير البيئة: قيمة يقرأها البرنامج عند بدئه.",
    ],
    prerequisitesEn: [
      "Working deployment and service, labels.",
      "Environment variable: a value a program reads at startup.",
    ],
    objectivesAr: [
      "شرح لماذا تُفصل الإعدادات عن الصورة.",
      "إنشاء ConfigMap وحقنه متغيرات وملفات.",
      "إنشاء Secret واستخدامه دون كشفه في Git أو السجلات.",
      "فهم أن تغيير الإعداد يحتاج إعادة تشغيل النسخ غالبًا.",
      "الحكم ما يذهب ConfigMap وما يذهب Secret ومدير أسرار.",
    ],
    objectivesEn: [
      "Explain why configuration is separated from the image.",
      "Create a ConfigMap and inject it as variables and files.",
      "Create and use a Secret without exposing it in Git or logs.",
      "Understand config changes usually need copy restarts.",
      "Judge what goes to ConfigMap vs Secret vs a secret manager.",
    ],
    explanationAr: [
      "صورتك يجب أن تكون واحدة لكل البيئات: نفس القالب في التطوير والإنتاج، والفرق في الإعدادات حوله كعنوان قاعدة البيانات ومستوى السجلات. لو خبزت الإعدادات داخل الصورة صنعت صورة لكل بيئة واختبرت غير ما تنشر. فصل الإعداد عن الصورة قاعدة مهنية أولى.",
      "ConfigMap صندوق إعدادات عادية غير حساسة: مفاتيح وقيم نصية تحقنها في الحاوية متغيرات بيئة (Environment Variables) يقرأها البرنامج عند بدئه، أو ملفات يقرأها من مجلد. تغيير الصندوق لا يغيّر الصورة، لكن النسخ العاملة لا تلتقط متغيرات جديدة حتى تُعاد، وسنرى إعادة انتشار آمنة.",
      "Secret صندوق القيم الحساسة: كلمات مرور ومفاتيح. هو مشفر ترميزيًا (Base64) في الملفات وهذا ترميز لا تشفير حماية، فلا تضع Secret بملف في Git ظنًا أنه آمن. في العنقود يُحفظ في etcd ويجب تشفيره عند السكون وتقييد من يقرأه بصلاحيات، وفي الإنتاج الجاد مدير أسرار خارجي يغذيه ويدوّره.",
      "قاعدة اختيار بسيطة: إن كان كشف القيمة محرجًا فقط فهي ConfigMap، وإن كان كشفها اختراقًا فهي Secret بصلاحيات ضيقة، وإن كانت مفتاح إنتاج طويل العمر فمدير أسرار مع تدوير. ولا تطبع الأسرار في السجلات أبدًا؛ سجلّك يقرأه كثيرون.",
    ],
    explanationEn: [
      "Your image should be one for all environments: same mold in development and production, differing in surrounding settings like database address and log level. Baking settings into the image makes an image per environment and tests something other than what you ship. Separating config from image is a first professional rule.",
      "A ConfigMap is a box of ordinary non-sensitive settings: text keys and values injected into the container as environment variables the program reads at startup, or as files read from a folder. Changing the box does not change the image, but running copies do not pick up new variables until restarted; we will see a safe rollout restart.",
      "A Secret is the box for sensitive values: passwords and keys. In files it is Base64-encoded, and encoding is not protective encryption, so never commit a Secret file to Git thinking it safe. In the cluster it lives in etcd and must be encrypted at rest with read access restricted; in serious production an external secret manager feeds and rotates it.",
      "A simple choice rule: if revealing a value is merely embarrassing it is a ConfigMap; if revealing it is a breach it is a Secret with tight permissions; if it is a long-lived production key, a secret manager with rotation. And never print secrets into logs; many people read your logs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: إعدادات متجر في ConfigMap",
          en: "Start here: store settings in a ConfigMap",
        },
        paragraphs: {
          ar: [
            "صندوق إعدادات لمتجرنا: اسم المتجر وبيئته ومستوى السجلات. ثم نحقنه في نشر الواجهة متغيرات بيئة ونقرأها من داخل نسخة.",
            "غيّر قيمة واحدة بعدها ولاحظ أن النسخ العاملة لم تتغير حتى إعادة الانتشار؛ هذا سلوك متوقع لا عطل.",
          ],
          en: [
            "A settings box for our store: store name, environment, log level. Then we inject it into the frontend deployment as environment variables and read them inside a copy.",
            "Change one value afterwards and notice running copies unchanged until a rollout restart; expected behavior, not a fault.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: store-config\n  labels:\n    app: store\ndata:\n  STORE_NAME: Sanad Store\n  APP_ENV: dev\n  LOG_LEVEL: info",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion: v1. (2) kind: ConfigMap صندوق إعدادات عادية. (3-6) الاسم ووسم التطبيق. (7) data بداية المفاتيح والقيم. (8) STORE_NAME اسم المتجر. (9) APP_ENV البيئة تطوير. (10) LOG_LEVEL مستوى السجلات. كل القيم نصوص حتى الأرقام، والبرنامج يحوّلها عند القراءة.",
            en: "Line by line: (1) apiVersion: v1. (2) kind: ConfigMap, an ordinary settings box. (3-6) name and app label. (7) data starts keys and values. (8) STORE_NAME, the store name. (9) APP_ENV, development environment. (10) LOG_LEVEL, log verbosity. All values are text, even numbers; the program converts on read.",
          },
          expectedOutput: "configmap/store-config created",
        },
      },
      {
        title: {
          ar: "احقن الإعدادات في النشر",
          en: "Inject settings into the deployment",
        },
        paragraphs: {
          ar: [
            "في قالب Pod أضف envFrom يشير إلى الصندوق، فتصبح كل مفاتيحه متغيرات بيئة في الحاوية. بديل أدق: env لكل متغير على حدة عندما تريد اختيار بعض المفاتيح أو إعادة تسميتها.",
            "بعد التطبيق اقرأ المتغيرات من داخل نسخة بأمر exec الذي ينفذ أمرًا داخل حاوية عاملة.",
          ],
          en: [
            "In the Pod template add envFrom pointing at the box, so all its keys become environment variables in the container. A finer alternative: env per variable when you want selected keys or renaming.",
            "After applying, read the variables inside a copy with exec, which runs a command inside a running container.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl apply -f configmap.yaml\nkubectl set env deployment/store-web --from=configmap/store-config\nkubectl rollout status deployment/store-web\nkubectl exec deploy/store-web -- printenv STORE_NAME APP_ENV",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) طبّق صندوق الإعدادات. (2) احقن مفاتيحه متغيرات في نشر الواجهة؛ هذا يغيّر قالب Pod فينتشر تحديث تدريجي. (3) انتظر اكتمال الانتشار. (4) نفّذ printenv داخل نسخة لقراءة متغيرين حرفيًا. في العمل المهني تكتب envFrom في ملف النشر وتطبّقه، والأمر هنا للتعليم السريع.",
            en: "Line by line: (1) apply the settings box. (2) inject its keys as variables into the frontend deployment; this changes the Pod template so a rolling update spreads. (3) wait for rollout completion. (4) run printenv inside a copy to read two variables literally. Professionally you write envFrom in the deployment file and apply; the command here is for quick learning.",
          },
          expectedOutput: "configmap/store-config created\nSanad Store\ndev",
        },
        table: {
          title: {
            ar: "قرار: ConfigMap أم Secret أم مدير أسرار؟",
            en: "Decision: ConfigMap, Secret, or secret manager?",
          },
          headers: {
            ar: ["القيمة", "الاختيار", "لماذا"],
            en: ["Value", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "اسم متجر ومستوى سجلات",
                "ConfigMap",
                "عادية غير حساسة",
              ],
              cellsEn: [
                "Store name and log level",
                "ConfigMap",
                "Ordinary, non-sensitive",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور قاعدة تطوير",
                "Secret بصلاحيات ضيقة",
                "كشفها اختراق",
              ],
              cellsEn: [
                "Dev database password",
                "Secret, tight permissions",
                "Revealing it is a breach",
              ],
            },
            {
              cellsAr: [
                "مفتاح دفع إنتاجي طويل العمر",
                "مدير أسرار مع تدوير",
                "تدوير وتدقيق مركزي",
              ],
              cellsEn: [
                "Long-lived production payment key",
                "Secret manager with rotation",
                "Central rotation and audit",
              ],
            },
            {
              cellsAr: [
                "ملف إعدادات كبير يقرأه البرنامج",
                "ConfigMap كملفات",
                "حقن مجلد لا متغيرات",
              ],
              cellsEn: [
                "Large config file the program reads",
                "ConfigMap as files",
                "Folder injection, not variables",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سرّ بلا كشف: إنشاء واستخدام آمن",
          en: "A secret without exposure: safe creation and use",
        },
        paragraphs: {
          ar: [
            "أنشئ Secret من قيمة في طرفيتك لا من ملف محفوظ، واحقنه، وتأكد من وجوده دون طباعة قيمته. في الإنتاج تأتي القيمة من مدير أسرار وتُدوّر دوريًا.",
            "إن وصل سرّ إلى Git أو سجلّ، اعتبره مسربًا ودوّره فورًا؛ الحذف وحده لا يكفي لأن النسخ والتاريخ يحتفظان به.",
          ],
          en: [
            "Create a Secret from a value in your terminal, not a saved file, inject it, and confirm its presence without printing its value. In production the value comes from a secret manager and rotates regularly.",
            "If a secret reaches Git or a log, treat it as leaked and rotate immediately; deletion alone is insufficient because copies and history retain it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl create secret generic store-secret --from-literal=API_KEY=dev-only-change-me\nkubectl set env deployment/store-web --from=secret/store-secret\nkubectl get secret store-secret",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أنشئ سرًا عامًا اسمه store-secret بمفتاح API_KEY وقيمة تطوير مؤقتة؛ لا تستخدم قيمة حقيقية في أمر يبقى في سجل الطرفية، وفي الإنتاج مصدرها مدير أسرار. (2) احقنه متغيرات في النشر فينتشر تحديث. (3) اعرض وجود السر وعدد مفاتيحه دون قيمته؛ التحقق بلا كشف عادة مهنية.",
            en: "Line by line: (1) create a generic secret named store-secret with key API_KEY and a temporary dev value; never use a real value in a command lingering in terminal history—in production its source is a secret manager. (2) inject it as variables into the deployment, rolling an update. (3) show the secret's existence and key count without its value; verifying without exposing is professional habit.",
          },
          expectedOutput:
            "secret/store-secret created\nNAME           TYPE     DATA   AGE\nstore-secret   Opaque   1      10s",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: Base64 ليس تشفيرًا",
            en: "Security: Base64 is not encryption",
          },
          body: {
            ar: "ترميز Secret في YAML يفكّه أي شخص بلا مفتاح. لا أسرار في Git، وشفّر etcd عند السكون، وضيّق صلاحيات القراءة.",
            en: "Secret encoding in YAML is decoded by anyone without a key. No secrets in Git, encrypt etcd at rest, and narrow read permissions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرّ في ملف داخل Git",
          en: "Mistake: a secret in a file inside Git",
        },
        body: {
          ar: "Base64 لا يحمي؛ ما دخل Git مسرب ودوّره.",
          en: "Base64 does not protect; whatever entered Git is leaked—rotate it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع التقاط النسخ إعدادًا جديدًا فورًا",
          en: "Mistake: expecting copies to pick up new config instantly",
        },
        body: {
          ar: "متغيرات البيئة تُقرأ عند البدء؛ أعد الانتشار.",
          en: "Environment variables are read at startup; roll out a restart.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: طباعة الأسرار في السجلات للتشخيص",
          en: "Mistake: printing secrets into logs for diagnosis",
        },
        body: {
          ar: "السجلات تُقرأ وتُحفظ؛ شخّص بلا كشف.",
          en: "Logs are read and retained; diagnose without exposing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعدادات ببيئتين",
          en: "Exercise: settings for two environments",
        },
        prompt: {
          ar: "أنشئ ConfigMap تطوير وآخر اختبار بقيم مختلفة، واحقن الأول واقرأ متغيراته، ثم بدّل للثاني بإعادة انتشار وتحقق.",
          en: "Create dev and test ConfigMaps with different values, inject the first and read its variables, then switch to the second with a rollout and verify.",
        },
        requirements: {
          ar: [
            "الصورة نفسها في الحالتين.",
            "التحقق بقراءة متغير من داخل نسخة.",
          ],
          en: [
            "Same image in both cases.",
            "Verify by reading a variable inside a copy.",
          ],
        },
        hint: {
          ar: "غيّر APP_ENV وLOG_LEVEL فقط.",
          en: "Change only APP_ENV and LOG_LEVEL.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f configmap.yaml\nkubectl set env deployment/store-web --from=configmap/store-config\nkubectl rollout status deployment/store-web\nkubectl exec deploy/store-web -- printenv APP_ENV LOG_LEVEL",
          explanation: {
            ar: "صورة واحدة وسلوكان بإعدادين؛ فصل الإعداد يعمل.",
            en: "One image, two behaviors by settings; config separation works.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدوير سرّ",
          en: "Exercise: rotate a secret",
        },
        prompt: {
          ar: "أنشئ سرّ تطوير واحقنه، ثم غيّر قيمته وأعد الانتشار، وتحقق من وجود المفتاح دون طباعة قيمته.",
          en: "Create a dev secret, inject it, change its value, roll out again, and verify the key exists without printing its value.",
        },
        requirements: {
          ar: ["قيمة تطوير مؤقتة فقط.", "لا طباعة قيمة في أي خطوة."],
          en: ["Temporary dev value only.", "No value printing at any step."],
        },
        hint: {
          ar: "احذف السر وأعد إنشاءه بقيمة جديدة.",
          en: "Delete the secret and recreate with a new value.",
        },
        solution: {
          language: "bash",
          code: "kubectl delete secret store-secret\nkubectl create secret generic store-secret --from-literal=API_KEY=dev-rotated-value\nkubectl rollout restart deployment/store-web\nkubectl get secret store-secret",
          explanation: {
            ar: "التدوير عادة قبل أن يكون حادثًا.",
            en: "Rotation as habit before it becomes an incident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإعدادات خارج الصورة: صورة واحدة لكل البيئات.",
      "ConfigMap للعادي وSecret للحساس بصلاحيات ضيقة.",
      "Base64 ترميز لا تشفير؛ لا أسرار في Git.",
      "تغيير الإعداد يحتاج إعادة انتشار للنسخ.",
      "مفاتيح الإنتاج في مدير أسرار مع تدوير وتدقيق.",
    ],
    takeawaysEn: [
      "Configuration outside the image: one image for all environments.",
      "ConfigMap for ordinary, Secret for sensitive with tight permissions.",
      "Base64 is encoding, not encryption; no secrets in Git.",
      "Config changes need a rollout restart of copies.",
      "Production keys belong in a secret manager with rotation and audit.",
    ],
    glossary: [
      {
        term: "ConfigMap",
        definition: {
          ar: "صندوق إعدادات عادية غير حساسة.",
          en: "Box of ordinary non-sensitive settings.",
        },
      },
      {
        term: "Secret",
        definition: {
          ar: "صندوق قيم حساسة بصلاحيات ضيقة.",
          en: "Box of sensitive values with tight permissions.",
        },
      },
      {
        term: "Environment variable",
        definition: {
          ar: "متغير بيئة يقرأه البرنامج عند بدئه.",
          en: "Variable a program reads at startup.",
        },
      },
      {
        term: "envFrom",
        definition: {
          ar: "حقن كل مفاتيح صندوق متغيرات دفعة واحدة.",
          en: "Injecting all box keys as variables at once.",
        },
      },
      {
        term: "Rotation",
        definition: {
          ar: "تدوير: استبدال سرّ دوريًا أو عند الشك.",
          en: "Replacing a secret regularly or on suspicion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: config\napiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: store-config\ndata:\n  STORE_NAME: Sanad Store\n  APP_ENV: dev\n  LOG_LEVEL: info",
    quiz: [
      {
        questionAr:
          "نفس الصورة يجب أن تعمل تطويرًا وإنتاجًا بعناوين مختلفة. التصميم؟",
        questionEn:
          "Same image must run in dev and production with different addresses. Design?",
        optionsAr: [
          "إعدادات خارج الصورة لكل بيئة",
          "صورة منفصلة لكل بيئة تُبنى يدويًا",
          "عنوان مكتوب في الشيفرة",
          "نسخ الصورة وتعديلها داخل الحاوية",
        ],
        optionsEn: [
          "Configuration outside the image per environment",
          "A separate hand-built image per environment",
          "Address written in code",
          "Copy the image and edit inside the container",
        ],
        answer: 0,
        explanationAr: "اختبر ما تنشر: صورة واحدة وإعدادات حولها.",
        explanationEn: "Test what you ship: one image, settings around it.",
      },
      {
        questionAr: "غيّرت ConfigMap والنسخ العاملة لم تتغير. التفسير؟",
        questionEn:
          "You changed a ConfigMap and running copies did not change. Explanation?",
        optionsAr: [
          "العنقود تجاهلك عمدًا",
          "متغيرات البيئة تُقرأ عند البدء وتحتاج إعادة انتشار",
          "ConfigMap لا يعمل أبدًا",
          "يجب حذف العنقود",
        ],
        optionsEn: [
          "The cluster deliberately ignores you",
          "Environment variables are read at startup and need a rollout restart",
          "ConfigMaps never work",
          "You must delete the cluster",
        ],
        answer: 1,
        explanationAr: "سلوك متوقع؛ أعد الانتشار بأمان.",
        explanationEn: "Expected behavior; roll out a restart safely.",
      },
      {
        questionAr: "ملف Secret في Git بقيم Base64. الحكم؟",
        questionEn: "A Secret file in Git with Base64 values. Judgment?",
        optionsAr: [
          "آمن لأن Base64 تشفير قوي",
          "آمن إن كان المستودع خاصًا دائمًا",
          "مسرب: دوّر القيم فورًا ثم نظّف",
          "يحتاج تعليقًا توضيحيًا فقط",
        ],
        optionsEn: [
          "Safe because Base64 is strong encryption",
          "Safe if the repository is always private",
          "Leaked: rotate values immediately, then clean",
          "Needs only an explanatory comment",
        ],
        answer: 2,
        explanationAr: "الترميز يفك بلا مفتاح؛ التدوير أولًا.",
        explanationEn: "Encoding decodes without a key; rotation first.",
      },
      {
        questionAr: "مفتاح دفع إنتاجي لسنوات. مكانه المهني؟",
        questionEn:
          "A production payment key for years. Its professional home?",
        optionsAr: [
          "ConfigMap عادي",
          "شيفرة البرنامج",
          "سجلّ التطبيق",
          "مدير أسرار مع تدوير وتدقيق يغذي Secret",
        ],
        optionsEn: [
          "An ordinary ConfigMap",
          "Program code",
          "Application logs",
          "A secret manager with rotation and audit feeding a Secret",
        ],
        answer: 3,
        explanationAr: "طول العمر والحساسية يطلبان إدارة مركزية.",
        explanationEn: "Long life and sensitivity demand central management.",
      },
    ],
  },
  {
    slug: "probes-resources-limits",
    titleAr:
      "فحوص الصحة (Probes) والموارد (Requests & Limits): نسخ صادقة لا تخنق جيرانها",
    titleEn:
      "Health probes and resources: honest copies that do not starve neighbors",
    summaryAr:
      "تعلّم العنقود متى تكون نسختك حية ومتى جاهزة لاستقبال زوار، وحدّد لكل حاوية ما تحتاجه من معالج وذاكرة وما لا تتجاوزه، فلا نسخة مريضة تستقبل طلبات ولا جائعة تخنق العقدة.",
    summaryEn:
      "You teach the cluster when your copy is alive and when it is ready for visitors, and set each container's CPU and memory needs and ceilings, so no sick copy receives requests and no hungry one starves the node.",
    duration: "95 دقيقة",
    source:
      "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
    prerequisitesAr: [
      "نشر وخدمة وإعدادات.",
      "فهم أن الخدمة توزع على السليمة فقط.",
    ],
    prerequisitesEn: [
      "Deployment, service, configuration.",
      "Understanding the service spreads only to healthy copies.",
    ],
    objectivesAr: [
      "تمييز فحص الحياة Liveness وفحص الجاهزية Readiness وفحص البدء Startup.",
      "كتابة فحوص HTTP بمسارات صحية حقيقية.",
      "تحديد requests وlimits للمعالج والذاكرة بقيم مبررة.",
      "شرح ما يحدث عند تجاوز حد الذاكرة والمعالج.",
      "قراءة استهلاك النسخ بـkubectl top وتعديل القيم.",
    ],
    objectivesEn: [
      "Distinguish liveness, readiness, and startup probes.",
      "Write HTTP probes with real health paths.",
      "Set CPU and memory requests and limits with justified values.",
      "Explain what happens when memory and CPU limits are exceeded.",
      "Read copy consumption with kubectl top and adjust values.",
    ],
    explanationAr: [
      "حاوية تعمل لا تعني خدمة سليمة: قد تكون العملية حية لكنها عالقة لا ترد، أو بدأت لكنها لم تتصل بقاعدة البيانات بعد. فحوص الصحة (Probes) أسئلة دورية يطرحها kubelet على حاويتك: هل أنت حية؟ هل أنت جاهزة لزوار؟ إجاباتك الصادقة تحمي زوارك من نسخ مريضة.",
      "فحص الجاهزية (Readiness Probe) يقرر دخول النسخة قائمة أهداف الخدمة: غير الجاهزة تُحجب عن الزوار ولا تُقتل، فتتعافى أو تُستبدل بهدوء. فحص الحياة (Liveness Probe) أخطر: فشله المتكرر يعني إعادة تشغيل الحاوية، فلا تجعله صارمًا فيقتل نسخًا بطيئة لكن سليمة في حلقة إعادة لا تنتهي.",
      "الموارد وعد وحدّ: الطلب (Request) ما تضمنه العقدة لحاويتك ويُبنى عليه اختيار العقدة، والحد (Limit) سقف لا تتجاوزه. بلا طلبات يجدوِل العنقود أعمى فيزدحم جهاز ويفرغ آخر، وبلا حدود نسخة جائعة تأكل ذاكرة العقدة كلها وتسقط جيرانها معها.",
      "تجاوز حد المعالج يبطئ الحاوية خنقًا (Throttling) ولا يقتلها، أما تجاوز حد الذاكرة فيقتلها نظام التشغيل فورًا بما يسمى OOMKilled. لذلك حدود ذاكرة مدروسة وطلبات صادقة من قياس فعلي لا تخمين، ومراقبة الاستهلاك عادة أسبوعية.",
    ],
    explanationEn: [
      "A running container does not mean a healthy service: the process may be alive but stuck not answering, or started but not yet connected to the database. Health probes are periodic questions kubelet asks your container: are you alive, are you ready for visitors? Honest answers protect visitors from sick copies.",
      "The readiness probe decides entry into the service target list: unready copies are hidden from visitors, not killed, so they recover or are replaced calmly. The liveness probe is more dangerous: repeated failure restarts the container, so do not make it strict or it kills slow-but-healthy copies in an endless restart loop.",
      "Resources are a promise and a ceiling: the request is what the node guarantees your container and placement is built on; the limit is a ceiling it may not exceed. Without requests the cluster schedules blindly, crowding one machine and emptying another; without limits a hungry copy eats the node's whole memory and drops its neighbors with it.",
      "Exceeding the CPU limit slows the container by throttling, not killing; exceeding the memory limit gets it killed instantly by the OS, called OOMKilled. Hence considered memory limits and honest requests from real measurement, not guessing, with consumption watching a weekly habit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: فحوص وموارد لواجهة المتجر",
          en: "Start here: probes and resources for the store frontend",
        },
        paragraphs: {
          ar: [
            "أضف إلى حاوية الواجهة فحص جاهزية وحياة على مسار الجذر، وطلبات وحدودًا صغيرة مناسبة لخادم ويب خفيف. القيم بداية قياس لا أرقام مقدسة.",
            "طبّق وراقب الانتشار؛ النسخ الجديدة لا تستقبل زوارًا حتى تنجح جاهزيتها.",
          ],
          en: [
            "Add readiness and liveness probes on the root path to the frontend container, plus small requests and limits fitting a light web server. Values are a measurement starting point, not sacred numbers.",
            "Apply and watch the rollout; new copies receive no visitors until readiness passes.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'containers:\n  - name: web\n    image: nginx:1.27-alpine\n    ports:\n      - containerPort: 80\n    readinessProbe:\n      httpGet:\n        path: /\n        port: 80\n      initialDelaySeconds: 2\n      periodSeconds: 5\n    livenessProbe:\n      httpGet:\n        path: /\n        port: 80\n      initialDelaySeconds: 10\n      periodSeconds: 10\n    resources:\n      requests:\n        cpu: "100m"\n        memory: "128Mi"\n      limits:\n        cpu: "500m"\n        memory: "256Mi"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) الحاوية وصورتها ومنفذها كما عرفت. (6) readinessProbe فحص الجاهزية للزوار. (7-9) httpGet طلب HTTP على المسار / والمنفذ 80. (10) انتظر ثانيتين قبل أول فحص. (11) كرر كل 5 ثوانٍ. (12) livenessProbe فحص الحياة. (13-15) نفس الطلب. (16) انتظر 10 ثوانٍ قبل أول فحص حياة حتى لا تقتل بدءًا بطيئًا. (17) كرر كل 10 ثوانٍ. (18) resources الموارد. (19-21) requests الطلب المضمون: 100m أي عُشر نواة معالج و128Mi ذاكرة. (22-24) limits السقف: نصف نواة و256Mi.",
            en: "Line by line: (1-5) container, image, port as you know. (6) readinessProbe, visitor-readiness check. (7-9) httpGet, an HTTP request to path / port 80. (10) wait 2 seconds before first check. (11) repeat every 5 seconds. (12) livenessProbe, the life check. (13-15) same request. (16) wait 10 seconds before first liveness check so you do not kill a slow start. (17) repeat every 10 seconds. (18) resources. (19-21) requests, the guaranteed promise: 100m, a tenth of a CPU core, and 128Mi memory. (22-24) limits, the ceiling: half a core and 256Mi.",
          },
          expectedOutput:
            "deployment.apps/store-web configured\nNAME        READY   UP-TO-DATE   AVAILABLE\nstore-web   3/3     3            3",
        },
      },
      {
        title: {
          ar: "اقرأ الاستهلاك الفعلي وقارن بالطلب",
          en: "Read actual consumption and compare with requests",
        },
        paragraphs: {
          ar: [
            "أمر top يعرض استهلاك النسخ والعقد إن توفرت خدمة مقاييس في عنقودك. قارن الفعلي بطلبك: طلب أكبر بكثير من الفعلي هدر يمنع جدولة غيرك، وأصغر بكثير ازدحام وخنق.",
            "عدّل القيم بالملف وطبّق وراقب الانتشار؛ ضبط الموارد حلقة قياس لا قرار مرة واحدة.",
          ],
          en: [
            "The top command shows copy and node consumption if a metrics service exists in your cluster. Compare actual with your request: far larger wastes and blocks others' scheduling; far smaller crowds and throttles.",
            "Adjust values in the file, apply, and watch the rollout; resource tuning is a measurement loop, not a one-time decision.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl top pods\nkubectl top nodes\nkubectl describe pod -l app=store | grep -A5 -i "limits\\|requests"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) استهلاك كل Pod معالجًا وذاكرة الآن. (2) استهلاك العقد ونسبها. (3) من وصف نسخ المتجر اعرض أسطر الحدود والطلبات للتأكد مما طُبّق فعلًا. إن غابت خدمة المقاييس محليًا فالوصف وحده يكفي للتحقق اليوم.",
            en: "Line by line: (1) each Pod's current CPU and memory use. (2) node consumption and percentages. (3) from store copies' description show limits/requests lines to confirm what actually applied. If metrics are absent locally, the description alone suffices for today's verification.",
          },
          expectedOutput:
            "NAME                         CPU(cores)   MEMORY(bytes)\nstore-web-7d9c8f6b5-abc12    2m           12Mi",
        },
        table: {
          title: {
            ar: "قرار: أي فحص لأي سؤال؟",
            en: "Decision: which probe for which question?",
          },
          headers: {
            ar: ["السؤال", "الفحص", "أثر الفشل"],
            en: ["Question", "Probe", "Failure effect"],
          },
          rows: [
            {
              cellsAr: [
                "جاهزة لاستقبال زوار؟",
                "Readiness",
                "حجب عن الخدمة بلا قتل",
              ],
              cellsEn: [
                "Ready for visitors?",
                "Readiness",
                "Hidden from service, not killed",
              ],
            },
            {
              cellsAr: [
                "عالقة يجب إعادة تشغيلها؟",
                "Liveness",
                "إعادة تشغيل الحاوية",
              ],
              cellsEn: [
                "Stuck and must restart?",
                "Liveness",
                "Container restart",
              ],
            },
            {
              cellsAr: [
                "بدء بطيء يحتاج مهلة؟",
                "Startup",
                "تأجيل الفحوص الأخرى",
              ],
              cellsEn: [
                "Slow start needing grace?",
                "Startup",
                "Delays other probes",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات لم تتصل بعد؟",
                "Readiness بمسار عميق",
                "حجب حتى الاكتمال",
              ],
              cellsEn: [
                "Database not connected yet?",
                "Readiness, deep path",
                "Hidden until complete",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عندما تموت نسخة بالذاكرة: OOMKilled",
          en: "When a copy dies by memory: OOMKilled",
        },
        paragraphs: {
          ar: [
            "سبب إنهاء اسمه OOMKilled في وصف Pod يعني تجاوز حد الذاكرة فقُتلت الحاوية. العلاج ليس رفع الحد عشوائيًا دائمًا: قد يكون تسرب ذاكرة في البرنامج يبتلع أي حد. افحص منحنى الاستهلاك أولًا.",
            "أعد تشغيلات كثيرة مع فحص حياة صارم علامة كلاسيكية: الفحص يقتل ما يحاول التعافي. خفف الفحص أو أصلح البطء، لا ترفع الصرامة.",
          ],
          en: [
            "A termination reason OOMKilled in Pod description means the memory limit was exceeded and the container killed. The cure is not always raising the limit randomly: a program memory leak swallows any limit. Inspect the consumption curve first.",
            "Many restarts with a strict liveness probe is a classic sign: the probe kills what tries to recover. Soften the probe or fix the slowness; do not raise strictness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl get pods -l app=store\nkubectl describe pod -l app=store | grep -i -A3 "last state\\|reason\\|restart"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اعرض النسخ وعمود إعادة التشغيل RESTARTS؛ رقم يكبر بسرعة إنذار. (2) من الوصف اعرض الحالة السابقة وسبب الإنهاء وعدد الإعادات. سبب OOMKilled يوجهك للذاكرة، وسبب فحص حياة يوجهك للبطء أو الصرامة.",
            en: "Line by line: (1) list copies and the RESTARTS column; a fast-growing number is an alarm. (2) from the description show last state, termination reason, restart count. OOMKilled points to memory; a liveness reason points to slowness or strictness.",
          },
          expectedOutput:
            "NAME                         READY   STATUS    RESTARTS\nstore-web-7d9c8f6b5-abc12    1/1     Running   0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: فحص حياة صارم يقتل المتعافي",
            en: "Warning: a strict liveness probe kills the recovering",
          },
          body: {
            ar: "اجعل فحص الحياة متسامحًا وفحص الجاهزية هو الحارس اليومي. القتل علاج أخير لا أول.",
            en: "Make liveness forgiving and readiness the daily guard. Killing is a last remedy, not a first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا فحص جاهزية فتصل الطلبات لنسخ لم تبدأ",
          en: "Mistake: no readiness probe, requests hit unstarted copies",
        },
        body: {
          ar: "زوار يرون أخطاء أثناء كل انتشار؛ الجاهزية بوابة الزوار.",
          en: "Visitors see errors during every rollout; readiness is the visitor gate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلبات موارد خيالية أو صفرية",
          en: "Mistake: fantasy or zero resource requests",
        },
        body: {
          ar: "جدولة عمياء وازدحام أو هدر؛ قس ثم اطلب بصدق.",
          en: "Blind scheduling, crowding, or waste; measure, then request honestly.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: رفع حد الذاكرة عند كل OOMKilled دون فحص تسرب",
          en: "Mistake: raising memory limit at every OOMKilled without checking leaks",
        },
        body: {
          ar: "التسرب يبتلع أي حد؛ افحص المنحنى أولًا.",
          en: "A leak swallows any limit; inspect the curve first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحوص وموارد موثقة",
          en: "Exercise: documented probes and resources",
        },
        prompt: {
          ar: "أضف فحصي جاهزية وحياة وطلبات وحدودًا لنشر المتجر بالملف، وطبّق، وتحقق من الوصف والانتشار.",
          en: "Add readiness and liveness probes plus requests and limits to the store deployment in the file, apply, and verify via description and rollout.",
        },
        requirements: {
          ar: [
            "فحص حياة أبطأ وأكثر تسامحًا من الجاهزية.",
            "قيم مبررة بجملة قياس.",
          ],
          en: [
            "Liveness slower and more forgiving than readiness.",
            "Values justified by a measurement sentence.",
          ],
        },
        hint: {
          ar: "مثال الدرس نقطة بدء قياس.",
          en: "The lesson example is a measurement starting point.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f deployment.yaml\nkubectl rollout status deployment/store-web\nkubectl describe pod -l app=store | grep -A6 -i probe",
          explanation: {
            ar: "نسخ صادقة عن صحتها ومحدودة الموارد.",
            en: "Copies honest about health and bounded in resources.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكسر الجاهزية وراقب الحجب",
          en: "Exercise: break readiness and watch hiding",
        },
        prompt: {
          ar: "غيّر مسار فحص الجاهزية لمسار غير موجود وطبّق وراقب النسخ غير الجاهزة ونقاط نهاية الخدمة، ثم أصلح.",
          en: "Change the readiness path to a nonexistent one, apply, watch unready copies and service endpoints, then fix.",
        },
        requirements: {
          ar: ["لا تغيّر فحص الحياة.", "سجّل endpoints قبل وبعد."],
          en: ["Do not change liveness.", "Record endpoints before and after."],
        },
        hint: {
          ar: "مسار /healthz-missing يكفي.",
          en: "Path /healthz-missing suffices.",
        },
        solution: {
          language: "bash",
          code: "kubectl get pods -l app=store\nkubectl get endpoints store-web\n# fix path back to / in file, then apply\nkubectl apply -f deployment.yaml\nkubectl rollout status deployment/store-web",
          explanation: {
            ar: "غير الجاهزة تُحجب ولا تُقتل؛ رأيت الفرق عمليًا.",
            en: "Unready copies are hidden, not killed; you saw the difference practically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجاهزية بوابة الزوار والحياة علاج إعادة أخير.",
      "طلب الموارد وعد جدولة والحد سقف حماية.",
      "تجاوز المعالج خنق وتجاوز الذاكرة قتل OOMKilled.",
      "قيم الموارد من قياس فعلي لا تخمين.",
      "إعادات كثيرة إنذار يفحص سببه لا يُخفى.",
    ],
    takeawaysEn: [
      "Readiness gates visitors; liveness is a last restart remedy.",
      "Resource request is a scheduling promise; limit is a protective ceiling.",
      "CPU excess throttles; memory excess kills with OOMKilled.",
      "Resource values come from real measurement, not guessing.",
      "Many restarts are an alarm whose cause is inspected, not hidden.",
    ],
    glossary: [
      {
        term: "Readiness probe",
        definition: {
          ar: "فحص جاهزية يقرر دخول أهداف الخدمة.",
          en: "Check deciding entry into service targets.",
        },
      },
      {
        term: "Liveness probe",
        definition: {
          ar: "فحص حياة فشله يعيد تشغيل الحاوية.",
          en: "Check whose failure restarts the container.",
        },
      },
      {
        term: "Request",
        definition: {
          ar: "طلب مورد مضمون يبنى عليه الجدولة.",
          en: "Guaranteed resource promise placement builds on.",
        },
      },
      {
        term: "Limit",
        definition: {
          ar: "حد مورد سقف لا تتجاوزه الحاوية.",
          en: "Resource ceiling the container may not exceed.",
        },
      },
      {
        term: "OOMKilled",
        definition: {
          ar: "قتل لتجاوز حد الذاكرة.",
          en: "Killed for exceeding the memory limit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Kubernetes demo: probes & resources\nreadinessProbe:\n  httpGet: {path: /, port: 80}\n  periodSeconds: 5\nlivenessProbe:\n  httpGet: {path: /, port: 80}\n  initialDelaySeconds: 10\nresources:\n  requests: {cpu: "100m", memory: "128Mi"}\n  limits: {cpu: "500m", memory: "256Mi"}',
    quiz: [
      {
        questionAr:
          "نسخة بدأت ولم تتصل بقاعدة البيانات بعد، والطلبات تصلها فتفشل. الغائب؟",
        questionEn:
          "A copy started but has not connected to the database, yet requests reach it and fail. What is missing?",
        optionsAr: [
          "فحص جاهزية يحجبها حتى الاكتمال",
          "فحص حياة أسرع",
          "نسخ أكثر",
          "اسم خدمة أطول",
        ],
        optionsEn: [
          "A readiness probe hiding it until complete",
          "A faster liveness probe",
          "More copies",
          "A longer service name",
        ],
        answer: 0,
        explanationAr: "الجاهزية بوابة الزوار حتى تكتمل التهيئة.",
        explanationEn:
          "Readiness gates visitors until initialization completes.",
      },
      {
        questionAr:
          "نسخة تعيد التشغيل باستمرار وفحص حياتها كل ثانية بمهلة قصيرة. الشك الأول؟",
        questionEn:
          "A copy restarts constantly and its liveness probe runs every second with a short timeout. First suspicion?",
        optionsAr: [
          "الذاكرة قليلة حتمًا",
          "فحص صارم يقتل نسخة بطيئة تتعافى",
          "الخدمة بلا وسوم",
          "العقدة تحتاج اسما جديدًا",
        ],
        optionsEn: [
          "Memory is certainly low",
          "A strict probe killing a slow recovering copy",
          "The service has no labels",
          "The node needs a new name",
        ],
        answer: 1,
        explanationAr: "خفف الحياة واجعل الجاهزية الحارس اليومي.",
        explanationEn: "Soften liveness; make readiness the daily guard.",
      },
      {
        questionAr:
          "سبب إنهاء OOMKilled متكرر واستهلاك ذاكرة يصعد بلا توقف. العلاج الجذري؟",
        questionEn:
          "Repeated OOMKilled with memory climbing endlessly. Root cure?",
        optionsAr: [
          "رفع الحد كل مرة بلا فحص",
          "حذف فحص الجاهزية",
          "إصلاح تسرب ذاكرة في البرنامج",
          "زيادة النسخ فقط",
        ],
        optionsEn: [
          "Raise the limit each time unchecked",
          "Delete the readiness probe",
          "Fix the program's memory leak",
          "Only add copies",
        ],
        answer: 2,
        explanationAr: "التسرب يبتلع أي سقف؛ أصلح السبب.",
        explanationEn: "A leak swallows any ceiling; fix the cause.",
      },
      {
        questionAr: "بلا طلبات موارد، ماذا يفقد المجدوِل؟",
        questionEn: "Without resource requests, what does the scheduler lose?",
        optionsAr: [
          "قدرة حذف النسخ",
          "أسماء الخدمات",
          "فحوص الصحة",
          "معرفة صادقة بحاجة كل نسخة فيجدول أعمى",
        ],
        optionsEn: [
          "Ability to delete copies",
          "Service names",
          "Health probes",
          "Honest knowledge of each copy's need, so it schedules blindly",
        ],
        answer: 3,
        explanationAr: "الطلب وعد جدولة؛ غيابه ازدحام عشوائي.",
        explanationEn:
          "The request is a scheduling promise; its absence is random crowding.",
      },
    ],
  },
  {
    slug: "storage-pv-pvc-statefulset",
    titleAr:
      "التخزين الدائم (Persistent Storage): أحجام ومطالبات وقاعدة بيانات لا تنسى",
    titleEn:
      "Persistent storage: volumes, claims, and a database that does not forget",
    summaryAr:
      "النسخ عابرة لكن بيانات متجرك يجب أن تبقى: أحجام مؤقتة وأحجام دائمة ومطالبات تخزين وفئات تخزين، ولماذا قواعد البيانات تحتاج StatefulSet بهوية ثابتة.",
    summaryEn:
      "Copies are transient but your store data must remain: temporary volumes, persistent volumes, storage claims and classes, and why databases need a StatefulSet with stable identity.",
    duration: "100 دقيقة",
    source: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/",
    prerequisitesAr: [
      "نشر وخدمة وفحوص وموارد.",
      "فهم أن حذف Pod يمحو ما بداخله افتراضيًا.",
    ],
    prerequisitesEn: [
      "Deployment, service, probes, resources.",
      "Understanding deleting a Pod erases its insides by default.",
    ],
    objectivesAr: [
      "تمييز تخزين عابر داخل Pod عن تخزين دائم خارجي.",
      "شرح PV وPVC وStorageClass وعلاقتها.",
      "إنشاء مطالبة تخزين وربطها بحاوية واختبار بقاء البيانات.",
      "شرح StatefulSet وهوية النسخ الثابتة وترتيبها.",
      "الحكم متى Deployment ومتى StatefulSet.",
    ],
    objectivesEn: [
      "Distinguish transient in-Pod storage from external persistent storage.",
      "Explain PV, PVC, and StorageClass and their relation.",
      "Create a storage claim, mount it, and test data survival.",
      "Explain StatefulSet, stable copy identity, and ordering.",
      "Judge when Deployment and when StatefulSet.",
    ],
    explanationAr: [
      "داخل كل حاوية قرص مؤقت يموت معها: اكتب ملفًا واحذف النسخة فيختفي. هذا مناسب لذاكرة مؤقتة وملفات عابرة، وكارثة لقاعدة بيانات متجر. التخزين الدائم (Persistent Storage) قرص يعيش خارج النسخ ويُركّب فيها كقرص خارجي تنقله بين أجهزة، فتموت النسخة وتبقى البيانات لخليفتها.",
      "ثلاثة أسماء تحفظها: الحجم الدائم (PersistentVolume أو PV) هو القرص الفعلي، ومطالبة الحجم (PersistentVolumeClaim أو PVC) طلبك: «أريد 1Gi قابلًا للكتابة»، وفئة التخزين (StorageClass) نوع القرص وسرعته وثمنه كأقراص سريعة أو أرشيفية. أنت تكتب المطالبة غالبًا، والعنقود يصنع القرص ويربطهما.",
      "الخدمات عديمة الحالة (Stateless) كواجهة ويب نسخها متطابقة قابلة للتبديل، فيديرها Deployment. قواعد البيانات ذات حالة (Stateful): كل نسخة لها هويتها وقرصها وترتيب بدئها، فيديرها StatefulSet بأسماء ثابتة مرقمة وقرص خاص لكل نسخة وبدء وإيقاف مرتبين. الخلط بينهما مصدر حوادث بيانات شهيرة.",
      "البيانات الدائمة تحتاج نسخًا احتياطيًا رغم ديمومتها: القرص قد يتلف والحذف الخاطئ قد يمسح المطالبة. الديمومة تعني بقاء عبر موت النسخ لا حماية من كل شيء، وسنعود للنسخ والاستعادة في درس التشغيل. اليوم نبني المطالبة ونثبت البقاء عبر حذف نسخة.",
    ],
    explanationEn: [
      "Inside each container is temporary disk that dies with it: write a file, delete the copy, it vanishes. Fine for caches and transient files, disaster for a store database. Persistent storage is disk living outside copies, mounted into them like an external drive moved between machines, so the copy dies and data remains for its successor.",
      "Three names to memorize: the PersistentVolume (PV) is the actual disk; the PersistentVolumeClaim (PVC) is your request—“I want 1Gi writable”; the StorageClass is disk type, speed, and price, like fast or archival. You usually write the claim, and the cluster creates the disk and binds them.",
      "Stateless services like a web frontend have identical interchangeable copies, managed by a Deployment. Databases are stateful: each copy has its identity, disk, and start order, managed by a StatefulSet with stable numbered names, a private disk per copy, and ordered start and stop. Confusing the two is a famous source of data incidents.",
      "Persistent data still needs backup despite its persistence: disks fail and mistaken deletion can erase the claim. Persistence means surviving copy death, not protection from everything; backup and restore return in the operations lesson. Today we build the claim and prove survival across a copy deletion.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مطالبة تخزين لبيانات المتجر",
          en: "Start here: a storage claim for store data",
        },
        paragraphs: {
          ar: [
            "اطلب قرصًا صغيرًا 1Gi للتعلم. على عنقودك المحلي فئة تخزين افتراضية تصنع القرص تلقائيًا عند المطالبة، وهذا هو التوفير الديناميكي الذي ستقابله سحابيًا.",
            "اعرض المطالبة حتى تصبح Bound أي مربوطة بقرص فعلي، قبل ربطها بحاوية.",
          ],
          en: [
            "Request a small 1Gi disk for learning. On your local cluster a default storage class creates the disk automatically upon claim—dynamic provisioning, which you will meet in the cloud.",
            "List the claim until it is Bound to an actual disk before mounting it into a container.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: store-data\n  labels:\n    app: store\nspec:\n  accessModes:\n    - ReadWriteOnce\n  resources:\n    requests:\n      storage: 1Gi",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion: v1. (2) kind: PersistentVolumeClaim مطالبة قرص. (3-6) الاسم ووسم التطبيق. (7) spec المواصفات. (8-9) accessModes أنماط الوصول، وReadWriteOnce يعني عقدة واحدة تقرأ وتكتب، وهو الشائع للأقراص. (10-12) resources.requests.storage: 1Gi الحجم المطلوب جيجابايت واحد. لا فئة مذكورة فيأخذ الافتراضية في عنقودك.",
            en: "Line by line: (1) apiVersion: v1. (2) kind: PersistentVolumeClaim, a disk claim. (3-6) name and app label. (7) spec. (8-9) accessModes; ReadWriteOnce means one node reads and writes, the common disk mode. (10-12) resources.requests.storage: 1Gi, one gibibyte requested. No class named, so your cluster's default is used.",
          },
          expectedOutput:
            "persistentvolumeclaim/store-data created\nNAME         STATUS   VOLUME                                     CAPACITY\nstore-data   Bound    pvc-9f2c1a34-5678-90ab-cdef-1234567890ab   1Gi",
        },
      },
      {
        title: {
          ar: "ركّب القرص واثبت بقاء البيانات",
          en: "Mount the disk and prove data survival",
        },
        paragraphs: {
          ar: [
            "شغّل Pod أدوات يركّب المطالبة في مجلد /data ويكتب ملفًا، ثم احذف Pod وشغّل آخر بنفس المطالبة واقرأ الملف. بقاء الملف عبر موت النسخة هو الدرس كله عمليًا.",
            "لاحظ أن المطالبة بقيت بعد حذف Pod؛ حذف المطالبة نفسها هو ما يهدد البيانات، فعامله كحذف قاعدة بيانات.",
          ],
          en: [
            "Run a tools Pod mounting the claim at /data and writing a file, then delete the Pod, run another with the same claim, and read the file. The file surviving copy death is the whole lesson in practice.",
            "Notice the claim remained after Pod deletion; deleting the claim itself threatens data, so treat it like deleting a database.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl apply -f pvc.yaml\nkubectl get pvc store-data\nkubectl run writer --rm -it --image=busybox:1.36 --restart=Never --overrides=\'{"spec":{"containers":[{"name":"writer","image":"busybox:1.36","command":["sh","-c","echo sanad-order-1 > /data/orders.txt && cat /data/orders.txt"],"volumeMounts":[{"name":"data","mountPath":"/data"}]}],"volumes":[{"name":"data","persistentVolumeClaim":{"claimName":"store-data"}}]}}\'',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) طبّق مطالبة التخزين. (2) تحقق أنها Bound مربوطة بقرص. (3) شغّل Pod كاتبًا مؤقتًا يركّب المطالبة في /data ويكتب طلبًا تجريبيًا ثم يقرأه؛ الصيغة مضغوطة للتعليم، وفي العمل تكتب Pod بملف YAML واضح فيه volumes وvolumeMounts. احذف الكاتب وشغّل قارئًا بنفس التركيب لتجد الملف باقيًا.",
            en: "Line by line: (1) apply the storage claim. (2) verify it is Bound to a disk. (3) run a temporary writer Pod mounting the claim at /data, writing a practice order then reading it; the form is compressed for teaching—in real work you write a clear YAML Pod with volumes and volumeMounts. Delete the writer and run a reader with the same mount to find the file remaining.",
          },
          expectedOutput: "sanad-order-1",
        },
        table: {
          title: {
            ar: "قرار: Deployment أم StatefulSet أم حجم مؤقت؟",
            en: "Decision: Deployment, StatefulSet, or temporary volume?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة ويب نسخ متطابقة",
                "Deployment",
                "تبديل حر بلا هوية",
              ],
              cellsEn: [
                "Web frontend, identical copies",
                "Deployment",
                "Free swapping, no identity",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات بهوية وقرص لكل نسخة",
                "StatefulSet",
                "أسماء ثابتة وأقراص خاصة",
              ],
              cellsEn: [
                "Database with identity and per-copy disk",
                "StatefulSet",
                "Stable names, private disks",
              ],
            },
            {
              cellsAr: [
                "ذاكرة مؤقتة تموت مع النسخة",
                "حجم مؤقت emptyDir",
                "بساطة وسرعة",
              ],
              cellsEn: [
                "Cache dying with the copy",
                "Temporary emptyDir volume",
                "Simplicity and speed",
              ],
            },
            {
              cellsAr: [
                "ملفات مشتركة بين نسخ كثيرة",
                "تخزين ملفات شبكي RWX",
                "أقراص العقدة الواحدة لا تكفي",
              ],
              cellsEn: [
                "Files shared by many copies",
                "Network file storage RWX",
                "Single-node disks insufficient",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قاعدة بيانات بهوية ثابتة: StatefulSet",
          en: "A database with stable identity: StatefulSet",
        },
        paragraphs: {
          ar: [
            "لقاعدة بيانات المتجر نستخدم StatefulSet: نسخ مرقمة بأسماء ثابتة وقرص خاص لكل نسخة عبر قالب مطالبات. هذا مثال هيكلي تقرأه اليوم وتبنيه كاملًا في المشروع الختامي مع أسرار وفحوص.",
            "قارن بنشر الواجهة: نسخ متطابقة بلا أقراص خاصة مقابل نسخ مرقمة لكل منها قرصها وهويتها.",
          ],
          en: [
            "For the store database we use a StatefulSet: numbered copies with stable names and a private disk each via a claim template. This is a structural example you read today and build fully in the capstone with secrets and probes.",
            "Compare with the frontend deployment: identical copies with no private disks versus numbered copies each with disk and identity.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: store-db\nspec:\n  serviceName: store-db-headless\n  replicas: 1\n  selector:\n    matchLabels:\n      app: store\n      tier: db\n  template:\n    metadata:\n      labels:\n        app: store\n        tier: db\n    spec:\n      containers:\n        - name: postgres\n          image: postgres:17-alpine\n          ports:\n            - containerPort: 5432\n          volumeMounts:\n            - name: data\n              mountPath: /var/lib/postgresql/data\n  volumeClaimTemplates:\n    - metadata:\n        name: data\n      spec:\n        accessModes: [ReadWriteOnce]\n        resources:\n          requests:\n            storage: 2Gi",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-4) النوع StatefulSet والاسم store-db. (5) spec. (6) serviceName خدمة داخلية تمنح النسخ أسماء ثابتة. (7) replicas: 1 نسخة قاعدة واحدة للتعلم. (8-11) محدد يطابق وسوم القالب. (12-16) قالب بوسوم app وtier=db. (17-21) حاوية PostgreSQL بإصدار مثبّت ومنفذها 5432. (22-24) تركيب قرص data في مجلد بيانات القاعدة. (25-32) volumeClaimTemplates قالب مطالبات: لكل نسخة قرصها الخاص 2Gi بنمط عقدة واحدة. الهوية والقرص يبقيان مع النسخة عبر إعادة الصنع.",
            en: "Line by line: (1-4) kind StatefulSet, name store-db. (5) spec. (6) serviceName, an internal service giving copies stable names. (7) replicas: 1, one database copy for learning. (8-11) selector matching template labels. (12-16) template labeled app and tier=db. (17-21) PostgreSQL container, pinned, port 5432. (22-24) mount the data disk at the database data folder. (25-32) volumeClaimTemplates: each copy gets its own 2Gi disk, single-node mode. Identity and disk stay with the copy across recreation.",
          },
          expectedOutput: "statefulset.apps/store-db created",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: حذف المطالبة حذف بيانات",
            en: "Warning: deleting the claim deletes data",
          },
          body: {
            ar: "عامل حذف PVC كحذف قاعدة إنتاج: تأكد وانسخ احتياطيًا أولًا. الديمومة تحمي من موت النسخ لا من حذفك.",
            en: "Treat PVC deletion like deleting a production database: confirm and back up first. Persistence protects from copy death, not from you.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات مهمة على قرص الحاوية المؤقت",
          en: "Mistake: important data on the container's temporary disk",
        },
        body: {
          ar: "تموت مع أول حذف نسخة؛ البيانات على مطالبة دائمة.",
          en: "Dies with the first copy deletion; data belongs on a persistent claim.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بيانات في Deployment عادي",
          en: "Mistake: a database in an ordinary Deployment",
        },
        body: {
          ar: "لا هوية ثابتة ولا قرص خاص لكل نسخة؛ استخدم StatefulSet.",
          en: "No stable identity or per-copy disk; use a StatefulSet.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ظن الديمومة نسخًا احتياطيًا",
          en: "Mistake: thinking persistence is backup",
        },
        body: {
          ar: "القرص يتلف والحذف يمسح؛ انسخ واستعد بتمرين.",
          en: "Disks fail and deletion erases; back up and drill restore.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بيانات تنجو من موت نسخة",
          en: "Exercise: data surviving copy death",
        },
        prompt: {
          ar: "أنشئ مطالبة 1Gi وركّبها في Pod كاتب يكتب ملفًا، احذف Pod، وركّبها في قارئ واقرأ الملف حرفيًا.",
          en: "Create a 1Gi claim, mount it in a writer Pod writing a file, delete the Pod, mount in a reader, and read the file literally.",
        },
        requirements: {
          ar: ["المطالبة Bound قبل التركيب.", "الملف نفسه بعد موت الكاتب."],
          en: [
            "Claim Bound before mounting.",
            "Same file after the writer's death.",
          ],
        },
        hint: {
          ar: "اكتب Pod بملف YAML واضح لا أمر مضغوط.",
          en: "Write the Pod in a clear YAML file, not a compressed command.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f pvc.yaml\nkubectl get pvc store-data\nkubectl apply -f writer.yaml\nkubectl logs writer\nkubectl delete pod writer\nkubectl apply -f reader.yaml\nkubectl logs reader",
          explanation: {
            ar: "النسخ عابرة والبيانات باقية على قرصها.",
            en: "Copies transient, data remaining on its disk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف خدمات متجرك",
          en: "Exercise: classify your store services",
        },
        prompt: {
          ar: "صنّف: واجهة وخادم API وقاعدة وطابور وذاكرة مؤقتة، إلى Deployment أو StatefulSet أو حجم مؤقت مع تبرير لكل.",
          en: "Classify frontend, API server, database, queue, and cache into Deployment, StatefulSet, or temporary volume with justification each.",
        },
        requirements: {
          ar: ["تبرير بجملة لكل خدمة.", "اذكر أين تعيش بيانات كل منها."],
          en: [
            "One-sentence justification each.",
            "State where each one's data lives.",
          ],
        },
        hint: {
          ar: "اسأل: هل النسخ متطابقة قابلة للتبديل؟",
          en: "Ask: are copies identical and interchangeable?",
        },
        solution: {
          language: "bash",
          code: "# frontend: Deployment (stateless)\n# database: StatefulSet (identity + disk)\n# cache: Deployment + emptyDir (transient)",
          explanation: {
            ar: "التصنيف الصحيح يمنع حوادث بيانات قبل وقوعها.",
            en: "Correct classification prevents data incidents before they happen.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قرص الحاوية مؤقت والبيانات على تخزين دائم خارجي.",
      "PVC طلبك وPV القرص وStorageClass نوعه.",
      "عديم الحالة Deployment وذو الحالة StatefulSet بهوية ثابتة.",
      "حذف المطالبة تهديد بيانات يعامل كحذف قاعدة.",
      "الديمومة ليست نسخًا احتياطيًا.",
    ],
    takeawaysEn: [
      "Container disk is temporary; data lives on external persistent storage.",
      "PVC is your request, PV the disk, StorageClass its type.",
      "Stateless takes Deployment; stateful takes StatefulSet with stable identity.",
      "Claim deletion threatens data and is treated like database deletion.",
      "Persistence is not backup.",
    ],
    glossary: [
      {
        term: "PersistentVolume",
        definition: {
          ar: "حجم دائم: القرص الفعلي في العنقود.",
          en: "The actual disk in the cluster.",
        },
      },
      {
        term: "PersistentVolumeClaim",
        definition: {
          ar: "مطالبة حجم: طلبك قرصًا بحجم ونمط.",
          en: "Your request for a disk of a size and mode.",
        },
      },
      {
        term: "StorageClass",
        definition: {
          ar: "فئة تخزين: نوع القرص وسرعته وثمنه.",
          en: "Disk type, speed, and price.",
        },
      },
      {
        term: "StatefulSet",
        definition: {
          ar: "مدير نسخ ذات هوية وأقراص ثابتة مرتبة.",
          en: "Manager of copies with stable identity, disks, order.",
        },
      },
      {
        term: "emptyDir",
        definition: {
          ar: "حجم مؤقت يعيش بعمر Pod فقط.",
          en: "Temporary volume living only as long as the Pod.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: storage claim\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: store-data\nspec:\n  accessModes: [ReadWriteOnce]\n  resources:\n    requests: {storage: 1Gi}",
    quiz: [
      {
        questionAr: "كتبت قاعدة بيانات على قرص حاويتها وحُذفت النسخة. النتيجة؟",
        questionEn:
          "A database wrote on its container disk and the copy was deleted. Result?",
        optionsAr: [
          "البيانات ماتت مع النسخة لغياب تخزين دائم",
          "البيانات انتقلت وحدها لنسخة جديدة",
          "الخدمة حفظتها في اسمها",
          "DNS استعادها",
        ],
        optionsEn: [
          "Data died with the copy for lack of persistent storage",
          "Data moved alone to a new copy",
          "The service saved it in its name",
          "DNS restored it",
        ],
        answer: 0,
        explanationAr: "البيانات على مطالبة دائمة لا قرص عابر.",
        explanationEn:
          "Data belongs on a persistent claim, not transient disk.",
      },
      {
        questionAr: "تريد قرصًا سريعًا 10Gi لقاعدة. ماذا تكتب غالبًا؟",
        questionEn:
          "You want a fast 10Gi disk for a database. What do you usually write?",
        optionsAr: [
          "قرصًا فعليًا بيدك في كل عقدة",
          "مطالبة PVC بحجم وفئة تخزين سريعة",
          "وسمًا على الخدمة",
          "فحص جاهزية أسرع",
        ],
        optionsEn: [
          "A physical disk by hand on each node",
          "A PVC with size and a fast storage class",
          "A label on the service",
          "A faster readiness probe",
        ],
        answer: 1,
        explanationAr: "أنت تطلب والعنقود يوفّر ويربط.",
        explanationEn: "You request; the cluster provisions and binds.",
      },
      {
        questionAr:
          "قاعدة بيانات نسخها تحتاج أسماء ثابتة وقرصًا لكل نسخة. المدير؟",
        questionEn:
          "A database whose copies need stable names and a disk each. The manager?",
        optionsAr: [
          "Deployment عادي",
          "خدمة NodePort",
          "StatefulSet",
          "ConfigMap",
        ],
        optionsEn: [
          "Ordinary Deployment",
          "NodePort service",
          "StatefulSet",
          "ConfigMap",
        ],
        answer: 2,
        explanationAr: "الهوية والقرص والترتيب عمل StatefulSet.",
        explanationEn: "Identity, disk, and order are StatefulSet work.",
      },
      {
        questionAr: "مطالبة دائمة مربوطة وبياناتها مهمة. هل يكفي هذا حماية؟",
        questionEn:
          "A bound persistent claim with important data. Is that protection enough?",
        optionsAr: [
          "نعم، الديمومة تمنع كل فقد",
          "نعم إن كان الاسم واضحًا",
          "يكفي وسم إضافي",
          "لا، تحتاج نسخًا احتياطيًا واستعادة مجربة",
        ],
        optionsEn: [
          "Yes, persistence prevents all loss",
          "Yes if the name is clear",
          "An extra label suffices",
          "No, it needs backup and drilled restore",
        ],
        answer: 3,
        explanationAr: "الديمومة بقاء عبر النسخ لا ضد التلف والحذف.",
        explanationEn: "Persistence survives copies, not failure and deletion.",
      },
    ],
  },
  {
    slug: "ingress-tls-routing",
    titleAr:
      "بوابة الدخول (Ingress): أسماء نطاقات ومسارات وتشفير TLS لزوار الإنترنت",
    titleEn:
      "Ingress: hostnames, paths, and TLS encryption for internet visitors",
    summaryAr:
      "باب متجرك على الإنترنت: Ingress يوجّه الزوار بحسب اسم النطاق والمسار إلى خدماتك الداخلية، مع شهادة TLS تشفّر الاتصال، ومتحكم بوابة ينفّذ القواعد.",
    summaryEn:
      "Your store's door to the internet: Ingress routes visitors by hostname and path to your internal services, with a TLS certificate encrypting the connection and an ingress controller enforcing the rules.",
    duration: "95 دقيقة",
    source: "https://kubernetes.io/docs/concepts/services-networking/ingress/",
    prerequisitesAr: [
      "خدمة ClusterIP داخلية ونشر يعمل.",
      "فهم اسم النطاق وHTTPS ببساطة.",
    ],
    prerequisitesEn: [
      "Internal ClusterIP service and working deployment.",
      "Basic hostname and HTTPS understanding.",
    ],
    objectivesAr: [
      "شرح Ingress ومتحكم البوابة وعلاقتهما بالخدمة.",
      "كتابة قواعد توجيه باسم نطاق ومسار.",
      "إضافة TLS بشهادة وسرّ وإعادة توجيه HTTPS.",
      "تشخيص بوابة لا ترد: متحكم وقواعد وخدمة وأهداف.",
      "مقارنة Ingress بـLoadBalancer لكل خدمة وGateway API.",
    ],
    objectivesEn: [
      "Explain Ingress, the ingress controller, and their relation to services.",
      "Write routing rules by hostname and path.",
      "Add TLS with a certificate secret and HTTPS redirect.",
      "Diagnose an unresponsive gateway: controller, rules, service, targets.",
      "Compare Ingress with per-service LoadBalancer and Gateway API.",
    ],
    explanationAr: [
      "خدماتك الداخلية ClusterIP لا يراها الإنترنت، وهذا أمان مقصود. البوابة (Ingress) هي الباب العام الوحيد: قواعد تقول «زائر store.example.com يذهب لخدمة الواجهة، ومسار /api يذهب لخدمة الخادم». باب واحد محروس خير من أبواب كثيرة لكل خدمة.",
      "القواعد وحدها ورق؛ منفّذها متحكم بوابة (Ingress Controller) وهو برنامج يعمل داخل العنقود يقرأ قواعدك ويوجّه الحركة فعلًا، كحارس بوابة يقرأ قائمة التعليمات. بلا متحكم مثبّت لا يعمل Ingress مهما صحّت قواعده، وهذا أول فحص عند بوابة صامتة.",
      "تشفير الاتصال (TLS) بشهادة تثبت هوية نطاقك وتشفّر ما بين الزائر والبوابة، فلا تُقرأ كلمات المرور في الطريق. الشهادة ومفتاحها يعيشان في Secret، وتجديدهما التلقائي بأدوات مثل cert-manager عادة إنتاجية، لأن شهادة منتهية موقع مغلق في وجه الزوار.",
      "بديل أحدث اسمه Gateway API يفصل مسؤوليات البنية عن التطبيق بمرونة أكبر، واتجاهه المستقبل، لكن Ingress ما زال الشائع المفهوم. تعلّم المفاهيم هنا تنتقل معك: باب عام وقواعد توجيه وشهادة وخدمات داخلية خلف الباب.",
    ],
    explanationEn: [
      "Your internal ClusterIP services are invisible to the internet—intended safety. Ingress is the single public door: rules saying “visitors to store.example.com go to the frontend service, path /api goes to the API service.” One guarded door beats many doors per service.",
      "Rules alone are paper; their executor is an ingress controller, a program inside the cluster reading your rules and actually routing traffic, like a gate guard reading the instruction list. Without an installed controller, Ingress does nothing however correct its rules—first check for a silent gateway.",
      "Connection encryption (TLS) uses a certificate proving your domain's identity and encrypting visitor-to-gateway traffic, so passwords are unreadable en route. Certificate and key live in a Secret, and automatic renewal via tools like cert-manager is a production habit, because an expired certificate is a closed site to visitors.",
      "A newer alternative, Gateway API, separates infrastructure from application responsibilities more flexibly and is the future direction, but Ingress remains the common understood tool. Concepts learned here transfer with you: public door, routing rules, certificate, internal services behind the door.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: قواعد بوابة المتجر",
          en: "Start here: store gateway rules",
        },
        paragraphs: {
          ar: [
            "قواعد توجّه نطاق المتجر للواجهة ومسار /api لخدمة الخادم. على عنقودك المحلي تحتاج متحكم بوابة مثبّتًا لتجربتها حية، وقراءة القواعد وفهمها هدف اليوم إن لم يتوفر.",
            "لاحظ أن الخدمات خلف البوابة تبقى ClusterIP داخلية؛ الباب وحده مكشوف.",
          ],
          en: [
            "Rules routing the store domain to the frontend and /api path to the API service. On your local cluster you need an installed ingress controller to try it live; reading and understanding rules is today's goal if unavailable.",
            "Notice services behind the gateway stay internal ClusterIP; only the door is exposed.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: store-ingress\n  labels:\n    app: store\nspec:\n  ingressClassName: nginx\n  rules:\n    - host: store.example.com\n      http:\n        paths:\n          - path: /api\n            pathType: Prefix\n            backend:\n              service:\n                name: store-api\n                port:\n                  number: 80\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: store-web\n                port:\n                  number: 80",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion من مجموعة الشبكات. (2) kind: Ingress بوابة دخول. (3-6) الاسم والوسم. (7) spec. (8) ingressClassName: nginx نوع المتحكم المنفّذ. (9) rules قواعد التوجيه. (10) host اسم النطاق. (11) http قواعد ويب. (12) paths المسارات. (13-14) مسار /api بنوع Prefix أي كل ما يبدأ به. (15-19) backend الخدمة المقصودة store-api منفذ 80. (20-21) مسار / الجذري. (22-26) خدمته store-web منفذ 80. الأخصّ مسارًا يُفحص قبل الأعمّ.",
            en: "Line by line: (1) apiVersion from the networking group. (2) kind: Ingress, entry gateway. (3-6) name and label. (7) spec. (8) ingressClassName: nginx, the executing controller type. (9) rules. (10) host, the domain name. (11) http web rules. (12) paths. (13-14) path /api, type Prefix meaning everything starting with it. (15-19) backend service store-api port 80. (20-21) root path /. (22-26) its service store-web port 80. More specific paths are checked before general ones.",
          },
          expectedOutput: "ingress.networking.k8s.io/store-ingress created",
        },
      },
      {
        title: {
          ar: "أضف تشفير TLS للبوابة",
          en: "Add TLS encryption to the gateway",
        },
        paragraphs: {
          ar: [
            "قسم tls يربط النطاق بسرّ الشهادة. في التعلم المحلي شهادة موقعة ذاتيًا للتجربة، وفي الإنتاج شهادة موثوقة مجددة تلقائيًا، وإعادة توجيه من HTTP إلى HTTPS حتى لا يبقى باب غير مشفر.",
            "لا تضع مفتاح شهادة إنتاج في Git؛ السرّ يأتي من أداة الشهادات أو مدير أسرار.",
          ],
          en: [
            "The tls section binds the domain to the certificate secret. Locally a self-signed certificate for practice; in production a trusted auto-renewed certificate, plus HTTP-to-HTTPS redirect so no unencrypted door remains.",
            "Never put a production certificate key in Git; the secret comes from the certificate tool or a secret manager.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "spec:\n  tls:\n    - hosts:\n        - store.example.com\n      secretName: store-tls\n  rules:\n    - host: store.example.com",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) spec مواصفات البوابة. (2) tls قسم التشفير. (3-4) hosts قائمة النطاقات المشمولة بالشهادة. (5) secretName اسم سرّ الشهادة والمفتاح داخل العنقود. (6-7) rules تبدأ بقاعدة النطاق نفسه. تطابق نطاق الشهادة مع نطاق القاعدة شرط ثقة المتصفح.",
            en: "Line by line: (1) spec. (2) tls, the encryption section. (3-4) hosts, domains covered by the certificate. (5) secretName, the certificate-and-key secret in the cluster. (6-7) rules beginning with the same domain. Certificate domain matching rule domain is the browser-trust condition.",
          },
          expectedOutput: "ingress.networking.k8s.io/store-ingress configured",
        },
        table: {
          title: {
            ar: "قرار: باب واحد أم باب لكل خدمة؟",
            en: "Decision: one door or a door per service?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمات ويب كثيرة بنطاقات ومسارات",
                "Ingress واحد بقواعد",
                "باب محروس وشهادة واحدة",
              ],
              cellsEn: [
                "Many web services, domains and paths",
                "One Ingress with rules",
                "Guarded door, one certificate",
              ],
            },
            {
              cellsAr: [
                "خدمة غير ويب بمنفذ خاص",
                "LoadBalancer خاص بها",
                "Ingress للويب أساسًا",
              ],
              cellsEn: [
                "Non-web service, special port",
                "Its own LoadBalancer",
                "Ingress is mainly for web",
              ],
            },
            {
              cellsAr: [
                "فصل مسؤوليات بنية وتطبيق مرن",
                "Gateway API",
                "اتجاه أحدث بفصل أوضح",
              ],
              cellsEn: [
                "Flexible infra/app responsibility split",
                "Gateway API",
                "Newer direction, clearer split",
              ],
            },
            {
              cellsAr: [
                "تجربة محلية سريعة",
                "port-forward",
                "بلا بوابة ولا نطاق",
              ],
              cellsEn: [
                "Quick local experiment",
                "port-forward",
                "No gateway or domain",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بوابة صامتة: تشخيص مرتب",
          en: "Silent gateway: ordered diagnosis",
        },
        paragraphs: {
          ar: [
            "افحص بالترتيب: هل المتحكم يعمل؟ هل القواعد صحيحة النطاق والمسار؟ هل الخدمة موجودة ونقاط نهايتها ممتلئة؟ هل الشهادة صالحة للنطاق؟ كل سؤال بأمر واحد، ولا تخمين قبل الفحص.",
            "وصف البوابة يعرض القواعد والأحداث، ووصف الخدمة وأهدافها يكشف الحلقة المكسورة غالبًا.",
          ],
          en: [
            "Check in order: is the controller running, are rules' host and path correct, does the service exist with filled endpoints, is the certificate valid for the domain? Each question one command, no guessing before checking.",
            "Describing the gateway shows rules and events; service and endpoints reveal the broken link usually.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get ingress store-ingress\nkubectl describe ingress store-ingress\nkubectl get service store-web\nkubectl get endpoints store-web",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اعرض البوابة وعنوانها العام إن وجد. (2) صفها: قواعد وأحداث وأخطاء متحكم. (3) تأكد من وجود خدمة الواجهة ومنفذها. (4) تأكد من أهداف سليمة خلفها؛ فارغة تعني نسخًا غير جاهزة أو محددًا خاطئًا. سلسلة الزائر: بوابة ثم خدمة ثم نسخ، افحصها حلقة حلقة.",
            en: "Line by line: (1) list the gateway and its public address if any. (2) describe it: rules, events, controller errors. (3) confirm the frontend service and port exist. (4) confirm healthy targets behind it; empty means unready copies or a wrong selector. The visitor chain—gateway, service, copies—check link by link.",
          },
          expectedOutput:
            "NAME            CLASS   HOSTS               ADDRESS\nstore-ingress   nginx   store.example.com   172.18.0.2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: الباب العام وحده مكشوف",
            en: "Security: only the public door is exposed",
          },
          body: {
            ar: "أبقِ الخدمات وقواعد البيانات ClusterIP داخلية، واكشف البوابة فقط بشهادة صالحة وتجديد تلقائي ومراقبة انتهاء.",
            en: "Keep services and databases internal ClusterIP; expose only the gateway with a valid certificate, automatic renewal, and expiry watching.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد Ingress بلا متحكم مثبّت",
          en: "Mistake: Ingress rules with no controller installed",
        },
        body: {
          ar: "الورق لا يوجّه؛ ثبّت متحكمًا وتحقق من عمله أولًا.",
          en: "Paper does not route; install a controller and verify it first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة منتهية أو لنطاق آخر",
          en: "Mistake: expired certificate or wrong domain",
        },
        body: {
          ar: "المتصفح يغلق الباب؛ جدد تلقائيًا وراقب الانتهاء.",
          en: "The browser closes the door; auto-renew and watch expiry.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: كشف كل خدمة ببابها الخاص",
          en: "Mistake: exposing every service with its own door",
        },
        body: {
          ar: "أبواب كثيرة حراسة كثيرة وثمن؛ باب واحد بقواعد.",
          en: "Many doors, much guarding and cost; one door with rules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قواعد متجر كاملة",
          en: "Exercise: complete store rules",
        },
        prompt: {
          ar: "اكتب Ingress بنطاق متجر ومسار / للواجهة و/api للخادم وقسم TLS بسرّ شهادة، وطبّقه وصف البوابة.",
          en: "Write an Ingress with store domain, / to frontend, /api to API, and a TLS section with certificate secret; apply and describe the gateway.",
        },
        requirements: {
          ar: ["الخدمات خلفها ClusterIP.", "نطاق الشهادة يطابق نطاق القاعدة."],
          en: [
            "Services behind it are ClusterIP.",
            "Certificate domain matches rule domain.",
          ],
        },
        hint: {
          ar: "مثالا الدرس يجمعان في ملف واحد.",
          en: "The lesson's two examples combine in one file.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f ingress.yaml\nkubectl get ingress store-ingress\nkubectl describe ingress store-ingress",
          explanation: {
            ar: "باب عام واحد وقواعد واضحة وخدمات داخلية آمنة.",
            en: "One public door, clear rules, safe internal services.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص سلسلة الزائر",
          en: "Exercise: diagnose the visitor chain",
        },
        prompt: {
          ar: "افحص بوابة وخدمتها ونقاط نهايتها بالترتيب واكتب حالة كل حلقة، ثم اكسر محدد الخدمة ولاحظ أين تنقطع السلسلة وأصلح.",
          en: "Inspect a gateway, its service, and endpoints in order, write each link's state, then break the service selector, notice where the chain breaks, and fix.",
        },
        requirements: {
          ar: ["سجل حالة الحلقات الثلاث.", "الإصلاح بالملف والتحقق بالأهداف."],
          en: [
            "Record all three links' states.",
            "Fix via file, verify by endpoints.",
          ],
        },
        hint: {
          ar: "الأوامر الأربعة في قسم التشخيص.",
          en: "The four commands in the diagnosis section.",
        },
        solution: {
          language: "bash",
          code: "kubectl describe ingress store-ingress\nkubectl get service store-web\nkubectl get endpoints store-web",
          explanation: {
            ar: "تشخيص مرتب حلقة حلقة لا تخمين عشوائي.",
            en: "Ordered link-by-link diagnosis, not random guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Ingress باب عام واحد بقواعد نطاق ومسار.",
      "المتحكم ينفّذ القواعد؛ بلا متحكم لا توجيه.",
      "TLS بشهادة في سرّ وتجديد تلقائي ومراقبة انتهاء.",
      "الخدمات خلف الباب تبقى داخلية ClusterIP.",
      "تشخيص البوابة سلسلة: متحكم فقواعد فخدمة فأهداف.",
    ],
    takeawaysEn: [
      "Ingress is one public door with host and path rules.",
      "The controller executes rules; without it, no routing.",
      "TLS via certificate secret, auto-renewal, expiry watching.",
      "Services behind the door stay internal ClusterIP.",
      "Gateway diagnosis is a chain: controller, rules, service, targets.",
    ],
    glossary: [
      {
        term: "Ingress",
        definition: {
          ar: "بوابة دخول بقواعد نطاق ومسار للزوار.",
          en: "Entry gateway with host/path rules for visitors.",
        },
      },
      {
        term: "Ingress controller",
        definition: {
          ar: "متحكم ينفّذ قواعد البوابة فعليًا.",
          en: "Controller actually executing gateway rules.",
        },
      },
      {
        term: "TLS",
        definition: {
          ar: "تشفير اتصال بشهادة تثبت هوية النطاق.",
          en: "Connection encryption with identity certificate.",
        },
      },
      {
        term: "Host",
        definition: {
          ar: "اسم نطاق في قاعدة توجيه.",
          en: "Domain name in a routing rule.",
        },
      },
      {
        term: "Gateway API",
        definition: {
          ar: "واجهة بوابات أحدث بفصل مسؤوليات أوضح.",
          en: "Newer gateway interface with clearer responsibility split.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: ingress\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: store-ingress\nspec:\n  ingressClassName: nginx\n  tls:\n    - hosts: [store.example.com]\n      secretName: store-tls\n  rules:\n    - host: store.example.com\n      http:\n        paths:\n          - path: /api\n            pathType: Prefix\n            backend:\n              service: {name: store-api, port: {number: 80}}\n          - path: /\n            pathType: Prefix\n            backend:\n              service: {name: store-web, port: {number: 80}}",
    quiz: [
      {
        questionAr: "قواعد Ingress صحيحة والبوابة صامتة تمامًا. أول فحص؟",
        questionEn:
          "Ingress rules are correct and the gateway is fully silent. First check?",
        optionsAr: [
          "هل متحكم بوابة مثبّت ويعمل؟",
          "لون شعار الموقع",
          "عدد وسوم الخدمة",
          "حجم قرص المتجر",
        ],
        optionsEn: [
          "Is an ingress controller installed and running?",
          "Site logo color",
          "Service label count",
          "Store disk size",
        ],
        answer: 0,
        explanationAr: "القواعد ورق والمتحكم منفّذها.",
        explanationEn: "Rules are paper; the controller executes them.",
      },
      {
        questionAr: "زوار يرون تحذير شهادة منتهية. الوقاية المهنية؟",
        questionEn:
          "Visitors see an expired-certificate warning. Professional prevention?",
        optionsAr: [
          "شهادة أطول اسمًا",
          "تجديد تلقائي ومراقبة انتهاء وتنبيه مبكر",
          "إخفاء التحذير عن الزوار",
          "حذف TLS نهائيًا",
        ],
        optionsEn: [
          "A longer-named certificate",
          "Automatic renewal, expiry watching, early alert",
          "Hiding the warning from visitors",
          "Deleting TLS entirely",
        ],
        answer: 1,
        explanationAr: "الانتهاء حدث متوقع يُدار لا يُفاجأ به.",
        explanationEn:
          "Expiry is an expected event to manage, not be surprised by.",
      },
      {
        questionAr: "عشر خدمات ويب بنطاقات ومسارات مختلفة. التصميم الأرشد؟",
        questionEn:
          "Ten web services with different domains and paths. Wisest design?",
        optionsAr: [
          "عشرة أبواب مكشوفة بلا تنسيق",
          "كشف قواعد البيانات معها",
          "بوابة واحدة بقواعد وشهادات مُدارة",
          "اسم واحد لكل شيء بلا مسارات",
        ],
        optionsEn: [
          "Ten uncoordinated exposed doors",
          "Exposing databases with them",
          "One gateway with managed rules and certificates",
          "One name for everything, no paths",
        ],
        answer: 2,
        explanationAr: "باب واحد محروس أرخص وأأمن وأوضح.",
        explanationEn: "One guarded door is cheaper, safer, clearer.",
      },
      {
        questionAr: "مسار /api يذهب لخدمة خاطئة. أين تنظر أولًا؟",
        questionEn: "Path /api goes to the wrong service. Where first?",
        optionsAr: [
          "قرص قاعدة البيانات",
          "فحص حياة الواجهة",
          "اسم العقدة",
          "قواعد البوابة وترتيب أخصّ المسارات وخدماتها",
        ],
        optionsEn: [
          "Database disk",
          "Frontend liveness probe",
          "Node name",
          "Gateway rules, most-specific path order, and their services",
        ],
        answer: 3,
        explanationAr: "التوجيه قرار القواعد؛ ابدأ منها.",
        explanationEn: "Routing is the rules' decision; start there.",
      },
    ],
  },
];
