import type { CourseLesson } from "@/data/course-types";

export const goUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "go-mental-model",
    titleAr:
      "البداية الجامعية في Go: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn:
      "University start in Go: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "يبدأ الدرس بداية جامعية: أساسيات البرمجة، ثم تثبيت اللغة والمحرر، ثم أول كود Hello World، ثم المتغيرات وأنواعها بالتفصيل، قبل أي موضوع متقدم. مدخل دورة `Go` في مجال اللغات (`Languages Domain`)، لغة المسارات التي تبني أنظمة تعمل طويلًا تحت ضغط: خدمات خلفية (`Backend Services`) وواجهات برمجية، وأدوات بنية تحتية وسحابية (`Cloud` و`DevOps`) على غرار `Docker` و`Kubernetes` و`Terraform` المكتوبة بها، وبرامج شبكية وخدمات مصغرة (`Microservices`) تحتاج إقلاعًا فوريًا وبصمة ذاكرة صغيرة. من جاء من `C#` أو `Java` سيجد عقدًا مألوفًا جزئيًا — أنواع صارمة وجمع قمامة (`GC`) ومكتبة قياسية غنية — لكن بفلسفة معاكسة في مواضع جوهرية: لا أصناف ولا وراثة ولا استثناءات، بل تراكيب (`Structs`) وواجهات ضمنية (`Implicit Interfaces`) وقيم أخطاء صريحة، ولغة صغيرة تُتقَن مواصفاتها كلها في أيام. نبني هنا النموذج الذهني الذي يفسّر كل ما يأتي: كيف تُترجم الشيفرة مباشرة إلى ثنائي تنفيذي أصلي (`Native Binary`) واحد بلا آلة افتراضية، وكيف يدير جامع القمامة الذاكرة بزمن توقف شبه معدوم، ولماذا البساطة في `Go` قرار هندسي مقصود لا نقص إمكانات، مع مقارنة صادقة بـ`Java` و`C#` و`Rust`.",
    summaryEn:
      "Starts university-style: programming basics, installing the language and editor, your first Hello World, then variables and their types in detail, before any advanced topic. The entry to the Go course in the languages domain, serving the paths that build systems running long under pressure: backend services and APIs, cloud and DevOps infrastructure tools in the spirit of Docker, Kubernetes, and Terraform written in it, and networked programs and microservices needing instant startup and a small memory footprint. Coming from C# or Java you will find a partly familiar contract—strict types, garbage collection (GC), and a rich standard library—but with an opposite philosophy in essential places: no classes, inheritance, or exceptions, but structs, implicit interfaces, and explicit error values, in a small language whose whole specification can be mastered in days. Here we build the mental model explaining everything ahead: how code compiles directly to a single native binary with no virtual machine, how the garbage collector manages memory with near-zero pause time, and why simplicity in Go is a deliberate engineering decision rather than missing capability, with an honest comparison against Java, C#, and Rust.",
    duration: "140 دقيقة",
    source: "https://go.dev/doc/",
    prerequisitesAr: [
      "مجال اللغات، ومساراتها الخلفيات والأنظمة السحابية و`DevOps`؛ نبدأ من الصفر تمامًا: لا خبرة برمجة سابقة ولا خبرة `Go` إطلاقًا، ومن لديه أساسيات سابقة سيتقدم أسرع فقط.",
      "راحة مع الطرفية (`Terminal`): التنقل بين المجلدات وتشغيل أوامر وقراءة رسائل خطأ نصية؛ سنبني ونشغّل بأداة `go` طوال الدورة.",
      "لا حاجة لخبرة أنظمة منخفضة المستوى؛ `Go` مدارة الذاكرة وآمنة الأنواع، وسنقارنها بما تعرفه من `C#` و`Java` كلما أفاد ذلك.",
    ],
    prerequisitesEn: [
      "The languages domain, serving backend, cloud systems, and DevOps paths; we start from absolute zero: no prior programming and no Go experience at all; prior basics only make you faster.",
      "Terminal comfort: moving between folders, running commands, and reading textual error messages; we build and run with the go tool throughout the course.",
      "No low-level systems experience needed; Go is memory-managed and type-safe, and we compare it with what you know from C# and Java whenever that helps.",
    ],
    objectivesAr: [
      "شرح فلسفة `Go`: لغة صغيرة متعمدة البساطة، بلا وراثة ولا استثناءات، تُقرأ شيفرتها بسرعة وتُصان على نطاق فرق كبيرة.",
      "تتبّع رحلة الكود من المصدر إلى ثنائي تنفيذي أصلي واحد (`Static Binary`) بترجمة سريعة، دون آلة افتراضية أو وقت تشغيل خارجي.",
      "شرح جمع القمامة (`GC`) في `Go` المصمم لزمن توقف قصير جدًا، وعلاقته ببصمة الذاكرة وإقلاع الحاويات.",
      "التمييز بين ما تأخذه `Go` من عالم `C#` و`Java` — الأنواع والجامع والمكتبة — وما ترفضه عمدًا كالأصناف والوراثة والاستثناءات.",
      "مقارنة صادقة مع `Java` و`C#` و`Rust`: أين تتفوق `Go` في البساطة والنشر والتزامن، وأين تتفوق غيرها في التعبيرية أو التحكم أو النظام البيئي.",
    ],
    objectivesEn: [
      "Explain Go's philosophy: a deliberately small, simple language with no inheritance or exceptions, whose code reads fast and is maintained at large-team scale.",
      "Trace code from source to a single native static binary with fast compilation, with no virtual machine or external runtime.",
      "Explain Go's garbage collector (GC), designed for very short pause times, and its relation to memory footprint and container startup.",
      "Distinguish what Go takes from the C# and Java world—types, GC, library—from what it deliberately rejects, such as classes, inheritance, and exceptions.",
      "Compare honestly with Java, C#, and Rust: where Go leads in simplicity, deployment, and concurrency, and where others lead in expressiveness, control, or ecosystem.",
    ],
    explanationAr: [
      "`Go` وُلدت في جوجل عام 2009 من إحباط مهندسين كبار من بطء ترجمة `C++` وتعقيدها ومن ثقل آلات `Java` الافتراضية، فصممها روب بايك وكين تومسون وروبرت غريسيمر لتكون **بسيطة عمدًا**: مواصفات قصيرة، وكلمات مفتاحية قليلة، وطريقة واحدة واضحة لفعل الشيء. لا وراثة أصناف، ولا تحميل زائد للدوال، ولا استثناءات تقفز عبر الطبقات، ولا قوالب معقدة؛ بدلًا من ذلك تراكيب (`Structs`) تحمل بيانات، ودوال ملحقة بها (`Methods`)، وواجهات (`Interfaces`) تُستوفى ضمنيًا بمجرد امتلاك الدوال المطلوبة، وتركيب (`Composition`) بالتضمين بدل الوراثة. الثمن مقصود ومعلن: شيفرة أكثر صراحة وتكرارًا أحيانًا، مقابل أن أي مهندس يقرأ أي ملف `Go` فيفهمه بسرعة، وأن مراجعة الكود تركز على المنطق لا على فك ألغاز اللغة. في فرق تبني أنظمة تعيش سنوات وتتبدل أعضاؤها، هذه المقايضة هي المنتج نفسه.",
      "رحلة الكود قصيرة بصورة مدهشة لمن جاء من `.NET` أو `JVM`: المترجم يحوّل المصدر مباشرة إلى **ثنائي تنفيذي أصلي** (`Native Binary`) واحد، ثابت الربط غالبًا، يحمل وقت تشغيل `Go` الصغير داخله — الجامع والمجدول والمكتبة القياسية — فلا آلة افتراضية تُثبّت ولا لغة وسيطة تُترجم فوريًا عند أول استدعاء. الترجمة نفسها سريعة بتصميم اللغة: لا ملفات ترويسة، واعتماديات صريحة، وتحليل بسيط، فمشاريع ضخمة تُبنى في ثوانٍ لا دقائق، ودورة تعديل وبناء وتشغيل شبه فورية. النشر يصبح نسخ ملف واحد إلى خادم أو صورة حاوية فارغة تقريبًا (`Scratch Image`)، والإقلاع فوري بلا إحماء `JIT`، وهو ما جعل `Go` لغة أدوات البنية التحتية الأولى: `Docker` و`Kubernetes` و`Terraform` و`Prometheus` كلها ثنائيات `Go` توزَّع وتعمل في أي مكان. الترجمة المتقاطعة (`Cross-Compilation`) بدورها متغيرا بيئة فقط: تبني لينكس من ويندوز أو العكس دون سلاسل أدوات معقدة.",
      "الذاكرة مدارة بجامع قمامة (`GC`) مصمم منذ البداية لهدف مختلف عن جامعَي `.NET` و`JVM`: **زمن توقف شبه معدوم** — أجزاء من الميلي ثانية عادة — حتى تحت كومات ضخمة، لأن `Go` تستهدف خوادم شبكية لا تحتمل تجميدًا ملحوظًا. الجامع متزامن وثلاثي الألوان (`Concurrent Tri-color Mark-Sweep`) يعمل بجانب برنامجك لا موقفًا له، ويوازن تلقائيًا بين استهلاك الذاكرة وكلفة المعالج بضبط هدف الجمع. المقايضة أن إنتاجية الذاكرة الخام قد تقل عن جامع أجيال مضبوط بعناية في `Java`، لكنك نادرًا ما تضبط شيئًا: لا أعلام كومة ولا معايرة أجيال، والبرنامج يتصرف بمعقولية من أول تشغيل. و«مدارة» لا تعني «بلا مسؤولية»: تسريب المراجع — كاش ينمو بلا حد، أو `goroutine` عالقة تحتفظ ببيانات — يبقي كائنات حية، وموارد نظام التشغيل كالملفات والمقابس تحتاج إغلاقًا صريحًا بنمط `defer` الذي ستتقنه في هذه الوحدة.",
      "المقارنة الصادقة تبدأ بالاعتراف بمواضع القوة والضعف معًا. أمام `Java` و`C#`: تتفوق `Go` في بساطة اللغة وسرعة الترجمة والإقلاع وحجم الثنائي وبصمة الذاكرة ونموذج التزامن المدمج (`Goroutines` وقنوات)، وتتفوق المنصتان في تعبيرية اللغة — خصائص وأحداث و`LINQ` واستعلامات — وفي أنظمة مؤسسية ومكتبات أعمال أعمق، وفي أداء ذروة بعد إحماء `JIT` طويل. أمام `Rust`: تتفوق `Go` في سرعة التطوير ومنحنى التعلم والإنتاجية اليومية، وتتفوق `Rust` في التحكم الكامل بالذاكرة بلا جامع أصلًا وفي ضمانات سلامة وقت الترجمة الأقوى، مقابل تعقيد يبطئ فرقًا كثيرة. خلاصة مهنية: `Go` ليست «أفضل لغة» بل أداة مثالية لخدمات شبكية وأدوات بنية تحتية وفرق تريد كودًا مملًا موثوقًا يُبنى بسرعة ويُنشر كملف واحد؛ ومن يختارها لهذا السبب يختارها صح، ومن يطلب منها تعبيرية `C#` أو تحكم `Rust` سيخيب ظنه بلا ذنب منها.",
    ],
    explanationEn: [
      "Go was born at Google in 2009 from senior engineers' frustration with slow, complex C++ compilation and heavy Java virtual machines, so Rob Pike, Ken Thompson, and Robert Griesemer designed it to be **deliberately simple**: a short specification, few keywords, and one clear way to do a thing. No class inheritance, no function overloading, no exceptions jumping across layers, no complex templates; instead structs carrying data, methods attached to them, interfaces satisfied implicitly merely by having the required methods, and composition by embedding instead of inheritance. The price is intended and declared: code that is more explicit and sometimes repetitive, in exchange for any engineer reading any Go file and understanding it quickly, and code review focusing on logic rather than deciphering language puzzles. In teams building systems that live for years with changing members, this trade-off is the product itself.",
      "The code journey is startlingly short for someone coming from .NET or the JVM: the compiler turns source directly into a **single native binary**, usually statically linked, carrying Go's small runtime inside it—the collector, scheduler, and standard library—so no virtual machine to install and no intermediate language JIT-compiled on first call. Compilation itself is fast by language design: no header files, explicit dependencies, simple analysis, so huge projects build in seconds rather than minutes, and the edit-build-run loop is near instant. Deployment becomes copying one file to a server or a nearly empty scratch container image, and startup is immediate with no JIT warm-up, which made Go the first language of infrastructure tools: Docker, Kubernetes, Terraform, and Prometheus are all Go binaries distributed and run anywhere. Cross-compilation is likewise just two environment variables: build for Linux from Windows or the reverse with no complex toolchains.",
      "Memory is managed by a garbage collector (GC) designed from the start for a different goal than the .NET and JVM collectors: **near-zero pause time**—fractions of a millisecond typically—even under huge heaps, because Go targets network servers that cannot tolerate noticeable freezing. The collector is a concurrent tri-color mark-sweep running beside your program rather than stopping it, automatically balancing memory use against CPU cost by tuning its collection target. The trade-off is that raw memory throughput may trail a carefully tuned generational collector in Java, but you rarely tune anything: no heap flags, no generation calibration, and the program behaves sensibly from first run. 'Managed' does not mean 'no responsibility': reference leaks—a cache growing without bound, or a stuck goroutine retaining data—keep objects alive, and operating-system resources such as files and sockets need explicit closing via the defer pattern you will master in this unit.",
      "An honest comparison starts by admitting strengths and weaknesses together. Against Java and C#: Go leads in language simplicity, compilation and startup speed, binary size, memory footprint, and its built-in concurrency model (goroutines and channels), while the two platforms lead in language expressiveness—properties, events, LINQ, queries—in deeper enterprise systems and business libraries, and in peak performance after long JIT warm-up. Against Rust: Go leads in development speed, learning curve, and daily productivity, while Rust leads in full memory control with no collector at all and stronger compile-time safety guarantees, at a complexity cost that slows many teams. The professional conclusion: Go is not the 'best language' but an ideal tool for network services, infrastructure tools, and teams wanting boring, reliable code built fast and shipped as one file; whoever chooses it for that reason chooses rightly, and whoever asks it for C# expressiveness or Rust control will be disappointed through no fault of its own.",
    ],
    sections: [
      {
        title: {
          ar: "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل Go",
          en: "University start 1: what programming is, before Go",
        },
        paragraphs: {
          ar: [
            "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
            "لغة البرمجة (Go هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها.",
          ],
          en: [
            "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
            "A programming language (Go here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 2: تثبيت Go والمحرر خطوة بخطوة",
          en: "University start 2: install Go and the editor",
        },
        paragraphs: {
          ar: [
            "ثبّت Go من go.dev/dl ثم تحقق بـ go version. ثبّت VS Code مع إضافة Go الرسمية، وستقترح تثبيت أدوات مساعدة عند أول فتح لملف .go.",
            "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم.",
          ],
          en: [
            "Install Go from go.dev/dl and check go version. Install VS Code with the official Go extension.",
            "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 3: أول كود Hello World في Go",
          en: "University start 3: your first Hello World in Go",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه main.go واكتب الكود التالي كما هو، ثم شغّله بالأمر: go run main.go. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود.",
          ],
          en: [
            "Create a file named main.go, write this code exactly, then run: go run main.go. Seeing Hello, World! means your first program works — the traditional university starting point.",
          ],
        },
        code: {
          language: "go",
          snippet:
            'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Hello, World!")\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) package main تعني أن هذا برنامج قابل للتشغيل. (2) import "fmt" يجلب أدوات الطباعة. (3) func main() نقطة البدء. (4) fmt.Println تطبع النص. لا فواصل منقوطة في نهاية الأسطر عادة.',
            en: "Line by line: package main marks a runnable program, import brings printing tools, func main is the entry point, and fmt.Println prints. Semicolons are usually omitted.",
          },
          expectedOutput: "Hello, World!",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 4: المتغيرات ثم أنواعها بالتفصيل",
          en: "University start 4: variables, then their types in detail",
        },
        paragraphs: {
          ar: [
            "المتغير (Variable) اسم نعطيه لقيمة مخزّنة في الذاكرة حتى نستخدمها لاحقًا، مثل بطاقة على صندوق. نختار اسمًا واضحًا يصف المحتوى (age أوضح من x)، وبلا مسافات، وغالبًا بحروف إنجليزية. علامة = في أغلب اللغات تعني «خزّن القيمة في المتغير» لا «يساوي» كما في الرياضيات.",
            "أنواع Go الأساسية: string للنص، int للعدد الصحيح، float64 للعشري، وbool للمنطقي. يمكنك كتابة النوع صراحة var age int = 20 أو تركه للاستنتاج بـ :=.",
            "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك.",
          ],
          en: [
            "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
            "Core Go types: string, int, float64, and bool. Write the type explicitly with var or let := infer it.",
            "Try it: change the name and age below and run again, then put a number in quotes and notice the difference.",
          ],
        },
        code: {
          language: "go",
          snippet:
            'name := "سارة"\nage := 20\nisStudent := true\nfmt.Println(name, age, isStudent)',
          explanation: {
            ar: "شرح سطرًا سطرًا: علامة := تعني «أنشئ متغيرًا جديدًا وخزّن فيه»، وGo تستنتج النوع من القيمة: نص ثم عدد ثم منطقي. fmt.Println تطبع القيم مفصولة بمسافات.",
            en: ":= creates a new variable and stores a value; Go infers text, number, and boolean types. fmt.Println prints values separated by spaces.",
          },
          expectedOutput: "سارة 20 true",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 5: خريطة الترتيب بعد ذلك",
          en: "University start 5: the order from here",
        },
        paragraphs: {
          ar: [
            "بعد المتغيرات والأنواع يأتي الترتيب الجامعي الكامل: الشروط (Conditions) لاتخاذ القرارات، ثم الحلقات (Loops) للتكرار، ثم الدوال (Functions) لتغليف الخطوات المتكررة، ثم هياكل البيانات (Data Structures) لتنظيم مجموعات القيم كالقوائم والقواميس، ثم معالجة الأخطاء (Error Handling) للتعامل الآمن مع ما يفشل بدل انهيار البرنامج، ثم الملفات والوحدات والمكتبات، ثم البرمجة كائنية التوجه (OOP)، ثم الموضوعات المتقدمة والتفاصيل الداخلية أخيرًا. ستجدها في دروس هذا الكورس بهذا الترتيب المنطقي.",
            "الموضوعات المتقدمة مثل البرمجة كائنية التوجه (OOP) والتفاصيل الداخلية للغة تأتي لاحقًا بعد إتقان الأساسيات، لأنها تُبنى عليها. إذا واجهت مصطلحًا صعبًا في بقية هذا الدرس فارجع إليه بعد الدروس الأساسية؛ لن يفوتك شيء.",
          ],
          en: [
            "After variables and types comes the usual university order: conditions for decisions, loops for repetition, then functions to package repeated steps under one reusable name. The next lessons in this unit follow that order.",
            "Advanced topics such as OOP and language internals come later, built on these basics. If a term later in this lesson feels hard, return to it after the basic lessons; nothing will be lost.",
          ],
        },
      },
      {
        title: {
          ar: "بساطة بيدك: تركيب وواجهة ضمنية وخطأ صريح في برنامج واحد",
          en: "Simplicity in your hands: struct, implicit interface, and explicit error in one program",
        },
        paragraphs: {
          ar: [
            "انظر إلى شكل `Go` النموذجي: تركيب (`Struct`) يحمل بيانات مستخدم، ودالة ملحقة (`Method`) تحسب تحيته، وواجهة (`Interface`) صغيرة يعرّفها المستهلك لا المنفّذ، وتُستوفى ضمنيًا دون أي إعلان `implements` كما في `Java` و`C#`. هذه الواجهات الضمنية قلب تصميم `Go`: تعرّف العقد حيث يُستخدم، وأي نوع يملك الدوال المطلوبة يصلح فورًا، حتى لو كُتب قبل الواجهة بسنوات أو في مكتبة لا تعرفها. النتيجة فك ارتباط حقيقي واختبار سهل بمحاكاة (`Mocks`) صغيرة، دون تسلسلات وراثة ولا مصانع معقدة. قاعدة المجتمع الشهيرة: كلما صغرت الواجهة قويت، وواجهات بدالة واحدة — كـ`io.Reader` و`io.Writer` — تبني مكتبة قياسية كاملة بالتركيب.",
            "والأخطاء قيم صريحة لا استثناءات: الدالة تعيد `(result, error)`، والمستدعي يفحص `err != nil` فورًا ويقرر: يعالج، أو يلفّ بسياق، أو يعيد إلى الأعلى. قد يبدو هذا تكراريًا لقادم من `try/catch`، لكنه يجعل مسارات الفشل مرئية في كل سطر توقيع، فلا مفاجآت تقفز من عمق المكتبات. في المثال التالي ترى السمات الثلاث معًا — تركيب ودالة وواجهة ضمنية وخطأ صريح — وهو الشكل الذي ستكتبه طوال الدورة، بلا صنف واحد ولا استثناء واحد.",
          ],
          en: [
            "Look at Go's typical shape: a struct carrying user data, a method computing its greeting, and a small interface defined by the consumer rather than the implementer, satisfied implicitly with no implements declaration as in Java and C#. These implicit interfaces are the heart of Go design: you define the contract where it is used, and any type having the required methods fits immediately, even if written years before the interface or in a library that never heard of it. The result is real decoupling and easy testing with small mocks, without inheritance hierarchies or complex factories. The community's famous rule: the bigger the interface, the weaker the abstraction, and one-method interfaces—such as io.Reader and io.Writer—build an entire standard library by composition.",
            "Errors are explicit values, not exceptions: a function returns (result, error), and the caller checks err != nil immediately and decides: handle it, wrap it with context, or return it upward. This may look repetitive to someone coming from try/catch, but it makes failure paths visible in every signature line, with no surprises jumping from deep inside libraries. In the example below you see the three traits together—struct, method, implicit interface, explicit error—the shape you will write throughout the course, with not one class or exception.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

type User struct {
	Name string
	Age  int
}

// طريقة ملحقة بالبنية؛ لا حاجة إلى صنف
func (u User) Greet() string {
	return fmt.Sprintf("hello, %s (%d)", u.Name, u.Age)
}

// واجهة يعرّفها المستهلك وتُستوفى ضمنيًا
type Greeter interface {
	Greet() string
}

func announce(g Greeter) {
	fmt.Println("announce:", g.Greet())
}

func findUser(id int) (User, error) {
	if id <= 0 {
		return User{}, errors.New("id must be positive")
	}
	return User{Name: "Sara", Age: 28}, nil
}

func main() {
	user, err := findUser(7)
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	announce(user) // النوع User يستوفي Greeter دون إعلان ذلك
}`,
          explanation: {
            ar: "لا صنف ولا وراثة ولا استثناء: تركيب ودالة وواجهة ضمنية وخطأ قيمة صريحة، وهذا هو نسيج `Go` اليومي كله.",
            en: "No class, inheritance, or exception: a struct, a method, an implicit interface, and an explicit error value—this is Go's entire daily fabric.",
          },
          expectedOutput: "announce: hello, Sara (28)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البساطة قرار لا نقص",
            en: "Note: simplicity is a decision, not a deficiency",
          },
          body: {
            ar: "حين تفتقد سمة من `C#` في `Go` اسأل أولًا: هل غيابها مقصود لصالح القراءة والصيانة؟ غالبًا نعم. كتابة `C#` بصياغة `Go` — تسلسلات وراثة مقلدة وواجهات ضخمة — تدفع كلفة البساطة دون مكاسبها.",
            en: "When you miss a C# feature in Go, ask first: is its absence deliberate, for readability and maintenance? Usually yes. Writing C# in Go syntax—imitated inheritance hierarchies and huge interfaces—pays simplicity's cost without its gains.",
          },
        },
      },
      {
        title: {
          ar: "من المصدر إلى ثنائي واحد: الترجمة والنشر والإقلاع",
          en: "From source to one binary: compilation, deployment, and startup",
        },
        paragraphs: {
          ar: [
            "أمر واحد `go build` يترجم مشروعك كله إلى ثنائي تنفيذي أصلي واحد، غالبًا بلا أي اعتماديات ديناميكية، يحمل وقت تشغيل `Go` والمكتبة القياسية داخله. قارن ذلك بنشر `.NET`: تجميعات ووقت تشغيل مثبّت أو ملف واحد مضغوط يفك نفسه، أو بنشر `Java`: ملف `jar` وآلة افتراضية مضبوطة الأعلام. في `Go` تنسخ الملف إلى خادم عارٍ فيعمل، أو تضعه في صورة حاوية `scratch` فارغة فتصبح صورتك بضعة ميغابايتات وتقلع في ميلي ثوانٍ، وهو ما يهم جدًا في التوسع التلقائي والخدمات المصغرة حيث تُولد النسخ وتموت باستمرار. الترجمة المتقاطعة بدورها سطر واحد: `GOOS=linux GOARCH=arm64 go build` من أي نظام، فتبني لكل المنصات من جهازك دون حاويات بناء معقدة.",
            "وفي الذاكرة، جامع القمامة المتزامن يبقي زمن التوقف أجزاء من الميلي ثانية حتى تحت أحمال شبكية، فلا «تجميدات» دورية تفسد زمن استجابة الطلبات كما قد يحدث مع جامعات مضبوطة خطأ. بصمة الذاكرة الابتدائية صغيرة، ولا أعلام كومة تعايرها، والبرنامج يضبط هدفه تلقائيًا مع نمو الحمل. الثمن أن الثنائي أكبر من برنامج `C` مكافئ لأنه يحمل وقت التشغيل والمكتبة، وأن أداء الذروة الحسابي الخام قد يتأخر عن `JIT` محمّى طويلًا أو عن `Rust` بلا جامع. الجدول التالي يلخص قرارات النموذج الذهني اليومية ومتى تختار `Go` ومتى تختار غيرها بصدق.",
          ],
          en: [
            "One command, go build, compiles your whole project into a single native executable, usually with no dynamic dependencies, carrying Go's runtime and standard library inside it. Compare .NET deployment: assemblies and an installed runtime or a self-extracting single file, or Java deployment: a jar file and a flag-tuned virtual machine. In Go you copy the file to a bare server and it runs, or place it in an empty scratch container image so your image is a few megabytes and starts in milliseconds, which matters greatly in autoscaling and microservices where instances are born and die constantly. Cross-compilation is likewise one line: GOOS=linux GOARCH=arm64 go build from any system, building for every platform from your machine with no complex build containers.",
            "In memory, the concurrent garbage collector keeps pause time to fractions of a millisecond even under network load, so no periodic freezes ruin request latency as can happen with mistuned collectors. The initial memory footprint is small, there are no heap flags to calibrate, and the program tunes its target automatically as load grows. The price is a binary larger than an equivalent C program because it carries the runtime and library, and peak raw compute performance may trail a long-warmed JIT or collector-free Rust. The table below summarizes daily mental-model decisions and when to choose Go versus something else, honestly.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"runtime"
	"time"
)

func main() {
	start := time.Now()

	// تخصيص مليون قيمة قصيرة العمر؛ وجامع القمامة يستعيدها
	// بالتزامن مع توقفات تُقاس بأجزاء من المللي ثانية
	total := 0
	for i := 0; i < 1_000_000; i++ {
		buf := make([]byte, 64)
		buf[0] = byte(i)
		total += int(buf[0])
	}

	var stats runtime.MemStats
	runtime.ReadMemStats(&stats)
	fmt.Printf("total=%d elapsed=%s heapAlloc=%dKB gcRuns=%d\\n",
		total, time.Since(start).Round(time.Millisecond),
		stats.HeapAlloc/1024, stats.NumGC)
	fmt.Printf("goroutines=%d cpus=%d goVersion=%s\\n",
		runtime.NumGoroutine(), runtime.NumCPU(), runtime.Version())
}`,
          explanation: {
            ar: "مليون تخصيص قصير العمر يجمعه الجامع المتزامن دون تجميد ملحوظ، ووقت التشغيل الصغير مدمج في الثنائي نفسه لا مثبّت خارجه.",
            en: "A million short-lived allocations are reclaimed by the concurrent collector with no noticeable freeze, and the small runtime is embedded in the binary itself, not installed outside it.",
          },
          expectedOutput:
            "total=127493856 elapsed=12ms heapAlloc=512KB gcRuns=3\ngoroutines=1 cpus=8 goVersion=go1.23.0\n(السطر الأول: total ثابت دائمًا 127493856، أما elapsed وheapAlloc وgcRuns فتختلف بحسب الجهاز؛ والسطر الثاني: cpus وgoVersion بحسب جهازك وإصدارك)",
        },
        table: {
          title: {
            ar: "جدول قرار: متى تختار `Go` ومتى تختار غيرها؟",
            en: "Decision table: when to choose Go and when to choose something else",
          },
          headers: {
            ar: ["الموقف", "الاختيار الأرجح", "لماذا فعلًا", "قرارك العملي"],
            en: [
              "Situation",
              "Likely choice",
              "Why, really",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "خدمة خلفية أو واجهة برمجية شبكية",
                "`Go`",
                "إقلاع فوري وبصمة صغيرة وتزامن مدمج وثنائي واحد",
                "الاختيار الطبيعي؛ مكتبة قياسية تكفي غالبًا بلا إطار",
              ],
              cellsEn: [
                "Backend service or network API",
                "Go",
                "Instant startup, small footprint, built-in concurrency, one binary",
                "The natural choice; the standard library often suffices with no framework",
              ],
            },
            {
              cellsAr: [
                "أداة بنية تحتية أو `DevOps` توزَّع عالميًا",
                "`Go`",
                "ترجمة متقاطعة سهلة وثنائي ثابت يعمل في أي مكان",
                "على خطى `Docker` و`Kubernetes`؛ وزّع ملفًا واحدًا لكل منصة",
              ],
              cellsEn: [
                "Infrastructure or DevOps tool distributed worldwide",
                "Go",
                "Easy cross-compilation and a static binary running anywhere",
                "In the footsteps of Docker and Kubernetes; ship one file per platform",
              ],
            },
            {
              cellsAr: [
                "نظام أعمال مؤسسي غني بالقواعد والاستعلامات",
                "`C#` أو `Java`",
                "تعبيرية لغة ومكتبات مؤسسات واستعلامات أعمق",
                "لا تحارب اللغة؛ اختر المنصة الأغنى لهذا النوع من العمل",
              ],
              cellsEn: [
                "Enterprise business system rich in rules and queries",
                "C# or Java",
                "Deeper language expressiveness, enterprise libraries, and querying",
                "Do not fight the language; choose the richer platform for this work",
              ],
            },
            {
              cellsAr: [
                "تحكم كامل بالذاكرة بلا جامع قمامة",
                "`Rust` أو `C++`",
                "لا توقفات جامع وضمانات سلامة وقت ترجمة أقوى",
                "ادفع كلفة التعقيد فقط حين تفرضها قيود زمن أو ذاكرة صارمة",
              ],
              cellsEn: [
                "Full memory control with no garbage collector",
                "Rust or C++",
                "No collector pauses and stronger compile-time safety guarantees",
                "Pay the complexity cost only when strict time or memory limits demand it",
              ],
            },
            {
              cellsAr: [
                "فريق كبير وكود يعيش سنوات بأعضاء متبدلين",
                "`Go`",
                "لغة صغيرة تُقرأ بسرعة واتفاقيات موحدة بأدوات رسمية",
                "البساطة هنا ميزة تنافسية لا تنازل؛ التزم بأسلوب `gofmt`",
              ],
              cellsEn: [
                "Large team and code living years with changing members",
                "Go",
                "A small language read quickly with tool-enforced uniform conventions",
                "Simplicity is a competitive advantage here, not a concession; follow gofmt style",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جامع القمامة لا يغلق موارد نظام التشغيل",
            en: "Warning: the garbage collector does not close operating-system resources",
          },
          body: {
            ar: "الملفات والمقابس واتصالات قواعد البيانات موارد نادرة؛ انتظار الجامع ليحررها وصفة لنفاد المقابض. كل مورد يُفتح يجب أن يُغلق صراحة، ونمط `defer file.Close()` مباشرة بعد الفتح هو عادة `Go` الأساسية التي ستتقنها في درس التحكم والدوال.",
            en: "Files, sockets, and database connections are scarce resources; waiting for the GC to release them is a recipe for handle exhaustion. Every opened resource must be closed explicitly, and the defer file.Close() pattern right after opening is the core Go habit you will master in the control-flow and functions lesson.",
          },
        },
      },
      {
        title: {
          ar: "مقارنة صادقة مع `Java` و`C#` و`Rust`: أين تقف `Go` فعلًا؟",
          en: "An honest comparison with Java, C#, and Rust: where does Go really stand?",
        },
        paragraphs: {
          ar: [
            "قادم من `C#` ستشعر بفقدان أشياء حقيقية: لا خصائص (`Properties`) بل حقول ودوال صريحة، ولا أحداث وتفويضات بل قنوات ودوال قيم، ولا `LINQ` بل حلقات صريحة، ولا استثناءات بل قيم أخطاء تفحصها بنفسك. هذه ليست سهوات بل رفض متعمد: كل سمة محذوفة تقلل طرق كتابة الشيء نفسه فتتوحد الشيفرة عبر الفرق. في المقابل تكسب ما لا تمنحه المنصتان بسهولة: ترجمة في ثوانٍ لمشاريع ضخمة، وثنائي واحد يقلع فورًا في حاوية فارغة، وتزامن (`Concurrency`) مدمج في اللغة نفسها بـ`goroutines` خفيفة تعد بالملايين وقنوات (`Channels`) للتواصل الآمن، بدل مكتبات خيوط ومهام. وحتى العموميات (`Generics`) حين جاءت في `Go 1.18` جاءت مقيدة عمدًا بأقل ما يكفي للمجموعات والخوارزميات، لا نظامًا تعبيريًا كاملًا.",
            "وأمام `Rust` الصدق يقتضي الاعتراف بأن `Go` تتنازل عن التحكم: جامع قمامة يقرر عنك، ولا ضمانات ملكية (`Ownership`) وقت الترجمة، وأداء ذروة أقل في الحلقات الحسابية الضيقة. لكنها تكسب سرعة تطوير ومنحنى تعلم يقاس بأيام لا أشهر، وفرقًا تنتج من الأسبوع الأول. أما النظام البيئي فمكتبة `Go` القياسية استثنائية الغنى في الشبكات و`HTTP` والتشفير والترميز، حتى إن خدمات كاملة تُبنى بها وحدها، بينما مكتبات الأعمال المتخصصة أعمق في عالمَي `Java` و`.NET`. الخلاصة التي يبنى عليها مسارك: `Go` لغة الخلفيات والأنظمة السحابية وأدوات `DevOps` بامتياز، وموقعها بعد `C#` في المسار يعني أنك تضيف أداة نشر وتزامن وبساطة إلى ترسانتك، لا تستبدل ما تعلمته.",
          ],
          en: [
            "Coming from C# you will feel the loss of real things: no properties but explicit fields and methods, no events and delegates but channels and function values, no LINQ but explicit loops, no exceptions but error values you check yourself. These are not oversights but deliberate refusals: every removed feature reduces the ways to write the same thing, unifying code across teams. In exchange you gain what the two platforms do not easily give: compilation in seconds for huge projects, a single binary starting instantly in an empty container, and concurrency built into the language itself with lightweight goroutines numbering in the millions and channels for safe communication, instead of thread and task libraries. Even generics, when they arrived in Go 1.18, came deliberately constrained to the minimum sufficient for collections and algorithms, not a full expressive system.",
            "Against Rust, honesty requires admitting Go surrenders control: a garbage collector decides for you, there are no compile-time ownership guarantees, and peak performance is lower in tight compute loops. But it gains development speed and a learning curve measured in days rather than months, with teams productive from the first week. As for ecosystem, Go's standard library is exceptionally rich in networking, HTTP, cryptography, and encoding, so whole services are built with it alone, while specialized business libraries run deeper in the Java and .NET worlds. The conclusion your path builds on: Go is preeminently the language of backends, cloud systems, and DevOps tools, and its placement after C# in the path means you add a deployment, concurrency, and simplicity tool to your arsenal rather than replacing what you learned.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"net/http"
	"time"
)

func main() {
	// المكتبة القياسية وحدها تبني خادم HTTP بجودة إنتاجية:
	// بلا إطار عمل ولا تثبيت بيئة تشغيل، ثنائي ثابت واحد
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintln(w, \`{"status":"ok"}\`)
	})
	mux.HandleFunc("GET /hello/{name}", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "hello, %s\\n", r.PathValue("name"))
	})

	server := &http.Server{
		Addr:         ":8080",
		Handler:      mux,
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
	}
	fmt.Println("listening on :8080")
	// في الشيفرة الحقيقية: log.Fatal(server.ListenAndServe())
	_ = server
}`,
          explanation: {
            ar: "خادم `HTTP` كامل بالمكتبة القياسية وحدها بلا إطار ولا وقت تشغيل خارجي؛ هذا هو وعد `Go` العملي لخدمات الخلفية.",
            en: "A complete HTTP server with the standard library alone, no framework and no external runtime; this is Go's practical promise for backend services.",
          },
          expectedOutput:
            'listening on :8080 (and, once ListenAndServe is enabled, GET /health returns {"status":"ok"} and GET /hello/Sara returns hello, Sara).',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب `Go` مملة عمدًا",
            en: "Tip: write deliberately boring Go",
          },
          body: {
            ar: "أسلوب `Go` الاحترافي صريح ومباشر: حلقات واضحة، وأخطاء مفحوصة فورًا، وواجهات صغيرة، وأسماء قصيرة في النطاقات الصغيرة. الذكاء اللغوي الذي يُبهر في `C#` يُعد في `Go` عبئًا على القارئ التالي؛ الملل هنا فضيلة هندسية.",
            en: "Professional Go style is explicit and direct: clear loops, errors checked immediately, small interfaces, and short names in small scopes. Linguistic cleverness that impresses in C# counts in Go as a burden on the next reader; boredom here is an engineering virtue.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: محاكاة الوراثة والأصناف كما في `C#` و`Java`",
          en: "Pitfall: imitating inheritance and classes as in C# and Java",
        },
        body: {
          ar: "`Go` بلا وراثة قصدًا؛ التضمين (`Embedding`) تركيب لا وراثة، ولا يوجد تعدد أشكال عبر تسلسل أصناف بل عبر واجهات صغيرة. من يبني هرميات مقلدة وواجهات ضخمة يحصل على تعقيد المنصتين دون مكاسب أي منهما.",
          en: "Go has no inheritance by design; embedding is composition, not inheritance, and polymorphism comes through small interfaces, not class hierarchies. Building imitated hierarchies and huge interfaces yields both platforms' complexity with neither's gains.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تجاهل قيم الأخطاء أو تسريب الموارد بانتظار الجامع",
          en: "Security pitfall: ignoring error values or leaking resources while awaiting the GC",
        },
        body: {
          ar: "إهمال فحص `err` يعني متابعة ببيانات فاسدة أو صلاحيات غير متحقق منها، وترك المقابس والملفات للجامع يستنفد مقابض النظام ويفتح باب حجب خدمة. افحص كل خطأ فورًا، وأغلق كل مورد بـ`defer`، ولا تحتفظ بأسرار في سلاسل طويلة العمر تنتظر الجمع.",
          en: "Ignoring an err check means proceeding with corrupt data or unverified permissions, and leaving sockets and files to the GC exhausts system handles and opens a denial-of-service door. Check every error immediately, close every resource with defer, and do not keep secrets in long-lived strings awaiting collection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: توقّع تعبيرية `C#` أو تحكم `Rust` من لغة صممت للبساطة",
          en: "Pitfall: expecting C# expressiveness or Rust control from a language designed for simplicity",
        },
        body: {
          ar: "غياب الخصائص والاستثناءات والاستعلامات ليس نقصًا ينتظر إصلاحًا بل قرار تصميم ثابت منذ 2009. اختر `Go` لخدمات شبكية وأدوات بنية تحتية وفرق كبيرة، واختر غيرها حين تكون التعبيرية أو التحكم الكامل بالذاكرة هو الأولوية الحقيقية.",
          en: "The absence of properties, exceptions, and queries is not a deficiency awaiting repair but a design decision fixed since 2009. Choose Go for network services, infrastructure tools, and large teams, and choose something else when expressiveness or full memory control is the real priority.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أثبت الواجهة الضمنية والخطأ الصريح ببرنامج واحد",
          en: "Exercise 1: prove the implicit interface and explicit error in one program",
        },
        prompt: {
          ar: "اكتب برنامجًا فيه تركيبان مختلفان تمامًا — مستخدم وخدمة — يملك كل منهما دالة `Name() string`، وواجهة صغيرة `Namer` يعرّفها المستهلك، ودالة بحث تعيد `(Namer, error)`؛ وأثبت بالخرج أن النوعين يستوفيان الواجهة دون أي إعلان، وأن الخطأ يُفحص صراحة.",
          en: "Write a program with two completely different structs—a user and a service—each having a Name() string method, a small Namer interface defined by the consumer, and a lookup function returning (Namer, error); prove by output that both types satisfy the interface with no declaration and that the error is checked explicitly.",
        },
        requirements: {
          ar: [
            "التركيبان مستقلان بلا أي علاقة وراثة أو إعلان استيفاء، والواجهة بدالة واحدة فقط.",
            "دالة البحث تعيد خطأً صريحًا لمعرّف غير صالح، والمستدعي يفحصه قبل استخدام النتيجة.",
            "اطبع اسمَي النوعين عبر الواجهة نفسها لإثبات تعدد الأشكال دون أصناف.",
          ],
          en: [
            "The two structs are independent with no inheritance relation or satisfaction declaration, and the interface has exactly one method.",
            "The lookup returns an explicit error for an invalid id, and the caller checks it before using the result.",
            "Print both types' names through the same interface to prove polymorphism without classes.",
          ],
        },
        hint: {
          ar: "الواجهة في `Go` عقد بنيوي: امتلاك الدالة بالتوقيع نفسه يكفي، فلا تحتاج كلمة `implements` ولا تسجيلًا مسبقًا في أي مكان.",
          en: "An interface in Go is a structural contract: having the method with the same signature suffices, so you need no implements keyword and no prior registration anywhere.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
)

type User struct{ FullName string }
type Service struct{ ID string }

func (u User) Name() string    { return u.FullName }
func (s Service) Name() string { return "svc:" + s.ID }

// واجهة جانب مستهلك؛ كلا هيكلين يحققها ضمنيًا.
type Namer interface{ Name() string }

func lookup(id int) (Namer, error) {
	switch id {
	case 1:
		return User{FullName: "Sara Ahmed"}, nil
	case 2:
		return Service{ID: "billing"}, nil
	default:
		return nil, errors.New("unknown id")
	}
}

func main() {
	for _, id := range []int{1, 2, 99} {
		n, err := lookup(id)
		if err != nil {
			fmt.Printf("id=%d error=%v\\n", id, err)
			continue
		}
		fmt.Printf("id=%d name=%s\\n", id, n.Name())
	}
}`,
          explanation: {
            ar: "نوعان لا علاقة بينهما استوفيا الواجهة بمجرد امتلاك الدالة، والخطأ قيمة مفحوصة صراحة؛ هذا هو تعدد الأشكال ومعالجة الفشل بأسلوب `Go`.",
            en: "Two unrelated types satisfied the interface merely by having the method, and the error is an explicitly checked value; this is polymorphism and failure handling the Go way.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر اللغة لثلاثة سيناريوهات وبرّر بصدق",
          en: "Exercise 2: choose the language for three scenarios and justify honestly",
        },
        prompt: {
          ar: "لديك ثلاثة منتجات: أداة سطر أوامر للبنية التحتية توزَّع عالميًا، ونظام فوترة مؤسسي غني بقواعد الأعمال والاستعلامات، ومحرك معالجة صوت بزمن حقيقي صارم. اكتب لكل منتج اللغة الأنسب بين `Go` و`C#` و`Rust` مع سببين، ثم اكتب برنامج `Go` صغيرًا يطبع قراراتك ويثبت إقلاع الثنائي ومعلومات وقت التشغيل.",
          en: "You have three products: a globally distributed infrastructure command-line tool, an enterprise billing system rich in business rules and queries, and a strict real-time audio processing engine. For each, write the fitting language among Go, C#, and Rust with two reasons; then write a small Go program printing your decisions and proving binary startup and runtime information.",
        },
        requirements: {
          ar: [
            "تبرير مكتوب لكل منتج يربط الاختيار بالنشر والإقلاع أو التعبيرية والمكتبات أو التحكم بالذاكرة وزمن التوقف.",
            "البرنامج يطبع القرارات الثلاثة مع سبب مختصر لكل قرار في سطر واحد.",
            "البرنامج يطبع إصدار `Go` وعدد المعالجات وعدد `goroutines` من حزمة `runtime` لإثبات وقت التشغيل المدمج.",
          ],
          en: [
            "Written justification per product linking the choice to deployment and startup, expressiveness and libraries, or memory control and pause time.",
            "The program prints the three decisions with a brief reason per decision on one line.",
            "The program prints the Go version, CPU count, and goroutine count from the runtime package, proving the embedded runtime.",
          ],
        },
        hint: {
          ar: "اسأل عن كل منتج: ما القيد الحاكم — نشر عالمي، أم قواعد أعمال معقدة، أم زمن حقيقي بلا توقفات؟ القيد الحاكم يحسم اللغة قبل أي تفضيل شخصي.",
          en: "Ask of each product: what is the governing constraint—global distribution, complex business rules, or real-time with no pauses? The governing constraint settles the language before any personal preference.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"runtime"
)

// Decisions:
// 1. CLI بنية تحتية -> Go: ثنائي ساكن واحد، ترجمة متقاطعة سهلة.
// 2. فوترة مؤسسات -> C#: لغة تعبيرية، مكتبات عمل عميقة.
// 3. صوت زمن حقيقي -> Rust: بلا توقفات GC، تحكم ذاكرة كامل.
func main() {
	decisions := []struct{ product, lang, why string }{
		{"infra CLI", "Go", "single static binary, instant startup"},
		{"billing system", "C#", "expressiveness and enterprise libraries"},
		{"audio engine", "Rust", "no GC pauses, full memory control"},
	}
	for _, d := range decisions {
		fmt.Printf("%s -> %s (%s)\\n", d.product, d.lang, d.why)
	}
	fmt.Printf("runtime: %s cpus=%d goroutines=%d\\n",
		runtime.Version(), runtime.NumCPU(), runtime.NumGoroutine())
}`,
          explanation: {
            ar: "كل منتج اختار لغته بقيدِه الحاكم لا بالحماس، والبرنامج نفسه ثنائي واحد يطبع معلومات وقت تشغيله المدمج دون أي تثبيت خارجي.",
            en: "Each product chose its language by its governing constraint, not enthusiasm, and the program itself is one binary printing its embedded runtime information with no external installation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع `Go` في المسار: مجال اللغات بعد `C#`، لمسارات الخلفيات والأنظمة السحابية وأدوات `DevOps`.",
      "`Go` بسيطة عمدًا: تراكيب وواجهات ضمنية صغيرة وتركيب بدل وراثة، وأخطاء قيم صريحة بدل استثناءات.",
      "الترجمة تنتج ثنائيًا تنفيذيًا أصليًا واحدًا سريع الإقلاع بلا آلة افتراضية، وترجمة متقاطعة بمتغيري بيئة.",
      "جامع قمامة متزامن بزمن توقف أجزاء من الميلي ثانية وبصمة صغيرة، دون أعلام كومة تعايرها بنفسك.",
      "مقارنة صادقة: تتفوق `Go` في البساطة والنشر والتزامن، وتتفوق `C#` و`Java` في التعبيرية والمؤسسات، و`Rust` في التحكم الكامل بالذاكرة.",
    ],
    takeawaysEn: [
      "Go placement in the path: the languages domain after C#, for backend, cloud systems, and DevOps tool paths.",
      "Go is deliberately simple: structs, small implicit interfaces, and composition instead of inheritance, with explicit error values instead of exceptions.",
      "Compilation produces a single fast-starting native binary with no virtual machine, and cross-compilation via two environment variables.",
      "A concurrent garbage collector with sub-millisecond pauses and a small footprint, with no heap flags for you to calibrate.",
      "An honest comparison: Go leads in simplicity, deployment, and concurrency; C# and Java lead in expressiveness and enterprise depth; Rust leads in full memory control.",
    ],
    glossary: [
      {
        term: "Static Binary",
        definition: {
          ar: "ثنائي تنفيذي أصلي واحد يحمل وقت تشغيل `Go` والمكتبة القياسية داخله، يعمل على خادم عارٍ أو حاوية فارغة دون تثبيت أي منصة.",
          en: "A single native executable carrying Go's runtime and standard library inside it, running on a bare server or empty container with no platform installed.",
        },
      },
      {
        term: "Garbage Collector (GC)",
        definition: {
          ar: "مدير ذاكرة `Go` المتزامن ثلاثي الألوان الذي يجمع بجانب البرنامج بزمن توقف أجزاء من الميلي ثانية، موازنًا الذاكرة وكلفة المعالج تلقائيًا.",
          en: "Go's concurrent tri-color memory manager collecting beside the program with sub-millisecond pauses, automatically balancing memory against CPU cost.",
        },
      },
      {
        term: "Implicit Interface",
        definition: {
          ar: "واجهة يستوفيها أي نوع يملك دوالها بالتوقيعات المطلوبة دون أي إعلان، ويعرّفها المستهلك عادة بحجم صغير جدًا.",
          en: "An interface satisfied by any type having its methods with the required signatures, with no declaration, usually defined small by the consumer.",
        },
      },
      {
        term: "Composition / Embedding",
        definition: {
          ar: "بناء الأنواع بتضمين تراكيب داخل تراكيب وترقية دوالها وحقولها، بديل `Go` المتعمد عن وراثة الأصناف.",
          en: "Building types by embedding structs inside structs and promoting their methods and fields, Go's deliberate alternative to class inheritance.",
        },
      },
      {
        term: "Goroutine / Channel",
        definition: {
          ar: "وحدة تنفيذ خفيفة يديرها وقت تشغيل `Go` وتعد بالملايين، وقناة آمنة للتواصل بينها؛ قلب نموذج التزامن المدمج في اللغة.",
          en: "A lightweight execution unit managed by Go's runtime, numbering in the millions, with channels for safe communication between them; the heart of the language's built-in concurrency model.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-mental-model-demo.js
// يحاكي خط ترجمة Go لثنائي وواجهات ضمنية،
// أخطاء صريحة، وجمع قمامة منخفض توقف.

// خط ترجمة: مصدر -> ثنائي أصلي، بلا VM، بلا إحماء JIT.
const pipeline = [
  ["Go source", "compiler checks types, explicit dependencies"],
  ["go build", "fast native compilation, seconds for huge projects"],
  ["Static binary", "runtime + stdlib embedded, copy one file anywhere"],
  ["Cross-compile", "GOOS/GOARCH env vars build for any platform"],
];
for (const stage of pipeline) {
  console.log(stage[0] + ": " + stage[1]);
}

// واجهة ضمنية: أي شكل بـName() يحقق Namer.
const user = { fullName: "Sara Ahmed", name() { return this.fullName; } };
const service = { id: "billing", name() { return "svc:" + this.id; } };
for (const n of [user, service]) {
  console.log("namer: " + n.name() + " (satisfied implicitly)");
}

// قيمة خطأ صريحة بدل استثناء.
function lookup(id) {
  if (id === 1) return { value: user, error: null };
  return { value: null, error: "unknown id" };
}
for (const id of [1, 99]) {
  const result = lookup(id);
  if (result.error !== null) {
    console.log("id=" + id + " error=" + result.error);
  } else {
    console.log("id=" + id + " name=" + result.value.name());
  }
}

// GC متزامن: تخصيصات قصيرة عمر تُسترد بتوقفات صغيرة.
let allocated = 0;
let kept = 0;
const survivors = [];
for (let i = 0; i < 100000; i++) {
  const temp = { id: i };
  allocated++;
  if (i % 25000 === 0) { survivors.push(temp); kept++; }
}
console.log("allocated=" + allocated + " kept=" + kept);
console.log("GC pauses: fractions of a millisecond, no heap flags to tune.");
console.log("Deployment: one binary, instant startup, empty container image.");`,
    quiz: [
      {
        questionAr:
          "فريق يوزّع أداة بنية تحتية لمستخدمين على أنظمة ومعالجات مختلفة ويشتكي من تعقيد التثبيت واعتماديات وقت التشغيل. لماذا تناسبهم `Go` تحديدًا؟",
        questionEn:
          "A team distributes an infrastructure tool to users on different operating systems and CPUs and suffers from installation complexity and runtime dependencies. Why does Go suit them specifically?",
        optionsAr: [
          "لأنها تعمل على آلة افتراضية مثبّتة في كل نظام افتراضيًا",
          "لأن مترجمها ينتج لغة وسيطة تُترجم فوريًا عند أول تشغيل",
          "لأنها تنتج ثنائيًا أصليًا واحدًا ثابتًا بترجمة متقاطعة سهلة، يعمل دون تثبيت أي منصة",
          "لأنها تتطلب حاوية فارغة ولا تعمل على خوادم عارية",
        ],
        optionsEn: [
          "Because it runs on a virtual machine installed by default on every system",
          "Because its compiler produces intermediate language JIT-compiled on first run",
          "Because it produces one static native binary with easy cross-compilation, running with no platform installed",
          "Because it requires an empty container and cannot run on bare servers",
        ],
        answer: 2,
        explanationAr:
          "الثنائي الواحد يحمل وقت التشغيل والمكتبة داخله، والترجمة المتقاطعة متغيرا بيئة، فيصبح التوزيع نسخ ملف واحد لكل منصة.",
        explanationEn:
          "The single binary carries the runtime and library inside it, and cross-compilation is two environment variables, so distribution becomes copying one file per platform.",
      },
      {
        questionAr:
          "مهندس قادم من `C#` يصمم هرمية أصناف مجردة وواجهات ضخمة في `Go` ثم يشتكي أن اللغة «ناقصة». ما التشخيص والإصلاح الأصح؟",
        questionEn:
          "An engineer from C# designs abstract class hierarchies and huge interfaces in Go, then complains the language is 'incomplete'. What is the diagnosis and soundest fix?",
        optionsAr: [
          "غياب الوراثة قرار متعمد؛ استبدل الهرميات بتركيب وواجهات صغيرة يعرّفها المستهلك وتُستوفى ضمنيًا",
          "اللغة ناقصة فعلًا؛ انتظر إصدارًا يضيف الوراثة والاستثناءات",
          "استخدم التضمين لمحاكاة الوراثة بكل تفاصيلها وتعدد أشكالها",
          "عرّف واجهة واحدة عملاقة تجمع كل الدوال لتعويض غياب الأصناف",
        ],
        optionsEn: [
          "Missing inheritance is deliberate; replace hierarchies with composition and small consumer-defined interfaces satisfied implicitly",
          "The language really is incomplete; wait for a release adding inheritance and exceptions",
          "Use embedding to imitate inheritance in all its detail and polymorphism",
          "Define one giant interface gathering every method to compensate for missing classes",
        ],
        answer: 0,
        explanationAr:
          "بساطة `Go` مقصودة: تركيب وواجهات صغيرة ضمنية تعطي فك الارتباط وتعدد الأشكال دون هرميات، وكتابة `C#` بصياغة `Go` تدفع الكلفة دون المكاسب.",
        explanationEn:
          "Go's simplicity is intentional: composition and small implicit interfaces give decoupling and polymorphism without hierarchies, and writing C# in Go syntax pays the cost without the gains.",
      },
      {
        questionAr:
          "خدمة شبكية حساسة لزمن الاستجابة تعاني تجميدات دورية ملحوظة مع جامع قمامة منصتها الحالية المضبوط خطأ. ما وعد جامع `Go` المختلف؟",
        questionEn:
          "A latency-sensitive network service suffers noticeable periodic freezes from its current platform's mistuned garbage collector. What is Go's collector's different promise?",
        optionsAr: [
          "لا جامع قمامة أصلًا؛ الذاكرة تُدار يدويًا بالكامل",
          "جامع متزامن بزمن توقف أجزاء من الميلي ثانية عادة، دون أعلام كومة يعايرها الفريق",
          "جمع كامل موقِف للعالم عند كل تخصيص لضمان النظافة",
          "ذاكرة غير محدودة فلا حاجة للجمع أبدًا",
        ],
        optionsEn: [
          "No garbage collector at all; memory is managed fully manually",
          "A concurrent collector with typically sub-millisecond pauses, with no heap flags for the team to calibrate",
          "A full stop-the-world collection at every allocation to guarantee cleanliness",
          "Unlimited memory, so collection is never needed",
        ],
        answer: 1,
        explanationAr:
          "جامع `Go` مصمم لزمن توقف شبه معدوم تحت أحمال شبكية، ويوازن الذاكرة والمعالج تلقائيًا؛ المقايضة إنتاجية ذاكرة خام أقل من جامع مضبوط بعناية.",
        explanationEn:
          "Go's collector is designed for near-zero pause time under network load and balances memory and CPU automatically; the trade-off is lower raw memory throughput than a carefully tuned collector.",
      },
      {
        questionAr:
          "مشروع محرك صوت بزمن حقيقي صارم لا يحتمل أي توقف جامع ويحتاج تحكمًا كاملًا بكل بايت. ما القرار المهني الصادق؟",
        questionEn:
          "A strict real-time audio engine project tolerates no collector pause and needs full control of every byte. What is the honest professional decision?",
        optionsAr: [
          "اختر `Go`؛ جامعها يختفي تمامًا عند الحاجة",
          "اختر `Go` وعطّل الجامع نهائيًا بأعلام البناء",
          "اختر `C#`؛ ترجمتها المسبقة تلغي كل توقفات الذاكرة",
          "اختر `Rust` أو `C++`؛ التحكم الكامل بلا جامع هو قيد المشروع الحاكم، و`Go` تتنازل عنه عمدًا",
        ],
        optionsEn: [
          "Choose Go; its collector disappears entirely when needed",
          "Choose Go and disable the collector permanently with build flags",
          "Choose C#; its ahead-of-time compilation eliminates all memory pauses",
          "Choose Rust or C++; full control with no collector is the project's governing constraint, and Go deliberately surrenders it",
        ],
        answer: 3,
        explanationAr:
          "القيد الحاكم يحسم اللغة: زمن حقيقي صارم وتحكم كامل يعني لغة بلا جامع، بينما قوة `Go` في البساطة والنشر والتزامن لا في التحكم بالبايت.",
        explanationEn:
          "The governing constraint settles the language: strict real-time and full control mean a collector-free language, while Go's strength is simplicity, deployment, and concurrency, not byte-level control.",
      },
    ],
  },
  {
    slug: "go-toolchain-modules",
    titleAr:
      "سلسلة الأدوات والوحدات: واجهة `go`، وملف `go.mod`، ومساحات العمل، و`gofmt` و`go vet`، وأول برنامج",
    titleEn:
      "The toolchain and modules: the go CLI, go.mod, workspaces, gofmt and go vet, and your first program",
    summaryAr:
      "ننتقل من النموذج الذهني إلى يدك على لوحة المفاتيح: تثبيت سلسلة أدوات `Go` والتحقق منها، واستخدام واجهة سطر الأوامر `go` التي هي قلب العمل اليومي حتى داخل المحررات الرسومية. ننشئ أول وحدة (`Module`) بأمر `go mod init` ونفكك ملف `go.mod` سطرًا سطرًا: مسار الوحدة (`Module Path`) وإصدار اللغة والاعتماديات وإصداراتها الدلالية، وملف `go.sum` الذي يثبّت بصمات التحقق. نبني أول برنامج حقيقي بحزمة `main` ودالة `main` يقرأ وسائط سطر الأوامر، ونفهم الحزم (`Packages`) وتنظيم مجلدات `cmd` و`internal` المهني. ثم دورة العمل كاملة: `go run` و`go build` و`go test`، وإضافة اعتماديات بـ`go get` وتنظيفها بـ`go mod tidy`، ومساحات العمل (`Workspaces`) بـ`go.work` لتطوير وحدات متعددة معًا، وأداتا الجودة الرسميتان `gofmt` للتنسيق الموحد و`go vet` لكشف الأخطاء المشبوهة قبل التشغيل.",
    summaryEn:
      "We move from the mental model to your hands on the keyboard: installing the Go toolchain and verifying it, and using the go command-line interface that is the heart of daily work even inside graphical editors. We create a first module with go mod init and dissect the go.mod file line by line: the module path, language version, dependencies and their semantic versions, and the go.sum file pinning verification hashes. We build a first real program with package main and func main reading command-line arguments, and understand packages and the professional cmd and internal folder layout. Then the full working loop: go run, go build, and go test, adding dependencies with go get and cleaning them with go mod tidy, workspaces with go.work for developing multiple modules together, and the two official quality tools gofmt for uniform formatting and go vet for catching suspicious mistakes before running.",
    duration: "130 دقيقة",
    source: "https://go.dev/doc/modules/managing-dependencies",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني لـ`Go` والثنائي الواحد وجمع القمامة؛ سنحوّل المفاهيم إلى وحدة تبنى وتعمل فعليًا.",
      "جهاز تستطيع تثبيت سلسلة أدوات `Go` عليه وطرفية تعمل؛ سنغطي لينكس وويندوز و`macOS` باختصار عملي دون افتراض نظام بعينه.",
      "لا خبرة بمحرر بعينه مطلوبة؛ كل شيء بسطر الأوامر أولًا، والمحرر الذي تفضله يستدعي الأوامر نفسها خلف أزراره.",
    ],
    prerequisitesEn: [
      "The previous lesson: the Go mental model, single binary, and garbage collection; we turn concepts into a module that actually builds and runs.",
      "A machine where you can install the Go toolchain and a working terminal; we cover Linux, Windows, and macOS briefly and practically without assuming one system.",
      "No specific editor experience required; everything is command line first, and your preferred editor invokes the same commands behind its buttons.",
    ],
    objectivesAr: [
      "تثبيت سلسلة أدوات `Go` والتحقق منها بـ`go version` و`go env`، وفهم أن أداة واحدة تغطي البناء والاختبار والتنسيق والفحص.",
      "إنشاء وحدة (`Module`) بـ`go mod init` وقراءة `go.mod` و`go.sum` وفهم مسار الوحدة والإصدارات الدلالية وبصمات التحقق.",
      "كتابة أول برنامج بحزمة `main` ودالة `main` مع وسائط `os.Args`، وتنظيم المشروع بمجلدَي `cmd` و`internal`.",
      "تشغيل دورة `go run` و`go build` و`go test`، وإضافة اعتماديات بـ`go get` وتنظيفها بـ`go mod tidy`.",
      "استخدام مساحات العمل (`go.work`) لتطوير وحدات متعددة محليًا، وفرض الجودة بـ`gofmt` و`go vet` قبل كل دفع.",
    ],
    objectivesEn: [
      "Install the Go toolchain and verify it with go version and go env, understanding that one tool covers building, testing, formatting, and checking.",
      "Create a module with go mod init and read go.mod and go.sum, understanding the module path, semantic versions, and verification hashes.",
      "Write a first program with package main and func main using os.Args, organizing the project with cmd and internal folders.",
      "Run the go run, go build, and go test loop, adding dependencies with go get and cleaning them with go mod tidy.",
      "Use workspaces (go.work) to develop multiple modules locally, and enforce quality with gofmt and go vet before every push.",
    ],
    explanationAr: [
      "كل عمل `Go` يبدأ من **سلسلة أدوات واحدة** تثبّتها مرة فتملك المترجم والرابط ومدير الوحدات وأداة الاختبار والمنسّق والفاحص معًا، دون تجميع قطع من مصادر متفرقة كما في عوالم أخرى. تحقق بـ`go version` لترى الإصدار، وبـ`go env` لترى بيئة العمل: مسار التثبيت (`GOROOT`) وذاكرة الوحدات (`GOMODCACHE`) ووكيل التنزيل (`GOPROXY`). أداة `go` نفسها بوابة موحدة بأفعال واضحة: `run` للبناء والتشغيل المؤقت، و`build` لإنتاج الثنائي، و`test` للاختبارات، و`mod` لإدارة الوحدات، و`fmt` و`vet` للجودة، و`doc` للتوثيق. المحررات الرسومية تستدعي هذه الأوامر ذاتها؛ من يتقن سطر الأوامر يفهم ما يفعله المحرر ويشخّص أعطاله، ومن يعتمد الأزرار وحدها يعجز عند أول خطأ غامض في بيئة بناء آلية (`CI`).",
      "وحدة البناء والاعتماد هي **الوحدة** (`Module`): مجموعة حزم تُصدَّر وتُصدَّر إصداراتها معًا، يصفها ملف `go.mod` في جذر المشروع. سطره الأول مسار الوحدة (`Module Path`) — عادة عنوان مستودع مثل `github.com/example/billing` — وهو الهوية التي يستورد بها الآخرون حزمك، تليه نسخة اللغة (`go 1.23` مثلًا) التي تحدد دلالات اللغة المتاحة، ثم أسطر `require` بالاعتماديات وإصداراتها الدلالية (`Semantic Versioning`): رئيسي لكسر التوافق، وثانوي للإضافات، وتصحيحي للإصلاحات. ملف `go.sum` بجانبه يسجل بصمات تجزئة (`Hashes`) كل وحدة معتمدة، فتتحقق الأداة عند كل تنزيل أن الكود هو نفسه الذي وافقت عليه، حماية من عبث سلاسل الإمداد. خوارزمية اختيار الإصدار (`Minimal Version Selection`) حتمية وبسيطة: تختار أحدث إصدار مطلوب بين كل الاعتماديات، لا أحدث إصدار موجود، فتكون البنايات قابلة للتكرار بلا مفاجآت. أمر `go mod tidy` يزامن الملفين مع استيرادات كودك الفعلية: يضيف الناقص ويحذف الزائد، وهو عادة بعد كل تغيير اعتماديات.",
      "أول برنامج يبدأ بحزمة `main` ودالة `main` بلا وسائط ولا قيمة إرجاع: نقطة الدخول الوحيدة التي يبحث عنها الرابط لبناء ثنائي تنفيذي، بينما الحزم الأخرى مكتبات تُستورد ولا تُشغَّل. وسائط سطر الأوامر في `os.Args` حيث العنصر صفر اسم البرنامج نفسه، وحزمة `flag` القياسية تحلّل الخيارات المسماة باحتراف دون مكتبات خارجية. تنظيم المشروع المهني اتفاقيات بسيطة: مجلد `cmd/<name>` لكل ثنائي تنفيذي يحمل `main` رقيقة تستدعي منطقًا حقيقيًا، ومجلد `internal` لحزم لا يستطيع أحد خارج وحدتك استيرادها — يفرضها المترجم نفسه — فتخفي تفاصيلك الداخلية بضمان لغوي لا باتفاق اجتماعي. أسماء الحزم قصيرة صغيرة الحروف بلا شرطة سفلية، وكل مجلد حزمة واحدة، والاستيراد بمسار الوحدة الكامل متبوعًا بمسار المجلد. هذه البساطة التنظيمية مقصودة: أي مهندس يفتح مشروع `Go` غريب فيعرف أين يبدأ وأين يسكن المنطق.",
      "دورة العمل اليومية ثلاثية: `go run .` يبني في ذاكرة مؤقتة ويشغّل فورًا للتطوير، و`go build -o app .` ينتج الثنائي للنشر، و`go test ./...` يكتشف ملفات `_test.go` ويشغّلها ويبلّغ النتائج. الاعتماديات الخارجية تضاف بـ`go get example.com/pkg@v1.2.3` فتُسجل في `go.mod` وتُنزَّل إلى ذاكرة محلية مشتركة، واحذر الحزم مجهولة المصدر: الحزمة كود يعمل بصلاحيات برنامجك، فاختر مشهورة محدثة وراجع مستودعها ونشاطها. وحين تطوّر وحدتين معًا — مكتبة وتطبيقًا يستهلكها — تنقذك **مساحة العمل** (`Workspace`): ملف `go.work` في مجلد أعلى يربط الوحدتين محليًا فتُبنى المكتبة من قرصك لا من النسخة المنشورة، دون تعديل `go.mod` لأي منهما أو نشر إصدارات وسيطة؛ لكنه ملف تطوير محلي لا يُدفع عادة إلى المستودع. وأخيرًا أداتا الجودة الرسميتان: `gofmt` ينسّق كل كود `Go` في العالم بصيغة واحدة فتنتهي حروب الأسلوب، و`go vet` يفحص أنماطًا مشبوهة — وسائط `Printf` خاطئة، ونسخ أقفال، ووسوم تراكيب معطوبة — أخطاء لا يمسكها المترجم وتمسكها العادة المهنية بتشغيلهما قبل كل دفع.",
    ],
    explanationEn: [
      "All Go work starts from a **single toolchain** you install once to own the compiler, linker, module manager, test tool, formatter, and checker together, without assembling pieces from scattered sources as in other worlds. Verify with go version to see the release and go env to see the working environment: install path (GOROOT), module cache (GOMODCACHE), and download proxy (GOPROXY). The go tool itself is a unified gateway with clear verbs: run for temporary build-and-execute, build for producing the binary, test for tests, mod for module management, fmt and vet for quality, and doc for documentation. Graphical editors invoke these same commands; whoever masters the command line understands what the editor does and diagnoses its failures, while button-only users are helpless at the first cryptic error in a CI environment.",
      "The unit of building and dependency is the **module**: a set of packages versioned and released together, described by the go.mod file at the project root. Its first line is the module path—usually a repository address such as github.com/example/billing—the identity by which others import your packages, followed by the language version (go 1.23, say) determining available language semantics, then require lines with dependencies and their semantic versions: major for breaking changes, minor for additions, patch for fixes. The go.sum file beside it records hashes of every depended module, so the tool verifies at each download that the code is exactly what you approved, a guard against supply-chain tampering. The version selection algorithm (Minimal Version Selection) is deterministic and simple: it picks the newest version required among all dependencies, not the newest existing, so builds are reproducible without surprises. The go mod tidy command synchronizes both files with your code's actual imports, adding what is missing and removing what is extra—a habit after every dependency change.",
      "A first program starts with package main and func main with no arguments and no return value: the single entry point the linker seeks to build an executable, while other packages are libraries imported, not run. Command-line arguments live in os.Args, where element zero is the program name itself, and the standard flag package parses named options professionally with no external libraries. Professional project layout is simple conventions: a cmd/<name> folder per executable holding a thin main calling real logic, and an internal folder for packages nobody outside your module may import—enforced by the compiler itself—so you hide internal details with a language guarantee, not a social agreement. Package names are short, lowercase, without underscores; each folder is one package; imports use the full module path followed by the folder path. This organizational simplicity is deliberate: any engineer opens a strange Go project and knows where it starts and where the logic lives.",
      "The daily loop is a trio: go run . builds into a temporary location and runs immediately for development, go build -o app . produces the binary for deployment, and go test ./... discovers _test.go files, runs them, and reports results. External dependencies are added with go get example.com/pkg@v1.2.3, recorded in go.mod and downloaded into a shared local cache; beware packages of unknown origin, since a package is code running with your program's privileges, so choose popular, maintained ones and review their repository and activity. When you develop two modules together—a library and an application consuming it—the **workspace** rescues you: a go.work file in a parent folder links both modules locally so the library builds from your disk rather than the published version, without editing either go.mod or publishing intermediate releases; but it is a local development file not usually pushed to the repository. Finally the two official quality tools: gofmt formats all Go code in the world in one style, ending style wars, and go vet checks suspicious patterns—wrong Printf arguments, copied locks, malformed struct tags—mistakes the compiler misses and professional habit catches by running both before every push.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر إلى وحدة تعمل: الإنشاء وأول برنامج والبناء",
          en: "From zero to a working module: creation, first program, and build",
        },
        paragraphs: {
          ar: [
            "تسلسل الإنشاء المهني أربعة أوامر: أنشئ مجلدًا، ثم `go mod init` بمسار وحدة تختاره بعناية لأنه هوية استيرادك الدائمة، ثم اكتب `main.go` بحزمة `main`، ثم `go run .` لترى الخرج فورًا. لاحظ ما غاب مقارنة بـ`csproj` أو `pom.xml`: لا ملف مشروع ضخم ولا قائمة ملفات، فالأداة تكتشف الحزم من المجلدات، و`go.mod` أسطر قليلة مقروءة. جرّب `go build -o app .` ثم شغّل الثنائي الناتج على جهاز بلا `Go` أصلًا لتلمس وعد الدرس السابق بيدك: ملف واحد يعمل وحده. و`go env` يكشف بيئتك كاملة حين تشخّص مشكلة تنزيل أو ذاكرة، فاعرف مكانه من أول يوم.",
            "أول برنامج حقيقي يقرأ وسائط وخيارات: حزمة `flag` تعرّف خيارات مسماة بأنواعها وقيمها الافتراضية ووصفها، وتحلّلها وتولّد مساعدة `-h` تلقائيًا، بينما `os.Args` الخام يناسب الوسائط الموضعية البسيطة. رمز الخروج (`Exit Code`) عقد مع الطرفية وأنظمة البناء: صفر للنجاح وغير الصفر للفشل عبر `os.Exit`، ورسائل الخطأ إلى `os.Stderr` لا إلى الخرج القياسي حتى لا تلوث الأنابيب (`Pipes`). هذه التفاصيل الصغيرة هي الفرق بين سكربت تجريبي وأداة مهنية تتصرف كمواطن صالح في الطرفية، و`Go` تجعلها سهلة بالمكتبة القياسية وحدها.",
          ],
          en: [
            "The professional creation sequence is four commands: make a folder, then go mod init with a module path you choose carefully because it is your permanent import identity, then write main.go with package main, then go run . to see output immediately. Notice what is absent compared with csproj or pom.xml: no huge project file and no file list, since the tool discovers packages from folders and go.mod is a few readable lines. Try go build -o app . and then run the resulting binary on a machine with no Go at all to feel the previous lesson's promise in your hands: one file working alone. And go env reveals your whole environment when diagnosing a download or cache problem, so know where it is from day one.",
            "A first real program reads arguments and options: the flag package defines named options with types, defaults, and descriptions, parses them, and generates -h help automatically, while raw os.Args suits simple positional arguments. The exit code is a contract with the terminal and build systems: zero for success and non-zero for failure via os.Exit, with error messages to os.Stderr rather than standard output so they do not pollute pipes. These small details are the difference between an experimental script and a professional tool behaving as a good terminal citizen, and Go makes them easy with the standard library alone.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"flag"
	"fmt"
	"os"
	"strings"
)

func main() {
	name := flag.String("name", "world", "who to greet")
	times := flag.Int("times", 1, "how many greetings")
	flag.Parse()

	if *times < 1 || *times > 10 {
		fmt.Fprintln(os.Stderr, "error: -times must be between 1 and 10")
		os.Exit(2)
	}

	greeting := fmt.Sprintf("hello, %s", strings.TrimSpace(*name))
	for i := 0; i < *times; i++ {
		fmt.Println(greeting)
	}
	fmt.Printf("args after flags: %v\\n", flag.Args())
}`,
          explanation: {
            ar: "حزمة `main` وخيارات `flag` ورمز خروج ورسائل خطأ إلى `stderr`: أول برنامج يتصرف كأداة طرفية مهنية بالمكتبة القياسية وحدها.",
            en: "Package main, flag options, an exit code, and errors to stderr: a first program behaving as a professional terminal tool with the standard library alone.",
          },
          expectedOutput:
            "go run . -name Sara -times 2 prints 'hello, Sara' twice, then args after flags: [] ; -times 99 prints the error to stderr and exits with code 2.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مسار الوحدة هوية دائمة فاختره بعناية",
            en: "Note: the module path is a permanent identity, so choose it carefully",
          },
          body: {
            ar: "مسار الوحدة في `go.mod` هو ما يكتبه الآخرون في استيراداتهم، وتغييره لاحقًا كسر لكل مستهلك. اختر عنوان مستودع حقيقيًا تملكه من أول يوم، حتى لو كان المشروع محليًا الآن، وتجنب أسماء مؤقتة كـ`test` و`myproject`.",
            en: "The module path in go.mod is what others write in their imports, and changing it later breaks every consumer. Choose a real repository address you own from day one, even if the project is local now, and avoid temporary names like test or myproject.",
          },
        },
      },
      {
        title: {
          ar: "الاعتماديات ومساحات العمل: `go get` و`tidy` و`go.work`",
          en: "Dependencies and workspaces: go get, tidy, and go.work",
        },
        paragraphs: {
          ar: [
            "إضافة اعتماد خارجي أمر واحد `go get` بإصدار صريح تفضيلًا، فيُسجل في `go.mod` وتُسجل بصمته في `go.sum` ويُنزَّل إلى ذاكرة محلية مشتركة بين مشاريعك. خوارزمية الاختيار الأدنى (`MVS`) تعني أن بنايتك تستخدم أحدث إصدار مطلوب في شجرة الاعتماديات لا أحدث إصدار منشور، فلا يتغير سلوك برنامجك لأن مكتبة أصدرت نسخة جديدة أمس؛ الترقية قرارك الصريح بـ`go get -u`. بعد أي تغيير في الاستيرادات شغّل `go mod tidy` فيزامن الملفين: يحذف اعتماديات لم تعد مستخدمة ويضيف ما ينقص الاختبارات، ومراجعة فرق `go.mod` في طلبات الدمج عادة أمنية تكشف اعتماديات متسللة. و`go mod graph` و`go list -m all` يكشفان شجرة الاعتماديات كاملة حين تحقق في تضخم أو ثغرة.",
            "وحين تطوّر مكتبة وتطبيقًا يستهلكها في آن واحد، الحل القديم — توجيه `replace` في `go.mod` إلى مسار محلي — يلوث ملفًا يُدفع للمستودع ويُنسى حذفه. الحل الحديث **مساحة العمل**: `go work init` في مجلد أب ثم `go work use ./lib ./app` فيولّد `go.work` يربط الوحدتين محليًا، فتُبنى المكتبة من قرصك فورًا بلا نشر وسيط وبلا لمس أي `go.mod`. ملف مساحة العمل شأن محلي لا يُدفع عادة، وبنايات الإنتاج والتكامل المستمر تتجاهله وتستخدم الإصدارات المنشورة، فاحذر أن يعمل كودك محليًا بفضل المساحة ويفشل في البناء الآلي لأنك نسيت نشر إصدار المكتبة الجديد. الجدول التالي يلخص قرارات الأدوات والوحدات اليومية.",
          ],
          en: [
            "Adding an external dependency is one go get command, preferably with an explicit version, recorded in go.mod with its hash in go.sum and downloaded into a local cache shared among your projects. Minimal version selection (MVS) means your build uses the newest version required in the dependency tree, not the newest published, so your program's behavior does not change because a library released a new version yesterday; upgrading is your explicit decision via go get -u. After any import change run go mod tidy to synchronize both files: it removes dependencies no longer used and adds what tests need, and reviewing the go.mod diff in merge requests is a security habit exposing sneaked-in dependencies. And go mod graph and go list -m all reveal the full dependency tree when investigating bloat or a vulnerability.",
            "When you develop a library and an application consuming it at the same time, the old solution—a replace directive in go.mod pointing to a local path—pollutes a file pushed to the repository and is forgotten to remove. The modern solution is the **workspace**: go work init in a parent folder then go work use ./lib ./app generates a go.work linking both modules locally, so the library builds from your disk immediately with no intermediate publishing and without touching any go.mod. The workspace file is a local affair not usually pushed, and production and CI builds ignore it and use published versions, so beware code working locally thanks to the workspace and failing in automated builds because you forgot to publish the library's new version. The table below summarizes daily tool and module decisions.",
          ],
        },
        code: {
          language: "go",
          snippet: `// go.mod — عقد الاعتماديات كله في أسطر قليلة مقروءة:
// module github.com/example/billing
//
// go 1.23
//
// require github.com/google/uuid v1.6.0
//
// require golang.org/x/sys v0.28.0 // غير مباشر

package main

import (
	"fmt"

	"github.com/google/uuid"
)

func main() {
	// أُضيفت الاعتمادية بالأمر: go get github.com/google/uuid@v1.6.0
	// بصمتها مثبتة في go.sum؛ وأمر tidy يبقي الملفين صادقين
	id := uuid.New()
	fmt.Println("invoice id:", id)
	fmt.Println("version:", id.Version())
}`,
          explanation: {
            ar: "اعتماد واحد بسطر `require` وبصمة في `go.sum` وإصدار دلالي صريح؛ عقد الاعتماديات كله مقروء في أسطر قليلة لا ملف مشروع ضخم.",
            en: "One dependency with a require line, a hash in go.sum, and an explicit semantic version; the whole dependency contract is readable in a few lines, not a huge project file.",
          },
          expectedOutput:
            "invoice id: <a random UUID such as 550e8400-e29b-41d4-a716-446655440000>, then version: 4 (the UUID value differs on every run).",
        },
        table: {
          title: {
            ar: "جدول قرار: أوامر الأدوات والوحدات اليومية",
            en: "Decision table: daily tool and module commands",
          },
          headers: {
            ar: ["الموقف", "الأمر", "ماذا يحدث فعلًا", "قرارك العملي"],
            en: [
              "Situation",
              "Command",
              "What really happens",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تجربة سريعة أثناء التطوير",
                "`go run .`",
                "بناء مؤقت وتشغيل فوري دون ترك ثنائي",
                "دورة التطوير اليومية؛ لا تستخدمه في الإنتاج",
              ],
              cellsEn: [
                "Quick experiment during development",
                "go run .",
                "Temporary build and immediate run leaving no binary",
                "The daily development loop; do not use it in production",
              ],
            },
            {
              cellsAr: [
                "نشر أو توزيع",
                "`go build -o app .`",
                "ثنائي أصلي واحد ثابت جاهز للنسخ",
                "ابنِ لكل منصة بـ`GOOS` و`GOARCH` ووزّع الملف",
              ],
              cellsEn: [
                "Deployment or distribution",
                "go build -o app .",
                "One static native binary ready to copy",
                "Build per platform with GOOS and GOARCH and ship the file",
              ],
            },
            {
              cellsAr: [
                "إضافة مكتبة خارجية",
                "`go get pkg@vX.Y.Z` ثم `go mod tidy`",
                "تسجيل إصدار وبصمة ومزامنة الملفين",
                "إصدار صريح دائمًا، وراجع فرق `go.mod` قبل الدمج",
              ],
              cellsEn: [
                "Adding an external library",
                "go get pkg@vX.Y.Z then go mod tidy",
                "Version and hash recorded, both files synchronized",
                "Always an explicit version, and review the go.mod diff before merging",
              ],
            },
            {
              cellsAr: [
                "تطوير مكتبة وتطبيق معًا محليًا",
                "`go work init` و`go work use`",
                "ربط محلي بلا لمس أي `go.mod` وبلا نشر وسيط",
                "ملف محلي لا يُدفع؛ انشر إصدار المكتبة قبل البناء الآلي",
              ],
              cellsEn: [
                "Developing a library and app together locally",
                "go work init and go work use",
                "Local linking without touching any go.mod or intermediate publishing",
                "A local file not pushed; publish the library version before CI builds",
              ],
            },
            {
              cellsAr: [
                "قبل كل دفع أو دمج",
                "`gofmt -w .` و`go vet ./...` و`go test ./...`",
                "تنسيق موحد وفحص مشبوه واختبارات كاملة",
                "ثلاثية جودة غير قابلة للتفاوض، وافرضها في البناء الآلي",
              ],
              cellsEn: [
                "Before every push or merge",
                "gofmt -w ., go vet ./..., go test ./...",
                "Uniform formatting, suspicious-pattern checks, full tests",
                "A non-negotiable quality trio; enforce it in automated builds",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مساحة العمل تخفي نسيان النشر",
            en: "Warning: the workspace hides forgotten publishing",
          },
          body: {
            ar: "كود يعمل محليًا بفضل `go.work` قد يفشل في البناء الآلي لأنه يستخدم تغييرات مكتبة لم تُنشر إصدارًا بعد. قبل الدفع، تحقق ببناء نظيف خارج المساحة أو بمتغير `GOWORK=off`، وانشر إصدار المكتبة وحدّث `go.mod` التطبيق صراحة.",
            en: "Code working locally thanks to go.work may fail in automated builds because it uses library changes not yet published as a version. Before pushing, verify with a clean build outside the workspace or with GOWORK=off, publish the library version, and update the application's go.mod explicitly.",
          },
        },
      },
      {
        title: {
          ar: "الجودة بالأدوات الرسمية: `gofmt` و`go vet` وتنظيم الحزم",
          en: "Quality by official tools: gofmt, go vet, and package organization",
        },
        paragraphs: {
          ar: [
            "`gofmt` ليست منسّقًا اختياريًا بل **قانون أسلوب** اللغة: كل كود `Go` في العالم مهيأ بصيغة واحدة — تبويبات للإزاحة، وأقواس في مواضع ثابتة، واستيرادات مرتبة — فتنتهي مناقشات الأسلوب في مراجعات الكود ويركز الجميع على المنطق. شغّله بـ`gofmt -w .` أو فعّل التنسيق عند الحفظ في محررك، وافرضه في البناء الآلي برفض أي ملف غير مهيأ. أما `go vet` ففاحص أنماط مشبوهة يتجاوز المترجم: وسائط `fmt.Printf` لا تطابق صيغتها، ونسخ قيم تحمل أقفالًا (`Mutex`)، ووسوم تراكيب (`Struct Tags`) معطوبة الصياغة، وكود لا يُبلَغ. هذه أخطاء حقيقية صامتة يمسكها `vet` قبل أن تمسكها الإنتاجية، وتشغيله مع كل اختبار عادة فرق `Go` الناضجة كلها.",
            "وتنظيم الحزم يكمل الصورة: مجلد `cmd/<name>` لكل ثنائي بـ`main` رقيقة تجمع المكونات وتشغّل، ومنطق حقيقي في حزم مكتبية قابلة للاختبار، و`internal` لما لا يجب أن يستورده أحد خارج وحدتك بضمان المترجم. أسماء الحزم قصيرة وصفية بلا تكرار لاسم الوحدة، وتجنب حزمًا عامة فضفاضة كـ`util` و`common` تصبح مكبات لكل شيء؛ الحزمة الجيدة اسمها يصف مسؤوليتها. الاستيرادات غير المستخدمة خطأ ترجمة في `Go` لا تحذير، والمتغيرات المعلنة غير المستخدمة كذلك، وهي صرامة متعمدة تبقي الكود نظيفًا قسرًا. في المثال التالي ترى بنية مشروع مهنية صغيرة وفحصًا ذاتيًا بأسلوب `vet`، وهو الشكل الذي ستبني عليه مشروع الوحدة الختامي.",
          ],
          en: [
            "gofmt is not an optional formatter but the language's **style law**: all Go code in the world is formatted in one style—tabs for indentation, braces in fixed places, sorted imports—so style debates end in code reviews and everyone focuses on logic. Run it with gofmt -w . or enable format-on-save in your editor, and enforce it in automated builds by rejecting any unformatted file. go vet, meanwhile, is a suspicious-pattern checker beyond the compiler: fmt.Printf arguments mismatching their format, copying values holding mutexes, malformed struct tags, and unreachable code. These are real silent bugs vet catches before production does, and running it with every test is the habit of all mature Go teams.",
            "Package organization completes the picture: a cmd/<name> folder per binary with a thin main assembling components and running, real logic in testable library packages, and internal for what nobody outside your module may import, guaranteed by the compiler. Package names are short and descriptive without repeating the module name, and avoid loose generic packages like util and common that become dumps for everything; a good package's name describes its responsibility. Unused imports are a compile error in Go, not a warning, and so are declared unused variables—deliberate strictness keeping code forcibly clean. In the example below you see a small professional project structure and a vet-style self-check, the shape you will build the unit project on.",
          ],
        },
        code: {
          language: "go",
          snippet: `// بنية احترافية لوحدة متنامية:
//
// billing/
//   go.mod                  module github.com/example/billing
//   cmd/billing/main.go     مدخل رفيع: تجميع وتشغيل
//   internal/invoice/       منطق خاص يفرضه المترجم
//   internal/store/         تفاصيل الحفظ
//   pkg/money/              حزمة عامة قابلة لإعادة الاستخدام (عند الحاجة فقط)

package main

import "fmt"

// أداة vet تلتقط ما يفوته المترجم، مثل عدم تطابق Printf:
// fmt.Printf("%d items\\n", "three") // vet: %d بوسيط سلسلة

func main() {
	items := 3
	total := 149.50
	// أفعال تنسيق صحيحة وبنية نظيفة بـgofmt وبلا استيرادات أو متغيرات غير مستخدمة
	fmt.Printf("%d items, total %.2f EGP\\n", items, total)
	fmt.Println("quality trio: gofmt -w . && go vet ./... && go test ./...")
}`,
          explanation: {
            ar: "بنية `cmd` و`internal` وتنسيق `gofmt` وفحص `vet`: ثلاثية تنظيم وجودة رسمية تجعل أي مشروع `Go` مألوفًا لأي مهندس فور فتحه.",
            en: "A cmd and internal layout, gofmt formatting, and vet checking: an official organization and quality trio making any Go project familiar to any engineer on opening.",
          },
          expectedOutput:
            "3 items, total 149.50 EGP, then quality trio: gofmt -w . && go vet ./... && go test ./...",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فعّل التنسيق عند الحفظ وانسَ الأسلوب",
            en: "Tip: enable format-on-save and forget style",
          },
          body: {
            ar: "أفضل علاقة مع `gofmt` أن لا تفكر فيها: فعّل التنسيق عند الحفظ في محررك وافرض الفحص في البناء الآلي، وستكتب كودًا بأسلوب العالم كله تلقائيًا. طاقة المناقشة التي توفرها استثمرها في تصميم الحزم والواجهات.",
            en: "The best relationship with gofmt is not thinking about it: enable format-on-save in your editor and enforce the check in automated builds, and you will write code in the whole world's style automatically. Invest the discussion energy you save in package and interface design.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تعديل `go.mod` يدويًا ونسيان `go mod tidy`",
          en: "Pitfall: hand-editing go.mod and forgetting go mod tidy",
        },
        body: {
          ar: "تحرير `go.mod` بيدك دون مزامنة يترك اعتماديات زائدة وبصمات ناقصة في `go.sum` تفشل بها بنايات الآخرين. دع الأدوات تكتب الملفين: `go get` للإضافة و`go mod tidy` بعد كل تغيير استيرادات، وراجع الفرق قبل الدمج.",
          en: "Hand-editing go.mod without synchronization leaves extra dependencies and missing hashes in go.sum that break others' builds. Let the tools write both files: go get for adding and go mod tidy after every import change, reviewing the diff before merging.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: اعتماديات مجهولة أو إصدارات غير مثبتة",
          en: "Security pitfall: unknown dependencies or unpinned versions",
        },
        body: {
          ar: "كل حزمة تعتمدها كود يعمل بصلاحيات برنامجك ويرث اعتمادياتها بدورها. اختر حزمًا مشهورة محدثة من مستودعات موثوقة، وثبّت إصدارات صريحة، ولا تحذف `go.sum` أبدًا فبصماته حمايتك من عبث سلاسل الإمداد، وراجع فرق الاعتماديات في كل طلب دمج.",
          en: "Every package you depend on is code running with your program's privileges, inheriting its own dependencies in turn. Choose popular, maintained packages from trusted repositories, pin explicit versions, never delete go.sum since its hashes protect you from supply-chain tampering, and review the dependency diff in every merge request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: دفع `go.work` أو الاعتماد عليه في الإنتاج",
          en: "Pitfall: pushing go.work or relying on it in production",
        },
        body: {
          ar: "مساحة العمل أداة تطوير محلي تربط وحدات من قرصك؛ دفعها أو اعتماد البناء الآلي عليها يخفي إصدارات غير منشورة ويكسر قابلية التكرار. أبقها خارج المستودع، وتحقق قبل الدفع ببناء `GOWORK=off` نظيف.",
          en: "The workspace is a local development tool linking modules from your disk; pushing it or letting automated builds rely on it hides unpublished versions and breaks reproducibility. Keep it out of the repository, and verify before pushing with a clean GOWORK=off build.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أنشئ وحدة وأداة وسائط من الصفر",
          en: "Exercise 1: create a module and an argument tool from scratch",
        },
        prompt: {
          ar: "أنشئ وحدة جديدة بمسار مستودع تملكه، واكتب أداة سطر أوامر بحزمة `flag` تستقبل اسمًا وعدد مرات وخيار صراخ (`-shout`) يحول التحية إلى أحرف كبيرة، مع تحقق من النطاق ورمز خروج ورسائل خطأ إلى `stderr`، ثم ابنِ الثنائي وشغّله خارج مجلد المشروع.",
          en: "Create a new module with a repository path you own, and write a command-line tool with the flag package accepting a name, a repeat count, and a -shout option uppercasing the greeting, with range validation, an exit code, and errors to stderr; then build the binary and run it outside the project folder.",
        },
        requirements: {
          ar: [
            "مسار وحدة حقيقي في `go.mod`، وبرنامج واحد بحزمة `main` وخيارات `flag` موصوفة تولّد مساعدة `-h`.",
            "تحقق من نطاق العدد ورسالة خطأ إلى `os.Stderr` ورمز خروج غير صفري عند الفشل.",
            "بناء ثنائي بـ`go build` وتشغيله من مجلد آخر لإثبات استقلاله عن سلسلة الأدوات.",
          ],
          en: [
            "A real module path in go.mod, and one program with package main and described flag options generating -h help.",
            "Range validation for the count, an error message to os.Stderr, and a non-zero exit code on failure.",
            "Build a binary with go build and run it from another folder, proving its independence from the toolchain.",
          ],
        },
        hint: {
          ar: "حزمة `flag` تعيد مؤشرات إلى قيم الخيارات؛ اقرأها بعد `flag.Parse()` بفك المؤشر، وحوّل الأحرف بـ`strings.ToUpper` من المكتبة القياسية.",
          en: "The flag package returns pointers to option values; read them after flag.Parse() by dereferencing, and uppercase with strings.ToUpper from the standard library.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"flag"
	"fmt"
	"os"
	"strings"
)

func main() {
	name := flag.String("name", "world", "who to greet")
	times := flag.Int("times", 1, "how many greetings (1-10)")
	shout := flag.Bool("shout", false, "uppercase the greeting")
	flag.Parse()

	if *times < 1 || *times > 10 {
		fmt.Fprintln(os.Stderr, "error: -times must be between 1 and 10")
		os.Exit(2)
	}

	greeting := fmt.Sprintf("hello, %s", strings.TrimSpace(*name))
	if *shout {
		greeting = strings.ToUpper(greeting)
	}
	for i := 0; i < *times; i++ {
		fmt.Println(greeting)
	}
}`,
          explanation: {
            ar: "وحدة بمسار حقيقي وأداة خيارات مهنية وثنائي يعمل وحده؛ هذه هي دورة إنشاء وبناء ونشر `Go` كاملة في تمرين واحد.",
            en: "A module with a real path, a professional options tool, and a binary running alone; this is Go's complete create-build-ship loop in one exercise.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وحدتان ومساحة عمل وثلاثية جودة",
          en: "Exercise 2: two modules, a workspace, and the quality trio",
        },
        prompt: {
          ar: "أنشئ مكتبة `money` في وحدة مستقلة فيها دالة تنسيق مبلغ، وتطبيقًا في وحدة ثانية يستوردها، واربطهما محليًا بمساحة عمل `go.work` دون لمس أي `go.mod`، ثم عدّل المكتبة ولاحظ انعكاس التعديل فورًا، وأخيرًا شغّل ثلاثية الجودة كاملة وتحقق ببناء `GOWORK=off`.",
          en: "Create a money library in its own module with an amount-formatting function and an application in a second module importing it, link them locally with a go.work workspace without touching any go.mod, then modify the library and observe the change reflected immediately, and finally run the full quality trio and verify with a GOWORK=off build.",
        },
        requirements: {
          ar: [
            "وحدتان مستقلتان بمسارين حقيقيين، والمكتبة بحزمة واحدة موثقة الدالة العامة بتعليق.",
            "ملف `go.work` يربط الوحدتين محليًا، ولا توجيه `replace` في أي `go.mod`.",
            "تشغيل `gofmt` و`go vet` و`go test` على الوحدتين، وبناء تحقق بـ`GOWORK=off` يوضح ما ينقص للنشر.",
          ],
          en: [
            "Two independent modules with real paths, the library with one package whose exported function is documented with a comment.",
            "A go.work file linking both modules locally, with no replace directive in any go.mod.",
            "Run gofmt, go vet, and go test on both modules, plus a GOWORK=off verification build showing what publishing still needs.",
          ],
        },
        hint: {
          ar: "أوامر الربط: `go work init` في المجلد الأب ثم `go work use ./money ./app`؛ وبناء `GOWORK=off` يكشف أن التطبيق يحتاج إصدار مكتبة منشورًا ليعمل خارج جهازك.",
          en: "Linking commands: go work init in the parent folder then go work use ./money ./app; a GOWORK=off build reveals the application needs a published library version to work off your machine.",
        },
        solution: {
          language: "go",
          code: `// money/money.go — وحدة github.com/example/money
package money

import "fmt"

// Format يصيّر مبلغًا بوحدات صغرى كسلسلة عشرية.
func Format(minor int64, currency string) string {
	sign := ""
	if minor < 0 {
		sign = "-"
		minor = -minor
	}
	return fmt.Sprintf("%s%d.%02d %s", sign, minor/100, minor%100, currency)
}

// app/main.go — وحدة github.com/example/app
// package main
//
// import (
//     "fmt"
//     "github.com/example/money"
// )
//
// func main() {
//     fmt.Println(money.Format(14950, "EGP")) // 149.50 EGP
//     fmt.Println(money.Format(-500, "EGP"))  // -5.00 EGP
// }
//
// go.work في مجلد أب يربط وحدتين محليًا:
// go 1.23
//
// use (
//     ./app
//     ./money
// )`,
          explanation: {
            ar: "مكتبة وتطبيق بوحدتين مستقلتين مربوطتين محليًا بمساحة عمل نظيفة، وثلاثية جودة وبناء تحقق يكشف حدود المحلي مقابل المنشور.",
            en: "A library and application in independent modules linked locally by a clean workspace, with the quality trio and a verification build exposing the local-versus-published boundary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة أدوات واحدة تغطي الترجمة والبناء والاختبار والتنسيق والفحص، وواجهة `go` هي قلب العمل اليومي.",
      "الوحدة (`Module`) وحدة الاعتماد والإصدار، و`go.mod` عقدها المقروء و`go.sum` بصمات حمايتها من العبث.",
      "أول برنامج بحزمة `main` وخيارات `flag` ورمز خروج و`stderr`، وتنظيم مهني بمجلدَي `cmd` و`internal`.",
      "الاعتماديات بـ`go get` بإصدارات صريحة واختيار أدنى حتمي، ومزامنة دائمة بـ`go mod tidy`.",
      "مساحات العمل `go.work` للتطوير المحلي متعدد الوحدات، وثلاثية `gofmt` و`go vet` و`go test` قبل كل دفع.",
    ],
    takeawaysEn: [
      "One toolchain covers compilation, building, testing, formatting, and checking, and the go CLI is the heart of daily work.",
      "The module is the unit of dependency and versioning; go.mod is its readable contract and go.sum its tamper-protection hashes.",
      "A first program with package main, flag options, an exit code, and stderr, organized professionally with cmd and internal folders.",
      "Dependencies via go get with explicit versions and deterministic minimal selection, kept synchronized with go mod tidy.",
      "Workspaces (go.work) for local multi-module development, and the gofmt, go vet, and go test trio before every push.",
    ],
    glossary: [
      {
        term: "Module",
        definition: {
          ar: "مجموعة حزم تُصدَّر إصداراتها معًا يصفها `go.mod` بمسار هوية وإصدار لغة واعتماديات دلالية الإصدار.",
          en: "A set of packages versioned together, described by go.mod with an identity path, language version, and semantically versioned dependencies.",
        },
      },
      {
        term: "go.sum",
        definition: {
          ar: "ملف بصمات تجزئة كل وحدة معتمدة تتحقق منه الأداة عند التنزيل حماية من عبث سلاسل الإمداد.",
          en: "The file of hashes for every depended module that the tool verifies on download, guarding against supply-chain tampering.",
        },
      },
      {
        term: "Minimal Version Selection (MVS)",
        definition: {
          ar: "خوارزمية اختيار الاعتماديات الحتمية في `Go`: أحدث إصدار مطلوب في الشجرة، لا أحدث إصدار منشور، لبنايات قابلة للتكرار.",
          en: "Go's deterministic dependency selection algorithm: the newest version required in the tree, not the newest published, for reproducible builds.",
        },
      },
      {
        term: "Workspace (go.work)",
        definition: {
          ar: "ملف تطوير محلي يربط وحدات متعددة من القرص معًا دون لمس ملفات `go.mod` أو نشر إصدارات وسيطة.",
          en: "A local development file linking multiple modules from disk together without touching go.mod files or publishing intermediate versions.",
        },
      },
      {
        term: "gofmt / go vet",
        definition: {
          ar: "المنسّق الرسمي الموحد لأسلوب `Go` في العالم كله، والفاحص الرسمي للأنماط المشبوهة التي لا يمسكها المترجم.",
          en: "The official uniform formatter for Go style worldwide, and the official checker for suspicious patterns the compiler misses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-toolchain-modules-demo.js
// يحاكي حلقة go CLI وملفات وحدة ومساحات عمل وأدوات جودة.

// سلسلة أدوات موحدة: أداة واحدة، أفعال واضحة.
const commands = [
  ["go run .", "temporary build and immediate run for development"],
  ["go build -o app .", "one static native binary ready to ship"],
  ["go test ./...", "discover and run all _test.go files"],
  ["go get pkg@v1.2.3", "add a pinned dependency, hash in go.sum"],
  ["go mod tidy", "synchronize go.mod and go.sum with real imports"],
  ["gofmt -w .", "uniform style for all Go code in the world"],
  ["go vet ./...", "catch suspicious patterns the compiler misses"],
];
for (const entry of commands) {
  console.log(entry[0] + ": " + entry[1]);
}

// اختيار نسخة أدنى: أحدث مطلوب، لا أحدث منشور.
const required = { uuid: ["v1.3.0", "v1.6.0"], sys: ["v0.20.0", "v0.28.0"] };
for (const name of Object.keys(required)) {
  const versions = required[name].slice().sort();
  console.log("MVS picks " + name + " " + versions[versions.length - 1]);
}

// مساحة عمل تربط وحدات محلية دون لمس ملفات go.mod.
const workspace = ["./money", "./app"];
console.log("go.work use: " + workspace.join(" "));
console.log("local edits reflect instantly; publish before CI builds.");
console.log("verify before push: GOWORK=off go build ./...");`,
    quiz: [
      {
        questionAr:
          "مكتبة تعتمدها أصدرت إصدارًا جديدًا أمس، فهل يتغير سلوك بنايتك اليوم تلقائيًا؟ ولماذا؟",
        questionEn:
          "A library you depend on released a new version yesterday; does your build's behavior change automatically today, and why?",
        optionsAr: [
          "نعم؛ الأداة تنزّل دائمًا أحدث إصدار منشور",
          "لا؛ اختيار الإصدار الأدنى يستخدم أحدث إصدار مطلوب في شجرة الاعتماديات، والترقية قرارك الصريح بـ`go get -u`",
          "نعم؛ لكن فقط في بنايات الإنتاج لا التطوير",
          "لا؛ لأن الاعتماديات تُجمّد نهائيًا ولا يمكن ترقيتها أبدًا",
        ],
        optionsEn: [
          "Yes; the tool always downloads the newest published version",
          "No; minimal version selection uses the newest version required in the dependency tree, and upgrading is your explicit go get -u decision",
          "Yes; but only in production builds, not development",
          "No; because dependencies are frozen forever and can never be upgraded",
        ],
        answer: 1,
        explanationAr:
          "الحتمية مقصودة: `MVS` يختار من المطلوب لا من المنشور، فتبقى البنايات قابلة للتكرار ولا تتغير إلا بقرار ترقية صريح منك.",
        explanationEn:
          "Determinism is deliberate: MVS selects from what is required, not what is published, so builds stay reproducible and change only by your explicit upgrade decision.",
      },
      {
        questionAr:
          "تطوّر مكتبة وتطبيقًا يستهلكها وتريد تعديلات المكتبة أن تنعكس فورًا دون نشر إصدارات وسيطة أو تلويث `go.mod`. ما الأداة الصحيحة؟",
        questionEn:
          "You develop a library and an application consuming it and want library edits reflected instantly without publishing intermediate versions or polluting go.mod. What is the right tool?",
        optionsAr: [
          "توجيه `replace` دائم في `go.mod` التطبيق يُدفع للمستودع",
          "نسخ كود المكتبة داخل التطبيق يدويًا عند كل تعديل",
          "نشر إصدار جديد من المكتبة بعد كل تعديل صغير",
          "مساحة عمل `go.work` تربط الوحدتين محليًا دون لمس أي `go.mod`",
        ],
        optionsEn: [
          "A permanent replace directive in the application's go.mod pushed to the repository",
          "Manually copying the library code into the application at every edit",
          "Publishing a new library version after every small edit",
          "A go.work workspace linking both modules locally without touching any go.mod",
        ],
        answer: 3,
        explanationAr:
          "مساحة العمل مصممة لهذا بالضبط: ربط محلي نظيف بلا نشر وسيط، على أن تنشر إصدار المكتبة وتتحقق ببناء `GOWORK=off` قبل الدفع.",
        explanationEn:
          "The workspace is designed exactly for this: clean local linking with no intermediate publishing, provided you publish the library version and verify with a GOWORK=off build before pushing.",
      },
      {
        questionAr:
          "زميل حذف ملف `go.sum` بحجة أنه «ملف مولّد مزعج» ففشلت بنايات الفريق واعترضت الأداة. ما وظيفة الملف الحقيقية؟",
        questionEn:
          "A colleague deleted go.sum claiming it is an 'annoying generated file', and team builds failed with the tool objecting. What is the file's real function?",
        optionsAr: [
          "بصمات تجزئة الاعتماديات التي تتحقق منها الأداة عند التنزيل حماية من عبث سلاسل الإمداد",
          "ذاكرة مؤقتة لسرعة البناء فقط لا قيمة أمنية لها",
          "قائمة ملفات المصدر التي يترجمها المشروع",
          "سجل تاريخي للإصدارات السابقة لا يستخدم في البناء",
        ],
        optionsEn: [
          "Dependency hashes the tool verifies on download, guarding against supply-chain tampering",
          "A build-speed cache only, with no security value",
          "The list of source files the project compiles",
          "A historical record of past versions unused in building",
        ],
        answer: 0,
        explanationAr:
          "`go.sum` عقد تحقق: إن تغير كود اعتماد عما وافقت عليه اكتشفته الأداة فورًا؛ حذفه يزيل حماية أمنية لا إزعاجًا شكليًا.",
        explanationEn:
          "go.sum is a verification contract: if dependency code changes from what you approved, the tool detects it immediately; deleting it removes a security guard, not cosmetic clutter.",
      },
      {
        questionAr:
          "كود يترجم بنجاح لكن فيه `fmt.Printf` بوسيط لا يطابق صيغته ونسخ لقيمة تحمل قفلًا. أي أداة رسمية تمسك هذين قبل الإنتاج؟",
        questionEn:
          "Code compiles successfully but contains a fmt.Printf with an argument mismatching its format and a copy of a lock-holding value. Which official tool catches both before production?",
        optionsAr: [
          "`gofmt`؛ التنسيق الموحد يكشف الأخطاء الدلالية",
          "`go run`؛ التشغيل التجريبي يبلّغ كل الأنماط المشبوهة",
          "`go vet`؛ فاحص الأنماط المشبوهة التي تتجاوز فحص المترجم",
          "لا أداة؛ هذه أخطاء لا تُكتشف إلا في الإنتاج",
        ],
        optionsEn: [
          "gofmt; uniform formatting exposes semantic mistakes",
          "go run; trial execution reports all suspicious patterns",
          "go vet; the checker for suspicious patterns beyond compiler checking",
          "No tool; these mistakes are only discovered in production",
        ],
        answer: 2,
        explanationAr:
          "`go vet` مصمم لهذه الطبقة بالضبط: أخطاء صامتة صحيحة الصياغة خاطئة المعنى، وتشغيله مع `gofmt` والاختبارات ثلاثية الجودة قبل كل دفع.",
        explanationEn:
          "go vet is designed for exactly this layer: silent mistakes that are syntactically valid but semantically wrong, run with gofmt and tests as the quality trio before every push.",
      },
    ],
  },
  {
    slug: "go-types-variables",
    titleAr:
      "الأنواع والمتغيرات: القيم الصفرية، والسلاسل والأحرف والبايتات، والثوابت و`iota`، والتحويلات الصريحة",
    titleEn:
      "Types and variables: zero values, strings, runes and bytes, constants and iota, and explicit conversions",
    summaryAr:
      "نبني لغة `Go` نفسها من أساسها: نظام أنواع صارم بلا تحويلات ضمنية، ومتغيرات تُعلن بـ`var` أو بالاختصار `:=`، و**قيم صفرية** (`Zero Values`) تجعل كل متغير صالحًا للاستخدام منذ إعلانه بلا تهيئة منسية ولا قيم عشوائية. ندرس الأنواع الأساسية بعمق عملي: الأعداد الصحيحة بأحجامها وإشاراتها ومتى تختار `int` الافتراضي، والأعداد العشرية وحدود دقتها ولماذا لا تصلح للنقود، والقيم المنطقية، والسلاسل (`Strings`) بوصفها بايتات `UTF-8` غير قابلة للتعديل، والفرق الحاسم بين البايت (`Byte`) والحرف (`Rune`) عند عدّ النصوص العربية وقصّها، و`[]byte` القابلة للتعديل وكلفة التحويل بينها وبين السلاسل. ثم الثوابت (`Constants`) غير المكتوبة النوع ومرونتها، وعدّاد `iota` لبناء تعدادات (`Enums`) وأعلام بتّية (`Bit Flags`) بأسلوب `Go`، وقاعدة التحويل الصريح التي تحميك من فقدان بيانات صامت، مع فخاخ فيض الأعداد ومقارنة العشرية وعدّ الأحرف بالبايتات.",
    summaryEn:
      "We build the Go language itself from its foundation: a strict type system with no implicit conversions, variables declared with var or the := shorthand, and **zero values** making every variable usable from declaration with no forgotten initialization and no garbage values. We study the basic types in practical depth: integers with their sizes and signedness and when to choose the default int, floating-point numbers and their precision limits and why they do not suit money, booleans, strings as immutable UTF-8 bytes, the decisive difference between byte and rune when counting and slicing Arabic text, and mutable []byte with the cost of converting between it and strings. Then untyped constants and their flexibility, the iota counter for building enums and bit flags the Go way, and the explicit conversion rule protecting you from silent data loss, with pitfalls of integer overflow, float comparison, and counting characters by bytes.",
    duration: "135 دقيقة",
    source: "https://go.dev/ref/spec",
    prerequisitesAr: [
      "الدرسان السابقان: النموذج الذهني وسلسلة الأدوات والوحدات؛ لديك مشروع يعمل وتبني وتشغّل بثقة.",
      "أساسيات أنواع من لغة سابقة كـ`C#` أو `Java`: أعداد وسلاسل وقيم منطقية، وسنقارن فروق `Go` كلما كانت جوهرية.",
      "لا حاجة لخبرة ترميز نصوص سابقة؛ سنبني فهم `UTF-8` والبايت والحرف من الصفر بأمثلة عربية.",
    ],
    prerequisitesEn: [
      "The previous two lessons: the mental model and the toolchain and modules; you have a working project and build and run confidently.",
      "Type basics from a prior language such as C# or Java: numbers, strings, and booleans, and we compare Go's differences whenever they are essential.",
      "No prior text-encoding experience needed; we build UTF-8, byte, and rune understanding from zero with Arabic examples.",
    ],
    objectivesAr: [
      "إعلان المتغيرات بـ`var` و`:=` وفهم القيم الصفرية لكل نوع ولماذا تلغي فئة كاملة من أخطاء التهيئة.",
      "اختيار الأنواع العددية الصحيحة: `int` الافتراضي وأحجام صريحة عند الحاجة، وحدود `float64` ولماذا النقود أعداد صحيحة بوحدات صغرى.",
      "التعامل مع السلاسل بوصفها بايتات `UTF-8` غير قابلة للتعديل، والتمييز بين `byte` و`rune` في العدّ والقصّ والتكرار على نص عربي.",
      "استخدام الثوابت غير المكتوبة النوع وعدّاد `iota` لبناء تعدادات وأعلام بتّية آمنة النوع نسبيًا.",
      "إجراء تحويلات صريحة واعية بكلفتها وخطر فقدان البيانات، وتجنب فيض الأعداد ومقارنة العشرية بالمساواة المباشرة.",
    ],
    objectivesEn: [
      "Declare variables with var and := and understand every type's zero value and why it eliminates a whole class of initialization bugs.",
      "Choose numeric types correctly: the default int and explicit sizes when needed, float64 limits, and why money is integers in minor units.",
      "Handle strings as immutable UTF-8 bytes and distinguish byte from rune in counting, slicing, and iterating over Arabic text.",
      "Use untyped constants and the iota counter to build relatively type-safe enums and bit flags.",
      "Perform explicit conversions aware of their cost and data-loss risk, avoiding integer overflow and direct float equality comparison.",
    ],
    explanationAr: [
      'نظام أنواع `Go` صارم وبسيط معًا: كل متغير له نوع ثابت معروف وقت الترجمة، ولا تحويلات ضمنية بين الأنواع أبدًا — حتى بين `int` و`int64` — فكل تحويل تكتبه صراحة `int64(x)` وتتحمل مسؤوليته. الإعلان صورتان: `var name string = "Sara"` الصريحة التي تصلح على مستوى الحزمة وداخل الدوال، والاختصار `name := "Sara"` داخل الدوال فقط يستنتج النوع من القيمة. والأهم فلسفيًا **القيم الصفرية**: كل متغير يُهيأ تلقائيًا بقيمة صفرية محددة لنوعه — صفر للأعداد، وسلسلة فارغة، و`false` للمنطقي، و`nil` للمؤشرات والشرائح والخرائط والواجهات — فلا قيم عشوائية من ذاكرة غير مهيأة كما في `C`، ولا حاجة لتهيئة دفاعية منسية. تصميم الأنواع الجيدة في `Go` يستثمر هذا: اجعل القيمة الصفرية لنوعك صالحة للاستخدام فورًا، كـ`bytes.Buffer` جاهز للكتابة دون منشئ، و`sync.Mutex` جاهز للقفل دون تهيئة، فيختفي نمط المصانع والمنشئات الإلزامية من شيفرتك.',
      "الأعداد الصحيحة عائلة بأحجام وإشارات: `int8` إلى `int64` و`uint8` إلى `uint64`، و`int` و`uint` بحجم المنصة — 64 بت على الأنظمة الحديثة — وهما الاختيار الافتراضي لكل عدّ وفهرسة وحساب عام، بينما الأحجام الصريحة لصيغ الملفات والبروتوكولات والذاكرة المضغوطة. الفيض (`Overflow`) صامت ويلتف حول الحد الأقصى دون استثناء، فحسابات المال والأحجام الكبيرة تحتاج وعيًا بالحدود أو فحوصًا صريحة. الأعداد العشرية `float32` و`float64` — والثاني هو الافتراضي — تمثيل ثنائي تقريبي لا يمثل `0.1` بدقة، فمقارنتها بالمساواة المباشرة فخ، وتمثيل النقود بها خطأ مهني؛ النقود أعداد صحيحة بوحدات صغرى — قروش وسنتات — أو نوع عشري متخصص من مكتبة. القيم المنطقية `bool` بقيمتي `true` و`false` فقط، بلا تحويل من أعداد أو سلاسل، فشرطك دائمًا تعبير منطقي صريح لا قيمة «صادقة» ضمنية كما في لغات مرنة.",
      "السلسلة (`String`) في `Go` تسلسل بايتات غير قابل للتعديل، عادة بترميز `UTF-8`، وطولها `len(s)` عدد **البايتات** لا الأحرف، وفهرستها `s[i]` تعطي بايتًا لا حرفًا. الحرف المفرد نوعه `rune` وهو اسم بديل لـ`int32` يمثل نقطة ترميز يونيكود (`Code Point`)، و`byte` اسم بديل لـ`uint8`. حرف عربي واحد يشغل بايتين في `UTF-8`، وحرف صيني ثلاثة، ورمز تعبيري أربعة، فمن يعدّ الأحرف بـ`len` أو يقصّ بفهارس بايتية اعتباطية يكسر النصوص العربية ويفسد الترميز. الأدوات الصحيحة: `for range` على السلسلة يكرر بالأحرف مع فهارس بايتية بداية كل حرف، وحزمة `unicode/utf8` تعدّ الأحرف وتفككها، والتحويل إلى `[]rune` يعطي شريحة أحرف قابلة للفهرسة والتعديل بكلفة نسخ، وإلى `[]byte` يعطي بايتات قابلة للتعديل للشبكات والملفات بكلفة نسخ أيضًا ما لم تستخدم حيلًا غير آمنة. السلاسل غير القابلة للتعديل آمنة للمشاركة بين `goroutines` بلا أقفال، وبناؤها المتكرر بالجمع `+` في حلقة ينسخ كل مرة، فاستخدم `strings.Builder` للبناء الكبير.",
      "الثوابت (`Constants`) في `Go` أقوى مما تبدو: ثابت غير مكتوب النوع كـ`const Pi = 3.14159` أو `const MaxRetries = 3` يحتفظ بدقة اعتباطية وقت الترجمة ويتكيف مع سياق استخدامه، فيصلح لـ`int` و`float64` دون تحويل، بينما الثابت المكتوب النوع يلتزم بنوعه. وعدّاد `iota` داخل كتلة `const` يولّد قيمًا متسلسلة لبناء **تعدادات** بأسلوب `Go`: نوع مخصص أساسه `int` وثوابت مسماة بقيم `iota`، مع دالة `String()` لطباعة أسماء مقروءة، فيحصل كودك على أمان نوعي نسبي — لا تمرير عدد خام مكان حالة طلب دون تحويل صريح. و`iota` مع الإزاحة `1 << iota` يبني أعلامًا بتّية (`Bit Flags`) للصلاحيات والخيارات المركبة بفحص `&` وجمع `|`. احذر أن التعداد في `Go` ليس مغلقًا كما في `C#`: أي قيمة عددية محوّلة صراحة تمر، فالتحقق عند حدود الإدخال مسؤوليتك، ودالة تحقق `Valid()` عادة مهنية في الأنواع المهمة.",
    ],
    explanationEn: [
      'Go\'s type system is strict and simple together: every variable has a fixed type known at compile time, and there are no implicit conversions between types ever—not even between int and int64—so every conversion you write explicitly as int64(x) and own its responsibility. Declaration has two forms: the explicit var name string = "Sara", valid at package level and inside functions, and the shorthand name := "Sara" inside functions only, inferring the type from the value. Most important philosophically are **zero values**: every variable is automatically initialized with its type\'s defined zero value—zero for numbers, empty string, false for booleans, and nil for pointers, slices, maps, and interfaces—so no garbage from uninitialized memory as in C and no forgotten defensive initialization. Good type design in Go invests in this: make your type\'s zero value immediately usable, like a bytes.Buffer ready to write with no constructor and a sync.Mutex ready to lock with no setup, and the mandatory factory and constructor pattern disappears from your code.',
      "Integers are a family of sizes and signedness: int8 through int64 and uint8 through uint64, with int and uint at platform size—64 bits on modern systems—the default choice for all counting, indexing, and general arithmetic, while explicit sizes serve file formats, protocols, and compact memory. Overflow is silent and wraps around the maximum with no exception, so money and large-size arithmetic need boundary awareness or explicit checks. Floating-point float32 and float64—the latter the default—are approximate binary representations that cannot represent 0.1 exactly, so comparing them by direct equality is a trap and representing money with them is a professional error; money is integers in minor units—piasters and cents—or a specialized decimal type from a library. Booleans have only true and false with no conversion from numbers or strings, so your condition is always an explicit logical expression, not an implicit 'truthy' value as in flexible languages.",
      "A string in Go is an immutable byte sequence, usually UTF-8 encoded; its length len(s) is the number of **bytes**, not characters, and indexing s[i] yields a byte, not a character. A single character's type is rune, an alias for int32 representing a Unicode code point, and byte is an alias for uint8. One Arabic letter occupies two bytes in UTF-8, a Chinese character three, and an emoji four, so whoever counts characters with len or slices at arbitrary byte indexes breaks Arabic text and corrupts encoding. The right tools: for range over a string iterates by runes with the byte index where each rune starts, the unicode/utf8 package counts and decodes runes, converting to []rune gives an indexable, mutable rune slice at copying cost, and converting to []byte gives mutable bytes for networks and files, also at copying cost unless using unsafe tricks. Immutable strings are safe to share between goroutines with no locks, and building them repeatedly with + in a loop copies every time, so use strings.Builder for large construction.",
      "Constants in Go are stronger than they look: an untyped constant such as const Pi = 3.14159 or const MaxRetries = 3 keeps arbitrary precision at compile time and adapts to its use context, fitting int and float64 without conversion, while a typed constant commits to its type. The iota counter inside a const block generates sequential values to build **enums** the Go way: a custom type based on int with named constants valued by iota, plus a String() method printing readable names, giving your code relative type safety—no passing a raw number where an order status belongs without explicit conversion. And iota with shifting, 1 << iota, builds bit flags for permissions and combined options checked with & and combined with |. Beware that a Go enum is not closed as in C#: any explicitly converted numeric value passes, so validation at input boundaries is your responsibility, and a Valid() check method is professional habit for important types.",
    ],
    sections: [
      {
        title: {
          ar: "القيم الصفرية والتحويل الصريح بيدك",
          en: "Zero values and explicit conversion in your hands",
        },
        paragraphs: {
          ar: [
            "جرّب بنفسك: أعلن متغيرات بـ`var` دون قيم واطبعها، فترى صفرًا وسلسلة فارغة و`false` و`nil` — كل متغير صالح ومعروف الحالة منذ لحظة إعلانه. هذه ليست راحة صغيرة بل أساس تصميم: تركيب (`Struct`) جديد حقوله صفرية متوقعة، وشريحة `nil` تقبل `append` و`len` و`range` بأمان، وخريطة `nil` تقرأ منها بأمان وإن كتبت فيها انهار البرنامج — فرق دقيق ستتقنه في درس الشرائح والخرائط. قارن ذلك بمتغيرات `C` غير المهيأة أو حقول تحتاج منشئًا إلزاميًا في كل مرة؛ في `Go` تسأل عند تصميم أي نوع: هل قيمته الصفرية مفيدة؟ فإن لم تكن، أعد التصميم قبل إضافة منشئات تعويضية.",
            "والتحويلات صريحة دائمًا: جمع `int` مع `int64` خطأ ترجمة حتى تحوّل أحدهما بنفسك، وتحويل `float64` إلى `int` يقتطع الكسر صامتًا، وتحويل عدد كبير إلى `int8` يفيض ويلتف. هذه الصرامة مزعجة أول أسبوع ثم تصبح حماية: كل موضع قد يفقد بيانات مرئي في الكود ومراجعته. الثوابت غير المكتوبة النوع هي الاستثناء المرن الوحيد، تتكيف مع السياق بدقة وقت الترجمة. في المثال التالي ترى القيم الصفرية والتحويلات وكلفتها في خرج واحد، وهو النموذج الذي تتنبأ به في كل إعلان وحساب لاحق.",
          ],
          en: [
            "Try it yourself: declare variables with var and no values and print them, and you see zero, empty string, false, and nil—every variable valid and known-state from the moment of declaration. This is not a small convenience but a design foundation: a new struct has predictable zero fields, a nil slice accepts append, len, and range safely, and a nil map reads safely though writing to it panics—a fine distinction you will master in the slices and maps lesson. Compare C's uninitialized variables or fields needing a mandatory constructor every time; in Go you ask when designing any type: is its zero value useful? If not, redesign before adding compensating constructors.",
            "Conversions are always explicit: adding int to int64 is a compile error until you convert one yourself, converting float64 to int silently truncates the fraction, and converting a large number to int8 overflows and wraps. This strictness annoys for the first week, then becomes protection: every place that might lose data is visible in code and review. Untyped constants are the sole flexible exception, adapting to context with compile-time precision. In the example below you see zero values and conversions with their costs in one output—the model you predict with in every later declaration and calculation.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func main() {
	// القيم الصفرية: كل متغير صالح منذ إعلانه
	var count int
	var name string
	var active bool
	var scores []int
	fmt.Printf("count=%d name=%q active=%v scores=%v len=%d\\n",
		count, name, active, scores, len(scores))

	// الإعلان المختصر يستنتج النوع (داخل الدوال فقط)
	price := 14950 // وحدات صغرى: 149.50 جنيه كعدد صحيح
	quantity := 3
	total := price * quantity
	fmt.Printf("total minor units: %d = %.2f EGP\\n", total, float64(total)/100)

	// تحويلات صريحة: ظاهرة ومسؤولة وأحيانًا فاقدة للدقة
	var big int64 = 300
	small := int8(big) // الفيض يلتف: 300 ← 44
	ratio := 9.99
	whole := int(ratio) // الاقتطاع: 9.99 ← 9
	fmt.Printf("int8(300)=%d int(9.99)=%d\\n", small, whole)

	// الثوابت غير المنمّطة تتكيف مع السياق بدقة كاملة
	const taxRate = 0.14
	fmt.Printf("tax on 1000: %.2f\\n", 1000*taxRate)
}`,
          explanation: {
            ar: "قيم صفرية صالحة فورًا، ونقود أعداد صحيحة بوحدات صغرى، وتحويلات صريحة مرئية الخسارة؛ ثلاث قواعد تحكم كل إعلان وحساب في `Go`.",
            en: "Immediately valid zero values, money as integers in minor units, and explicit conversions with visible loss; three rules governing every declaration and calculation in Go.",
          },
          expectedOutput:
            'count=0 name="" active=false scores=[] len=0, then total minor units: 44850 = 448.50 EGP, then int8(300)=44 int(9.99)=9, then tax on 1000: 140.00.',
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اجعل القيمة الصفرية مفيدة في أنواعك",
            en: "Note: make the zero value useful in your types",
          },
          body: {
            ar: "حين تصمم تركيبًا اسأل: هل يعمل فور إعلانه بقيم صفرية؟ `bytes.Buffer` و`sync.Mutex` نموذجان مثاليان بلا منشئ. نوع يحتاج تهيئة إلزامية قبل أي استخدام عبء على كل مستهلك ومصدر أخطاء نسيان.",
            en: "When designing a struct ask: does it work immediately upon declaration with zero values? bytes.Buffer and sync.Mutex are ideal models with no constructor. A type needing mandatory setup before any use burdens every consumer and sources forgetting bugs.",
          },
        },
      },
      {
        title: {
          ar: "السلاسل والبايتات والأحرف: نص عربي بلا كسر",
          en: "Strings, bytes, and runes: Arabic text without breakage",
        },
        paragraphs: {
          ar: [
            "النص العربي يكشف فرق البايت والحرف بلا رحمة: كلمة «سلام» أربعة أحرف لكنها ثمانية بايتات في `UTF-8`، فـ`len` يعيد ثمانية، وفهرسة البايت الثاني تعطي نصف حرف لا معنى له، وقصّ أول ثلاثة بايتات ينتج ترميزًا فاسدًا يظهر رموزًا مشوهة. الحل أن تختار الأداة بحسب السؤال: عدّ الأحرف بـ`utf8.RuneCountInString`، والتكرار بالأحرف بـ`for range` الذي يعطيك فهرس بايت بداية كل حرف وقيمته `rune`، والقصّ بحدود أحرف عبر التحويل إلى `[]rune` أو تتبع فهارس `range`، بينما البايتات الخام للشبكات والملفات والتشفير حيث النص ليس نصًا بل بيانات. حتى الأحرف المركبة والرموز التعبيرية ذات الأجزاء المتعددة أعمق من `rune` واحد، ومكتبات التطبيع (`Normalization`) لازمة لعدّ «حروف مرئية» حقيقية، لكن `rune` هو الأساس الصحيح الذي تبنى عليه.",
            "والتحويلات بين السلاسل والشرائح تنسخ البيانات: `[]byte(s)` و`string(b)` و`[]rune(s)` كلها تخصيصات جديدة لأن السلاسل غير قابلة للتعديل والشرائح قابلة. في مسارات ساخنة تتعامل مع ملايين الطلبات تهم هذه النسخ، فصمم واجهاتك لتقبل `[]byte` حيث البيانات بايتية أصلًا، واستخدم `strings.Builder` لبناء السلاسل الكبيرة بدل جمع متكرر ينسخ كل مرة، وقارن السلاسل بـ`==` مباشرة فالمقارنة بالمحتوى لا بالمرجع كما في `Java`. حزم `strings` و`strconv` و`unicode` في المكتبة القياسية تغطي البحث والاستبدال والقصّ والتحويل العددي والتصنيف، فلا تعيد اختراعها. الجدول التالي يلخص قرارات الأنواع والنصوص اليومية.",
          ],
          en: [
            "Arabic text exposes the byte-versus-rune difference mercilessly: the word 'سلام' is four letters but eight bytes in UTF-8, so len returns eight, indexing the second byte gives a meaningless half-letter, and slicing the first three bytes produces corrupt encoding shown as mangled symbols. The solution is choosing the tool by the question: count characters with utf8.RuneCountInString, iterate by runes with for range giving you each rune's starting byte index and rune value, slice at character boundaries via conversion to []rune or tracking range indexes, while raw bytes serve networks, files, and cryptography where text is not text but data. Even combining characters and multi-part emoji go deeper than one rune, and normalization libraries are needed to count truly visible characters, but rune is the correct foundation to build on.",
            "Conversions between strings and slices copy data: []byte(s), string(b), and []rune(s) are all new allocations because strings are immutable and slices are mutable. On hot paths handling millions of requests these copies matter, so design your interfaces to accept []byte where data is inherently bytes, use strings.Builder to build large strings instead of repeated concatenation copying every time, and compare strings with == directly since comparison is by content, not reference as in Java. The strings, strconv, and unicode packages in the standard library cover searching, replacing, trimming, numeric conversion, and classification, so do not reinvent them. The table below summarizes daily type and text decisions.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"fmt"
	"strings"
	"unicode/utf8"
)

func main() {
	word := "سلام" // 4 حروف عربية، 8 بايتات UTF-8
	fmt.Printf("bytes=%d runes=%d\\n", len(word), utf8.RuneCountInString(word))

	// حلقة range تمر على الرموز (rune) والفهرس هو بايت البداية
	for i, r := range word {
		fmt.Printf("byteIndex=%d rune=%c codePoint=U+%04X\\n", i, r, r)
	}

	// قطّع بالرموز لا ببايتات عشوائية أبدًا
	runes := []rune(word)
	fmt.Println("first two letters:", string(runes[:2]))

	// strings.Builder لبناء نصوص كبيرة بكفاءة
	var b strings.Builder
	for i := 0; i < 3; i++ {
		fmt.Fprintf(&b, "item-%d ", i)
	}
	fmt.Println(strings.TrimSpace(b.String()))
	fmt.Println("equal by content:", "go" == "go")
}`,
          explanation: {
            ar: "أربعة أحرف عربية في ثمانية بايتات: عدّ وتكرار وقصّ بالأحرف لا بالبايتات، وبناء سلاسل بـ`Builder`، ومقارنة بالمحتوى مباشرة.",
            en: "Four Arabic letters in eight bytes: count, iterate, and slice by runes not bytes, build strings with Builder, and compare by content directly.",
          },
          expectedOutput:
            "bytes=8 runes=4, then four lines byteIndex=0,2,4,6 with runes س ل ا م and their code points, then first two letters: سل, then item-0 item-1 item-2, then equal by content: true.",
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار النوع والتمثيل النصي",
            en: "Decision table: choosing types and text representation",
          },
          headers: {
            ar: ["الموقف", "النوع أو الأداة", "لماذا فعلًا", "قرارك العملي"],
            en: [
              "Situation",
              "Type or tool",
              "Why, really",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "عدّ وفهرسة وحساب عام",
                "`int`",
                "حجم المنصة والافتراضي الذي تتوقعه المكتبات",
                "لا تستخدم أحجامًا صريحة بلا سبب صيغة أو ذاكرة",
              ],
              cellsEn: [
                "Counting, indexing, general arithmetic",
                "int",
                "Platform size and the default libraries expect",
                "Do not use explicit sizes without a format or memory reason",
              ],
            },
            {
              cellsAr: [
                "نقود ومبالغ مالية",
                "`int64` بوحدات صغرى",
                "العشرية تقريبية وتفقد قروشًا بصمت",
                "قروش وسنتات أعدادًا صحيحة، والعرض يقسم على مئة",
              ],
              cellsEn: [
                "Money and financial amounts",
                "int64 in minor units",
                "Floating point is approximate and silently loses piasters",
                "Piasters and cents as integers; display divides by a hundred",
              ],
            },
            {
              cellsAr: [
                "قياسات ونسب وعلميات",
                "`float64`",
                "دقة كافية وسرعة عتاد، والتقريب مقبول بطبيعته",
                "قارن بفارق سماحية لا بمساواة مباشرة أبدًا",
              ],
              cellsEn: [
                "Measurements, ratios, scientific values",
                "float64",
                "Sufficient precision and hardware speed; approximation is inherent",
                "Compare with an epsilon tolerance, never direct equality",
              ],
            },
            {
              cellsAr: [
                "نص يقرأه بشر ويُعدّ ويُقصّ",
                "`string` مع `rune` و`utf8`",
                "البايتات تكسر العربية وكل نص غير لاتيني",
                "عدّ وقصّ بالأحرف، و`len` للبايتات فقط حين تقصدها",
              ],
              cellsEn: [
                "Human text counted and sliced",
                "string with rune and utf8",
                "Bytes break Arabic and all non-Latin text",
                "Count and slice by runes; len only when you mean bytes",
              ],
            },
            {
              cellsAr: [
                "بيانات شبكة وملفات وتشفير",
                "`[]byte`",
                "قابلة للتعديل وبلا افتراض ترميز نصي",
                "صمم الواجهات بايتية حيث البيانات بايتية أصلًا",
              ],
              cellsEn: [
                "Network, file, and crypto data",
                "[]byte",
                "Mutable with no text-encoding assumption",
                "Design interfaces as bytes where data is inherently bytes",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قصّ النص بالبايتات يفسد العربية بصمت",
            en: "Warning: slicing text by bytes silently corrupts Arabic",
          },
          body: {
            ar: "`s[:10]` على نص عربي قد يقطع حرفًا من منتصفه فينتج `UTF-8` فاسدًا يظهر رموز استبدال في الواجهات وقواعد البيانات. أي قصّ أو عدّ أو فهرسة نصية للمستخدم يجب أن تمر بالأحرف (`rune`) لا بالبايتات، واختبر دائمًا بنص عربي لا لاتيني فقط.",
            en: "s[:10] on Arabic text may cut a letter in half, producing corrupt UTF-8 shown as replacement symbols in interfaces and databases. Any user-facing text slicing, counting, or indexing must go through runes, not bytes, and always test with Arabic text, not Latin only.",
          },
        },
      },
      {
        title: {
          ar: "الثوابت و`iota`: تعدادات وأعلام بأسلوب `Go`",
          en: "Constants and iota: enums and flags the Go way",
        },
        paragraphs: {
          ar: [
            "التعداد في `Go` نمط لا بناء لغوي: نوع مخصص أساسه `int`، وكتلة `const` بقيم `iota` المتسلسلة، ودالة `String()` تعيد أسماء مقروءة للسجلات والأخطاء، ودالة تحقق `Valid()` عند حدود الإدخال لأن أي عدد محوّل صراحة يمر تقنيًا. البدء من `iota + 1` يجعل القيمة الصفرية حالة «غير محددة» صريحة تكشف نسيان التهيئة بدل أن تتخفى كأول حالة صالحة، وهي حيلة مهنية مهمة: حالة طلب صفرية يجب أن تصرخ لا أن تبدو «قيد الانتظار». الأسماء تحمل بادئة النوع — `StatusPending` لا `Pending` وحده — لأن الثوابت على مستوى الحزمة بلا فضاء أسماء داخلي. هذا النمط يعطيك معظم أمان تعدادات `C#` ببساطة `Go`، وستستخدمه في مشروع الوحدة لتصنيف مستويات السجلات.",
            "والأعلام البتّية (`Bit Flags`) وجه `iota` الثاني: `1 << iota` يولّد قوى الاثنين، فتجمع الصلاحيات بـ`|` وتفحصها بـ`&` وتزيلها بـ`&^`، وتمثل مجموعة خيارات في عدد واحد مضغوط سريع. استخدمها حيث التركيبات حقيقية — صلاحيات قراءة وكتابة وتنفيذ، خيارات فتح ملفات — لا حيث الحالات متنافية فذلك موضع التعداد المتسلسل. ووثّق كل علم بتعليق، واكتب دالة `String()` تفكك التركيبة إلى أسماء مقروءة للسجلات. في المثال التالي تعداد حالة طلب وأعلام صلاحيات معًا، وهما نمطان ستراهما في كل قاعدة شيفرة `Go` ناضجة.",
          ],
          en: [
            "An enum in Go is a pattern, not a language construct: a custom type based on int, a const block with sequential iota values, a String() method returning readable names for logs and errors, and a Valid() check at input boundaries because any explicitly converted number technically passes. Starting from iota + 1 makes the zero value an explicit 'unspecified' state exposing forgotten initialization instead of masquerading as the first valid state—an important professional trick: a zero order status should scream, not look like 'pending'. Names carry the type prefix—StatusPending, not bare Pending—because constants live at package level with no inner namespace. This pattern gives you most of C# enum safety with Go simplicity, and you will use it in the unit project to classify log levels.",
            "Bit flags are iota's second face: 1 << iota generates powers of two, so you combine permissions with |, test them with &, and clear them with &^, representing a set of options in one compact fast number. Use them where combinations are real—read, write, and execute permissions, file-open options—not where states are mutually exclusive, which is sequential-enum territory. Document each flag with a comment and write a String() method decomposing a combination into readable names for logs. In the example below an order-status enum and permission flags appear together, two patterns you will see in every mature Go codebase.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

// OrderStatus تعداد بـiota؛ والصفر يعني غير محدد قصدًا
type OrderStatus int

const (
	StatusUnspecified OrderStatus = iota // القيمة الصفرية تصرخ إن نُسيت
	StatusPending
	StatusPaid
	StatusShipped
	StatusCancelled
)

func (s OrderStatus) String() string {
	switch s {
	case StatusPending:
		return "pending"
	case StatusPaid:
		return "paid"
	case StatusShipped:
		return "shipped"
	case StatusCancelled:
		return "cancelled"
	default:
		return "unspecified"
	}
}

func (s OrderStatus) Valid() bool {
	return s >= StatusPending && s <= StatusCancelled
}

// أعلام بتات الصلاحيات عبر 1 << iota
type Permission uint

const (
	PermRead Permission = 1 << iota
	PermWrite
	PermExecute
)

func main() {
	var forgotten OrderStatus
	fmt.Printf("zero status: %s valid=%v\\n", forgotten, forgotten.Valid())

	status := StatusPaid
	fmt.Printf("status: %s valid=%v\\n", status, status.Valid())

	perms := PermRead | PermWrite
	fmt.Printf("canRead=%v canExecute=%v\\n",
		perms&PermRead != 0, perms&PermExecute != 0)
}`,
          explanation: {
            ar: "تعداد `iota` بقيمة صفرية صارخة ودالة تحقق وأسماء مقروءة، وأعلام بتّية للصلاحيات؛ نمطا الثوابت المهنيان في `Go`.",
            en: "An iota enum with a screaming zero value, a validation method, and readable names, plus bit flags for permissions; Go's two professional constant patterns.",
          },
          expectedOutput:
            "zero status: unspecified valid=false, then status: paid valid=true, then canRead=true canExecute=false.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: القيمة الصفرية للتعداد يجب أن تصرخ",
            en: "Tip: an enum's zero value should scream",
          },
          body: {
            ar: "ابدأ تعداداتك بحالة صفرية «غير محددة» غير صالحة، فتكشف نسيان التهيئة في أول اختبار أو سجل، بدل أن تتخفى كحالة صالحة أولى تمر بصمت إلى الإنتاج وتفسد بيانات حقيقية.",
            en: "Start your enums with an invalid 'unspecified' zero state, exposing forgotten initialization in the first test or log instead of masquerading as a first valid state silently reaching production and corrupting real data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: عدّ الأحرف وقصّها بالبايتات في نص عربي",
          en: "Pitfall: counting and slicing characters by bytes in Arabic text",
        },
        body: {
          ar: "`len` يعدّ البايتات والفهرسة تعطي بايتات؛ حرف عربي بايتان فينكسر العدّ والقصّ والفهرسة معًا. استخدم `utf8.RuneCountInString` و`for range` و`[]rune` لكل تعامل نصي بشري، واختبر بالعربية دائمًا.",
          en: "len counts bytes and indexing yields bytes; an Arabic letter is two bytes, so counting, slicing, and indexing all break together. Use utf8.RuneCountInString, for range, and []rune for all human-text handling, and always test with Arabic.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: فيض الأعداد وتحويلات مقتطعة في حسابات حساسة",
          en: "Security pitfall: integer overflow and truncating conversions in sensitive arithmetic",
        },
        body: {
          ar: "فيض `int` يلتف صامتًا وتحويل عدد كبير إلى نوع أضيق يقتطع، فتتحول مبالغ وأحجام وصلاحيات إلى قيم سالبة أو صغيرة تُستغل. تحقق من حدود الإدخال قبل الحساب، واستخدم `int64` للمبالغ والأحجام، وافحص نتائج التحويلات في المسارات الحساسة.",
          en: "int overflow wraps silently and converting a large number to a narrower type truncates, turning amounts, sizes, and permissions into negative or small exploitable values. Validate input bounds before arithmetic, use int64 for amounts and sizes, and check conversion results on sensitive paths.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: النقود عشرية ومقارنة العشرية بالمساواة",
          en: "Pitfall: money as floats and comparing floats by equality",
        },
        body: {
          ar: "`0.1 + 0.2 != 0.3` في العشرية الثنائية، فمبالغ `float64` تفقد قروشًا وتفشل مقارناتها بلا سبب ظاهر. النقود أعداد صحيحة بوحدات صغرى، ومقارنة القياسات العشرية بفارق سماحية `math.Abs(a-b) < 1e-9` لا بمساواة مباشرة.",
          en: "0.1 + 0.2 != 0.3 in binary floating point, so float64 amounts lose piasters and their comparisons fail for no visible reason. Money is integers in minor units, and float measurement comparison uses an epsilon tolerance math.Abs(a-b) < 1e-9, never direct equality.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّ وقصّ نص عربي بالأحرف لا بالبايتات",
          en: "Exercise 1: count and slice Arabic text by runes, not bytes",
        },
        prompt: {
          ar: "اكتب برنامجًا يستقبل نصًا عربيًا مختلطًا بأرقام لاتينية، فيطبع عدد البايتات وعدد الأحرف، ويقصّ أول خمسة أحرف بأمان، ويعكس النص بالأحرف، ويبني ملخصًا بـ`strings.Builder`، مثبتًا أن أي قصّ بايتي كان سيكسر النص.",
          en: "Write a program taking Arabic text mixed with Latin digits, printing byte count and rune count, safely slicing the first five runes, reversing the text by runes, and building a summary with strings.Builder, proving any byte slicing would have broken the text.",
        },
        requirements: {
          ar: [
            "عدّ البايتات بـ`len` والأحرف بـ`utf8.RuneCountInString` وطباعة الفرق صراحة.",
            "قصّ وعكس عبر `[]rune` فقط، مع حماية من نص أقصر من خمسة أحرف.",
            "بناء الملخص بـ`strings.Builder` لا بجمع متكرر داخل حلقة.",
          ],
          en: [
            "Count bytes with len and runes with utf8.RuneCountInString, printing the difference explicitly.",
            "Slice and reverse via []rune only, guarded against text shorter than five runes.",
            "Build the summary with strings.Builder, not repeated concatenation in a loop.",
          ],
        },
        hint: {
          ar: "حوّل مرة واحدة إلى `[]rune` واعمل عليها قصًا وعكسًا، ثم عد إلى سلسلة بـ`string(runes)`؛ التحويل الواحد أرخص وأوضح من تحويلات متكررة.",
          en: "Convert once to []rune and slice and reverse on it, then back to a string with string(runes); one conversion is cheaper and clearer than repeated ones.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"fmt"
	"strings"
	"unicode/utf8"
)

func main() {
	text := "مرحبا 123 بالعالم"
	fmt.Printf("bytes=%d runes=%d\\n", len(text), utf8.RuneCountInString(text))

	runes := []rune(text)
	n := 5
	if len(runes) < n {
		n = len(runes)
	}
	fmt.Println("first five runes:", string(runes[:n]))

	reversed := make([]rune, len(runes))
	for i, r := range runes {
		reversed[len(runes)-1-i] = r
	}
	fmt.Println("reversed:", string(reversed))

	var b strings.Builder
	fmt.Fprintf(&b, "summary: %d runes in %d bytes", len(runes), len(text))
	fmt.Println(b.String())
}`,
          explanation: {
            ar: "عدّ وقصّ وعكس بالأحرف حافظ على العربية سليمة، وملخص مبني بـ`Builder`؛ هذا هو التعامل النصي الصحيح في كل واجهة عربية.",
            en: "Counting, slicing, and reversing by runes kept the Arabic intact, with a Builder-built summary; this is correct text handling in every Arabic interface.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تعداد حالة وأعلام صلاحيات بنقود صحيحة",
          en: "Exercise 2: a status enum and permission flags with integer money",
        },
        prompt: {
          ar: "صمّم تعداد `iota` لحالة فاتورة بقيمة صفرية غير محددة ودالتَي `String` و`Valid`، وأعلام صلاحيات بتّية للقراءة والإصدار والإلغاء، ومبلغ فاتورة بعدد صحيح بوحدات صغرى يحسب ضريبة بثابت غير مكتوب النوع، واطبع تقريرًا يثبت كل الأنماط معًا.",
          en: "Design an iota enum for invoice status with an unspecified zero value and String and Valid methods, bit-flag permissions for read, issue, and cancel, and an invoice amount as an integer in minor units computing tax with an untyped constant; print a report proving all patterns together.",
        },
        requirements: {
          ar: [
            "التعداد يبدأ بقيمة صفرية غير صالحة، و`Valid` ترفضها وترفض أي قيمة خارج النطاق.",
            "الأعلام بـ`1 << iota` مع جمع وفحص وإزالة بعامل `&^` في التقرير.",
            "المبلغ `int64` بقروش، والضريبة بثابت غير مكتوب النوع، والعرض بصيغة عشرية مقروءة.",
          ],
          en: [
            "The enum starts with an invalid zero value, and Valid rejects it and any out-of-range value.",
            "Flags via 1 << iota with combining, testing, and clearing via the &^ operator in the report.",
            "The amount is int64 piasters, tax uses an untyped constant, and display is in readable decimal form.",
          ],
        },
        hint: {
          ar: "حساب الضريبة على قروش صحيحة: اضرب في الثابت ثم حوّل صراحة إلى `int64` واعِ الاقتطاع، أو احسب بكسور صحيحة `amount * 14 / 100` لتجنب العشرية أصلًا.",
          en: "Tax on integer piasters: multiply by the constant then convert explicitly to int64 aware of truncation, or compute with integer fractions amount * 14 / 100 to avoid floats entirely.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

type InvoiceStatus int

const (
	InvoiceUnspecified InvoiceStatus = iota
	InvoiceDraft
	InvoiceIssued
	InvoicePaid
	InvoiceCancelled
)

func (s InvoiceStatus) String() string {
	names := []string{"unspecified", "draft", "issued", "paid", "cancelled"}
	if s < 0 || int(s) >= len(names) {
		return "unknown"
	}
	return names[s]
}

func (s InvoiceStatus) Valid() bool {
	return s >= InvoiceDraft && s <= InvoiceCancelled
}

type Permission uint

const (
	PermRead Permission = 1 << iota
	PermIssue
	PermCancel
)

const taxPercent = 14 // ثابت بلا نوع يتكيف لحساب int64

func main() {
	var forgotten InvoiceStatus
	fmt.Printf("zero: %s valid=%v\\n", forgotten, forgotten.Valid())

	status := InvoiceIssued
	perms := PermRead | PermIssue | PermCancel
	perms &^= PermCancel // إذن إلغاء واضح
	fmt.Printf("status=%s valid=%v canCancel=%v canIssue=%v\\n",
		status, status.Valid(), perms&PermCancel != 0, perms&PermIssue != 0)

	amountMinor := int64(14950) // 149.50 EGP بقروش
	taxMinor := amountMinor * taxPercent / 100
	fmt.Printf("amount=%.2f tax=%.2f total=%.2f EGP\\n",
		float64(amountMinor)/100, float64(taxMinor)/100,
		float64(amountMinor+taxMinor)/100)
}`,
          explanation: {
            ar: "تعداد صارخ الصفر وأعلام بتّية ونقود صحيحة بضريبة كسرية دقيقة؛ أنماط الأنواع المهنية الثلاثة في تقرير واحد.",
            en: "A screaming-zero enum, bit flags, and integer money with exact fractional tax; the three professional type patterns in one report.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل متغير له قيمة صفرية صالحة منذ إعلانه، وتصميم الأنواع الجيدة يجعل الصفر مفيدًا بلا منشئ إلزامي.",
      "لا تحويلات ضمنية أبدًا؛ كل تحويل صريح مرئي قد يفيض أو يقتطع وتتحمل مسؤوليته في المراجعة.",
      "`int` افتراضي العدّ والحساب، والنقود أعداد صحيحة بوحدات صغرى، والعشرية قياسات تقريبية تقارن بسماحية.",
      "السلسلة بايتات `UTF-8` غير قابلة للتعديل؛ العدّ والقصّ والتكرار النصي بالأحرف `rune` لا بالبايتات.",
      "الثوابت غير المكتوبة النوع مرنة دقيقة، و`iota` يبني تعدادات صارخة الصفر وأعلامًا بتّية للصلاحيات.",
    ],
    takeawaysEn: [
      "Every variable has a valid zero value from declaration, and good type design makes zero useful with no mandatory constructor.",
      "No implicit conversions ever; every conversion is explicit and visible, may overflow or truncate, and you own it in review.",
      "int is the default for counting and arithmetic, money is integers in minor units, and floats are approximate measurements compared with tolerance.",
      "A string is immutable UTF-8 bytes; text counting, slicing, and iteration go by runes, not bytes.",
      "Untyped constants are flexible and precise, and iota builds screaming-zero enums and bit flags for permissions.",
    ],
    glossary: [
      {
        term: "Zero Value",
        definition: {
          ar: "القيمة الافتراضية المحددة التي يُهيأ بها كل متغير تلقائيًا بحسب نوعه، فلا قيم عشوائية ولا تهيئة منسية.",
          en: "The defined default value every variable is automatically initialized with by type, so no garbage values and no forgotten initialization.",
        },
      },
      {
        term: "Rune",
        definition: {
          ar: "اسم بديل لـ`int32` يمثل نقطة ترميز يونيكود واحدة، وحدة التعامل الصحيحة مع الأحرف في النصوص متعددة اللغات.",
          en: "An alias for int32 representing one Unicode code point, the correct unit for character handling in multilingual text.",
        },
      },
      {
        term: "Byte",
        definition: {
          ar: "اسم بديل لـ`uint8` يمثل بايتًا خامًا واحدًا، وحدة بيانات الشبكات والملفات والترميز لا وحدة الأحرف البشرية.",
          en: "An alias for uint8 representing one raw byte, the unit of network, file, and encoding data, not of human characters.",
        },
      },
      {
        term: "Untyped Constant",
        definition: {
          ar: "ثابت بلا نوع ملتزم يحتفظ بدقة اعتباطية وقت الترجمة ويتكيف مع سياق استخدامه دون تحويل صريح.",
          en: "A constant with no committed type keeping arbitrary compile-time precision and adapting to its use context without explicit conversion.",
        },
      },
      {
        term: "iota",
        definition: {
          ar: "عدّاد داخل كتل `const` يولّد قيمًا متسلسلة أو قوى اثنين بالإزاحة، أساس التعدادات والأعلام البتّية في `Go`.",
          en: "A counter inside const blocks generating sequential values or powers of two by shifting, the foundation of Go enums and bit flags.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-types-variables-demo.js
// يحاكي قيم صفر ومعالجة نص byte مقابل rune وتحويلات
// صريحة وenums iota وأعلام بت.

// قيم صفر: كل متغير صالح من تصريح.
const zero = { count: 0, name: "", active: false, scores: null };
console.log("zero: count=" + zero.count + " name=\\"" + zero.name +
  "\\" active=" + zero.active + " scores=" + zero.scores);

// مال كوحدات صغرى صحيحة، أبدًا عائمات.
const priceMinor = 14950;
const quantity = 3;
console.log("total minor=" + priceMinor * quantity +
  " EGP=" + (priceMinor * quantity / 100).toFixed(2));

// فخ عائم يتجنبه مال صحيح.
console.log("0.1 + 0.2 === 0.3 is " + (0.1 + 0.2 === 0.3));

// نص عربي: بايتات مقابل runes.
const word = "سلام";
const byteCount = new TextEncoder().encode(word).length;
const runeCount = Array.from(word).length;
console.log("word bytes=" + byteCount + " runes=" + runeCount);
console.log("first two runes: " + Array.from(word).slice(0, 2).join(""));

// تحويلات فاقدة صريحة ظاهرة في كود Go.
console.log("int8(300)=" + ((300 + 128) % 256 - 128) + " int(9.99)=" + Math.trunc(9.99));

// enum iota بصفر صارخ، وأعلام بت.
const statusNames = ["unspecified", "pending", "paid", "shipped"];
console.log("zero status=" + statusNames[0] + " valid=false");
const PermRead = 1, PermWrite = 2, PermExecute = 4;
const perms = PermRead | PermWrite;
console.log("canRead=" + ((perms & PermRead) !== 0) +
  " canExecute=" + ((perms & PermExecute) !== 0));`,
    quiz: [
      {
        questionAr:
          "واجهة عربية تعرض أول عشرة «أحرف» من عنوان بـ`s[:10]` فتظهر رموز مشوهة في نهايته. ما السبب والإصلاح الصحيح؟",
        questionEn:
          "An Arabic interface shows the first ten 'characters' of a title with s[:10] and mangled symbols appear at its end. What is the cause and correct fix?",
        optionsAr: [
          "القصّ بالبايتات قطع حرفًا عربيًا من منتصفه؛ اقصص بالأحرف عبر `[]rune` أو فهارس `range`",
          "الخط العربي ناقص في المتصفح؛ غيّر خط العرض فقط",
          "السلسلة تحتاج تحويلًا إلى `[]byte` قبل القصّ دائمًا",
          "العربية لا تُخزن في سلاسل `Go` أصلًا وتحتاج نوعًا خاصًا",
        ],
        optionsEn: [
          "Byte slicing cut an Arabic letter in half; slice by runes via []rune or range indexes",
          "The Arabic font is missing in the browser; just change the display font",
          "The string always needs conversion to []byte before slicing",
          "Arabic cannot be stored in Go strings at all and needs a special type",
        ],
        answer: 0,
        explanationAr:
          "حرف عربي بايتان في `UTF-8`، فقصّ بايتي اعتباطي يفسد الترميز؛ التعامل النصي البشري كله بالأحرف لا بالبايتات.",
        explanationEn:
          "An Arabic letter is two UTF-8 bytes, so arbitrary byte slicing corrupts encoding; all human-text handling goes by runes, not bytes.",
      },
      {
        questionAr:
          "نظام فوترة يخزن المبالغ في `float64` فتظهر فروق قروش متكررة وتفشل مقارنات المساواة. ما التمثيل المهني الصحيح؟",
        questionEn:
          "A billing system stores amounts in float64, so repeated piaster differences appear and equality comparisons fail. What is the correct professional representation?",
        optionsAr: [
          "`float32`؛ دقة أقل تعني فروقًا أقل ظهورًا",
          "سلسلة نصية للمبلغ تُحلل عند كل عملية حسابية",
          "عدد صحيح `int64` بوحدات صغرى كالقروش، والعرض يقسم على مئة",
          "عشرية مع تقريب بعد كل عملية ومقارنة مساواة مباشرة",
        ],
        optionsEn: [
          "float32; lower precision means less visible differences",
          "A text string for the amount parsed at every arithmetic operation",
          "An int64 integer in minor units such as piasters, with display dividing by a hundred",
          "Floats with rounding after every operation and direct equality comparison",
        ],
        answer: 2,
        explanationAr:
          "العشرية الثنائية تقريبية بطبيعتها ولا تمثل القروش بدقة؛ الأعداد الصحيحة بالوحدات الصغرى دقيقة تمامًا في الجمع والطرح والمقارنة.",
        explanationEn:
          "Binary floating point is inherently approximate and cannot represent piasters exactly; integers in minor units are perfectly exact in addition, subtraction, and comparison.",
      },
      {
        questionAr:
          "تركيب جديد أُعلن دون تهيئة فعمل فورًا بحقول صفرية متوقعة، بينما زميل قادم من `C` توقع قيمًا عشوائية. ما قاعدة `Go` هنا ودلالتها التصميمية؟",
        questionEn:
          "A newly declared struct worked immediately with predictable zero fields, while a colleague from C expected garbage values. What is Go's rule here and its design implication?",
        optionsAr: [
          "المترجم يملأ الذاكرة عشوائيًا لكن بذرة ثابتة قابلة للتكرار",
          "الحقول الصفرية صدفة لأن الذاكرة كانت فارغة هذه المرة",
          "يجب دائمًا كتابة منشئ يهيئ كل حقل قبل أي استخدام",
          "كل متغير يُهيأ بقيمته الصفرية المحددة لنوعه، فصمم أنواعك لتكون قيمتها الصفرية مفيدة بلا منشئ",
        ],
        optionsEn: [
          "The compiler fills memory randomly but with a fixed reproducible seed",
          "Zero fields are coincidence because memory happened to be empty this time",
          "You must always write a constructor initializing every field before any use",
          "Every variable is initialized with its type's defined zero value, so design your types for a useful zero value with no constructor",
        ],
        answer: 3,
        explanationAr:
          "القيم الصفرية عقد لغوي لا صدفة ذاكرة، واستثمارها تصميميًا يلغي المنشئات الإلزامية وفئة أخطاء التهيئة المنسية كلها.",
        explanationEn:
          "Zero values are a language contract, not a memory coincidence, and investing in them by design eliminates mandatory constructors and the whole forgotten-initialization bug class.",
      },
      {
        questionAr:
          "تعداد حالة طلب يبدأ بـ`StatusPending = iota` فتظهر طلبات غير مهيأة وكأنها «قيد الانتظار» وتمر إلى الإنتاج بصمت. ما الإصلاح المهني؟",
        questionEn:
          "An order-status enum starts with StatusPending = iota, so uninitialized orders appear as 'pending' and silently reach production. What is the professional fix?",
        optionsAr: [
          "إضافة تعليق تحذيري فوق التعداد يطلب الحذر في التهيئة",
          "بدء التعداد بحالة صفرية «غير محددة» غير صالحة مع دالة `Valid` ترفضها عند الحدود",
          "جعل الحالة الأولى «ملغاة» بدل «قيد الانتظار» لتقليل الضرر",
          "تحويل التعداد إلى سلاسل نصية حرة بلا تحقق",
        ],
        optionsEn: [
          "Adding a warning comment above the enum asking for initialization care",
          "Starting the enum with an invalid 'unspecified' zero state plus a Valid method rejecting it at boundaries",
          "Making the first state 'cancelled' instead of 'pending' to reduce harm",
          "Converting the enum to free-form text strings with no validation",
        ],
        answer: 1,
        explanationAr:
          "القيمة الصفرية يجب أن تصرخ لا أن تتخفى كحالة صالحة؛ حالة غير محددة مع تحقق عند الحدود تكشف نسيان التهيئة فورًا.",
        explanationEn:
          "The zero value should scream, not masquerade as a valid state; an unspecified state with boundary validation exposes forgotten initialization immediately.",
      },
    ],
  },
];
