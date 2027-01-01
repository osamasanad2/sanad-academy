import type { CourseLesson } from "@/data/course-types";

export const ansibleUnit3Lessons: CourseLesson[] = [
  {
    slug: "vault-secrets-management",
    titleAr: "الخزنة Vault وإدارة الأسرار (Ansible Vault)",
    titleEn: "Ansible Vault: encrypting secrets safely in Git",
    summaryAr:
      "الأسرار لا تعيش نصًا صريحًا في Git أبدًا. Vault يشفر ملفات وقيمًا بكلمة مرور أو هوية خزنة، مع no_log لمنع التسرب في المخرجات، وتدوير منظم عند تسرب أو مغادرة عضو.",
    summaryEn:
      "Secrets never live as plain text in Git. Vault encrypts files and values with a password or vault identity, with no_log preventing output leaks, and organized rotation on leak or team departure.",
    duration: "80 دقيقة",
    source: "https://docs.ansible.com/ansible/latest/vault_guide/index.html",
    prerequisitesAr: ["متغيرات وgroup_vars."],
    prerequisitesEn: ["Variables and group_vars."],
    objectivesAr: [
      "تشفير قيمة بـencrypt_string وملف كامل.",
      "تشغيل playbook بملف كلمة مرور خزنة.",
      "استخدام vault-id لبيئات متعددة.",
      "منع تسرب الأسرار بـno_log.",
      "تدوير سر عند تسرب أو مغادرة.",
    ],
    objectivesEn: [
      "Encrypt a value with encrypt_string and a whole file.",
      "Run a playbook with a vault password file.",
      "Use vault-id for multiple environments.",
      "Prevent secret leaks with no_log.",
      "Rotate a secret on leak or departure.",
    ],
    explanationAr: [
      "كلمة مرور قاعدة بيانات في group_vars نصًا صريحًا تعني أن كل من يرى المستودع يراها، وتاريخ Git يحفظها حتى بعد حذفها. Vault يشفر الأسرار بـAES256 فتعيش مشفرة في Git، وتُفك وقت التشغيل فقط بكلمة مرور الخزنة التي لا تُحفظ في المستودع أبدًا.",
      "شكلان للتشفير: ملف كامل مشفر لأسرار كثيرة، أو قيمة واحدة بـencrypt_string داخل ملف متغيرات مقروء البنية. الثاني غالبًا أفضل للمراجعة: ترى أسماء المتغيرات وتاريخ تغييرها دون رؤية قيمها.",
      "التشغيل يحتاج كلمة المرور: --ask-vault-pass تفاعليًا، أو ملف كلمة مرور بصلاحيات 600 خارج Git، أو vault-id يسمي خزنة لكل بيئة فلا تفتح كلمة staging أسرار production. وno_log: true على مهام الأسرار يمنع طباعتها في المخرجات والسجلات.",
    ],
    explanationEn: [
      "A database password in plain-text group_vars means everyone seeing the repository sees it, and Git history keeps it even after deletion. Vault encrypts secrets with AES256 so they live encrypted in Git and decrypt only at runtime with the vault password, never stored in the repository.",
      "Two encryption shapes: a whole encrypted file for many secrets, or one value via encrypt_string inside a readable variables file. The second is usually better for review: you see variable names and change history without values.",
      "Running needs the password: --ask-vault-pass interactively, a password file with 600 permissions outside Git, or vault-id naming a vault per environment so the staging password cannot open production secrets. no_log: true on secret tasks prevents printing them in output and logs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: تشفير قيمة واحدة",
          en: "Start here: encrypt one value",
        },
        paragraphs: {
          ar: [
            "قيمة سرية واحدة مشفرة داخل ملف متغيرات. الناتج كتلة $ANSIBLE_VAULT تلصقها مكان القيمة.",
          ],
          en: [
            "One secret value encrypted inside a variables file. Output is an $ANSIBLE_VAULT block pasted in place of the value.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible-vault encrypt_string --ask-vault-pass 'demo-secret-value' --name 'db_password'",
          explanation: {
            ar: "(1) encrypt_string يشفر قيمة لا ملفًا. --ask-vault-pass يطلب كلمة خزنة تفاعليًا فلا تظهر في سجل الأوامر. القيمة بين تنصيص. --name يسمي المتغير في الناتج. الصق الكتلة في group_vars فيبقى الاسم مقروءًا والقيمة مشفرة.",
            en: "(1) encrypt_string encrypts a value, not a file. --ask-vault-pass prompts interactively so it never enters shell history. The value is quoted. --name names the variable in output. Paste the block into group_vars: name readable, value encrypted.",
          },
          expectedOutput:
            "db_password: !vault |\n          $ANSIBLE_VAULT;1.1;AES256\n          3438363561343930393930336564326262366666306130623230\n          ... (hex differs every time / يختلف كل مرة)",
        },
      },
      {
        title: {
          ar: "تشغيل بملف كلمة مرور آمن",
          en: "Running with a safe password file",
        },
        paragraphs: {
          ar: [
            "في CI والأتمتة لا تفاعل: ملف كلمة مرور خارج Git بصلاحيات 600، أو متغير بيئة سري في نظام CI.",
          ],
          en: [
            "In CI and automation there is no interaction: a password file outside Git with 600 permissions, or a secret environment variable in the CI system.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf '%s' \"$VAULT_PASSWORD\" > ~/.vault-pass\nchmod 600 ~/.vault-pass\nansible-playbook site.yml --vault-password-file ~/.vault-pass",
          explanation: {
            ar: "(1) كلمة المرور من متغير بيئة سري إلى ملف خارج المستودع. (2) chmod 600: مالكه فقط يقرأ. (3) التشغيل بملف كلمة المرور. لا تلتزم هذا الملف في Git أبدًا؛ .gitignore خط دفاع أخير لا أول.",
            en: "(1) Password from a secret environment variable into a file outside the repository. (2) chmod 600: owner-only read. (3) Run with the password file. Never commit this file to Git; .gitignore is a last defense, not the first.",
          },
          expectedOutput:
            "PLAY [Configure web servers] ***************************************************\nok: [web1]",
        },
      },
      {
        title: {
          ar: "no_log وخزنة لكل بيئة",
          en: "no_log and a vault per environment",
        },
        paragraphs: {
          ar: [
            "مهمة تستخدم سرًا يجب ألا تطبعه. وvault-id يفصل أسرار البيئات بكلمات مختلفة.",
          ],
          en: [
            "A task using a secret must not print it. vault-id separates environment secrets with different passwords.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '    - name: Create database user\n      community.postgresql.postgresql_user:\n        name: app\n        password: "{{ db_password }}"\n      no_log: true\n      become: true',
          explanation: {
            ar: "(4) كلمة المرور من متغير مشفر بـVault. (5) no_log: true يخفي وسائط المهمة ونتيجتها من المخرجات والسجلات. بدونه قد يتسرب السر في سجل CI. القاعدة: كل مهمة تلمس سرًا تحمل no_log.",
            en: "(4) Password from a Vault-encrypted variable. (5) no_log: true hides task arguments and result from output and logs. Without it the secret may leak into CI logs. Rule: every secret-touching task carries no_log.",
          },
          expectedOutput:
            "TASK [Create database user] ****************************************************\nok: [db1]",
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: كلمة مرور قاعدة البيانات مشفّرة داخل المستودع",
          "en": "Hands-on: a database password encrypted inside the repository"
        },
        "paragraphs": {
          "ar": [
            "الخزنة (Ansible Vault) تشفّر ملفات المتغيرات الحساسة بكلمة مرور، فتستطيع حفظها في مستودع Git مع بقية الشيفرة دون أن يقرأها من يطّلع على المستودع. السرّ (Secret) أي قيمة لو تسرّبت أضرّت: كلمة مرور قاعدة بيانات، مفتاح واجهة برمجية. القاعدة الصارمة: لا سرّ بنص صريح في Git أبدًا، لأن تاريخ Git يحتفظ بكل نسخة حتى بعد حذفها.",
            "خطوة خطوة: الأمر الأول ينشئ ملف متغيرات مشفّرًا ويطلب كلمة مرور الخزنة مرتين. داخل الملف تكتب المتغيرات كالمعتاد، لكن على القرص لا يرى أحد إلا نصًا مشفّرًا يبدأ بترويسة $ANSIBLE_VAULT. عند تشغيل دفتر اللعب تضيف --ask-vault-pass فيفكّ Ansible التشفير في الذاكرة فقط ويستخدم القيمة دون كتابتها صريحة في أي مكان. وفي بيئات الفرق تُحفظ كلمة مرور الخزنة في مدير أسرار أو متغير بيئة في نظام التكامل المستمر، لا في ملف داخل المستودع نفسه."
          ],
          "en": [
            "Ansible Vault encrypts sensitive variable files with a password, so you can store them in the Git repository with the rest of the code without repository readers seeing them. A secret is any value whose leak harms you: a database password, an API key. The strict rule: never a plaintext secret in Git, because Git history keeps every version even after deletion.",
            "Step by step: the first command creates an encrypted variables file and asks for the vault password twice. Inside the file you write variables as usual, but on disk nobody sees anything except ciphertext starting with the $ANSIBLE_VAULT header. When running the playbook you add --ask-vault-pass and Ansible decrypts in memory only, using the value without writing it plainly anywhere. In team environments the vault password lives in a secrets manager or a CI environment variable, never in a file inside the repository itself."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# إنشاء ملف أسرار مشفّر (سيطلب كلمة مرور الخزنة)\nansible-vault create group_vars/all/vault.yml\n# داخله تكتب كالمعتاد:\n#   db_password: \"كلمة-سر-قوية-هنا\"\n\n# تشغيل دفتر اللعب مع فك التشفير في الذاكرة فقط\nansible-playbook site.yml --ask-vault-pass",
          "explanation": {
            "ar": "السرّ مشفّر على القرص وفي المستودع، ولا يُفك إلا في الذاكرة وقت التشغيل بكلمة مرور الخزنة.",
            "en": "The secret is encrypted on disk and in the repository, decrypted only in memory at run time with the vault password."
          },
          "expectedOutput": "$ANSIBLE_VAULT;1.1;AES256\n613864663864... (نص مشفّر لا يُقرأ)"
        }
      },
    ],
    tables: [
      {
        title: {
          ar: "أين يعيش السر؟",
          en: "Where does a secret live?",
        },
        headers: {
          ar: ["المكان", "الحكم", "السبب"],
          en: ["Location", "Verdict", "Why"],
        },
        rows: [
          {
            cellsAr: ["Vault مشفر في Git", "صحيح", "مراجعة بلا كشف"],
            cellsEn: [
              "Vault-encrypted in Git",
              "Correct",
              "Review without exposure",
            ],
          },
          {
            cellsAr: ["نص صريح في group_vars", "ممنوع", "تاريخ Git يحفظه"],
            cellsEn: [
              "Plain text in group_vars",
              "Forbidden",
              "Git history keeps it",
            ],
          },
          {
            cellsAr: ["ملف كلمة خزنة في Git", "ممنوع", "يفتح كل الأسرار"],
            cellsEn: [
              "Vault password file in Git",
              "Forbidden",
              "Opens every secret",
            ],
          },
          {
            cellsAr: ["CI secret لملف كلمة المرور", "صحيح", "خارج المستودع"],
            cellsEn: [
              "CI secret for password file",
              "Correct",
              "Outside the repository",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "سر في سجل الأوامر",
          en: "Secret in shell history",
        },
        body: {
          ar: "كتابة كلمة الخزنة في أمر تحفظها في history. استخدم --ask-vault-pass أو ملفًا آمنًا.",
          en: "Typing the vault password in a command saves it in history. Use --ask-vault-pass or a safe file.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "نسيان no_log",
          en: "Forgetting no_log",
        },
        body: {
          ar: "مخرجات مهمة سرية قد تطبع القيمة في سجل CI العام. no_log على كل مهمة سر.",
          en: "Secret task output may print the value into public CI logs. no_log on every secret task.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كلمة خزنة واحدة لكل البيئات",
          en: "One vault password for all environments",
        },
        body: {
          ar: "تسرب staging يفتح production. vault-id منفصل لكل بيئة يحد الأثر.",
          en: "A staging leak opens production. Separate vault-id per environment limits impact.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قيمة مشفرة أولى",
          en: "First encrypted value",
        },
        prompt: {
          ar: "شفّر قيمة تجريبية بـencrypt_string وضعها في group_vars وشغّل debug بلا طباعة السر.",
          en: "Encrypt a demo value with encrypt_string, place it in group_vars, and run debug without printing the secret.",
        },
        requirements: {
          ar: ["كتلة vault في الملف", "لا سر في المخرجات"],
          en: ["Vault block in file", "No secret in output"],
        },
        hint: {
          ar: "debug يعرض طول القيمة لا القيمة.",
          en: "debug shows value length, not the value.",
        },
        solution: {
          language: "bash",
          code: "ansible-vault encrypt_string --ask-vault-pass 'demo-value' --name 'api_token'",
          explanation: {
            ar: "الاسم مقروء والقيمة مشفرة: مراجعة آمنة.",
            en: "Name readable, value encrypted: safe review.",
          },
        },
      },
      {
        title: {
          ar: "خطة تدوير",
          en: "Rotation plan",
        },
        prompt: {
          ar: "اكتب خطوات تدوير سر تسرب: تغيير القيمة الفعلية، إعادة تشفير، تشغيل، إبطال القديم.",
          en: "Write rotation steps for a leaked secret: change actual value, re-encrypt, run, revoke old.",
        },
        requirements: {
          ar: ["أربع خطوات مرتبة", "إبطال القديم أخيرًا"],
          en: ["Four ordered steps", "Revoke old last"],
        },
        hint: {
          ar: "rekey يغير كلمة الخزنة لا السر نفسه.",
          en: "rekey changes the vault password, not the secret itself.",
        },
        solution: {
          language: "bash",
          code: "ansible-vault rekey group_vars/all/vault.yml",
          explanation: {
            ar: "تدوير السر نفسه أهم من تدوير كلمة الخزنة وحدها.",
            en: "Rotating the secret itself matters more than only the vault password.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأسرار مشفرة بـVault أو غير موجودة في Git.",
      "encrypt_string يبقي البنية مقروءة والقيم مشفرة.",
      "no_log على كل مهمة تلمس سرًا.",
      "خزنة منفصلة لكل بيئة وتدوير عند التسرب.",
    ],
    takeawaysEn: [
      "Secrets are Vault-encrypted or absent from Git.",
      "encrypt_string keeps structure readable, values encrypted.",
      "no_log on every secret-touching task.",
      "Separate vault per environment; rotate on leak.",
    ],
    glossary: [
      {
        term: "Ansible Vault",
        termAr: "الخزنة",
        definition: {
          ar: "تشفير ملفات وقيم الأسرار بـAES256.",
          en: "Encrypting secret files and values with AES256.",
        },
      },
      {
        term: "vault-id",
        termAr: "هوية الخزنة",
        definition: {
          ar: "اسم خزنة بيئة بكلمة مرورها.",
          en: "Named environment vault with its password.",
        },
      },
      {
        term: "no_log",
        termAr: "إخفاء السجل",
        definition: {
          ar: "منع طباعة وسائط مهمة سرية.",
          en: "Preventing secret task arguments from printing.",
        },
      },
      {
        term: "Rotation",
        termAr: "التدوير",
        definition: {
          ar: "استبدال سر وإبطال القديم.",
          en: "Replacing a secret and revoking the old one.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ansible-vault encrypt_string --ask-vault-pass 'demo-secret-value' --name 'db_password'",
    quiz: [
      {
        questionAr: "أين تعيش كلمة مرور قاعدة بيانات في مشروع Ansible؟",
        questionEn:
          "Where does a database password live in an Ansible project?",
        optionsAr: [
          "مشفرة بـVault داخل Git",
          "نصًا في group_vars",
          "في اسم ملف",
          "في تعليق playbook",
        ],
        optionsEn: [
          "Vault-encrypted inside Git",
          "Plain text in group_vars",
          "In a file name",
          "In a playbook comment",
        ],
        answer: 0,
        explanationAr: "التشفير يسمح بالحفظ والمراجعة بلا كشف.",
        explanationEn: "Encryption allows storage and review without exposure.",
      },
      {
        questionAr: "فائدة encrypt_string على ملف مشفر كامل؟",
        questionEn: "Benefit of encrypt_string over a whole encrypted file?",
        optionsAr: [
          "أقوى تشفيرًا",
          "أسماء المتغيرات مقروءة للمراجعة",
          "بلا كلمة مرور",
          "أسرع دائمًا",
        ],
        optionsEn: [
          "Stronger encryption",
          "Variable names stay readable for review",
          "No password needed",
          "Always faster",
        ],
        answer: 1,
        explanationAr: "البنية مقروءة والقيم وحدها مشفرة.",
        explanationEn: "Structure readable, only values encrypted.",
      },
      {
        questionAr: "مهمة تستخدم سرًا وتطبع في CI. الحماية؟",
        questionEn: "A secret-using task prints in CI. Protection?",
        optionsAr: ["become", "tags", "no_log: true", "--diff"],
        optionsEn: ["become", "tags", "no_log: true", "--diff"],
        answer: 2,
        explanationAr: "no_log يخفي الوسائط والنتيجة.",
        explanationEn: "no_log hides arguments and result.",
      },
      {
        questionAr: "تسرب سر إنتاج. أول إجراء جوهري؟",
        questionEn: "Production secret leaked. First substantive action?",
        optionsAr: [
          "حذف السطر من Git فقط",
          "تغيير اسم المتغير",
          "تجاهل إن كان قديمًا",
          "تدوير السر نفسه وإبطال القديم",
        ],
        optionsEn: [
          "Only delete the Git line",
          "Rename the variable",
          "Ignore if old",
          "Rotate the secret itself and revoke the old",
        ],
        answer: 3,
        explanationAr: "الحذف لا يمحو تاريخ Git ولا التسرب.",
        explanationEn: "Deletion erases neither Git history nor the leak.",
      },
    ],
  },
  {
    slug: "dynamic-inventory-cloud",
    titleAr: "المخزون الديناميكي والسحابة (Dynamic Inventory)",
    titleEn: "Dynamic inventory: cloud plugins, tags, and constructed groups",
    summaryAr:
      "خوادم السحابة تولد وتموت باستمرار فلا ينفعها مخزون يدوي. إضافات مخزون (Inventory Plugins) تسأل السحابة عن خوادمها وتبني المجموعات من الوسوم تلقائيًا.",
    summaryEn:
      "Cloud servers are born and die constantly, so manual inventory fails them. Inventory plugins query the cloud for its servers and build groups from tags automatically.",
    duration: "70 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/inventory_guide/intro_dynamic_inventory.html",
    prerequisitesAr: ["مخزون ثابت ومجموعات وGalaxy."],
    prerequisitesEn: ["Static inventory, groups, and Galaxy."],
    objectivesAr: [
      "شرح لماذا يفشل المخزون اليدوي سحابيًا.",
      "كتابة ملف إضافة مخزون AWS أو Azure.",
      "بناء مجموعات من وسوم بـkeyed_groups.",
      "دمج مخزون ديناميكي وثابت.",
      "تقييد الاستهداف بمرشحات آمنة.",
    ],
    objectivesEn: [
      "Explain why manual inventory fails in cloud.",
      "Write an AWS or Azure inventory plugin file.",
      "Build groups from tags with keyed_groups.",
      "Combine dynamic and static inventory.",
      "Constrain targeting with safe filters.",
    ],
    explanationAr: [
      "في السحابة تُنشأ الخوادم وتُحذف آليًا: توسع تلقائي واستبدال عند عطل ونشر جديد. مخزون يدوي يصبح كاذبًا خلال ساعات. المخزون الديناميكي (Dynamic Inventory) يسأل واجهة السحابة وقت التشغيل: ما الخوادم الموجودة الآن وما وسومها؟",
      "إضافة المخزون (Inventory Plugin) ملف إعداد صغير يسمي المزود والمناطق والمرشحات. الوسوم (Tags) على الخوادم — role=web وenv=prod — تتحول بـkeyed_groups إلى مجموعات Ansible تلقائية، فيبقى playbook كما هو وتتحدث الأهداف وحدها.",
      "الخطر المقابل: مرشح واسع قد يستهدف حسابًا أو بيئة غير مقصودة. قيّد بالمنطقة والوسوم والحساب، وعاين بـansible-inventory --graph قبل أي تشغيل، تمامًا كقاعدة --list-hosts في المخزون الثابت.",
    ],
    explanationEn: [
      "In the cloud, servers are created and deleted automatically: autoscaling, replacement on failure, new deployments. Manual inventory becomes false within hours. Dynamic inventory queries the cloud API at runtime: which servers exist now and what are their tags?",
      "An inventory plugin is a small config file naming provider, regions, and filters. Tags on servers — role=web, env=prod — become automatic Ansible groups via keyed_groups, so the playbook stays the same while targets update themselves.",
      "The opposite danger: a wide filter may target an unintended account or environment. Constrain by region, tags, and account, and preview with ansible-inventory --graph before any run, exactly like the --list-hosts rule for static inventory.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: إضافة مخزون AWS",
          en: "Start here: an AWS inventory plugin",
        },
        paragraphs: {
          ar: [
            "ملف ينتهي بـaws_ec2.yml يتعرف عليه Ansible كإضافة مخزون. يحتاج مجموعة amazon.aws وبيانات اعتماد سحابة بصلاحية قراءة.",
          ],
          en: [
            "A file ending in aws_ec2.yml is recognized as an inventory plugin. It needs the amazon.aws collection and read-only cloud credentials.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# inventory/aws_ec2.yml\nplugin: amazon.aws.aws_ec2\nregions:\n  - eu-west-1\nfilters:\n  tag:env: prod\n  instance-state-name: running\nkeyed_groups:\n  - key: tags.role\n    prefix: role",
          explanation: {
            ar: "(2) plugin يسمي إضافة AWS EC2. (3-4) منطقة واحدة مقيدة. (5-7) مرشحات: وسم env=prod وحالة running فقط. (8) keyed_groups يبني مجموعات من الوسوم. (9-10) وسم role يصبح مجموعات role_web وrole_db. المعاينة: ansible-inventory -i inventory/ --graph.",
            en: "(2) plugin names the AWS EC2 plugin. (3-4) One constrained region. (5-7) Filters: env=prod tag and running state only. (8) keyed_groups builds groups from tags. (9-10) role tag becomes role_web and role_db groups. Preview: ansible-inventory -i inventory/ --graph.",
          },
          expectedOutput:
            "@all:\n  |--@role_web:\n  |  |--i-0abc123\n  |  |--i-0def456\n  |--@role_db:\n  |  |--i-0ghi789",
        },
      },
      {
        title: {
          ar: "دمج ثابت وديناميكي",
          en: "Combining static and dynamic",
        },
        paragraphs: {
          ar: [
            "مجلد مخزون واحد فيه ملف ثابت للخوادم الدائمة وإضافة سحابة للمتغيرة، وAnsible يدمجهما.",
          ],
          en: [
            "One inventory directory with a static file for permanent servers and a cloud plugin for changing ones; Ansible merges them.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "inventory/\n  hosts.yml        # static: on-prem and special hosts\n  aws_ec2.yml      # dynamic: cloud fleet\n  group_vars/\n    role_web.yml   # variables for the tag-built group",
          explanation: {
            ar: "(2) ثابت لخوادم لا تتغير. (3) ديناميكي لأسطول السحابة. (4-5) group_vars باسم المجموعة المبنية من الوسم تعمل كأي مجموعة. التشغيل: ansible-playbook -i inventory/ site.yml فيقرأ المصدرين معًا.",
            en: "(2) Static for unchanging servers. (3) Dynamic for the cloud fleet. (4-5) group_vars named after the tag-built group works like any group. Run: ansible-playbook -i inventory/ site.yml reads both sources together.",
          },
          expectedOutput:
            "$ ansible-inventory -i inventory/ --graph\n@all:\n  |--@role_web:\n  |--@onprem:",
        },
      },
      {
        title: {
          ar: "مرشحات آمنة قبل أي تشغيل",
          en: "Safe filters before any run",
        },
        paragraphs: {
          ar: [
            "كل مرشح تضييق هو حماية: حساب ومنطقة ووسم بيئة وحالة تشغيل. ثم معاينة الشجرة قبل playbook.",
          ],
          en: [
            "Every narrowing filter is protection: account, region, environment tag, running state. Then preview the tree before the playbook.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible-inventory -i inventory/ --graph\nansible role_web --list-hosts -i inventory/",
          explanation: {
            ar: "(1) شجرة المخزون كاملة للمراجعة البصرية. (2) أهداف مجموعة الويب تحديدًا. إن ظهر خادم غير متوقع توقف وراجع المرشحات والوسوم؛ لا تشغّل ثم تحقق.",
            en: "(1) Full inventory tree for visual review. (2) Web group targets specifically. If an unexpected server appears, stop and review filters and tags; never run first and check later.",
          },
          expectedOutput: "  hosts (2):\n    i-0abc123\n    i-0def456",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "ثابت أم ديناميكي؟",
          en: "Static or dynamic?",
        },
        headers: {
          ar: ["البيئة", "المخزون", "السبب"],
          en: ["Environment", "Inventory", "Why"],
        },
        rows: [
          {
            cellsAr: ["خوادم دائمة قليلة", "ثابت YAML", "بساطة ومراجعة"],
            cellsEn: [
              "Few permanent servers",
              "Static YAML",
              "Simplicity and review",
            ],
          },
          {
            cellsAr: [
              "أسطول سحابة متغير",
              "ديناميكي بوسوم",
              "الأهداف تتحدث وحدها",
            ],
            cellsEn: [
              "Changing cloud fleet",
              "Dynamic by tags",
              "Targets update themselves",
            ],
          },
          {
            cellsAr: ["مختلط", "مجلد مدمج", "كل مصدر لطبيعته"],
            cellsEn: [
              "Mixed",
              "Merged directory",
              "Each source fits its nature",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "مرشح بلا وسم بيئة",
          en: "Filter without environment tag",
        },
        body: {
          ar: "قد تستهدف staging وproduction معًا. وسم env في المرشح إلزامي عمليًا.",
          en: "You may target staging and production together. An env tag in the filter is practically mandatory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "بيانات اعتماد كاملة الصلاحية",
          en: "Full-privilege credentials",
        },
        body: {
          ar: "إضافة المخزون تحتاج قراءة فقط. صلاحية كتابة سحابية بلا داعٍ خطر سلسلة إمداد.",
          en: "Inventory plugins need read-only. Unneeded cloud write permission is a supply-chain risk.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وسوم غير منضبطة",
          en: "Undisciplined tags",
        },
        body: {
          ar: "وسم role بقيم عشوائية يبني مجموعات عشوائية. الوسوم عقد تسمية لفريق البنية.",
          en: "Random role tag values build random groups. Tags are a naming contract for the platform team.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مخزون سحابة مقيد",
          en: "Constrained cloud inventory",
        },
        prompt: {
          ar: "اكتب ملف إضافة AWS بمنطقة ووسم بيئة وحالة running ومجموعات من وسم role.",
          en: "Write an AWS plugin file with region, environment tag, running state, and groups from the role tag.",
        },
        requirements: {
          ar: ["مرشحات ثلاثة", "keyed_groups"],
          en: ["Three filters", "keyed_groups"],
        },
        hint: {
          ar: "اسم الملف ينتهي aws_ec2.yml.",
          en: "File name ends with aws_ec2.yml.",
        },
        solution: {
          language: "yaml",
          code: "plugin: amazon.aws.aws_ec2\nregions: [eu-west-1]\nfilters:\n  tag:env: prod\n  instance-state-name: running\nkeyed_groups:\n  - key: tags.role\n    prefix: role",
          explanation: {
            ar: "التقييد بالمرشحات حماية استهداف أساسية.",
            en: "Filter constraint is core targeting protection.",
          },
        },
      },
      {
        title: {
          ar: "معاينة قبل تشغيل",
          en: "Preview before running",
        },
        prompt: {
          ar: "اعرض شجرة مخزون ديناميكي وقائمة أهداف مجموعة، ودوّن ما تتحقق منه.",
          en: "Show a dynamic inventory tree and a group's target list; note what you verify.",
        },
        requirements: {
          ar: ["--graph و--list-hosts", "قائمة تحقق"],
          en: ["--graph and --list-hosts", "Checklist"],
        },
        hint: {
          ar: "ابحث عن خادم غير متوقع أولًا.",
          en: "Look for an unexpected server first.",
        },
        solution: {
          language: "bash",
          code: "ansible-inventory -i inventory/ --graph\nansible role_web --list-hosts -i inventory/",
          explanation: {
            ar: "المعاينة قبل التنفيذ قاعدة لا تتغير بتغير المصدر.",
            en: "Preview before execution is a rule unchanged by source.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السحابة المتغيرة تحتاج مخزونًا ديناميكيًا.",
      "الوسوم تبني مجموعات بـkeyed_groups.",
      "مرشحات ضيقة ومعاينة شجرة قبل التشغيل.",
      "صلاحية قراءة فقط لإضافة المخزون.",
    ],
    takeawaysEn: [
      "Changing cloud needs dynamic inventory.",
      "Tags build groups via keyed_groups.",
      "Narrow filters and tree preview before running.",
      "Read-only permission for inventory plugins.",
    ],
    glossary: [
      {
        term: "Dynamic inventory",
        termAr: "المخزون الديناميكي",
        definition: {
          ar: "أهداف تُجلب من واجهة السحابة وقت التشغيل.",
          en: "Targets fetched from the cloud API at runtime.",
        },
      },
      {
        term: "Inventory plugin",
        termAr: "إضافة المخزون",
        definition: {
          ar: "ملف إعداد يسمي مزودًا ومرشحات.",
          en: "Config file naming provider and filters.",
        },
      },
      {
        term: "keyed_groups",
        termAr: "مجموعات من مفاتيح",
        definition: {
          ar: "بناء مجموعات من قيم وسوم.",
          en: "Building groups from tag values.",
        },
      },
      {
        term: "Tag",
        termAr: "الوسم",
        definition: {
          ar: "علامة على مورد سحابي مثل role=web.",
          en: "Label on a cloud resource like role=web.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "plugin: amazon.aws.aws_ec2\nregions:\n  - eu-west-1\nfilters:\n  tag:env: prod\n  instance-state-name: running\nkeyed_groups:\n  - key: tags.role\n    prefix: role",
    quiz: [
      {
        questionAr: "لماذا يفشل مخزون يدوي مع توسع تلقائي؟",
        questionEn: "Why does manual inventory fail with autoscaling?",
        optionsAr: [
          "الخوادم تولد وتموت فتصبح القائمة كاذبة",
          "لأنه YAML",
          "لأنه بلا وسوم",
          "لأنه بطيء القراءة",
        ],
        optionsEn: [
          "Servers are born and die, making the list false",
          "Because it is YAML",
          "Because it has no tags",
          "Because it reads slowly",
        ],
        answer: 0,
        explanationAr: "الأهداف المتغيرة تحتاج مصدرًا حيًا.",
        explanationEn: "Changing targets need a live source.",
      },
      {
        questionAr: "keyed_groups على tags.role يبني؟",
        questionEn: "keyed_groups on tags.role builds?",
        optionsAr: [
          "متغيرات سرية",
          "مجموعات مثل role_web وrole_db",
          "قوالب",
          "معالجات",
        ],
        optionsEn: [
          "Secret variables",
          "Groups like role_web and role_db",
          "Templates",
          "Handlers",
        ],
        answer: 1,
        explanationAr: "قيم الوسم تصبح أسماء مجموعات.",
        explanationEn: "Tag values become group names.",
      },
      {
        questionAr: "أهم مرشح أمان في مخزون سحابة؟",
        questionEn: "Most important safety filter in cloud inventory?",
        optionsAr: [
          "لون الخادم",
          "حجم القرص",
          "وسم البيئة env",
          "اسم المنطقة وحده",
        ],
        optionsEn: [
          "Server color",
          "Disk size",
          "Environment tag env",
          "Region name alone",
        ],
        answer: 2,
        explanationAr: "وسم البيئة يمنع خلط staging بـproduction.",
        explanationEn: "The env tag prevents mixing staging with production.",
      },
      {
        questionAr: "صلاحية بيانات اعتماد إضافة المخزون؟",
        questionEn: "Credential permission for an inventory plugin?",
        optionsAr: ["إدارة كاملة", "حذف موارد", "بلا أي صلاحية", "قراءة فقط"],
        optionsEn: [
          "Full admin",
          "Delete resources",
          "No permission at all",
          "Read-only",
        ],
        answer: 3,
        explanationAr: "الإضافة تقرأ الأهداف ولا تغيّر السحابة.",
        explanationEn: "The plugin reads targets and changes no cloud state.",
      },
    ],
  },
  {
    slug: "awx-automation-controller-intro",
    titleAr: "مدخل AWX ووحدة التحكم (AWX Introduction)",
    titleEn: "AWX introduction: job templates, credentials, surveys, and RBAC",
    summaryAr:
      "AWX واجهة ويب وواجهة برمجية لتشغيل Ansible جماعيًا: قوالب مهام وبيانات اعتماد مشفرة واستبيانات وصلاحيات RBAC وجدولة، بدل تشغيل كل مهندس من جهازه بمفاتيحه.",
    summaryEn:
      "AWX is a web UI and API for running Ansible as a team: job templates, encrypted credentials, surveys, RBAC permissions, and scheduling, instead of every engineer running from their laptop with their keys.",
    duration: "70 دقيقة",
    source: "https://docs.ansible.com/projects/awx/en/latest/",
    prerequisitesAr: ["playbooks ومخزون وVault."],
    prerequisitesEn: ["Playbooks, inventory, and Vault."],
    objectivesAr: [
      "شرح مشكلة التشغيل الفردي من الأجهزة.",
      "تمييز AWX من Ansible Automation Platform.",
      "وصف قالب مهمة ومكوناته.",
      "إدارة بيانات اعتماد وصلاحيات RBAC.",
      "استبيان Survey لمدخلات آمنة محدودة.",
    ],
    objectivesEn: [
      "Explain the laptop-run problem.",
      "Distinguish AWX from Ansible Automation Platform.",
      "Describe a job template and its parts.",
      "Manage credentials and RBAC permissions.",
      "Surveys for safe bounded inputs.",
    ],
    explanationAr: [
      "حين يكبر الفريق يصبح تشغيل كل مهندس من جهازه فوضى: مفاتيح SSH موزعة، لا سجل موحد لمن شغّل ماذا، وإصدارات Ansible مختلفة. AWX — المشروع مفتوح المصدر خلف Ansible Automation Platform التجاري — يركّز التشغيل في خدمة واحدة بواجهة ويب وواجهة برمجية.",
      "قالب المهمة (Job Template) يربط مشروع Git ومخزونًا وبيانات اعتماد وplaybook في زر تشغيل واحد محكوم. بيانات الاعتماد (Credentials) مشفرة داخل AWX فلا يراها المشغّل ولا تنتشر مفاتيحه. والصلاحيات RBAC تقرر من يشغّل أي قالب على أي بيئة.",
      "الاستبيان (Survey) يطلب مدخلات محدودة آمنة عند التشغيل — اسم بيئة من قائمة مثلًا — بدل متغيرات حرة خطرة. والجدولة تشغّل فحوص انحراف دورية، وسجل المهام يوثق كل تشغيل ومخرجاته للتدقيق.",
    ],
    explanationEn: [
      "As teams grow, every engineer running from their laptop becomes chaos: scattered SSH keys, no unified record of who ran what, differing Ansible versions. AWX — the open-source project behind the commercial Ansible Automation Platform — centralizes execution in one service with web UI and API.",
      "A job template binds a Git project, inventory, credentials, and playbook into one governed run button. Credentials are encrypted inside AWX so operators never see them and keys do not spread. RBAC permissions decide who runs which template on which environment.",
      "A survey requests bounded safe inputs at launch — an environment name from a list, say — instead of dangerous free variables. Scheduling runs periodic drift checks, and job history records every run and output for audit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مكونات قالب مهمة",
          en: "Start here: job template components",
        },
        paragraphs: {
          ar: ["قالب مهمة واحد يجمع خمسة عناصر. فهمها هو فهم AWX كله تقريبًا."],
          en: [
            "One job template combines five elements. Understanding them is nearly understanding all of AWX.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# Job Template: deploy-web-prod\nproject: sanad-infra (Git)\ninventory: production (dynamic AWS)\nplaybook: site.yml\ncredentials: prod-ssh-key (encrypted)\nlimit: role_web\nsurvey: app_version (list of allowed versions)",
          explanation: {
            ar: "(2) مشروع Git مصدر playbooks. (3) مخزون إنتاج ديناميكي. (4) playbook المحدد. (5) بيانات اعتماد مشفرة لا يراها المشغّل. (6) limit يضيق الأهداف. (7) استبيان يطلب نسخة من قائمة مسموحة. زر Launch يشغّل هذا كله بسجل موثق.",
            en: "(2) Git project as playbook source. (3) Dynamic production inventory. (4) The specific playbook. (5) Encrypted credentials the operator never sees. (6) limit narrows targets. (7) Survey asks a version from an allowed list. Launch runs all this with a recorded history.",
          },
          expectedOutput:
            "Job 142: deploy-web-prod  status=successful  duration=3m12s",
        },
      },
      {
        title: {
          ar: "صلاحيات RBAC بلا مفاتيح منتشرة",
          en: "RBAC without scattered keys",
        },
        paragraphs: {
          ar: [
            "مهندس جديد يحتاج تشغيل نشر staging لا مفاتيح production. RBAC يعطيه قالبًا واحدًا بلا رؤية أسرار.",
          ],
          en: [
            "A new engineer needs to run staging deploys, not production keys. RBAC grants one template with no secret visibility.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# Teams and roles in AWX\nteam: web-operators\n  - execute: deploy-web-staging\n  - view: production-inventory\n  # no execute on deploy-web-prod\n  # no credential visibility anywhere",
          explanation: {
            ar: "(2) فريق مشغّلين. (3) صلاحية تنفيذ قالب staging فقط. (4) رؤية مخزون الإنتاج بلا تنفيذ. (5-6) لا تنفيذ إنتاج ولا رؤية بيانات اعتماد. مبدأ أقل صلاحية على مستوى الفريق كله.",
            en: "(2) Operators team. (3) Execute permission on staging template only. (4) View production inventory without executing. (5-6) No production execute, no credential visibility. Least privilege at team scale.",
          },
          expectedOutput:
            "# Operator launches staging; production template is not runnable by them",
        },
      },
      {
        title: {
          ar: "جدولة فحص انحراف",
          en: "Scheduling drift checks",
        },
        paragraphs: {
          ar: [
            "قالب فحص بـ--check مجدول ليليًا يكشف انحراف الإنتاج عن الكود قبل أن يصبح حادثًا.",
          ],
          en: [
            "A --check template scheduled nightly reveals production drift from code before it becomes an incident.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# Job Template: drift-check-prod\nplaybook: site.yml\njob_type: check\nschedule: "0 2 * * *"  # nightly 02:00\nnotification: team-channel on failure or changes',
          explanation: {
            ar: "(3) job_type: check محاكاة بلا تطبيق. (4) جدولة ليلية. (5) تنبيه عند فشل أو ظهور تغييرات متوقعة تعني انحرافًا. هكذا يتحول check mode من عادة فردية إلى رقابة مؤسسية.",
            en: "(3) job_type: check simulates without applying. (4) Nightly schedule. (5) Notify on failure or expected changes meaning drift. Check mode thus becomes institutional oversight, not just individual habit.",
          },
          expectedOutput:
            "Job 143: drift-check-prod  status=successful  changed=0",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جهاز فردي أم AWX؟",
          en: "Laptop or AWX?",
        },
        headers: {
          ar: ["الجانب", "من الجهاز", "AWX"],
          en: ["Aspect", "From laptop", "AWX"],
        },
        rows: [
          {
            cellsAr: ["المفاتيح", "موزعة على مهندسين", "مشفرة مركزيًا"],
            cellsEn: [
              "Keys",
              "Scattered across engineers",
              "Centrally encrypted",
            ],
          },
          {
            cellsAr: ["السجل", "ذاكرة أفراد", "تاريخ مهام موثق"],
            cellsEn: ["Record", "Individual memory", "Recorded job history"],
          },
          {
            cellsAr: ["الصلاحيات", "من يملك مفتاحًا", "RBAC بقوالب"],
            cellsEn: ["Permissions", "Whoever holds a key", "RBAC by template"],
          },
          {
            cellsAr: ["الجدولة", "يدوية", "فحوص دورية آلية"],
            cellsEn: ["Scheduling", "Manual", "Automated periodic checks"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "note",
        title: {
          ar: "AWX بديل عن Git ومراجعة",
          en: "AWX as a substitute for Git and review",
        },
        body: {
          ar: "AWX يشغّل ما في Git؛ جودة playbook ومراجعته تبقى مسؤوليتك قبل القالب.",
          en: "AWX runs what is in Git; playbook quality and review remain your responsibility before the template.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "بيانات اعتماد مرئية للمشغلين",
          en: "Credentials visible to operators",
        },
        body: {
          ar: "قيمة AWX أن المشغّل يشغّل بلا رؤية السر. أي إعداد يكشفها يهدم النموذج.",
          en: "AWX's value is operators running without seeing secrets. Any setup exposing them breaks the model.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استبيان بمتغيرات حرة خطرة",
          en: "Survey with dangerous free variables",
        },
        body: {
          ar: "مدخلات الاستبيان قوائم وحدود آمنة، لا نص حر يصبح أمرًا على الإنتاج.",
          en: "Survey inputs are safe lists and bounds, not free text becoming a production command.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمم قالب مهمة",
          en: "Design a job template",
        },
        prompt: {
          ar: "اكتب مكونات قالب نشر staging: مشروع ومخزون وplaybook وبيانات اعتماد واستبيان نسخة.",
          en: "Write staging deploy template components: project, inventory, playbook, credentials, version survey.",
        },
        requirements: {
          ar: ["خمسة مكونات", "استبيان مقيد"],
          en: ["Five components", "Bounded survey"],
        },
        hint: {
          ar: "النسخة من قائمة مسموحة لا نص حر.",
          en: "Version from an allowed list, not free text.",
        },
        solution: {
          language: "yaml",
          code: "project: sanad-infra\ninventory: staging\nplaybook: site.yml\ncredentials: staging-ssh-key\nsurvey: app_version (allowed list)",
          explanation: {
            ar: "القالب زر تشغيل محكوم لا أمر حر.",
            en: "A template is a governed run button, not a free command.",
          },
        },
      },
      {
        title: {
          ar: "صلاحيات فريق",
          en: "Team permissions",
        },
        prompt: {
          ar: "صمم RBAC لفريق يشغّل staging ويرى production دون تنفيذه أو رؤية أسراره.",
          en: "Design RBAC for a team executing staging and viewing production without executing it or seeing secrets.",
        },
        requirements: {
          ar: ["execute وview منفصلان", "لا رؤية اعتماد"],
          en: ["Separate execute and view", "No credential visibility"],
        },
        hint: {
          ar: "أقل صلاحية على مستوى القالب.",
          en: "Least privilege at template level.",
        },
        solution: {
          language: "yaml",
          code: "team: web-operators\n  execute: [deploy-web-staging]\n  view: [production-inventory]",
          explanation: {
            ar: "فصل التنفيذ عن الرؤية وعن الأسرار.",
            en: "Separating execute, view, and secrets.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AWX يركّز تشغيل Ansible للفريق بسجل وصلاحيات.",
      "قالب المهمة زر محكوم: مشروع ومخزون واعتماد وplaybook.",
      "بيانات الاعتماد مشفرة لا يراها المشغّل.",
      "الاستبيان مدخلات مقيدة والجدولة رقابة انحراف.",
    ],
    takeawaysEn: [
      "AWX centralizes team Ansible execution with history and permissions.",
      "A job template is a governed button: project, inventory, credentials, playbook.",
      "Credentials are encrypted; operators never see them.",
      "Surveys bound inputs; scheduling watches drift.",
    ],
    glossary: [
      {
        term: "AWX",
        termAr: "AWX",
        definition: {
          ar: "واجهة ويب وAPI مفتوحة لتشغيل Ansible جماعيًا.",
          en: "Open web UI and API for team Ansible execution.",
        },
      },
      {
        term: "Job template",
        termAr: "قالب المهمة",
        definition: {
          ar: "ربط مشروع ومخزون واعتماد وplaybook بزر تشغيل.",
          en: "Binding project, inventory, credentials, playbook into a run button.",
        },
      },
      {
        term: "RBAC",
        termAr: "التحكم بالصلاحيات حسب الدور",
        definition: {
          ar: "من يشغّل ماذا على أي بيئة.",
          en: "Who runs what on which environment.",
        },
      },
      {
        term: "Survey",
        termAr: "الاستبيان",
        definition: {
          ar: "مدخلات مقيدة آمنة عند التشغيل.",
          en: "Bounded safe inputs at launch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Job Template: deploy-web-prod\nproject: sanad-infra (Git)\ninventory: production (dynamic AWS)\nplaybook: site.yml\ncredentials: prod-ssh-key (encrypted)\nlimit: role_web",
    quiz: [
      {
        questionAr: "قيمة AWX الأساسية لفريق؟",
        questionEn: "AWX's core value for a team?",
        optionsAr: [
          "تشغيل مركزي محكوم بسجل وصلاحيات وبلا مفاتيح منتشرة",
          "كتابة playbooks تلقائيًا",
          "استبدال Git",
          "تسريع SSH",
        ],
        optionsEn: [
          "Central governed execution with history, permissions, no scattered keys",
          "Writing playbooks automatically",
          "Replacing Git",
          "Speeding SSH",
        ],
        answer: 0,
        explanationAr: "الحوكمة والسجل والأسرار المركزية هي القيمة.",
        explanationEn:
          "Governance, history, and central secrets are the value.",
      },
      {
        questionAr: "قالب المهمة يربط ماذا؟",
        questionEn: "A job template binds what?",
        optionsAr: [
          "خادمين فقط",
          "مشروع ومخزون وبيانات اعتماد وplaybook",
          "مستخدمًا وكلمة مرور",
          "قالب Jinja2 وحده",
        ],
        optionsEn: [
          "Two servers only",
          "Project, inventory, credentials, and playbook",
          "A user and password",
          "A Jinja2 template alone",
        ],
        answer: 1,
        explanationAr: "الزر المحكوم يجمع عناصر التشغيل كلها.",
        explanationEn: "The governed button combines all run elements.",
      },
      {
        questionAr: "مشغّل AWX يرى بيانات الاعتماد؟",
        questionEn: "Does an AWX operator see credentials?",
        optionsAr: [
          "نعم دائمًا",
          "نعم بعد أول تشغيل",
          "لا؛ مشفرة ويشغّل دون رؤيتها",
          "نعم في السجل",
        ],
        optionsEn: [
          "Yes always",
          "Yes after first run",
          "No; encrypted, they run without seeing them",
          "Yes in logs",
        ],
        answer: 2,
        explanationAr: "إخفاء السر عن المشغّل جوهر النموذج.",
        explanationEn: "Hiding secrets from operators is the model's core.",
      },
      {
        questionAr: "استبيان آمن لنسخة تطبيق؟",
        questionEn: "Safe survey for an app version?",
        optionsAr: [
          "نص حر أي شيء",
          "أمر shell",
          "كلمة مرور",
          "قائمة نسخ مسموحة يختار منها",
        ],
        optionsEn: [
          "Any free text",
          "A shell command",
          "A password",
          "An allowed-version list to pick from",
        ],
        answer: 3,
        explanationAr: "المدخلات المقيدة تمنع أوامر حرة على الإنتاج.",
        explanationEn: "Bounded inputs prevent free commands on production.",
      },
    ],
  },
  {
    slug: "testing-molecule-lint",
    titleAr: "الاختبار: Lint وMolecule (Testing with Molecule)",
    titleEn: "Testing: ansible-lint, syntax checks, and Molecule scenarios",
    summaryAr:
      "إعداد بلا اختبار أمل لا هندسة. ansible-lint يفحص الأسلوب والممارسات، وMolecule يشغّل الدور على حاوية مؤقتة ويتحقق من النتيجة وidempotency آليًا.",
    summaryEn:
      "Untested configuration is hope, not engineering. ansible-lint checks style and practices, and Molecule runs the role on a throwaway container verifying result and idempotency automatically.",
    duration: "85 دقيقة",
    source: "https://ansible.readthedocs.io/projects/molecule/",
    prerequisitesAr: ["أدوار وplaybooks وcheck mode."],
    prerequisitesEn: ["Roles, playbooks, and check mode."],
    objectivesAr: [
      "تشغيل ansible-lint وإصلاح ملاحظاته.",
      "بناء سيناريو Molecule لدور.",
      "فهم مراحل create وconverge وverify وdestroy.",
      "اختبار idempotency بإعادة converge.",
      "ربط الاختبار ببوابة CI.",
    ],
    objectivesEn: [
      "Run ansible-lint and fix its findings.",
      "Build a Molecule scenario for a role.",
      "Understand create, converge, verify, destroy stages.",
      "Test idempotency by re-converging.",
      "Wire tests into a CI gate.",
    ],
    explanationAr: [
      "أخطاء الإعداد تظهر في الإنتاج إن لم تظهر في الاختبار. طبقات الفحص متدرجة: --syntax-check للبنية، وansible-lint للأسلوب والممارسات الخطرة كغياب FQCN أو no_log، وMolecule للسلوك الفعلي على بيئة مؤقتة تشبه الهدف.",
      "Molecule يبني سيناريو اختبار لدور: create ينشئ حاوية أو آلة مؤقتة، وconverge يشغّل الدور عليها، وverify يتحقق من النتيجة بمهام تأكيد، وidempotence يعيد التشغيل ويطالب changed=0، وdestroy ينظف. دور يجتاز هذا كله جدير بالمشاركة.",
      "الاختبار الجيد يفشل قبل الإصلاح وينجح بعده، ويعمل في CI على كل طلب سحب. ابدأ بسيناريو واحد لدورك الأهم بدل تغطية شكلية لكل شيء، ثم وسّع مع كل عطل حقيقي يتحول إلى حالة اختبار دائمة.",
    ],
    explanationEn: [
      "Configuration errors appear in production if not in tests. Check layers ascend: --syntax-check for structure, ansible-lint for style and dangerous practices like missing FQCN or no_log, and Molecule for actual behavior on a throwaway environment resembling the target.",
      "Molecule builds a test scenario for a role: create makes a temporary container or machine, converge runs the role on it, verify asserts the result, idempotence reruns demanding changed=0, and destroy cleans up. A role passing all this deserves sharing.",
      "A good test fails before the fix and passes after, running in CI on every pull request. Start with one scenario for your most important role instead of shallow coverage of everything, then expand as each real incident becomes a permanent test case.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: lint قبل أي شيء",
          en: "Start here: lint before anything",
        },
        paragraphs: {
          ar: [
            "ansible-lint يقرأ playbooks والأدوار ويشير لممارسات خطرة بأسماء قواعد واضحة. ثبّته في بيئتك وشغّله على مشروعك.",
          ],
          en: [
            "ansible-lint reads playbooks and roles, flagging dangerous practices with clear rule names. Install it in your environment and run it on your project.",
          ],
        },
        code: {
          language: "bash",
          snippet: "pip install ansible-lint\nansible-lint site.yml roles/",
          explanation: {
            ar: "(1) تثبيت أداة الفحص في بيئة Ansible نفسها. (2) فحص playbook والأدوار. الملاحظات بأسماء مثل fqcn وno-log وname مع مواضعها. أصلح الحقيقي منها ولا تعطل القواعد جملة؛ عطّل قاعدة واحدة بتعليق مبرر عند الحاجة.",
            en: "(1) Install the linter in the same Ansible environment. (2) Check playbook and roles. Findings carry names like fqcn, no-log, and name with locations. Fix the real ones; never disable rules wholesale — disable one with a justified comment when needed.",
          },
          expectedOutput:
            "WARNING  Listing 2 violation(s) that are fatal\nfqcn[action-core]: Use FQCN for builtin module actions (copy).\nsite.yml:8 Task/Handler: Ensure greeting file exists",
        },
      },
      {
        title: {
          ar: "سيناريو Molecule لدور",
          en: "A Molecule scenario for a role",
        },
        paragraphs: {
          ar: [
            "ملف molecule.yml يعرّف بيئة الاختبار، وconverge.yml يشغّل الدور، وverify.yml يؤكد النتيجة.",
          ],
          en: [
            "molecule.yml defines the test environment, converge.yml runs the role, and verify.yml asserts the result.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# roles/webserver/molecule/default/molecule.yml\ndriver:\n  name: docker\nplatforms:\n  - name: instance\n    image: geerlingguy/docker-ubuntu2404-ansible:latest\nprovisioner:\n  name: ansible\nverifier:\n  name: ansible",
          explanation: {
            ar: "(2-3) driver docker: بيئة الاختبار حاوية مؤقتة. (4-6) منصة بصورة Ubuntu مهيأة لـAnsible. (7-8) provisioner يشغّل الدور بـAnsible. (9-10) verifier يتحقق بمهام Ansible تأكيدية. التشغيل: molecule test فينفذ المراحل كلها وينظف بعده.",
            en: "(2-3) docker driver: test environment is a throwaway container. (4-6) Platform with an Ansible-ready Ubuntu image. (7-8) provisioner runs the role with Ansible. (9-10) verifier asserts with Ansible tasks. Run: molecule test executes all stages and cleans up.",
          },
          expectedOutput:
            "INFO     Running default > converge\nINFO     Running default > idempotence\nINFO     Idempotence completed successfully.\nINFO     Running default > verify",
        },
      },
      {
        title: {
          ar: "تحقق يؤكد النتيجة فعلًا",
          en: "Verify that truly asserts",
        },
        paragraphs: {
          ar: [
            "verify بمهام assert يطالب بواقع محدد: ملف موجود بمحتوى، وخدمة تستجيب. بلا تأكيد لا اختبار.",
          ],
          en: [
            "verify with assert tasks demands specific reality: file exists with content, service responds. Without assertions there is no test.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# molecule/default/verify.yml\n- name: Verify\n  hosts: all\n  tasks:\n    - name: Config file exists with port\n      ansible.builtin.command: grep -q 'listen 8080' /etc/nginx/conf.d/app.conf\n      changed_when: false\n    - name: Assert rendered port\n      ansible.builtin.assert:\n        that:\n          - true",
          explanation: {
            ar: "(5) فحص محتوى ملف الإعداد فعليًا. (7) قراءة لا تغيّر. (8) assert مهمة تأكيد تنهار إن كذب الشرط. اجعل التأكيدات على ما يهم المستخدم: خدمة تستجيب وإعداد صحيح، لا مجرد وجود ملفات.",
            en: "(5) Actually checking config file content. (7) Reading changes nothing. (8) assert fails the run if the condition is false. Assert what matters to users: service responding and correct config, not mere file existence.",
          },
          expectedOutput:
            "TASK [Config file exists with port] ********************************************\nok: [instance]",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "طبقات الاختبار",
          en: "Testing layers",
        },
        headers: {
          ar: ["الطبقة", "تكشف", "السرعة"],
          en: ["Layer", "Catches", "Speed"],
        },
        rows: [
          {
            cellsAr: ["--syntax-check", "بنية مكسورة", "ثوانٍ"],
            cellsEn: ["--syntax-check", "Broken structure", "Seconds"],
          },
          {
            cellsAr: ["ansible-lint", "ممارسات خطرة", "ثوانٍ"],
            cellsEn: ["ansible-lint", "Dangerous practices", "Seconds"],
          },
          {
            cellsAr: ["--check --diff", "أثر على هدف حقيقي", "دقائق"],
            cellsEn: ["--check --diff", "Effect on a real target", "Minutes"],
          },
          {
            cellsAr: ["Molecule", "سلوك وidempotency", "دقائق"],
            cellsEn: ["Molecule", "Behavior and idempotency", "Minutes"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعطيل قواعد lint جملة",
          en: "Disabling lint rules wholesale",
        },
        body: {
          ar: "كل قاعدة معطلة بلا مبرر ثغرة ممارسة. أصلح أو عطّل واحدة بتعليق يشرح.",
          en: "Every unjustified disabled rule is a practice hole. Fix, or disable one with an explaining comment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "verify بلا تأكيد حقيقي",
          en: "verify without real assertions",
        },
        body: {
          ar: "تشغيل الدور بلا فحص نتيجة يثبت أنه لم ينهار فقط. أكّد محتوى وخدمة وسلوكًا.",
          en: "Running the role without checking results proves only it did not crash. Assert content, service, behavior.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اختبار على إنتاج مباشرة",
          en: "Testing directly on production",
        },
        body: {
          ar: "بيئة Molecule مؤقتة معزولة هي مكان التجربة؛ الإنتاج مكان check وlimit ومراقبة.",
          en: "Molecule's isolated throwaway environment is the experiment place; production gets check, limit, and monitoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "lint نظيف",
          en: "Clean lint",
        },
        prompt: {
          ar: "شغّل ansible-lint على playbook وأصلح ملاحظتين حقيقيتين موثقًا قبل وبعد.",
          en: "Run ansible-lint on a playbook and fix two real findings, documenting before and after.",
        },
        requirements: {
          ar: ["ملاحظتان مصلحتان", "لا تعطيل جماعي"],
          en: ["Two findings fixed", "No wholesale disabling"],
        },
        hint: {
          ar: "fqcn وname أسرع إصلاحات.",
          en: "fqcn and name are the fastest fixes.",
        },
        solution: {
          language: "bash",
          code: "pip install ansible-lint\nansible-lint site.yml",
          explanation: {
            ar: "lint بوابة أسلوب وممارسة قبل CI.",
            en: "lint is a style and practice gate before CI.",
          },
        },
      },
      {
        title: {
          ar: "سيناريو دورك",
          en: "Your role scenario",
        },
        prompt: {
          ar: "ابنِ سيناريو Molecule لدور webserver بتحقق محتوى ملف وتشغيل molecule test.",
          en: "Build a Molecule scenario for the webserver role with file-content verification; run molecule test.",
        },
        requirements: {
          ar: ["molecule.yml وverify", "idempotence ناجحة"],
          en: ["molecule.yml and verify", "Idempotence passing"],
        },
        hint: {
          ar: "ابدأ بصورة Ubuntu مهيأة لـAnsible.",
          en: "Start with an Ansible-ready Ubuntu image.",
        },
        solution: {
          language: "bash",
          code: "cd roles/webserver\nmolecule test",
          explanation: {
            ar: "مراحل create إلى destroy تثبت الدور كاملًا.",
            en: "Create-to-destroy stages prove the whole role.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقات: syntax ثم lint ثم check ثم Molecule.",
      "Molecule يختبر سلوك الدور وidempotency آليًا.",
      "verify بتأكيدات حقيقية لا مجرد تشغيل.",
      "كل عطل حقيقي يصبح حالة اختبار دائمة.",
    ],
    takeawaysEn: [
      "Layers: syntax, lint, check, Molecule.",
      "Molecule tests role behavior and idempotency automatically.",
      "verify needs real assertions, not just running.",
      "Every real incident becomes a permanent test case.",
    ],
    glossary: [
      {
        term: "ansible-lint",
        termAr: "فاحص الأسلوب",
        definition: {
          ar: "أداة قواعد ممارسات لـplaybooks والأدوار.",
          en: "Practice-rules checker for playbooks and roles.",
        },
      },
      {
        term: "Molecule",
        termAr: "Molecule",
        definition: {
          ar: "إطار اختبار أدوار على بيئات مؤقتة.",
          en: "Role testing framework on throwaway environments.",
        },
      },
      {
        term: "converge",
        termAr: "التقارب الاختباري",
        definition: {
          ar: "تشغيل الدور على بيئة الاختبار.",
          en: "Running the role on the test environment.",
        },
      },
      {
        term: "assert",
        termAr: "التأكيد",
        definition: {
          ar: "مهمة تنهار إن كذب شرطها.",
          en: "Task failing if its condition is false.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "pip install ansible-lint\nansible-lint site.yml roles/\ncd roles/webserver && molecule test",
    quiz: [
      {
        questionAr: "ترتيب طبقات الفحص من الأسرع؟",
        questionEn: "Check layers from fastest?",
        optionsAr: [
          "syntax ثم lint ثم check ثم Molecule",
          "Molecule أولًا دائمًا",
          "check قبل syntax",
          "lint بعد الإنتاج",
        ],
        optionsEn: [
          "syntax, lint, check, Molecule",
          "Molecule always first",
          "check before syntax",
          "lint after production",
        ],
        answer: 0,
        explanationAr: "الأرخص والأسرع أولًا في كل بوابة.",
        explanationEn: "Cheapest and fastest first at every gate.",
      },
      {
        questionAr: "مرحلة idempotence في Molecule تطالب بـ؟",
        questionEn: "Molecule idempotence stage demands?",
        optionsAr: [
          "حذف الحاوية",
          "إعادة converge بـchanged=0",
          "تغيير كل شيء",
          "نجاح lint فقط",
        ],
        optionsEn: [
          "Deleting the container",
          "Re-converge with changed=0",
          "Changing everything",
          "lint success only",
        ],
        answer: 1,
        explanationAr: "التشغيل الثاني بلا تغيير يثبت idempotency.",
        explanationEn: "Second run with no change proves idempotency.",
      },
      {
        questionAr: "verify قوي يؤكد ماذا؟",
        questionEn: "Strong verify asserts what?",
        optionsAr: [
          "وجود مجلد فقط",
          "نجاح converge وحده",
          "محتوى وخدمة وسلوك يهم المستخدم",
          "اسم الدور",
        ],
        optionsEn: [
          "Folder existence only",
          "converge success alone",
          "Content, service, and user-relevant behavior",
          "Role name",
        ],
        answer: 2,
        explanationAr: "التأكيد على النتيجة لا على عدم الانهيار.",
        explanationEn: "Assert the result, not merely non-crashing.",
      },
      {
        questionAr: "ملاحظة lint مزعجة لكن صحيحة. التصرف؟",
        questionEn: "An annoying but correct lint finding. Action?",
        optionsAr: [
          "تعطيل lint كله",
          "حذف playbook",
          "تجاهل CI",
          "إصلاحها أو تعطيل قاعدة واحدة بمبرر مكتوب",
        ],
        optionsEn: [
          "Disable all lint",
          "Delete the playbook",
          "Ignore CI",
          "Fix it or disable one rule with written justification",
        ],
        answer: 3,
        explanationAr: "التعطيل الجماعي يهدم البوابة.",
        explanationEn: "Wholesale disabling destroys the gate.",
      },
    ],
  },
  {
    slug: "cicd-rolling-performance",
    titleAr: "CI/CD والنشر المتدحرج والأداء (CI/CD, Rolling, Performance)",
    titleEn:
      "CI/CD pipelines, rolling updates with serial, and performance tuning",
    summaryAr:
      "أنبوب CI يفحص كل طلب سحب: lint وsyntax وMolecule، ثم نشر متدحرج بـserial يحدّث خادمًا خادمًا، وضبط أداء بـforks وpipelining وذاكرة حقائق.",
    summaryEn:
      "A CI pipeline checks every pull request: lint, syntax, and Molecule, then rolling deployment with serial updates server by server, with performance tuning via forks, pipelining, and fact caching.",
    duration: "85 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_strategies.html",
    prerequisitesAr: ["اختبار Molecule وlint وأدوار."],
    prerequisitesEn: ["Molecule testing, lint, and roles."],
    objectivesAr: [
      "بناء أنبوب CI لفحص Ansible.",
      "نشر متدحرج بـserial وmax_fail_percentage.",
      "ضبط forks وpipelining للأداء.",
      "ذاكرة حقائق لتسريع التشغيلات.",
      "فصل بوابات فحص عن نشر إنتاجي.",
    ],
    objectivesEn: [
      "Build a CI pipeline checking Ansible.",
      "Rolling deployment with serial and max_fail_percentage.",
      "Tune forks and pipelining for performance.",
      "Fact caching to speed runs.",
      "Separate check gates from production deployment.",
    ],
    explanationAr: [
      "كل تغيير إعداد يمر بطلب سحب وأنبوب CI: syntax وlint وMolecule تعمل آليًا قبل المراجعة البشرية، فيصل المراجع إلى تغيير مثبت الأساسيات. النشر بعد الدمج خطوة منفصلة محكومة، لا نتيجة جانبية لدمج كود.",
      "النشر المتدحرج (Rolling Update) يحدّث مجموعة خوادم دفعات صغيرة بـserial: خادم واحد أو نسبة، مع فحص صحة بين الدفعات. max_fail_percentage يوقف النشر إن تجاوز الفشل حدًا، فلا يتحول عطل نسخة جديدة إلى سقوط الأسطول كله.",
      "الأداء له مقابض واضحة: forks عدد الاتصالات المتوازية، وpipelining يقلل رحلات SSH، وذاكرة الحقائق (Fact Caching) تحفظ حقائق الخوادم بين التشغيلات. اضبطها بقياس زمن تشغيل حقيقي لا بتخمين، وراقب حمل عقدة التحكم والشبكة.",
    ],
    explanationEn: [
      "Every configuration change goes through a pull request and CI pipeline: syntax, lint, and Molecule run automatically before human review, so reviewers see a change with proven basics. Deployment after merge is a separate governed step, not a side effect of merging code.",
      "Rolling updates refresh a server group in small batches with serial: one server or a percentage, with health checks between batches. max_fail_percentage halts deployment if failures exceed a limit, so a bad new version cannot fell the whole fleet.",
      "Performance has clear knobs: forks for parallel connections, pipelining to reduce SSH trips, and fact caching to keep server facts between runs. Tune by measuring real run time, not guessing, and watch control-node and network load.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أنبوب فحص GitHub Actions",
          en: "Start here: a GitHub Actions check pipeline",
        },
        paragraphs: {
          ar: [
            "أنبوب يفحص كل طلب سحب بثلاث بوابات سريعة. لا نشر هنا؛ الفحص والنشر منفصلان قصدًا.",
          ],
          en: [
            "A pipeline checking every pull request with three fast gates. No deployment here; checking and deploying are deliberately separate.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/workflows/ansible-ci.yml\nname: Ansible CI\non: [pull_request]\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Install Ansible and lint\n        run: pip install ansible-core ansible-lint\n      - name: Syntax check\n        run: ansible-playbook site.yml --syntax-check\n      - name: Lint\n        run: ansible-lint site.yml roles/",
          explanation: {
            ar: "(3) يعمل على كل طلب سحب. (5) مهمة فحص واحدة. (8) جلب الكود. (10) تثبيت أدوات بإصدارات مشروعك المثبتة عمليًا. (12) بوابة بنية. (14) بوابة ممارسات. Molecule يضاف مهمة أثقل بعد نجاح السريعين.",
            en: "(3) Runs on every pull request. (5) One check job. (8) Fetch code. (10) Install tools, pinned to project versions in practice. (12) Structure gate. (14) Practice gate. Molecule joins as a heavier job after the fast two pass.",
          },
          expectedOutput: "Ansible CI / check  ✓ Syntax check  ✓ Lint",
        },
      },
      {
        title: {
          ar: "نشر متدحرج آمن",
          en: "Safe rolling deployment",
        },
        paragraphs: {
          ar: [
            "serial واحدًا واحدًا مع سقف فشل وفحص صحة بعد كل خادم قبل التالي.",
          ],
          en: [
            "serial one by one with a failure ceiling and health check after each server before the next.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '- name: Rolling web update\n  hosts: web\n  serial: 1\n  max_fail_percentage: 0\n  roles:\n    - webserver\n  post_tasks:\n    - name: Verify health before next host\n      ansible.builtin.uri:\n        url: "http://{{ inventory_hostname }}:8080/health"\n        status_code: 200',
          explanation: {
            ar: '(3) serial: 1 خادم واحد في كل دفعة. (4) max_fail_percentage: 0 أي فشل يوقف النشر كله. (7) post_tasks بعد الدور. (9) فحص صحة الخادم المحدّث قبل الانتقال للتالي. لمجموعات كبيرة serial: "25%" توازن سرعة وأمانًا.',
            en: '(3) serial: 1 means one server per batch. (4) max_fail_percentage: 0 stops all deployment on any failure. (7) post_tasks after the role. (9) Health-check the updated server before moving on. For large groups serial: "25%" balances speed and safety.',
          },
          expectedOutput:
            "PLAY [Rolling web update] ******************************************************\nTASK [Verify health before next host] ******************************************\nok: [web1]",
        },
      },
      {
        title: {
          ar: "مقابض أداء مقاسة",
          en: "Measured performance knobs",
        },
        paragraphs: {
          ar: [
            "ثلاثة إعدادات في ansible.cfg تسرّع الأساطيل الكبيرة. قس قبل وبعد على نفس النطاق.",
          ],
          en: [
            "Three ansible.cfg settings speeding large fleets. Measure before and after on the same scope.",
          ],
        },
        code: {
          language: "ini",
          snippet:
            "[defaults]\nforks = 25\ngathering = smart\nfact_caching = jsonfile\nfact_caching_connection = ~/.ansible/facts\nfact_caching_timeout = 3600\n\n[ssh_connection]\npipelining = true",
          explanation: {
            ar: "(2) forks 25 اتصالًا متوازيًا بدل 5. (3) gathering smart يجمع الحقائق عند الحاجة. (4-6) ذاكرة حقائق ملفات لساعة فلا إعادة جمع كل تشغيل. (9) pipelining رحلات SSH أقل. راقب حمل الشبكة؛ forks مفرطة تخنق عقدة التحكم.",
            en: "(2) forks 25 parallel connections instead of 5. (3) gathering smart collects facts when needed. (4-6) File fact cache for an hour, no re-gathering each run. (9) pipelining means fewer SSH trips. Watch network load; excessive forks choke the control node.",
          },
          expectedOutput:
            "# Measure: time ansible-playbook site.yml --check  (before vs after)",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "بوابات الأنبوب",
          en: "Pipeline gates",
        },
        headers: {
          ar: ["البوابة", "متى", "تمنع"],
          en: ["Gate", "When", "Prevents"],
        },
        rows: [
          {
            cellsAr: ["syntax + lint", "كل طلب سحب", "بنية وممارسات خطرة"],
            cellsEn: [
              "syntax + lint",
              "Every pull request",
              "Structure and dangerous practices",
            ],
          },
          {
            cellsAr: ["Molecule", "طلب سحب لدور", "سلوك مكسور"],
            cellsEn: ["Molecule", "Role pull request", "Broken behavior"],
          },
          {
            cellsAr: ["check --diff", "قبل نشر", "أثر غير مقصود"],
            cellsEn: ["check --diff", "Before deploy", "Unintended effect"],
          },
          {
            cellsAr: ["serial + health", "أثناء نشر", "سقوط أسطول كامل"],
            cellsEn: ["serial + health", "During deploy", "Whole-fleet outage"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نشر تلقائي عند كل دمج",
          en: "Auto-deploy on every merge",
        },
        body: {
          ar: "الدمج إثبات جودة كود لا قرار توقيت إنتاج. النشر خطوة محكومة منفصلة بمراقبة.",
          en: "Merging proves code quality, not production timing. Deployment is a separate governed, monitored step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "serial بلا فحص صحة",
          en: "serial without health checks",
        },
        body: {
          ar: "دفعات صغيرة بلا تحقق تنشر العطل ببطء فقط. فحص صحة بين الدفعات إلزامي.",
          en: "Small batches without verification just deploy failure slowly. Health checks between batches are mandatory.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "forks ضخمة بلا قياس",
          en: "Huge forks without measurement",
        },
        body: {
          ar: "توازٍ مفرط يخنق الشبكة وعقدة التحكم فيبطئ الكل. قس وارفع تدريجيًا.",
          en: "Excessive parallelism chokes network and control node, slowing everything. Measure and raise gradually.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أنبوب فحصك",
          en: "Your check pipeline",
        },
        prompt: {
          ar: "اكتب GitHub Actions ببوابتي syntax وlint على طلبات السحب.",
          en: "Write GitHub Actions with syntax and lint gates on pull requests.",
        },
        requirements: {
          ar: ["يعمل على pull_request", "بوابتان"],
          en: ["Runs on pull_request", "Two gates"],
        },
        hint: {
          ar: "ثبّت إصدارات الأدوات كما مشروعك.",
          en: "Pin tool versions as your project does.",
        },
        solution: {
          language: "yaml",
          code: "name: Ansible CI\non: [pull_request]\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: pip install ansible-core ansible-lint\n      - run: ansible-playbook site.yml --syntax-check\n      - run: ansible-lint site.yml roles/",
          explanation: {
            ar: "فحص آلي قبل مراجعة بشرية يوفر وقت المراجع للأهم.",
            en: "Automated checks before human review save reviewer time for what matters.",
          },
        },
      },
      {
        title: {
          ar: "نشر متدحرج مصمم",
          en: "Designed rolling deploy",
        },
        prompt: {
          ar: "صمم لعبة serial بنسبة 25% وسقف فشل وفحص صحة، واشرح كل اختيار.",
          en: "Design a play with 25% serial, failure ceiling, and health check; explain each choice.",
        },
        requirements: {
          ar: ["serial نسبة", "فحص صحة"],
          en: ["Percentage serial", "Health check"],
        },
        hint: {
          ar: "max_fail_percentage يحمي الأسطول.",
          en: "max_fail_percentage protects the fleet.",
        },
        solution: {
          language: "yaml",
          code: '- name: Rolling update\n  hosts: web\n  serial: "25%"\n  max_fail_percentage: 10\n  roles: [webserver]',
          explanation: {
            ar: "دفعات وحد فشل وفحص: نشر لا يسقط الأسطول.",
            en: "Batches, failure limit, and checks: deployment that cannot fell the fleet.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CI يفحص syntax وlint وMolecule قبل المراجعة.",
      "النشر المتدحرج serial وفحص صحة وسقف فشل.",
      "النشر قرار محكوم منفصل عن الدمج.",
      "الأداء يقاس: forks وpipelining وذاكرة حقائق.",
    ],
    takeawaysEn: [
      "CI checks syntax, lint, and Molecule before review.",
      "Rolling deploy: serial, health checks, failure ceiling.",
      "Deployment is a governed decision separate from merging.",
      "Performance is measured: forks, pipelining, fact caching.",
    ],
    glossary: [
      {
        term: "CI pipeline",
        termAr: "أنبوب التكامل المستمر",
        definition: {
          ar: "فحوص آلية على كل تغيير.",
          en: "Automated checks on every change.",
        },
      },
      {
        term: "serial",
        termAr: "الدفعات المتسلسلة",
        definition: {
          ar: "عدد المضيفين المحدّثين معًا.",
          en: "Hosts updated together per batch.",
        },
      },
      {
        term: "max_fail_percentage",
        termAr: "سقف نسبة الفشل",
        definition: {
          ar: "حد يوقف النشر عند تجاوزه.",
          en: "Limit halting deployment when exceeded.",
        },
      },
      {
        term: "Fact caching",
        termAr: "ذاكرة الحقائق",
        definition: {
          ar: "حفظ حقائق الخوادم بين التشغيلات.",
          en: "Keeping server facts between runs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "- name: Rolling web update\n  hosts: web\n  serial: 1\n  max_fail_percentage: 0\n  roles:\n    - webserver",
    quiz: [
      {
        questionAr: "serial: 1 في لعبة نشر يعني؟",
        questionEn: "serial: 1 in a deploy play means?",
        optionsAr: [
          "خادم واحد يُحدّث في كل دفعة",
          "مهمة واحدة فقط",
          "اتصال واحد للأبد",
          "إعادة تشغيل واحدة",
        ],
        optionsEn: [
          "One server updated per batch",
          "One task only",
          "One connection forever",
          "One restart",
        ],
        answer: 0,
        explanationAr: "الدفعات الصغيرة تحد أثر العطل.",
        explanationEn: "Small batches limit failure impact.",
      },
      {
        questionAr: "max_fail_percentage يحمي من؟",
        questionEn: "max_fail_percentage protects against?",
        optionsAr: [
          "بطء الشبكة",
          "استمرار نشر فاشل على الأسطول كله",
          "أخطاء YAML",
          "تسرب أسرار",
        ],
        optionsEn: [
          "Network slowness",
          "Continuing a failing deploy across the whole fleet",
          "YAML errors",
          "Secret leaks",
        ],
        answer: 1,
        explanationAr: "سقف الفشل يوقف النشر مبكرًا.",
        explanationEn: "The failure ceiling halts deployment early.",
      },
      {
        questionAr: "لماذا فصل CI الفحص عن النشر؟",
        questionEn: "Why separate CI checking from deployment?",
        optionsAr: [
          "لأن CI لا يستطيع النشر",
          "لإبطاء الفريق",
          "الدمج جودة كود والنشر قرار توقيت محكوم",
          "شرط GitHub",
        ],
        optionsEn: [
          "CI cannot deploy",
          "To slow the team",
          "Merging is code quality; deployment is a governed timing decision",
          "A GitHub requirement",
        ],
        answer: 2,
        explanationAr: "قرار الإنتاج يحتاج مراقبة وتوقيتًا مقصودًا.",
        explanationEn:
          "Production decisions need monitoring and deliberate timing.",
      },
      {
        questionAr: "pipelining يسرّع كيف؟",
        questionEn: "How does pipelining speed things?",
        optionsAr: [
          "ضغط الملفات",
          "حذف الحقائق",
          "توازٍ بلا حد",
          "رحلات SSH أقل لكل مهمة",
        ],
        optionsEn: [
          "File compression",
          "Deleting facts",
          "Unlimited parallelism",
          "Fewer SSH trips per task",
        ],
        answer: 3,
        explanationAr: "تقليل رحلات الاتصال يختصر زمن كل مهمة.",
        explanationEn: "Fewer connection trips shorten every task.",
      },
    ],
  },
  {
    slug: "troubleshooting-security-hardening",
    titleAr: "استكشاف الأعطال والتحصين الأمني (Troubleshooting and Hardening)",
    titleEn:
      "Troubleshooting and security hardening: verbosity, debugger, least privilege",
    summaryAr:
      "عند الفشل: قراءة منهجية للمخرجات، و-vvv للتفاصيل، ومصحح تفاعلي، وأخطاء SSH والصلاحيات الشائعة. ومعها تحصين: مفاتيح لا كلمات، وأقل صلاحية، وتدقيق تشغيلات.",
    summaryEn:
      "On failure: methodical output reading, -vvv for detail, interactive debugger, and common SSH and permission errors. Plus hardening: keys not passwords, least privilege, and run auditing.",
    duration: "80 دقيقة",
    source:
      "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_debugger.html",
    prerequisitesAr: ["playbooks وbecome وVault."],
    prerequisitesEn: ["Playbooks, become, and Vault."],
    objectivesAr: [
      "تصنيف فشل: اتصال أم مهمة أم شرط.",
      "استخدام -vvv وقراءة مخرجات وحدة.",
      "فحص SSH يدويًا قبل لوم Ansible.",
      "تحصين مفاتيح وصلاحيات وsudo.",
      "تدقيق من شغّل ماذا ومتى.",
    ],
    objectivesEn: [
      "Classify failure: connection, task, or condition.",
      "Use -vvv and read module output.",
      "Test SSH manually before blaming Ansible.",
      "Harden keys, permissions, and sudo.",
      "Audit who ran what and when.",
    ],
    explanationAr: [
      "أول خطوة عند فشل: صنّفه. UNREACHABLE مشكلة اتصال SSH قبل أي مهمة. FAILED مهمة وصلت ورفضت أو انكسرت، ورسالتها تقول السبب غالبًا. skipping قرار شرط. الخلط بينها يضيع ساعات في المكان الخاطئ.",
      "التفاصيل بـ-v إلى -vvv: كل مستوى يكشف أكثر، وأعلىها يعرض أوامر SSH والملفات المنقولة. المصحح التفاعلي debugger يوقف عند الفشل لتفحص المتغيرات وتعيد المهمة. وفحص SSH اليدوي بنفس المستخدم والمفتاح يفصل مشكلة الشبكة عن مشكلة Ansible في دقيقة.",
      "التحصين عادات متراكمة: مفاتيح SSH لا كلمات مرور، ومستخدم نشر مخصص بأقل sudo ممكن، وbecome ضيق على المهام، وأسرار Vault مع no_log، وسجل تشغيلات يوثق من ومتى وماذا. الأتمتة القوية بلا تحصين باب واسع.",
    ],
    explanationEn: [
      "First step on failure: classify it. UNREACHABLE is an SSH connection problem before any task. FAILED means a task arrived and refused or broke, and its message usually says why. skipping is a condition decision. Confusing them wastes hours in the wrong place.",
      "Verbosity from -v to -vvv: each level reveals more, the highest showing SSH commands and transferred files. The interactive debugger pauses on failure to inspect variables and retry the task. Manual SSH testing with the same user and key separates network problems from Ansible problems in a minute.",
      "Hardening is accumulated habits: SSH keys not passwords, a dedicated deploy user with minimal sudo, narrow become on tasks, Vault secrets with no_log, and run logs recording who, when, and what. Powerful automation without hardening is a wide door.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: صنّف الفشل",
          en: "Start here: classify the failure",
        },
        paragraphs: {
          ar: [
            "ثلاث كلمات في المخرجات تقود ثلاث طرق تحقيق مختلفة. اقرأها قبل أي تعديل.",
          ],
          en: [
            "Three words in output lead to three different investigations. Read them before any change.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ansible web -m ping\nssh -i ~/.ssh/deploy_key deploy@web1 'hostname'\nansible-playbook site.yml --limit web1 -vvv",
          explanation: {
            ar: "(1) ping يفصل الاتصال عن المهام. (2) SSH يدوي بنفس المفتاح والمستخدم: إن فشل فالمشكلة شبكة أو مفتاح أو صلاحية، لا playbook. (3) تشغيل مضيق على مضيف واحد بتفاصيل قصوى. هذا التسلسل يحل معظم أعطال البداية.",
            en: "(1) ping separates connection from tasks. (2) Manual SSH with same key and user: if it fails, the problem is network, key, or permission, not the playbook. (3) Narrow run on one host at max verbosity. This sequence solves most early failures.",
          },
          expectedOutput:
            'web1 | UNREACHABLE! => {"msg": "Failed to connect to the host via ssh"}',
        },
      },
      {
        title: {
          ar: "مصحح تفاعلي عند الفشل",
          en: "Interactive debugger on failure",
        },
        paragraphs: {
          ar: [
            "debugger يوقف اللعبة عند مهمة فاشلة لتفحص متغيراتها وتعدل وتعيد دون تشغيل كامل.",
          ],
          en: [
            "debugger pauses the play at a failed task to inspect variables, adjust, and retry without a full rerun.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "- name: Debug example\n  hosts: web\n  debugger: on_failed\n  tasks:\n    - name: Risky task\n      ansible.builtin.command: /opt/app/check.sh\n      register: check_out\n      changed_when: false",
          explanation: {
            ar: "(3) debugger: on_failed يفعّل المصحح عند أي فشل. داخل المصحح: p task.args لعرض الوسائط، وp check_out لعرض النتيجة، وredo لإعادة المهمة بعد إصلاح، وcontinue للمتابعة. أداة تطوير لا تتركها في إنتاج مجدول.",
            en: "(3) debugger: on_failed enables the debugger on any failure. Inside: p task.args shows arguments, p check_out shows the result, redo retries after a fix, continue proceeds. A development tool; do not leave it in scheduled production.",
          },
          expectedOutput: "[web1] TASK: Risky task (debug)> p task.args",
        },
      },
      {
        title: {
          ar: "تحصين مستخدم النشر",
          en: "Hardening the deploy user",
        },
        paragraphs: {
          ar: [
            "مستخدم مخصص بمفتاح، وsudo مقيد بأوامر محددة، ودخول كلمة مرور معطل. الأتمتة بأقل باب ممكن.",
          ],
          en: [
            "A dedicated key-only user, sudo restricted to specific commands, password login disabled. Automation through the smallest possible door.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "    - name: Ensure deploy user\n      ansible.builtin.user:\n        name: deploy\n        shell: /bin/bash\n        password_lock: true\n      become: true\n    - name: Install deploy public key\n      ansible.builtin.authorized_key:\n        user: deploy\n        key: \"{{ lookup('file', '~/.ssh/deploy_key.pub') }}\"\n        exclusive: true\n      become: true",
          explanation: {
            ar: "(3) مستخدم نشر مخصص لا حساب شخصي. (5) password_lock يعطل كلمة المرور فيبقى المفتاح وحده. (8) authorized_key يثبت المفتاح العام. (10) lookup يقرأ المفتاح من عقدة التحكم. (11) exclusive يزيل مفاتيح أخرى غير معلنة. راجع sudoers ليقتصر على أوامر النشر اللازمة.",
            en: "(3) Dedicated deploy user, not a personal account. (5) password_lock disables password so only the key remains. (8) authorized_key installs the public key. (10) lookup reads the key from the control node. (11) exclusive removes other undeclared keys. Review sudoers to limit to needed deploy commands.",
          },
          expectedOutput:
            "TASK [Ensure deploy user] ******************************************************\nok: [web1]\nTASK [Install deploy public key] ***********************************************\nok: [web1]",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "تصنيف الفشل",
          en: "Failure classification",
        },
        headers: {
          ar: ["الكلمة", "المعنى", "أول فحص"],
          en: ["Word", "Meaning", "First check"],
        },
        rows: [
          {
            cellsAr: ["UNREACHABLE", "اتصال SSH فشل", "ssh يدوي بنفس المفتاح"],
            cellsEn: [
              "UNREACHABLE",
              "SSH connection failed",
              "Manual ssh with same key",
            ],
          },
          {
            cellsAr: ["FAILED", "مهمة انكسرت", "رسالة الوحدة و-vvv"],
            cellsEn: ["FAILED", "Task broke", "Module message and -vvv"],
          },
          {
            cellsAr: ["skipping", "شرط غير محقق", "when والمتغيرات"],
            cellsEn: ["skipping", "Condition unmet", "when and variables"],
          },
          {
            cellsAr: [
              "changed متكرر",
              "لا idempotency",
              "وحدة متخصصة أو changed_when",
            ],
            cellsEn: [
              "Repeated changed",
              "No idempotency",
              "Specialized module or changed_when",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل playbook لعطل SSH",
          en: "Editing playbook for an SSH outage",
        },
        body: {
          ar: "UNREACHABLE قبل المهام؛ أصلح مفتاحًا أو شبكة أو جدارًا لا YAML.",
          en: "UNREACHABLE happens before tasks; fix key, network, or firewall, not YAML.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مفتاح خاص داخل Git",
          en: "Private key inside Git",
        },
        body: {
          ar: "المفتاح الخاص سر كامل الصلاحية. مكانه عقدة تحكم محمية أو AWX مشفرًا، لا مستودع.",
          en: "A private key is a full-privilege secret. It belongs on a protected control node or encrypted in AWX, never a repository.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "sudo بلا حدود لمستخدم نشر",
          en: "Unlimited sudo for deploy user",
        },
        body: {
          ar: "قيّد sudoers بأوامر النشر اللازمة؛ اختراق المفتاح لا يجب أن يعني الخادم كله.",
          en: "Restrict sudoers to needed deploy commands; a compromised key must not mean the whole server.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحقيق منهجي",
          en: "Methodical investigation",
        },
        prompt: {
          ar: "اصنع فشلًا مقصودًا وصنّفه ثم حقق بـping وSSH يدوي و-vvv موثقًا الخطوات.",
          en: "Create a deliberate failure, classify it, then investigate with ping, manual SSH, and -vvv documenting steps.",
        },
        requirements: {
          ar: ["تصنيف مكتوب", "ثلاث خطوات"],
          en: ["Written classification", "Three steps"],
        },
        hint: {
          ar: "ابدأ بسؤال: اتصال أم مهمة أم شرط؟",
          en: "Start asking: connection, task, or condition?",
        },
        solution: {
          language: "bash",
          code: "ansible web -m ping\nansible-playbook site.yml --limit web1 -vvv",
          explanation: {
            ar: "التصنيف الصحيح نصف الإصلاح.",
            en: "Correct classification is half the fix.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق تحصين",
          en: "Hardening audit",
        },
        prompt: {
          ar: "راجع مشروعك: مفاتيح لا كلمات، become ضيق، no_log للأسرار، سجل تشغيلات. دوّن فجوة واحدة وإصلاحها.",
          en: "Audit your project: keys not passwords, narrow become, no_log for secrets, run logs. Note one gap and its fix.",
        },
        requirements: {
          ar: ["أربعة بنود مراجعة", "فجوة وإصلاح"],
          en: ["Four audit items", "Gap and fix"],
        },
        hint: {
          ar: "ابحث عن become على مستوى لعبة.",
          en: "Search for play-level become.",
        },
        solution: {
          language: "bash",
          code: "grep -rn 'become: true' site.yml roles/ | head",
          explanation: {
            ar: "التحصين عادات متراكمة تراجع دوريًا.",
            en: "Hardening is accumulated habits reviewed periodically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف الفشل: اتصال أو مهمة أو شرط.",
      "SSH يدوي يفصل الشبكة عن Ansible.",
      "-vvv والمصحح لأعمق تحقيق.",
      "مفاتيح وأقل صلاحية وسجل تشغيلات تحصين أساسي.",
    ],
    takeawaysEn: [
      "Classify failure: connection, task, or condition.",
      "Manual SSH separates network from Ansible.",
      "-vvv and debugger for deepest investigation.",
      "Keys, least privilege, and run logs are core hardening.",
    ],
    glossary: [
      {
        term: "UNREACHABLE",
        termAr: "غير قابل للوصول",
        definition: {
          ar: "فشل اتصال SSH قبل المهام.",
          en: "SSH connection failure before tasks.",
        },
      },
      {
        term: "Verbosity",
        termAr: "مستوى التفاصيل",
        definition: {
          ar: "-v إلى -vvv لكشف أعمق.",
          en: "-v to -vvv for deeper revelation.",
        },
      },
      {
        term: "Debugger",
        termAr: "المصحح التفاعلي",
        definition: {
          ar: "إيقاف عند فشل لفحص وإعادة.",
          en: "Pausing on failure to inspect and retry.",
        },
      },
      {
        term: "Least privilege",
        termAr: "أقل صلاحية",
        definition: {
          ar: "أدنى وصول يكفي للمهمة.",
          en: "Minimum access sufficient for the task.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ansible web -m ping\nssh -i ~/.ssh/deploy_key deploy@web1 'hostname'\nansible-playbook site.yml --limit web1 -vvv",
    quiz: [
      {
        questionAr: "UNREACHABLE أول تحقيق؟",
        questionEn: "UNREACHABLE: first investigation?",
        optionsAr: [
          "SSH يدوي بنفس المستخدم والمفتاح",
          "تعديل YAML",
          "حذف المعالجات",
          "تغيير القوالب",
        ],
        optionsEn: [
          "Manual SSH with same user and key",
          "Edit YAML",
          "Delete handlers",
          "Change templates",
        ],
        answer: 0,
        explanationAr: "الاتصال قبل المهام دائمًا.",
        explanationEn: "Connection comes before tasks, always.",
      },
      {
        questionAr: "أعلى تفاصيل تشغيل؟",
        questionEn: "Highest run verbosity?",
        optionsAr: ["-q", "-vvv", "--diff وحده", "--tags"],
        optionsEn: ["-q", "-vvv", "--diff alone", "--tags"],
        answer: 1,
        explanationAr: "-vvv يعرض SSH والملفات المنقولة.",
        explanationEn: "-vvv shows SSH and transferred files.",
      },
      {
        questionAr: "مستخدم نشر محصّن يعني؟",
        questionEn: "A hardened deploy user means?",
        optionsAr: [
          "root بكلمة مرور",
          "sudo بلا حدود",
          "مفتاح فقط وsudo مقيد وبلا كلمة مرور",
          "مفتاح في Git",
        ],
        optionsEn: [
          "root with password",
          "Unlimited sudo",
          "Key only, restricted sudo, no password",
          "Key in Git",
        ],
        answer: 2,
        explanationAr: "أصغر باب ممكن للأتمتة.",
        explanationEn: "The smallest possible door for automation.",
      },
      {
        questionAr: "changed تتكرر كل تشغيل بلا سبب. التشخيص؟",
        questionEn: "changed repeats every run without cause. Diagnosis?",
        optionsAr: [
          "شبكة بطيئة",
          "مخزون ديناميكي",
          "وسم خاطئ",
          "غياب idempotency؛ وحدة متخصصة أو changed_when",
        ],
        optionsEn: [
          "Slow network",
          "Dynamic inventory",
          "Wrong tag",
          "Missing idempotency; specialized module or changed_when",
        ],
        answer: 3,
        explanationAr: "التقرير الكاذب يخفي التغيير الحقيقي.",
        explanationEn: "False reporting hides real change.",
      },
    ],
  },
  {
    slug: "capstone-server-platform",
    titleAr: "المشروع الختامي: منصة إدارة خوادم ويب (Capstone)",
    titleEn: "Capstone: a complete web server management platform",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: مخزون وأدوار وقوالب ومعالجات وVault واختبار Molecule وأنبوب CI ونشر متدحرج، بروبرك 100 نقطة وشهادة إتمام.",
    summaryEn:
      "A capstone combining the whole course: inventory, roles, templates, handlers, Vault, Molecule tests, CI pipeline, and rolling deployment, with a 100-point rubric and completion certificate.",
    duration: "180 دقيقة",
    source: "https://docs.ansible.com/ansible/latest/playbook_guide/index.html",
    prerequisitesAr: ["كل دروس الكورس السابقة."],
    prerequisitesEn: ["All previous course lessons."],
    objectivesAr: [
      "بناء مشروع Ansible كامل البنية.",
      "دور webserver مختبر بـMolecule.",
      "أسرار Vault وCI فحص آلي.",
      "نشر متدحرج بفحص صحة.",
      "توثيق تشغيل وتدقيق انحراف.",
    ],
    objectivesEn: [
      "Build a complete Ansible project structure.",
      "A Molecule-tested webserver role.",
      "Vault secrets and automated CI checks.",
      "Rolling deployment with health checks.",
      "Run documentation and drift auditing.",
    ],
    explanationAr: [
      "المشروع الختامي منصة إدارة خوادم ويب إنتاجية الشكل: مخزون بيئتين، ودور webserver بقوالب ومعالجات وافتراضيات موثقة، وأسرار Vault، واختبار Molecule، وأنبوب CI، ونشر متدحرج. كل قطعة درستها منفردة تجتمع هنا في نظام واحد متماسك.",
      "معيار النجاح ليس أن يعمل مرة، بل أن يعاد بأمان: تشغيل ثانٍ changed=0، وفحص انحراف ليلي صامت، وطلب سحب يمر ببوابات آلية، ونشر يتوقف عند أول فشل صحة. هذه خصائص منصة يثق بها فريق.",
      "الروبرك 100 نقطة يوزع على البنية والأدوار والأسرار والاختبار والأنبوب والنشر والتوثيق. قيّم نفسك بصدق، وأصلح أضعف بند أولًا، فهكذا تتحول مهارة دروس إلى قدرة مهنية.",
    ],
    explanationEn: [
      "The capstone is a production-shaped web server management platform: two-environment inventory, a webserver role with templates, handlers, and documented defaults, Vault secrets, Molecule tests, a CI pipeline, and rolling deployment. Every piece studied separately unites here in one coherent system.",
      "Success is not working once, but rerunning safely: second run changed=0, silent nightly drift check, pull requests passing automated gates, deployment halting at first health failure. These are properties a team trusts.",
      "The 100-point rubric spans structure, roles, secrets, testing, pipeline, deployment, and documentation. Score yourself honestly and fix the weakest item first; that is how lesson skill becomes professional capability.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: هيكل المشروع الكامل",
          en: "Start here: complete project structure",
        },
        paragraphs: {
          ar: [
            "هيكل يجمع كل دروس الكورس في شجرة واحدة. ابنِه ملفًا ملفًا من مشاريع الدروس السابقة.",
          ],
          en: [
            "A structure combining all course lessons in one tree. Build it file by file from previous lesson projects.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "sanad-infra/\n  ansible.cfg\n  requirements.yml\n  inventory/\n    staging.yml\n    production.yml\n    group_vars/web.yml\n    group_vars/all/vault.yml  # encrypted\n  roles/webserver/\n    defaults/ tasks/ templates/ handlers/\n    molecule/default/\n  site.yml\n  .github/workflows/ansible-ci.yml\n  README.md",
          explanation: {
            ar: "(2) إعداد مشروع. (3) اعتماديات مثبتة. (4-8) مخزون بيئتين ومتغيرات وأسرار مشفرة. (9-11) دور مختبر بـMolecule. (12) playbook رئيسي قصير. (13) أنبوب فحص. (14) توثيق تشغيل. كل سطر درس سابق يجد مكانه.",
            en: "(2) Project config. (3) Pinned dependencies. (4-8) Two-environment inventory, variables, encrypted secrets. (9-11) Molecule-tested role. (12) Short main playbook. (13) Check pipeline. (14) Run documentation. Every line is a previous lesson finding its place.",
          },
          expectedOutput:
            "$ ansible-playbook site.yml --syntax-check\nplaybook: site.yml",
        },
      },
      {
        title: {
          ar: "playbook رئيسي متدحرج",
          en: "Rolling main playbook",
        },
        paragraphs: {
          ar: [
            "الملف الرئيسي قصير لأنه يستدعي دورًا: دفعات وفحص صحة ومعالج إعادة تشغيل داخل الدور.",
          ],
          en: [
            "The main file is short because it calls a role: batches, health check, and restart handler inside the role.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '- name: Configure web platform\n  hosts: web\n  serial: "25%"\n  max_fail_percentage: 0\n  roles:\n    - webserver\n  post_tasks:\n    - name: Verify health\n      ansible.builtin.uri:\n        url: "http://{{ inventory_hostname }}:8080/health"\n        status_code: 200\n      retries: 5\n      delay: 3',
          explanation: {
            ar: "(3) دفعات ربع الأسطول. (4) أي فشل يوقف النشر. (6) دور webserver بكل تفاصيله. (8) فحص صحة بعد كل دفعة. (12-13) إعادة محاولة صبورة لجاهزية الخدمة. هذا ملف يقرأه أي مهندس في دقيقة.",
            en: "(3) Quarter-fleet batches. (4) Any failure halts deployment. (6) webserver role with all its detail. (8) Health check after each batch. (12-13) Patient retries for service readiness. Any engineer reads this file in a minute.",
          },
          expectedOutput:
            "PLAY [Configure web platform] **************************************************\nTASK [webserver : Render site config] ******************************************\nok: [web1]\nTASK [Verify health] ***********************************************************\nok: [web1]",
        },
      },
      {
        title: {
          ar: "روبرك 100 نقطة",
          en: "The 100-point rubric",
        },
        paragraphs: {
          ar: [
            "قيّم مشروعك بصدق على سبعة بنود. ما دون 60 يحتاج إصلاحًا قبل أي إنتاج، و85 فأعلى إتقان.",
          ],
          en: [
            "Score your project honestly on seven items. Below 60 needs fixing before any production; 85 and above is mastery.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "rubric:\n  structure_inventory: 15   # envs, groups, ansible.cfg\n  role_quality: 20          # defaults documented, handlers\n  secrets_vault: 15         # encrypted, no_log, per-env\n  testing: 15               # lint + Molecule + idempotence\n  ci_pipeline: 10           # PR gates automated\n  rolling_deploy: 15        # serial, health, fail ceiling\n  documentation: 10         # README runbook, drift check",
          explanation: {
            ar: "(2) بنية ومخزون بيئتين. (3) جودة دور وافتراضيات موثقة. (4) أسرار مشفرة لكل بيئة. (5) اختبار كامل مع idempotence. (6) بوابات طلب سحب. (7) نشر متدحرج آمن. (8) توثيق وفحص انحراف. المجموع 100؛ بوابة الوحدة 60% ووسام الإتقان 85%.",
            en: "(2) Structure and two-environment inventory. (3) Role quality with documented defaults. (4) Per-environment encrypted secrets. (5) Full testing with idempotence. (6) Pull-request gates. (7) Safe rolling deployment. (8) Documentation and drift check. Total 100; unit gate 60%, mastery badge 85%.",
          },
          expectedOutput:
            "# Score honestly; fix the weakest item first\n# قيّم بصدق؛ أصلح أضعف بند أولًا",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "خريطة المشروع إلى الدروس",
          en: "Project-to-lessons map",
        },
        headers: {
          ar: ["قطعة المشروع", "درسها", "إثباتها"],
          en: ["Project piece", "Its lesson", "Its proof"],
        },
        rows: [
          {
            cellsAr: ["مخزون بيئتين", "المخزون والديناميكي", "--graph نظيف"],
            cellsEn: [
              "Two-env inventory",
              "Inventory and dynamic",
              "Clean --graph",
            ],
          },
          {
            cellsAr: ["دور webserver", "الأدوار والقوالب", "Molecule ناجح"],
            cellsEn: [
              "webserver role",
              "Roles and templates",
              "Molecule passing",
            ],
          },
          {
            cellsAr: ["أسرار Vault", "الخزنة", "لا نص صريح في Git"],
            cellsEn: ["Vault secrets", "Vault lesson", "No plain text in Git"],
          },
          {
            cellsAr: ["نشر متدحرج", "CI/CD والمتدحرج", "فحص صحة بين دفعات"],
            cellsEn: [
              "Rolling deploy",
              "CI/CD and rolling",
              "Health check between batches",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مشروع يعمل مرة واحدة",
          en: "A project that works once",
        },
        body: {
          ar: "الإعادة changed=0 وفحص الانحراف هما إثبات المنصة لا أول نجاح.",
          en: "Rerun changed=0 and drift checks prove a platform, not first success.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توثيق غائب",
          en: "Missing documentation",
        },
        body: {
          ar: "README بتشغيل وتدوير أسرار واسترداد جزء من المشروع لا زينة.",
          en: "README with running, secret rotation, and recovery is part of the project, not decoration.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قفز إلى إنتاج بلا staging",
          en: "Jumping to production without staging",
        },
        body: {
          ar: "بيئة تجربة تثبت الدور والنشر قبل أسطول حقيقي. الترتيب حماية.",
          en: "A staging environment proves role and deployment before a real fleet. Order is protection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ المنصة",
          en: "Build the platform",
        },
        prompt: {
          ar: "ابنِ هيكل المشروع كاملًا وشغّل syntax وlint وMolecule وcheck موثقًا كل بوابة.",
          en: "Build the full project structure; run syntax, lint, Molecule, and check documenting every gate.",
        },
        requirements: {
          ar: ["هيكل كامل", "أربع بوابات موثقة"],
          en: ["Complete structure", "Four documented gates"],
        },
        hint: {
          ar: "اجمع ملفات دروسك السابقة بدل البدء من فراغ.",
          en: "Assemble your previous lesson files instead of starting empty.",
        },
        solution: {
          language: "bash",
          code: "ansible-playbook site.yml --syntax-check\nansible-lint site.yml roles/\ncd roles/webserver && molecule test",
          explanation: {
            ar: "بوابات متدرجة من الأسرع إلى الأعمق.",
            en: "Graduated gates from fastest to deepest.",
          },
        },
      },
      {
        title: {
          ar: "قيّم وأصلح",
          en: "Score and fix",
        },
        prompt: {
          ar: "قيّم مشروعك بالروبرك وأصلح أضعف بند ثم أعد التقييم موثقًا الفرق.",
          en: "Score your project with the rubric, fix the weakest item, and rescore documenting the difference.",
        },
        requirements: {
          ar: ["تقييم أول وثانٍ", "إصلاح موثق"],
          en: ["First and second scores", "Documented fix"],
        },
        hint: {
          ar: "أضعف بند أولًا لا أسهل بند.",
          en: "Weakest item first, not easiest.",
        },
        solution: {
          language: "yaml",
          code: "rubric:\n  structure_inventory: 15\n  role_quality: 20\n  secrets_vault: 15\n  testing: 15\n  ci_pipeline: 10\n  rolling_deploy: 15\n  documentation: 10",
          explanation: {
            ar: "التقييم الصادق يحول مشروعًا إلى خطة تحسين.",
            en: "Honest scoring turns a project into an improvement plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منصة كاملة: مخزون وأدوار وأسرار واختبار وأنبوب ونشر.",
      "الإعادة الآمنة وفحص الانحراف إثبات الثقة.",
      "روبرك 100 وبوابة 60 وإتقان 85.",
      "كل درس سابق قطعة في هذا النظام.",
    ],
    takeawaysEn: [
      "Complete platform: inventory, roles, secrets, tests, pipeline, deployment.",
      "Safe reruns and drift checks prove trust.",
      "100-point rubric, 60 gate, 85 mastery.",
      "Every previous lesson is a piece of this system.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع يجمع مهارات الكورس كلها.",
          en: "Project combining all course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك التقييم",
        definition: {
          ar: "بنود ونقاط معلنة للتقييم.",
          en: "Declared items and points for scoring.",
        },
      },
      {
        term: "Runbook",
        termAr: "دليل التشغيل",
        definition: {
          ar: "توثيق تشغيل واسترداد وتدوير.",
          en: "Documentation for running, recovery, rotation.",
        },
      },
      {
        term: "Drift check",
        termAr: "فحص الانحراف",
        definition: {
          ar: "محاكاة دورية تكشف اختلاف الواقع عن الكود.",
          en: "Periodic simulation revealing reality-code gaps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '- name: Configure web platform\n  hosts: web\n  serial: "25%"\n  max_fail_percentage: 0\n  roles:\n    - webserver',
    quiz: [
      {
        questionAr: "إثبات منصة إدارة ناضجة؟",
        questionEn: "Proof of a mature management platform?",
        optionsAr: [
          "إعادة changed=0 وفحص انحراف صامت ونشر يتوقف عند فشل صحة",
          "أول تشغيل ناجح",
          "عدد مهام كبير",
          "أسماء ملفات جميلة",
        ],
        optionsEn: [
          "Rerun changed=0, silent drift check, deploy halting on health failure",
          "First successful run",
          "Many tasks",
          "Pretty file names",
        ],
        answer: 0,
        explanationAr: "الأمان عند الإعادة والنشر هو النضج.",
        explanationEn: "Safety on rerun and deployment is maturity.",
      },
      {
        questionAr: "أضعف بند في الروبرك عندك. الأولوية؟",
        questionEn: "Your weakest rubric item. Priority?",
        optionsAr: [
          "تجاهله",
          "إصلاحه أولًا قبل تحسين القوي",
          "رفع نقاطه يدويًا",
          "حذفه من الروبرك",
        ],
        optionsEn: [
          "Ignore it",
          "Fix it first before improving strong items",
          "Raise its points manually",
          "Delete it from rubric",
        ],
        answer: 1,
        explanationAr: "السلسلة بقوة أضعف حلقاتها.",
        explanationEn: "A chain is as strong as its weakest link.",
      },
      {
        questionAr: "بوابة اجتياز وحدة في المنصة؟",
        questionEn: "Unit pass gate on the platform?",
        optionsAr: [
          "50% فقط",
          "100% إلزامي",
          "60% وإتقان عند 85%",
          "لا بوابات",
        ],
        optionsEn: [
          "50% only",
          "100% mandatory",
          "60%, mastery at 85%",
          "No gates",
        ],
        answer: 2,
        explanationAr: "60 اجتياز و85 وسام إتقان.",
        explanationEn: "60 passes, 85 earns mastery.",
      },
      {
        questionAr: "قبل نشر منصة على أسطول حقيقي؟",
        questionEn: "Before deploying the platform to a real fleet?",
        optionsAr: [
          "نشر مباشر ومراقبة",
          "حذف الاختبارات",
          "تعطيل check",
          "إثباتها على staging ببوابات كاملة",
        ],
        optionsEn: [
          "Direct deploy and watch",
          "Delete tests",
          "Disable check",
          "Prove it on staging with full gates",
        ],
        answer: 3,
        explanationAr: "staging يثبت الدور والنشر بأمان.",
        explanationEn: "Staging proves role and deployment safely.",
      },
    ],
  },
];
