import type { CourseLesson } from "@/data/course-types";

export const ansibleUnit1Lessons: CourseLesson[] = [
  {
    slug: "why-ansible-iac-first-ping",
    titleAr:
      "ما Ansible؟ البنية التحتية ككود وأول اتصال ناجح (What is Ansible?)",
    titleEn:
      "What is Ansible? Infrastructure as Code and your first successful ping",
    summaryAr:
      "من الصفر المطلق: لماذا تنهار إدارة الخوادم يدويًا، وما البنية التحتية ككود (Infrastructure as Code - IaC)، وكيف يعمل Ansible بلا وكيل (Agentless) عبر SSH، ثم تثبيته وأول أمر ping ناجح على جهازك.",
    summaryEn:
      "From absolute zero: why manual server administration collapses, what Infrastructure as Code (IaC) is, how Ansible works agentless over SSH, then installing it and running your first successful ping.",
    duration: "75 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/getting_started/introduction.html",
    prerequisitesAr: [
      "لا خلفية مطلوبة إطلاقًا؛ نشرح كل مصطلح عند أول ظهوره.",
      "يفيد أن تعرف فتح الطرفية (Terminal) وكتابة أمر واحد.",
    ],
    prerequisitesEn: [
      "No background at all; every term is explained at first use.",
      "It helps to know how to open a terminal and type one command.",
    ],
    objectivesAr: [
      "شرح مشكلة الإدارة اليدوية للخوادم بمثال يومي.",
      "تعريف IaC والفرق بين التصريحي والأمري.",
      "وصف معمارية Ansible: عقدة تحكم وعقد مُدارة وبلا وكيل.",
      "تثبيت Ansible والتحقق من الإصدار.",
      "تشغيل أول ping على localhost وقراءة مخرجاته.",
    ],
    objectivesEn: [
      "Explain the manual server problem with an everyday example.",
      "Define IaC and declarative versus imperative.",
      "Describe Ansible architecture: control node, managed nodes, agentless.",
      "Install Ansible and verify the version.",
      "Run a first ping on localhost and read its output.",
    ],
    explanationAr: [
      "تخيل أنك مسؤول عن خادم واحد: تدخل إليه وتثبّت البرامج وتعدّل الإعدادات بيدك، وكل شيء يعمل. الآن تخيل خمسين خادمًا: أيها حصل على التحديث الأمني؟ أيها نُسي؟ وإذا تعطل خادم، هل تستطيع إعادة بنائه بنفس الإعدادات تمامًا؟ الإدارة اليدوية لا تترك سجلًا، وتختلف من خادم لآخر بصمت، وهذا الاختلاف الصامت اسمه الانحراف (Drift).",
      "البنية التحتية ككود (Infrastructure as Code - IaC) تعني وصف خوادمك وإعداداتها في ملفات نصية محفوظة في Git: كل تغيير يُراجَع ويُختبر ويُعاد تنفيذه بنفس النتيجة. Ansible أداة IaC متخصصة في إدارة الإعدادات (Configuration Management): تثبيت الحزم، كتابة ملفات الإعداد، تشغيل الخدمات، إنشاء المستخدمين، على عشرات الخوادم دفعة واحدة.",
      "أهم خاصية في Ansible أنه بلا وكيل (Agentless): لا تثبّت برنامجًا خاصًا على الخوادم المُدارة. جهازك أنت هو عقدة التحكم (Control Node)، والخوادم هي العقد المُدارة (Managed Nodes)، ويتصل بها Ansible عبر SSH — بروتوكول الدخول الآمن عن بُعد — وينفذ مهام صغيرة بلغة Python موجودة أصلًا على الخادم ثم يزيلها.",
      "الأسلوب تصريحي (Declarative) في روحه: تصف الحالة المرغوبة «أريد حزمة nginx مثبتة وخدمتها تعمل» لا خطوات الوصول إليها، فيقارن Ansible الواقع بالمرغوب ويغيّر فقط ما يختلف. إعادة التشغيل آمنة وتسمى عدم التكرار المؤذي (Idempotency): المرة الثانية تقول ok بلا تغيير. هذا عكس السكربت الأمري (Imperative) الذي ينفذ خطواته كل مرة وقد يكرر أو يفسد.",
    ],
    explanationEn: [
      "Imagine you run one server: you log in, install software, tweak settings by hand, and it works. Now imagine fifty servers: which got the security update? Which was forgotten? If one dies, can you rebuild it with exactly the same settings? Manual administration leaves no record and silently differs per server; that silent difference is called drift.",
      "Infrastructure as Code (IaC) means describing your servers and their configuration in text files kept in Git: every change is reviewed, tested, and re-runnable with the same result. Ansible is an IaC tool specialized in configuration management: installing packages, writing config files, running services, creating users, across dozens of servers at once.",
      "Ansible's defining trait is being agentless: you install no special software on managed servers. Your machine is the control node, the servers are managed nodes, and Ansible reaches them over SSH — the secure remote-login protocol — runs small Python tasks already supported there, then removes them.",
      "The style is declarative in spirit: you describe the desired state — nginx installed and running — not the steps, and Ansible compares reality with desire and changes only what differs. Rerunning is safe; this is idempotency: the second run says ok with no change. A shell script is imperative: it re-executes steps every time and may duplicate or break things.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: التثبيت والتحقق",
          en: "Start here: install and verify",
        },
        paragraphs: {
          ar: [
            "نثبّت Ansible داخل بيئة Python افتراضية حتى لا نلوث النظام، ثم نتحقق من الإصدار. على Windows استخدم WSL2 (لينكس داخل ويندوز) لأن عقدة التحكم تحتاج لينكس أو macOS.",
          ],
          en: [
            "We install Ansible inside a Python virtual environment so we do not pollute the system, then verify the version. On Windows use WSL2 (Linux inside Windows) because the control node needs Linux or macOS.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "python3 -m venv ~/.venv/ansible\nsource ~/.venv/ansible/bin/activate\npip install ansible-core\nansible --version",
          explanation: {
            ar: "(1) ينشئ مجلد بيئة معزولة فيه Python خاص. (2) يفعّلها فتصبح أوامر pip داخلها فقط. (3) يثبّت ansible-core وهو محرك Ansible الأساسي. (4) يطبع الإصدار؛ ظهوره يعني نجاح التثبيت.",
            en: "(1) Creates an isolated environment folder with its own Python. (2) Activates it so pip commands stay inside. (3) Installs ansible-core, the core engine. (4) Prints the version; seeing it means success.",
          },
          expectedOutput: "ansible [core 2.21.7]\n  config file = None",
        },
      },
      {
        title: {
          ar: "أول نجاح: ping على جهازك نفسه",
          en: "First success: ping your own machine",
        },
        paragraphs: {
          ar: [
            "قبل أي خادم بعيد، جرّب على جهازك: localhost يعني «هذا الجهاز»، وansible_connection=local يعني نفّذ محليًا بلا SSH. وحدة ping هنا ليست ping الشبكة؛ هي اختبار أن Ansible يستطيع الوصول وتنفيذ Python.",
          ],
          en: [
            "Before any remote server, try your own machine: localhost means this computer, and ansible_connection=local means run locally without SSH. The ping module is not network ping; it tests that Ansible can connect and run Python.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ansible localhost -c local -m ping",
          explanation: {
            ar: "(1) ansible هو الأمر الرئيسي. localhost هو الهدف. -c local يختار الاتصال المحلي. -m ping يختار وحدة (Module) اسمها ping، والوحدة هي وحدة عمل صغيرة جاهزة. النتيجة pong تعني: الاتصال وPython يعملان.",
            en: "(1) ansible is the main command. localhost is the target. -c local picks the local connection. -m ping picks a module — a small ready-made unit of work — named ping. The pong result means connection and Python both work.",
          },
          expectedOutput:
            'localhost | SUCCESS => {\n    "changed": false,\n    "ping": "pong"\n}',
        },
      },
      {
        title: {
          ar: "Ansible أم Terraform أم سكربتات؟",
          en: "Ansible, Terraform, or scripts?",
        },
        paragraphs: {
          ar: [
            "Terraform يبني البنية: ينشئ الخادم والشبكة في السحابة. Ansible يهيئ ما داخل الخادم بعد وجوده: الحزم والملفات والخدمات. كثير من الفرق تستخدم الاثنين معًا. السكربتات اليدوية تناسب مهمة مرة واحدة، لكنها بلا idempotency ولا تقارير موحدة.",
          ],
          en: [
            "Terraform builds infrastructure: it creates the server and network in the cloud. Ansible configures what is inside the server once it exists: packages, files, services. Many teams use both. Hand scripts suit one-off tasks but lack idempotency and unified reporting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible localhost -c local -m command -a 'echo configured-by-ansible'",
          explanation: {
            ar: "(1) وحدة command تنفذ أمرًا واحدًا على الهدف، و-a تمرر وسائطها. لاحظ changed=true لأن command لا يعرف هل غيّر شيئًا؛ لهذا نفضّل وحدات متخصصة لاحقًا.",
            en: "(1) The command module runs one command on the target, and -a passes its arguments. Note changed=true because command cannot know whether it changed anything; that is why we prefer specialized modules later.",
          },
          expectedOutput:
            "localhost | CHANGED | rc=0 >>\nconfigured-by-ansible",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "اختيار الأداة المناسبة",
          en: "Choosing the right tool",
        },
        headers: {
          ar: ["الحاجة", "الأداة", "السبب"],
          en: ["Need", "Tool", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "إنشاء خادم وشبكة سحابية",
              "Terraform",
              "يدير حالة الموارد السحابية",
            ],
            cellsEn: [
              "Create cloud server and network",
              "Terraform",
              "Manages cloud resource state",
            ],
          },
          {
            cellsAr: [
              "تهيئة داخل الخادم",
              "Ansible",
              "حزم وملفات وخدمات بلا وكيل",
            ],
            cellsEn: [
              "Configure inside the server",
              "Ansible",
              "Packages, files, services, agentless",
            ],
          },
          {
            cellsAr: [
              "مهمة مرة واحدة صغيرة",
              "سكربت Bash",
              "أسرع كتابة بلا بنية",
            ],
            cellsEn: [
              "Small one-off task",
              "Bash script",
              "Fastest to write, no structure",
            ],
          },
          {
            cellsAr: [
              "إعداد 50 خادمًا باستمرار",
              "Ansible",
              "idempotency وتقارير موحدة",
            ],
            cellsEn: [
              "Continuously configure 50 servers",
              "Ansible",
              "Idempotency and unified reports",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار ping فحص شبكة",
          en: "Treating ping as a network check",
        },
        body: {
          ar: "وحدة ping تختبر الاتصال وتنفيذ Python، لا زمن الشبكة. نجاحها يعني أن Ansible جاهز للعمل على الهدف.",
          en: "The ping module tests connection and Python execution, not network latency. Success means Ansible can work on the target.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تثبيت وكيل على الخوادم",
          en: "Installing an agent on servers",
        },
        body: {
          ar: "لا وكيل في Ansible؛ يكفي SSH وPython على الهدف. أي دليل يطلب وكيلًا يخلط بأدوات أخرى.",
          en: "Ansible has no agent; SSH and Python on the target suffice. Any guide asking for an agent confuses it with other tools.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "العمل كـroot دائمًا",
          en: "Always working as root",
        },
        body: {
          ar: "ادخل بمستخدم عادي وارفع الصلاحية عند الحاجة فقط بـbecome، وسنغطيه في درس playbooks.",
          en: "Log in as a normal user and escalate only when needed with become, covered in the playbooks lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحقق من بيئتك",
          en: "Verify your environment",
        },
        prompt: {
          ar: "ثبّت Ansible في بيئة افتراضية واطبع الإصدار ومسار ملف الإعداد.",
          en: "Install Ansible in a virtual environment and print the version and config file path.",
        },
        requirements: {
          ar: ["بيئة افتراضية مفعّلة", "مخرجات ansible --version ظاهرة"],
          en: ["Virtual environment active", "ansible --version output shown"],
        },
        hint: {
          ar: "اتبع قسم التثبيت حرفيًا ثم غيّر اسم البيئة.",
          en: "Follow the install section literally, then rename the environment.",
        },
        solution: {
          language: "bash",
          code: "python3 -m venv ~/.venv/ansible\nsource ~/.venv/ansible/bin/activate\npip install ansible-core\nansible --version",
          explanation: {
            ar: "البيئة المعزولة تحمي نظامك وتجعل الإصدار قابلًا للتثبيت لفريقك كله.",
            en: "The isolated environment protects your system and makes the version pinnable for your whole team.",
          },
        },
      },
      {
        title: {
          ar: "أول ping موثّق",
          en: "Documented first ping",
        },
        prompt: {
          ar: "شغّل ping على localhost واشرح بأسطرك ماذا تعني pong وchanged=false.",
          en: "Run ping on localhost and explain in your own words what pong and changed=false mean.",
        },
        requirements: {
          ar: ["الأمر منفذ محليًا", "شرح مكتوب للسطرين"],
          en: ["Command run locally", "Written explanation of both lines"],
        },
        hint: {
          ar: "-c local يتجاوز SSH لأن الهدف جهازك.",
          en: "-c local skips SSH because the target is your machine.",
        },
        solution: {
          language: "bash",
          code: "ansible localhost -c local -m ping",
          explanation: {
            ar: "pong تعني وصولًا وتنفيذ Python ناجحين، وchanged=false تعني أن الفحص لم يغيّر شيئًا.",
            en: "pong means connection and Python execution succeeded; changed=false means the check changed nothing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإدارة اليدوية تنتج انحرافًا صامتًا لا يُراجَع ولا يُعاد.",
      "Ansible بلا وكيل: عقدة تحكم تتكلم SSH مع عقد مُدارة.",
      "الحالة المرغوبة وidempotency قلب الأسلوب التصريحي.",
      "pong أول إثبات أن بيئتك جاهزة.",
    ],
    takeawaysEn: [
      "Manual administration produces silent drift that cannot be reviewed or reproduced.",
      "Ansible is agentless: a control node speaks SSH to managed nodes.",
      "Desired state and idempotency are the heart of the declarative style.",
      "pong is your first proof the environment is ready.",
    ],
    glossary: [
      {
        term: "Infrastructure as Code (IaC)",
        termAr: "البنية التحتية ككود",
        definition: {
          ar: "وصف البنية والإعدادات في ملفات نصية مُصدَّرة في Git.",
          en: "Describing infrastructure and configuration in versioned text files.",
        },
      },
      {
        term: "Control node",
        termAr: "عقدة التحكم",
        definition: {
          ar: "الجهاز الذي يشغّل Ansible ويتصل بالبقية.",
          en: "The machine that runs Ansible and connects to the rest.",
        },
      },
      {
        term: "Managed node",
        termAr: "عقدة مُدارة",
        definition: {
          ar: "خادم يهيئه Ansible عبر SSH دون وكيل.",
          en: "A server Ansible configures over SSH with no agent.",
        },
      },
      {
        term: "Idempotency",
        termAr: "عدم التكرار المؤذي",
        definition: {
          ar: "إعادة التشغيل تعطي نفس النتيجة دون تغيير إضافي.",
          en: "Rerunning yields the same result with no extra change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ansible localhost -c local -m ping",
    quiz: [
      {
        questionAr:
          "فريق عدّل 30 خادمًا يدويًا عبر سنة ولا يعرف الفروق بينها. ما اسم المشكلة؟",
        questionEn:
          "A team hand-edited 30 servers over a year and cannot state their differences. What is this called?",
        optionsAr: ["الانحراف (Drift)", "التقارب", "التخزين المؤقت", "التوازن"],
        optionsEn: ["Drift", "Convergence", "Caching", "Load balancing"],
        answer: 0,
        explanationAr: "الاختلاف الصامت بين الخوادم هو الانحراف.",
        explanationEn: "Silent divergence between servers is drift.",
      },
      {
        questionAr: "ما الذي يحتاجه الخادم المُدار ليعمل معه Ansible؟",
        questionEn:
          "What does a managed server need for Ansible to work with it?",
        optionsAr: [
          "وكيل Ansible مثبت",
          "SSH وPython فقط، بلا وكيل",
          "قاعدة بيانات",
          "واجهة ويب",
        ],
        optionsEn: [
          "An installed Ansible agent",
          "Only SSH and Python, no agent",
          "A database",
          "A web interface",
        ],
        answer: 1,
        explanationAr: "Ansible بلا وكيل؛ SSH وPython يكفيان.",
        explanationEn: "Ansible is agentless; SSH and Python suffice.",
      },
      {
        questionAr: "أعدت تشغيل نفس الإعداد فقال ok بلا changed. هذا مثال على؟",
        questionEn:
          "You reran the same configuration and got ok with no changed. This is?",
        optionsAr: ["الانحراف", "التصعيد", "Idempotency", "التزامن"],
        optionsEn: ["Drift", "Escalation", "Idempotency", "Concurrency"],
        answer: 2,
        explanationAr: "نفس النتيجة دون تغيير إضافي هي idempotency.",
        explanationEn: "Same result with no extra change is idempotency.",
      },
      {
        questionAr:
          "تحتاج إنشاء شبكة وخادم في السحابة ثم تهيئة ما بداخله. الترتيب الصحيح؟",
        questionEn:
          "You must create a cloud network and server, then configure inside it. Correct order?",
        optionsAr: [
          "Ansible للإنشاء فقط",
          "سكربت يدوي لكل شيء",
          "AWX للإنشاء",
          "Terraform للإنشاء ثم Ansible للتهيئة",
        ],
        optionsEn: [
          "Ansible alone to create",
          "A hand script for everything",
          "AWX to create",
          "Terraform to create, then Ansible to configure",
        ],
        answer: 3,
        explanationAr: "Terraform يبني الموارد وAnsible يهيئ داخلها.",
        explanationEn:
          "Terraform builds resources; Ansible configures inside them.",
      },
    ],
  },
  {
    slug: "yaml-and-ansible-config",
    titleAr: "YAML من الصفر وملف إعداد Ansible (YAML and ansible.cfg)",
    titleEn: "YAML from zero and the ansible.cfg configuration file",
    summaryAr:
      "لغة YAML هي لغة كتابة Ansible: قواميس وقوائم ومسافات بادئة وقيم. تتعلمها بمثال صغير يعمل، وأخطاءها الشهيرة، ثم ansible.cfg لضبط سلوك مشروعك.",
    summaryEn:
      "YAML is Ansible's writing language: dictionaries, lists, indentation, and values. Learn it with a small working example, its famous pitfalls, then ansible.cfg to tune project behavior.",
    duration: "70 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/reference_appendices/YAMLSyntax.html",
    prerequisitesAr: ["الدرس السابق: ping ناجح على localhost."],
    prerequisitesEn: ["Previous lesson: a successful ping on localhost."],
    objectivesAr: [
      "قراءة قاموس وقائمة في YAML وتمييزهما.",
      "شرح دور المسافة البادئة ولماذا Tabs ممنوعة.",
      "استخدام القيم النصية والرقمية والمنطقية بأمان.",
      "كتابة ansible.cfg وضبط inventory الافتراضي.",
      "تشخيص أخطاء YAML الشائعة من رسالتها.",
    ],
    objectivesEn: [
      "Read a YAML dictionary and list and tell them apart.",
      "Explain indentation and why tabs are forbidden.",
      "Use string, number, and boolean values safely.",
      "Write ansible.cfg and set the default inventory.",
      "Diagnose common YAML errors from their messages.",
    ],
    explanationAr: [
      "YAML لغة وصف بيانات مصممة لتُقرأ بالعين: لا أقواس معقوفة ولا فواصل كثيرة، بل مسافات بادئة (Indentation) تُظهر البنية. كل ملفات Ansible تقريبًا YAML: playbooks والمتغيرات والأدوار. إتقانها نصف إتقان Ansible.",
      "بنيتان فقط تكفيان للبدء: القاموس (Dictionary) أزواج مفتاح: قيمة، والقائمة (List) عناصر تبدأ بشرطة. القيم أنواع: نص ورقم وقيمة منطقية true/false. الخطر الشهير أن YAML يخمّن الأنواع: كلمة yes قد تصبح true، ورقم مثل 0644 قد يُقرأ بغير معناه، لذا نضع علامات تنصيص عند الشك.",
      "ملف ansible.cfg يضبط سلوك Ansible لمشروعك: أين inventory، وكم اتصالًا متوازيًا (forks)، وهل نتحقق من مفاتيح SSH. يبحث Ansible عنه في المجلد الحالي أولًا، فيصبح لكل مشروع إعداداته المحفوظة في Git بدل أوامر طويلة من الذاكرة.",
    ],
    explanationEn: [
      "YAML is a data language designed for human eyes: no curly braces or many commas, just indentation showing structure. Nearly every Ansible file is YAML: playbooks, variables, roles. Mastering it is half of mastering Ansible.",
      "Two structures suffice to start: a dictionary of key: value pairs, and a list of dash items. Values have types: string, number, boolean true/false. The famous danger is YAML guessing types: yes may become true, and 0644 may be read unexpectedly, so quote when in doubt.",
      "ansible.cfg tunes Ansible behavior for your project: where the inventory is, how many parallel connections (forks), whether SSH host keys are checked. Ansible looks in the current directory first, so each project carries its settings in Git instead of long memorized commands.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أصغر YAML يعمل",
          en: "Start here: the smallest working YAML",
        },
        paragraphs: {
          ar: [
            "هذا playbook صغير لكنه YAML كامل: قائمة فيها قاموس واحد، وداخله قائمة مهام. شغّله وسترى الترحيب.",
          ],
          en: [
            "This tiny playbook is complete YAML: a list holding one dictionary, with a task list inside. Run it and see the greeting.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '---\n- name: First play\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: Say hello\n      ansible.builtin.debug:\n        msg: "Hello from Ansible"',
          explanation: {
            ar: "(1) --- بداية مستند YAML. (2) شرطة = عنصر قائمة: هذا الـplay. (3) hosts يحدد الهدف. (4) gather_facts: false قيمة منطقية توقف جمع معلومات الخادم مؤقتًا. (5) tasks قائمة مهام. (6) مهمة واحدة. (7) الوحدة debug. (8) msg نص الرسالة بين تنصيص.",
            en: "(1) --- starts a YAML document. (2) A dash is a list item: this play. (3) hosts sets the target. (4) gather_facts: false is a boolean pausing fact gathering. (5) tasks is a task list. (6) One task. (7) The debug module. (8) msg is the quoted message text.",
          },
          expectedOutput:
            'TASK [Say hello] ***************************************************************\nok: [localhost] => {\n    "msg": "Hello from Ansible"\n}\nlocalhost                  : ok=1    changed=0    unreachable=0    failed=0',
        },
      },
      {
        title: {
          ar: "قواميس وقوائم متداخلة",
          en: "Nested dictionaries and lists",
        },
        paragraphs: {
          ar: [
            "البيانات الحقيقية متداخلة: خادم له اسم ومنافذ ووسوم. لاحظ أن كل مستوى يزيد مسافتين، وأن الشرطة والنص على نفس المستوى.",
          ],
          en: [
            "Real data nests: a server has a name, ports, and tags. Each level adds two spaces, and the dash aligns with its content.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "server:\n  name: sanad-web\n  port: 8080\n  tls: true\n  tags:\n    - production\n    - web\nusers:\n  - name: sara\n    role: admin\n  - name: omar\n    role: viewer",
          explanation: {
            ar: '(1) server مفتاح قيمته قاموس. (2-4) نص ورقم ومنطقي بأنواعها. (5-7) tags قائمة نصوص. (8) users قائمة قواميس: كل شرطة شخص، وسطر role محاذٍ لـname لا للشرطة. جرّب تغيير port إلى "8080" ولاحظ أنه يصبح نصًا.',
            en: '(1) server maps to a dictionary. (2-4) String, number, boolean with their types. (5-7) tags is a list of strings. (8) users is a list of dictionaries: each dash is a person, and role aligns with name, not the dash. Try quoting "8080" and watch it become a string.',
          },
          expectedOutput:
            "# بنية صالحة: قاموس server وقائمة users من قاموسين\n# Valid structure: server dictionary and users list of two dictionaries",
        },
      },
      {
        title: {
          ar: "ansible.cfg لمشروعك",
          en: "ansible.cfg for your project",
        },
        paragraphs: {
          ar: [
            "ضع هذا الملف في جذر المشروع فيقرأه Ansible تلقائيًا. أهم سطر inventory: لن تحتاج -i في كل أمر.",
          ],
          en: [
            "Place this file at the project root and Ansible reads it automatically. The key line is inventory: no more -i on every command.",
          ],
        },
        code: {
          language: "ini",
          snippet:
            "[defaults]\ninventory = inventory.ini\nforks = 10\nroles_path = roles\n\n[ssh_connection]\npipelining = true",
          explanation: {
            ar: "(1) قسم defaults للإعدادات العامة. (2) ملف المخزون الافتراضي. (3) forks عدد الاتصالات المتوازية. (4) أين يبحث عن الأدوار. (5) قسم SSH. (6) pipelining يسرّع التنفيذ بتقليل رحلات SSH. تحقق بـansible-config dump | head.",
            en: "(1) The defaults section. (2) Default inventory file. (3) forks is parallel connections. (4) Where roles are searched. (5) SSH section. (6) pipelining speeds execution with fewer SSH trips. Verify with ansible-config dump | head.",
          },
          expectedOutput:
            "DEFAULT_HOST_LIST(/path/ansible.cfg) = ['/path/inventory.ini']\nDEFAULT_FORKS(/path/ansible.cfg) = 10",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أنواع القيم ومخاطرها",
          en: "Value types and their risks",
        },
        headers: {
          ar: ["الكتابة", "النوع", "ملاحظة"],
          en: ["Written", "Type", "Note"],
        },
        rows: [
          {
            cellsAr: ["port: 8080", "رقم", "حسابات ومقارنات عددية"],
            cellsEn: ["port: 8080", "Number", "Numeric math and comparison"],
          },
          {
            cellsAr: ['mode: "0644"', "نص", "صلاحيات ملف؛ التنصيص إلزامي"],
            cellsEn: [
              'mode: "0644"',
              "String",
              "File mode; quoting is mandatory",
            ],
          },
          {
            cellsAr: ["tls: true", "منطقي", "استخدم true/false فقط"],
            cellsEn: ["tls: true", "Boolean", "Use only true/false"],
          },
          {
            cellsAr: ['country: "NO"', "نص", "بلا تنصيص قد تصبح false"],
            cellsEn: [
              'country: "NO"',
              "String",
              "Unquoted it may become false",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام Tab للمسافة",
          en: "Using tabs for indentation",
        },
        body: {
          ar: "YAML يمنع Tabs في المسافة البادئة ويعطي خطأ غامضًا. اضبط محررك على مسافتين.",
          en: "YAML forbids tabs for indentation with a cryptic error. Set your editor to two spaces.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان مسافة بعد النقطتين",
          en: "Missing space after the colon",
        },
        body: {
          ar: "name:value نص واحد لا مفتاح وقيمة. الصواب name: value دائمًا.",
          en: "name:value is one string, not key and value. Always write name: value.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قيم تشبه المنطقي",
          en: "Boolean-looking values",
        },
        body: {
          ar: "yes/no/on/off قد تُقرأ منطقية. نصّص أي قيمة نصية تشبهها.",
          en: "yes/no/on/off may parse as booleans. Quote any string that looks like one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب بيانات خادمك",
          en: "Write your server data",
        },
        prompt: {
          ar: "اكتب YAML يصف خادمًا: اسم ومنفذ وTLS وقائمة خدمات، وتحقق منه بـpython yaml أو ansible-inventory.",
          en: "Write YAML describing a server: name, port, TLS, and a service list; validate it.",
        },
        requirements: {
          ar: ["قاموس وقائمة متداخلان", "لا Tabs"],
          en: ["Nested dictionary and list", "No tabs"],
        },
        hint: {
          ar: "ابدأ من مثال القسم الثاني وغيّر القيم.",
          en: "Start from the second section example and change values.",
        },
        solution: {
          language: "yaml",
          code: "server:\n  name: my-web\n  port: 443\n  tls: true\n  services:\n    - nginx\n    - ssh",
          explanation: {
            ar: "البنية نفسها ستقابلها في المتغيرات والأدوار طوال الكورس.",
            en: "You will meet this same structure in variables and roles all course long.",
          },
        },
      },
      {
        title: {
          ar: "إعداد مشروع",
          en: "Project configuration",
        },
        prompt: {
          ar: "أنشئ ansible.cfg يحدد inventory وforks=5 وتحقق بـansible-config dump.",
          en: "Create ansible.cfg setting inventory and forks=5; verify with ansible-config dump.",
        },
        requirements: {
          ar: ["ملف في جذر المشروع", "تحقق بالمخرجات"],
          en: ["File at project root", "Verified in output"],
        },
        hint: {
          ar: "ansible-config dump يطبع مصدر كل قيمة.",
          en: "ansible-config dump prints each value's source.",
        },
        solution: {
          language: "ini",
          code: "[defaults]\ninventory = inventory.ini\nforks = 5",
          explanation: {
            ar: "حفظ الإعداد في Git يجعل تشغيل الفريق كله متطابقًا.",
            en: "Keeping config in Git makes the whole team's runs identical.",
          },
        },
      },
    ],
    takeawaysAr: [
      "YAML بنيتان: قاموس مفتاح: قيمة وقائمة بشرطات.",
      "المسافة البادئة هي البنية؛ Tabs ممنوعة.",
      'نصّص القيم الملتبسة مثل "0644" و"NO".',
      "ansible.cfg يجعل إعداد المشروع محفوظًا ومشتركًا.",
    ],
    takeawaysEn: [
      "YAML is two structures: key: value dictionaries and dash lists.",
      "Indentation is the structure; tabs are forbidden.",
      'Quote ambiguous values like "0644" and "NO".',
      "ansible.cfg makes project settings saved and shared.",
    ],
    glossary: [
      {
        term: "YAML",
        termAr: "YAML",
        definition: {
          ar: "لغة وصف بيانات بالمسافات البادئة تُكتب بها ملفات Ansible.",
          en: "Indentation-based data language Ansible files are written in.",
        },
      },
      {
        term: "Dictionary",
        termAr: "قاموس",
        definition: {
          ar: "أزواج مفتاح: قيمة.",
          en: "Key: value pairs.",
        },
      },
      {
        term: "Indentation",
        termAr: "المسافة البادئة",
        definition: {
          ar: "مسافات بداية السطر التي تُظهر التداخل.",
          en: "Leading spaces that show nesting.",
        },
      },
      {
        term: "Forks",
        termAr: "الاتصالات المتوازية",
        definition: {
          ar: "عدد الخوادم التي يعالجها Ansible معًا.",
          en: "How many hosts Ansible processes in parallel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '---\n- name: First play\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: Say hello\n      ansible.builtin.debug:\n        msg: "Hello from Ansible"',
    quiz: [
      {
        questionAr: "أي سطر قاموس صحيح في YAML؟",
        questionEn: "Which line is a valid YAML dictionary entry?",
        optionsAr: ["port: 8080", "port=8080", "port:8080", '"port" => 8080'],
        optionsEn: ["port: 8080", "port=8080", "port:8080", '"port" => 8080'],
        answer: 0,
        explanationAr: "نقطتان ثم مسافة ثم قيمة.",
        explanationEn: "Colon, space, then value.",
      },
      {
        questionAr: 'لماذا نكتب mode: "0644" بتنصيص؟',
        questionEn: 'Why write mode: "0644" quoted?',
        optionsAr: [
          "لأن YAML يحب التنصيص",
          "لتبقى نص صلاحيات لا رقمًا يُفسَّر خطأ",
          "لإخفائها كسر",
          "لجعلها قائمة",
        ],
        optionsEn: [
          "Because YAML likes quotes",
          "So it stays a permission string, not a misread number",
          "To hide it as a secret",
          "To make it a list",
        ],
        answer: 1,
        explanationAr: "بلا تنصيص قد تُقرأ 0644 رقمًا بمعنى مختلف.",
        explanationEn:
          "Unquoted, 0644 may parse as a number with different meaning.",
      },
      {
        questionAr: "خطأ YAML غامض بعد لصق كود من متصفح. أول مشتبه؟",
        questionEn:
          "Cryptic YAML error after pasting code from a browser. First suspect?",
        optionsAr: [
          "اسم الملف",
          "لون الطرفية",
          "Tabs في المسافة البادئة",
          "إصدار Python",
        ],
        optionsEn: [
          "The file name",
          "Terminal color",
          "Tabs in indentation",
          "Python version",
        ],
        answer: 2,
        explanationAr: "اللصق يجلب Tabs وYAML يمنعها.",
        explanationEn: "Pasting brings tabs, which YAML forbids.",
      },
      {
        questionAr: "أين يبحث Ansible عن ansible.cfg أولًا؟",
        questionEn: "Where does Ansible look for ansible.cfg first?",
        optionsAr: [
          "مجلد الخادم المُدار",
          "الإنترنت",
          "داخل playbook",
          "المجلد الحالي للمشروع",
        ],
        optionsEn: [
          "The managed server's folder",
          "The internet",
          "Inside the playbook",
          "The current project directory",
        ],
        answer: 3,
        explanationAr: "إعداد المشروع المحلي له الأولوية.",
        explanationEn: "Local project config takes precedence.",
      },
    ],
  },
  {
    slug: "inventory-hosts-groups",
    titleAr: "المخزون Inventory: مضيفون ومجموعات (Inventory: Hosts and Groups)",
    titleEn: "Inventory: hosts, groups, and group children",
    summaryAr:
      "المخزون قائمة خوادمك ومجموعاتها: من هم، وكيف تصل إليهم، وكيف تجمّعهم حسب الدور والبيئة. بصيغتي INI وYAML وأنماط استهداف آمنة.",
    summaryEn:
      "The inventory lists your servers and their groups: who they are, how to reach them, and how to group by role and environment, in INI and YAML with safe targeting patterns.",
    duration: "75 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/inventory_guide/intro_inventory.html",
    prerequisitesAr: ["YAML الأساسي وأمر ping."],
    prerequisitesEn: ["Basic YAML and the ping command."],
    objectivesAr: [
      "كتابة inventory بصيغة INI وYAML.",
      "تجميع المضيفين في مجموعات ومجموعات أبناء.",
      "ضبط متغيرات اتصال لكل مضيف ومجموعة.",
      "استهداف أنماط: مجموعة، تقاطع، استثناء.",
      "فحص المخزون بـansible-inventory --graph.",
    ],
    objectivesEn: [
      "Write inventory in INI and YAML.",
      "Group hosts into groups and child groups.",
      "Set connection variables per host and group.",
      "Target patterns: group, intersection, exclusion.",
      "Inspect inventory with ansible-inventory --graph.",
    ],
    explanationAr: [
      "المخزون (Inventory) هو دفتر عناوين Ansible: أسماء الخوادم (Hosts)، ومجموعاتها (Groups) مثل web وdb، ومتغيرات الاتصال مثل المستخدم والمنفذ. كل أمر وplaybook يبدأ بسؤال: على من يعمل؟ والمخزون هو الجواب.",
      "التجميع الجيد يعبّر عن الدور والبيئة معًا: مجموعة web لخوادم الويب، وprod للإنتاج، وstaging للتجربة. مجموعة الأبناء (Children) تجمع مجموعات داخل مجموعة أكبر، فتستهدف prod كلها أو web وحدها بنفس الملف.",
      "متغيرات الاتصال تُكتب بجانب المضيف: ansible_host للعنوان الحقيقي إن اختلف عن الاسم، وansible_user لمستخدم SSH، وansible_port للمنفذ. لا تكتب كلمات مرور هنا أبدًا؛ المفاتيح وVault لاحقًا.",
    ],
    explanationEn: [
      "The inventory is Ansible's address book: host names, their groups such as web and db, and connection variables like user and port. Every command and playbook starts with: on whom does this run? The inventory is the answer.",
      "Good grouping expresses role and environment together: web for web servers, prod for production, staging for testing. Child groups nest groups inside a bigger group, so you can target all of prod or only web from the same file.",
      "Connection variables sit beside the host: ansible_host for the real address if it differs from the name, ansible_user for the SSH user, ansible_port for the port. Never write passwords here; keys and Vault come later.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مخزون INI صغير",
          en: "Start here: a small INI inventory",
        },
        paragraphs: {
          ar: [
            "ملف inventory.ini بثلاث مجموعات. localhost محلي للتجربة الآمنة، وبقية الأسماء أمثلة لا تتصل بها الآن.",
          ],
          en: [
            "An inventory.ini with three groups. localhost is local for safe practice; other names are examples you will not contact yet.",
          ],
        },
        code: {
          language: "ini",
          snippet:
            "[web]\nlocalhost ansible_connection=local\nweb2.example.com\n\n[db]\ndb1.example.com\n\n[prod:children]\nweb\ndb",
          explanation: {
            ar: "(1) [web] بداية مجموعة ويب. (2) مضيف محلي باتصال local. (3) مضيف ثانٍ بالاسم فقط. (5) مجموعة db. (8) prod:children تعني أن prod تضم مجموعتين. (9-10) أسماء المجموعات الأبناء.",
            en: "(1) [web] starts the web group. (2) A local host with local connection. (3) A second host by name only. (5) The db group. (8) prod:children means prod contains two groups. (9-10) The child group names.",
          },
          expectedOutput:
            "@all:\n  |--@ungrouped:\n  |--@prod:\n  |  |--@web:\n  |  |  |--localhost\n  |  |  |--web2.example.com\n  |  |--@db:\n  |  |  |--db1.example.com",
        },
      },
      {
        title: {
          ar: "نفس المخزون بـYAML ومتغيرات اتصال",
          en: "The same inventory in YAML with connection variables",
        },
        paragraphs: {
          ar: [
            "صيغة YAML أوضح مع المتغيرات الكثيرة، وهي المفضلة للمشاريع الكبيرة. البنية: all ثم children ثم hosts.",
          ],
          en: [
            "YAML is clearer with many variables and preferred for larger projects. Structure: all, then children, then hosts.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "all:\n  children:\n    web:\n      hosts:\n        localhost:\n          ansible_connection: local\n        web2:\n          ansible_host: 192.0.2.10\n          ansible_user: deploy\n          ansible_port: 2222\n    db:\n      hosts:\n        db1:\n          ansible_host: db1.example.com",
          explanation: {
            ar: "(1) all الجذر الذي يضم الجميع. (2) children المجموعات. (3) مجموعة web. (4) hosts مضيفوها. (6) اتصال محلي. (8) الاسم web2 والعنوان الحقيقي في ansible_host (عنوان توثيقي آمن). (9-10) مستخدم ومنفذ SSH غير الافتراضيين.",
            en: "(1) all is the root containing everyone. (2) children are the groups. (3) The web group. (4) Its hosts. (6) Local connection. (8) Name web2 with the real address in ansible_host (a safe documentation address). (9-10) Non-default SSH user and port.",
          },
          expectedOutput:
            "# ansible-inventory -i inventory.yml --graph يعرض الشجرة نفسها\n# ansible-inventory -i inventory.yml --graph shows the same tree",
        },
      },
      {
        title: {
          ar: "أنماط الاستهداف بأمان",
          en: "Safe targeting patterns",
        },
        paragraphs: {
          ar: [
            "قبل أي تنفيذ، اسأل: من سيتأثر؟ أمر --list-hosts يعرض الأهداف دون لمسها. الأنماط: اسم مجموعة، و:& للتقاطع، و:! للاستثناء.",
          ],
          en: [
            "Before running anything, ask who will be affected. --list-hosts shows targets without touching them. Patterns: a group name, :& for intersection, :! for exclusion.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible web --list-hosts\nansible 'prod:&web' --list-hosts\nansible 'prod:!db' --list-hosts",
          explanation: {
            ar: "(1) كل مجموعة web. (2) تقاطع prod وweb: من في الاثنتين. (3) prod باستثناء db. علامتا التنصيص تحميان الرموز من الطرفية. اجعل --list-hosts عادة قبل كل تشغيل إنتاجي.",
            en: "(1) All of web. (2) Intersection of prod and web: hosts in both. (3) prod excluding db. Quotes protect the symbols from the shell. Make --list-hosts a habit before every production run.",
          },
          expectedOutput: "  hosts (2):\n    localhost\n    web2.example.com",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "متغيرات اتصال أساسية",
          en: "Essential connection variables",
        },
        headers: {
          ar: ["المتغير", "المعنى", "مثال"],
          en: ["Variable", "Meaning", "Example"],
        },
        rows: [
          {
            cellsAr: ["ansible_host", "العنوان الحقيقي", "192.0.2.10"],
            cellsEn: ["ansible_host", "Real address", "192.0.2.10"],
          },
          {
            cellsAr: ["ansible_user", "مستخدم SSH", "deploy"],
            cellsEn: ["ansible_user", "SSH user", "deploy"],
          },
          {
            cellsAr: ["ansible_port", "منفذ SSH", "2222"],
            cellsEn: ["ansible_port", "SSH port", "2222"],
          },
          {
            cellsAr: ["ansible_connection", "نوع الاتصال", "local / ssh"],
            cellsEn: ["ansible_connection", "Connection type", "local / ssh"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "استهداف all بالخطأ",
          en: "Targeting all by accident",
        },
        body: {
          ar: "كلمة all تعني كل مضيف في المخزون بما فيه الإنتاج. تحقق بـ--list-hosts أولًا دائمًا.",
          en: "all means every host in the inventory including production. Always check with --list-hosts first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "كلمات مرور في المخزون",
          en: "Passwords in the inventory",
        },
        body: {
          ar: "المخزون يُحفظ في Git؛ الأسرار مكانها Vault ومفاتيح SSH، لا نص صريح.",
          en: "Inventory lives in Git; secrets belong in Vault and SSH keys, never plain text.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مجموعات بلا معنى",
          en: "Meaningless groups",
        },
        body: {
          ar: "سمِّ المجموعات بالدور والبيئة (web, prod) لا بأسماء عشوائية حتى يبقى الاستهداف واضحًا.",
          en: "Name groups by role and environment (web, prod), not random names, so targeting stays clear.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مخزون مشروعك",
          en: "Your project inventory",
        },
        prompt: {
          ar: "اكتب inventory.yml بمجموعتي web وdb ومجموعة prod أبًا لهما، واعرض الشجرة.",
          en: "Write inventory.yml with web and db groups under a prod parent; show the tree.",
        },
        requirements: {
          ar: ["صيغة YAML", "مخرجات --graph"],
          en: ["YAML format", "--graph output"],
        },
        hint: {
          ar: "prod تحت children وفي داخلها children أخرى.",
          en: "prod sits under children with its own children inside.",
        },
        solution: {
          language: "yaml",
          code: "all:\n  children:\n    prod:\n      children:\n        web:\n          hosts:\n            localhost:\n              ansible_connection: local\n        db:\n          hosts:\n            db1:\n              ansible_host: db1.example.com",
          explanation: {
            ar: "التداخل يعبّر عن البيئة والدور في ملف واحد.",
            en: "Nesting expresses environment and role in one file.",
          },
        },
      },
      {
        title: {
          ar: "استهداف آمن",
          en: "Safe targeting",
        },
        prompt: {
          ar: "اعرض مضيفي prod باستثناء db دون تنفيذ أي مهمة.",
          en: "List prod hosts excluding db without running any task.",
        },
        requirements: {
          ar: ["استخدام :!", "--list-hosts فقط"],
          en: ["Use :!", "--list-hosts only"],
        },
        hint: {
          ar: "التنصيص المفرد حول النمط كله.",
          en: "Single-quote the whole pattern.",
        },
        solution: {
          language: "bash",
          code: "ansible 'prod:!db' --list-hosts",
          explanation: {
            ar: "المعاينة قبل التنفيذ عادة إنتاجية أساسية.",
            en: "Previewing before execution is a core production habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المخزون دفتر عناوين: مضيفون ومجموعات ومتغيرات اتصال.",
      "الأبناء يجمعون الدور والبيئة في شجرة واحدة.",
      "--list-hosts قبل أي تشغيل واسع.",
      "لا أسرار في المخزون أبدًا.",
    ],
    takeawaysEn: [
      "Inventory is the address book: hosts, groups, connection variables.",
      "Children combine role and environment in one tree.",
      "--list-hosts before any wide run.",
      "Never put secrets in the inventory.",
    ],
    glossary: [
      {
        term: "Inventory",
        termAr: "المخزون",
        definition: {
          ar: "ملف يعرّف المضيفين ومجموعاتهم ومتغيرات الاتصال.",
          en: "File defining hosts, groups, and connection variables.",
        },
      },
      {
        term: "Host",
        termAr: "مضيف",
        definition: {
          ar: "خادم واحد يديره Ansible.",
          en: "One server Ansible manages.",
        },
      },
      {
        term: "Group",
        termAr: "مجموعة",
        definition: {
          ar: "مجموعة مضيفين بدور أو بيئة مشتركة.",
          en: "Hosts sharing a role or environment.",
        },
      },
      {
        term: "Pattern",
        termAr: "نمط استهداف",
        definition: {
          ar: "تعبير يختار مضيفين مثل prod:!db.",
          en: "Expression selecting hosts, e.g. prod:!db.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "[web]\nlocalhost ansible_connection=local\n\n[db]\ndb1.example.com\n\n[prod:children]\nweb\ndb",
    quiz: [
      {
        questionAr: "ماذا تعني [prod:children] في INI؟",
        questionEn: "What does [prod:children] mean in INI?",
        optionsAr: [
          "prod مجموعة تضم مجموعات أخرى",
          "prod مضيف واحد",
          "prod متغير",
          "prod تعليق",
        ],
        optionsEn: [
          "prod is a group containing other groups",
          "prod is one host",
          "prod is a variable",
          "prod is a comment",
        ],
        answer: 0,
        explanationAr: "children تعني مجموعات داخل مجموعة.",
        explanationEn: "children means groups inside a group.",
      },
      {
        questionAr: "اسم المضيف web2 وعنوانه مختلف. أين يوضع العنوان؟",
        questionEn:
          "Host name is web2 but its address differs. Where does the address go?",
        optionsAr: [
          "ansible_name",
          "ansible_host",
          "host_ip_file",
          "في اسم المجموعة",
        ],
        optionsEn: [
          "ansible_name",
          "ansible_host",
          "host_ip_file",
          "In the group name",
        ],
        answer: 1,
        explanationAr: "ansible_host هو العنوان الحقيقي للاتصال.",
        explanationEn: "ansible_host is the real connection address.",
      },
      {
        questionAr: "قبل تشغيل على الإنتاج، أول أمر آمن؟",
        questionEn: "Before a production run, the first safe command?",
        optionsAr: [
          "ansible all -m reboot",
          "حذف المخزون",
          "ansible النمط --list-hosts",
          "تشغيل مباشر ومراقبة",
        ],
        optionsEn: [
          "ansible all -m reboot",
          "Delete the inventory",
          "ansible pattern --list-hosts",
          "Run directly and watch",
        ],
        answer: 2,
        explanationAr: "المعاينة تمنع استهدافًا خاطئًا كارثيًا.",
        explanationEn: "Previewing prevents a catastrophic wrong target.",
      },
      {
        questionAr: "نمط 'prod:&web' يختار؟",
        questionEn: "Pattern 'prod:&web' selects?",
        optionsAr: [
          "كل prod وكل web",
          "prod فقط",
          "web فقط",
          "من في prod وweb معًا",
        ],
        optionsEn: [
          "All prod plus all web",
          "Only prod",
          "Only web",
          "Hosts in both prod and web",
        ],
        answer: 3,
        explanationAr: ":& تقاطع المجموعتين.",
        explanationEn: ":& is group intersection.",
      },
    ],
  },
  {
    slug: "ad-hoc-commands-modules",
    titleAr: "الأوامر الفورية والوحدات (Ad-hoc Commands and Modules)",
    titleEn: "Ad-hoc commands and modules: ping, command, shell, setup",
    summaryAr:
      "الأمر الفوري (Ad-hoc) مهمة واحدة سريعة بلا ملف: فحص اتصال، قراءة معلومات، إعادة تشغيل خدمة. تتعلم الفرق بين command وshell وraw، ومتى تترك الفوري إلى playbook.",
    summaryEn:
      "An ad-hoc command is one quick task with no file: check connectivity, read facts, restart a service. Learn command versus shell versus raw, and when to leave ad-hoc for a playbook.",
    duration: "65 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/command_guide/intro_adhoc.html",
    prerequisitesAr: ["مخزون بمجموعة web فيها localhost."],
    prerequisitesEn: ["An inventory with a web group containing localhost."],
    objectivesAr: [
      "تشغيل أوامر فورية على مجموعة بأمان.",
      "التمييز بين command وshell وraw.",
      "قراءة معلومات الخادم بوحدة setup ومرشح.",
      "فهم changed وrc في المخرجات.",
      "معرفة حدود الفوري ومتى يلزم playbook.",
    ],
    objectivesEn: [
      "Run ad-hoc commands on a group safely.",
      "Distinguish command, shell, and raw.",
      "Read server facts with setup and a filter.",
      "Understand changed and rc in output.",
      "Know ad-hoc limits and when a playbook is required.",
    ],
    explanationAr: [
      "الأمر الفوري (Ad-hoc) يشغّل وحدة واحدة على مجموعة مضيفين من سطر الأوامر، بلا كتابة ملف. مثالي للفحص السريع: هل الخوادم حية؟ ما إصدار النظام؟ لكنه لا يُراجَع ولا يُحفظ في Git، فلا يصلح لإعداد دائم.",
      "ثلاث وحدات تنفيذ تتشابه وتختلف: command ينفذ أمرًا مباشرة بلا صدفة (Shell)، فلا أنابيب ولا متغيرات بيئة، وهو الأكثر أمانًا. shell يمر عبر صدفة الخادم فيدعم الأنابيب وإعادة التوجيه مع مخاطره. raw يتجاوز Python نفسه لأجهزة الشبكة والأنظمة البدائية.",
      "وحدة setup تجمع حقائق الخادم (Facts): نظام التشغيل والعناوين والذاكرة. بمرشح filter تطلب حقيقة واحدة بدل مئات الأسطر. هذه الحقائق نفسها ستقود الشروط والقوالب في دروس لاحقة.",
    ],
    explanationEn: [
      "An ad-hoc command runs one module on a host group from the command line, with no file. Ideal for quick checks: are servers alive? What OS version? But it is neither reviewed nor saved in Git, so it cannot be permanent configuration.",
      "Three execution modules look alike and differ: command runs directly without a shell — no pipes or environment expansion — and is safest. shell goes through the server's shell, supporting pipes and redirection with their risks. raw bypasses Python itself for network devices and primitive systems.",
      "The setup module gathers server facts: operating system, addresses, memory. A filter requests one fact instead of hundreds of lines. These same facts will drive conditions and templates in later lessons.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: فحص مجموعة كاملة",
          en: "Start here: check a whole group",
        },
        paragraphs: {
          ar: [
            "أمر واحد يفحص كل مجموعة web. على localhost سترى pong؛ الخوادم البعيدة تحتاج SSH جاهزًا.",
          ],
          en: [
            "One command checks the whole web group. On localhost you see pong; remote servers need SSH ready.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ansible web -m ping",
          explanation: {
            ar: "(1) web النمط المستهدف من المخزون. -m ping الوحدة. بلا -a لأن ping بلا وسائط. كل مضيف يرد بسطر SUCCESS أو UNREACHABLE مع السبب.",
            en: "(1) web is the target pattern from inventory. -m ping is the module, with no -a because ping takes no arguments. Each host replies SUCCESS or UNREACHABLE with a reason.",
          },
          expectedOutput:
            'localhost | SUCCESS => {\n    "changed": false,\n    "ping": "pong"\n}',
        },
      },
      {
        title: {
          ar: "command مقابل shell",
          en: "command versus shell",
        },
        paragraphs: {
          ar: [
            "جرّب الاثنين على localhost ولاحظ أن الأنبوب يعمل مع shell فقط. القاعدة: ابدأ بـcommand ولا تنتقل إلا لحاجة حقيقية.",
          ],
          en: [
            "Try both on localhost and notice the pipe works only with shell. Rule: start with command, move only for a real need.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible web -m command -a 'uptime'\nansible web -m shell -a 'uptime | cut -d, -f1'",
          explanation: {
            ar: "(1) command ينفذ uptime مباشرة. (2) shell يفسر الأنبوب | فيمرر المخرجات إلى cut. لو كتبت الأنبوب مع command لعامله كنص حرفي وفشل. rc=0 يعني نجاح الأمر على الخادم.",
            en: "(1) command runs uptime directly. (2) shell interprets the pipe |, passing output to cut. With command the pipe would be literal text and fail. rc=0 means the remote command succeeded.",
          },
          expectedOutput:
            "localhost | CHANGED | rc=0 >>\n 10:15:00 up 3 days,  2 users,  load average: 0.10, 0.08, 0.05",
        },
      },
      {
        title: {
          ar: "حقائق الخادم بمرشح",
          en: "Server facts with a filter",
        },
        paragraphs: {
          ar: [
            "setup بلا مرشح يطبع مئات الحقائق. المرشح يطلب عائلة نظام التشغيل فقط، وهي قيمة ستستخدمها في الشروط.",
          ],
          en: [
            "setup without a filter prints hundreds of facts. The filter asks only for the OS family, a value you will use in conditions.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ansible web -m setup -a 'filter=ansible_os_family'",
          explanation: {
            ar: "(1) setup وحدة جمع الحقائق. filter=ansible_os_family يطلب حقيقة واحدة. القيمة Debian تعني عائلة Debian وUbuntu؛ RedHat تعني عائلة RHEL وAlmaLinux. changed=false لأن القراءة لا تغيّر.",
            en: "(1) setup gathers facts. filter=ansible_os_family requests one fact. Debian means the Debian/Ubuntu family; RedHat means RHEL/AlmaLinux. changed=false because reading changes nothing.",
          },
          expectedOutput:
            'localhost | SUCCESS => {\n    "ansible_facts": {\n        "ansible_os_family": "Debian"\n    },\n    "changed": false\n}',
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "اختيار وحدة التنفيذ",
          en: "Choosing an execution module",
        },
        headers: {
          ar: ["الوحدة", "صدفة؟", "متى تستخدمها"],
          en: ["Module", "Shell?", "When to use"],
        },
        rows: [
          {
            cellsAr: ["command", "لا", "أمر واحد بسيط؛ الخيار الأول"],
            cellsEn: ["command", "No", "One simple command; first choice"],
          },
          {
            cellsAr: ["shell", "نعم", "أنابيب أو إعادة توجيه لازمة"],
            cellsEn: ["shell", "Yes", "Pipes or redirection required"],
          },
          {
            cellsAr: ["raw", "لا Python", "أجهزة شبكة وأنظمة بدائية"],
            cellsEn: ["raw", "No Python", "Network devices, primitive systems"],
          },
          {
            cellsAr: ["وحدة متخصصة", "—", "حزم وملفات وخدمات دائمًا"],
            cellsEn: [
              "Specialized module",
              "—",
              "Packages, files, services, always",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "shell لكل شيء",
          en: "shell for everything",
        },
        body: {
          ar: "الصدفة توسّع المتغيرات والرموز وقد تنفذ غير المقصود. command أأمن وأوضح.",
          en: "The shell expands variables and symbols and may run the unintended. command is safer and clearer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فوري لإعداد دائم",
          en: "Ad-hoc for permanent config",
        },
        body: {
          ar: "ما لا يُكتب في playbook لا يُراجَع ولا يُعاد. الفوري للفحص والطوارئ فقط.",
          en: "What is not in a playbook is neither reviewed nor reproducible. Ad-hoc is for checks and emergencies.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تجاهل UNREACHABLE",
          en: "Ignoring UNREACHABLE",
        },
        body: {
          ar: "غير القابل للوصول قد يعني مفتاح SSH أو جدارًا ناريًا؛ اقرأ السبب قبل المتابعة.",
          en: "Unreachable may mean an SSH key or firewall issue; read the reason before continuing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فحص سريع موثّق",
          en: "Documented quick check",
        },
        prompt: {
          ar: "افحص مجموعة web بـping ثم اقرأ عائلة نظام localhost بمرشح.",
          en: "Ping the web group, then read localhost's OS family with a filter.",
        },
        requirements: {
          ar: ["أمران منفذان", "تفسير changed=false"],
          en: ["Both commands run", "changed=false explained"],
        },
        hint: {
          ar: "setup مع filter=ansible_os_family.",
          en: "setup with filter=ansible_os_family.",
        },
        solution: {
          language: "bash",
          code: "ansible web -m ping\nansible web -m setup -a 'filter=ansible_os_family'",
          explanation: {
            ar: "الفحص والقراءة لا يغيّران الخادم، لذا changed=false.",
            en: "Checking and reading do not change the server, hence changed=false.",
          },
        },
      },
      {
        title: {
          ar: "أنبوب بحاجة حقيقية",
          en: "A pipe with a real need",
        },
        prompt: {
          ar: "اعرض عدد العمليات العاملة باستخدام shell واشرح لماذا لم يكفِ command.",
          en: "Show the running process count with shell and explain why command was not enough.",
        },
        requirements: {
          ar: ["أنبوب عامل", "شرح الفرق"],
          en: ["Working pipe", "Difference explained"],
        },
        hint: {
          ar: "ps aux | wc -l يحتاج صدفة.",
          en: "ps aux | wc -l needs a shell.",
        },
        solution: {
          language: "bash",
          code: "ansible web -m shell -a 'ps aux | wc -l'",
          explanation: {
            ar: "الأنبوب ميزة صدفة، فاخترنا shell عن قصد لا عن عادة.",
            en: "The pipe is a shell feature, so shell was chosen deliberately, not by habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفوري مهمة واحدة سريعة للفحص والطوارئ.",
      "command أولًا، وshell عند حاجة الأنابيب فقط.",
      "setup بمرشح يقرأ حقائق الخادم بدقة.",
      "الإعداد الدائم مكانه playbook في Git.",
    ],
    takeawaysEn: [
      "Ad-hoc is one quick task for checks and emergencies.",
      "command first; shell only when pipes are needed.",
      "setup with a filter reads server facts precisely.",
      "Permanent configuration belongs in a playbook in Git.",
    ],
    glossary: [
      {
        term: "Ad-hoc command",
        termAr: "أمر فوري",
        definition: {
          ar: "تشغيل وحدة واحدة من سطر الأوامر بلا ملف.",
          en: "Running one module from the command line with no file.",
        },
      },
      {
        term: "Module",
        termAr: "وحدة",
        definition: {
          ar: "وحدة عمل جاهزة مثل ping وcopy.",
          en: "A ready-made unit of work such as ping or copy.",
        },
      },
      {
        term: "Facts",
        termAr: "حقائق",
        definition: {
          ar: "معلومات يجمعها Ansible عن الخادم.",
          en: "Information Ansible gathers about a server.",
        },
      },
      {
        term: "rc",
        termAr: "رمز الخروج",
        definition: {
          ar: "صفر يعني نجاح الأمر على الخادم.",
          en: "Zero means the remote command succeeded.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ansible web -m ping\nansible web -m setup -a 'filter=ansible_os_family'",
    quiz: [
      {
        questionAr: "تحتاج أنبوبًا في أمر فوري. أي وحدة؟",
        questionEn: "You need a pipe in an ad-hoc command. Which module?",
        optionsAr: ["shell", "command", "ping", "setup"],
        optionsEn: ["shell", "command", "ping", "setup"],
        answer: 0,
        explanationAr: "الأنابيب تفسرها الصدفة فقط.",
        explanationEn: "Only the shell interprets pipes.",
      },
      {
        questionAr: "لماذا لا نهيئ خوادم الإنتاج بأوامر فورية؟",
        questionEn: "Why not configure production with ad-hoc commands?",
        optionsAr: [
          "لأنها بطيئة دائمًا",
          "لا تُراجَع ولا تُحفظ ولا تُعاد بثقة",
          "لأنها تحتاج وكيلًا",
          "لأنها لا تعمل عبر SSH",
        ],
        optionsEn: [
          "They are always slow",
          "They are not reviewed, saved, or reliably reproducible",
          "They need an agent",
          "They do not work over SSH",
        ],
        answer: 1,
        explanationAr: "غياب السجل والمراجعة هو المشكلة.",
        explanationEn: "Missing record and review is the problem.",
      },
      {
        questionAr: "filter=ansible_os_family مع setup يفعل ماذا؟",
        questionEn: "filter=ansible_os_family with setup does what?",
        optionsAr: [
          "يحذف الحقائق",
          "يغيّر نظام التشغيل",
          "يطلب حقيقة واحدة بدل كل الحقائق",
          "يرشح المضيفين",
        ],
        optionsEn: [
          "Deletes facts",
          "Changes the OS",
          "Requests one fact instead of all facts",
          "Filters hosts",
        ],
        answer: 2,
        explanationAr: "المرشح يضيّق المخرجات لحقيقة محددة.",
        explanationEn: "The filter narrows output to one fact.",
      },
      {
        questionAr: "جهاز شبكة بلا Python. أي وحدة تنفيذ؟",
        questionEn: "A network device without Python. Which execution module?",
        optionsAr: ["command", "shell", "setup", "raw"],
        optionsEn: ["command", "shell", "setup", "raw"],
        answer: 3,
        explanationAr: "raw يتجاوز Python نفسه.",
        explanationEn: "raw bypasses Python itself.",
      },
    ],
  },
  {
    slug: "playbooks-plays-tasks-become",
    titleAr: "دفاتر اللعب Playbooks: لعبات ومهام وتصعيد صلاحية (Playbooks)",
    titleEn: "Playbooks: plays, tasks, and privilege escalation with become",
    summaryAr:
      "الـplaybook ملف YAML يصف إعدادًا كاملًا قابلًا للمراجعة والإعادة: لعبة (Play) تستهدف مجموعة، ومهام (Tasks) مرتبة، وbecome لرفع الصلاحية عند الحاجة فقط.",
    summaryEn:
      "A playbook is a YAML file describing complete, reviewable, reproducible configuration: a play targeting a group, ordered tasks, and become to escalate privilege only when needed.",
    duration: "80 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html",
    prerequisitesAr: ["YAML والمخزون والأوامر الفورية."],
    prerequisitesEn: ["YAML, inventory, and ad-hoc commands."],
    objectivesAr: [
      "تشريح playbook: play وhosts وtasks.",
      "كتابة مهام مسماة بوحدات FQCN.",
      "استخدام become بأقل صلاحية ممكنة.",
      "قراءة مخرجات التشغيل وPLAY RECAP.",
      "فحص الصياغة قبل التنفيذ بـ--syntax-check.",
    ],
    objectivesEn: [
      "Dissect a playbook: play, hosts, tasks.",
      "Write named tasks with FQCN modules.",
      "Use become with least privilege.",
      "Read run output and PLAY RECAP.",
      "Check syntax before running with --syntax-check.",
    ],
    explanationAr: [
      "الـplaybook هو قلب Ansible: ملف YAML يحفظ الإعداد في Git فيُراجَع ويُختبر ويُعاد. يتكون من لعبة أو أكثر (Play)، وكل لعبة تستهدف مجموعة مضيفين وتنفذ مهام (Tasks) بالترتيب المكتوب، مهمة بعد مهمة على كل مضيف.",
      "كل مهمة تنادي وحدة واحدة باسمها الكامل (FQCN) مثل ansible.builtin.copy، واسم المهمة البشري يظهر في المخرجات فيجعل التشغيل مقروءًا. المهام تصريحية: تصف الحالة المرغوبة، والوحدة تقرر هل تغيّر أم تقول ok.",
      "رفع الصلاحية يكون بـbecome: true فيعمل Ansible بـsudo على الهدف. القاعدة الذهبية: أقل صلاحية ممكنة — فعّله على المهمة التي تحتاجه فقط لا على اللعبة كلها، ولا تدخل أصلًا كـroot.",
    ],
    explanationEn: [
      "The playbook is Ansible's heart: a YAML file keeping configuration in Git so it is reviewed, tested, and reproduced. It holds one or more plays; each play targets a host group and runs tasks in written order, task after task on every host.",
      "Each task calls one module by its full name (FQCN) such as ansible.builtin.copy, and the human task name appears in output making runs readable. Tasks are declarative: they describe desired state, and the module decides to change or say ok.",
      "Privilege escalation uses become: true, running via sudo on the target. Golden rule: least privilege — enable it only on the task that needs it, not the whole play, and never log in as root in the first place.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أول playbook حقيقي",
          en: "Start here: your first real playbook",
        },
        paragraphs: {
          ar: [
            "ملف ينشئ ملف ترحيب على مجموعة web. شغّله مرتين ولاحظ changed ثم ok: هذه idempotency بعينيك.",
          ],
          en: [
            "A file creating a greeting file on the web group. Run it twice and watch changed then ok: idempotency with your own eyes.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '---\n- name: Create a greeting file\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: Ensure greeting file exists\n      ansible.builtin.copy:\n        dest: /tmp/greeting.txt\n        content: "Welcome to Sanad Academy\\n"\n        mode: "0644"',
          explanation: {
            ar: "(1) بداية YAML. (2) لعبة باسم بشري. (3) الهدف مجموعة web. (4) بلا جمع حقائق لتسريع المثال. (5) قائمة المهام. (6) مهمة مسماة. (7) وحدة copy باسمها الكامل. (8) الوجهة. (9) المحتوى مع سطر جديد. (10) الصلاحيات نصًا بتنصيص.",
            en: "(1) YAML start. (2) A play with a human name. (3) Target is the web group. (4) No fact gathering to speed the example. (5) Task list. (6) A named task. (7) The copy module by full name. (8) Destination. (9) Content with a newline. (10) Permissions as a quoted string.",
          },
          expectedOutput:
            "TASK [Ensure greeting file exists] *********************************************\nchanged: [localhost]\nlocalhost                  : ok=1    changed=1    unreachable=0    failed=0\n# second run / التشغيل الثاني:\nok: [localhost]\nlocalhost                  : ok=1    changed=0    unreachable=0    failed=0",
        },
      },
      {
        title: {
          ar: "become بأقل صلاحية",
          en: "become with least privilege",
        },
        paragraphs: {
          ar: [
            "تثبيت حزمة يحتاج صلاحية إدارية، وقراءة ملف لا تحتاج. ضع become على مهمة التثبيت وحدها.",
          ],
          en: [
            "Installing a package needs admin rights; reading a file does not. Put become only on the install task.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "- name: Install tools\n  hosts: web\n  tasks:\n    - name: Check current user\n      ansible.builtin.command: whoami\n      changed_when: false\n    - name: Install htop\n      ansible.builtin.package:\n        name: htop\n        state: present\n      become: true",
          explanation: {
            ar: "(1) لعبة على web. (4) مهمة قراءة بمستخدم عادي. (6) changed_when: false لأن القراءة لا تغيّر. (7) مهمة تثبيت. (8) وحدة package العامة عبر التوزيعات. (10) state: present الحالة المرغوبة. (11) become هنا فقط: sudo لهذه المهمة وحدها.",
            en: "(1) A play on web. (4) A read task as the normal user. (6) changed_when: false because reading changes nothing. (7) Install task. (8) The generic package module across distributions. (10) state: present is the desired state. (11) become here only: sudo for this task alone.",
          },
          expectedOutput:
            "TASK [Check current user] ******************************************************\nok: [localhost]\nTASK [Install htop] ************************************************************\nchanged: [localhost]",
        },
      },
      {
        title: {
          ar: "افحص قبل أن تنفذ",
          en: "Check before you run",
        },
        paragraphs: {
          ar: [
            "--syntax-check يتحقق من YAML والبنية دون لمس أي خادم. اجعله خطوة أولى دائمة، وسيصبح بوابة في CI لاحقًا.",
          ],
          en: [
            "--syntax-check validates YAML and structure without touching any server. Make it a permanent first step; it becomes a CI gate later.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible-playbook site.yml --syntax-check\nansible-playbook site.yml --list-hosts\nansible-playbook site.yml",
          explanation: {
            ar: "(1) فحص صياغة فقط. (2) معاينة الأهداف. (3) التنفيذ الفعلي بعد نجاح الاثنين. هذا الترتيب يمنع أكثر أخطاء الإنتاج شيوعًا: ملف مكسور أو هدف خاطئ.",
            en: "(1) Syntax check only. (2) Preview targets. (3) Real execution after both pass. This order prevents the most common production errors: a broken file or wrong target.",
          },
          expectedOutput: "\nplaybook: site.yml\n  hosts (1):\n    localhost",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تشريح اللعبة",
          en: "Anatomy of a play",
        },
        headers: {
          ar: ["المفتاح", "المعنى", "ملاحظة"],
          en: ["Key", "Meaning", "Note"],
        },
        rows: [
          {
            cellsAr: ["name", "اسم بشري للعبة/المهمة", "يظهر في المخرجات"],
            cellsEn: ["name", "Human play/task name", "Shown in output"],
          },
          {
            cellsAr: ["hosts", "المجموعة المستهدفة", "نمط من المخزون"],
            cellsEn: ["hosts", "Target group", "Inventory pattern"],
          },
          {
            cellsAr: ["tasks", "المهام بالترتيب", "كل مهمة وحدة واحدة"],
            cellsEn: ["tasks", "Tasks in order", "One module per task"],
          },
          {
            cellsAr: ["become", "رفع صلاحية sudo", "على المهمة المحتاجة فقط"],
            cellsEn: ["become", "sudo escalation", "Only where needed"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "become على اللعبة كلها",
          en: "become on the whole play",
        },
        body: {
          ar: "كل مهمة تصبح إدارية بلا داعٍ فيتسع أثر أي خطأ. ضيّقه على المهام المحتاجة.",
          en: "Every task becomes admin needlessly, widening any mistake's blast radius. Narrow it to tasks that need it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مهام بلا أسماء",
          en: "Unnamed tasks",
        },
        body: {
          ar: "مخرجات بلا أسماء لا تُقرأ وقت الحادث. سمِّ كل مهمة بجملة فعلية واضحة.",
          en: "Unnamed output is unreadable during an incident. Name every task with a clear verb phrase.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنفيذ قبل فحص",
          en: "Running before checking",
        },
        body: {
          ar: "--syntax-check و--list-hosts ثوانٍ تمنع كوارث. لا تتجاوزهما في الإنتاج.",
          en: "--syntax-check and --list-hosts take seconds and prevent disasters. Never skip them in production.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "playbook ملفين",
          en: "Two-file playbook",
        },
        prompt: {
          ar: "اكتب playbook ينشئ ملفين بمحتوى مختلف على web وشغّله مرتين موثقًا changed ثم ok.",
          en: "Write a playbook creating two files with different content on web; run twice documenting changed then ok.",
        },
        requirements: {
          ar: ["مهمتان مسماتان", "تشغيلان موثقان"],
          en: ["Two named tasks", "Two documented runs"],
        },
        hint: {
          ar: "وحدة copy مع dest وcontent وmode.",
          en: "copy module with dest, content, mode.",
        },
        solution: {
          language: "yaml",
          code: '---\n- name: Two files\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: First file\n      ansible.builtin.copy:\n        dest: /tmp/one.txt\n        content: "one\\n"\n        mode: "0644"\n    - name: Second file\n      ansible.builtin.copy:\n        dest: /tmp/two.txt\n        content: "two\\n"\n        mode: "0644"',
          explanation: {
            ar: "التشغيل الثاني ok=2 changed=0 يثبت idempotency.",
            en: "Second run ok=2 changed=0 proves idempotency.",
          },
        },
      },
      {
        title: {
          ar: "صلاحية ضيقة",
          en: "Narrow privilege",
        },
        prompt: {
          ar: "عدّل playbook فيه become على اللعبة ليصبح على مهمة التثبيت فقط واشرح الفرق.",
          en: "Refactor a playbook with play-level become to task-level on the install task only; explain the difference.",
        },
        requirements: {
          ar: ["become على مهمة واحدة", "شرح أمني"],
          en: ["become on one task", "Security explanation"],
        },
        hint: {
          ar: "انقل السطر تحت مهمة package.",
          en: "Move the line under the package task.",
        },
        solution: {
          language: "yaml",
          code: "    - name: Install htop\n      ansible.builtin.package:\n        name: htop\n        state: present\n      become: true",
          explanation: {
            ar: "بقية المهام تعمل بمستخدم عادي فيصغر أثر الخطأ.",
            en: "Other tasks run as a normal user, shrinking mistake impact.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الـplaybook إعداد محفوظ قابل للمراجعة والإعادة.",
      "لعبة تستهدف مجموعة ومهام مرتبة بوحدات FQCN.",
      "become على المهمة المحتاجة فقط.",
      "افحص الصياغة والأهداف قبل التنفيذ.",
    ],
    takeawaysEn: [
      "A playbook is saved, reviewable, reproducible configuration.",
      "A play targets a group; tasks run in order with FQCN modules.",
      "become only on the task that needs it.",
      "Check syntax and targets before running.",
    ],
    glossary: [
      {
        term: "Playbook",
        termAr: "دفتر اللعب",
        definition: {
          ar: "ملف YAML يصف إعدادًا كاملًا.",
          en: "YAML file describing complete configuration.",
        },
      },
      {
        term: "Play",
        termAr: "لعبة",
        definition: {
          ar: "استهداف مجموعة بمهام مرتبة.",
          en: "Targeting a group with ordered tasks.",
        },
      },
      {
        term: "FQCN",
        termAr: "الاسم الكامل للوحدة",
        definition: {
          ar: "مثل ansible.builtin.copy بلا التباس.",
          en: "Fully qualified module name, e.g. ansible.builtin.copy.",
        },
      },
      {
        term: "become",
        termAr: "رفع الصلاحية",
        definition: {
          ar: "تنفيذ المهمة بـsudo على الهدف.",
          en: "Running the task via sudo on the target.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '---\n- name: Create a greeting file\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: Ensure greeting file exists\n      ansible.builtin.copy:\n        dest: /tmp/greeting.txt\n        content: "Welcome to Sanad Academy\\n"\n        mode: "0644"',
    quiz: [
      {
        questionAr: "أين يوضع become بأفضل ممارسة؟",
        questionEn: "Where does become belong as best practice?",
        optionsAr: [
          "على المهمة التي تحتاج صلاحية فقط",
          "على اللعبة كلها دائمًا",
          "في المخزون",
          "في اسم الملف",
        ],
        optionsEn: [
          "Only on the task needing privilege",
          "Always on the whole play",
          "In the inventory",
          "In the file name",
        ],
        answer: 0,
        explanationAr: "أقل صلاحية ممكنة تضيّق أثر الخطأ.",
        explanationEn: "Least privilege narrows mistake impact.",
      },
      {
        questionAr: "ماذا يفعل --syntax-check؟",
        questionEn: "What does --syntax-check do?",
        optionsAr: [
          "ينفذ بسرعة",
          "يتحقق من البنية دون لمس الخوادم",
          "يحذف المهام الخاطئة",
          "يصلح YAML تلقائيًا",
        ],
        optionsEn: [
          "Runs faster",
          "Validates structure without touching servers",
          "Deletes wrong tasks",
          "Fixes YAML automatically",
        ],
        answer: 1,
        explanationAr: "فحص فقط، بلا تنفيذ.",
        explanationEn: "Check only, no execution.",
      },
      {
        questionAr: "ansible.builtin.copy مثال على؟",
        questionEn: "ansible.builtin.copy is an example of?",
        optionsAr: ["متغير", "مجموعة", "FQCN الاسم الكامل للوحدة", "حقيقة"],
        optionsEn: [
          "A variable",
          "A group",
          "An FQCN, the module's full name",
          "A fact",
        ],
        answer: 2,
        explanationAr: "الاسم الكامل يمنع التباس الوحدات.",
        explanationEn: "The full name prevents module ambiguity.",
      },
      {
        questionAr: "PLAY RECAP فيه changed=0 في التشغيل الثاني. المعنى؟",
        questionEn: "PLAY RECAP shows changed=0 on the second run. Meaning?",
        optionsAr: [
          "فشل التشغيل",
          "لم يتصل بأحد",
          "حُذفت المهام",
          "الحالة المرغوبة محققة أصلًا؛ idempotency",
        ],
        optionsEn: [
          "The run failed",
          "It connected to nobody",
          "Tasks were deleted",
          "Desired state already met; idempotency",
        ],
        answer: 3,
        explanationAr: "لا تغيير لازم يعني تقاربًا ناجحًا.",
        explanationEn: "No change needed means successful convergence.",
      },
    ],
  },
  {
    slug: "core-modules-idempotency",
    titleAr: "الوحدات الأساسية وإثبات عدم التكرار (Core Modules)",
    titleEn: "Core modules: file, copy, package, service, user, lineinfile",
    summaryAr:
      "ست وحدات تغطي معظم عمل إدارة الخوادم اليومي: الملفات والنسخ والحزم والخدمات والمستخدمون وسطور الإعداد، وكلها تصريحية تثبت idempotency عند الإعادة.",
    summaryEn:
      "Six modules cover most daily server administration: files, copy, packages, services, users, and config lines, all declarative and proving idempotency on rerun.",
    duration: "85 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/collections/ansible/builtin/index.html",
    prerequisitesAr: ["playbook يعمل على web."],
    prerequisitesEn: ["A working playbook on web."],
    objectivesAr: [
      "استخدام file وcopy بصلاحيات صحيحة.",
      "تثبيت حزم بـpackage عبر التوزيعات.",
      "إدارة خدمة بـservice: تشغيل وتمكين.",
      "إنشاء مستخدم ومجموعة بـuser وgroup.",
      "تعديل سطر إعداد بـlineinfile بأمان.",
    ],
    objectivesEn: [
      "Use file and copy with correct permissions.",
      "Install packages with package across distributions.",
      "Manage a service with service: start and enable.",
      "Create user and group with user and group.",
      "Edit a config line safely with lineinfile.",
    ],
    explanationAr: [
      "معظم إدارة الخوادم ستة أفعال: أنشئ مجلدًا، انسخ ملفًا، ثبّت حزمة، شغّل خدمة، أنشئ مستخدمًا، عدّل سطر إعداد. لكل فعل وحدة متخصصة تصريحية تعرف الحالة المرغوبة وتتحقق منها قبل التغيير، فلا تكرار ولا تخمين.",
      "الفرق الجوهري عن سكربت: وحدة package تسأل مدير الحزم «هل htop مثبت؟» فإن نعم قالت ok. سكربت apt install يعيد العمل كل مرة. لهذا تكون تقارير Ansible صادقة: changed تعني تغييرًا حقيقيًا حدث الآن.",
      "الصلاحيات جزء من الحالة المرغوبة: مالك ومجموعة ووضع (mode) مثل 0644 للملفات و0755 للمجلدات والتنفيذيات. كتابتها نصًا بتنصيص تحفظ معناها. إهمالها يترك ملفات بصلاحيات عشوائية من umask الخادم.",
    ],
    explanationEn: [
      "Most server administration is six verbs: create a directory, copy a file, install a package, run a service, create a user, edit a config line. Each has a specialized declarative module that knows the desired state and checks before changing: no repetition, no guessing.",
      "The core difference from a script: package asks the package manager is htop installed? and says ok if yes. An apt install script redoes work every time. That is why Ansible reports are honest: changed means a real change just happened.",
      "Permissions are part of desired state: owner, group, and mode such as 0644 for files and 0755 for directories and executables. Quoting them as strings preserves meaning. Ignoring them leaves random permissions from the server's umask.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مجلد وملف بصلاحيات",
          en: "Start here: directory and file with permissions",
        },
        paragraphs: {
          ar: [
            "مهمتان على localhost: مجلد تطبيق وملف إعداد داخله. آمن تمامًا للتجربة.",
          ],
          en: [
            "Two tasks on localhost: an app directory and a config file inside it. Completely safe to try.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '- name: App files\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: Ensure app directory\n      ansible.builtin.file:\n        path: /tmp/sanad-app\n        state: directory\n        mode: "0755"\n    - name: Ensure config file\n      ansible.builtin.copy:\n        dest: /tmp/sanad-app/app.conf\n        content: "port=8080\\n"\n        mode: "0644"',
          explanation: {
            ar: "(5) مهمة المجلد. (6) وحدة file. (7) المسار. (8) state: directory الحالة المرغوبة مجلد. (9) صلاحيات مجلد. (11) copy للملف. (13) محتوى بسيط. (14) صلاحيات ملف. أعد التشغيل: ok مرتين بلا changed.",
            en: "(5) Directory task. (6) file module. (7) The path. (8) state: directory is the desired state. (9) Directory permissions. (11) copy for the file. (13) Simple content. (14) File permissions. Rerun: ok twice, no changed.",
          },
          expectedOutput:
            "TASK [Ensure app directory] ****************************************************\nchanged: [localhost]\nTASK [Ensure config file] ******************************************************\nchanged: [localhost]\nlocalhost                  : ok=2    changed=2    unreachable=0    failed=0",
        },
      },
      {
        title: {
          ar: "حزمة وخدمة ومستخدم",
          en: "Package, service, and user",
        },
        paragraphs: {
          ar: [
            "الثلاثي الإنتاجي: ثبّت nginx، شغّله ومكّنه عند الإقلاع، وأنشئ مستخدم نشر بلا صدفة دخول. يحتاج become على خادم حقيقي.",
          ],
          en: [
            "The production trio: install nginx, start and enable it at boot, create a deploy user with no login shell. Needs become on a real server.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "    - name: Install nginx\n      ansible.builtin.package:\n        name: nginx\n        state: present\n      become: true\n    - name: Ensure nginx running and enabled\n      ansible.builtin.service:\n        name: nginx\n        state: started\n        enabled: true\n      become: true\n    - name: Ensure deploy user\n      ansible.builtin.user:\n        name: deploy\n        shell: /usr/sbin/nologin\n        create_home: false\n      become: true",
          explanation: {
            ar: "(2) package يعمل على apt وdnf معًا. (4) present مثبتة لا أحدث نسخة. (7) service يدير الخدمة. (9) started تعمل الآن. (10) enabled تعمل عند الإقلاع؛ الفرق مهم. (13) user ينشئ مستخدمًا. (15) nologin يمنع الدخول التفاعلي لحساب خدمة.",
            en: "(2) package works on apt and dnf alike. (4) present means installed, not latest. (7) service manages the service. (9) started means running now. (10) enabled means at boot; the difference matters. (13) user creates a user. (15) nologin blocks interactive login for a service account.",
          },
          expectedOutput:
            "TASK [Install nginx] ***********************************************************\nok: [web1]\nTASK [Ensure nginx running and enabled] ****************************************\nok: [web1]\nTASK [Ensure deploy user] ******************************************************\nok: [web1]",
        },
      },
      {
        title: {
          ar: "سطر إعداد واحد بـlineinfile",
          en: "One config line with lineinfile",
        },
        paragraphs: {
          ar: [
            "تعديل سطر واحد في ملف موجود دون إعادة كتابته: regexp يجد السطر القديم وline يكتب الجديد، مع نسخة احتياطية.",
          ],
          en: [
            "Edit one line in an existing file without rewriting it: regexp finds the old line, line writes the new one, with a backup.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "    - name: Set SSH port\n      ansible.builtin.lineinfile:\n        path: /etc/ssh/sshd_config\n        regexp: '^#?Port '\n        line: 'Port 2222'\n        backup: true\n        validate: 'sshd -t -f %s'\n      become: true",
          explanation: {
            ar: "(2) lineinfile لسطر واحد. (4) regexp يطابق Port معلّقة أو لا. (5) السطر المرغوب. (6) backup نسخة قبل التعديل. (7) validate يفحص الإعداد قبل اعتماده فلا تكسر SSH على نفسك. هذا النمط ذهبي لملفات النظام.",
            en: "(2) lineinfile for one line. (4) regexp matches Port commented or not. (5) The desired line. (6) backup copies before editing. (7) validate checks config before applying so you do not lock yourself out of SSH. This pattern is gold for system files.",
          },
          expectedOutput:
            "TASK [Set SSH port] ************************************************************\nchanged: [web1]",
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: مهمة تثبيت حزمة تصلح للتشغيل مئة مرة",
          "en": "Hands-on: a package task safe to run a hundred times"
        },
        "paragraphs": {
          "ar": [
            "ثبات النتيجة عند التكرار (Idempotency) يعني أن تشغيل المهمة مرة أو مئة مرة يعطي الحالة نفسها دون أضرار متراكمة. تخيّل أنك تجهّز خادم ويب لمتجر صغير: تريد حزمة nginx مثبّتة وخدمتها تعمل. لو كتبت أمر تثبيت يدويًا في كل مرة لضيّعت وقتًا وربما كسرت إعدادًا، أما وحدة Ansible فتفحص الحالة الحالية أولًا ولا تغيّر إلا ما نقص.",
            "اقرأ المثال سطرًا سطرًا: name يصف المهمة بلغة بشرية تظهر في التقرير. ansible.builtin.package وحدة مدمجة تثبّت الحزم بأداة نظام التشغيل نفسه. name: nginx اسم الحزمة، وstate: present تعني الحالة المطلوبة: موجودة، لا «ثبّتها الآن مهما كان». المهمة الثانية بالمنطق نفسه للخدمة: state: started وenabled: true أي تعمل الآن وتعمل بعد إعادة التشغيل. شغّل دفتر اللعب مرتين: أول مرة ترى changed، وثاني مرة ok بلا تغيير، وهذا هو الدليل العملي على الثبات."
          ],
          "en": [
            "Idempotency means running a task once or a hundred times yields the same state with no accumulated damage. Imagine preparing a web server for a small shop: you want the nginx package installed and its service running. A manual install command every time wastes time and may break a setting, while an Ansible module checks the current state first and changes only what is missing.",
            "Read line by line: name describes the task in human language shown in the report. ansible.builtin.package is a built-in module installing packages with the operating system's own tool. name: nginx is the package, and state: present is the desired state: present, not 'install it now whatever happens'. The second task applies the same logic to the service: state: started and enabled: true, meaning running now and after reboot. Run the playbook twice: first you see changed, second ok with no change. That is the practical proof of idempotency."
          ]
        },
        "code": {
          "language": "yaml",
          "snippet": "# تجهيز خادم ويب: الحالة المطلوبة لا خطوات عمياء\n- name: تثبيت خادم الويب nginx\n  ansible.builtin.package:\n    name: nginx        # اسم الحزمة\n    state: present     # الحالة المطلوبة: موجودة\n\n- name: تشغيل الخدمة وتفعيلها عند الإقلاع\n  ansible.builtin.service:\n    name: nginx\n    state: started     # تعمل الآن\n    enabled: true      # وتعمل بعد إعادة التشغيل",
          "explanation": {
            "ar": "مهمتان تصفان الحالة النهائية المطلوبة، فلا تغيير في التشغيل الثاني إن تحققت الحالة.",
            "en": "Two tasks describing the desired end state, so a second run changes nothing once the state holds."
          },
          "expectedOutput": "TASK [تثبيت خادم الويب nginx]  ok   (التشغيل الثاني: لا تغيير)\nTASK [تشغيل الخدمة]           ok"
        }
      },
    ],
    tables: [
      {
        title: {
          ar: "الوحدات الست الأساسية",
          en: "The six core modules",
        },
        headers: {
          ar: ["الوحدة", "الفعل", "state الشائعة"],
          en: ["Module", "Verb", "Common state"],
        },
        rows: [
          {
            cellsAr: ["file", "مجلد/ملف/رابط/حذف", "directory, absent"],
            cellsEn: [
              "file",
              "Directory/file/link/delete",
              "directory, absent",
            ],
          },
          {
            cellsAr: ["copy", "محتوى أو ملف إلى الهدف", "—"],
            cellsEn: ["copy", "Content or file to target", "—"],
          },
          {
            cellsAr: ["package", "تثبيت حزم", "present, absent"],
            cellsEn: ["package", "Install packages", "present, absent"],
          },
          {
            cellsAr: ["service", "خدمة تعمل وممكّنة", "started, restarted"],
            cellsEn: [
              "service",
              "Service running/enabled",
              "started, restarted",
            ],
          },
          {
            cellsAr: ["user", "مستخدمون", "present, absent"],
            cellsEn: ["user", "Users", "present, absent"],
          },
          {
            cellsAr: ["lineinfile", "سطر إعداد واحد", "present, absent"],
            cellsEn: ["lineinfile", "One config line", "present, absent"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "state: latest بلا قصد",
          en: "state: latest by accident",
        },
        body: {
          ar: "latest يرقّي الحزمة كل تشغيل عند صدور جديد فيغيّر الإنتاج فجأة. present هو الافتراضي الآمن.",
          en: "latest upgrades whenever a new version appears, changing production suddenly. present is the safe default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "started بلا enabled",
          en: "started without enabled",
        },
        body: {
          ar: "الخدمة تعمل الآن وتموت عند إعادة الإقلاع. الإنتاج يحتاج الاثنين غالبًا.",
          en: "The service runs now and dies at reboot. Production usually needs both.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "command بدل وحدة متخصصة",
          en: "command instead of a specialized module",
        },
        body: {
          ar: "command لا يعرف الحالة فيكذب changed دائمًا. الوحدة المتخصصة أصدق وأأمن.",
          en: "command cannot know state, so changed always lies. Specialized modules are honester and safer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "هيكل تطبيق آمن",
          en: "Safe app structure",
        },
        prompt: {
          ar: "أنشئ مجلدين وملف إعداد بصلاحيات صحيحة على localhost وأثبت الإعادة ok.",
          en: "Create two directories and a config file with correct permissions on localhost; prove rerun ok.",
        },
        requirements: {
          ar: ["file وcopy", "صلاحيات مكتوبة", "تشغيلان"],
          en: ["file and copy", "Permissions written", "Two runs"],
        },
        hint: {
          ar: "0755 للمجلدات و0644 للملف.",
          en: "0755 for directories, 0644 for the file.",
        },
        solution: {
          language: "yaml",
          code: '    - name: App dirs\n      ansible.builtin.file:\n        path: "{{ item }}"\n        state: directory\n        mode: "0755"\n      loop:\n        - /tmp/sanad-app\n        - /tmp/sanad-app/logs',
          explanation: {
            ar: "loop يكرر المهمة على قائمة؛ درسه الكامل قادم.",
            en: "loop repeats the task over a list; its full lesson comes soon.",
          },
        },
      },
      {
        title: {
          ar: "سطر آمن بتحقق",
          en: "Safe line with validation",
        },
        prompt: {
          ar: "عدّل سطرًا في ملف تجريبي بـlineinfile مع backup واشرح دور validate في ملفات النظام.",
          en: "Edit a line in a test file with lineinfile and backup; explain validate's role for system files.",
        },
        requirements: {
          ar: ["regexp وline", "backup: true"],
          en: ["regexp and line", "backup: true"],
        },
        hint: {
          ar: "ابدأ بملف /tmp آمن قبل /etc.",
          en: "Start with a safe /tmp file before /etc.",
        },
        solution: {
          language: "yaml",
          code: "    - name: Set port line\n      ansible.builtin.lineinfile:\n        path: /tmp/sanad-app/app.conf\n        regexp: '^port='\n        line: 'port=9090'\n        backup: true",
          explanation: {
            ar: "validate في ملفات النظام يمنع إعدادًا مكسورًا من الاعتماد.",
            en: "validate on system files prevents a broken config from being applied.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ست وحدات تغطي معظم إدارة الخوادم اليومية.",
      "changed صادقة لأن الوحدة تتحقق قبل التغيير.",
      "الصلاحيات جزء من الحالة المرغوبة.",
      "present وstarted+enabled افتراضيات إنتاجية آمنة.",
    ],
    takeawaysEn: [
      "Six modules cover most daily server administration.",
      "changed is honest because modules check before changing.",
      "Permissions are part of desired state.",
      "present and started+enabled are safe production defaults.",
    ],
    glossary: [
      {
        term: "state",
        termAr: "الحالة المرغوبة",
        definition: {
          ar: "ما يجب أن يكون: present أو started أو absent.",
          en: "What must be: present, started, or absent.",
        },
      },
      {
        term: "mode",
        termAr: "وضع الصلاحيات",
        definition: {
          ar: "أرقام صلاحيات مثل 0644 و0755.",
          en: "Permission digits such as 0644 and 0755.",
        },
      },
      {
        term: "enabled",
        termAr: "ممكّنة عند الإقلاع",
        definition: {
          ar: "الخدمة تبدأ تلقائيًا مع النظام.",
          en: "Service starts automatically with the system.",
        },
      },
      {
        term: "validate",
        termAr: "التحقق قبل الاعتماد",
        definition: {
          ar: "فحص الإعداد الجديد قبل تطبيقه.",
          en: "Checking new config before applying it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '- name: App files\n  hosts: web\n  gather_facts: false\n  tasks:\n    - name: Ensure app directory\n      ansible.builtin.file:\n        path: /tmp/sanad-app\n        state: directory\n        mode: "0755"',
    quiz: [
      {
        questionAr: "خدمة تعمل الآن لكن لا تبدأ بعد إعادة إقلاع. الناقص؟",
        questionEn: "Service runs now but not after reboot. What is missing?",
        optionsAr: ["enabled: true", "state: present", "mode 0755", "become"],
        optionsEn: ["enabled: true", "state: present", "mode 0755", "become"],
        answer: 0,
        explanationAr: "started للآن وenabled للإقلاع.",
        explanationEn: "started is now; enabled is boot.",
      },
      {
        questionAr: "لماذا present أأمن من latest للحزم؟",
        questionEn: "Why is present safer than latest for packages?",
        optionsAr: [
          "present أسرع دائمًا",
          "لا ترقية مفاجئة عند صدور إصدار جديد",
          "latest لا يعمل",
          "present يثبت الأحدث",
        ],
        optionsEn: [
          "present is always faster",
          "No surprise upgrade when a new version ships",
          "latest does not work",
          "present installs newest",
        ],
        answer: 1,
        explanationAr: "latest يغيّر الإنتاج بتوقيت خارجي.",
        explanationEn: "latest changes production on an external schedule.",
      },
      {
        questionAr: "أفضل وحدة لتعديل سطر Port في sshd_config؟",
        questionEn: "Best module to edit the Port line in sshd_config?",
        optionsAr: [
          "shell مع sed",
          "copy للملف كله دائمًا",
          "lineinfile مع validate",
          "raw",
        ],
        optionsEn: [
          "shell with sed",
          "copy the whole file always",
          "lineinfile with validate",
          "raw",
        ],
        answer: 2,
        explanationAr: "سطر واحد مع فحص قبل الاعتماد.",
        explanationEn: "One line with pre-apply validation.",
      },
      {
        questionAr: 'mode: "0644" بتنصيص لأن؟',
        questionEn: 'mode: "0644" is quoted because?',
        optionsAr: [
          "لإخفائه",
          "لجعله قائمة",
          "شرط في copy فقط",
          "ليبقى نص صلاحيات لا رقمًا ملتبسًا",
        ],
        optionsEn: [
          "To hide it",
          "To make it a list",
          "A copy-only rule",
          "To stay a permission string, not an ambiguous number",
        ],
        answer: 3,
        explanationAr: "التنصيص يحفظ معنى الصلاحيات.",
        explanationEn: "Quoting preserves permission meaning.",
      },
    ],
  },
  {
    slug: "check-mode-diff-tags-limit",
    titleAr: "التشغيل الآمن: فحص وفرق ووسوم وتحديد (Check, Diff, Tags, Limit)",
    titleEn: "Safe runs: check mode, diff, tags, and limit",
    summaryAr:
      "قبل لمس الإنتاج: --check يحاكي، و--diff يعرض الفرق سطرًا سطرًا، و--tags يشغّل جزءًا، و--limit يضيّق الأهداف. أربع أدوات تجعل كل تشغيل محسوبًا.",
    summaryEn:
      "Before touching production: --check simulates, --diff shows line-by-line differences, --tags runs a subset, and --limit narrows targets. Four tools making every run calculated.",
    duration: "70 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html",
    prerequisitesAr: ["playbook بمهام copy وpackage."],
    prerequisitesEn: ["A playbook with copy and package tasks."],
    objectivesAr: [
      "محاكاة تشغيل بـ--check دون تغيير.",
      "قراءة --diff قبل اعتماد ملف إعداد.",
      "تشغيل جزء من playbook بالوسوم.",
      "تضييق الأهداف بـ--limit.",
      "معرفة حدود المحاكاة مع command.",
    ],
    objectivesEn: [
      "Simulate a run with --check and no change.",
      "Read --diff before approving a config file.",
      "Run part of a playbook with tags.",
      "Narrow targets with --limit.",
      "Know simulation limits with command.",
    ],
    explanationAr: [
      "التشغيل الآمن عادة لا مهارة إضافية: كل تغيير إنتاجي يمر بمحاكاة أولًا. وضع الفحص (Check Mode) بـ--check يشغّل المهام دون تطبيق تغييراتها ويخبرك بما كان سيتغير، لأن الوحدات التصريحية تعرف المقارنة.",
      "الفرق (Diff) بـ--diff يعرض سطور الملف قبل وبعد: سطر ناقص بعلامة - وسطر زائد بعلامة +. مراجعة الفرق قبل الاعتماد هي مراجعة الكود نفسها لكن على الخادم الحي. معًا --check --diff هما زر المعاينة الكامل.",
      "الوسوم (Tags) تسمّي مهام لتشغيل جزء فقط: --tags config يشغّل مهام الإعداد دون التثبيت. والتحديد (Limit) بـ--limit web1 يضيّق التنفيذ لمضيف واحد للتجربة قبل التعميم على المجموعة.",
    ],
    explanationEn: [
      "Safe running is a habit, not an extra skill: every production change is simulated first. Check mode with --check runs tasks without applying changes and reports what would change, because declarative modules know how to compare.",
      "Diff with --diff shows file lines before and after: removed lines with -, added with +. Reviewing the diff before applying is code review on the live server. Together --check --diff are the full preview button.",
      "Tags name tasks to run a subset: --tags config runs configuration tasks without installs. Limit with --limit web1 narrows execution to one host to test before rolling to the group.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: محاكاة وفرق حقيقيان",
          en: "Start here: real check and diff",
        },
        paragraphs: {
          ar: [
            "غيّر المنفذ في playbook القالب ثم حاكِ: سترى الفرق دون أن يتغير الملف على القرص. جرّبها على ملف copy بسيط أولًا.",
          ],
          en: [
            "Change the port in the playbook, then simulate: you see the diff while the file on disk stays unchanged. Try it on a simple copy file first.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ansible-playbook site.yml --check --diff",
          explanation: {
            ar: "(1) --check محاكاة بلا تطبيق. --diff عرض سطور قبل/بعد. changed في المحاكاة تعني «كان سيتغير» لا «تغير». تحقق بعدها أن الملف كما هو.",
            en: "(1) --check simulates without applying. --diff shows before/after lines. changed in simulation means would change, not did change. Verify the file is untouched afterwards.",
          },
          expectedOutput:
            "--- before: /home/hatch/.cache/sanad-ans/lab/app.conf\n+++ after: app.conf.j2\n@@ -1,3 +1,3 @@\n # Managed by Ansible\n-listen 8080;\n+listen 9090;\n server_name sanad-web;\nchanged: [localhost]",
        },
      },
      {
        title: {
          ar: "وسوم لتشغيل جزء",
          en: "Tags to run a subset",
        },
        paragraphs: {
          ar: [
            "وسم config على مهام الإعداد وinstall على التثبيت، ثم شغّل ما تحتاجه فقط وقت الحادث أو التعديل الصغير.",
          ],
          en: [
            "Tag config on configuration tasks and install on installs, then run only what you need during an incident or small change.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '    - name: Install nginx\n      ansible.builtin.package:\n        name: nginx\n        state: present\n      tags: [install]\n    - name: Render nginx config\n      ansible.builtin.template:\n        src: nginx.conf.j2\n        dest: /etc/nginx/nginx.conf\n        mode: "0644"\n      tags: [config]',
          explanation: {
            ar: "(5) وسم install لمهمة التثبيت. (11) وسم config لمهمة الإعداد. التشغيل: ansible-playbook site.yml --tags config. و--skip-tags install يتجاوز التثبيت. الوسوم الجيدة قليلة ومعناها واضح.",
            en: "(5) install tag on the install task. (11) config tag on the config task. Run: ansible-playbook site.yml --tags config. --skip-tags install skips installs. Good tags are few and meaningful.",
          },
          expectedOutput:
            "$ ansible-playbook site.yml --tags config --list-tasks\n  tasks:\n      Render nginx config\tTAGS: [config]",
        },
      },
      {
        title: {
          ar: "تحديد مضيف واحد للتجربة",
          en: "Limit to one host to test",
        },
        paragraphs: {
          ar: [
            "قبل تعميم تغيير على مجموعة web كلها، جرّبه على مضيف واحد وراقب، ثم عمّم. هذا هو النشر التدريجي المصغر.",
          ],
          en: [
            "Before rolling a change to all of web, try it on one host, observe, then generalize. This is miniature progressive rollout.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible-playbook site.yml --limit web1 --check --diff\nansible-playbook site.yml --limit web1\nansible-playbook site.yml",
          explanation: {
            ar: "(1) محاكاة على web1 وحده. (2) تنفيذ على web1 ومراقبة. (3) تعميم على المجموعة بعد نجاح التجربة. --limit يقبل نمطًا كاملًا مثل 'web:!web3'.",
            en: "(1) Simulate on web1 alone. (2) Apply on web1 and observe. (3) Roll to the group after success. --limit accepts a full pattern like 'web:!web3'.",
          },
          expectedOutput:
            "PLAY [Web server config] *******************************************************\nTASK [Render config] ***********************************************************\nchanged: [web1]",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أدوات الأمان الأربع",
          en: "The four safety tools",
        },
        headers: {
          ar: ["الأداة", "السؤال الذي تجيب عنه", "مثال"],
          en: ["Tool", "Question it answers", "Example"],
        },
        rows: [
          {
            cellsAr: ["--check", "ماذا سيتغير؟", "محاكاة كاملة"],
            cellsEn: ["--check", "What will change?", "Full simulation"],
          },
          {
            cellsAr: ["--diff", "كيف سيتغير الملف؟", "سطور قبل/بعد"],
            cellsEn: [
              "--diff",
              "How will the file change?",
              "Before/after lines",
            ],
          },
          {
            cellsAr: ["--tags", "أي جزء يعمل؟", "config فقط"],
            cellsEn: ["--tags", "Which part runs?", "config only"],
          },
          {
            cellsAr: ["--limit", "على من يعمل؟", "web1 وحده"],
            cellsEn: ["--limit", "On whom does it run?", "web1 alone"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ثقة عمياء بالمحاكاة",
          en: "Blind trust in simulation",
        },
        body: {
          ar: "command وshell لا يدعمان check غالبًا فيُتخطيان أو يكذبان. الوحدات التصريحية وحدها تحاكي بصدق.",
          en: "command and shell often do not support check, so they skip or misreport. Only declarative modules simulate honestly.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وسوم على كل شيء",
          en: "Tags on everything",
        },
        body: {
          ar: "وسم لكل مهمة يلغي فائدة الوسوم. اجعلها فئات قليلة: install وconfig وrestart.",
          en: "A tag per task defeats tagging. Keep few categories: install, config, restart.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تعميم بلا تجربة مضيف",
          en: "Rolling out without a canary host",
        },
        body: {
          ar: "--limit على مضيف واحد أولًا يكشف الخطأ على نطاق صغير قبل المجموعة كلها.",
          en: "--limit on one host first exposes errors at small scale before the whole group.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "معاينة كاملة",
          en: "Full preview",
        },
        prompt: {
          ar: "غيّر قيمة في playbook وشغّل --check --diff ووثّق أن الملف لم يتغير فعليًا.",
          en: "Change a value in a playbook, run --check --diff, and document the file did not actually change.",
        },
        requirements: {
          ar: ["فرق ظاهر", "تحقق من القرص"],
          en: ["Diff shown", "Disk verified"],
        },
        hint: {
          ar: "cat الملف قبل وبعد.",
          en: "cat the file before and after.",
        },
        solution: {
          language: "bash",
          code: "ansible-playbook site.yml --check --diff\ncat /tmp/sanad-app/app.conf",
          explanation: {
            ar: "المحاكاة تعرض النية دون تنفيذها.",
            en: "Simulation shows intent without executing it.",
          },
        },
      },
      {
        title: {
          ar: "وسم وتحديد",
          en: "Tag and limit",
        },
        prompt: {
          ar: "أضف وسم config لمهمة إعداد وشغّلها وحدها على localhost بـ--tags و--limit.",
          en: "Tag a config task with config and run only it on localhost with --tags and --limit.",
        },
        requirements: {
          ar: ["وسم واحد", "تحديد مضيف"],
          en: ["One tag", "Host limit"],
        },
        hint: {
          ar: "--list-tasks مع الوسم للمعاينة.",
          en: "--list-tasks with the tag to preview.",
        },
        solution: {
          language: "bash",
          code: "ansible-playbook site.yml --tags config --limit localhost --list-tasks",
          explanation: {
            ar: "المعاينة بالوسم والتحديد قبل التنفيذ.",
            en: "Preview by tag and limit before execution.",
          },
        },
      },
    ],
    takeawaysAr: [
      "--check --diff معاينة كاملة قبل الإنتاج.",
      "الوسوم تشغّل جزءًا والتحديد يضيّق الأهداف.",
      "المحاكاة صادقة مع الوحدات التصريحية فقط.",
      "مضيف تجربة واحد قبل تعميم المجموعة.",
    ],
    takeawaysEn: [
      "--check --diff is the full preview before production.",
      "Tags run a subset; limit narrows targets.",
      "Simulation is honest only with declarative modules.",
      "One canary host before group rollout.",
    ],
    glossary: [
      {
        term: "Check mode",
        termAr: "وضع الفحص",
        definition: {
          ar: "محاكاة التشغيل دون تطبيق تغييرات.",
          en: "Simulating a run without applying changes.",
        },
      },
      {
        term: "Diff",
        termAr: "الفرق",
        definition: {
          ar: "سطور الملف قبل التغيير وبعده.",
          en: "File lines before and after a change.",
        },
      },
      {
        term: "Tag",
        termAr: "وسم",
        definition: {
          ar: "اسم فئة لتشغيل جزء من المهام.",
          en: "Category name to run a task subset.",
        },
      },
      {
        term: "Limit",
        termAr: "التحديد",
        definition: {
          ar: "تضييق التنفيذ لمضيفين محددين.",
          en: "Narrowing execution to specific hosts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ansible-playbook site.yml --check --diff\nansible-playbook site.yml --tags config --limit web1",
    quiz: [
      {
        questionAr: "changed ظهرت مع --check. معناها؟",
        questionEn: "changed appeared with --check. Meaning?",
        optionsAr: [
          "كان سيتغير؛ لم يُطبق شيء",
          "تغير فعليًا",
          "فشل الفحص",
          "حُذف الملف",
        ],
        optionsEn: [
          "It would change; nothing was applied",
          "It actually changed",
          "Check failed",
          "File deleted",
        ],
        answer: 0,
        explanationAr: "المحاكاة تعرض النية لا التنفيذ.",
        explanationEn: "Simulation shows intent, not execution.",
      },
      {
        questionAr: "تريد مهام الإعداد فقط دون تثبيت. الأداة؟",
        questionEn: "You want config tasks only, no installs. Tool?",
        optionsAr: [
          "--limit config",
          "--tags config",
          "--diff config",
          "--check config",
        ],
        optionsEn: [
          "--limit config",
          "--tags config",
          "--diff config",
          "--check config",
        ],
        answer: 1,
        explanationAr: "الوسوم تختار جزء المهام.",
        explanationEn: "Tags select a task subset.",
      },
      {
        questionAr: "تجربة تغيير على خادم واحد قبل المجموعة؟",
        questionEn: "Testing a change on one server before the group?",
        optionsAr: [
          "--tags web1",
          "--forks 1 فقط",
          "--limit web1",
          "حذف بقية المخزون",
        ],
        optionsEn: [
          "--tags web1",
          "--forks 1 only",
          "--limit web1",
          "Delete rest of inventory",
        ],
        answer: 2,
        explanationAr: "التحديد يضيّق الأهداف لمضيف التجربة.",
        explanationEn: "Limit narrows targets to the canary host.",
      },
      {
        questionAr: "لماذا محاكاة command غير موثوقة؟",
        questionEn: "Why is simulating command unreliable?",
        optionsAr: [
          "لأنه سريع",
          "لأنه يحتاج وكيلًا",
          "لأنه بلا اسم",
          "لا يعرف الحالة المرغوبة فيُتخطى أو يخمّن",
        ],
        optionsEn: [
          "It is fast",
          "It needs an agent",
          "It has no name",
          "It does not know desired state, so it skips or guesses",
        ],
        answer: 3,
        explanationAr: "المحاكاة تحتاج وحدة تصريحية تقارن.",
        explanationEn: "Simulation needs a declarative module that compares.",
      },
    ],
  },
];
