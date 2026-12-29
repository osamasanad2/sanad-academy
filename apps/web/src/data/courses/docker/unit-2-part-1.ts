import type { CourseLesson } from "@/data/course-types";

export const dockerUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "first-dockerfile-build-own-app",
    titleAr: "أول Dockerfile: ابنِ صورة تطبيقك بنفسك (Build Your Own Image)",
    titleEn: "Your first Dockerfile: build your own application image",
    summaryAr:
      "من تشغيل صور جاهزة إلى صناعة صورتك: ملف Dockerfile وصفة بناء، وأوامر FROM وWORKDIR وCOPY وCMD، وبناء تطبيق Python صغير وتشغيله وفتحه في المتصفح.",
    summaryEn:
      "From running ready images to making your own: a Dockerfile is a build recipe; FROM, WORKDIR, COPY, CMD; build a small Python app, run it, open it in the browser.",
    duration: "70 دقيقة",
    source:
      "https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/",
    prerequisitesAr: [
      "الوحدة الأولى: تشغيل حاويات وصور ووسوم ومنافذ.",
      "محرر نصوص لكتابة ملفين صغيرين.",
    ],
    prerequisitesEn: [
      "Unit one: containers, images, tags, ports.",
      "A text editor for two small files.",
    ],
    objectivesAr: [
      "شرح Dockerfile كوصفة بناء طبقات.",
      "كتابة FROM وWORKDIR وCOPY وCMD بمعناها.",
      "بناء صورة بوسم خاص بك.",
      "تشغيل صورتك ونشر منفذها والتحقق.",
      "إعادة البناء بعد تعديل وملاحظة الطبقات.",
    ],
    objectivesEn: [
      "Explain Dockerfile as a layer build recipe.",
      "Write FROM, WORKDIR, COPY, CMD with meaning.",
      "Build an image with your own tag.",
      "Run your image, publish port, verify.",
      "Rebuild after an edit and observe layers.",
    ],
    explanationAr: [
      "Dockerfile ملف نصي اسمه Dockerfile بلا امتداد، كل سطر فيه تعليمة بناء تصنع طبقة. هو وصفة صورتك القابلة للتكرار والمشاركة والمراجعة في Git، بدل تعديلات يدوية داخل حاوية تختفي. من يملك Dockerfile يستطيع إعادة بناء الصورة نفسها في أي وقت.",
      "FROM يختار الصورة الأساس التي تبدأ منها: نظام ولغة جاهزان كـpython:3.12-slim. اختيار أساس رسمي مثبت الإصدار قرار أمن وحجم معًا. وWORKDIR يحدد مجلد العمل داخل الصورة فلا تتوه ملفاتك في جذر النظام.",
      "COPY ينقل ملفات من حاسوبك إلى الصورة وقت البناء، وCMD يحدد الأمر الافتراضي عند تشغيل حاوية من الصورة. الفرق الجوهري: COPY يحدث مرة عند البناء، وCMD يحدث كل مرة تبدأ حاوية. خلط وقت البناء بوقت التشغيل مصدر نصف أخطاء المبتدئين.",
      "سياق البناء (Build Context) المجلد الذي ترسله لـDocker عند البناء، والنقطة في آخر أمر البناء تعنيه. كل ما في السياق قد يدخل الصورة إن نسخته، فاجعل مجلد مشروعك نظيفًا صغيرًا؛ درس .dockerignore التالي يحرسه.",
    ],
    explanationEn: [
      "A Dockerfile is a text file named Dockerfile with no extension; each line is a build instruction making a layer. It is your image recipe—repeatable, shareable, reviewable in Git—instead of hand edits vanishing in a container. Whoever has the Dockerfile can rebuild the same image anytime.",
      "FROM chooses the base image you start from: ready system and language like python:3.12-slim. Choosing an official pinned base is a security and size decision together. WORKDIR sets the working folder inside the image so files do not get lost in the system root.",
      "COPY moves files from your computer into the image at build time; CMD sets the default command when a container starts. Crucial difference: COPY happens once at build, CMD every container start. Confusing build time with runtime causes half of beginner errors.",
      "The build context is the folder you send Docker at build; the dot at the end of the build command means it. Anything in context may enter the image if copied, so keep project folder clean and small; next lesson's .dockerignore guards it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تطبيق من ثلاثة أسطر",
          en: "Start here: easy example first — a three-line app",
        },
        paragraphs: {
          ar: [
            "تطبيقنا الأول خادم Python جاهز في المكتبة القياسية يقدم ملفات مجلده. صفحة HTML واحدة وخادم بسطر أمر: أبسط تطبيق حقيقي ممكن.",
          ],
          en: [
            "Our first app is Python's built-in server serving its folder files. One HTML page and a one-line server: the simplest real app possible.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "mkdir sanad-app && cd sanad-app\necho '<h1>Hello from my container</h1>' > index.html\nls",
          explanation: {
            ar: "سطرًا سطرًا: (1) mkdir ينشئ مجلد sanad-app و&& تعني «ثم» وcd يدخله. (2) echo يطبع نص HTML و> يحفظه في index.html بدل الشاشة. (3) ls يعرض ملفات المجلد تأكيدًا. جرّب تغييرًا: عدّل نص الترحيب باسمك وسيظهر لاحقًا في متصفحك من داخل حاويتك.",
            en: "Line by line: (1) mkdir creates sanad-app, && means 'then', cd enters it. (2) echo prints HTML text, > saves into index.html instead of screen. (3) ls lists folder as confirmation. Try: change greeting to your name; it will appear in browser from your container.",
          },
          expectedOutput: "index.html",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا برمجة معقدة بعد",
            en: "Note: no complex programming yet",
          },
          body: {
            ar: "الهدف اليوم مهارة الحاوية لا اللغة؛ تطبيق بسيط يجعل كل خطأ خطأ Docker واضحًا لا خطأ شيفرة.",
            en: "Today's goal is container skill not language; a simple app makes every error clearly a Docker error, not code.",
          },
        },
      },
      {
        title: {
          ar: "اكتب Dockerfile وابنِ الصورة",
          en: "Write the Dockerfile and build the image",
        },
        paragraphs: {
          ar: [
            "أربعة أسطر وصفة كاملة: أساس Python، مجلد عمل، نسخ الصفحة، أمر تشغيل الخادم. ثم أمر بناء واحد بوسمك الخاص.",
          ],
          en: [
            "Four lines, a complete recipe: Python base, work folder, copy page, server start command. Then one build command with your own tag.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            'FROM python:3.12-slim\nWORKDIR /app\nCOPY index.html .\nCMD ["python", "-m", "http.server", "8000"]',
          explanation: {
            ar: "سطرًا سطرًا: (1) FROM يبدأ من صورة Python رسمية خفيفة slim بإصدار مثبت. (2) WORKDIR /app يجعل مجلد العمل /app داخل الصورة. (3) COPY index.html . ينسخ صفحتك من مجلد المشروع إلى مجلد العمل، والنقطة تعني «هنا». (4) CMD بصيغة قائمة يشغّل خادم Python على منفذ 8000 عند بدء الحاوية. جرّب لاحقًا: غيّر 8000 وستحتاج تغيير المنفذ المنشور معه.",
            en: "Line by line: (1) FROM starts from official slim Python pinned version. (2) WORKDIR /app sets work folder inside image. (3) COPY index.html . copies your page from project folder to work folder; dot means 'here'. (4) CMD list form runs Python server on port 8000 at container start. Try later: change 8000 and published port must change too.",
          },
          expectedOutput: "# Dockerfile saved next to index.html",
        },
        table: {
          title: {
            ar: "قرار: أي صورة أساس؟",
            en: "Decision: which base image?",
          },
          headers: {
            ar: ["الحاجة", "الأساس", "لماذا"],
            en: ["Need", "Base", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق Python عام",
                "python:3.12-slim",
                "توازن حجم وتوافق",
              ],
              cellsEn: [
                "General Python app",
                "python:3.12-slim",
                "Size/compatibility balance",
              ],
            },
            {
              cellsAr: [
                "أصغر حجم ممكن",
                "python:3.12-alpine",
                "صغير لكن مكتبات مختلفة",
              ],
              cellsEn: [
                "Smallest possible",
                "python:3.12-alpine",
                "Small but different libraries",
              ],
            },
            {
              cellsAr: [
                "موقع ثابت فقط",
                "nginx:1.27-alpine",
                "خادم ويب جاهز صغير",
              ],
              cellsEn: [
                "Static site only",
                "nginx:1.27-alpine",
                "Ready small web server",
              ],
            },
            {
              cellsAr: [
                "أدوات نظام كاملة للتجربة",
                "debian:12",
                "كبير لكن مألوف",
              ],
              cellsEn: [
                "Full system tools to experiment",
                "debian:12",
                "Large but familiar",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: CMD بصيغة القائمة",
            en: "Tip: CMD in list form",
          },
          body: {
            ar: 'CMD ["python", ...] يشغّل تطبيقك مباشرة فيستلم إشارات الإيقاف؛ صيغة النص تمر عبر صدفة تخفي الإشارات.',
            en: 'CMD ["python", ...] runs your app directly receiving stop signals; text form goes through a shell hiding signals.',
          },
        },
      },
      {
        title: {
          ar: "ابنِ وشغّل وافتح في المتصفح",
          en: "Build, run, open in browser",
        },
        paragraphs: {
          ar: [
            "البناء يحوّل الوصفة لصورة بوسم sanad-app:1.0، والتشغيل يحوّل الصورة لحاوية بمنفذ منشور. افتح localhost:8000 وسترى صفحتك من صنعك.",
          ],
          en: [
            "Build turns recipe into image tagged sanad-app:1.0; run turns image into container with published port. Open localhost:8000 and see your own page.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker build -t sanad-app:1.0 .\ndocker run -d --name sanad-app -p 127.0.0.1:8000:8000 sanad-app:1.0\ncurl http://localhost:8000",
          explanation: {
            ar: "سطرًا سطرًا: (1) build يبني، و-t sanad-app:1.0 يسمي الصورة ووسمها، والنقطة سياق البناء أي مجلدك الحالي. مخرجاته خطوات طبقات. (2) run يشغّل صورتك خلفية باسم ومنفذ محلي 8000 إلى 8000. (3) curl يطلب الصفحة من الطرفية كالمتصفح ويطبع HTML. جرّب: عدّل index.html وأعد البناء بوسم 1.1 وشغّلها بمنفذ آخر وقارن.",
            en: "Line by line: (1) build builds, -t sanad-app:1.0 names image/tag, dot is build context your current folder; output is layer steps. (2) run starts your image detached, named, local port 8000 to 8000. (3) curl requests page from terminal like browser, prints HTML. Try: edit index.html, rebuild as 1.1, run on another port, compare.",
          },
          expectedOutput:
            "[+] Building 2.1s (7/7) FINISHED\n=> => naming to docker.io/library/sanad-app:1.0\n<h1>Hello from my container</h1>",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: تعديل الملف لا يحدّث الحاوية العاملة",
            en: "Warning: editing file does not update running container",
          },
          body: {
            ar: "الصورة قالب جامد بُني من نسخة الملف وقت البناء؛ عدّل ثم أعد البناء ثم أعد إنشاء الحاوية، بهذا الترتيب.",
            en: "Image is frozen template built from file version at build time; edit, rebuild, recreate container—in that order.",
          },
        },
      },
      {
        title: {
          ar: "Dockerfile تطبيق بايثون من قاعدة لأمر تشغيل",
          en: "Python app Dockerfile from base to run command",
        },
        paragraphs: {
          ar: [
            "ملف Dockerfile وصفة صورة: قاعدة رسمية صغيرة، ومجلد عمل، ونسخ اعتماديات وتثبيتها، ونسخ كود، وأمر تشغيل. ترتيب اعتماديات قبل كود يستغل ذاكرة طبقات: تغيير كود لا يعيد تثبيت مكتبات. في الكود Dockerfile بايثون وبناء وتشغيل وطلب؛ صورة مبنية محليًا بوسم إصدار تعمل كصور رسمية. ومستخدم غير جذر داخل حاوية أمان أساسي من أول صورة.",
            "وابنِ من مجلد مشروع نظيف بملف تجاهل يستبعد بيئات افتراضية وأسرارًا وملفات ضخمة من سياق بناء. واختبر صورة من الصفر بلا ذاكرة بناء أحيانًا لكشف اعتماديات منسية. وأمر تشغيل بصيغة قائمة بلا صدفة يمرر إشارات إيقاف لتطبيق مباشرة. أول صورة تطبيقك تحول مشروعًا يعمل على جهازك لبيئة قابلة نقل وتشغيل أي مكان Docker.",
          ],
          en: [
            "A Dockerfile is an image recipe: a small official base, a work directory, copying dependencies and installing them, copying code, and a run command. Ordering dependencies before code exploits layer cache: a code change does not reinstall libraries. In the code, a Python Dockerfile, build, run, and request; a locally built image with a version tag works like official images. A non-root user inside the container is basic safety from the first image.",
            "Build from a clean project folder with an ignore file excluding virtual environments, secrets, and huge files from build context. Test the image from scratch without build cache sometimes to reveal forgotten dependencies. A run command in list form without a shell passes stop signals to the application directly. Your first app image turns a project working on your machine into an environment portable and runnable anywhere Docker is.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER nobody\nEXPOSE 8000\nCMD [\"python\", \"app.py\"]\n# docker build -t store:1.0 .\n# docker run -d -p 8000:8000 store:1.0",
          explanation: {
            ar: "وصفة صورة بقاعدة صغيرة واعتماديات قبل كود ومستخدم غير جذر وأمر تشغيل قائمة، تبنى وتشغل بوسم إصدار.",
            en: "An image recipe with small base, dependencies before code, non-root user, and list run command, built and run with a version tag.",
          },
          expectedOutput: "docker build -t store:1.0 .\ndocker run -d -p 8000:8000 store:1.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان النقطة في أمر البناء",
          en: "Mistake: forgetting dot in build command",
        },
        body: {
          ar: "النقطة سياق البناء؛ بدونها لا يعرف Docker أين ملفاتك.",
          en: "Dot is build context; without it Docker cannot find files.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Dockerfile.txt بامتداد",
          en: "Mistake: Dockerfile.txt with extension",
        },
        body: {
          ar: "الاسم Dockerfile حرفيًا بلا امتداد؛ محررك قد يضيف .txt خفية.",
          en: "Name is exactly Dockerfile; editor may hide .txt.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع تحديث الحاوية بتعديل الملف",
          en: "Mistake: expecting container update from file edit",
        },
        body: {
          ar: "أعد البناء والإنشاء؛ الصورة جامدة.",
          en: "Rebuild and recreate; image is frozen.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: صفحتك الخاصة", en: "Exercise: your own page" },
        prompt: {
          ar: "ابنِ صورة بصفحتك الشخصية ووسم my-app:1.0 وشغّلها على 8001 وتحقق بـcurl.",
          en: "Build image with your personal page tagged my-app:1.0, run on 8001, verify with curl.",
        },
        requirements: {
          ar: ["صفحة باسمك تظهر بـcurl."],
          en: ["Page with your name shown by curl."],
        },
        hint: {
          ar: "غيّر النص والوسم والمنفذ الأيسر.",
          en: "Change text, tag, left port.",
        },
        solution: {
          language: "bash",
          code: "docker build -t my-app:1.0 .\ndocker run -d --name my-app -p 127.0.0.1:8001:8000 my-app:1.0\ncurl http://localhost:8001",
          explanation: {
            ar: "نفس الوصفة بهويتك ومنفذك.",
            en: "Same recipe, your identity and port.",
          },
        },
      },
      {
        title: { ar: "تمرين: إصدار ثانٍ", en: "Exercise: a second version" },
        prompt: {
          ar: "عدّل الصفحة وابنِ my-app:1.1 وشغّلها بجانب 1.0 بمنفذ مختلف وقارن المخرجات.",
          en: "Edit page, build my-app:1.1, run beside 1.0 on different port, compare outputs.",
        },
        requirements: {
          ar: ["نسختان تعملان معًا بصفحتين مختلفتين."],
          en: ["Two versions running with different pages."],
        },
        hint: {
          ar: "وسم واسم ومنفذ أيسر مختلف لكل نسخة.",
          en: "Different tag, name, left port each.",
        },
        solution: {
          language: "bash",
          code: "docker build -t my-app:1.1 .\ndocker run -d --name my-app2 -p 127.0.0.1:8002:8000 my-app:1.1\ncurl http://localhost:8001; curl http://localhost:8002",
          explanation: {
            ar: "إصداران من قالبين يعملان جنبًا لجنب؛ قوة الوسوم.",
            en: "Two versions from two templates side by side; tag power.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Dockerfile وصفة بناء كل سطر طبقة.",
      "FROM أساس وWORKDIR مجلد وCOPY نسخ بناء وCMD أمر تشغيل.",
      "البناء بالنقطة سياقًا والوسم اسمًا.",
      "تعديل ملف يحتاج إعادة بناء وإنشاء.",
      "صيغة قائمة CMD تستلم إشارات الإيقاف.",
    ],
    takeawaysEn: [
      "Dockerfile is build recipe, each line a layer.",
      "FROM base, WORKDIR folder, COPY build copy, CMD run command.",
      "Build with dot context and tag name.",
      "File edit needs rebuild and recreate.",
      "List-form CMD receives stop signals.",
    ],
    glossary: [
      {
        term: "Dockerfile",
        definition: {
          ar: "ملف وصفة بناء الصورة.",
          en: "Image build recipe file.",
        },
      },
      {
        term: "Base image",
        definition: { ar: "صورة أساس تبدأ منها.", en: "Starting image." },
      },
      {
        term: "Build context",
        definition: { ar: "مجلد يُرسل للبناء.", en: "Folder sent to build." },
      },
      {
        term: "CMD",
        definition: {
          ar: "أمر افتراضي عند بدء الحاوية.",
          en: "Default command at container start.",
        },
      },
      {
        term: "WORKDIR",
        definition: {
          ar: "مجلد العمل داخل الصورة.",
          en: "Working folder inside image.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Docker demo: your first image\n# FROM python:3.12-slim\n# WORKDIR /app\n# COPY index.html .\n# CMD ["python", "-m", "http.server", "8000"]\ndocker build -t sanad-app:1.0 .',
    quiz: [
      {
        questionAr: "عدّلت index.html والحاوية العاملة تعرض القديمة. لماذا؟",
        questionEn: "Edited index.html, running container shows old. Why?",
        optionsAr: [
          "المتصفح يخزن فقط",
          "المنفذ تغير",
          "Python بطيء",
          "الصورة بُنيت من نسخة وقت البناء؛ أعد البناء والإنشاء",
        ],
        optionsEn: [
          "Browser cache only",
          "Port changed",
          "Python slow",
          "Image built from build-time copy; rebuild/recreate",
        ],
        answer: 3,
        explanationAr: "القالب جامد؛ التعديل يدخل ببناء جديد.",
        explanationEn: "Template frozen; edit enters via new build.",
      },
      {
        questionAr: "النقطة في docker build -t app:1.0 . تعني؟",
        questionEn: "Dot in docker build -t app:1.0 . means?",
        optionsAr: [
          "سياق البناء: مجلدي الحالي",
          "نهاية جملة",
          "حاوية واحدة",
          "لا شيء",
        ],
        optionsEn: [
          "Build context: my current folder",
          "Sentence end",
          "One container",
          "Nothing",
        ],
        answer: 0,
        explanationAr: "النقطة ترسل مجلدك سياقًا للبناء.",
        explanationEn: "Dot sends your folder as context.",
      },
      {
        questionAr: "أي تعليمة تحدث عند بدء الحاوية لا البناء؟",
        questionEn: "Which instruction happens at container start, not build?",
        optionsAr: ["FROM", "CMD", "COPY", "WORKDIR"],
        optionsEn: ["FROM", "CMD", "COPY", "WORKDIR"],
        answer: 1,
        explanationAr: "CMD أمر التشغيل الافتراضي كل بدء.",
        explanationEn: "CMD default run command each start.",
      },
      {
        questionAr: "ملفك اسمه Dockerfile.txt والبناء يفشل. الحل؟",
        questionEn: "File named Dockerfile.txt, build fails. Fix?",
        optionsAr: [
          "كبّر القرص",
          "غيّر المنفذ",
          "أعد تسميته Dockerfile بلا امتداد",
          "احذف الصورة",
        ],
        optionsEn: [
          "Enlarge disk",
          "Change port",
          "Rename to Dockerfile, no extension",
          "Delete image",
        ],
        answer: 2,
        explanationAr: "الاسم حرفي بلا امتداد.",
        explanationEn: "Name literal, no extension.",
      },
    ],
  },
  {
    slug: "dockerfile-instructions-cache-ignore",
    titleAr:
      "تعليمات Dockerfile بعمق (Instructions): RUN وENV وARG وEXPOSE وذاكرة البناء (.dockerignore)",
    titleEn:
      "Dockerfile instructions in depth: RUN, ENV, ARG, EXPOSE, build cache, .dockerignore",
    summaryAr:
      "تكمل لغة Dockerfile: RUN لتثبيت الاعتماديات، وENV وARG للمتغيرات، وEXPOSE توثيق منفذ، وENTRYPOINT مقابل CMD، وترتيب الأسطر لذاكرة بناء سريعة، و.dockerignore لحماية السياق والأسرار.",
    summaryEn:
      "Complete the Dockerfile language: RUN for dependencies, ENV/ARG variables, EXPOSE port documentation, ENTRYPOINT vs CMD, line ordering for fast build cache, .dockerignore guarding context and secrets.",
    duration: "75 دقيقة",
    source: "https://docs.docker.com/reference/dockerfile/",
    prerequisitesAr: ["الدرس السابق: بنيت أول صورة بـFROM وCOPY وCMD."],
    prerequisitesEn: ["Previous: built first image with FROM/COPY/CMD."],
    objectivesAr: [
      "استخدام RUN وENV وARG وEXPOSE بمعناها الدقيق.",
      "التمييز بين ENTRYPOINT وCMD ودمجهما.",
      "ترتيب الأسطر لاستغلال ذاكرة البناء.",
      "كتابة .dockerignore يحمي الأسرار والحجم.",
      "تثبيت اعتماديات Python من requirements.",
    ],
    objectivesEn: [
      "Use RUN, ENV, ARG, EXPOSE precisely.",
      "Distinguish and combine ENTRYPOINT and CMD.",
      "Order lines to exploit build cache.",
      "Write .dockerignore protecting secrets/size.",
      "Install Python dependencies from requirements.",
    ],
    explanationAr: [
      "RUN ينفّذ أمرًا وقت البناء ويحفظ نتيجته طبقة: تثبيت مكتبات أو إنشاء مستخدم. وENV يضع متغير بيئة داخل الصورة يرثه التطبيق وقت التشغيل، وARG متغير وقت بناء فقط يختفي من الحاوية. سر في ARG يبقى في تاريخ الصورة فلا أسرار فيه أبدًا.",
      "EXPOSE توثيق يعلن أن التطبيق يستمع على منفذ، لكنه لا ينشر شيئًا؛ النشر الفعلي بـ-p وقت التشغيل. من يظن EXPOSE يفتح الباب سيحدق بصفحة لا تفتح. هو عقد معلوماتي لأدوات وفرق، لا آلية شبكة.",
      'ENTRYPOINT الأمر الثابت الذي لا يتغير وCMD وسائطه الافتراضية القابلة للاستبدال عند التشغيل. معًا: ENTRYPOINT ["python","app.py"] وCMD ["--port","8000"] فيستطيع المشغّل تغيير المنفذ دون كسر هوية التطبيق. وحده CMD يكفي معظم التطبيقات البسيطة.',
      "ذاكرة البناء (Build Cache): طبقة لم يتغير مدخلها تُعاد من الذاكرة فورًا، وأول طبقة متغيرة تبطل ما بعدها. لذلك انسخ ملف الاعتماديات وثبّتها قبل نسخ شيفرتك المتغيرة يوميًا، فيبقى التثبيت البطيء مخزنًا ولا يُعاد إلا بتغير الاعتماديات فعلًا.",
    ],
    explanationEn: [
      "RUN executes at build time saving result as layer: installing libraries or creating user. ENV sets an environment variable in image inherited at runtime; ARG is build-time only, absent from container. A secret in ARG remains in image history—never secrets there.",
      "EXPOSE documents that app listens on a port but publishes nothing; actual publishing is -p at runtime. Whoever thinks EXPOSE opens the door stares at a page that never loads. It is an information contract for tools/teams, not a network mechanism.",
      'ENTRYPOINT is the fixed command; CMD its default arguments replaceable at runtime. Together: ENTRYPOINT ["python","app.py"] and CMD ["--port","8000"] lets operator change port without breaking app identity. CMD alone suffices for most simple apps.',
      "Build cache: unchanged layer reused instantly; first changed layer invalidates all after it. So copy dependency file and install before copying daily-changing code; slow install stays cached, redone only when dependencies truly change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اعتماديات قبل الشيفرة",
          en: "Start here: easy example first — dependencies before code",
        },
        paragraphs: {
          ar: [
            "تطبيق Python بمكتبة Flask: ملف requirements.txt يسرد الاعتماديات، وDockerfile يثبتها قبل نسخ الشيفرة. هذا الترتيب وحده يختصر دقائق من كل بناء لاحق.",
          ],
          en: [
            "A Python app with Flask library: requirements.txt lists dependencies; Dockerfile installs them before copying code. This ordering alone saves minutes every later build.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            'FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY app.py .\nEXPOSE 8000\nCMD ["python", "app.py"]',
          explanation: {
            ar: "سطرًا سطرًا: (1) أساس Python خفيف. (2) مجلد عمل /app. (3) نسخ قائمة الاعتماديات وحدها أولًا. (4) RUN يثبتها وقت البناء و--no-cache-dir يمنع تخزين ملفات مؤقتة تضخم الصورة. (5) نسخ الشيفرة بعد التثبيت فتغيرها لا يبطل طبقة التثبيت. (6) EXPOSE يوثق منفذ 8000 دون نشره. (7) CMD يشغّل التطبيق عند بدء الحاوية. جرّب: عدّل app.py وأعد البناء ولاحظ CACHED عند خطوة التثبيت.",
            en: "Line by line: (1) slim Python base. (2) work folder /app. (3) copy dependency list alone first. (4) RUN installs at build; --no-cache-dir avoids temp files bloating image. (5) copy code after install so its change does not invalidate install layer. (6) EXPOSE documents 8000 without publishing. (7) CMD runs app at container start. Try: edit app.py, rebuild, notice CACHED at install step.",
          },
          expectedOutput:
            "=> CACHED [4/6] RUN pip install --no-cache-dir -r requirements.txt",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: CACHED كلمة النجاح",
            en: "Note: CACHED is the success word",
          },
          body: {
            ar: "ظهور CACHED عند خطوات بطيئة يعني ترتيبك صحيح؛ غيابها كل بناء يعني نسخ شيفرة قبل اعتماديات.",
            en: "CACHED on slow steps means ordering right; its absence every build means code copied before dependencies.",
          },
        },
      },
      {
        title: {
          ar: "ENV وARG وENTRYPOINT بلا خلط",
          en: "ENV, ARG, ENTRYPOINT without confusion",
        },
        paragraphs: {
          ar: [
            "ثلاثة مفاهيم تُخلط دائمًا: ENV يعيش في الحاوية، وARG يموت بعد البناء، وENTRYPOINT هوية ثابتة وCMD وسائط قابلة للتغيير. مثال واحد يفرقها كلها.",
          ],
          en: [
            "Three always-confused concepts: ENV lives in container, ARG dies after build, ENTRYPOINT fixed identity and CMD changeable arguments. One example separates all.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            'ARG APP_VERSION=1.0\nENV APP_ENV=production PORT=8000\nLABEL version=$APP_VERSION\nENTRYPOINT ["python", "app.py"]\nCMD ["--port", "8000"]',
          explanation: {
            ar: "سطرًا سطرًا: (1) ARG متغير بناء بقيمة افتراضية يُمرر بـ--build-arg ولا يوجد داخل الحاوية. (2) ENV متغيران يعيشان في الصورة ويرثهما التطبيق. (3) LABEL يلصق وسم وصف بالصورة مستخدمًا قيمة ARG. (4) ENTRYPOINT أمر ثابت هو التطبيق نفسه. (5) CMD وسائط افتراضية يستبدلها المشغّل عند docker run بوسائط أخرى. جرّب: شغّل بوسيط --port 9000 ولاحظ تغير المنفذ وبقاء التطبيق.",
            en: "Line by line: (1) ARG build variable with default, passed via --build-arg, absent in container. (2) ENV two variables living in image inherited by app. (3) LABEL attaches description using ARG value. (4) ENTRYPOINT fixed command, the app itself. (5) CMD default arguments operator replaces at docker run. Try: run with --port 9000, port changes, app stays.",
          },
          expectedOutput:
            "# docker run app:1.0 --port 9000  -> app listens on 9000",
        },
        table: {
          title: {
            ar: "قرار: ENV أم ARG أم متغير تشغيل؟",
            en: "Decision: ENV, ARG, or runtime variable?",
          },
          headers: {
            ar: ["القيمة", "الأداة", "لماذا"],
            en: ["Value", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["إصدار يلصق بالصورة", "ARG + LABEL", "معلومة بناء فقط"],
              cellsEn: [
                "Version stamped on image",
                "ARG + LABEL",
                "Build info only",
              ],
            },
            {
              cellsAr: ["وضع إنتاج افتراضي", "ENV", "يرثه التطبيق دائمًا"],
              cellsEn: [
                "Default production mode",
                "ENV",
                "App always inherits",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور قاعدة",
                "متغير تشغيل أو مدير أسرار",
                "لا تدخل الصورة أبدًا",
              ],
              cellsEn: [
                "Database password",
                "Runtime var or secret manager",
                "Never enters image",
              ],
            },
            {
              cellsAr: [
                "منفذ يغيره المشغّل",
                "CMD وسيط أو ENV",
                "قرار وقت تشغيل",
              ],
              cellsEn: [
                "Operator-changed port",
                "CMD argument or ENV",
                "Runtime decision",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا سر في ARG ولا ENV بالصورة",
            en: "Security: no secret in ARG or image ENV",
          },
          body: {
            ar: "كلاهما يُقرأ من تاريخ الصورة وفحصها؛ الأسرار وقت تشغيل من مدير أسرار فقط.",
            en: "Both readable from image history/inspect; secrets at runtime from secret manager only.",
          },
        },
      },
      {
        title: {
          ar: ".dockerignore: حارس السياق",
          en: ".dockerignore: context guard",
        },
        paragraphs: {
          ar: [
            "ملف .dockerignore يسرد ما لا يُرسل لسياق البناء أصلًا: أسرار وملفات ضخمة ومجلدات اعتماديات محلية. يحمي من تسرب سر بـCOPY . . العشوائي ويسرّع كل بناء.",
          ],
          en: [
            ".dockerignore lists what never enters build context: secrets, huge files, local dependency folders. It prevents secret leak via careless COPY . . and speeds every build.",
          ],
        },
        code: {
          language: "text",
          snippet:
            ".env\n.env.*\n.git\nnode_modules\n__pycache__\n*.log\n!.env.example",
          explanation: {
            ar: "سطرًا سطرًا: (1) استبعاد ملف الأسرار. (2) كل ملفات بيئة بأي لاحقة. (3) تاريخ Git الضخم والحساس. (4) اعتماديات محلية تُثبت داخل الصورة من جديد. (5) ملفات Python المؤقتة. (6) سجلات لا مكان لها بصورة. (7) علامة ! تستثني مثال البيئة الآمن فيدخل. جرّب: ضع ملفًا ضخمًا بمجلدك وابنِ قبل وبعد .dockerignore وقارن حجم السياق المرسل.",
            en: "Line by line: (1) exclude secrets file. (2) all env files any suffix. (3) huge sensitive Git history. (4) local dependencies reinstalled in image. (5) Python temp files. (6) logs have no place in image. (7) ! excepts safe env example back in. Try: put huge file in folder, build before/after .dockerignore, compare context size.",
          },
          expectedOutput:
            "=> transferring context: 12.4kB (was 180MB before .dockerignore)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: COPY . . بلا حارس خطر",
            en: "Warning: COPY . . without guard is danger",
          },
          body: {
            ar: "نسخ كل شيء بلا .dockerignore قد يخبز .env ومفاتيحك داخل صورة تُنشر للعالم.",
            en: "Copying everything without .dockerignore may bake .env and keys into an image published to the world.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرة طبقات وملف تجاهل يسرعان بناء ويحميا أسرارًا",
          en: "Layer cache and ignore file speeding builds and protecting secrets",
        },
        paragraphs: {
          ar: [
            "تعليمات Dockerfile بترتيب تغير: قاعدة واعتماديات نادرة تغير أولًا، وكود متكرر أخيرًا، فذاكرة طبقات تعيد استخدام ما لم يتغير. ARG قيمة وقت بناء كإصدار، وENV قيمة وقت تشغيل كوضع تطبيق، وخلطهما يسرب أو يفقد إعدادًا. في الكود Dockerfile بترتيب ذاكرة وملف تجاهل؛ سر في ARG قد يسكن تاريخ صورة فلا أسرار بناء صريحة. وEXPOSE توثيق منفذ لا نشر فعلي.",
            "وملف .dockerignore يستبعد .git وبيئات افتراضية وملفات بيئة ونتائج بناء من سياق يرسل لمحرك، فيسرع بناء ويمنع تسرب سر بنسخ شامل. وكل RUN طبقة؛ دمج أوامر مرتبطة وتنظيف ذاكرة حزم في نفس طبقة يصغر صورة. ونسخ محدد الملفات خير من نسخ كل شيء يبطل ذاكرة عند أي تغيير تافه. بناء سريع آمن عادة ترتيب وتجاهل، لا حيلة غامضة.",
          ],
          en: [
            "Dockerfile instructions in change order: base and rarely-changing dependencies first, frequently-changing code last, so layer cache reuses what did not change. ARG is a build-time value like a version, ENV is a runtime value like app mode, and mixing them leaks or loses configuration. In the code, a Dockerfile with cache order and an ignore file; a secret in ARG may live in image history, so no explicit build secrets. EXPOSE documents a port, not actual publishing.",
            "A .dockerignore file excludes .git, virtual environments, environment files, and build outputs from the context sent to the engine, speeding builds and preventing secret leakage by blanket copy. Each RUN is a layer; combining related commands and cleaning package cache in the same layer shrinks the image. Copying specific files beats copying everything invalidating cache at any trivial change. A fast safe build is an ordering and ignoring habit, not an obscure trick.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet: "FROM python:3.12-slim\nWORKDIR /app\nARG APP_VERSION=dev\nENV APP_MODE=production\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY app.py .\nEXPOSE 8000\nCMD [\"python\", \"app.py\"]\n# .dockerignore: .git, .venv, .env, __pycache__",
          explanation: {
            ar: "اعتماديات قبل كود لذاكرة طبقات، وARG بناء وENV تشغيل منفصلان، وملف تجاهل يحمي أسرارًا ويسرع سياقًا.",
            en: "Dependencies before code for layer cache, build ARG and runtime ENV separate, and an ignore file protecting secrets and speeding context.",
          },
          expectedOutput: ".dockerignore: .git, .venv, .env, __pycache__",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: EXPOSE يفتح المنفذ ظنًا",
          en: "Mistake: thinking EXPOSE opens port",
        },
        body: {
          ar: "توثيق فقط؛ النشر بـ-p وقت التشغيل.",
          en: "Documentation only; publish with -p at runtime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ الشيفرة قبل الاعتماديات",
          en: "Mistake: copying code before dependencies",
        },
        body: {
          ar: "كل تعديل شيفرة يعيد التثبيت البطيء؛ رتّب للذاكرة.",
          en: "Every code edit redoes slow install; order for cache.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: سر في ARG", en: "Mistake: secret in ARG" },
        body: {
          ar: "يبقى بتاريخ الصورة مقروءًا؛ مدير أسرار وقت تشغيل.",
          en: "Stays readable in image history; secret manager at runtime.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعد ترتيب للذاكرة",
          en: "Exercise: reorder for cache",
        },
        prompt: {
          ar: "Dockerfile ينسخ كل شيء ثم يثبت الاعتماديات. أعد كتابته بترتيب ذاكرة صحيح واشرح الفرق بزمن بناء ثانٍ.",
          en: "A Dockerfile copies everything then installs dependencies. Rewrite in cache-correct order and explain second-build difference.",
        },
        requirements: {
          ar: ["requirements قبل الشيفرة.", "ملاحظة CACHED."],
          en: ["requirements before code.", "CACHED observation."],
        },
        hint: { ar: "ما يتغير نادرًا أولًا.", en: "Rarely-changing first." },
        solution: {
          language: "dockerfile",
          code: 'FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD ["python", "app.py"]',
          explanation: {
            ar: "تعديل شيفرة يبطل نسخها فقط لا التثبيت.",
            en: "Code edit invalidates only its copy, not install.",
          },
        },
      },
      {
        title: { ar: "تمرين: حارس سياق", en: "Exercise: context guard" },
        prompt: {
          ar: "اكتب .dockerignore لمشروع فيه .env ومجلد .git واعتماديات محلية وسجلات، مع استثناء .env.example.",
          en: "Write .dockerignore for project with .env, .git, local dependencies, logs, excepting .env.example.",
        },
        requirements: {
          ar: ["استبعاد الأسرار والتاريخ والضخم.", "استثناء المثال الآمن."],
          en: ["Exclude secrets, history, huge.", "Except safe example."],
        },
        hint: { ar: "علامة ! للاستثناء.", en: "! for exception." },
        solution: {
          language: "text",
          code: ".env\n.env.*\n!.env.example\n.git\nnode_modules\n*.log",
          explanation: {
            ar: "سياق صغير آمن سريع الإرسال.",
            en: "Small safe fast context.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RUN بناء وENV يعيش وARG يموت بعد البناء.",
      "EXPOSE توثيق لا نشر.",
      "ENTRYPOINT هوية وCMD وسائط قابلة للاستبدال.",
      "اعتماديات قبل شيفرة لذاكرة سريعة.",
      ".dockerignore يحرس الأسرار والحجم.",
    ],
    takeawaysEn: [
      "RUN build, ENV lives, ARG dies after build.",
      "EXPOSE documents, does not publish.",
      "ENTRYPOINT identity, CMD replaceable arguments.",
      "Dependencies before code for fast cache.",
      ".dockerignore guards secrets and size.",
    ],
    glossary: [
      {
        term: "RUN",
        definition: {
          ar: "تنفيذ وقت البناء طبقة.",
          en: "Build-time execution layer.",
        },
      },
      {
        term: "ENV",
        definition: {
          ar: "متغير يعيش في الصورة والحاوية.",
          en: "Variable living in image/container.",
        },
      },
      {
        term: "ARG",
        definition: {
          ar: "متغير وقت بناء فقط.",
          en: "Build-time-only variable.",
        },
      },
      {
        term: "EXPOSE",
        definition: {
          ar: "توثيق منفذ لا نشره.",
          en: "Port documentation, not publishing.",
        },
      },
      {
        term: "Build cache",
        definition: {
          ar: "ذاكرة طبقات لم تتغير.",
          en: "Cache of unchanged layers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: cache-friendly Dockerfile\n# COPY requirements.txt .\n# RUN pip install --no-cache-dir -r requirements.txt\n# COPY app.py .\ndocker build -t sanad-app:1.1 .",
    quiz: [
      {
        questionAr: "EXPOSE 8000 في Dockerfile والصفحة لا تفتح. السبب؟",
        questionEn: "EXPOSE 8000 in Dockerfile, page does not open. Cause?",
        optionsAr: [
          "EXPOSE توثيق؛ تحتاج -p وقت التشغيل",
          "الصورة تالفة",
          "المنفذ صغير",
          "CMD غائب حتمًا",
        ],
        optionsEn: [
          "EXPOSE documents; need -p at runtime",
          "Image corrupt",
          "Port too small",
          "CMD surely missing",
        ],
        answer: 0,
        explanationAr: "النشر قرار تشغيل لا بناء.",
        explanationEn: "Publishing is runtime decision.",
      },
      {
        questionAr: "كل تعديل شيفرة يعيد تثبيت مكتبات بطيء. الإصلاح؟",
        questionEn: "Every code edit redoes slow library install. Fix?",
        optionsAr: [
          "حذف الذاكرة",
          "نسخ requirements وتثبيتها قبل الشيفرة",
          "تغيير الوسم",
          "منفذ آخر",
        ],
        optionsEn: [
          "Delete cache",
          "Copy/install requirements before code",
          "Change tag",
          "Another port",
        ],
        answer: 1,
        explanationAr: "النادرة التغير أولًا تبقى مخزنة.",
        explanationEn: "Rarely-changing first stays cached.",
      },
      {
        questionAr: "سر مررته بـ--build-arg وظهر بتاريخ الصورة. الدرس؟",
        questionEn:
          "Secret passed --build-arg appeared in image history. Lesson?",
        optionsAr: [
          "ARG آمن للأسرار",
          "غيّر الاسم فقط",
          "لا أسرار في ARG؛ مدير أسرار وقت تشغيل",
          "احذف التاريخ",
        ],
        optionsEn: [
          "ARG safe for secrets",
          "Just rename",
          "No secrets in ARG; secret manager at runtime",
          "Delete history",
        ],
        answer: 2,
        explanationAr: "ARG يُقرأ من الصورة المبنية.",
        explanationEn: "ARG readable from built image.",
      },
      {
        questionAr: "COPY . . نشر صورتك وفيها .env. الوقاية؟",
        questionEn: "COPY . . published image containing .env. Prevention?",
        optionsAr: [
          "وسم أطول",
          "منفذ محلي",
          "إعادة تشغيل",
          ".dockerignore يستبعد .env قبل البناء",
        ],
        optionsEn: [
          "Longer tag",
          "Local port",
          "Restart",
          ".dockerignore excluding .env before build",
        ],
        answer: 3,
        explanationAr: "الحارس يمنع دخول السر السياق أصلًا.",
        explanationEn: "Guard keeps secret out of context entirely.",
      },
    ],
  },
  {
    slug: "multistage-small-images",
    titleAr:
      "البناء متعدد المراحل (Multi-Stage Build): صورة صغيرة نظيفة بلا أدوات بناء",
    titleEn: "Multi-stage builds: a small clean image without build tools",
    summaryAr:
      "تبني في مرحلة ثقيلة وتشغّل في مرحلة خفيفة: أدوات البناء والمترجمات لا تسافر للإنتاج، فتصغر الصورة ويسرع نشرها ويقل سطح هجومها، مع اختيار أساس واعٍ بين slim وalpine.",
    summaryEn:
      "Build in a heavy stage, run in a light one: build tools and compilers never travel to production, shrinking the image, speeding deploys, reducing attack surface, with deliberate slim vs alpine choice.",
    duration: "70 دقيقة",
    source: "https://docs.docker.com/build/building/multi-stage/",
    prerequisitesAr: ["الدرس السابق: تعليمات Dockerfile وذاكرة البناء."],
    prerequisitesEn: ["Previous: Dockerfile instructions and cache."],
    objectivesAr: [
      "شرح مراحل البناء ونسخ الناتج فقط.",
      "كتابة Dockerfile بمرحلتين AS وCOPY --from.",
      "قياس فرق الحجم قبل وبعد.",
      "اختيار slim أو alpine بمعايير توافق.",
      "إضافة مستخدم غير جذري في مرحلة التشغيل.",
    ],
    objectivesEn: [
      "Explain build stages and copying only output.",
      "Write two-stage Dockerfile with AS and COPY --from.",
      "Measure size difference before/after.",
      "Choose slim or alpine by compatibility criteria.",
      "Add non-root user in runtime stage.",
    ],
    explanationAr: [
      "البناء يحتاج أدوات ثقيلة: مترجمات وحزم تطوير وملفات مصدر، والتشغيل يحتاج الناتج فقط. مرحلة واحدة تحمل كل شيء للإنتاج: صورة ضخمة بطيئة وأدوات هجوم جاهزة لمخترق. متعدد المراحل يفصل: ابنِ في ورشة، وسلّم المنتج في علبة نظيفة.",
      "كل FROM يبدأ مرحلة جديدة، وAS يسميها، وCOPY --from=build ينسخ من مرحلة سابقة إلى الحالية. الصورة النهائية هي آخر مرحلة فقط؛ المراحل السابقة ورش مؤقتة لا تسافر. تستطيع أيضًا استهداف مرحلة بعينها بـ--target للاختبار.",
      "slim نسخة Debian مخففة بتوافق مكتبات قياسي، وalpine توزيعة صغيرة جدًا بمكتبة musl مختلفة قد تكسر مكتبات مبنية لـglibc. الأصغر ليس دائمًا الأفضل: اختبر اعتمادياتك، فصورة تعمل أكبر قليلًا خير من صغيرة تنهار غامضًا.",
      "مرحلة التشغيل النظيفة مكان المستخدم غير الجذري (Non-Root): أنشئ مستخدمًا عاديًا وبدّل إليه بـUSER قبل CMD، فاختراق التطبيق لا يمنح صلاحيات مدير داخل الحاوية. أمن أساسي يبدأ من هنا ويكمل في درس الأمن.",
    ],
    explanationEn: [
      "Building needs heavy tools: compilers, dev packages, sources; running needs only output. One stage carries everything to production: huge slow image and ready attack tools for an intruder. Multi-stage separates: build in a workshop, deliver product in a clean box.",
      "Each FROM starts a new stage, AS names it, COPY --from=build copies from earlier stage to current. Final image is last stage only; earlier stages are temporary workshops not traveling. You can also target a stage with --target for testing.",
      "slim is trimmed Debian with standard library compatibility; alpine is tiny distribution with different musl library that can break glibc-built libraries. Smallest is not always best: test dependencies; a slightly larger working image beats a small mysteriously crashing one.",
      "Clean runtime stage is place for non-root user: create ordinary user and switch with USER before CMD, so app compromise grants no admin inside container. Basic security starts here, completed in security lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ورشة وعلبة",
          en: "Start here: easy example first — workshop and box",
        },
        paragraphs: {
          ar: [
            "مرحلتان لتطبيق Python: الأولى تثبت الاعتماديات في مجلد، والثانية صورة نظيفة تنسخ الاعتماديات والشيفرة فقط وتعمل بمستخدم عادي.",
          ],
          en: [
            "Two stages for Python app: first installs dependencies into a folder; second is clean image copying only dependencies and code, running as ordinary user.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            'FROM python:3.12-slim AS build\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir --target=/deps -r requirements.txt\n\nFROM python:3.12-slim\nWORKDIR /app\nCOPY --from=build /deps /deps\nCOPY app.py .\nENV PYTHONPATH=/deps\nUSER nobody\nCMD ["python", "app.py"]',
          explanation: {
            ar: "سطرًا سطرًا: (1) مرحلة بناء اسمها build. (2) مجلد عمل. (3) نسخ قائمة الاعتماديات. (4) تثبيتها في مجلد /deps منفصل. (5) فراغ فاصل بصري. (6) مرحلة تشغيل نظيفة من الأساس نفسه. (7) مجلد عمل. (8) نسخ الاعتماديات الجاهزة من مرحلة البناء فقط. (9) نسخ الشيفرة. (10) PYTHONPATH يخبر Python أين المكتبات. (11) USER nobody يعمل بمستخدم عادي لا جذري. (12) أمر التشغيل. جرّب: احذف مرحلة البناء ذهنيًا ولاحظ أن أدوات التثبيت المؤقتة لم تسافر.",
            en: "Line by line: (1) build stage named build. (2) work folder. (3) copy dependency list. (4) install into separate /deps folder. (5) visual blank. (6) clean runtime stage same base. (7) work folder. (8) copy ready dependencies from build stage only. (9) copy code. (10) PYTHONPATH tells Python where libraries are. (11) USER nobody runs ordinary non-root. (12) run command. Try: mentally remove build stage; temporary install tools never traveled.",
          },
          expectedOutput:
            "[+] Building 8.4s (12/12) FINISHED\n=> => naming to docker.io/library/sanad-app:2.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: آخر مرحلة هي الصورة",
            en: "Note: last stage is the image",
          },
          body: {
            ar: "كل ما قبل آخر FROM ورشة مؤقتة؛ إن أردت شيئًا في الصورة النهائية انسخه صراحة بـCOPY --from.",
            en: "Everything before last FROM is temporary workshop; anything wanted in final image must be explicitly copied with COPY --from.",
          },
        },
      },
      {
        title: { ar: "قِس الفرق بنفسك", en: "Measure the difference yourself" },
        paragraphs: {
          ar: [
            "ابنِ النسختين وقارن الأحجام بـdocker images. الرقم الذي تراه بعينك يقنع أكثر من أي شرح، وسيتكرر معك في كل مشروع.",
          ],
          en: [
            "Build both versions and compare sizes with docker images. A number you see convinces more than any explanation, and repeats in every project.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker build -t sanad-app:2.0 .\ndocker images sanad-app",
          explanation: {
            ar: "سطرًا سطرًا: (1) بناء متعدد المراحل بوسم 2.0. (2) عرض صور sanad-app بأوسمتها وأحجامها للمقارنة مع 1.x أحادية المرحلة. جرّب: docker history sanad-app:2.0 ولاحظ غياب طبقات أدوات البناء.",
            en: "Line by line: (1) multi-stage build tagged 2.0. (2) list sanad-app images/tags/sizes to compare with single-stage 1.x. Try: docker history sanad-app:2.0 and notice build-tool layers absent.",
          },
          expectedOutput:
            "REPOSITORY  TAG   SIZE\nsanad-app   2.0   148MB\nsanad-app   1.1   210MB",
        },
        table: {
          title: {
            ar: "قرار: slim أم alpine أم كاملة؟",
            en: "Decision: slim, alpine, or full?",
          },
          headers: {
            ar: ["الحالة", "الأساس", "لماذا"],
            en: ["Case", "Base", "Why"],
          },
          rows: [
            {
              cellsAr: ["اعتماديات أصلية glibc", "slim", "توافق قياسي آمن"],
              cellsEn: [
                "glibc native dependencies",
                "slim",
                "Safe standard compatibility",
              ],
            },
            {
              cellsAr: [
                "تطبيق نقي بلا أصلية وحجم حرج",
                "alpine بعد اختبار",
                "أصغر بكثير",
              ],
              cellsEn: [
                "Pure app, no native, size critical",
                "alpine after testing",
                "Much smaller",
              ],
            },
            {
              cellsAr: [
                "تصحيح وتجربة أدوات",
                "كاملة مؤقتًا",
                "أدوات جاهزة للاستكشاف",
              ],
              cellsEn: [
                "Debugging/tool experiments",
                "Full temporarily",
                "Tools ready to explore",
              ],
            },
            {
              cellsAr: ["إنتاج عام افتراضي", "slim مثبت الإصدار", "توازن مجرب"],
              cellsEn: [
                "General production default",
                "Pinned slim",
                "Proven balance",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: alpine قد يكسر بصمت",
            en: "Warning: alpine can break silently",
          },
          body: {
            ar: "مكتبة مبنية لـglibc على musl قد تفشل برسائل غامضة؛ اختبر صورتك alpine كاملة قبل اعتمادها.",
            en: "A glibc-built library on musl may fail with cryptic messages; fully test alpine image before adopting.",
          },
        },
      },
      {
        title: { ar: "هدف مرحلة للاختبار", en: "Targeting a stage for tests" },
        paragraphs: {
          ar: [
            "مرحلة اختبار منفصلة تشغّل اختباراتك بأدواتها دون أن تسافر للإنتاج، و--target يبنيها وحدها في خط CI. فصل الورش عن المنتج يمتد للاختبار أيضًا.",
          ],
          en: [
            "A separate test stage runs your tests with their tools without traveling to production; --target builds it alone in CI. Workshop/product separation extends to testing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker build --target build -t sanad-app:build-only .\ndocker run --rm sanad-app:2.0 python -c \"print('ok')\"",
          explanation: {
            ar: "سطرًا سطرًا: (1) --target build يبني مرحلة البناء فقط لفحصها أو اختبارها. (2) تشغيل صورتك النهائية بأمر بديل يطبع ok تأكيد سلامة، و--rm يحذف الحاوية بعد انتهائها تلقائيًا. جرّب: شغّل بلا أمر بديل وافتح الصفحة كالمعتاد.",
            en: "Line by line: (1) --target build builds only build stage to inspect/test. (2) run final image with alternative command printing ok as health proof; --rm auto-removes container after. Try: run without alternative command and open page as usual.",
          },
          expectedOutput: "ok",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: --rm للتجريبيات",
            en: "Tip: --rm for throwaways",
          },
          body: {
            ar: "حاويات الفحص القصيرة بـ--rm لا تتراكم متوقفة تملأ ps -a وقرصك.",
            en: "Short check containers with --rm do not accumulate stopped filling ps -a and disk.",
          },
        },
      },
      {
        title: {
          ar: "مرحلة بناء بأدوات ومرحلة تشغيل نظيفة صغيرة",
          en: "Build stage with tools and a clean small runtime stage",
        },
        paragraphs: {
          ar: [
            "بناء متعدد مراحل يفصل أدوات بناء عن تشغيل: مرحلة أولى بمترجم وحزم تطوير تبني تطبيقًا، ومرحلة نهائية بقاعدة صغيرة تنسخ ناتجًا فقط. صورة نهائية أصغر وأسرع سحبًا وأقل سطح هجوم بلا مترجمات وأسرار بناء. في الكود مرحلتا Node؛ اعتماديات إنتاج فقط في نهائية. وقارن حجم صورة قبل وبعد برقم، فتحسين يقاس لا يدعى.",
            "ومرحلة اختبار داخل بناء قد تشغل اختبارات وتمنع صورة فاشلة من إنتاج. وتسمية مراحل بأسماء واضحة ونسخ من مرحلة محددة يقرأ كقصة. وحذر مكتبات نظام يحتاجها ناتج في قاعدة تشغيل مختلفة؛ اختبر صورة نهائية وحدها بطلب حقيقي. صورة صغيرة نظيفة نشر أسرع وتراجع أسرع وثغرات أقل، مكاسب تشغيل يومية لا تجميل.",
          ],
          en: [
            "Multi-stage build separates build tools from runtime: a first stage with compiler and development packages builds an app, and a final stage with a small base copies only the output. The final image is smaller, faster to pull, and less attack surface without compilers and build secrets. In the code, two Node stages; production dependencies only in the final. Compare image size before and after with a number, because improvement is measured, not claimed.",
            "A test stage inside the build may run tests and prevent a failing image from production. Naming stages clearly and copying from a specific stage reads like a story. Beware system libraries the output needs in a different runtime base; test the final image alone with a real request. A small clean image is faster deployment, faster rollback, and fewer vulnerabilities, daily operational gains, not cosmetics.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet: "FROM node:22 AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-slim AS runtime\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=build /app/dist ./dist\nCOPY --from=build /app/node_modules ./node_modules\nUSER node\nCMD [\"node\", \"dist/server.js\"]",
          explanation: {
            ar: "مرحلة بناء كاملة ومرحلة تشغيل slim تنسخ ناتجًا واعتماديات فقط، فصورة نهائية صغيرة بلا أدوات بناء.",
            en: "A full build stage and a slim runtime stage copying only output and dependencies, so the final image is small without build tools.",
          },
          expectedOutput: "runtime image: slim base + dist + production modules only",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ كل مرحلة البناء للنهائية",
          en: "Mistake: copying whole build stage to final",
        },
        body: {
          ar: "يلغي فائدة الفصل؛ انسخ الناتج فقط.",
          en: "Cancels separation benefit; copy output only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: alpine بلا اختبار اعتماديات",
          en: "Mistake: alpine without dependency testing",
        },
        body: {
          ar: "musl قد يكسر مكتبات glibc غامضًا.",
          en: "musl can cryptically break glibc libraries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل الإنتاج كجذر",
          en: "Mistake: running production as root",
        },
        body: {
          ar: "USER غير جذري قبل CMD دائمًا.",
          en: "Non-root USER before CMD always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مرحلتان لتطبيقك",
          en: "Exercise: two stages for your app",
        },
        prompt: {
          ar: "حوّل Dockerfile تطبيقك لمرحلتين بمستخدم nobody وقارن الحجم قبل وبعد ووثّق الرقمين.",
          en: "Convert your app Dockerfile to two stages with nobody user; compare/document sizes before/after.",
        },
        requirements: {
          ar: ["حجمان موثقان.", "تشغيل ناجح بمستخدم عادي."],
          en: ["Two documented sizes.", "Successful run as ordinary user."],
        },
        hint: {
          ar: "انسخ الناتج فقط من build.",
          en: "Copy only output from build.",
        },
        solution: {
          language: "bash",
          code: "docker images my-app\ndocker build -t my-app:2.0 .\ndocker images my-app\ndocker run --rm my-app:2.0 id",
          explanation: {
            ar: "id يثبت المستخدم غير الجذري والأحجام تثبت التصغير.",
            en: "id proves non-root; sizes prove shrinking.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر أساسًا وعلّل",
          en: "Exercise: choose a base and justify",
        },
        prompt: {
          ar: "تطبيق بمكتبة أصلية مبنية لـglibc وحجم حرج. اختر بين slim وalpine وعلّل وخطة اختبار.",
          en: "App with glibc native library, size critical. Choose slim vs alpine, justify, test plan.",
        },
        requirements: {
          ar: ["قرار وتعليل واختبار قبل اعتماد."],
          en: ["Decision, justification, test before adopting."],
        },
        hint: { ar: "التوافق قبل الحجم.", en: "Compatibility before size." },
        solution: {
          language: "text",
          code: "Choose slim: glibc compatibility guaranteed.\nTry alpine only in a branch with full test suite + load test;\nadopt only if all pass and size saving is meaningful.",
          explanation: {
            ar: "يعمل أكبر قليلًا خير من صغير منهار.",
            en: "Slightly larger working beats small crashing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ابنِ بورشة وسلّم منتجًا نظيفًا.",
      "آخر مرحلة هي الصورة النهائية.",
      "COPY --from ينقل الناتج فقط.",
      "slim توازن وalpine يحتاج اختبار توافق.",
      "USER غير جذري في مرحلة التشغيل.",
    ],
    takeawaysEn: [
      "Build in workshop, deliver clean product.",
      "Last stage is final image.",
      "COPY --from moves output only.",
      "slim balance; alpine needs compatibility test.",
      "Non-root USER in runtime stage.",
    ],
    glossary: [
      {
        term: "Stage",
        definition: {
          ar: "مرحلة بناء من FROM.",
          en: "Build stage from a FROM.",
        },
      },
      {
        term: "Multi-stage",
        definition: {
          ar: "بناء بمراحل منفصلة.",
          en: "Build with separate stages.",
        },
      },
      {
        term: "Non-root",
        definition: {
          ar: "مستخدم عادي لا مدير.",
          en: "Ordinary user, not admin.",
        },
      },
      {
        term: "slim",
        definition: {
          ar: "أساس Debian مخفف متوافق.",
          en: "Trimmed compatible Debian base.",
        },
      },
      {
        term: "alpine",
        definition: {
          ar: "توزيعة صغيرة بمكتبة musl.",
          en: "Tiny musl distribution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: multi-stage\n# FROM python:3.12-slim AS build\n# ... install dependencies ...\n# FROM python:3.12-slim\n# COPY --from=build /deps /deps\ndocker build -t sanad-app:2.0 .",
    quiz: [
      {
        questionAr: "صورة إنتاج فيها مترجمات وأدوات بناء ضخمة. الحل البنيوي؟",
        questionEn:
          "Production image has compilers/huge build tools. Structural fix?",
        optionsAr: [
          "وسم أقصر",
          "بناء متعدد المراحل ينقل الناتج فقط",
          "منفذ آخر",
          "حذف CMD",
        ],
        optionsEn: [
          "Shorter tag",
          "Multi-stage copying output only",
          "Another port",
          "Delete CMD",
        ],
        answer: 1,
        explanationAr: "الورشة لا تسافر؛ المنتج فقط.",
        explanationEn: "Workshop does not travel; product only.",
      },
      {
        questionAr: "أي مرحلة تصبح الصورة النهائية؟",
        questionEn: "Which stage becomes final image?",
        optionsAr: ["الأولى", "الأكبر", "الأخيرة", "كلها مدمجة"],
        optionsEn: ["First", "Largest", "Last", "All merged"],
        answer: 2,
        explanationAr: "آخر FROM هو الصورة؛ ما قبله ورش.",
        explanationEn: "Last FROM is image; before it workshops.",
      },
      {
        questionAr: "مكتبة glibc انهارت غامضًا على alpine. السبب؟",
        questionEn: "glibc library crashed cryptically on alpine. Cause?",
        optionsAr: [
          "الحجم صغير",
          "الاسم طويل",
          "المنفذ مغلق",
          "musl مكتبة مختلفة غير متوافقة",
        ],
        optionsEn: [
          "Size small",
          "Name long",
          "Port closed",
          "musl is different incompatible library",
        ],
        answer: 3,
        explanationAr: "alpine يستخدم musl لا glibc.",
        explanationEn: "alpine uses musl not glibc.",
      },
      {
        questionAr: "USER nobody قبل CMD فائدته؟",
        questionEn: "USER nobody before CMD benefit?",
        optionsAr: [
          "اختراق التطبيق لا يمنح صلاحيات جذري",
          "تسريع البناء",
          "تصغير الحجم حتمًا",
          "فتح منفذ",
        ],
        optionsEn: [
          "App compromise grants no root",
          "Faster build",
          "Surely smaller",
          "Opens port",
        ],
        answer: 0,
        explanationAr: "أقل امتياز داخل الحاوية.",
        explanationEn: "Least privilege inside container.",
      },
    ],
  },
  {
    slug: "volumes-bind-mounts-data",
    titleAr:
      "الحجوم وربط المجلدات (Volumes & Bind Mounts): بيانات تعيش بعد الحاوية",
    titleEn: "Volumes and bind mounts: data that outlives the container",
    summaryAr:
      "تحل مشكلة اختفاء البيانات: الحجم المسمى (Named Volume) لبيانات الخدمات، وربط مجلد (Bind Mount) لشيفرة التطوير، ونسخ احتياطي واستعادة حجم، وصلاحيات ملفات لا تخنقك.",
    summaryEn:
      "Solve disappearing data: named volumes for service data, bind mounts for development code, volume backup/restore, and file permissions that do not choke you.",
    duration: "75 دقيقة",
    source: "https://docs.docker.com/engine/storage/volumes/",
    prerequisitesAr: ["الدروس السابقة: خدمات حقيقية وقاعدة بيانات."],
    prerequisitesEn: ["Previous: real services and database."],
    objectivesAr: [
      "شرح لماذا تختفي ملفات الحاوية بحذفها.",
      "استخدام حجم مسمى لقاعدة بيانات.",
      "ربط مجلد تطوير وتعديل حي.",
      "نسخ حجم احتياطيًا واستعادته.",
      "تشخيص صلاحيات حجم ومالكه.",
    ],
    objectivesEn: [
      "Explain why container files vanish on removal.",
      "Use named volume for a database.",
      "Bind-mount dev folder with live edits.",
      "Back up and restore a volume.",
      "Diagnose volume permissions/owner.",
    ],
    explanationAr: [
      "طبقة الحاوية القابلة للكتابة مؤقتة بعمرها: احذف الحاوية تختفي ملفاتها، وهذا مقصود لنسخ نظيفة قابلة للاستبدال. البيانات التي يجب أن تعيش — قاعدة وملفات مستخدمين — مكانها خارج الحاوية في حجم يديره Docker ويربطه بمجلد داخلها.",
      "الحجم المسمى (Named Volume) تخزين يديره Docker باسم تتذكره كـsanad-db-data، يعيش بعد حذف الحاويات ويُربط بـ-v الاسم:/مسار/داخلي. ربط المجلد (Bind Mount) يربط مجلدًا حقيقيًا من حاسوبك بمساره الكامل، مثالي لشيفرة تطوير تعدّلها بمحررك وتراها الحاوية فورًا.",
      "القاعدة العملية: بيانات خدمة في حجم مسمى، وشيفرة تطوير في ربط مجلد، وبيانات إنتاج لا تعتمد على ربط مجلد عشوائي بصلاحيات مجهولة. وخلطهما يجلب أخطاء صلاحيات: ملفات يملكها جذري الحاوية لا يستطيع محررك تعديلها.",
      "الحجم ليس نسخًا احتياطيًا: قرص يموت يأخذ الحجم معه. انسخ الحجم دوريًا لملف مضغوط خارج المضيف واختبر الاستعادة؛ نسخة لم تُستعد تجريبيًا أمل لا خطة. درس اليوم يعلّم الآلية وعادة الاختبار معًا.",
    ],
    explanationEn: [
      "Container writable layer is temporary with its lifetime: remove container, files vanish—intended for clean replaceable copies. Data that must live—database, user files—belongs outside container in a Docker-managed volume mounted to a folder inside.",
      "A named volume is Docker-managed storage with a memorable name like sanad-db-data, outliving containers, mounted with -v name:/inner/path. A bind mount links a real folder from your computer by full path, ideal for dev code you edit in your editor and container sees instantly.",
      "Practical rule: service data in named volume, dev code in bind mount, production data never on random bind mount with unknown permissions. Mixing them brings permission errors: root-owned container files your editor cannot edit.",
      "A volume is not a backup: a dying disk takes volume with it. Copy volume periodically to compressed file off-host and test restore; an untested backup is hope, not a plan. Today teaches mechanism and testing habit together.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قاعدة لا تنسى",
          en: "Start here: easy example first — a database that remembers",
        },
        paragraphs: {
          ar: [
            "شغّل PostgreSQL بحجم مسمى، أنشئ جدولًا وصفًا، احذف الحاوية، شغّل حاوية جديدة بنفس الحجم، وستجد بياناتك تنتظرك. تجربة واحدة تثبت الفكرة كلها.",
          ],
          en: [
            "Run PostgreSQL with named volume, create table/row, remove container, run new container same volume, find your data waiting. One experiment proves whole idea.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "docker volume create sanad-db-data\ndocker run -d --name sanad-db --env-file .env \\\n  -v sanad-db-data:/var/lib/postgresql/data \\\n  -p 127.0.0.1:5432:5432 postgres:17",
          explanation: {
            ar: "سطرًا سطرًا: (1) إنشاء حجم مسمى sanad-db-data يديره Docker. (2) تشغيل قاعدة خلفية بمتغيرات من .env. (3) -v يربط الحجم بمجلد بيانات PostgreSQL داخل الحاوية، فكل كتابة قاعدة تذهب للحجم الخارجي. (4) منفذ محلي وصورة مثبتة. جرّب بعدها: أنشئ جدولًا، احذف الحاوية، أعد التشغيل بنفس -v، واستعلم الجدول.",
            en: "Line by line: (1) create named volume sanad-db-data managed by Docker. (2) run database detached with .env variables. (3) -v mounts volume to PostgreSQL data folder inside; every database write goes to external volume. (4) local port, pinned image. Try: create table, remove container, rerun same -v, query table.",
          },
          expectedOutput: "sanad-db-data\ne5f6a7b8c9d0... (container ID)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المسار الداخلي من توثيق الصورة",
            en: "Note: inner path from image docs",
          },
          body: {
            ar: "كل صورة خدمة توثق مجلد بياناتها؛ PostgreSQL عند /var/lib/postgresql/data. مسار خاطئ يعني حجمًا فارغًا وبيانات تختفي.",
            en: "Each service image documents its data folder; PostgreSQL at /var/lib/postgresql/data. Wrong path means empty volume and vanishing data.",
          },
        },
      },
      {
        title: {
          ar: "ربط مجلد للتطوير الحي",
          en: "Bind mount for live development",
        },
        paragraphs: {
          ar: [
            "اربط مجلد مشروعك داخل حاوية خادم، عدّل الصفحة بمحررك، حدّث المتصفح، وسترى التعديل دون إعادة بناء. راحة تطوير لا طريقة إنتاج.",
          ],
          en: [
            "Mount your project folder into server container, edit page in editor, refresh browser, see change without rebuild. Development comfort, not production method.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'docker run -d --name dev-web \\\n  -v "$PWD":/usr/share/nginx/html:ro \\\n  -p 127.0.0.1:8080:80 nginx:1.27',
          explanation: {
            ar: "سطرًا سطرًا: (1) تشغيل Nginx خلفية باسم dev-web. (2) -v يربط مجلدك الحالي $PWD بمجلد صفحات Nginx داخل الحاوية، و:ro يعني قراءة فقط فلا تعدّل الحاوية ملفاتك. (3) منفذ محلي وصورة مثبتة. جرّب: عدّل index.html وحدّث المتصفح؛ تعديل حي بلا بناء. واحذر: هذا ربط تطوير، إنتاجك صورة مبنية مختبرة.",
            en: "Line by line: (1) run Nginx detached named dev-web. (2) -v mounts current folder $PWD to Nginx pages folder inside; :ro read-only so container cannot edit your files. (3) local port, pinned image. Try: edit index.html, refresh browser; live change no build. Beware: dev mount; production is built tested image.",
          },
          expectedOutput:
            "f6a7b8c9d0e1... (container ID)\n# edit index.html -> refresh browser -> change appears",
        },
        table: {
          title: {
            ar: "قرار: حجم مسمى أم ربط مجلد؟",
            en: "Decision: named volume or bind mount?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات قاعدة إنتاج",
                "حجم مسمى",
                "يديره Docker ويعيش بعد الحاوية",
              ],
              cellsEn: [
                "Production database data",
                "Named volume",
                "Docker-managed, outlives container",
              ],
            },
            {
              cellsAr: [
                "شيفرة تعدّلها بمحررك",
                "ربط مجلد :ro أو قراءة/كتابة",
                "تعديل حي فوري",
              ],
              cellsEn: [
                "Code you edit in editor",
                "Bind mount :ro or rw",
                "Instant live edits",
              ],
            },
            {
              cellsAr: [
                "ملف إعداد واحد",
                "ربط ملف :ro",
                "تحكم دقيق بلا نسخ صورة",
              ],
              cellsEn: [
                "Single config file",
                "Bind file :ro",
                "Precise control, no image copy",
              ],
            },
            {
              cellsAr: [
                "بيانات بين حاويات خدمة",
                "حجم مسمى مشترك بحذر",
                "مسار معروف وصلاحيات مدروسة",
              ],
              cellsEn: [
                "Data between service containers",
                "Shared named volume carefully",
                "Known path, considered permissions",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: صلاحيات ربط المجلد",
            en: "Warning: bind mount permissions",
          },
          body: {
            ar: "حاوية تكتب كجذري في مجلدك تترك ملفات لا يعدّلها محررك؛ :ro أو مستخدم مطابق يحلها.",
            en: "Container writing as root in your folder leaves files editor cannot edit; :ro or matching user fixes it.",
          },
        },
      },
      {
        title: {
          ar: "نسخ حجم واستعادته",
          en: "Backing up and restoring a volume",
        },
        paragraphs: {
          ar: [
            "حاوية مؤقتة صغيرة تضغط الحجم لملف tar على حاسوبك، واستعادة بعكس العملية في حجم جديد. اختبر الاستعادة دائمًا قبل أن تحتاجها باكيًا.",
          ],
          en: [
            "A small temporary container compresses volume to tar file on your computer; restore reverses into new volume. Always test restore before needing it tearfully.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'docker run --rm -v sanad-db-data:/data:ro -v "$PWD":/backup \\\n  alpine:3.20 tar czf /backup/sanad-db-data.tar.gz -C /data .\nls -lh sanad-db-data.tar.gz',
          explanation: {
            ar: "سطرًا سطرًا: (1) حاوية مؤقتة --rm تربط حجم البيانات قراءة فقط عند /data ومجلدك عند /backup. (2) صورة alpine صغيرة تنفّذ tar يضغط محتوى /data لملف في /backup أي مجلدك. (3) ls -lh يعرض حجم ملف النسخة تأكيدًا. جرّب الاستعادة لحجم تجريبي جديد وتحقق من ملفاته قبل اعتماد النسخة.",
            en: "Line by line: (1) temporary --rm container mounts data volume read-only at /data and your folder at /backup. (2) small alpine image runs tar compressing /data content to file in /backup, your folder. (3) ls -lh shows backup file size as confirmation. Try restoring to new test volume and verify files before trusting backup.",
          },
          expectedOutput: "-rw-r--r-- 1 user user 12M sanad-db-data.tar.gz",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: النسخة فيها أسرار بياناتك",
            en: "Security: backup contains your data secrets",
          },
          body: {
            ar: "ملف نسخة قاعدة بيانات حساس كالقاعدة نفسها؛ شفّره وخزّنه خارج المضيف بصلاحيات ضيقة.",
            en: "Database backup file is as sensitive as database; encrypt it, store off-host, tight permissions.",
          },
        },
      },
      {
        title: {
          ar: "حجم مسمى لبيانات دائمة وربط مجلد لتطوير حي",
          en: "Named volume for permanent data and bind mount for live development",
        },
        paragraphs: {
          ar: [
            "بيانات حاوية في طبقتها القابلة كتابة تموت بحذفها. حجم مسمى يديره Docker يعيش مستقلًا لقواعد بيانات وملفات دائمة، وربط مجلد مضيف يشارك ملفات مشروعك مباشرة لتطوير حي بتعديل فوري. في الكود قاعدة بحجم مسمى وتطبيق بربط كود؛ اختيار بحسب غرض لا عادة. وصلاحيات ملفات مربوطة قد تختلف مستخدم مضيف وحاوية فتظهر أخطاء كتابة.",
            "ونسخ احتياطي حجم بتصدير أو نسخة قاعدة منطقية مجربة استعادة، فحجم دائم ليس نسخة احتياطية ضد حذف أو فساد. وحجم للقراءة فقط لملفات إعداد يحمي من تعديل حاوية. وتنظيف أحجام يتيمة بمعاينة أسماء، فحذف حجم قاعدة وحيدة كارثة صامتة. بيانات تعيش بعد حاوية قرار تصميم صريح لكل خدمة ذات حالة.",
          ],
          en: [
            "Container data in its writable layer dies with its deletion. A named volume managed by Docker lives independently for databases and permanent files, and a host folder bind shares your project files directly for live development with instant editing. In the code, a database with a named volume and an app with code bind; choice by purpose, not habit. Bound file permissions may differ between host and container users, showing write errors.",
            "Volume backup by export or a logical database backup with tested restore, because a permanent volume is not a backup against deletion or corruption. A read-only volume for configuration files protects from container modification. Cleaning orphan volumes by previewing names, because deleting a sole database volume is a silent disaster. Data living after a container is an explicit design decision for every stateful service.",
          ],
        },
        code: {
          language: "bash",
          snippet: "docker volume create store-data\ndocker run -d --name db -v store-data:/var/lib/postgresql/data postgres:16\n# named volume: data survives container removal\ndocker run -d --name app -v \"$PWD\":/app -w /app python:3.12-slim python app.py\n# bind mount: host edits visible instantly (development)",
          explanation: {
            ar: "حجم مسمى يحفظ بيانات قاعدة بعد حذف حاوية، وربط مجلد مشروع يري تعديلات مضيف فورًا لتطوير.",
            en: "A named volume keeps database data after container deletion, and a project folder bind shows host edits instantly for development.",
          },
          expectedOutput: "store-data volume persists; bind mount reflects host files",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بلا حجم",
          en: "Mistake: database without volume",
        },
        body: {
          ar: "حذف الحاوية يمسح بياناتك؛ حجم مسمى دائمًا.",
          en: "Removing container erases data; named volume always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسار داخلي خاطئ للحجم",
          en: "Mistake: wrong inner volume path",
        },
        body: {
          ar: "الحجم يربط بمجلد فارغ والبيانات تذهب لطبقة مؤقتة.",
          en: "Volume mounts empty folder; data goes to temporary layer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحجم نسخ احتياطي ظنًا",
          en: "Mistake: thinking volume is backup",
        },
        body: {
          ar: "قرص يموت يأخذه؛ انسخ خارج المضيف واختبر استعادة.",
          en: "Dying disk takes it; copy off-host, test restore.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بيانات تنجو من الحذف",
          en: "Exercise: data survives removal",
        },
        prompt: {
          ar: "أنشئ جدولًا وصفًا في قاعدة بحجم، احذف الحاوية، أعد إنشاءها بنفس الحجم، واستعلم الصف.",
          en: "Create table/row in volume database, remove container, recreate same volume, query row.",
        },
        requirements: {
          ar: ["صف يظهر بعد إعادة الإنشاء."],
          en: ["Row appears after recreation."],
        },
        hint: {
          ar: "نفس اسم الحجم والمسار الداخلي.",
          en: "Same volume name and inner path.",
        },
        solution: {
          language: "bash",
          code: 'docker exec sanad-db psql -U postgres -d sanad_shop -c "CREATE TABLE t(x int); INSERT INTO t VALUES (42);"\ndocker rm -f sanad-db\n# rerun with same -v sanad-db-data:/var/lib/postgresql/data\ndocker exec sanad-db psql -U postgres -d sanad_shop -c "SELECT * FROM t;"',
          explanation: {
            ar: "البيانات في الحجم لا الحاوية فنجت.",
            en: "Data in volume not container, so survived.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نسخة واستعادة مجربة",
          en: "Exercise: tested backup and restore",
        },
        prompt: {
          ar: "انسخ حجمك لملف tar واستعده لحجم جديد باسم مختلف واعرض ملفاته.",
          en: "Back up volume to tar, restore to differently-named new volume, list its files.",
        },
        requirements: {
          ar: ["ملفات ظاهرة في الحجم المستعاد."],
          en: ["Files visible in restored volume."],
        },
        hint: {
          ar: "اعكس اتجاه tar من ضغط لفك.",
          en: "Reverse tar from compress to extract.",
        },
        solution: {
          language: "bash",
          code: 'docker volume create sanad-db-restore\ndocker run --rm -v sanad-db-restore:/data -v "$PWD":/backup alpine:3.20 tar xzf /backup/sanad-db-data.tar.gz -C /data\ndocker run --rm -v sanad-db-restore:/data:ro alpine:3.20 ls /data',
          explanation: {
            ar: "استعادة مجربة في حجم منفصل بلا مساس بالأصل.",
            en: "Tested restore in separate volume, original untouched.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ملفات الحاوية مؤقتة بعمرها قصدًا.",
      "بيانات خدمة في حجم مسمى بمسار موثق.",
      "شيفرة تطوير في ربط مجلد حي.",
      "الحجم ليس نسخًا احتياطيًا.",
      "انسخ خارج المضيف واختبر الاستعادة.",
    ],
    takeawaysEn: [
      "Container files temporary by design.",
      "Service data in named volume, documented path.",
      "Dev code in live bind mount.",
      "Volume is not backup.",
      "Copy off-host, test restore.",
    ],
    glossary: [
      {
        term: "Volume",
        definition: {
          ar: "حجم تخزين يديره Docker يعيش بعد الحاوية.",
          en: "Docker-managed storage outliving container.",
        },
      },
      {
        term: "Bind mount",
        definition: {
          ar: "ربط مجلد حقيقي من المضيف.",
          en: "Mounting real host folder.",
        },
      },
      {
        term: "Mount",
        definition: {
          ar: "ربط تخزين بمجلد داخل حاوية.",
          en: "Attaching storage to inner folder.",
        },
      },
      {
        term: "Read-only",
        definition: {
          ar: "قراءة فقط :ro لا تعديل.",
          en: "Read only, no edits.",
        },
      },
      {
        term: "Backup",
        definition: {
          ar: "نسخة خارج المضيف مجربة الاستعادة.",
          en: "Off-host copy, tested restore.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Docker demo: persistent data\ndocker volume create sanad-db-data\ndocker run -d --name sanad-db --env-file .env -v sanad-db-data:/var/lib/postgresql/data -p 127.0.0.1:5432:5432 postgres:17",
    quiz: [
      {
        questionAr: "حذفت حاوية قاعدة بلا حجم فاختفت البيانات. السبب؟",
        questionEn:
          "Removed database container without volume, data gone. Cause?",
        optionsAr: [
          "المنفذ أغلق",
          "الوسم تغير",
          "البيانات كانت بطبقة الحاوية المؤقتة",
          "المتصفح خزن",
        ],
        optionsEn: [
          "Port closed",
          "Tag changed",
          "Data was in temporary container layer",
          "Browser cached",
        ],
        answer: 2,
        explanationAr: "بلا حجم لا حياة للبيانات بعد الحاوية.",
        explanationEn: "Without volume data has no life after container.",
      },
      {
        questionAr:
          "شيفرة تطوير تريد تعديلها بمحررك وتراها الحاوية فورًا. الأداة؟",
        questionEn:
          "Dev code edited in editor, container sees instantly. Tool?",
        optionsAr: [
          "حجم مسمى",
          "صورة جديدة كل تعديل",
          "EXPOSE",
          "ربط مجلد Bind Mount",
        ],
        optionsEn: [
          "Named volume",
          "New image each edit",
          "EXPOSE",
          "Bind mount",
        ],
        answer: 3,
        explanationAr: "ربط مجلد يعكس ملفاتك حية.",
        explanationEn: "Bind mount mirrors your files live.",
      },
      {
        questionAr: "حجمك على قرص مات ففقدت البيانات رغم الحجم. الدرس؟",
        questionEn: "Disk died, data lost despite volume. Lesson?",
        optionsAr: [
          "الحجم ليس نسخًا؛ انسخ خارج المضيف واختبر",
          "الحجم نسخ احتياطي",
          "كبّر الحجم",
          "غيّر الاسم",
        ],
        optionsEn: [
          "Volume is not backup; copy off-host, test",
          "Volume is backup",
          "Enlarge volume",
          "Rename",
        ],
        answer: 0,
        explanationAr: "الحجم يعيش بعد الحاوية لا بعد القرص.",
        explanationEn: "Volume outlives container, not disk.",
      },
      {
        questionAr: "ربطت حجمًا بمسار داخلي خاطئ والقاعدة تعمل. الخطر الصامت؟",
        questionEn:
          "Mounted volume at wrong inner path, database runs. Silent danger?",
        optionsAr: [
          "لا خطر",
          "البيانات تذهب لطبقة مؤقتة وتختفي بالحذف",
          "بطء فقط",
          "اسم طويل",
        ],
        optionsEn: [
          "No danger",
          "Data goes to temporary layer, vanishes on removal",
          "Only slowness",
          "Long name",
        ],
        answer: 1,
        explanationAr: "مسار موثق الصورة شرط بقاء البيانات.",
        explanationEn: "Documented path is condition for persistence.",
      },
    ],
  },
];
