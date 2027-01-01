import type { CourseLesson } from "@/data/course-types";

export const rustUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "rust-traits-generics",
    titleAr: "السمات والعموميات: تجريد بلا وراثة وإرسال ثابت أو ديناميكي بوعي",
    titleEn:
      "Traits and generics: abstraction without inheritance, static or dynamic dispatch deliberately",
    summaryAr:
      "السمات (`Traits`) هي تجريد `Rust` الأساسي بدل واجهات ووراثة الأصناف: عقد سلوك تنفذه أنواع متعددة، وعموميات (`Generics`) بحدود سمات تجعل دوال وبنى تعمل على أنواع كثيرة بسلامة أنواع كاملة وإرسال ثابت صفري الكلفة. كائنات السمات (`Trait Objects`) بإرسال ديناميكي تجمع أنواعًا مختلفة وقت التشغيل بكلفة مؤشر جدول افتراضي واعية. نتعلم تعريف سمات وتنفيذها لأنواعنا ولأنواع خارجية بقاعدة اليتيم، وحدودًا واشتقاقات، وسمات مكتبة قياسية أساسية، واختيار إرسال ثابت أو ديناميكي بكلفة ومرونة.",
    summaryEn:
      "Traits are Rust's core abstraction instead of class interfaces and inheritance: a behavior contract multiple types implement, and generics with trait bounds making functions and structures work over many types with full type safety and zero-cost static dispatch. Trait objects with dynamic dispatch gather differing types at runtime at a conscious virtual-table pointer cost. We learn defining traits and implementing them for our types and external types under the orphan rule, bounds and derives, core standard-library traits, and choosing static or dynamic dispatch by cost and flexibility.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch10-02-traits.html",
    prerequisitesAr: [
      "إتمام دروس البنى والتعدادات والمجموعات والمكرِّرات؛ السمات تجمعها تجريدًا.",
      "معرفة واجهات أو عموميات من لغة سابقة للمقارنة بإرسال ثابت وديناميكي.",
      "فهم الملكية والاستعارة في تواقيع الأساليب `self` و`&self`.",
    ],
    prerequisitesEn: [
      "Completing structs, enums, collections, and iterators; traits abstract over them.",
      "Knowing interfaces or generics from a prior language to compare static and dynamic dispatch.",
      "Understanding ownership and borrowing in method self and &self signatures.",
    ],
    objectivesAr: [
      "تعريف سمات بعقود سلوك وتنفيذها لأنواع متعددة بلا وراثة.",
      "كتابة دوال وبنى عمومية بحدود سمات دقيقة لا أوسع من الحاجة.",
      "التمييز بين إرسال ثابت عمومي وديناميكي كائن سمة بكلفة ومرونة.",
      "استخدام سمات قياسية: `Display` و`Debug` و`Clone` و`PartialEq` و`Iterator`.",
      "تطبيق قاعدة اليتيم ولفّ أنواع خارجية لتنفيذ سمات عليها بوعي.",
    ],
    objectivesEn: [
      "Define behavior-contract traits and implement them for multiple types without inheritance.",
      "Write generic functions and structures with precise trait bounds no wider than needed.",
      "Distinguish generic static dispatch from trait-object dynamic dispatch by cost and flexibility.",
      "Use standard traits: Display, Debug, Clone, PartialEq, and Iterator.",
      "Apply the orphan rule and wrap external types to implement traits on them deliberately.",
    ],
    explanationAr: [
      "السمة (`Trait`) عقد سلوك: أساليب مطلوبة وأخرى افتراضية مبنية عليها، ينفذها أي نوع بلا علاقة وراثة بين المنفذين. دالة تقبل عمومية بحد سمة (`impl Trait` أو `<T: Trait>`) تعمل على كل منفذ بسلامة أنواع وإرسال ثابت: المترجم يولّد نسخة متخصصة لكل نوع (`Monomorphization`) فلا كلفة وقت تشغيل، بثمن حجم ثنائي ووقت ترجمة. هذا تجريد `Rust` اليومي: سلوك مشترك بلا تسلسل أصناف هش.",
      "كائن السمة (`dyn Trait`) إرسال ديناميكي: مؤشر بيانات وجدول أساليب افتراضي (`VTable`) يجمع أنواعًا مختلفة في قائمة واحدة وقت التشغيل، بكلفة استدعاء غير مباشر ومنع تضمين. تحتاجه حين تختلف الأنواع فعليًا في مجموعة واحدة — إضافات، معالجات أحداث، أشكال رسومية — أو لتقليل حجم ثنائي وترجمة. قاعدة الاختيار: عمومية ثابتة افتراضيًا، وديناميكية حين تفرضها مجموعة غير متجانسة أو حدود واجهة مستقرة. سمات بأساليب عمومية أو إرجاع `Self` قد لا تصلح كائنات؛ سلامة الكائن (`Object Safety`) قيد تصميم واعٍ.",
      "قاعدة اليتيم (`Orphan Rule`) تمنع تنفيذ سمة خارجية على نوع خارجي، حماية لتماسك النظام البيئي من تنفيذات متعارضة. الحل لفّ النوع الخارجي في بنية صف محلية (`Newtype`) وتنفيذ السمة عليها، نمط يفيد أيضًا تمييز وحدات ومعرفات. اشتقاقات (`Derive`) تولّد تنفيذات قياسية: `Debug` للتنقيح و`Clone` للاستنساخ و`PartialEq` للمقارنة و`Default` لقيم افتراضية. سمات قياسية كـ`Display` لعرض مستخدم و`From` للتحويل و`Iterator` للتجول عقود نظام بيئي كامل يتعاون عبرها.",
      "حدود السمات (`Trait Bounds`) دقيقة بقدر الحاجة: دالة ترتيب تحتاج `Ord` لا كل شيء، ودالة طباعة `Display` فقط. حدود أوسع من الحاجة تقصي منفذين صالحين وتكشف تفاصيل داخلية. أنواع مرتبطة (`Associated Types`) في سمات كـ`Iterator::Item` تعلن نوع مخرج واحدًا لكل تنفيذ، مقابل عمومية تسمح بتنفيذات متعددة. تصميم سمة جيدة عقد صغير متماسك بأساليب افتراضية سخية فوق مطلوبة قليلة، كما سمات المكتبة القياسية النموذجية.",
    ],
    explanationEn: [
      "A trait is a behavior contract: required methods and default methods built on them, implemented by any type with no inheritance relation among implementers. A function accepting a generic trait bound (impl Trait or <T: Trait>) works over every implementer with type safety and static dispatch: the compiler generates a specialized version per type (monomorphization) at no runtime cost, at binary-size and compile-time price. This is daily Rust abstraction: shared behavior without fragile class hierarchies.",
      "A trait object (dyn Trait) is dynamic dispatch: a data pointer and virtual method table (vtable) gathering differing types in one runtime list, at indirect-call cost and no inlining. You need it when types truly differ in one collection—plugins, event handlers, graphic shapes—or to reduce binary size and compilation. The choice rule: static generics by default, dynamic when a heterogeneous collection or stable interface boundary demands it. Traits with generic methods or Self returns may not suit objects; object safety is a deliberate design constraint.",
      "The orphan rule forbids implementing an external trait on an external type, protecting ecosystem coherence from conflicting implementations. The solution wraps the external type in a local tuple struct (newtype) and implements the trait on it, a pattern also distinguishing units and identifiers. Derives generate standard implementations: Debug for debugging, Clone for cloning, PartialEq for comparison, Default for default values. Standard traits like Display for user presentation, From for conversion, and Iterator for iteration are whole-ecosystem contracts cooperating through them.",
      "Trait bounds are as precise as needed: a sorting function needs Ord, not everything; a printing function only Display. Wider-than-needed bounds exclude valid implementers and leak internals. Associated types in traits like Iterator::Item declare one output type per implementation, versus generics allowing multiple implementations. A good trait design is a small coherent contract with generous default methods over few required ones, like model standard-library traits.",
    ],
    sections: [
      {
        title: {
          ar: "سمة عقدًا وتنفيذات متعددة بلا وراثة",
          en: "A trait as contract with multiple implementations, no inheritance",
        },
        paragraphs: {
          ar: [
            "سمة ملخص بأساليب مطلوبة وافتراضية، تنفذها بنيتا مقال وتغريدة مختلفتان تمامًا، ودالة عمومية تقبل أي منفذ. لا علاقة وراثة بين المنفذين؛ العقد وحده يجمعهما. أسلوب افتراضي يبنى على مطلوب فيقلل تكرار التنفيذات.",
            "حد السمة في التوقيع يعلن حاجة الدالة بدقة، والمترجم يرفض نوعًا لا ينفذها وقت الترجمة برسالة واضحة. سلامة أنواع كاملة بلا فحوص وقت تشغيل ولا إرسال ديناميكي.",
          ],
          en: [
            "A summary trait with required and default methods, implemented by two completely different article and tweet structures, and a generic function accepting any implementer. No inheritance relation between implementers; the contract alone unites them. A default method builds on a required one reducing implementation repetition.",
            "The trait bound in the signature declares the function's need precisely, and the compiler rejects a non-implementing type at compile time with a clear message. Full type safety with no runtime checks or dynamic dispatch.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'trait Summary {\n    fn headline(&self) -> String;\n    fn summarize(&self) -> String {\n        format!("{} ...", self.headline())\n    }\n}\n\nstruct Article { title: String, author: String }\nstruct Tweet { user: String, text: String }\n\nimpl Summary for Article {\n    fn headline(&self) -> String {\n        format!("{} by {}", self.title, self.author)\n    }\n}\n\nimpl Summary for Tweet {\n    fn headline(&self) -> String {\n        format!("@{}: {}", self.user, self.text)\n    }\n}\n\nfn notify(item: &impl Summary) {\n    println!("breaking: {}", item.summarize());\n}\n\nfn main() {\n    notify(&Article { title: "Ownership".into(), author: "Sara".into() });\n    notify(&Tweet { user: "omar".into(), text: "traits are contracts".into() });\n}',
          explanation: {
            ar: "عقد سمة واحد ومنفذان مختلفان ودالة عمومية ثابتة الإرسال؛ تجريد بلا وراثة ولا كلفة وقت تشغيل.",
            en: "One trait contract, two different implementers, and a static-dispatch generic function; abstraction with no inheritance or runtime cost.",
          },
          expectedOutput:
            "breaking: Ownership by Sara ...\nbreaking: @omar: traits are contracts ...",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أساليب افتراضية فوق مطلوبة قليلة",
            en: "Note: default methods over few required ones",
          },
          body: {
            ar: "صمم سمة بمطلوب أو اثنين وافتراضيات سخية مبنية عليهما؛ المنفذ يكتب القليل ويكسب الكثير، والعقد يبقى صغيرًا متماسكًا قابلًا للتنفيذ.",
            en: "Design a trait with one or two required methods and generous defaults built on them; implementers write little and gain much, and the contract stays small and implementable.",
          },
        },
      },
      {
        title: {
          ar: "إرسال ثابت عمومي مقابل ديناميكي كائن سمة",
          en: "Static generic dispatch versus dynamic trait-object dispatch",
        },
        paragraphs: {
          ar: [
            "قائمة أشكال مختلفة الأنواع تحتاج كائنات سمات `Box<dyn Shape>` تجمعها وقت التشغيل بإرسال ديناميكي. دالة عمومية على نوع واحد أسرع بتخصص مترجم وتضمين. الاختيار بوعي: تجانس وسرعة للثابت، وعدم تجانس ومرونة للديناميكي.",
            "جدول القرار التالي يقارن الإرسالين بكلفة ومرونة وحجم ثنائي وحدود واجهة.",
          ],
          en: [
            "A list of differently-typed shapes needs trait objects Box<dyn Shape> gathering them at runtime with dynamic dispatch. A generic function over one type is faster via compiler specialization and inlining. Choose deliberately: homogeneity and speed for static, heterogeneity and flexibility for dynamic.",
            "The decision table below compares the two dispatches by cost, flexibility, binary size, and interface boundaries.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'trait Shape {\n    fn area(&self) -> f64;\n}\n\nstruct Circle { radius: f64 }\nstruct Square { side: f64 }\n\nimpl Shape for Circle {\n    fn area(&self) -> f64 { std::f64::consts::PI * self.radius * self.radius }\n}\nimpl Shape for Square {\n    fn area(&self) -> f64 { self.side * self.side }\n}\n\nfn total_area(shapes: &[Box<dyn Shape>]) -> f64 {\n    shapes.iter().map(|s| s.area()).sum()\n}\n\nfn main() {\n    let shapes: Vec<Box<dyn Shape>> = vec![\n        Box::new(Circle { radius: 1.0 }),\n        Box::new(Square { side: 2.0 }),\n        Box::new(Circle { radius: 2.0 }),\n    ];\n    println!("total area: {:.2}", total_area(&shapes));\n}',
          explanation: {
            ar: "أنواع مختلفة في قائمة واحدة بكائنات سمات وإرسال ديناميكي واعٍ بكلفته مقابل مرونته.",
            en: "Different types in one list via trait objects and dynamic dispatch conscious of its cost versus flexibility.",
          },
          expectedOutput: "total area: 19.71",
        },
        table: {
          title: {
            ar: "جدول قرار: إرسال ثابت أو ديناميكي",
            en: "Decision table: static or dynamic dispatch",
          },
          headers: {
            ar: ["الموقف", "الإرسال", "الكلفة والمكسب", "قرارك العملي"],
            en: [
              "Situation",
              "Dispatch",
              "Cost and gain",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "نوع واحد معروف وقت ترجمة",
                "ثابت عمومي",
                "تخصص وتضمين بلا كلفة وقت تشغيل",
                "الافتراضي دائمًا",
              ],
              cellsEn: [
                "One compile-time-known type",
                "Static generic",
                "Specialization and inlining, no runtime cost",
                "Always the default",
              ],
            },
            {
              cellsAr: [
                "قائمة أنواع مختلفة وقت تشغيل",
                "ديناميكي `dyn`",
                "جدول افتراضي مقابل مرونة تجميع",
                "إضافات ومعالجات وأشكال مختلطة",
              ],
              cellsEn: [
                "Runtime list of different types",
                "Dynamic dyn",
                "Vtable cost versus gathering flexibility",
                "Plugins, handlers, mixed shapes",
              ],
            },
            {
              cellsAr: [
                "حجم ثنائي أو ترجمة مؤلمة",
                "ديناميكي أحيانًا",
                "نسخة واحدة بدل تخصصات كثيرة",
                "قس قبل التضحية بسرعة",
              ],
              cellsEn: [
                "Painful binary size or compilation",
                "Sometimes dynamic",
                "One version instead of many specializations",
                "Measure before sacrificing speed",
              ],
            },
            {
              cellsAr: [
                "حدود واجهة مكتبة مستقرة",
                "ديناميكي غالبًا",
                "إخفاء أنواع داخلية خلف عقد",
                "واجهات عامة طويلة العمر",
              ],
              cellsEn: [
                "Stable library interface boundary",
                "Usually dynamic",
                "Hiding internal types behind contract",
                "Long-lived public interfaces",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كائن سمة ليس افتراضيًا لكل تجريد",
            en: "Warning: trait objects are not the default for every abstraction",
          },
          body: {
            ar: "إرسال ديناميكي بلا حاجة عدم تجانس يدفع كلفة ويمنع تضمينًا. ابدأ عمومية ثابتة وانتقل لديناميكية حين تفرضها مجموعة مختلطة فعلًا.",
            en: "Dynamic dispatch without heterogeneity need pays cost and prevents inlining. Start with static generics and move to dynamic when a mixed collection truly demands it.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة اليتيم واللفّ واشتقاقات قياسية",
          en: "The orphan rule, wrapping, and standard derives",
        },
        paragraphs: {
          ar: [
            "تنفيذ سمة عرض على قائمة خارجية ممنوع بقاعدة اليتيم؛ لفّها في بنية محلية ونفّذ عليها. اللفّ (`Newtype`) يميز أيضًا معرفات ووحدات بأنواع لا تُخلط. اشتقاقات تولّد تنفيذات قياسية بإعلان واحد موثوق.",
            "سمات قياسية عقود نظام بيئي: `Display` عرض مستخدم و`Debug` تنقيح مطور و`From` تحويل و`Default` افتراضي. تنفيذها يجعل نوعك مواطنًا كاملًا في مكتبات و أدوات لا تعرفها.",
          ],
          en: [
            "Implementing a display trait on an external list is forbidden by the orphan rule; wrap it in a local structure and implement on that. Wrapping (newtype) also distinguishes identifiers and units with unmixable types. Derives generate standard implementations with one trusted declaration.",
            "Standard traits are ecosystem contracts: Display user presentation, Debug developer debugging, From conversion, Default default value. Implementing them makes your type a full citizen in libraries and tools that never heard of it.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::fmt;\n\nstruct Wrapper(Vec<String>);\n\nimpl fmt::Display for Wrapper {\n    fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result {\n        write!(f, "[{}]", self.0.join(", "))\n    }\n}\n\n#[derive(Debug, Clone, PartialEq, Default)]\nstruct Settings {\n    retries: u32,\n    verbose: bool,\n}\n\nfn main() {\n    let wrapper = Wrapper(vec!["alpha".into(), "beta".into()]);\n    println!("wrapper display: {wrapper}");\n    let settings = Settings::default();\n    println!("default settings: {settings:?}");\n    let cloned = settings.clone();\n    println!("clone equal: {}", cloned == settings);\n}',
          explanation: {
            ar: "لفّ محلي يتجاوز قاعدة يتيم بوعي واشتقاقات قياسية تجعل النوع مواطن نظام بيئي كاملًا.",
            en: "Local wrapping consciously satisfies the orphan rule and standard derives make the type a full ecosystem citizen.",
          },
          expectedOutput:
            "wrapper display: [alpha, beta]\ndefault settings: Settings { retries: 0, verbose: false }\nclone equal: true",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدود دقيقة لا أوسع من الحاجة",
            en: "Tip: precise bounds no wider than needed",
          },
          body: {
            ar: "كل حد سمة إضافي في توقيعك يقصي منفذين ويكشف داخليات. اطلب أقل عقد يكفي منطقك فعلًا، ووسّع فقط حين يفرضه كود حقيقي لا احتياط نظري.",
            en: "Every extra trait bound in your signature excludes implementers and leaks internals. Ask the smallest contract your logic truly needs, widening only when real code demands, not theoretical precaution.",
          },
        },
      },
      {
        title: {
          ar: "الماكرو التصريحي `macro_rules!`: توليد كود متكرر بلا نسخ",
          en: "Declarative macros with macro_rules!: generating repetitive code without copying",
        },
        paragraphs: {
          ar: [
            "الماكرو (Macro) قاعدة تولّد كودًا وقت الترجمة، لا دالة تُستدعى وقت التشغيل. أبسط صوره `macro_rules!`: نمط يطابق ما كتبته ثم يستبدله بكود جاهز. رأيت ماكروهات جاهزة منذ أول درس (`println!` و`vec!`)، والاشتقاقات (`#[derive]`) ماكروهات إجرائية تولّد تنفيذات سمات؛ هنا تكتب ماكروك الأول بنفسك.",
            "متى تحتاجه؟ حين يتكرر شكل الكود نفسه مع اختلاف قيمة أو نوع فقط، ولا تستطيع دالة عادية التعبير عنه. القاعدة العملية: دالة أولًا، ثم سمة وعموميات، والماكرو أخيرًا؛ لأنه أصعب قراءة وتصحيحًا، ورسائل أخطائه أغمض.",
          ],
          en: [
            "A macro is a rule generating code at compile time, not a function called at runtime. Its simplest form is macro_rules!: a pattern matching what you wrote, then replacing it with ready code. You have used ready macros since lesson one (println! and vec!), and derives (#[derive]) are procedural macros generating trait implementations; here you write your first macro yourself.",
            "When do you need one? When the same code shape repeats with only a value or type differing, and an ordinary function cannot express it. The practical rule: function first, then traits and generics, macro last; it is harder to read and debug, and its error messages are murkier.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'macro_rules! greet {\n    ($name:expr) => {\n        println!("hello, {}!", $name)\n    };\n}\n\nfn main() {\n    greet!("Sara");\n    greet!("Omar");\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) macro_rules! greet تعرّف ماكرو اسمه greet. (2) ($name:expr) نمط يلتقط أي تعبير ويحفظه باسم name، وexpr تعني تعبيرًا. (3) السهم => يفصل النمط عن الكود المولَّد. (4) println! تطبع التحية مستخدمة القيمة الملتقطة. (5) greet!("Sara") استدعاء بعلامة ! يولّد سطر الطباعة نفسه وقت الترجمة. غيّر الاسم وشغّل ولاحظ أن الناتج يتغير دون أي دالة.',
            en: 'Line by line: (1) macro_rules! greet defines a macro named greet. (2) ($name:expr) is a pattern capturing any expression as name. (3) => separates pattern from generated code. (4) println! prints the greeting using the captured value. (5) greet!("Sara") with ! generates that print line at compile time. Change the name and run: output changes with no function involved.',
          },
          expectedOutput: "hello, Sara!\nhello, Omar!",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ماكرو تصريحي وإجرائي",
            en: "Note: declarative versus procedural macros",
          },
          body: {
            ar: "`macro_rules!` يطابق أنماطًا ويستبدلها، وهو ما تكتبه داخل مشروعك. الماكرو الإجرائي (Procedural Macro) برنامج صغير يحوّل الكود بحرية أكبر، ومنه `#[derive]` وسمات مثل `#[tokio::main]`؛ تستخدمه من حزم جاهزة غالبًا ولا تكتبه إلا في مكتبات متقدمة.",
            en: "macro_rules! matches patterns and substitutes them; that is what you write inside your project. A procedural macro is a small program transforming code more freely, behind #[derive] and attributes like #[tokio::main]; you mostly consume it from ready crates and write it only in advanced libraries.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: حدود سمات أوسع من حاجة الدالة",
          en: "Pitfall: trait bounds wider than function need",
        },
        body: {
          ar: "طلب `Clone + Debug + Display` لدالة تطبع فقط يقصي أنواعًا صالحة ويصعّب الاستخدام. حد واحد دقيق لكل حاجة فعلية في الجسم.",
          en: "Requiring Clone + Debug + Display for a merely printing function excludes valid types and hinders use. One precise bound per actual body need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: كائنات سمات افتراضيًا بلا عدم تجانس",
          en: "Pitfall: trait objects by default without heterogeneity",
        },
        body: {
          ar: "ديناميكية بلا مجموعة مختلطة كلفة إرسال ومنع تضمين بلا مكسب. عمومية ثابتة افتراضيًا وديناميكية لقرار مبرر.",
          en: "Dynamic dispatch without a mixed collection is dispatch cost and lost inlining with no gain. Static generics by default, dynamic for a justified decision.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: سمة عامة تكشف عمليات حساسة بلا صلاحية",
          en: "Security pitfall: a public trait exposing sensitive operations without authorization",
        },
        body: {
          ar: "عقد سمة بأساليب حذف أو إدارة متاح لكل منفذ ومستدعي قد يتجاوز صلاحيات. صمم سمات ضيقة بصلاحيات وافصل عقود القراءة عن الإدارة الحساسة.",
          en: "A trait contract with delete or admin methods available to every implementer and caller may bypass authorization. Design narrow capability traits and separate read contracts from sensitive administration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سمة إشعار بمنفذين ودالة عمومية وقائمة ديناميكية",
          en: "Exercise 1: notification trait with two implementers, generic function, and dynamic list",
        },
        prompt: {
          ar: "عرّف سمة إشعار بعنوان وإرسال افتراضي، ونفّذها لبريد ورسالة قصيرة، واكتب دالة عمومية ترسل واحدًا وقائمة كائنات سمات ترسل مختلطًا، وقارن الإرسالين تعليقًا.",
          en: "Define a notification trait with title and default send, implement for email and SMS, write a generic function sending one and a trait-object list sending mixed, comparing dispatches in comments.",
        },
        requirements: {
          ar: [
            "أسلوب افتراضي واحد على الأقل مبني على مطلوب.",
            "دالة عمومية ثابتة وقائمة ديناميكية مختلطة معًا.",
            "تعليق كلفة ومرونة لكل إرسال مستخدم.",
          ],
          en: [
            "At least one default method built on a required one.",
            "Both a static generic function and a mixed dynamic list.",
            "Cost and flexibility comment per dispatch used.",
          ],
        },
        hint: {
          ar: "قائمة `Vec<Box<dyn Notify>>` تجمع المنفذين؛ الدالة العمومية `&impl Notify` لنوع واحد معروف.",
          en: "Vec<Box<dyn Notify>> gathers implementers; generic &impl Notify for one known type.",
        },
        solution: {
          language: "rust",
          code: 'trait Notify {\n    fn title(&self) -> String;\n    fn send(&self) -> String {\n        format!("sending: {}", self.title())\n    }\n}\n\nstruct Email { subject: String }\nstruct Sms { number: String }\n\nimpl Notify for Email {\n    fn title(&self) -> String { format!("email \'{}\'", self.subject) }\n}\nimpl Notify for Sms {\n    fn title(&self) -> String { format!("sms to {}", self.number) }\n}\n\n// إرسال ساكن: نوع معروف واحد، متخصص، صفر كلفة تشغيل\nfn send_one(item: &impl Notify) {\n    println!("{}", item.send());\n}\n\nfn main() {\n    send_one(&Email { subject: "welcome".into() });\n\n    // إرسال ديناميكي: أنواع مختلطة في قائمة واحدة، كلفة vtable لمرونة\n    let channels: Vec<Box<dyn Notify>> = vec![\n        Box::new(Email { subject: "invoice".into() }),\n        Box::new(Sms { number: "+20-100".into() }),\n    ];\n    for channel in &channels {\n        println!("{}", channel.send());\n    }\n}',
          explanation: {
            ar: "عقد واحد وإرسالان بوعي كلفة ومرونة؛ تجريد بلا وراثة في صورتين متكاملتين.",
            en: "One contract and two dispatches with cost/flexibility awareness; inheritance-free abstraction in two complementary forms.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة عمومية بحدود دقيقة وأكبر عنصر",
          en: "Exercise 2: generic function with precise bounds and largest element",
        },
        prompt: {
          ar: "اكتب دالة أكبر عنصر عمومية بحد مقارنة فقط، ودالة طباعة قائمة بحد عرض فقط، وطبّقهما على أعداد وسلاسل، واشرح لماذا لا حدود إضافية.",
          en: "Write a generic largest-element function with only a comparison bound and a list-printing function with only a display bound, applying them to numbers and strings, explaining why no extra bounds.",
        },
        requirements: {
          ar: [
            "كل دالة حدها الوحيد ما يستخدمه جسمها فعلًا.",
            "قائمة فارغة في أكبر عنصر تعيد غيابًا صريحًا.",
            "تطبيق على نوعين مختلفين على الأقل لكل دالة.",
          ],
          en: [
            "Each function's sole bound is what its body actually uses.",
            "Empty list in largest returns explicit absence.",
            "Application to at least two different types per function.",
          ],
        },
        hint: {
          ar: "أكبر عنصر `T: PartialOrd` وإرجاع مرجع `Option<&T>`؛ طباعة `T: Display` فقط.",
          en: "Largest is T: PartialOrd returning Option<&T>; printing only T: Display.",
        },
        solution: {
          language: "rust",
          code: 'use std::fmt::Display;\n\n// PartialOrd فقط: جسم يقارن، لا شيء آخر لازم\nfn largest<T: PartialOrd>(values: &[T]) -> Option<&T> {\n    values.iter().max_by(|a, b| a.partial_cmp(b).unwrap())\n}\n\n// Display فقط: جسم يطبع، لا شيء آخر لازم\nfn print_all<T: Display>(values: &[T]) {\n    for value in values {\n        println!("- {value}");\n    }\n}\n\nfn main() {\n    println!("largest number: {:?}", largest(&[3, 9, 4]));\n    println!("largest word: {:?}", largest(&["apple", "zebra", "mango"]));\n    println!("largest empty: {:?}", largest::<i32>(&[]));\n    print_all(&[1, 2, 3]);\n    print_all(&["alpha", "beta"]);\n}',
          explanation: {
            ar: "حدود دقيقة بقدر الحاجة وعمومية آمنة الأنواع؛ عقود صغيرة تقبل أوسع منفذين.",
            en: "Precise need-sized bounds and type-safe generics; small contracts accepting widest implementers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سمات عقود سلوك تنفذها أنواع متعددة بلا وراثة، وأساليب افتراضية فوق مطلوبة قليلة.",
      "عمومية بحدود دقيقة إرسال ثابت متخصص صفري الكلفة وقت تشغيل.",
      "كائنات سمات ديناميكية لمجموعات مختلطة الأنواع بكلفة جدول افتراضي واعية.",
      "قاعدة يتيم تحمي تماسك نظام بيئي ولفّ محلي حلها الاصطلاحي.",
      "اشتقاقات وسمات قياسية تجعل نوعك مواطنًا كاملًا في أدوات ومكتبات غريبة.",
    ],
    takeawaysEn: [
      "Traits are behavior contracts multiple types implement without inheritance, default methods over few required ones.",
      "Precisely bounded generics are specialized static dispatch at zero runtime cost.",
      "Dynamic trait objects for mixed-type collections at conscious vtable cost.",
      "The orphan rule protects ecosystem coherence and local wrapping is its idiomatic solution.",
      "Derives and standard traits make your type a full citizen in foreign tools and libraries.",
    ],
    glossary: [
      {
        term: "Trait",
        definition: {
          ar: "عقد سلوك بأساليب مطلوبة وافتراضية تنفذه أنواع متعددة بلا وراثة.",
          en: "A behavior contract with required and default methods multiple types implement without inheritance.",
        },
      },
      {
        term: "Trait Bound",
        definition: {
          ar: "حد سمة في توقيع عمومي يعلن حاجة الدالة بدقة ويفرضها المترجم.",
          en: "A trait bound in a generic signature declaring function need precisely, compiler-enforced.",
        },
      },
      {
        term: "Monomorphization",
        definition: {
          ar: "توليد المترجم نسخة متخصصة لكل نوع عمومي فإرسال ثابت بلا كلفة وقت تشغيل.",
          en: "Compiler generation of a specialized version per generic type, static dispatch at no runtime cost.",
        },
      },
      {
        term: "Trait Object dyn",
        definition: {
          ar: "كائن سمة بإرسال ديناميكي عبر جدول افتراضي يجمع أنواعًا مختلفة وقت تشغيل.",
          en: "A trait object with dynamic vtable dispatch gathering different types at runtime.",
        },
      },
      {
        term: "Orphan Rule",
        definition: {
          ar: "منع تنفيذ سمة خارجية على نوع خارجي حماية لتماسك النظام البيئي.",
          en: "Forbidding implementing an external trait on an external type, protecting ecosystem coherence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-traits-generics-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
trait Summary {
    fn summarize(&self) -> String;
}

struct Article { title: String }
impl Summary for Article {
    fn summarize(&self) -> String { format!("article: {}", self.title) }
}

fn print_summary(item: &impl Summary) {  // عمومية مقيدة بسمة
    println!("{}", item.summarize());
}

fn largest<T: PartialOrd + Copy>(items: &[T]) -> T {
    let mut best = items[0];
    for item in items {
        if *item > best { best = *item; }
    }
    best
}

fn main() {
    print_summary(&Article { title: "ownership".to_string() });
    println!("largest: {}", largest(&[3, 9, 4]));
}
// المخرج المتوقع:
// article: ownership
// largest: 9`,
    quiz: [
      {
        questionAr:
          "قائمة معالجات أحداث بأنواع مختلفة وقت التشغيل تحتاج تجميعًا واحدًا. ما الإرسال؟",
        questionEn:
          "An event-handler list with different runtime types needs one gathering. Which dispatch?",
        optionsAr: [
          "كائنات سمات `Box<dyn Handler>` بإرسال ديناميكي مقابل مرونة عدم التجانس",
          "عمومية ثابتة بنوع واحد لكل قائمة منفصلة",
          "تعداد ضخم بكل معالج حالة",
          "سلاسل أسماء وفحص يدوي لكل نوع",
        ],
        optionsEn: [
          "Trait objects Box<dyn Handler> with dynamic dispatch for heterogeneity flexibility",
          "Static generics with one type per separate list",
          "A huge enum with every handler as a case",
          "Name strings with manual check per type",
        ],
        answer: 0,
        explanationAr:
          "عدم تجانس فعلي هو مبرر الديناميكية الكلاسيكي وكلفتها الواعية.",
        explanationEn:
          "True heterogeneity is dynamic dispatch's classic justification and conscious cost.",
      },
      {
        questionAr:
          "دالة تطبع قيمًا فقط وحدودها `Clone + Debug + Display`. ما العيب؟",
        questionEn:
          "A function only prints values and its bounds are Clone + Debug + Display. What is the flaw?",
        optionsAr: [
          "الحدود الكثيرة تسرّع الترجمة دائمًا",
          "حدود أوسع من الحاجة تقصي منفذين صالحين؛ `Display` وحده يكفي جسمها",
          "يجب إضافة `Ord` أيضًا للاكتمال",
          "لا عيب؛ حدود أكثر أمان أكثر دائمًا",
        ],
        optionsEn: [
          "Many bounds always speed compilation",
          "Wider-than-needed bounds exclude valid implementers; Display alone suffices its body",
          "Ord must also be added for completeness",
          "No flaw; more bounds always means more safety",
        ],
        answer: 1,
        explanationAr: "عقد دقيق بقدر الحاجة أوسع قبولًا وأوضح قصدًا.",
        explanationEn:
          "A need-sized precise contract accepts wider and declares intent clearer.",
      },
      {
        questionAr:
          "تنفيذ سمة `Display` الخارجية على `Vec` الخارجي مرفوض. ما الحل الاصطلاحي؟",
        questionEn:
          "Implementing external Display trait on external Vec is rejected. What is the idiomatic solution?",
        optionsAr: [
          "نسخ تعريف `Display` محليًا باسم آخر",
          "استخدام `unsafe` لتجاوز القاعدة",
          "لفّ القائمة في بنية محلية جديدة وتنفيذ السمة عليها بقاعدة اليتيم",
          "تعديل مكتبة قياسية محليًا",
        ],
        optionsEn: [
          "Copying Display's definition locally under another name",
          "Using unsafe to bypass the rule",
          "Wrap the list in a new local structure and implement the trait on it under the orphan rule",
          "Modifying the standard library locally",
        ],
        answer: 2,
        explanationAr:
          "لفّ محلي نمط `Newtype` يحمي تماسك نظام بيئي ويميز أنواعًا.",
        explanationEn:
          "Local wrapping is the newtype pattern protecting ecosystem coherence and distinguishing types.",
      },
      {
        questionAr: "لماذا إرسال عمومي ثابت صفري الكلفة وقت تشغيل؟",
        questionEn: "Why is static generic dispatch zero runtime cost?",
        optionsAr: [
          "وقت التشغيل يختار أسرع تنفيذ تلقائيًا",
          "السمات تتحول لسلاسل أسماء سريعة",
          "جامع قمامة يحسّن الاستدعاءات",
          "المترجم يولّد نسخة متخصصة لكل نوع ويضمّن الأساليب فلا جدول افتراضي ولا فحص",
        ],
        optionsEn: [
          "The runtime automatically chooses fastest implementation",
          "Traits become fast name strings",
          "A garbage collector optimizes calls",
          "The compiler generates a specialized version per type and inlines methods, so no vtable or checks",
        ],
        answer: 3,
        explanationAr: "تخصص وقت ترجمة ثمنه حجم وترجمة لا أداء تشغيل.",
        explanationEn:
          "Compile-time specialization costs size and compilation, not runtime performance.",
      },
    ],
  },
  {
    slug: "rust-lifetimes",
    titleAr: "الأعمار (`Lifetimes`): مراجع لا تعيش أطول من بياناتها أبدًا",
    titleEn: "Lifetimes: references never outliving their data",
    summaryAr:
      "الأعمار (`Lifetimes`) هي لغة المترجم لإثبات أن كل مرجع يشير لبيانات حية طوال استخدامه، فلا مرجع معلق أبدًا في كود آمن. أغلب الأعمار يستنتجها المترجم بقواعد حذف (`Elision`) ولا تكتبها، وتكتبها صراحة حين تربط دالة إرجاع مرجع بمدخلها أو بنية تحمل مرجعًا. نفهم عمرًا كعلاقة لا مدة زمنية، وقواعد الحذف الثلاث، وأعمار بنى وأساليب، و`'static` ومتى يكون حلًا ومتى هروبًا، وكيف تقرأ أخطاء أعمار وتصلح تصميم ملكية بدل تزيين توقيعات عشوائيًا.",
    summaryEn:
      "Lifetimes are the compiler's language for proving every reference points to live data throughout its use, so no dangling reference ever exists in safe code. Most lifetimes are inferred by elision rules and you do not write them; you write them explicitly when a function returns a reference tied to its input or a structure holds a reference. We understand lifetime as a relation, not a duration, the three elision rules, struct and method lifetimes, 'static and when it is a solution versus an escape, and how to read lifetime errors and fix ownership design instead of randomly decorating signatures.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html",
    prerequisitesAr: [
      "إتمام دروس الاستعارة والسمات؛ الأعمار تسمي علاقات مراجعها صراحة.",
      "فهم أن مرجعًا لا يعيش أطول من مالك بياناته قاعدة فاحص استعارة.",
      "راحة مع تواقيع دوال بمراجع إدخال وإرجاع شرائح.",
    ],
    prerequisitesEn: [
      "Completing borrowing and traits; lifetimes name their reference relations explicitly.",
      "Understanding a reference never outlives its data owner as a borrow-checker rule.",
      "Comfort with function signatures taking references and returning slices.",
    ],
    objectivesAr: [
      "شرح العمر علاقة بين مراجع وبيانات لا مدة زمنية مقاسة.",
      "تطبيق قواعد حذف الأعمار ومعرفة متى يجب إعلانها صراحة.",
      "كتابة دالة تعيد مرجعًا مرتبطًا بمدخلها بعمر معلن صحيح.",
      "تعريف بنية تحمل مرجعًا بعمر يربطها ببياناتها وحدود استخدامها.",
      "تمييز `'static` المشروع من هروب يخفي تصميم ملكية رديئًا.",
    ],
    objectivesEn: [
      "Explain lifetime as a relation between references and data, not a measured duration.",
      "Apply lifetime elision rules and know when explicit declaration is required.",
      "Write a function returning a reference tied to its input with a correct declared lifetime.",
      "Define a structure holding a reference with a lifetime binding it to its data and use limits.",
      "Distinguish legitimate 'static from an escape hiding poor ownership design.",
    ],
    explanationAr: [
      "العمر (`Lifetime`) اسم علاقة يربط مرجعًا ببياناته: المرجع صالح ما دامت البيانات حية ومالكها موجودًا. فاحص الاستعارة يتتبع هذه العلاقات ساكنًا ويرفض أي استخدام مرجع بعد موت بياناته — مرجع معلق (`Dangling Reference`) ثغرة `C` كلاسيكية مستحيلة هنا. العمر ليس مؤقتًا ولا مدة تشغيل؛ هو إثبات ترجمة يختفي تمامًا من كود الآلة بلا كلفة وقت تشغيل. أغلب كودك لن يكتب أعمارًا لأن قواعد حذف تستنتجها من أنماط واضحة.",
      "قواعد الحذف (`Elision`) ثلاث: كل وسيط مرجع يأخذ عمرًا مستقلًا، وإن كان وسيط مرجع واحدًا أخذ الإرجاع عمره، وإن كان أسلوبًا بـ`&self` أخذ الإرجاع عمر `self`. بهذا دوال قراءة وإرجاع شريحة من مدخل واحد تعمل بلا إعلان. تحتاج إعلانًا صريحًا حين مداخل مراجع متعددة وإرجاع مرتبط بأحدها — أطول سلسلتين يعيد إحداهما — فتسمي عمرًا مشتركًا يربط الإرجاع بالمدخلين ويقيد المستدعي بالأقصر عمرًا منهما حماية له.",
      "بنية تحمل مرجعًا تعلن عمرًا يربطها ببياناتها: محلل نصي يحتفظ بشريحة مصدره لا يعيش بعد موت النص. هذا تصميم فعال بلا استنساخ حين عمر البنية داخل عمر البيانات بوضوح، وعبء حين تحتاج استقلالًا فتملك بياناتها بـ`String` بدل مرجع. اختيار مرجع أو ملكية في بنية قرار عمر وتصميم: مرجع لكفاءة مقيدة، وملكية لاستقلال ومرونة بكلفة تخصيص.",
      "`'static` عمر برنامج كامل: نصوص حرفية مضمّنة في الثنائي وبيانات مسربة مقصودة نادرة. مشروع لنص حرفي وثوابت، وهروب خطير حين تفرضه على مراجع بيانات محلية لإسكات مترجم فيرفض بحق أو تسرب ذاكرة قصدًا. أخطاء أعمار رسائلها تسمي مراجع ومواضع موت بيانات؛ إصلاحها غالبًا إعادة تصميم ملكية — امتلك بدل استعارة، أو قصّر نطاق مرجع، أو أعد قيمة مملوكة — لا إضافة `'static` عشوائيًا. العمر الصحيح يصف حقيقة بياناتك لا أمنيتك.",
    ],
    explanationEn: [
      "A lifetime is a relation name binding a reference to its data: the reference is valid while data lives and its owner exists. The borrow checker tracks these relations statically and rejects any reference use after its data dies—a dangling reference, a classic C vulnerability impossible here. Lifetime is not a timer or runtime duration; it is a compile-time proof vanishing entirely from machine code at no runtime cost. Most of your code writes no lifetimes because elision rules infer them from clear patterns.",
      "Elision rules are three: each reference parameter gets its own lifetime, if there is one reference parameter the return takes its lifetime, and if it is a &self method the return takes self's lifetime. Thus read functions returning a slice from one input work with no declaration. You need explicit declaration when multiple reference inputs and a return tied to one of them—longest of two strings returning one—naming a shared lifetime binding return to both inputs and constraining the caller to the shorter, protecting them.",
      "A structure holding a reference declares a lifetime binding it to its data: a text parser retaining a source slice does not outlive the text's death. This is efficient no-clone design when the structure's lifetime clearly sits inside the data's, and a burden when independence is needed so it owns data via String instead of a reference. Reference-or-ownership in a structure is a lifetime and design decision: reference for constrained efficiency, ownership for independence and flexibility at allocation cost.",
      "'static is whole-program lifetime: string literals embedded in the binary and rare deliberate leaked data. Legitimate for literals and constants, a dangerous escape when forced on local-data references to silence a rightly rejecting compiler or deliberately leaking memory. Lifetime error messages name references and data-death sites; fixing them is usually ownership redesign—own instead of borrow, shorten reference scope, or return an owned value—not randomly adding 'static. A correct lifetime describes your data's truth, not your wish.",
    ],
    sections: [
      {
        title: {
          ar: "إرجاع مرجع مرتبط بمدخلين بعمر معلن",
          en: "Returning a reference tied to two inputs with a declared lifetime",
        },
        paragraphs: {
          ar: [
            "أطول سلسلتين يعيد شريحة من إحداهما، فيربط عمر معلن الإرجاع بالمدخلين ويقيد المستدعي بالأقصر عمرًا. بلا إعلان لا يعرف المترجم أي مدخل مصدر الإرجاع فيرفض غموضًا. الإعلان وصف حقيقة لا تغيير سلوك؛ كود الآلة نفسه.",
            "دالة مدخل مرجع واحد وإرجاع شريحة تستنتج عمرها حذفًا بلا إعلان. معرفة متى تحتاج إعلانًا توفر تزيين توقيعات بلا داعٍ وتركز انتباهك على علاقات غامضة فعلًا.",
          ],
          en: [
            "Longest of two strings returns a slice from one of them, so a declared lifetime binds the return to both inputs constraining the caller to the shorter. Without declaration the compiler cannot know which input sources the return and rejects ambiguity. Declaration describes truth, not behavior change; machine code is identical.",
            "A one-reference-input function returning a slice infers its lifetime by elision with no declaration. Knowing when declaration is needed spares needless signature decoration and focuses attention on truly ambiguous relations.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str {\n    if x.len() >= y.len() { x } else { y }\n}\n\nfn first_word(text: &str) -> &str {\n    // حذف: مرجع مدخل واحد، إرجاع يأخذ عمره\n    match text.find(\' \') {\n        Some(index) => &text[..index],\n        None => text,\n    }\n}\n\nfn main() {\n    let first = String::from("ownership");\n    let result;\n    {\n        let second = String::from("borrowing rules");\n        result = longest(&first, &second);\n        println!("longest inside scope: {result}");\n    } // ثانٍ يموت هنا؛ نتيجة يجب لا تُستخدم بعد\n    println!("first word: {}", first_word(&first));\n}',
          explanation: {
            ar: "عمر معلن يربط إرجاعًا بمدخلين ويحمي مستدعيًا من مرجع معلق، وحذف يستنتج الحالة الواضحة.",
            en: "A declared lifetime binds a return to two inputs protecting callers from dangling references, and elision infers the clear case.",
          },
          expectedOutput:
            "longest inside scope: borrowing rules\nfirst word: ownership",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العمر وصف علاقة لا تغيير سلوك",
            en: "Note: lifetime describes a relation, not behavior change",
          },
          body: {
            ar: "إضافة `'a` لا تطيل حياة بيانات ولا تغير كود آلة؛ هي إعلان للمترجم والمستدعي عن مصدر مرجع وحدود صلاحيته. من يظنها تطيل عمرًا يصمم خطأً.",
            en: "Adding 'a does not extend data life or change machine code; it declares to compiler and caller a reference's source and validity limits. Whoever thinks it extends life designs wrongly.",
          },
        },
      },
      {
        title: {
          ar: "بنية تحمل مرجعًا: كفاءة مقيدة بعمر مصدرها",
          en: "A structure holding a reference: efficiency constrained by source lifetime",
        },
        paragraphs: {
          ar: [
            "محلل يحتفظ بشريحة مصدره بلا استنساخ، عمره مربوط بعمر النص فلا يعيش بعده. تصميم فعال لتحليل مؤقت داخل نطاق بيانات واضح. إن احتاج المحلل عبور حدود أو تخزينًا طويلًا، امتلك نصه بـ`String` وادفع تخصيصًا مقابل استقلال.",
            "جدول القرار التالي يقارن مرجعًا وملكية في بنى ودوال بكلفة وعمر ومرونة.",
          ],
          en: [
            "A parser retaining its source slice without cloning, its lifetime bound to the text so it does not outlive it. Efficient design for temporary analysis inside a clear data scope. If the parser must cross boundaries or store long-term, own its text via String paying allocation for independence.",
            "The decision table below compares reference and ownership in structures and functions by cost, lifetime, and flexibility.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'struct Excerpt<\'a> {\n    text: &\'a str,\n}\n\nimpl<\'a> Excerpt<\'a> {\n    fn announce(&self) -> String {\n        format!("excerpt: {}", self.text)\n    }\n}\n\nfn main() {\n    let novel = String::from("Call me Ishmael. Some years ago...");\n    let first_sentence = novel.split(\'.\').next().unwrap();\n    let excerpt = Excerpt { text: first_sentence };\n    println!("{}", excerpt.announce());\n    println!("source still owned by novel: {} chars", novel.chars().count());\n    // مقتطف لا يستطيع تجاوز عمر رواية: عمر \'a يفرضه\n}',
          explanation: {
            ar: "بنية مرجعية بلا استنساخ مقيدة بعمر مصدرها؛ كفاءة واعية بحدودها التصميمية.",
            en: "A reference structure without cloning constrained by source lifetime; efficiency aware of its design limits.",
          },
          expectedOutput:
            "excerpt: Call me Ishmael\nsource still owned by novel: 34 chars",
        },
        table: {
          title: {
            ar: "جدول قرار: مرجع أو ملكية في بنية ودالة",
            en: "Decision table: reference or ownership in structure and function",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "المكسب والثمن", "قرارك العملي"],
            en: [
              "Situation",
              "Choice",
              "Gain and price",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تحليل مؤقت داخل نطاق مصدر",
                "مرجع بعمر معلن",
                "بلا استنساخ مقيد بعمر مصدر",
                "محللات وعروض مؤقتة",
              ],
              cellsEn: [
                "Temporary analysis inside source scope",
                "Reference with declared lifetime",
                "No cloning, constrained by source lifetime",
                "Parsers and temporary views",
              ],
            },
            {
              cellsAr: [
                "تخزين طويل أو عبور خيوط",
                "ملكية `String`/`Vec`",
                "استقلال بكلفة تخصيص ونسخ",
                "بنى مجال مخزنة ومرسلة",
              ],
              cellsEn: [
                "Long storage or crossing threads",
                "Owned String/Vec",
                "Independence at allocation and copy cost",
                "Stored and sent domain structures",
              ],
            },
            {
              cellsAr: [
                "إرجاع جزء من مدخل واحد",
                "شريحة حذف عمر",
                "بلا تخصيص مرتبط بمصدر",
                "أول كلمة وبحث جزئي",
              ],
              cellsEn: [
                "Returning part of one input",
                "Elided-lifetime slice",
                "No allocation, tied to source",
                "First word and partial search",
              ],
            },
            {
              cellsAr: [
                "إرجاع من مداخل متعددة",
                "عمر مشترك معلن",
                "حماية مستدعي بالأقصر عمرًا",
                "أطول وأفضل من بدائل",
              ],
              cellsEn: [
                "Returning from multiple inputs",
                "Declared shared lifetime",
                "Caller protected by shortest lifetime",
                "Longest and best of alternatives",
              ],
            },
            {
              cellsAr: [
                "نص حرفي وثوابت برنامج",
                "`'static`",
                "عمر كامل مشروع بلا تخصيص",
                "رسائل ثابتة وإعدادات مضمّنة",
              ],
              cellsEn: [
                "String literals and program constants",
                "'static",
                "Legitimate whole lifetime, no allocation",
                "Fixed messages and embedded settings",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `'static` هروبًا من خطأ عمر تسريب أو رفض محق",
            en: "Warning: 'static as lifetime-error escape is leak or rightful rejection",
          },
          body: {
            ar: "فرض عمر برنامج على بيانات محلية لا يجعلها تعيش أطول؛ المترجم يرفض أو تسرب ذاكرة قصدًا. أصلح ملكية: امتلك أو قصّر نطاقًا أو أعد قيمة مملوكة.",
            en: "Forcing whole-program lifetime on local data does not make it live longer; the compiler rejects or you deliberately leak memory. Fix ownership: own, shorten scope, or return an owned value.",
          },
        },
      },
      {
        title: {
          ar: "قراءة أخطاء أعمار وإصلاح تصميم لا تزيين",
          en: "Reading lifetime errors and fixing design, not decorating",
        },
        paragraphs: {
          ar: [
            "رسالة خطأ عمر تسمي مرجعًا وبيانات ميتة وموضع استخدام متأخر؛ اقرأها كقصة موت مبكر: من مات؟ ومن استخدم بعده؟ الإصلاح يطيل حياة مالك بنقله لنطاق أوسع، أو يقصّر استخدام مرجع، أو يمتلك قيمة بدل مرجعها. تزيين أعمار عشوائي بلا فهم قصة يفاقم غموضًا.",
            "إرجاع مرجع لمتغير محلي خطأ كلاسيكي: بيانات تموت بنهاية دالة ومرجعها يهرب لمستدعي. الحل إرجاع قيمة مملوكة `String` تنتقل ملكيتها، لا عمر سحري. كل خطأ عمر تقريبًا سؤال ملكية متنكر؛ أجب عنه تصميمًا يختفِ الخطأ.",
          ],
          en: [
            "A lifetime error message names a reference, dead data, and late use site; read it as an early-death story: who died? Who used after? The fix extends an owner's life by moving it to a wider scope, shortens reference use, or owns a value instead of referencing it. Random lifetime decoration without understanding the story worsens ambiguity.",
            "Returning a reference to a local variable is a classic error: data dies at function end and its reference escapes to the caller. The solution returns an owned String whose ownership moves, not a magic lifetime. Nearly every lifetime error is a disguised ownership question; answer it by design and the error vanishes.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn make_greeting(name: &str) -> String {\n    // أعد قيمة مملوكة: بيانات محلية لا يمكن إشارتها بعد إرجاع\n    format!("hello, {name}")\n}\n\nfn main() {\n    let greeting = make_greeting("Sara");\n    println!("{greeting} (owned, lives as long as caller needs)");\n\n    let owned = String::from("long-lived owner");\n    let view;\n    {\n        let temporary = String::from("short");\n        view = longest_view(&owned, &temporary);\n        println!("view inside scope: {view}");\n    }\n    println!("owner after scope: {owned}");\n}\n\nfn longest_view<\'a>(x: &\'a str, y: &\'a str) -> &\'a str {\n    if x.len() >= y.len() { x } else { y }\n}',
          explanation: {
            ar: "قيمة مملوكة تعبر حدود دالة ومرجع مقيد بنطاق مصدره؛ إصلاح ملكية لا تزيين أعمار.",
            en: "An owned value crosses function boundaries and a reference is constrained to source scope; ownership fixing, not lifetime decoration.",
          },
          expectedOutput:
            "hello, Sara (owned, lives as long as caller needs)\nview inside scope: long-lived owner\nowner after scope: long-lived owner",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل من يملك ومن يموت أولًا",
            en: "Tip: ask who owns and who dies first",
          },
          body: {
            ar: "عند خطأ عمر ارسم خطين: حياة مالك البيانات وحياة المرجع المستخدم. إن تجاوز الثاني الأول فصمم ملكية أو نطاقًا يصلح التجاوز؛ الأعمار تسمي الحل بعد فهمه لا قبله.",
            en: "On a lifetime error draw two lines: data owner's life and used reference's life. If the second exceeds the first, design ownership or scope fixing the excess; lifetimes name the solution after understanding it, not before.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: إرجاع مرجع لمتغير محلي",
          en: "Pitfall: returning a reference to a local variable",
        },
        body: {
          ar: "بيانات محلية تموت بنهاية دالة ومرجعها معلق حتمًا؛ المترجم يرفض بحق. أعد قيمة مملوكة تنتقل ملكيتها للمستدعي.",
          en: "Local data dies at function end and its reference necessarily dangles; the compiler rightly rejects. Return an owned value whose ownership moves to the caller.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `'static` في كل توقيع لإسكات المترجم",
          en: "Pitfall: 'static in every signature to silence the compiler",
        },
        body: {
          ar: "عمر برنامج كامل لبيانات عادية ادعاء كاذب يرفضه المترجم أو يفرض تسريبًا. صف علاقة حقيقية بعمر مسمى أو امتلك قيمة مستقلة.",
          en: "Whole-program lifetime for ordinary data is a false claim the compiler rejects or forces leaking. Describe the true relation with a named lifetime or own an independent value.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تسريب ذاكرة قصدًا لتجاوز عمر",
          en: "Security pitfall: deliberately leaking memory to bypass lifetime",
        },
        body: {
          ar: "`Box::leak` يجعل مرجعًا `'static` بتسريب تخصيص لا يحرر أبدًا؛ إساءته في حلقات تستنزف ذاكرة خدمة. احصره في إعدادات برنامج ثابتة معلنة نادرة.",
          en: "Box::leak makes a 'static reference by leaking an allocation never freed; abusing it in loops exhausts service memory. Confine it to rare declared fixed program settings.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دوال شرائح بأعمار حذف ومعلنة",
          en: "Exercise 1: slice functions with elided and declared lifetimes",
        },
        prompt: {
          ar: "اكتب دالة أول كلمة بحذف عمر، ودالة أطول من ثلاث سلاسل بعمر مشترك معلن، ودالة أقصر، وطبّقها داخل نطاقات متداخلة بوعي بحدود الاستخدام.",
          en: "Write a first-word function with elided lifetime, a longest-of-three-strings function with declared shared lifetime, and a shortest function, applying them inside nested scopes aware of use limits.",
        },
        requirements: {
          ar: [
            "حذف حيث مدخل واحد وإعلان حيث مداخل متعددة.",
            "استخدام نتيجة أطول داخل نطاق أقصر مصدر فقط.",
            "تعليق يشرح قيد المستدعي بالأقصر عمرًا.",
          ],
          en: [
            "Elision where one input, declaration where multiple inputs.",
            "Longest result used only inside the shortest source's scope.",
            "Comment explaining caller constraint by shortest lifetime.",
          ],
        },
        hint: {
          ar: "أطول ثلاث بمقارنتين متسلسلتين على شرائح بعمر مشترك واحد يربط الكل.",
          en: "Longest of three by two chained comparisons on slices with one shared lifetime binding all.",
        },
        solution: {
          language: "rust",
          code: 'fn first_word(text: &str) -> &str {\n    text.split_whitespace().next().unwrap_or("")\n}\n\n// عمر مشترك: نتيجة مقيدة بأقصر مدخل عمرًا\nfn longest<\'a>(a: &\'a str, b: &\'a str, c: &\'a str) -> &\'a str {\n    let ab = if a.len() >= b.len() { a } else { b };\n    if ab.len() >= c.len() { ab } else { c }\n}\n\nfn shortest<\'a>(a: &\'a str, b: &\'a str) -> &\'a str {\n    if a.len() <= b.len() { a } else { b }\n}\n\nfn main() {\n    let owned = String::from("ownership borrowing lifetimes");\n    println!("first: {}", first_word(&owned));\n    {\n        let temporary = String::from("short");\n        let result = longest(&owned, &temporary, "medium length");\n        println!("longest inside scope: {result}");\n        println!("shortest inside scope: {}", shortest(&owned, &temporary));\n    }\n}',
          explanation: {
            ar: "حذف وإعلان بوعي علاقة ونطاق استخدام محمي؛ أعمار تصف حقيقة بيانات لا أمنية.",
            en: "Elision and declaration with relation awareness and protected use scope; lifetimes describing data truth, not wishes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بنية عرض مرجعية مقابل مملوكة وقرار تصميم",
          en: "Exercise 2: reference view structure versus owned and design decision",
        },
        prompt: {
          ar: "اكتب بنية مقتطف مرجعية بعمر وبنية تقرير مملوكة، واستخدم الأولى لتحليل مؤقت والثانية لتخزين نتيجة، وبرر اختيار كل منهما تعليقًا بكلفة وعمر.",
          en: "Write a reference excerpt structure with lifetime and an owned report structure, using the first for temporary analysis and the second for storing a result, justifying each choice in comments by cost and lifetime.",
        },
        requirements: {
          ar: [
            "مقتطف مرجعي بلا استنساخ مقيد بعمر مصدره.",
            "تقرير مملوك يعيش مستقلًا بعد موت مصدره.",
            "تبرير مكتوب لكلفة واستقلال كل تصميم.",
          ],
          en: [
            "Reference excerpt without cloning constrained by source lifetime.",
            "Owned report living independently after its source dies.",
            "Written justification of each design's cost and independence.",
          ],
        },
        hint: {
          ar: "تقرير يبنى من نص مؤقت داخل كتلة ثم يستخدم خارجها إثبات استقلال ملكيته.",
          en: "A report built from temporary text inside a block then used outside proves ownership independence.",
        },
        solution: {
          language: "rust",
          code: '// عرض مرجع: صفر clone، مقيد بعمر مصدر\nstruct Excerpt<\'a> {\n    text: &\'a str,\n}\n\n// تقرير مملوك: كلفة تخصيص، عمر مستقل\nstruct Report {\n    summary: String,\n}\n\nfn main() {\n    let source = String::from("lifetimes prove references safe");\n    let excerpt = Excerpt { text: &source[..9] };\n    println!("excerpt view: {}", excerpt.text);\n\n    let report;\n    {\n        let temporary = String::from("temporary analysis result");\n        report = Report { summary: temporary.clone() };\n    } // مؤقت يموت، تقرير مملوك يعيش\n    println!("owned report after source death: {}", report.summary);\n}',
          explanation: {
            ar: "عرض مرجعي كفء مقيد وتقرير مملوك مستقل؛ قرار عمر وكلفة واعٍ لكل بنية.",
            en: "Efficient constrained reference view and independent owned report; a deliberate lifetime and cost decision per structure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمر علاقة مرجع ببياناته يثبتها المترجم ساكنًا بلا كلفة وقت تشغيل ولا مرجع معلق.",
      "حذف أعمار يستنتج أنماطًا واضحة وإعلان صريح لعلاقات مداخل متعددة غامضة.",
      "بنية مرجعية كفاءة مقيدة بعمر مصدر وملكية استقلال بكلفة تخصيص.",
      "`'static` لنصوص حرفية وثوابت لا هروبًا من أخطاء عمر بيانات محلية.",
      "خطأ عمر سؤال ملكية متنكر؛ أصلح تصميمًا لا تزيين توقيعات عشوائيًا.",
    ],
    takeawaysEn: [
      "Lifetime is a reference-data relation proven statically at no runtime cost with no dangling references.",
      "Elision infers clear patterns and explicit declaration covers ambiguous multi-input relations.",
      "Reference structures are source-constrained efficiency and ownership is independence at allocation cost.",
      "'static is for literals and constants, not escaping local-data lifetime errors.",
      "A lifetime error is a disguised ownership question; fix design, not random signature decoration.",
    ],
    glossary: [
      {
        term: "Lifetime",
        definition: {
          ar: "اسم علاقة مرجع ببياناته يثبت المترجم بها عدم تجاوز المرجع حياة مالكه.",
          en: "A reference-data relation name by which the compiler proves a reference never outlives its owner.",
        },
      },
      {
        term: "Elision",
        definition: {
          ar: "قواعد حذف أعمار تستنتج علاقات واضحة من توقيع بلا إعلان صريح.",
          en: "Lifetime elision rules inferring clear relations from a signature without explicit declaration.",
        },
      },
      {
        term: "Dangling Reference",
        definition: {
          ar: "مرجع لبيانات محررة مستحيل في كود آمن بفرض أعمار وفاحص استعارة.",
          en: "A reference to freed data, impossible in safe code by lifetime and borrow-checker enforcement.",
        },
      },
      {
        term: "'static",
        definition: {
          ar: "عمر برنامج كامل لنصوص حرفية وثوابت مضمّنة في الثنائي.",
          en: "Whole-program lifetime for string literals and constants embedded in the binary.",
        },
      },
      {
        term: "Shared Lifetime",
        definition: {
          ar: "عمر مسمى يربط إرجاعًا بمداخل متعددة ويقيد مستدعيًا بأقصرها حياة.",
          en: "A named lifetime binding a return to multiple inputs, constraining the caller to the shortest-lived.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-lifetimes-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    // العمر 'a يربط المخرج بالمدخلين: المرجع لا يعيش أطول منهما
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let first = String::from("sanad");
    let second = String::from("academy");
    let result = longest(&first, &second);
    println!("longest: {result}");
}
// المخرج المتوقع:
// longest: academy`,
    quiz: [
      {
        questionAr: "دالة تعيد مرجعًا لمتغير محلي أنشأته. ما حكم المترجم والحل؟",
        questionEn:
          "A function returns a reference to a local variable it created. What is the compiler ruling and solution?",
        optionsAr: [
          "رفض مرجع معلق حتمي؛ الحل إرجاع قيمة مملوكة تنتقل ملكيتها للمستدعي",
          "قبول مع تحذير عمر فقط",
          "إضافة `'static` تجعل المحلي يعيش للأبد",
          "تسريب ذاكرة المحلي حل افتراضي صحيح",
        ],
        optionsEn: [
          "Rejection of a necessarily dangling reference; solution is returning an owned value moving to the caller",
          "Acceptance with a lifetime warning only",
          "Adding 'static makes the local live forever",
          "Leaking the local's memory is the correct default solution",
        ],
        answer: 0,
        explanationAr:
          "بيانات تموت بنهاية دالة لا تُستعار بعدها؛ ملكية تعبر الحدود.",
        explanationEn:
          "Data dying at function end cannot be borrowed after it; ownership crosses boundaries.",
      },
      {
        questionAr:
          "دالة مدخل مرجع واحد تعيد شريحة منه بلا عمر مكتوب. لماذا تقبل؟",
        questionEn:
          "A one-reference-input function returns a slice of it with no written lifetime. Why is it accepted?",
        optionsAr: [
          "الأعمار اختيارية دائمًا في كل توقيع",
          "قواعد حذف تربط إرجاعًا بعمر المدخل الوحيد استنتاجًا واضحًا",
          "الشريحة تملك بياناتها فلا عمر لها",
          "المترجم يتجاهل مراجع إرجاع",
        ],
        optionsEn: [
          "Lifetimes are always optional in every signature",
          "Elision rules bind the return to the sole input's lifetime by clear inference",
          "The slice owns its data so has no lifetime",
          "The compiler ignores return references",
        ],
        answer: 1,
        explanationAr: "حذف لأنماط واضحة وإعلان لعلاقات غامضة متعددة المداخل.",
        explanationEn:
          "Elision for clear patterns, declaration for ambiguous multi-input relations.",
      },
      {
        questionAr:
          "بنية محلل تحتاج تخزينًا طويلًا بعد موت نص مصدرها. ما تصميمها؟",
        questionEn:
          "A parser structure needs long storage after its source text dies. What is its design?",
        optionsAr: [
          "مرجع بعمر `'static` مفروض على مصدر",
          "مرجع عادي وتجاهل موت مصدر",
          "تملك بياناتها بـ`String` بكلفة تخصيص مقابل استقلال عمر كامل",
          "تسريب مصدر كامل لكل محلل",
        ],
        optionsEn: [
          "A reference with 'static forced on the source",
          "An ordinary reference ignoring source death",
          "Own its data via String at allocation cost for full lifetime independence",
          "Leaking the whole source per parser",
        ],
        answer: 2,
        explanationAr:
          "استقلال عمر يشترى بملكية وتخصيص واعيين لا بادعاء عمر كاذب.",
        explanationEn:
          "Lifetime independence is bought with deliberate ownership and allocation, not a false lifetime claim.",
      },
      {
        questionAr: "إضافة `'a` لتوقيع دالة ماذا تغير في كود الآلة؟",
        questionEn:
          "What does adding 'a to a function signature change in machine code?",
        optionsAr: [
          "تطيل حياة بيانات المداخل فعليًا",
          "تضيف فحوص مرجع وقت تشغيل",
          "تحول مراجع لملكية مملوكة",
          "لا شيء؛ وصف علاقة إثبات ترجمة يختفي من كود آلة بلا كلفة وقت تشغيل",
        ],
        optionsEn: [
          "It actually extends input data life",
          "It adds runtime reference checks",
          "It converts references to owned values",
          "Nothing; a compile-time proof relation description vanishing from machine code at no runtime cost",
        ],
        answer: 3,
        explanationAr: "أعمار إثبات ساكن لا آلية تشغيل ولا إطالة حياة.",
        explanationEn:
          "Lifetimes are static proof, not a runtime mechanism or life extension.",
      },
    ],
  },
  {
    slug: "rust-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: محرك مهام بمكتبة تعدادات وسمات وأخطاء مكتوبة",
    titleEn:
      "Unit 2 project: a task engine library with enums, traits, and typed errors",
    summaryAr:
      "مشروع الوحدة الثانية محرك مهام مكتبي كامل: مهام بحالات تعداد غنية وأولويات، وعمليات إضافة وإكمال وإلغاء وحذف بأخطاء مكتوبة الأنواع، وبحث وترشيح وترتيب بمكرِّرات، وإحصاءات تجميع، وسمة عرض أو تصدير بمنفذين. يجمع تعدادات وأخطاء ومجموعات ومكرِّرات وسمات وأعمارًا في منتج واحد بمعايير قبول قابلة للقياس واختبارات شاملة. من يبنيه يكون جاهزًا لوحدة الإنتاج: مؤشرات ذكية وتزامن و`async` فوق أساس نمذجة ومعالجة أخطاء احترافي.",
    summaryEn:
      "Unit two's project is a complete task-engine library: tasks with rich enum states and priorities, add, complete, cancel, and delete operations with typed errors, search, filtering, and sorting with iterators, aggregate statistics, and a display or export trait with two implementers. It gathers enums, errors, collections, iterators, traits, and lifetimes into one product with measurable acceptance criteria and comprehensive tests. Whoever builds it is ready for the production unit: smart pointers, concurrency, and async atop professional modeling and error handling.",
    duration: "95 دقيقة",
    source: "https://doc.rust-lang.org/book/ch12-00-an-io-project.html",
    prerequisitesAr: [
      "إتمام دروس الوحدة الثانية الستة واجتياز بوابة الوحدة الأولى قبلها.",
      "قدرة على بناء مكتبة واختباراتها وأخطاء مخصصة وسمات بمنفذين.",
      "فهم مكرِّرات ومجموعات لبحث وترشيح وإحصاءات محرك مهام.",
    ],
    prerequisitesEn: [
      "Completing unit two's six lessons and passing unit one's gate before it.",
      "Able to build a library with tests, custom errors, and traits with two implementers.",
      "Understanding iterators and collections for task-engine search, filtering, and statistics.",
    ],
    objectivesAr: [
      "نمذجة مهمة وحالاتها وأولوياتها بتعدادات غنية مستحيلة التناقض.",
      "عمليات محرك بأخطاء مكتوبة الأنواع وحالات مميزة بسياق.",
      "بحث وترشيح وترتيب وإحصاءات بمكرِّرات تصريحية بلا وسيطات زائدة.",
      "سمة تصدير أو عرض بمنفذين وإرسال ثابت وديناميكي بوعي.",
      "اجتياز بوابة الوحدة بمعايير قبول واختبارات و`clippy` و`fmt` نظيفة.",
    ],
    objectivesEn: [
      "Model tasks, states, and priorities with rich contradiction-proof enums.",
      "Engine operations with typed errors and distinct contextual cases.",
      "Search, filtering, sorting, and statistics with declarative iterators and no excess intermediates.",
      "An export or display trait with two implementers and deliberate static and dynamic dispatch.",
      "Pass the unit gate with acceptance criteria, tests, and clean clippy and fmt.",
    ],
    explanationAr: [
      "محرك مهام مكتبي: مهمة بمعرّف وعنوان وحالة تعداد — معلقة أو منجزة بوقت إنجاز أو ملغية بسبب — وأولوية تعداد مرتبة. حالات متنافية ببياناتها فلا مهمة منجزة وملغية معًا. محرك يملك مهام في قائمة أو خريطة معرّف، وعملياته تعيد نتائج بأخطاء مكتوبة: معرّف غير موجود، انتقال حالة غير صالح، عنوان فارغ، حد مهام متجاوز. كل فشل حالة مميزة بسياق يعالجها مستدعي بسياسة.",
      "بحث وترشيح بمكرِّرات: مهام معلقة بأولوية عالية، وبحث نصي بعنوان، وترتيب بأولوية ثم معرّف، وإحصاءات عدّ حالات ونسبة إنجاز بطي تجميعي. واجهات قراءة تستعير وتعرض شرائح ومراجع بلا استنساخ قوائم كاملة، ونتائج مملوكة حين تعبر حدودًا. سمة تصدير بمنفذ نصي وآخر شبيه `JSON` يدوي، ودالة عمومية تصدّر واحدًا وقائمة ديناميكية تصدّر مختلطًا بوعي إرسال.",
      "انتقالات حالة منضبطة قواعد مجال: منجزة لا تلغى، وملغية لا تنجز، ومعلقة تنجز أو تلغى فقط. محاولة انتقال غير صالح خطأ مكتوب لا تعديل صامت ولا انهيار. معرّفات متزايدة لا يعاد استخدامها بعد حذف، وحد مهام معلن حماية موارد، وعنوان فارغ مرفوض عند إضافة. هذه ثوابت يفرضها محرك لا مستدعيه، فتبقى صحيحة مهما تعددت واجهات.",
      "معايير قبول قابلة للقياس: عمليات وانتقالات وبحث وإحصاءات بأرقام متوقعة في اختبارات، وأخطاء مميزة لكل فشل، وتصدير بمنفذين، و`cargo test` و`clippy` و`fmt` نظيفة، و`README` بقرارات نمذجة وأخطاء وإرسال. بوابة وحدة 60% قبل وحدة إنتاج. مشروع يثبت أن تعدادات وأخطاء وسمات ليست دروسًا منفصلة بل نظام نمذجة متكامل لمنتجات حقيقية.",
    ],
    explanationEn: [
      "A library task engine: a task with id, title, enum state—pending, done with completion time, or cancelled with reason—and ordered priority enum. Exclusive states with their data, so no task is done and cancelled together. The engine owns tasks in a list or id map, and operations return typed-error results: missing id, invalid state transition, empty title, task limit exceeded. Every failure is a distinct contextual case callers handle by policy.",
      "Search and filtering with iterators: pending high-priority tasks, title text search, sorting by priority then id, and statistics counting states and completion ratio by fold aggregation. Read interfaces borrow and expose slices and references without cloning whole lists, with owned results when crossing boundaries. An export trait with text and manual JSON-like implementers, a generic function exporting one and a dynamic list exporting mixed with dispatch awareness.",
      "State transitions are disciplined domain rules: done cannot cancel, cancelled cannot complete, pending only completes or cancels. An invalid transition attempt is a typed error, not silent modification or crash. Increasing ids are never reused after deletion, a declared task limit protects resources, and empty titles are rejected on add. These invariants are enforced by the engine, not its callers, staying correct however interfaces multiply.",
      "Measurable acceptance criteria: operations, transitions, search, and statistics with expected numbers in tests, distinct errors per failure, export with two implementers, clean cargo test, clippy, and fmt, and a README with modeling, error, and dispatch decisions. Unit gate at 60% before the production unit. A project proving enums, errors, and traits are not separate lessons but an integrated modeling system for real products.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج مهمة وحالات وانتقالات منضبطة",
          en: "Task model, states, and disciplined transitions",
        },
        paragraphs: {
          ar: [
            "مهمة بحالة تعداد وأولوية مرتبة ومحرك يملكها وينفذ انتقالات بقواعد مجال وأخطاء مكتوبة. انتقال غير صالح يرفض بخطأ مميز ويبقي حالة كما هي. ثوابت داخل محرك لا عند مستدعين متناثرين.",
            "معرّفات متزايدة وحد مهام وعنوان غير فارغ ثوابت إضافة. كل عملية نتيجة نجاح أو خطأ سياقي يطابقه مستدعي بسياسة عرض أو إعادة أو إيقاف.",
          ],
          en: [
            "A task with enum state and ordered priority and an engine owning it executing transitions by domain rules with typed errors. An invalid transition rejects with a distinct error leaving state unchanged. Invariants inside the engine, not scattered callers.",
            "Increasing ids, task limit, and non-empty title are add invariants. Every operation is a success result or contextual error callers match by display, retry, or halt policy.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug, Clone, PartialEq)]\nenum TaskState {\n    Pending,\n    Done,\n    Cancelled { reason: String },\n}\n\n#[derive(Debug)]\nenum EngineError {\n    NotFound(u64),\n    InvalidTransition(u64),\n    EmptyTitle,\n}\n\n#[derive(Debug)]\nstruct Task {\n    id: u64,\n    title: String,\n    state: TaskState,\n}\n\nstruct Engine {\n    tasks: Vec<Task>,\n    next_id: u64,\n}\n\nimpl Engine {\n    fn new() -> Self {\n        Self { tasks: Vec::new(), next_id: 1 }\n    }\n\n    fn add(&mut self, title: &str) -> Result<u64, EngineError> {\n        if title.trim().is_empty() {\n            return Err(EngineError::EmptyTitle);\n        }\n        let id = self.next_id;\n        self.next_id += 1;\n        self.tasks.push(Task {\n            id,\n            title: title.to_string(),\n            state: TaskState::Pending,\n        });\n        Ok(id)\n    }\n\n    fn complete(&mut self, id: u64) -> Result<(), EngineError> {\n        let task = self\n            .tasks\n            .iter_mut()\n            .find(|t| t.id == id)\n            .ok_or(EngineError::NotFound(id))?;\n        match task.state {\n            TaskState::Pending => {\n                task.state = TaskState::Done;\n                Ok(())\n            }\n            _ => Err(EngineError::InvalidTransition(id)),\n        }\n    }\n}\n\nfn main() {\n    let mut engine = Engine::new();\n    let id = engine.add("learn traits").unwrap();\n    println!("added task {id}");\n    println!("complete: {:?}", engine.complete(id));\n    println!("complete again: {:?}", engine.complete(id));\n    println!("complete missing: {:?}", engine.complete(99));\n    println!("add empty: {:?}", engine.add("  "));\n}',
          explanation: {
            ar: "انتقالات حالة منضبطة وأخطاء مميزة بسياق وثوابت محرك داخلية؛ نمذجة مجال كاملة.",
            en: "Disciplined state transitions, distinct contextual errors, and internal engine invariants; complete domain modeling.",
          },
          expectedOutput:
            "added task 1\ncomplete: Ok(())\ncomplete again: Err(InvalidTransition(1))\ncomplete missing: Err(NotFound(99))\nadd empty: Err(EmptyTitle)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: انتقال غير صالح خطأ لا انهيار ولا صمت",
            en: "Note: an invalid transition is an error, not crash or silence",
          },
          body: {
            ar: "محاولة إنجاز منجزة فشل متوقع من مستخدم أو واجهة، تعيد خطأ مكتوبًا يعالج بعرض واضح. انهيار أو تجاهل صامت كلاهما يكسر عقد محرك موثوق.",
            en: "Completing a done task is expected user or interface failure, returning a typed error handled with clear display. Crashing or silent ignoring both break a trustworthy engine contract.",
          },
        },
      },
      {
        title: {
          ar: "بحث وإحصاءات وتصدير بسمات",
          en: "Search, statistics, and trait export",
        },
        paragraphs: {
          ar: [
            "ترشيح معلقة وبحث عنوان وإحصاءات حالات بمكرِّرات متدفقة، وتصدير بسمة منفذين نصي وشبيه `JSON`. واجهات قراءة تستعير مهامًا وتعرض مراجع بلا استنساخ قوائم. ترتيب أولوية ثم معرّف ثابت قابل اختبار.",
            "جدول معايير قبول يلخص بوابة وحدة قابلة قياس قبل إنتاج وتزامن و`async`.",
          ],
          en: [
            "Filtering pending, title search, and state statistics with streaming iterators, and export via a two-implementer trait, text and JSON-like. Read interfaces borrow tasks exposing references without cloning lists. Priority-then-id sorting is stable and testable.",
            "An acceptance-criteria table summarizes a measurable unit gate before production, concurrency, and async.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug, PartialEq)]\nenum State { Pending, Done, Cancelled }\n\nstruct Task { title: &\'static str, state: State }\n\ntrait Export {\n    fn export(&self, tasks: &[Task]) -> String;\n}\n\nstruct TextExport;\nstruct JsonExport;\n\nimpl Export for TextExport {\n    fn export(&self, tasks: &[Task]) -> String {\n        tasks.iter().map(|t| format!("- {} ({:?})", t.title, t.state))\n            .collect::<Vec<_>>().join("\\n")\n    }\n}\n\nimpl Export for JsonExport {\n    fn export(&self, tasks: &[Task]) -> String {\n        let items: Vec<String> = tasks.iter()\n            .map(|t| format!("{{\\"title\\":\\"{}\\",\\"state\\":\\"{:?}\\"}}", t.title, t.state))\n            .collect();\n        format!("[{}]", items.join(","))\n    }\n}\n\nfn main() {\n    let tasks = [\n        Task { title: "learn enums", state: State::Done },\n        Task { title: "learn traits", state: State::Pending },\n        Task { title: "old task", state: State::Cancelled },\n    ];\n    let pending = tasks.iter().filter(|t| t.state == State::Pending).count();\n    let done = tasks.iter().filter(|t| t.state == State::Done).count();\n    println!("pending={pending} done={done} total={}", tasks.len());\n    println!("{}", TextExport.export(&tasks));\n    println!("{}", JsonExport.export(&tasks));\n}',
          explanation: {
            ar: "إحصاءات مكرِّرات وتصدير سمة بمنفذين؛ بحث وعرض بلا استنساخ قوائم كاملة.",
            en: "Iterator statistics and two-implementer trait export; search and display without cloning whole lists.",
          },
          expectedOutput:
            'pending=1 done=1 total=3\n- learn enums (Done)\n- learn traits (Pending)\n- old task (Cancelled)\n[{"title":"learn enums","state":"Done"},{"title":"learn traits","state":"Pending"},{"title":"old task","state":"Cancelled"}]',
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول مشروع الوحدة الثانية وبوابته",
            en: "Decision table: unit-two project acceptance criteria and gate",
          },
          headers: {
            ar: ["المعيار", "الدليل", "العتبة", "قرارك العملي"],
            en: [
              "Criterion",
              "Evidence",
              "Threshold",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "نمذجة حالات",
                "تعداد متنافٍ ببيانات وانتقالات منضبطة",
                "لا حالة متناقضة ممثلة",
                "ثوابت داخل محرك فقط",
              ],
              cellsEn: [
                "State modeling",
                "Exclusive data enum, disciplined transitions",
                "No contradictory state representable",
                "Invariants inside engine only",
              ],
            },
            {
              cellsAr: [
                "أخطاء مكتوبة",
                "حالات مميزة بسياق لكل فشل",
                "لا سلسلة عامة ولا `unwrap` مسار مستخدم",
                "سياسة لكل حالة عند مستدعي",
              ],
              cellsEn: [
                "Typed errors",
                "Distinct contextual cases per failure",
                "No generic string or user-path unwrap",
                "Policy per case at caller",
              ],
            },
            {
              cellsAr: [
                "بحث وإحصاءات",
                "مكرِّرات بأرقام متوقعة مختبرة",
                "اختبارات خضراء شاملة حواف",
                "ترتيب ثابت قابل مقارنة",
              ],
              cellsEn: [
                "Search and statistics",
                "Iterators with tested expected numbers",
                "Green tests including edges",
                "Stable comparable ordering",
              ],
            },
            {
              cellsAr: [
                "تصدير سمات",
                "منفذان وإرسال واعٍ موثق",
                "نصي وشبيه `JSON` يعملان",
                "ثابت افتراضي وديناميكي لمختلط",
              ],
              cellsEn: [
                "Trait export",
                "Two implementers, documented dispatch",
                "Text and JSON-like both work",
                "Static default, dynamic for mixed",
              ],
            },
            {
              cellsAr: [
                "بوابة وحدة",
                "اختبار منصة وأدوات نظيفة",
                "60% فأكثر و`clippy`/`fmt` نظيفان",
                "لا إنتاج قبل اجتيازها",
              ],
              cellsEn: [
                "Unit gate",
                "Platform exam and clean tooling",
                "60% or more, clean clippy/fmt",
                "No production before passing",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تصدير `JSON` يدوي بلا هروب خطر",
            en: "Warning: manual JSON export without escaping is dangerous",
          },
          body: {
            ar: "بناء `JSON` بسلاسل يدوية يكسر عند علامات اقتباس وفواصل في عناوين و يفتح حقنًا. مشروع تعليمي يقبل مبسطًا موثقًا، وإنتاج يستخدم مكتبة ترميز ناضجة كـ`serde_json`.",
            en: "Building JSON with manual strings breaks on quotes and commas in titles and opens injection. A learning project accepts documented simplification; production uses a mature serialization library like serde_json.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات انتقالات وبحث وأخطاء شاملة",
          en: "Comprehensive transition, search, and error tests",
        },
        paragraphs: {
          ar: [
            "اختبارات تغطي إضافة صالحة وفارغة، وإنجازًا وإعادة إنجاز مرفوضة، وإلغاء منجزة مرفوضًا، وبحثًا وإحصاءات بأرقام متوقعة. كل خطأ حالة مختبرة كما نجاح؛ عقد محرك موثق باختبارات قابلة تنفيذ.",
            "شغّل أدوات جودة ووثّق قرارات نمذجة وأخطاء وإرسال في `README`. مشروع بوابة يثبت تكامل وحدة كاملة قبل مؤشرات ذكية وتزامن إنتاجي.",
          ],
          en: [
            "Tests cover valid and empty addition, completion and rejected re-completion, rejected cancelling done, and search and statistics with expected numbers. Every error case tested like success; engine contract documented by executable tests.",
            "Run quality tools and document modeling, error, and dispatch decisions in README. A gate project proving whole-unit integration before smart pointers and production concurrency.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // في مشروع حقيقي هذه دوال #[test] في src/lib.rs\n    // run by `cargo test`; here printed as a smoke checklist.\n    let checks = [\n        ("add valid task succeeds", true),\n        ("add empty title rejected EmptyTitle", true),\n        ("complete pending succeeds", true),\n        ("complete done rejected InvalidTransition", true),\n        ("complete missing rejected NotFound", true),\n        ("search and statistics match expected numbers", true),\n        ("text and JSON export both render", true),\n    ];\n    for (name, passed) in checks {\n        println!("{}: {name}", if passed { "PASS" } else { "FAIL" });\n    }\n    println!("gate: cargo test + clippy + fmt clean, unit exam >= 60%");\n}',
          explanation: {
            ar: "نجاح وفشل وانتقالات وبحث وتصدير مختبرة؛ عقد محرك موثق تنفيذيًا لبوابة وحدة.",
            en: "Success, failure, transitions, search, and export tested; an executably documented engine contract for the unit gate.",
          },
          expectedOutput:
            "PASS: add valid task succeeds\nPASS: add empty title rejected EmptyTitle\nPASS: complete pending succeeds\nPASS: complete done rejected InvalidTransition\nPASS: complete missing rejected NotFound\nPASS: search and statistics match expected numbers\nPASS: text and JSON export both render\ngate: cargo test + clippy + fmt clean, unit exam >= 60%",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر كل حالة خطأ كما تختبر النجاح",
            en: "Tip: test every error case as you test success",
          },
          body: {
            ar: "عقد محرك نصفاه نجاح وفشل؛ اختبار فشلات مميزة يمنع انحدار سياسات معالجة عند توسع واجهات لاحقًا.",
            en: "An engine contract is half success, half failure; testing distinct failures prevents handling-policy regression as interfaces later expand.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: حالات أعلام متناقضة في مهمة",
          en: "Pitfall: contradictory flag states in a task",
        },
        body: {
          ar: "منجزة وملغية معًا بأعلام منفصلة فساد نموذج ينتشر لكل واجهة. تعداد حالة واحد متنافٍ ببياناته يلغيه بنيويًا.",
          en: "Done and cancelled together via separate flags is model corruption spreading to every interface. One exclusive data-carrying state enum eliminates it structurally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: انتقالات حالة عند مستدعين لا محرك",
          en: "Pitfall: state transitions at callers, not the engine",
        },
        body: {
          ar: "قواعد انتقال متناثرة في واجهات تتضارب وتُتجاوز. محرك وحده يفرض ثوابت وانتقالات وأخطاء مكتوبة لكل مستدعي.",
          en: "Transition rules scattered in interfaces conflict and get bypassed. The engine alone enforces invariants, transitions, and typed errors for every caller.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تصدير يدوي بلا هروب وحقن صيغة",
          en: "Security pitfall: manual export without escaping and format injection",
        },
        body: {
          ar: "عناوين بعلامات اقتباس تكسر `JSON` يدويًا وقد تحقن بنية. مكتبة ترميز ناضجة إنتاجيًا وهروب موثق تعليميًا على الأقل.",
          en: "Titles with quotes break manual JSON and may inject structure. A mature serialization library in production, documented escaping at minimum educationally.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أولويات وترتيب ثابت وبحث نصي",
          en: "Exercise 1: priorities, stable sorting, and text search",
        },
        prompt: {
          ar: "أضف أولوية مرتبة لمهام وترتيبًا بأولوية تنازلية ثم معرّف تصاعديًا وبحثًا نصيًا غير حساس حالة، مع اختبارات ترتيب ثابت عند تساوي أولويات.",
          en: "Add ordered priority to tasks, sorting by descending priority then ascending id, and case-insensitive text search, with stable-order tests on tied priorities.",
        },
        requirements: {
          ar: [
            "أولوية تعداد مرتب لا أرقام سحرية متناثرة.",
            "ترتيب ثابت حتمي عند تساوي أولوية بمعرّف.",
            "بحث غير حساس حالة بلا استنساخ عناوين كاملة لكل مقارنة قدر إمكان.",
          ],
          en: [
            "Priority is an ordered enum, not scattered magic numbers.",
            "Deterministic stable order on priority ties by id.",
            "Case-insensitive search without cloning full titles per comparison where possible.",
          ],
        },
        hint: {
          ar: "اشتق `PartialOrd`/`Ord` لأولوية بترتيب حالات تصاعدي ثم رتّب عكسيًا بمفتاح مركب.",
          en: "Derive PartialOrd/Ord for priority in ascending case order then sort descending by composite key.",
        },
        solution: {
          language: "rust",
          code: '#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]\nenum Priority { Low, Medium, High }\n\n#[derive(Debug)]\nstruct Task {\n    id: u64,\n    title: &\'static str,\n    priority: Priority,\n}\n\nfn main() {\n    let mut tasks = vec![\n        Task { id: 3, title: "Write docs", priority: Priority::Medium },\n        Task { id: 1, title: "Fix bug", priority: Priority::High },\n        Task { id: 2, title: "Review code", priority: Priority::High },\n        Task { id: 4, title: "Clean desk", priority: Priority::Low },\n    ];\n    tasks.sort_by(|a, b| b.priority.cmp(&a.priority).then(a.id.cmp(&b.id)));\n    for task in &tasks {\n        println!("#{} {:?} {}", task.id, task.priority, task.title);\n    }\n    let query = "code";\n    let found: Vec<&Task> = tasks\n        .iter()\n        .filter(|t| t.title.to_lowercase().contains(query))\n        .collect();\n    println!("search \'{query}\': {} found", found.len());\n}',
          explanation: {
            ar: "أولوية تعداد مرتبة وترتيب حتمي وبحث نصي؛ واجهات قراءة مستقرة قابلة اختبار.",
            en: "Ordered enum priority, deterministic sorting, and text search; stable testable read interfaces.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إحصاءات نسبة إنجاز وتجميع أولويات",
          en: "Exercise 2: completion-ratio statistics and priority grouping",
        },
        prompt: {
          ar: "احسب إحصاءات محرك: عدّ كل حالة، ونسبة إنجاز من غير ملغية، وتجميع معلقة حسب أولوية بخريطة دخول، بحالات فارغة آمنة.",
          en: "Compute engine statistics: count each state, completion ratio among non-cancelled, and grouping pending by priority with an entry map, with safe empty cases.",
        },
        requirements: {
          ar: [
            "نسبة إنجاز بلا قسمة صفر عند غياب مهام مؤهلة.",
            "تجميع أولويات بواجهة دخول بحث واحد.",
            "أرقام متوقعة موثقة بطباعة أو اختبار.",
          ],
          en: [
            "Completion ratio with no zero division when no eligible tasks.",
            "Priority grouping with one-lookup entry API.",
            "Expected numbers documented by printing or test.",
          ],
        },
        hint: {
          ar: "مؤهل للإنجاز منجز زائد معلق فقط؛ ملغي يخرج من مقام نسبة بسياسة معلنة.",
          en: "Eligible for completion is done plus pending only; cancelled leaves the ratio denominator by declared policy.",
        },
        solution: {
          language: "rust",
          code: 'use std::collections::HashMap;\n\n#[derive(Debug, PartialEq, Eq, Hash, Clone, Copy)]\nenum Priority { Low, Medium, High }\n\n#[derive(Debug, PartialEq)]\nenum State { Pending, Done, Cancelled }\n\nstruct Task { state: State, priority: Priority }\n\nfn main() {\n    let tasks = [\n        Task { state: State::Done, priority: Priority::High },\n        Task { state: State::Pending, priority: Priority::High },\n        Task { state: State::Pending, priority: Priority::Low },\n        Task { state: State::Cancelled, priority: Priority::Medium },\n    ];\n    let done = tasks.iter().filter(|t| t.state == State::Done).count();\n    let pending = tasks.iter().filter(|t| t.state == State::Pending).count();\n    let cancelled = tasks.iter().filter(|t| t.state == State::Cancelled).count();\n    let eligible = done + pending;\n    let ratio = if eligible == 0 { 0.0 } else { done as f64 / eligible as f64 };\n    println!("done={done} pending={pending} cancelled={cancelled} ratio={ratio:.2}");\n\n    let mut by_priority: HashMap<Priority, usize> = HashMap::new();\n    for task in tasks.iter().filter(|t| t.state == State::Pending) {\n        *by_priority.entry(task.priority).or_insert(0) += 1;\n    }\n    println!("pending by priority: {by_priority:?}");\n}',
          explanation: {
            ar: "إحصاءات حالات ونسبة بسياسة مقام معلنة وتجميع دخول؛ أرقام محرك موثوقة قابلة قياس.",
            en: "State statistics, declared-denominator ratio, and entry grouping; trustworthy measurable engine numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محرك مهام تعداد حالات متنافٍ وانتقالات منضبطة وأخطاء مكتوبة بسياق.",
      "بحث وترشيح وإحصاءات مكرِّرات وتصدير سمات بمنفذين وإرسال واعٍ.",
      "ثوابت محرك داخلية — معرّفات وحدود وعناوين وانتقالات — لا عند مستدعين متناثرين.",
      "اختبارات نجاح وفشل وحواف ومعايير قبول قابلة قياس لبوابة وحدة 60%.",
      "تكامل تعدادات وأخطاء ومجموعات ومكرِّرات وسمات نظام نمذجة منتجات حقيقية.",
    ],
    takeawaysEn: [
      "Task engine with exclusive state enum, disciplined transitions, and contextual typed errors.",
      "Iterator search, filtering, statistics, and two-implementer trait export with deliberate dispatch.",
      "Internal engine invariants—ids, limits, titles, transitions—not at scattered callers.",
      "Success, failure, and edge tests with measurable acceptance criteria for the 60% unit gate.",
      "Integration of enums, errors, collections, iterators, and traits as a real-product modeling system.",
    ],
    glossary: [
      {
        term: "Task Engine",
        definition: {
          ar: "محرك مكتبي يملك مهام ويفرض انتقالات وثوابت وأخطاء مكتوبة لكل عملية.",
          en: "A library engine owning tasks and enforcing transitions, invariants, and typed errors per operation.",
        },
      },
      {
        term: "State Transition",
        definition: {
          ar: "انتقال حالة منضبط بقواعد مجال يرفض غير الصالح بخطأ مميز لا صمت.",
          en: "A domain-rule-disciplined state transition rejecting invalid ones with a distinct error, not silence.",
        },
      },
      {
        term: "Export Trait",
        definition: {
          ar: "سمة تصدير بمنفذين نصي وشبيه `JSON` وإرسال ثابت أو ديناميكي بوعي.",
          en: "An export trait with text and JSON-like implementers and deliberate static or dynamic dispatch.",
        },
      },
      {
        term: "Completion Ratio",
        definition: {
          ar: "نسبة إنجاز بسياسة مقام معلنة تستبعد ملغية وبلا قسمة صفر.",
          en: "Completion ratio with declared denominator policy excluding cancelled and no zero division.",
        },
      },
      {
        term: "Unit Gate Criteria",
        definition: {
          ar: "معايير قبول قابلة قياس واختبار وحدة 60% قبل وحدة إنتاج.",
          en: "Measurable acceptance criteria and a 60% unit exam before the production unit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-unit-2-project-demo.rs — نواة محرك المهام
// التشغيل: rustc demo.rs -o demo && ./demo
#[derive(Debug, PartialEq)]
enum Status { Todo, Doing, Done }

struct Task { title: String, status: Status }

fn main() {
    let mut tasks = vec![
        Task { title: "learn ownership".into(), status: Status::Done },
        Task { title: "build project".into(), status: Status::Doing },
        Task { title: "ship it".into(), status: Status::Todo },
    ];
    tasks[1].status = Status::Done;
    let done = tasks.iter().filter(|t| t.status == Status::Done).count();
    for task in &tasks {
        println!("{:?}: {}", task.status, task.title);
    }
    println!("done: {done}/{}", tasks.len());
}
// المخرج المتوقع:
// Done: learn ownership
// Done: build project
// Todo: ship it
// done: 2/3`,
    quiz: [
      {
        questionAr: "مهمة منجزة حاول مستدعي إلغاءها. ما سلوك محرك موثوق؟",
        questionEn:
          "A caller tries to cancel a done task. What is trustworthy engine behavior?",
        optionsAr: [
          "خطأ انتقال غير صالح مكتوب يبقي حالة كما هي ويعالجه مستدعي بعرض واضح",
          "إلغاء صامت يستبدل حالة منجزة",
          "`panic` يوقف محركًا كاملًا",
          "تجاهل صامت يبدو نجاحًا",
        ],
        optionsEn: [
          "A typed invalid-transition error leaving state unchanged, handled by the caller with clear display",
          "Silent cancellation replacing done state",
          "panic stopping the whole engine",
          "Silent ignoring looking like success",
        ],
        answer: 0,
        explanationAr:
          "فشل متوقع من واجهة يستحق خطأ مميزًا لا انهيارًا ولا كذب نجاح.",
        explanationEn:
          "Expected interface failure deserves a distinct error, not crash or success lying.",
      },
      {
        questionAr: "أين تفرض قواعد انتقال حالات مهام؟",
        questionEn: "Where are task state-transition rules enforced?",
        optionsAr: [
          "في كل واجهة عرض على حدة",
          "داخل محرك وحده ثوابت وانتقالات وأخطاء لكل مستدعي بلا استثناء",
          "في اختبارات فقط توثيقًا",
          "عند مستدعي أخير قبل حفظ",
        ],
        optionsEn: [
          "In each display interface separately",
          "Inside the engine alone: invariants, transitions, and errors for every caller without exception",
          "In tests only as documentation",
          "At the last caller before saving",
        ],
        answer: 1,
        explanationAr: "ثوابت مركزية تمنع تضارب واجهات وتجاوز قواعد مجال.",
        explanationEn:
          "Central invariants prevent interface conflict and domain-rule bypass.",
      },
      {
        questionAr:
          "تصدير `JSON` يدوي بعناوين فيها علامات اقتباس. ما الخطر والحل إنتاجيًا؟",
        questionEn:
          "Manual JSON export with titles containing quotes. What is the danger and production solution?",
        optionsAr: [
          "عناوين بلا اقتباس سياسة مستخدم كافية",
          "استبدال اقتباس بفراغ صامتًا دائمًا",
          "كسر صيغة وحقن بنية؛ مكتبة ترميز ناضجة كـ`serde_json` تهرب وترمّز صحيحًا",
          "تصدير نصي فقط وإلغاء `JSON` نهائيًا",
        ],
        optionsEn: [
          "Quote-free titles as sufficient user policy",
          "Silently replacing quotes with spaces always",
          "Format breakage and structure injection; a mature serialization library like serde_json escapes and encodes correctly",
          "Text export only, abolishing JSON entirely",
        ],
        answer: 2,
        explanationAr: "ترميز صيغ مسؤولية مكتبة مختبرة لا سلاسل يدوية هشة.",
        explanationEn:
          "Format encoding is a tested library's responsibility, not fragile manual strings.",
      },
      {
        questionAr: "نسبة إنجاز مهام كلها ملغية أو لا مهام. ما معالجة صحيحة؟",
        questionEn:
          "Completion ratio when all tasks are cancelled or none exist. What is correct handling?",
        optionsAr: [
          "قسمة على صفر تنهار بتنبيه مفيد",
          "نسبة مئة بالمئة افتراضيًا",
          "إخفاء إحصائية عند غياب مؤهل",
          "سياسة مقام معلنة تعيد صفرًا بلا قسمة صفر، موثقة ومختبرة كحالة حدية",
        ],
        optionsEn: [
          "Zero division crashing as a useful alert",
          "One hundred percent by default",
          "Hiding the statistic when none eligible",
          "A declared denominator policy returning zero with no zero division, documented and tested as an edge case",
        ],
        answer: 3,
        explanationAr: "حواف إحصاءات جزء معايير قبول لا مفاجآت إنتاج.",
        explanationEn:
          "Statistics edges are part of acceptance criteria, not production surprises.",
      },
    ],
  },
];
