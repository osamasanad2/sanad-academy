import type { CourseLesson } from "@/data/course-types";

export const rustUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "rust-mental-model",
    titleAr:
      "البداية الجامعية في Rust: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn:
      "University start in Rust: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "يبدأ الدرس بداية جامعية: أساسيات البرمجة، ثم تثبيت اللغة والمحرر، ثم أول كود Hello World، ثم المتغيرات وأنواعها بالتفصيل، قبل أي موضوع متقدم. مدخل دورة `Rust` في مجال لغات البرمجة، لمسارات الأنظمة والأدوات عالية الأداء وواجهات سطر الأوامر و`WebAssembly` والبنية التحتية الحساسة للأمان. وعد `Rust` المركزي جريء: أداء `C` و`C++` وتحكمهما بالذاكرة، دون أخطاء الذاكرة التي تسبب أغلب الثغرات الأمنية الخطيرة، ودون جامع قمامة (`GC`) يوقف البرنامج. الثمن أن المترجم يفرض نموذج ملكية (`Ownership`) صارمًا تتعلمه في هذه الوحدة، فيرفض وقت الترجمة برامج كانت ستعمل — أو تنهار — في لغات أخرى. من جاء من `Go` أو `C#` سيجد أنواعًا صارمة وتعدادات غنية ومعالجة أخطاء بقيم، لكن بلا جامع وبلا قيم خالية (`null`) وبلا استثناءات. نبني هنا النموذج الذهني: لماذا وُجدت اللغة، وكيف تتحقق السلامة بلا كلفة وقت تشغيل (`Zero-Cost Abstractions`)، وأين تتفوق وأين تدفع الثمن، بمقارنة صادقة مع `Go` و`C++`.",
    summaryEn:
      "Starts university-style: programming basics, installing the language and editor, your first Hello World, then variables and their types in detail, before any advanced topic. The entry to the Rust course in the programming-languages domain, serving systems, high-performance tools, command-line interfaces, WebAssembly, and security-sensitive infrastructure. Rust's central promise is bold: the performance and memory control of C and C++, without the memory errors behind most serious security vulnerabilities, and without a garbage collector (GC) pausing the program. The price is a strict ownership model enforced by the compiler, learned in this unit, which rejects at compile time programs that would run—or crash—in other languages. Coming from Go or C# you will find strict types, rich enums, and error values, but no GC, no null, and no exceptions. Here we build the mental model: why the language exists, how safety is achieved with zero-cost abstractions, and where it wins and where it charges, with an honest comparison to Go and C++.",
    duration: "130 دقيقة",
    source: "https://doc.rust-lang.org/book/",
    prerequisitesAr: [
      "مجال اللغات؛ نبدأ من الصفر تمامًا: لا خبرة برمجة سابقة ولا خبرة `Rust` أو أنظمة منخفضة المستوى إطلاقًا، ومن لديه أساسيات سابقة سيتقدم أسرع فقط.",
      "راحة مع الطرفية (`Terminal`) وقراءة رسائل خطأ طويلة؛ رسائل مترجم `Rust` تعليمية بامتياز وسنقرؤها معًا طوال الدورة.",
      "استعداد ذهني لمنحنى تعلم أشد في البداية: الملكية والاستعارة (`Borrowing`) مفهومان جديدان حتى على المبرمجين المتمرسين، وبعد إتقانهما تصبح بقية اللغة أيسر بكثير.",
    ],
    prerequisitesEn: [
      "The languages domain; we start from absolute zero: no prior programming and no Rust or low-level systems experience at all; prior basics only make you faster.",
      "Terminal comfort and reading long error messages; Rust compiler messages are famously educational and we will read them together throughout.",
      "Mental readiness for a steeper initial learning curve: ownership and borrowing are new even to seasoned programmers, and after mastering them the rest of the language gets much easier.",
    ],
    objectivesAr: [
      "شرح وعد `Rust`: سلامة ذاكرة وخيوط مضمونة وقت الترجمة، بلا جامع قمامة وبلا كلفة وقت تشغيل.",
      "تتبّع رحلة الكود من المصدر عبر `rustc` و`LLVM` إلى ثنائي أصلي، ودور `Cargo` في البناء والاعتماديات.",
      "التمييز بين أخطاء الذاكرة التي تمنعها اللغة — استخدام بعد تحرير وتجاوز حدود وسباقات بيانات — وما لا تمنعه كأخطاء المنطق.",
      "شرح فكرة التجريدات صفرية الكلفة (`Zero-Cost Abstractions`) بمثال المكرِّرات (`Iterators`) التي تُترجم إلى حلقات مكافئة يدويًا.",
      "مقارنة صادقة مع `Go` و`C++`: أين تتفوق `Rust` في الأمان والأداء، وأين تتفوق غيرها في سرعة التطوير أو النظام البيئي.",
    ],
    objectivesEn: [
      "Explain Rust's promise: memory and thread safety guaranteed at compile time, with no garbage collector and no runtime cost.",
      "Trace code from source through rustc and LLVM to a native binary, and Cargo's role in builds and dependencies.",
      "Distinguish the memory errors the language prevents—use-after-free, buffer overflows, data races—from what it does not, such as logic bugs.",
      "Explain zero-cost abstractions using iterators that compile to hand-written-loop equivalents.",
      "Compare honestly with Go and C++: where Rust leads in safety and performance, and where others lead in development speed or ecosystem.",
    ],
    explanationAr: [
      "وُلدت `Rust` في موزيلا عام 2010 من سؤال مؤلم: لماذا ما زالت أخطاء الذاكرة — استخدام بعد تحرير (`Use-After-Free`)، وتجاوز حدود المخزن (`Buffer Overflow`)، وإلغاء مرجع خالٍ — تسبب النسبة الأكبر من الثغرات الأمنية الخطيرة في المتصفحات وأنظمة التشغيل بعد عقود من الخبرة؟ إجابة `C` و`C++` كانت «كن حذرًا»، وإجابة `Java` و`Go` كانت جامع قمامة وآلة أو وقت تشغيل يدير الذاكرة بكلفة أداء وتوقفات. أرادت `Rust` الطريق الثالث: ضمانات السلامة نفسها تقريبًا، لكن **وقت الترجمة**، بتحليل ثابت يفهم من يملك كل قيمة ومتى تموت، فلا جامع ولا توقفات ولا كلفة وقت تشغيل، وأداء ينافس `C`. لهذا تبنتها شركات البنية التحتية في مكونات حساسة: نواة لينكس وويندوز، وخدمات أمازون ومايكروسوفت وجوجل، وأدوات يومية كـ`ripgrep` و`fd`.",
      "الآلية اسمها الملكية (`Ownership`): لكل قيمة مالك واحد، وحين يخرج المالك عن النطاق تُحرَّر القيمة تلقائيًا وحتميًا — لا جامع يقرر لاحقًا، ولا تحرير يدوي تنساه أو تكرره. الاستعارة (`Borrowing`) تسمح بإقراض مرجع مؤقتًا بقواعد صارمة: قرّاء كثيرون أو كاتب واحد، لا الاثنان معًا، فيستحيل سباق البيانات (`Data Race`) في الكود الآمن. وفاحص الاستعارة (`Borrow Checker`) هو من يفرض هذا كله وقت الترجمة؛ رفضه لبرنامجك ليس عداءً بل إثبات أن البرنامج كان سيحتوي خطأ ذاكرة أو سباقًا في لغة أخرى. منحنى التعلم الحاد في الأسابيع الأولى هو ثمن نقل أخطاء كانت تظهر في الإنتاج إلى رسائل مترجم تظهر على جهازك.",
      "«تجريدات صفرية الكلفة» (`Zero-Cost Abstractions`) تعني أن الكود التعبيري عالي المستوى — مكرِّرات وسلاسل دوال وإغلاقات (`Closures`) وعموميات (`Generics`) — يُترجم إلى كود آلة مكافئ لما كنت ستكتبه يدويًا بحلقات ومؤشرات، بلا تخصيصات خفية ولا استدعاءات افتراضية مفروضة. لا وقت تشغيل ضخم داخل الثنائي: برنامجك والمكتبة القياسية فقط، فيقلع فورًا ويعمل في أنظمة مضمنة (`Embedded`) و`WebAssembly` حيث لا مكان لجامع أو آلة افتراضية. المقايضة أن الترجمة أبطأ من `Go` بكثير — التحليل العميق والتحسين عبر `LLVM` يكلفان وقتًا — وأن بعض الأنماط السهلة في لغات مدارة، كالرسوم البيانية ذات المراجع المتبادلة، تحتاج تصميمًا واعيًا بمؤشرات ذكية ستتعلمها في الوحدة الثالثة.",
      "المقارنة الصادقة: أمام `Go` تتفوق `Rust` في الأداء الأقصى والتحكم بالذاكرة وضمانات الأمان وغياب توقفات الجامع، وتتفوق `Go` في سرعة التطوير ومنحنى التعلم وسرعة الترجمة وإنتاجية الفرق اليومية. أمام `C++` تتفوق `Rust` في سلامة الذاكرة الافتراضية وأدوات موحدة (`Cargo`) ومعالجة أخطاء منضبطة، وتتفوق `C++` في مكتبات عقود متراكمة ومجالات كالألعاب حيث النظام البيئي أعمق. وأمام `C#` و`Java` لا منافسة مباشرة غالبًا: تلك لغات أعمال وتطبيقات مدارة، و`Rust` لغة أنظمة وأدوات ومكونات حساسة للأداء أو الأمان. خلاصة مهنية: اختر `Rust` حين يكون الأداء أو الأمان أو غياب وقت التشغيل قيدًا حاكمًا — أدوات سطر أوامر، خدمات شبكية عالية الحمل، `WASM`، أنظمة مضمنة — واختر غيرها حين تكون سرعة التسليم هي القيد. موقعها بعد `Go` في المسار يعني أنك تضيف أداة التحكم والأمان القصوى إلى ترسانتك.",
    ],
    explanationEn: [
      "Rust was born at Mozilla in 2010 from a painful question: why do memory errors—use-after-free, buffer overflows, null dereferences—still cause the largest share of serious security vulnerabilities in browsers and operating systems after decades of experience? C and C++ answered 'be careful'; Java and Go answered with a garbage collector and a runtime managing memory at a performance and pause cost. Rust wanted a third way: nearly the same safety guarantees, but **at compile time**, through static analysis that understands who owns each value and when it dies—no GC, no pauses, no runtime cost, and performance rivaling C. That is why infrastructure companies adopted it in sensitive components: the Linux and Windows kernels, Amazon, Microsoft, and Google services, and everyday tools like ripgrep and fd.",
      "The mechanism is called ownership: every value has exactly one owner, and when the owner goes out of scope the value is freed automatically and deterministically—no collector deciding later, no manual free to forget or double. Borrowing lends a temporary reference under strict rules: many readers or one writer, never both, making data races impossible in safe code. The borrow checker enforces all of this at compile time; its rejection of your program is not hostility but proof the program would have contained a memory bug or race in another language. The steep learning curve of the first weeks is the price of moving bugs that used to appear in production into compiler messages on your machine.",
      "'Zero-cost abstractions' means expressive high-level code—iterators, method chains, closures, and generics—compiles to machine code equivalent to hand-written loops and pointers, with no hidden allocations or forced virtual calls. There is no large runtime inside the binary: just your program and the standard library, so it starts instantly and runs in embedded systems and WebAssembly where there is no room for a GC or virtual machine. The trade-off is compilation far slower than Go—deep analysis and LLVM optimization cost time—and some patterns easy in managed languages, like graphs with mutual references, need deliberate design with smart pointers you will learn in unit three.",
      "The honest comparison: against Go, Rust leads in peak performance, memory control, safety guarantees, and no GC pauses, while Go leads in development speed, learning curve, compile speed, and daily team productivity. Against C++, Rust leads in default memory safety, unified tooling (Cargo), and disciplined error handling, while C++ leads in decades of accumulated libraries and fields like games where its ecosystem is deeper. Against C# and Java there is usually no direct contest: those are managed business and application languages, while Rust is for systems, tools, and performance- or security-critical components. The professional conclusion: choose Rust when performance, safety, or no runtime is the governing constraint—command-line tools, high-load network services, WASM, embedded—and choose something else when delivery speed governs. Its placement after Go in the path means you add the maximum-control, maximum-safety tool to your arsenal.",
    ],
    sections: [
      {
        title: {
          ar: "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل Rust",
          en: "University start 1: what programming is, before Rust",
        },
        paragraphs: {
          ar: [
            "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
            "لغة البرمجة (Rust هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها.",
          ],
          en: [
            "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
            "A programming language (Rust here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 2: تثبيت Rust والمحرر خطوة بخطوة",
          en: "University start 2: install Rust and the editor",
        },
        paragraphs: {
          ar: [
            "ثبّت Rust عبر rustup من rustup.rs، ثم تحقق بـ rustc --version وcargo --version. أنشئ مشروعًا بـ cargo new hello. ثبّت VS Code مع إضافة rust-analyzer.",
            "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم.",
          ],
          en: [
            "Install Rust via rustup from rustup.rs, check rustc --version and cargo --version, create a project with cargo new hello, and install VS Code with rust-analyzer.",
            "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 3: أول كود Hello World في Rust",
          en: "University start 3: your first Hello World in Rust",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه src/main.rs واكتب الكود التالي كما هو، ثم شغّله بالأمر: cargo run. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود.",
          ],
          en: [
            "Create a file named src/main.rs, write this code exactly, then run: cargo run. Seeing Hello, World! means your first program works — the traditional university starting point.",
          ],
        },
        code: {
          language: "rust",
          snippet: 'fn main() {\n    println!("Hello, World!");\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) fn main() تعرّف دالة البدء. (2) println! تطبع النص وتنتقل لسطر جديد، وعلامة ! تعني أنها ماكرو (أداة تولّد كودًا) لا دالة عادية. الفاصلة المنقوطة تنهي الجملة.",
            en: "Line by line: fn main defines the entry function, println! prints with a new line (the ! marks a macro), and the semicolon ends the statement.",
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
            "أنواع Rust الأساسية: &str وString للنص، i32 للعدد الصحيح، f64 للعشري، وbool للمنطقي. الاستنتاج يغنيك عن كتابة النوع غالبًا، لكن يمكنك كتابته: let age: i32 = 20.",
            "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك.",
          ],
          en: [
            "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
            "Core Rust types: &str/String for text, i32 for integers, f64 for decimals, and bool. Inference usually suffices; annotations look like let age: i32 = 20.",
            "Try it: change the name and age below and run again, then put a number in quotes and notice the difference.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'let name = "سارة";\nlet age = 20;\nlet is_student = true;\nprintln!("{} {} {}", name, age, is_student);',
          explanation: {
            ar: "شرح سطرًا سطرًا: let تنشئ متغيرًا، وRust تستنتج النوع من القيمة. المتغيرات ثابتة افتراضيًا؛ أضف mut بعد let إذا أردت تغيير القيمة لاحقًا. {} في النص أماكن تُملأ بالقيم بالترتيب.",
            en: "let creates a variable and Rust infers its type. Variables are immutable by default; add mut to allow changes. {} placeholders are filled in order.",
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
          ar: "الملكية بيدك: قيمة واحدة ومالك واحد وتحرير حتمي",
          en: "Ownership in your hands: one value, one owner, deterministic freeing",
        },
        paragraphs: {
          ar: [
            "انظر إلى شكل `Rust` النموذجي: سلسلة نصية على الكومة (`String`) يملكها متغير، ودالة تستعيرها بمرجع `&` فتقرؤها دون امتلاك، ثم يبقى المالك صالحًا بعد الاستدعاء. لو مررت القيمة نفسها دون `&` لانتقلت الملكية (`Move`) وأصبح المتغير الأصلي غير صالح، ورفض المترجم أي استخدام لاحق له. هذا هو قلب اللغة كله في مثال واحد: لا نسخ خفي، ولا تحرير مزدوج، ولا مرجع معلّق (`Dangling Reference`)، لأن المترجم يتتبع الملكية ساكنًا.",
            "وحين يخرج المالك عن النطاق تُستدعى دالة التدمير (`Drop`) حتميًا في تلك اللحظة بالضبط، فتُغلق الملفات وتُحرَّر الذاكرة وتُفك الأقفال بترتيب متوقع — كما في نمط `RAII` في `C++` لكن مضمونًا بلا استثناءات تقفز فوقه. لا تنتظر جامعًا ولا تستدعي تحريرًا يدويًا؛ النطاق نفسه هو مدير الموارد. هذه الحتمية تجعل `Rust` مناسبة لأنظمة الزمن الحقيقي والمضمنة حيث توقيت التحرير جزء من الصحة.",
          ],
          en: [
            "Look at Rust's typical shape: a heap string (String) owned by a variable, and a function borrowing it with & to read it without owning, after which the owner remains valid. Passing the value itself without & would move ownership and invalidate the original variable, and the compiler would reject any later use. This is the heart of the whole language in one example: no hidden copies, no double free, no dangling reference, because the compiler tracks ownership statically.",
            "When the owner leaves scope, its destructor (Drop) runs deterministically at exactly that moment, closing files, freeing memory, and releasing locks in predictable order—like C++ RAII but guaranteed with no exceptions jumping over it. You neither wait for a collector nor call free manually; scope itself is the resource manager. This determinism suits real-time and embedded systems where freeing timing is part of correctness.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn greet(name: &str) -> String {\n    format!("hello, {name}")\n}\n\nfn main() {\n    let owner = String::from("Sara"); // مالك يملك سلسلة heap\n    let message = greet(&owner);      // استعارة: اقرأ دون أخذ ملكية\n    println!("{message}");\n    println!("owner still valid: {owner}"); // استعارة انتهت، مالك قابل استخدام\n\n    let moved = owner; // ownership moves; `owner` is now invalid\n    println!("moved owner: {moved}");\n    // println!("{owner}"); // خطأ ترجمة: استعارة قيمة منقولة\n}',
          explanation: {
            ar: "استعارة بمرجع تبقي المالك صالحًا، والنقل ينقل الملكية ويبطل الأصل؛ المترجم يمنع أي استخدام بعد النقل وقت الترجمة.",
            en: "Borrowing by reference keeps the owner valid, while a move transfers ownership and invalidates the original; the compiler forbids any use after move at compile time.",
          },
          expectedOutput:
            "hello, Sara\nowner still valid: Sara\nmoved owner: Sara",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رفض المترجم معلومة لا إهانة",
            en: "Note: a compiler rejection is information, not an insult",
          },
          body: {
            ar: "رسائل فاحص الاستعارة تشرح أي قيمة نُقلت أو استُعيرت وأين ولماذا، وتقترح إصلاحًا غالبًا. اقرأها كاملة قبل تغيير الكود؛ التخمين العشوائي وإضافة `clone()` في كل مكان يهزمان غرض اللغة ويخفيان أخطاء تصميم.",
            en: "Borrow-checker messages explain which value was moved or borrowed, where, and why, and usually suggest a fix. Read them fully before changing code; random guessing and sprinkling clone() everywhere defeat the language's purpose and hide design bugs.",
          },
        },
      },
      {
        title: {
          ar: "من المصدر إلى ثنائي أصلي: `rustc` و`LLVM` و`Cargo`",
          en: "From source to native binary: rustc, LLVM, and Cargo",
        },
        paragraphs: {
          ar: [
            "رحلة الكود: `rustc` يحلل الملكية والأنواع والعمر (`Lifetimes`)، ثم يولّد كودًا وسيطًا تحسّنه `LLVM` إلى كود آلة أصلي، فيخرج ثنائي واحد بلا آلة افتراضية ولا جامع ولا وقت تشغيل ضخم. `Cargo` هو مدير الحزم وأداة البناء الموحدة: يبني ويشغّل ويختبر ويدير الاعتماديات من سجل `crates.io` ويوثق، بأوامر موحدة يعرفها كل مطور `Rust`. هذه الوحدة في الأدوات — بعكس تشتت `C++` التاريخي — من أكبر مزايا النظام البيئي العملية.",
            "الثمن المعلن: الترجمة بطيئة نسبيًا، خاصة بوضع الإصدار (`--release`) مع التحسين الكامل، فمشاريع كبيرة قد تبنى دقائق لا ثواني `Go`. التخفيف عملي: البناء التزايدي، وفصل المكتبات، و`cargo check` للتحقق السريع دون توليد كود. وفي المقابل تحصل على ثنائي سريع الإقلاع صغير البصمة يعمل في حاويات فارغة وأنظمة مضمنة ومتصفحات عبر `WebAssembly`. الجدول التالي يلخص قرارات النموذج الذهني اليومية ومتى تختار `Rust` ومتى تختار غيرها بصدق.",
          ],
          en: [
            "The code journey: rustc analyzes ownership, types, and lifetimes, then generates intermediate code that LLVM optimizes into native machine code, producing one binary with no virtual machine, no GC, and no large runtime. Cargo is the unified package manager and build tool: it builds, runs, tests, manages dependencies from the crates.io registry, and documents, with uniform commands every Rust developer knows. This tooling unity—unlike C++'s historical fragmentation—is among the ecosystem's biggest practical advantages.",
            "The declared price: compilation is relatively slow, especially in release mode with full optimization, so large projects may build in minutes, not Go's seconds. Mitigation is practical: incremental builds, split libraries, and cargo check for fast verification without code generation. In return you get a fast-starting, small-footprint binary running in empty containers, embedded systems, and browsers via WebAssembly. The table below summarizes daily mental-model decisions and when to choose Rust versus something else, honestly.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // تجريد صفر كلفة: سلسلة مكرر هذه تترجم لحلقة محكمة,\n    // بلا مجموعات وسيطة وبلا إرسال تشغيل.\n    let total: i64 = (1..=1_000_000i64)\n        .filter(|n| n % 2 == 0)\n        .map(|n| n * n)\n        .sum();\n    println!("sum of even squares 1..=1_000_000 = {total}");\n\n    // إسقاط حتمي: موارد تُحرر تمامًا عند خروج نطاق.\n    {\n        let buffer = vec![0u8; 1024 * 1024];\n        println!("buffer alive: {} bytes", buffer.len());\n    } // مخزن حُرر هنا، حتميًا، بلا GC معني\n    println!("buffer freed at scope exit");\n}',
          explanation: {
            ar: "سلسلة مكرِّرات تعبيرية تُترجم إلى حلقة محكمة بلا مجموعات وسيطة، وتحرير حتمي عند خروج النطاق بلا جامع قمامة.",
            en: "An expressive iterator chain compiles to a tight loop with no intermediate collections, and freeing is deterministic at scope exit with no garbage collector.",
          },
          expectedOutput:
            "sum of even squares 1..=1_000_000 = 166667166667000000\nbuffer alive: 1048576 bytes\nbuffer freed at scope exit",
        },
        table: {
          title: {
            ar: "جدول قرار: متى تختار `Rust` ومتى تختار غيرها؟",
            en: "Decision table: when to choose Rust and when something else",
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
                "أداة سطر أوامر أو نظام حساس للأداء والأمان",
                "`Rust`",
                "ثنائي أصلي سريع وسلامة ذاكرة مضمونة بلا جامع",
                "الاختيار الطبيعي؛ على خطى `ripgrep` وأدوات البنية التحتية",
              ],
              cellsEn: [
                "Command-line tool or performance/security-critical system",
                "Rust",
                "Fast native binary and guaranteed memory safety with no GC",
                "The natural choice; in the footsteps of ripgrep and infrastructure tools",
              ],
            },
            {
              cellsAr: [
                "خدمة خلفية عادية وفريق يحتاج سرعة تسليم",
                "`Go` أو `C#`",
                "منحنى تعلم ألطف وترجمة أسرع وإنتاجية يومية أعلى",
                "لا تدفع ثمن الملكية إن لم يكن الأداء أو الأمان قيدًا حاكمًا",
              ],
              cellsEn: [
                "Ordinary backend service, team needs delivery speed",
                "Go or C#",
                "Gentler learning curve, faster compilation, higher daily productivity",
                "Do not pay ownership's price if performance or safety is not governing",
              ],
            },
            {
              cellsAr: [
                "مكون متصفح عالي الأداء أو حسابي ثقيل",
                "`Rust` + `WebAssembly`",
                "أداء قريب من الأصلي داخل المتصفح بلا جامع",
                "ترجم إلى `WASM` وشارك المنطق مع الخادم",
              ],
              cellsEn: [
                "High-performance or compute-heavy browser component",
                "Rust + WebAssembly",
                "Near-native performance in the browser with no GC",
                "Compile to WASM and share logic with the server",
              ],
            },
            {
              cellsAr: [
                "نظام مضمن أو زمن حقيقي صارم",
                "`Rust`",
                "لا جامع ولا توقفات وتحرير حتمي وتحكم كامل",
                "استخدم `no_std` عند الحاجة وادفع كلفة التعلم بوعي",
              ],
              cellsEn: [
                "Embedded or strict real-time system",
                "Rust",
                "No GC, no pauses, deterministic freeing, full control",
                "Use no_std when needed and pay the learning cost deliberately",
              ],
            },
            {
              cellsAr: [
                "لعبة بمحرك ومكتبات عقود متراكمة",
                "`C++` غالبًا",
                "نظام بيئي أعمق في هذا المجال تحديدًا",
                "اختر عمق النظام البيئي على حداثة اللغة حين يحسم",
              ],
              cellsEn: [
                "Game with decades of engine libraries",
                "Usually C++",
                "A deeper ecosystem in this specific field",
                "Choose ecosystem depth over language modernity when it decides",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: السلامة لا تعني غياب أخطاء المنطق",
            en: "Warning: safety does not mean no logic bugs",
          },
          body: {
            ar: "`Rust` تمنع أخطاء الذاكرة وسباقات البيانات في الكود الآمن، لكنها لا تمنع خوارزمية خاطئة أو تجاوزًا حسابيًا في وضع التطوير أو `panic` من فهرس خارج الحدود. الأمان أساس قوي لا بديل عن الاختبار والتفكير.",
            en: "Rust prevents memory errors and data races in safe code, but not a wrong algorithm, arithmetic overflow in debug builds, or a panic from an out-of-bounds index. Safety is a strong foundation, not a substitute for testing and thinking.",
          },
        },
      },
      {
        title: {
          ar: "ما الذي يختفي من عالمك السابق: لا `null` ولا استثناءات ولا جامع",
          en: "What disappears from your previous world: no null, no exceptions, no GC",
        },
        paragraphs: {
          ar: [
            "ثلاثة غيابات تغيّر طريقة تفكيرك: لا قيم خالية (`null`) بل `Option<T>` يجبرك على معالجة الغياب، ولا استثناءات بل `Result<T, E>` يجعل الفشل جزءًا من التوقيع، ولا جامع بل ملكية تحدد موت كل قيمة. هذه ليست نقصًا بل نقل للقرارات من وقت التشغيل المفاجئ إلى وقت الترجمة المعلن: كل غياب وكل فشل وكل تحرير مرئي في الكود والأنواع. ثمنه كود أكثر صراحة في البداية، ومكسبه أن فئات كاملة من انهيارات الإنتاج تصبح مستحيلة التمثيل أصلًا.",
            "وفي المقابل تحصل على تعدادات (`Enums`) غنية تحمل بيانات، ومطابقة أنماط (`Pattern Matching`) شاملة يتحقق المترجم من اكتمالها، وسمات (`Traits`) للتجريد بلا وراثة، ونظام أنواع يعبّر عن قواعد المجال بحيث تصبح الحالات غير الصالحة غير قابلة للتمثيل. هذه الأدوات — لا الأداء وحده — هي ما يجعل كثيرين يبقون في `Rust` حتى لمشاريع لا تحتاج أقصى أداء: المترجم يصبح شريك مراجعة لا يكل. الوحدات التالية تبني هذا كله طبقة طبقة، من الملكية إلى التزامن الآمن إلى مشروع ختامي إنتاجي.",
          ],
          en: [
            "Three absences change how you think: no null but Option<T> forcing you to handle absence, no exceptions but Result<T, E> making failure part of the signature, and no GC but ownership deciding every value's death. These are not deficiencies but a move of decisions from surprising runtime to declared compile time: every absence, failure, and freeing is visible in code and types. The price is more explicit code at first; the gain is whole classes of production crashes becoming unrepresentable.",
            "In exchange you get rich enums carrying data, exhaustive pattern matching the compiler verifies for completeness, traits for abstraction without inheritance, and a type system expressing domain rules so invalid states become unrepresentable. These tools—not performance alone—are why many stay with Rust even for projects not needing peak performance: the compiler becomes a tireless review partner. The following units build all of this layer by layer, from ownership to safe concurrency to a production capstone.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn find_user(id: u32) -> Option<&\'static str> {\n    match id {\n        1 => Some("Sara"),\n        2 => Some("Omar"),\n        _ => None, // غياب قيمة يجب تعالجها، أبدًا null\n    }\n}\n\nfn parse_port(text: &str) -> Result<u16, String> {\n    let port: u16 = text.parse().map_err(|_| format!("not a number: {text}"))?;\n    if port == 0 {\n        return Err("port must not be zero".to_string());\n    }\n    Ok(port)\n}\n\nfn main() {\n    for id in [1, 99] {\n        match find_user(id) {\n            Some(name) => println!("id={id} name={name}"),\n            None => println!("id={id} not found"),\n        }\n    }\n    for text in ["8080", "0", "abc"] {\n        match parse_port(text) {\n            Ok(port) => println!("port ok: {port}"),\n            Err(e) => println!("port error: {e}"),\n        }\n    }\n}',
          explanation: {
            ar: "الغياب قيمة `Option` والفشل قيمة `Result`، وكلاهما يُعالج صراحة بمطابقة أنماط شاملة بلا `null` ولا استثناءات.",
            en: "Absence is an Option value and failure a Result value, both handled explicitly with exhaustive pattern matching—no null, no exceptions.",
          },
          expectedOutput:
            "id=1 name=Sara\nid=99 not found\nport ok: 8080\nport error: port must not be zero\nport error: not a number: abc",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صارع فاحص الاستعارة في مشاريع صغيرة أولًا",
            en: "Tip: wrestle the borrow checker in small projects first",
          },
          body: {
            ar: "أول أسبوعين هما الأصعب على الجميع تقريبًا، بمن فيهم مبرمجو أنظمة متمرسون. ابنِ أدوات صغيرة كاملة — محلل نصوص، أداة ملفات — بدل قراءة نظرية طويلة؛ الملكية تُتعلم باليد لا بالعين، وبعدها تتسارع كل الدروس التالية.",
            en: "The first two weeks are the hardest for almost everyone, including seasoned systems programmers. Build small complete tools—a text analyzer, a file utility—instead of long theory reading; ownership is learned by hand, not by eye, and afterwards every later lesson accelerates.",
          },
        },
      },
      {
        "title": {
          "ar": "المراجع وإصدار المنهج: أين ترجع كمهندس محترف",
          "en": "References and curriculum version: where to look things up like a professional"
        },
        "paragraphs": {
          "ar": [
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين يختلف سلوك أداة عما تتوقع، فالتوثيق الرسمي هو الحكم الأول قبل أي منتدى. والجدول التالي يجمع مرجع الكورس الأساسي وقراءة إضافية للمتقدمين والإصدار الذي يستهدفه المنهج، حتى تعرف حدود ما تتعلمه ومتى تحتاج تحديثًا.",
            "رسائل خطأ مترجم Rust جزء من التوثيق: اقرأها كاملة فهي غالبًا تقترح الإصلاح بنفسها."
          ],
          "en": [
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a tool behaves unexpectedly, official documentation is the first judge before any forum. The table below gathers the course's primary reference, further reading for advanced learners, and the version this curriculum targets, so you know the boundaries of what you are learning and when you need an update.",
            "Rust compiler error messages are part of the documentation: read them fully, as they often suggest the fix themselves."
          ]
        },
        "table": {
          "title": {
            "ar": "مراجع الكورس وإصداره المستهدف",
            "en": "Course references and target version"
          },
          "headers": {
            "ar": [
              "البند",
              "التفاصيل"
            ],
            "en": [
              "Item",
              "Details"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "المرجع الأساسي الرسمي",
                "كتاب The Rust Programming Language الرسمي، وكل درس مرتبط بفصله المباشر"
              ],
              "cellsEn": [
                "Primary official reference",
                "The official Rust Programming Language book, each lesson linked to its direct chapter"
              ]
            },
            {
              "cellsAr": [
                "قراءة إضافية للمتقدمين",
                "مرجع اللغة The Rust Reference ووثائق المكتبة القياسية على doc.rust-lang.org"
              ],
              "cellsEn": [
                "Further reading",
                "The Rust Reference and standard library documentation at doc.rust-lang.org"
              ]
            },
            {
              "cellsAr": [
                "الإصدار المستهدف",
                "إصدار اللغة Edition 2021 وما بعدها؛ أمثلة الكورس تعمل على قناة stable الحديثة"
              ],
              "cellsEn": [
                "Target version",
                "Language Edition 2021 and later; course examples run on a current stable toolchain"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: توقّع إنتاجية `Go` أو `C#` من الأسبوع الأول",
          en: "Pitfall: expecting Go or C# productivity from week one",
        },
        body: {
          ar: "منحنى `Rust` الأول حاد بصدق: الملكية والعمر والسمات مفاهيم متراكبة. خطط لأسابيع تعلم حقيقية بمشاريع صغيرة، ولا تحكم على اللغة من أول صراع مع فاحص الاستعارة؛ الإنتاجية تأتي بعد استيعاب النموذج لا قبله.",
          en: "Rust's initial curve is honestly steep: ownership, lifetimes, and traits are layered concepts. Plan real learning weeks with small projects, and do not judge the language by your first borrow-checker fight; productivity comes after internalizing the model, not before.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ظن أن «آمن» يعني تجاهل المدخلات والحدود",
          en: "Security pitfall: assuming 'safe' means ignoring inputs and bounds",
        },
        body: {
          ar: "سلامة الذاكرة لا تتحقق من صلاحية مدخلات المستخدم ولا تمنع حقنًا أو إساءة منطق أو استنفاد موارد بتخصيصات ضخمة من بيانات غير موثوقة. تحقق من الحدود والأحجام والصلاحيات كما في أي لغة؛ `Rust` تزيل فئة ثغرات لا كل الثغرات.",
          en: "Memory safety does not validate user input nor prevent injection, logic abuse, or resource exhaustion from huge allocations driven by untrusted data. Validate bounds, sizes, and permissions as in any language; Rust removes a class of vulnerabilities, not all of them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إضافة `clone()` و`unwrap()` لإسكات المترجم",
          en: "Pitfall: sprinkling clone() and unwrap() to silence the compiler",
        },
        body: {
          ar: "الاستنساخ العشوائي يخفي قرارات ملكية ويكلف أداءً، و`unwrap()` على قيم قد تفشل يحوّل خطأً قابلًا للمعالجة إلى انهيار (`panic`). افهم رسالة المترجم أولًا، واستعِر بدل الاستنساخ، وعالج `Option` و`Result` صراحة إلا حيث يكون الفشل مستحيلًا مثبتًا.",
          en: "Random cloning hides ownership decisions and costs performance, and unwrap() on values that can fail turns a handleable error into a panic. Understand the compiler message first, borrow instead of cloning, and handle Option and Result explicitly except where failure is provably impossible.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أثبت الملكية والاستعارة والنقل ببرنامج واحد",
          en: "Exercise 1: prove ownership, borrowing, and move in one program",
        },
        prompt: {
          ar: "اكتب برنامجًا فيه سلسلة مملوكة، ودالة تستعيرها لحساب طولها وعدد كلماتها، ودالة أخرى تأخذ ملكيتها وتعيدها معدّلة بأحرف كبيرة؛ واطبع الحالة قبل كل خطوة وبعدها لإثبات متى يبقى المالك صالحًا ومتى ينتقل.",
          en: "Write a program with an owned string, a function borrowing it to compute its length and word count, and another taking ownership and returning it uppercased; print state before and after each step to prove when the owner stays valid and when it moves.",
        },
        requirements: {
          ar: [
            "دالة الاستعارة تأخذ `&str` ولا تنقل الملكية، والمالك يُستخدم بعدها مباشرة.",
            "دالة النقل تأخذ `String` وتعيد `String` جديدة، والأصل لا يُستخدم بعد النقل.",
            "تعليق في الكود يوضح سطرًا كان سيُرفض لو فُعّل، ولماذا.",
          ],
          en: [
            "The borrowing function takes &str without moving ownership, and the owner is used right after it.",
            "The moving function takes String and returns a new String, and the original is not used after the move.",
            "A code comment shows a line that would be rejected if enabled, and why.",
          ],
        },
        hint: {
          ar: "الفرق كله في التوقيع: `&str` استعارة قراءة، و`String` نقل ملكية. المترجم يفرض ما يعلنه التوقيع.",
          en: "The whole difference is in the signature: &str is a read borrow, String is an ownership move. The compiler enforces what the signature declares.",
        },
        solution: {
          language: "rust",
          code: 'fn stats(text: &str) -> (usize, usize) {\n    (text.len(), text.split_whitespace().count())\n}\n\nfn shout(text: String) -> String {\n    text.to_uppercase()\n}\n\nfn main() {\n    let title = String::from("rust ownership matters");\n    let (bytes, words) = stats(&title); // استعارة فقط\n    println!("before move: {title} ({bytes} bytes, {words} words)");\n\n    let loud = shout(title); // ملكية تنتقل لـshout\n    println!("after move: {loud}");\n    // println!("{title}"); // مرفوض: استعارة قيمة منقولة\n}',
          explanation: {
            ar: "الاستعارة أبقت المالك صالحًا، والنقل أبطله وأعاد قيمة جديدة؛ التوقيعات تعلن العقد والمترجم يفرضه.",
            en: "Borrowing kept the owner valid; the move invalidated it and returned a new value; signatures declare the contract and the compiler enforces it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر اللغة لثلاثة سيناريوهات وبرّر بصدق",
          en: "Exercise 2: choose the language for three scenarios and justify honestly",
        },
        prompt: {
          ar: "لديك ثلاثة منتجات: أداة سطر أوامر لفحص ملفات ضخمة بسرعة قصوى، ونظام فوترة مؤسسي غني بقواعد الأعمال، ومكون حسابي ثقيل داخل المتصفح. اكتب لكل منتج اللغة الأنسب بين `Rust` و`C#` و`Go` مع سببين، ثم برنامج `Rust` صغيرًا يطبع قراراتك ويقيس زمن حلقة حسابية.",
          en: "You have three products: a command-line tool scanning huge files at maximum speed, an enterprise billing system rich in business rules, and a heavy compute component in the browser. For each, write the fitting language among Rust, C#, and Go with two reasons; then a small Rust program printing your decisions and timing a compute loop.",
        },
        requirements: {
          ar: [
            "تبرير مكتوب لكل منتج يربط الاختيار بالأداء والأمان أو التعبيرية والمكتبات أو `WebAssembly`.",
            "البرنامج يطبع القرارات الثلاثة مع سبب مختصر لكل قرار.",
            "البرنامج يقيس زمن مجموع حسابي كبير بـ`std::time::Instant` ويطبع النتيجة والزمن.",
          ],
          en: [
            "Written justification per product linking the choice to performance and safety, expressiveness and libraries, or WebAssembly.",
            "The program prints the three decisions with a brief reason each.",
            "The program times a large compute sum with std::time::Instant and prints result and elapsed time.",
          ],
        },
        hint: {
          ar: "اسأل عن كل منتج: ما القيد الحاكم — أداء وأمان، أم قواعد أعمال، أم متصفح؟ القيد الحاكم يحسم اللغة قبل التفضيل الشخصي.",
          en: "Ask of each product: what is the governing constraint—performance and safety, business rules, or browser? The governing constraint settles the language before personal preference.",
        },
        solution: {
          language: "rust",
          code: 'use std::time::Instant;\n\n// Decisions:\n// 1. Huge-file scanner -> Rust: native speed, memory safety, no GC pauses.\n// 2. Enterprise billing -> C#: expressive language, deep business libraries.\n// 3. Browser compute -> Rust + WASM: near-native speed inside the browser.\nfn main() {\n    let decisions = [\n        ("file scanner", "Rust", "native speed, safety, no GC"),\n        ("billing system", "C#", "expressiveness, enterprise libraries"),\n        ("browser compute", "Rust+WASM", "near-native speed in browser"),\n    ];\n    for (product, lang, why) in decisions {\n        println!("{product} -> {lang} ({why})");\n    }\n    let start = Instant::now();\n    let total: u64 = (1..=10_000_000u64).sum();\n    println!("sum={total} elapsed={:?}", start.elapsed());\n}',
          explanation: {
            ar: "كل منتج اختار لغته بقيده الحاكم، والبرنامج نفسه ثنائي أصلي يقيس حلقة حسابية بلا جامع ولا وقت تشغيل ضخم.",
            en: "Each product chose its language by its governing constraint, and the program itself is a native binary timing a compute loop with no GC and no large runtime.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع `Rust` في المسار: مجال اللغات بعد `Go`، لمسارات الأنظمة والأدوات عالية الأداء و`WASM` والبنية الحساسة للأمان.",
      "الوعد المركزي: سلامة ذاكرة وخيوط وقت الترجمة بلا جامع قمامة وبلا كلفة وقت تشغيل، بأداء ينافس `C`.",
      "الملكية والاستعارة وفاحص الاستعارة هي الآلية؛ رفض المترجم إثبات خطأ كان سيظهر في الإنتاج بلغة أخرى.",
      "لا `null` ولا استثناءات ولا جامع: `Option` و`Result` والملكية تجعل الغياب والفشل والتحرير مرئية في الأنواع.",
      "مقارنة صادقة: تتفوق `Rust` في الأداء والأمان والتحكم، وتتفوق `Go` في سرعة التطوير، و`C++` في عمق مكتبات مجالات بعينها.",
    ],
    takeawaysEn: [
      "Rust placement in the path: the languages domain after Go, for systems, high-performance tools, WASM, and security-sensitive infrastructure.",
      "The central promise: compile-time memory and thread safety with no GC and no runtime cost, at C-rivaling performance.",
      "Ownership, borrowing, and the borrow checker are the mechanism; a compiler rejection proves a bug that would have shipped in another language.",
      "No null, exceptions, or GC: Option, Result, and ownership make absence, failure, and freeing visible in types.",
      "An honest comparison: Rust leads in performance, safety, and control; Go in development speed; C++ in library depth in specific fields.",
    ],
    glossary: [
      {
        term: "Ownership",
        definition: {
          ar: "لكل قيمة مالك واحد، وخروج المالك عن النطاق يحررها حتميًا؛ أساس سلامة الذاكرة بلا جامع.",
          en: "Every value has one owner, and the owner leaving scope frees it deterministically; the basis of GC-free memory safety.",
        },
      },
      {
        term: "Borrow Checker",
        definition: {
          ar: "تحليل المترجم الذي يفرض قواعد الاستعارة — قرّاء كثيرون أو كاتب واحد — فيمنع المراجع المعلقة وسباقات البيانات وقت الترجمة.",
          en: "The compiler analysis enforcing borrowing rules—many readers or one writer—preventing dangling references and data races at compile time.",
        },
      },
      {
        term: "Zero-Cost Abstraction",
        definition: {
          ar: "تجريد تعبيري عالي المستوى يُترجم إلى كود آلة مكافئ لليدوي، بلا تخصيصات أو إرسال خفي.",
          en: "An expressive high-level abstraction compiling to hand-equivalent machine code, with no hidden allocations or dispatch.",
        },
      },
      {
        term: "Cargo / crates.io",
        definition: {
          ar: "أداة البناء ومدير الحزم الموحد في `Rust` وسجل مكتباتها؛ بناء واختبار واعتماديات وتوثيق بأوامر موحدة.",
          en: "Rust's unified build tool and package manager and its library registry; build, test, dependencies, and docs with uniform commands.",
        },
      },
      {
        term: "Option<T> / Result<T, E>",
        definition: {
          ar: "نوعا الغياب والفشل الصريحان بديلًا عن `null` والاستثناءات؛ المترجم يجبرك على معالجة كل حالة.",
          en: "The explicit absence and failure types replacing null and exceptions; the compiler forces handling every case.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// rust-mental-model-demo.js\n// يحاكي ملكية واستعارة ونقلًا وتحريرًا حتميًا.\nlet owner = { value: "Sara", alive: true };\nfunction borrow(v) { return "hello, " + v.value; }\nconsole.log(borrow(owner));\nconsole.log("owner still valid: " + owner.value);\nlet moved = owner; owner = null; // نقل يبطل أصلي\nconsole.log("moved owner: " + moved.value);\nconsole.log("using owner now would be a compile error in Rust");\n// إسقاط حتمي عند خروج نطاق، بلا GC:\n{ const buffer = new Array(1048576).fill(0);\n  console.log("buffer alive: " + buffer.length + " bytes"); }\nconsole.log("buffer freed at scope exit");\n// Option/Result بدل null/استثناءات:\nfunction findUser(id) { return id === 1 ? { some: "Sara" } : { none: true }; }\nfor (const id of [1, 99]) { const r = findUser(id);\n  console.log("id=" + id + (r.some ? " name=" + r.some : " not found")); }',
    quiz: [
      {
        questionAr:
          "فريق يبني أداة فحص ملفات ضخمة ويحتاج أقصى أداء وسلامة ذاكرة بلا توقفات جامع قمامة. لماذا تناسبهم `Rust` تحديدًا؟",
        questionEn:
          "A team builds a huge-file scanning tool needing maximum performance and memory safety with no GC pauses. Why does Rust suit them specifically?",
        optionsAr: [
          "لأن الملكية وفاحص الاستعارة يضمنان السلامة وقت الترجمة، فيخرج ثنائي أصلي بلا جامع ولا كلفة وقت تشغيل",
          "لأنها تعمل على آلة افتراضية محسّنة تمنع أخطاء الذاكرة",
          "لأن جامع قمامةها أسرع من جامعَي `Go` و`Java`",
          "لأنها تفحص أخطاء الذاكرة وقت التشغيل وتوقف البرنامج عند أول خطأ",
        ],
        optionsEn: [
          "Because ownership and the borrow checker guarantee safety at compile time, producing a native binary with no GC and no runtime cost",
          "Because it runs on an optimized virtual machine preventing memory errors",
          "Because its garbage collector is faster than Go's and Java's",
          "Because it checks memory errors at runtime and stops the program at the first one",
        ],
        answer: 0,
        explanationAr:
          "الضمان وقت الترجمة هو جوهر الوعد: سلامة بلا جامع وبلا فحوص وقت تشغيل، فلا توقفات ولا كلفة أداء.",
        explanationEn:
          "The compile-time guarantee is the core promise: safety with no GC and no runtime checks, hence no pauses and no performance cost.",
      },
      {
        questionAr:
          "مهندس قادم من `Go` يشتكي أن فاحص الاستعارة يرفض كودًا «كان سيعمل» في لغته. ما التشخيص الأصح؟",
        questionEn:
          "An engineer from Go complains the borrow checker rejects code that 'would have worked' in their language. What is the soundest diagnosis?",
        optionsAr: [
          "الفاحص متحفظ بلا فائدة ويجب تجاوزه بـ`unsafe` دائمًا",
          "الرفض يعني أن الكود يحتوي نقلًا أو استعارة متعارضة كان سيسبب خطأ ذاكرة أو سباقًا؛ الإصلاح إعادة تصميم الملكية لا إسكات المترجم",
          "الكود صحيح حتمًا لأن `Go` قبلته، فاللغتان متكافئتان",
          "الحل إضافة `clone()` بعد كل سطر حتى يقبل المترجم",
        ],
        optionsEn: [
          "The checker is uselessly conservative and should always be bypassed with unsafe",
          "The rejection means the code contains a move or conflicting borrow that would cause a memory bug or race; the fix is redesigning ownership, not silencing the compiler",
          "The code is certainly correct because Go accepted it; the languages are equivalent",
          "The solution is adding clone() after every line until the compiler accepts",
        ],
        answer: 1,
        explanationAr:
          "في `Go` كان الجامع والوقت التشغيلي يخفيان المشكلة؛ `Rust` تكشفها وقت الترجمة، والفهم أرخص من الاستنساخ العشوائي أو `unsafe`.",
        explanationEn:
          "In Go the GC and runtime hid the problem; Rust exposes it at compile time, and understanding is cheaper than random cloning or unsafe.",
      },
      {
        questionAr:
          "خدمة عادية لفريق صغير يحتاج تسليمًا سريعًا ولا قيود أداء أو أمان خاصة. ما القرار المهني الصادق؟",
        questionEn:
          "An ordinary service for a small team needing fast delivery with no special performance or safety constraints. What is the honest professional decision?",
        optionsAr: [
          "اختر `Rust` دائمًا لأنها الأحدث والأقوى في كل شيء",
          "اختر `Rust` لأن الترجمة البطيئة تعني جودة أعلى تلقائيًا",
          "اختر `Go` أو `C#`؛ منحنى تعلم `Rust` وترجمتها الأبطأ كلفة لا يبررها قيد حاكم هنا",
          "اختر `C` لأنها أبسط لغة للخدمات العادية",
        ],
        optionsEn: [
          "Always choose Rust because it is newest and strongest at everything",
          "Choose Rust because slow compilation automatically means higher quality",
          "Choose Go or C#; Rust's learning curve and slower compilation are a cost no governing constraint justifies here",
          "Choose C because it is the simplest language for ordinary services",
        ],
        answer: 2,
        explanationAr:
          "القيد الحاكم يحسم: سرعة التسليم هنا، وقوة `Rust` في الأداء والأمان لا تُشترى بلا حاجة.",
        explanationEn:
          "The governing constraint decides: delivery speed here, and Rust's performance and safety power should not be bought without need.",
      },
      {
        questionAr:
          "ماذا يحدث لقيمة مملوكة حين يخرج مالكها عن النطاق في `Rust`؟",
        questionEn:
          "What happens to an owned value when its owner goes out of scope in Rust?",
        optionsAr: [
          "تبقى حتى يقرر جامع القمامة جمعها لاحقًا",
          "تتسرب ما لم تستدعِ `free` يدويًا قبل خروج النطاق",
          "تُنقل تلقائيًا إلى أول متغير آخر في النطاق",
          "تُحرَّر حتميًا في تلك اللحظة باستدعاء `Drop`، بلا جامع قمامة وبلا تحرير يدوي",
        ],
        optionsEn: [
          "It stays until the garbage collector later decides to collect it",
          "It leaks unless you manually call free before scope exit",
          "It automatically moves to the first other variable in scope",
          "It is freed deterministically at that moment via Drop, with no garbage collector and no manual free",
        ],
        answer: 3,
        explanationAr:
          "التحرير الحتمي عند خروج النطاق هو نمط `RAII` المضمون بالملكية، أساس غياب الجامع والتسريبات المعتادة.",
        explanationEn:
          "Deterministic freeing at scope exit is ownership-guaranteed RAII, the basis of having no GC and no usual leaks.",
      },
    ],
  },
  {
    slug: "rust-cargo-toolchain",
    titleAr:
      "سلسلة الأدوات و`Cargo`: مشروع وإصدارات واعتماديات وملفات تعريف بناء",
    titleEn:
      "The toolchain and Cargo: projects, editions, dependencies, and build profiles",
    summaryAr:
      "من النموذج الذهني إلى بيئة عمل احترافية: `rustup` يدير سلاسل الأدوات والقنوات والأهداف، و`Cargo` يبني مشروعك ويدير اعتمادياته من `crates.io` ويشغّل اختباراته ويولّد توثيقه. نفهم بنية مشروع `Cargo` — `Cargo.toml` و`Cargo.lock` ومجلد `src` — ومعنى الإصدار اللغوي (`Edition 2021`) وعلاقته بإصدار المترجم، وملفات تعريف البناء (`Profiles`) بين التطوير والإصدار، وأدوات الجودة اليومية: `rustfmt` للتنسيق و`clippy` للتنبيهات و`cargo check` للتحقق السريع. الهدف أن تبدأ أي مشروع `Rust` بثقة مهنية: بنية صحيحة، واعتماديات مضبوطة الإصدارات، وبناء قابل للتكرار في `CI`.",
    summaryEn:
      "From the mental model to a professional working environment: rustup manages toolchains, channels, and targets, and Cargo builds your project, manages dependencies from crates.io, runs tests, and generates documentation. We understand Cargo project structure—Cargo.toml, Cargo.lock, and the src folder—the meaning of language edition (Edition 2021) and its relation to compiler version, build profiles between development and release, and daily quality tools: rustfmt for formatting, clippy for lints, and cargo check for fast verification. The goal is starting any Rust project with professional confidence: correct structure, version-pinned dependencies, and reproducible CI builds.",
    duration: "105 دقيقة",
    source: "https://doc.rust-lang.org/book/ch01-03-hello-cargo.html",
    prerequisitesAr: [
      "إتمام درس النموذج الذهني وفهم وعد اللغة وموضعها بعد `Go` في المسار.",
      "راحة مع الطرفية وتثبيت أدوات من سطر الأوامر؛ سنثبّت عبر `rustup` الرسمي.",
      "معرفة مفهوم مدير حزم من لغة سابقة — `npm` أو `pip` أو وحدات `Go` — للمقارنة.",
    ],
    prerequisitesEn: [
      "Completing the mental-model lesson and understanding the language's promise and placement after Go.",
      "Terminal comfort and installing command-line tools; we install via the official rustup.",
      "Knowing the package-manager concept from a prior language—npm, pip, or Go modules—for comparison.",
    ],
    objectivesAr: [
      "تثبيت سلسلة الأدوات بـ`rustup` وفهم القنوات (`stable`/`beta`/`nightly`) والأهداف (`Targets`).",
      "إنشاء مشروع `Cargo` وقراءة `Cargo.toml` و`Cargo.lock` وبنية `src/main.rs` و`src/lib.rs`.",
      "شرح الإصدارات اللغوية (`Editions`) وعلاقتها بالمترجم ولماذا لا تكسر التوافق بين الحزم.",
      "إضافة اعتماديات من `crates.io` بإصدارات دلالية مضبوطة، وفهم دور ملف القفل في البناء القابل للتكرار.",
      "استخدام `cargo check` و`rustfmt` و`clippy` وملفات تعريف البناء تطويرًا وإصدارًا بوعي بالكلفة.",
    ],
    objectivesEn: [
      "Install the toolchain with rustup and understand channels (stable/beta/nightly) and targets.",
      "Create a Cargo project and read Cargo.toml, Cargo.lock, and the src/main.rs and src/lib.rs structure.",
      "Explain language editions, their relation to the compiler, and why they do not break inter-crate compatibility.",
      "Add dependencies from crates.io with disciplined semantic versions, and understand the lockfile's role in reproducible builds.",
      "Use cargo check, rustfmt, clippy, and build profiles for development and release with cost awareness.",
    ],
    explanationAr: [
      "`rustup` هو مثبت ومدير سلاسل أدوات `Rust` الرسمي: يثبّت المترجم `rustc` و`Cargo` والمكتبة القياسية، ويبدّل بين قنوات الإصدار — `stable` للإنتاج، و`beta` للمعاينة، و`nightly` للميزات التجريبية — ويثبّت أهداف ترجمة متقاطعة (`Targets`) لمنصات أخرى و`WebAssembly`. ملف `rust-toolchain.toml` داخل المشروع يثبّت إصدار السلسلة للفريق و`CI` معًا، فيبني الجميع بالمترجم نفسه. القاعدة المهنية: `stable` افتراضيًا، و`nightly` فقط لميزة تجريبية محددة تحتاجها فعلًا مع قبول عدم استقرارها.",
      "مشروع `Cargo` بنيته بسيطة وموحدة: `Cargo.toml` يعلن اسم الحزمة وإصدارها وإصدارها اللغوي واعتمادياتها، و`src/main.rs` نقطة دخول الثنائي، و`src/lib.rs` جذر المكتبة إن وجدت، و`Cargo.lock` يسجل الإصدارات الدقيقة المحلولة لكل اعتماديات شجرتك. الفصل بين مكتبة وثنائي رقيق فوقها نمط احترافي: المنطق القابل للاختبار وإعادة الاستخدام في المكتبة، و`main` مجرد تحليل وسائط واستدعاء. الأوامر اليومية موحدة: `cargo build` و`cargo run` و`cargo test` و`cargo doc`، يعرفها كل مطور `Rust` في أي مشروع.",
      "الإصدار اللغوي (`Edition`) — 2015 و2018 و2021 و2024 — آلية عبقرية لتطور اللغة دون كسر التوافق: كل حزمة تعلن إصدارها في `Cargo.toml`، والمترجم يترجم كل حزمة بقواعد إصدارها، فتتعايش مكتبة قديمة مع مشروع حديث في البناء نفسه. هذا يختلف عن إصدار المترجم نفسه الذي يصدر كل ستة أسابيع بإضافات متوافقة خلفيًا. عمليًا: ابدأ مشاريعك بأحدث إصدار مستقر — دورتنا على `2021` بوصفه الأساس الراسخ واسع الانتشار — ولا تخف من اعتماديات بإصدارات أقدم؛ التعايش مضمون بتصميم اللغة.",
      'الاعتماديات من `crates.io` بإصدارات دلالية (`SemVer`): تكتب `serde = "1.0"` فيحل `Cargo` أحدث إصدار متوافق ويسجله بدقة في `Cargo.lock`، فتثبيت ملف القفل في `Git` يجعل بناء فريقك و`CI` قابلًا للتكرار حرفيًا. للمكتبات المنشورة يُترك القفل عادة للمستهلك، وللثنائيات يُثبّت دائمًا. أدوات الجودة مدمجة: `rustfmt` يفرض تنسيقًا موحدًا ينهي جدل الأسلوب، و`clippy` يقترح تحسينات اصطلاحية وأدائية كمراجع خبير، و`cargo check` يتحقق من الأنواع والملكية دون توليد كود فيكون أسرع بكثير أثناء التطوير. ملفا تعريف البناء: تطوير بفحوص تجاوز حسابي ومعلومات تنقيح وترجمة أسرع، وإصدار بتحسين كامل وأداء أقصى وترجمة أبطأ — لا تقس الأداء أبدًا ببناء تطوير.',
    ],
    explanationEn: [
      "rustup is Rust's official installer and toolchain manager: it installs the rustc compiler, Cargo, and the standard library, switches release channels—stable for production, beta for preview, nightly for experimental features—and installs cross-compilation targets for other platforms and WebAssembly. A rust-toolchain.toml file in the project pins the toolchain version for team and CI alike, so everyone builds with the same compiler. The professional rule: stable by default, nightly only for a specific experimental feature you truly need, accepting its instability.",
      "A Cargo project's structure is simple and uniform: Cargo.toml declares the package name, version, edition, and dependencies; src/main.rs is the binary entry point; src/lib.rs is the library root if present; and Cargo.lock records the exact resolved versions of your whole dependency tree. Splitting a library with a thin binary over it is the professional pattern: testable, reusable logic in the library, main merely parsing arguments and calling. Daily commands are uniform: cargo build, cargo run, cargo test, cargo doc—known by every Rust developer in any project.",
      "Language editions—2015, 2018, 2021, 2024—are an ingenious mechanism for language evolution without breaking compatibility: each crate declares its edition in Cargo.toml, and the compiler compiles each crate by its edition's rules, so an old library coexists with a modern project in the same build. This differs from the compiler version itself, released every six weeks with backward-compatible additions. Practically: start projects on the newest stable edition—our course uses 2021 as the established, widespread baseline—and do not fear dependencies on older editions; coexistence is guaranteed by language design.",
      'Dependencies come from crates.io with semantic versions: you write serde = "1.0" and Cargo resolves the newest compatible release, recording it exactly in Cargo.lock, so committing the lockfile to Git makes team and CI builds literally reproducible. Published libraries usually leave locking to consumers; binaries always commit it. Quality tools are built in: rustfmt enforces uniform formatting ending style debates, clippy suggests idiomatic and performance improvements like an expert reviewer, and cargo check verifies types and ownership without code generation, far faster during development. The two build profiles: development with overflow checks, debug info, and faster compilation; release with full optimization, peak performance, and slower compilation—never measure performance on a development build.',
    ],
    sections: [
      {
        title: {
          ar: "بنية مشروع `Cargo` وقراءة `Cargo.toml`",
          en: "Cargo project structure and reading Cargo.toml",
        },
        paragraphs: {
          ar: [
            "أمر `cargo new my-tool` يولّد مشروعًا جاهزًا: `Cargo.toml` بقسم `[package]` للاسم والإصدار والإصدار اللغوي، وقسم `[dependencies]` فارغ، و`src/main.rs` ببرنامج ترحيبي، ومستودع `Git` مهيأ. إضافة مكتبة تعني `src/lib.rs` بجانب الثنائي، فيصبح المنطق قابلًا للاختبار والاستيراد. مساحات العمل (`Workspaces`) تجمع حزمًا متعددة في مستودع واحد بملف قفل ومجلد بناء مشتركين، وهي بنية المشاريع الكبيرة النموذجية.",
            "في الكود التالي محاكاة لقراءة بيانات الحزمة وعرضها، لكن الدرس الحقيقي في الملفات حوله: كل مشروع `Rust` في العالم يبدو هكذا، فتقرأ أي مستودع فورًا. لاحظ أن الإصدار اللغوي معلن صراحة، وأن الاعتماديات ستضاف سطرًا لكل مكتبة بإصدار دلالي. شغّل `cargo run` فيبني ويشغّل، و`cargo build --release` فينتج الثنائي المحسّن في `target/release`.",
          ],
          en: [
            "The cargo new my-tool command generates a ready project: Cargo.toml with a [package] section for name, version, and edition, an empty [dependencies] section, src/main.rs with a greeting program, and an initialized Git repository. Adding a library means src/lib.rs beside the binary, making logic testable and importable. Workspaces group multiple crates in one repository with a shared lockfile and build directory, the typical large-project structure.",
            "The code below simulates reading package metadata and displaying it, but the real lesson is the files around it: every Rust project in the world looks like this, so you read any repository instantly. Note the edition declared explicitly, and dependencies added one line per library with a semantic version. Run cargo run to build and run, and cargo build --release to produce the optimized binary in target/release.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// Cargo.toml لهذا مشروع كان سيعلن:\n// [package]\n// name = "sanad-tool"\n// version = "0.1.0"\n// edition = "2021"\n//\n// [dependencies]\n// (empty for now; each crate is one line with a SemVer requirement)\n\nfn main() {\n    let package = ("sanad-tool", "0.1.0", "2021");\n    println!("package: {} v{} (edition {})", package.0, package.1, package.2);\n    println!("binary entry: src/main.rs");\n    println!("library root: src/lib.rs (logic lives here, testable)");\n    println!("lockfile: Cargo.lock pins exact dependency versions");\n    println!("commands: cargo check | build | run | test | clippy | fmt");\n}',
          explanation: {
            ar: "بنية موحدة لكل مشاريع `Rust`: بيان حزمة وإصدار لغوي معلن وملف قفل وأوامر موحدة يعرفها كل مطور.",
            en: "A uniform structure for all Rust projects: package manifest, declared edition, lockfile, and uniform commands every developer knows.",
          },
          expectedOutput:
            "package: sanad-tool v0.1.0 (edition 2021)\nbinary entry: src/main.rs\nlibrary root: src/lib.rs (logic lives here, testable)\nlockfile: Cargo.lock pins exact dependency versions\ncommands: cargo check | build | run | test | clippy | fmt",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مكتبة أولًا وثنائي رقيق فوقها",
            en: "Note: library first, thin binary over it",
          },
          body: {
            ar: "ضع المنطق في `src/lib.rs` واجعل `main.rs` يحلّل الوسائط ويستدعي المكتبة ويعرض النتائج. تكسب اختبارات سهلة وإعادة استخدام و`WASM` لاحقًا من المنطق نفسه دون إعادة هيكلة.",
            en: "Put logic in src/lib.rs and let main.rs parse arguments, call the library, and display results. You gain easy tests, reuse, and later WASM from the same logic without restructuring.",
          },
        },
      },
      {
        title: {
          ar: "الاعتماديات وملف القفل والبناء القابل للتكرار",
          en: "Dependencies, the lockfile, and reproducible builds",
        },
        paragraphs: {
          ar: [
            'حين تضيف `serde = { version = "1.0", features = ["derive"] }` يحل `Cargo` شجرة الاعتماديات كاملة، ويختار أحدث إصدارات متوافقة دلاليًا، ويسجلها بدقة في `Cargo.lock` مع بصمات تحقق. تثبيت القفل في `Git` للثنائيات يعني أن زميلك و`CI` والإنتاج يبنون بالإصدارات نفسها حرفيًا، فلا «يعمل على جهازي». تحديث الاعتماديات قرار صريح بـ`cargo update` تراجعه وتختبره، لا مفاجأة صامتة عند كل بناء.',
            "الميزات (`Features`) أعلام اختيارية تفعّل أجزاء من مكتبة دون سحب كل اعتمادياتها، فتتحكم في حجم الثنائي وزمن الترجمة. واختيار الاعتماديات مسؤولية أمنية: فضّل حزمًا ناضجة كثيرة الاستخدام، وراجع `cargo audit` للثغرات المعروفة، ولا تسحب مكتبة ضخمة لاحتياج تافه تكتبه بنفسك في سطور. الجدول التالي يلخص قرارات الأدوات اليومية.",
          ],
          en: [
            'When you add serde = { version = "1.0", features = ["derive"] }, Cargo resolves the full dependency tree, chooses the newest semantically compatible releases, and records them exactly in Cargo.lock with checksums. Committing the lockfile for binaries means your teammate, CI, and production build with literally the same versions—no \'works on my machine\'. Updating dependencies is an explicit cargo update decision you review and test, not a silent surprise at every build.',
            "Features are optional flags enabling parts of a library without pulling all its dependencies, controlling binary size and compile time. Dependency choice is a security responsibility: prefer mature, widely used crates, check cargo audit for known vulnerabilities, and do not pull a huge library for a trivial need you can write in a few lines. The table below summarizes daily tooling decisions.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // محاكاة حل Cargo: متطلب -> نسخة مقفلة دقيقة.\n    let requirements = [\n        ("serde", "1.0", "1.0.219"),\n        ("tokio", "1", "1.43.0"),\n        ("clap", "4", "4.5.23"),\n    ];\n    for (name, req, locked) in requirements {\n        println!("{name}: requires {req} -> locked {locked} in Cargo.lock");\n    }\n    println!("commit Cargo.lock for binaries: reproducible builds everywhere");\n    println!("update explicitly with cargo update, then test");\n}',
          explanation: {
            ar: "متطلب دلالي مرن في `Cargo.toml` وإصدار دقيق مقفل في `Cargo.lock`؛ مرونة معلنة وقابلية تكرار مضمونة معًا.",
            en: "A flexible semantic requirement in Cargo.toml and an exact locked version in Cargo.lock; declared flexibility and guaranteed reproducibility together.",
          },
          expectedOutput:
            "serde: requires 1.0 -> locked 1.0.219 in Cargo.lock\ntokio: requires 1 -> locked 1.43.0 in Cargo.lock\nclap: requires 4 -> locked 4.5.23 in Cargo.lock\ncommit Cargo.lock for binaries: reproducible builds everywhere\nupdate explicitly with cargo update, then test",
        },
        table: {
          title: {
            ar: "جدول قرار: أدوات `Cargo` اليومية ومتى تستخدم كلًا منها",
            en: "Decision table: daily Cargo tools and when to use each",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "قرارك العملي"],
            en: ["Situation", "Tool", "Why", "Your practical decision"],
          },
          rows: [
            {
              cellsAr: [
                "التحقق السريع أثناء الكتابة",
                "`cargo check`",
                "أنواع وملكية دون توليد كود، أسرع بكثير",
                "اجعله حلقتك الافتراضية مع المحرر",
              ],
              cellsEn: [
                "Fast verification while writing",
                "cargo check",
                "Types and ownership without code generation, far faster",
                "Make it your default loop with the editor",
              ],
            },
            {
              cellsAr: [
                "قياس أداء أو نشر",
                "`cargo build --release`",
                "تحسين كامل وأداء أقصى",
                "لا تقس أبدًا ببناء تطوير؛ الفرق أضعاف",
              ],
              cellsEn: [
                "Measuring performance or shipping",
                "cargo build --release",
                "Full optimization, peak performance",
                "Never measure on a dev build; the gap is multiples",
              ],
            },
            {
              cellsAr: [
                "جدل تنسيق في الفريق",
                "`cargo fmt`",
                "تنسيق موحد رسمي ينهي الجدل",
                "شغّله قبل كل `commit` وافرضه في `CI`",
              ],
              cellsEn: [
                "Team formatting debates",
                "cargo fmt",
                "Official uniform formatting ends debate",
                "Run before every commit and enforce in CI",
              ],
            },
            {
              cellsAr: [
                "تحسين اصطلاحي وأدائي",
                "`cargo clippy`",
                "تنبيهات خبيرة تلتقط أنماطًا رديئة مبكرًا",
                "عامله كمراجع صارم؛ أصلح أو برّر التجاهل",
              ],
              cellsEn: [
                "Idiomatic and performance improvement",
                "cargo clippy",
                "Expert lints catching poor patterns early",
                "Treat it as a strict reviewer; fix or justify ignoring",
              ],
            },
            {
              cellsAr: [
                "ثغرات اعتماديات معروفة",
                "`cargo audit`",
                "فحص القفل مقابل قاعدة ثغرات",
                "شغّله في `CI` وحدّث بوعي لا عشوائيًا",
              ],
              cellsEn: [
                "Known dependency vulnerabilities",
                "cargo audit",
                "Checks the lockfile against a vulnerability database",
                "Run it in CI and update deliberately, not randomly",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقس الأداء ببناء التطوير أبدًا",
            en: "Warning: never measure performance on a development build",
          },
          body: {
            ar: "بناء التطوير بلا تحسين وبفحوص إضافية، فقد يكون أبطأ بعشرة أضعاف من الإصدار. كل قياس أو مقارنة أداء بغير `--release` استنتاج خاطئ يضلّل قراراتك.",
            en: "Development builds are unoptimized with extra checks and can be ten times slower than release. Any performance measurement or comparison without --release is a false conclusion misleading your decisions.",
          },
        },
      },
      {
        title: {
          ar: "الإصدارات اللغوية وقنوات الإصدار بلا خوف",
          en: "Editions and release channels without fear",
        },
        paragraphs: {
          ar: [
            "الإصدار اللغوي (`Edition`) ليس إصدار مترجم: حزمة بإصدار 2018 وأخرى بـ2021 تترجمان معًا بالمترجم نفسه وتتعايشان في شجرة اعتماديات واحدة، لأن كل حزمة تعلن قواعدها. هذا حلّ معضلة تطور اللغة دون كسر النظام البيئي، وهو سبب ثقة الشركات بتبني `Rust` طويلًا. ترقية إصدار مشروعك أداة آلية `cargo fix --edition` غالبًا، وتوقيتها قرارك لا فرض خارجي.",
            "قنوات `rustup` ثلاث: `stable` كل ستة أسابيع للإنتاج، و`beta` معاينة الإصدار التالي، و`nightly` يومية بميزات تجريبية غير مستقرة قد تتغير أو تختفي. بعض المجالات — أنظمة مضمنة متقدمة أو تجارب مترجم — تستخدم `nightly` بوعي، لكن الافتراضي المهني `stable` مثبّتًا بملف `rust-toolchain.toml` في المشروع. أهداف الترجمة المتقاطعة تضاف بـ`rustup target add`، ومنها `wasm32-unknown-unknown` الذي سنستخدمه في وحدة الإنتاج.",
          ],
          en: [
            "An edition is not a compiler version: a 2018 crate and a 2021 crate compile together with the same compiler and coexist in one dependency tree, because each crate declares its rules. This solved language evolution without breaking the ecosystem, a reason companies trust adopting Rust long-term. Upgrading your project's edition is usually the automated cargo fix --edition tool, and its timing is your decision, not an external imposition.",
            "rustup channels are three: stable every six weeks for production, beta previewing the next release, and nightly daily with unstable experimental features that may change or vanish. Some fields—advanced embedded or compiler experiments—use nightly deliberately, but the professional default is stable pinned by rust-toolchain.toml in the project. Cross-compilation targets are added with rustup target add, including wasm32-unknown-unknown, which we will use in the production unit.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let channels = [\n        ("stable", "production default, every 6 weeks"),\n        ("beta", "preview of next release"),\n        ("nightly", "experimental features, may change or vanish"),\n    ];\n    for (name, purpose) in channels {\n        println!("{name}: {purpose}");\n    }\n    let editions = ["2015", "2018", "2021", "2024"];\n    println!("editions coexist in one build: {}", editions.join(", "));\n    println!("this course: edition 2021, stable channel");\n}',
          explanation: {
            ar: "قنوات إصدار واضحة الأدوار وإصدارات لغوية متعايشة؛ تطور اللغة دون كسر النظام البيئي.",
            en: "Release channels with clear roles and coexisting editions; language evolution without breaking the ecosystem.",
          },
          expectedOutput:
            "stable: production default, every 6 weeks\nbeta: preview of next release\nnightly: experimental features, may change or vanish\neditions coexist in one build: 2015, 2018, 2021, 2024\nthis course: edition 2021, stable channel",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثبّت سلسلة الأدوات داخل المشروع",
            en: "Tip: pin the toolchain inside the project",
          },
          body: {
            ar: "ملف `rust-toolchain.toml` بقناة وإصدار محددين يجعل بناء كل زميل و`CI` بالمترجم نفسه، فيختفي صنف كامل من أعطال «يعمل عندي». حدّثه بقرار صريح مختبر لا بانجراف صامت.",
            en: "A rust-toolchain.toml with a specific channel and version makes every teammate and CI build with the same compiler, eliminating a whole class of 'works for me' failures. Update it by explicit tested decision, not silent drift.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: استخدام `nightly` افتراضيًا لميزات لامعة",
          en: "Pitfall: using nightly by default for shiny features",
        },
        body: {
          ar: "ميزات `nightly` التجريبية قد تتغير أو تختفي وتكسر بناءك دون إنذار. ابقَ على `stable` ما لم تحتج ميزة محددة بوعي كامل بكلفتها، وثبّت الإصدار إن اضطررت.",
          en: "Nightly experimental features may change or vanish and break your build without warning. Stay on stable unless you need a specific feature with full awareness of its cost, and pin the version if forced.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: سحب اعتماديات عشوائية دون مراجعة",
          en: "Security pitfall: pulling random dependencies without review",
        },
        body: {
          ar: "كل حزمة تسحبها كود يعمل بصلاحيات برنامجك وقت البناء والتشغيل. فضّل الناضج كثير الاستخدام، وراجع `cargo audit`، وقلّل العدد؛ مكتبة ضخمة لسطرين مخاطرة لا مكسب.",
          en: "Every crate you pull is code running with your program's privileges at build and run time. Prefer mature, widely used ones, check cargo audit, and minimize count; a huge library for two lines is risk, not gain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تجاهل `Cargo.lock` أو عدم تثبيته للثنائيات",
          en: "Pitfall: ignoring Cargo.lock or not committing it for binaries",
        },
        body: {
          ar: "بدون قفل مثبّت قد يبني كل جهاز إصدارات مختلفة فيظهر عطل لا يتكرر عندك. ثبّت القفل في `Git` للثنائيات دائمًا، وحدّثه بـ`cargo update` صراحة مع اختبار.",
          en: "Without a committed lockfile each machine may build different versions, producing a bug that does not reproduce for you. Always commit the lockfile for binaries, and update it explicitly with cargo update plus testing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أنشئ مشروعًا بمكتبة وثنائي ووثّق بنيته",
          en: "Exercise 1: create a project with library and binary and document its structure",
        },
        prompt: {
          ar: "أنشئ مشروع `Cargo` جديدًا، وأضف `src/lib.rs` بدالة تحية قابلة للاختبار، واجعل `main.rs` يستدعيها، ثم اكتب برنامجًا يطبع بنية المشروع وأوامر البناء والاختبار والتنسيق التي ستستخدمها، وشغّل `cargo test` و`cargo clippy` ودوّن النتيجة.",
          en: "Create a new Cargo project, add src/lib.rs with a testable greeting function, make main.rs call it, then write a program printing the project structure and the build, test, and format commands you will use; run cargo test and cargo clippy and record the result.",
        },
        requirements: {
          ar: [
            "المنطق في المكتبة والثنائي رقيق يستدعيها فقط.",
            "اختبار وحدة واحد على الأقل لدالة المكتبة يمر بـ`cargo test`.",
            "توثيق الأوامر المستخدمة ونتائج `clippy` بلا تنبيهات أو بتبريرها.",
          ],
          en: [
            "Logic in the library and the binary thin, only calling it.",
            "At least one unit test for the library function passing under cargo test.",
            "Documentation of commands used and clippy results with no warnings or justified ones.",
          ],
        },
        hint: {
          ar: "`cargo new` يولّد الثنائي؛ أضف `src/lib.rs` يدويًا فيتعرف `Cargo` على المكتبة تلقائيًا باسم الحزمة نفسه.",
          en: "cargo new generates the binary; add src/lib.rs manually and Cargo recognizes the library automatically under the package name.",
        },
        solution: {
          language: "rust",
          code: '// src/lib.rs\npub fn greeting(name: &str) -> String {\n    format!("hello, {name}, from the library")\n}\n\n#[cfg(test)]\nmod tests {\n    use super::greeting;\n\n    #[test]\n    fn greeting_includes_name() {\n        assert_eq!(greeting("Sara"), "hello, Sara, from the library");\n    }\n}\n\n// src/main.rs (ثنائي رشيق فوق مكتبة):\n// fn main() { println!("{}", sanad_tool::greeting("Sara")); }\n\nfn main() {\n    println!("{}", greeting("Sara"));\n    println!("structure: Cargo.toml, Cargo.lock, src/lib.rs, src/main.rs");\n    println!("commands: cargo check, cargo test, cargo clippy, cargo fmt");\n    println!("release: cargo build --release");\n}',
          explanation: {
            ar: "مكتبة قابلة للاختبار وثنائي رقيق فوقها وبنية موحدة؛ هذا قالب كل مشروع `Rust` احترافي لاحق في الدورة.",
            en: "A testable library with a thin binary over it and uniform structure; the template of every professional Rust project later in the course.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قارن ملفي تعريف البناء بقياس فعلي",
          en: "Exercise 2: compare build profiles with a real measurement",
        },
        prompt: {
          ar: "اكتب برنامجًا يحسب مجموعًا حسابيًا كبيرًا ويقيس زمنه، وابنه بوضعَي التطوير والإصدار، وسجّل الزمنين ونسبتهما، ثم اشرح في تعليقات لماذا الفرق ولماذا لا يُقاس الأداء ببناء التطوير أبدًا.",
          en: "Write a program computing a large arithmetic sum and timing it, build it in development and release modes, record both times and their ratio, then explain in comments why the difference exists and why performance is never measured on a development build.",
        },
        requirements: {
          ar: [
            "قياس بـ`Instant` حول الحلقة فقط لا حول الطباعة.",
            "تسجيل زمني الوضعين من تشغيل فعلي على جهازك لا تقدير نظري.",
            "شرح مكتوب لدور التحسين وفحوص التجاوز في الفرق.",
          ],
          en: [
            "Timing with Instant around the loop only, not around printing.",
            "Recording both modes' times from actual runs on your machine, not theoretical estimates.",
            "Written explanation of optimization's and overflow checks' role in the difference.",
          ],
        },
        hint: {
          ar: "استخدم `std::hint::black_box` لمنع المترجم من حذف الحساب كله في وضع الإصدار إن لم تُستخدم النتيجة.",
          en: "Use std::hint::black_box to stop the compiler deleting the whole computation in release mode if the result is unused.",
        },
        solution: {
          language: "rust",
          code: 'use std::hint::black_box;\nuse std::time::Instant;\n\n// ملف تطوير: بلا تحسين + فحوص فيض -> بطيء، قابل تصحيح.\n// ملف إصدار: تحسين LLVM كامل -> قياس أداء صالح وحيد.\nfn main() {\n    let start = Instant::now();\n    let mut total: u64 = 0;\n    for n in 1..=50_000_000u64 {\n        total = total.wrapping_add(black_box(n * n));\n    }\n    println!("total={total} elapsed={:?}", start.elapsed());\n    println!("build both: cargo run  vs  cargo run --release");\n}',
          explanation: {
            ar: "القياس نفسه بملفين مختلفين يعطي زمنين مختلفين جذريًا؛ الأداء يُقاس بالإصدار فقط، والتطوير للتنقيح.",
            en: "The same measurement under two profiles gives radically different times; performance is measured in release only, development is for debugging.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`rustup` يدير القنوات والأهداف، و`stable` المثبّت داخل المشروع هو الافتراضي المهني.",
      "بنية `Cargo` موحدة: بيان وقفل ومكتبة وثنائي رقيق وأوامر يعرفها كل مطور.",
      "الإصدارات اللغوية تتعايش في بناء واحد، فتتطور اللغة دون كسر النظام البيئي.",
      "اعتماديات دلالية في البيان وإصدارات دقيقة في القفل: مرونة معلنة وبناء قابل للتكرار.",
      "`check` للسرعة و`fmt` للتنسيق و`clippy` للجودة و`--release` وحده لقياس الأداء.",
    ],
    takeawaysEn: [
      "rustup manages channels and targets, and stable pinned inside the project is the professional default.",
      "Cargo structure is uniform: manifest, lockfile, library, thin binary, and commands every developer knows.",
      "Editions coexist in one build, so the language evolves without breaking the ecosystem.",
      "Semantic dependencies in the manifest and exact versions in the lockfile: declared flexibility and reproducible builds.",
      "check for speed, fmt for formatting, clippy for quality, and --release alone for measuring performance.",
    ],
    glossary: [
      {
        term: "rustup",
        definition: {
          ar: "مثبت ومدير سلاسل أدوات `Rust`: قنوات إصدار وأهداف ترجمة ومكونات إضافية.",
          en: "Rust's installer and toolchain manager: release channels, compilation targets, and extra components.",
        },
      },
      {
        term: "Cargo",
        definition: {
          ar: "أداة البناء ومدير الحزم الموحد: بناء وتشغيل واختبار واعتماديات وتوثيق.",
          en: "The unified build tool and package manager: build, run, test, dependencies, and documentation.",
        },
      },
      {
        term: "Edition",
        definition: {
          ar: "إصدار لغوي تعلنه كل حزمة، فتتعايش إصدارات مختلفة في بناء واحد دون كسر التوافق.",
          en: "A language edition each crate declares, so different editions coexist in one build without breaking compatibility.",
        },
      },
      {
        term: "Cargo.lock",
        definition: {
          ar: "سجل الإصدارات الدقيقة المحلولة لشجرة الاعتماديات، يضمن بناء قابلًا للتكرار حرفيًا.",
          en: "The record of exact resolved versions for the dependency tree, guaranteeing literally reproducible builds.",
        },
      },
      {
        term: "Build Profile",
        definition: {
          ar: "إعدادات بناء: تطوير سريع الترجمة بفحوص، وإصدار محسّن كاملًا للأداء الأقصى.",
          en: "Build settings: fast-compiling development with checks, and fully optimized release for peak performance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// rust-cargo-toolchain-demo.js\n// يحاكي هيكل Cargo وقفل اعتماديات وملفات.\nconsole.log("package: sanad-tool v0.1.0 (edition 2021)");\nfor (const [name, req, locked] of [["serde","1.0","1.0.219"],["tokio","1","1.43.0"]])\n  console.log(name + ": requires " + req + " -> locked " + locked);\nconsole.log("cargo check: types+ownership, no codegen, fast");\nconsole.log("cargo build --release: full optimization, measure perf here only");\nconsole.log("channels: stable (production), beta (preview), nightly (experimental)");',
    quiz: [
      {
        questionAr:
          "زميلك يبني المشروع بنجاح وأنت تفشل بعد تحديث صامت لاعتمادية. ما الإجراء الوقائي الأصح للثنائيات؟",
        questionEn:
          "Your teammate builds successfully while you fail after a silent dependency update. What is the soundest preventive practice for binaries?",
        optionsAr: [
          "تثبيت `Cargo.lock` في `Git` وتحديثه صراحة بـ`cargo update` مع اختبار، فيبني الجميع بالإصدارات نفسها",
          "حذف `Cargo.lock` قبل كل بناء للحصول على الأحدث دائمًا",
          "تثبيت كل اعتمادية على إصدار دقيق بعلامة يساوي في البيان",
          "استخدام قناة `nightly` لتوحيد سلوك المترجم",
        ],
        optionsEn: [
          "Commit Cargo.lock to Git and update it explicitly with cargo update plus testing, so everyone builds with the same versions",
          "Delete Cargo.lock before every build to always get the newest",
          "Pin every dependency to an exact version with equals in the manifest",
          "Use the nightly channel to unify compiler behavior",
        ],
        answer: 0,
        explanationAr:
          "القفل المثبّت يجعل البناء قابلًا للتكرار حرفيًا، والتحديث قرار صريح مختبر لا مفاجأة.",
        explanationEn:
          "A committed lockfile makes builds literally reproducible, and updating is an explicit tested decision, not a surprise.",
      },
      {
        questionAr:
          "قياس أداء ببناء التطوير أظهر أن `Rust` أبطأ من المتوقع بعشرة أضعاف. ما التشخيص؟",
        questionEn:
          "A performance measurement on a development build showed Rust ten times slower than expected. What is the diagnosis?",
        optionsAr: [
          "`Rust` بطيئة فعلًا والوعد التسويقي مبالغ فيه",
          "بناء التطوير بلا تحسين وبفحوص إضافية؛ القياس الصحيح الوحيد بـ`--release`",
          "يجب تفعيل جامع القمامة لتسريع الحلقات الحسابية",
          "المشكلة في قناة `stable` والحل `nightly` دائمًا",
        ],
        optionsEn: [
          "Rust really is slow and the marketing promise is exaggerated",
          "Development builds are unoptimized with extra checks; the only valid measurement is --release",
          "The garbage collector must be enabled to speed compute loops",
          "The problem is the stable channel and the fix is always nightly",
        ],
        answer: 1,
        explanationAr:
          "ملفا التعريف مختلفان جذريًا؛ التطوير للتنقيح السريع والإصدار للأداء، والخلط بينهما خطأ قياس كلاسيكي.",
        explanationEn:
          "The two profiles differ radically; development is for fast debugging and release for performance, and confusing them is a classic measurement error.",
      },
      {
        questionAr:
          "مكتبة تعتمد عليها بإصدار لغوي 2018 ومشروعك بـ2021. هل يتعارض البناء؟",
        questionEn:
          "A library you depend on uses edition 2018 and your project 2021. Does the build conflict?",
        optionsAr: [
          "نعم؛ يجب ترقية المكتبة أو خفض مشروعك قسرًا",
          "نعم؛ المترجم يقبل إصدارًا لغويًا واحدًا لكل بناء",
          "لا؛ كل حزمة تترجم بقواعد إصدارها المعلن وتتعايش الإصدارات في بناء واحد بتصميم اللغة",
          "يتعارض فقط في وضع الإصدار لا التطوير",
        ],
        optionsEn: [
          "Yes; you must upgrade the library or downgrade your project",
          "Yes; the compiler accepts one edition per build",
          "No; each crate compiles by its declared edition's rules and editions coexist in one build by language design",
          "It conflicts only in release mode, not development",
        ],
        answer: 2,
        explanationAr:
          "تعايش الإصدارات هو آلية تطور اللغة دون كسر النظام البيئي، وأساس ثقة التبني الطويل.",
        explanationEn:
          "Edition coexistence is the mechanism of language evolution without breaking the ecosystem, and the basis of long-term adoption trust.",
      },
      {
        questionAr:
          "أثناء كتابة كود جديد تريد التحقق من الأنواع والملكية بأسرع ما يمكن دون تشغيل. ما الأمر؟",
        questionEn:
          "While writing new code you want to verify types and ownership as fast as possible without running. Which command?",
        optionsAr: [
          "`cargo build --release`؛ التحسين يكشف أخطاء أكثر",
          "`cargo doc`؛ التوثيق يتحقق من الأنواع ضمنيًا",
          "`rustup update`؛ تحديث السلسلة يفحص مشروعك",
          "`cargo check`؛ يتحقق دون توليد كود آلة فيكون أسرع بكثير من البناء الكامل",
        ],
        optionsEn: [
          "cargo build --release; optimization reveals more errors",
          "cargo doc; documentation implicitly verifies types",
          "rustup update; updating the toolchain checks your project",
          "cargo check; it verifies without generating machine code, far faster than a full build",
        ],
        answer: 3,
        explanationAr:
          "`check` هو حلقة التطوير اليومية مع المحرر، والبناء الكامل عند التشغيل أو النشر.",
        explanationEn:
          "check is the daily development loop with the editor; full builds are for running or shipping.",
      },
    ],
  },
  {
    slug: "rust-types-variables",
    titleAr:
      "الأنواع والمتغيرات: ثبات افتراضي وأنواع عددية دقيقة ولا تحويلات خفية",
    titleEn:
      "Types and variables: ثابت افتراضيًا, precise numeric types, and no hidden conversions",
    summaryAr:
      "لغة `Rust` صارمة الأنواع بلا مساومة: كل قيمة لها نوع معلوم وقت الترجمة، والمتغيرات ثابتة (`Immutable`) افتراضيًا حتى تعلن `mut` صراحة، والتحويلات بين الأنواع لا تحدث خفية أبدًا بل بـ`as` أو دوال تحويل آمنة. نتعلم الأنواع العددية الدقيقة — أحجام صحيحة موقعة وغير موقعة وعائمة — والمنطقي والحرفي والسلاسل، والأنواع المركبة: الصفوف (`Tuples`) والمصفوفات (`Arrays`)، والتظليل (`Shadowing`) الذي يميز `Rust` عن غيرها، والتعبيرات مقابل العبارات (`Expressions vs Statements`) التي تجعل كل كتلة قيمة. هذه الصرامة ليست عبئًا بل توثيق قابل للتنفيذ يمنع فئات أخطاء كاملة قبل التشغيل.",
    summaryEn:
      "Rust is uncompromisingly statically typed: every value has a compile-time-known type, variables are ثابت افتراضيًا until you explicitly declare mut, and conversions between types never happen hidden but via as or safe conversion functions. We learn precise numeric types—signed and unsigned integer sizes and floats—boolean and character and strings, compound types: tuples and arrays, shadowing that distinguishes Rust from others, and expressions versus statements making every block a value. This strictness is not a burden but executable documentation preventing whole error classes before runtime.",
    duration: "105 دقيقة",
    source: "https://doc.rust-lang.org/book/ch03-02-data-types.html",
    prerequisitesAr: [
      "إتمام درسَي النموذج الذهني وسلسلة الأدوات، وقدرة على إنشاء مشروع وتشغيله.",
      "معرفة الأنواع الأساسية من لغة سابقة — أعداد وسلاسل ومنطقي — للمقارنة بصرامة `Rust`.",
      "فهم ثنائي وحجم البايت تقريبًا؛ سنربط أحجام الأنواع بذاكرتها الفعلية.",
    ],
    prerequisitesEn: [
      "Completing the mental-model and toolchain lessons, able to create and run a project.",
      "Knowing basic types from a prior language—numbers, strings, booleans—to compare with Rust's strictness.",
      "Rough understanding of binary and byte sizes; we will tie type sizes to their actual memory.",
    ],
    objectivesAr: [
      "استخدام الثبات الافتراضي و`mut` الصريح والتظليل (`Shadowing`) بوعي بالفرق بينها.",
      "اختيار الأنواع العددية الدقيقة حجمًا وإشارة، وفهم التجاوز (`Overflow`) في وضعَي التطوير والإصدار.",
      "التحويل بين الأنواع صراحة بـ`as` ودوال `From`/`TryFrom` الآمنة دون فقد صامت.",
      "استخدام الصفوف والمصفوفات وفك تجميعها (`Destructuring`) بأنماط.",
      "التمييز بين التعبيرات والعبارات واستخدام قيمة الكتلة و`if` كتعبير.",
    ],
    objectivesEn: [
      "Use default immutability, explicit mut, and shadowing with awareness of their differences.",
      "Choose precise numeric types by size and sign, and understand overflow in development and release modes.",
      "Convert between types explicitly with as and safe From/TryFrom functions without silent loss.",
      "Use tuples and arrays and destructure them with patterns.",
      "Distinguish expressions from statements and use block values and if as an expression.",
    ],
    explanationAr: [
      "المتغيرات في `Rust` ثابتة افتراضيًا: `let x = 5;` لا يُعاد إسناده، ومن أراد التغيير أعلن `let mut x = 5;` صراحة. هذا يعكس الافتراضي في أغلب اللغات ويجعل التغيير قرارًا مرئيًا في الكود، فيقرأ المراجع النية فورًا ويمنع المترجم إسنادات عرضية. الثوابت (`const`) أشد: نوع معلن دائمًا وقيمة معلومة وقت الترجمة وبلا عنوان ذاكرة ثابت. والتظليل (`Shadowing`) إعادة إعلان الاسم نفسه بقيمة — وربما نوع — جديد، مفيد لتحويلات متسلسلة دون أسماء مصطنعة، وهو مختلف عن `mut` لأنه يخلق متغيرًا جديدًا فعلًا.",
      "الأنواع العددية دقيقة الحجم والإشارة: `i8` إلى `i128` و`u8` إلى `u128` و`isize`/`usize` بحجم مؤشر المنصة، و`f32`/`f64` للعائمة. الافتراضي للأعداد الصحيحة `i32` وللعائمة `f64`. الدقة تعني أنك تختار ما يناسب المجال — عمر بـ`u8`؟ لا، قد يتجاوز؛ عدّ عناصر بـ`usize`؛ مال بأعداد صحيحة بوحدات صغرى لا عائمة أبدًا. التجاوز الحسابي (`Overflow`) في بناء التطوير يسبب `panic` كاشفًا الخطأ، وفي الإصدار يلتف صامتًا افتراضيًا ما لم تستخدم دوال `checked_` أو `saturating_` أو `wrapping_` الصريحة — في الأنظمة الحساسة استخدم الصريح دائمًا.",
      "لا تحويلات خفية إطلاقًا: `i32` لا يصبح `i64` ولا `f64` تلقائيًا، بل تكتب `as` للتحويل المباشر — مع وعي أنه قد يقتطع — أو `From` للتحويلات الآمنة المضمونة، أو `TryFrom` لما قد يفشل فيعيد `Result`. هذه الصراحة تمنع فقدان دقة صامتًا يطارد لغات أخرى، وتجعل كل تحويل نقطة مراجعة مرئية. المنطقي `bool` لا يقبل أعدادًا بديلًا، والحرف `char` نقطة يونيكود كاملة بأربعة بايتات لا بايت `ASCII`، والسلاسل نوعان سنفصّلهما مع الملكية: `String` مملوكة على الكومة و`&str` شريحة مستعارة.",
      "`Rust` لغة تعبيرات (`Expression Language`): أغلب البنى تعيد قيمة — كتلة `{ }` تعيد آخر تعبير بلا فاصلة منقوطة، و`if` تعبير يُسند ناتجه، و`match` تعبير، وحتى الحلقات قد تعيد قيمة بـ`break` مع قيمة. العبارة (`Statement`) تنفّذ ولا تعيد، والفاصلة المنقوطة تحوّل التعبير إلى عبارة تلقي قيمته. هذا الأسلوب يقلل المتغيرات المؤقتة والطفرات، ويجعل تدفق القيم واضحًا. الأنواع المركبة الأساسية: صف (`Tuple`) بأنواع مختلفة وفك تجميع بأنماط، ومصفوفة (`Array`) ثابتة الحجم على المكدس بفحص حدود وقت التشغيل يسبب `panic` عند التجاوز بدل فساد ذاكرة.",
    ],
    explanationEn: [
      "Variables in Rust are ثابت افتراضيًا: let x = 5; cannot be reassigned, and whoever wants change declares let mut x = 5; explicitly. This inverts most languages' default and makes change a visible decision in code, so reviewers read intent instantly and the compiler prevents accidental assignments. Constants (const) are stricter: always annotated type, compile-time-known value, no fixed memory address. Shadowing redeclares the same name with a new value—and possibly type—useful for chained transformations without artificial names, and differs from mut because it truly creates a new variable.",
      "Numeric types are precise in size and sign: i8 to i128, u8 to u128, isize/usize at platform pointer size, and f32/f64 floats. Defaults are i32 for integers and f64 for floats. Precision means choosing what fits the domain—age in u8? No, it may overflow; element counts in usize; money in integer minor units, never floats. Arithmetic overflow in development builds panics, exposing the bug, and in release wraps silently by default unless you use explicit checked_, saturating_, or wrapping_ functions—in sensitive systems always use the explicit forms.",
      "There are no hidden conversions at all: i32 does not become i64 or f64 automatically; you write as for direct conversion—aware it may truncate—or From for guaranteed-safe conversions, or TryFrom for what may fail, returning Result. This explicitness prevents silent precision loss haunting other languages and makes every conversion a visible review point. Boolean bool accepts no numeric substitutes, char is a full four-byte Unicode scalar value not an ASCII byte, and strings are two types we will detail with ownership: owned heap String and borrowed &str slice.",
      "Rust is an expression language: most constructs return a value—a { } block returns its last expression without semicolon, if is an expression whose result is assigned, match is an expression, even loops can return a value via break with a value. A statement executes and returns nothing, and a semicolon turns an expression into a statement discarding its value. This style reduces temporaries and mutation and clarifies value flow. Basic compound types: a tuple of differing types destructured by patterns, and a fixed-size stack array with runtime bounds checking that panics on overflow instead of corrupting memory.",
    ],
    sections: [
      {
        title: {
          ar: "الثبات و`mut` والتظليل: نية مرئية في الكود",
          en: "Immutability, mut, and shadowing: visible intent in code",
        },
        paragraphs: {
          ar: [
            "ثلاث طرق للتعامل مع اسم: ثابت افتراضيًا لا يتغير، و`mut` معلن يتغير بالقيمة نفسها النوع، وتظليل يعيد الإعلان بقيمة أو نوع جديد. التظليل مثالي لتحويلات الإدخال: نص مقروء يصبح عددًا بالاسم نفسه دون `input_str` و`input_num`، وكل مرحلة ثابتة بعد إنشائها. القاعدة العملية: ابدأ ثابتًا، وأضف `mut` فقط حين يفرضه المنطق فعلًا، وفضّل التظليل للتحويلات المتسلسلة.",
            "الثوابت `const` لقيَم المجال الثابتة — حدود وأسعار ومهلات — بنوع معلن وقيمة وقت ترجمة، تُضمّن في كل استخدام. ولاحظ استنتاج الأنواع (`Type Inference`): المترجم يستنتج نوع أغلب المتغيرات من القيمة والاستخدام، فتكتب الإعلانات فقط حيث يلزم التوثيق أو الغموض، كتحويل نص إلى عدد. الاستنتاج قوي لكنه لا يخفي الأنواع؛ هي معلومة دائمًا وقت الترجمة.",
          ],
          en: [
            "Three ways to handle a name: ثابت افتراضيًا, declared mut changing with same type, and shadowing redeclaring with a new value or type. Shadowing is ideal for input transformations: read text becomes a number under the same name without input_str and input_num, each stage immutable after creation. The practical rule: start immutable, add mut only when logic truly demands it, and prefer shadowing for chained transformations.",
            "Constants const are for fixed domain values—limits, prices, timeouts—with annotated type and compile-time value, inlined at each use. Note type inference: the compiler infers most variables' types from value and use, so you annotate only where documentation or ambiguity requires, such as parsing text to a number. Inference is powerful but hides nothing; types are always compile-time known.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'const MAX_RETRIES: u32 = 3;\n\nfn main() {\n    let x = 5;              // ثابت افتراضيًا\n    let x = x + 1;          // تظليل: متغير جديد، نفس اسم\n    println!("shadowed x = {x}");\n\n    let mut counter = 0;    // mut صريح: نية ظاهرة\n    counter += 1;\n    counter += 1;\n    println!("counter = {counter}, max retries = {MAX_RETRIES}");\n\n    let input = "42";                       // &str\n    let input: u32 = input.parse().unwrap(); // مظلل u32\n    println!("parsed input = {input} (now a number)");\n}',
          explanation: {
            ar: "ثبات افتراضي وتغيير معلن بـ`mut` وتظليل للتحويلات؛ النية مرئية والمترجم يفرضها.",
            en: "Immutable by default, declared change with mut, shadowing for transformations; intent is visible and compiler-enforced.",
          },
          expectedOutput:
            "shadowed x = 6\ncounter = 2, max retries = 3\nparsed input = 42 (now a number)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `mut` إعلان نية لا مجرد إذن",
            en: "Note: mut is an intent declaration, not just permission",
          },
          body: {
            ar: "حين ترى `mut` في مراجعة كود فاسأل: لماذا يتغير هذا؟ وحين لا تراه فثق أنه ثابت طوال نطاقه. هذه القراءة السريعة للنية من أكبر مكاسب الثبات الافتراضي في فرق كبيرة.",
            en: "When you see mut in code review ask: why does this change? When you do not, trust it is fixed throughout its scope. This fast intent reading is among default immutability's biggest gains in large teams.",
          },
        },
      },
      {
        title: {
          ar: "أنواع عددية دقيقة وتحويلات صريحة بلا فقد صامت",
          en: "Precise numeric types and explicit conversions without silent loss",
        },
        paragraphs: {
          ar: [
            "اختر الحجم والإشارة بوعي بالمجال: عدّات وأحجام بـ`usize`، وقياسات قد تسلب بـ`i64`، وبايتات خام بـ`u8`، ومال بأعداد صحيحة بوحدات صغرى. التحويل بـ`as` مباشر لكنه قد يقتطع عند تصغير الحجم، فاستخدم `TryFrom` حين يكون الفشل ممكنًا فيعيد `Result` تعالجه، و`From` حين يكون التوسيع آمنًا مضمونًا. كل تحويل مرئي نقطة مراجعة، بخلاف ترقيات خفية في لغات أخرى تفقد دقة بصمت.",
            "التجاوز الحسابي صريح الأدوات: `checked_add` يعيد `Option`، و`saturating_add` يقف عند الحد، و`wrapping_add` يلتف قصدًا كما في التجزئة. في الأنظمة المالية والأمنية لا تترك التجاوز لسلوك ملف تعريف البناء؛ اختر الدالة الصريحة التي تعبّر عن سياسة مجالك. الجدول التالي يلخص قرارات الأنواع والتحويل اليومية.",
          ],
          en: [
            "Choose size and sign with domain awareness: counts and sizes in usize, possibly negative measures in i64, raw bytes in u8, money in integer minor units. Conversion with as is direct but may truncate when narrowing, so use TryFrom when failure is possible, returning a Result you handle, and From when widening is guaranteed safe. Every conversion is a visible review point, unlike hidden promotions in other languages silently losing precision.",
            "Arithmetic overflow has explicit tools: checked_add returns Option, saturating_add stops at the limit, wrapping_add wraps deliberately as in hashing. In financial and security systems do not leave overflow to build-profile behavior; choose the explicit function expressing your domain policy. The table below summarizes daily type and conversion decisions.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let count: usize = 42;              // أحجام وأعداد\n    let temperature: i64 = -7;           // قد يكون سالبًا\n    let price_cents: u64 = 1999;        // مال: وحدات صغرى صحيحة\n    println!("count={count} temp={temperature} price_cents={price_cents}");\n\n    let big: i64 = 300;\n    let small: u8 = u8::try_from(big).unwrap_or(255); // مفحوص، بلا اقتطاع\n    println!("300 as u8 checked -> {small}");\n\n    let widened: i64 = i64::from(42i32); // توسيع آمن مضمون\n    println!("widened = {widened}");\n\n    let max = u8::MAX;\n    println!("checked_add overflow: {:?}", max.checked_add(1));\n    println!("saturating_add overflow: {}", max.saturating_add(1));\n}',
          explanation: {
            ar: "أحجام وإشارات بوعي بالمجال وتحويلات مفحوصة وتجاوز صريح السياسة؛ لا فقد ولا التفاف صامتان.",
            en: "Sizes and signs with domain awareness, checked conversions, and explicit overflow policy; no silent loss or wrapping.",
          },
          expectedOutput:
            "count=42 temp=-7 price_cents=1999\n300 as u8 checked -> 255\nwidened = 42\nchecked_add overflow: None\nsaturating_add overflow: 255",
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار النوع العددي والتحويل",
            en: "Decision table: choosing numeric types and conversions",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا", "قرارك العملي"],
            en: ["Situation", "Choice", "Why", "Your practical decision"],
          },
          rows: [
            {
              cellsAr: [
                "عدّ عناصر أو حجم أو فهرس",
                "`usize`",
                "بحجم مؤشر المنصة ويطابق واجهات المجموعات",
                "الافتراضي للأحجام والفهارس",
              ],
              cellsEn: [
                "Element count, size, or index",
                "usize",
                "Platform pointer size, matches collection APIs",
                "Default for sizes and indexes",
              ],
            },
            {
              cellsAr: [
                "مال وأسعار",
                "عدد صحيح بوحدات صغرى",
                "العائمة لا تمثل الكسور العشرية بدقة",
                "سنتات بـ`i64`/`u64` أبدًا `f64`",
              ],
              cellsEn: [
                "Money and prices",
                "Integer minor units",
                "Floats cannot represent decimal fractions exactly",
                "Cents in i64/u64, never f64",
              ],
            },
            {
              cellsAr: [
                "تصغير حجم قد يفشل",
                "`TryFrom`",
                "يعيد `Result` تعالجه بدل اقتطاع صامت",
                "`as` فقط حين الاقتطاع مقصود ومبرر",
              ],
              cellsEn: [
                "Narrowing that may fail",
                "TryFrom",
                "Returns a Result you handle instead of silent truncation",
                "as only when truncation is intended and justified",
              ],
            },
            {
              cellsAr: [
                "تجاوز حسابي حساس",
                "`checked_`/`saturating_`",
                "سياسة مجال صريحة لا سلوك ملف بناء",
                "اختر الدالة المعبرة عن سياستك",
              ],
              cellsEn: [
                "Sensitive arithmetic overflow",
                "checked_/saturating_",
                "Explicit domain policy, not build-profile behavior",
                "Choose the function expressing your policy",
              ],
            },
            {
              cellsAr: [
                "قياسات علمية عائمة",
                "`f64` افتراضيًا",
                "دقة مضاعفة بكلفة مقبولة غالبًا",
                "`f32` فقط لرسوم أو ذاكرة مضغوطة",
              ],
              cellsEn: [
                "Floating scientific measures",
                "f64 by default",
                "Double precision at usually acceptable cost",
                "f32 only for graphics or tight memory",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `as` يقتطع بصمت عند تصغير الحجم",
            en: "Warning: as truncates silently when narrowing",
          },
          body: {
            ar: "`300i64 as u8` يعطي 44 دون أي إنذار. استخدم `TryFrom` للتصغير الممكن فشله، واحصر `as` في تحويلات مقصودة موثقة كاستخراج بايتات تجزئة.",
            en: "300i64 as u8 yields 44 with no warning. Use TryFrom for narrowing that may fail, and confine as to intended, documented conversions like extracting hash bytes.",
          },
        },
      },
      {
        title: {
          ar: "تعبيرات وصفوف ومصفوفات: كل كتلة قيمة",
          en: "Expressions, tuples, and arrays: every block is a value",
        },
        paragraphs: {
          ar: [
            "لأن `Rust` لغة تعبيرات، يُسند ناتج `if` مباشرة ويعيد `match` قيمة وتعيد الكتلة آخر تعبيرها، فتختفي متغيرات مؤقتة وطفرات كثيرة. الفاصلة المنقوطة هي الفرق الحاسم: `5` قيمة، و`5;` عبارة تلقيها. خطأ المبتدئ الشهير فاصلة زائدة في آخر دالة فيعيد `()` بدل القيمة المطلوبة، ورسالة المترجم تشير إليها بدقة.",
            "الصفوف تجمع أنواعًا مختلفة — إحداثيات ونتائج دوال متعددة — وتفكك بأنماط في `let`. المصفوفات ثابتة الحجم على المكدس، مناسبة لبيانات معلومة العدد كأيام الأسبوع أو مفاتيح تجزئة، وفحص حدودها وقت التشغيل يسبب `panic` آمنًا بدل قراءة ذاكرة غريبة. للبيانات متغيرة الحجم ستستخدم `Vec` في وحدة المجموعات.",
          ],
          en: [
            "Because Rust is an expression language, if results assign directly, match returns a value, and a block returns its last expression, eliminating many temporaries and mutations. The semicolon is the decisive difference: 5 is a value, 5; is a statement discarding it. The famous beginner error is an extra semicolon at a function's end returning () instead of the wanted value, and the compiler message points to it precisely.",
            "Tuples group differing types—coordinates, multiple function results—and destructure by patterns in let. Arrays are fixed-size on the stack, suited to known-count data like weekdays or hash keys, and their runtime bounds checking panics safely instead of reading foreign memory. For variable-size data you will use Vec in the collections unit.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let score = 85;\n    let grade = if score >= 90 { "A" } else if score >= 80 { "B" } else { "C" };\n    println!("score={score} grade={grade}");\n\n    let point = (3.0f64, 4.0f64);\n    let (x, y) = point; // تفكيك بنمط\n    let distance = (x * x + y * y).sqrt();\n    println!("point=({x}, {y}) distance={distance}");\n\n    let days = ["Mon", "Tue", "Wed", "Thu", "Fri"];\n    println!("workdays={} first={} last={}", days.len(), days[0], days[4]);\n\n    let doubled = {\n        let base = 21;\n        base * 2 // قيمة كتلة: بلا فاصلة منقوطة\n    };\n    println!("doubled = {doubled}");\n}',
          explanation: {
            ar: "`if` وكتل تعيد قيمًا، وصفوف تفكك بأنماط، ومصفوفات ثابتة بفحص حدود آمن.",
            en: "if and blocks return values, tuples destructure by patterns, and fixed arrays have safe bounds checking.",
          },
          expectedOutput:
            "score=85 grade=B\npoint=(3, 4) distance=5\nworkdays=5 first=Mon last=Fri\ndoubled = 42",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فضّل التعبير على الطفرة",
            en: "Tip: prefer expressions over mutation",
          },
          body: {
            ar: "بدل إعلان `mut` ثم إسناد في فروع، أسند ناتج `if` أو `match` مباشرة لمتغير ثابت. كود أقل حالة متغيرة وأسهل مراجعة، والمترجم يتحقق أن كل فرع يعيد النوع نفسه.",
            en: "Instead of declaring mut then assigning in branches, assign the if or match result directly to an immutable variable. Less mutable state, easier review, and the compiler verifies every branch returns the same type.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: فاصلة منقوطة زائدة تلقي قيمة الدالة",
          en: "Pitfall: an extra semicolon discarding a function's value",
        },
        body: {
          ar: "آخر تعبير بفاصلة منقوطة يحوّل الإرجاع إلى `()` فيرفض المترجم النوع. اقرأ رسالته: غالبًا يشير للفاصلة نفسها؛ احذفها ليعيد التعبير قيمته.",
          en: "A final expression with semicolon turns the return into (), and the compiler rejects the type. Read its message: it usually points at the semicolon itself; remove it so the expression returns its value.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مال بعائمة وتجاوز بلا سياسة صريحة",
          en: "Security pitfall: money in floats and overflow without explicit policy",
        },
        body: {
          ar: "`f64` لا يمثل 0.1 بدقة فتتراكم أخطاء فوترة، والتجاوز الصامت في الإصدار قد يقلب رصيدًا. مال بأعداد صحيحة صغرى وتجاوز بدوال `checked_` في المسارات الحساسة.",
          en: "f64 cannot represent 0.1 exactly so billing errors accumulate, and silent release overflow can flip a balance. Money in integer minor units and overflow via checked_ functions in sensitive paths.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `mut` في كل مكان إلغاء لميزة الثبات",
          en: "Pitfall: mut everywhere cancelling immutability's benefit",
        },
        body: {
          ar: "إعلان كل شيء قابلًا للتغيير يعيد فوضى اللغات الأخرى ويفقد قراءة النية. ابدأ ثابتًا وأضف `mut` فقط حيث يفرضه المنطق، وفضّل التظليل والتعبيرات.",
          en: "Declaring everything mutable restores other languages' chaos and loses intent reading. Start immutable, add mut only where logic demands, and prefer shadowing and expressions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حوّل إدخالًا بالتظليل واحسب بلا طفرات",
          en: "Exercise 1: transform input with shadowing and compute without mutation",
        },
        prompt: {
          ar: "ابدأ بنص درجة حرارة مئوية، وظلّله عددًا عائمًا، ثم احسب فهرنهايت وتصنيفًا نصيًا بتعبير `if`، واطبع كل مرحلة؛ دون أي `mut` في البرنامج كله.",
          en: "Start with a Celsius temperature text, shadow it as a float, then compute Fahrenheit and a textual classification with an if expression, printing each stage; with no mut anywhere in the program.",
        },
        requirements: {
          ar: [
            "تظليل واحد على الأقل يغير النوع من نص إلى عدد.",
            "التصنيف ناتج تعبير `if` مسند لمتغير ثابت.",
            "لا `mut` إطلاقًا في الحل.",
          ],
          en: [
            "At least one shadowing changing type from text to number.",
            "Classification is an if-expression result assigned to an immutable variable.",
            "No mut at all in the solution.",
          ],
        },
        hint: {
          ar: "`parse::<f64>()` يحتاج إعلان نوع أو سياقًا؛ التظليل مع إعلان النوع يحل الغموض ويوثق التحويل.",
          en: "parse::<f64>() needs a type annotation or context; shadowing with annotation resolves ambiguity and documents the conversion.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let celsius = "36.5";\n    let celsius: f64 = celsius.parse().unwrap(); // مظلل: &str -> f64\n    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;\n    let label = if celsius >= 30.0 {\n        "hot"\n    } else if celsius >= 15.0 {\n        "mild"\n    } else {\n        "cold"\n    };\n    println!("{celsius} C = {fahrenheit:.1} F ({label})");\n}',
          explanation: {
            ar: "تحويل بالتظليل وحساب وتصنيف بتعبيرات ثابتة؛ لا طفرات ولا أسماء مؤقتة مصطنعة.",
            en: "Shadowing conversion and immutable expression computation and classification; no mutation and no artificial temporary names.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إحصاءات مصفوفة بتحويلات وتجاوز مفحوصين",
          en: "Exercise 2: array statistics with checked conversions and overflow",
        },
        prompt: {
          ar: "لديك مصفوفة درجات `u8`، احسب المجموع بـ`u32` بتحويل صريح، والمتوسط عائمًا، وأعلى درجة وأدناها، وجرّب تحويل مجموع كبير إلى `u8` بـ`TryFrom` وعالج فشله بطباعة واضحة.",
          en: "Given an array of u8 grades, compute the sum in u32 with explicit conversion, the average as float, the highest and lowest grade, and try converting a large sum to u8 with TryFrom, handling its failure with a clear message.",
        },
        requirements: {
          ar: [
            "كل تحويل بين الأنواع صريح ومرئي في الكود.",
            "فشل `TryFrom` معالج بـ`match` لا `unwrap` أعمى.",
            "المجموع لا يتجاوز لأن نوعه أوسع من عناصر المصفوفة بوعي.",
          ],
          en: [
            "Every type conversion explicit and visible in code.",
            "TryFrom failure handled with match, not blind unwrap.",
            "The sum cannot overflow because its type is deliberately wider than the array elements.",
          ],
        },
        hint: {
          ar: "اجمع في `u32` منذ البداية بتحويل كل عنصر بـ`u32::from`، فتتجنب تجاوز `u8` أصلًا بدل معالجته لاحقًا.",
          en: "Accumulate in u32 from the start converting each element with u32::from, avoiding u8 overflow entirely instead of handling it later.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let grades: [u8; 5] = [88, 92, 75, 100, 64];\n    let sum: u32 = grades.iter().map(|g| u32::from(*g)).sum();\n    let average = f64::from(sum) / grades.len() as f64;\n    let max = grades.iter().max().unwrap();\n    let min = grades.iter().min().unwrap();\n    println!("sum={sum} average={average:.1} max={max} min={min}");\n\n    match u8::try_from(sum) {\n        Ok(v) => println!("sum fits u8: {v}"),\n        Err(_) => println!("sum {sum} does not fit u8 (مفحوص، بلا اقتطاع)"),\n    }\n}',
          explanation: {
            ar: "توسيع آمن بـ`From` وتصغير مفحوص بـ`TryFrom`؛ كل تحويل قرار مرئي لا فقد صامت.",
            en: "Safe widening with From and checked narrowing with TryFrom; every conversion a visible decision, no silent loss.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثبات افتراضي و`mut` معلن وتظليل للتحويلات؛ النية مرئية والمترجم يفرضها.",
      "أنواع عددية دقيقة حجمًا وإشارة تختارها بوعي بالمجال، ومال بأعداد صحيحة صغرى أبدًا عائمة.",
      "لا تحويلات خفية: `as` مقصود موثق، و`From` آمن، و`TryFrom` مفحوص يعيد `Result`.",
      "التجاوز سياسة صريحة بدوال `checked_` و`saturating_` و`wrapping_` لا سلوك ملف بناء.",
      "`Rust` لغة تعبيرات: كتل و`if` و`match` تعيد قيمًا، والفاصلة المنقوطة تلقيها.",
    ],
    takeawaysEn: [
      "Immutable by default, declared mut, shadowing for transformations; intent visible and compiler-enforced.",
      "Precise numeric types by size and sign chosen with domain awareness, and money in integer minor units, never floats.",
      "No hidden conversions: as intended and documented, From safe, TryFrom checked returning Result.",
      "Overflow is explicit policy via checked_, saturating_, and wrapping_ functions, not build-profile behavior.",
      "Rust is an expression language: blocks, if, and match return values, and a semicolon discards them.",
    ],
    glossary: [
      {
        term: "Immutability",
        definition: {
          ar: "ثبات المتغير افتراضيًا حتى يُعلن `mut` صراحة؛ التغيير قرار مرئي في الكود.",
          en: "Variables fixed by default until mut is explicitly declared; change is a visible code decision.",
        },
      },
      {
        term: "Shadowing",
        definition: {
          ar: "إعادة إعلان الاسم نفسه بقيمة أو نوع جديد، مثالي لتحويلات متسلسلة بلا أسماء مصطنعة.",
          en: "Redeclaring the same name with a new value or type, ideal for chained transformations without artificial names.",
        },
      },
      {
        term: "Type Inference",
        definition: {
          ar: "استنتاج المترجم أنواع المتغيرات من القيمة والاستخدام، مع بقائها معلومة تمامًا وقت الترجمة.",
          en: "The compiler inferring variable types from value and use, while they remain fully compile-time known.",
        },
      },
      {
        term: "Overflow",
        definition: {
          ar: "تجاوز قيمة الحد الأقصى لنوعها؛ `panic` في التطوير والتفاف في الإصدار ما لم تستخدم دوال صريحة.",
          en: "A value exceeding its type's maximum; panic in development and wrapping in release unless explicit functions are used.",
        },
      },
      {
        term: "Expression vs Statement",
        definition: {
          ar: "التعبير يعيد قيمة والعبارة تنفّذ وتلقيها؛ الفاصلة المنقوطة تحوّل الأول إلى الثانية.",
          en: "An expression returns a value and a statement executes discarding it; a semicolon turns the former into the latter.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// rust-types-variables-demo.js\n// يحاكي ثباتًا وتظليلًا وتحويلات مفحوصة.\nlet x = 5; x = x + 1; // تظليل في Rust: ربط جديد\nconsole.log("shadowed x = " + x);\nlet input = "42"; input = parseInt(input, 10);\nconsole.log("parsed input = " + input + " (now a number)");\nconsole.log("300 as u8 checked -> 255 (no silent truncation)");\nconsole.log("checked_add overflow: None; saturating: 255");\nconst grade = 85 >= 80 ? "B" : "C";\nconsole.log("score=85 grade=" + grade + " (if is an expression)");',
    quiz: [
      {
        questionAr:
          "متغير معلن بـ`let` دون `mut` ثم أُعيد إسناده لاحقًا. ماذا يحدث؟",
        questionEn:
          "A variable declared with let without mut is later reassigned. What happens?",
        optionsAr: [
          "يرفض المترجم وقت الترجمة؛ الثبات افتراضي والتغيير يحتاج `mut` معلنًا أو تظليلًا",
          "يعمل ويتغير بصمت كما في أغلب اللغات",
          "يتحول تلقائيًا إلى ثابت `const`",
          "يسبب `panic` وقت التشغيل عند الإسناد",
        ],
        optionsEn: [
          "The compiler rejects it at compile time; immutability is default and change needs declared mut or shadowing",
          "It works and changes silently as in most languages",
          "It automatically becomes a const",
          "It panics at runtime on assignment",
        ],
        answer: 0,
        explanationAr:
          "الثبات الافتراضي يجعل التغيير قرارًا مرئيًا يفرضه المترجم، لا مفاجأة وقت تشغيل.",
        explanationEn:
          "Default immutability makes change a visible compiler-enforced decision, not a runtime surprise.",
      },
      {
        questionAr:
          "نظام فوترة يخزن الأسعار بـ`f64` وتتراكم فروق سنتات. ما الإصلاح الجذري؟",
        questionEn:
          "A billing system stores prices in f64 and cent differences accumulate. What is the root fix?",
        optionsAr: [
          "تقريب كل عملية لخانتين عشريتين قبل الحفظ",
          "تخزين المال بأعداد صحيحة بوحدات صغرى كالسنتات، لأن العائمة لا تمثل الكسور العشرية بدقة",
          "استخدام `f32` الأسرع فيقل تراكم الخطأ",
          "مضاعفة الدقة بضرب الأسعار في ألف عائمًا",
        ],
        optionsEn: [
          "Round every operation to two decimals before saving",
          "Store money as integer minor units like cents, because floats cannot represent decimal fractions exactly",
          "Use faster f32 so error accumulates less",
          "Double precision by multiplying prices by a thousand as float",
        ],
        answer: 1,
        explanationAr:
          "المشكلة تمثيلية لا تقريبية؛ الأعداد الصحيحة الصغرى دقيقة تمامًا لعمليات المال.",
        explanationEn:
          "The problem is representational, not rounding; integer minor units are exact for money operations.",
      },
      {
        questionAr:
          "تحويل `300i64` إلى `u8` بـ`as` أعطى 44 دون إنذار. ما البديل الآمن حين الفشل ممكن؟",
        questionEn:
          "Converting 300i64 to u8 with as gave 44 with no warning. What is the safe alternative when failure is possible?",
        optionsAr: [
          "`as` مرتين متتاليتين لتأكيد القصد",
          "تخزين القيمة في `f64` ثم تحويلها",
          "`u8::try_from` الذي يعيد `Result` تعالجه صراحة بدل اقتطاع صامت",
          "تجاهل النتيجة لأن 44 قيمة صالحة عدديًا",
        ],
        optionsEn: [
          "as twice in a row to confirm intent",
          "Storing the value in f64 then converting",
          "u8::try_from returning a Result you handle explicitly instead of silent truncation",
          "Ignoring the result because 44 is a numerically valid value",
        ],
        answer: 2,
        explanationAr:
          "`as` يقتطع قصدًا؛ التصغير الممكن فشله يستحق فحصًا يعيد خطأً قابلًا للمعالجة.",
        explanationEn:
          "as truncates deliberately; narrowing that may fail deserves a check returning a handleable error.",
      },
      {
        questionAr:
          "دالة يجب أن تعيد عددًا لكن آخر سطر فيها `value;` بفاصلة منقوطة. ما النتيجة؟",
        questionEn:
          "A function must return a number but its last line is value; with a semicolon. What is the result?",
        optionsAr: [
          "تعيد القيمة عاديًا والفاصلة زخرفة اختيارية",
          "تعيد صفرًا افتراضيًا كقيمة عددية",
          "تسبب `panic` وقت التشغيل عند الاستدعاء",
          "تعيد `()` لأن الفاصلة حوّلت التعبير إلى عبارة تلقي قيمته، فيرفض المترجم عدم تطابق النوع",
        ],
        optionsEn: [
          "It returns the value normally; the semicolon is optional decoration",
          "It returns zero by default as a numeric value",
          "It panics at runtime when called",
          "It returns () because the semicolon turned the expression into a value-discarding statement, so the compiler rejects the type mismatch",
        ],
        answer: 3,
        explanationAr:
          "في لغة تعبيرات الفاصلة المنقوطة قرار دلالي: قيمة تُعاد أو تُلقى.",
        explanationEn:
          "In an expression language the semicolon is a semantic decision: a value returned or discarded.",
      },
    ],
  },
];
