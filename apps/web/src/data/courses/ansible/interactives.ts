import type { LessonInteractive } from "@/data/lesson-interactives";

/** Per-lesson simulations for the Ansible course, keyed by course/lesson slug. */
export const ansibleLessonInteractives: Record<string, LessonInteractive> = {
  "ansible/why-ansible-iac-first-ping": {
    title: {
      ar: "محاكاة: من الإدارة اليدوية إلى التقارب (Simulation: manual to convergence)",
      en: "Simulation: from manual administration to convergence",
    },
    intro: {
      ar: "شغّل الرحلة: خوادم تُدار يدويًا وتنحرف بصمت، ثم وصف تصريحي في Git، ثم اتصال SSH بلا وكيل، ثم ping ناجح، ثم إعادة تشغيل بلا تغيير تثبت عدم التكرار المؤذي.",
      en: "Play the journey: hand-managed servers drifting silently, then a declarative description in Git, agentless SSH, a successful ping, and a rerun with no change proving idempotency.",
    },
    layout: "flow",
    nodes: [
      {
        id: "manual",
        label: { ar: "إدارة يدوية (Manual)", en: "Manual administration" },
        role: { ar: "دخول وتعديل بلا سجل", en: "Log in and tweak, no record" },
        detail: {
          ar: "كل خادم يُعدَّل بيد مختلفة عبر الزمن، فتختلف الإعدادات بصمت ولا أحد يعرف السبب. هذا الانحراف (Drift) يظهر عند أول توسع أو حادث.",
          en: "Each server is tweaked by different hands over time, so settings silently diverge and nobody knows why. This drift surfaces at the first scale-up or incident.",
        },
        examples: ["SSH by hand", "Unknown drift"],
        hue: 265,
      },
      {
        id: "code",
        label: {
          ar: "الوصف في Git (Desired State)",
          en: "Desired state in Git",
        },
        role: {
          ar: "الحالة المرغوبة نصًا مراجعًا",
          en: "Desired state as reviewed text",
        },
        detail: {
          ar: "ملفات YAML تصف ما يجب أن يكون: حزم وملفات وخدمات. كل تغيير مراجعة واختبار وسجل، وكل بيئة نسخة من نفس المصدر.",
          en: "YAML files describe what must be: packages, files, services. Every change is reviewed, tested, and recorded, and every environment comes from the same source.",
        },
        examples: ["site.yml", "Git review"],
        hue: 230,
      },
      {
        id: "ssh",
        label: { ar: "اتصال بلا وكيل (Agentless SSH)", en: "Agentless SSH" },
        role: { ar: "عقدة تحكم تتكلم SSH", en: "Control node speaks SSH" },
        detail: {
          ar: "لا برنامج خاص على الخوادم المُدارة؛ عقدة التحكم تتصل عبر SSH وتنفذ مهام Python صغيرة ثم تزيلها.",
          en: "No special software on managed servers; the control node connects over SSH, runs small Python tasks, then removes them.",
        },
        examples: ["SSH", "Python on target"],
        hue: 200,
      },
      {
        id: "ping",
        label: { ar: "أول ping ناجح (pong)", en: "First successful ping" },
        role: {
          ar: "إثبات الوصول والتنفيذ",
          en: "Proof of reach and execution",
        },
        detail: {
          ar: "وحدة ping تختبر الاتصال وتنفيذ Python معًا. رد pong مع changed=false يعني أن Ansible جاهز للعمل على الهدف.",
          en: "The ping module tests connection and Python execution together. A pong reply with changed=false means Ansible is ready to work on the target.",
        },
        examples: ["pong", "changed=false"],
        hue: 160,
      },
      {
        id: "converge",
        label: { ar: "التقارب (Convergence)", en: "Convergence" },
        role: { ar: "إعادة بلا تغيير", en: "Rerun with no change" },
        detail: {
          ar: "التشغيل الأول يغيّر ما يختلف عن المرغوب، والثاني يقول ok بلا changed. هذا عدم التكرار المؤذي (Idempotency) الذي يجعل الأتمتة آمنة الإعادة.",
          en: "The first run changes what differs from desire; the second says ok with no changed. This idempotency makes automation safe to rerun.",
        },
        examples: ["changed → ok", "Idempotency"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · انحراف صامت", en: "1 · Silent drift" },
        body: {
          ar: "خمسون خادمًا عُدّلت يدويًا؛ لا أحد يعرف أيها حصل على التحديث الأمني.",
          en: "Fifty hand-tweaked servers; nobody knows which got the security update.",
        },
        nodeIndex: 0,
        payload: "drift",
      },
      {
        title: { ar: "2 · وصف مرغوب واحد", en: "2 · One desired description" },
        body: {
          ar: "الحالة المرغوبة تُكتب مرة في YAML وتُراجَع في Git قبل لمس أي خادم.",
          en: "Desired state is written once in YAML and reviewed in Git before touching any server.",
        },
        nodeIndex: 1,
        payload: "site.yml",
      },
      {
        title: { ar: "3 · اتصال بلا وكيل", en: "3 · Agentless connection" },
        body: {
          ar: "عقدة التحكم تصل عبر SSH؛ لا شيء يُثبَّت على الخوادم المُدارة.",
          en: "The control node connects over SSH; nothing is installed on managed servers.",
        },
        nodeIndex: 2,
        payload: "SSH",
      },
      {
        title: { ar: "4 · pong", en: "4 · pong" },
        body: {
          ar: "أول ping يرد pong: الاتصال وتنفيذ Python يعملان.",
          en: "The first ping replies pong: connection and Python execution work.",
        },
        nodeIndex: 3,
        payload: "pong",
      },
      {
        title: { ar: "5 · تقارب آمن", en: "5 · Safe convergence" },
        body: {
          ar: "إعادة التشغيل ok بلا changed؛ الحالة المرغوبة محققة والأتمتة آمنة الإعادة.",
          en: "Rerun is ok with no changed; desired state is met and automation is safe to repeat.",
        },
        nodeIndex: 4,
        payload: "ok",
      },
    ],
  },
  "ansible/variables-register-precedence": {
    title: {
      ar: "محاكاة: أسبقية المتغيرات (Simulation: variable precedence)",
      en: "Simulation: variable precedence",
    },
    intro: {
      ar: "تتبع قيمة app_port وهي تُعرَّف في أماكن متعددة: افتراضيات الدور، ثم group_vars، ثم host_vars، ثم سطر الأوامر الذي يغلب الكل مؤقتًا.",
      en: "Follow app_port as it is defined in several places: role defaults, group_vars, host_vars, then the command line overriding all temporarily.",
    },
    layout: "flow",
    nodes: [
      {
        id: "defaults",
        label: { ar: "افتراضيات الدور (defaults)", en: "Role defaults" },
        role: { ar: "أضعف قيمة آمنة", en: "Weakest safe value" },
        detail: {
          ar: "defaults/main.yml يعطي 8080 قيمة آمنة يستطيع أي مستدعٍ تجاوزها. هذه واجهة الدور العامة.",
          en: "defaults/main.yml gives 8080 as a safe value any caller can override. This is the role's public interface.",
        },
        examples: ["app_port: 8080"],
        hue: 230,
      },
      {
        id: "group",
        label: { ar: "متغيرات المجموعة (group_vars)", en: "Group variables" },
        role: { ar: "تخصيص مجموعة كاملة", en: "Whole-group specialization" },
        detail: {
          ar: "group_vars/web.yml يخصص كل مجموعة الويب بقيمة بيئتها، فيغلب افتراضيات الدور.",
          en: "group_vars/web.yml specializes the whole web group with its environment value, beating role defaults.",
        },
        examples: ["group_vars/web.yml"],
        hue: 200,
      },
      {
        id: "host",
        label: { ar: "متغيرات المضيف (host_vars)", en: "Host variables" },
        role: { ar: "الأقرب للمضيف يغلب", en: "Closest to host wins" },
        detail: {
          ar: "host_vars/web1.yml يغلب مجموعته لهذا المضيف وحده، مثل منفذ خاص 8443.",
          en: "host_vars/web1.yml beats its group for this host alone, such as a special port 8443.",
        },
        examples: ["app_port: 8443"],
        hue: 160,
      },
      {
        id: "extra",
        label: { ar: "سطر الأوامر (-e)", en: "Command line (-e)" },
        role: { ar: "أقوى الكل مؤقتًا", en: "Strongest of all, temporarily" },
        detail: {
          ar: "-e app_port=9090 يتغلب على كل تعريف لهذا التشغيل فقط. مفيد للتجربة وخطر كعادة تخفي القيمة عن Git.",
          en: "-e app_port=9090 overrides every definition for this run only. Useful for tests, dangerous as a habit hiding values from Git.",
        },
        examples: ["-e app_port=9090"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · قيمة افتراضية", en: "1 · Default value" },
        body: {
          ar: "الدور يقترح 8080 بأمان.",
          en: "The role safely suggests 8080.",
        },
        nodeIndex: 0,
        payload: "8080",
      },
      {
        title: { ar: "2 · تخصيص المجموعة", en: "2 · Group specialization" },
        body: {
          ar: "مجموعة الويب تخصص قيمتها فتغلب الافتراضي.",
          en: "The web group specializes its value, beating the default.",
        },
        nodeIndex: 1,
        payload: "group_vars",
      },
      {
        title: { ar: "3 · استثناء مضيف", en: "3 · Host exception" },
        body: {
          ar: "web1 وحده يأخذ 8443 من host_vars.",
          en: "web1 alone takes 8443 from host_vars.",
        },
        nodeIndex: 2,
        payload: "8443",
      },
      {
        title: { ar: "4 · تجاوز مؤقت", en: "4 · Temporary override" },
        body: {
          ar: "-e يغلب الكل لهذا التشغيل فقط ثم يختفي.",
          en: "-e beats everything for this run only, then vanishes.",
        },
        nodeIndex: 3,
        payload: "9090",
      },
    ],
  },
  "ansible/vault-secrets-management": {
    title: {
      ar: "محاكاة: سر من النص الصريح إلى الخزنة (Simulation: secret to vault)",
      en: "Simulation: a secret from plain text to vault",
    },
    intro: {
      ar: "تتبع كلمة مرور قاعدة بيانات: خطر النص الصريح في Git، ثم تشفير Vault، ثم فك وقت التشغيل فقط، ثم no_log يمنع التسرب في السجلات.",
      en: "Follow a database password: plain-text danger in Git, Vault encryption, decryption only at runtime, and no_log preventing log leaks.",
    },
    layout: "flow",
    nodes: [
      {
        id: "plain",
        label: { ar: "نص صريح (Plain Text)", en: "Plain text" },
        role: {
          ar: "كل من يرى المستودع يراه",
          en: "Everyone seeing the repo sees it",
        },
        detail: {
          ar: "سر في group_vars نصًا صريحًا يعيش في تاريخ Git حتى بعد حذفه. هذا تسرب مؤجل لا إعداد.",
          en: "A plain-text secret in group_vars lives in Git history even after deletion. That is a delayed leak, not configuration.",
        },
        examples: ["db_password: secret"],
        hue: 0,
      },
      {
        id: "vault",
        label: { ar: "تشفير Vault", en: "Vault encryption" },
        role: { ar: "AES256 في Git بأمان", en: "AES256 safely in Git" },
        detail: {
          ar: "encrypt_string يشفر القيمة وحدها فيبقى اسم المتغير مقروءًا للمراجعة وقيمته مخفية.",
          en: "encrypt_string encrypts only the value, keeping the variable name readable for review and its value hidden.",
        },
        examples: ["$ANSIBLE_VAULT;1.1;AES256"],
        hue: 230,
      },
      {
        id: "runtime",
        label: { ar: "فك وقت التشغيل", en: "Runtime decryption" },
        role: { ar: "كلمة خزنة خارج Git", en: "Vault password outside Git" },
        detail: {
          ar: "كلمة مرور الخزنة تأتي من ملف محمي أو سر CI، وتفك الأسرار في الذاكرة وقت التشغيل فقط.",
          en: "The vault password comes from a protected file or CI secret and decrypts secrets in memory only at runtime.",
        },
        examples: ["--vault-password-file"],
        hue: 160,
      },
      {
        id: "nolog",
        label: { ar: "إخفاء السجل (no_log)", en: "no_log protection" },
        role: { ar: "لا سر في المخرجات", en: "No secret in output" },
        detail: {
          ar: "no_log: true على مهام الأسرار يمنع طباعة الوسائط والنتائج في سجلات CI والمخرجات.",
          en: "no_log: true on secret tasks prevents arguments and results from printing in CI logs and output.",
        },
        examples: ["no_log: true"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · خطر صريح", en: "1 · Plain-text danger" },
        body: {
          ar: "السر في Git نصًا يعني تسربًا لكل قارئ وتاريخًا لا يُمحى.",
          en: "A secret as Git plain text means exposure to every reader and unerasable history.",
        },
        nodeIndex: 0,
        payload: "leak",
      },
      {
        title: { ar: "2 · تشفير القيمة", en: "2 · Encrypt the value" },
        body: {
          ar: "Vault يشفر القيمة؛ الاسم مقروء والمحتوى مخفي.",
          en: "Vault encrypts the value; name readable, content hidden.",
        },
        nodeIndex: 1,
        payload: "AES256",
      },
      {
        title: { ar: "3 · فك عند التشغيل", en: "3 · Decrypt at runtime" },
        body: {
          ar: "كلمة الخزنة من خارج Git تفك السر في الذاكرة فقط.",
          en: "The vault password from outside Git decrypts the secret in memory only.",
        },
        nodeIndex: 2,
        payload: "runtime",
      },
      {
        title: { ar: "4 · سجل نظيف", en: "4 · Clean logs" },
        body: {
          ar: "no_log يبقي السر خارج المخرجات وسجلات CI.",
          en: "no_log keeps the secret out of output and CI logs.",
        },
        nodeIndex: 3,
        payload: "no_log",
      },
    ],
  },
};
