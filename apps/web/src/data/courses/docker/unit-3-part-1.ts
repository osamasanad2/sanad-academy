import type { CourseLesson } from "@/data/course-types";

export const dockerUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "registry-push-pull-versioning",
    titleAr:
      "مستودع الصور (Registry): نشر صورتك وسحبها وإصدارات وتراجع (Rollback)",
    titleEn: "Image registry: publishing, pulling, versioning, and rollback",
    summaryAr:
      "تنشر صورتك في Docker Hub أو GitHub Container Registry باسم ووسم إصدار منظم، وتسحبها على خادم آخر، وتدير خصوصية المستودع وتراجعًا آمنًا بوسم سابق أو بصمة.",
    summaryEn:
      "Publish your image to Docker Hub or GitHub Container Registry with organized name/version tag, pull it on another server, manage repository privacy and safe rollback by previous tag or digest.",
    duration: "70 دقيقة",
    source: "https://docs.docker.com/docker-hub/",
    prerequisitesAr: [
      "الوحدتان السابقتان: بناء صور وCompose.",
      "حساب Docker Hub أو GitHub للنشر.",
    ],
    prerequisitesEn: [
      "Previous units: building images, Compose.",
      "Docker Hub or GitHub account to publish.",
    ],
    objectivesAr: [
      "تسمية صورة بمستودع ووسم إصدار منظم.",
      "تسجيل دخول آمن ودفع صورة وسحبها.",
      "اختيار مستودع عام أو خاص بوعي.",
      "تراجع لإصدار سابق بوسم أو بصمة.",
      "حماية حساب مستودع بمصادقة ثنائية ورموز محدودة.",
    ],
    objectivesEn: [
      "Name image with registry and organized version tag.",
      "Log in safely, push and pull image.",
      "Choose public/private repository consciously.",
      "Roll back to previous version by tag/digest.",
      "Protect registry account with 2FA and limited tokens.",
    ],
    explanationAr: [
      "المستودع (Registry) مكتبة صور بعيدة: تدفع (Push) صورتك إليها من حاسوبك وتسحبها (Pull) على خادمك، فتصبح الصورة منتجًا قابلًا للنقل بدل ملف على جهاز واحد. Docker Hub الأشهر العام، وGHCR ملحق بمشاريع GitHub، ومستودعات سحابية خاصة للشركات.",
      "اسم الصورة المنشور عنوان كامل: مستودع/مالك/اسم:وسم كـdocker.io/sanad/shop:1.4.0. وسم إصدار دلالي (Semantic Version) بأرقام رئيسي.فرعي.إصلاح يخبر المستهلك حجم التغيير، ووسم latest وحده في إنتاج يعني لا تعرف ماذا يعمل الآن ولا كيف تتراجع.",
      "عام أم خاص قرار أمني: صورة عامة يراها ويسحبها العالم فلا أسرار ولا شيفرة حساسة فيها أبدًا، وخاصة تحتاج تسجيل دخول للسحب. حتى العامة قد تكشف بنية نظامك وإصدارات مكتباتك لمهاجم يخطط، فانشر بوعي لا افتراضيًا.",
      "التراجع (Rollback) نشر وسم سابق معروف السلامة بدل إصلاح مذعور في إنتاج مكسور: غيّر وسم الخدمة لـ1.3.2 وأعد التشغيل، ثم حقق بهدوء. إصدارات مرقمة محفوظة بالمستودع تجعل التراجع دقائق لا كارثة، وبصمة تثبته حرفيًا عند التدقيق.",
    ],
    explanationEn: [
      "A registry is a remote image library: push your image from your computer, pull it on your server, making image a portable product instead of file on one machine. Docker Hub is famous public one, GHCR attaches to GitHub projects, private cloud registries serve companies.",
      "Published image name is full address: registry/owner/name:tag like docker.io/sanad/shop:1.4.0. Semantic version major.minor.patch tells consumer change size; latest alone in production means you do not know what runs now nor how to roll back.",
      "Public vs private is security decision: public image world sees/pulls, so never secrets/sensitive code in it; private needs login to pull. Even public reveals system structure/library versions to planning attacker; publish consciously, not by default.",
      "Rollback is deploying previous known-good tag instead of panicked fixing in broken production: change service tag to 1.3.2, restart, then investigate calmly. Numbered versions kept in registry make rollback minutes not disaster; digest pins it literally for audit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — وسم عنوان كامل",
          en: "Start here: easy example first — full address tag",
        },
        paragraphs: {
          ar: [
            "صورتك المحلية sanad-app:2.0 تحتاج عنوانًا منشورًا باسم حسابك. وسم جديد يشير للصورة نفسها دون نسخها، ثم دفع بعد تسجيل دخول.",
          ],
          en: [
            "Your local sanad-app:2.0 needs published address with your account name. New tag points to same image without copying, then push after login.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker tag sanad-app:2.0 sanad/shop:1.0.0\ndocker login\ndocker push sanad/shop:1.0.0",
          explanation: {
            ar: "سطرًا سطرًا: (1) tag يضيف اسمًا منشورًا sanad/shop بوسم إصدار 1.0.0 لنفس الصورة؛ استبدل sanad باسم حسابك الحقيقي. (2) login يسجل دخولك تفاعليًا بكلمة أو رمز وصول، لا تكتبها في أمر محفوظ. (3) push يرفع الطبقات غير الموجودة بالمستودع فقط. جرّب: ادفع مرة ثانية ولاحظ طبقات موجودة أصلًا فلا رفع مكرر.",
            en: "Line by line: (1) tag adds published name sanad/shop version 1.0.0 to same image; replace sanad with your real account. (2) login interactively with password/access token, never written in saved command. (3) push uploads only layers not already in registry. Try: push again; layers already exist, no repeated upload.",
          },
          expectedOutput:
            "1.0.0: digest: sha256:abc123... size: 856\n# pushed to docker.io/sanad/shop:1.0.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: استبدل اسم الحساب",
            en: "Note: replace account name",
          },
          body: {
            ar: "sanad في المثال اسم توضيحي؛ استخدم اسم حسابك في Docker Hub أو مسار ghcr.io/حسابك/مشروعك.",
            en: "sanad in example is illustrative; use your Docker Hub account or ghcr.io/your-account/your-project path.",
          },
        },
      },
      {
        title: {
          ar: "اسحب وشغّل على جهاز آخر",
          en: "Pull and run on another machine",
        },
        paragraphs: {
          ar: [
            "على خادمك أو حاسوب زميل: سحب بالوسم المحدد وتشغيل بنفس منفذ محلي أو عام مقصود. الصورة نفسها حرفيًا ببصمتها أينما سُحبت.",
          ],
          en: [
            "On your server or colleague computer: pull specific tag, run with local or deliberately public port. Same image literally by digest wherever pulled.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker pull sanad/shop:1.0.0\ndocker run -d --name shop --restart unless-stopped -p 127.0.0.1:8000:8000 sanad/shop:1.0.0\ncurl http://localhost:8000",
          explanation: {
            ar: "سطرًا سطرًا: (1) pull يسحب إصدار 1.0.0 المحدد لا latest المتحرك. (2) run يشغّله خلفية باسم وسياسة إعادة ومنفذ محلي. (3) curl يتحقق الصفحة. جرّب: docker images --digests وقارن البصمة ببصمة الدفع؛ تطابقها إثبات نفس المنتج.",
            en: "Line by line: (1) pull fetches specific 1.0.0 not moving latest. (2) run starts detached, named, restart policy, local port. (3) curl verifies page. Try: docker images --digests compare digest with push digest; match proves same product.",
          },
          expectedOutput:
            "Status: Downloaded newer image for sanad/shop:1.0.0\n<h1>Hello from my container</h1>",
        },
        table: {
          title: {
            ar: "قرار: أي مستودع وخصوصية؟",
            en: "Decision: which registry and privacy?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مشروع مفتوح تعليمي",
                "Docker Hub عام",
                "اكتشاف وسحب حر",
              ],
              cellsEn: [
                "Open educational project",
                "Public Docker Hub",
                "Discovery, free pull",
              ],
            },
            {
              cellsAr: [
                "مشروع GitHub فريق",
                "GHCR خاص أو عام بقصد",
                "صلاحيات مرتبطة بالمستودع",
              ],
              cellsEn: [
                "Team GitHub project",
                "GHCR private/public deliberately",
                "Permissions tied to repo",
              ],
            },
            {
              cellsAr: [
                "منتج شركة حساس",
                "مستودع سحابي خاص",
                "تحكم وتدقيق وشبكة",
              ],
              cellsEn: [
                "Sensitive company product",
                "Private cloud registry",
                "Control, audit, network",
              ],
            },
            {
              cellsAr: [
                "صورة فيها أسرار",
                "لا تنشر أصلًا؛ أعد بناء نظيفة",
                "النشر يفضح للأبد",
              ],
              cellsEn: [
                "Image with secrets",
                "Never publish; rebuild clean",
                "Publishing exposes forever",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: رمز وصول محدود ومصادقة ثنائية",
            en: "Security: limited access token and 2FA",
          },
          body: {
            ar: "حساب مستودع مخترق ينشر صورة خبيثة باسمك؛ فعّل مصادقة ثنائية واستخدم رمزًا محدود الصلاحية قابلًا للإلغاء.",
            en: "Compromised registry account publishes malicious image in your name; enable 2FA, use limited revocable token.",
          },
        },
      },
      {
        title: {
          ar: "تراجع منظم عند كسر إصدار",
          en: "Organized rollback when a release breaks",
        },
        paragraphs: {
          ar: [
            "إصدار 1.1.0 كسر المتجر؟ لا تصلح مذعورًا على إنتاج: أعد نشر 1.0.0 المعروف، تحقق، ثم حقق في بيئة هادئة. تراجع مدروس مهارة إنتاج أولى.",
          ],
          en: [
            "Release 1.1.0 broke store? Do not panic-fix production: redeploy known 1.0.0, verify, investigate calmly. Considered rollback is first production skill.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker pull sanad/shop:1.0.0\ndocker rm -f shop\ndocker run -d --name shop --restart unless-stopped -p 127.0.0.1:8000:8000 sanad/shop:1.0.0\ncurl -f http://localhost:8000",
          explanation: {
            ar: "سطرًا سطرًا: (1) سحب الإصدار السابق المعروف السلامة. (2) حذف الحاوية المكسورة قسرًا. (3) تشغيل السابق بنفس الاسم والمنفذ والسياسة. (4) curl -f يفشل بصوت عالٍ إن الصفحة خطأ، تحقق تراجع ناجح. جرّب كتابة أمر تراجعك في README قبل أي نشر؛ وقت الحادث لا وقت تأليف.",
            en: "Line by line: (1) pull previous known-good release. (2) force-remove broken container. (3) run previous same name/port/policy. (4) curl -f fails loudly if page errors, verifying rollback. Try writing rollback command in README before any deploy; incident time is not authoring time.",
          },
          expectedOutput:
            "<h1>Hello from my container</h1>\n# rollback verified",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا تعيد استخدام وسم إصدار",
            en: "Tip: never reuse a version tag",
          },
          body: {
            ar: "1.0.0 يجب أن يعني صورة واحدة للأبد؛ إصلاح جديد إصدار جديد 1.0.1 وإلا انهار معنى التراجع والتدقيق.",
            en: "1.0.0 must mean one image forever; new fix is new version 1.0.1 or rollback/audit meaning collapses.",
          },
        },
      },
      {
        title: {
          ar: "وسم إصدار ثابت وبصمة وتراجع بصورة سابقة",
          en: "Fixed version tag, digest, and rollback to a previous image",
        },
        paragraphs: {
          ar: [
            "مستودع صور Registry يخزن صورًا مبنية لتسحبها خوادم وفريق، بوسوم إصدار وبصمات محتوى. نشر بوسم دلالي أو رقم بناء أو بصمة Git يربط صورة بكودها، وlatest مؤشر متحرك لا مرجع إنتاج. في الكود وسم ودفع وسحب بإصدار؛ تراجع إعادة نشر وسم سابق معروف سلامته لا إعادة بناء تحت ضغط. ومستودع خاص بصلاحيات سحب إنتاج ودفع CI فقط.",
            "وفحص ثغرات صورة قبل دفع أو عند بوابة نشر، وتوقيع صور ومصدر بناء لثقة سلسلة إمداد. وتنظيف وسوم قديمة بسياسة احتفاظ تبقي تراجعًا معقولًا. وسحب صورة ببصمة يضمن محتوى مطابقًا ولو أعيد وسم. إصدارات صور منضبطة تجعل نشرًا وتراجعًا وتدقيقًا عمليات دقائق موثقة لا مغامرات بناء على خادم إنتاج.",
          ],
          en: [
            "An image registry stores built images for servers and team to pull, with version tags and content digests. Publishing with a semantic tag, build number, or Git hash links an image to its code, and latest is a moving pointer, not a production reference. In the code, tagging, pushing, and pulling by version; rollback is redeploying a previous tag known sound, not rebuilding under pressure. A private registry with pull permissions for production and push for CI only.",
            "Scanning image vulnerabilities before push or at a deployment gate, and signing images and build provenance for supply-chain trust. Cleaning old tags with a retention policy keeping reasonable rollback. Pulling an image by digest guarantees identical content even if retagged. Disciplined image versions make deployment, rollback, and audit documented minutes-long operations, not build adventures on a production server.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker build -t registry.example.com/store:1.4.2 .\ndocker push registry.example.com/store:1.4.2\n# production pulls the exact version\ndocker pull registry.example.com/store:1.4.2\n# rollback: redeploy previous known-good tag\ndocker pull registry.example.com/store:1.4.1",
          explanation: {
            ar: "دفع وسحب بوسم إصدار ثابت يربط صورة بكودها، وتراجع بنشر وسم سابق سليم بلا إعادة بناء مضغوطة.",
            en: "Pushing and pulling by a fixed version tag links an image to its code, and rollback deploys a previous sound tag without pressured rebuilding.",
          },
          expectedOutput: "pushed store:1.4.2; rollback target store:1.4.1",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: latest وحده في إنتاج",
          en: "Mistake: latest alone in production",
        },
        body: {
          ar: "لا تعرف العامل ولا التراجع؛ وسم إصدار محدد.",
          en: "Unknown running/rollback; specific version tag.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر صورة بأسرار عامة",
          en: "Mistake: publishing secret-bearing image publicly",
        },
        body: {
          ar: "العالم يسحب ويفحص طبقاتها؛ أعد بناء نظيفة وبدّل أسرار.",
          en: "World pulls/inspects layers; rebuild clean, rotate secrets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة استخدام وسم إصدار لصورة مختلفة",
          en: "Mistake: reusing version tag for different image",
        },
        body: {
          ar: "يكسر تراجعًا وتدقيقًا؛ إصدار جديد لكل تغيير.",
          en: "Breaks rollback/audit; new version each change.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: انشر واسحب", en: "Exercise: publish and pull" },
        prompt: {
          ar: "وسم صورتك باسم حسابك وإصدار 1.0.0 وادفعها، احذفها محليًا، اسحبها وشغّلها وتحقق ببصمة.",
          en: "Tag image with your account version 1.0.0, push, remove locally, pull/run, verify digest.",
        },
        requirements: {
          ar: ["بصمة دفع وسحب متطابقة."],
          en: ["Push/pull digests match."],
        },
        hint: {
          ar: "docker images --digests للمقارنة.",
          en: "docker images --digests to compare.",
        },
        solution: {
          language: "bash",
          code: "docker tag sanad-app:2.0 YOURNAME/shop:1.0.0\ndocker push YOURNAME/shop:1.0.0\ndocker rmi YOURNAME/shop:1.0.0\ndocker pull YOURNAME/shop:1.0.0",
          explanation: {
            ar: "منتج سافر لمستودع وعاد حرفيًا ببصمته.",
            en: "Product traveled to registry, returned literally by digest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تراجع مكتوبة",
          en: "Exercise: written rollback plan",
        },
        prompt: {
          ar: "اكتب في README مشروعك: إصدار حالي وسابق وأمر تراجع وتحقق، قبل نشر إصدار جديد.",
          en: "Write in project README: current/previous version, rollback command, verification, before new release.",
        },
        requirements: {
          ar: ["أمر واحد قابل للنسخ وقت حادث."],
          en: ["One copyable command at incident time."],
        },
        hint: {
          ar: "وقت الحادث تنفيذ لا تأليف.",
          en: "Incident time is execution, not authoring.",
        },
        solution: {
          language: "text",
          code: "Current: shop:1.1.0  Previous known-good: shop:1.0.0\nRollback: docker rm -f shop && docker run -d --name shop -p 127.0.0.1:8000:8000 YOURNAME/shop:1.0.0\nVerify: curl -f http://localhost:8000",
          explanation: {
            ar: "خطة مكتوبة قبل الحاجة تنقذ دقائق ثمينة.",
            en: "Plan written before need saves precious minutes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المستودع مكتبة صور تدفع وتسحب منها.",
      "وسم إصدار دلالي لا latest وحده إنتاجيًا.",
      "عام قرار أمني وخاص للمنتجات الحساسة.",
      "تراجع لوسم سابق معروف قبل إصلاح مذعور.",
      "حساب مستودع بمصادقة ثنائية ورمز محدود.",
    ],
    takeawaysEn: [
      "Registry is image library to push/pull.",
      "Semantic version tag, not latest alone in production.",
      "Public is security decision; private for sensitive.",
      "Rollback to known tag before panic fixing.",
      "Registry account with 2FA, limited token.",
    ],
    glossary: [
      {
        term: "Registry",
        definition: { ar: "مستودع صور بعيد.", en: "Remote image library." },
      },
      {
        term: "Push",
        definition: {
          ar: "دفع صورة لمستودع.",
          en: "Upload image to registry.",
        },
      },
      {
        term: "Pull",
        definition: {
          ar: "سحب صورة من مستودع.",
          en: "Download image from registry.",
        },
      },
      {
        term: "Semantic version",
        definition: {
          ar: "إصدار رئيسي.فرعي.إصلاح.",
          en: "Major.minor.patch version.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "تراجع لإصدار سابق معروف.",
          en: "Return to previous known release.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: publish your image\ndocker tag sanad-app:2.0 YOURNAME/shop:1.0.0\ndocker push YOURNAME/shop:1.0.0",
    quiz: [
      {
        questionAr:
          "إصدار جديد كسر الإنتاج والمستخدمون ينتظرون. أول إجراء مهني؟",
        questionEn:
          "New release broke production, users waiting. First professional action?",
        optionsAr: [
          "إصلاح مذعور مباشرة",
          "حذف المستودع",
          "تراجع لوسم سابق معروف ثم تحقيق هادئ",
          "تغيير منفذ",
        ],
        optionsEn: [
          "Panic-fix directly",
          "Delete registry",
          "Rollback to known tag, then calm investigation",
          "Change port",
        ],
        answer: 2,
        explanationAr: "استعد الخدمة أولًا ثم حقق.",
        explanationEn: "Restore service first, then investigate.",
      },
      {
        questionAr: "صورة عامة فيها مفتاح API مخبوز. الحكم؟",
        questionEn: "Public image with baked API key. Verdict?",
        optionsAr: [
          "آمنة إن الوسم غامض",
          "احذف الوسم فقط",
          "غيّر الاسم",
          "مفضوحة للعالم؛ بدّل المفتاح وأعد بناء نظيفة",
        ],
        optionsEn: [
          "Safe if tag obscure",
          "Delete tag only",
          "Rename",
          "Exposed to world; rotate key, rebuild clean",
        ],
        answer: 3,
        explanationAr: "الطبقات تُفحص؛ السر المسرب يُبدّل.",
        explanationEn: "Layers inspected; leaked secret rotated.",
      },
      {
        questionAr: "أعدت استخدام وسم 1.0.0 لصورة مختلفة. الضرر؟",
        questionEn: "Reused tag 1.0.0 for different image. Harm?",
        optionsAr: [
          "معنى الإصدار والتراجع والتدقيق انهار",
          "لا ضرر",
          "حجم أكبر",
          "منفذ مشغول",
        ],
        optionsEn: [
          "Version/rollback/audit meaning collapsed",
          "No harm",
          "Larger size",
          "Port busy",
        ],
        answer: 0,
        explanationAr: "إصدار يعني صورة واحدة للأبد.",
        explanationEn: "Version means one image forever.",
      },
      {
        questionAr: "حساب مستودعك بلا مصادقة ثنائية ورمز كامل. الخطر؟",
        questionEn: "Registry account no 2FA, full token. Danger?",
        optionsAr: [
          "بطء دفع",
          "اختراق ينشر خبيثًا باسمك",
          "وسم طويل",
          "حجم صورة",
        ],
        optionsEn: [
          "Slow push",
          "Compromise publishes malicious in your name",
          "Long tag",
          "Image size",
        ],
        answer: 1,
        explanationAr: "سلسلة إمدادك تبدأ بحسابك.",
        explanationEn: "Supply chain starts with your account.",
      },
    ],
  },
  {
    slug: "container-security-hardening",
    titleAr: "أمن الحاويات (Container Security): أقل امتياز وفحص ثغرات وأسرار",
    titleEn:
      "Container security: least privilege, vulnerability scanning, secrets",
    summaryAr:
      "تحصّن حاوياتك عمليًا: مستخدم غير جذري، نظام ملفات قراءة فقط، إسقاط قدرات، منع تصعيد امتياز، فحص ثغرات الصورة، تحديث أساس، وأسرار لا تُخبز أبدًا.",
    summaryEn:
      "Harden containers practically: non-root user, read-only filesystem, dropped capabilities, no privilege escalation, image vulnerability scanning, base updates, secrets never baked.",
    duration: "80 دقيقة",
    source: "https://docs.docker.com/engine/security/",
    prerequisitesAr: ["الدروس السابقة: بناء متعدد المراحل ونشر مستودع."],
    prerequisitesEn: ["Previous: multi-stage build, registry publishing."],
    objectivesAr: [
      "تشغيل حاوية غير جذرية قراءة فقط بقدرات مسقطة.",
      "فحص صورة بحثًا عن ثغرات وقراءة تقرير.",
      "تحديث صورة أساس وإعادة بناء واختبار.",
      "إدارة أسرار وقت تشغيل بلا خبز بالصورة.",
      "تدقيق إعدادات حاوية عاملة أمنيًا.",
    ],
    objectivesEn: [
      "Run non-root read-only container with dropped capabilities.",
      "Scan image for vulnerabilities, read report.",
      "Update base image, rebuild, test.",
      "Manage runtime secrets without baking.",
      "Audit running container settings securely.",
    ],
    explanationAr: [
      "أقل امتياز (Least Privilege) مبدأ الأمن الأول: امنح الحاوية ما تحتاجه فقط. مستخدم عادي لا جذري، وقدرات نواة مسقطة كلها ثم أضف اللازم، ومنع تصعيد امتياز، ونظام ملفات قراءة فقط مع مجلد مؤقت صغير للكتابة الضرورية. كل قيد يضيّق ما يستطيع مخترق فعله.",
      "قدرات Linux (Capabilities) تقسيم صلاحيات الجذري لقطع: ربط منفذ منخفض، تغيير شبكة، تحميل وحدات نواة. حاوية ويب عادية لا تحتاج أيًا منها تقريبًا؛ --cap-drop ALL نقطة بدء آمنة، و--privileged عكسها تمامًا: صلاحيات شبه كاملة على المضيف لا تُستخدم إلا لسبب موثق نادر.",
      "فحص الثغرات (Vulnerability Scan) يقارن مكتبات صورتك بقواعد ثغرات معروفة ويعرض خطورتها وإصلاحها المتاح. فحص بلا تحديث أساس وإعادة بناء دورية تقرير يُنسى؛ الأمن عملية تحديث مستمرة لا صورة تُبنى مرة وتُعبد للأبد.",
      "مقبس Docker (Docker Socket) /var/run/docker.sock مفتاح مملكة المضيف: من يصل إليه يتحكم بكل الحاويات ويهرب للمضيف. لا تربطه داخل حاوية تطبيق عادية أبدًا مهما بدا مريحًا لأداة مراقبة؛ بدائل محدودة الصلاحية أو وكيل مقيد عند الحاجة الحقيقية.",
    ],
    explanationEn: [
      "Least privilege is security's first principle: grant container only what it needs. Ordinary non-root user, all kernel capabilities dropped then add necessary, no privilege escalation, read-only filesystem with small temp folder for necessary writes. Each restriction narrows what an intruder can do.",
      "Linux capabilities split root powers into pieces: bind low port, change network, load kernel modules. Ordinary web container needs almost none; --cap-drop ALL is safe start, --privileged its opposite: near-full host powers, only for rare documented reason.",
      "Vulnerability scanning compares image libraries against known vulnerability databases, showing severity and available fix. Scan without base updates and periodic rebuilds is forgotten report; security is continuous update process, not image built once worshipped forever.",
      "Docker socket /var/run/docker.sock is host kingdom key: whoever reaches it controls all containers and escapes to host. Never mount it into ordinary app container however convenient for monitoring tool; limited alternatives or restricted proxy when truly needed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حاوية مقيدة تعمل",
          en: "Start here: easy example first — a restricted container that works",
        },
        paragraphs: {
          ar: [
            "شغّل تطبيقك بأقصى قيود معقولة وتحقق أنه يعمل؛ أمن لا يكسر الخدمة هو الهدف، وكل قيد يُختبر لا يُفترض.",
          ],
          en: [
            "Run your app with maximum reasonable restrictions and verify it works; security not breaking service is goal, each restriction tested not assumed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker run -d --name shop-hardened \\\n  --user nobody --read-only --tmpfs /tmp \\\n  --cap-drop ALL --security-opt no-new-privileges \\\n  -p 127.0.0.1:8000:8000 sanad/shop:1.0.0\ncurl -f http://localhost:8000",
          explanation: {
            ar: "سطرًا سطرًا: (1) تشغيل خلفية باسم يعلن التحصين. (2) مستخدم nobody عادي، نظام ملفات قراءة فقط، ومجلد /tmp مؤقت قابل كتابة للضرورة. (3) إسقاط كل قدرات نواة ومنع تصعيد امتياز. (4) منفذ محلي وصورة مثبتة. (5) curl -f يتحقق الخدمة تعمل رغم القيود. جرّب: docker exec shop-hardened id ولاحظ مستخدمًا غير جذري، وحاول كتابة ملف بجذر الصورة وستُرفض.",
            en: "Line by line: (1) detached run, name declaring hardening. (2) nobody ordinary user, read-only filesystem, /tmp writable temp for necessity. (3) drop all kernel capabilities, no privilege escalation. (4) local port, pinned image. (5) curl -f verifies service works despite restrictions. Try: docker exec shop-hardened id shows non-root; try writing at image root, refused.",
          },
          expectedOutput:
            "<h1>Hello from my container</h1>\n# hardened and working",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قيود تُختبر لا تُنسخ عمياء",
            en: "Note: restrictions tested, not blindly copied",
          },
          body: {
            ar: "تطبيق يحتاج كتابة دائمة يحتاج حجمًا لمجلد بياناته مع قراءة فقط لبقيته؛ صمّم القيد حول حاجة حقيقية.",
            en: "App needing permanent writes needs volume for data folder with read-only rest; design restriction around real need.",
          },
        },
      },
      {
        title: {
          ar: "افحص ثغرات صورتك وحدّث أساسها",
          en: "Scan your image and update its base",
        },
        paragraphs: {
          ar: [
            "فحص Docker Scout أو أداة فريقك يعرض ثغرات بمكتبات الأساس وخطورتها. حدّث الأساس لإصدار مصحح وأعد البناء والاختبار والدفع بإصدار جديد.",
          ],
          en: [
            "Docker Scout or your team scanner shows base library vulnerabilities and severity. Update base to patched version, rebuild, test, push new version.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker scout cves sanad/shop:1.0.0\n# update base in Dockerfile, then:\ndocker build -t sanad/shop:1.0.1 .\ndocker scout cves sanad/shop:1.0.1",
          explanation: {
            ar: "سطرًا سطرًا: (1) scout cves يفحص صورتك ويعرض ثغرات معروفة بخطورة وحزم متأثرة. (2) تعليق: حدّث سطر FROM لإصدار أساس أحدث مصحح. (3) إعادة بناء بوسم إصلاح جديد 1.0.1 لا إعادة استخدام قديم. (4) فحص جديد يقارن انخفاض الثغرات. جرّب جدولة فحص أسبوعي؛ ثغرة الغد لا يعرفها فحص اليوم.",
            en: "Line by line: (1) scout cves scans image, shows known vulnerabilities severity/affected packages. (2) comment: update FROM to newer patched base. (3) rebuild with new patch tag 1.0.1, never reuse old. (4) rescan compares vulnerability reduction. Try weekly scan schedule; tomorrow's vulnerability unknown to today's scan.",
          },
          expectedOutput:
            "2 vulnerabilities found in 1 package\n  CRITICAL CVE-.... fixed in newer base\n0 critical vulnerabilities in sanad/shop:1.0.1",
        },
        table: {
          title: {
            ar: "قرار: أي قيد أمني أولًا؟",
            en: "Decision: which security restriction first?",
          },
          headers: {
            ar: ["الخطر", "القيد", "الأثر"],
            en: ["Risk", "Restriction", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "اختراق بصلاحيات جذري",
                "USER غير جذري",
                "امتياز أدنى داخل صندوق",
              ],
              cellsEn: [
                "Compromise with root powers",
                "Non-root USER",
                "Lowest privilege in box",
              ],
            },
            {
              cellsAr: [
                "عبث بملفات التطبيق",
                "--read-only + tmpfs",
                "كتابة ضرورية فقط",
              ],
              cellsEn: [
                "Tampering app files",
                "--read-only + tmpfs",
                "Necessary writes only",
              ],
            },
            {
              cellsAr: ["قدرات نواة زائدة", "--cap-drop ALL", "سطح هروب أضيق"],
              cellsEn: [
                "Excess kernel capabilities",
                "--cap-drop ALL",
                "Narrower escape surface",
              ],
            },
            {
              cellsAr: [
                "ثغرات مكتبات قديمة",
                "فحص وتحديث أساس دوري",
                "إصلاحات تصل إنتاجك",
              ],
              cellsEn: [
                "Old library vulnerabilities",
                "Scan + periodic base update",
                "Fixes reach production",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: --privileged ليس حل صلاحيات",
            en: "Warning: --privileged is not permission fix",
          },
          body: {
            ar: "حاوية لا تعمل بصلاحيات فتمنحها privileged؟ فتحت المضيف كله؛ شخّص القدرة الواحدة اللازمة بدل المفتاح العام.",
            en: "Container fails permissions so grant privileged? You opened whole host; diagnose single needed capability instead of master key.",
          },
        },
      },
      {
        title: {
          ar: "أسرار وقت تشغيل وتدقيق عامل",
          en: "Runtime secrets and running audit",
        },
        paragraphs: {
          ar: [
            "سر يصل حاوية وقت تشغيلها من مدير أسرار أو ملف مقيد، لا صورة ولا وصف مرفوع. ودقّق حاوية عاملة: مستخدمها وقدراتها وروابطها الخطرة كالمقبس.",
          ],
          en: [
            "Secret reaches container at runtime from secret manager or restricted file, not image or pushed description. Audit running container: user, capabilities, dangerous mounts like socket.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker inspect -f 'user={{.Config.User}} readonly={{.HostConfig.ReadonlyRootfs}} privileged={{.HostConfig.Privileged}}' shop-hardened\ndocker inspect -f '{{json .Mounts}}' shop-hardened",
          explanation: {
            ar: "سطرًا سطرًا: (1) inspect بقالب يطبع مستخدم الحاوية وقراءة نظامها ووضع privileged؛ تريد مستخدمًا عاديًا وtrue وfalse. (2) يعرض روابط التخزين لترى غياب مقبس Docker وأي ربط حساس. جرّب على حاوية قديمة غير محصنة وقارن؛ الفرق درس بذاته.",
            en: "Line by line: (1) inspect template prints user, read-only root, privileged mode; want ordinary user, true, false. (2) shows storage mounts to see absence of Docker socket/sensitive mounts. Try on old unhardened container and compare; difference is lesson itself.",
          },
          expectedOutput: "user=nobody readonly=true privileged=false\n[]",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: مقبس Docker مفتاح مملكة",
            en: "Security: Docker socket is kingdom key",
          },
          body: {
            ar: "ربط /var/run/docker.sock داخل تطبيق عادي يسلم المضيف لمخترقه؛ ارفضه في مراجعة أي إعداد.",
            en: "Mounting /var/run/docker.sock into ordinary app hands host to its intruder; reject it in any config review.",
          },
        },
      },
      {
        title: {
          ar: "مستخدم غير جذر وقاعدة صغيرة وفحص ثغرات دوري",
          en: "Non-root user, small base, and periodic vulnerability scanning",
        },
        paragraphs: {
          ar: [
            "أمن حاوية طبقات: قاعدة رسمية صغيرة محدثة، ومستخدم غير جذر، ونظام ملفات للقراءة فقط مع مجلدات مؤقتة محددة، وقدرات لينكس دنيا، ولا امتياز واسع إلا ضرورة موثقة. في الكود تشغيل مقيد وفحص ثغرات؛ حاوية مخترقة بلا جذر وبلا كتابة واسعة ضررها محصور. وأسرار لا في صورة ولا متغيرات ظاهرة بفحص، بل أسرار مدارة وملفات صلاحيات ضيقة.",
            "وفحص ثغرات صورة واعتماديات ببوابة نشر وتحديث قاعدة دوري يعيد بناء صور بلا تغيير كود. ومنافذ دنيا وشبكات معزولة وحدود موارد ضد إساءة. وسجل وتدقيق دفع صور ونشرها. حاوية ليست آلة افتراضية بعزل نواة كامل؛ أحمال غير موثوقة تحتاج عزلًا أقوى. أمن حاويات عادة بناء وتشغيل يومية لا فحص سنوي مفاجئ.",
          ],
          en: [
            "Container security in layers: a small updated official base, a non-root user, a read-only filesystem with specific temporary folders, minimal Linux capabilities, and no broad privilege except documented necessity. In the code, restricted running and vulnerability scanning; a compromised container without root and without broad writing has contained damage. Secrets not in the image or visible variables by inspection, but managed secrets and narrow-permission files.",
            "Scanning image and dependency vulnerabilities at a deployment gate and periodic base updates rebuilding images without code change. Minimal ports, isolated networks, and resource limits against abuse. Logging and auditing image pushes and deployments. A container is not a virtual machine with full kernel isolation; untrusted workloads need stronger isolation. Container security is a daily build-and-run habit, not a surprising annual scan.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker run -d --name app \\\n  --user nobody \\\n  --read-only --tmpfs /tmp \\\n  --cap-drop ALL \\\n  --security-opt no-new-privileges \\\n  -p 8000:8000 store:1.4.2\n# scan image vulnerabilities before production\ndocker scout cves store:1.4.2",
          explanation: {
            ar: "تشغيل بمستخدم غير جذر وقراءة فقط وإسقاط قدرات وفحص ثغرات يحصر ضرر اختراق حاوية.",
            en: "Running as non-root, read-only, dropping capabilities, and scanning vulnerabilities contains container-compromise damage.",
          },
          expectedOutput: "app running restricted; vulnerability scan reported",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل إنتاج كجذري افتراضيًا",
          en: "Mistake: production as root by default",
        },
        body: {
          ar: "USER غير جذري في الصورة والتشغيل.",
          en: "Non-root USER in image and runtime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: --privileged لحل خطأ صلاحية",
          en: "Mistake: --privileged to fix permission error",
        },
        body: {
          ar: "شخّص قدرة واحدة لازمة بدل فتح المضيف.",
          en: "Diagnose one needed capability, not open host.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص ثغرات مرة ونسيان تحديث",
          en: "Mistake: scan once, forget updates",
        },
        body: {
          ar: "أساس يحدث دوريًا وإعادة بناء وفحص.",
          en: "Base updated periodically, rebuild, rescan.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: حصّن واختبر", en: "Exercise: harden and test" },
        prompt: {
          ar: "شغّل صورتك غير جذرية قراءة فقط بقدرات مسقطة ومنع تصعيد، وتحقق بصفحة وid ومحاولة كتابة مرفوضة.",
          en: "Run image non-root read-only dropped caps no-new-privileges; verify page, id, refused write attempt.",
        },
        requirements: {
          ar: ["خدمة تعمل رغم القيود.", "كتابة جذر مرفوضة."],
          en: ["Service works despite restrictions.", "Root write refused."],
        },
        hint: {
          ar: "--tmpfs /tmp للكتابة الضرورية.",
          en: "--tmpfs /tmp for necessary writes.",
        },
        solution: {
          language: "bash",
          code: "docker run -d --name shop-hardened --user nobody --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges -p 127.0.0.1:8000:8000 sanad/shop:1.0.0\ncurl -f http://localhost:8000\ndocker exec shop-hardened id",
          explanation: {
            ar: "قيود قصوى وخدمة حية: أمن عملي لا نظري.",
            en: "Maximum restrictions, live service: practical security.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق إعداد خطير",
          en: "Exercise: audit dangerous config",
        },
        prompt: {
          ar: "إعداد فيه privileged وربط مقبس Docker ومستخدم جذري ومنفذ قاعدة عالمي. عدّد المخاطر وإصلاح كل منها.",
          en: "Config has privileged, Docker socket mount, root user, global database port. List risks and fix each.",
        },
        requirements: {
          ar: ["أربعة مخاطر بأربعة إصلاحات."],
          en: ["Four risks, four fixes."],
        },
        hint: { ar: "أقل امتياز في كل سطر.", en: "Least privilege each line." },
        solution: {
          language: "text",
          code: "privileged -> remove, cap-drop ALL\nsocket mount -> remove entirely\nroot -> USER nobody\nglobal DB port -> unpublished internal name or 127.0.0.1",
          explanation: {
            ar: "كل خطر يقابله قيد محدد لا أمنية عامة.",
            en: "Each risk meets specific restriction, not general wish.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أقل امتياز: مستخدم وقدرات وكتابة بقدر الحاجة.",
      "--privileged فتح مضيف لا حل صلاحيات.",
      "فحص ثغرات بلا تحديث أساس تقرير منسي.",
      "أسرار وقت تشغيل لا خبز بالصورة.",
      "مقبس Docker لا يدخل تطبيقًا عاديًا أبدًا.",
    ],
    takeawaysEn: [
      "Least privilege: user/caps/writes as needed.",
      "--privileged opens host, not permission fix.",
      "Scan without base update is forgotten report.",
      "Runtime secrets, never baked.",
      "Docker socket never enters ordinary app.",
    ],
    glossary: [
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز لازم فقط.",
          en: "Only necessary privilege.",
        },
      },
      {
        term: "Capability",
        definition: {
          ar: "قطعة صلاحية نواة Linux.",
          en: "Piece of Linux kernel power.",
        },
      },
      {
        term: "Read-only rootfs",
        definition: {
          ar: "نظام ملفات صورة قراءة فقط.",
          en: "Image filesystem read-only.",
        },
      },
      {
        term: "Vulnerability scan",
        definition: {
          ar: "فحص ثغرات معروفة بالمكتبات.",
          en: "Known library vulnerability check.",
        },
      },
      {
        term: "Docker socket",
        definition: {
          ar: "مقبس تحكم كامل بالمضيف.",
          en: "Full host control socket.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: hardened run\ndocker run -d --name shop-hardened --user nobody --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges -p 127.0.0.1:8000:8000 sanad/shop:1.0.0",
    quiz: [
      {
        questionAr: "حاوية تحتاج صلاحية واحدة فمنحها فريق --privileged. الحكم؟",
        questionEn:
          "Container needs one permission, team grants --privileged. Verdict?",
        optionsAr: [
          "ممتاز",
          "أسرع فقط",
          "يصغر الصورة",
          "فتح مضيف كامل؛ شخّص القدرة الواحدة",
        ],
        optionsEn: [
          "Excellent",
          "Only faster",
          "Shrinks image",
          "Opened whole host; diagnose single capability",
        ],
        answer: 3,
        explanationAr: "أقل امتياز لا مفتاح عام.",
        explanationEn: "Least privilege, not master key.",
      },
      {
        questionAr: "أداة مراقبة تطلب ربط مقبس Docker داخل تطبيقك. ردك؟",
        questionEn:
          "Monitoring tool asks Docker socket mount in your app. Reply?",
        optionsAr: [
          "ارفض؛ مقبس تحكم كامل بالمضيف",
          "وافق فورًا",
          "اربطه قراءة فقط بأمان تام",
          "غيّر الاسم",
        ],
        optionsEn: [
          "Refuse; socket is full host control",
          "Approve instantly",
          "Mount read-only totally safe",
          "Rename",
        ],
        answer: 0,
        explanationAr: "من يصل المقبس يهرب للمضيف.",
        explanationEn: "Socket access escapes to host.",
      },
      {
        questionAr: "فحص ثغرات نظيف قبل سنة وصورة لم تحدث. موقفك؟",
        questionEn: "Clean scan a year ago, image never updated. Stance?",
        optionsAr: [
          "آمنة للأبد",
          "ثغرات جديدة ظهرت؛ حدّث أساس وأعد بناء وفحص",
          "احذف الفحص",
          "وسم جديد يكفي",
        ],
        optionsEn: [
          "Safe forever",
          "New vulns appeared; update base, rebuild, rescan",
          "Delete scan",
          "New tag suffices",
        ],
        answer: 1,
        explanationAr: "الأمن عملية تحديث مستمرة.",
        explanationEn: "Security is continuous updating.",
      },
      {
        questionAr:
          "تطبيق مخترق يعمل جذريًا قابل كتابة بقدرات كاملة. الضرر الأقصى؟",
        questionEn: "Compromised app root, writable, full caps. Maximum harm?",
        optionsAr: [
          "صفحة فقط",
          "لا ضرر",
          "عبث وهروب أوسع نحو مضيف وخدمات",
          "بطء",
        ],
        optionsEn: [
          "Page only",
          "No harm",
          "Tampering and wider escape toward host/services",
          "Slowness",
        ],
        answer: 2,
        explanationAr: "قيود أقل امتياز تضيّق انفجار الاختراق.",
        explanationEn: "Least-privilege restrictions narrow breach blast.",
      },
    ],
  },
  {
    slug: "health-resources-logging-restart",
    titleAr:
      "الصحة والموارد والسجلات (Health, Resources, Logging): تشغيل لا يخنق المضيف",
    titleEn:
      "Health, resources, and logging: operation that does not choke the host",
    summaryAr:
      "تضبط حدود معالج وذاكرة، وفحص صحة تطبيق، وسياسة إعادة تشغيل واعية، وتدوير سجلات لا يملأ القرص، ومراقبة stats وإشارات إيقاف رشيقة.",
    summaryEn:
      "Set CPU/memory limits, application healthcheck, conscious restart policy, log rotation that never fills disk, stats monitoring, and graceful stop signals.",
    duration: "75 دقيقة",
    source: "https://docs.docker.com/engine/containers/resource_constraints/",
    prerequisitesAr: ["الدروس السابقة: أمن حاويات وفحص صحة Compose."],
    prerequisitesEn: ["Previous: container security, Compose healthcheck."],
    objectivesAr: [
      "ضبط حدود ذاكرة ومعالج لحاوية.",
      "كتابة فحص صحة تطبيق بمهلة ومحاولات.",
      "تدوير سجلات بحد حجم وعدد ملفات.",
      "قراءة stats وتمييز ضغط موارد.",
      "إيقاف رشيق بإشارة ومهلة كافية.",
    ],
    objectivesEn: [
      "Set memory/CPU limits for a container.",
      "Write app healthcheck with timeout/retries.",
      "Rotate logs by size/file count.",
      "Read stats and recognize resource pressure.",
      "Graceful stop with signal and enough timeout.",
    ],
    explanationAr: [
      "حدود الموارد (Resource Limits) سقف ذاكرة ومعالج لكل حاوية فلا يخنق تطبيق منفلت مضيفًا يشاركه آخرون. ذاكرة بلا حد وتسرب صغير يعني موت كل خدمات الخادم معًا؛ حد مدروس يجعل الانفلات يموت وحده قابلًا للتشخيص وإعادة التشغيل.",
      "فحص صحة جيد يسأل التطبيق نفسه عن جاهزيته الحقيقية — نقطة /health تتحقق من قاعدة وذاكرة — لا مجرد عملية حية. عملية تعمل وقاعدة مقطوعة «صحية» كاذبة تتلقى طلبات تفشل؛ صمّم فحصًا صادقًا خفيفًا لا يخنق ما يفحصه.",
      "سجلات بلا تدوير (Log Rotation) قنبلة قرص بطيئة: تطبيق صاخب يملأ قرص المضيف فيموت كل شيء. حد حجم ملف وعدد ملفات يحتفظ بحديث مفيد ويمسح قديمًا تلقائيًا، وسجلات مركزية خارج المضيف للإنتاج الجاد حتى لا تموت القصة مع الخادم.",
      "إيقاف رشيق (Graceful Shutdown): Docker يرسل SIGTERM يطلب انتهاء مهذبًا وينتظر مهلة ثم يقتل بـSIGKILL. تطبيق يعالج الإشارة ينهي طلباته الجارية ويغلق اتصالاته؛ تجاهلها أو CMD عبر صدفة تخفيها يعني طلبات مقطوعة وبيانات نصف مكتوبة عند كل نشر.",
    ],
    explanationEn: [
      "Resource limits cap memory/CPU per container so a runaway app cannot choke a shared host. Unlimited memory plus small leak means all server services die together; considered limit makes runaway die alone, diagnosable and restartable.",
      "Good healthcheck asks app itself about true readiness—/health endpoint checking database/cache—not merely process alive. Running process with cut database is falsely 'healthy' receiving failing requests; design honest light check not choking what it checks.",
      "Logs without rotation are slow disk bomb: chatty app fills host disk, everything dies. File size/count limits keep useful recent, auto-delete old; centralized logs off-host for serious production so story does not die with server.",
      "Graceful shutdown: Docker sends SIGTERM asking polite end, waits timeout, then kills SIGKILL. App handling signal finishes in-flight requests, closes connections; ignoring it or shell-form CMD hiding it means cut requests and half-written data at every deploy.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حدود وسجلات مضبوطة",
          en: "Start here: easy example first — limits and logs set",
        },
        paragraphs: {
          ar: [
            "حاوية بحد ذاكرة ومعالج وتدوير سجلات وسياسة إعادة، ثم stats يريك استهلاكها حيًا تحت سقفها.",
          ],
          en: [
            "Container with memory/CPU limits, log rotation, restart policy; stats shows live usage under its ceiling.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker run -d --name shop-ops \\\n  --memory 512m --cpus 1.0 \\\n  --restart unless-stopped \\\n  --log-opt max-size=10m --log-opt max-file=3 \\\n  -p 127.0.0.1:8000:8000 sanad/shop:1.0.1\ndocker stats --no-stream shop-ops",
          explanation: {
            ar: "سطرًا سطرًا: (1) تشغيل خلفية باسم تشغيلي. (2) ذاكرة قصوى 512 ميجا ومعالج واحد كامل سقفًا. (3) إعادة تشغيل إلا أوقفتها يدويًا. (4) سجلات بملفات 10 ميجا وثلاثة كحد أقصى فيدور القديم حذفًا. (5) منفذ محلي وصورة محدثة. (6) stats لقطة واحدة بلا تدفق مستمر. جرّب: راقب نسبة ذاكرة تحت حمل وعدّل الحد بوعي لا عشوائيًا.",
            en: "Line by line: (1) detached run, operations name. (2) max memory 512MB and one full CPU ceiling. (3) restart unless you stopped it. (4) logs 10MB files, three maximum, old rotates away. (5) local port, updated image. (6) stats one snapshot, no stream. Try: watch memory percent under load, adjust limit consciously.",
          },
          expectedOutput:
            "CONTAINER   CPU %   MEM USAGE / LIMIT   MEM %\nshop-ops    0.15%   48MiB / 512MiB      9.4%",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حد ذاكرة منخفض جدًا يقتل سليمًا",
            en: "Note: too-low memory limit kills healthy",
          },
          body: {
            ar: "حد بلا قياس حمل حقيقي يخنق تطبيقًا سليمًا وقت ذروة؛ قِس بـstats تحت حمل ثم ضع سقفًا بهامش.",
            en: "Limit without measuring real load chokes healthy app at peak; measure stats under load, set ceiling with margin.",
          },
        },
      },
      {
        title: {
          ar: "فحص صحة في Dockerfile وCompose",
          en: "Healthcheck in Dockerfile and Compose",
        },
        paragraphs: {
          ar: [
            "فحص صحة داخل الصورة يرافقها أينما شُغلت، وCompose يستهلكه بشرط service_healthy. نقطة صحة خفيفة صادقة بمهلة ومحاولات معقولة.",
          ],
          en: [
            "Healthcheck inside image travels wherever run; Compose consumes it via service_healthy. Light honest health endpoint with reasonable timeout/retries.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            "HEALTHCHECK --interval=15s --timeout=3s --retries=3 \\\n  CMD python -c \"import urllib.request; urllib.request.urlopen('http://localhost:8000/health', timeout=2)\"",
          explanation: {
            ar: "سطرًا سطرًا: (1) HEALTHCHECK كل 15 ثانية بمهلة 3 وثلاث محاولات فاشلة قبل وسم غير صحي. (2) أمر Python يطلب نقطة /health محليًا بمهلة ثانيتين؛ نجاحه صحة وفشله أو بطؤه مرض. جرّب: أوقف قاعدتك ولاحظ ps يتحول unhealthy إن نقطة صحتك صادقة تتحقق منها.",
            en: "Line by line: (1) HEALTHCHECK every 15s, 3s timeout, three failures before unhealthy mark. (2) Python command requests local /health with 2s timeout; success healthy, failure/slowness sick. Try: stop database, watch ps turn unhealthy if health endpoint honestly checks it.",
          },
          expectedOutput:
            "shop-ops  Up 2 minutes (healthy)  127.0.0.1:8000->8000/tcp",
        },
        table: {
          title: {
            ar: "قرار: أي حد وسياسة لخدمتي؟",
            en: "Decision: which limit/policy for my service?",
          },
          headers: {
            ar: ["الخدمة", "حدود وسياسة", "لماذا"],
            en: ["Service", "Limits/policy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ويب إنتاج",
                "ذاكرة مقاسة بهامش + unless-stopped",
                "ذروة بلا خنق مضيف",
              ],
              cellsEn: [
                "Production web",
                "Measured memory+margin, unless-stopped",
                "Peak without choking host",
              ],
            },
            {
              cellsAr: [
                "مهمة قصيرة مجدولة",
                "حد صارم + no restart",
                "تنتهي وتُبلّغ فشلها",
              ],
              cellsEn: [
                "Short scheduled job",
                "Strict limit, no restart",
                "Ends, reports failure",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات",
                "ذاكرة سخية مدروسة + unless-stopped",
                "ذاكرة مؤقتة أداؤها",
              ],
              cellsEn: [
                "Database",
                "Generous considered memory, unless-stopped",
                "Cache is its performance",
              ],
            },
            {
              cellsAr: [
                "تجربة تطوير",
                "حدود خفيفة أو بلا + no",
                "راحة بلا مفاجآت إنتاج",
              ],
              cellsEn: [
                "Dev experiment",
                "Light/no limits, no restart",
                "Comfort, no production surprises",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: فحص صحة ثقيل يخنق تطبيقك",
            en: "Warning: heavy healthcheck chokes your app",
          },
          body: {
            ar: "فحص يستعلم تقارير ضخمة كل ثوانٍ حمل إضافي دائم؛ نقطة خفيفة تتحقق اتصالات فقط.",
            en: "Check querying huge reports every seconds is permanent extra load; light endpoint checking connections only.",
          },
        },
      },
      {
        title: {
          ar: "إيقاف رشيق ومهلة كافية",
          en: "Graceful stop and enough timeout",
        },
        paragraphs: {
          ar: [
            "أوقف بمهلة تمنح تطبيقك إنهاء طلباته، وراقب زمن الإيقاف وسجله. إيقاف فوري قاسٍ عند كل نشر يقطع مستخدمين بلا داعٍ.",
          ],
          en: [
            "Stop with timeout letting app finish requests; watch stop time and log. Harsh instant stop at every deploy cuts users needlessly.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker stop --time 30 shop-ops\ndocker logs --tail 10 shop-ops",
          explanation: {
            ar: "سطرًا سطرًا: (1) stop يرسل SIGTERM وينتظر حتى 30 ثانية قبل قتل قسري، مهلة إنهاء طلبات وإغلاق اتصالات. (2) سجلات أخيرة تريك رسائل إغلاق مهذب أو قتل مفاجئ. جرّب: قارن زمن إيقاف تطبيق يعالج إشارة بآخر يتجاهلها؛ الثاني ينتظر المهلة كاملة ثم يُقتل.",
            en: "Line by line: (1) stop sends SIGTERM, waits up to 30s before force kill—time to finish requests/close connections. (2) final logs show polite closing or sudden kill. Try: compare stop time of signal-handling app vs ignoring one; latter waits full timeout then killed.",
          },
          expectedOutput:
            "shop-ops\n# logs: received SIGTERM, draining requests, closed database, bye",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: CMD قائمة تستلم الإشارة",
            en: "Tip: list CMD receives signal",
          },
          body: {
            ar: "CMD بصيغة قائمة يجعل تطبيقك عملية أولى تستلم SIGTERM مباشرة؛ صيغة صدفة تحجبها خلفها.",
            en: "List-form CMD makes app first process receiving SIGTERM directly; shell form hides it behind shell.",
          },
        },
      },
      {
        title: {
          ar: "فحص صحة وحدود موارد وسياسة إعادة تشغيل",
          en: "Health check, resource limits, and restart policy",
        },
        paragraphs: {
          ar: [
            "حاوية عاملة لا تعني تطبيقًا سليمًا؛ فحص صحة يطلب نقطة صحة خفيفة تتحقق اعتماديات أساسية بمهلة وفاصل وعدد محاولات. حدود ذاكرة ومعالج تمنع خدمة هاربة من خنق مضيف وجيران، لكن حد ذاكرة ضيق يقتل تطبيقًا شرعي الذروة فيضبط بقياس. في الكود تشغيل بصحة وحدود وإعادة تشغيل؛ سياسة إعادة عند فشل تعيد خدمة انهارت، وبحذر حلقة انهيار تخفي عطلًا بسجلات وتنبيه.",
            "وسجلات لتطبيق على مخرج قياسي تجمع وتدور بحد حجم حتى لا يملأ قرصًا، وبمستويات وسياق طلب. ومراقبة موارد حاوية باستهلاك فعلي مقابل حدود لضبط سعة. وإيقاف مهذب بمهلة إشارة إنهاء يكمل طلبات جارية. تشغيل حاويات ناضج صحة وحدود وسجلات وإعادة مدروسة، لا حاوية تطلق وتنسى حتى عطل صامت.",
          ],
          en: [
            "A running container does not mean a healthy app; a health check requests a light health endpoint verifying essential dependencies with timeout, interval, and retry count. Memory and CPU limits prevent a runaway service from choking the host and neighbors, but a tight memory limit kills a legitimately peaking app, so it is tuned by measurement. In the code, running with health, limits, and restart; a restart-on-failure policy brings back a crashed service, with caution for a crash loop hiding a fault, with logs and alerting.",
            "Application logs to standard output are collected and rotated with a size limit so they do not fill a disk, with levels and request context. Monitoring container resources by actual consumption against limits to tune capacity. A polite stop with a termination-signal grace completes ongoing requests. Mature container running is studied health, limits, logs, and restart, not a container launched and forgotten until silent failure.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker run -d --name app \\\n  --memory 512m --cpus 1.0 \\\n  --restart on-failure:5 \\\n  --health-cmd \"python -c \\\"import urllib.request; urllib.request.urlopen('http://localhost:8000/health')\\\"\" \\\n  --health-interval 30s --health-retries 3 \\\n  -p 8000:8000 store:1.4.2\ndocker ps --format '{{.Names}} {{.Status}}'\n# app Up 2 minutes (healthy)",
          explanation: {
            ar: "حدود موارد وفحص صحة وإعادة فشل محدودة تجعل خدمة تراقب نفسها ولا تخنق مضيفًا عند هروب.",
            en: "Resource limits, health check, and limited failure restart make a service monitor itself and not choke the host when runaway.",
          },
          expectedOutput: "app Up 2 minutes (healthy)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات بلا تدوير على إنتاج",
          en: "Mistake: production logs without rotation",
        },
        body: {
          ar: "قرص يمتلئ ويموت كل شيء؛ حد حجم وعدد.",
          en: "Disk fills, everything dies; size/count limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حد ذاكرة بلا قياس حمل",
          en: "Mistake: memory limit without load measurement",
        },
        body: {
          ar: "يخنق سليمًا بذروة؛ قِس ثم سقف بهامش.",
          en: "Chokes healthy at peak; measure, ceiling with margin.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص صحة عملية حية فقط",
          en: "Mistake: healthcheck process-alive only",
        },
        body: {
          ar: "قاعدة مقطوعة وتطبيق «صحي» كاذب؛ افحص اعتماديات.",
          en: "Database cut, app falsely healthy; check dependencies.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدود وتدوير وقياس",
          en: "Exercise: limits, rotation, measurement",
        },
        prompt: {
          ar: "شغّل خدمتك بحد ذاكرة/معالج وتدوير سجلات، ولّد طلبات، واقرأ stats ووثّق هامش ذاكرة.",
          en: "Run service with memory/CPU limits and log rotation, generate requests, read stats, document memory margin.",
        },
        requirements: {
          ar: ["أرقام stats موثقة وهامش محسوب."],
          en: ["Documented stats and calculated margin."],
        },
        hint: {
          ar: "نسبة ذاكرة تحت حمل لا خمول.",
          en: "Memory percent under load, not idle.",
        },
        solution: {
          language: "bash",
          code: "docker stats --no-stream shop-ops\nfor i in $(seq 1 50); do curl -s http://localhost:8000 > /dev/null; done\ndocker stats --no-stream shop-ops",
          explanation: {
            ar: "قياس قبل حمل وبعده يبرر الحد.",
            en: "Before/after load measurement justifies limit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص صحة صادق",
          en: "Exercise: honest healthcheck",
        },
        prompt: {
          ar: "صمّم نقطة /health تتحقق قاعدة وذاكرة بخفة، وأضف HEALTHCHECK، واختبر unhealthy عند إيقاف قاعدة.",
          en: "Design /health lightly checking database/cache, add HEALTHCHECK, test unhealthy when database stops.",
        },
        requirements: {
          ar: ["تحول healthy إلى unhealthy موثق."],
          en: ["Healthy-to-unhealthy transition documented."],
        },
        hint: {
          ar: "فحص خفيف مهلة قصيرة محاولات ثلاث.",
          en: "Light check, short timeout, three retries.",
        },
        solution: {
          language: "dockerfile",
          code: "HEALTHCHECK --interval=15s --timeout=3s --retries=3 CMD python -c \"import urllib.request; urllib.request.urlopen('http://localhost:8000/health', timeout=2)\"",
          explanation: {
            ar: "صحة تعني اعتماديات ترد لا عملية تتنفس.",
            en: "Health means dependencies answer, not process breathing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حدود موارد تجعل انفلاتًا يموت وحده.",
      "فحص صحة صادق يفحص اعتماديات بخفة.",
      "سجلات مدوّرة لا تملأ قرص مضيف.",
      "stats قياس قبل ضبط حدود.",
      "SIGTERM ومهلة إيقاف رشيق بلا قطع طلبات.",
    ],
    takeawaysEn: [
      "Resource limits make runaway die alone.",
      "Honest healthcheck lightly checks dependencies.",
      "Rotated logs never fill host disk.",
      "stats measurement before setting limits.",
      "SIGTERM plus timeout, graceful no cut requests.",
    ],
    glossary: [
      {
        term: "Resource limit",
        definition: {
          ar: "سقف ذاكرة ومعالج حاوية.",
          en: "Container memory/CPU ceiling.",
        },
      },
      {
        term: "Healthcheck",
        definition: {
          ar: "فحص جاهزية دوري صادق.",
          en: "Periodic honest readiness check.",
        },
      },
      {
        term: "Log rotation",
        definition: {
          ar: "تدوير سجلات بحد حجم وعدد.",
          en: "Log size/count rotation.",
        },
      },
      {
        term: "SIGTERM",
        definition: {
          ar: "إشارة طلب انتهاء مهذب.",
          en: "Polite finish request signal.",
        },
      },
      {
        term: "OOM killed",
        definition: {
          ar: "قتل لتجاوز ذاكرة متاحة أو حد.",
          en: "Killed exceeding memory/limit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: bounded operation\ndocker run -d --name shop-ops --memory 512m --cpus 1.0 --restart unless-stopped --log-opt max-size=10m --log-opt max-file=3 -p 127.0.0.1:8000:8000 sanad/shop:1.0.1",
    quiz: [
      {
        questionAr:
          "قرص خادم امتلأ وماتت كل الخدمات وسجلات تطبيق صاخب عملاقة. الوقاية؟",
        questionEn:
          "Server disk filled, all services died, chatty app logs giant. Prevention?",
        optionsAr: [
          "تدوير سجلات بحد حجم وعدد ومراقبة قرص",
          "سجلات أكبر",
          "حذف تطبيق",
          "منفذ جديد",
        ],
        optionsEn: [
          "Log rotation size/count plus disk monitoring",
          "Bigger logs",
          "Delete app",
          "New port",
        ],
        answer: 0,
        explanationAr: "سجل بلا سقف قنبلة قرص.",
        explanationEn: "Uncapped log is disk bomb.",
      },
      {
        questionAr: "تطبيق «healthy» وقاعدته مقطوعة وطلباته تفشل. عيب فحصه؟",
        questionEn:
          "App 'healthy', database cut, requests fail. Healthcheck flaw?",
        optionsAr: [
          "مهلته قصيرة",
          "يفحص عملية حية فقط لا اعتماديات",
          "اسمه طويل",
          "منفذه محلي",
        ],
        optionsEn: [
          "Timeout short",
          "Checks process alive only, not dependencies",
          "Name long",
          "Port local",
        ],
        answer: 1,
        explanationAr: "صحة صادقة تتحقق ما يحتاجه التطبيق.",
        explanationEn: "Honest health checks what app needs.",
      },
      {
        questionAr: "حاوية قُتلت رمز 137 تحت حمل ذاكرة. تفسير أرجح؟",
        questionEn:
          "Container killed code 137 under memory load. Likely explanation?",
        optionsAr: [
          "نجاح",
          "منفذ مشغول",
          "OOM: تجاوز ذاكرة أو حدها فقُتلت",
          "وسم قديم",
        ],
        optionsEn: [
          "Success",
          "Port busy",
          "OOM: exceeded memory/limit, killed",
          "Old tag",
        ],
        answer: 2,
        explanationAr: "137 قتل قسري غالبًا ذاكرة.",
        explanationEn: "137 force kill, usually memory.",
      },
      {
        questionAr: "نشر يقطع طلبات جارية كل مرة. إصلاحان؟",
        questionEn: "Deploy cuts in-flight requests every time. Two fixes?",
        optionsAr: [
          "قتل فوري أسرع",
          "سجلات أكبر",
          "حد ذاكرة أقل",
          "CMD قائمة تعالج SIGTERM ومهلة stop كافية",
        ],
        optionsEn: [
          "Faster instant kill",
          "Bigger logs",
          "Lower memory limit",
          "List CMD handling SIGTERM plus enough stop timeout",
        ],
        answer: 3,
        explanationAr: "إشارة تصل ووقت إنهاء مهذب.",
        explanationEn: "Signal arrives, polite finish time.",
      },
    ],
  },
  {
    slug: "buildx-cache-ci-builds",
    titleAr:
      "Buildx وذاكرة بناء وCI (Buildx, Cache, CI): بناء سريع متعدد المعماريات تلقائيًا",
    titleEn:
      "Buildx, build cache, and CI: fast multi-architecture automated builds",
    summaryAr:
      "تبني لمعماريات amd64 وarm64 بصورة واحدة، وتستغل ذاكرة بناء بعيدة، وتربط بناء ودفع وفحص صورتك بخط CI عند كل تغيير بدل يدك المتعبة.",
    summaryEn:
      "Build for amd64 and arm64 in one image, exploit remote build cache, and wire build/push/scan of your image into CI on every change instead of tired hands.",
    duration: "75 دقيقة",
    source: "https://docs.docker.com/build/building/multi-platform/",
    prerequisitesAr: ["الدروس السابقة: بناء متعدد المراحل ومستودع وأمن."],
    prerequisitesEn: ["Previous: multi-stage, registry, security."],
    objectivesAr: [
      "بناء صورة متعددة معماريات بـBuildx.",
      "استخدام ذاكرة بناء لتسريع إعادة بناء.",
      "تصميم خط CI يبني ويفحص ويدفع بوسم.",
      "حماية أسرار CI برموز محدودة وصلاحيات.",
      "تثبيت إجراءات وأدوات CI بإصدارات.",
    ],
    objectivesEn: [
      "Build multi-architecture image with Buildx.",
      "Use build cache to speed rebuilds.",
      "Design CI pipeline building/scanning/pushing tagged.",
      "Protect CI secrets with limited tokens/permissions.",
      "Pin CI actions/tools by version.",
    ],
    explanationAr: [
      "معمارية المعالج (Architecture) لغة آلة مختلفة: خادمك غالبًا amd64 وهاتف وRaspberry Pi وخوادم سحابية حديثة arm64. صورة بُنيت لمعمارية لا تعمل على أخرى؛ Buildx يبني نسختين ويربطهما باسم واحد يختار منه كل مضيف نسخته تلقائيًا.",
      "ذاكرة بناء بعيدة (Remote Cache) تحفظ طبقات بنائك في مستودع أو تخزين خط CI فلا يعيد كل بناء من صفر على جهاز جديد. مع ترتيب أسطر ذاكرة صحيح من درس سابق، بناء تغيير صغير ثوانٍ لا دقائق، وخط CI سريع يشجع فحصًا متكررًا.",
      "CI تكامل مستمر: عند كل دفع شيفرة يبني خط تلقائي صورتك ويفحص ثغراتها ويختبرها ويدفعها بوسم إصدار أو بصمة تغيير. يد بشرية تنسى خطوة وتدفع latest غامضًا؛ خط مكتوب يكرر نفس الانضباط كل مرة ويوثقه.",
      "أسرار CI رموز مستودع محدودة الصلاحية في خزنة المنصة لا شيفرة، وإجراءات خارجية مثبتة بإصدار أو بصمة حتى لا يتغير خطك تحتك. خط بناء مخترق ينشر خبيثًا باسمك؛ سلسلة إمداد تُحمى كمنتج نفسه.",
    ],
    explanationEn: [
      "CPU architecture is different machine language: your server usually amd64; phones, Raspberry Pi, modern cloud servers arm64. Image built for one does not run on other; Buildx builds both, links under one name each host auto-selects its own.",
      "Remote build cache stores build layers in registry or CI storage so new machine does not rebuild from zero. With correct cache line ordering from earlier lesson, small change builds in seconds not minutes; fast CI encourages frequent checks.",
      "CI continuous integration: on every code push, automated pipeline builds image, scans vulnerabilities, tests, pushes version/commit tag. Human hand forgets steps, pushes vague latest; written pipeline repeats same discipline every time and documents it.",
      "CI secrets are limited registry tokens in platform vault, not code; external actions pinned by version/digest so pipeline does not change under you. Compromised build pipeline publishes malicious in your name; supply chain protected like product itself.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صورتان باسم واحد",
          en: "Start here: easy example first — two images, one name",
        },
        paragraphs: {
          ar: [
            "بناء Buildx لمعماريتين ودفع مباشر للمستودع، ثم فحص قائمة النسخ لترى amd64 وarm64 تحت وسم واحد.",
          ],
          en: [
            "Buildx build for two architectures pushing directly to registry, then inspect manifest list seeing amd64/arm64 under one tag.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker buildx build --platform linux/amd64,linux/arm64 \\\n  -t sanad/shop:1.1.0 --push .\ndocker buildx imagetools inspect sanad/shop:1.1.0",
          explanation: {
            ar: "سطرًا سطرًا: (1) buildx build بمنصتين amd64 وarm64 يبني نسخة لكل معمارية، محاكاة أو عتاد بعيد حسب إعدادك. (2) وسم إصدار واحد و--push يدفع قائمة نسخ للمستودع لأن متعدد معماريات لا يحفظ محليًا كصورة واحدة ببساطة. (3) imagetools inspect يعرض النسخ وبصماتها. جرّب: اسحب الوسم على معمارية مختلفة ولاحظ اختيار نسختها تلقائيًا.",
            en: "Line by line: (1) buildx build two platforms amd64/arm64 builds version each, emulation or remote hardware per setup. (2) one version tag, --push pushes manifest list to registry because multi-arch does not store locally as simple single image. (3) imagetools inspect shows variants/digests. Try: pull tag on different architecture, notice auto-selection.",
          },
          expectedOutput:
            "Name: docker.io/sanad/shop:1.1.0\nManifests:\n  linux/amd64  sha256:aaa...\n  linux/arm64  sha256:bbb...",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: محاكاة أبطأ من عتاد حقيقي",
            en: "Note: emulation slower than real hardware",
          },
          body: {
            ar: "بناء arm64 على amd64 بمحاكاة QEMU يعمل لكنه بطيء؛ خطوط CI بعتاد أصلي أو ذاكرة بعيدة تخفف الألم.",
            en: "Building arm64 on amd64 via QEMU emulation works but slow; native CI hardware or remote cache eases pain.",
          },
        },
      },
      {
        title: { ar: "ذاكرة بناء بعيدة تسرّع CI", en: "Remote cache speeds CI" },
        paragraphs: {
          ar: [
            "تصدير ذاكرة طبقات لمستودع واستيرادها بناءً تاليًا على جهاز جديد، فلا تثبيت اعتماديات من صفر كل مرة.",
          ],
          en: [
            "Export layer cache to registry, import next build on new machine; no dependency install from zero each time.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker buildx build \\\n  --cache-from type=registry,ref=sanad/shop:buildcache \\\n  --cache-to type=registry,ref=sanad/shop:buildcache,mode=max \\\n  -t sanad/shop:1.1.1 --push .",
          explanation: {
            ar: "سطرًا سطرًا: (1) buildx build بداية. (2) cache-from يستورد ذاكرة سابقة من مرجع مستودع. (3) cache-to يصدّر ذاكرة هذا البناء وmode=max يحفظ طبقات مراحل وسيطة أيضًا. (4) وسم إصلاح ودفع. جرّب قياس بناء ثانٍ بتغيير شيفرة صغير ولاحظ CACHED في خطوات اعتماديات.",
            en: "Line by line: (1) buildx build start. (2) cache-from imports previous cache from registry ref. (3) cache-to exports this build cache; mode=max saves intermediate stage layers too. (4) patch tag and push. Try timing second build small code change; notice CACHED dependency steps.",
          },
          expectedOutput:
            "=> CACHED [build 4/6] RUN pip install ...\n# build finished in seconds, not minutes",
        },
        table: {
          title: {
            ar: "قرار: أين تبني وتنشر؟",
            en: "Decision: where build and publish?",
          },
          headers: {
            ar: ["الحالة", "الطريقة", "لماذا"],
            en: ["Case", "Method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تجربة محلية معمارية واحدة",
                "docker build عادي",
                "بساطة وسرعة",
              ],
              cellsEn: [
                "Local single-arch experiment",
                "Plain docker build",
                "Simplicity/speed",
              ],
            },
            {
              cellsAr: [
                "منتج لخوادم وهواتف/ARM",
                "buildx متعدد منصات",
                "اسم واحد لكل معمارية",
              ],
              cellsEn: [
                "Product for servers/ARM",
                "buildx multi-platform",
                "One name all architectures",
              ],
            },
            {
              cellsAr: [
                "فريق وتغيير متكرر",
                "CI يبني ويفحص ويدفع",
                "انضباط متكرر موثق",
              ],
              cellsEn: [
                "Team frequent changes",
                "CI builds/scans/pushes",
                "Repeated documented discipline",
              ],
            },
            {
              cellsAr: [
                "إصدار إنتاج حساس",
                "CI بموافقة ووسم دلالي وبصمة",
                "تحكم وتدقيق",
              ],
              cellsEn: [
                "Sensitive production release",
                "CI approval, semantic tag, digest",
                "Control and audit",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: ذاكرة بناء قد تحمل أسرارًا",
            en: "Warning: build cache may carry secrets",
          },
          body: {
            ar: "طبقات وسيطة في ذاكرة عامة قد تكشف ملفات بناء؛ ذاكرة خاصة ومشروع موثوق فقط.",
            en: "Intermediate layers in public cache may expose build files; private cache, trusted project only.",
          },
        },
      },
      {
        title: {
          ar: "خط CI يبني ويفحص ويدفع",
          en: "CI pipeline builds, scans, pushes",
        },
        paragraphs: {
          ar: [
            "خط GitHub Actions مثالًا: عند وسم إصدار يبني متعدد معماريات ويفحص ويدفع برمز محدود. اقرأه كوصفة انضباط لا حفظ صيغة.",
          ],
          en: [
            "GitHub Actions pipeline example: on version tag builds multi-arch, scans, pushes with limited token. Read as discipline recipe, not syntax memorization.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'name: build-image\non:\n  push:\n    tags: ["v*"]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      packages: write\n    steps:\n      - uses: actions/checkout@v4\n      - uses: docker/login-action@v3\n        with:\n          registry: ghcr.io\n          username: ${{ github.actor }}\n          password: ${{ secrets.GITHUB_TOKEN }}\n      - uses: docker/build-push-action@v6\n        with:\n          context: .\n          platforms: linux/amd64,linux/arm64\n          push: true\n          tags: ghcr.io/sanad/shop:${{ github.ref_name }}',
          explanation: {
            ar: "سطرًا سطرًا: (1) اسم خط. (2-4) يعمل عند دفع وسم يبدأ v فقط لا كل تغيير عابر. (5-7) مهمة بناء على Ubuntu. (8-10) صلاحيات دنيا: قراءة شيفرة وكتابة حزم فقط. (11) جلب شيفرة بإجراء مثبت إصدار. (12-16) تسجيل GHCR برمز منصة سري لا مكتوب. (17-22) بناء ودفع متعدد معماريات بوسم اسم الإصدار. جرّب إضافة خطوة فحص ثغرات قبل دفع ورفض إصدار بثغرة حرجة قابلة إصلاح.",
            en: "Line by line: (1) pipeline name. (2-4) runs on v-tag push only, not every passing change. (5-7) build job on Ubuntu. (8-10) minimal permissions: read code, write packages only. (11) checkout pinned action. (12-16) GHCR login with platform secret token, not written. (17-22) multi-arch build/push tagged release name. Try adding vulnerability scan step before push, rejecting fixable critical.",
          },
          expectedOutput:
            "# tag v1.1.0 -> CI builds amd64+arm64, scans, pushes ghcr.io/sanad/shop:v1.1.0",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: صلاحيات CI دنيا وإجراءات مثبتة",
            en: "Security: minimal CI permissions, pinned actions",
          },
          body: {
            ar: "رمز واسع وإجراء متحرك في خط نشر مفتاح سلسلة إمدادك؛ قيّد وثبّت وراجع تغييرات خط.",
            en: "Broad token and moving action in publish pipeline are supply-chain key; restrict, pin, review pipeline changes.",
          },
        },
      },
      {
        title: {
          ar: "بناء CI بذاكرة مشتركة ومعماريات متعددة",
          en: "CI build with shared cache and multiple architectures",
        },
        paragraphs: {
          ar: [
            "Buildx بناء حديث بذاكرة متقدمة ومنصات متعددة: صورة واحدة لمعالج x86 وARM بوسم قائمة يختار جهاز مناسبًا. في CI ذاكرة بناء مشتركة بين تشغيلات تسرع طبقات اعتماديات، بلا تسريب أسرار بذاكرة عامة. في الكود بناء منصتين ودفع؛ اختبار صورة كل معمارية أو على الأقل تشغيلها محاكاة، فبناء ناجح لا يعني مكتبة أصلية تعمل. ووسم برقم بناء وبصمة Git لتتبع.",
            "وخط CI يبني ويختبر ويفحص ثغرات ويدفع عند نجاح فقط، بصلاحيات مستودع دنيا وسر قصير عمر. وذاكرة طبقات بترتيب Dockerfile جيد أساس سرعة، وBuildx يضيف تصدير ذاكرة. وبناء متوازي مراحل مستقلة يختصر زمنًا. أتمتة بناء منضبطة تنتج صورة قابلة إعادة وتتبع، بدل بناء يدوي على جهاز مطور ببيئة فريدة.",
          ],
          en: [
            "Buildx is modern building with advanced cache and multiple platforms: one image for x86 and ARM processors with a manifest tag choosing the suitable device. In CI, shared build cache between runs speeds dependency layers, without leaking secrets in a public cache. In the code, building two platforms and pushing; test each architecture's image or at least run it emulated, because a successful build does not mean a native library works. Tagging with build number and Git hash for tracing.",
            "A CI pipeline builds, tests, scans vulnerabilities, and pushes only on success, with minimal repository permissions and a short-lived secret. Layer cache with good Dockerfile order is the speed foundation, and Buildx adds cache export. Parallel independent stages shorten time. Disciplined build automation produces a reproducible traceable image, instead of manual building on a developer machine with a unique environment.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker buildx build \\\n  --platform linux/amd64,linux/arm64 \\\n  --cache-from type=gha \\\n  --cache-to type=gha,mode=max \\\n  -t registry.example.com/store:1.4.2 \\\n  --push .",
          explanation: {
            ar: "بناء معماريتين بذاكرة CI مشتركة ودفع وسم إصدار واحد يخدم خوادم وأجهزة ARM بصورة مناسبة آليًا.",
            en: "Building two architectures with shared CI cache and pushing one version tag serves servers and ARM devices with a suitable image automatically.",
          },
          expectedOutput: "multi-arch image pushed: store:1.4.2",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة amd64 على خادم arm64",
          en: "Mistake: amd64 image on arm64 server",
        },
        body: {
          ar: "exec format error؛ ابنِ متعدد منصات.",
          en: "Exec format error; build multi-platform.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دفع يدوي latest بلا فحص",
          en: "Mistake: manual latest push without scan",
        },
        body: {
          ar: "CI يبني ويفحص ويدفع بوسم منضبط.",
          en: "CI builds/scans/pushes disciplined tag.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمز CI واسع في شيفرة",
          en: "Mistake: broad CI token in code",
        },
        body: {
          ar: "خزنة منصة وصلاحيات دنيا وإلغاء عند تسرب.",
          en: "Platform vault, minimal permissions, revoke on leak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء معماريتين",
          en: "Exercise: two-architecture build",
        },
        prompt: {
          ar: "ابنِ صورتك amd64 وarm64 بوسم إصدار وادفعها واعرض قائمة نسخها ببصمتين.",
          en: "Build image amd64/arm64 version-tagged, push, show manifest list two digests.",
        },
        requirements: {
          ar: ["نسختان تحت وسم واحد."],
          en: ["Two variants under one tag."],
        },
        hint: {
          ar: "--platform بقيمتين و--push.",
          en: "--platform two values and --push.",
        },
        solution: {
          language: "bash",
          code: "docker buildx build --platform linux/amd64,linux/arm64 -t YOURNAME/shop:1.1.0 --push .\ndocker buildx imagetools inspect YOURNAME/shop:1.1.0",
          explanation: {
            ar: "اسم واحد يخدم معماريتين تلقائيًا.",
            en: "One name serves two architectures automatically.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط CI منضبط",
          en: "Exercise: disciplined CI pipeline",
        },
        prompt: {
          ar: "اكتب خط CI يعمل بوسم إصدار، صلاحيات دنيا، فحص ثغرات قبل دفع، ووسم دلالي لا latest وحده.",
          en: "Write CI on version tag, minimal permissions, vulnerability scan before push, semantic tag not latest alone.",
        },
        requirements: {
          ar: ["فحص قبل دفع وصلاحيات دنيا."],
          en: ["Scan before push, minimal permissions."],
        },
        hint: {
          ar: "رتب خطوات: جلب، بناء، فحص، دفع.",
          en: "Order: checkout, build, scan, push.",
        },
        solution: {
          language: "text",
          code: "on: push tags v*\npermissions: contents read, packages write\nsteps: checkout -> buildx build (load) -> scan critical gate -> push multi-arch semantic tag",
          explanation: {
            ar: "انضباط مكتوب يتكرر بلا نسيان بشري.",
            en: "Written discipline repeats without human forgetting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معمارية مختلفة تحتاج نسخة صورة لها.",
      "Buildx اسم واحد لنسخ معماريات.",
      "ذاكرة بعيدة تجعل CI سريعًا.",
      "CI يبني ويفحص ويدفع بانضباط مكتوب.",
      "صلاحيات دنيا وإجراءات مثبتة تحمي سلسلة إمداد.",
    ],
    takeawaysEn: [
      "Different architecture needs its image variant.",
      "Buildx one name for architecture variants.",
      "Remote cache makes CI fast.",
      "CI builds/scans/pushes written discipline.",
      "Minimal permissions/pinned actions protect supply chain.",
    ],
    glossary: [
      {
        term: "Buildx",
        definition: {
          ar: "أداة بناء متقدم متعدد منصات.",
          en: "Advanced multi-platform builder.",
        },
      },
      {
        term: "Platform",
        definition: {
          ar: "معمارية ونظام هدف كـlinux/arm64.",
          en: "Target OS/architecture.",
        },
      },
      {
        term: "Manifest list",
        definition: {
          ar: "قائمة نسخ معماريات تحت وسم.",
          en: "Architecture variants under tag.",
        },
      },
      {
        term: "CI",
        definition: {
          ar: "تكامل مستمر تلقائي عند تغيير.",
          en: "Automated integration on change.",
        },
      },
      {
        term: "Remote cache",
        definition: {
          ar: "ذاكرة طبقات بعيدة مشتركة.",
          en: "Shared remote layer cache.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: multi-arch build\ndocker buildx build --platform linux/amd64,linux/arm64 -t YOURNAME/shop:1.1.0 --push .",
    quiz: [
      {
        questionAr: "exec format error عند تشغيل صورة على خادم ARM. السبب؟",
        questionEn: "Exec format error running image on ARM server. Cause?",
        optionsAr: [
          "منفذ مشغول",
          "صورة معمارية مختلفة؛ ابنِ arm64 أو متعددًا",
          "وسم طويل",
          "حجم كبير",
        ],
        optionsEn: [
          "Port busy",
          "Wrong architecture image; build arm64/multi",
          "Tag long",
          "Size large",
        ],
        answer: 1,
        explanationAr: "لغة آلة مختلفة لا تعمل.",
        explanationEn: "Different machine language cannot run.",
      },
      {
        questionAr: "بناء CI من صفر كل مرة بطيء. تسريع بنيوي؟",
        questionEn: "CI build from zero slow every time. Structural speedup?",
        optionsAr: [
          "حذف اعتماديات",
          "وسم latest",
          "ذاكرة بناء بعيدة وترتيب أسطر ذاكرة",
          "منفذ محلي",
        ],
        optionsEn: [
          "Delete dependencies",
          "Latest tag",
          "Remote cache plus cache line ordering",
          "Local port",
        ],
        answer: 2,
        explanationAr: "طبقات محفوظة لا تُبنى مرتين.",
        explanationEn: "Cached layers not built twice.",
      },
      {
        questionAr: "خط نشر برمز واسع وإجراءات متحركة. خطر سلسلة إمداد؟",
        questionEn:
          "Publish pipeline broad token, moving actions. Supply-chain risk?",
        optionsAr: [
          "بطء فقط",
          "حجم صورة",
          "اسم طويل",
          "اختراق أو تغيير ينشر خبيثًا باسمك",
        ],
        optionsEn: [
          "Only slowness",
          "Image size",
          "Long name",
          "Compromise/change publishes malicious in your name",
        ],
        answer: 3,
        explanationAr: "قيّد صلاحيات وثبّت إجراءات.",
        explanationEn: "Restrict permissions, pin actions.",
      },
      {
        questionAr: "دفع يدوي latest بلا فحص أحيانًا. بديل منضبط؟",
        questionEn:
          "Manual latest push, sometimes no scan. Disciplined alternative?",
        optionsAr: [
          "CI بوسم إصدار يبني ويفحص ويدفع",
          "دفع أسرع",
          "حذف مستودع",
          "صورة أكبر",
        ],
        optionsEn: [
          "CI on version tag builds/scans/pushes",
          "Faster push",
          "Delete registry",
          "Bigger image",
        ],
        answer: 0,
        explanationAr: "انضباط مكتوب لا ذاكرة بشرية.",
        explanationEn: "Written discipline, not human memory.",
      },
    ],
  },
];
