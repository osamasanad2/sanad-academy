import type { CourseLesson } from "@/data/course-types";

export const dockerUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "debug-production-containers",
    titleAr:
      "تشخيص حاويات إنتاج (Debugging Production): رموز خروج وشبكة وذاكرة بلا ذعر",
    titleEn:
      "Debugging production containers: exit codes, network, memory without panic",
    summaryAr:
      "منهج حادث إنتاجي: حالة ورمز خروج وسجلات وأحداث وفحص شبكة وموارد، وتمييز انهيار تطبيق عن قتل ذاكرة عن خطأ إعداد، وإصلاح بتراجع أولًا ثم سبب جذري.",
    summaryEn:
      "Production incident method: state, exit code, logs, events, network/resource checks; distinguish app crash vs memory kill vs config error; fix by rollback first, then root cause.",
    duration: "80 دقيقة",
    source: "https://docs.docker.com/engine/daemon/troubleshoot/",
    prerequisitesAr: ["الدروس السابقة: تشغيل وأمن وموارد وCompose."],
    prerequisitesEn: ["Previous: operation, security, resources, Compose."],
    objectivesAr: [
      "قراءة رمز خروج وتفسير 0 و1 و126 و127 و137 و143.",
      "تتبع حادث بسجلات وأحداث وفحص حالة.",
      "تشخيص اتصال شبكة بين حاويات بأسماء ومنافذ.",
      "تمييز قتل ذاكرة OOM عن انهيار تطبيق.",
      "استعادة خدمة بتراجع قبل تحقيق جذري.",
    ],
    objectivesEn: [
      "Read exit codes 0/1/126/127/137/143.",
      "Trace incident with logs/events/state inspection.",
      "Diagnose container network by names/ports.",
      "Distinguish OOM kill from app crash.",
      "Restore service by rollback before root-cause hunt.",
    ],
    explanationAr: [
      "رمز الخروج (Exit Code) بصمة موت الحاوية: 0 انتهاء سليم، و1 خطأ تطبيق عام، و126 أمر غير قابل تنفيذ، و127 أمر غير موجود، و137 قتل قسري غالبًا ذاكرة OOM أو kill، و143 انتهاء بإشارة SIGTERM. الرقم يوجه تحقيقك قبل قراءة ألف سطر سجل.",
      "أحداث Docker (Events) سجل محرك زمني: إنشاء وبدء وموت وقتل حاويات بصحة متقلبة. مع logs التطبيق وinspect الحالة تروي قصة حادث كاملة: متى ماتت، وبأي رمز، وماذا قال تطبيقها، وهل أعادتها سياسة تشغيل في حلقة انهيار.",
      "تشخيص شبكة بطبقات: هل الخدمتان على شبكة واحدة؟ هل الاسم يترجم؟ هل المنفذ الداخلي يستمع؟ هل منشور خارجيًا بقصد؟ اختبر من داخل حاوية التطبيق نفسها لا من حاسوبك، لأن منظور الشبكة يختلف تمامًا بينهما وفخ localhost ينتظر.",
      "قاعدة حادث إنتاج: استعد الخدمة أولًا بتراجع معروف أو إعادة تشغيل مدروسة، ثم حقق سببًا جذريًا بلا ضغط مستخدمين ينتظرون. تحقيق عبقري وخدمة ميتة فشل مهني؛ تراجع سريع ثم تحليل هادئ ثم إصلاح مختبر ثم نشر منضبط.",
    ],
    explanationEn: [
      "Exit code is container death fingerprint: 0 clean end, 1 general app error, 126 command not executable, 127 command not found, 137 force kill usually OOM/kill, 143 SIGTERM end. Number directs investigation before reading thousand log lines.",
      "Docker events are engine timeline: container create/start/die/kill, health flapping. With app logs and state inspect they tell full incident story: when died, what code, what app said, whether restart policy looped it crashing.",
      "Network diagnosis in layers: same network? Name resolves? Inner port listening? Published outward deliberately? Test from inside app container itself, not your computer, because network viewpoint differs completely and localhost trap waits.",
      "Production incident rule: restore service first by known rollback or considered restart, then investigate root cause without waiting-user pressure. Brilliant investigation with dead service is professional failure; fast rollback, calm analysis, tested fix, disciplined deploy.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اقرأ بصمة الموت",
          en: "Start here: easy example first — read death fingerprint",
        },
        paragraphs: {
          ar: [
            "حاوية ميتة؟ اسألها رمز خروجها وحالتها وسجلها الأخير بثلاثة أوامر مرتبة قبل أي إصلاح.",
          ],
          en: [
            "Dead container? Ask its exit code, state, final log with three ordered commands before any fix.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker ps -a --filter name=shop\ndocker inspect -f 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}} restarts={{.RestartCount}}' shop\ndocker logs --tail 50 shop",
          explanation: {
            ar: "سطرًا سطرًا: (1) ps بمرشح اسم يعرض حالة shop ورمز خروجها إن خرجت. (2) inspect يطبع رمز خروج وعلم قتل ذاكرة وعدد إعادة تشغيل؛ oom=true دليل ذاكرة لا تخمين. (3) آخر 50 سطر سجل قصة التطبيق قبل موته. جرّب على حاوية سليمة أولًا لتعرف أرقام طبيعية: خروج 0 أو عاملة وoom=false وإعادات قليلة.",
            en: "Line by line: (1) ps filtered by name shows shop state/exit code if exited. (2) inspect prints exit code, OOM-killed flag, restart count; oom=true is memory proof not guess. (3) last 50 log lines app story before death. Try healthy container first for normal numbers: exit 0 or running, oom=false, few restarts.",
          },
          expectedOutput:
            "shop  Exited (137) 2 minutes ago\nexit=137 oom=true restarts=5\nMemoryError: cannot allocate ...",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 137 مع oom=true حكم ذاكرة",
            en: "Note: 137 with oom=true is memory verdict",
          },
          body: {
            ar: "لا تبحث خطأ شيفرة أولًا؛ ذاكرة تجاوزت حدًا أو مضيفًا فقُتلت العملية، عالج استهلاكًا أو حدًا مقاسًا.",
            en: "Do not hunt code bug first; memory exceeded limit/host and process killed—treat consumption or measured limit.",
          },
        },
      },
      {
        title: {
          ar: "شبكة من داخل منظور التطبيق",
          en: "Network from app viewpoint",
        },
        paragraphs: {
          ar: [
            "اختبر اسم قاعدة ومنفذها من داخل حاوية التطبيق بأداة خفيفة، وافحص شبكتيهما المشتركة. منظور داخلي يرى فخ localhost وغياب شبكة.",
          ],
          en: [
            "Test database name/port from inside app container with light tool; inspect shared network. Internal viewpoint sees localhost trap and missing network.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker exec app python -c \"import socket; print(socket.gethostbyname('db'))\"\ndocker exec app python -c \"import socket; s=socket.create_connection(('db',5432),3); print('db port open')\"\ndocker network inspect sanad_default --format '{{range .Containers}}{{.Name}} {{end}}'",
          explanation: {
            ar: "سطرًا سطرًا: (1) داخل app ترجمة اسم db لعنوان تثبت DNS وشبكة مشتركة. (2) اتصال مقبس بمنفذ db 5432 بمهلة 3 يثبت استماع قاعدة. (3) أعضاء شبكة مشروع يعرضون app وdb معًا أو غياب أحدهما سببًا. جرّب استبدال db بـlocalhost ولاحظ عنوانًا مختلفًا هو app نفسها.",
            en: "Line by line: (1) inside app, resolving db proves DNS/shared network. (2) socket connect db port 5432 timeout 3 proves database listening. (3) project network members show app/db together or one's absence as cause. Try replacing db with localhost; different address is app itself.",
          },
          expectedOutput: "172.18.0.3\ndb port open\napp db cache",
        },
        table: {
          title: {
            ar: "قرار: رمز الخروج يقول أين أبحث؟",
            en: "Decision: exit code says search where?",
          },
          headers: {
            ar: ["الرمز", "المعنى الأرجح", "أول فحص"],
            en: ["Code", "Likely meaning", "First check"],
          },
          rows: [
            {
              cellsAr: [
                "0",
                "انتهاء سليم مهمة قصيرة",
                "هل كان يجب أن تبقى عاملة؟",
              ],
              cellsEn: ["0", "Clean short-task end", "Should it stay running?"],
            },
            {
              cellsAr: ["1", "خطأ تطبيق أو إعداد", "logs آخر أسطر"],
              cellsEn: ["1", "App/config error", "Last log lines"],
            },
            {
              cellsAr: ["127", "أمر غير موجود بصورة", "CMD ومسار تنفيذي"],
              cellsEn: [
                "127",
                "Command not in image",
                "CMD and executable path",
              ],
            },
            {
              cellsAr: ["137 + oom=true", "قتل ذاكرة", "استهلاك وحد ومضيف"],
              cellsEn: [
                "137 + oom=true",
                "Memory kill",
                "Consumption, limit, host",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: إعادة تشغيل عمياء تخفي سببًا",
            en: "Warning: blind restart hides cause",
          },
          body: {
            ar: "حلقة انهيار تعيد نفس الموت؛ اقرأ رمزًا وسجلًا قبل restart وإلا مسحت أدلة وكررت حادثًا.",
            en: "Crash loop repeats same death; read code/log before restart or erase evidence and repeat incident.",
          },
        },
      },
      {
        title: { ar: "أحداث وتراجع واستعادة", en: "Events, rollback, restore" },
        paragraphs: {
          ar: [
            "أحداث محرك ترتب قصة حادث زمنيًا، وتراجع لوسم معروف يستعيد خدمة، ثم تحقيق جذري في بيئة هادئة بإصدار مصحح مختبر.",
          ],
          en: [
            "Engine events order incident story in time; rollback to known tag restores service; then root-cause investigation calmly with tested fixed release.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker events --since 30m --filter container=shop\n# restore first with known-good tag, then investigate",
          explanation: {
            ar: "سطرًا سطرًا: (1) events منذ 30 دقيقة مرشحة بحاوية shop تعرض بدءًا وموتًا وقتلًا وصحة بترتيب زمني. (2) تعليق قاعدة حادث: استعادة بوسم معروف قبل تحقيق جذري. جرّب كتابة خط زمني حادث من أحداث وسجلات قبل إصلاح؛ قصة مرتبة تمنع إصلاح عرض لا سبب.",
            en: "Line by line: (1) events since 30m filtered shop shows start/die/kill/health in time order. (2) comment incident rule: restore known tag before root-cause hunt. Try writing incident timeline from events/logs before fixing; ordered story prevents fixing symptom not cause.",
          },
          expectedOutput:
            "container die shop exitCode=137\ncontainer start shop\ncontainer health_status: unhealthy shop",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط زمني قبل إصلاح",
            en: "Tip: timeline before fix",
          },
          body: {
            ar: "اكتب متى بدأ ومتى مات وبأي رمز وماذا تغير قبلها؛ نصف أسباب جذرك في سؤال ماذا تغير.",
            en: "Write when started/died/code/what changed before; half root causes live in what-changed question.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص إنتاج بلا تعديل حي: سجل وفحص وموارد",
          en: "Production diagnosis without live modification: logs, inspect, resources",
        },
        paragraphs: {
          ar: [
            "تشخيص حاوية إنتاج يبدأ بلا لمس: حالة ورمز خروج وسجلات حول زمن عطل وفحص إعداد ومنافذ وأحجام وبيئة بلا أسرار، واستهلاك موارد وشبكة واعتماديات. رمز خروج 137 غالبًا قتل ذاكرة، و1 خطأ تطبيق، و126 صلاحية تنفيذ. في الكود فحوص تشخيص مرتبة؛ دخول حاوية إنتاج آخر ملاذ وبأدوات دنيا، وتعديل حي ممنوع لأنه يضيع ويخفي سببًا. إصلاح في صورة وإعداد ونشر جديد.",
            "وقارن بيئة عاملة بمكسورة: إصدار صورة ومتغيرات وشبكة وبيانات. وطلبات صحة واعتماديات من داخل شبكة تكشف DNS ومنفذًا. واحفظ أدلة قبل إعادة تشغيل تمحو سجلًا وحالة. وتراجع سريع لصورة سابقة إن أثر مستخدمون، ثم تشخيص على نسخة معزولة. هدوء منهجي تحت ضغط إنتاج يفرق استعادة سريعة عن محاولات تزيد عطلًا.",
          ],
          en: [
            "Diagnosing a production container starts untouched: state, exit code, logs around fault time, inspecting configuration, ports, volumes, and environment without secrets, resource consumption, network, and dependencies. Exit code 137 is often memory kill, 1 is app error, and 126 is execution permission. The code shows ordered diagnostic checks; entering a production container is a last resort with minimal tools, and live modification is banned because it is lost and hides the cause. Fix in image and configuration with a new deployment.",
            "Compare a working environment with the broken one: image version, variables, network, and data. Health and dependency requests from inside the network reveal DNS and port. Preserve evidence before a restart erases logs and state. Quick rollback to a previous image if users are affected, then diagnose on an isolated copy. Methodical calm under production pressure separates fast recovery from attempts worsening the fault.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker ps -a --filter name=app --format '{{.Status}}'\n# Exited (137) ...  -> likely OOM killed\ndocker logs --since 30m --tail 100 app\ndocker inspect app --format '{{.Config.Image}} {{.State.ExitCode}}'\ndocker stats --no-stream app",
          explanation: {
            ar: "حالة ورمز خروج وسجلات وفحص وموارد بترتيب تشخص قتل ذاكرة أو خطأ تطبيق قبل أي تعديل حي.",
            en: "State, exit code, logs, inspect, and resources in order diagnose memory kill or app error before any live modification.",
          },
          expectedOutput: "Exited (137) -> likely OOM killed",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقيق طويل وخدمة ميتة",
          en: "Mistake: long investigation, dead service",
        },
        body: {
          ar: "تراجع معروف يستعيد أولًا ثم حقق هادئًا.",
          en: "Known rollback restores first, then calm investigation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار شبكة من حاسوبك لا الحاوية",
          en: "Mistake: network test from computer not container",
        },
        body: {
          ar: "منظور مختلف؛ اختبر داخل تطبيقك.",
          en: "Different viewpoint; test inside app.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: restart عمياء بحلقة انهيار",
          en: "Mistake: blind restart in crash loop",
        },
        body: {
          ar: "اقرأ رمزًا وسجلًا وأحداثًا قبل إعادة.",
          en: "Read code/log/events before restarting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص ثلاث موتات",
          en: "Exercise: diagnose three deaths",
        },
        prompt: {
          ar: "حاويات برموز 127 و137 oom=true و1 بسجل إعداد مفقود. شخّص كلًا وأول إصلاح.",
          en: "Containers codes 127, 137 oom=true, 1 missing-config log. Diagnose each and first fix.",
        },
        requirements: {
          ar: ["سبب وإصلاح لكل رمز."],
          en: ["Cause/fix per code."],
        },
        hint: {
          ar: "127 أمر، 137 ذاكرة، 1 تطبيق/إعداد.",
          en: "127 command, 137 memory, 1 app/config.",
        },
        solution: {
          language: "text",
          code: "127: CMD executable missing in image -> fix path/install in Dockerfile\n137 oom: memory exceeded -> measure, fix leak or raise measured limit\n1 config: missing env -> set variable, validate config, redeploy",
          explanation: {
            ar: "رمز يوجه بحثًا قبل تخمين واسع.",
            en: "Code directs search before broad guessing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حادث شبكة كامل",
          en: "Exercise: full network incident",
        },
        prompt: {
          ar: "تطبيق لا يصل قاعدة: نفّذ فحوص اسم ومنفذ من داخل تطبيق وعضوية شبكة، ووثّق أي طبقة فشلت.",
          en: "App cannot reach database: run name/port checks inside app and network membership; document failing layer.",
        },
        requirements: {
          ar: ["طبقة فشل محددة بدليل أمر."],
          en: ["Failing layer identified with command evidence."],
        },
        hint: {
          ar: "اسم ثم منفذ ثم شبكة.",
          en: "Name, then port, then network.",
        },
        solution: {
          language: "bash",
          code: "docker exec app python -c \"import socket; print(socket.gethostbyname('db'))\"\ndocker exec app python -c \"import socket; socket.create_connection(('db',5432),3); print('open')\"\ndocker network inspect sanad_default",
          explanation: {
            ar: "طبقات مرتبة تعزل سببًا بلا عشوائية.",
            en: "Ordered layers isolate cause without randomness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رمز خروج بصمة موت توجه تحقيقًا.",
      "أحداث وسجلات وحالة قصة حادث كاملة.",
      "شبكة تُختبر من داخل تطبيق لا حاسوبك.",
      "137 مع oom حكم ذاكرة لا تخمين.",
      "استعد خدمة بتراجع ثم حقق جذريًا هادئًا.",
    ],
    takeawaysEn: [
      "Exit code death fingerprint directs investigation.",
      "Events/logs/state full incident story.",
      "Network tested inside app, not computer.",
      "137 with oom is memory verdict.",
      "Restore by rollback, then calm root cause.",
    ],
    glossary: [
      {
        term: "Exit code",
        definition: {
          ar: "رمز موت حاوية موجه تشخيص.",
          en: "Container death code directing diagnosis.",
        },
      },
      {
        term: "OOMKilled",
        definition: {
          ar: "علم قتل تجاوز ذاكرة.",
          en: "Memory-exceeded kill flag.",
        },
      },
      {
        term: "Events",
        definition: {
          ar: "أحداث محرك زمنية للحاويات.",
          en: "Engine container timeline events.",
        },
      },
      {
        term: "Crash loop",
        definition: {
          ar: "حلقة انهيار وإعادة تشغيل متكررة.",
          en: "Repeated crash/restart cycle.",
        },
      },
      {
        term: "Root cause",
        definition: {
          ar: "سبب جذري لا عرض سطحي.",
          en: "Underlying cause, not symptom.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: incident triage\ndocker ps -a --filter name=shop\ndocker inspect -f 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' shop\ndocker logs --tail 50 shop",
    quiz: [
      {
        questionAr: "حاوية Exited (137) وoom=true. أول معالجة؟",
        questionEn: "Container Exited (137), oom=true. First treatment?",
        optionsAr: [
          "تغيير منفذ",
          "وسم جديد فقط",
          "ذاكرة: استهلاك وتسرب وحد مقاس",
          "حذف شبكة",
        ],
        optionsEn: [
          "Change port",
          "New tag only",
          "Memory: consumption, leak, measured limit",
          "Delete network",
        ],
        answer: 2,
        explanationAr: "قتل ذاكرة مثبت بعلم لا تخمين.",
        explanationEn: "Memory kill proven by flag.",
      },
      {
        questionAr: "Exited (127) فور بدء. مشتبه أول؟",
        questionEn: "Exited (127) instantly. First suspect?",
        optionsAr: [
          "ذاكرة",
          "منفذ مشغول",
          "حجم ممتلئ",
          "أمر CMD غير موجود بالصورة أو مساره خطأ",
        ],
        optionsEn: [
          "Memory",
          "Port busy",
          "Volume full",
          "CMD executable missing/wrong path",
        ],
        answer: 3,
        explanationAr: "127 أمر غير موجود كلاسيكيًا.",
        explanationEn: "127 classically command not found.",
      },
      {
        questionAr:
          "خدمة إنتاج ميتة وسبب مجهول وفريق يحقق منذ ساعة. قرار مهني؟",
        questionEn:
          "Production dead, cause unknown, team investigating an hour. Professional decision?",
        optionsAr: [
          "تراجع معروف يستعيد ثم تحقيق هادئ",
          "واصل تحقيق وخدمة ميتة",
          "احذف كل شيء",
          "غيّر أسماء",
        ],
        optionsEn: [
          "Known rollback restores, then calm investigation",
          "Keep investigating, service dead",
          "Delete everything",
          "Rename things",
        ],
        answer: 0,
        explanationAr: "استعادة مستخدمين قبل عبقرية تشخيص.",
        explanationEn: "User restoration before diagnostic brilliance.",
      },
      {
        questionAr: "اتصال قاعدة ينجح من حاسوبك ويفشل من تطبيق حاوية. تفسير؟",
        questionEn:
          "Database connection succeeds from computer, fails from app container. Explanation?",
        optionsAr: [
          "مستحيل",
          "منظور شبكة مختلف: اسم/شبكة/localhost داخل حاوية",
          "قاعدة تختار",
          "وسم قديم",
        ],
        optionsEn: [
          "Impossible",
          "Different network viewpoint: name/network/localhost inside",
          "Database chooses",
          "Old tag",
        ],
        answer: 1,
        explanationAr: "اختبر داخل التطبيق نفسه.",
        explanationEn: "Test inside app itself.",
      },
    ],
  },
  {
    slug: "orchestration-deployment-checklist",
    titleAr:
      "من Compose إلى تنسيق (Orchestration): متى تكفي حاوية ومتى تحتاج Kubernetes؟",
    titleEn:
      "From Compose to orchestration: when containers suffice and when Kubernetes is needed",
    summaryAr:
      "تقرر بوعي بين خادم واحد بـCompose ومنسّق كـKubernetes، وتفهم نسخًا وتوسعًا واكتشاف خدمة ونشرًا متدحرجًا، وقائمة نشر إنتاج كاملة قبل إطلاق متجرك.",
    summaryEn:
      "Decide consciously between single-server Compose and orchestrator like Kubernetes; understand replicas, scaling, service discovery, rolling deploys, and a full production launch checklist.",
    duration: "75 دقيقة",
    source: "https://kubernetes.io/docs/concepts/overview/",
    prerequisitesAr: ["كل الدروس السابقة: بناء وتشغيل وأمن وتشخيص."],
    prerequisitesEn: ["All previous: build, run, security, debugging."],
    objectivesAr: [
      "مقارنة Compose خادم واحد بمنسّق متعدد عقد.",
      "شرح نسخ وتوسع واكتشاف خدمة ونشر متدحرج.",
      "تحديد علامات حاجة حقيقية لتنسيق.",
      "تطبيق قائمة نشر إنتاج قبل إطلاق.",
      "تصميم تراجع ومراقبة ونسخ احتياطي لنشرك.",
    ],
    objectivesEn: [
      "Compare single-server Compose with multi-node orchestrator.",
      "Explain replicas, scaling, discovery, rolling deploy.",
      "Identify signs of true orchestration need.",
      "Apply production launch checklist.",
      "Design rollback, monitoring, backup for deploy.",
    ],
    explanationAr: [
      "التنسيق (Orchestration) مدير آلي لحاويات كثيرة على خوادم كثيرة: يقرر أين تعمل كل نسخة، ويعيد تشغيل ميتة على خادم سليم، ويوسّع نسخًا تحت حمل، ويوجه طلبات لنسخ صحية. Kubernetes أشهر منسّق، وقوته تأتي بتعقيد تشغيلي حقيقي لا مجانًا.",
      "Compose على خادم واحد يكفي منتجات كثيرة ناجحة: بسيط ومفهوم ونسخ احتياطي واضح. علامات تجاوزه: خادم واحد نقطة موت وحيدة لا تقبلها، وحمل يحتاج نسخًا كثيرة وموازنة، وفريق كبير ينشر خدمات مستقلة متكررًا. تعقيد قبل حاجة ضريبة تدفعها يوميًا.",
      "نسخة مكررة (Replica) نسخة تطبيق إضافية خلف موزّع طلبات، وتوسع أفقي (Horizontal Scaling) زيادة نسخ لا خادم أضخم، واكتشاف خدمة (Service Discovery) عنوان ثابت يصل لنسخ متغيرة، ونشر متدحرج (Rolling Deploy) استبدال نسخ تدريجيًا بلا توقف كامل. مفاهيم تنسيق تعمل حتى تفهمها قبل أداتها.",
      "تطبيق قابل للتنسيق عديم حالة (Stateless) قدر الإمكان: جلسات وملفات في قاعدة وحجوم خارجية لا ذاكرة حاوية واحدة، فيستطيع أي نسخة خدمة أي طلب وتموت نسخة بلا فقدان. تصميمك اليوم بـCompose يمهّد تنسيق غد إن فصلت حالة عن تطبيق.",
    ],
    explanationEn: [
      "Orchestration is automated manager for many containers on many servers: decides where each replica runs, restarts dead on healthy server, scales replicas under load, routes requests to healthy replicas. Kubernetes is famous orchestrator; its power comes with real operational complexity, not free.",
      "Compose on one server suffices many successful products: simple, understandable, clear backup. Signs of outgrowing: single server unacceptable death point, load needing many replicas/load balancing, large team deploying independent services frequently. Complexity before need is daily tax.",
      "Replica is extra app copy behind request distributor; horizontal scaling adds replicas not bigger server; service discovery is stable address reaching changing replicas; rolling deploy replaces replicas gradually without full stop. Orchestration concepts to understand before its tool.",
      "Orchestration-ready app is stateless as possible: sessions/files in external database/volumes, not one container memory, so any replica serves any request and replica death loses nothing. Today's Compose design paves tomorrow's orchestration if state separated from app.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نسختان خلف باب واحد",
          en: "Start here: easy example first — two replicas behind one door",
        },
        paragraphs: {
          ar: [
            "حتى بـCompose تستطيع تشغيل نسختي تطبيق بمنفذين وملاحظة استقلال كل نسخة؛ التنسيق يؤتمت هذا على خوادم كثيرة بموازنة وصحة.",
          ],
          en: [
            "Even with Compose run two app replicas on two ports, observe independence; orchestration automates this across many servers with balancing/health.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker compose up -d --scale app=2\n# note: published host port conflicts with scale;\n# use a reverse proxy / load balancer in front in real setups\ndocker compose ps",
          explanation: {
            ar: "سطرًا سطرًا: (1) scale app=2 يطلب نسختين من خدمة التطبيق. (2-3) تعليق يحذر تعارض منفذ مضيف منشور عند توسع، وحل حقيقي وكيل عكسي موزّع أمام نسخ بلا منافذ منشورة لكل نسخة. (4) ps يعرض النسختين وحالتهما. جرّب قتل نسخة وراقب أخرى تخدم؛ استقلال نسخ عديمة حالة عمليًا.",
            en: "Line by line: (1) scale app=2 requests two app replicas. (2-3) comment warns published host port conflict when scaling; real solution reverse-proxy balancer before replicas without per-replica published ports. (4) ps shows both replicas/state. Try killing one replica; other serves—stateless independence practically.",
          },
          expectedOutput:
            "sanad-app-1  Up (healthy)\nsanad-app-2  Up (healthy)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: توسع بلا حالة خارجية وهم",
            en: "Note: scaling without external state is illusion",
          },
          body: {
            ar: "نسختان بجلسات ذاكرة منفصلة تسجلان خروج مستخدم عشوائيًا؛ حالة في قاعدة/ذاكرة مشتركة أولًا.",
            en: "Two replicas with separate memory sessions randomly log users out; state in shared database/cache first.",
          },
        },
      },
      {
        title: {
          ar: "قرار منصة بمعايير لا موضة",
          en: "Platform decision by criteria, not fashion",
        },
        paragraphs: {
          ar: [
            "اسأل عن توافر وحمل وفريق وميزانية تشغيل قبل اسم أداة. منسّق بلا فريق يشغّله عبء أمني وتشغيلي أخطر من خادم واحد مدروس بنسخ احتياطي ومراقبة.",
          ],
          en: [
            "Ask availability, load, team, operations budget before tool name. Orchestrator without team to run it is security/operations burden riskier than considered single server with backup/monitoring.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "One server + Compose + backup + monitoring\n  -> enough for many products\nMany servers + replicas + rolling deploys + team\n  -> managed Kubernetes earns its complexity",
          explanation: {
            ar: "سطرًا سطرًا: (1) خادم واحد بمكدس Compose ونسخ احتياطي ومراقبة. (2) يكفي منتجات كثيرة ناجحة ببساطة. (3) خوادم كثيرة ونسخ ونشر متدحرج وفريق. (4) Kubernetes مدار يستحق تعقيده عندها. جرّب كتابة معايير منتجك الحالية واختر بصدق لا تقليد شركات عملاقة.",
            en: "Line by line: (1) one server, Compose stack, backup, monitoring. (2) suffices many successful products simply. (3) many servers, replicas, rolling deploys, team. (4) managed Kubernetes earns complexity then. Try writing your product criteria, choose honestly not imitating giants.",
          },
          expectedOutput: "Decision by need, team, and failure tolerance",
        },
        table: {
          title: {
            ar: "قرار: Compose أم Kubernetes؟",
            en: "Decision: Compose or Kubernetes?",
          },
          headers: {
            ar: ["حالتك", "الاختيار", "لماذا"],
            en: ["Your case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منتج مبكر خادم واحد فريق صغير",
                "Compose + نسخ ومراقبة",
                "بساطة تشغيل وسرعة تعلم",
              ],
              cellsEn: [
                "Early product, one server, small team",
                "Compose + backup/monitoring",
                "Simple ops, fast learning",
              ],
            },
            {
              cellsAr: [
                "موت خادم يعني توقفًا غير مقبول",
                "Kubernetes مدار متعدد عقد",
                "نسخ تنجو بموت عقدة",
              ],
              cellsEn: [
                "Server death unacceptable stop",
                "Managed multi-node Kubernetes",
                "Replicas survive node death",
              ],
            },
            {
              cellsAr: [
                "حمل متقلب ضخم ونسخ كثيرة",
                "تنسيق بتوسع تلقائي",
                "موازنة وتوسع آلي",
              ],
              cellsEn: [
                "Huge variable load, many replicas",
                "Orchestration autoscaling",
                "Automated balance/scale",
              ],
            },
            {
              cellsAr: [
                "لا فريق تشغيل ولا ميزانية",
                "منصة مدارة أو Compose",
                "تعقيد بلا مشغّل خطر",
              ],
              cellsEn: [
                "No ops team/budget",
                "Managed platform or Compose",
                "Complexity without operator is risk",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: Kubernetes ليس شهادة احتراف",
            en: "Warning: Kubernetes is not professionalism certificate",
          },
          body: {
            ar: "احتراف اختيار أبسط منصة تلبي توافرًا وحملًا بأمان قابل تشغيل فريقك، لا أكبر أداة بالسوق.",
            en: "Professionalism is simplest platform meeting availability/load safely operable by your team, not biggest market tool.",
          },
        },
      },
      {
        title: {
          ar: "قائمة نشر إنتاج قبل إطلاق",
          en: "Production launch checklist",
        },
        paragraphs: {
          ar: [
            "قبل إطلاق متجرك مرّ بقائمة: صورة مثبتة مفحوصة، أسرار مدير، منافذ دنيا، حجوم منسوخة مجربة، صحة وحدود وسجلات مدوّرة، مراقبة وتنبيه، تراجع مكتوب، ونطاق وHTTPS عند وكيل عكسي.",
          ],
          en: [
            "Before launching store, pass checklist: pinned scanned image, secret manager, minimal ports, backed-up tested volumes, health/limits/rotated logs, monitoring/alerts, written rollback, domain/HTTPS at reverse proxy.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker compose -f compose.yaml config > /dev/null && echo config-ok\ndocker compose -f compose.yaml ps\ncurl -f https://shop.example.com/health",
          explanation: {
            ar: "سطرًا سطرًا: (1) تحقق وصف إنتاج أساسي وحده بلا override تطوير. (2) حالة خدمات وصحة كل منها. (3) فحص صحة عبر HTTPS ونطاق حقيقي كما يراه مستخدم، و-f يفشل صراحة عند خطأ. جرّب تحويل كل بند قائمة لأمر تحقق أو دليل مكتوب قبل إطلاق، لا ذاكرة واثقة.",
            en: "Line by line: (1) validate base production description alone, no dev override. (2) service state/health each. (3) health check via HTTPS real domain as user sees, -f explicit failure. Try turning each checklist item into verification command/written evidence before launch, not confident memory.",
          },
          expectedOutput:
            'config-ok\napp db cache  Up (healthy)\n{"status":"ok"}',
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: HTTPS ووكيل عكسي باب عام وحيد",
            en: "Security: HTTPS reverse proxy single public door",
          },
          body: {
            ar: "خدمات داخلية بلا منافذ عالمية، ووكيل عكسي ينهي TLS ويوجه لتطبيقك؛ سطح هجوم ضيق واضح.",
            en: "Internal services no global ports; reverse proxy terminates TLS, routes to app; narrow clear attack surface.",
          },
        },
      },
      {
        title: {
          ar: "متى يكفي Compose ومتى يلزم تنسيق عنقود؟",
          en: "When does Compose suffice and when is cluster orchestration needed?",
        },
        paragraphs: {
          ar: [
            "Compose على خادم واحد يكفي منتجًا صغيرًا بحركة معتدلة وفريق صغير وتوقف صيانة مقبول. تنسيق Kubernetes يلزم عند نسخ كثيرة وتوسع آلي وشفاء ذاتي عبر عقد ونشر تدريجي وإدارة أسرار وشبكات معقدة، بكلفة تشغيل وتعلم حقيقية. في الكود قائمة قرار بأسئلة؛ اختيار تنسيق باحتياج مثبت لا موضة. خدمة مدارة حاويات وسيط بسيط بين Compose وعنقود كامل لفرق كثيرة.",
            "وقائمة نشر حاويات: صورة مثبتة مفحوصة، وأسرار مدارة، وصحة وحدود، ونسخ بيانات وتراجع مجرب، وسجلات وتنبيه، ومنافذ دنيا. وبيئة تجريبية تشبه إنتاجًا بنشر نفس صورة. وترحيل لتنسيق تدريجي بخدمة عديمة حالة أولًا وبيانات بحذر. قرار معمارية ناضج يوازن موثوقية مطلوبة وكلفة تعقيد فريق يستطيع تشغيله فجرًا عند عطل.",
          ],
          en: [
            "Compose on one server suffices for a small product with moderate traffic, a small team, and acceptable maintenance downtime. Kubernetes orchestration is needed with many replicas, automatic scaling, self-healing across nodes, gradual deployment, and complex secret and network management, at real operating and learning cost. The code shows a decision checklist with questions; choosing orchestration by proven need, not fashion. A managed container service is a simple middle between Compose and a full cluster for many teams.",
            "A container deployment checklist: pinned scanned image, managed secrets, health and limits, data backup and tested rollback, logs and alerting, and minimal ports. A staging environment resembling production deploying the same image. Migrating to orchestration gradually with a stateless service first and data carefully. A mature architecture decision balances required reliability and complexity cost a team can operate at dawn during a fault.",
          ],
        },
        code: {
          language: "python",
          snippet: "questions = {\n    \"multiple servers / self-healing needed\": False,\n    \"automatic scaling by traffic\": False,\n    \"single server, small team\": True,\n    \"maintenance window acceptable\": True,\n}\nfor q, ans in questions.items():\n    print(q, \"->\", ans)\nprint(\"decision: Compose suffices; revisit when answers change\")",
          explanation: {
            ar: "قائمة قرار باحتياجات توسع وشفاء ذاتي تبرر Compose لخادم واحد وتؤجل Kubernetes حتى حاجة مثبتة.",
            en: "A decision checklist with scaling and self-healing needs justifies Compose for one server and postpones Kubernetes until proven need.",
          },
          expectedOutput: "multiple servers / self-healing needed -> False\nautomatic scaling by traffic -> False\nsingle server, small team -> True\nmaintenance window acceptable -> True\ndecision: Compose suffices; revisit when answers change",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Kubernetes قبل حاجة وفريق",
          en: "Mistake: Kubernetes before need/team",
        },
        body: {
          ar: "تعقيد يومي بلا عائد؛ Compose مدروس أولًا.",
          en: "Daily complexity no return; considered Compose first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة داخل حاوية وتوسع نسخ",
          en: "Mistake: state in container, scaling replicas",
        },
        body: {
          ar: "جلسات تنكسر عشوائيًا؛ حالة خارجية مشتركة.",
          en: "Sessions break randomly; shared external state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق بلا تراجع ونسخ مجرب",
          en: "Mistake: launch without rollback/tested backup",
        },
        body: {
          ar: "أول حادث يكشف غيابهما غاليًا.",
          en: "First incident exposes absence expensively.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قرار منصة موثق",
          en: "Exercise: documented platform decision",
        },
        prompt: {
          ar: "لمنتجك الحالي: قيّم توافرًا وحملًا وفريقًا وميزانية واختر Compose أو Kubernetes مدارًا بتعليل وشرط إعادة نظر.",
          en: "For your product: assess availability/load/team/budget, choose Compose or managed Kubernetes with justification and revisit condition.",
        },
        requirements: {
          ar: ["معايير أربعة وقرار وشرط مراجعة."],
          en: ["Four criteria, decision, revisit condition."],
        },
        hint: {
          ar: "أبسط منصة تلبي حاجة بأمان.",
          en: "Simplest platform safely meeting need.",
        },
        solution: {
          language: "text",
          code: "Availability: hours downtime tolerable early\nLoad: one server measured headroom\nTeam: solo, no ops\nDecision: Compose + backup + monitoring\nRevisit: revenue depends on uptime or load saturates server",
          explanation: {
            ar: "قرار بمعايير وشرط تغيير لا موضة.",
            en: "Criteria decision with change condition, not fashion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قائمة إطلاق بدليل",
          en: "Exercise: launch checklist with evidence",
        },
        prompt: {
          ar: "حوّل قائمة نشر لجدول بند/أمر تحقق/نتيجة لمتجرك ونفّذ كل بند قابل تنفيذ محليًا.",
          en: "Turn launch checklist into item/verification-command/result table for your store; execute locally possible items.",
        },
        requirements: {
          ar: ["كل بند بدليل لا ادعاء."],
          en: ["Each item with evidence, not claim."],
        },
        hint: {
          ar: "config وps وcurl وفحص ونسخة مجربة.",
          en: "config, ps, curl, scan, tested backup.",
        },
        solution: {
          language: "bash",
          code: "docker compose -f compose.yaml config > /dev/null && echo config-ok\ndocker compose ps\ncurl -f http://localhost:8000/health",
          explanation: {
            ar: "أدلة أوامر تسبق إطلاقًا واثقًا.",
            en: "Command evidence before confident launch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنسيق مدير نسخ وخوادم بتعقيد حقيقي.",
      "Compose خادم واحد يكفي منتجات كثيرة.",
      "نسخ وتوسع يحتاجان حالة خارجية مشتركة.",
      "أبسط منصة تلبي حاجة بأمان احتراف.",
      "إطلاق بقائمة تحقق وتراجع ونسخ مجرب.",
    ],
    takeawaysEn: [
      "Orchestration manages replicas/servers, real complexity.",
      "Single-server Compose suffices many products.",
      "Replicas/scaling need shared external state.",
      "Simplest safely-meeting platform is professionalism.",
      "Launch with checklist, rollback, tested backup.",
    ],
    glossary: [
      {
        term: "Orchestration",
        definition: {
          ar: "تنسيق آلي حاويات على خوادم كثيرة.",
          en: "Automated containers across servers.",
        },
      },
      {
        term: "Replica",
        definition: {
          ar: "نسخة تطبيق إضافية خلف موزّع.",
          en: "Extra app copy behind balancer.",
        },
      },
      {
        term: "Horizontal scaling",
        definition: {
          ar: "زيادة نسخ لا خادم أضخم.",
          en: "More replicas, not bigger server.",
        },
      },
      {
        term: "Rolling deploy",
        definition: {
          ar: "استبدال نسخ تدريجي بلا توقف كامل.",
          en: "Gradual replica replacement, no full stop.",
        },
      },
      {
        term: "Stateless",
        definition: {
          ar: "تطبيق بلا حالة محلية لازمة.",
          en: "App without necessary local state.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: platform decision\n# Compose one server -> backup + monitoring\n# Managed Kubernetes -> replicas + rolling deploys + team\ndocker compose ps",
    quiz: [
      {
        questionAr: "منتج مبكر فريق فردي حمل خادم واحد يكفي. منصة أنسب؟",
        questionEn:
          "Early product solo team, one server load enough. Best platform?",
        optionsAr: [
          "Kubernetes ذاتي معقد فورًا",
          "خوادم بلا حاويات",
          "نسخ كثيرة بلا حالة خارجية",
          "Compose بنسخ احتياطي ومراقبة",
        ],
        optionsEn: [
          "Self complex Kubernetes now",
          "Servers no containers",
          "Many replicas no external state",
          "Compose with backup/monitoring",
        ],
        answer: 3,
        explanationAr: "أبسط منصة آمنة قابلة تشغيل.",
        explanationEn: "Simplest safe operable platform.",
      },
      {
        questionAr:
          "نسختا تطبيق بجلسات ذاكرة منفصلة ومستخدم يُطرد عشوائيًا. السبب؟",
        questionEn:
          "Two replicas separate memory sessions, user randomly kicked. Cause?",
        optionsAr: ["حالة محلية لا مشتركة خارجية", "منفذ", "وسم", "سجلات"],
        optionsEn: ["Local state, not shared external", "Port", "Tag", "Logs"],
        answer: 0,
        explanationAr: "جلسات بقاعدة/ذاكرة مشتركة.",
        explanationEn: "Sessions in shared database/cache.",
      },
      {
        questionAr: "موت خادم واحد توقف غير مقبول وحمل ضخم وفريق تشغيل. اتجاه؟",
        questionEn:
          "One server death unacceptable, huge load, ops team. Direction?",
        optionsAr: [
          "Compose خادم واحد للأبد",
          "تنسيق مدار متعدد عقد ونسخ",
          "حاوية أكبر",
          "latest",
        ],
        optionsEn: [
          "Single Compose forever",
          "Managed multi-node orchestration replicas",
          "Bigger container",
          "latest",
        ],
        answer: 1,
        explanationAr: "حاجة توافر وتوسع تبرر تعقيدًا.",
        explanationEn: "Availability/scaling need justifies complexity.",
      },
      {
        questionAr: "إطلاق بلا تراجع مكتوب ونسخة مجربة. حكم مهني؟",
        questionEn:
          "Launch without written rollback/tested backup. Professional verdict?",
        optionsAr: ["جاهز", "أسرع إطلاق", "غير جاهز؛ أول حادث غالٍ", "أمن أكثر"],
        optionsEn: [
          "Ready",
          "Faster launch",
          "Not ready; first incident expensive",
          "More secure",
        ],
        answer: 2,
        explanationAr: "قائمة إطلاق بدليل قبل مستخدمين.",
        explanationEn: "Evidence checklist before users.",
      },
    ],
  },
  {
    slug: "capstone-fullstack-compose",
    titleAr:
      "المشروع الختامي (Capstone): متجر كامل بحاويات من البناء إلى النشر والتراجع",
    titleEn:
      "Capstone: complete containerized store from build to deploy and rollback",
    summaryAr:
      "مشروع تخرج الكورس بروبرك 100 نقطة: تطبيق متجر متعدد مراحل غير جذري، قاعدة وذاكرة وشبكة وحجوم، Compose صحي آمن، مستودع وCI وفحص، مراقبة ونسخ وتراجع موثق، وعرض نهائي.",
    summaryEn:
      "Course graduation project, 100-point rubric: multi-stage non-root store app, database/cache/network/volumes, healthy secure Compose, registry/CI/scan, monitoring/backup/documented rollback, final presentation.",
    duration: "240 دقيقة",
    source: "https://docs.docker.com/get-started/workshop/",
    prerequisitesAr: ["كل دروس الكورس: بناء وتشغيل وأمن وCompose ونشر وتشخيص."],
    prerequisitesEn: [
      "All lessons: build, run, security, Compose, deploy, debugging.",
    ],
    objectivesAr: [
      "بناء متجر حاويات كامل قابل إعادة إنتاج من Git.",
      "تطبيق أمن وموارد وصحة وسجلات إنتاجية.",
      "نشر بوسم دلالي وCI وفحص وتراجع موثق.",
      "إثبات نسخ احتياطي واستعادة وبيانات ناجية.",
      "عرض مشروع بمعايير روبرك وشهادة إتمام.",
    ],
    objectivesEn: [
      "Build complete reproducible container store from Git.",
      "Apply production security/resources/health/logs.",
      "Publish semantic tag with CI/scan/documented rollback.",
      "Prove backup/restore and surviving data.",
      "Present project by rubric for completion certificate.",
    ],
    explanationAr: [
      "مشروعك الختامي متجر سند: تطبيق ويب يعرض منتجات ويحفظ طلبات بقاعدة ويستخدم ذاكرة، كل خدمة حاوية باسم داخلي، ومنفذ تطبيق وحده منشور محليًا أو عبر وكيل HTTPS. من clone مستودع وأمر Compose واحد يعمل كل شيء؛ إعادة إنتاج هي أول معيار احتراف.",
      "روبرك 100 نقطة: بناء وصورة 20، Compose وشبكة وحجوم وصحة 20، أمن وموارد وسجلات 20، مستودع وCI وفحص وإصدارات 15، نسخ وتراجع وتشخيص 15، توثيق وعرض 10. بوابات وحدات 60% وامتحان نهائي وشهادة إتمام مسار تحضيري مهني لا ادعاء شهادة Docker رسمية.",
      "أدلة لا ادعاءات: صور بأوسمة وبصمات، مخرجات ps صحية، فحص ثغرات، نسخة حجم مستعادة بحجم تجريبي، تراجع منفذ فعليًا لإصدار سابق، وحادث مصطنع مشخص برمز وسجل. مشروع يُثبت كل مهارة بأمر ومخرجات قابلة إعادة فحص.",
      "توثيق README بوابة مستخدمك وفريقك: متطلبات وتشغيل وإيقاف وبيئة بلا أسرار ونسخ وتراجع وتشخيص أشهر أخطاء. مشروع بلا توثيق صندوق مغلق؛ توثيق واضح يجعل متجرك منتجًا يصونه غيرك ويثق به مقيّمك.",
    ],
    explanationEn: [
      "Capstone is Sanad store: web app showing products, saving orders in database, using cache; each service container internal name, only app port published locally or via HTTPS proxy. From repo clone and one Compose command everything works; reproducibility is first professionalism criterion.",
      "100-point rubric: build/image 20, Compose/network/volumes/health 20, security/resources/logs 20, registry/CI/scan/versions 15, backup/rollback/debugging 15, documentation/presentation 10. Unit gates 60%, final exam, professional preparatory completion certificate—not claiming official Docker certification.",
      "Evidence not claims: tagged/digested images, healthy ps output, vulnerability scan, volume backup restored to test volume, rollback actually executed to previous release, synthetic incident diagnosed by code/log. Project proving each skill with re-checkable command/output.",
      "README documentation is user/team gate: requirements, run/stop, environment without secrets, backup, rollback, famous-error diagnosis. Undocumented project is closed box; clear docs make store a product others maintain and evaluator trusts.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هيكل مشروعك",
          en: "Start here: easy example first — your project skeleton",
        },
        paragraphs: {
          ar: [
            "هيكل ملفات نظيف قبل شيفرة: Dockerfile وcompose وdockerignore ومثال بيئة وREADME. كل ملف له وظيفة تعلمتها، ولا أسرار في أي منها مرفوع.",
          ],
          en: [
            "Clean file skeleton before code: Dockerfile, compose, dockerignore, env example, README. Each file a learned function, no secrets in any pushed file.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "sanad-store/\n  Dockerfile\n  compose.yaml\n  compose.override.yaml\n  .dockerignore\n  .env.example\n  .gitignore\n  README.md\n  app.py\n  requirements.txt",
          explanation: {
            ar: "سطرًا سطرًا: (1) مجلد مشروع. (2) وصفة صورة متعددة مراحل. (3) مكدس إنتاج أساسي. (4) تجاوز تطوير محلي. (5) حارس سياق وأسرار. (6) مثال متغيرات بلا قيم سرية. (7) استبعاد .env وملفات محلية من Git. (8) توثيق تشغيل وتراجع. (9) شيفرة تطبيق. (10) اعتماديات مثبتة إصدارات. جرّب: git status وتأكد .env غير متعقب قبل أول commit.",
            en: "Line by line: (1) project folder. (2) multi-stage image recipe. (3) base production stack. (4) local dev override. (5) context/secret guard. (6) variable example no secret values. (7) exclude .env/local from Git. (8) run/rollback docs. (9) app code. (10) pinned dependencies. Try: git status confirm .env untracked before first commit.",
          },
          expectedOutput:
            "sanad-store ready: no .env tracked, skeleton complete",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: .env.example بلا أسرار حقيقية",
            en: "Note: .env.example without real secrets",
          },
          body: {
            ar: "أسماء متغيرات وقيم توضيحية فقط؛ قيمة حقيقية واحدة تحوله تسريبًا مقنعًا.",
            en: "Variable names and illustrative values only; one real value turns it masked leak.",
          },
        },
      },
      {
        title: {
          ar: "ابنِ وشغّل وأثبت الصحة والأمن",
          en: "Build, run, prove health and security",
        },
        paragraphs: {
          ar: [
            "بناء Compose وتشغيل وفحص حالة وصحة وصفحة ومستخدم غير جذري وحدود وسجلات. أدلة روبرك تجمع أثناء تنفيذ لا ذاكرة بعده.",
          ],
          en: [
            "Compose build/run, check state/health/page/non-root/limits/logs. Rubric evidence collected during execution, not memory after.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker compose -f compose.yaml up -d --build\ndocker compose ps\ncurl -f http://localhost:8000/health\ndocker compose exec app id",
          explanation: {
            ar: "سطرًا سطرًا: (1) بناء وتشغيل مكدس إنتاج أساسي وحده. (2) حالة خدمات وصحة كل منها. (3) نقطة صحة ترد نجاحًا عبر منفذ تطبيق. (4) id داخل تطبيق يثبت مستخدمًا غير جذري. جرّب إرفاق مخرجات الأربعة بتقرير مشروعك أدلة روبرك مباشرة.",
            en: "Line by line: (1) build/run base production stack alone. (2) service state/health each. (3) health endpoint success via app port. (4) id inside app proves non-root user. Try attaching four outputs to project report as direct rubric evidence.",
          },
          expectedOutput:
            'app db cache  Up (healthy)\n{"status":"ok"}\nuid=65534(nobody) gid=65534(nogroup)',
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric 100 points",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل نجاح"],
            en: ["Criterion", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "بناء وصورة متعددة مراحل صغيرة",
                "20",
                "Dockerfile وحجم ووسم وبصمة",
              ],
              cellsEn: [
                "Multi-stage small image build",
                "20",
                "Dockerfile, size, tag, digest",
              ],
            },
            {
              cellsAr: [
                "Compose وشبكة وحجوم وصحة",
                "20",
                "ps healthy وبيانات ناجية down/up",
              ],
              cellsEn: [
                "Compose/network/volumes/health",
                "20",
                "ps healthy, data survives down/up",
              ],
            },
            {
              cellsAr: [
                "أمن وموارد وسجلات",
                "20",
                "غير جذري وقيود وفحص وتدوير",
              ],
              cellsEn: [
                "Security/resources/logs",
                "20",
                "Non-root, restrictions, scan, rotation",
              ],
            },
            {
              cellsAr: [
                "مستودع وCI وإصدارات وتراجع ونسخ وتوثيق",
                "40",
                "دفع وفحص وتراجع واستعادة وREADME",
              ],
              cellsEn: [
                "Registry/CI/versions/rollback/backup/docs",
                "40",
                "Push, scan, rollback, restore, README",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجمع أدلة أثناء التنفيذ",
            en: "Tip: collect evidence during execution",
          },
          body: {
            ar: "كل أمر ناجح احفظ مخرجاته بتقريرك؛ إعادة إنتاج أدلة بعد مشروع أضعف وأبطأ.",
            en: "Save each successful command output in report; reproducing evidence after project is weaker/slower.",
          },
        },
      },
      {
        title: {
          ar: "انشر وتراجع وانسخ واستعد",
          en: "Publish, rollback, back up, restore",
        },
        paragraphs: {
          ar: [
            "دفع إصدار دلالي وفحصه، تراجع فعلي لسابق وتحقق، نسخ حجم واستعادة تجريبية. خاتمة تثبت تشغيلًا لا بناء فقط.",
          ],
          en: [
            "Push semantic release and scan it, actual rollback to previous and verify, volume backup and test restore. Finale proving operation, not just build.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker buildx build --platform linux/amd64,linux/arm64 -t YOURNAME/sanad-store:1.0.0 --push .\ndocker scout cves YOURNAME/sanad-store:1.0.0\n# rollback drill: deploy previous tag, curl health, redeploy current",
          explanation: {
            ar: "سطرًا سطرًا: (1) بناء معماريتين ودفع وسم دلالي لمستودعك. (2) فحص ثغرات صورة منشورة وتوثيق خطورة متبقية وخطة إصلاح. (3) تعليق تمرين تراجع: انشر سابقًا وافحص صحة ثم أعد حاليًا. جرّب توقيت تراجعك؛ هدف دقائق موثقة لا ساعة ذعر.",
            en: "Line by line: (1) build two architectures, push semantic tag to your registry. (2) scan published image, document remaining severity/fix plan. (3) rollback drill comment: deploy previous, health-check, redeploy current. Try timing rollback; goal documented minutes, not panic hour.",
          },
          expectedOutput:
            "pushed YOURNAME/sanad-store:1.0.0 (amd64+arm64)\nscan complete; rollback drill verified",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: مشروع بلا تراجع مجرب ناقص",
            en: "Warning: project without tested rollback incomplete",
          },
          body: {
            ar: "تراجع مكتوب لم ينفذ أمل؛ نفّذه فعليًا ببيئة تجربة ووثّق زمنه وتحقق صحته.",
            en: "Written unexecuted rollback is hope; execute in test environment, document time/health verification.",
          },
        },
      },
      {
        title: {
          ar: "متجر كامل بحاويات: بناء ونشر وتراجع موثق",
          en: "Full store in containers: build, deploy, and documented rollback",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي متجر كامل Compose: واجهة وتطبيق وقاعدة وذاكرة وعامل، بصور مبنية متعددة مراحل ومستخدم غير جذر وصحة وحدود وأسرار بيئة وأحجام دائمة وشبكة داخلية ومنفذ واجهة وحيد. في الكود روبرك تقييم؛ رحلة مستخدم كاملة تختبر بعد رفع من الصفر على جهاز نظيف بتعليمات README. ونشر بصور موسومة إصدارًا وتراجع لوسم سابق مجرب بزمن مقاس.",
            "ووثّق تشغيلًا: بناء ورفع وسجلات ونسخ احتياطي واستعادة وتحديث وتراجع، كأن زميلًا جديدًا يناوب وحده. وافحص ثغرات وحدّث قواعد قبل عرض. محفظة حاويات كاملة تثبت مهارة تشغيل لا أوامر محفوظة: بيئة قابلة إعادة، وأمن أساسي، وبيانات دائمة، واستعادة مجربة. بعد كورس، حاوِ مشروعًا حقيقيًا صغيرًا وانشره بخادم واحد وراقبه.",
          ],
          en: [
            "A capstone full store in Compose: interface, app, database, cache, and worker, with multi-stage built images, non-root user, health, limits, environment secrets, permanent volumes, internal network, and a single interface port. The code shows an evaluation rubric; a full user journey is tested after raising from zero on a clean machine with README instructions. Deployment with version-tagged images and rollback to a previous tag tested with measured time.",
            "Document operations: build, up, logs, backup, restore, update, and rollback, as if a new colleague is on call alone. Scan vulnerabilities and update bases before presenting. A complete container portfolio proves operations skill, not memorized commands: reproducible environment, basic security, permanent data, and tested recovery. After the course, containerize a small real project, deploy it on one server, and monitor it.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = {\"compose stack from zero\": 25, \"security basics\": 20,\n          \"data volumes + backup\": 20, \"health + logs\": 15,\n          \"deploy + rollback drill\": 20}\nscores = {\"compose stack from zero\": 23, \"security basics\": 18,\n          \"data volumes + backup\": 18, \"health + logs\": 14,\n          \"deploy + rollback drill\": 18}\nprint(\"capstone score:\", sum(scores.values()), \"/\", sum(rubric.values()))",
          explanation: {
            ar: "روبرك متجر حاويات من رفع من الصفر لأمن وبيانات وصحة وتراجع مجرب يجعل مشروعًا ختاميًا قابل تقييم تشغيلي.",
            en: "A container-store rubric from raising from zero to security, data, health, and tested rollback makes the capstone operationally assessable.",
          },
          expectedOutput: "capstone score: 91 / 100",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع يعمل على جهازك فقط",
          en: "Mistake: project works only on your machine",
        },
        body: {
          ar: "إعادة إنتاج من clone وأمر واحد معيار أول.",
          en: "Reproducibility from clone/one command first criterion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في Git أو صورة منشورة",
          en: "Mistake: secrets in Git/published image",
        },
        body: {
          ar: "بدّلها وأعد بناء نظيفة قبل أي عرض.",
          en: "Rotate and rebuild clean before any presentation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاءات بلا أدلة أوامر",
          en: "Mistake: claims without command evidence",
        },
        body: {
          ar: "كل معيار روبرك بمخرجات قابلة إعادة فحص.",
          en: "Each rubric criterion re-checkable output.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين مشروع: متجر كامل بروبرك",
          en: "Exercise project: complete store by rubric",
        },
        prompt: {
          ar: "نفّذ متجرًا ثلاثي خدمات بكل معايير روبرك 100 وقدم تقرير أدلة: بناء وصحة وأمن ومستودع وCI ونسخ وتراجع وتوثيق.",
          en: "Implement three-service store all 100-point rubric criteria; present evidence report: build/health/security/registry/CI/backup/rollback/docs.",
        },
        requirements: {
          ar: [
            "إعادة إنتاج من clone بأمر Compose.",
            "تراجع واستعادة منفذان فعليًا وموثقان.",
          ],
          en: [
            "Reproducible from clone one Compose command.",
            "Rollback/restore actually executed/documented.",
          ],
        },
        hint: {
          ar: "اجمع أدلة كل درس بترتيب روبرك.",
          en: "Collect each lesson evidence in rubric order.",
        },
        solution: {
          language: "bash",
          code: "git clone YOUR_REPO && cd sanad-store\ncp .env.example .env  # fill local secrets, never commit .env\ndocker compose -f compose.yaml up -d --build\ndocker compose ps && curl -f http://localhost:8000/health",
          explanation: {
            ar: "من clone لمتجر صحي بأوامر موثقة: إعادة إنتاج كاملة.",
            en: "Clone to healthy store documented commands: full reproducibility.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حادث مصطنع وتشخيص",
          en: "Exercise: synthetic incident and diagnosis",
        },
        prompt: {
          ar: "أوقف قاعدتك أو غيّر متغيرًا حيويًا ببيئة تجربة، شخّص برمز وسجل وأحداث، استعد بتراجع أو إصلاح، ووثّق خطًا زمنيًا.",
          en: "Stop database or break vital variable in test env; diagnose code/log/events, restore rollback/fix, document timeline.",
        },
        requirements: {
          ar: ["خط زمني وسبب جذري واستعادة موثقة."],
          en: ["Timeline, root cause, documented restore."],
        },
        hint: {
          ar: "استعد خدمة أولًا ثم حقق.",
          en: "Restore service first, then investigate.",
        },
        solution: {
          language: "bash",
          code: "docker compose ps\ndocker compose logs --tail 50 app\ndocker events --since 15m\n# restore known-good, verify health, write timeline",
          explanation: {
            ar: "حادث آمن مصطنع يثبت مهارة إنتاج حقيقية.",
            en: "Safe synthetic incident proves real production skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متجر قابل إعادة إنتاج من clone وأمر واحد.",
      "روبرك 100 بأدلة أوامر لا ادعاءات.",
      "أمن وصحة وموارد ونسخ وتراجع منفذة فعليًا.",
      "إصدار دلالي وCI وفحص ومستودع منضبط.",
      "شهادة إتمام مسار ببوابات 60% وامتحان نهائي.",
    ],
    takeawaysEn: [
      "Store reproducible from clone, one command.",
      "100-point rubric with command evidence, not claims.",
      "Security/health/resources/backup/rollback actually executed.",
      "Semantic release, CI, scan, disciplined registry.",
      "Completion certificate, 60% gates, final exam.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات الكورس.",
          en: "Final project combining course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك معايير تقييم بنقاط.",
          en: "Pointed evaluation criteria.",
        },
      },
      {
        term: "Reproducibility",
        definition: {
          ar: "إعادة إنتاج نتيجة نفسها من مصدر.",
          en: "Same result from source again.",
        },
      },
      {
        term: "Evidence",
        definition: {
          ar: "دليل أمر ومخرجات قابلة فحص.",
          en: "Checkable command/output proof.",
        },
      },
      {
        term: "Certificate",
        definition: {
          ar: "شهادة إتمام مسار تحضيري.",
          en: "Preparatory track completion certificate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker capstone: reproducible store\ndocker compose -f compose.yaml up -d --build\ndocker compose ps\ncurl -f http://localhost:8000/health",
    quiz: [
      {
        questionAr:
          "مشروع يعمل على جهاز صاحبه ولا يعاد إنتاجه من clone. حكم روبرك؟",
        questionEn:
          "Project works on owner machine, not reproducible from clone. Rubric verdict?",
        optionsAr: ["ناقص معيار إعادة إنتاج أساسي", "كامل", "أسرع", "آمن أكثر"],
        optionsEn: [
          "Missing core reproducibility criterion",
          "Complete",
          "Faster",
          "Safer",
        ],
        answer: 0,
        explanationAr: "منتج قابل نقل لا سحر محلي.",
        explanationEn: "Portable product, not local magic.",
      },
      {
        questionAr: "تراجع مكتوب لم ينفذ قط وقت تقديم مشروع. موقف مقيّم؟",
        questionEn:
          "Written rollback never executed at presentation. Evaluator stance?",
        optionsAr: [
          "دليل كامل",
          "أمل لا دليل؛ نفّذ ووثّق زمنًا وصحة",
          "لا حاجة تراجع",
          "وسم يكفي",
        ],
        optionsEn: [
          "Full evidence",
          "Hope not evidence; execute/document time/health",
          "No rollback needed",
          "Tag suffices",
        ],
        answer: 1,
        explanationAr: "أدلة منفذة لا نوايا مكتوبة.",
        explanationEn: "Executed evidence, not written intentions.",
      },
      {
        questionAr: "سر حقيقي في .env.example مرفوع. إجراء قبل عرض؟",
        questionEn:
          "Real secret in pushed .env.example. Action before presentation?",
        optionsAr: [
          "إخفاء ملف",
          "تغيير وسم",
          "تدوير سر وإعادة بناء نظيفة وتنظيف تاريخ",
          "منفذ محلي",
        ],
        optionsEn: [
          "Hide file",
          "Change tag",
          "Rotate secret, rebuild clean, clean history",
          "Local port",
        ],
        answer: 2,
        explanationAr: "مسرب يُبدّل أولًا دائمًا.",
        explanationEn: "Leaked rotated first always.",
      },
      {
        questionAr: "متجر صحي آمن منشور منسوخ متراجع موثق. نتيجة كورس؟",
        questionEn:
          "Healthy secure published backed-up rollback-tested documented store. Course result?",
        optionsAr: [
          "بداية فقط",
          "شهادة Docker رسمية تلقائيًا",
          "لا شيء",
          "إتمام بروبرك وبوابات وامتحان وشهادة مسار",
        ],
        optionsEn: [
          "Only beginning",
          "Official Docker cert automatically",
          "Nothing",
          "Completion by rubric/gates/exam/track certificate",
        ],
        answer: 3,
        explanationAr: "شهادة سند مسار تحضيري لا رسمية Docker.",
        explanationEn: "Sanad preparatory certificate, not official Docker.",
      },
    ],
  },
];
