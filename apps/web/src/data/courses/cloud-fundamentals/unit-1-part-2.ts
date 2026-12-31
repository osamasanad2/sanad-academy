import type { CourseLesson } from "@/data/course-types";

export const cloudUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "virtualization-and-compute",
    titleAr:
      "المحاكاة الافتراضية والحوسبة (Virtualization & Compute): من الخادم الفيزيائي إلى الحاوية",
    titleEn: "Virtualization and compute: from physical server to container",
    summaryAr:
      "قلب السحابة هو المحاكاة الافتراضية (Virtualization): تقسيم خادم فيزيائي واحد إلى آلات افتراضية (Virtual Machines) معزولة بمشرف افتراضي (Hypervisor)، ثم الحاويات (Containers) الأخف التي تتشارك نواة النظام. نتعلم اختيار حجم المثيل (Instance) بمعالج وذاكرة وشبكة، وأنواع عائلات الحوسبة، ومتى تختار آلة افتراضية أو حاوية أو وظيفة بلا خادم، وكيف تقيس وتضبط الحجم بدل التخمين.",
    summaryEn:
      "The heart of cloud is virtualization: splitting one physical server into isolated virtual machines via a hypervisor, then lighter containers sharing the OS kernel. We learn instance sizing by CPU, memory, and network, compute family types, when to choose a VM, container, or serverless function, and how to measure and right-size instead of guessing.",
    duration: "60 دقيقة",
    source: "https://cloud.google.com/learn/what-is-virtualization",
    prerequisitesAr: [
      "الدروس السابقة: نماذج الخدمة والمناطق ومناطق التوفر.",
      "فكرة عامة عن نظام التشغيل والعمليات والذاكرة.",
      "لا حساب مطلوب؛ أمثلة الأحجام حسابية توضيحية.",
    ],
    prerequisitesEn: [
      "Previous lessons: service models, regions, and AZs.",
      "General idea of operating systems, processes, and memory.",
      "No account needed; sizing examples are illustrative calculations.",
    ],
    objectivesAr: [
      "شرح المحاكاة الافتراضية ودور المشرف الافتراضي في العزل والمشاركة.",
      "المقارنة بين آلة افتراضية وحاوية ووظيفة بلا خادم زمنًا وعزلًا وكلفة.",
      "اختيار عائلة وحجم مثيل بمعالج وذاكرة وتخزين وشبكة.",
      "قياس الاستخدام وضبط الحجم (Right-Sizing) بأرقام لا انطباعات.",
      "فهم الصور (Images) والقوالب كأساس لنشر متكرر متطابق.",
    ],
    objectivesEn: [
      "Explain virtualization and the hypervisor's role in isolation and sharing.",
      "Compare VM, container, and serverless function in startup, isolation, and cost.",
      "Choose an instance family and size by CPU, memory, storage, and network.",
      "Measure usage and right-size with numbers, not impressions.",
      "Understand images and templates as the basis of repeatable identical deployment.",
    ],
    explanationAr: [
      "قبل الافتراضية كان كل تطبيق يسكن خادمًا فيزيائيًا يعمل غالبًا بعُشر طاقته خوفًا من تداخل التطبيقات. المشرف الافتراضي (Hypervisor) طبقة برمجية تقسم العتاد إلى آلات افتراضية (VMs) لكل منها نظام تشغيلها وذاكرتها وقرصها الافتراضي، معزولة كأنها أجهزة منفصلة. بهذا يستضيف خادم واحد عشرات العملاء بأمان، وتُطلق آلة في دقائق من صورة جاهزة، وتُنقل أو تُنسخ أو تُحذف بلا لمس عتاد.",
      "الحاوية (Container) خطوة أخف: بدل نظام تشغيل كامل لكل تطبيق، تتشارك الحاويات نواة نظام المضيف وتعزل العمليات والملفات والشبكة بآليات النواة. النتيجة بدء في ثوانٍ أو أقل وحجم صورة أصغر وكثافة أعلى على الخادم نفسه، مقابل عزل أضعف من آلة افتراضية كاملة واعتماد على نواة متوافقة. Docker أشهر أدوات الحاويات، وKubernetes منسقها على نطاق واسع، ولكل منهما مسار تعلم متخصص لاحقًا.",
      "المثيل (Instance) هو آلة افتراضية بمواصفات معلنة: معالجات افتراضية (vCPU) وذاكرة وسعة شبكة ونوع تخزين. العائلات تتخصص: عامة متوازنة، محسّنة معالج للحساب الكثيف، محسّنة ذاكرة لقواعد البيانات والذاكرة المؤقتة، ومسرّعات GPU للذكاء الاصطناعي والرسوميات. اختيار عائلة خاطئة يعني دفع ذاكرة لا تستخدمها أو اختناق معالج رغم ذاكرة فائضة؛ راقب أي مورد ينفد أولًا فهو عنق الزجاجة الحقيقي.",
      "الصورة (Image) قالب قرص بنظام وتطبيقات وإعدادات جاهزة تُطلق منه مثيلات متطابقة، فلا «يعمل على جهازي فقط» ولا إعداد يدوي يختلف بين خادمين. الممارسة المحترفة: بناء الصورة آليًا من كود، ووسمها بإصدار، واختبارها، ثم نشرها تدريجيًا مع إمكان رجوع فوري للإصدار السابق. الخادم يصبح قابلًا للاستبدال (Immutable) لا حيوانًا أليفًا يُصلح يدويًا ويُخاف لمسه.",
    ],
    explanationEn: [
      "Before virtualization each app lived on a physical server often running at a tenth of capacity for fear of app interference. The hypervisor is a software layer splitting hardware into virtual machines (VMs), each with its own OS, memory, and virtual disk, isolated as if separate machines. One server thus hosts dozens of customers safely, a machine launches in minutes from a ready image, and it can be moved, copied, or deleted without touching hardware.",
      "A container is a lighter step: instead of a full OS per app, containers share the host kernel and isolate processes, files, and networking via kernel mechanisms. Result: startup in seconds or less, smaller images, higher density on the same server—against weaker isolation than a full VM and dependence on a compatible kernel. Docker is the best-known container tool and Kubernetes its large-scale orchestrator; each has its own specialized learning path later.",
      "An instance is a VM with declared specs: virtual CPUs (vCPU), memory, network bandwidth, and storage type. Families specialize: general-purpose balanced, compute-optimized for heavy calculation, memory-optimized for databases and caches, and GPU accelerators for AI and graphics. A wrong family means paying for unused memory or CPU starvation despite surplus memory; watch which resource exhausts first—it is the real bottleneck.",
      "An image is a disk template with OS, apps, and settings ready, from which identical instances launch—no 'works on my machine' and no manual setup differing between servers. Professional practice: build the image automatically from code, tag it with a version, test it, then roll out gradually with instant rollback. The server becomes replaceable (immutable infrastructure), not a pet repaired by hand and feared to touch.",
    ],
    sections: [
      {
        title: {
          ar: "آلة افتراضية أم حاوية أم وظيفة؟",
          en: "VM, container, or function?",
        },
        paragraphs: {
          ar: [
            "اختر آلة افتراضية عند حاجة نظام تشغيل كامل أو عزل قوي أو برمجية قديمة أو تحكم نواة. اختر حاوية لتطبيق حديث قابل للنقل يبدأ بسرعة ويتوسع أفقيًا. اختر وظيفة لحدث قصير متقطع بلا حالة. كثير من الأنظمة تجمع: حاويات على آلات مدارة، ووظائف للأحداث الجانبية، وآلة خاصة لمكون قديم.",
            "زمن البدء يقرر التوسع: آلة افتراضية دقائق، حاوية ثوانٍ، وظيفة أجزاء ثانية مع بدء بارد محتمل. ذروة مفاجئة حادة تحتاج بدءًا سريعًا أو سعة دافئة جاهزة؛ ذروة متوقعة مجدولة يمكن تحضيرها مسبقًا بأي نموذج.",
          ],
          en: [
            "Choose a VM when you need a full OS, strong isolation, legacy software, or kernel control. Choose a container for a modern portable app that starts fast and scales horizontally. Choose a function for a short stateless intermittent event. Many systems combine: containers on managed VMs, functions for side events, and a special VM for a legacy component.",
            "Startup time decides scaling: VM minutes, container seconds, function fractions of a second with possible cold start. A sharp sudden peak needs fast startup or warm ready capacity; a predictable scheduled peak can be prepared ahead with any model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Startup + density comparison (illustrative)\noptions = [('VM',120,4),('Container',3,40),('Function',0.4,1000)]\nfor name,start_s,per_host in options:\n    print(f'{name:9s} start={start_s:6.1f}s  density/host~{per_host}')",
          explanation: {
            ar: "مقارنة توضيحية لزمن البدء وكثافة الاستضافة.",
            en: "Illustrative comparison of startup time and hosting density.",
          },
          expectedOutput: "VM        start= 120.0s  density/host~4\nContainer start=   3.0s  density/host~40\nFunction  start=   0.4s  density/host~1000",
        },
        table: {
          title: {
            ar: "قرار: أي وحدة حوسبة؟",
            en: "Decision: which compute unit?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نظام قديم بنواة خاصة",
                "آلة افتراضية VM",
                "تحكم وعزل كاملان",
              ],
              cellsEn: [
                "Legacy system, special kernel",
                "VM",
                "Full control and isolation",
              ],
            },
            {
              cellsAr: [
                "واجهة API حديثة تتوسع بسرعة",
                "حاويات Containers",
                "بدء سريع ونقل سهل",
              ],
              cellsEn: [
                "Modern API scaling fast",
                "Containers",
                "Fast start, easy portability",
              ],
            },
            {
              cellsAr: [
                "تنبيه عند رفع ملف فقط",
                "وظيفة Function",
                "حدثي قصير بلا خمول",
              ],
              cellsEn: [
                "Alert only on file upload",
                "Function",
                "Short event, no idle cost",
              ],
            },
            {
              cellsAr: [
                "تدريب نموذج ذكاء اصطناعي",
                "مثيل GPU",
                "مسرّع متخصص للحساب",
              ],
              cellsEn: [
                "AI model training",
                "GPU instance",
                "Specialized compute accelerator",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: vCPU ليست معالجًا فيزيائيًا كاملًا دائمًا",
            en: "Note: a vCPU is not always a full physical core",
          },
          body: {
            ar: "قد تكون خيط معالجة (Thread) أو حصة منه؛ قارن بأداء تطبيقك المقاس لا بعدد vCPU وحده بين العائلات والمزودين.",
            en: "It may be a thread or a share of one; compare by your measured app performance, not vCPU count alone across families and providers.",
          },
        },
      },
      {
        title: {
          ar: "ضبط الحجم بالقياس لا التخمين",
          en: "Right-sizing by measurement, not guessing",
        },
        paragraphs: {
          ar: [
            "أطلق بحجم معقول، ثم راقب أسبوعًا حقيقيًا: استخدام المعالج والذاكرة والشبكة عند الذروة والمتوسط. مثيل يعمل بمعالج 8% وذاكرة 20% في ذروته مرشح لتصغير يوفر نصف كلفته؛ ومثيل يختنق معالجه 95% رغم ذاكرة فائضة يحتاج عائلة معالج لا حجمًا أكبر من العائلة نفسها. ضبط الحجم (Right-Sizing) عملية دورية لأن الحمل يتغير مع نمو المنتج.",
            "احتفظ بهامش أمان للذروات غير المتوقعة وبدء التوسع، ولا تضبط على المتوسط وحده فيسقط أول ازدحام. القاعدة العملية: حجم يتحمل ذروة معتادة بهامش، وتوسع أفقي يمتص ما فوقها، وتنبيه عند اقتراب مورد من النفاد.",
          ],
          en: [
            "Launch at a reasonable size, then monitor a real week: CPU, memory, and network at peak and average. An instance peaking at 8% CPU and 20% memory is a candidate to shrink and halve cost; one starving at 95% CPU despite surplus memory needs a compute family, not a bigger size of the same family. Right-sizing is periodic because load changes as the product grows.",
            "Keep safety headroom for unexpected peaks and scaling startup; do not size to the average alone or the first rush falls. Practical rule: size for the usual peak with headroom, horizontal scaling absorbs above it, and alert when a resource nears exhaustion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Right-sizing from a week of peak measurements\npeak_cpu, peak_mem = 12, 30   # % at weekly peak\nif peak_cpu < 30 and peak_mem < 50:\n    print('candidate: shrink one size, re-measure')\nelif peak_cpu > 85:\n    print('CPU-bound: compute family or scale out')\nelse:\n    print('size looks balanced')",
          explanation: {
            ar: "قرار ضبط حجم من أرقام ذروة مقاسة.",
            en: "A sizing decision from measured peak numbers.",
          },
          expectedOutput: "candidate: shrink one size, re-measure",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب المورد الذي ينفد أولًا",
            en: "Tip: watch the resource that exhausts first",
          },
          body: {
            ar: "عنق الزجاجة واحد غالبًا؛ علاجه بعائلته الصحيحة أرخص من تكبير كل شيء معًا.",
            en: "The bottleneck is usually one resource; treating it with the right family is cheaper than enlarging everything together.",
          },
        },
      },
      {
        title: {
          ar: "الصور والبنية غير القابلة للتعديل",
          en: "Images and immutable infrastructure",
        },
        paragraphs: {
          ar: [
            "بدل إصلاح خادم مريض يدويًا بساعات، أطلق بديلًا سليمًا من صورة معروفة الإصدار وأخرج المريض. هذا مبدأ البنية غير القابلة للتعديل (Immutable Infrastructure): الخوادم تُستبدل لا تُرقّع في مكانها، فتختفي فروق الإعداد الخفية ويصبح الرجوع عن نشر فاشل إعادة إطلاق صورة سابقة.",
            "يتطلب ذلك فصل البيانات والحالة عن الخادم: ملفات المستخدمين في تخزين كائنات، والجلسات في ذاكرة مؤقتة أو قاعدة، والإعدادات والأسرار من خدمة خارجية. خادم بلا حالة فريدة يمكن قتله في أي لحظة دون فقدان، وهذا شرط التوسع والتوفر معًا.",
          ],
          en: [
            "Instead of hand-repairing a sick server for hours, launch a healthy replacement from a known-version image and eject the sick one. This is immutable infrastructure: servers are replaced, not patched in place, so hidden configuration drift vanishes and rolling back a failed deploy is relaunching the previous image.",
            "That requires separating data and state from the server: user files in object storage, sessions in cache or database, settings and secrets from an external service. A server with no unique state can be killed any moment without loss—a condition for both scaling and availability.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Image lifecycle sketch (generic commands, adapt to your provider)\n# build -> tag version -> test -> deploy gradually -> rollback = old tag\necho 'app:v1.4.2 built, tested, deployed to 10% then 100%'\necho 'rollback: redeploy app:v1.4.1'",
          explanation: {
            ar: "دورة حياة صورة بإصدار واختبار ونشر تدريجي ورجوع.",
            en: "Image lifecycle with version, test, gradual rollout, and rollback.",
          },
          expectedOutput: "app:v1.4.2 built, tested, deployed to 10% then 100%",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خادم «حيوان أليف» لا يُلمس",
            en: "Warning: the untouchable 'pet' server",
          },
          body: {
            ar: "خادم وحيد أُعد يدويًا عبر سنوات ولا أحد يعرف إعداداته قنبلة تشغيلية؛ وثّقه في صورة وكود قبل أن يسقط.",
            en: "A single server hand-configured over years that nobody understands is an operational bomb; capture it in image and code before it falls.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أكبر مثيل يعني أسرع تطبيق دائمًا",
          en: "Mistake: biggest instance always means fastest app",
        },
        body: {
          ar: "عنق زجاجة قاعدة بيانات أو شبكة أو كود لا يعالجه معالج أكبر.",
          en: "A database, network, or code bottleneck is not cured by a bigger CPU.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: الحاويات آلات افتراضية صغيرة",
          en: "Mistake: containers are small VMs",
        },
        body: {
          ar: "تتشارك النواة فعزلها أخف وبدؤها أسرع؛ افهم الفرق أمنيًا وتشغيليًا.",
          en: "They share the kernel, so isolation is lighter and startup faster; understand the difference for security and operations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط الحجم مرة واحدة للأبد",
          en: "Mistake: right-size once forever",
        },
        body: {
          ar: "الحمل يتغير؛ مراجعة دورية بالقياس توفر وتقي من الاختناق.",
          en: "Load changes; periodic measured review saves money and prevents starvation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر وحدة حوسبة",
          en: "Exercise: choose a compute unit",
        },
        prompt: {
          ar: "نظام محاسبة قديم بنظام خاص، واجهة API حديثة بذروات، تصغير صور عند الرفع، تدريب نموذج. اختر VM أو حاوية أو وظيفة أو GPU لكل وعلل.",
          en: "Legacy accounting on a special OS, a modern API with peaks, image resize on upload, model training. Choose VM, container, function, or GPU for each and justify.",
        },
        requirements: {
          ar: ["أربعة اختيارات معللة بعزل أو بدء أو حدث أو تسريع."],
          en: [
            "Four choices justified by isolation, startup, event, or acceleration.",
          ],
        },
        hint: {
          ar: "اسأل عن النظام والحدث وزمن البدء والتسريع.",
          en: "Ask about OS, event, startup time, and acceleration.",
        },
        solution: {
          language: "bash",
          code: "cat > compute.txt <<'EOF'\nlegacy accounting -> VM\nmodern API peaks  -> containers\nimage on upload   -> function\nmodel training    -> GPU instance\nEOF\ncat compute.txt",
          explanation: {
            ar: "الاختيار يطابق طبيعة العبء لا تفضيلًا عامًا.",
            en: "Choice matches workload nature, not general preference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار ضبط حجم من قياسات",
          en: "Exercise: sizing decision from measurements",
        },
        prompt: {
          ar: "مثيل ذروته معالج 10% وذاكرة 25% أسبوعًا كاملًا، وآخر معالج 96% وذاكرة 30%. قرارك لكل منهما ولماذا؟",
          en: "One instance peaks at 10% CPU and 25% memory all week; another at 96% CPU and 30% memory. Your decision for each and why?",
        },
        requirements: {
          ar: ["تصغير الأول، وعائلة معالج أو توسع للثاني، مع إعادة قياس."],
          en: [
            "Shrink the first; compute family or scale out for the second; re-measure.",
          ],
        },
        hint: {
          ar: "المورد المختنق يحدد العائلة، والفائض يحدد التصغير.",
          en: "The starving resource picks the family; surplus picks shrinking.",
        },
        solution: {
          language: "python",
          code: "def decide(cpu,mem):\n    if cpu<30 and mem<50: return 'shrink one size'\n    if cpu>85: return 'compute family / scale out'\n    return 'balanced'\nprint(decide(10,25)); print(decide(96,30))",
          explanation: {
            ar: "قراران مختلفان لأن عنق الزجاجة مختلف.",
            en: "Two different decisions because the bottleneck differs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشرف الافتراضي يقسم العتاد آلات معزولة تُطلق في دقائق.",
      "الحاوية أخف وأسرع بدءًا من VM وأضعف عزلًا لتشارك النواة.",
      "عائلات المثيلات تتخصص معالجًا وذاكرة وGPU؛ اختر بعنق الزجاجة.",
      "ضبط الحجم قياس دوري للذروة لا تخمين عند الإطلاق.",
      "صور بإصدار وخوادم قابلة للاستبدال تلغي فروق الإعداد الخفية.",
    ],
    takeawaysEn: [
      "The hypervisor splits hardware into isolated machines launched in minutes.",
      "Containers start lighter and faster than VMs with weaker isolation from kernel sharing.",
      "Instance families specialize in CPU, memory, GPU; choose by bottleneck.",
      "Right-sizing is periodic peak measurement, not launch-day guessing.",
      "Versioned images and replaceable servers eliminate hidden configuration drift.",
    ],
    glossary: [
      {
        term: "المحاكاة الافتراضية (Virtualization)",
        definition: {
          ar: "تقسيم عتاد واحد إلى آلات افتراضية معزولة.",
          en: "Splitting one hardware into isolated virtual machines.",
        },
      },
      {
        term: "المشرف الافتراضي (Hypervisor)",
        definition: {
          ar: "طبقة تدير الآلات الافتراضية وعزلها ومواردها.",
          en: "Layer managing VMs, their isolation, and resources.",
        },
      },
      {
        term: "الحاوية (Container)",
        definition: {
          ar: "عزل عملية تتشارك نواة المضيف وتبدأ بسرعة.",
          en: "Process isolation sharing the host kernel, starting fast.",
        },
      },
      {
        term: "المثيل (Instance)",
        definition: {
          ar: "آلة افتراضية بمواصفات معالج وذاكرة معلنة.",
          en: "Virtual machine with declared CPU and memory specs.",
        },
      },
      {
        term: "ضبط الحجم (Right-Sizing)",
        definition: {
          ar: "مطابقة حجم المورد لاستخدامه المقاس فعليًا.",
          en: "Matching resource size to its measured actual usage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Right-sizing decision from peak usage\ndef decide(cpu,mem):\n    return 'shrink' if cpu<30 and mem<50 else 'scale/family' if cpu>85 else 'balanced'\nprint(decide(12,30), decide(96,30))",
    quiz: [
      {
        questionAr:
          "تطبيق حديث يحتاج بدءًا بثوانٍ وتوسعًا أفقيًا سريعًا. الأنسب غالبًا؟",
        questionEn:
          "A modern app needs second-level startup and fast horizontal scaling. Usually best?",
        optionsAr: [
          "آلات افتراضية كبيرة فقط",
          "عتاد محلي",
          "SaaS بريد",
          "حاويات (Containers)",
        ],
        optionsEn: [
          "Only large VMs",
          "Local hardware",
          "Email SaaS",
          "Containers",
        ],
        answer: 3,
        explanationAr: "الحاويات تبدأ بسرعة وتتكاثر أفقيًا بكثافة.",
        explanationEn:
          "Containers start fast and multiply horizontally with density.",
      },
      {
        questionAr: "مثيل ذروته معالج 9% وذاكرة 18% أسبوعًا. القرار؟",
        questionEn:
          "An instance peaks at 9% CPU and 18% memory for a week. Decision?",
        optionsAr: [
          "مرشح تصغير حجم مع إعادة قياس",
          "تكبيره فورًا",
          "إضافة GPU",
          "تجاهل القياس",
        ],
        optionsEn: [
          "Candidate to shrink a size and re-measure",
          "Enlarge it immediately",
          "Add a GPU",
          "Ignore measurement",
        ],
        answer: 0,
        explanationAr: "فائض كبير في الموردين يعني دفعًا عن خمول.",
        explanationEn:
          "Large surplus in both resources means paying for idleness.",
      },
      {
        questionAr: "برمجية تتطلب نواة نظام خاصة وعزلًا قويًا. الاختيار؟",
        questionEn:
          "Software requiring a special OS kernel and strong isolation. Choice?",
        optionsAr: [
          "حاوية تتشارك النواة",
          "آلة افتراضية (VM)",
          "وظيفة بلا خادم",
          "تخزين كائنات",
        ],
        optionsEn: [
          "Container sharing the kernel",
          "Virtual machine (VM)",
          "Serverless function",
          "Object storage",
        ],
        answer: 1,
        explanationAr: "النواة الخاصة والعزل الكامل مجال الآلة الافتراضية.",
        explanationEn: "Special kernel and full isolation are VM territory.",
      },
      {
        questionAr: "نشر فاشل على خوادم من صورة بإصدار. أسرع رجوع آمن؟",
        questionEn:
          "A failed deploy on image-versioned servers. Fastest safe rollback?",
        optionsAr: [
          "إصلاح كل خادم يدويًا",
          "انتظار انتهاء الذروة",
          "إعادة إطلاق الصورة السابقة المعروفة",
          "حذف البيانات",
        ],
        optionsEn: [
          "Hand-fix each server",
          "Wait for peak to end",
          "Relaunch the known previous image",
          "Delete the data",
        ],
        answer: 2,
        explanationAr:
          "البنية غير القابلة للتعديل تجعل الرجوع استبدالًا لا ترقيعًا.",
        explanationEn:
          "Immutable infrastructure makes rollback replacement, not patching.",
      },
    ],
  },
  {
    slug: "cloud-storage-types",
    titleAr:
      "أنواع التخزين السحابي (Cloud Storage): كائنات وكتل وملفات وطبقات أرشفة",
    titleEn: "Cloud storage types: object, block, file, and archive tiers",
    summaryAr:
      "التخزين السحابي ثلاثة أنواع رئيسية تخدم أغراضًا مختلفة: تخزين الكائنات (Object Storage) للملفات والنسخ عبر HTTP، وتخزين الكتل (Block Storage) أقراص للآلات وقواعد البيانات، وتخزين الملفات (File Storage) مجلدات مشتركة ببروتوكولات شبكية. نفهم المتانة (Durability) مقابل التوفر (Availability)، وطبقات الحرارة والأرشفة، وسياسات دورة الحياة، وكيف تختار وتحمي بياناتك من الحذف والفساد والتكلفة الصامتة.",
    summaryEn:
      "Cloud storage has three main types serving different purposes: object storage for files and backups over HTTP, block storage as disks for VMs and databases, and file storage as shared folders over network protocols. We learn durability versus availability, hot and archive tiers, lifecycle policies, and how to choose and protect data from deletion, corruption, and silent cost.",
    duration: "60 دقيقة",
    source: "https://aws.amazon.com/products/storage/",
    prerequisitesAr: [
      "الدرس السابق: آلات افتراضية وحاويات تحتاج تخزينًا.",
      "فرق مبدئي بين ملف وقرص وقاعدة بيانات.",
      "لا حساب مطلوب؛ حسابات تكلفة توضيحية.",
    ],
    prerequisitesEn: [
      "Previous lesson: VMs and containers need storage.",
      "Basic difference between a file, a disk, and a database.",
      "No account needed; cost calculations are illustrative.",
    ],
    objectivesAr: [
      "التمييز بين تخزين الكائنات والكتل والملفات وحالات كل نوع.",
      "شرح المتانة والتوفر والفرق بينهما بأرقام تسعات.",
      "اختيار طبقة تخزين حارة أو باردة أو أرشيف بنمط الوصول.",
      "ضبط دورة حياة (Lifecycle) تنقل البيانات وتؤرشفها وتحذفها آليًا.",
      "حماية البيانات بإصدارات وقفل حذف وتشفير وصلاحيات أقل امتياز.",
    ],
    objectivesEn: [
      "Distinguish object, block, and file storage and each type's cases.",
      "Explain durability and availability and their difference in nines.",
      "Choose hot, cold, or archive tier by access pattern.",
      "Set a lifecycle policy moving, archiving, and deleting data automatically.",
      "Protect data with versioning, delete lock, encryption, and least privilege.",
    ],
    explanationAr: [
      "تخزين الكائنات (Object Storage) مثل Amazon S3 وAzure Blob وGoogle Cloud Storage يحفظ كل ملف ككائن بمعرف ومفتاح وبيانات وصفية داخل حاوية (Bucket)، ويُصل إليه عبر HTTP/API لا كقرص. يتوسع لتريليونات الكائنات، ويناسب صور المستخدمين والنسخ الاحتياطية والسجلات والمواقع الثابتة وبحيرات البيانات. لا تعدّل جزءًا من كائن؛ تستبدله كاملًا غالبًا، فهو ليس قرص قاعدة بيانات.",
      "تخزين الكتل (Block Storage) قرص افتراضي يُركّب على آلة افتراضية ويُهيأ بنظام ملفات، بزمن استجابة منخفض وعمليات إدخال/إخراج عالية (IOPS)، يناسب أنظمة التشغيل وقواعد البيانات التي تعدّل أجزاء صغيرة عشوائيًا. تخزين الملفات (File Storage) مجلد شبكي مشترك ببروتوكول NFS أو SMB تراه خوادم كثيرة معًا، يناسب تطبيقات قديمة تتوقع مسارات ومجلدات مشتركة ومشاركة فريق.",
      "المتانة (Durability) احتمال بقاء البيانات دون فقدان؛ تخزين الكائنات يعلن غالبًا 99.999999999% (أحد عشر تسعة) بنسخ البيانات عبر مراكز متعددة وفحص سلامتها وإصلاحها. التوفر (Availability) احتمال أن تصل للبيانات الآن؛ قد تكون متينة لكن الخدمة متعثرة مؤقتًا. خلطهما خطأ: نسخك الاحتياطية متينة في منطقة واحدة لا تحمي من حذف خبيث بصلاحياتك، فالحماية طبقات: إصدارات، وقفل، ونسخة في حساب أو منطقة منفصلة.",
      "طبقات التخزين توازن سعر التخزين وسعر الاسترجاع: حارة (Hot) لوصول متكرر، باردة (Cool/Cold) لوصول نادر بسعر تخزين أقل واسترجاع أغلى أو أبطأ، أرشيف (Archive) لاحتفاظ سنوات باسترجاع خلال ساعات. سياسة دورة الحياة (Lifecycle Policy) تنقل الكائنات آليًا بحسب العمر: صور حديثة حارة، بعد 90 يومًا باردة، بعد سنة أرشيف، وحذف بعد مدة الاحتفاظ القانونية. بلا سياسة تدفع سعر الحار عن بيانات لا يلمسها أحد.",
    ],
    explanationEn: [
      "Object storage such as Amazon S3, Azure Blob, and Google Cloud Storage stores each file as an object with an ID, key, and metadata inside a bucket, accessed via HTTP/API, not as a disk. It scales to trillions of objects and fits user images, backups, logs, static sites, and data lakes. You do not edit part of an object; you usually replace it whole—so it is not a database disk.",
      "Block storage is a virtual disk attached to a VM and formatted with a filesystem, with low latency and high IOPS, fitting operating systems and databases that randomly edit small parts. File storage is a shared network folder via NFS or SMB seen by many servers together, fitting legacy apps expecting shared paths and folders, and team sharing.",
      "Durability is the probability data survives without loss; object storage often advertises 99.999999999% (eleven nines) by copying data across multiple centers and checking and repairing integrity. Availability is the probability you can reach data now; it may be durable while the service is temporarily impaired. Confusing them is an error: durable backups in one region do not protect against malicious deletion with your credentials—protection is layered: versioning, locks, and a copy in a separate account or region.",
      "Storage tiers balance storage price against retrieval price: hot for frequent access, cool/cold for rare access with cheaper storage and costlier or slower retrieval, archive for years of retention with retrieval in hours. A lifecycle policy moves objects automatically by age: recent images hot, after 90 days cold, after a year archive, delete after legal retention. Without a policy you pay hot price for data nobody touches.",
    ],
    sections: [
      {
        title: {
          ar: "أي تخزين لأي بيانات؟",
          en: "Which storage for which data?",
        },
        paragraphs: {
          ar: [
            "صور منتجات ونسخ احتياطية وسجلات: كائنات. قرص نظام وقاعدة بيانات على آلة: كتل. مجلد مشترك لتطبيق قديم على خوادم متعددة: ملفات. سؤال القرار: هل أصل عبر HTTP لملف كامل، أم أركّب قرصًا أعدّل أجزاءه، أم أشارك مسارًا شبكيًا؟ الإجابة تختار النوع قبل اسم الخدمة.",
            "انتبه لكلفة الخروج (Egress): تخزين رخيص واسترجاع أو نقل خارجي غالٍ قد يفاجئ عند نقل بيانات ضخمة أو تقديم محتوى عالمي بلا CDN. احسب التكلفة الكلية: تخزين + طلبات + استرجاع + نقل، لا سعر الجيجابايت وحده.",
          ],
          en: [
            "Product images, backups, logs: object. OS disk and database on a VM: block. Shared folder for a legacy app on multiple servers: file. Decision question: do I access a whole file via HTTP, attach a disk editing parts, or share a network path? The answer picks the type before the service name.",
            "Watch egress cost: cheap storage with expensive retrieval or outbound transfer can surprise when moving huge data or serving global content without a CDN. Compute total cost: storage + requests + retrieval + transfer, not gigabyte price alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Tier cost sketch: 1000 GB by access pattern (illustrative $/GB-month)\ntiers={'hot':0.023,'cold':0.004,'archive':0.00099}\nfor name,price in tiers.items():\n    print(name, '1000GB/month $', round(1000*price,2))\nprint('note: add retrieval + egress before deciding')",
          explanation: {
            ar: "مقارنة توضيحية تظهر فرق الطبقات قبل كلف الاسترجاع.",
            en: "Illustrative comparison showing tier gaps before retrieval costs.",
          },
          expectedOutput: "hot 1000GB/month $ 23.0\ncold 1000GB/month $ 4.0\narchive 1000GB/month $ 0.99\nnote: add retrieval + egress before deciding",
        },
        table: {
          title: {
            ar: "قرار: نوع وطبقة التخزين",
            en: "Decision: storage type and tier",
          },
          headers: {
            ar: ["البيانات", "النوع والطبقة", "السبب"],
            en: ["Data", "Type and tier", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صور مستخدمين تُعرض يوميًا",
                "كائنات حارة + CDN",
                "وصول HTTP متكرر عالمي",
              ],
              cellsEn: [
                "User images shown daily",
                "Hot object + CDN",
                "Frequent global HTTP access",
              ],
            },
            {
              cellsAr: [
                "قرص قاعدة بيانات آلة افتراضية",
                "كتل سريعة SSD",
                "تعديل عشوائي منخفض الزمن",
              ],
              cellsEn: [
                "VM database disk",
                "Fast SSD block",
                "Low-latency random edits",
              ],
            },
            {
              cellsAr: [
                "نسخ احتياطية عمرها سنة",
                "كائنات أرشيف",
                "احتفاظ طويل واسترجاع نادر",
              ],
              cellsEn: [
                "Year-old backups",
                "Archive object",
                "Long retention, rare retrieval",
              ],
            },
            {
              cellsAr: [
                "مجلد مشترك لتطبيق قديم",
                "ملفات NFS/SMB",
                "مسارات مشتركة متوقعة",
              ],
              cellsEn: [
                "Shared folder, legacy app",
                "File NFS/SMB",
                "Expected shared paths",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المتانة لا تحمي من الحذف بصلاحيتك",
            en: "Note: durability does not protect from deletion with your credentials",
          },
          body: {
            ar: "أحد عشر تسعة تحمي من عطل أقراص المزود، لا من أمر حذف شرعي الشكل من حساب مخترق؛ الإصدارات والقفل والنسخة المنفصلة حمايتك.",
            en: "Eleven nines protect against provider disk failure, not a legitimate-looking delete from a compromised account; versioning, locks, and a separate copy are your protection.",
          },
        },
      },
      {
        title: {
          ar: "دورة الحياة: بيانات تبرد مع العمر",
          en: "Lifecycle: data cools with age",
        },
        paragraphs: {
          ar: [
            "أغلب البيانات حارة أيامًا ثم تبرد: سجلات اليوم تُحلل، وسجلات السنة الماضية للامتثال فقط. سياسة دورة حياة مكتوبة مرة تعمل للأبد: نقل للبارد بعد 30-90 يومًا، للأرشيف بعد سنة، حذف النسخ المؤقتة بعد أسبوع، وإنهاء الإصدارات القديمة بعد مدة. راجع السياسة مع القانون: حذف مبكر قد يخرق احتفاظًا إلزاميًا، واحتفاظ أبدي قد يخرق خصوصية وتكلفة.",
            "قبل تفعيل حذف آلي، جرّب السياسة على حاوية تجريبية وراقب تقرير ما سيتأثر. أتمتة بلا تجربة قد تؤرشف بيانات إنتاج حارة فيبطؤ التطبيق أو يفشل استرجاع عاجل بساعات انتظار.",
          ],
          en: [
            "Most data is hot for days then cools: today's logs get analyzed, last year's are compliance only. A lifecycle policy written once works forever: move to cold after 30–90 days, archive after a year, delete temporary copies after a week, expire old versions after a period. Review the policy with legal: early deletion may breach mandatory retention; eternal retention may breach privacy and cost.",
            "Before enabling automatic deletion, test the policy on a trial bucket and watch a report of what will be affected. Untested automation may archive hot production data, slowing the app or making urgent retrieval wait hours.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Rules": [{\n    "ID": "cool-then-archive",\n    "Status": "Enabled",\n    "Transitions": [\n      {"Days": 90, "StorageClass": "STANDARD_IA"},\n      {"Days": 365, "StorageClass": "GLACIER"}\n    ],\n    "Expiration": {"Days": 2555}\n  }]\n}',
          explanation: {
            ar: "سياسة دورة حياة بصيغة JSON تنقل وتؤرشف وتنهي آليًا.",
            en: "A JSON lifecycle policy that transitions, archives, and expires automatically.",
          },
          expectedOutput:
            "Rules: cool at 90d, archive at 365d, expire at 2555d",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وسم البيانات بطبقتها عند الإنشاء",
            en: "Tip: tag data with its tier at creation",
          },
          body: {
            ar: "قرار الطبقة أسهل لحظة إنشاء البيانات حين تعرف غرضها؛ بعد سنة لا أحد يتذكر أي مجلد مهم.",
            en: "Tier decisions are easiest at creation when you know the purpose; a year later nobody remembers which folder matters.",
          },
        },
      },
      {
        title: {
          ar: "حماية البيانات: إصدارات وقفل وتشفير",
          en: "Data protection: versioning, locks, encryption",
        },
        paragraphs: {
          ar: [
            "تفعيل الإصدارات (Versioning) يحتفظ بنسخ سابقة عند الاستبدال أو الحذف فيمكن الاسترجاع. قفل الكائنات (Object Lock / WORM) يمنع الحذف والتعديل مدة محددة حتى من المدير، حماية من فدية وحذف خبيث لنسخ حرجة. التشفير عند الراحة (Encryption at Rest) بمفاتيح مدارة أو مفاتيحك، وعند النقل بـTLS، وصلاحيات أقل امتياز تمنع العام افتراضيًا وتفتح بقصد موثق فقط.",
            "اختبر الاسترجاع فعليًا: نسخة لم تُستعد قط أمل لا خطة. استعد ملفًا محذوفًا وإصدارًا سابقًا ونسخة كاملة في بيئة تجريبية دوريًا، وقس زمن الاسترجاع ليطابق وعدك للمستخدمين.",
          ],
          en: [
            "Versioning keeps previous copies on overwrite or delete so recovery is possible. Object lock (WORM) prevents deletion and modification for a set period even by admins—protection against ransomware and malicious deletion for critical backups. Encryption at rest with managed or your keys, in transit with TLS, and least-privilege permissions deny public by default and open only by documented intent.",
            "Test recovery actually: a backup never restored is hope, not a plan. Restore a deleted file, a previous version, and a full copy in a test environment periodically, and measure recovery time against your promise to users.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Protection checklist for a critical bucket (console/CLI audit)\ncat > bucket-audit.txt <<'EOF'\nversioning: enabled\nobject lock: 30 days on backups\npublic access: blocked\nencryption: at rest + TLS only\nlifecycle: cool 90d, archive 365d\nrestore test: monthly, timed\nEOF\ncat bucket-audit.txt",
          explanation: {
            ar: "قائمة تدقيق حماية حاوية حرجة قبل الاعتماد عليها.",
            en: "Protection audit checklist for a critical bucket before relying on it.",
          },
          expectedOutput: "versioning: enabled",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: حاوية عامة بالخطأ تسريب فوري",
            en: "Warning: an accidentally public bucket is an instant leak",
          },
          body: {
            ar: "أشهر حوادث السحابة تخزين عام مكشوف للإنترنت ببيانات حساسة؛ احجب العام على مستوى الحساب وفعّل تنبيه أي فتح.",
            en: "The most famous cloud incidents are public storage exposed to the internet with sensitive data; block public at account level and alert on any opening.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين الكائنات قرص قاعدة بيانات",
          en: "Mistake: object storage is a database disk",
        },
        body: {
          ar: "لا تعديل جزئي منخفض الزمن؛ قواعد البيانات تحتاج كتلًا أو خدمة مدارة.",
          en: "No low-latency partial edits; databases need block or a managed service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرشيف لكل شيء لأنه أرخص",
          en: "Mistake: archive everything because it is cheapest",
        },
        body: {
          ar: "استرجاع بطيء وغالٍ يعاقب بيانات تحتاجها عاجلًا.",
          en: "Slow, costly retrieval punishes data you need urgently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة واحدة في الحساب نفسه تكفي",
          en: "Mistake: one copy in the same account suffices",
        },
        body: {
          ar: "اختراق حساب يحذف الأصل والنسخة معًا؛ افصل حسابًا أو منطقة وقفلًا.",
          en: "Account compromise deletes original and copy together; separate account or region plus lock.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنف بيانات متجر",
          en: "Exercise: classify store data",
        },
        prompt: {
          ar: "صور منتجات، قرص قاعدة طلبات، مجلد فواتير مشترك قديم، نسخ عمرها سنتان، سجلات اليوم. اختر نوعًا وطبقة لكل وعلل.",
          en: "Product images, orders database disk, legacy shared invoices folder, two-year-old backups, today's logs. Choose type and tier for each and justify.",
        },
        requirements: {
          ar: ["خمسة تصنيفات معللة بنمط وصول وتعديل."],
          en: ["Five classifications justified by access and edit pattern."],
        },
        hint: {
          ar: "اسأل: HTTP كامل؟ قرص جزئي؟ مسار مشترك؟ وكم مرة يُلمس؟",
          en: "Ask: whole HTTP? partial disk? shared path? How often touched?",
        },
        solution: {
          language: "bash",
          code: "cat > storage.txt <<'EOF'\nproduct images   -> object hot + CDN\norders DB disk   -> block SSD\nshared invoices  -> file SMB/NFS\n2y backups       -> object archive\ntoday logs       -> object hot, lifecycle to cold\nEOF\ncat storage.txt",
          explanation: {
            ar: "التصنيف بنمط الوصول لا باسم الخدمة.",
            en: "Classification by access pattern, not service name.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم دورة حياة سجلات",
          en: "Exercise: design a log lifecycle",
        },
        prompt: {
          ar: "سجلات تُحلل أسبوعًا، وتُراجع عند حادث خلال 90 يومًا، وتُحفظ قانونيًا 7 سنوات. صمم سياسة نقل وأرشفة وحذف.",
          en: "Logs analyzed for a week, reviewed on incident within 90 days, legally kept 7 years. Design transition, archive, and deletion policy.",
        },
        requirements: {
          ar: ["مراحل عمرية واضحة تنتهي بحذف بعد الاحتفاظ القانوني."],
          en: ["Clear age stages ending in deletion after legal retention."],
        },
        hint: {
          ar: "حار للتحليل، بارد للمراجعة، أرشيف للامتثال.",
          en: "Hot for analysis, cold for review, archive for compliance.",
        },
        solution: {
          language: "python",
          code: "policy=[(0,'hot'),(7,'cold'),(90,'archive'),(7*365,'delete')]\nfor day,tier in policy: print(f'day {day}: {tier}')",
          explanation: {
            ar: "السياسة تربط العمر بالحاجة والسعر معًا.",
            en: "The policy ties age to need and price together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كائنات لملفات HTTP، كتل لأقراص، ملفات لمجلدات مشتركة.",
      "المتانة بقاء البيانات والتوفر الوصول إليها الآن؛ مختلفان.",
      "طبقات حارة وباردة وأرشيف توازن تخزينًا واسترجاعًا بنمط الوصول.",
      "دورة الحياة تنقل وتؤرشف وتحذف آليًا بحسب العمر والقانون.",
      "إصدارات وقفل ونسخة منفصلة واختبار استرجاع حماية حقيقية.",
    ],
    takeawaysEn: [
      "Object for HTTP files, block for disks, file for shared folders.",
      "Durability is data surviving, availability is reaching it now; they differ.",
      "Hot, cold, and archive tiers balance storage and retrieval by access pattern.",
      "Lifecycle moves, archives, and deletes automatically by age and law.",
      "Versioning, locks, a separate copy, and restore tests are real protection.",
    ],
    glossary: [
      {
        term: "تخزين الكائنات (Object Storage)",
        definition: {
          ar: "ملفات ككائنات في حاويات تُصل عبر HTTP/API.",
          en: "Files as objects in buckets accessed via HTTP/API.",
        },
      },
      {
        term: "تخزين الكتل (Block Storage)",
        definition: {
          ar: "قرص افتراضي يُركب على آلة ويُهيأ بنظام ملفات.",
          en: "Virtual disk attached to a VM, formatted with a filesystem.",
        },
      },
      {
        term: "المتانة (Durability)",
        definition: {
          ar: "احتمال بقاء البيانات دون فقدان عبر الزمن.",
          en: "Probability data survives without loss over time.",
        },
      },
      {
        term: "دورة الحياة (Lifecycle Policy)",
        definition: {
          ar: "قواعد آلية لنقل البيانات وأرشفتها وحذفها بالعمر.",
          en: "Automatic rules moving, archiving, deleting data by age.",
        },
      },
      {
        term: "قفل الكائنات (Object Lock)",
        definition: {
          ar: "منع حذف أو تعديل كائنات مدة محددة.",
          en: "Preventing object deletion or modification for a set period.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Lifecycle stages by age in days\nfor day,tier in [(0,'hot'),(90,'cold'),(365,'archive'),(2555,'delete')]:\n    print(day,tier)",
    quiz: [
      {
        questionAr: "صور مستخدمين تُعرض عالميًا كل يوم. الأنسب؟",
        questionEn: "User images served globally every day. Best fit?",
        optionsAr: [
          "تخزين كائنات حار مع CDN",
          "قرص كتل واحد",
          "أرشيف باسترجاع ساعات",
          "مجلد محلي",
        ],
        optionsEn: [
          "Hot object storage with a CDN",
          "A single block disk",
          "Archive with hours retrieval",
          "Local folder",
        ],
        answer: 0,
        explanationAr: "ملفات HTTP متكررة عالمية مجال الكائنات والحافة.",
        explanationEn:
          "Frequent global HTTP files are object-plus-edge territory.",
      },
      {
        questionAr:
          "بيانات متينة بأحد عشر تسعة حُذفت بأمر من حساب مخترق. الدرس؟",
        questionEn:
          "Eleven-nines durable data was deleted by a compromised account. The lesson?",
        optionsAr: [
          "المتانة كذبة تسويقية",
          "المتانة لا تحمي من حذف مصرح الشكل؛ يلزم قفل وإصدارات ونسخة منفصلة",
          "زيادة حجم القرص",
          "إلغاء النسخ",
        ],
        optionsEn: [
          "Durability is a marketing lie",
          "Durability does not stop legitimate-looking deletion; locks, versioning, and a separate copy are needed",
          "Enlarge the disk",
          "Cancel backups",
        ],
        answer: 1,
        explanationAr: "حماية الأعطال غير حماية الحذف الخبيث.",
        explanationEn:
          "Failure protection differs from malicious-deletion protection.",
      },
      {
        questionAr: "نسخ احتياطية تُلمس مرة سنويًا للامتثال. الطبقة؟",
        questionEn: "Backups touched once a year for compliance. The tier?",
        optionsAr: [
          "حارة (Hot)",
          "كتل SSD سريعة",
          "أرشيف (Archive) بسعر تخزين أدنى",
          "ذاكرة مؤقتة",
        ],
        optionsEn: [
          "Hot",
          "Fast SSD block",
          "Archive at lowest storage price",
          "Cache memory",
        ],
        answer: 2,
        explanationAr: "وصول نادر جدًا يعني أرشيفًا رغم بطء الاسترجاع.",
        explanationEn: "Very rare access means archive despite slow retrieval.",
      },
      {
        questionAr:
          "تطبيق قديم على خوادم متعددة يتوقع مجلدًا مشتركًا بمسارات. النوع؟",
        questionEn:
          "A legacy app on multiple servers expects a shared folder with paths. The type?",
        optionsAr: [
          "كائنات HTTP فقط",
          "قرص كتل لخادم واحد",
          "قائمة رسائل",
          "تخزين ملفات (File Storage) بـNFS/SMB",
        ],
        optionsEn: [
          "HTTP object only",
          "Block disk for one server",
          "Message queue",
          "File storage via NFS/SMB",
        ],
        answer: 3,
        explanationAr: "المسارات المشتركة المتوقعة تعريف تخزين الملفات.",
        explanationEn: "Expected shared paths define file storage.",
      },
    ],
  },
  {
    slug: "cloud-networking-vpc",
    titleAr:
      "شبكات السحابة (Cloud Networking): شبكة افتراضية خاصة وعناوين وحماية وتوزيع",
    titleEn:
      "Cloud networking: virtual private cloud, addressing, protection, and distribution",
    summaryAr:
      "شبكتك السحابية تبدأ بشبكة افتراضية خاصة (VPC) معزولة تقسمها شبكات فرعية (Subnets) عامة وخاصة عبر مناطق توفر، وتحميها مجموعات أمان (Security Groups) وجدر حماية، وتربطها بالإنترنت ببوابات، وتوزع الحمل بموازنات (Load Balancers)، وتسميها بـDNS. نبني شبكة تطبيق ويب آمنة طبقة طبقة: ما يُعرض للعالم، وما يختبئ خاصًا، وكيف تتدفق الطلبات دون فتح أبواب زائدة.",
    summaryEn:
      "Your cloud network starts with an isolated virtual private cloud (VPC) divided into public and private subnets across availability zones, protected by security groups and firewalls, connected to the internet via gateways, load-balanced, and named with DNS. We build a secure web app network layer by layer: what faces the world, what hides privately, and how requests flow without opening extra doors.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    prerequisitesAr: [
      "دروس سابقة: مناطق ومناطق توفر وآلات افتراضية.",
      "أساسيات IP وDNS ومنافذ HTTP/HTTPS مفيدة.",
      "لا حساب مطلوب؛ التصميم على مخططات وحسابات عناوين.",
    ],
    prerequisitesEn: [
      "Previous lessons: regions, AZs, and virtual machines.",
      "IP, DNS, and HTTP/HTTPS port basics help.",
      "No account needed; design on diagrams and address calculations.",
    ],
    objectivesAr: [
      "تصميم VPC بعناوين CIDR وشبكات فرعية عامة وخاصة عبر AZين.",
      "ضبط مجموعات أمان بأقل امتياز: من يصل لمن وبأي منفذ.",
      "شرح بوابة إنترنت وبوابة NAT ومتى تحتاج كلًا منهما.",
      "وضع موازن أحمال وDNS أمام تطبيق موزع على AZين.",
      "تجنب أخطاء شبكية قاتلة: فتح كل شيء، وقاعدة بيانات عامة، وعناوين متداخلة.",
    ],
    objectivesEn: [
      "Design a VPC with CIDR addressing and public/private subnets across two AZs.",
      "Configure security groups with least privilege: who reaches whom on which port.",
      "Explain internet gateway and NAT gateway and when each is needed.",
      "Place a load balancer and DNS in front of an app spread over two AZs.",
      "Avoid fatal network errors: opening everything, public database, overlapping addresses.",
    ],
    explanationAr: [
      "الشبكة الافتراضية الخاصة (VPC — Virtual Private Cloud) مساحتك المعزولة داخل سحابة المزود: تختار نطاق عناوين خاصًا بصيغة CIDR مثل 10.0.0.0/16 (نحو 65 ألف عنوان)، وتقسمه شبكات فرعية (Subnets) أصغر لكل منطقة توفر ودور. الشبكة الفرعية العامة لها مسار لبوابة الإنترنت فتستضيف موازن الأحمال، والخاصة بلا مسار مباشر فتختبئ فيها خوادم التطبيق وقواعد البيانات.",
      "مجموعة الأمان (Security Group) جدار حماية افتراضي حول كل مورد يحدد المسموح واردًا وصادرًا بمنفذ ومصدر: موازن الأحمال يقبل 443 من العالم، وخوادم التطبيق تقبل 8080 من مجموعة الموازن فقط، وقاعدة البيانات تقبل 5432 من مجموعة التطبيق فقط. هكذا لو اخترق خادم تطبيق لا يفتح قاعدة البيانات للعالم، وكل طبقة لا ترى إلا جارتها. القاعدة: افتح أقل ما يعمل، ووثّق سبب كل فتح.",
      "بوابة الإنترنت (Internet Gateway) تصل الشبكات العامة بالعالم واردًا وصادرًا. بوابة NAT تسمح لموارد خاصة بالخروج فقط — تحديثات ونداءات API خارجية — دون أن يبدأ العالم اتصالًا إليها. خوادم خاصة بلا NAT معزولة تمامًا قد تناسب بيانات شديدة الحساسية، لكنها تعقد التحديثات؛ كثير من التصاميم تضع NAT واحدة لكل AZ حتى لا تصبح نقطة فشل.",
      "موازن الأحمال (Load Balancer) واجهة التطبيق العامة: يستقبل HTTPS، ينهي تشفير TLS بشهادة مدارة، يفحص صحة الخوادم، ويوزع الطلبات على السليم منها عبر AZين. DNS يربط اسم موقعك بالموازن، وخدمات DNS سحابية تضيف فحوص صحة وتوجيهًا جغرافيًا. المستخدم يرى اسمًا واحدًا ثابتًا بينما الخوادم خلفه تتكاثر وتتبدل وتسقط دون أن يعلم.",
    ],
    explanationEn: [
      "A virtual private cloud (VPC) is your isolated space inside the provider cloud: you choose a private CIDR range such as 10.0.0.0/16 (about 65 thousand addresses) and split it into smaller subnets per availability zone and role. A public subnet routes to the internet gateway and hosts the load balancer; a private subnet has no direct route, hiding app servers and databases.",
      "A security group is a virtual firewall around each resource defining allowed inbound and outbound by port and source: the load balancer accepts 443 from the world, app servers accept 8080 only from the load balancer's group, and the database accepts 5432 only from the app group. If an app server is compromised, the database does not open to the world; each layer sees only its neighbor. Rule: open the least that works, and document why each opening exists.",
      "An internet gateway connects public subnets to the world inbound and outbound. A NAT gateway lets private resources go out only—updates and external API calls—without the world initiating connections to them. Private servers without NAT are fully isolated, possibly fitting highly sensitive data, but complicate updates; many designs place one NAT per AZ so it is not a failure point.",
      "The load balancer is the app's public face: it receives HTTPS, terminates TLS with a managed certificate, health-checks servers, and distributes requests to healthy ones across two AZs. DNS binds your site name to the balancer, and cloud DNS services add health checks and geographic routing. Users see one stable name while servers behind it multiply, change, and fall unnoticed.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط شبكة تطبيق ويب آمنة",
          en: "Secure web app network blueprint",
        },
        paragraphs: {
          ar: [
            "من الخارج للداخل: DNS إلى موازن أحمال في شبكتين عامتين (AZ-a وAZ-b) يقبل 443 من العالم. خلفه خوادم تطبيق في شبكتين خاصتين تقبل 8080 من الموازن فقط، تخرج للتحديثات عبر NAT. خلفها قاعدة بيانات في شبكتين خاصتين أعمق تقبل 5432 من التطبيق فقط، بلا أي مسار إنترنت. كل طبقة مجموعة أمان مستقلة، وكل فتح موثق السبب.",
            "إدارة الخوادم لا تفتح SSH للعالم: استخدم وصولًا عبر هوية سحابية ومدير جلسات (Session Manager) أو مضيف قفز (Bastion) مقيد بمصدرك وMFA، وسجل كل جلسة. منفذ 22 مفتوح للعالم دعوة لمسح آلي لا ينام.",
          ],
          en: [
            "Outside to inside: DNS to a load balancer in two public subnets (AZ-a, AZ-b) accepting 443 from the world. Behind it app servers in two private subnets accepting 8080 only from the balancer, exiting for updates via NAT. Behind them a database in two deeper private subnets accepting 5432 only from the app, with no internet route at all. Each layer has its own security group, and every opening has a documented reason.",
            "Server administration does not open SSH to the world: use cloud-identity access and a session manager, or a bastion restricted to your source with MFA, logging every session. Port 22 open to the world invites automated scanning that never sleeps.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# CIDR planning: split a /16 VPC into /24 subnets\nimport ipaddress\nvpc = ipaddress.ip_network('10.0.0.0/16')\nsubnets = list(vpc.subnets(new_prefix=24))[:4]\nfor name, sn in zip(['public-a','public-b','private-a','private-b'], subnets):\n    print(name, sn, 'addresses:', sn.num_addresses)",
          explanation: {
            ar: "تقسيم عناوين الشبكة برمجيًا قبل البناء يمنع التداخل.",
            en: "Splitting network addresses in code before building prevents overlap.",
          },
          expectedOutput: "public-a 10.0.0.0/24 addresses: 256\npublic-b 10.0.1.0/24 addresses: 256\nprivate-a 10.0.2.0/24 addresses: 256\nprivate-b 10.0.3.0/24 addresses: 256",
        },
        table: {
          title: {
            ar: "قرار: أين يسكن كل مكون؟",
            en: "Decision: where does each component live?",
          },
          headers: {
            ar: ["المكون", "الشبكة الفرعية", "المسموح واردًا"],
            en: ["Component", "Subnet", "Allowed inbound"],
          },
          rows: [
            {
              cellsAr: ["موازن الأحمال", "عامة في AZين", "443 من العالم"],
              cellsEn: [
                "Load balancer",
                "Public in two AZs",
                "443 from the world",
              ],
            },
            {
              cellsAr: ["خوادم التطبيق", "خاصة في AZين", "8080 من الموازن فقط"],
              cellsEn: [
                "App servers",
                "Private in two AZs",
                "8080 from balancer only",
              ],
            },
            {
              cellsAr: ["قاعدة البيانات", "خاصة عميقة", "5432 من التطبيق فقط"],
              cellsEn: ["Database", "Deep private", "5432 from app only"],
            },
            {
              cellsAr: ["بوابة NAT", "عامة", "خروج الخاص فقط"],
              cellsEn: ["NAT gateway", "Public", "Private outbound only"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خاصة لا تعني آمنة وحدها",
            en: "Note: private alone does not mean secure",
          },
          body: {
            ar: "شبكة خاصة بمجموعة أمان مفتوحة لكل الشبكة الداخلية ما زالت خطرة عند اختراق أي خادم؛ الطبقات والمنافذ الضيقة هي الحماية.",
            en: "A private subnet with a security group open to the whole internal network is still dangerous if any server is compromised; layers and narrow ports are the protection.",
          },
        },
      },
      {
        title: {
          ar: "عناوين CIDR وتخطيط بلا تداخل",
          en: "CIDR addressing and overlap-free planning",
        },
        paragraphs: {
          ar: [
            "صيغة CIDR مثل 10.0.0.0/16 تعني أول 16 بت ثابتة للشبكة والباقي للعناوين: 65536 عنوانًا. شبكة فرعية /24 تمنح 256 عنوانًا تكفي أغلب الطبقات. خطط بنطاقات لا تتداخل مع شبكتك المحلية أو شبكات شركاء ستربطهم لاحقًا (VPN/Peering)، لأن التداخل يمنع التوجيه ويصعب إصلاحه بعد البناء. وثّق خطة العناوين في مستند واحد يراه الفريق كله.",
            "احجز مساحة نمو: VPC بـ/16 وشبكات /24 تترك مجالًا لطبقات ومناطق جديدة. شبكة ضيقة /28 تنفد عناوينها عند أول توسع أو خدمة جديدة تتطلب عناوين كثيرة كالحاويات.",
          ],
          en: [
            "CIDR notation like 10.0.0.0/16 means the first 16 bits are fixed for the network and the rest for addresses: 65,536 addresses. A /24 subnet gives 256 addresses, enough for most layers. Plan ranges that do not overlap your local network or partners you will connect later (VPN/peering), because overlap blocks routing and is hard to fix after building. Document the address plan in one place the whole team sees.",
            "Reserve growth room: a /16 VPC with /24 subnets leaves space for new layers and zones. A tight /28 runs out of addresses at the first expansion or address-hungry service like containers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nfor cidr in ['10.0.0.0/16','10.0.1.0/24','10.0.2.0/28']:\n    net=ipaddress.ip_network(cidr)\n    print(cidr,'->',net.num_addresses,'addresses')\na=ipaddress.ip_network('10.0.0.0/16'); b=ipaddress.ip_network('10.0.5.0/24')\nprint('overlap:', a.overlaps(b))",
          explanation: {
            ar: "حساب سعة النطاقات وفحص تداخلها قبل الربط.",
            en: "Computing range capacity and checking overlap before connecting.",
          },
          expectedOutput: "10.0.0.0/16 -> 65536 addresses\n10.0.1.0/24 -> 256 addresses\n10.0.2.0/28 -> 16 addresses\noverlap: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الشبكات بدورها ومنطقتها",
            en: "Tip: name subnets by role and zone",
          },
          body: {
            ar: "أسماء مثل private-app-az-a تمنع وضع قاعدة بيانات في شبكة عامة بالخطأ أكثر من أي تحذير شفهي.",
            en: "Names like private-app-az-a prevent accidentally placing a database in a public subnet better than any verbal warning.",
          },
        },
      },
      {
        title: {
          ar: "DNS وموازن الأحمال وشهادات TLS",
          en: "DNS, load balancing, and TLS certificates",
        },
        paragraphs: {
          ar: [
            "سجل DNS من نوع A أو ALIAS يشير لموازن الأحمال، وCNAME لأسماء فرعية. شهادة TLS مدارة تتجدد آليًا وتنهي التشفير عند الموازن فيخف الحمل عن الخوادم، مع بقاء الاتصال الداخلي مشفرًا أو مقيدًا بمجموعات الأمان بحسب الحساسية. فحص صحة الموازن يخرج الخادم المريض من التوزيع خلال ثوانٍ ويعيده عند شفائه، فلا يصل مستخدم لخادم ساقط.",
            "أنواع الموازنات: طبقة 7 (Application) تفهم HTTP وتوجه بالمسار والمضيف وتناسب الويب وAPI؛ طبقة 4 (Network) تمرر TCP/UDP بسرعة قصوى لخدمات غير ويب. اختر ببروتوكول خدمتك لا بسعر الساعة وحده.",
          ],
          en: [
            "A DNS A or ALIAS record points to the load balancer, CNAME for subdomains. A managed TLS certificate auto-renews and terminates encryption at the balancer, easing server load, while internal traffic stays encrypted or security-group restricted by sensitivity. Balancer health checks eject a sick server from rotation within seconds and return it when healed, so no user reaches a fallen server.",
            "Balancer types: Layer 7 (Application) understands HTTP and routes by path and host, fitting web and APIs; Layer 4 (Network) passes TCP/UDP at extreme speed for non-web services. Choose by your service protocol, not hourly price alone.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Public DNS + TLS check for a site you own (read-only)\ndig +short example.com\necho | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | grep -E 'subject=|issuer=' | head -2",
          explanation: {
            ar: "فحص قراءة فقط للاسم والشهادة كما يراهما المستخدم.",
            en: "Read-only check of name and certificate as users see them.",
          },
          expectedOutput: "93.184.215.14",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: قاعدة بيانات بعنوان عام",
            en: "Warning: a database with a public address",
          },
          body: {
            ar: "قاعدة بيانات تصلها الإنترنت مباشرة هدف مسح واختراق دائم مهما قويت كلمة المرور؛ مكانها شبكة خاصة بلا مسار عام إطلاقًا.",
            en: "A database directly reachable from the internet is a permanent scanning and breach target however strong its password; its place is a private subnet with no public route at all.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: فتح كل المنافذ «مؤقتًا للتجربة»",
          en: "Mistake: opening all ports 'temporarily for testing'",
        },
        body: {
          ar: "المؤقت ينسى ويبقى؛ افتح منفذًا واحدًا لمصدر واحد ووثق انتهاءه.",
          en: "Temporary gets forgotten and stays; open one port to one source and document its expiry.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء في شبكة فرعية واحدة",
          en: "Mistake: everything in one subnet",
        },
        body: {
          ar: "لا طبقات ولا عزل ولا نجاة AZ؛ قسم بدور ومنطقة توفر.",
          en: "No layers, isolation, or AZ survival; split by role and zone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاقات عناوين متداخلة مع المكتب",
          en: "Mistake: address ranges overlapping the office",
        },
        body: {
          ar: "ربط VPN لاحقًا يفشل توجيهه؛ خطط النطاقات قبل البناء.",
          en: "Later VPN routing fails; plan ranges before building.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم VPC لمتجر",
          en: "Exercise: design a VPC for a store",
        },
        prompt: {
          ar: "متجر بموازن وتطبيق وقاعدة بيانات على AZين. حدد CIDR وشبكات فرعية ومجموعات أمان بمنافذ ومصادر، وموضع NAT.",
          en: "A store with balancer, app, and database across two AZs. Specify CIDR, subnets, security groups with ports and sources, and NAT placement.",
        },
        requirements: {
          ar: ["ست شبكات فرعية على الأقل وثلاث مجموعات أمان ضيقة."],
          en: ["At least six subnets and three narrow security groups."],
        },
        hint: {
          ar: "عام للموازن وNAT، خاص للتطبيق، أعمق للقاعدة.",
          en: "Public for balancer and NAT, private for app, deeper for database.",
        },
        solution: {
          language: "bash",
          code: "cat > vpc.txt <<'EOF'\nVPC 10.0.0.0/16\npublic-a 10.0.1.0/24, public-b 10.0.2.0/24  (LB + NAT)\nprivate-app-a/b 10.0.11.0/24, 10.0.12.0/24  (8080 from LB only)\nprivate-db-a/b  10.0.21.0/24, 10.0.22.0/24  (5432 from app only)\nLB SG: 443 from 0.0.0.0/0\nEOF\ncat vpc.txt",
          explanation: {
            ar: "مخطط مكتوب قبل البناء يمنع فتحات عشوائية.",
            en: "A written blueprint before building prevents random openings.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب عناوين شبكة",
          en: "Exercise: compute subnet addresses",
        },
        prompt: {
          ar: "كم عنوانًا في /24 و/26 و/16؟ وأيها يكفي طبقة تحتاج 100 خادم مع نمو؟",
          en: "How many addresses in /24, /26, and /16? Which fits a layer needing 100 servers with growth?",
        },
        requirements: {
          ar: ["أعداد صحيحة واختيار /24 مع تعليل نمو."],
          en: ["Correct counts and choosing /24 with growth reasoning."],
        },
        hint: {
          ar: "العناوين = 2 أس (32 ناقص طول البادئة).",
          en: "Addresses = 2 to the power of (32 minus prefix length).",
        },
        solution: {
          language: "python",
          code: "for p in [16,24,26]: print(f'/{p}:', 2**(32-p), 'addresses')\nprint('100 servers + growth -> /24 (256)')",
          explanation: {
            ar: "حساب بسيط يمنع شبكة تختنق عند أول توسع.",
            en: "Simple math prevents a subnet choking at first expansion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPC مساحتك المعزولة تقسم عامًا وخاصًا عبر AZين.",
      "مجموعات الأمان طبقات ضيقة: كل طبقة ترى جارتها فقط.",
      "بوابة إنترنت للعام وNAT لخروج الخاص فقط.",
      "موازن أحمال وDNS واجهة ثابتة وخوادم تتبدل خلفها.",
      "قاعدة البيانات خاصة دائمًا بلا عنوان عام إطلاقًا.",
    ],
    takeawaysEn: [
      "A VPC is your isolated space split public/private across two AZs.",
      "Security groups are narrow layers: each layer sees only its neighbor.",
      "Internet gateway for public, NAT for private outbound only.",
      "Load balancer and DNS are a stable face with changing servers behind.",
      "The database is always private, never with a public address.",
    ],
    glossary: [
      {
        term: "الشبكة الافتراضية الخاصة (VPC)",
        definition: {
          ar: "مساحة شبكية معزولة داخل سحابة المزود.",
          en: "Isolated network space inside the provider cloud.",
        },
      },
      {
        term: "الشبكة الفرعية (Subnet)",
        definition: {
          ar: "قسم من VPC في منطقة توفر واحدة بدور محدد.",
          en: "Part of a VPC in one AZ with a defined role.",
        },
      },
      {
        term: "مجموعة الأمان (Security Group)",
        definition: {
          ar: "جدار حماية افتراضي بمنافذ ومصادر مسموحة.",
          en: "Virtual firewall of allowed ports and sources.",
        },
      },
      {
        term: "بوابة NAT (NAT Gateway)",
        definition: {
          ar: "خروج موارد خاصة للإنترنت دون دخول إليها.",
          en: "Private resources exiting to internet without inbound access.",
        },
      },
      {
        term: "موازن الأحمال (Load Balancer)",
        definition: {
          ar: "توزيع طلبات على خوادم سليمة وفحص صحتها.",
          en: "Distributing requests to healthy servers with health checks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Subnet capacity by prefix\nfor p in [16,24,26,28]: print(f'/{p}', 2**(32-p))",
    quiz: [
      {
        questionAr: "قاعدة بيانات يجب ألا تصلها الإنترنت أبدًا. موضعها؟",
        questionEn:
          "A database must never be reached from the internet. Its place?",
        optionsAr: [
          "شبكة عامة بمنفذ مفتوح",
          "شبكة فرعية خاصة تقبل من التطبيق فقط",
          "خلف DNS عام مباشرة",
          "على موازن الأحمال",
        ],
        optionsEn: [
          "Public subnet with open port",
          "Private subnet accepting only from the app",
          "Directly behind public DNS",
          "On the load balancer",
        ],
        answer: 1,
        explanationAr: "العزل الشبكي ومجموعة أمان ضيقة حماية القاعدة.",
        explanationEn:
          "Network isolation and a narrow security group protect the database.",
      },
      {
        questionAr:
          "خوادم خاصة تحتاج تحديثات من الإنترنت دون قبول اتصالات واردة. الحل؟",
        questionEn:
          "Private servers need internet updates without accepting inbound connections. Solution?",
        optionsAr: [
          "بوابة إنترنت مباشرة",
          "فتح كل المنافذ",
          "بوابة NAT للخروج فقط",
          "عنوان عام لكل خادم",
        ],
        optionsEn: [
          "Direct internet gateway",
          "Open all ports",
          "A NAT gateway for outbound only",
          "Public address per server",
        ],
        answer: 2,
        explanationAr: "NAT يسمح بالخروج ويمنع بدء الاتصال من الخارج.",
        explanationEn:
          "NAT allows outbound and blocks externally initiated connections.",
      },
      {
        questionAr:
          "مجموعة أمان التطبيق تقبل 8080 من العالم كله رغم وجود موازن. الحكم؟",
        questionEn:
          "The app security group accepts 8080 from the whole world despite a balancer. Verdict?",
        optionsAr: [
          "صحيح للسرعة",
          "صحيح إذا كان الموقع HTTPS",
          "لا يهم داخليًا",
          "خطأ: يجب قبولها من مجموعة الموازن فقط",
        ],
        optionsEn: [
          "Correct for speed",
          "Correct if the site is HTTPS",
          "Does not matter internally",
          "Wrong: it should accept only from the balancer group",
        ],
        answer: 3,
        explanationAr: "تجاوز الموازن يكسر الطبقات ويعرض التطبيق مباشرة.",
        explanationEn:
          "Bypassing the balancer breaks layers and exposes the app directly.",
      },
      {
        questionAr: "شبكة /24 كم عنوانًا تمنح تقريبًا؟",
        questionEn: "About how many addresses does a /24 subnet give?",
        optionsAr: ["256 عنوانًا", "24 عنوانًا", "65536 عنوانًا", "16 عنوانًا"],
        optionsEn: [
          "256 addresses",
          "24 addresses",
          "65,536 addresses",
          "16 addresses",
        ],
        answer: 0,
        explanationAr: "2 أس (32-24) يساوي 256.",
        explanationEn: "2 to the power (32-24) equals 256.",
      },
    ],
  },
];
