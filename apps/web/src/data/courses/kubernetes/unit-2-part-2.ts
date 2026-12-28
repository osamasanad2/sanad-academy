import type { CourseLesson } from "@/data/course-types";

export const kubernetesUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "jobs-cronjobs-workload-types",
    titleAr: "أنواع أعباء العمل (Workloads): مهام تنتهي ومجدولة وعلى كل عقدة",
    titleEn:
      "Workload types: finishing jobs, scheduled jobs, and per-node agents",
    summaryAr:
      "ليست كل الأعمال خدمة دائمة: Job لمهمة تنتهي، وCronJob لمهمة بموعد، وDaemonSet لوكيل على كل عقدة. تختار النوع الصحيح لكل عمل في متجرك.",
    summaryEn:
      "Not all work is a permanent service: Job for a finishing task, CronJob for a scheduled task, DaemonSet for an agent on every node. You choose the right type for each job in your store.",
    duration: "90 دقيقة",
    source: "https://kubernetes.io/docs/concepts/workloads/controllers/job/",
    prerequisitesAr: [
      "Deployment وStatefulSet وخدمات.",
      "فهم النسخ والحارس وحلقة المصالحة.",
    ],
    prerequisitesEn: [
      "Deployment, StatefulSet, services.",
      "Copies, guardians, and the reconciliation loop.",
    ],
    objectivesAr: [
      "تمييز عمل دائم عن مهمة تنتهي عن مهمة مجدولة.",
      "كتابة Job بتقرير ليلي وإعادة محاولة محدودة.",
      "جدولة CronJob بتوقيت واضح ومنع تداخل.",
      "شرح DaemonSet ومتى تحتاج وكيل كل عقدة.",
      "اختيار نوع عبء لكل مكوّن متجر بتبرير.",
    ],
    objectivesEn: [
      "Distinguish permanent work, finishing tasks, and scheduled tasks.",
      "Write a Job for a nightly report with bounded retries.",
      "Schedule a CronJob with clear timing and overlap prevention.",
      "Explain DaemonSet and when you need a per-node agent.",
      "Choose a workload type for each store component with justification.",
    ],
    explanationAr: [
      "خدمة الواجهة تعمل دائمًا وتستقبل زوارًا، أما تقرير المبيعات الليلي فيعمل دقائق وينتهي. إجبار المهمة المنتهية على قالب خدمة دائمة يعني نسخًا تعيد تشغيل نفسها بلا معنى. Job مدير مهام تنتهي: يشغّل نسخة حتى تنجح، يعيد المحاولة عند الفشل بحد، ثم يقف معلنًا الإتمام.",
      "CronJob جدول مواعيد يصنع Job جديدًا في كل موعد: نسخ احتياطي كل ليلة، تنظيف أسبوعي، تقرير شهري. صيغة التوقيت خمس خانات: دقيقة وساعة ويوم وشهر ويوم أسبوع. ومنع التداخل مهم: إن طالت مهمة الليلة فلا تبدأ نسخة ثانية فوقها بلا قرار.",
      "DaemonSet يضمن نسخة واحدة على كل عقدة: وكلاء جمع سجلات ومراقبة وشبكة يجب أن يكونوا حيث العمل نفسه. عقدة جديدة تنضم فيولد وكيلها تلقائيًا، وعقدة ترحل فيرحل وكيلها. أنت غالبًا تثبّت وكلاء جاهزين بهذا النوع لا تكتبه يوميًا.",
      "خريطة اختيارك الكاملة الآن: دائم متطابق Deployment، دائم بهوية StatefulSet، ينتهي Job، بموعد CronJob، على كل عقدة DaemonSet. اختيار النوع الصحيح نصف تصميم التشغيل، والنصف الآخر فحوص وموارد وأسرار وتخزين تعلمتها.",
    ],
    explanationEn: [
      "The frontend runs forever receiving visitors; the nightly sales report runs minutes and ends. Forcing a finishing task into a permanent-service mold means copies restarting themselves meaninglessly. A Job manages finishing tasks: runs a copy until success, retries on failure within a bound, then stops declaring completion.",
      "A CronJob is a timetable creating a new Job at each appointment: nightly backup, weekly cleanup, monthly report. The timing format has five fields: minute, hour, day, month, weekday. Overlap prevention matters: if tonight's task runs long, a second copy must not start over it undecided.",
      "A DaemonSet guarantees one copy on every node: log, monitoring, and network agents must be where the work itself is. A new node joins and its agent is born automatically; a node leaves and its agent leaves. You usually install ready agents of this type rather than writing it daily.",
      "Your complete choice map now: permanent identical Deployment, permanent with identity StatefulSet, finishing Job, scheduled CronJob, per-node DaemonSet. Choosing the right type is half of operations design; the other half is probes, resources, secrets, and storage you learned.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مهمة تقرير تنتهي",
          en: "Start here: a finishing report job",
        },
        paragraphs: {
          ar: [
            "Job صغير يطبع تقريرًا تجريبيًا وينتهي بنجاح. لاحظ restartPolicy: Never لأن المهمة المنتهية لا تعاد كخدمة، وbackoffLimit حد إعادة المحاولة عند الفشل.",
            "طبّقه واعرض المهام ونسخها وسجلها؛ الحالة Complete هي النجاح هنا لا Running.",
          ],
          en: [
            "A small Job printing a practice report and finishing successfully. Notice restartPolicy: Never because a finishing task is not restarted like a service, and backoffLimit bounding retries on failure.",
            "Apply it and list jobs, copies, and logs; Complete is success here, not Running.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'apiVersion: batch/v1\nkind: Job\nmetadata:\n  name: nightly-report\n  labels:\n    app: store\nspec:\n  backoffLimit: 2\n  template:\n    metadata:\n      labels:\n        app: store\n        tier: job\n    spec:\n      restartPolicy: Never\n      containers:\n        - name: report\n          image: busybox:1.36\n          command: ["sh", "-c", "echo report: orders=42 total=1250"]',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion من مجموعة الدفعات batch. (2) kind: Job مهمة تنتهي. (3-6) الاسم والوسم. (7) spec. (8) backoffLimit: 2 أعد المحاولة مرتين كحد أقصى عند الفشل. (9-12) قالب نسخة بوسوم. (13) مواصفات القالب. (14) restartPolicy: Never لا إعادة تشغيل كخدمة. (15-18) حاوية أدوات تنفذ أمر طباعة تقرير تجريبي ثم تنتهي. نجاحها خروجها بصفر وحالة المهمة Complete.",
            en: "Line by line: (1) apiVersion from the batch group. (2) kind: Job, a finishing task. (3-6) name and label. (7) spec. (8) backoffLimit: 2, retry at most twice on failure. (9-12) copy template with labels. (13) template spec. (14) restartPolicy: Never, no service-style restart. (15-18) tools container printing a practice report then ending. Success is exit zero and job status Complete.",
          },
          expectedOutput:
            "job.batch/nightly-report created\nNAME             COMPLETIONS   DURATION\nnightly-report   1/1           4s",
        },
      },
      {
        title: {
          ar: "جدولها كل ليلة: CronJob",
          en: "Schedule it nightly: CronJob",
        },
        paragraphs: {
          ar: [
            "غلّف قالب المهمة في جدول مواعيد: الثانية فجرًا كل يوم. صيغة الخانات الخمس تقرأ: دقيقة صفر، ساعة 2، كل يوم، كل شهر، كل يوم أسبوع.",
            "سياسة التداخل Forbid تمنع بدء نسخة جديدة إن طالت السابقة، وهي اختيار آمن للنسخ الاحتياطي والتقارير الثقيلة.",
          ],
          en: [
            "Wrap the job template in a timetable: 2 a.m. daily. The five fields read: minute zero, hour 2, every day, every month, every weekday.",
            "Overlap policy Forbid prevents a new copy starting if the previous runs long—a safe choice for backups and heavy reports.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: nightly-report\nspec:\n  schedule: "0 2 * * *"\n  concurrencyPolicy: Forbid\n  jobTemplate:\n    spec:\n      backoffLimit: 2\n      template:\n        spec:\n          restartPolicy: Never\n          containers:\n            - name: report\n              image: busybox:1.36\n              command: ["sh", "-c", "echo nightly report done"]',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-4) النوع CronJob والاسم. (5) spec. (6) schedule موعد بخمس خانات: الدقيقة 0 والساعة 2 وكل يوم وشهر وأسبوع. (7) concurrencyPolicy: Forbid امنع التداخل. (8) jobTemplate قالب المهمة التي تولد كل موعد. (9-10) حد إعادة المحاولة. (11-13) قالب النسخة وسياسة عدم إعادة. (14-17) حاوية التقرير وأمرها. كل موعد يولد Job جديدًا بسجل مستقل.",
            en: "Line by line: (1-4) kind CronJob and name. (5) spec. (6) schedule, five fields: minute 0, hour 2, every day, month, weekday. (7) concurrencyPolicy: Forbid, prevent overlap. (8) jobTemplate, the job born each appointment. (9-10) retry bound. (11-13) copy template and no-restart policy. (14-17) report container and command. Each appointment births a new Job with its own record.",
          },
          expectedOutput:
            "cronjob.batch/nightly-report created\nNAME             SCHEDULE    SUSPEND   ACTIVE\nnightly-report   0 2 * * *   False     0",
        },
        table: {
          title: {
            ar: "قرار: أي نوع عبء عمل؟",
            en: "Decision: which workload type?",
          },
          headers: {
            ar: ["العمل", "النوع", "لماذا"],
            en: ["Work", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة وخادم دائمان متطابقان",
                "Deployment",
                "نسخ قابلة للتبديل",
              ],
              cellsEn: [
                "Permanent identical frontend/API",
                "Deployment",
                "Interchangeable copies",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات بهوية وأقراص",
                "StatefulSet",
                "ثبات وترتيب",
              ],
              cellsEn: [
                "Database with identity and disks",
                "StatefulSet",
                "Stability and order",
              ],
            },
            {
              cellsAr: ["تقرير أو ترحيل ينتهي", "Job", "إتمام وحد محاولات"],
              cellsEn: [
                "Finishing report or migration",
                "Job",
                "Completion, bounded retries",
              ],
            },
            {
              cellsAr: ["نسخ احتياطي كل ليلة", "CronJob", "موعد ومنع تداخل"],
              cellsEn: [
                "Nightly backup",
                "CronJob",
                "Schedule, overlap prevention",
              ],
            },
            {
              cellsAr: ["وكيل سجلات كل عقدة", "DaemonSet", "نسخة حيث العمل"],
              cellsEn: [
                "Log agent on every node",
                "DaemonSet",
                "A copy where work is",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وكيل على كل عقدة: DaemonSet",
          en: "An agent on every node: DaemonSet",
        },
        paragraphs: {
          ar: [
            "وكلاء السجلات والمراقبة يجب أن يسكنوا كل عقدة حيث تولد السجلات. DaemonSet يضمن ذلك تلقائيًا مع انضمام عقد ورحيلها، دون عدّ نسخ يدويًا.",
            "في عنقودك المحلي عقدة واحدة فنسخة وكيل واحدة؛ الفكرة تظهر قيمتها كلما كبر العنقود.",
          ],
          en: [
            "Log and monitoring agents must live on every node where logs are born. A DaemonSet guarantees that automatically as nodes join and leave, with no manual copy counting.",
            "Your local cluster has one node, so one agent copy; the idea's value appears as the cluster grows.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get daemonsets -A\nkubectl get pods -n kube-system -o wide",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اعرض مجموعات الوكلاء في كل المساحات ‎-A‎؛ سترى وكلاء شبكة ونظام جاهزين. (2) اعرض نسخ غرفة المحرك مع عقدها لترى توزع الوكلاء. أنت تقرأ بنية عنقودك الحقيقية لا مثالًا ورقيًا.",
            en: "Line by line: (1) list agent sets in all namespaces -A; you will see ready network and system agents. (2) list engine-room copies with their nodes to see agent spread. You read your real cluster's structure, not a paper example.",
          },
          expectedOutput:
            "NAMESPACE     NAME        DESIRED   CURRENT   READY\nkube-system   kindnet     1         1         1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مهمة تنتهي لا تُجبر على خدمة",
            en: "Tip: never force a finishing task into a service",
          },
          body: {
            ar: "إن كان نجاح العمل أن ينتهي، فهو Job. إعادة تشغيل المنتهي بلا نهاية علامة نوع خاطئ.",
            en: "If work succeeds by ending, it is a Job. Endlessly restarting the finished signals the wrong type.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير ليلي في Deployment يعيد نفسه",
          en: "Mistake: nightly report in a Deployment restarting itself",
        },
        body: {
          ar: "المنتهي Job أو CronJob لا خدمة دائمة.",
          en: "Finishing work is Job or CronJob, not a permanent service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CronJob بلا منع تداخل لمهمة ثقيلة",
          en: "Mistake: CronJob without overlap prevention for heavy work",
        },
        body: {
          ar: "نسخ متداخلة تتنافس وتفسد؛ اختر Forbid عند الحاجة.",
          en: "Overlapping copies compete and corrupt; choose Forbid when needed.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: وكيل عقدة في Deployment بعدد ثابت",
          en: "Mistake: node agent in a Deployment with fixed count",
        },
        body: {
          ar: "العقد تتغير؛ DaemonSet يتبعها تلقائيًا.",
          en: "Nodes change; DaemonSet follows automatically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مهمة تنتهي بنجاح موثق",
          en: "Exercise: a finishing job with documented success",
        },
        prompt: {
          ar: "طبّق Job تقرير واعرض إتمامه وسجل نسخته، ثم احذفه بملفه.",
          en: "Apply a report Job, show its completion and copy log, then delete it by file.",
        },
        requirements: {
          ar: ["الحالة Complete لا Running.", "السجل يحمل سطر التقرير."],
          en: ["Status Complete, not Running.", "Log carries the report line."],
        },
        hint: {
          ar: "مثال الدرس جاهز.",
          en: "The lesson example is ready.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f job.yaml\nkubectl get jobs\nkubectl logs -l tier=job\nkubectl delete -f job.yaml",
          explanation: {
            ar: "نجاح المهمة انتهاؤها، ورأيته حرفيًا.",
            en: "A job's success is its ending, seen literally.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جدول بلا تداخل",
          en: "Exercise: a schedule without overlap",
        },
        prompt: {
          ar: "حوّل مهمتك إلى CronJob الثانية فجرًا بمنع تداخل، واعرض جدوله، واشرح الخانات الخمس كتابة.",
          en: "Convert your job to a 2 a.m. CronJob with overlap prevention, list its schedule, and explain the five fields in writing.",
        },
        requirements: {
          ar: ["schedule صحيح الخانات.", "concurrencyPolicy: Forbid."],
          en: ["Correct schedule fields.", "concurrencyPolicy: Forbid."],
        },
        hint: {
          ar: "اقرأ الخانات: دقيقة ساعة يوم شهر أسبوع.",
          en: "Read fields: minute, hour, day, month, weekday.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f cronjob.yaml\nkubectl get cronjobs\nkubectl describe cronjob nightly-report | head -20",
          explanation: {
            ar: "موعد واضح ونسخ لا تتداخل فوق بعضها.",
            en: "A clear appointment with copies never overlapping.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دائم متطابق Deployment وبهوية StatefulSet.",
      "ينتهي Job وبموعد CronJob وعلى كل عقدة DaemonSet.",
      "نجاح المهمة إتمامها Complete لا استمرارها.",
      "منع تداخل المهام الثقيلة قرار أمان.",
      "اختيار النوع الصحيح نصف تصميم التشغيل.",
    ],
    takeawaysEn: [
      "Permanent identical Deployment; with identity StatefulSet.",
      "Finishing Job, scheduled CronJob, per-node DaemonSet.",
      "A job's success is Complete, not continuity.",
      "Overlap prevention for heavy tasks is a safety decision.",
      "Choosing the right type is half of operations design.",
    ],
    glossary: [
      {
        term: "Job",
        definition: {
          ar: "مهمة تنتهي بنجاح أو فشل محدود المحاولات.",
          en: "Task ending in success or bounded-retry failure.",
        },
      },
      {
        term: "CronJob",
        definition: {
          ar: "جدول مواعيد يولّد مهام دوريًا.",
          en: "Timetable birthing jobs periodically.",
        },
      },
      {
        term: "DaemonSet",
        definition: {
          ar: "مجموعة وكيل بنسخة على كل عقدة.",
          en: "Agent set with one copy per node.",
        },
      },
      {
        term: "backoffLimit",
        definition: {
          ar: "حد إعادة محاولة مهمة فاشلة.",
          en: "Retry bound for a failing job.",
        },
      },
      {
        term: "concurrencyPolicy",
        definition: {
          ar: "سياسة تداخل مهام مجدولة.",
          en: "Overlap policy for scheduled jobs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Kubernetes demo: cronjob\napiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: nightly-report\nspec:\n  schedule: "0 2 * * *"\n  concurrencyPolicy: Forbid\n  jobTemplate:\n    spec:\n      backoffLimit: 2\n      template:\n        spec:\n          restartPolicy: Never\n          containers:\n            - name: report\n              image: busybox:1.36\n              command: ["sh", "-c", "echo nightly report done"]',
    quiz: [
      {
        questionAr: "ترحيل قاعدة بيانات يعمل مرة وينتهي. نوعه؟",
        questionEn: "A database migration runs once and ends. Its type?",
        optionsAr: [
          "Job بحد محاولات وسجل إتمام",
          "Deployment بثلاث نسخ دائمة",
          "DaemonSet على كل عقدة",
          "خدمة LoadBalancer",
        ],
        optionsEn: [
          "Job with retry bound and completion record",
          "Deployment with three permanent copies",
          "DaemonSet on every node",
          "LoadBalancer service",
        ],
        answer: 0,
        explanationAr: "المنتهي مهمة، ونجاحها إتمامها.",
        explanationEn: "Finishing work is a job; success is completion.",
      },
      {
        questionAr: "نسخ احتياطي ليلي طال مرة فبدأ التالي فوقه وفسد. الغائب؟",
        questionEn:
          "A nightly backup ran long, the next started over it, and it corrupted. What was missing?",
        optionsAr: [
          "نسخ واجهة أكثر",
          "منع تداخل في CronJob",
          "وسم أطول",
          "فحص حياة أسرع",
        ],
        optionsEn: [
          "More frontend copies",
          "Overlap prevention in the CronJob",
          "A longer label",
          "A faster liveness probe",
        ],
        answer: 1,
        explanationAr: "Forbid يحمي المهام الثقيلة من نفسها.",
        explanationEn: "Forbid protects heavy tasks from themselves.",
      },
      {
        questionAr: "وكيل سجلات يجب أن يكون على كل عقدة جديدة تلقائيًا. النوع؟",
        questionEn:
          "A log agent must be on every new node automatically. Type?",
        optionsAr: ["Job مجدول", "StatefulSet قاعدة", "DaemonSet", "ConfigMap"],
        optionsEn: [
          "Scheduled Job",
          "Database StatefulSet",
          "DaemonSet",
          "ConfigMap",
        ],
        answer: 2,
        explanationAr: "نسخة حيث العمل، تتبع العقد تلقائيًا.",
        explanationEn: "A copy where work is, following nodes automatically.",
      },
      {
        questionAr:
          "مهمة في Deployment تعيد تشغيل نفسها بعد نجاحها بلا توقف. التشخيص؟",
        questionEn:
          "A task in a Deployment restarts itself endlessly after succeeding. Diagnosis?",
        optionsAr: [
          "العنقود يحتاج عقدًا أكثر",
          "الوسوم ناقصة حتمًا",
          "الصورة سريعة جدًا",
          "نوع عبء خاطئ: هي Job تنتهي",
        ],
        optionsEn: [
          "Cluster needs more nodes",
          "Labels certainly missing",
          "Image is too fast",
          "Wrong workload type: it is a finishing Job",
        ],
        answer: 3,
        explanationAr: "إعادة المنتهي علامة قالب خاطئ.",
        explanationEn: "Restarting the finished signals the wrong mold.",
      },
    ],
  },
  {
    slug: "helm-charts-values",
    titleAr:
      "Helm: حزم التطبيق (Charts) وقيم قابلة للضبط (Values) وإصدارات قابلة للتراجع",
    titleEn:
      "Helm: application charts, tunable values, and rollbackable releases",
    summaryAr:
      "ملفات متجرك كثرت: نشر وخدمة وبوابة وإعدادات وأسرار. Helm يحزمها قالبًا واحدًا بقيم تضبطها لكل بيئة، وينشرها إصدارًا واحدًا تراجعه وتتراجع عنه.",
    summaryEn:
      "Your store files multiplied: deployment, service, gateway, config, secrets. Helm packages them as one template with values you tune per environment, deploying as one release you inspect and roll back.",
    duration: "100 دقيقة",
    source: "https://helm.sh/docs/",
    prerequisitesAr: [
      "ملفات نشر وخدمة وبوابة وإعدادات متجر.",
      "فهم YAML والقوالب ببساطة.",
    ],
    prerequisitesEn: [
      "Store deployment, service, gateway, config files.",
      "Basic YAML and template understanding.",
    ],
    objectivesAr: [
      "شرح Chart وValues وRelease وعلاقتها.",
      "قراءة قالب Helm وتمييز مواضع القيم.",
      "تثبيت حزمة بقيم بيئة وترقيتها بقيم أخرى.",
      "عرض ما سيُطبّق قبل تطبيقه بـtemplate وdry-run.",
      "التراجع عن إصدار Helm وحذفه نظيفًا.",
    ],
    objectivesEn: [
      "Explain Chart, Values, and Release and their relation.",
      "Read a Helm template and spot value placeholders.",
      "Install a chart with environment values and upgrade with others.",
      "Preview what will apply before applying, with template and dry-run.",
      "Roll back a Helm release and uninstall it cleanly.",
    ],
    explanationAr: [
      "عندك الآن ملفات كثيرة لمتجر واحد، وكل بيئة تحتاج قيمًا مختلفة: عدد نسخ ونطاق وإعدادات. نسخ الملفات وتعديلها يدويًا وصفة انحراف وأخطاء. Helm مدير حزم Kubernetes: يحزم ملفاتك قالبًا اسمه Chart، وقيم الضبط في ملف Values، وكل نشر فعلي إصدار اسمه Release له تاريخ وتراجع.",
      "القالب ملف YAML عادي فيه مواضع قيم بين قوسين مزدوجين مثل {{ .Values.replicas }} تُملأ من ملف القيم عند النشر. أنت تكتب البنية مرة، وتضبط الأرقام والأسماء لكل بيئة بملف قيم صغير، فلا تتفرع البنية نسخًا متباعدة.",
      "قاعدة ذهبية: عاين قبل أن تطبّق. أمر template يطبع YAML النهائي بعد ملء القيم لتراه بعينك، وdry-run يحاكي النشر دون تنفيذ. أغلب كوارث القوالب قيم خاطئة كان يمكن رؤيتها في المعاينة.",
      "حزم جاهزة من المجتمع لأدوات مشهورة توفر وقتًا، لكنها شيفرة غيرك تدخل عنقودك: افحص قيمها الافتراضية وصلاحياتها وصورها قبل التثبيت، وثبّت إصدار الحزمة، ولا تقبل أسرارًا افتراضية معروفة. الحزمة الجاهزة بداية فحص لا نهاية تفكير.",
    ],
    explanationEn: [
      "You now have many files for one store, and each environment needs different values: copy count, domain, settings. Copying and hand-editing files is a recipe for drift and errors. Helm is Kubernetes' package manager: it packages your files as a template called a Chart, tuning values in a Values file, and each actual deployment is a Release with history and rollback.",
      "A template is ordinary YAML with value placeholders in double braces like {{ .Values.replicas }} filled from the values file at deploy time. You write structure once and tune numbers and names per environment with a small values file, so structure never forks into diverging copies.",
      "A golden rule: preview before applying. The template command prints final YAML after value filling for your eyes, and dry-run simulates deployment without executing. Most template disasters are wrong values visible in preview.",
      "Ready community charts for famous tools save time, but they are others' code entering your cluster: inspect default values, permissions, and images before installing, pin the chart version, and accept no known default secrets. A ready chart is the start of inspection, not the end of thinking.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: هيكل حزمة متجر",
          en: "Start here: store chart structure",
        },
        paragraphs: {
          ar: [
            "حزمة صغيرة: ملف تعريف وقيم وقوالب نشر وخدمة. أنشئ الهيكل بأمر create ثم اقرأ الملفات؛ لا تحفظ بل افهم دور كل ملف.",
            "سنبسّط قالب النشر لقيمتين فقط: عدد النسخ والصورة، لترى آلية الملء بوضوح.",
          ],
          en: [
            "A small chart: definition file, values, deployment and service templates. Create the skeleton with create then read the files; understand each file's role, do not memorize.",
            "We simplify the deployment template to two values only—replica count and image—to see the filling mechanism clearly.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "helm create store-chart\nls store-chart\ncat store-chart/Chart.yaml",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) helm create يصنع هيكل حزمة بداية باسم store-chart. (2) ls يعرض ملفاتها: Chart.yaml تعريف، وvalues.yaml قيم، ومجلد templates قوالب. (3) cat يعرض التعريف: اسم الحزمة وإصدارها ووصفها. الهيكل اتفاق مجتمع كامل فلا تخترع ترتيبًا خاصًا.",
            en: "Line by line: (1) helm create builds a starter chart skeleton named store-chart. (2) ls shows its files: Chart.yaml definition, values.yaml values, templates folder. (3) cat shows the definition: chart name, version, description. The structure is a whole-community convention; do not invent your own layout.",
          },
          expectedOutput:
            "Creating store-chart\nChart.yaml  charts  templates  values.yaml",
        },
      },
      {
        title: {
          ar: "قيم تضبط وقالب يمتلئ",
          en: "Values tune, template fills",
        },
        paragraphs: {
          ar: [
            "في values.yaml عدد النسخ والصورة، وفي قالب النشر مواضع بين قوسين مزدوجين. أمر template يطبع النتيجة النهائية قبل أي تطبيق على العنقود.",
            "غيّر عدد النسخ في القيم وعاين مجددًا؛ البنية ثابتة والرقم وحده تحرك.",
          ],
          en: [
            "In values.yaml the replica count and image; in the deployment template placeholders in double braces. The template command prints the final result before any cluster application.",
            "Change the replica count in values and preview again; structure is fixed, only the number moved.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# values.yaml\nreplicaCount: 3\nimage:\n  repository: nginx\n  tag: 1.27-alpine\n# templates/deployment.yaml (excerpt)\nspec:\n  replicas: {{ .Values.replicaCount }}\n  template:\n    spec:\n      containers:\n        - name: web\n          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق: ملف القيم. (2) replicaCount عدد النسخ 3. (3-5) الصورة مستودعًا وإصدارًا منفصلين ليسهل ضبطهما. (6) تعليق: مقتطف قالب النشر. (7-8) replicas موضع قيمة يُملأ من القيم فيصبح 3. (9-13) قالب النسخة وحاويتها، والصورة موضعان يجمعان المستودع والإصدار بنقطتين. القوسان المزدوجان علامة «امْلأ هنا» لا YAML نهائي.",
            en: "Line by line: (1) comment: values file. (2) replicaCount is 3. (3-5) image repository and tag separate for easy tuning. (6) comment: deployment template excerpt. (7-8) replicas placeholder filled from values becoming 3. (9-13) copy template and container; image is two placeholders joining repository and tag with a colon. Double braces mean “fill here,” not final YAML.",
          },
          expectedOutput: 'replicas: 3\nimage: "nginx:1.27-alpine"',
        },
        table: {
          title: {
            ar: "قرار: ملفات خام أم Helm أم Kustomize؟",
            en: "Decision: raw files, Helm, or Kustomize?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كائنات قليلة بيئة واحدة",
                "ملفات YAML خام",
                "بساطة بلا طبقة إضافية",
              ],
              cellsEn: [
                "Few objects, one environment",
                "Raw YAML files",
                "Simplicity, no extra layer",
              ],
            },
            {
              cellsAr: [
                "حزمة بقيم بيئات وإصدارات وتراجع",
                "Helm",
                "قوالب وقيم وتاريخ",
              ],
              cellsEn: [
                "Package with env values, releases, rollback",
                "Helm",
                "Templates, values, history",
              ],
            },
            {
              cellsAr: [
                "تعديلات صغيرة على قاعدة ثابتة",
                "Kustomize",
                "طبقات تعديل بلا قوالب",
              ],
              cellsEn: [
                "Small tweaks on a fixed base",
                "Kustomize",
                "Patch layers, no templates",
              ],
            },
            {
              cellsAr: [
                "أداة مشهورة جاهزة",
                "حزمة مجتمع مفحوصة مثبّتة الإصدار",
                "وقت موفر بفحص واجب",
              ],
              cellsEn: [
                "Famous ready tool",
                "Inspected community chart, pinned",
                "Time saved with due inspection",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ثبّت ورقِّ وتراجع كإصدار واحد",
          en: "Install, upgrade, roll back as one release",
        },
        paragraphs: {
          ar: [
            "التثبيت يصنع إصدارًا مسمى، والترقية بقيم جديدة تحفظ تاريخًا، والتراجع يعيد إصدارًا سابقًا بكل كائناته دفعة واحدة. عاين دائمًا قبل الترقية.",
            "حذف الإصدار يزيل كائناته نظيفًا، لكن بيانات الأقراص الدائمة تبقى غالبًا لحمايتها؛ تحقق قبل أي حذف إنتاجي.",
          ],
          en: [
            "Install creates a named release; upgrade with new values keeps history; rollback restores a previous release with all its objects at once. Always preview before upgrading.",
            "Uninstalling removes its objects cleanly, but persistent disk data usually remains for protection; verify before any production deletion.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "helm template store ./store-chart | head -30\nhelm install store ./store-chart --namespace sanad\nhelm list --namespace sanad\nhelm upgrade store ./store-chart --namespace sanad --set replicaCount=5\nhelm history store --namespace sanad\nhelm rollback store 1 --namespace sanad",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) عاين YAML النهائي قبل التطبيق. (2) ثبّت الحزمة إصدارًا اسمه store في مساحة sanad. (3) اعرض الإصدارات وحالتها. (4) رقِّ بقيمة نسخ 5 دون تعديل ملفات. (5) اعرض تاريخ الإصدارات. (6) تراجع للإصدار الأول بكل كائناته. دورة حياة كاملة بأوامر قليلة لأن الحزمة وحدة واحدة.",
            en: "Line by line: (1) preview final YAML before applying. (2) install the chart as a release named store in sanad namespace. (3) list releases and status. (4) upgrade with replica value 5 without editing files. (5) show release history. (6) roll back to release one with all its objects. A full lifecycle in few commands because the chart is one unit.",
          },
          expectedOutput:
            "NAME   NAMESPACE   REVISION   STATUS    CHART\nstore  sanad       1          deployed  store-chart-0.1.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: افحص حزمة غيرك قبل دخولها",
            en: "Security: inspect others' charts before entry",
          },
          body: {
            ar: "قيم افتراضية وصلاحيات وصور وأسرار افتراضية: أربعة فحوص قبل تثبيت أي حزمة مجتمع، مع تثبيت إصدارها.",
            en: "Default values, permissions, images, default secrets: four checks before installing any community chart, with its version pinned.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقية بلا معاينة قالب",
          en: "Mistake: upgrading without template preview",
        },
        body: {
          ar: "قيمة خاطئة تنتشر لكل الكائنات؛ عاين YAML النهائي أولًا.",
          en: "A wrong value spreads to all objects; preview final YAML first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار إنتاج في values.yaml داخل Git",
          en: "Mistake: production secrets in values.yaml inside Git",
        },
        body: {
          ar: "القيم ملف عادي؛ الأسرار من مدير أسرار لا الحزمة.",
          en: "Values is an ordinary file; secrets come from a secret manager, not the chart.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حزمة مجتمع بإصدار عائم وقيم افتراضية",
          en: "Mistake: community chart with floating version and defaults",
        },
        body: {
          ar: "ثبّت الإصدار وافحص الصلاحيات والأسرار الافتراضية.",
          en: "Pin the version and inspect permissions and default secrets.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حزمة بقيمتين ومعاينة",
          en: "Exercise: a chart with two values and preview",
        },
        prompt: {
          ar: "أنشئ حزمة وبسّط قيمها لعدد نسخ وصورة، وعاين القالب، ثم غيّر العدد وعاين الفرق دون تثبيت.",
          en: "Create a chart, simplify values to replica count and image, preview the template, change the count, and preview the difference without installing.",
        },
        requirements: {
          ar: ["المعاينة قبل أي تطبيق.", "الفرق رقم واحد فقط."],
          en: [
            "Preview before any application.",
            "Difference is one number only.",
          ],
        },
        hint: {
          ar: "helm template صديقك هنا.",
          en: "helm template is your friend here.",
        },
        solution: {
          language: "bash",
          code: 'helm create store-chart\nhelm template store ./store-chart | grep -E "replicas:|image:"\nhelm template store ./store-chart --set replicaCount=5 | grep -E "replicas:|image:"',
          explanation: {
            ar: "بنية واحدة وقيم تضبطها؛ رأيت الملء بعينك.",
            en: "One structure, tuned values; you saw filling with your eyes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصدار وترقية وتراجع",
          en: "Exercise: release, upgrade, rollback",
        },
        prompt: {
          ar: "ثبّت حزمتك في sanad ورقّها بعدد نسخ مختلف واعرض التاريخ وتراجع للأول وتحقق من العدد.",
          en: "Install your chart in sanad, upgrade with a different replica count, show history, roll back to the first, and verify the count.",
        },
        requirements: {
          ar: ["معاينة قبل الترقية.", "تحقق بعد التراجع بعدد النسخ."],
          en: [
            "Preview before upgrade.",
            "Verify replica count after rollback.",
          ],
        },
        hint: {
          ar: "أوامر قسم الإصدار بالترتيب.",
          en: "Release-section commands in order.",
        },
        solution: {
          language: "bash",
          code: "helm install store ./store-chart --namespace sanad\nhelm upgrade store ./store-chart --namespace sanad --set replicaCount=5\nhelm history store --namespace sanad\nhelm rollback store 1 --namespace sanad\nkubectl get deployment -n sanad",
          explanation: {
            ar: "إصدار واحد يتحرك كله ويرجع كله.",
            en: "One release moves whole and returns whole.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Chart قالب وValues ضبط وRelease نشر فعلي بتاريخ.",
      "مواضع القيم بين قوسين مزدوجين تُملأ عند النشر.",
      "عاين القالب النهائي قبل أي تطبيق أو ترقية.",
      "أسرار الإنتاج لا تسكن ملف قيم في Git.",
      "حزمة المجتمع تُفحص وتُثبّت إصدارًا قبل دخولها.",
    ],
    takeawaysEn: [
      "Chart is template, Values tuning, Release actual deployment with history.",
      "Double-brace placeholders fill at deploy time.",
      "Preview final template before any apply or upgrade.",
      "Production secrets never live in a Git values file.",
      "Community charts are inspected and version-pinned before entry.",
    ],
    glossary: [
      {
        term: "Chart",
        definition: {
          ar: "حزمة قوالب تطبيق بقيم قابلة للضبط.",
          en: "Application template package with tunable values.",
        },
      },
      {
        term: "Values",
        definition: {
          ar: "قيم ضبط تملأ مواضع القالب لكل بيئة.",
          en: "Tuning values filling template placeholders per environment.",
        },
      },
      {
        term: "Release",
        definition: {
          ar: "إصدار نشر فعلي له تاريخ وتراجع.",
          en: "Actual deployment with history and rollback.",
        },
      },
      {
        term: "Template preview",
        definition: {
          ar: "معاينة YAML النهائي قبل التطبيق.",
          en: "Previewing final YAML before applying.",
        },
      },
      {
        term: "Kustomize",
        definition: {
          ar: "طبقات تعديل على قاعدة YAML ثابتة.",
          en: "Patch layers over a fixed YAML base.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: helm values\nreplicaCount: 3\nimage:\n  repository: nginx\n  tag: 1.27-alpine\n# template fills: replicas: {{ .Values.replicaCount }}",
    quiz: [
      {
        questionAr:
          "بيئتان بنفس البنية وعدد نسخ ونطاق مختلفين. أداة Helm المناسبة؟",
        questionEn:
          "Two environments, same structure, different replica counts and domains. Helm's fitting tool?",
        optionsAr: [
          "حزمة واحدة وملفا قيم للبيئتين",
          "نسخ القوالب وتعديلها يدويًا لكل بيئة",
          "عنقودان بلا ملفات",
          "حذف القيم نهائيًا",
        ],
        optionsEn: [
          "One chart and two values files",
          "Copy templates and hand-edit per environment",
          "Two clusters with no files",
          "Delete values entirely",
        ],
        answer: 0,
        explanationAr: "البنية مرة والقيم لكل بيئة.",
        explanationEn: "Structure once, values per environment.",
      },
      {
        questionAr: "قبل ترقية Helm إنتاجية، الخطوة التي لا تُترك؟",
        questionEn: "Before a production Helm upgrade, the step never skipped?",
        optionsAr: [
          "تغيير اسم الإصدار",
          "معاينة YAML النهائي بعد ملء القيم",
          "حذف التاريخ",
          "زيادة النسخ عشوائيًا",
        ],
        optionsEn: [
          "Rename the release",
          "Preview final YAML after value filling",
          "Delete history",
          "Randomly increase copies",
        ],
        answer: 1,
        explanationAr: "القيمة الخاطئة تُرى في المعاينة قبل الانتشار.",
        explanationEn: "A wrong value is seen in preview before spreading.",
      },
      {
        questionAr: "كلمة مرور إنتاج في values.yaml بالمستودع. الحكم؟",
        questionEn:
          "Production password in values.yaml in the repository. Judgment?",
        optionsAr: [
          "آمنة لأنها داخل حزمة",
          "آمنة إن كان الاسم غامضًا",
          "مسربة: دوّرها وانقلها لمدير أسرار",
          "تحتاج تعليقًا فقط",
        ],
        optionsEn: [
          "Safe because inside a chart",
          "Safe if the name is obscure",
          "Leaked: rotate it and move to a secret manager",
          "Needs only a comment",
        ],
        answer: 2,
        explanationAr: "ملف القيم عادي لا خزنة أسرار.",
        explanationEn: "The values file is ordinary, not a secret vault.",
      },
      {
        questionAr: "حزمة مجتمع بأداة مشهورة. قبل التثبيت تفحص؟",
        questionEn:
          "A community chart for a famous tool. Before installing you inspect?",
        optionsAr: [
          "الشعار فقط",
          "عدد النجوم فقط",
          "اسم المؤلف فقط",
          "القيم والصلاحيات والصور والأسرار الافتراضية مع تثبيت الإصدار",
        ],
        optionsEn: [
          "Only the logo",
          "Only star count",
          "Only author name",
          "Values, permissions, images, default secrets, with version pinned",
        ],
        answer: 3,
        explanationAr: "شيفرة غيرك في عنقودك تستحق فحصًا كاملًا.",
        explanationEn: "Others' code in your cluster deserves full inspection.",
      },
    ],
  },
  {
    slug: "troubleshooting-debugging",
    titleAr:
      "استكشاف الأخطاء (Troubleshooting): منهج مرتب لنسخ لا تعمل وخدمات لا ترد",
    titleEn:
      "Troubleshooting: an ordered method for copies that will not run and services that will not answer",
    summaryAr:
      "منهج تشخيص لا تخمين: حالة النسخة وأحداثها وسجلها ووصفها، وحالات شهيرة بأسبابها: Pending وImagePullBackOff وCrashLoopBackOff وخدمة صامتة، حتى إصلاح موثق.",
    summaryEn:
      "A diagnosis method, not guessing: copy status, events, logs, and description, with famous states and causes—Pending, ImagePullBackOff, CrashLoopBackOff, silent service—through to a documented fix.",
    duration: "100 دقيقة",
    source: "https://kubernetes.io/docs/tasks/debug/",
    prerequisitesAr: [
      "كل أنواع أعباء العمل والخدمات والفحوص.",
      "قراءة مخرجات kubectl حرفيًا.",
    ],
    prerequisitesEn: [
      "All workload types, services, probes.",
      "Reading kubectl output literally.",
    ],
    objectivesAr: [
      "تطبيق منهج تشخيص مرتب من الحالة إلى السبب.",
      "تمييز Pending وImagePullBackOff وCrashLoopBackOff بأسبابها.",
      "استخدام describe والأحداث والسجلات بترتيب صحيح.",
      "دخول حاوية عاملة بـexec وفحص شبكة وملفات.",
      "توثيق حادث: عرض وسبب وإصلاح ووقاية.",
    ],
    objectivesEn: [
      "Apply an ordered diagnosis method from status to cause.",
      "Distinguish Pending, ImagePullBackOff, CrashLoopBackOff by causes.",
      "Use describe, events, and logs in correct order.",
      "Enter a running container with exec and check network and files.",
      "Document an incident: symptom, cause, fix, prevention.",
    ],
    explanationAr: [
      "التشخيص الجيد أسئلة مرتبة لا حدس مرتجل: ما حالة النسخة؟ ماذا تقول أحداثها؟ ماذا كتب برنامجها في سجله؟ ماذا يصفها العنقود بالتفصيل؟ كل جواب يضيّق الاحتمالات حتى يبقى سبب واحد تصلحه وتتحقق منه. من يقفز للإصلاح قبل السؤال يصلح عرضًا ويترك مرضًا.",
      "حالات تحفظها كوجوه معروفة: Pending نسخة تنتظر مكانًا أو قرصًا لم يجهز، وImagePullBackOff صورة لا تُسحب لاسم أو إصدار أو صلاحية سجل، وCrashLoopBackOff برنامج يبدأ ويسقط ويعاد في حلقة، وOOMKilled ذاكرة تجاوزت حدها. الحالة اسم الباب والسبب خلفه في الأحداث والسجل.",
      "ترتيب أدواتك: get للحالة العامة، وdescribe للأحداث والتفاصيل في أسفل الوصف، وlogs لكلام البرنامج نفسه، وexec لدخول نسخة عاملة وفحص ملفات وشبكة من الداخل. نسخة ساقطة لا تُدخل، فسجلّها السابق بـ--previous كنزها الأخير.",
      "كل حادث درس موثق: عرض رأيته وسبب أثبتّه وإصلاح طبّقته ووقاية تمنع التكرار كفحص أو حد أو تنبيه. فريق يوثق يتعلم مرة، وفريق لا يوثق يدفع ثمن الدرس كل شهر. مشروعك الختامي سيطلب سجل حادث بهذا الشكل.",
    ],
    explanationEn: [
      "Good diagnosis is ordered questions, not improvised intuition: what is the copy's status, what do its events say, what did its program write in its log, how does the cluster describe it in detail? Each answer narrows possibilities until one cause remains to fix and verify. Jumping to fixing before asking repairs a symptom and leaves the disease.",
      "States to know like familiar faces: Pending, a copy waiting for a place or disk not ready; ImagePullBackOff, an image that will not pull due to name, version, or registry permission; CrashLoopBackOff, a program starting, crashing, restarting in a loop; OOMKilled, memory exceeding its limit. The status names the door; the cause is behind it in events and logs.",
      "Your tool order: get for general status, describe for events and details at the description's bottom, logs for the program's own words, exec to enter a running copy and inspect files and network from inside. A fallen copy cannot be entered; its previous log with --previous is its last treasure.",
      "Every incident is a documented lesson: symptom seen, cause proven, fix applied, prevention stopping recurrence like a probe, limit, or alert. A team that documents learns once; a team that does not pays the lesson's price monthly. Your capstone will require an incident record in this shape.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: الأسئلة الأربعة المرتبة",
          en: "Start here: the four ordered questions",
        },
        paragraphs: {
          ar: [
            "على أي نسخة مريضة طبّق الأسئلة بالترتيب نفسه دائمًا حتى يصبح عادة عضلية. الأحداث في أسفل describe غالبًا تحمل الجملة الحاسمة.",
            "سجّل مخرجات كل خطوة حرفيًا؛ ذاكرتك تخون وسجلّك لا يخون.",
          ],
          en: [
            "On any sick copy apply the questions in the same order always until it becomes muscle habit. Events at the bottom of describe usually carry the decisive sentence.",
            "Record each step's output literally; memory betrays, your record does not.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get pods -l app=store\nkubectl describe pod -l app=store | tail -30\nkubectl logs -l app=store --tail=50\nkubectl get events --sort-by=.lastTimestamp | tail -20",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) الحالة العامة وعدد الإعادات والعمر. (2) وصف النسخ وآخر ثلاثين سطرًا حيث الأحداث والسبب غالبًا. (3) آخر خمسين سطر سجل من برنامجك نفسه. (4) أحداث المساحة مرتبة زمنيًا لترى قصة ما حدث. أربع إجابات قبل أي إصلاح.",
            en: "Line by line: (1) general status, restart count, age. (2) copy description's last thirty lines where events and cause usually are. (3) last fifty log lines from your program itself. (4) namespace events sorted by time to see the story. Four answers before any fix.",
          },
          expectedOutput:
            "NAME                         READY   STATUS             RESTARTS\nstore-web-7d9c8f6b5-abc12    0/1     CrashLoopBackOff   5",
        },
      },
      {
        title: {
          ar: "وجوه معروفة: حالة وسبب وفحص",
          en: "Familiar faces: status, cause, check",
        },
        paragraphs: {
          ar: [
            "Pending اسأل عن موارد وقرص لم يرتبط، وImagePullBackOff اسأل عن اسم الصورة وإصدارها وصلاحية السجل، وCrashLoopBackOff اقرأ السجل السابق، وخدمة صامتة افحص نقاط نهايتها. لكل وجه باب فحص معروف.",
            "اصنع عطل صورة عمدًا في بيئة تعلمك وراقب الوجه والأحداث ثم أصلح؛ عطل مقصود آمن خير من أول لقاء في إنتاج.",
          ],
          en: [
            "Pending: ask about resources and unbound disk. ImagePullBackOff: ask image name, version, registry permission. CrashLoopBackOff: read the previous log. Silent service: check endpoints. Each face has a known inspection door.",
            "Deliberately create an image fault in your learning environment, watch the face and events, then fix; a safe intentional fault beats a first meeting in production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl set image deployment/store-web web=nginx:does-not-exist\nkubectl get pods -l app=store\nkubectl describe pod -l app=store | grep -i -A3 "failed\\|backoff\\|pull"\nkubectl rollout undo deployment/store-web\nkubectl rollout status deployment/store-web',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اصنع عطلًا مقصودًا بصورة غير موجودة. (2) اعرض النسخ لترى وجه ImagePullBackOff أو ErrImagePull. (3) من الوصف اعرض أسطر الفشل والسحب حيث السبب حرفيًا. (4) تراجع عن التحديث. (5) تحقق من اكتمال العودة ونسخ سليمة. دورة عطل وإصلاح كاملة بأمان.",
            en: "Line by line: (1) create an intentional fault with a nonexistent image. (2) list copies to see the ImagePullBackOff or ErrImagePull face. (3) from description show failure and pull lines where the cause is literal. (4) roll back the update. (5) verify return completion and healthy copies. A full fault-and-fix cycle safely.",
          },
          expectedOutput:
            "NAME                         READY   STATUS             RESTARTS\nstore-web-8e0d9f7c6-xyz99    0/1     ImagePullBackOff   0",
        },
        table: {
          title: {
            ar: "قرار: وجه العطل وباب فحصه",
            en: "Decision: fault face and its inspection door",
          },
          headers: {
            ar: ["الحالة", "السبب الأرجح", "أول فحص"],
            en: ["Status", "Likely cause", "First check"],
          },
          rows: [
            {
              cellsAr: ["Pending", "موارد أو قرص لم يرتبط", "أحداث describe"],
              cellsEn: [
                "Pending",
                "Resources or unbound disk",
                "describe events",
              ],
            },
            {
              cellsAr: [
                "ImagePullBackOff",
                "اسم أو إصدار أو صلاحية سجل",
                "أحداث السحب",
              ],
              cellsEn: [
                "ImagePullBackOff",
                "Name, version, or registry permission",
                "Pull events",
              ],
            },
            {
              cellsAr: [
                "CrashLoopBackOff",
                "برنامج يسقط عند البدء",
                "السجل السابق --previous",
              ],
              cellsEn: [
                "CrashLoopBackOff",
                "Program crashing at startup",
                "Previous log --previous",
              ],
            },
            {
              cellsAr: [
                "خدمة صامتة",
                "لا أهداف سليمة خلفها",
                "نقاط النهاية endpoints",
              ],
              cellsEn: [
                "Silent service",
                "No healthy targets behind it",
                "Endpoints",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الداخل: exec وفحص شبكة",
          en: "From inside: exec and network check",
        },
        paragraphs: {
          ar: [
            "نسخة عاملة تدخلها بـexec لتفحص ملفات ومتغيرات واتصالًا باسم خدمة من منظورها هي، لا من جهازك. كثير من أعطال «يعمل عندي» تنكشف من داخل الغرفة.",
            "لا تعدّل إنتاجًا من الداخل يدويًا؛ افحص فقط، والإصلاح في الوصف والملف حتى لا يزول مع النسخة التالية.",
          ],
          en: [
            "A running copy you enter with exec to inspect files, variables, and connection by service name from its own viewpoint, not your machine's. Many “works on my machine” faults reveal themselves from inside the room.",
            "Never hand-edit production from inside; inspect only, and fix in description and file so it does not vanish with the next copy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl exec deploy/store-web -- printenv APP_ENV\nkubectl exec deploy/store-web -- ls /usr/share/nginx/html\nkubectl run tools --rm -it --image=busybox:1.36 --restart=Never -- nslookup store-web",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اقرأ متغير بيئة من داخل نسخة عاملة. (2) اعرض ملفات موقع nginx داخل حاويتها. (3) من Pod أدوات اسأل DNS الداخلي عن اسم الخدمة لترى عنوانها الثابت. فحص من الداخل بثلاثة أسئلة: إعداد وملفات واسم.",
            en: "Line by line: (1) read an environment variable inside a running copy. (2) list nginx site files inside its container. (3) from a tools Pod ask internal DNS for the service name to see its stable address. Inside inspection in three questions: settings, files, name.",
          },
          expectedOutput:
            "dev\n50x.html  index.html\nName:      store-web\nAddress:   10.96.12.34",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أصلح السبب لا العرض",
            en: "Tip: fix the cause, not the symptom",
          },
          body: {
            ar: "حذف نسخة مريضة قد يعيدها سليمة صدفة ويخفي سببًا يعود. اثبت السبب من الأحداث والسجل قبل الإصلاح، ووثّق الوقاية بعده.",
            en: "Deleting a sick copy may return it healthy by luck and hide a returning cause. Prove the cause from events and logs before fixing, and document prevention after.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح قبل قراءة الأحداث والسجل",
          en: "Mistake: fixing before reading events and logs",
        },
        body: {
          ar: "تخمين يصلح عرضًا؛ الأسئلة المرتبة تثبت سببًا.",
          en: "Guessing fixes a symptom; ordered questions prove a cause.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل نسخة عاملة من الداخل يدويًا",
          en: "Mistake: hand-editing a running copy from inside",
        },
        body: {
          ar: "يختفي مع النسخة التالية؛ الإصلاح في الوصف والملف.",
          en: "Vanishes with the next copy; fix in description and file.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حادث بلا توثيق ووقاية",
          en: "Mistake: incident without documentation and prevention",
        },
        body: {
          ar: "يتكرر الدرس بثمنه كل مرة؛ وثّق وامنع.",
          en: "The lesson repeats at full price; document and prevent.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عطل مقصود وتشخيص موثق",
          en: "Exercise: intentional fault, documented diagnosis",
        },
        prompt: {
          ar: "اصنع عطل صورة أو جاهزية، وطبّق الأسئلة الأربعة، ووثّق عرضًا وسببًا وإصلاحًا ووقاية، ثم أصلح وتحقق.",
          en: "Create an image or readiness fault, apply the four questions, document symptom, cause, fix, prevention, then fix and verify.",
        },
        requirements: {
          ar: ["مخرجات حرفية لكل خطوة.", "وقاية واحدة قابلة للتنفيذ."],
          en: ["Literal output for each step.", "One actionable prevention."],
        },
        hint: {
          ar: "جدول الوجوه يختار باب فحصك.",
          en: "The faces table chooses your inspection door.",
        },
        solution: {
          language: "bash",
          code: "kubectl get pods -l app=store\nkubectl describe pod -l app=store | tail -30\nkubectl logs -l app=store --tail=50 --previous\nkubectl get events --sort-by=.lastTimestamp | tail -20",
          explanation: {
            ar: "منهج مرتب يحوّل الذعر إلى أسئلة.",
            en: "An ordered method turning panic into questions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص من الداخل",
          en: "Exercise: inspection from inside",
        },
        prompt: {
          ar: "ادخل نسخة عاملة وافحص متغيرًا وملفًا، واسأل DNS عن اسم خدمة من Pod أدوات، وسجّل النتائج حرفيًا.",
          en: "Enter a running copy, inspect a variable and a file, ask DNS for a service name from a tools Pod, and record results literally.",
        },
        requirements: {
          ar: ["فحص فقط بلا تعديل يدوي.", "ثلاث نتائج مسجلة."],
          en: ["Inspection only, no hand editing.", "Three recorded results."],
        },
        hint: {
          ar: "أوامر قسم الداخل بالترتيب.",
          en: "Inside-section commands in order.",
        },
        solution: {
          language: "bash",
          code: "kubectl exec deploy/store-web -- printenv APP_ENV\nkubectl exec deploy/store-web -- ls /usr/share/nginx/html\nkubectl run tools --rm -it --image=busybox:1.36 --restart=Never -- nslookup store-web",
          explanation: {
            ar: "رأيت العنقود من منظور نسخة لا من جهازك.",
            en: "You saw the cluster from a copy's viewpoint, not your machine's.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تشخيص مرتب: حالة فأحداث فسجل فوصف.",
      "لكل وجه عطل باب فحص معروف.",
      "السجل السابق كنز النسخة الساقطة.",
      "افحص من الداخل وأصلح في الوصف والملف.",
      "كل حادث موثق بوقاية تمنع تكراره.",
    ],
    takeawaysEn: [
      "Ordered diagnosis: status, events, logs, description.",
      "Each fault face has a known inspection door.",
      "The previous log is the fallen copy's treasure.",
      "Inspect from inside; fix in description and file.",
      "Every incident documented with prevention stopping recurrence.",
    ],
    glossary: [
      {
        term: "Pending",
        definition: {
          ar: "نسخة تنتظر مكانًا أو قرصًا يجهز.",
          en: "Copy waiting for a place or disk to be ready.",
        },
      },
      {
        term: "ImagePullBackOff",
        definition: {
          ar: "صورة لا تُسحب لاسم أو إصدار أو صلاحية.",
          en: "Image not pulling due to name, version, or permission.",
        },
      },
      {
        term: "CrashLoopBackOff",
        definition: {
          ar: "برنامج يبدأ ويسقط ويعاد في حلقة.",
          en: "Program starting, crashing, restarting in a loop.",
        },
      },
      {
        term: "Events",
        definition: {
          ar: "أحداث مسجلة لقصة ما حدث للكائن.",
          en: "Recorded events of what happened to the object.",
        },
      },
      {
        term: "exec",
        definition: {
          ar: "تنفيذ أمر داخل حاوية عاملة للفحص.",
          en: "Running a command inside a running container to inspect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: troubleshooting order\nkubectl get pods -l app=store\nkubectl describe pod -l app=store | tail -30\nkubectl logs -l app=store --tail=50 --previous\nkubectl get events --sort-by=.lastTimestamp | tail -20",
    quiz: [
      {
        questionAr: "نسخة CrashLoopBackOff وإعاداتها تكبر. أول كنز تقرأه؟",
        questionEn:
          "A copy is CrashLoopBackOff with growing restarts. First treasure to read?",
        optionsAr: [
          "سجلها السابق --previous وأحداث وصفها",
          "اسم العقدة فقط",
          "لون الطرفية",
          "حجم الصورة فقط",
        ],
        optionsEn: [
          "Its previous log --previous and description events",
          "Node name only",
          "Terminal color",
          "Image size only",
        ],
        answer: 0,
        explanationAr: "البرنامج كتب سبب سقوطه قبل موته غالبًا.",
        explanationEn:
          "The program usually wrote its crash cause before dying.",
      },
      {
        questionAr: "نسخة Pending منذ ساعة. أسئلة الفحص الأولى؟",
        questionEn: "A copy Pending for an hour. First inspection questions?",
        optionsAr: [
          "هل الشعار جميل؟",
          "موارد كافية؟ قرص مرتبط؟ ماذا تقول الأحداث؟",
          "كم وسمًا عندها؟",
          "هل الاسم طويل؟",
        ],
        optionsEn: [
          "Is the logo pretty?",
          "Enough resources? Disk bound? What do events say?",
          "How many labels?",
          "Is the name long?",
        ],
        answer: 1,
        explanationAr: "الانتظار له سبب مكتوب في الأحداث.",
        explanationEn: "Waiting has a cause written in events.",
      },
      {
        questionAr: "أصلحت إنتاجًا بتعديل داخل نسخة عاملة ونجح. الخطر؟",
        questionEn:
          "You fixed production by editing inside a running copy and it worked. The risk?",
        optionsAr: [
          "لا خطر ما دام نجح",
          "يصبح أسرع دائمًا",
          "يزول الإصلاح مع النسخة التالية ويعود العطل",
          "تُحفظ التعديلات في الصورة",
        ],
        optionsEn: [
          "No risk since it worked",
          "It always becomes faster",
          "The fix vanishes with the next copy and the fault returns",
          "Edits are saved into the image",
        ],
        answer: 2,
        explanationAr: "الإصلاح الدائم في الوصف والملف لا الغرفة العابرة.",
        explanationEn:
          "Permanent fixes live in description and file, not the transient room.",
      },
      {
        questionAr: "حادث أُصلح ولم يوثّق. الثمن المتوقع؟",
        questionEn: "An incident fixed but undocumented. Expected price?",
        optionsAr: [
          "لا ثمن إطلاقًا",
          "تسريع العنقود",
          "تقليل النسخ تلقائيًا",
          "تكراره بلا وقاية ودفع الدرس مجددًا",
        ],
        optionsEn: [
          "No price at all",
          "A faster cluster",
          "Automatic copy reduction",
          "Recurrence without prevention, paying the lesson again",
        ],
        answer: 3,
        explanationAr: "التوثيق والوقاية جزء من الإصلاح لا زينة بعده.",
        explanationEn:
          "Documentation and prevention are part of the fix, not decoration after.",
      },
    ],
  },
];
