import type { CourseLesson } from "@/data/course-types";

export const dockerUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "images-tags-layers",
    titleAr:
      "الصور والوسوم والطبقات (Images, Tags, Layers): قالبك الجامد بذكاء",
    titleEn: "Images, tags, and layers: your frozen template, smartly",
    summaryAr:
      "تفهم اسم الصورة ووسم الإصدار (Tag)، ولماذا latest خطر، وكيف تُبنى الصورة طبقات (Layers) تتشارك وتُخزّن مؤقتًا، وأوامر عرض الصور وحذفها وفحص تاريخها.",
    summaryEn:
      "Understand image names and version tags, why latest is risky, how images are built in shared cached layers, and commands to list, remove, and inspect image history.",
    duration: "60 دقيقة",
    source:
      "https://docs.docker.com/get-started/docker-concepts/building-images/",
    prerequisitesAr: ["الدرس السابق: دورة حياة الحاوية وأوامرها."],
    prerequisitesEn: ["Previous: container lifecycle and commands."],
    objectivesAr: [
      "قراءة اسم صورة كامل: مستودع ووسم وبصمة.",
      "تثبيت إصدار بدل latest وشرح السبب.",
      "شرح الطبقات والمشاركة والتخزين المؤقت.",
      "عرض الصور وأحجامها وحذف غير المستخدم.",
      "قراءة تاريخ طبقات صورة.",
    ],
    objectivesEn: [
      "Read a full image name: repository, tag, digest.",
      "Pin a version instead of latest and explain why.",
      "Explain layers, sharing, and caching.",
      "List images/sizes and remove unused ones.",
      "Read an image layer history.",
    ],
    explanationAr: [
      "اسم الصورة عنوان: nginx اسمها، و:1.27 وسم إصدارها (Tag)، وبلا وسم يفترض Docker وسم latest أي «الأحدث» المتحرك. مشكلة latest أن معناه يتغير غدًا: نفس أمرك قد يسحب إصدارًا مختلفًا فينكسر تطبيقك دون أن تغيّر شيئًا. المهني يثبّت إصدارًا محددًا ويحدّثه بقرار واعٍ واختبار.",
      "الصورة طبقات (Layers) متراكبة: طبقة نظام أساسي، فوقها طبقة تثبيت Nginx، فوقها طبقة إعدادات. كل طبقة ملف مستقل يُشارك بين الصور التي تستخدمه ويُخزّن مؤقتًا (Cache) فلا يُسحب ولا يُبنى مرتين. لهذا سحب صورة ثانية تشبه الأولى سريع ومفاجئ.",
      "البصمة (Digest) بصمة محتوى رياضية تبدأ بـsha256: تثبّت الصورة حرفيًا لا إصدارها الاسمي؛ الوسم قد يُعاد توجيهه لصورة أخرى لكن البصمة لا تكذب. الإنتاج الصارم يثبّت بالبصمة، والتطوير اليومي يكتفي بوسم إصدار محدد.",
      "حجم الصورة مهم: صورة عملاقة بطيئة السحب والنشر وتوسّع سطح الهجوم. سترى أحجام صورك بـdocker images وتتعلم في درس البناء متعدد المراحل تصغيرها. وحذف صورة تستخدمها حاوية ممنوع حتى تحذف الحاوية، حماية من كسر العامل.",
    ],
    explanationEn: [
      "An image name is an address: nginx is the name, :1.27 the version tag; without a tag Docker assumes latest, a moving 'newest'. Its problem: meaning changes tomorrow—same command may pull a different version and break your app untouched. Professionals pin a specific version and update deliberately with testing.",
      "An image is stacked layers: base system layer, Nginx install layer, config layer. Each layer is an independent file shared between images using it and cached, never pulled or built twice. That is why pulling a second similar image is surprisingly fast.",
      "A digest is a mathematical content fingerprint starting sha256: it pins the image literally, not its nominal version; a tag can be repointed but a digest cannot lie. Strict production pins by digest; daily development suffices with a specific version tag.",
      "Image size matters: a giant image pulls and deploys slowly and widens attack surface. See sizes with docker images and learn shrinking in the multi-stage lesson. Removing an image used by a container is blocked until container removal, protecting the running.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صورك على القرص",
          en: "Start here: easy example first — your images on disk",
        },
        paragraphs: {
          ar: [
            "اسأل Docker ما الصور المحفوظة محليًا وأحجامها. ستتعرف على صور سحبتها في الدروس السابقة.",
          ],
          en: [
            "Ask Docker which images are stored locally and their sizes. You will recognize images pulled in earlier lessons.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker images",
          explanation: {
            ar: "سطرًا سطرًا: (1) images يعرض المستودع والوسم والرقم ومتى أُنشئت والحجم. لاحظ nginx بوسم 1.27 وhello-world بوسم latest الضمني. جرّب تغييرًا: docker images nginx يعرض صور Nginx فقط.",
            en: "Line by line: (1) images lists repository, tag, ID, age, size. Notice nginx tag 1.27 and hello-world implicit latest. Try: docker images nginx filters to Nginx only.",
          },
          expectedOutput:
            "REPOSITORY   TAG       IMAGE ID       CREATED       SIZE\nnginx        1.27      a1b2c3d4e5f6   2 weeks ago   192MB\nhello-world  latest    d2c94e258dcb   12 months ago 13.3kB",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الحجم على القرص مشترك",
            en: "Note: disk size is shared",
          },
          body: {
            ar: "مجموع الأحجام الظاهرة أكبر من المستهلك فعليًا لأن الطبقات المشتركة تُحسب مرة واحدة على القرص.",
            en: "Sum of shown sizes exceeds actual usage because shared layers count once on disk.",
          },
        },
      },
      {
        title: {
          ar: "سحب إصدار محدد وقراءة الطبقات",
          en: "Pulling a specific version and reading layers",
        },
        paragraphs: {
          ar: [
            "اسحب إصدارًا محددًا من Redis ولاحظ سطور الطبقات: كل سطر طبقة تُسحب أو موجودة أصلًا. ثم اقرأ تاريخ الصورة لترى أوامر بنائها طبقة طبقة.",
          ],
          en: [
            "Pull a specific Redis version and watch layer lines: each line a layer pulled or already present. Then read image history to see its build commands layer by layer.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker pull redis:7.4\ndocker history redis:7.4",
          explanation: {
            ar: "سطرًا سطرًا: (1) pull يسحب redis بوسم 7.4 المثبت لا latest المتحرك، ومخرجاته أسطر طبقات بأرقام قصيرة وحالات سحب أو وجود. (2) history يعرض طبقات الصورة وأمر كل طبقة وحجمها من الأحدث للأقدم. جرّب: قارن حجم طبقة النظام الأساسي بطبقة التطبيق.",
            en: "Line by line: (1) pull fetches redis pinned tag 7.4 not moving latest; output is layer lines with short IDs and pulled/exists states. (2) history shows image layers, each command and size, newest first. Try: compare base system layer size with app layer.",
          },
          expectedOutput:
            '7.4: Pulling from library/redis\nDigest: sha256:abc123...\nStatus: Downloaded newer image for redis:7.4\nIMAGE          CREATED BY                         SIZE\n<missing>      CMD ["redis-server"]               0B\n<missing>      RUN adduser redis                  12MB',
        },
        table: {
          title: {
            ar: "قرار: وسم أم بصمة أم latest؟",
            en: "Decision: tag, digest, or latest?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تجربة سريعة عابرة", "latest مقبول", "لا يهم التغير"],
              cellsEn: [
                "Throwaway experiment",
                "latest acceptable",
                "Change does not matter",
              ],
            },
            {
              cellsAr: [
                "تطوير فريق يومي",
                "وسم إصدار محدد",
                "نفس البيئة للجميع",
              ],
              cellsEn: [
                "Daily team development",
                "Specific version tag",
                "Same env for everyone",
              ],
            },
            {
              cellsAr: [
                "إنتاج صارم وتدقيق",
                "بصمة sha256",
                "تثبيت حرفي لا يكذب",
              ],
              cellsEn: [
                "Strict production/audit",
                "sha256 digest",
                "Literal pin, cannot lie",
              ],
            },
            {
              cellsAr: [
                "تحديث مقصود",
                "ارفع الوسم واختبر ثم انشر",
                "قرار واعٍ موثق",
              ],
              cellsEn: [
                "Deliberate update",
                "Bump tag, test, deploy",
                "Conscious documented decision",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: latest ليس إصدارًا",
            en: "Warning: latest is not a version",
          },
          body: {
            ar: "latest وسم متحرك قد يشير غدًا لصورة مختلفة تمامًا؛ لا تبنِ إنتاجًا على هدف متحرك.",
            en: "latest is a moving tag that may point elsewhere tomorrow; never build production on a moving target.",
          },
        },
      },
      {
        title: { ar: "تنظيف الصور بأمان", en: "Cleaning images safely" },
        paragraphs: {
          ar: [
            "الصور القديمة تتراكم وتأكل القرص. احذف صورة بعينها بـrmi، أو نظّف المعلّقة بلا وسم بـprune، واعرف دائمًا ما سيُحذف قبل تأكيده.",
          ],
          en: [
            "Old images accumulate and eat disk. Remove a specific image with rmi, or clean dangling untagged ones with prune, always knowing what will go before confirming.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker rmi hello-world\ndocker image prune",
          explanation: {
            ar: "سطرًا سطرًا: (1) rmi يحذف صورة hello-world وطبقاتها غير المشتركة. (2) image prune يحذف الصور المعلّقة بلا وسم بعد سؤال تأكيد. جرّب بحذر: اقرأ قائمة التأكيد قبل كتابة y دائمًا، فالحذف لا تراجع عنه إلا بإعادة السحب.",
            en: "Line by line: (1) rmi removes hello-world image and its unshared layers. (2) image prune removes dangling untagged images after confirmation. Try carefully: always read the confirmation list before typing y; deletion is undone only by re-pulling.",
          },
          expectedOutput:
            "Untagged: hello-world:latest\nDeleted: sha256:d2c94e258dcb...\nTotal reclaimed space: 13.3kB",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: df يعرف أين ذهب قرصك",
            en: "Tip: df knows where your disk went",
          },
          body: {
            ar: "docker system df يلخص استهلاك الصور والحاويات والحجوم وكم قابل للاسترداد قبل أي تنظيف.",
            en: "docker system df summarizes images, containers, volumes usage and reclaimable space before any cleanup.",
          },
        },
      },
      {
        title: {
          ar: "طبقات مشتركة تخزن مرة وتعيد بناء ذكيًا",
          en: "Shared layers stored once and smart rebuilding",
        },
        paragraphs: {
          ar: [
            "صورة قالب جامد بطبقات: كل تعليمة بناء طبقة ملفات فوق سابقتها، وحاوية طبقة قابلة كتابة رقيقة فوق صورة. طبقات مشتركة بين صور تخزن وتسحب مرة واحدة، فصور كثيرة بقاعدة واحدة لا تكرر حجمها. في الكود فحص تاريخ صورة وطبقاتها وأحجامها؛ طبقة ضخمة مفاجئة تكشف ملفات مؤقتة أو أدوات بناء تسربت لصورة نهائية. ووسم اسم إصدار يشير صورة، وبصمة محتوى هوية ثابتة لا تتغير.",
            "ووسم latest اتفاق لا ضمان حداثة؛ إنتاج يثبت إصدارًا أو بصمة حتى لا يتغير سلوك بنشر صامت. وصور أساسية رسمية صغيرة كalpine أو slim تقلل حجمًا وسطح هجوم، بتوافق مكتبات يختبر. وحذف صور غير مستخدمة دوريًا يحرر قرصًا، بحذر صور تراجع تحتاجها. فهم طبقات يفسر سرعة بناء متكرر وحجم صور وسبب ترتيب تعليمات Dockerfile.",
          ],
          en: [
            "An image is a frozen template in layers: each build instruction is a file layer atop the previous, and a container is a thin writable layer atop the image. Layers shared between images are stored and pulled once, so many images with one base do not duplicate its size. The code inspects image history, layers, and sizes; a surprise huge layer reveals temporary files or build tools leaked into the final image. A tag is a version name pointing to an image, and a content digest is a fixed identity that does not change.",
            "The latest tag is a convention, not a freshness guarantee; production pins a version or digest so behavior does not change by silent publishing. Small official base images like alpine or slim reduce size and attack surface, with library compatibility tested. Deleting unused images periodically frees disk, carefully with rollback images you need. Understanding layers explains repeat-build speed, image size, and Dockerfile instruction order reasons.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker history nginx:1.27\n# IMAGE          CREATED BY              SIZE\n# <missing>      CMD [\"nginx\" ...]       0B\n# <missing>      COPY ...                12MB\ndocker images --format '{{.Repository}}:{{.Tag}} {{.Size}}'\n# nginx:1.27 192MB",
          explanation: {
            ar: "تاريخ صورة بطبقات وأحجام يكشف أين يسكن حجمها، ووسم إصدار ثابت يمنع تغيرًا صامتًا في إنتاج.",
            en: "Image history with layers and sizes reveals where its size lives, and a fixed version tag prevents silent production change.",
          },
          expectedOutput: "nginx:1.27 192MB",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: latest في الإنتاج",
          en: "Mistake: latest in production",
        },
        body: {
          ar: "يتغير تحتك؛ ثبّت إصدارًا أو بصمة.",
          en: "Changes under you; pin version or digest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف صورة تستخدمها حاوية",
          en: "Mistake: removing image in use",
        },
        body: {
          ar: "يُرفض حتى تحذف الحاوية؛ لا تجبره بـ-f بلا فهم.",
          en: "Blocked until container removed; do not force -f blindly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن كل صورة نسخة كاملة مستقلة",
          en: "Mistake: thinking each image is fully independent",
        },
        body: {
          ar: "الطبقات مشتركة؛ الأحجام لا تُجمع ببساطة.",
          en: "Layers shared; sizes do not simply add.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: ثبّت وقارن", en: "Exercise: pin and compare" },
        prompt: {
          ar: "اسحب postgres:17 وpostgres:latest وقارن رقميهما وحجميهما في docker images وفسّر ما ترى.",
          en: "Pull postgres:17 and postgres:latest, compare IDs/sizes in docker images, explain.",
        },
        requirements: {
          ar: ["ملاحظة هل الرقمان متماثلان ولماذا."],
          en: ["Note whether IDs match and why."],
        },
        hint: {
          ar: "latest قد يشير لنفس صورة 17 اليوم.",
          en: "latest may point to same as 17 today.",
        },
        solution: {
          language: "bash",
          code: "docker pull postgres:17\ndocker pull postgres:latest\ndocker images postgres",
          explanation: {
            ar: "إن تطابق الرقم فالوسمان يشيران لصورة واحدة اليوم، وقد يفترقان غدًا.",
            en: "Matching ID means both tags point to one image today; tomorrow may diverge.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اقرأ تاريخ صورة",
          en: "Exercise: read image history",
        },
        prompt: {
          ar: "اعرض history لصورة nginx:1.27 وحدد أكبر طبقة وما أمرها.",
          en: "Show history of nginx:1.27 and identify largest layer and its command.",
        },
        requirements: {
          ar: ["ذكر الحجم والأمر."],
          en: ["State size and command."],
        },
        hint: { ar: "رتب بعينك على عمود SIZE.", en: "Scan SIZE column." },
        solution: {
          language: "bash",
          code: "docker history nginx:1.27",
          explanation: {
            ar: "أكبر طبقة غالبًا تثبيت الحزم؛ هي هدف التصغير لاحقًا.",
            en: "Largest layer usually package install; later shrinking target.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوسم إصدار اسمي وlatest متحرك خطر.",
      "البصمة تثبيت حرفي لا يكذب.",
      "الصورة طبقات مشتركة مخزنة مؤقتًا.",
      "images للأحجام وhistory للطبقات.",
      "نظّف بـprune بعد قراءة التأكيد.",
    ],
    takeawaysEn: [
      "Tag is nominal version; latest moves dangerously.",
      "Digest is literal pin that cannot lie.",
      "Image is shared cached layers.",
      "images for sizes, history for layers.",
      "Prune after reading confirmation.",
    ],
    glossary: [
      {
        term: "Tag",
        definition: {
          ar: "وسم إصدار بعد النقطتين.",
          en: "Version label after colon.",
        },
      },
      {
        term: "Digest",
        definition: {
          ar: "بصمة محتوى sha256.",
          en: "sha256 content fingerprint.",
        },
      },
      {
        term: "Layer",
        definition: {
          ar: "طبقة ملفات في الصورة.",
          en: "Filesystem layer in image.",
        },
      },
      {
        term: "Cache",
        definition: {
          ar: "تخزين مؤقت يعيد استخدام الطبقات.",
          en: "Reuse of stored layers.",
        },
      },
      {
        term: "Registry",
        definition: {
          ar: "مستودع صور كـDocker Hub.",
          en: "Image store like Docker Hub.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: images and tags\ndocker pull nginx:1.27\ndocker images\ndocker history nginx:1.27",
    quiz: [
      {
        questionAr:
          "أمرك نفسه سحب صورة مختلفة اليوم عن أمس دون تغيير. السبب الأرجح؟",
        questionEn: "Same command pulled different image today. Likely cause?",
        optionsAr: [
          "استخدمت latest المتحرك",
          "القرص ممتلئ",
          "الاسم طويل",
          "المنفذ مشغول",
        ],
        optionsEn: [
          "You used moving latest",
          "Disk full",
          "Name long",
          "Port busy",
        ],
        answer: 0,
        explanationAr: "latest يتحرك مع كل إصدار جديد.",
        explanationEn: "latest moves with each release.",
      },
      {
        questionAr: "سحب صورة ثانية مشابهة كان سريعًا جدًا. لماذا؟",
        questionEn: "Pulling a second similar image was very fast. Why?",
        optionsAr: [
          "الإنترنت أسرع فجأة",
          "طبقات مشتركة مخزنة محليًا",
          "الصورة فارغة",
          "الحاوية تعمل",
        ],
        optionsEn: [
          "Internet suddenly faster",
          "Shared layers cached locally",
          "Image empty",
          "Container running",
        ],
        answer: 1,
        explanationAr: "الطبقات المشتركة لا تُسحب مرتين.",
        explanationEn: "Shared layers are not pulled twice.",
      },
      {
        questionAr: "تريد تثبيتًا حرفيًا لا يتغير أبدًا في إنتاج مدقق. تستخدم؟",
        questionEn:
          "Want literal never-changing pin in audited production. Use?",
        optionsAr: ["latest", "وسمًا قصيرًا", "بصمة sha256", "اسم الحاوية"],
        optionsEn: ["latest", "Short tag", "sha256 digest", "Container name"],
        answer: 2,
        explanationAr: "البصمة بصمة محتوى لا تُعاد توجيهها.",
        explanationEn: "Digest is content fingerprint, never repointed.",
      },
      {
        questionAr: "رفض Docker حذف صورة. السبب الشائع؟",
        questionEn: "Docker refused image removal. Common cause?",
        optionsAr: [
          "الصورة صغيرة",
          "الوسم رقمي",
          "الطرفية ضيقة",
          "حاوية تستخدمها ما زالت موجودة",
        ],
        optionsEn: [
          "Image small",
          "Tag numeric",
          "Terminal narrow",
          "A container using it still exists",
        ],
        answer: 3,
        explanationAr: "احذف الحاوية أولًا ثم الصورة.",
        explanationEn: "Remove container first, then image.",
      },
    ],
  },
  {
    slug: "run-real-services-env-ports",
    titleAr:
      "تشغيل خدمات حقيقية (Real Services): قاعدة بيانات وذاكرة مؤقتة ومتغيرات بيئة (Environment Variables)",
    titleEn:
      "Running real services: database, cache, and environment variables",
    summaryAr:
      "تشغّل PostgreSQL وRedis كحاويتين حقيقيتين، وتفهم متغير البيئة (Environment Variable) كإعداد يُمرر وقت التشغيل لا يُخبز في الصورة، وأسرارًا لا تدخل Git، وسياسة إعادة التشغيل.",
    summaryEn:
      "Run PostgreSQL and Redis as real containers, understand environment variables as runtime settings not baked into images, secrets that never enter Git, and restart policies.",
    duration: "70 دقيقة",
    source: "https://docs.docker.com/reference/cli/docker/container/run/",
    prerequisitesAr: ["الدروس السابقة: تشغيل ومنافذ وصور ووسوم."],
    prerequisitesEn: ["Previous: running, ports, images, tags."],
    objectivesAr: [
      "تشغيل قاعدة بيانات حاوية بإعدادات صحيحة.",
      "تمرير متغيرات بيئة بـ-e وملف --env-file.",
      "حماية الأسرار من الصورة وGit والسجل.",
      "ربط المنافذ محليًا لخدمات حساسة.",
      "اختيار سياسة إعادة تشغيل مناسبة.",
    ],
    objectivesEn: [
      "Run a database container with correct settings.",
      "Pass environment variables with -e and --env-file.",
      "Protect secrets from image, Git, and history.",
      "Bind sensitive services locally.",
      "Choose a suitable restart policy.",
    ],
    explanationAr: [
      "متغير البيئة (Environment Variable) قيمة إعداد تُعطى للحاوية وقت تشغيلها: كلمة مرور القاعدة أو اسمها. الصورة الواحدة تعمل في تطوير وإنتاج بمتغيرات مختلفة، فالإعداد خارج الصورة والشيفرة داخلها. هذا فصل يجعل الصورة قابلة لإعادة الاستخدام والمشاركة بأمان.",
      "السر (Secret) قيمة لا يعرفها إلا صاحبها: كلمة مرور أو مفتاح. قواعد لا تُكسر: لا سر في صورة (يُقرأ من طبقاتها)، ولا في Git (يبقى في التاريخ)، ولا في أمر يُحفظ بسجل الطرفية إن أمكن. مكانه ملف بيئة محلي مستبعد من Git أو مدير أسرار في الإنتاج.",
      "خدمة حساسة كقاعدة بيانات لا تُنشر للعالم: اربط منفذها بـ127.0.0.1 فيصلها حاسوبك فقط. معظم اختراقات قواعد البيانات المكشوفة مسح آلي يبحث عن منفذ مفتوح وكلمة ضعيفة، والربط المحلي يغلق الباب أصلًا.",
      "سياسة إعادة التشغيل (Restart Policy) تخبر Docker ماذا يفعل إن ماتت الحاوية أو أُعيد تشغيل المضيف: no أبدًا، وunless-stopped دائمًا إلا أوقفتها يدويًا، وon-failure عند فشل فقط. خدمة إنتاج تريد unless-stopped، وتجربة عابرة تريد no.",
    ],
    explanationEn: [
      "An environment variable is a setting given to the container at runtime: database password or name. One image runs in development and production with different variables; configuration lives outside the image, code inside. This separation makes images reusable and safely shareable.",
      "A secret is a value only its owner knows: password or key. Unbreakable rules: no secret in an image (readable from layers), none in Git (stays in history), none in shell history if avoidable. Its place is a local env file excluded from Git or a secret manager in production.",
      "A sensitive service like a database is not published to the world: bind its port to 127.0.0.1 so only your computer reaches it. Most exposed-database breaches are automated scans hunting open ports with weak passwords; local binding closes the door entirely.",
      "A restart policy tells Docker what to do if the container dies or host reboots: no never, unless-stopped always unless you stopped it, on-failure only on failure. Production services want unless-stopped; throwaway experiments want no.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ذاكرة مؤقتة بأمر واحد",
          en: "Start here: easy example first — a cache in one command",
        },
        paragraphs: {
          ar: [
            "Redis ذاكرة مؤقتة سريعة تستخدمها التطبيقات. شغّلها واطرق بابها بأمر ping داخلها لتسمع PONG.",
          ],
          en: [
            "Redis is a fast cache applications use. Run it and knock with ping inside to hear PONG.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker run -d --name sanad-cache -p 127.0.0.1:6379:6379 redis:7.4\ndocker exec sanad-cache redis-cli ping",
          explanation: {
            ar: "سطرًا سطرًا: (1) تشغيل خلفي باسم sanad-cache، ومنفذ مربوط محليًا 127.0.0.1:6379 إلى باب الحاوية 6379، وصورة redis بإصدار مثبت 7.4. (2) exec ينفّذ redis-cli ping داخل الحاوية فيرد الخادم PONG دليل حياة. جرّب تغييرًا: redis-cli set name Sanad ثم get name.",
            en: "Line by line: (1) detached run named sanad-cache, port bound locally 127.0.0.1:6379 to container 6379, redis pinned 7.4. (2) exec runs redis-cli ping inside; server replies PONG, proof of life. Try: redis-cli set name Sanad then get name.",
          },
          expectedOutput: "b2c3d4e5f6a7... (container ID)\nPONG",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الربط المحلي في المنفذ",
            en: "Note: local binding in the port",
          },
          body: {
            ar: "127.0.0.1 قبل الرقمين تعني حاسوبك فقط يطرق الباب؛ احذفها على خادم عام وتفتح Redis للإنترنت.",
            en: "127.0.0.1 before the numbers means only your computer knocks; remove it on a public server and Redis opens to the internet.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة بيانات بمتغيرات بيئة",
          en: "A database with environment variables",
        },
        paragraphs: {
          ar: [
            "PostgreSQL يحتاج كلمة مرور عند أول تشغيل تُمرر بمتغير POSTGRES_PASSWORD. نضعها في ملف .env محلي مستبعد من Git ونمرره بـ--env-file فلا تظهر في أمرك ولا تاريخ طرفيتك.",
          ],
          en: [
            "PostgreSQL needs a password at first run passed as POSTGRES_PASSWORD. We put it in a local .env excluded from Git and pass --env-file so it appears neither in your command nor shell history.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# .env file (never commit this file):\n# POSTGRES_PASSWORD=change-me-local-only\n# POSTGRES_DB=sanad_shop\ndocker run -d --name sanad-db --env-file .env \\\n  -p 127.0.0.1:5432:5432 postgres:17\ndocker logs --tail 5 sanad-db",
          explanation: {
            ar: "سطرًا سطرًا: (1-3) تعليقات تصف ملف .env بسطرين: كلمة مرور محلية واسم قاعدة. (4) تشغيل خلفي باسم sanad-db و--env-file يقرأ المتغيرات من الملف، والشرطة المائلة تعني الأمر مستمر بالسطر التالي. (5) منفذ محلي وصورة postgres:17. (6) سجلات تؤكد جاهزية القاعدة. جرّب: غيّر POSTGRES_DB قبل أول تشغيل وستُنشأ قاعدة بالاسم الجديد.",
            en: "Line by line: (1-3) comments describing .env with password and database name. (4) detached run named sanad-db, --env-file reads variables, backslash continues command. (5) local port, postgres:17. (6) logs confirm readiness. Try: change POSTGRES_DB before first run and a database with new name is created.",
          },
          expectedOutput:
            "c3d4e5f6a7b8... (container ID)\nLOG:  database system is ready to accept connections",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش الإعداد والسر؟",
            en: "Decision: where do config and secrets live?",
          },
          headers: {
            ar: ["القيمة", "المكان", "لماذا"],
            en: ["Value", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إصدار اللغة والمكتبات",
                "داخل الصورة",
                "جزء من المنتج المختبر",
              ],
              cellsEn: [
                "Language/library versions",
                "Inside image",
                "Part of tested product",
              ],
            },
            {
              cellsAr: ["اسم قاعدة التطوير", "متغير بيئة", "يختلف بكل بيئة"],
              cellsEn: [
                "Dev database name",
                "Environment variable",
                "Differs per environment",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور إنتاج",
                "مدير أسرار",
                "تدوير وتدقيق وصلاحيات",
              ],
              cellsEn: [
                "Production password",
                "Secret manager",
                "Rotation, audit, permissions",
              ],
            },
            {
              cellsAr: [
                "مفتاح API في شيفرة",
                "أبدًا؛ بيئة أو مدير أسرار",
                "Git والصورة يفضحانه",
              ],
              cellsEn: [
                "API key in code",
                "Never; env or secret manager",
                "Git and image expose it",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: .env خارج Git دائمًا",
            en: "Security: .env always out of Git",
          },
          body: {
            ar: "أضف .env إلى .gitignore قبل أول commit؛ سر دخل Git مسرّب ولو حذفته لاحقًا، بدّله فورًا.",
            en: "Add .env to .gitignore before first commit; a secret entering Git is leaked even if later deleted—rotate immediately.",
          },
        },
      },
      {
        title: {
          ar: "إعادة التشغيل والتحقق من الصحة",
          en: "Restart policy and health checking",
        },
        paragraphs: {
          ar: [
            "خدمة تريدها حية بعد إعادة تشغيل الحاسوب تحتاج سياسة إعادة تشغيل. أعد إنشاء قاعدتك بها وتحقق من حالتها، وتعلّم أن السياسة لا تحيي تطبيقًا ينهار باستمرار بل تعيد محاولته فقط.",
          ],
          en: [
            "A service you want alive after computer reboot needs a restart policy. Recreate your database with one and check state; learn the policy does not cure a crashing app, only retries it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker rm -f sanad-db\ndocker run -d --name sanad-db --restart unless-stopped \\\n  --env-file .env -p 127.0.0.1:5432:5432 postgres:17\ndocker inspect -f '{{.HostConfig.RestartPolicy.Name}}' sanad-db",
          explanation: {
            ar: "سطرًا سطرًا: (1) rm -f يحذف الحاوية قسرًا وهي تعمل، مفيد لإعادة الإنشاء. (2) تشغيل جديد بسياسة unless-stopped: تعود بعد موت أو إعادة مضيف إلا أوقفتها يدويًا. (3) بقية الخيارات كما قبل. (4) inspect يطبع اسم السياسة تأكيدًا. جرّب: docker restart sanad-db وراقب logs.",
            en: "Line by line: (1) rm -f force-removes running container, handy for recreation. (2) new run with unless-stopped: returns after death/reboot unless you stopped it. (3) other options as before. (4) inspect prints policy name as confirmation. Try: docker restart sanad-db and watch logs.",
          },
          expectedOutput:
            "sanad-db\nd4e5f6a7b8c9... (container ID)\nunless-stopped",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: إعادة التشغيل تخفي الانهيار",
            en: "Warning: restart hides crashing",
          },
          body: {
            ar: "حاوية تنهار وتعود كل ثانية تبدو «تعمل» في ps؛ راقب عدد إعادة التشغيل والسجلات لا الحالة فقط.",
            en: "A container crashing and returning every second looks 'running' in ps; watch restart count and logs, not just state.",
          },
        },
      },
      {
        title: {
          ar: "خدمة حقيقية بمتغيرات بيئة ومنفذ داخلي آمن",
          en: "Real service with environment variables and a safe internal port",
        },
        paragraphs: {
          ar: [
            "تشغيل قاعدة بيانات أو Redis بحاوية بمتغيرات بيئة تهيئ مستخدمًا وكلمة مرور واسم قاعدة عند أول إقلاع. في الكود PostgreSQL بمتغيرات وحجم بيانات ومنفذ محلي فقط؛ ربط منفذ بعنوان محلي 127.0.0.1 يمنع وصول شبكة خارجية لتجربة تطوير. وكلمة مرور في أمر طرفية تسكن سجل أوامر، فملف بيئة غير مرقم إصدارات أو أسرار مدارة لإنتاج. متغيرات بيئة واجهة إعداد حاوية قياسية.",
            "وخدمة بلا حجم بيانات تفقد بياناتها بحذف حاوية، فحجم مسمى لقاعدة دائمة ونسخ احتياطي مجرب. وفحص صحة خدمة بسجل جاهزية وأمر عميل داخل حاوية قبل ربط تطبيق. وإصدار صورة مثبت حتى ترقية قاعدة مدروسة بتوافق بيانات. حاويات خدمات حقيقية تسرع تطويرًا ببيئات متطابقة فريق كامل، بشرط أسرار وبيانات ومنافذ تعامل بجدية إنتاج لا تجربة عابرة.",
          ],
          en: [
            "Running a database or Redis in a container with environment variables initializing user, password, and database name at first boot. In the code, PostgreSQL with variables, a data volume, and a local-only port; binding a port to local address 127.0.0.1 prevents external network access for a development trial. A password in a terminal command lives in command history, so an unversioned environment file or managed secrets for production. Environment variables are the standard container configuration interface.",
            "A service without a data volume loses its data when the container is deleted, so a named volume for a permanent database and a tested backup. Check service health with a readiness log and a client command inside the container before connecting an application. A pinned image version until a studied database upgrade with data compatibility. Real service containers speed development with identical environments for a whole team, provided secrets, data, and ports are treated with production seriousness, not passing trial.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker run -d --name db \\\n  -e POSTGRES_USER=app -e POSTGRES_DB=store \\\n  -e POSTGRES_PASSWORD=dev-only-secret \\\n  -v store-data:/var/lib/postgresql/data \\\n  -p 127.0.0.1:5432:5432 postgres:16\ndocker exec db pg_isready -U app\n# /var/run/postgresql:5432 - accepting connections",
          explanation: {
            ar: "PostgreSQL بمتغيرات تهيئة وحجم دائم ومنفذ محلي فقط وفحص جاهزية، فخدمة حقيقية آمنة لتطوير.",
            en: "PostgreSQL with initialization variables, permanent volume, local-only port, and readiness check, a real service safe for development.",
          },
          expectedOutput: "/var/run/postgresql:5432 - accepting connections",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلمة مرور في أمر docker run",
          en: "Mistake: password in docker run command",
        },
        body: {
          ar: "تُحفظ بسجل الطرفية وتظهر بفحص العمليات؛ ملف بيئة أو مدير أسرار.",
          en: "Saved in shell history and process lists; env file or secret manager.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر قاعدة بيانات للعالم",
          en: "Mistake: publishing database to world",
        },
        body: {
          ar: "مسح آلي يجدها؛ اربط 127.0.0.1 محليًا.",
          en: "Automated scans find it; bind 127.0.0.1 locally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير POSTGRES_PASSWORD بعد أول تشغيل وتوقع أثره",
          en: "Mistake: changing POSTGRES_PASSWORD after first run expecting effect",
        },
        body: {
          ar: "يُستخدم عند تهيئة البيانات فقط؛ غيّره داخل القاعدة.",
          en: "Used only at data initialization; change inside database.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خدمتان محليتان",
          en: "Exercise: two local services",
        },
        prompt: {
          ar: "شغّل Redis وPostgreSQL بمنافذ محلية ومتغيرات من .env وتحقق بـping وسجل جاهزية.",
          en: "Run Redis and PostgreSQL with local ports and .env variables; verify with ping and readiness log.",
        },
        requirements: {
          ar: ["لا منفذ مفتوح للعالم.", "لا سر في الأوامر."],
          en: ["No world-open port.", "No secret in commands."],
        },
        hint: {
          ar: "127.0.0.1 قبل كل منفذ.",
          en: "127.0.0.1 before each port.",
        },
        solution: {
          language: "bash",
          code: "docker run -d --name sanad-cache -p 127.0.0.1:6379:6379 redis:7.4\ndocker run -d --name sanad-db --env-file .env -p 127.0.0.1:5432:5432 postgres:17\ndocker exec sanad-cache redis-cli ping",
          explanation: {
            ar: "خدمتان حقيقيتان بأبواب محلية وأسرار خارج الأوامر.",
            en: "Two real services, local doors, secrets out of commands.",
          },
        },
      },
      {
        title: { ar: "تمرين: صنّف القيم", en: "Exercise: classify values" },
        prompt: {
          ar: "صنّف مكان كل قيمة: إصدار Python، اسم قاعدة، كلمة مرور إنتاج، لون واجهة افتراضي.",
          en: "Classify each value's place: Python version, database name, production password, default UI color.",
        },
        requirements: {
          ar: ["تعليل كل اختيار."],
          en: ["Justify each choice."],
        },
        hint: {
          ar: "ما يختلف ببيئة يخرج من الصورة.",
          en: "What differs per environment leaves image.",
        },
        solution: {
          language: "text",
          code: "Python version -> inside image\nDatabase name -> environment variable\nProduction password -> secret manager\nDefault UI color -> code/config in image",
          explanation: {
            ar: "منتج داخل الصورة وبيئة خارجها وسر بمدير.",
            en: "Product in image, environment outside, secret managed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متغير البيئة إعداد وقت تشغيل خارج الصورة.",
      "السر لا في صورة ولا Git ولا سجل طرفية.",
      "خدمات حساسة تُربط بـ127.0.0.1.",
      "unless-stopped لخدمات تريدها حية دائمًا.",
      "إعادة التشغيل لا تعالج انهيارًا متكررًا.",
    ],
    takeawaysEn: [
      "Env var is runtime config outside image.",
      "Secrets never in image, Git, or shell history.",
      "Sensitive services bind 127.0.0.1.",
      "unless-stopped for always-alive services.",
      "Restart does not cure repeated crashing.",
    ],
    glossary: [
      {
        term: "Environment variable",
        definition: {
          ar: "متغير بيئة: إعداد وقت تشغيل.",
          en: "Runtime setting.",
        },
      },
      {
        term: "Secret",
        definition: { ar: "سر: كلمة مرور أو مفتاح.", en: "Password or key." },
      },
      {
        term: "Restart policy",
        definition: {
          ar: "سياسة إعادة تشغيل عند الموت.",
          en: "What happens on death/reboot.",
        },
      },
      {
        term: "Cache",
        definition: {
          ar: "ذاكرة مؤقتة سريعة كـRedis.",
          en: "Fast temporary store like Redis.",
        },
      },
      {
        term: "Bind address",
        definition: {
          ar: "عنوان ربط يحدد من يطرق المنفذ.",
          en: "Address deciding who knocks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: real services safely\ndocker run -d --name sanad-cache -p 127.0.0.1:6379:6379 redis:7.4\ndocker run -d --name sanad-db --env-file .env -p 127.0.0.1:5432:5432 postgres:17",
    quiz: [
      {
        questionAr: "كلمة مرور قاعدة ظهرت في Git أمس وحذفتها اليوم. الحكم؟",
        questionEn:
          "Database password entered Git yesterday, deleted today. Verdict?",
        optionsAr: [
          "انتهى الخطر",
          "مسرّبة في التاريخ؛ بدّلها فورًا",
          "آمنة إن المستودع خاص",
          "احذف الملف فقط",
        ],
        optionsEn: [
          "Danger over",
          "Leaked in history; rotate now",
          "Safe if repo private",
          "Just delete file",
        ],
        answer: 1,
        explanationAr: "تاريخ Git يحتفظ بها؛ التدوير أولًا.",
        explanationEn: "Git history retains it; rotate first.",
      },
      {
        questionAr: "نفس الصورة تعمل تطويرًا وإنتاجًا بقاعدتين مختلفتين. الآلية؟",
        questionEn:
          "Same image runs dev/prod with different databases. Mechanism?",
        optionsAr: [
          "صورتان مختلفتان",
          "تعديل الصورة كل مرة",
          "متغيرات بيئة مختلفة وقت التشغيل",
          "اسم حاوية أطول",
        ],
        optionsEn: [
          "Two images",
          "Edit image each time",
          "Different env vars at runtime",
          "Longer container name",
        ],
        answer: 2,
        explanationAr: "الإعداد خارج الصورة يختلف والمنتج ثابت.",
        explanationEn: "Config outside differs, product fixed.",
      },
      {
        questionAr:
          "قاعدة بيانات على خادم عام بـ-p 5432:5432 وكلمة ضعيفة. الخطر؟",
        questionEn:
          "Database on public server -p 5432:5432 weak password. Danger?",
        optionsAr: ["لا خطر", "بطء فقط", "حجم صورة", "مسح آلي يجدها ويخترقها"],
        optionsEn: [
          "No danger",
          "Only slowness",
          "Image size",
          "Automated scans find and breach it",
        ],
        answer: 3,
        explanationAr: "المنافذ المكشوفة تُمسح باستمرار.",
        explanationEn: "Exposed ports are scanned constantly.",
      },
      {
        questionAr: "حاوية تنهار وتعود كل ثانية وتبدو Up. تشخيصك؟",
        questionEn:
          "Container crashes/returns every second, shows Up. Diagnosis?",
        optionsAr: [
          "حلقة انهيار تخفيها إعادة التشغيل؛ اقرأ logs",
          "سليمة",
          "المنفذ مشغول",
          "الصورة كبيرة",
        ],
        optionsEn: [
          "Crash loop hidden by restart; read logs",
          "Healthy",
          "Port busy",
          "Image large",
        ],
        answer: 0,
        explanationAr: "الحالة وحدها تكذب؛ السجلات وعدد الإعادات يصدقان.",
        explanationEn: "State alone lies; logs and restart count tell truth.",
      },
    ],
  },
  {
    slug: "troubleshoot-cleanup-safely",
    titleAr:
      "التشخيص والتنظيف الآمن (Troubleshooting & Safe Cleanup): أخطاء المبتدئين وحلولها",
    titleEn: "Troubleshooting and safe cleanup: beginner errors and fixes",
    summaryAr:
      "خاتمة الوحدة الأولى: منهج تشخيص من أربع خطوات لأي حاوية لا تعمل، وأشهر خمسة أخطاء، وتنظيف القرص بـprune دون حذف بياناتك، ومشروع وحدة يجمع ما تعلمته.",
    summaryEn:
      "Unit one finale: a four-step diagnosis method for any failing container, five famous errors, disk cleanup with prune without deleting your data, and a unit project combining everything.",
    duration: "65 دقيقة",
    source: "https://docs.docker.com/engine/daemon/troubleshoot/",
    prerequisitesAr: ["دروس الوحدة: تشغيل ومنافذ وصور وخدمات."],
    prerequisitesEn: ["Unit lessons: running, ports, images, services."],
    objectivesAr: [
      "تطبيق منهج تشخيص مرتب لا عشوائي.",
      "حل تعارض منفذ واسم وصورة مفقودة.",
      "قراءة رمز خروج وسجل لسبب الانهيار.",
      "تنظيف القرص بلا حذف حجوم بيانات.",
      "إنجاز مشروع وحدة بثلاث خدمات.",
    ],
    objectivesEn: [
      "Apply an ordered diagnosis method.",
      "Fix port/name conflicts and missing image.",
      "Read exit code and log for crash cause.",
      "Clean disk without deleting data volumes.",
      "Complete a three-service unit project.",
    ],
    explanationAr: [
      "منهج التشخيص أربع أسئلة بالترتيب: هل الحاوية موجودة وحالتها؟ (ps -a) ماذا قالت؟ (logs) ما إعداداتها الفعلية؟ (inspect) هل موارد المضيف سليمة؟ (stats وdf). الترتيب يمنع القفز لحلول عشوائية كحذف كل شيء وإعادة التثبيت.",
      "أشهر خطأين: «port is already allocated» يعني باب حاسوبك مشغول بخدمة أو حاوية أخرى فغيّر الرقم الأيسر، و«name already in use» يعني اسمك محجوز بحاوية قديمة فاحذفها أو غيّر الاسم. رسالتا الخطأ تسميان الحل حرفيًا إن قرأتهما كاملتين.",
      "التنظيف: docker system prune يحذف الحاويات المتوقفة والصور المعلّقة والشبكات غير المستخدمة، لكنه لا يمس الحجوم إلا بخيار --volumes الصريح الخطر. اقرأ قائمة التأكيد دائمًا، واعرف أن prune على خادم إنتاج قرار مدروس لا عادة يومية عمياء.",
      "القرص يمتلئ بصمت: صور قديمة وحاويات متوقفة وسجلات عملاقة. docker system df يريك أين ذهب وكم يُسترد. عادة شهرية: df ثم prune مدروس ثم تحقق أن خدماتك ما زالت تعمل، بهذا الترتيب دائمًا.",
    ],
    explanationEn: [
      "Diagnosis method, four ordered questions: does container exist and its state? (ps -a) What did it say? (logs) Actual settings? (inspect) Host resources healthy? (stats, df). Order prevents random fixes like deleting everything and reinstalling.",
      "Two famous errors: 'port is already allocated' means your door is busy—change left number; 'name already in use' means name taken by old container—remove it or rename. Both errors literally name the fix if read fully.",
      "Cleanup: docker system prune removes stopped containers, dangling images, unused networks, but never touches volumes unless explicit dangerous --volumes. Always read confirmation list; prune on production is a considered decision, not blind daily habit.",
      "Disk fills silently: old images, stopped containers, giant logs. docker system df shows where it went and reclaimable amount. Monthly habit: df, considered prune, verify services still run—in that order always.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — منهج الأسئلة الأربعة",
          en: "Start here: easy example first — the four-question method",
        },
        paragraphs: {
          ar: [
            "حاوية لا تعمل؟ لا تخمّن. نفّذ الأسئلة الأربعة بالترتيب وستسمي المشكلة نفسها غالبًا في الخطوة الثانية.",
          ],
          en: [
            "Container not working? Do not guess. Run the four questions in order; the problem usually names itself at step two.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker ps -a\ndocker logs --tail 30 sanad-web\ndocker inspect sanad-web | head -40\ndocker system df",
          explanation: {
            ar: "سطرًا سطرًا: (1) الحالة ورمز الخروج: تعمل أم خرجت وبأي رمز؟ (2) آخر 30 سطر سجل: ماذا قال التطبيق قبل موته؟ (3) أول 40 سطر تفاصيل: منافذ وحجوم وشبكة فعلية. (4) استهلاك القرص: هل امتلأ فمات كل شيء؟ جرّب على حاوية سليمة أولًا لتعرف شكل الطبيعي قبل المرضي.",
            en: "Line by line: (1) state and exit code: running or exited how? (2) last 30 log lines: what did app say before dying? (3) first 40 detail lines: actual ports/volumes/network. (4) disk usage: did it fill and kill everything? Try on a healthy container first to know normal before sick.",
          },
          expectedOutput:
            "sanad-web  Up 10 minutes  0.0.0.0:8080->80/tcp\n... access logs ...\nTYPE            TOTAL   ACTIVE   SIZE   RECLAIMABLE\nImages          4       3        1.2GB  300MB",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرف الطبيعي أولًا",
            en: "Tip: know normal first",
          },
          body: {
            ar: "شغّل أوامر التشخيص على حاويات سليمة اليوم؛ غدًا ستميز الشاذ فورًا بالمقارنة.",
            en: "Run diagnosis commands on healthy containers today; tomorrow you will spot abnormal instantly by comparison.",
          },
        },
      },
      {
        title: {
          ar: "أشهر الأخطاء وحلولها المباشرة",
          en: "Famous errors and direct fixes",
        },
        paragraphs: {
          ar: [
            "تعارض منفذ واسم وصلاحية وصورة مفقودة وذاكرة: خمسة أخطاء تغطي معظم أسبوعك الأول. لكل خطأ رسالة مميزة وحل واحد واضح لا تجريب عشوائي.",
          ],
          en: [
            "Port, name, permission, missing image, memory: five errors cover most of your first week. Each has a distinctive message and one clear fix, no random trial.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# port busy -> change LEFT number:\ndocker run -d --name web2 -p 8081:80 nginx:1.27\n# name taken -> remove old or rename:\ndocker rm -f sanad-web\n# who holds my port? (Linux)\nss -tlnp | grep 8080",
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق. (2) منفذ مشغول يُحل بتغيير الأيسر 8081 وبقاء الأيمن 80. (3) تعليق. (4) اسم محجوز يُحل بحذف القديمة قسرًا. (5) تعليق. (6) ss يعرض من يستمع على 8080 في Linux. جرّب: شغّل حاويتين بنفس المنفذ عمدًا واقرأ الخطأ كاملًا.",
            en: "Line by line: (1) comment. (2) busy port fixed by changing left 8081, right stays 80. (3) comment. (4) taken name fixed by force-removing old. (5) comment. (6) ss shows who listens on 8080 in Linux. Try: deliberately run two containers same port and read full error.",
          },
          expectedOutput:
            "docker: Error response from daemon: Bind for 0.0.0.0:8080 failed: port is already allocated.",
        },
        table: {
          title: {
            ar: "قرار: رسالة الخطأ تقول ماذا أفعل؟",
            en: "Decision: error message says do what?",
          },
          headers: {
            ar: ["الرسالة", "المعنى", "الحل"],
            en: ["Message", "Meaning", "Fix"],
          },
          rows: [
            {
              cellsAr: [
                "port is already allocated",
                "بابك مشغول",
                "غيّر الرقم الأيسر",
              ],
              cellsEn: [
                "port is already allocated",
                "Your door busy",
                "Change left number",
              ],
            },
            {
              cellsAr: [
                "name already in use",
                "الاسم محجوز",
                "احذف القديمة أو غيّر الاسم",
              ],
              cellsEn: [
                "name already in use",
                "Name taken",
                "Remove old or rename",
              ],
            },
            {
              cellsAr: [
                "manifest unknown",
                "وسم صورة غير موجود",
                "صحّح الاسم/الوسم",
              ],
              cellsEn: [
                "manifest unknown",
                "Image tag does not exist",
                "Fix name/tag",
              ],
            },
            {
              cellsAr: [
                "permission denied (daemon)",
                "مجموعة docker غير مفعلة",
                "أعد تسجيل الدخول",
              ],
              cellsEn: [
                "permission denied (daemon)",
                "docker group inactive",
                "Log in again",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: لا تحذف كل شيء غضبًا",
            en: "Warning: do not delete everything in anger",
          },
          body: {
            ar: "prune --volumes أو حذف الحجوم يمسح بيانات قواعدك. الغضب ليس منهج تشخيص؛ الأسئلة الأربعة أولًا.",
            en: "prune --volumes or deleting volumes erases database data. Anger is not a diagnosis method; four questions first.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف آمن ومشروع الوحدة",
          en: "Safe cleanup and unit project",
        },
        paragraphs: {
          ar: [
            "نظّف بوعي: df لترى، وprune بلا حجوم لتحذف الميت فقط، ثم ps لتتحقق أن الحي ما زال حيًا. ثم مشروع الوحدة: ثلاث خدمات تعمل معًا بأسماء ومنافذ محلية.",
          ],
          en: [
            "Clean consciously: df to see, prune without volumes to remove only dead things, ps to verify living still lives. Then unit project: three services together with names and local ports.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker system df\ndocker system prune\ndocker ps",
          explanation: {
            ar: "سطرًا سطرًا: (1) df يعرض الاستهلاك والقابل للاسترداد قبل الحذف. (2) prune يحذف متوقفة ومعلّقة بعد تأكيد تقرؤه، ولا يمس الحجوم. (3) ps يتحقق أن خدماتك العاملة نجت. جرّب: قارن df قبل وبعد لترى المسترد فعليًا.",
            en: "Line by line: (1) df shows usage/reclaimable before deletion. (2) prune removes stopped/dangling after confirmation you read, never volumes. (3) ps verifies running services survived. Try: compare df before/after to see actual reclaim.",
          },
          expectedOutput:
            "Total reclaimed space: 412MB\nCONTAINER ID  IMAGE       STATUS       NAMES\nabc123        nginx:1.27  Up 12 min    sanad-web",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مشروع الوحدة بوابة عبور",
            en: "Note: unit project is your gate",
          },
          body: {
            ar: "أنجز مشروع التمرين الثاني كاملًا قبل الوحدة الثانية؛ بناء صورك الخاصة يفترض إتقان تشغيل الجاهزة.",
            en: "Complete the second exercise project fully before unit two; building your own images assumes mastering ready ones.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص بترتيب: حالة وسجل ومنفذ وصورة",
          en: "Diagnosis in order: state, log, port, and image",
        },
        paragraphs: {
          ar: [
            "تشخيص حاوية بترتيب ثابت يمنع تخبطًا: هل تعمل أم متوقفة؟ ماذا يقول سجل أخير؟ هل منفذ منشور ومتعارض؟ هل صورة وإصدار صحيحان؟ في الكود أوامر فحص متسلسلة؛ رسالة خطأ حرفية تقرأ كاملة ففيها سبب غالبًا: منفذ مشغول، أو ملف غير موجود، أو صلاحية مرفوضة، أو متغير بيئة ناقص. ابحث برسالة دقيقة وإصدارك لا بوصف عام.",
            "وتنظيف آمن يبدأ بمعاينة ما سيحذف: حاويات متوقفة وصور معلقة وأحجام غير مستخدمة، وحذر أحجام بيانات قد تحمل قاعدة وحيدة. أمر تنظيف شامل بلا معاينة في إنتاج مخاطرة. ومساحة قرص Docker تفحص بأمر استخدام نظام يري أين يذهب حجم. عادة تشخيص وتنظيف مدروسة تبقي بيئة سريعة وبيانات آمنة، وتمنع حل حذف كل شيء الذي يمحو دليل وبيانات معًا.",
          ],
          en: [
            "Diagnosing a container in fixed order prevents flailing: is it running or stopped? What does the last log say? Is the port published and conflicting? Are image and version correct? The code shows sequential check commands; a literal error message is read fully because the cause is usually in it: busy port, missing file, denied permission, or missing environment variable. Search with the exact message and your version, not a general description.",
            "Safe cleanup starts by previewing what will be deleted: stopped containers, dangling images, and unused volumes, with caution for data volumes possibly holding a sole database. A blanket cleanup command without preview in production is risk. Docker disk space is checked with a system-usage command showing where size goes. A studied diagnosis and cleanup habit keeps an environment fast and data safe, preventing the delete-everything solution that erases evidence and data together.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker ps -a | head\n# state first: running, exited, restarting?\ndocker logs --tail 30 <container>\n# read the literal error fully\ndocker system df\n# TYPE            TOTAL   SIZE    RECLAIMABLE\n# Images          12      3.2GB   1.1GB",
          explanation: {
            ar: "فحص حالة وسجل وحجم نظام بترتيب يوجه إصلاحًا وتنظيفًا آمنًا بمعاينة، لا حذفًا شاملًا أعمى.",
            en: "Checking state, log, and system size in order directs repair and safe previewed cleanup, not blind blanket deletion.",
          },
          expectedOutput: "Images          12      3.2GB   1.1GB",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: prune --volumes بلا نسخ احتياطي",
          en: "Mistake: prune --volumes without backup",
        },
        body: {
          ar: "يمسح بيانات القواعد؛ لا تستخدمه إلا قصدًا ونسخًا.",
          en: "Erases database data; only deliberately with backup.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تثبيت Docker عند كل خطأ",
          en: "Mistake: reinstalling Docker at every error",
        },
        body: {
          ar: "الرسالة تسمي الحل غالبًا؛ شخّص أولًا.",
          en: "Message usually names fix; diagnose first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل امتلاء القرص",
          en: "Mistake: ignoring disk filling",
        },
        body: {
          ar: "df شهريًا قبل أن يموت كل شيء فجأة.",
          en: "Monthly df before everything dies suddenly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اصنع خطأ وأصلحه",
          en: "Exercise: create an error and fix it",
        },
        prompt: {
          ar: "شغّل Nginx على 8080 ثم حاول ثانية بنفس المنفذ والاسم، اقرأ الخطأين، وأصلح بتغيير الاسم والمنفذ الأيسر.",
          en: "Run Nginx on 8080, try a second same port/name, read both errors, fix by changing name and left port.",
        },
        requirements: {
          ar: ["توثيق رسالتي الخطأ وحل كل منهما."],
          en: ["Document both errors and fixes."],
        },
        hint: {
          ar: "غيّر اليسار والاسم فقط.",
          en: "Change left and name only.",
        },
        solution: {
          language: "bash",
          code: "docker run -d --name web1 -p 8080:80 nginx:1.27\ndocker run -d --name web2 -p 8081:80 nginx:1.27\ndocker ps",
          explanation: {
            ar: "حاويتان من صورة واحدة بأبواب وأسماء مختلفة.",
            en: "Two containers one image, different doors/names.",
          },
        },
      },
      {
        title: {
          ar: "تمرين مشروع الوحدة: ثلاث خدمات",
          en: "Exercise unit project: three services",
        },
        prompt: {
          ar: "شغّل Nginx وRedis وPostgreSQL معًا بأسماء واضحة ومنافذ محلية و.env وسياسة إعادة تشغيل، وتحقق بصفحة وPONG وسجل جاهزية، ثم نظّف الميت فقط.",
          en: "Run Nginx, Redis, PostgreSQL together with clear names, local ports, .env, restart policy; verify page, PONG, readiness log; then clean only dead things.",
        },
        requirements: {
          ar: ["ثلاث حاويات Up في ps.", "لا سر في الأوامر ولا منفذ عالمي."],
          en: [
            "Three containers Up in ps.",
            "No secret in commands, no global port.",
          ],
        },
        hint: {
          ar: "اجمع أوامر الدروس السابقة بترتيب.",
          en: "Combine earlier commands in order.",
        },
        solution: {
          language: "bash",
          code: "docker run -d --name sanad-web --restart unless-stopped -p 127.0.0.1:8080:80 nginx:1.27\ndocker run -d --name sanad-cache --restart unless-stopped -p 127.0.0.1:6379:6379 redis:7.4\ndocker run -d --name sanad-db --restart unless-stopped --env-file .env -p 127.0.0.1:5432:5432 postgres:17\ndocker ps",
          explanation: {
            ar: "وحدة كاملة في ثلاثة أوامر: ويب وذاكرة وقاعدة بأمان محلي.",
            en: "Whole unit in three commands: web, cache, database, locally safe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تشخيص مرتب: حالة، سجل، تفاصيل، موارد.",
      "تعارض المنفذ يُحل بتغيير الأيسر.",
      "رسالة الخطأ تسمي الحل إن قُرئت كاملة.",
      "prune بلا حجوم يحذف الميت فقط.",
      "df قبل التنظيف وps بعده دائمًا.",
    ],
    takeawaysEn: [
      "Ordered diagnosis: state, log, details, resources.",
      "Port conflict fixed by changing left.",
      "Error names fix if read fully.",
      "Prune without volumes removes only dead.",
      "df before cleanup, ps after, always.",
    ],
    glossary: [
      {
        term: "Troubleshooting",
        definition: {
          ar: "تشخيص منهجي للأعطال.",
          en: "Systematic fault diagnosis.",
        },
      },
      {
        term: "Prune",
        definition: {
          ar: "تنظيف الميت غير المستخدم.",
          en: "Removing dead unused things.",
        },
      },
      {
        term: "Dangling image",
        definition: {
          ar: "صورة معلّقة بلا وسم.",
          en: "Untagged leftover image.",
        },
      },
      {
        term: "Reclaimable",
        definition: {
          ar: "مساحة قابلة للاسترداد بالتنظيف.",
          en: "Space cleanup can reclaim.",
        },
      },
      {
        term: "Conflict",
        definition: {
          ar: "تعارض منفذ أو اسم محجوز.",
          en: "Busy port or taken name.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: diagnose, then clean safely\ndocker ps -a\ndocker logs --tail 30 sanad-web\ndocker system df",
    quiz: [
      {
        questionAr: "حاوية خرجت فورًا. أول خطوتين؟",
        questionEn: "Container exited instantly. First two steps?",
        optionsAr: [
          "احذف كل شيء وأعد التثبيت",
          "غيّر المنفذ عشوائيًا",
          "ps -a لرمز الخروج ثم logs لسببها",
          "أعد تشغيل الحاسوب",
        ],
        optionsEn: [
          "Delete all, reinstall",
          "Change port randomly",
          "ps -a for exit code then logs for cause",
          "Reboot computer",
        ],
        answer: 2,
        explanationAr: "الحالة والرمز ثم قصة التطبيق في سجلاته.",
        explanationEn: "State/code then app story in logs.",
      },
      {
        questionAr: "port is already allocated عند تشغيل Nginx. الحل؟",
        questionEn: "port is already allocated running Nginx. Fix?",
        optionsAr: [
          "غيّر الرقم الأيمن",
          "احذف الصورة",
          "أوقف المحرك",
          "غيّر الرقم الأيسر لباب حر",
        ],
        optionsEn: [
          "Change right number",
          "Delete image",
          "Stop engine",
          "Change left to a free door",
        ],
        answer: 3,
        explanationAr: "باب حاسوبك مشغول؛ الأيمن ثابت داخل الحاوية.",
        explanationEn: "Your door busy; right fixed inside.",
      },
      {
        questionAr: "تريد تنظيف قرص دون مساس بيانات قاعدة في حجم. الأمر الآمن؟",
        questionEn:
          "Clean disk without touching database volume data. Safe command?",
        optionsAr: [
          "docker system prune بلا خيار حجوم",
          "docker system prune --volumes",
          "حذف مجلد Docker يدويًا",
          "rm -rf /",
        ],
        optionsEn: [
          "docker system prune without volumes flag",
          "docker system prune --volumes",
          "Delete Docker folder manually",
          "rm -rf /",
        ],
        answer: 0,
        explanationAr: "prune العادي لا يمس الحجوم؛ --volumes هو الخطر.",
        explanationEn: "Plain prune spares volumes; --volumes is danger.",
      },
      {
        questionAr: "manifest unknown عند سحب صورة. المعنى؟",
        questionEn: "manifest unknown pulling image. Meaning?",
        optionsAr: [
          "القرص ممتلئ",
          "اسم أو وسم الصورة غير موجود بالمستودع",
          "المنفذ مشغول",
          "الحاوية تعمل",
        ],
        optionsEn: [
          "Disk full",
          "Image name/tag not in registry",
          "Port busy",
          "Container running",
        ],
        answer: 1,
        explanationAr: "صحّح الاسم أو الوسم؛ لا وجود لهذا الإصدار.",
        explanationEn: "Fix name/tag; that version does not exist.",
      },
    ],
  },
];
