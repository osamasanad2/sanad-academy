import type { CourseLesson } from "@/data/course-types";

export const googleCloudUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "google-cloud-first-project-billing",
    titleAr:
      "أول مشروع Google Cloud: حساب ومشروع (Project) وميزانية تحميك وgcloud من الصفر",
    titleEn:
      "Your first Google Cloud project: account, project, protective budget, and gcloud from zero",
    summaryAr:
      "مدخل كورس أساسيات Google Cloud في مجال الحوسبة السحابية. تنشئ مشروعًا، تضبط تنبيه ميزانية قبل أي مورد مدفوع، تفعّل واجهات، وتتحقق بـgcloud وCloud Shell، لمنصة متجر سند التي ترافقك طوال الكورس.",
    summaryEn:
      "Entry to Google Cloud Fundamentals in the cloud computing domain. You create a project, set a budget alert before any paid resource, enable APIs, and verify with gcloud and Cloud Shell, for the Sanad Store platform accompanying you throughout.",
    duration: "75 دقيقة",
    source: "https://cloud.google.com/docs/get-started",
    prerequisitesAr: [
      "لا خلفية سحابية لازمة؛ حساب Google ومتصفح فقط.",
      "موضع الكورس: مجال الحوسبة السحابية، بعد أساسيات الحوسبة السحابية وشبكات وLinux إن توفرت.",
    ],
    prerequisitesEn: [
      "No cloud background required; a Google account and browser only.",
      "Course placement: cloud computing domain, after cloud fundamentals, networking, and Linux if available.",
    ],
    objectivesAr: [
      "شرح مشروع Google Cloud كوحدة موارد وفاتورة وصلاحيات.",
      "إنشاء مشروع وضبط تنبيه ميزانية قبل موارد مدفوعة.",
      "استخدام وحدة تحكم وCloud Shell وgcloud للتحقق.",
      "تفعيل واجهات API وفهم حساب فوترة وطبقة مجانية.",
      "حذف موارد تجريبية وإغلاق مشروع تدريب بأمان.",
    ],
    objectivesEn: [
      "Explain a Google Cloud project as unit of resources, billing, permissions.",
      "Create a project and set a budget alert before paid resources.",
      "Use Console, Cloud Shell, and gcloud to verify.",
      "Enable APIs; understand billing account and Free Tier.",
      "Delete trial resources and safely close a practice project.",
    ],
    explanationAr: [
      "المشروع (Project) وحدة تنظيم أساسية في Google Cloud: موارد وصلاحيات IAM وفاتورة وواجهات مفعلة كلها داخل مشروع بمعرف فريد عالميًا. متجر سند مشروع، وتجربة تعلم مشروع آخر؛ فصل المشاريع فصل كلفة وصلاحيات وحوادث.",
      "حساب الفوترة (Billing Account) يدفع عن مشاريع مرتبطة به. التجربة المجانية والطبقة المجانية (Free Tier) تغطيان تعلمًا منضبطًا، لكن موردًا منسيًا يعمل يكلف. تنبيه ميزانية (Budget Alert) قبل أول مورد عادة لا تقبل تأجيلًا.",
      "ثلاث واجهات عمل: وحدة تحكم (Console) رسومية للاكتشاف، وgcloud سطر أوامر للأتمتة والتكرار، وCloud Shell طرفية متصفح فيها gcloud جاهزًا بلا تثبيت. محترف يبدأ رسوميًا ليفهم ثم يؤتمت بـgcloud وبنية ككود.",
      "كل خدمة واجهة API تُفعّل في المشروع قبل استخدامها، والتفعيل وحده لا يكلف غالبًا؛ الاستخدام يكلف. فهم هذا يمنع خوفًا من تفعيل وتهاونًا في موارد تعمل.",
    ],
    explanationEn: [
      "A project is Google Cloud's core organizing unit: resources, IAM permissions, billing, and enabled APIs all live inside a project with a globally unique ID. Sanad Store is a project, learning experiments another; separating projects separates cost, permissions, and incidents.",
      "A billing account pays for linked projects. The free trial and Free Tier cover disciplined learning, but a forgotten running resource costs. A budget alert before the first resource is a non-deferrable habit.",
      "Three work interfaces: the graphical Console for discovery, gcloud CLI for automation and repeatability, and Cloud Shell, a browser terminal with gcloud ready, no install. Professionals start graphical to understand, then automate with gcloud and infrastructure as code.",
      "Each service is an API enabled in the project before use; enabling alone usually costs nothing, usage costs. Understanding this prevents fear of enabling and carelessness with running resources.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما هذا الكورس؟",
          en: "From zero, no background 1: what is this course?",
        },
        paragraphs: {
          ar: [
            "Google Cloud منصة حوسبة سحابية (Cloud Computing: استئجار حواسيب وتخزين وخدمات عبر الإنترنت بدل شرائها) من Google. نتعلمها من إنشاء أول مشروع وضبط ميزانية تحميك من المفاجآت، حتى نشر منصة متجر سند كاملة بموثوقية وأمن وكلفة مضبوطة. هذا الكورس مصمم لمن يبدأ من الصفر بلا خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا مرّ مصطلح دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "Google Cloud is Google's cloud computing platform—renting computers, storage, and services over the internet instead of buying them. We learn it from creating a first project with a protective budget to deploying the full Sanad Store platform reliably, securely, and cost-controlled.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز الأدوات خطوة بخطوة",
          en: "From zero 2: set up the tools step by step",
        },
        paragraphs: {
          ar: [
            "تحتاج حساب Google ومتصفحًا فقط للبدء: وحدة التحكم (Console) على console.cloud.google.com وCloud Shell (طرفية داخل المتصفح فيها gcloud جاهزًا) يغنيانك عن التثبيت. اختياريًا ثبّت Google Cloud CLI (أداة gcloud) من cloud.google.com/sdk وVS Code. تنبيه كلفة: التجربة المجانية والطبقة المجانية (Free Tier) تغطيان تمارين الكورس إن حذفت الموارد بعد كل درس وضبطت تنبيه ميزانية في الدرس الأول قبل أي مورد مدفوع.",
          ],
          en: [
            "You need only a Google account and a browser to start: the Console at console.cloud.google.com and Cloud Shell (a browser terminal with gcloud ready) spare you installation. Optionally install the Google Cloud CLI (gcloud) and VS Code. Cost note: the free trial and Free Tier cover course exercises if you delete resources after each lesson and set a budget alert in lesson one before any paid resource.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي",
          en: "From zero 3: your first practical success",
        },
        paragraphs: {
          ar: [
            "أنشئ مشروعك الأول واضبط تنبيه ميزانية ثم تحقق بـgcloud من الطرفية. نجاح صغير آمن ماليًا قبل أي خدمة. لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول وقود الاستمرار.",
          ],
          en: [
            "Create your first project, set a budget alert, then verify with gcloud in the terminal—a small, financially safe success before any service.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب المنطقي للكورس: مشروع وميزانية وهوية IAM، ثم حوسبة وتخزين وشبكة وقواعد بيانات ونشر أول تطبيق، وبعدها Kubernetes والأحداث والرسائل وBigQuery وخطوط البيانات وموازنة الحمل والبنية ككود، وأخيرًا المراقبة والأمن والنشر المستمر والموثوقية والكلفة والتصميم والمشروع الختامي.",
          ],
          en: [
            "Course order: project, budget, and IAM identity, then compute, storage, networking, databases, and a first deployment, then Kubernetes, events, messaging, BigQuery, data pipelines, load balancing, and infrastructure as code, finally observability, security, CI/CD, reliability, cost, design, and the capstone.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تحقق من مشروعك بـgcloud",
          en: "Start here: an easy example first—verify your project with gcloud",
        },
        paragraphs: {
          ar: [
            "افتح Cloud Shell من وحدة التحكم وشغّل أوامر تحقق. نجاح صغير آمن قبل أي مورد مدفوع.",
            "غيّر المشروع النشط ولاحظ تغير السياق؛ كل أمر لاحق يعمل داخل هذا المشروع.",
          ],
          en: [
            "Open Cloud Shell from the Console and run verification commands. A small safe success before any paid resource.",
            "Change the active project and notice context change; every later command acts inside this project.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud auth list\ngcloud config set project sanad-store-demo\ngcloud projects describe sanad-store-demo",
          explanation: {
            ar: "(1) حسابات مسجلة والنشط منها. (2) تعيين مشروع نشط بمعرفه الفريد؛ استبدله بمعرف مشروعك. (3) وصف مشروع: رقم وحالة وتاريخ إنشاء. تحقق هوية وسياق قبل أي إنشاء.",
            en: "(1) Logged-in accounts and the active one. (2) Set active project by unique ID; replace with yours. (3) Project description: number, state, creation time. Identity and context verified before creating anything.",
          },
          expectedOutput:
            "projectId: sanad-store-demo\nprojectNumber: '123456789012'\nlifecycleState: ACTIVE",
        },
        table: {
          title: {
            ar: "قرار: مشروع واحد أم مشاريع منفصلة؟",
            en: "Decision: one project or separate projects?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تعلم وتجريب",
                "مشروع تدريب منفصل",
                "كلفة وحوادث معزولة وحذف سهل",
              ],
              cellsEn: [
                "Learning and experiments",
                "Separate practice project",
                "Isolated cost/incidents, easy deletion",
              ],
            },
            {
              cellsAr: [
                "إنتاج متجر",
                "مشروع إنتاج مخصص",
                "صلاحيات وفاتورة نظيفة",
              ],
              cellsEn: [
                "Store production",
                "Dedicated production project",
                "Clean permissions and billing",
              ],
            },
            {
              cellsAr: [
                "بيئات تطوير واختبار وإنتاج",
                "مشروع لكل بيئة",
                "عزل صلاحيات وبيانات",
              ],
              cellsEn: [
                "Dev, test, production",
                "Project per environment",
                "Permission and data isolation",
              ],
            },
            {
              cellsAr: [
                "فريقان بميزانيتين",
                "مشروع لكل فريق",
                "مساءلة كلفة واضحة",
              ],
              cellsEn: [
                "Two teams, two budgets",
                "Project per team",
                "Clear cost accountability",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ميزانية تنبيه قبل مورد مدفوع",
          en: "Budget alert before paid resources",
        },
        paragraphs: {
          ar: [
            "من الفوترة أنشئ ميزانية شهرية صغيرة لتعلمك بتنبيهات 50% و90% و100% لبريدك. تنبيه لا يوقف موردًا تلقائيًا؛ هو إنذار مبكر تتصرف عنده بحذف أو إيقاف.",
            "راجع تقرير فوترة أسبوعيًا أثناء تعلم وسمِّ مواردك بوسوم مشروع ومالك لتتبع كلفة.",
          ],
          en: [
            "In Billing create a small monthly learning budget with 50%, 90%, 100% alerts to your email. An alert doesn't auto-stop resources; it's early warning to act by deleting or stopping.",
            "Review the billing report weekly while learning and label resources with project and owner tags for cost tracing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud billing budgets list --billing-account=XXXXXX-XXXXXX-XXXXXX\ngcloud services enable compute.googleapis.com storage.googleapis.com",
          explanation: {
            ar: "(1) عرض ميزانيات حساب فوترة للتحقق من تنبيهك؛ استبدل المعرف بحسابك. (2) تفعيل واجهتي حوسبة وتخزين استعدادًا لدروس لاحقة؛ تفعيل وحده بلا مورد يعمل لا يكلف عادة.",
            en: "(1) List billing-account budgets verifying your alert; replace with your account ID. (2) Enable Compute and Storage APIs for later lessons; enabling alone with no running resource usually costs nothing.",
          },
          expectedOutput:
            "budget sanad-learning: 10 USD/month, alerts 50/90/100%\ncompute and storage APIs enabled",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تنبيه ميزانية لا يوقف إنفاقًا",
            en: "Warning: a budget alert doesn't stop spending",
          },
          body: {
            ar: "تنبيه بريدي إنذار لا قاطع؛ مورد منسي يستمر يكلف حتى تحذفه. راجع فوترة واحذف تجريبيًا بنهاية كل درس.",
            en: "An email alert is warning, not a circuit breaker; a forgotten resource keeps costing until you delete it. Review billing and delete trials at each lesson's end.",
          },
        },
      },
      {
        title: {
          ar: "حذف تجريبي وإغلاق آمن",
          en: "Trial cleanup and safe shutdown",
        },
        paragraphs: {
          ar: [
            "عادة نهاية كل درس: قائمة موارد تعمل وحذف تجريبي. إغلاق مشروع تدريب كامل يوقف موارده بعد فترة استرداد، لكنه لا يغني عن حذف واعٍ ومراجعة فاتورة.",
            "لا تغلق مشروعًا فيه بيانات وحيدة؛ نسخة احتياطية مصدّرة قبل إغلاق لا رجعة عملية فيه.",
          ],
          en: [
            "End-of-lesson habit: list running resources, delete trials. Closing a whole practice project stops its resources after a recovery window, but doesn't replace conscious deletion and bill review.",
            "Never close a project holding sole-copy data; exported backup before a practically irreversible closure.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute instances list\ngcloud storage buckets list\n# delete trial resources you created, then re-list to confirm empty",
          explanation: {
            ar: "(1) آلات افتراضية تعمل قد تكلف. (2) دلاء تخزين قائمة. (3) احذف تجريبيك ثم أعد القائمة تأكيدًا فارغًا؛ تأكيد بعد حذف عادة تشغيل لا ثقة ذاكرة.",
            en: "(1) Running virtual machines may cost. (2) Existing storage buckets. (3) Delete your trials then re-list confirming empty; post-delete confirmation is operations habit, not memory trust.",
          },
          expectedOutput: "Listed 0 items (after cleanup)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد قبل ميزانية تنبيه",
          en: "Mistake: resources before a budget alert",
        },
        body: {
          ar: "فاتورة مفاجأة أول درس سحابة؛ ميزانية صغيرة بتنبيهات قبل أي مورد.",
          en: "Surprise bill as first cloud lesson; small alerted budget before any resource.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط تعلم وإنتاج بمشروع",
          en: "Mistake: mixing learning and production in one project",
        },
        body: {
          ar: "حذف تجريبي يمس إنتاجًا وصلاحيات تتسع؛ مشاريع منفصلة ببيئة وغرض.",
          en: "Trial deletion touches production, permissions widen; separate projects by environment and purpose.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مورد منسي يعمل أسابيع",
          en: "Mistake: forgotten resource running for weeks",
        },
        body: {
          ar: "كلفة صامتة متراكمة؛ قائمة موارد وحذف بنهاية كل جلسة تعلم.",
          en: "Silent accumulating cost; list resources and delete at each learning session's end.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مشروع وميزانية",
          en: "Exercise: project and budget",
        },
        prompt: {
          ar: "أنشئ مشروع تدريب وميزانية تنبيه صغيرة وتحقق بـgcloud ووثق معرف مشروع وحدود تنبيه.",
          en: "Create a practice project and small alert budget; verify with gcloud; document project ID and alert thresholds.",
        },
        requirements: {
          ar: ["تنبيهات 50 و90 و100%.", "تحقق gcloud موثق."],
          en: ["50, 90, 100% alerts.", "Documented gcloud verification."],
        },
        hint: {
          ar: "ابدأ من وحدة تحكم ثم تحقق Cloud Shell.",
          en: "Start in Console, verify in Cloud Shell.",
        },
        solution: {
          language: "bash",
          code: "gcloud config set project YOUR_PROJECT_ID\ngcloud projects describe YOUR_PROJECT_ID",
          explanation: {
            ar: "مشروع موثق وميزانية منبهة أساس تعلم آمن ماليًا.",
            en: "Documented project and alerting budget ground financially safe learning.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنظيف مثبت",
          en: "Exercise: proven cleanup",
        },
        prompt: {
          ar: "فعّل واجهة وأنشئ موردًا تجريبيًا صغيرًا ثم احذفه وأعد قائمة موارد فارغة ووثقها.",
          en: "Enable an API, create a small trial resource, delete it, re-list empty resources, document.",
        },
        requirements: {
          ar: ["حذف مؤكد بقائمة لاحقة.", "مراجعة فوترة بعد حذف."],
          en: [
            "Deletion confirmed by later listing.",
            "Billing review after deletion.",
          ],
        },
        hint: {
          ar: "مورد طبقة مجانية صغير لدقائق فقط.",
          en: "Small Free Tier resource for minutes only.",
        },
        solution: {
          language: "bash",
          code: "gcloud compute instances list\n# delete your trial instance, then:\ngcloud compute instances list",
          explanation: {
            ar: "قائمة فارغة بعد حذف دليل عادة لا ادعاء.",
            en: "Empty list after deletion is habit evidence, not a claim.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع وحدة موارد وصلاحيات وفاتورة.",
      "ميزانية تنبيه قبل أول مورد مدفوع.",
      "Console اكتشاف وgcloud أتمتة وCloud Shell بداية بلا تثبيت.",
      "تفعيل واجهة لا يكلف؛ مورد يعمل يكلف.",
      "حذف تجريبي مؤكد بنهاية كل درس.",
    ],
    takeawaysEn: [
      "Project: unit of resources, permissions, billing.",
      "Budget alert before first paid resource.",
      "Console discovery, gcloud automation, Cloud Shell no-install start.",
      "Enabling APIs doesn't cost; running resources do.",
      "Confirmed trial deletion at every lesson's end.",
    ],
    glossary: [
      {
        term: "Project",
        termAr: "مشروع",
        definition: {
          ar: "وحدة موارد وصلاحيات وفاتورة بمعرف فريد.",
          en: "Unit of resources, permissions, billing with unique ID.",
        },
      },
      {
        term: "Billing account",
        termAr: "حساب فوترة",
        definition: {
          ar: "يدفع عن مشاريع مرتبطة به.",
          en: "Pays for linked projects.",
        },
      },
      {
        term: "Budget alert",
        termAr: "تنبيه ميزانية",
        definition: {
          ar: "إنذار بريدي عند نسب إنفاق معلنة.",
          en: "Email warning at declared spend percentages.",
        },
      },
      {
        term: "Cloud Shell",
        termAr: "طرفية سحابية",
        definition: {
          ar: "طرفية متصفح فيها gcloud جاهزًا.",
          en: "Browser terminal with gcloud ready.",
        },
      },
      {
        term: "Free Tier",
        termAr: "طبقة مجانية",
        definition: {
          ar: "حصص استخدام مجانية ضمن حدود معلنة.",
          en: "Free usage quotas within declared limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: first project\ngcloud config set project sanad-store-demo\ngcloud projects describe sanad-store-demo\ngcloud services enable compute.googleapis.com storage.googleapis.com",
    quiz: [
      {
        questionAr: "أنشأت آلة افتراضية ونسيتها شهرًا. ما كان سيحميك مبكرًا؟",
        questionEn:
          "You created a VM and forgot it a month. What would have protected you early?",
        optionsAr: [
          "ميزانية تنبيه ومراجعة فوترة وحذف نهاية درس",
          "مشروع أكبر",
          "واجهات أكثر",
          "منطقة أبعد",
        ],
        optionsEn: [
          "Budget alert, billing review, end-of-lesson deletion",
          "Bigger project",
          "More APIs",
          "Farther region",
        ],
        answer: 0,
        explanationAr: "إنذار مبكر وعادة حذف يمنعان كلفة صامتة.",
        explanationEn: "Early warning plus deletion habit prevent silent cost.",
      },
      {
        questionAr: "تنبيه ميزانية وصل 100%. ماذا يحدث للموارد تلقائيًا؟",
        questionEn:
          "Budget alert reached 100%. What happens to resources automatically?",
        optionsAr: [
          "تتوقف كلها فورًا",
          "لا شيء: تنبيه إنذار لا قاطع إنفاق",
          "تحذف المشروع",
          "تتجمد فاتورة",
        ],
        optionsEn: [
          "All stop immediately",
          "Nothing: alert is warning, not spending breaker",
          "Project deleted",
          "Billing freezes",
        ],
        answer: 1,
        explanationAr: "تصرفك بالحذف أو الإيقاف هو القاطع الحقيقي.",
        explanationEn: "Your deletion or stopping action is the real breaker.",
      },
      {
        questionAr: "تعلم وإنتاج في مشروع واحد. الخطر البنيوي؟",
        questionEn: "Learning and production in one project. Structural risk?",
        optionsAr: [
          "سرعة زائدة",
          "فاتورة أوضح",
          "حذف وصلاحيات وكلفة تختلط بلا عزل",
          "أمن تلقائي",
        ],
        optionsEn: [
          "Excess speed",
          "Clearer bill",
          "Deletion, permissions, cost mix without isolation",
          "Automatic security",
        ],
        answer: 2,
        explanationAr: "مشروع لكل بيئة وغرض عزل أساسي.",
        explanationEn: "Project per environment and purpose is core isolation.",
      },
      {
        questionAr: "فعّلت واجهة حوسبة بلا إنشاء مورد. الكلفة غالبًا؟",
        questionEn:
          "Enabled Compute API without creating resources. Cost usually?",
        optionsAr: [
          "كلفة شهرية ثابتة كبيرة",
          "كلفة حذف مشروع",
          "كلفة تنبيه",
          "لا كلفة تفعيل؛ الاستخدام والمورد يعملان يكلفان",
        ],
        optionsEn: [
          "Large fixed monthly cost",
          "Project deletion cost",
          "Alert cost",
          "No enablement cost; usage and running resources cost",
        ],
        answer: 3,
        explanationAr: "ميز تفعيل قدرة عن تشغيل مورد مدفوع.",
        explanationEn:
          "Distinguish enabling capability from running a paid resource.",
      },
    ],
  },
  {
    slug: "resource-hierarchy-iam-service-accounts",
    titleAr:
      "التسلسل الهرمي وIAM: منظمة ومجلدات ومشاريع وأدوار وحسابات خدمة بأقل امتياز",
    titleEn:
      "Resource hierarchy and IAM: organization, folders, projects, roles, and least-privilege service accounts",
    summaryAr:
      "تدير هوية متجر سند في Google Cloud: تسلسل منظمة ومجلد ومشروع يرث سياسات، أدوار IAM محددة مسبقًا ومخصصة، حسابات خدمة للتطبيقات بلا مفاتيح طويلة، وتدقيق صلاحيات.",
    summaryEn:
      "You manage Sanad Store identity in Google Cloud: organization-folder-project hierarchy inheriting policies, predefined and custom IAM roles, service accounts for applications without long-lived keys, and permission auditing.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/iam/docs/overview",
    prerequisitesAr: [
      "الدرس السابق: أول مشروع Google Cloud: حساب ومشروع (Project) وميزانية تحميك وgcloud من الصفر.",
      "مشروع أول وميزانية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Your first Google Cloud project: account, project, protective budget, and gcloud from zero.",
      "First project and budget.",
    ],
    objectivesAr: [
      "شرح وراثة سياسات من منظمة لمشروع لمورد.",
      "منح أدوار IAM لأعضاء بمبدأ أقل امتياز.",
      "حساب خدمة تطبيق بلا مفتاح طويل العمر.",
      "التمييز بين دور أساسي ومحدد مسبقًا ومخصص.",
      "تدقيق من يملك ماذا وإزالة زائد.",
    ],
    objectivesEn: [
      "Explain policy inheritance organization to project to resource.",
      "Grant IAM roles to members by least privilege.",
      "Application service account without long-lived keys.",
      "Distinguish basic, predefined, custom roles.",
      "Audit who owns what and remove excess.",
    ],
    explanationAr: [
      "تسلسل موارد: منظمة (Organization) في الأعلى، مجلدات (Folders) لأقسام أو بيئات، مشاريع، ثم موارد. سياسة IAM على مستوى أعلى تُورث لأسفل ولا يستطيع أسفل إلغاء منح أعلى؛ صمم منحًا ضيقًا في مستوى مناسب بدل واسع في قمة.",
      "IAM يجيب: من (عضو: مستخدم أو مجموعة أو حساب خدمة) يستطيع ماذا (دور: مجموعة صلاحيات) على أي مورد. أدوار أساسية Owner وEditor وViewer واسعة خطرة إنتاجيًا؛ أدوار محددة مسبقًا كStorage Object Viewer ضيقة مفضلة، ومخصصة عند حاجة دقيقة موثقة.",
      "حساب خدمة (Service Account) هوية تطبيق لا إنسان: خدمة متجر تقرأ دلوًا وتكتب قاعدة بأدوار ضيقة. مفتاح JSON طويل العمر سر يتسرب؛ فضّل هوية مرفقة بمورد أو اتحاد هوية عبء عمل (Workload Identity) بلا مفتاح محمول.",
      "منح لمجموعات لا أفراد يسهل انضمامًا ومغادرة، ووصول مؤقت بشرط زمني لمهام استثنائية، وتدقيق دوري بمن يملك Owner أين. صلاحية منسية لموظف غادر باب مفتوح صامت.",
    ],
    explanationEn: [
      "Resource hierarchy: organization at top, folders for departments or environments, projects, then resources. IAM policy at a higher level inherits downward and lower levels cannot revoke a higher grant; design narrow grants at the right level, not broad ones at the top.",
      "IAM answers: who (member: user, group, service account) can do what (role: permission set) on which resource. Basic Owner, Editor, Viewer roles are dangerously broad in production; predefined roles like Storage Object Viewer are narrow and preferred, custom when a documented precise need exists.",
      "A service account is an application identity, not a human: the store service reads a bucket and writes a database with narrow roles. A long-lived JSON key is a leakable secret; prefer identity attached to the resource or Workload Identity federation with no portable key.",
      "Grant to groups, not individuals, easing joining and leaving; temporary time-conditioned access for exceptional tasks; periodic audit of who holds Owner where. Forgotten permission for a departed employee is a silent open door.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — من يملك ماذا في مشروعي؟",
          en: "Start here: an easy example first—who owns what in my project?",
        },
        paragraphs: {
          ar: [
            "اعرض سياسة IAM لمشروع تدريبك واقرأ أعضاء وأدوارًا. رؤية الواقع قبل منح جديد.",
            "ابحث عن Owner واسع واسأل: هل يحتاجه فعلًا كل يوم؟",
          ],
          en: [
            "Show your practice project's IAM policy and read members and roles. See reality before new grants.",
            "Look for broad Owner and ask: is it truly needed daily?",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud projects get-iam-policy sanad-store-demo",
          explanation: {
            ar: "أمر واحد يعرض ربط أعضاء بأدوار على مشروع. قراءة سياسة قبل تعديلها عادة أمن تمنع منحًا أعمى فوق منح منسي.",
            en: "One command shows member-role bindings on the project. Reading policy before modifying it is a security habit preventing blind grants atop forgotten ones.",
          },
          expectedOutput:
            "bindings:\n- members: [user:you@example.com]\n  role: roles/owner",
        },
        table: {
          title: {
            ar: "قرار: أي دور لأي عضو؟",
            en: "Decision: which role for which member?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق يقرأ دلوًا واحدًا",
                "Storage Object Viewer على الدلو",
                "أقل امتياز مورد ودور",
              ],
              cellsEn: [
                "App reads one bucket",
                "Storage Object Viewer on bucket",
                "Least privilege resource and role",
              ],
            },
            {
              cellsAr: [
                "فريق يطوّر مشروع تدريب",
                "أدوار محددة بمجموعة فريق",
                "انضمام ومغادرة بالمجموعة",
              ],
              cellsEn: [
                "Team developing practice project",
                "Predefined roles to team group",
                "Join/leave via group",
              ],
            },
            {
              cellsAr: [
                "مهمة استثنائية ساعتين",
                "منح مؤقت بشرط انتهاء",
                "لا صلاحية دائمة منسية",
              ],
              cellsEn: [
                "Two-hour exceptional task",
                "Temporary grant with expiry",
                "No forgotten permanent permission",
              ],
            },
            {
              cellsAr: [
                "مالك منظمة حقيقي فقط",
                "Owner على مستوى مناسب ضيق",
                "واسع لا يوزع يوميًا",
              ],
              cellsEn: [
                "True organization owner only",
                "Owner at narrow appropriate level",
                "Broad, not distributed daily",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منح ضيق وحساب خدمة تطبيق",
          en: "Narrow grant and application service account",
        },
        paragraphs: {
          ar: [
            "أنشئ حساب خدمة متجر وامنحه قراءة دلو محدد فقط، لا مشروعًا كاملًا. تطبيق يعمل بأقل امتياز.",
            "لا تنزّل مفتاح JSON؛ اربط هوية بمورد تشغيل لاحقًا في Cloud Run وGKE.",
          ],
          en: [
            "Create a store service account granting only read on a specific bucket, not the whole project. The application runs least-privilege.",
            "Don't download a JSON key; attach identity to the runtime resource later in Cloud Run and GKE.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud iam service-accounts create sanad-store-app \\\n  --display-name='Sanad Store app'\ngcloud storage buckets add-iam-policy-binding gs://sanad-store-assets \\\n  --member='serviceAccount:sanad-store-app@sanad-store-demo.iam.gserviceaccount.com' \\\n  --role='roles/storage.objectViewer'",
          explanation: {
            ar: "(1-2) إنشاء هوية تطبيق باسم واضح. (3-5) منح قراءة كائنات على دلو واحد محدد فقط بدور محدد مسبقًا ضيق. لا Owner ولا مفتاح محمول.",
            en: "(1-2) Create application identity with clear name. (3-5) Grant object read on one specific bucket only via narrow predefined role. No Owner, no portable key.",
          },
          expectedOutput:
            "service account created; objectViewer granted on one bucket",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مفتاح حساب خدمة سر طويل العمر",
            en: "Security: a service-account key is a long-lived secret",
          },
          body: {
            ar: "مفتاح JSON منزّل يتسرب من لابتوب ومستودع ونسخ؛ هوية مرفقة أو اتحاد عبء عمل بلا مفتاح محمول هو الافتراضي المهني.",
            en: "A downloaded JSON key leaks from laptops, repos, copies; attached identity or workload federation with no portable key is the professional default.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق وإزالة زائد ووصول مؤقت",
          en: "Audit, remove excess, temporary access",
        },
        paragraphs: {
          ar: [
            "راجع منحًا واسعة ومفاتيح حسابات خدمة قديمة وأعضاء غادروا، وأزل زائدًا بتوثيق. وصول استثنائي بشرط انتهاء زمني لا منح دائم ينسى.",
            "سجل تدقيق (Audit Log) يجيب من فعل ماذا متى عند تحقيق حادث.",
          ],
          en: [
            "Review broad grants, old service-account keys, departed members; remove excess documented. Exceptional access with expiry condition, not permanent forgotten grants.",
            "Audit logs answer who did what when during incident investigation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud iam service-accounts keys list \\\n  --iam-account=sanad-store-app@sanad-store-demo.iam.gserviceaccount.com\ngcloud projects remove-iam-policy-binding sanad-store-demo \\\n  --member='user:former@example.com' --role='roles/editor'",
          explanation: {
            ar: "(1-2) قائمة مفاتيح حساب خدمة لكشف طويل عمر يجب إلغاؤه. (3-4) إزالة دور محرر واسع عن عضو غادر. تدقيق ينتهي بإزالة موثقة لا تقرير ينسى.",
            en: "(1-2) List service-account keys revealing long-lived ones to revoke. (3-4) Remove broad Editor role from a departed member. Audit ends in documented removal, not a forgotten report.",
          },
          expectedOutput:
            "keys: system-managed only; former editor binding removed",
        },
      },
      {
        title: {
          ar: "مشروع حد عزل وصلاحية بأضيق نطاق ودور",
          en: "Project as isolation boundary and permission at narrowest scope and role",
        },
        paragraphs: {
          ar: [
            "تسلسل Google Cloud: منظمة ومجلدات ومشاريع وموارد، وسياسات وصلاحيات تورث نزولًا. مشروع حد عزل وفوترة وصلاحيات؛ بيئات تطوير وإنتاج مشاريع منفصلة حتى لا يمس خطأ تجربة إنتاجًا. IAM يمنح هوية دورًا على نطاق: مستخدم أو مجموعة أو حساب خدمة. في الكود فحص منح ضيق؛ دور محرر واسع على مشروع كامل خطر، ودور محدد على مورد محدد أمان. أقل امتياز بمراجعة دورية وصلاحيات منتهية.",
            "وحساب خدمة هوية تطبيق لا إنسان، بمفاتيح قصيرة أو انتحال بلا مفاتيح دائمة تتسرب. وكل خدمة حسابها الخاص بصلاحياتها فقط، فاختراق خدمة لا يفتح كل مشروع. وسجل تدقيق من فعل ماذا متى. ووسوم وسياسات منظمة تمنع مناطق أو خدمات غير معتمدة. IAM مصمم مبكرًا يمنع فوضى صلاحيات تتراكم حتى يستحيل تقليصها بلا كسر مجهول.",
          ],
          en: [
            "Google Cloud hierarchy: organization, folders, projects, and resources, with policies and permissions inheriting downward. A project is an isolation, billing, and permission boundary; development and production environments are separate projects so a trial error does not touch production. IAM grants an identity a role on a scope: user, group, or service account. The code checks a narrow grant; a broad editor role on a whole project is danger, and a specific role on a specific resource is safety. Least privilege with periodic review and expiring permissions.",
            "A service account is an application identity, not a human, with short keys or impersonation without permanent keys that leak. Each service has its own account with only its permissions, so compromising a service does not open the whole project. An audit log of who did what when. Tags and organization policies preventing unapproved regions or services. IAM designed early prevents permission chaos accumulating until it cannot be reduced without unknown breakage.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud projects describe my-store-prod\n# projectId: my-store-prod  lifecycleState: ACTIVE\ngcloud projects get-iam-policy my-store-prod \\\n  --flatten='bindings[].members' \\\n  --format='table(bindings.role, bindings.members)'\n# review: narrow roles, no broad editor on production",
          explanation: {
            ar: "وصف مشروع ومراجعة سياسة IAM تكشف أدوارًا واسعة خطرة وتؤكد عزل بيئة إنتاج وصلاحيات ضيقة.",
            en: "Describing a project and reviewing IAM policy reveals dangerous broad roles and confirms production isolation and narrow permissions.",
          },
          expectedOutput: "projectId: my-store-prod  lifecycleState: ACTIVE",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Owner لكل فريق لراحة",
          en: "Mistake: Owner for whole team for convenience",
        },
        body: {
          ar: "حساب مخترق واحد يملك كل شيء؛ أدوار ضيقة لمجموعات بحسب عمل.",
          en: "One compromised account owns everything; narrow roles to groups by job.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح JSON في مستودع",
          en: "Mistake: JSON key in repository",
        },
        body: {
          ar: "تسريب دائم حتى بعد حذف؛ إلغاء وتدوير وهوية بلا مفتاح.",
          en: "Permanent leak even after deletion; revoke, rotate, keyless identity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منح عالٍ واسع يورث لأسفل",
          en: "Mistake: broad high-level grant inheriting down",
        },
        body: {
          ar: "مشاريع مستقبلية ترث خطرًا؛ منح ضيق في مستوى مورد أو مشروع مناسب.",
          en: "Future projects inherit danger; narrow grant at resource or project level.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أقل امتياز عملي",
          en: "Exercise: practical least privilege",
        },
        prompt: {
          ar: "أنشئ حساب خدمة وامنحه دورًا ضيقًا على مورد واحد واختبر نجاح مسموح وفشل ممنوع.",
          en: "Create a service account, grant a narrow role on one resource, test allowed success and denied failure.",
        },
        requirements: {
          ar: ["دور محدد مسبقًا لا Owner.", "فشل ممنوع مثبت."],
          en: ["Predefined role, not Owner.", "Proven denied failure."],
        },
        hint: {
          ar: "قراءة دلو تنجح وكتابة أو دلو آخر يفشل.",
          en: "Bucket read succeeds; write or other bucket fails.",
        },
        solution: {
          language: "bash",
          code: "gcloud iam service-accounts create sanad-store-app --display-name='Sanad Store app'\ngcloud projects get-iam-policy sanad-store-demo",
          explanation: {
            ar: "مسموح يعمل وممنوع يفشل دليل أقل امتياز حقيقي.",
            en: "Allowed works, denied fails: proof of real least privilege.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق صلاحيات",
          en: "Exercise: permission audit",
        },
        prompt: {
          ar: "راجع سياسة مشروع ومفاتيح حسابات خدمة ووثق إزالة منح واسع أو مفتاح قديم واحد على الأقل.",
          en: "Review project policy and service-account keys; document removing at least one broad grant or old key.",
        },
        requirements: {
          ar: ["قبل وبعد موثقان.", "مالك مراجعة دورية معلن."],
          en: [
            "Documented before and after.",
            "Declared periodic review owner.",
          ],
        },
        hint: {
          ar: "ابدأ بمن يملك Owner وEditor أين.",
          en: "Start with who holds Owner and Editor where.",
        },
        solution: {
          language: "bash",
          code: "gcloud projects get-iam-policy sanad-store-demo --format='table(bindings.role,bindings.members)'",
          explanation: {
            ar: "تدقيق ينتهي بإزالة لا قائمة تنسى.",
            en: "Audit ending in removal, not a forgotten list.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وراثة سياسات تجعل منحًا عاليًا واسعًا خطرًا ممتدًا.",
      "أدوار محددة ضيقة لمجموعات لا Owner يوميًا.",
      "حساب خدمة هوية تطبيق بلا مفتاح محمول.",
      "وصول مؤقت منتهٍ لاستثنائي لا دائم منسي.",
      "تدقيق دوري ينتهي بإزالة موثقة.",
    ],
    takeawaysEn: [
      "Policy inheritance makes broad high grants extended danger.",
      "Narrow predefined roles to groups, not daily Owner.",
      "Service account: application identity without portable key.",
      "Temporary expiring access for exceptions, not forgotten permanent.",
      "Periodic audit ending in documented removal.",
    ],
    glossary: [
      {
        term: "IAM",
        termAr: "إدارة هوية ووصول",
        definition: {
          ar: "من يستطيع ماذا على أي مورد.",
          en: "Who can do what on which resource.",
        },
      },
      {
        term: "Role",
        termAr: "دور",
        definition: {
          ar: "مجموعة صلاحيات تمنح لعضو.",
          en: "Permission set granted to a member.",
        },
      },
      {
        term: "Service account",
        termAr: "حساب خدمة",
        definition: {
          ar: "هوية تطبيق لا إنسان بأدوار ضيقة.",
          en: "Application identity, not human, with narrow roles.",
        },
      },
      {
        term: "Inheritance",
        termAr: "وراثة سياسات",
        definition: {
          ar: "منح أعلى يسري على ما تحته.",
          en: "Higher grant applies to everything below.",
        },
      },
      {
        term: "Least privilege",
        termAr: "أقل امتياز",
        definition: {
          ar: "أدنى صلاحية لغرض محدد وتنتهي عند زواله.",
          en: "Minimum permission for a purpose, ending with it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: IAM least privilege\ngcloud iam service-accounts create sanad-store-app --display-name='Sanad Store app'\ngcloud storage buckets add-iam-policy-binding gs://sanad-store-assets --member='serviceAccount:sanad-store-app@sanad-store-demo.iam.gserviceaccount.com' --role='roles/storage.objectViewer'",
    quiz: [
      {
        questionAr: "تطبيق يحتاج قراءة دلو واحد فمنح Owner مشروع. الحكم؟",
        questionEn:
          "App needs reading one bucket but got project Owner. Verdict?",
        optionsAr: [
          "امتياز مفرط خطير؛ دور قراءة ضيق على الدلو",
          "راحة مبررة",
          "أسرع تشغيلًا",
          "أمن تلقائي",
        ],
        optionsEn: [
          "Dangerous excess privilege; narrow read role on bucket",
          "Justified convenience",
          "Faster operation",
          "Automatic security",
        ],
        answer: 0,
        explanationAr: "أقل امتياز مورد ودور معًا.",
        explanationEn: "Least privilege in both resource and role.",
      },
      {
        questionAr: "مفتاح حساب خدمة JSON في Git. أول إجراء؟",
        questionEn: "Service-account JSON key in Git. First action?",
        optionsAr: [
          "حذف ملف فقط",
          "إلغاء مفتاح وتدوير وهوية بلا مفتاح",
          "إخفاء مستودع",
          "تجاهل إن كان خاصًا",
        ],
        optionsEn: [
          "Delete file only",
          "Revoke key, rotate, keyless identity",
          "Hide repository",
          "Ignore if private",
        ],
        answer: 1,
        explanationAr: "ما دخل Git مسرب؛ إلغاء قبل تنظيف.",
        explanationEn:
          "Whatever entered Git is leaked; revoke before cleaning.",
      },
      {
        questionAr: "منح Editor على مجلد بيئات كله لفريق. الأثر؟",
        questionEn:
          "Editor granted on whole environments folder to a team. Effect?",
        optionsAr: [
          "مشروع واحد فقط",
          "ينتهي تلقائيًا غدًا",
          "يورث لكل مشاريع وموارد أسفل بما فيها إنتاج",
          "قراءة فقط",
        ],
        optionsEn: [
          "One project only",
          "Auto-expires tomorrow",
          "Inherits to all projects/resources below including production",
          "Read only",
        ],
        answer: 2,
        explanationAr: "وراثة تجعل مستوى المنح قرار نطاق خطر.",
        explanationEn: "Inheritance makes grant level a danger-scope decision.",
      },
      {
        questionAr: "موظف غادر وبقيت صلاحياته. الوقاية البنيوية؟",
        questionEn:
          "Employee left, permissions remained. Structural prevention?",
        optionsAr: [
          "صلاحيات أفراد أوسع",
          "Owner للجميع",
          "بلا مراجعة",
          "منح لمجموعات وتدقيق دوري وإزالة موثقة",
        ],
        optionsEn: [
          "Broader individual permissions",
          "Owner for all",
          "No review",
          "Group grants, periodic audit, documented removal",
        ],
        answer: 3,
        explanationAr: "مجموعة تخرج عضوًا مرة وتدقيق يكشف منسيًا.",
        explanationEn:
          "Groups remove a member once; audit reveals forgotten grants.",
      },
    ],
  },
  {
    slug: "compute-engine-vm",
    titleAr:
      "Compute Engine: آلة افتراضية (VM) ومناطق وأقراص وصور وبدء تشغيل آلي وحذف واعٍ بالكلفة",
    titleEn:
      "Compute Engine: virtual machines, zones, disks, images, startup automation, and cost-aware deletion",
    summaryAr:
      "تشغل خادم متجر سند الأول على Compute Engine: منطقة ونوع آلة وصورة وقرص وجدار ناري بوسوم وسكربت بدء وحساب خدمة، مع فهم متى VM ومتى خدمة مدارة، وحذف يوقف كلفة.",
    summaryEn:
      "You run Sanad Store's first server on Compute Engine: zone, machine type, image, disk, tag-based firewall, startup script, and service account, understanding when VM versus managed service, and deletion stopping cost.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/compute/docs",
    prerequisitesAr: [
      "الدرس السابق: التسلسل الهرمي وIAM: منظمة ومجلدات ومشاريع وأدوار وحسابات خدمة بأقل امتياز.",
      "مشروع وIAM وحساب خدمة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Resource hierarchy and IAM: organization, folders, projects, roles, and least-privilege service accounts.",
      "Project, IAM, service account.",
    ],
    objectivesAr: [
      "إنشاء VM بمنطقة ونوع آلة وصورة وقرص مناسب.",
      "اتصال SSH آمن وسكربت بدء (Startup Script) آلي.",
      "جدار ناري بوسوم شبكة لا فتح واسع.",
      "حساب خدمة مرفق بأقل امتياز للآلة.",
      "إيقاف وحذف واعيان بكلفة قرص وآلة.",
    ],
    objectivesEn: [
      "Create a VM with fitting zone, machine type, image, disk.",
      "Secure SSH and automated startup script.",
      "Tag-based firewall, not broad opening.",
      "Attached least-privilege service account for the VM.",
      "Cost-aware stop and delete for disk and machine.",
    ],
    explanationAr: [
      "آلة افتراضية (VM) حاسوب مستأجر بنظام تشغيل تديره أنت: تحديثات وأمن وتوسع مسؤوليتك. قوتها سيطرة كاملة وبرمجيات خاصة؛ كلفتها تشغيل مستمر. خدمة مدارة كCloud Run لاحقًا تزيل إدارة نظام عن تطبيقات حاويات.",
      "منطقة (Region) جغرافيا كeurope-west، ونطاق (Zone) مركز بيانات داخلها كeurope-west1-b. آلة في نطاق واحد تسقط بسقوطه؛ توافر عالٍ يوزع عبر نطاقات ومناطق بكلفة وتعقيد يقابلان حاجة عمل.",
      "صورة (Image) قالب نظام وتطبيقات، وقرص دائم (Persistent Disk) تخزين شبكي يبقى بعد إيقاف آلة ويكلف حتى حذف. لقطات (Snapshots) نسخ قرص لاسترداد. إيقاف آلة يوقف كلفة حوسبة لا قرصًا وعنوانًا محجوزًا.",
      "وسوم شبكة (Network Tags) تربط قواعد جدار ناري بآلات موسومة: http-server يفتح 80 لآلات ويب فقط لا مشروع كامل. فتح SSH للعالم 0.0.0.0/0 دعوة مسح؛ قيّد بمصدرك أو نفق IAP.",
    ],
    explanationEn: [
      "A virtual machine is a rented computer whose OS you manage: updates, security, scaling are yours. Its strength is full control and special software; its cost is continuous operations. A managed service like Cloud Run later removes OS management for container apps.",
      "A region is geography like europe-west; a zone is a data center within it like europe-west1-b. A VM in one zone falls with it; high availability spreads across zones and regions at cost and complexity matched to business need.",
      "An image is an OS/application template; a persistent disk is network storage surviving VM stop and costing until deleted. Snapshots are disk copies for recovery. Stopping a VM stops compute cost, not disk and reserved address.",
      "Network tags bind firewall rules to tagged VMs: http-server opens 80 only to web VMs, not the whole project. Opening SSH to the world 0.0.0.0/0 invites scanning; restrict to your source or an IAP tunnel.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — آلة صغيرة وصفحة ترحيب",
          en: "Start here: an easy example first—a small VM and welcome page",
        },
        paragraphs: {
          ar: [
            "أنشئ آلة صغيرة بسكربت بدء يثبت خادم ويب وصفحة متجر سند، ثم افتح عنوانها. خادم حقيقي أول بيدك.",
            "احذف الآلة بعد التجربة ولاحظ توقف كلفة حوسبة؛ عادة كلفة من أول خادم.",
          ],
          en: [
            "Create a small VM with a startup script installing a web server and Sanad Store page, then open its address. Your first real server by hand.",
            "Delete the VM after the experiment and note compute cost stopping; cost habit from the first server.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute instances create sanad-web-1 \\\n  --zone=europe-west1-b --machine-type=e2-micro \\\n  --image-family=debian-12 --image-project=debian-cloud \\\n  --tags=http-server \\\n  --metadata=startup-script='#!/bin/bash\napt-get update && apt-get install -y nginx\necho \"Sanad Store\" > /var/www/html/index.html'",
          explanation: {
            ar: "(1) إنشاء آلة باسم واضح. (2) نطاق ونوع صغير e2-micro للتعلم الرخيص. (3) صورة Debian حديثة من مشروعها الرسمي. (4) وسم ويب لجدار ناري. (5-7) سكربت بدء يثبت nginx ويكتب صفحة عند كل إقلاع.",
            en: "(1) Create a clearly named VM. (2) Zone and small e2-micro type for cheap learning. (3) Current Debian image from its official project. (4) Web tag for firewall. (5-7) Startup script installing nginx and writing the page at each boot.",
          },
          expectedOutput:
            "Created sanad-web-1; external IP assigned; page: Sanad Store",
        },
        table: {
          title: {
            ar: "قرار: VM أم خدمة مدارة؟",
            en: "Decision: VM or managed service?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "برمجية خاصة ونظام مخصص",
                "Compute Engine VM",
                "سيطرة كاملة بتشغيلك",
              ],
              cellsEn: [
                "Special software, custom OS",
                "Compute Engine VM",
                "Full control, your operations",
              ],
            },
            {
              cellsAr: [
                "تطبيق حاوية ويب قياسي",
                "Cloud Run لاحقًا",
                "بلا إدارة نظام وتوسع آلي",
              ],
              cellsEn: [
                "Standard container web app",
                "Cloud Run later",
                "No OS management, auto-scaling",
              ],
            },
            {
              cellsAr: ["موقع ثابت بسيط", "تخزين وCDN", "بلا خادم يعمل دائمًا"],
              cellsEn: [
                "Simple static site",
                "Storage and CDN",
                "No always-on server",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات إنتاج",
                "Cloud SQL مُدارة",
                "نسخ وترقية مدارة",
              ],
              cellsEn: [
                "Production database",
                "Managed Cloud SQL",
                "Managed backup and upgrades",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "SSH وحساب خدمة وتحديثات",
          en: "SSH, service account, and updates",
        },
        paragraphs: {
          ar: [
            "اتصل بـgcloud SSH بمفاتيح مدارة، واربط حساب خدمة ضيقًا بدل حساب افتراضي واسع، وفعّل تحديثات أمنية آلية أو صورة ذهبية محدثة دوريًا.",
            "لا كلمة مرور SSH ولا مفتاح خاص في مستودع؛ مفاتيح بمجلدك المحمي وإلغاء عند مغادرة عضو.",
          ],
          en: [
            "Connect via gcloud SSH with managed keys, attach a narrow service account instead of a broad default, enable automated security updates or a periodically refreshed golden image.",
            "No SSH password and no private key in a repository; keys in your protected folder, revoked when a member leaves.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute ssh sanad-web-1 --zone=europe-west1-b\n# inside VM:\nuname -a && systemctl status nginx --no-pager",
          explanation: {
            ar: "(1) اتصال SSH عبر gcloud يدير مفاتيح ووصولًا. (3) داخل آلة: نظام وحالة خادم ويب تحققًا. خروج وحذف بعد تجربة يغلقان جلسة وكلفة.",
            en: "(1) SSH via gcloud managing keys and access. (3) Inside VM: system and web server status verification. Exit and delete after the experiment close session and cost.",
          },
          expectedOutput: "Linux sanad-web-1 ... nginx active (running)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا SSH مفتوح للعالم",
            en: "Security: no SSH open to the world",
          },
          body: {
            ar: "منفذ 22 من 0.0.0.0/0 مسح واختراق محاولات بلا توقف؛ مصدر مقيد أو IAP ومفاتيح فقط وتحديثات أمنية.",
            en: "Port 22 from 0.0.0.0/0 means nonstop scanning and intrusion attempts; restricted source or IAP, keys only, security updates.",
          },
        },
      },
      {
        title: {
          ar: "إيقاف وحذف وكلفة قرص",
          en: "Stop, delete, and disk cost",
        },
        paragraphs: {
          ar: [
            "إيقاف يوقف حوسبة ويبقي قرصًا وعنوانًا قد يكلفان؛ حذف آلة مع قرص إقلاع ينهي كليهما إن اخترت. قرر بوعي ما يبقى لاسترداد وما يحذف لكلفة.",
            "لقطة قبل تغيير خطر تأمين استرداد رخيص نسبيًا بسياسة انتهاء.",
          ],
          en: [
            "Stop halts compute, keeps disk and address possibly costing; deleting VM with boot disk ends both if chosen. Consciously decide what remains for recovery versus deleted for cost.",
            "A snapshot before a risky change is relatively cheap recovery insurance with an expiry policy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute instances stop sanad-web-1 --zone=europe-west1-b\ngcloud compute instances delete sanad-web-1 --zone=europe-west1-b --quiet\ngcloud compute instances list",
          explanation: {
            ar: "(1) إيقاف حوسبة مع بقاء قرص. (2) حذف آلة نهائيًا بعد تجربة. (3) قائمة تأكيد فارغة؛ لا مورد منسي يكلف صامتًا.",
            en: "(1) Stop compute, disk remains. (2) Delete VM permanently after experiment. (3) Confirm empty list; no forgotten resource silently costing.",
          },
          expectedOutput: "Deleted sanad-web-1; Listed 0 items",
        },
      },
      {
        title: {
          ar: "آلة افتراضية بمنطقة وحجم وبدء آلي وكلفة واعية",
          en: "Virtual machine with zone, size, automatic startup, and conscious cost",
        },
        paragraphs: {
          ar: [
            "Compute Engine آلة افتراضية بتحكم كامل: نظام وقرص وشبكة وحجم معالج وذاكرة ومنطقة. اختر منطقة قرب مستخدمين وخدمات، وحجمًا بقياس حمل لا تخمين ضخم يهدر مالًا. في الكود إنشاء آلة بوسوم وبدء تشغيل؛ سكربت بدء يهيئ خدمة عند إقلاع فيعيد بناء آلة بلا نقرات يدوية. وصورة مخصصة أو قالب مثيل يعيد إنتاج بيئة متطابقة.",
            "وآلة بلا إدارة تحديث ونسخ ومراقبة عبء تشغيل؛ خدمة مدارة أو حاويات أبسط لأحمال كثيرة. وحذف آلة تجربة واعٍ بقرصها وIP محجوز يكلف خاملًا. ولقطات أقراص نسخ مجربة استعادة. وصلاحية حساب خدمة آلة بأقل أدوار، وجدار ناري بوسوم يفتح منافذ لازمة فقط. آلة افتراضية أداة تحكم قصوى تبررها حاجة خاصة لا عادة قديمة.",
          ],
          en: [
            "Compute Engine is a virtual machine with full control: operating system, disk, network, CPU and memory size, and zone. Choose a zone near users and services, and a size by load measurement, not huge guessing wasting money. In the code, creating a machine with tags and startup; a startup script initializes a service at boot, rebuilding a machine without manual clicks. A custom image or instance template reproduces an identical environment.",
            "A machine without update, backup, and monitoring management is an operations burden; a managed service or containers are simpler for many workloads. Deleting a trial machine consciously with its disk and a reserved IP costing while idle. Disk snapshots are backups with tested restore. A machine service-account permission with minimal roles, and a tag-based firewall opening only needed ports. A virtual machine is a maximum-control tool justified by a special need, not old habit.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud compute instances create web-1 \\\n  --zone=europe-west1-b \\\n  --machine-type=e2-medium \\\n  --image-family=debian-12 --image-project=debian-cloud \\\n  --tags=web-server \\\n  --metadata=startup-script='#! /bin/bash\napt-get update && apt-get install -y nginx'\ngcloud compute instances list",
          explanation: {
            ar: "إنشاء آلة بمنطقة وحجم وصورة ووسم وسكربت بدء يهيئ Nginx آليًا، فبيئة قابلة إعادة بلا نقرات.",
            en: "Creating a machine with zone, size, image, tag, and startup script initializing Nginx automatically, a reproducible environment without clicks.",
          },
          expectedOutput: "web-1 europe-west1-b e2-medium RUNNING",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: آلة تعلم منسية تعمل",
          en: "Mistake: forgotten learning VM running",
        },
        body: {
          ar: "كلفة صامتة أسابيع؛ حذف مؤكد بنهاية تجربة وميزانية تنبيه.",
          en: "Silent cost for weeks; confirmed deletion after experiment plus budget alert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SSH للعالم وكلمة مرور",
          en: "Mistake: world-open SSH with password",
        },
        body: {
          ar: "مسح واختراق آلي؛ مصدر مقيد أو IAP ومفاتيح فقط.",
          en: "Automated scanning and intrusion; restricted source or IAP, keys only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب خدمة افتراضي واسع",
          en: "Mistake: broad default service account",
        },
        body: {
          ar: "آلة مخترقة تملك مشروعًا؛ حساب ضيق مرفق بأقل امتياز.",
          en: "Compromised VM owns the project; narrow attached account least-privilege.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خادم أول وحذف",
          en: "Exercise: first server and deletion",
        },
        prompt: {
          ar: "أنشئ VM صغيرة بسكربت بدء وصفحة، تحقق HTTP وSSH، ثم احذف وأكد قائمة فارغة.",
          en: "Create a small VM with startup script and page, verify HTTP and SSH, delete, confirm empty list.",
        },
        requirements: {
          ar: ["وسم جدار ناري ويب فقط.", "حذف مؤكد بقائمة."],
          en: ["Web firewall tag only.", "Deletion confirmed by listing."],
        },
        hint: {
          ar: "e2-micro ونطاق قريب لزوارك.",
          en: "e2-micro and a zone near your visitors.",
        },
        solution: {
          language: "bash",
          code: "gcloud compute instances create sanad-web-1 --zone=europe-west1-b --machine-type=e2-micro --image-family=debian-12 --image-project=debian-cloud --tags=http-server",
          explanation: {
            ar: "خادم يعمل ثم يحذف: دورة حياة وكلفة كاملة بيدك.",
            en: "Server runs then deletes: full lifecycle and cost by your hand.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار VM أو مُدار",
          en: "Exercise: VM or managed decision",
        },
        prompt: {
          ar: "وثق لثلاثة أحمال: موقع ثابت وتطبيق حاوية وبرمجية خاصة، اختيارًا ومقايضة تشغيل وكلفة.",
          en: "Document for three workloads—static site, container app, special software—choice and operations/cost trade-off.",
        },
        requirements: {
          ar: ["تشغيل نظام مسؤولية مسماة.", "كلفة خمول معتبرة."],
          en: ["OS operations responsibility named.", "Idle cost considered."],
        },
        hint: {
          ar: "خمول VM يكلف وخمول مُدار غالبًا لا.",
          en: "Idle VM costs; idle managed often doesn't.",
        },
        solution: {
          language: "text",
          code: "Static: storage+CDN. Container: Cloud Run. Special OS software: Compute Engine with patching owner.",
          explanation: {
            ar: "اختيار بتشغيل وكلفة لا ألفة أداة.",
            en: "Choice by operations and cost, not tool familiarity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VM سيطرة كاملة وتشغيل نظام مسؤوليتك.",
      "منطقة جغرافيا ونطاق مركز بيانات داخلها.",
      "سكربت بدء ووسوم جدار وحساب ضيق من أول آلة.",
      "إيقاف يبقي قرصًا يكلف؛ حذف مؤكد ينهي.",
      "مُدار لتطبيق قياسي وVM لسيطرة خاصة مبررة.",
    ],
    takeawaysEn: [
      "VM: full control, OS operations your responsibility.",
      "Region is geography; zone is a data center within.",
      "Startup script, firewall tags, narrow account from first VM.",
      "Stop keeps costing disk; confirmed deletion ends it.",
      "Managed for standard apps; VM for justified special control.",
    ],
    glossary: [
      {
        term: "VM",
        termAr: "آلة افتراضية",
        definition: {
          ar: "حاسوب مستأجر بنظام تديره أنت.",
          en: "Rented computer whose OS you manage.",
        },
      },
      {
        term: "Zone",
        termAr: "نطاق",
        definition: {
          ar: "مركز بيانات داخل منطقة جغرافية.",
          en: "Data center within a geographic region.",
        },
      },
      {
        term: "Image",
        termAr: "صورة نظام",
        definition: {
          ar: "قالب نظام وتطبيقات لإنشاء آلات.",
          en: "OS/application template for creating VMs.",
        },
      },
      {
        term: "Persistent disk",
        termAr: "قرص دائم",
        definition: {
          ar: "تخزين شبكي يبقى بعد إيقاف آلة.",
          en: "Network storage surviving VM stop.",
        },
      },
      {
        term: "Startup script",
        termAr: "سكربت بدء",
        definition: {
          ar: "أوامر تعمل آليًا عند إقلاع آلة.",
          en: "Commands running automatically at VM boot.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Compute Engine\ngcloud compute instances create sanad-web-1 --zone=europe-west1-b --machine-type=e2-micro --image-family=debian-12 --image-project=debian-cloud --tags=http-server",
    quiz: [
      {
        questionAr: "آلة أوقفتها وبقيت فاتورة صغيرة. السبب الأرجح؟",
        questionEn:
          "You stopped a VM yet a small bill remains. Likeliest cause?",
        optionsAr: [
          "قرص دائم وعنوان محجوز يكلفان بعد إيقاف حوسبة",
          "حوسبة تعمل سرًا",
          "تنبيه ميزانية",
          "صورة نظام",
        ],
        optionsEn: [
          "Persistent disk and reserved address cost after compute stops",
          "Compute secretly running",
          "Budget alert",
          "OS image",
        ],
        answer: 0,
        explanationAr: "إيقاف ليس حذفًا؛ قرص وعنوان بقيا.",
        explanationEn: "Stop is not delete; disk and address remained.",
      },
      {
        questionAr: "SSH مفتوح 0.0.0.0/0 بكلمة مرور. الحكم؟",
        questionEn: "SSH open to 0.0.0.0/0 with password. Verdict?",
        optionsAr: [
          "راحة مقبولة",
          "خطر مسح واختراق؛ مصدر مقيد أو IAP ومفاتيح",
          "أسرع إدارة",
          "أمن بمجهولية",
        ],
        optionsEn: [
          "Acceptable convenience",
          "Scanning/intrusion danger; restricted source or IAP, keys only",
          "Faster management",
          "Security by obscurity",
        ],
        answer: 1,
        explanationAr: "منفذ إدارة مكشوف هدف آلي دائم.",
        explanationEn:
          "Exposed management port is a permanent automated target.",
      },
      {
        questionAr:
          "تطبيق حاوية ويب قياسي بلا حاجة نظام خاص. الاختيار الأرشد غالبًا؟",
        questionEn:
          "Standard container web app, no special OS need. Usually wisest choice?",
        optionsAr: [
          "VM كبيرة دائمة",
          "آلة لكل مستخدم",
          "خدمة مدارة كCloud Run بلا إدارة نظام",
          "خادم منزلي",
        ],
        optionsEn: [
          "Large always-on VM",
          "VM per user",
          "Managed service like Cloud Run, no OS management",
          "Home server",
        ],
        answer: 2,
        explanationAr: "قياسي يستفيد مُدارًا وتوسعًا وخمولًا رخيصًا.",
        explanationEn:
          "Standard workloads benefit from managed, scaling, cheap idle.",
      },
      {
        questionAr: "آلة واحدة نطاق واحد لموقع حرج. ثغرة توافر؟",
        questionEn:
          "Single VM in one zone for a critical site. Availability gap?",
        optionsAr: [
          "نوع آلة صغير فقط",
          "صورة قديمة فقط",
          "وسم جدار",
          "سقوط نطاق يسقط موقعًا؛ توزيع نطاقات وموازنة",
        ],
        optionsEn: [
          "Only small machine type",
          "Only old image",
          "Firewall tag",
          "Zone failure drops site; spread zones with load balancing",
        ],
        answer: 3,
        explanationAr: "توافر عالٍ توزيع فشل لا آلة أكبر وحيدة.",
        explanationEn:
          "High availability is failure distribution, not one bigger VM.",
      },
    ],
  },
  {
    slug: "cloud-storage-buckets",
    titleAr:
      "Cloud Storage: دلاء (Buckets) وكائنات وطبقات ودورة حياة وروابط موقعة ووصول موحد",
    titleEn:
      "Cloud Storage: buckets, objects, classes, lifecycle, signed URLs, and uniform access",
    summaryAr:
      "تخزن ملفات متجر سند في Cloud Storage: دلاء بمنطقة وطبقة وصول موحد وكائنات وإصدارات ودورة حياة وروابط موقعة مؤقتة، بلا ملفات عامة بالخطأ وكلفة نقل واعية.",
    summaryEn:
      "You store Sanad Store files in Cloud Storage: buckets by location and class, uniform access, objects, versioning, lifecycle, and temporary signed URLs, with no accidentally public files and conscious transfer cost.",
    duration: "85 دقيقة",
    source: "https://cloud.google.com/storage/docs",
    prerequisitesAr: [
      "الدرس السابق: Compute Engine: آلة افتراضية (VM) ومناطق وأقراص وصور وبدء تشغيل آلي وحذف واعٍ بالكلفة.",
      "IAM وحساب خدمة وVM.",
    ],
    prerequisitesEn: [
      "Previous lesson: Compute Engine: virtual machines, zones, disks, images, startup automation, and cost-aware deletion.",
      "IAM, service account, VM.",
    ],
    objectivesAr: [
      "إنشاء دلو بمنطقة وطبقة ووصول موحد.",
      "رفع وتنزيل وقائمة كائنات بـgcloud storage.",
      "طبقات تخزين ودورة حياة نقل وحذف.",
      "رابط موقع مؤقت لملف خاص بلا جعله عامًا.",
      "إصدارات كائنات وحماية حذف ووصول عام ممنوع.",
    ],
    objectivesEn: [
      "Create a bucket with location, class, uniform access.",
      "Upload, download, list objects with gcloud storage.",
      "Storage classes and lifecycle move/delete.",
      "Temporary signed URL for a private file without making it public.",
      "Object versioning, deletion protection, no public access.",
    ],
    explanationAr: [
      "دلو (Bucket) حاوية كائنات (Objects) بمعرف عالمي فريد ومنطقة تخزين وطبقة. كائن ملف ببيانات وصفية، والمجلدات وهم بادئات أسماء لا بنية حقيقية. تخزين كائنات لملفات ونسخ وبحيرة ومواقع ثابتة، لا قرص نظام ملفات منخفض زمن.",
      "طبقات: Standard لمتكرر، Nearline وColdline وArchive لأندر أرخص تخزينًا وأغلى استرجاعًا وبحد أدنى مدة. دورة حياة تنقل وتحذف بسياسة. اختيار طبقة بنمط وصول مقاس لا أرخص سعر قائمة.",
      "وصول موحد على مستوى دلو (Uniform Bucket-Level Access) يلغي ACL كائنات متفرقة ويجعل IAM مصدر صلاحية واحدًا قابل تدقيق. منع وصول عام (Public Access Prevention) حارس ضد دلو عام بالخطأ يسرب بيانات.",
      "رابط موقع (Signed URL) وصول مؤقت منتهٍ لملف خاص بلا حساب Google وبلا جعله عامًا: فاتورة عميل لساعة. انتهاء قصير ونطاق ملف واحد؛ رابط طويل العمر سر متداول.",
    ],
    explanationEn: [
      "A bucket is a container of objects with globally unique name, storage location, and class. An object is a file with metadata; folders are name-prefix illusion, not real structure. Object storage serves files, backups, lakes, static sites—not a low-latency filesystem disk.",
      "Classes: Standard for frequent, Nearline, Coldline, Archive for rarer—cheaper storage, pricier retrieval, minimum durations. Lifecycle moves and deletes by policy. Choose class by measured access pattern, not cheapest list price.",
      "Uniform bucket-level access removes scattered object ACLs, making IAM the single auditable permission source. Public access prevention guards against an accidentally public bucket leaking data.",
      "A signed URL is temporary expiring access to a private file without a Google account and without making it public: a customer invoice for an hour. Short expiry, single-file scope; a long-lived link is a circulating secret.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دلو وملف وعودة",
          en: "Start here: an easy example first—bucket, file, and back",
        },
        paragraphs: {
          ar: [
            "أنشئ دلوًا خاصًا وارفع ملف ترحيب واعرضه ونزّله. دورة تخزين كاملة بأوامر قليلة.",
            "لاحظ: بلا منح عام الملف خاص حتى لرابطه المباشر.",
          ],
          en: [
            "Create a private bucket, upload a welcome file, list and download it. A complete storage cycle in few commands.",
            "Notice: without public grant the file is private even at its direct link.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud storage buckets create gs://sanad-store-assets-demo \\\n  --location=europe-west1 --uniform-bucket-level-access \\\n  --public-access-prevention\necho 'Sanad Store assets' > hello.txt\ngcloud storage cp hello.txt gs://sanad-store-assets-demo/\ngcloud storage ls gs://sanad-store-assets-demo/",
          explanation: {
            ar: "(1-3) دلو بمنطقة أوروبية ووصول موحد ومنع عام. (4) ملف محلي صغير. (5) رفع كائن للدلو. (6) قائمة كائنات تحقق وصول. اسم دلو عالمي فريد غيّره إن تعارض.",
            en: "(1-3) Bucket in European location, uniform access, public prevention. (4) Small local file. (5) Upload object to bucket. (6) List objects verifying arrival. Bucket names are globally unique; change if taken.",
          },
          expectedOutput: "gs://sanad-store-assets-demo/hello.txt",
        },
        table: {
          title: {
            ar: "قرار: طبقة تخزين بنمط وصول",
            en: "Decision: storage class by access pattern",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أصول موقع تقرأ يوميًا",
                "Standard",
                "استرجاع متكرر رخيص سريع",
              ],
              cellsEn: [
                "Site assets read daily",
                "Standard",
                "Frequent retrieval cheap and fast",
              ],
            },
            {
              cellsAr: [
                "نسخ شهرية نادرًا تسترد",
                "Nearline أو Coldline",
                "تخزين أرخص استرجاع أغلى",
              ],
              cellsEn: [
                "Monthly backups rarely restored",
                "Nearline or Coldline",
                "Cheaper storage, pricier retrieval",
              ],
            },
            {
              cellsAr: [
                "أرشيف قانوني سنوات",
                "Archive",
                "أرخص تخزين استرجاع بطيء مكلف",
              ],
              cellsEn: [
                "Legal archive for years",
                "Archive",
                "Cheapest storage, slow costly retrieval",
              ],
            },
            {
              cellsAr: [
                "مؤقت معالجة أيام",
                "Standard ودورة حذف",
                "حذف آلي يمنع تراكمًا",
              ],
              cellsEn: [
                "Processing temp for days",
                "Standard plus delete lifecycle",
                "Automated deletion prevents accumulation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "رابط موقع وإصدارات",
          en: "Signed URL and versioning",
        },
        paragraphs: {
          ar: [
            "شارك فاتورة خاصة برابط ساعة واحدة، وفعّل إصدارات كائنات لدلو مهم يسترد حذفًا أو دهسًا خاطئًا ضمن احتفاظ وكلفة.",
            "رابط موقع يولد بحساب خدمة مخول توقيعًا وينتهي؛ لا ترسل رابطًا دائمًا لخاص.",
          ],
          en: [
            "Share a private invoice via a one-hour link; enable object versioning on an important bucket recovering bad deletion or overwrite within retention and cost.",
            "Signed URLs are generated by an authorized service account and expire; never send a permanent link for private files.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud storage sign-url gs://sanad-store-assets-demo/invoice-1042.pdf \\\n  --duration=1h\ngcloud storage buckets update gs://sanad-store-assets-demo --versioning",
          explanation: {
            ar: "(1-2) رابط موقع لفاتورة واحدة ينتهي بساعة. (3) تفعيل إصدارات كائنات حماية دهس وحذف. مشاركة مؤقتة واسترداد بلا عام دائم.",
            en: "(1-2) Signed URL for one invoice expiring in an hour. (3) Enable object versioning protecting overwrite and deletion. Temporary sharing and recovery without permanent public access.",
          },
          expectedOutput:
            "signed_url: https://storage.googleapis.com/... (expires 1h)\nversioning enabled",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: دلو عام بالخطأ تسريب كلاسيكي",
            en: "Security: accidentally public bucket is a classic leak",
          },
          body: {
            ar: "وصول موحد ومنع عام ومراجعة منح دورية؛ ملف خاص يشارك برابط موقع منتهٍ لا بجعل دلو عامًا.",
            en: "Uniform access, public prevention, periodic grant review; share private files by expiring signed URL, not by making a bucket public.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة وكلفة نقل",
          en: "Lifecycle and transfer cost",
        },
        paragraphs: {
          ar: [
            "سياسة تنقل أرشيفًا لبارد بعد 90 يومًا وتحذف مؤقتًا بعد 30. نقل بين مناطق وخروج لإنترنت يكلفان؛ قرب حسابًا من دلوه.",
            "راجع كائنات كبيرة منسية وطبقات خاطئة شهريًا بمالك دلو.",
          ],
          en: [
            "Policy moves archive to cold after 90 days, deletes temp after 30. Cross-region transfer and internet egress cost; keep compute near its bucket.",
            "Review forgotten large objects and wrong classes monthly with a bucket owner.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"rule": [\n {"action": {"type": "SetStorageClass", "storageClass": "COLDLINE"},\n  "condition": {"age": 90, "matchesPrefix": ["archive/"]}},\n {"action": {"type": "Delete"}, "condition": {"age": 30, "matchesPrefix": ["tmp/"]}}\n]}',
          explanation: {
            ar: "(2-3) أرشيف أقدم تسعين يومًا لطبقة باردة أرخص. (4) مؤقت يحذف بعد ثلاثين يومًا آليًا. سياسة تنفذ احتفاظًا موثقًا بلا نسيان بشري.",
            en: "(2-3) Archive older than ninety days to cheaper cold class. (4) Temp auto-deleted after thirty days. Policy executes documented retention without human forgetting.",
          },
          expectedOutput:
            "lifecycle rules applied: archive->COLDLINE 90d, tmp delete 30d",
        },
      },
      {
        title: {
          ar: "دلو بطبقة ودورة حياة ورابط موقع مؤقت",
          en: "Bucket with class, lifecycle, and a temporary signed URL",
        },
        paragraphs: {
          ar: [
            "Cloud Storage دلاء كائنات ملفات بلا مجلدات حقيقية، بأسماء مفاتيح وبيانات وصفية. طبقة تخزين بحسب وصول: قياسية لمتكرر، وأرشيفية لنادر أرخص باسترجاع أبطأ وحد أدنى مدة. في الكود إنشاء دلو ورفع ملف ودورة حياة تنقل قديمًا لأرشيف وتحذف مؤقتًا؛ دورة حياة آلية تمنع تراكم نسخ وملفات منسية تكلف صامتًا. ونسخ إصدارات كائنات تحمي حذفًا وتعديلًا خاطئًا.",
            "ووصول موحد IAM بلا قوائم كائنات قديمة مربكة، ودلو خاص افتراضيًا. رابط موقع يمنح وصولًا مؤقتًا لملف محدد بلا جعل دلو عامًا، بمهلة قصيرة. وتشفير افتراضي ومفاتيح مدارة عند حاجة تنظيمية. واسم دلو فريد عالميًا وتسمية ببيئة وغرض. تخزين كائنات لملفات ونسخ ووسائط، لا قاعدة بيانات معاملات ولا نظام ملفات مشترك منخفض زمن.",
          ],
          en: [
            "Cloud Storage is buckets of file objects without real folders, with key names and metadata. A storage class by access: standard for frequent, archival for rare cheaper with slower retrieval and minimum duration. In the code, creating a bucket, uploading a file, and a lifecycle moving old to archive and deleting temporary; automatic lifecycle prevents accumulating forgotten copies and files costing silently. Object versioning protects from wrong deletion and modification.",
            "Uniform IAM access without confusing old object lists, and a private bucket by default. A signed URL grants temporary access to a specific file without making the bucket public, with a short expiry. Default encryption and managed keys when regulatory need exists. A globally unique bucket name with environment and purpose naming. Object storage is for files, backups, and media, not a transaction database or low-latency shared filesystem.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud storage buckets create gs://my-store-uploads-prod \\\n  --location=europe-west1 --uniform-bucket-level-access\ngcloud storage cp invoice.pdf gs://my-store-uploads-prod/invoices/\ngcloud storage ls gs://my-store-uploads-prod/invoices/\n# invoice.pdf",
          explanation: {
            ar: "إنشاء دلو خاص بوصول موحد ورفع ملف وسرده يثبت تخزين كائنات بلا كشف عام.",
            en: "Creating a private bucket with uniform access, uploading a file, and listing it proves object storage without public exposure.",
          },
          expectedOutput: "invoice.pdf",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دلو عام لمشاركة ملف واحد",
          en: "Mistake: public bucket to share one file",
        },
        body: {
          ar: "كل ملفات تنكشف؛ رابط موقع مؤقت لملف واحد خاص.",
          en: "All files exposed; temporary signed URL for one private file.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرشيف بارد لملف يومي",
          en: "Mistake: cold archive class for daily file",
        },
        body: {
          ar: "استرجاع متكرر مكلف وبطيء؛ طبقة بنمط وصول مقاس.",
          en: "Frequent retrieval costly and slow; class by measured access pattern.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا دورة حياة لمؤقت وأرشيف",
          en: "Mistake: no lifecycle for temp and archive",
        },
        body: {
          ar: "تراكم كلفة وخصوصية منسي؛ نقل وحذف آليان باحتفاظ معلن.",
          en: "Forgotten cost and privacy accumulation; automated move/delete by declared retention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دلو خاص ورابط موقع",
          en: "Exercise: private bucket and signed URL",
        },
        prompt: {
          ar: "أنشئ دلوًا بوصول موحد ومنع عام وارفع ملفًا وشاركه برابط ساعة وتحقق انتهاء أو خاصية بلا رابط.",
          en: "Create a bucket with uniform access and public prevention, upload a file, share via one-hour link, verify expiry or privacy without link.",
        },
        requirements: {
          ar: ["لا منح عام إطلاقًا.", "رابط منتهٍ بمدة معلنة."],
          en: [
            "No public grant at all.",
            "Expiring link with declared duration.",
          ],
        },
        hint: {
          ar: "اسم دلو فريد عالميًا ببادئة مشروعك.",
          en: "Globally unique bucket name with your project prefix.",
        },
        solution: {
          language: "bash",
          code: "gcloud storage buckets create gs://YOUR_UNIQUE_BUCKET --location=europe-west1 --uniform-bucket-level-access --public-access-prevention",
          explanation: {
            ar: "خاص افتراضيًا ومشاركة مؤقتة استثناء منتهٍ.",
            en: "Private by default; temporary sharing is an expiring exception.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دورة حياة",
          en: "Exercise: lifecycle",
        },
        prompt: {
          ar: "طبق سياسة أرشيف بارد ومؤقت حذف على دلو تدريب ووثق احتفاظًا وسببًا لكل قاعدة.",
          en: "Apply cold-archive and temp-delete policy to a practice bucket; document retention and reason per rule.",
        },
        requirements: {
          ar: ["قاعدتان ببادئة وعمر.", "احتفاظ مبرر بعمل أو قانون."],
          en: [
            "Two rules with prefix and age.",
            "Retention justified by business or law.",
          ],
        },
        hint: {
          ar: "ابدأ ببادئات archive وtmp واضحة.",
          en: "Start with clear archive and tmp prefixes.",
        },
        solution: {
          language: "bash",
          code: "gcloud storage buckets update gs://YOUR_UNIQUE_BUCKET --lifecycle-file=lifecycle.json",
          explanation: {
            ar: "سياسة آلية تنفذ احتفاظًا بلا تذكير بشري.",
            en: "Automated policy executes retention without human reminders.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دلو كائنات بمنطقة وطبقة ووصول موحد.",
      "طبقة بنمط وصول مقاس لا أرخص قائمة.",
      "رابط موقع مؤقت لخاص بلا عام دائم.",
      "منع عام وإصدارات حماية تسريب وحذف.",
      "دورة حياة تنقل وتحذف باحتفاظ معلن.",
    ],
    takeawaysEn: [
      "Bucket of objects by location, class, uniform access.",
      "Class by measured access pattern, not cheapest list.",
      "Temporary signed URL for private files, no permanent public.",
      "Public prevention and versioning guard leak and deletion.",
      "Lifecycle moves and deletes by declared retention.",
    ],
    glossary: [
      {
        term: "Bucket",
        termAr: "دلو",
        definition: {
          ar: "حاوية كائنات بمعرف عالمي ومنطقة وطبقة.",
          en: "Object container with global name, location, class.",
        },
      },
      {
        term: "Object",
        termAr: "كائن",
        definition: {
          ar: "ملف ببيانات وصفية داخل دلو.",
          en: "File with metadata inside a bucket.",
        },
      },
      {
        term: "Storage class",
        termAr: "طبقة تخزين",
        definition: {
          ar: "سعر تخزين واسترجاع بحسب تكرار وصول.",
          en: "Storage/retrieval pricing by access frequency.",
        },
      },
      {
        term: "Signed URL",
        termAr: "رابط موقع",
        definition: {
          ar: "وصول مؤقت منتهٍ لملف خاص بلا حساب.",
          en: "Temporary expiring access to a private file, no account.",
        },
      },
      {
        term: "Uniform access",
        termAr: "وصول موحد",
        definition: {
          ar: "IAM مصدر صلاحية دلو وحيد قابل تدقيق.",
          en: "IAM as single auditable bucket permission source.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Cloud Storage\ngcloud storage buckets create gs://sanad-store-assets-demo --location=europe-west1 --uniform-bucket-level-access --public-access-prevention\ngcloud storage cp hello.txt gs://sanad-store-assets-demo/",
    quiz: [
      {
        questionAr: "مشاركة فاتورة عميل خاصة لساعة. الطريقة الصحيحة؟",
        questionEn:
          "Sharing a private customer invoice for an hour. Correct way?",
        optionsAr: [
          "رابط موقع منتهٍ لملف واحد",
          "جعل دلو عامًا",
          "منح عميل Owner",
          "رابط دائم بلا انتهاء",
        ],
        optionsEn: [
          "Expiring signed URL for one file",
          "Making bucket public",
          "Granting customer Owner",
          "Permanent non-expiring link",
        ],
        answer: 0,
        explanationAr: "مشاركة مؤقتة ضيقة لا تنكشف بها بقية ملفات.",
        explanationEn: "Narrow temporary sharing exposing no other files.",
      },
      {
        questionAr: "أصول موقع تقرأ آلاف مرات يوميًا في Archive. المشكلة؟",
        questionEn:
          "Site assets read thousands of times daily in Archive class. Problem?",
        optionsAr: [
          "تخزين غالٍ جدًا",
          "استرجاع متكرر مكلف وبطيء لطبقة أرشيف",
          "أمن زائد",
          "منطقة خاطئة حتمًا",
        ],
        optionsEn: [
          "Storage too expensive",
          "Frequent retrieval costly and slow for archive class",
          "Excess security",
          "Certainly wrong region",
        ],
        answer: 1,
        explanationAr: "طبقة بنمط وصول لا أرخص تخزين قائمة.",
        explanationEn:
          "Class by access pattern, not cheapest storage list price.",
      },
      {
        questionAr: "دلو بلا منع عام ومنح قديمة متفرقة. الخطر؟",
        questionEn:
          "Bucket without public prevention and scattered old grants. Risk?",
        optionsAr: [
          "بطء رفع فقط",
          "كلفة طبقة",
          "تسريب عام بالخطأ وصعب تدقيق صلاحيات",
          "إصدارات كثيرة",
        ],
        optionsEn: [
          "Only slow upload",
          "Class cost",
          "Accidental public leak and hard permission audit",
          "Too many versions",
        ],
        answer: 2,
        explanationAr: "وصول موحد ومنع عام مصدر صلاحية واحد آمن.",
        explanationEn:
          "Uniform access and public prevention: one safe permission source.",
      },
      {
        questionAr: "ملفات مؤقتة تتراكم سنوات في دلو. الإصلاح البنيوي؟",
        questionEn: "Temp files accumulate years in a bucket. Structural fix?",
        optionsAr: [
          "حذف يدوي عند تذكر",
          "دلو أكبر",
          "طبقة أبرد فقط",
          "دورة حياة حذف آلي ببادئة وعمر واحتفاظ معلن",
        ],
        optionsEn: [
          "Manual deletion when remembered",
          "Bigger bucket",
          "Colder class only",
          "Lifecycle auto-delete by prefix, age, declared retention",
        ],
        answer: 3,
        explanationAr: "سياسة آلية تمنع تراكمًا منسيًا وكلفة وخصوصية.",
        explanationEn:
          "Automated policy prevents forgotten accumulation, cost, privacy risk.",
      },
    ],
  },
];
