import type { CourseLesson } from "@/data/course-types";

export const ansibleUnit2Lessons: CourseLesson[] = [
  {
    slug: "variables-register-precedence",
    titleAr: "المتغيرات والتسجيل والأسبقية (Variables, Register, Precedence)",
    titleEn: "Variables, register, and precedence: group_vars and host_vars",
    summaryAr:
      "المتغيرات تجعل playbook واحدًا يخدم بيئات كثيرة: vars داخل اللعبة، وgroup_vars وhost_vars في ملفات، وregister لالتقاط المخرجات، وقواعد أسبقية مبسطة تحسم التعارض.",
    summaryEn:
      "Variables let one playbook serve many environments: vars in the play, group_vars and host_vars files, register to capture output, and simplified precedence rules resolving conflicts.",
    duration: "85 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html",
    prerequisitesAr: ["playbook ووحدات أساسية."],
    prerequisitesEn: ["Playbooks and core modules."],
    objectivesAr: [
      "تعريف متغيرات واستخدامها بـ{{ }}.",
      "تنظيم group_vars وhost_vars.",
      "التقاط مخرجات مهمة بـregister.",
      "شرح أسبقية المتغيرات بترتيب مبسط.",
      "تمرير متغيرات سطر أوامر بـ-e بحذر.",
    ],
    objectivesEn: [
      "Define variables and use them with {{ }}.",
      "Organize group_vars and host_vars.",
      "Capture task output with register.",
      "Explain variable precedence in simplified order.",
      "Pass command-line variables with -e carefully.",
    ],
    explanationAr: [
      "بلا متغيرات تنسخ playbook لكل بيئة وتغيّر المنفذ والاسم يدويًا في كل نسخة. المتغير (Variable) قيمة مسماة تُستخدم بـ{{ app_port }} فيُكتب الإعداد مرة ويتخصص لكل مجموعة ومضيف. القوسان {{ }} من لغة Jinja2 التي سنعمقها في درس القوالب.",
      "أماكن المتغيرات منظمة: vars داخل اللعبة للقيم المحلية، وgroup_vars/web.yml لقيم مجموعة كاملة، وhost_vars/web1.yml لقيم مضيف واحد. هذا الفصل يجعل مراجعة «ما منفذ الإنتاج؟» فتح ملف واحد لا بحثًا في كل شيء.",
      "register يلتقط نتيجة مهمة في متغير: مخرجات أمر أو حالة خدمة، لتستخدمها مهمة لاحقة في شرط أو عرض. وعند تعارض نفس المتغير في مكانين تحسم الأسبقية (Precedence): الأقرب للمضيف والمهمة يغلب الأبعد، و-e من سطر الأوامر يغلب الكل فاستخدمه بحذر.",
    ],
    explanationEn: [
      "Without variables you copy the playbook per environment and hand-edit port and name in each copy. A variable is a named value used as {{ app_port }}, so configuration is written once and specialized per group and host. The {{ }} braces come from Jinja2, deepened in the templates lesson.",
      "Variable locations are organized: vars in the play for local values, group_vars/web.yml for a whole group, host_vars/web1.yml for one host. This separation makes answering what is production's port opening one file, not searching everything.",
      "register captures a task result into a variable — command output or service state — for a later task to use in a condition or display. When the same variable conflicts in two places, precedence decides: closer to host and task beats farther, and -e from the command line beats all, so use it carefully.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: متغيران ورسالة",
          en: "Start here: two variables and a message",
        },
        paragraphs: {
          ar: [
            "أصغر مثال متغيرات يعمل: اسم ومنفذ يُطبعان في رسالة، ثم التقاط مخرجات أمر وعرضها.",
          ],
          en: [
            "The smallest working variables example: a name and port printed in a message, then capturing command output and showing it.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '- name: Variables demo\n  hosts: web\n  gather_facts: false\n  vars:\n    app_name: sanad-web\n    app_port: 8080\n  tasks:\n    - name: Show values\n      ansible.builtin.debug:\n        msg: "{{ app_name }} listens on {{ app_port }}"\n    - name: Capture command output\n      ansible.builtin.command: echo ready\n      register: status_out\n      changed_when: false\n    - name: Print captured output\n      ansible.builtin.debug:\n        var: status_out.stdout',
          explanation: {
            ar: "(4) قسم vars. (5-6) متغير نصي ورقمي. (10) {{ }} تستبدل القيمة داخل النص. (12) أمر بسيط. (13) register يحفظ النتيجة في status_out. (14) قراءة لا تغيّر. (17) var يعرض status_out.stdout وهو نص المخرجات. غيّر app_port وشاهد الرسالة تتغير.",
            en: "(4) The vars section. (5-6) String and number variables. (10) {{ }} substitutes the value into text. (12) A simple command. (13) register saves the result in status_out. (14) Reading changes nothing. (17) var shows status_out.stdout, the output text. Change app_port and watch the message change.",
          },
          expectedOutput:
            '    "msg": "sanad-web listens on 8080"\n    "status_out.stdout": "ready"',
        },
      },
      {
        title: {
          ar: "group_vars وhost_vars",
          en: "group_vars and host_vars",
        },
        paragraphs: {
          ar: [
            "ملفات بجانب المخزون تحمل قيم المجموعة والمضيف. Ansible يقرأها تلقائيًا بالاسم: مجلد group_vars وملف باسم المجموعة.",
          ],
          en: [
            "Files beside the inventory carry group and host values. Ansible reads them automatically by name: a group_vars folder with a file named after the group.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# group_vars/web.yml\napp_port: 8080\napp_env: production\n\n# group_vars/db.yml\napp_port: 5432\n\n# host_vars/web1.yml\napp_port: 8443",
          explanation: {
            ar: "(1) ملف مجموعة web: كل مضيفيها يأخذون 8080. (5) مجموعة db منفذها مختلف بنفس اسم المتغير. (8) ملف مضيف web1 وحده يغلب مجموعته فيأخذ 8443. لا كود يربطها؛ الاسم والمكان هما الربط.",
            en: "(1) web group file: all its hosts get 8080. (5) db group has a different port under the same variable name. (8) web1's host file alone beats its group, taking 8443. No code links them; name and location are the link.",
          },
          expectedOutput:
            "# web2 -> app_port 8080 | web1 -> app_port 8443 | db1 -> app_port 5432",
        },
      },
      {
        title: {
          ar: "أسبقية مبسطة عملية",
          en: "Practical simplified precedence",
        },
        paragraphs: {
          ar: [
            "الأسبقية الكاملة طويلة، لكن العملية منها: قيم الدور الافتراضية أضعف، ثم group_vars، ثم host_vars، ثم vars اللعبة، ثم -e أقوى الكل. صمم على هذا ولا تعتمد على الحالات الحدية.",
          ],
          en: [
            "Full precedence is long, but the practical slice: role defaults weakest, then group_vars, then host_vars, then play vars, then -e strongest of all. Design on this and do not rely on edge cases.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ansible-playbook site.yml -e app_port=9090 --check --diff",
          explanation: {
            ar: "(1) -e app_port=9090 يتغلب على كل تعريف آخر لهذا التشغيل فقط. مفيد للتجربة والطوارئ، وخطر إن أصبح عادة تخفي القيمة الحقيقية عن Git. مع --check --diff ترى أثره قبل الاعتماد.",
            en: "(1) -e app_port=9090 overrides every other definition for this run only. Useful for tests and emergencies, dangerous as a habit hiding the real value from Git. With --check --diff you see its effect before applying.",
          },
          expectedOutput: "-listen 8080;\n+listen 9090;",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أين يعيش المتغير؟",
          en: "Where does a variable live?",
        },
        headers: {
          ar: ["المكان", "النطاق", "مثال"],
          en: ["Location", "Scope", "Example"],
        },
        rows: [
          {
            cellsAr: ["group_vars/web.yml", "مجموعة كاملة", "منفذ الويب"],
            cellsEn: ["group_vars/web.yml", "Whole group", "Web port"],
          },
          {
            cellsAr: ["host_vars/web1.yml", "مضيف واحد", "منفذ خاص"],
            cellsEn: ["host_vars/web1.yml", "One host", "Special port"],
          },
          {
            cellsAr: ["vars في اللعبة", "هذه اللعبة", "اسم التطبيق"],
            cellsEn: ["vars in the play", "This play", "App name"],
          },
          {
            cellsAr: ["-e من سطر الأوامر", "تشغيل واحد", "تجربة مؤقتة"],
            cellsEn: ["-e on command line", "One run", "Temporary test"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متغير بلا تنصيص يبدأ بـ{{",
          en: "Unquoted value starting with {{",
        },
        body: {
          ar: 'قيمة تبدأ بـ{{ تحتاج تنصيصًا في YAML وإلا التبس التفسير. اكتب "{{ app_port }}".',
          en: 'A value starting with {{ needs quoting in YAML or parsing confuses. Write "{{ app_port }}".',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "-e عادة دائمة",
          en: "-e as a permanent habit",
        },
        body: {
          ar: "قيم سطر الأوامر لا تُراجَع ولا تُحفظ. مكان القيمة الدائمة ملف في Git.",
          en: "Command-line values are neither reviewed nor saved. Permanent values belong in a Git file.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "أسماء متغيرات غامضة",
          en: "Cryptic variable names",
        },
        body: {
          ar: "port وحده يلتبس؛ app_port وdb_port واضحان عند البحث والمراجعة.",
          en: "Bare port is ambiguous; app_port and db_port are clear in search and review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بيئتان بملفين",
          en: "Two environments, two files",
        },
        prompt: {
          ar: "أنشئ group_vars لـweb وdb بقيم مختلفة واعرض app_port لكل مجموعة بـdebug.",
          en: "Create group_vars for web and db with different values; show app_port per group with debug.",
        },
        requirements: {
          ar: ["ملفان منفصلان", "عرض موثق"],
          en: ["Two separate files", "Documented display"],
        },
        hint: {
          ar: "debug مع msg فيها {{ app_port }}.",
          en: "debug with msg containing {{ app_port }}.",
        },
        solution: {
          language: "yaml",
          code: "# group_vars/web.yml\napp_port: 8080\n# group_vars/db.yml\napp_port: 5432",
          explanation: {
            ar: "نفس الاسم بقيمتين حسب المجموعة هو جوهر التخصيص.",
            en: "Same name, two values by group is the essence of specialization.",
          },
        },
      },
      {
        title: {
          ar: "التقط واعرض",
          en: "Capture and display",
        },
        prompt: {
          ar: "التقط مخرجات hostname بـregister واعرضها، مع changed_when: false.",
          en: "Capture hostname output with register and display it, with changed_when: false.",
        },
        requirements: {
          ar: ["register", "عرض stdout"],
          en: ["register", "stdout displayed"],
        },
        hint: {
          ar: "var: result.stdout.",
          en: "var: result.stdout.",
        },
        solution: {
          language: "yaml",
          code: "    - name: Capture hostname\n      ansible.builtin.command: hostname\n      register: host_out\n      changed_when: false\n    - name: Show hostname\n      ansible.builtin.debug:\n        var: host_out.stdout",
          explanation: {
            ar: "register جسر بين مهمة تنتج ومهمة تستهلك.",
            en: "register bridges a producing task and a consuming one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتغيرات تخصص playbook واحدًا لبيئات كثيرة.",
      "group_vars للمجموعة وhost_vars للمضيف.",
      "register يلتقط نتيجة مهمة لمهمة لاحقة.",
      "-e أقوى الأسبقية فاستخدمه مؤقتًا فقط.",
    ],
    takeawaysEn: [
      "Variables specialize one playbook for many environments.",
      "group_vars for groups, host_vars for hosts.",
      "register captures a task result for a later task.",
      "-e has strongest precedence; use it only temporarily.",
    ],
    glossary: [
      {
        term: "Variable",
        termAr: "متغير",
        definition: {
          ar: "قيمة مسماة تُستخدم بـ{{ }}.",
          en: "Named value used with {{ }}.",
        },
      },
      {
        term: "register",
        termAr: "التسجيل",
        definition: {
          ar: "حفظ نتيجة مهمة في متغير.",
          en: "Saving a task result into a variable.",
        },
      },
      {
        term: "Precedence",
        termAr: "الأسبقية",
        definition: {
          ar: "قاعدة حسم تعارض نفس المتغير.",
          en: "Rule resolving same-variable conflicts.",
        },
      },
      {
        term: "group_vars",
        termAr: "متغيرات المجموعة",
        definition: {
          ar: "ملفات قيم لكل مجموعة مضيفين.",
          en: "Value files per host group.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '- name: Variables demo\n  hosts: web\n  gather_facts: false\n  vars:\n    app_name: sanad-web\n    app_port: 8080\n  tasks:\n    - name: Show values\n      ansible.builtin.debug:\n        msg: "{{ app_name }} listens on {{ app_port }}"',
    quiz: [
      {
        questionAr:
          "app_port في group_vars/web يساوي 8080 وفي host_vars/web1 يساوي 8443. قيمة web1؟",
        questionEn:
          "app_port is 8080 in group_vars/web and 8443 in host_vars/web1. web1's value?",
        optionsAr: [
          "8443 لأن المضيف أقرب",
          "8080 لأن المجموعة أكبر",
          "خطأ تعارض",
          "مجموعهما",
        ],
        optionsEn: [
          "8443 because host is closer",
          "8080 because group is bigger",
          "Conflict error",
          "Their sum",
        ],
        answer: 0,
        explanationAr: "الأقرب للمضيف يغلب في الأسبقية.",
        explanationEn: "Closer to the host wins precedence.",
      },
      {
        questionAr: "ما فائدة register؟",
        questionEn: "What is register for?",
        optionsAr: [
          "تسجيل الدخول",
          "حفظ نتيجة مهمة لاستخدام لاحق",
          "حذف متغير",
          "تشفير قيمة",
        ],
        optionsEn: [
          "Logging in",
          "Saving a task result for later use",
          "Deleting a variable",
          "Encrypting a value",
        ],
        answer: 1,
        explanationAr: "register جسر بين المهام.",
        explanationEn: "register bridges tasks.",
      },
      {
        questionAr: "أقوى مصدر متغير في تشغيل واحد؟",
        questionEn: "Strongest variable source in one run?",
        optionsAr: [
          "group_vars",
          "قيم الدور الافتراضية",
          "-e من سطر الأوامر",
          "host_vars",
        ],
        optionsEn: [
          "group_vars",
          "Role defaults",
          "-e on the command line",
          "host_vars",
        ],
        answer: 2,
        explanationAr: "-e يتغلب على الكل مؤقتًا.",
        explanationEn: "-e overrides everything temporarily.",
      },
      {
        questionAr: "قيمة YAML تبدأ بـ{{ تحتاج؟",
        questionEn: "A YAML value starting with {{ needs?",
        optionsAr: ["شرطة قبلها", "حذف القوسين", "Tab", "علامات تنصيص"],
        optionsEn: [
          "A dash before it",
          "Removing braces",
          "A tab",
          "Quotation marks",
        ],
        answer: 3,
        explanationAr: "التنصيص يمنع التباس تفسير YAML.",
        explanationEn: "Quoting prevents YAML parsing ambiguity.",
      },
    ],
  },
  {
    slug: "facts-conditionals-when",
    titleAr: "الحقائق والشروط بـwhen (Facts and Conditionals)",
    titleEn: "Facts and conditionals: setup, ansible_facts, and when",
    summaryAr:
      "الحقائق (Facts) معلومات يجمعها Ansible عن كل خادم، والشرط when يجعل المهمة تعمل حيث تناسب فقط: حزمة Debian هنا وحزمة RedHat هناك، من playbook واحد.",
    summaryEn:
      "Facts are information Ansible gathers about each server, and the when condition runs a task only where it fits: a Debian package here, a RedHat package there, from one playbook.",
    duration: "75 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_conditionals.html",
    prerequisitesAr: ["متغيرات وregister."],
    prerequisitesEn: ["Variables and register."],
    objectivesAr: [
      "فهم جمع الحقائق ومتى تعطّله.",
      "قراءة ansible_facts الأساسية.",
      "كتابة شروط when بسيطة ومركبة.",
      "استخدام default لتجنب متغير غير معرّف.",
      "التمييز بين skipping وfailed في المخرجات.",
    ],
    objectivesEn: [
      "Understand fact gathering and when to disable it.",
      "Read essential ansible_facts.",
      "Write simple and compound when conditions.",
      "Use default to avoid undefined variables.",
      "Distinguish skipping from failed in output.",
    ],
    explanationAr: [
      "قبل المهام يجمع Ansible حقائق (Facts) عن كل مضيف: نظام التشغيل وعائلته، العناوين، الذاكرة، المعالجات. هذه مهمة Gathering Facts التي تراها أول التشغيل. تعطيلها بـgather_facts: false يسرّع أمثلة لا تحتاجها، لكن الشروط والقوالب تعتمد عليها غالبًا.",
      "الشرط when يقرر لكل مضيف: نفّذ أو تخطَّ (skipping). تخطي ليس فشلًا؛ هو قرار صحيح أن المهمة لا تناسب هذا الخادم. هكذا يخدم playbook واحد توزيعات وبيئات مختلفة دون نسخ.",
      "الحقائق الحديثة تحت ansible_facts مثل ansible_facts['os_family']، والأسماء القديمة مثل ansible_os_family ما تزال شائعة. اختر أسلوبًا واحدًا في مشروعك والتزمه حتى يبقى البحث واضحًا.",
    ],
    explanationEn: [
      "Before tasks, Ansible gathers facts about each host: operating system and family, addresses, memory, CPUs. That is the Gathering Facts task you see first. Disabling it with gather_facts: false speeds examples that do not need it, but conditions and templates usually depend on it.",
      "The when condition decides per host: run or skip. Skipping is not failure; it is the correct decision that the task does not fit this server. One playbook thus serves different distributions and environments without copies.",
      "Modern facts live under ansible_facts, e.g. ansible_facts['os_family'], while legacy names like ansible_os_family remain common. Pick one style in your project and keep it so searching stays clear.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: شرط على عائلة النظام",
          en: "Start here: condition on OS family",
        },
        paragraphs: {
          ar: [
            "مهمتان متعاكستان: واحدة تعمل على Debian وتتخطى غيره. على localhost سترى واحدة ok والأخرى skipping.",
          ],
          en: [
            "Two opposite tasks: one runs on Debian and skips elsewhere. On localhost you see one ok and the other skipping.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "- name: OS-specific tasks\n  hosts: web\n  tasks:\n    - name: Debian family path\n      ansible.builtin.debug:\n        msg: \"Use apt-based settings\"\n      when: ansible_facts['os_family'] == 'Debian'\n    - name: RedHat family path\n      ansible.builtin.debug:\n        msg: \"Use dnf-based settings\"\n      when: ansible_facts['os_family'] == 'RedHat'",
          explanation: {
            ar: "(3) بلا gather_facts: false فتُجمع الحقائق. (7) when يقارن عائلة النظام بـDebian؛ علامتا == للمقارنة لا = للإسناد. (11) الشرط المعاكس. النتيجة على Debian: الأولى ok والثانية skipping، وPLAY RECAP فيه skipped=1 لا failed.",
            en: "(3) No gather_facts: false, so facts are gathered. (7) when compares OS family to Debian; == compares, = assigns. (11) The opposite condition. On Debian: first ok, second skipping, and PLAY RECAP shows skipped=1, not failed.",
          },
          expectedOutput:
            'TASK [Debian family path] ******************************************************\nok: [localhost] => {\n    "msg": "Use apt-based settings"\n}\nTASK [RedHat family path] ******************************************************\nskipping: [localhost]',
        },
      },
      {
        title: {
          ar: "شروط مركبة وdefault آمن",
          en: "Compound conditions and safe default",
        },
        paragraphs: {
          ar: [
            "and وor يجمعان الشروط، وdefault يحمي من متغير غير معرّف فينهار الشرط بدل التخطي الهادئ.",
          ],
          en: [
            "and/or combine conditions, and default protects against an undefined variable crashing the condition instead of skipping quietly.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "    - name: Production web only\n      ansible.builtin.debug:\n        msg: \"Production web task\"\n      when:\n        - app_env | default('staging') == 'production'\n        - inventory_hostname in groups['web']\n    - name: Large memory note\n      ansible.builtin.debug:\n        msg: \"Plenty of RAM\"\n      when: ansible_facts['memtotal_mb'] | default(0) > 4096",
          explanation: {
            ar: "(4) قائمة شروط تعني AND بينها. (5) default('staging') قيمة احتياطية إن غاب app_env. (6) inventory_hostname اسم المضيف الحالي وgroups خريطة المجموعات. (10) مقارنة ذاكرة برقم مع default رقمي. لاحظ | مرشح Jinja2 يحوّل القيمة.",
            en: "(4) A condition list means AND between them. (5) default('staging') is a fallback if app_env is absent. (6) inventory_hostname is the current host name; groups maps group names. (10) Memory compared to a number with numeric default. The | is a Jinja2 filter transforming the value.",
          },
          expectedOutput:
            "TASK [Production web only] *****************************************************\nskipping: [localhost]",
        },
      },
      {
        title: {
          ar: "حقائق مفيدة يوميًا",
          en: "Daily useful facts",
        },
        paragraphs: {
          ar: [
            "اعرض أهم الحقائق دفعة واحدة لتتعرف أسماءها: النظام والتوزيعة والعنوان والذاكرة.",
          ],
          en: [
            "Display the key facts at once to learn their names: system, distribution, address, memory.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible web -m setup -a 'filter=ansible_distribution*'\nansible web -m setup -a 'filter=ansible_default_ipv4'",
          explanation: {
            ar: "(1) مرشح بنجمة يجلب حقائق التوزيعة وإصدارها. (2) عنوان IPv4 الافتراضي وواجهته. هذه الأسماء نفسها تستخدمها في when والقوالب، فتعلّمها من المخرجات لا من حفظ أعمى.",
            en: "(1) A wildcard filter fetches distribution facts and version. (2) Default IPv4 address and interface. These same names are used in when and templates, so learn them from output, not blind memorization.",
          },
          expectedOutput:
            '        "ansible_distribution": "Ubuntu",\n        "ansible_distribution_version": "24.04"',
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "حقائق أساسية",
          en: "Essential facts",
        },
        headers: {
          ar: ["الحقيقة", "المعنى", "استخدام"],
          en: ["Fact", "Meaning", "Use"],
        },
        rows: [
          {
            cellsAr: ["os_family", "عائلة النظام", "اختيار مدير حزم"],
            cellsEn: ["os_family", "OS family", "Pick package manager"],
          },
          {
            cellsAr: ["distribution", "التوزيعة", "شروط دقيقة"],
            cellsEn: ["distribution", "Distribution", "Precise conditions"],
          },
          {
            cellsAr: ["default_ipv4", "العنوان الرئيسي", "قوالب إعداد"],
            cellsEn: ["default_ipv4", "Main address", "Config templates"],
          },
          {
            cellsAr: ["memtotal_mb", "الذاكرة", "ضبط أحجام"],
            cellsEn: ["memtotal_mb", "Memory", "Size tuning"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شرط على حقيقة معطلة الجمع",
          en: "Condition on facts while gathering disabled",
        },
        body: {
          ar: "gather_facts: false ثم when على ansible_facts يعني متغيرًا غائبًا وانهيارًا. فعّل الجمع أو استخدم default.",
          en: "gather_facts: false then when on ansible_facts means a missing variable and a crash. Enable gathering or use default.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "= بدل ==",
          en: "= instead of ==",
        },
        body: {
          ar: "المقارنة في when بـ==؛ واحدة للإسناد في لغات أخرى وتخطئ هنا.",
          en: "Comparison in when uses ==; single = is assignment elsewhere and errors here.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اعتبار skipping فشلًا",
          en: "Treating skipping as failure",
        },
        body: {
          ar: "التخطي قرار شرطي صحيح. الفشل failed وحده يستدعي التحقيق.",
          en: "Skipping is a correct conditional decision. Only failed needs investigation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مساران لتوزيعتين",
          en: "Two paths for two distributions",
        },
        prompt: {
          ar: "اكتب مهمتي debug بشرطي Debian وRedHat وشغّلهما موثقًا ok وskipping.",
          en: "Write two debug tasks conditioned on Debian and RedHat; run documenting ok and skipping.",
        },
        requirements: {
          ar: ["شرطان متعاكسان", "مخرجات موثقة"],
          en: ["Two opposite conditions", "Documented output"],
        },
        hint: {
          ar: "ansible_facts['os_family'].",
          en: "ansible_facts['os_family'].",
        },
        solution: {
          language: "yaml",
          code: "    - name: Debian path\n      ansible.builtin.debug:\n        msg: \"Debian\"\n      when: ansible_facts['os_family'] == 'Debian'\n    - name: RedHat path\n      ansible.builtin.debug:\n        msg: \"RedHat\"\n      when: ansible_facts['os_family'] == 'RedHat'",
          explanation: {
            ar: "واحدة تعمل والأخرى تتخطى حسب الخادم.",
            en: "One runs and the other skips depending on the server.",
          },
        },
      },
      {
        title: {
          ar: "شرط آمن بغياب متغير",
          en: "Safe condition with missing variable",
        },
        prompt: {
          ar: "اكتب شرطًا على app_env مع default بحيث يتخطى بهدوء إن غاب المتغير.",
          en: "Write a condition on app_env with default so it skips quietly if the variable is absent.",
        },
        requirements: {
          ar: ["default مستخدم", "لا انهيار"],
          en: ["default used", "No crash"],
        },
        hint: {
          ar: "app_env | default('staging').",
          en: "app_env | default('staging').",
        },
        solution: {
          language: "yaml",
          code: "    - name: Production only\n      ansible.builtin.debug:\n        msg: \"Production\"\n      when: app_env | default('staging') == 'production'",
          explanation: {
            ar: "default يحوّل الغياب إلى قيمة آمنة معروفة.",
            en: "default turns absence into a known safe value.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحقائق معلومات الخادم التي يجمعها Ansible أولًا.",
      "when يقرر تنفيذًا أو تخطيًا لكل مضيف.",
      "skipping قرار صحيح لا فشل.",
      "default يحمي الشروط من متغير غائب.",
    ],
    takeawaysEn: [
      "Facts are server information Ansible gathers first.",
      "when decides run or skip per host.",
      "skipping is a correct decision, not failure.",
      "default protects conditions from missing variables.",
    ],
    glossary: [
      {
        term: "Facts",
        termAr: "الحقائق",
        definition: {
          ar: "معلومات النظام والشبكة والذاكرة عن المضيف.",
          en: "System, network, and memory information about a host.",
        },
      },
      {
        term: "when",
        termAr: "الشرط",
        definition: {
          ar: "تعبير يقرر تنفيذ المهمة أو تخطيها.",
          en: "Expression deciding whether a task runs or skips.",
        },
      },
      {
        term: "skipping",
        termAr: "التخطي",
        definition: {
          ar: "عدم تنفيذ مهمة لشرط غير محقق.",
          en: "Not running a task due to an unmet condition.",
        },
      },
      {
        term: "default filter",
        termAr: "مرشح القيمة الاحتياطية",
        definition: {
          ar: "قيمة بديلة عند غياب المتغير.",
          en: "Fallback value when a variable is absent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "- name: OS-specific tasks\n  hosts: web\n  tasks:\n    - name: Debian family path\n      ansible.builtin.debug:\n        msg: \"Use apt-based settings\"\n      when: ansible_facts['os_family'] == 'Debian'",
    quiz: [
      {
        questionAr: "skipping في المخرجات تعني؟",
        questionEn: "skipping in output means?",
        optionsAr: [
          "شرط المهمة غير محقق على هذا المضيف",
          "فشل الاتصال",
          "خطأ YAML",
          "حذف المهمة",
        ],
        optionsEn: [
          "The task condition is unmet on this host",
          "Connection failure",
          "YAML error",
          "Task deleted",
        ],
        answer: 0,
        explanationAr: "التخطي قرار شرطي صحيح.",
        explanationEn: "Skipping is a correct conditional decision.",
      },
      {
        questionAr: "gather_facts: false ثم شرط على os_family. النتيجة غالبًا؟",
        questionEn:
          "gather_facts: false then a condition on os_family. Likely result?",
        optionsAr: [
          "يعمل دائمًا",
          "انهيار لمتغير غائب ما لم يوجد default",
          "يتخطى بهدوء دائمًا",
          "يجمع الحقائق سرًا",
        ],
        optionsEn: [
          "Always works",
          "Crash on missing variable unless default is used",
          "Always skips quietly",
          "Gathers facts secretly",
        ],
        answer: 1,
        explanationAr: "لا حقائق مجمعة يعني لا قيمة للشرط.",
        explanationEn: "No gathered facts means no value for the condition.",
      },
      {
        questionAr: "قائمة شروط تحت when تعني؟",
        questionEn: "A list of conditions under when means?",
        optionsAr: [
          "OR: واحد يكفي",
          "أول شرط فقط",
          "AND: كلها يجب أن تتحقق",
          "تجاهل البقية",
        ],
        optionsEn: [
          "OR: one suffices",
          "First condition only",
          "AND: all must hold",
          "Ignore the rest",
        ],
        answer: 2,
        explanationAr: "قائمة when تجمع بـAND.",
        explanationEn: "A when list combines with AND.",
      },
      {
        questionAr: "أداة حماية شرط من متغير غائب؟",
        questionEn: "Tool protecting a condition from a missing variable?",
        optionsAr: ["become", "tags", "limit", "مرشح default"],
        optionsEn: ["become", "tags", "limit", "The default filter"],
        answer: 3,
        explanationAr: "default يعطي قيمة احتياطية آمنة.",
        explanationEn: "default supplies a safe fallback.",
      },
    ],
  },
  {
    slug: "loops-blocks-error-handling",
    titleAr: "الحلقات والكتل ومعالجة الأخطاء (Loops, Blocks, Errors)",
    titleEn: "Loops, blocks, and error handling: loop, rescue, failed_when",
    summaryAr:
      "loop يكرر مهمة على قائمة، وblock يجمع مهام بشرط واحد، وrescue/always يعالجان الفشل بنظافة، وfailed_when وchanged_when يجعلان تقارير الأوامر صادقة.",
    summaryEn:
      "loop repeats a task over a list, block groups tasks under one condition, rescue/always handle failure cleanly, and failed_when/changed_when make command reports honest.",
    duration: "85 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_loops.html",
    prerequisitesAr: ["متغيرات وشروط when."],
    prerequisitesEn: ["Variables and when conditions."],
    objectivesAr: [
      "تكرار مهمة بـloop على قائمة وقواميس.",
      "استخدام loop_control للعناوين الواضحة.",
      "تجميع مهام بـblock وشرط مشترك.",
      "معالجة فشل بـrescue وalways.",
      "ضبط failed_when وchanged_when وuntil.",
    ],
    objectivesEn: [
      "Repeat a task with loop over lists and dictionaries.",
      "Use loop_control for clear labels.",
      "Group tasks with block and a shared condition.",
      "Handle failure with rescue and always.",
      "Tune failed_when, changed_when, and until.",
    ],
    explanationAr: [
      "إنشاء خمسة مستخدمين بخمس مهام نسخ ولصق خطأ صيانة. loop يكرر مهمة واحدة على عناصر قائمة، وكل عنصر يصل في المتغير item. القائمة قد تكون أسماء بسيطة أو قواميس كاملة بخصائص لكل عنصر.",
      "الكتلة (Block) تجمع مهام تحت شرط أو become واحد، وتفتح باب معالجة الأخطاء: block للعمل، وrescue عند الفشل للتراجع أو التنبيه، وalways لما يجب أن يحدث دائمًا كتنظيف أو تقرير. هذا هو try/except/finally بلغة Ansible.",
      "الأوامر الخام لا تعرف معنى نجاحها: failed_when يعرّف الفشل الحقيقي من المخرجات، وchanged_when يعرّف التغيير الحقيقي، وuntil يعيد المحاولة حتى يتحقق شرط كجاهزية خدمة. بها تصبح تقارير command صادقة كالوحدات المتخصصة.",
    ],
    explanationEn: [
      "Creating five users with five copy-pasted tasks is a maintenance error. loop repeats one task over list items, each arriving in the item variable. The list may hold simple names or full dictionaries with per-item properties.",
      "A block groups tasks under one condition or become, and opens error handling: block for the work, rescue on failure for rollback or alerting, always for what must happen regardless, like cleanup or reporting. This is try/except/finally in Ansible language.",
      "Raw commands do not know their own success meaning: failed_when defines real failure from output, changed_when defines real change, and until retries until a condition holds, like service readiness. With these, command reports become as honest as specialized modules.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: حلقة تحية",
          en: "Start here: a greeting loop",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسماء ومهمة واحدة. لاحظ item يتغير كل تكرار والمخرجات تسمي كل عنصر.",
          ],
          en: [
            "Three names, one task. Notice item changing each iteration and output naming each element.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '- name: Loop demo\n  hosts: web\n  gather_facts: false\n  vars:\n    users: [sara, omar, lina]\n  tasks:\n    - name: Greet each user\n      ansible.builtin.debug:\n        msg: "Hello {{ item }}"\n      loop: "{{ users }}"',
          explanation: {
            ar: "(5) قائمة أسماء في متغير. (9) item العنصر الحالي. (10) loop يكرر المهمة على القائمة. المخرجات ثلاث رسائل منفصلة، وفشل عنصر لا يلغي نجاح غيره في التقرير.",
            en: "(5) A name list in a variable. (9) item is the current element. (10) loop repeats the task over the list. Output is three separate messages, and one item failing does not erase others' success in the report.",
          },
          expectedOutput:
            'ok: [localhost] => (item=sara) => {\n    "msg": "Hello sara"\n}\nok: [localhost] => (item=omar) => {\n    "msg": "Hello omar"\n}\nok: [localhost] => (item=lina) => {\n    "msg": "Hello lina"\n}',
        },
      },
      {
        title: {
          ar: "حلقة قواميس بعناوين واضحة",
          en: "Dictionary loop with clear labels",
        },
        paragraphs: {
          ar: [
            "كل عنصر قاموس بخصائصه، وloop_control.label يعرض اسمًا بشريًا بدل القاموس كله في المخرجات.",
          ],
          en: [
            "Each item is a dictionary with properties, and loop_control.label shows a human name instead of the whole dictionary in output.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '    - name: Ensure users\n      ansible.builtin.user:\n        name: "{{ item.name }}"\n        shell: "{{ item.shell }}"\n        state: present\n      loop:\n        - { name: sara, shell: /bin/bash }\n        - { name: deploy, shell: /usr/sbin/nologin }\n      loop_control:\n        label: "{{ item.name }}"\n      become: true',
          explanation: {
            ar: "(3-4) item.name وitem.shell من قاموس العنصر. (7-8) قائمة قواميس مضغوطة. (10) label يعرض الاسم فقط في المخرجات. النتيجة مستخدم بشري بصدفة وحساب خدمة بلا دخول، بمهمة واحدة.",
            en: "(3-4) item.name and item.shell from the item dictionary. (7-8) A compact dictionary list. (10) label shows only the name in output. Result: a human user with shell and a service account without login, in one task.",
          },
          expectedOutput:
            "ok: [web1] => (item=sara)\nok: [web1] => (item=deploy)",
        },
      },
      {
        title: {
          ar: "كتلة بإنقاذ وتنظيف دائم",
          en: "Block with rescue and always",
        },
        paragraphs: {
          ar: [
            "عمل قد يفشل، وإنقاذ يبلّغ، وتنظيف يحدث في الحالتين. جرّبها بمهمة تفشل عمدًا لترى المسار.",
          ],
          en: [
            "Work that may fail, rescue that reports, cleanup that happens either way. Try it with a deliberately failing task to see the path.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '    - name: Deploy with safety net\n      block:\n        - name: Run deployment step\n          ansible.builtin.command: /opt/app/deploy.sh\n          register: deploy_out\n          changed_when: "\'deployed\' in deploy_out.stdout"\n      rescue:\n        - name: Report failure\n          ansible.builtin.debug:\n            msg: "Deployment failed; investigate before retry"\n      always:\n        - name: Always report status\n          ansible.builtin.debug:\n            msg: "Deploy attempt finished"',
          explanation: {
            ar: "(2) block قسم العمل. (4) أمر النشر. (6) changed_when يجعل التغيير مشروطًا بكلمة في المخرجات. (7) rescue يعمل عند فشل أي مهمة في block. (11) always يعمل دائمًا نجاحًا أو فشلًا. بلا rescue كان الفشل سيوقف اللعبة كلها.",
            en: "(2) block is the work section. (4) The deploy command. (6) changed_when ties change to a word in output. (7) rescue runs if any block task fails. (11) always runs regardless of success or failure. Without rescue, failure would stop the whole play.",
          },
          expectedOutput:
            'TASK [Always report status] ****************************************************\nok: [web1] => {\n    "msg": "Deploy attempt finished"\n}',
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أدوات التحكم في التنفيذ",
          en: "Execution control tools",
        },
        headers: {
          ar: ["الأداة", "المعنى", "مثال"],
          en: ["Tool", "Meaning", "Example"],
        },
        rows: [
          {
            cellsAr: ["loop", "تكرار على قائمة", "مستخدمون وحزم"],
            cellsEn: ["loop", "Repeat over a list", "Users and packages"],
          },
          {
            cellsAr: ["block/rescue", "عمل وإنقاذ عند فشل", "نشر آمن"],
            cellsEn: ["block/rescue", "Work and failure rescue", "Safe deploy"],
          },
          {
            cellsAr: ["always", "يحدث دائمًا", "تنظيف وتقرير"],
            cellsEn: ["always", "Always runs", "Cleanup and report"],
          },
          {
            cellsAr: ["until", "إعادة حتى شرط", "جاهزية خدمة"],
            cellsEn: ["until", "Retry until condition", "Service readiness"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "note",
        title: {
          ar: "with_items القديمة",
          en: "Legacy with_items",
        },
        body: {
          ar: "الصيغة القديمة تعمل لكن loop هي الحديثة الموحدة. اكتب loop في كل جديد.",
          en: "The old syntax works but loop is the modern unified form. Write loop in all new code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ignore_errors لإخفاء الفشل",
          en: "ignore_errors to hide failure",
        },
        body: {
          ar: "تجاهل الخطأ بلا rescue يخفي كسرًا حقيقيًا. عالج بـrescue أو failed_when دقيق.",
          en: "Ignoring errors without rescue hides real breakage. Handle with rescue or precise failed_when.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حلقة على نص بدل قائمة",
          en: "Looping over a string instead of a list",
        },
        body: {
          ar: "loop على نص يكرر على حروفه. تأكد أن المتغير قائمة بأقواس أو بنية YAML.",
          en: "Looping a string iterates its characters. Ensure the variable is a list.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حزم بحلقة واحدة",
          en: "Packages in one loop",
        },
        prompt: {
          ar: "ثبّت ثلاث حزم بمهمة package واحدة وحلقة، مع label واضح.",
          en: "Install three packages with one package task and a loop, with a clear label.",
        },
        requirements: {
          ar: ["loop على قائمة", "become مضبوط"],
          en: ["loop over a list", "become set"],
        },
        hint: {
          ar: 'name: "{{ item }}" داخل package.',
          en: 'name: "{{ item }}" inside package.',
        },
        solution: {
          language: "yaml",
          code: '    - name: Install tools\n      ansible.builtin.package:\n        name: "{{ item }}"\n        state: present\n      loop: [htop, curl, jq]\n      become: true',
          explanation: {
            ar: "مهمة واحدة لقائمة حزم قابلة للنمو بسطر.",
            en: "One task for a package list that grows by one line.",
          },
        },
      },
      {
        title: {
          ar: "انتظار جاهزية",
          en: "Wait for readiness",
        },
        prompt: {
          ar: "أعد فحص منفذ خدمة بـuntil حتى يستجيب، بحد محاولات واضح.",
          en: "Retry a service port check with until it responds, with a clear attempt limit.",
        },
        requirements: {
          ar: ["until وretries", "delay معقول"],
          en: ["until and retries", "Sensible delay"],
        },
        hint: {
          ar: "register ثم until على rc.",
          en: "register, then until on rc.",
        },
        solution: {
          language: "yaml",
          code: "    - name: Wait for app port\n      ansible.builtin.command: nc -z localhost 8080\n      register: port_check\n      until: port_check.rc == 0\n      retries: 10\n      delay: 3\n      changed_when: false",
          explanation: {
            ar: "الانتظار المشروط أصدق من sleep ثابت.",
            en: "Conditional waiting is honester than a fixed sleep.",
          },
        },
      },
    ],
    takeawaysAr: [
      "loop يكرر مهمة على قائمة وitem هو العنصر.",
      "block/rescue/always معالجة أخطاء منظمة.",
      "changed_when وfailed_when يصدّقان تقارير الأوامر.",
      "until انتظار مشروط لا نوم أعمى.",
    ],
    takeawaysEn: [
      "loop repeats a task over a list; item is the element.",
      "block/rescue/always is structured error handling.",
      "changed_when and failed_when make command reports honest.",
      "until is conditional waiting, not blind sleep.",
    ],
    glossary: [
      {
        term: "loop",
        termAr: "الحلقة",
        definition: {
          ar: "تكرار مهمة على عناصر قائمة.",
          en: "Repeating a task over list items.",
        },
      },
      {
        term: "block",
        termAr: "الكتلة",
        definition: {
          ar: "تجميع مهام بشرط أو معالجة مشتركة.",
          en: "Grouping tasks under shared condition or handling.",
        },
      },
      {
        term: "rescue",
        termAr: "الإنقاذ",
        definition: {
          ar: "مهام تعمل عند فشل الكتلة.",
          en: "Tasks running when the block fails.",
        },
      },
      {
        term: "until",
        termAr: "حتى يتحقق",
        definition: {
          ar: "إعادة محاولة حتى شرط نجاح.",
          en: "Retrying until a success condition holds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '- name: Loop demo\n  hosts: web\n  gather_facts: false\n  vars:\n    users: [sara, omar, lina]\n  tasks:\n    - name: Greet each user\n      ansible.builtin.debug:\n        msg: "Hello {{ item }}"\n      loop: "{{ users }}"',
    quiz: [
      {
        questionAr: "داخل loop، ما item؟",
        questionEn: "Inside loop, what is item?",
        optionsAr: [
          "العنصر الحالي من القائمة",
          "اسم المضيف",
          "كل القائمة",
          "رقم المحاولة",
        ],
        optionsEn: [
          "The current list element",
          "Host name",
          "The whole list",
          "Attempt number",
        ],
        answer: 0,
        explanationAr: "item يتغير مع كل تكرار.",
        explanationEn: "item changes each iteration.",
      },
      {
        questionAr: "متى يعمل قسم always؟",
        questionEn: "When does the always section run?",
        optionsAr: [
          "عند الفشل فقط",
          "دائمًا، نجاحًا أو فشلًا",
          "عند النجاح فقط",
          "أبدًا مع rescue",
        ],
        optionsEn: [
          "Only on failure",
          "Always, success or failure",
          "Only on success",
          "Never with rescue",
        ],
        answer: 1,
        explanationAr: "always للتنظيف والتقرير المضمون.",
        explanationEn: "always is for guaranteed cleanup and reporting.",
      },
      {
        questionAr: "أمر قراءة يظهر changed دائمًا. الإصلاح؟",
        questionEn: "A read command always shows changed. Fix?",
        optionsAr: ["ignore_errors", "become", "changed_when: false", "tags"],
        optionsEn: ["ignore_errors", "become", "changed_when: false", "tags"],
        answer: 2,
        explanationAr: "القراءة لا تغيّر فيجب إعلان ذلك.",
        explanationEn: "Reading changes nothing; declare it.",
      },
      {
        questionAr: "انتظار جاهزية خدمة بأصدق طريقة؟",
        questionEn: "Honest way to wait for service readiness?",
        optionsAr: [
          "sleep 60 ثابت",
          "ignore_errors",
          "إعادة تشغيل الخادم",
          "until مع retries وdelay",
        ],
        optionsEn: [
          "Fixed sleep 60",
          "ignore_errors",
          "Reboot the server",
          "until with retries and delay",
        ],
        answer: 3,
        explanationAr: "الشرط يقرر الجاهزية لا المؤقت.",
        explanationEn: "The condition decides readiness, not a timer.",
      },
    ],
  },
  {
    slug: "jinja2-templates-filters",
    titleAr: "القوالب Jinja2 والمرشحات (Templates and Filters)",
    titleEn: "Jinja2 templates and filters: rendering config files",
    summaryAr:
      "القالب (Template) ملف إعداد فيه فراغات تُملأ بمتغيرات كل خادم: وحدة template ترندر Jinja2 بمرشحات وشروط وحلقات، فتخرج نسخة صحيحة لكل بيئة من مصدر واحد.",
    summaryEn:
      "A template is a config file with blanks filled by each server's variables: the template module renders Jinja2 with filters, conditions, and loops, producing a correct copy per environment from one source.",
    duration: "85 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_templating.html",
    prerequisitesAr: ["متغيرات وحقائق وشروط."],
    prerequisitesEn: ["Variables, facts, and conditions."],
    objectivesAr: [
      "كتابة قالب .j2 بمتغيرات.",
      "رندرة قالب بوحدة template وصلاحيات.",
      "استخدام مرشحات default وupper وjoin.",
      "شروط وحلقات داخل القالب.",
      "التحقق من ملف مرندر قبل اعتماده.",
    ],
    objectivesEn: [
      "Write a .j2 template with variables.",
      "Render a template with the template module and permissions.",
      "Use default, upper, and join filters.",
      "Conditions and loops inside templates.",
      "Validate a rendered file before applying.",
    ],
    explanationAr: [
      "ملف إعداد nginx يختلف بين الخوادم في المنفذ والاسم فقط، وبقية الأسطر ثابتة. نسخ الملف لكل خادم يعني تعديلًا في أماكن كثيرة. القالب (Template) ملف واحد بفراغات {{ }} تُملأ من متغيرات كل مضيف وقت الرندرة (Rendering).",
      "لغة القوالب Jinja2: {{ }} لطباعة قيمة، و{% %} لمنطق شرط وحلقة، و| مرشح (Filter) يحوّل القيمة مثل default وupper وjoin. وحدة template ترندر الملف على عقدة التحكم ثم ترسله للهدف بصلاحيات محددة، وتقارنه بالموجود فلا تغيّر إلا عند اختلاف حقيقي.",
      "القالب الجيد يبدأ بتعليق Managed by Ansible يحذر من التعديل اليدوي، لأن أي تعديل على الخادم سيُستبدل في التشغيل التالي. وvalidate يفحص الملف المرندر بأداة الخدمة نفسها قبل اعتماده، فلا يصل إعداد مكسور للإنتاج.",
    ],
    explanationEn: [
      "An nginx config differs between servers only in port and name; the rest is constant. Copying the file per server means editing many places. A template is one file with {{ }} blanks filled from each host's variables at rendering time.",
      "The template language is Jinja2: {{ }} prints a value, {% %} holds condition and loop logic, and | is a filter transforming values like default, upper, and join. The template module renders on the control node, sends to the target with set permissions, and compares with the existing file, changing only on real difference.",
      "A good template starts with a Managed by Ansible comment warning against hand edits, because any server-side edit is replaced next run. validate checks the rendered file with the service's own tool before applying, so broken config never reaches production.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: قالب من سطرين",
          en: "Start here: a two-line template",
        },
        paragraphs: {
          ar: [
            "قالب app.conf.j2 ومهمة ترندره. غيّر app_port في المتغيرات وشاهد الملف الناتج يتغير معه.",
          ],
          en: [
            "An app.conf.j2 template and a task rendering it. Change app_port in variables and watch the output file change with it.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# templates/app.conf.j2\n# Managed by Ansible\nlisten {{ app_port }};\nserver_name {{ app_name }};\n\n# site.yml task\n    - name: Render config\n      ansible.builtin.template:\n        src: app.conf.j2\n        dest: /tmp/sanad-app/app.conf\n        mode: "0644"',
          explanation: {
            ar: "(2) تعليق تحذير من التعديل اليدوي. (3) {{ app_port }} فراغ يُملأ برقم المنفذ. (4) اسم الخادم من متغير. (7) مهمة الرندرة. (8) template ترندر وترسل. (9) src قالب في مجلد templates. (10) dest الوجهة على الهدف. (11) صلاحيات الملف الناتج.",
            en: "(2) Warning comment against hand edits. (3) {{ app_port }} blank filled with the port number. (4) Server name from a variable. (7) Render task. (8) template renders and sends. (9) src is the template in templates folder. (10) dest is the target path. (11) Output file permissions.",
          },
          expectedOutput:
            "# Managed by Ansible\nlisten 8080;\nserver_name sanad-web;",
        },
      },
      {
        title: {
          ar: "مرشحات وشروط وحلقات في القالب",
          en: "Filters, conditions, and loops in templates",
        },
        paragraphs: {
          ar: [
            "قالب أغنى: قيمة احتياطية، وقسم TLS شرطي، وقائمة خوادم خلفية بحلقة. هذا شكل ملفات الإنتاج الحقيقية.",
          ],
          en: [
            "A richer template: fallback value, conditional TLS section, and a backend server list via loop. This is the shape of real production files.",
          ],
        },
        code: {
          language: "jinja2",
          snippet:
            "# Managed by Ansible\nworker_processes {{ worker_count | default(2) }};\n{% if tls_enabled | default(false) %}\nssl_certificate /etc/ssl/{{ app_name }}.crt;\n{% endif %}\nupstream backend {\n{% for host in groups['web'] %}\n    server {{ host }}:{{ app_port }};\n{% endfor %}\n}",
          explanation: {
            ar: "(2) default(2) إن غاب worker_count. (3) {% if %} شرط Jinja2 لا يظهر في الناتج. (5) endif يغلق الشرط. (7) for يكرر على مضيفي مجموعة web. (8) سطر لكل مضيف. (9) endfor يغلق الحلقة. الناتج ملف نظيف بلا أي أثر لعلامات القالب.",
            en: "(2) default(2) if worker_count is absent. (3) {% if %} is Jinja2 logic not shown in output. (5) endif closes the condition. (7) for loops over web group hosts. (8) One line per host. (9) endfor closes the loop. Output is a clean file with no template marks left.",
          },
          expectedOutput:
            "# Managed by Ansible\nworker_processes 2;\nupstream backend {\n    server localhost:8080;\n}",
        },
      },
      {
        title: {
          ar: "تحقق قبل الاعتماد وإشعار إعادة تشغيل",
          en: "Validate before applying and notify restart",
        },
        paragraphs: {
          ar: [
            "validate يفحص nginx نفسه للملف المرندر، وnotify يطلب إعادة تشغيل عند التغيير فقط — موضوع الدرس التالي.",
          ],
          en: [
            "validate lets nginx itself check the rendered file, and notify requests a restart only on change — next lesson's topic.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "    - name: Render nginx config\n      ansible.builtin.template:\n        src: nginx.conf.j2\n        dest: /etc/nginx/nginx.conf\n        mode: \"0644\"\n        validate: 'nginx -t -c %s'\n      notify: Restart nginx\n      become: true",
          explanation: {
            ar: "(6) validate يشغّل nginx -t على الملف المرندر المؤقت %s؛ إن فشل لا يُعتمد ولا يتغير الخادم. (7) notify يعلّم معالج إعادة التشغيل إن تغير الملف فعلًا. الجمع بينهما نمط إنتاجي ذهبي.",
            en: "(6) validate runs nginx -t on the temporary rendered file %s; on failure nothing is applied and the server is unchanged. (7) notify flags the restart handler only if the file actually changed. Together they are a golden production pattern.",
          },
          expectedOutput:
            "TASK [Render nginx config] *****************************************************\nchanged: [web1]",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "علامات Jinja2 الثلاث",
          en: "The three Jinja2 marks",
        },
        headers: {
          ar: ["العلامة", "المعنى", "مثال"],
          en: ["Mark", "Meaning", "Example"],
        },
        rows: [
          {
            cellsAr: ["{{ }}", "طباعة قيمة", "{{ app_port }}"],
            cellsEn: ["{{ }}", "Print a value", "{{ app_port }}"],
          },
          {
            cellsAr: ["{% %}", "منطق شرط/حلقة", "{% if tls %}...{% endif %}"],
            cellsEn: [
              "{% %}",
              "Condition/loop logic",
              "{% if tls %}...{% endif %}",
            ],
          },
          {
            cellsAr: ["| filter", "تحويل قيمة", "{{ name | upper }}"],
            cellsEn: ["| filter", "Transform a value", "{{ name | upper }}"],
          },
          {
            cellsAr: ["{# #}", "تعليق قالب", "لا يظهر في الناتج"],
            cellsEn: ["{# #}", "Template comment", "Not in output"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل الملف المرندر يدويًا",
          en: "Hand-editing the rendered file",
        },
        body: {
          ar: "التشغيل التالي يستبدله بالقالب. عدّل القالب أو المتغيرات في Git دائمًا.",
          en: "The next run replaces it from the template. Always edit the template or variables in Git.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "متغير غائب في قالب",
          en: "Missing variable in a template",
        },
        body: {
          ar: "الرندرة تنهار بخطأ واضح. default للقيم الاختيارية، وتعريف صريح للإلزامية.",
          en: "Rendering crashes with a clear error. default for optional values, explicit definition for required ones.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "منطق معقد داخل القالب",
          en: "Complex logic inside the template",
        },
        body: {
          ar: "القالب يعرض البيانات لا يحسبها. احسب في المتغيرات واترك القالب مقروءًا.",
          en: "Templates display data, not compute it. Compute in variables and keep the template readable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قالب ببيئتين",
          en: "Template, two environments",
        },
        prompt: {
          ar: "اكتب قالبًا بمنفذ واسم وبيئة، ورندره بقيمتين مختلفتين موثقًا الناتجين.",
          en: "Write a template with port, name, and environment; render with two value sets documenting both outputs.",
        },
        requirements: {
          ar: ["قالب .j2", "ناتجان موثقان"],
          en: [".j2 template", "Two documented outputs"],
        },
        hint: {
          ar: "غيّر vars بين التشغيلين أو استخدم -e.",
          en: "Change vars between runs or use -e.",
        },
        solution: {
          language: "jinja2",
          code: "# Managed by Ansible\nenv={{ app_env }}\nlisten {{ app_port }};\nserver_name {{ app_name }};",
          explanation: {
            ar: "مصدر واحد وناتجان صحيحان لكل بيئة.",
            en: "One source, two correct outputs per environment.",
          },
        },
      },
      {
        title: {
          ar: "قائمة خوادم بحلقة",
          en: "Server list by loop",
        },
        prompt: {
          ar: "اكتب قالبًا يولّد سطر server لكل مضيف في مجموعة web.",
          en: "Write a template generating a server line per host in the web group.",
        },
        requirements: {
          ar: ["for على groups", "ناتج نظيف"],
          en: ["for over groups", "Clean output"],
        },
        hint: {
          ar: "groups['web'] قائمة أسماء المضيفين.",
          en: "groups['web'] is the host name list.",
        },
        solution: {
          language: "jinja2",
          code: "upstream backend {\n{% for host in groups['web'] %}\n    server {{ host }}:{{ app_port }};\n{% endfor %}\n}",
          explanation: {
            ar: "إضافة مضيف للمخزون تحدّث الإعداد تلقائيًا.",
            en: "Adding a host to inventory updates config automatically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القالب مصدر واحد يرندر نسخة صحيحة لكل خادم.",
      "{{ }} قيمة و{% %} منطق و| مرشح.",
      "Managed by Ansible تحذير من التعديل اليدوي.",
      "validate يفحص الناتج قبل اعتماده.",
    ],
    takeawaysEn: [
      "One template renders a correct copy per server.",
      "{{ }} value, {% %} logic, | filter.",
      "Managed by Ansible warns against hand edits.",
      "validate checks output before applying.",
    ],
    glossary: [
      {
        term: "Template",
        termAr: "القالب",
        definition: {
          ar: "ملف بفراغات تُملأ بمتغيرات كل مضيف.",
          en: "File with blanks filled by each host's variables.",
        },
      },
      {
        term: "Jinja2",
        termAr: "Jinja2",
        definition: {
          ar: "لغة القوالب في Ansible.",
          en: "Ansible's templating language.",
        },
      },
      {
        term: "Filter",
        termAr: "المرشح",
        definition: {
          ar: "تحويل قيمة بعد علامة |.",
          en: "Value transformation after the | mark.",
        },
      },
      {
        term: "Rendering",
        termAr: "الرندرة",
        definition: {
          ar: "تحويل القالب ومتغيراته إلى ملف نهائي.",
          en: "Turning template plus variables into a final file.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# templates/app.conf.j2\n# Managed by Ansible\nlisten {{ app_port }};\nserver_name {{ app_name }};",
    quiz: [
      {
        questionAr: "علامة طباعة قيمة في Jinja2؟",
        questionEn: "Mark for printing a value in Jinja2?",
        optionsAr: ["{{ }}", "{% %}", "{# #}", "[[ ]]"],
        optionsEn: ["{{ }}", "{% %}", "{# #}", "[[ ]]"],
        answer: 0,
        explanationAr: "{{ }} تطبع القيمة في الناتج.",
        explanationEn: "{{ }} prints the value into output.",
      },
      {
        questionAr: "عدّل مهندس ملفًا مرندرًا على الخادم. ماذا يحدث لاحقًا؟",
        questionEn:
          "An engineer hand-edited a rendered file on the server. What happens later?",
        optionsAr: [
          "يبقى للأبد",
          "التشغيل التالي يستبدله من القالب",
          "يدمجه Ansible تلقائيًا",
          "يتوقف Ansible",
        ],
        optionsEn: [
          "It stays forever",
          "Next run replaces it from the template",
          "Ansible merges it automatically",
          "Ansible stops",
        ],
        answer: 1,
        explanationAr: "القالب في Git هو مصدر الحقيقة.",
        explanationEn: "The template in Git is the source of truth.",
      },
      {
        questionAr: "validate في template يفعل ماذا؟",
        questionEn: "validate in template does what?",
        optionsAr: [
          "يشفر الملف",
          "يحذف القديم",
          "يفحص الملف المرندر قبل اعتماده",
          "يرندر مرتين",
        ],
        optionsEn: [
          "Encrypts the file",
          "Deletes the old one",
          "Checks the rendered file before applying",
          "Renders twice",
        ],
        answer: 2,
        explanationAr: "فحص بأداة الخدمة قبل لمس الإنتاج.",
        explanationEn:
          "Checked by the service's own tool before touching production.",
      },
      {
        questionAr: "مرشح default(2) يعني؟",
        questionEn: "Filter default(2) means?",
        optionsAr: [
          "اضرب في 2",
          "كرر مرتين",
          "اجعلها نصًا",
          "استخدم 2 إن غابت القيمة",
        ],
        optionsEn: [
          "Multiply by 2",
          "Repeat twice",
          "Make it a string",
          "Use 2 if the value is absent",
        ],
        answer: 3,
        explanationAr: "default قيمة احتياطية عند الغياب.",
        explanationEn: "default is a fallback when absent.",
      },
    ],
  },
  {
    slug: "handlers-notify-restarts",
    titleAr: "المعالجات والإشعار (Handlers and Notify)",
    titleEn: "Handlers and notify: restarting services only on change",
    summaryAr:
      "المعالج (Handler) مهمة تعمل مرة واحدة في نهاية اللعبة إن أُشعرت بتغيير حقيقي: إعادة تشغيل nginx عند تغير إعداده فقط، لا في كل تشغيل.",
    summaryEn:
      "A handler is a task running once at the end of the play if notified of a real change: restarting nginx only when its config changed, not on every run.",
    duration: "65 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_handlers.html",
    prerequisitesAr: ["قوالب ووحدة service."],
    prerequisitesEn: ["Templates and the service module."],
    objectivesAr: [
      "تعريف handler وربطه بـnotify.",
      "فهم تشغيل المعالج مرة واحدة أخيرًا.",
      "استخدام listen لاسم إشعار مشترك.",
      "فرض تنفيذ مبكر بـflush_handlers.",
      "تجنب إعادة تشغيل بلا تغيير.",
    ],
    objectivesEn: [
      "Define a handler and link it with notify.",
      "Understand handlers running once at the end.",
      "Use listen for a shared notification name.",
      "Force early execution with flush_handlers.",
      "Avoid restarts without change.",
    ],
    explanationAr: [
      "تغيير إعداد nginx بلا إعادة تشغيل لا يفعّل شيئًا، وإعادة التشغيل في كل run تقطع الخدمة بلا داعٍ. المعالج (Handler) يحل المعضلة: مهمة خاصة تعمل في نهاية اللعبة مرة واحدة فقط إن أُشعرت (Notify) من مهمة تغيّرت فعلًا.",
      "مهام كثيرة قد تشعر نفس المعالج؛ يعمل مرة واحدة مهما تعددت الإشعارات. وإن لم يتغير شيء لم يعمل أصلًا، فتبقى إعادة التشغيل مرتبطة بالتغيير الحقيقي وحده. هذا idempotency على مستوى الخدمة.",
      "أحيانًا تحتاج المعالج قبل مهمة لاحقة تعتمد على الخدمة الجديدة: meta: flush_handlers ينفذ المعالجات المعلقة فورًا في منتصف اللعبة. وlisten يعطي المعالج اسم إشعار بديلًا مشتركًا بين أدوار مختلفة.",
    ],
    explanationEn: [
      "Changing nginx config without restarting activates nothing, and restarting every run drops service needlessly. The handler solves the dilemma: a special task running once at the end of the play only if notified by a task that actually changed.",
      "Many tasks may notify the same handler; it runs once regardless of notification count. If nothing changed it does not run at all, tying restarts to real change alone. This is idempotency at the service level.",
      "Sometimes you need the handler before a later task depending on the new service: meta: flush_handlers runs pending handlers immediately mid-play. listen gives a handler an alternative shared notification name across roles.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: إشعار يعمل مرة",
          en: "Start here: a notification that fires once",
        },
        paragraphs: {
          ar: [
            "قالب يتغير فيشعر معالجًا يعرض رسالة. شغّل مرتين: الأولى فيها RUNNING HANDLER والثانية بلا معالج.",
          ],
          en: [
            "A changing template notifies a handler showing a message. Run twice: first has RUNNING HANDLER, second has none.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '- name: Web server config\n  hosts: web\n  gather_facts: false\n  vars:\n    app_name: sanad-web\n    app_port: 8080\n  tasks:\n    - name: Render config\n      ansible.builtin.template:\n        src: app.conf.j2\n        dest: /tmp/sanad-app/app.conf\n        mode: "0644"\n      notify: Restart web service\n  handlers:\n    - name: Restart web service\n      ansible.builtin.debug:\n        msg: "Service would restart now"',
          explanation: {
            ar: "(8) مهمة القالب. (13) notify يسمي المعالج المطلوب عند التغيير. (14) قسم handlers بعد المهام. (15) اسم المعالج يطابق الإشعار حرفيًا. (16) debug هنا للتجربة الآمنة؛ في الإنتاج service state=restarted. التشغيل الثاني ok بلا معالج لأن لا تغيير.",
            en: "(8) Template task. (13) notify names the handler to run on change. (14) handlers section after tasks. (15) Handler name matches the notification exactly. (16) debug here for safe practice; production uses service state=restarted. Second run is ok with no handler because nothing changed.",
          },
          expectedOutput:
            'TASK [Render config] ***********************************************************\nchanged: [localhost]\nRUNNING HANDLER [Restart web service] ******************************************\nok: [localhost] => {\n    "msg": "Service would restart now"\n}\nlocalhost                  : ok=2    changed=1    unreachable=0    failed=0',
        },
      },
      {
        title: {
          ar: "معالج إعادة تشغيل حقيقي",
          en: "A real restart handler",
        },
        paragraphs: {
          ar: [
            "في الإنتاج المعالج خدمة تُعاد، ومهام إعداد متعددة تشعره فيعمل مرة واحدة أخيرًا.",
          ],
          en: [
            "In production the handler restarts a service, and multiple config tasks notify it so it runs once at the end.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "  handlers:\n    - name: Restart nginx\n      ansible.builtin.service:\n        name: nginx\n        state: restarted\n      become: true\n    - name: Reload nginx\n      ansible.builtin.service:\n        name: nginx\n        state: reloaded\n      become: true",
          explanation: {
            ar: "(2) معالج إعادة تشغيل كاملة عند تغيير بنيوي. (4) service بـrestarted. (7) معالج reload أخف: يعيد قراءة الإعداد بلا قطع اتصالات، يناسب تغييرات المواقع. اختر الأخف الذي يكفي دائمًا.",
            en: "(2) Full restart handler for structural change. (4) service with restarted. (7) A lighter reload handler: rereads config without dropping connections, suited to site changes. Always choose the lightest sufficient option.",
          },
          expectedOutput:
            "RUNNING HANDLER [Reload nginx] ************************************************\nchanged: [web1]",
        },
      },
      {
        title: {
          ar: "تنفيذ مبكر عند الاعتماد",
          en: "Early flush when depended upon",
        },
        paragraphs: {
          ar: [
            "مهمة لاحقة تحتاج الخدمة بالإعداد الجديد الآن لا آخر اللعبة: flush_handlers ينفذ المعلّق فورًا.",
          ],
          en: [
            "A later task needs the service with new config now, not at play end: flush_handlers runs pending handlers immediately.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '    - name: Render config\n      ansible.builtin.template:\n        src: app.conf.j2\n        dest: /etc/app/app.conf\n        mode: "0644"\n      notify: Restart app\n    - name: Apply pending restarts now\n      ansible.builtin.meta: flush_handlers\n    - name: Verify app health\n      ansible.builtin.uri:\n        url: http://localhost:8080/health\n        status_code: 200',
          explanation: {
            ar: "(6) إشعار معالج معلّق. (8) meta: flush_handlers ينفذه الآن. (10) فحص صحة يفترض الإعداد الجديد عاملًا. بلا flush كان الفحص سيسبق إعادة التشغيل ويفشل أو يكذب.",
            en: "(6) A pending handler notification. (8) meta: flush_handlers runs it now. (10) Health check assuming new config is live. Without flush, the check would precede the restart and fail or lie.",
          },
          expectedOutput:
            "RUNNING HANDLER [Restart app] *************************************************\nchanged: [web1]\nTASK [Verify app health] *******************************************************\nok: [web1]",
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: إعادة تشغيل الخدمة عند تغيّر الإعداد فقط",
          "en": "Hands-on: restart the service only when its config changes"
        },
        "paragraphs": {
          "ar": [
            "المعالج (Handler) مهمة خاصة لا تعمل إلا إذا نادتها مهمة أخرى تغيّرت فعلًا، عبر كلمة notify. المشكلة التي يحلها ملموسة: تعديل ملف إعدادات nginx لا يسري حتى تُعاد الخدمة، لكن إعادة تشغيلها في كل تشغيل لدفتر اللعب تقطع الزوار بلا سبب. المعالج يجعل الإعادة مشروطة بالتغيير الحقيقي.",
            "سطرًا سطرًا: مهمة النسخ تنقل قالب الإعداد إلى مكانه، وسطر notify يقول: إن تغيّر الملف فعلًا فنادِ معالج إعادة التشغيل. قسم handlers في أسفل دفتر اللعب يعرّف المعالج باسمه نفسه حرفيًا، وداخله مهمة خدمة بحالة restarted. لاحظ أن المعالجات تعمل مرة واحدة في نهاية اللعب حتى لو نادتها خمس مهام، فلا إعادات متكررة. جرّب تعديل سطر في القالب وتشغيل الدفتر: ترى changed ثم يعمل المعالج؛ شغّله ثانية بلا تعديل: لا تغيير ولا إعادة."
          ],
          "en": [
            "A handler is a special task that runs only when another task that actually changed notifies it, via the word notify. The problem it solves is tangible: editing nginx's config file takes effect only after a restart, but restarting on every playbook run drops visitors for no reason. The handler makes the restart conditional on real change.",
            "Line by line: the copy task places the config template, and the notify line says: if the file truly changed, call the restart handler. The handlers section at the playbook's end defines the handler with exactly the same name, containing a service task with state restarted. Notice handlers run once at the end of the play even if five tasks notify them, so no repeated restarts. Edit one line in the template and run: you see changed, then the handler runs; run again unchanged: no change, no restart."
          ]
        },
        "code": {
          "language": "yaml",
          "snippet": "# نسخ الإعداد وإشعار المعالج عند التغيير فقط\n- name: نسخ إعدادات nginx\n  ansible.builtin.template:\n    src: nginx.conf.j2\n    dest: /etc/nginx/nginx.conf\n  notify: إعادة تشغيل nginx   # نادِ المعالج إن تغيّر الملف\n\nhandlers:\n  - name: إعادة تشغيل nginx   # الاسم نفسه حرفيًا\n    ansible.builtin.service:\n      name: nginx\n      state: restarted",
          "explanation": {
            "ar": "الإعادة مشروطة بتغيّر الملف فعلًا، والمعالج يعمل مرة واحدة في نهاية اللعب مهما تعدد المنادون.",
            "en": "The restart is conditional on the file truly changing, and the handler runs once at the play's end however many notify it."
          },
          "expectedOutput": "TASK [نسخ إعدادات nginx]        changed\nRUNNING HANDLER [إعادة تشغيل nginx]  changed"
        }
      },
    ],
    tables: [
      {
        title: {
          ar: "restart أم reload؟",
          en: "Restart or reload?",
        },
        headers: {
          ar: ["الخيار", "الأثر", "متى"],
          en: ["Option", "Effect", "When"],
        },
        rows: [
          {
            cellsAr: ["restarted", "قطع وإعادة كاملة", "تغيير بنيوي أو ثنائي"],
            cellsEn: [
              "restarted",
              "Full stop and start",
              "Structural or binary change",
            ],
          },
          {
            cellsAr: ["reloaded", "إعادة قراءة إعداد", "تغيير مواقع وشهادات"],
            cellsEn: [
              "reloaded",
              "Reread config",
              "Site and certificate changes",
            ],
          },
          {
            cellsAr: ["لا معالج", "لا أثر", "لا تغيير أصلًا"],
            cellsEn: ["No handler", "No effect", "Nothing changed at all"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعادة تشغيل كمهمة عادية",
          en: "Restart as a regular task",
        },
        body: {
          ar: "تعمل كل تشغيل وتقطع الخدمة بلا تغيير. مكانها handler مشعر بالتغيير.",
          en: "It runs every time and drops service without change. It belongs in a change-notified handler.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اسم إشعار لا يطابق المعالج",
          en: "Notification name not matching handler",
        },
        body: {
          ar: "الاسم يجب أن يطابق حرفيًا أو listen. الخطأ يظهر عند أول إشعار فعلي.",
          en: "The name must match exactly or via listen. The error appears at first real notification.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "فحص صحة قبل flush",
          en: "Health check before flush",
        },
        body: {
          ar: "المعالج يعمل آخر اللعبة افتراضيًا؛ الفحص المعتمد عليه يحتاج flush_handlers قبله.",
          en: "Handlers run at play end by default; a dependent check needs flush_handlers before it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "معالج تجريبي آمن",
          en: "Safe practice handler",
        },
        prompt: {
          ar: "اربط قالبًا بمعالج debug وشغّل مرتين موثقًا حضور المعالج وغيابه.",
          en: "Link a template to a debug handler; run twice documenting handler presence and absence.",
        },
        requirements: {
          ar: ["notify وhandlers", "تشغيلان"],
          en: ["notify and handlers", "Two runs"],
        },
        hint: {
          ar: "غيّر قيمة متغير بين التشغيلين لترى الفرق.",
          en: "Change a variable value between runs to see the difference.",
        },
        solution: {
          language: "yaml",
          code: '    - name: Render config\n      ansible.builtin.template:\n        src: app.conf.j2\n        dest: /tmp/sanad-app/app.conf\n        mode: "0644"\n      notify: Restart web service\n  handlers:\n    - name: Restart web service\n      ansible.builtin.debug:\n        msg: "Service would restart now"',
          explanation: {
            ar: "المعالج يتبع التغيير الحقيقي فقط.",
            en: "The handler follows real change only.",
          },
        },
      },
      {
        title: {
          ar: "reload بدل restart",
          en: "Reload instead of restart",
        },
        prompt: {
          ar: "اكتب معالج reload لـnginx واشرح متى يكفي ومتى لا.",
          en: "Write an nginx reload handler and explain when it suffices and when not.",
        },
        requirements: {
          ar: ["state: reloaded", "شرح الفرق"],
          en: ["state: reloaded", "Difference explained"],
        },
        hint: {
          ar: "تغيير موقع يكفيه reload؛ تغيير ثنائي يحتاج restart.",
          en: "Site change: reload suffices; binary change needs restart.",
        },
        solution: {
          language: "yaml",
          code: "  handlers:\n    - name: Reload nginx\n      ansible.builtin.service:\n        name: nginx\n        state: reloaded\n      become: true",
          explanation: {
            ar: "الأخف الكافي يقلل قطع الخدمة.",
            en: "The lightest sufficient option minimizes service interruption.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعالج يعمل مرة أخيرًا عند إشعار تغيير حقيقي.",
      "إشعارات كثيرة ومعالج واحد مرة واحدة.",
      "reload أخف من restart متى كفى.",
      "flush_handlers عند اعتماد مهمة لاحقة عليه.",
    ],
    takeawaysEn: [
      "Handlers run once at the end when notified of real change.",
      "Many notifications, one handler run.",
      "reload is lighter than restart when sufficient.",
      "flush_handlers when a later task depends on it.",
    ],
    glossary: [
      {
        term: "Handler",
        termAr: "المعالج",
        definition: {
          ar: "مهمة تعمل مرة عند إشعار تغيير.",
          en: "Task running once when notified of change.",
        },
      },
      {
        term: "notify",
        termAr: "الإشعار",
        definition: {
          ar: "طلب تشغيل معالج عند تغيير مهمة.",
          en: "Requesting a handler when a task changes.",
        },
      },
      {
        term: "flush_handlers",
        termAr: "تنفيذ المعالجات الآن",
        definition: {
          ar: "تشغيل المعلّق في منتصف اللعبة.",
          en: "Running pending handlers mid-play.",
        },
      },
      {
        term: "reload",
        termAr: "إعادة تحميل",
        definition: {
          ar: "إعادة قراءة إعداد بلا قطع كامل.",
          en: "Rereading config without full stop.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '    - name: Render config\n      ansible.builtin.template:\n        src: app.conf.j2\n        dest: /tmp/sanad-app/app.conf\n        mode: "0644"\n      notify: Restart web service\n  handlers:\n    - name: Restart web service\n      ansible.builtin.debug:\n        msg: "Service would restart now"',
    quiz: [
      {
        questionAr: "متى يعمل المعالج افتراضيًا؟",
        questionEn: "When does a handler run by default?",
        optionsAr: [
          "مرة في نهاية اللعبة إن أُشعر بتغيير",
          "بعد كل مهمة",
          "في بداية اللعبة",
          "كل تشغيل دائمًا",
        ],
        optionsEn: [
          "Once at play end if notified of change",
          "After every task",
          "At play start",
          "Every run always",
        ],
        answer: 0,
        explanationAr: "المعالج مؤجل لنهاية اللعبة ومرة واحدة.",
        explanationEn: "Handlers defer to play end, once.",
      },
      {
        questionAr: "ثلاث مهام أشعرت نفس المعالج. كم مرة يعمل؟",
        questionEn: "Three tasks notified the same handler. How many runs?",
        optionsAr: ["ثلاث مرات", "مرة واحدة", "صفر", "حسب المضيفين فقط"],
        optionsEn: ["Three times", "Once", "Zero", "Per host only"],
        answer: 1,
        explanationAr: "الإشعارات المتعددة تدمج في تشغيل واحد.",
        explanationEn: "Multiple notifications merge into one run.",
      },
      {
        questionAr: "فحص صحة يعتمد على إعادة تشغيل معلقة. الحل؟",
        questionEn: "Health check depends on a pending restart. Solution?",
        optionsAr: [
          "ignore_errors",
          "حذف المعالج",
          "meta: flush_handlers قبل الفحص",
          "تشغيل مرتين",
        ],
        optionsEn: [
          "ignore_errors",
          "Delete the handler",
          "meta: flush_handlers before the check",
          "Run twice",
        ],
        answer: 2,
        explanationAr: "flush ينفذ المعلّق فورًا.",
        explanationEn: "flush runs pending handlers immediately.",
      },
      {
        questionAr: "تغيير موقع nginx بسيط. الأخف الكافي؟",
        questionEn: "Simple nginx site change. Lightest sufficient?",
        optionsAr: [
          "restarted دائمًا",
          "إعادة إقلاع الخادم",
          "لا شيء أبدًا",
          "reloaded",
        ],
        optionsEn: [
          "restarted always",
          "Reboot the server",
          "Nothing ever",
          "reloaded",
        ],
        answer: 3,
        explanationAr: "reload يعيد قراءة الإعداد بلا قطع.",
        explanationEn: "reload rereads config without dropping connections.",
      },
    ],
  },
  {
    slug: "roles-structure-reuse",
    titleAr: "الأدوار Roles: بنية وإعادة استخدام (Roles)",
    titleEn: "Roles: structure and reuse with defaults, tasks, and templates",
    summaryAr:
      "الدور (Role) حزمة إعداد قابلة لإعادة الاستخدام: مهام وقوالب ومعالجات ومتغيرات افتراضية في مجلدات قياسية، فيصبح playbook قائمة أدوار قصيرة مقروءة.",
    summaryEn:
      "A role is a reusable configuration package: tasks, templates, handlers, and default variables in standard folders, turning the playbook into a short readable list of roles.",
    duration: "85 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html",
    prerequisitesAr: ["قوالب ومعالجات ومتغيرات."],
    prerequisitesEn: ["Templates, handlers, and variables."],
    objectivesAr: [
      "شرح بنية مجلدات الدور القياسية.",
      "إنشاء دور يدويًا أو بـgalaxy init.",
      "الفرق بين defaults وvars في الدور.",
      "استدعاء دور في playbook بمتغيرات.",
      "تضمين مهام وأدوار بـinclude وimport.",
    ],
    objectivesEn: [
      "Explain the standard role folder structure.",
      "Create a role manually or with galaxy init.",
      "Difference between role defaults and vars.",
      "Call a role in a playbook with variables.",
      "Include tasks and roles with include and import.",
    ],
    explanationAr: [
      "حين يكبر playbook إلى مئات المهام يصبح غير مقروء وغير قابل للمشاركة. الدور (Role) يجمع إعداد خدمة واحدة — nginx مثلًا — في مجلد قياسي: tasks للمهام، وtemplates للقوالب، وhandlers للمعالجات، وdefaults للمتغيرات الافتراضية. playbook بعدها سطور أدوار بأسماء واضحة.",
      "defaults هي واجهة الدور العامة: قيم آمنة يستطيع المستدعي تجاوزها من group_vars أو عند الاستدعاء. أما vars داخل الدور فقيم داخلية قوية الأسبقية يصعب تجاوزها، فلا تضع فيها ما تريد تخصيصه. هذا الفرق أهم قرار تصميم في الدور.",
      "إعادة الاستخدام الحقيقية: دور webserver واحد يخدم staging وproduction بمتغيرات مختلفة، ويشاركه فريق آخر كما هو. الأدوار الجيدة صغيرة المسؤولية، موثقة المتغيرات، ومختبرة — ودرس Molecule لاحقًا يختبرها آليًا.",
    ],
    explanationEn: [
      "When a playbook grows to hundreds of tasks it becomes unreadable and unshareable. A role packages one service's configuration — nginx, say — in a standard folder: tasks, templates, handlers, and defaults for default variables. The playbook becomes lines of clearly named roles.",
      "defaults are the role's public interface: safe values callers can override from group_vars or at call time. vars inside the role are internal, high-precedence values hard to override, so never put customizable things there. This difference is the role's most important design decision.",
      "Real reuse: one webserver role serves staging and production with different variables, and another team shares it as-is. Good roles have small responsibility, documented variables, and tests — the Molecule lesson later tests them automatically.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: هيكل دور صغير",
          en: "Start here: a small role structure",
        },
        paragraphs: {
          ar: [
            "دور webserver بثلاثة ملفات فقط بداية صحيحة. أنشئه يدويًا لتفهم كل مجلد، أو بـansible-galaxy role init webserver.",
          ],
          en: [
            "A webserver role with only three files is a correct start. Create it manually to understand each folder, or with ansible-galaxy role init webserver.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "roles/webserver/\n  defaults/main.yml    # app_port: 8080\n  tasks/main.yml       # install + template\n  templates/app.conf.j2\n  handlers/main.yml    # restart handler",
          explanation: {
            ar: "(1) جذر الدور باسمه. (2) defaults قيم قابلة للتجاوز. (3) tasks مهام الدور الرئيسية. (4) قوالب الدور بجانبه لا في المشروع العام. (5) معالجات الدور. مجلدات أخرى مثل files وvars تضاف عند الحاجة فقط.",
            en: "(1) Role root with its name. (2) defaults are overridable values. (3) tasks are the role's main tasks. (4) Role templates live beside it, not in the general project. (5) Role handlers. Other folders like files and vars are added only when needed.",
          },
          expectedOutput:
            "$ ansible-galaxy role init webserver\n- Role webserver was created successfully",
        },
      },
      {
        title: {
          ar: "مهام الدور وافتراضياته",
          en: "Role tasks and defaults",
        },
        paragraphs: {
          ar: [
            "داخل الدور مهام عادية تمامًا، والمتغيرات تأتي من defaults ما لم يتجاوزها المستدعي.",
          ],
          en: [
            "Inside the role, tasks are completely ordinary, and variables come from defaults unless the caller overrides them.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# roles/webserver/defaults/main.yml\napp_name: sanad-web\napp_port: 8080\n\n# roles/webserver/tasks/main.yml\n- name: Install nginx\n  ansible.builtin.package:\n    name: nginx\n    state: present\n  become: true\n- name: Render site config\n  ansible.builtin.template:\n    src: app.conf.j2\n    dest: /etc/nginx/conf.d/app.conf\n    mode: "0644"\n  notify: Restart nginx\n  become: true',
          explanation: {
            ar: "(2-3) قيم افتراضية آمنة. (6) مهمة تثبيت عادية. (11) قالب من مجلد الدور تلقائيًا. (16) إشعار معالج الدور نفسه. لا hosts هنا؛ الدور لا يعرف على من يعمل، اللعبة تقرر.",
            en: "(2-3) Safe default values. (6) Ordinary install task. (11) Template from the role folder automatically. (16) Notify the role's own handler. No hosts here; the role does not know its targets, the play decides.",
          },
          expectedOutput:
            "TASK [webserver : Install nginx] ***********************************************\nok: [web1]\nTASK [webserver : Render site config] ******************************************\nchanged: [web1]",
        },
      },
      {
        title: {
          ar: "استدعاء الدور بتخصيص",
          en: "Calling the role with customization",
        },
        paragraphs: {
          ar: [
            "playbook قصير يستدعي الدور ويتجاوز منفذًا واحدًا. بقية القيم من defaults.",
          ],
          en: [
            "A short playbook calling the role and overriding one port. Other values come from defaults.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "- name: Configure web servers\n  hosts: web\n  roles:\n    - role: webserver\n      vars:\n        app_port: 8443",
          explanation: {
            ar: "(1) لعبة على مجموعة web. (3) قائمة الأدوار. (4) دور webserver. (5-6) تجاوز app_port لهذا الاستدعاء فقط؛ app_name يبقى من defaults. هكذا يخدم الدور بيئات كثيرة بلا نسخ.",
            en: "(1) A play on the web group. (3) Role list. (4) The webserver role. (5-6) Override app_port for this call only; app_name stays from defaults. One role thus serves many environments without copies.",
          },
          expectedOutput:
            "PLAY [Configure web servers] ***************************************************\nTASK [webserver : Install nginx] ***********************************************\nok: [web1]",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مجلدات الدور",
          en: "Role folders",
        },
        headers: {
          ar: ["المجلد", "المحتوى", "ملاحظة"],
          en: ["Folder", "Content", "Note"],
        },
        rows: [
          {
            cellsAr: ["defaults/", "قيم قابلة للتجاوز", "واجهة الدور العامة"],
            cellsEn: [
              "defaults/",
              "Overridable values",
              "Role's public interface",
            ],
          },
          {
            cellsAr: ["tasks/", "المهام الرئيسية", "main.yml نقطة البدء"],
            cellsEn: ["tasks/", "Main tasks", "main.yml entry point"],
          },
          {
            cellsAr: ["templates/", "قوالب Jinja2", "تُرندر بمتغيرات الدور"],
            cellsEn: [
              "templates/",
              "Jinja2 templates",
              "Rendered with role variables",
            ],
          },
          {
            cellsAr: ["handlers/", "معالجات الإشعار", "إعادة تشغيل الخدمة"],
            cellsEn: ["handlers/", "Notification handlers", "Service restarts"],
          },
          {
            cellsAr: ["vars/", "قيم داخلية قوية", "يصعب تجاوزها؛ بحذر"],
            cellsEn: [
              "vars/",
              "Strong internal values",
              "Hard to override; careful",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قيم قابلة للتخصيص في vars",
          en: "Customizable values in vars",
        },
        body: {
          ar: "vars الدور قوية الأسبقية فلا يستطيع المستدعي تجاوزها. الواجهة العامة مكانها defaults.",
          en: "Role vars have high precedence so callers cannot override them. The public interface belongs in defaults.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "دور عملاق لكل شيء",
          en: "One giant role for everything",
        },
        body: {
          ar: "دور بمسؤولية واحدة يختبر ويشارك؛ دور لكل البنية يعيد فوضى playbook الكبير.",
          en: "A single-responsibility role tests and shares; a role for everything recreates big-playbook chaos.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "hosts داخل الدور",
          en: "hosts inside the role",
        },
        body: {
          ar: "الدور لا يختار أهدافه؛ اللعبة المستدعية تقرر المجموعة والبيئة.",
          en: "The role does not choose targets; the calling play decides group and environment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "دورك الأول",
          en: "Your first role",
        },
        prompt: {
          ar: "أنشئ دور webserver بـdefaults ومهام قالب ومعالج، واستدعه في playbook على web.",
          en: "Create a webserver role with defaults, template task, and handler; call it in a playbook on web.",
        },
        requirements: {
          ar: ["ثلاثة مجلدات على الأقل", "استدعاء ناجح"],
          en: ["At least three folders", "Successful call"],
        },
        hint: {
          ar: "ansible-galaxy role init ينشئ الهيكل كاملًا.",
          en: "ansible-galaxy role init creates the full structure.",
        },
        solution: {
          language: "bash",
          code: "ansible-galaxy role init roles/webserver\nansible-playbook site.yml --syntax-check",
          explanation: {
            ar: "الهيكل القياسي يجعل أي مهندس يجد ملفات الدور فورًا.",
            en: "Standard structure lets any engineer find role files instantly.",
          },
        },
      },
      {
        title: {
          ar: "تجاوز قيمة افتراضية",
          en: "Override a default",
        },
        prompt: {
          ar: "استدعِ الدور بمنفذ مختلف ووثّق أن القالب الناتج تغير دون لمس الدور.",
          en: "Call the role with a different port and document the rendered template changed without touching the role.",
        },
        requirements: {
          ar: ["vars عند الاستدعاء", "ناتج موثق"],
          en: ["vars at call time", "Documented output"],
        },
        hint: {
          ar: "app_port في vars تحت role.",
          en: "app_port in vars under role.",
        },
        solution: {
          language: "yaml",
          code: "  roles:\n    - role: webserver\n      vars:\n        app_port: 9090",
          explanation: {
            ar: "defaults واجهة قابلة للتجاوز هي سر إعادة الاستخدام.",
            en: "Overridable defaults are the secret of reuse.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدور حزمة إعداد قياسية قابلة للمشاركة.",
      "defaults واجهة عامة وvars داخلية قوية.",
      "الدور لا يختار أهدافه؛ اللعبة تقرر.",
      "مسؤولية واحدة لكل دور.",
    ],
    takeawaysEn: [
      "A role is a standard shareable configuration package.",
      "defaults are the public interface; vars are strong internals.",
      "The role does not choose targets; the play decides.",
      "One responsibility per role.",
    ],
    glossary: [
      {
        term: "Role",
        termAr: "الدور",
        definition: {
          ar: "حزمة مهام وقوالب ومعالجات وافتراضيات قياسية.",
          en: "Standard package of tasks, templates, handlers, defaults.",
        },
      },
      {
        term: "defaults",
        termAr: "القيم الافتراضية",
        definition: {
          ar: "واجهة الدور القابلة للتجاوز.",
          en: "The role's overridable interface.",
        },
      },
      {
        term: "include_tasks",
        termAr: "تضمين مهام",
        definition: {
          ar: "تحميل ملف مهام وقت التنفيذ.",
          en: "Loading a task file at runtime.",
        },
      },
      {
        term: "import_tasks",
        termAr: "استيراد مهام",
        definition: {
          ar: "دمج ملف مهام وقت التحليل.",
          en: "Merging a task file at parse time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "- name: Configure web servers\n  hosts: web\n  roles:\n    - role: webserver\n      vars:\n        app_port: 8443",
    quiz: [
      {
        questionAr: "أين توضع قيمة يريد المستدعي تخصيصها؟",
        questionEn: "Where does a caller-customizable value belong?",
        optionsAr: [
          "defaults/main.yml",
          "vars/main.yml",
          "tasks/main.yml",
          "handlers/main.yml",
        ],
        optionsEn: [
          "defaults/main.yml",
          "vars/main.yml",
          "tasks/main.yml",
          "handlers/main.yml",
        ],
        answer: 0,
        explanationAr: "defaults واجهة قابلة للتجاوز.",
        explanationEn: "defaults are the overridable interface.",
      },
      {
        questionAr: "من يقرر مجموعة المضيفين للدور؟",
        questionEn: "Who decides the role's host group?",
        optionsAr: [
          "الدور نفسه",
          "اللعبة المستدعية في playbook",
          "القالب",
          "المعالج",
        ],
        optionsEn: [
          "The role itself",
          "The calling play in the playbook",
          "The template",
          "The handler",
        ],
        answer: 1,
        explanationAr: "الدور لا يعرف أهدافه.",
        explanationEn: "The role does not know its targets.",
      },
      {
        questionAr: "أمر إنشاء هيكل دور قياسي؟",
        questionEn: "Command to create a standard role structure?",
        optionsAr: [
          "ansible role new",
          "ansible-playbook --role",
          "ansible-galaxy role init",
          "mkdir فقط دائمًا",
        ],
        optionsEn: [
          "ansible role new",
          "ansible-playbook --role",
          "ansible-galaxy role init",
          "mkdir only always",
        ],
        answer: 2,
        explanationAr: "galaxy init ينشئ المجلدات القياسية.",
        explanationEn: "galaxy init creates standard folders.",
      },
      {
        questionAr: "دور واحد يهيئ ويب وقاعدة وبريدًا معًا. المشكلة؟",
        questionEn:
          "One role configuring web, database, and mail together. Problem?",
        optionsAr: [
          "لا مشكلة أبدًا",
          "يحتاج hosts داخله",
          "يحتاج vars أكثر",
          "مسؤوليات متعددة تصعّب الاختبار والمشاركة",
        ],
        optionsEn: [
          "No problem ever",
          "Needs hosts inside",
          "Needs more vars",
          "Multiple responsibilities hinder testing and sharing",
        ],
        answer: 3,
        explanationAr: "مسؤولية واحدة لكل دور.",
        explanationEn: "One responsibility per role.",
      },
    ],
  },
  {
    slug: "galaxy-collections-requirements",
    titleAr: "Galaxy والمجموعات Collections (Galaxy and Collections)",
    titleEn:
      "Galaxy and collections: FQCN, requirements.yml, and pinned versions",
    summaryAr:
      "المجموعات (Collections) حزم وحدات وأدوار من المجتمع والشركات، وGalaxy مستودعها. تتعلم FQCN وrequirements.yml وتثبيت إصدارات مضبوطة ومراجعة ما تثبّته قبل إدخاله إنتاجك.",
    summaryEn:
      "Collections package modules and roles from community and vendors, with Galaxy as their repository. Learn FQCN, requirements.yml, pinned versions, and reviewing what you install before production.",
    duration: "70 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/collections_guide/index.html",
    prerequisitesAr: ["أدوار ووحدات FQCN."],
    prerequisitesEn: ["Roles and FQCN modules."],
    objectivesAr: [
      "شرح المجموعة وعلاقتها بـFQCN.",
      "كتابة requirements.yml بإصدارات مثبتة.",
      "تثبيت مجموعات وأدوار بـansible-galaxy.",
      "مراجعة مصدر وإصدار قبل الاعتماد.",
      "تمييز ansible-core من حزمة ansible الكاملة.",
    ],
    objectivesEn: [
      "Explain collections and their FQCN relation.",
      "Write requirements.yml with pinned versions.",
      "Install collections and roles with ansible-galaxy.",
      "Review source and version before adopting.",
      "Distinguish ansible-core from the full ansible package.",
    ],
    explanationAr: [
      "ansible-core يأتي بوحدات builtin الأساسية فقط. وحدات السحابة وقواعد البيانات وأجهزة الشبكة تعيش في مجموعات (Collections) منفصلة: community.general وamazon.aws وcommunity.postgresql وغيرها. اسم الوحدة الكامل FQCN يخبرك بمجموعتها: amazon.aws.ec2_instance من مجموعة amazon.aws.",
      "Galaxy هو المستودع العام للأدوار والمجموعات. ملف requirements.yml يعلن اعتماديات مشروعك بإصدارات مثبتة (Pinned) فيثبّتها أي زميل أو CI بنفس النسخ تمامًا، كما تفعل ملفات قفل الحزم في لغات البرمجة.",
      "كل مجموعة كود خارجي يعمل بصلاحياتك على خوادمك: راجع الناشر ونشاط المشروع والإصدار قبل الاعتماد، وثبّت الإصدار ولا تتبع الأحدث أعمى، وحدّث بوعي مع اختبار. سلسلة الإمداد هنا أمن إنتاج لا تفصيل.",
    ],
    explanationEn: [
      "ansible-core ships only builtin modules. Cloud, database, and network device modules live in separate collections: community.general, amazon.aws, community.postgresql, and more. The FQCN tells you the collection: amazon.aws.ec2_instance is from amazon.aws.",
      "Galaxy is the public repository for roles and collections. requirements.yml declares project dependencies with pinned versions so any teammate or CI installs exactly the same versions, like lockfiles in programming languages.",
      "Every collection is external code running with your privileges on your servers: review publisher, project activity, and version before adopting, pin versions instead of blindly tracking latest, and update deliberately with tests. Supply chain here is production security, not a detail.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: متطلبات مثبتة الإصدار",
          en: "Start here: pinned requirements",
        },
        paragraphs: {
          ar: [
            "ملف requirements.yml في جذر المشروع يعلن المجموعات والأدوار بإصدارات دقيقة، وأمر واحد يثبّتها كلها.",
          ],
          en: [
            "A requirements.yml at the project root declares collections and roles with exact versions; one command installs them all.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# requirements.yml\ncollections:\n  - name: community.general\n    version: "9.5.0"\n  - name: amazon.aws\n    version: "8.2.1"\nroles:\n  - name: geerlingguy.nginx\n    version: "3.2.0"',
          explanation: {
            ar: "(2) قسم المجموعات. (3) اسم المجموعة بناشرها. (4) إصدار مثبت بدقة لا نطاق واسع. (7) قسم أدوار Galaxy. (8) دور مجتمع معروف بناشره. التثبيت: ansible-galaxy install -r requirements.yml فيحصل الجميع على النسخ نفسها.",
            en: "(2) Collections section. (3) Collection name with publisher. (4) Exactly pinned version, not a wide range. (7) Galaxy roles section. (8) A known community role with publisher. Install: ansible-galaxy install -r requirements.yml so everyone gets identical versions.",
          },
          expectedOutput:
            "$ ansible-galaxy collection install -r requirements.yml\nInstalling 'community.general:9.5.0' to '~/.ansible/collections'",
        },
      },
      {
        title: {
          ar: "استخدام وحدة من مجموعة بـFQCN",
          en: "Using a collection module by FQCN",
        },
        paragraphs: {
          ar: [
            "بعد التثبيت تنادي الوحدة باسمها الكامل. FQCN يمنع التباس أسماء متشابهة بين مجموعات.",
          ],
          en: [
            "After installing, call the module by full name. FQCN prevents similar-name ambiguity between collections.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "    - name: Ensure timezone\n      community.general.timezone:\n        name: Africa/Cairo\n      become: true",
          explanation: {
            ar: "(2) community.general المجموعة وtimezone الوحدة داخلها. (3) المنطقة الزمنية المطلوبة. (4) تغيير نظام يحتاج become. بلا FQCN قد تلتبس timezone بوحدة أخرى بنفس الاسم.",
            en: "(2) community.general is the collection, timezone the module inside. (3) Desired timezone. (4) System change needs become. Without FQCN, timezone could clash with another same-named module.",
          },
          expectedOutput:
            "TASK [Ensure timezone] *********************************************************\nchanged: [web1]",
        },
      },
      {
        title: {
          ar: "مراجعة قبل اعتماد مجموعة",
          en: "Review before adopting a collection",
        },
        paragraphs: {
          ar: [
            "قبل إضافة مجموعة للإنتاج: ناشر موثوق؟ مشروع نشط؟ إصدار مثبت؟ ترخيص واضح؟ هذه أسئلة سلسلة إمداد لا بيروقراطية.",
          ],
          en: [
            "Before adding a collection to production: trusted publisher? Active project? Pinned version? Clear license? These are supply-chain questions, not bureaucracy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible-galaxy collection list\nansible-galaxy collection install community.general:==9.5.0 --dry-run",
          explanation: {
            ar: "(1) قائمة المثبت فعلًا بإصداراته لتدقيق بيئتك. (2) تثبيت بإصدار دقيق مع --dry-run لمعاينة ما سيحدث دون تنفيذ. قارن الناتج بـrequirements.yml لاكتشاف انحراف الاعتماديات.",
            en: "(1) List actually installed collections with versions to audit your environment. (2) Install an exact version with --dry-run to preview without executing. Compare output with requirements.yml to detect dependency drift.",
          },
          expectedOutput:
            "Collection        Version\n----------------- -------\ncommunity.general 9.5.0",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "core أم الحزمة الكاملة؟",
          en: "Core or the full package?",
        },
        headers: {
          ar: ["الحزمة", "المحتوى", "متى"],
          en: ["Package", "Content", "When"],
        },
        rows: [
          {
            cellsAr: ["ansible-core", "builtin فقط", "إنتاج مضبوط الاعتماديات"],
            cellsEn: [
              "ansible-core",
              "builtin only",
              "Production with controlled dependencies",
            ],
          },
          {
            cellsAr: ["ansible", "core + مجموعات كثيرة", "تجربة وتعلم سريع"],
            cellsEn: [
              "ansible",
              "core + many collections",
              "Quick learning and trials",
            ],
          },
          {
            cellsAr: ["requirements.yml", "إعلان اعتمادياتك", "كل مشروع فريق"],
            cellsEn: [
              "requirements.yml",
              "Your dependency declaration",
              "Every team project",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تتبع الأحدث دائمًا",
          en: "Always tracking latest",
        },
        body: {
          ar: "إصدار جديد قد يكسر playbook فجأة. ثبّت الإصدار وحدّث بقرار مختبر.",
          en: "A new version may suddenly break playbooks. Pin versions and update by tested decision.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مجموعة مجهولة الناشر في إنتاج",
          en: "Unknown-publisher collection in production",
        },
        body: {
          ar: "كود خارجي بصلاحياتك على خوادمك. راجع الناشر والنشاط والترخيص أولًا.",
          en: "External code with your privileges on your servers. Review publisher, activity, and license first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتماديات بلا ملف متطلبات",
          en: "Dependencies without a requirements file",
        },
        body: {
          ar: "بيئة كل زميل تختلف فتظهر أعطال لا تتكرر. requirements.yml يجعل التثبيت متطابقًا.",
          en: "Each teammate's environment differs, causing irreproducible failures. requirements.yml makes installs identical.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "متطلبات مشروعك",
          en: "Your project requirements",
        },
        prompt: {
          ar: "اكتب requirements.yml بمجموعة واحدة مثبتة الإصدار وثبّتها واعرض القائمة.",
          en: "Write requirements.yml with one pinned collection, install it, and list collections.",
        },
        requirements: {
          ar: ["إصدار دقيق", "قائمة موثقة"],
          en: ["Exact version", "Documented list"],
        },
        hint: {
          ar: "community.general بداية شائعة.",
          en: "community.general is a common start.",
        },
        solution: {
          language: "yaml",
          code: 'collections:\n  - name: community.general\n    version: "9.5.0"',
          explanation: {
            ar: "التثبيت الدقيق يجعل بيئة الفريق وCI متطابقة.",
            en: "Exact pinning makes team and CI environments identical.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق اعتماديات",
          en: "Dependency audit",
        },
        prompt: {
          ar: "اعرض المجموعات المثبتة وقارنها بملف متطلباتك ودوّن أي انحراف.",
          en: "List installed collections, compare with your requirements file, and note any drift.",
        },
        requirements: {
          ar: ["قائمة فعلية", "مقارنة مكتوبة"],
          en: ["Actual list", "Written comparison"],
        },
        hint: {
          ar: "ansible-galaxy collection list.",
          en: "ansible-galaxy collection list.",
        },
        solution: {
          language: "bash",
          code: "ansible-galaxy collection list",
          explanation: {
            ar: "انحراف الاعتماديات مصدر أعطال لا تتكرر عند الزملاء.",
            en: "Dependency drift causes failures teammates cannot reproduce.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المجموعات توسع Ansible خارج builtin.",
      "FQCN يسمي المجموعة والوحدة بلا التباس.",
      "requirements.yml بإصدارات مثبتة لبيئة متطابقة.",
      "راجع الناشر قبل إدخال كود خارجي إنتاجك.",
    ],
    takeawaysEn: [
      "Collections extend Ansible beyond builtin.",
      "FQCN names collection and module unambiguously.",
      "requirements.yml with pinned versions for identical environments.",
      "Review the publisher before external code enters production.",
    ],
    glossary: [
      {
        term: "Collection",
        termAr: "المجموعة",
        definition: {
          ar: "حزمة وحدات وأدوار بناشر وإصدار.",
          en: "Package of modules and roles with publisher and version.",
        },
      },
      {
        term: "Galaxy",
        termAr: "Galaxy",
        definition: {
          ar: "مستودع الأدوار والمجموعات العام.",
          en: "Public repository for roles and collections.",
        },
      },
      {
        term: "Pinned version",
        termAr: "إصدار مثبت",
        definition: {
          ar: "نسخة دقيقة لا تتغير تلقائيًا.",
          en: "Exact version that does not change automatically.",
        },
      },
      {
        term: "Supply chain",
        termAr: "سلسلة الإمداد",
        definition: {
          ar: "مصدر الكود الخارجي وثقته ومراجعته.",
          en: "External code source, trust, and review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'collections:\n  - name: community.general\n    version: "9.5.0"\n  - name: amazon.aws\n    version: "8.2.1"',
    quiz: [
      {
        questionAr: "amazon.aws.ec2_instance تعني؟",
        questionEn: "amazon.aws.ec2_instance means?",
        optionsAr: [
          "وحدة ec2_instance من مجموعة amazon.aws",
          "مضيف اسمه ec2",
          "متغير سحابي",
          "دور Galaxy",
        ],
        optionsEn: [
          "Module ec2_instance from collection amazon.aws",
          "A host named ec2",
          "A cloud variable",
          "A Galaxy role",
        ],
        answer: 0,
        explanationAr: "FQCN: ناشر ومجموعة ووحدة.",
        explanationEn: "FQCN: publisher, collection, module.",
      },
      {
        questionAr: "لماذا نثبّت إصدارات المجموعات؟",
        questionEn: "Why pin collection versions?",
        optionsAr: [
          "لأن الأحدث ممنوع قانونًا",
          "بيئة متطابقة وتحديث بقرار مختبر",
          "لتسريع الشبكة",
          "لإخفاء الاعتماديات",
        ],
        optionsEn: [
          "Latest is legally forbidden",
          "Identical environments and tested update decisions",
          "To speed the network",
          "To hide dependencies",
        ],
        answer: 1,
        explanationAr: "التثبيت يمنع كسرًا مفاجئًا من إصدار جديد.",
        explanationEn: "Pinning prevents surprise breakage from new versions.",
      },
      {
        questionAr: "ansible-core وحده يحتوي؟",
        questionEn: "ansible-core alone contains?",
        optionsAr: [
          "كل مجموعات المجتمع",
          "أدوار Galaxy كلها",
          "وحدات builtin الأساسية فقط",
          "واجهة AWX",
        ],
        optionsEn: [
          "All community collections",
          "All Galaxy roles",
          "Only builtin core modules",
          "AWX interface",
        ],
        answer: 2,
        explanationAr: "المجموعات تثبّت منفصلة فوق core.",
        explanationEn: "Collections install separately on top of core.",
      },
      {
        questionAr: "قبل مجموعة مجهولة في إنتاج، أول خطوة؟",
        questionEn: "Before an unknown collection in production, first step?",
        optionsAr: [
          "تثبيت أحدث إصدار",
          "تشغيلها على كل الخوادم",
          "حذف requirements",
          "مراجعة الناشر والنشاط والترخيص",
        ],
        optionsEn: [
          "Install latest",
          "Run it on all servers",
          "Delete requirements",
          "Review publisher, activity, and license",
        ],
        answer: 3,
        explanationAr: "كود خارجي بصلاحياتك يحتاج مراجعة سلسلة إمداد.",
        explanationEn:
          "External code with your privileges needs supply-chain review.",
      },
    ],
  },
];
