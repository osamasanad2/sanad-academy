import type { CourseLesson } from "@/data/course-types";

export const rustUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "rust-structs-enums-patterns",
    titleAr:
      "البنى والتعدادات ومطابقة الأنماط: حالات غير صالحة مستحيلة التمثيل",
    titleEn:
      "Structs, enums, and pattern matching: invalid states made unrepresentable",
    summaryAr:
      "نمذجة المجال في `Rust` بلا أصناف ولا وراثة: بنى (`Structs`) تحمل بيانات مترابطة بأساليب ملحقة، وتعدادات (`Enums`) غنية تحمل بيانات مختلفة لكل حالة، ومطابقة أنماط (`Pattern Matching`) شاملة يتحقق المترجم من اكتمالها فلا حالة منسية. هذه الثلاثية تجعل الحالات غير الصالحة مستحيلة التمثيل: طلب إما معلق أو مدفوع بمبلغ أو ملغي بسبب، لا أعلام منطقية متناقضة. نتعلم بنى الحقول والصفوف والوحدة، وكتل `impl` والأساليب والدوال المرافقة، وتعدادات ببيانات، و`match` بحراس ونطاقات وفك تجميع، و`if let` و`let else` للاختصار المنضبط.",
    summaryEn:
      "Domain modeling in Rust without classes or inheritance: structs carrying related data with attached methods, rich enums carrying different data per case, and exhaustive pattern matching the compiler verifies for completeness so no case is forgotten. This trio makes invalid states unrepresentable: an order is pending, paid with an amount, or cancelled with a reason—not contradictory boolean flags. We learn field, tuple, and unit structs, impl blocks, methods and associated functions, data-carrying enums, match with guards, ranges, and destructuring, and if let and let else for disciplined brevity.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch06-02-match.html",
    prerequisitesAr: [
      "إتمام الوحدة الأولى واجتياز بوابتها؛ الملكية والاستعارة أساس الأساليب هنا.",
      "معرفة أصناف أو بنى من لغة سابقة للمقارنة بنمذجة بلا وراثة.",
      "فهم التعدادات البسيطة؛ سنوسعها لبيانات غنية لكل حالة.",
    ],
    prerequisitesEn: [
      "Completing unit one and passing its gate; ownership and borrowing underpin methods here.",
      "Knowing classes or structs from a prior language to compare with inheritance-free modeling.",
      "Understanding simple enums; we extend them to rich data per case.",
    ],
    objectivesAr: [
      "تعريف بنى حقول وصفوف ووحدة واختيار المناسب لكل نمذجة.",
      "كتابة أساليب ودوال مرافقة في كتل `impl` بملكية واستعارة صحيحة.",
      "نمذجة حالات المجال بتعدادات تحمل بيانات بدل أعلام متناقضة.",
      "استخدام `match` الشامل بحراس ونطاقات وفك تجميع متداخل.",
      "اختصار الأنماط الوحيدة بـ`if let` و`let else` دون فقد شمولية لازمة.",
    ],
    objectivesEn: [
      "Define field, tuple, and unit structs and choose appropriately per modeling need.",
      "Write methods and associated functions in impl blocks with correct ownership and borrowing.",
      "Model domain states with data-carrying enums instead of contradictory flags.",
      "Use exhaustive match with guards, ranges, and nested destructuring.",
      "Shorten single patterns with if let and let else without losing needed exhaustiveness.",
    ],
    explanationAr: [
      "البنية (`Struct`) تجمع بيانات مترابطة تحت اسم ونوع واحد: مستخدم باسم وعمر وبريد، أو مستطيل بعرض وارتفاع. بنى الحقول مسماة وواضحة، وبنى الصفوف (`Tuple Structs`) لقيم مغلفة بنوع مميز كـ`Meters(f64)` تمنع خلط وحدات، وبنى الوحدة (`Unit Structs`) علامات بلا بيانات. الأساليب في كتل `impl` تأخذ `&self` للقراءة و`&mut self` للتعديل و`self` للاستهلاك، والدوال المرافقة بلا `self` بنّاؤون اصطلاحيون كـ`new`. لا وراثة؛ التركيب (`Composition`) بتضمين بنى داخل بنى هو إعادة الاستخدام.",
      "التعداد (`Enum`) في `Rust` أغنى بكثير من تعدادات `C` و`Java` البسيطة: كل حالة (`Variant`) قد تحمل بيانات مختلفة النوع والعدد، فطلب التجارة إما `Pending` بلا بيانات أو `Paid { amount }` أو `Cancelled { reason }`. هذا يلغي أعلامًا منطقية متناقضة وحقولًا خالية مشروطة؛ الحالة وبياناتها وحدة واحدة لا تنفصل. تعدادات المكتبة القياسية نفسها بهذا النمط: `Option` غياب أو قيمة، و`Result` نجاح أو خطأ، وستتقنهما في الدرس التالي.",
      "مطابقة الأنماط (`match`) تفكك التعدادات والبنى والصفوف والشرائح بأنماط، والمترجم يفرض الشمولية (`Exhaustiveness`): كل حالة معالجة أو ذراع شامل `_` واعٍ. إضافة حالة جديدة للتعداد تكسر الترجمة في كل `match` ناقص، فتجد كل مواضع التحديث فورًا بدل أخطاء تشغيل صامتة. الحراس (`Guards`) شروط إضافية على ذراع، والنطاقات والبدائل `|` والربط بـ`@` تعبر عن قواعد مجال دقيقة. `match` تعبير يعيد قيمة، فتصنيفات وتحويلات تُسند مباشرة.",
      "لنمط واحد يهمك اختصارات منضبطة: `if let` لمعالجة حالة واحدة وتجاهل الباقي بوعي، و`let else` لفك قيمة أو خروج مبكر يبقي المسار السعيد مسطحًا، و`while let` لتكرار ما دامت حالة. الخطر إساءة `_` الشامل فيخفي حالات جديدة مستقبلًا؛ في كود المجال الحساس فضّل الشمولية الصريحة بلا ذراع شامل، ليجبرك المترجم على مراجعة كل حالة جديدة. اشتقاقات (`Derive`) كـ`Debug` و`Clone` و`PartialEq` تولّد تنفيذات قياسية بإعلان واحد.",
    ],
    explanationEn: [
      "A struct groups related data under one name and type: a user with name, age, and email, or a rectangle with width and height. Field structs are named and clear, tuple structs wrap values in a distinct type like Meters(f64) preventing unit mixing, and unit structs are data-less markers. Methods in impl blocks take &self to read, &mut self to modify, and self to consume, and associated functions without self are idiomatic constructors like new. No inheritance; composition by embedding structs in structs is reuse.",
      "An enum in Rust is far richer than simple C and Java enums: each variant may carry different data types and counts, so a commerce order is Pending with no data, Paid { amount }, or Cancelled { reason }. This eliminates contradictory boolean flags and conditionally-null fields; state and its data are one inseparable unit. Standard-library enums follow this pattern: Option is absence or value, Result is success or error, mastered in the next lesson.",
      "Pattern matching (match) destructures enums, structs, tuples, and slices by patterns, and the compiler enforces exhaustiveness: every case handled or a deliberate catch-all _ arm. Adding a new enum variant breaks compilation at every incomplete match, so you find all update sites immediately instead of silent runtime bugs. Guards add conditions to an arm, and ranges, alternatives with |, and @ binding express precise domain rules. match is an expression returning a value, so classifications and conversions assign directly.",
      "For a single pattern you care about there are disciplined shortcuts: if let handling one case consciously ignoring the rest, let else destructuring or exiting early keeping the happy path flat, and while let repeating while a case holds. The danger is abusing catch-all _ hiding future new cases; in sensitive domain code prefer explicit exhaustiveness with no catch-all, forcing the compiler to make you review each new case. Derives like Debug, Clone, and PartialEq generate standard implementations with one declaration.",
    ],
    sections: [
      {
        title: {
          ar: "بنى بأساليب وبنّاؤون مرافقون",
          en: "Structs with methods and associated constructors",
        },
        paragraphs: {
          ar: [
            "بنية مستطيل ببنّاء مرافق يتحقق من أبعاد موجبة، وأسلوب قراءة للمساحة، وأسلوب تعديل للتوسيع، وأسلوب استهلاك للتحويل. كل توقيع يعلن علاقته بالملكية: قراءة استعارة وتعديل حصري واستهلاك نقل. البنّاء المتحقق يجعل بنية غير صالحة مستحيلة الإنشاء من خارج الوحدة إن أخفيت الحقول.",
            "بنى الصفوف تغلف وحدات قياس بأنواع مميزة فلا يخلط المترجم أمتارًا بثوانٍ ولو كلاهما `f64`. هذا نمذجة أنواع خفيفة تمنع فئة أخطاء وحدات شهيرة في أنظمة حساسة، بلا كلفة وقت تشغيل إطلاقًا.",
          ],
          en: [
            "A rectangle struct with an associated constructor validating positive dimensions, a reading method for area, a modifying method for scaling, and a consuming method for conversion. Each signature declares its ownership relation: reading borrows, modifying is exclusive, consuming moves. A validating constructor makes an invalid struct impossible to create from outside the module if fields are hidden.",
            "Tuple structs wrap measurement units in distinct types so the compiler never mixes meters with seconds though both are f64. This lightweight type modeling prevents a famous unit-error class in sensitive systems, at zero runtime cost.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nstruct Rectangle {\n    width: f64,\n    height: f64,\n}\n\nimpl Rectangle {\n    fn new(width: f64, height: f64) -> Self {\n        assert!(width > 0.0 && height > 0.0, "dimensions must be positive");\n        Self { width, height }\n    }\n\n    fn area(&self) -> f64 {\n        self.width * self.height\n    }\n\n    fn scale(&mut self, factor: f64) {\n        self.width *= factor;\n        self.height *= factor;\n    }\n}\n\nstruct Meters(f64);\nstruct Seconds(f64);\n\nfn speed(distance: Meters, time: Seconds) -> f64 {\n    distance.0 / time.0\n}\n\nfn main() {\n    let mut rect = Rectangle::new(3.0, 4.0);\n    println!("area before: {}", rect.area());\n    rect.scale(2.0);\n    println!("area after scale: {} ({rect:?})", rect.area());\n    println!("speed: {} m/s", speed(Meters(100.0), Seconds(20.0)));\n}',
          explanation: {
            ar: "بنّاء متحقق وأساليب بملكية معلنة ووحدات مغلفة بأنواع مميزة تمنع خلطها وقت الترجمة.",
            en: "Validating constructor, ownership-declared methods, and units wrapped in distinct types preventing compile-time mixing.",
          },
          expectedOutput:
            "area before: 12\narea after scale: 48 (Rectangle { width: 6.0, height: 8.0 })\nspeed: 5 m/s",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التركيب لا الوراثة لإعادة الاستخدام",
            en: "Note: composition, not inheritance, for reuse",
          },
          body: {
            ar: "بنية تحتاج سلوك أخرى تضمّنها حقلًا وتفويض أساليبها، أو تشاركها سمة في درس السمات. لا تسلسلات أصناف هشة؛ علاقات صريحة تراها في الحقول.",
            en: "A struct needing another's behavior embeds it as a field and delegates methods, or shares a trait in the traits lesson. No fragile class hierarchies; explicit relations visible in fields.",
          },
        },
      },
      {
        title: {
          ar: "تعدادات تحمل بيانات ومطابقة شاملة",
          en: "Data-carrying enums and exhaustive matching",
        },
        paragraphs: {
          ar: [
            "حالة طلب بتعداد يحمل بيانات كل حالة، ومطابقة شاملة تصف كل حالة ببياناتها. لا أعلام متناقضة ولا حقول خالية مشروطة؛ إضافة حالة جديدة تكسر كل مطابقة ناقصة فيجدها المترجم لك. هذا هو نمذجة المجال الأقوى في `Rust` اليومية.",
            "الحراس يضيفون شروطًا على أذرع، والنطاقات تصنف أعدادًا، وفك التجميع المتداخل يصل لبيانات عميقة بنمط واحد. جدول القرار التالي يقارن نمذجة التعداد بأعلام منطقية وحقول خالية.",
          ],
          en: [
            "Order state as an enum carrying each case's data, with exhaustive matching describing each case by its data. No contradictory flags or conditionally-null fields; adding a new case breaks every incomplete match so the compiler finds them for you. This is daily Rust's strongest domain modeling.",
            "Guards add arm conditions, ranges classify numbers, and nested destructuring reaches deep data in one pattern. The decision table below compares enum modeling with boolean flags and nullable fields.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nenum OrderState {\n    Pending,\n    Paid { amount_cents: u64 },\n    Shipped { tracking: String },\n    Cancelled { reason: String },\n}\n\nfn describe(state: &OrderState) -> String {\n    match state {\n        OrderState::Pending => "awaiting payment".to_string(),\n        OrderState::Paid { amount_cents } if *amount_cents >= 10_000 => {\n            format!("paid {amount_cents} cents (large order)")\n        }\n        OrderState::Paid { amount_cents } => format!("paid {amount_cents} cents"),\n        OrderState::Shipped { tracking } => format!("shipped, tracking {tracking}"),\n        OrderState::Cancelled { reason } => format!("cancelled: {reason}"),\n    }\n}\n\nfn main() {\n    let states = [\n        OrderState::Pending,\n        OrderState::Paid { amount_cents: 4999 },\n        OrderState::Paid { amount_cents: 25000 },\n        OrderState::Shipped { tracking: "TRK-42".to_string() },\n        OrderState::Cancelled { reason: "customer request".to_string() },\n    ];\n    for state in &states {\n        println!("{}", describe(state));\n    }\n}',
          explanation: {
            ar: "حالات وبياناتها وحدة واحدة ومطابقة شاملة بحارس؛ حالة منسية خطأ ترجمة لا عطل تشغيل.",
            en: "States and their data as one unit with exhaustive guarded matching; a forgotten case is a compile error, not a runtime fault.",
          },
          expectedOutput:
            "awaiting payment\npaid 4999 cents\npaid 25000 cents (large order)\nshipped, tracking TRK-42\ncancelled: customer request",
        },
        table: {
          title: {
            ar: "جدول قرار: تعداد غني مقابل أعلام وحقول خالية",
            en: "Decision table: rich enum versus flags and nullable fields",
          },
          headers: {
            ar: [
              "النمذجة",
              "الحالات غير الصالحة",
              "إضافة حالة جديدة",
              "قرارك العملي",
            ],
            en: [
              "Modeling",
              "Invalid states",
              "Adding a new case",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تعداد ببيانات",
                "مستحيلة التمثيل أصلًا",
                "المترجم يجد كل مطابقة ناقصة",
                "الافتراضي لحالات المجال",
              ],
              cellsEn: [
                "Data-carrying enum",
                "Unrepresentable by construction",
                "Compiler finds every incomplete match",
                "Default for domain states",
              ],
            },
            {
              cellsAr: [
                "أعلام منطقية متعددة",
                "متناقضات ممكنة كمدفوع وملغي معًا",
                "بحث يدوي عن كل فحص أعلام",
                "تجنبها لحالات متنافية",
              ],
              cellsEn: [
                "Multiple boolean flags",
                "Contradictions possible, paid and cancelled together",
                "Manual search of every flag check",
                "Avoid for mutually exclusive states",
              ],
            },
            {
              cellsAr: [
                "حقول خالية مشروطة",
                "غياب غير مفسّر ينهار لاحقًا",
                "لا تنبيه مترجم لأي موضع",
                "استبدلها بحالات تعداد صريحة",
              ],
              cellsEn: [
                "Conditionally-null fields",
                "Unexplained absence crashing later",
                "No compiler warning anywhere",
                "Replace with explicit enum cases",
              ],
            },
            {
              cellsAr: [
                "سلسلة نصية للحالة",
                "أخطاء إملائية حالات وهمية",
                "لا فحص إطلاقًا",
                "للعرض فقط لا للمنطق",
              ],
              cellsEn: [
                "String for state",
                "Typos become phantom states",
                "No checking at all",
                "For display only, not logic",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ذراع `_` الشامل يخفي حالات مستقبلية",
            en: "Warning: catch-all _ hides future cases",
          },
          body: {
            ar: "في كود مجال حساس احذف الذراع الشامل وعدّد الحالات صراحة؛ حالة جديدة حينها تكسر الترجمة في كل موضع يحتاج قرارًا، وهذا تنبيه مجاني لا إزعاج.",
            en: "In sensitive domain code remove the catch-all and enumerate cases explicitly; a new case then breaks compilation everywhere needing a decision, which is a free alert, not annoyance.",
          },
        },
      },
      {
        title: {
          ar: "اختصارات منضبطة: `if let` و`let else`",
          en: "Disciplined shortcuts: if let and let else",
        },
        paragraphs: {
          ar: [
            "حين تهمك حالة واحدة، `if let` يعالجها دون شمولية مصطنعة، و`let else` يفك قيمة أو يخرج مبكرًا فيبقى المسار السعيد مسطحًا بلا تعشيش. الاختصار واعٍ: تعرف ما تتجاهله ولماذا، بخلاف ذراع شامل ناسٍ.",
            "فك تجميع بنى وصفوف في `let` ووسائط دوال يختصر وصولًا متكررًا لحقول. الأنماط لغة كاملة داخل اللغة؛ إتقانها يجعل كود المجال مقروءًا كقواعد عمل معلنة لا كفحوص متناثرة.",
          ],
          en: [
            "When one case matters, if let handles it without artificial exhaustiveness, and let else destructures or exits early keeping the happy path flat without nesting. The shortcut is conscious: you know what you ignore and why, unlike a forgetful catch-all.",
            "Destructuring structs and tuples in let and function parameters shortens repeated field access. Patterns are a full language within the language; mastering them makes domain code read as declared business rules, not scattered checks.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn parse_port(text: &str) -> Option<u16> {\n    text.parse().ok()\n}\n\nfn connect(text: &str) -> String {\n    let Some(port) = parse_port(text) else {\n        return format!("invalid port: {text}");\n    };\n    // مسار سعيد يبقى مسطحًا بعد let-else\n    format!("connecting to port {port}")\n}\n\nfn main() {\n    println!("{}", connect("8080"));\n    println!("{}", connect("abc"));\n\n    let maybe_name: Option<&str> = Some("Sara");\n    if let Some(name) = maybe_name {\n        println!("hello, {name}");\n    }\n\n    let point = (3, 4);\n    let (x, y) = point;\n    println!("point x={x} y={y}");\n}',
          explanation: {
            ar: "فك أو خروج مبكر ومسار سعيد مسطح وحالة واحدة مختصرة بوعي بما يُتجاهل.",
            en: "Destructure-or-exit-early with flat happy path and one consciously shortened case.",
          },
          expectedOutput:
            "connecting to port 8080\ninvalid port: abc\nhello, Sara\npoint x=3 y=4",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نمذج الحالة تعدادًا قبل كتابة المنطق",
            en: "Tip: model state as an enum before writing logic",
          },
          body: {
            ar: "ارسم حالات مجالك وبيانات كل حالة تعدادًا أولًا؛ المنطق بعدها مطابقة شاملة يقودك المترجم فيها حالة حالة. نمذجة صحيحة تلغي نصف فحوص دفاعية كنت ستكتبها.",
            en: "Draw your domain states and each case's data as an enum first; logic then is exhaustive matching the compiler guides you through case by case. Correct modeling eliminates half the defensive checks you would have written.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: أعلام منطقية متناقضة لحالات متنافية",
          en: "Pitfall: contradictory boolean flags for exclusive states",
        },
        body: {
          ar: "`is_paid` و`is_cancelled` معًا حالة مستحيلة منطقيًا لكنها ممثلة برمجيًا وستحدث. تعداد واحد بحالات متنافية يجعلها مستحيلة التمثيل أصلًا.",
          en: "is_paid and is_cancelled together is logically impossible but programmatically representable and will happen. One enum with exclusive cases makes it unrepresentable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: ذراع شامل يبتلع حالات جديدة صامتًا",
          en: "Pitfall: catch-all silently swallowing new cases",
        },
        body: {
          ar: "إضافة حالة تعداد مع ذراع `_` تمر بلا تنبيه فيسلك الكود مسارًا افتراضيًا خاطئًا. عدّد الحالات في كود المجال ليجبرك المترجم على قرار لكل جديدة.",
          en: "Adding an enum case with a _ arm passes silently and code takes a wrong default path. Enumerate cases in domain code so the compiler forces a decision per new case.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: بنية بحقول عامة تتجاوز تحقق البنّاء",
          en: "Security pitfall: public fields bypassing constructor validation",
        },
        body: {
          ar: "حقول عامة تسمح بإنشاء بنية بقيم غير صالحة متجاوزة بنّاءً متحققًا. أخفِ الحقول خارج الوحدة واعرض بنّاءً وأساليب وصول منضبطة للثوابت الحساسة.",
          en: "Public fields allow creating a struct with invalid values bypassing a validating constructor. Hide fields outside the module and expose a constructor and disciplined accessors for sensitive invariants.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نموذج حالة دفع بتعداد ومطابقة شاملة",
          en: "Exercise 1: payment state model with enum and exhaustive match",
        },
        prompt: {
          ar: "نمذج حالة دفع بتعداد: بانتظار، ناجح بمبلغ ومعرّف معاملة، فاشل بسبب وقابلية إعادة محاولة؛ واكتب دالة وصف شاملة ودالة تقرر إعادة المحاولة، بلا ذراع شامل.",
          en: "Model payment state as an enum: pending, succeeded with amount and transaction id, failed with reason and retryability; write an exhaustive description function and a retry-decision function, with no catch-all.",
        },
        requirements: {
          ar: [
            "كل حالة تحمل بياناتها فقط لا حقول خالية مشتركة.",
            "المطابقتان شاملتان صراحة بلا `_`.",
            "حارس أو فك تجميع واحد على الأقل مستخدم بمعنى.",
          ],
          en: [
            "Each case carries only its data, no shared nullable fields.",
            "Both matches explicitly exhaustive with no _.",
            "At least one guard or destructuring used meaningfully.",
          ],
        },
        hint: {
          ar: "قابلية إعادة المحاولة حقل منطقي داخل حالة الفشل فقط، لأنها لا معنى لها لنجاح أو انتظار.",
          en: "Retryability is a boolean field inside the failure case only, because it means nothing for success or pending.",
        },
        solution: {
          language: "rust",
          code: '#[derive(Debug)]\nenum Payment {\n    Pending,\n    Succeeded { amount_cents: u64, transaction: String },\n    Failed { reason: String, retryable: bool },\n}\n\nfn describe(payment: &Payment) -> String {\n    match payment {\n        Payment::Pending => "pending".to_string(),\n        Payment::Succeeded { amount_cents, transaction } => {\n            format!("succeeded {amount_cents} cents tx={transaction}")\n        }\n        Payment::Failed { reason, retryable } => {\n            format!("failed: {reason} (retryable={retryable})")\n        }\n    }\n}\n\nfn should_retry(payment: &Payment) -> bool {\n    match payment {\n        Payment::Failed { retryable, .. } => *retryable,\n        Payment::Pending => false,\n        Payment::Succeeded { .. } => false,\n    }\n}\n\nfn main() {\n    let payments = [\n        Payment::Pending,\n        Payment::Succeeded { amount_cents: 1999, transaction: "tx-1".into() },\n        Payment::Failed { reason: "network timeout".into(), retryable: true },\n        Payment::Failed { reason: "card declined".into(), retryable: false },\n    ];\n    for payment in &payments {\n        println!("{} retry={}", describe(payment), should_retry(payment));\n    }\n}',
          explanation: {
            ar: "حالات وبياناتها وحدة واحدة ومطابقة شاملة بلا ذراع شامل؛ حالة جديدة مستقبلًا تنبيه مترجم مجاني.",
            en: "States and data as one unit with exhaustive matching and no catch-all; a future new case is a free compiler alert.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بنية حساب ببنّاء متحقق وأساليب ملكية",
          en: "Exercise 2: account struct with validating constructor and ownership methods",
        },
        prompt: {
          ar: "اكتب بنية حساب مصرفي برصيد سنتات صحيح، وبنّاء يرفض رصيدًا ابتدائيًا سالبًا، وأسلوب إيداع قابل للتغيير، وأسلوب سحب يعيد نجاحًا أو فشلًا بتعداد نتيجة بسيط، واطبع حالات.",
          en: "Write a bank account struct with integer-cent balance, a constructor rejecting negative opening balance, a mutable deposit method, and a withdraw method returning success or failure as a simple result enum, printing cases.",
        },
        requirements: {
          ar: [
            "الرصيد أعداد صحيحة سنتات لا عائمة أبدًا.",
            "السحب الزائد فشل صريح لا رصيد سالب صامت.",
            "الأساليب بملكية صحيحة: قراءة استعارة وتعديل حصري.",
          ],
          en: [
            "Balance is integer cents, never float.",
            "Overdraft is explicit failure, not silent negative balance.",
            "Methods with correct ownership: reading borrows, modifying is exclusive.",
          ],
        },
        hint: {
          ar: "تعداد نتيجة سحب بحالتين يحمل رصيدًا جديدًا أو سبب فشل؛ مقدمة طبيعية لـ`Result` في الدرس التالي.",
          en: "A two-case withdraw result enum carrying new balance or failure reason; a natural prelude to Result in the next lesson.",
        },
        solution: {
          language: "rust",
          code: '#[derive(Debug)]\nenum WithdrawResult {\n    Success { new_balance_cents: i64 },\n    InsufficientFunds { balance_cents: i64 },\n}\n\nstruct Account {\n    balance_cents: i64,\n}\n\nimpl Account {\n    fn new(opening_cents: i64) -> Self {\n        assert!(opening_cents >= 0, "opening balance must not be negative");\n        Self { balance_cents: opening_cents }\n    }\n\n    fn deposit(&mut self, amount_cents: i64) {\n        assert!(amount_cents > 0, "deposit must be positive");\n        self.balance_cents += amount_cents;\n    }\n\n    fn withdraw(&mut self, amount_cents: i64) -> WithdrawResult {\n        if amount_cents > self.balance_cents {\n            return WithdrawResult::InsufficientFunds {\n                balance_cents: self.balance_cents,\n            };\n        }\n        self.balance_cents -= amount_cents;\n        WithdrawResult::Success { new_balance_cents: self.balance_cents }\n    }\n}\n\nfn main() {\n    let mut account = Account::new(10_000);\n    account.deposit(2500);\n    println!("withdraw 3000: {:?}", account.withdraw(3000));\n    println!("withdraw 99999: {:?}", account.withdraw(99_999));\n}',
          explanation: {
            ar: "بنّاء متحقق ومال صحيح وسحب بفشل صريح؛ ثوابت مجال تفرضها الأنواع والأساليب.",
            en: "Validating constructor, integer money, and explicit-failure withdrawal; domain invariants enforced by types and methods.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنى تحمل بيانات وأساليب بملكية معلنة، وتركيب لا وراثة لإعادة الاستخدام.",
      "تعدادات غنية تحمل بيانات كل حالة فتلغي أعلامًا متناقضة وحقولًا خالية مشروطة.",
      "مطابقة شاملة يفرضها المترجم؛ حالة جديدة تنبيه ترجمة في كل موضع يحتاج قرارًا.",
      "حراس ونطاقات وفك تجميع يعبرون عن قواعد مجال دقيقة داخل الأنماط نفسها.",
      "`if let` و`let else` اختصاران واعيان، وذراع شامل في كود حساس فخ صامت.",
    ],
    takeawaysEn: [
      "Structs carry data and ownership-declared methods, with composition not inheritance for reuse.",
      "Rich enums carry each case's data, eliminating contradictory flags and conditionally-null fields.",
      "Compiler-enforced exhaustive matching; a new case is a compile alert everywhere needing a decision.",
      "Guards, ranges, and destructuring express precise domain rules inside patterns themselves.",
      "if let and let else are conscious shortcuts, and a catch-all in sensitive code is a silent trap.",
    ],
    glossary: [
      {
        term: "Struct",
        definition: {
          ar: "بنية تجمع بيانات مترابطة تحت نوع واحد بأساليب ملحقة في كتل `impl`.",
          en: "A structure grouping related data under one type with methods attached in impl blocks.",
        },
      },
      {
        term: "Enum Variant",
        definition: {
          ar: "حالة تعداد قد تحمل بيانات مختلفة النوع والعدد، وحدة حالة وبيانات لا تنفصل.",
          en: "An enum case possibly carrying different data types and counts, an inseparable state-data unit.",
        },
      },
      {
        term: "Exhaustiveness",
        definition: {
          ar: "فرض المترجم معالجة كل حالة مطابقة أو ذراعًا شاملًا واعيًا، فلا حالة منسية.",
          en: "Compiler enforcement that every match case is handled or a conscious catch-all, so no case is forgotten.",
        },
      },
      {
        term: "Pattern Guard",
        definition: {
          ar: "شرط إضافي على ذراع مطابقة بعد النمط يضيّق متى يطابق.",
          en: "An extra condition on a match arm after the pattern narrowing when it matches.",
        },
      },
      {
        term: "Tuple Struct",
        definition: {
          ar: "بنية صف تغلف قيمة بنوع مميز كوحدة قياس تمنع خلطها بغيرها وقت الترجمة.",
          en: "A tuple struct wrapping a value in a distinct type like a measurement unit preventing compile-time mixing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-structs-enums-patterns-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
enum Shape {
    Square(f64),
    Circle(f64),
}

impl Shape {
    fn area(&self) -> f64 {
        match self {  // مطابقة شاملة: كل حالة معالجة إجباريًا
            Shape::Square(side) => side * side,
            Shape::Circle(r) => 3.14159 * r * r,
        }
    }
}

fn main() {
    for shape in [Shape::Square(3.0), Shape::Circle(1.0)] {
        println!("area = {}", shape.area());
    }
}
// المخرج المتوقع:
// area = 9
// area = 3.14159`,
    quiz: [
      {
        questionAr:
          "حالة طلب ممثلة بأعلام `is_paid` و`is_shipped` و`is_cancelled` ظهرت متناقضة في الإنتاج. ما إعادة النمذجة الجذرية؟",
        questionEn:
          "Order state represented by is_paid, is_shipped, is_cancelled flags appeared contradictory in production. What is the root remodeling?",
        optionsAr: [
          "تعداد واحد بحالات متنافية تحمل بياناتها، فيصبح التناقض مستحيل التمثيل",
          "إضافة علم رابع يوضح الأولوية عند التناقض",
          "فحص الأعلام بترتيب ثابت في كل موضع",
          "تخزين الحالة سلسلة نصية موحدة",
        ],
        optionsEn: [
          "One enum with exclusive data-carrying cases, making contradiction unrepresentable",
          "Adding a fourth flag clarifying priority on contradiction",
          "Checking flags in fixed order everywhere",
          "Storing state as a unified string",
        ],
        answer: 0,
        explanationAr:
          "المشكلة تمثيلية؛ تعداد الحالات المتنافية يلغي التناقض بنيويًا لا بفحوص دفاعية.",
        explanationEn:
          "The problem is representational; an exclusive-case enum eliminates contradiction structurally, not by defensive checks.",
      },
      {
        questionAr:
          "أضفت حالة جديدة لتعداد ومطابقاتك فيها ذراع `_` شامل. ما الخطر؟",
        questionEn:
          "You added a new enum case and your matches have a catch-all _ arm. What is the danger?",
        optionsAr: [
          "يتوقف البرنامج عن الترجمة فورًا",
          "تمر الحالة الجديدة صامتًا في مسار افتراضي قد يكون خاطئًا بلا تنبيه مترجم",
          "تتحول الحالة الجديدة إلى الأولى تلقائيًا",
          "يزداد حجم الثنائي بلا فائدة",
        ],
        optionsEn: [
          "The program stops compiling immediately",
          "The new case passes silently into a possibly wrong default path with no compiler alert",
          "The new case automatically becomes the first",
          "Binary size grows uselessly",
        ],
        answer: 1,
        explanationAr:
          "الشمولية الصريحة بلا شامل هي تنبيه مجاني عند كل توسع مجال.",
        explanationEn:
          "Explicit exhaustiveness without catch-all is a free alert at every domain expansion.",
      },
      {
        questionAr:
          "أسلوب يقرأ مساحة مستطيل دون تعديله. ما توقيع `self` الصحيح؟",
        questionEn:
          "A method reads a rectangle's area without modifying it. What is the correct self signature?",
        optionsAr: [
          "`self` استهلاك ينقل الملكية للأسلوب",
          "`&mut self` تعديل حصري احتياطيًا",
          "`&self` استعارة قراءة تبقي ملكية المستدعي كاملة",
          "بلا `self` كدالة مرافقة تقرأ حقولًا عامة",
        ],
        optionsEn: [
          "self, consumption moving ownership into the method",
          "&mut self, exclusive modification just in case",
          "&self, a read borrow keeping the caller's full ownership",
          "No self, as an associated function reading public fields",
        ],
        answer: 2,
        explanationAr: "التوقيع يطلب أقل ما يحتاج؛ القراءة استعارة مشتركة.",
        explanationEn:
          "The signature asks only what it needs; reading is a shared borrow.",
      },
      {
        questionAr:
          "وحدتا قياس كلتاهما `f64` تُخلطان في حسابات. ما نمذجة `Rust` الخفيفة المانعة؟",
        questionEn:
          "Two measurement units both f64 get mixed in calculations. What lightweight Rust modeling prevents it?",
        optionsAr: [
          "تعليقات توثق وحدة كل متغير",
          "تسمية متغيرات بلاحقة وحدة منضبطة",
          "تحويل كل القياسات لأعداد صحيحة",
          "بنى صفوف مغلفة كـ`Meters(f64)` و`Seconds(f64)` بأنواع مميزة يرفض المترجم خلطها",
        ],
        optionsEn: [
          "Comments documenting each variable's unit",
          "Disciplined variable naming with unit suffixes",
          "Converting all measurements to integers",
          "Wrapper tuple structs like Meters(f64) and Seconds(f64) with distinct types the compiler refuses to mix",
        ],
        answer: 3,
        explanationAr:
          "أنواع مميزة بلا كلفة وقت تشغيل تحوّل خطأ وحدات إلى خطأ ترجمة.",
        explanationEn:
          "Distinct zero-cost types turn a unit error into a compile error.",
      },
    ],
  },
  {
    slug: "rust-option-result-errors",
    titleAr: "`Option` و`Result`: غياب وفشل صريحان بلا `null` ولا استثناءات",
    titleEn:
      "Option and Result: explicit absence and failure with no null or exceptions",
    summaryAr:
      "معالجة الغياب والفشل في `Rust` قيم في الأنواع لا مفاجآت وقت تشغيل: `Option<T>` إما `Some` قيمة أو `None` غياب، و`Result<T, E>` إما `Ok` نجاح أو `Err` خطأ مكتوب النوع. لا `null` ينهار عند إلغاء مرجعه، ولا استثناء يقفز عبر طبقات خفية؛ كل غياب وكل فشل مرئي في التوقيع يجبرك المترجم على معالجته. نتعلم أساليب التركيب — `map` و`and_then` و`unwrap_or` و`?` لنشر الأخطاء — وأنواع أخطاء مخصصة بتعدادات، و`panic` متى يكون صحيحًا ومتى يكون كسلًا، وحدود المكتبات والتطبيقات في معالجة الخطأ.",
    summaryEn:
      "Absence and failure handling in Rust are values in types, not runtime surprises: Option<T> is Some value or None absence, and Result<T, E> is Ok success or Err typed error. No null crashing on dereference, no exception jumping through hidden layers; every absence and failure is visible in the signature and the compiler forces handling it. We learn composition methods—map, and_then, unwrap_or, and ? for error propagation—custom error types as enums, when panic is correct versus lazy, and library versus application error-handling boundaries.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch09-00-error-handling.html",
    prerequisitesAr: [
      "إتمام درس البنى والتعدادات ومطابقة الأنماط؛ `Option` و`Result` تعدادان.",
      "معرفة استثناءات أو قيم خالية من لغة سابقة للمقارنة بالنموذج الصريح.",
      "فهم أن توقيع الدالة عقد؛ هنا يصبح الفشل جزءًا منه.",
    ],
    prerequisitesEn: [
      "Completing structs, enums, and patterns; Option and Result are enums.",
      "Knowing exceptions or null from a prior language to compare with the explicit model.",
      "Understanding signatures as contracts; here failure becomes part of them.",
    ],
    objectivesAr: [
      "استخدام `Option` للغياب و`Result` للفشل بتمييز دلالي صحيح بينهما.",
      "تركيب المعالجات بـ`map` و`and_then` و`filter` و`unwrap_or` دون تعشيش مطابقة.",
      "نشر الأخطاء بعامل `?` وتحويل أنواعها بـ`From` عند حدود الطبقات.",
      "تصميم أنواع أخطاء مخصصة بتعدادات تحمل سياقًا قابلًا للمعالجة البرمجية.",
      "التمييز بين `panic` المشروع للثوابت المكسورة وخطأ قابل للاسترداد يجب إرجاعه.",
    ],
    objectivesEn: [
      "Use Option for absence and Result for failure with correct semantic distinction.",
      "Compose handling with map, and_then, filter, and unwrap_or without nested matching.",
      "Propagate errors with the ? operator and convert their types with From at layer boundaries.",
      "Design custom error types as enums carrying programmatically handleable context.",
      "Distinguish legitimate panic for broken invariants from recoverable errors that must be returned.",
    ],
    explanationAr: [
      "`Option<T>` تعداد بحالتين: `Some(T)` قيمة حاضرة و`None` غياب صريح. دالة بحث تعيد `Option` تجبر مستدعيها على معالجة عدم العثور قبل لمس القيمة، فلا إلغاء مرجع خالٍ ينهار في الإنتاج كما في لغات `null`. الغياب هنا معلومة مجال طبيعية — مستخدم غير موجود، إعداد اختياري — لا خطأ. أساليب التركيب تختصر المعالجة: `map` يحوّل القيمة إن حضرت، و`and_then` يسلسل خطوات قد تغيب، و`unwrap_or` قيمة افتراضية، و`filter` شرط بقاء.",
      "`Result<T, E>` تعداد نجاح `Ok(T)` أو فشل `Err(E)` بنوع خطأ مكتوب. دالة قد تفشل تعلن ذلك في توقيعها، فلا استثناء خفي يقفز من عمق مكتبة. عامل `?` ينشر الخطأ للأعلى بسطر واحد: إن نجح فك القيمة، وإن فشل أعد الخطأ فورًا من الدالة الحالية — مع تحويل نوع تلقائي عبر `From` إن اختلف نوع خطأ المستدعي. هذا يجعل مسار النجاح خطيًا مقروءًا ومسار الفشل صريحًا بلا تعشيش `match` متداخل.",
      "أنواع الأخطاء المخصصة تعدادات بحالات لكل فشل مميز تحمل سياقه: ملف غير موجود بمساره، تحليل فاشل بمدخله، صلاحية مرفوضة بفاعلها. مستدعٍ يطابق الحالات ويعالج كلًا بسياسته — إعادة محاولة لشبكة، رسالة لمستخدم، إيقاف لفساد — بدل تحليل سلسلة رسالة هش. في المكتبات أخطاء دقيقة مكتوبة الأنواع، وفي المكتبات تختصر حزمة `thiserror` كتابة تنفيذات `Display` و`Error` باشتقاق من تعدادك نفسه، وفي التطبيقات عند الحدود العليا قد تجمع بأدوات كـ`anyhow` لسياق غني وتقارير. لا ترمِ سياقًا: لفّ الخطأ الأدنى بسببك الأعلى مع الاحتفاظ بالأصل.",
      "`panic` انهيار مقصود لثابت مكسور لا يمكن الاستمرار بعده بسلامة: فهرس مستحيل بمنطقك، أو حالة تعداد لا تحدث بتصميمك، أو اختبار فاشل. ليس لمعالجة مدخل مستخدم أو ملف مفقود أو شبكة متعثرة؛ تلك أخطاء متوقعة تعيد `Result`. `unwrap` و`expect` اختصارا `panic` عند غياب أو فشل؛ `expect` برسالة تشرح لماذا الفشل مستحيل هنا توثيق قابل للتنفيذ، و`unwrap` العاري في كود إنتاج علامة كسل تراجع. القاعدة: متوقع يُرجع، ومستحيل مثبت يُنهار برسالة.",
    ],
    explanationEn: [
      "Option<T> is a two-case enum: Some(T) present value and None explicit absence. A lookup returning Option forces callers to handle not-found before touching the value, so no null dereference crashes in production as in null languages. Absence here is natural domain information—missing user, optional setting—not an error. Composition methods shorten handling: map transforms if present, and_then chains possibly-absent steps, unwrap_or supplies a default, and filter adds a keeping condition.",
      "Result<T, E> is a success Ok(T) or failure Err(E) enum with a typed error. A function that may fail declares it in its signature, so no hidden exception jumps from deep in a library. The ? operator propagates error upward in one character: on success unwrap the value, on failure return the error immediately from the current function—with automatic type conversion via From if the caller's error type differs. This keeps the success path linear and readable and the failure path explicit without nested match.",
      "Custom error types are enums with a case per distinct failure carrying its context: file not found with its path, parse failure with its input, permission denied with its actor. Callers match cases and handle each by policy—retry for network, message for user, halt for corruption—instead of parsing a fragile message string. In libraries, precise typed errors; the thiserror crate shortens writing Display and Error implementations by deriving from your own enum in libraries, and in applications at top boundaries, aggregation tools like anyhow for rich context and reports. Never discard context: wrap the lower error with your higher cause while retaining the original.",
      "panic is deliberate crashing for a broken invariant after which safe continuation is impossible: a logically impossible index, an enum state your design excludes, or a failing test. It is not for user input, missing files, or flaky networks; those are expected errors returning Result. unwrap and expect are panic shortcuts on absence or failure; expect with a message explaining why failure is impossible here is executable documentation, and bare unwrap in production code is a laziness flag to review. The rule: expected returns, proven-impossible panics with a message.",
    ],
    sections: [
      {
        title: {
          ar: "`Option` للغياب: تركيب بلا تعشيش",
          en: "Option for absence: composition without nesting",
        },
        paragraphs: {
          ar: [
            "بحث يعيد `Option`، وسلسلة `map` و`filter` و`unwrap_or` تعالج الحضور والغياب خطيًا. لا فحص خالٍ منسي ولا انهيار؛ المترجم لا يسمح بلمس قيمة غائبة أصلًا لأنها مغلفة بتعداد يجب فكه. الغياب معلومة تعالجها بسياسة: افتراضي أو بديل أو تخطٍّ.",
            "`and_then` يسلسل خطوات كل منها قد تغيب — بحث ثم صلاحية ثم إعداد — فيتوقف عند أول غياب دون تعشيش. هذا تركيب أحادي (`Monadic`) عملي بلا نظرية: خطوات غياب محتمل تتسلسل نظيفة.",
          ],
          en: [
            "A lookup returns Option, and a map, filter, unwrap_or chain handles presence and absence linearly. No forgotten null check and no crash; the compiler does not allow touching an absent value because it is wrapped in an enum that must be destructured. Absence is information handled by policy: default, alternative, or skip.",
            "and_then chains steps each possibly absent—lookup then permission then setting—stopping at first absence without nesting. This is practical monadic composition without theory: possibly-absent steps chaining cleanly.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn find_user(id: u32) -> Option<&\'static str> {\n    match id {\n        1 => Some("Sara"),\n        2 => Some("Omar"),\n        _ => None,\n    }\n}\n\nfn greeting(id: u32) -> String {\n    find_user(id)\n        .map(|name| format!("hello, {name}"))\n        .unwrap_or_else(|| format!("user {id} not found"))\n}\n\nfn main() {\n    for id in [1, 2, 99] {\n        println!("{}", greeting(id));\n    }\n    let long_name = find_user(1).filter(|name| name.len() > 3);\n    println!("long name filter: {long_name:?}");\n    let chained = find_user(2).and_then(|name| {\n        if name == "Omar" { Some("admin") } else { None }\n    });\n    println!("chained role: {chained:?}");\n}',
          explanation: {
            ar: "غياب صريح مركّب خطيًا بلا فحص خالٍ منسي ولا انهيار؛ سياسة الغياب قرار مرئي.",
            en: "Explicit absence composed linearly with no forgotten null check or crash; absence policy is a visible decision.",
          },
          expectedOutput:
            'hello, Sara\nhello, Omar\nuser 99 not found\nlong name filter: Some("Sara")\nchained role: Some("admin")',
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الغياب ليس خطأً",
            en: "Note: absence is not an error",
          },
          body: {
            ar: "مستخدم غير موجود في بحث معلومة طبيعية بـ`Option`، لا فشل بـ`Result`. خلطهما يضخم معالجة الأخطاء؛ اسأل: هل الغياب متوقع كإجابة أم فشل عملية؟",
            en: "A missing user in lookup is natural information via Option, not failure via Result. Mixing them inflates error handling; ask: is absence an expected answer or an operation failure?",
          },
        },
      },
      {
        title: {
          ar: "`Result` وعامل `?`: مسار نجاح خطي وفشل صريح",
          en: "Result and the ? operator: linear success path, explicit failure",
        },
        paragraphs: {
          ar: [
            "دالة تحليل إعدادات تسلسل خطوات قد تفشل بعامل `?`: كل خطوة تنجح فتتقدم أو تفشل فتنشر فورًا، والمسار السعيد يقرأ كقصة خطية. نوع الخطأ المخصص تعداد بحالات وسياق، والمستدعي يطابق سياسة كل حالة.",
            "تحويل الأخطاء عبر `From` عند حدود الطبقات يجعل `?` يعمل بين أنواع أخطاء مختلفة بلا لف يدوي متكرر. جدول القرار التالي يلخص اختيار آلية الفشل لكل موقف.",
          ],
          en: [
            "A configuration-parsing function chains possibly-failing steps with ?: each succeeds and advances or fails and propagates immediately, and the happy path reads as a linear story. The custom error type is an enum with cases and context, and the caller matches each case's policy.",
            "Error conversion via From at layer boundaries makes ? work across differing error types without repeated manual wrapping. The decision table below summarizes choosing the failure mechanism per situation.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nenum ConfigError {\n    MissingKey(String),\n    InvalidPort(String),\n}\n\nfn parse_port(text: &str) -> Result<u16, ConfigError> {\n    let port: u16 = text\n        .parse()\n        .map_err(|_| ConfigError::InvalidPort(text.to_string()))?;\n    if port == 0 {\n        return Err(ConfigError::InvalidPort(text.to_string()));\n    }\n    Ok(port)\n}\n\nfn load_config(port_text: Option<&str>) -> Result<u16, ConfigError> {\n    let text = port_text.ok_or_else(|| ConfigError::MissingKey("port".into()))?;\n    let port = parse_port(text)?; // ? propagates error, unwraps success\n    Ok(port)\n}\n\nfn main() {\n    for input in [Some("8080"), Some("0"), Some("abc"), None] {\n        match load_config(input) {\n            Ok(port) => println!("config ok: port {port}"),\n            Err(e) => println!("config error: {e:?}"),\n        }\n    }\n}',
          explanation: {
            ar: "خطوات فشل محتمل متسلسلة بعامل `?` وخطأ مخصص بسياق؛ نجاح خطي وفشل لا يُنسى.",
            en: "Possibly-failing steps chained with ? and a contextual custom error; linear success and unforgotten failure.",
          },
          expectedOutput:
            'config ok: port 8080\nconfig error: InvalidPort("0")\nconfig error: InvalidPort("abc")\nconfig error: MissingKey("port")',
        },
        table: {
          title: {
            ar: "جدول قرار: آلية الغياب والفشل لكل موقف",
            en: "Decision table: absence and failure mechanism per situation",
          },
          headers: {
            ar: ["الموقف", "الآلية", "لماذا", "قرارك العملي"],
            en: ["Situation", "Mechanism", "Why", "Your practical decision"],
          },
          rows: [
            {
              cellsAr: [
                "غياب متوقع كإجابة",
                "`Option<T>`",
                "معلومة مجال لا فشل عملية",
                "بحث وإعدادات اختيارية",
              ],
              cellsEn: [
                "Expected absence as answer",
                "Option<T>",
                "Domain information, not operation failure",
                "Lookup and optional settings",
              ],
            },
            {
              cellsAr: [
                "فشل عملية بسياق",
                "`Result<T, E>` مخصص",
                "حالات مميزة تعالج بسياسات مختلفة",
                "مكتبات وحدود طبقات",
              ],
              cellsEn: [
                "Operation failure with context",
                "Custom Result<T, E>",
                "Distinct cases handled by different policies",
                "Libraries and layer boundaries",
              ],
            },
            {
              cellsAr: [
                "نشر خطأ للأعلى",
                "عامل `?`",
                "نجاح يتقدم وفشل ينشر بسطر واحد",
                "المسار السعيد خطي دائمًا",
              ],
              cellsEn: [
                "Propagating error upward",
                "? operator",
                "Success advances, failure propagates in one character",
                "Happy path always linear",
              ],
            },
            {
              cellsAr: [
                "ثابت مكسور مستحيل",
                "`panic`/`expect` برسالة",
                "استمرار غير آمن بعد كسر تصميم",
                "رسالة تشرح الاستحالة المثبتة",
              ],
              cellsEn: [
                "Broken impossible invariant",
                "panic/expect with message",
                "Unsafe continuation after design break",
                "Message explaining proven impossibility",
              ],
            },
            {
              cellsAr: [
                "تجميع أخطاء تطبيق",
                "أداة سياق كـ`anyhow`",
                "تقارير غنية عند الحدود العليا",
                "تطبيقات لا مكتبات منشورة",
              ],
              cellsEn: [
                "Aggregating application errors",
                "Context tool like anyhow",
                "Rich reports at top boundaries",
                "Applications, not published libraries",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `unwrap` العاري في إنتاج كسل مؤجل الانهيار",
            en: "Warning: bare unwrap in production is deferred-crash laziness",
          },
          body: {
            ar: "كل `unwrap` ادعاء استحالة فشل؛ إن لم تستطع كتابة رسالة `expect` تثبته فهو خطأ يجب إرجاعه بـ`Result`. راجع كل `unwrap` في مراجعة كود كسؤال مفتوح.",
            en: "Every unwrap claims failure impossibility; if you cannot write an expect message proving it, it is an error to return via Result. Review every unwrap in code review as an open question.",
          },
        },
      },
      {
        title: {
          ar: "أنواع أخطاء مخصصة وسياسات معالجة مميزة",
          en: "Custom error types and distinct handling policies",
        },
        paragraphs: {
          ar: [
            "خطأ تعداد بحالات شبكة وصلاحية وفساد بيانات يتيح سياسات مميزة: إعادة محاولة للأولى، ورفض واضح للثانية، وإيقاف وتنبيه للثالثة. رسالة سلسلة واحدة تلغي هذا التمييز وتجبر تحليل نص هش. السياق المحمول — مسار وفاعل ومدخل — يجعل التشخيص ممكنًا دون إعادة إنتاج.",
            "في المكتبات أخطاء دقيقة مستقرة جزء من واجهتك العامة؛ تغيير حالاتها كسر توافق يدار بإصدارات دلالية. في التطبيقات عند أعلى حد، حوّل لتقرير غني للمستخدم وسجل مفصل للمشغل، دون تسريب تفاصيل داخلية حساسة في رسائل خارجية.",
          ],
          en: [
            "An error enum with network, permission, and data-corruption cases enables distinct policies: retry the first, clear rejection for the second, halt and alert for the third. One message string erases this distinction and forces fragile text parsing. Carried context—path, actor, input—makes diagnosis possible without reproduction.",
            "In libraries, precise stable errors are part of your public interface; changing their cases is a compatibility break managed by semantic versioning. In applications at the top boundary, convert to a rich user report and detailed operator log, without leaking sensitive internals in external messages.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nenum ServiceError {\n    Network { attempt: u32 },\n    PermissionDenied { actor: String },\n    CorruptData { record_id: u64 },\n}\n\nfn policy(error: &ServiceError) -> &\'static str {\n    match error {\n        ServiceError::Network { attempt } if *attempt < 3 => "retry with backoff",\n        ServiceError::Network { .. } => "give up, alert operator",\n        ServiceError::PermissionDenied { .. } => "reject clearly, audit log",\n        ServiceError::CorruptData { .. } => "halt, alert immediately",\n    }\n}\n\nfn main() {\n    let errors = [\n        ServiceError::Network { attempt: 1 },\n        ServiceError::Network { attempt: 5 },\n        ServiceError::PermissionDenied { actor: "guest".into() },\n        ServiceError::CorruptData { record_id: 42 },\n    ];\n    for error in &errors {\n        println!("{error:?} -> {}", policy(error));\n    }\n}',
          explanation: {
            ar: "حالات خطأ مميزة بسياق وسياسات معالجة مختلفة؛ لا تحليل رسائل هش ولا سياسة واحدة للكل.",
            en: "Distinct error cases with context and different handling policies; no fragile message parsing or one policy for all.",
          },
          expectedOutput:
            'Network { attempt: 1 } -> retry with backoff\nNetwork { attempt: 5 } -> give up, alert operator\nPermissionDenied { actor: "guest" } -> reject clearly, audit log\nCorruptData { record_id: 42 } -> halt, alert immediately',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمم الخطأ كما تصمم النجاح",
            en: "Tip: design errors as you design success",
          },
          body: {
            ar: "قبل كتابة دالة عدد فشلاتها المميزة وسياق كل منها وسياسة مستدعيها، ثم اجعلها تعدادًا. خطأ مصمم جيدًا نصف موثوقية نظام؛ خطأ سلسلة عامة دين تشخيص مؤجل.",
            en: "Before writing a function enumerate its distinct failures, each context, and caller policy, then make it an enum. A well-designed error is half a system's reliability; a generic string error is deferred diagnosis debt.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `unwrap` على كل `Option` و`Result`",
          en: "Pitfall: unwrap on every Option and Result",
        },
        body: {
          ar: "الانهيار عند أول غياب أو فشل متوقع يحول أداة لمنتج هش. عالج بسياسة — افتراضي أو بديل أو نشر — واحصر `expect` في مستحيل مثبت برسالة.",
          en: "Crashing at first expected absence or failure turns a tool into a fragile product. Handle by policy—default, alternative, or propagate—and confine expect to proven impossibility with a message.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: خطأ سلسلة عامة يلغي سياسات مميزة",
          en: "Pitfall: generic string error erasing distinct policies",
        },
        body: {
          ar: '`Err("failed")` لا يميز شبكة يعاد محاولتها من فساد يوقف النظام. تعداد حالات بسياق يجعل السياسة مطابقة صريحة لا تحليل نص.',
          en: 'Err("failed") does not distinguish retryable network from system-halting corruption. A contextual case enum makes policy explicit matching, not text parsing.',
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تسريب تفاصيل خطأ داخلية للمستخدم",
          en: "Security pitfall: leaking internal error details to users",
        },
        body: {
          ar: "رسائل خارجية بمسارات ملفات واستعلامات وأسباب داخلية خريطة مهاجم. سجل مفصلًا داخليًا واعرض رسالة عامة آمنة خارجيًا مع معرّف تتبع.",
          en: "External messages with file paths, queries, and internal causes are an attacker map. Log in detail internally and show a safe general message externally with a trace id.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سلسلة تحليل إعدادات بعامل `?` وخطأ مخصص",
          en: "Exercise 1: configuration parsing chain with ? and custom error",
        },
        prompt: {
          ar: "اكتب محلل إعدادات يقرأ مضيفًا ومنفذًا ومهلة من قيم اختيارية، بخطأ تعداد مخصص لحالات غياب وتحليل وحدود، وسلسل الخطوات بعامل `?` واطبع نجاحًا وفشلات مميزة.",
          en: "Write a configuration parser reading host, port, and timeout from optional values, with a custom enum error for absence, parsing, and bounds cases, chaining steps with ? and printing success and distinct failures.",
        },
        requirements: {
          ar: [
            "ثلاث خطوات فشل محتمل متسلسلة بعامل `?` لا تعشيش مطابقة.",
            "كل حالة خطأ تحمل سياقها — مفتاح أو قيمة مرفوضة.",
            "مهلة صفر أو منفذ صفر فشل حدود صريح.",
          ],
          en: [
            "Three possibly-failing steps chained with ?, no nested matching.",
            "Each error case carries its context—key or rejected value.",
            "Zero timeout or zero port is explicit bounds failure.",
          ],
        },
        hint: {
          ar: "`ok_or_else` يحول غياب `Option` لخطأ `Result` فيدخل سلسلة `?` نفسها بسلاسة.",
          en: "ok_or_else converts Option absence to a Result error, entering the same ? chain smoothly.",
        },
        solution: {
          language: "rust",
          code: '#[derive(Debug)]\nenum ConfigError {\n    Missing(String),\n    Invalid(String),\n}\n\n#[derive(Debug)]\nstruct Config {\n    host: String,\n    port: u16,\n    timeout_secs: u64,\n}\n\nfn load(\n    host: Option<&str>,\n    port: Option<&str>,\n    timeout: Option<&str>,\n) -> Result<Config, ConfigError> {\n    let host = host\n        .ok_or_else(|| ConfigError::Missing("host".into()))?\n        .to_string();\n    let port_text = port.ok_or_else(|| ConfigError::Missing("port".into()))?;\n    let port: u16 = port_text\n        .parse()\n        .map_err(|_| ConfigError::Invalid(format!("port={port_text}")))?;\n    if port == 0 {\n        return Err(ConfigError::Invalid("port must not be zero".into()));\n    }\n    let timeout_text =\n        timeout.ok_or_else(|| ConfigError::Missing("timeout".into()))?;\n    let timeout_secs: u64 = timeout_text\n        .parse()\n        .map_err(|_| ConfigError::Invalid(format!("timeout={timeout_text}")))?;\n    if timeout_secs == 0 {\n        return Err(ConfigError::Invalid("timeout must not be zero".into()));\n    }\n    Ok(Config { host, port, timeout_secs })\n}\n\nfn main() {\n    println!("{:?}", load(Some("localhost"), Some("8080"), Some("30")));\n    println!("{:?}", load(None, Some("8080"), Some("30")));\n    println!("{:?}", load(Some("localhost"), Some("abc"), Some("30")));\n    println!("{:?}", load(Some("localhost"), Some("8080"), Some("0")));\n}',
          explanation: {
            ar: "غياب وتحليل وحدود في سلسلة `?` واحدة وخطأ بسياق؛ مسار نجاح خطي وفشل مميز الحالات.",
            en: "Absence, parsing, and bounds in one ? chain with contextual error; linear success path and case-distinct failure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تركيب `Option` لبحث وصلاحية وإعداد",
          en: "Exercise 2: Option composition for lookup, permission, and setting",
        },
        prompt: {
          ar: "اكتب سلسلة غياب محتمل: بحث مستخدم، ثم دوره، ثم حد إعداد لدوره، مركبة بـ`and_then` و`map` وافتراضي أخير، واطبع حالات حضور وغياب في كل مرحلة.",
          en: "Write a possibly-absent chain: user lookup, then their role, then a setting limit for their role, composed with and_then, map, and a final default, printing presence and absence at each stage.",
        },
        requirements: {
          ar: [
            "لا تعشيش مطابقة متداخل في السلسلة.",
            "غياب في أي مرحلة يعطي الافتراضي المعلن لا انهيارًا.",
            "ثلاث حالات مطبوعة: كاملة وغياب مبكر وغياب متأخر.",
          ],
          en: [
            "No nested match nesting in the chain.",
            "Absence at any stage yields the declared default, not a crash.",
            "Three cases printed: complete, early absence, late absence.",
          ],
        },
        hint: {
          ar: "كل مرحلة دالة تعيد `Option`؛ `and_then` يربطها و`unwrap_or` يختم بسياسة افتراضية.",
          en: "Each stage is a function returning Option; and_then links them and unwrap_or seals with default policy.",
        },
        solution: {
          language: "rust",
          code: 'fn find_role(user: &str) -> Option<&\'static str> {\n    match user {\n        "sara" => Some("admin"),\n        "omar" => Some("editor"),\n        _ => None,\n    }\n}\n\nfn role_limit(role: &str) -> Option<u32> {\n    match role {\n        "admin" => Some(1000),\n        "editor" => Some(100),\n        _ => None,\n    }\n}\n\nfn user_limit(user: &str) -> u32 {\n    find_role(user)\n        .and_then(role_limit)\n        .map(|limit| limit * 2)\n        .unwrap_or(10)\n}\n\nfn main() {\n    for user in ["sara", "omar", "guest"] {\n        println!("{user} limit={}", user_limit(user));\n    }\n}',
          explanation: {
            ar: "غياب محتمل متسلسل خطيًا بافتراضي معلن؛ لا فحص خالٍ منسي ولا تعشيش.",
            en: "Possibly-absent steps chained linearly with a declared default; no forgotten null check or nesting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Option` غياب متوقع كمعلومة و`Result` فشل عملية بسياق؛ خلطهما يضخم المعالجة.",
      "عامل `?` يجعل مسار النجاح خطيًا والفشل منشورًا صراحة بلا تعشيش مطابقة.",
      "أخطاء مخصصة تعدادات بحالات وسياق تتيح سياسات مميزة لا تحليل رسائل هش.",
      "`panic` لثابت مكسور مستحيل فقط، و`expect` برسالة استحالة مثبتة لا كسل.",
      "لا `null` ولا استثناءات خفية؛ كل غياب وفشل مرئي في التوقيع يجبرك المترجم على معالجته.",
    ],
    takeawaysEn: [
      "Option is expected absence as information and Result operation failure with context; mixing them inflates handling.",
      "The ? operator makes the success path linear and failure explicitly propagated without nested matching.",
      "Custom errors are contextual case enums enabling distinct policies, not fragile message parsing.",
      "panic only for broken impossible invariants, and expect with a proven-impossibility message, not laziness.",
      "No null or hidden exceptions; every absence and failure visible in signatures, compiler-forced to handle.",
    ],
    glossary: [
      {
        term: "Option<T>",
        definition: {
          ar: "تعداد غياب أو حضور: `Some` قيمة و`None` غياب صريح يعالج قبل لمس القيمة.",
          en: "Absence-or-presence enum: Some value and None explicit absence handled before touching the value.",
        },
      },
      {
        term: "Result<T, E>",
        definition: {
          ar: "تعداد نجاح أو فشل مكتوب النوع يعلن الفشل في توقيع الدالة.",
          en: "Typed success-or-failure enum declaring failure in the function signature.",
        },
      },
      {
        term: "? Operator",
        definition: {
          ar: "عامل نشر خطأ: نجاح يفك قيمة وفشل يعيد الخطأ فورًا مع تحويل نوع عند الحاجة.",
          en: "Error-propagation operator: success unwraps value, failure returns error immediately with type conversion if needed.",
        },
      },
      {
        term: "Custom Error Enum",
        definition: {
          ar: "نوع خطأ تعدادي بحالات مميزة وسياق لكل فشل يتيح سياسات معالجة مختلفة.",
          en: "An enum error type with distinct contextual cases per failure enabling different handling policies.",
        },
      },
      {
        term: "panic",
        definition: {
          ar: "انهيار مقصود لثابت مكسور مستحيل الاستمرار بعده بسلامة، لا لخطأ متوقع.",
          en: "Deliberate crash for a broken invariant impossible to safely continue past, not for expected errors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-option-result-errors-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err("division by zero".to_string())  // فشل صريح في النوع
    } else {
        Ok(a / b)
    }
}

fn main() {
    match divide(10.0, 4.0) {
        Ok(value) => println!("10/4 = {value}"),
        Err(message) => println!("error: {message}"),
    }
    match divide(1.0, 0.0) {
        Ok(value) => println!("1/0 = {value}"),
        Err(message) => println!("error: {message}"),
    }
    let maybe: Option<i32> = None;  // غياب صريح بدل null
    println!("value or default: {}", maybe.unwrap_or(0));
}
// المخرج المتوقع:
// 10/4 = 2.5
// error: division by zero
// value or default: 0`,
    quiz: [
      {
        questionAr:
          "بحث مستخدم قد لا يجده كإجابة طبيعية متوقعة. ما نوع الإرجاع الأصح؟",
        questionEn:
          "A user lookup may not find them as a natural expected answer. What is the soundest return type?",
        optionsAr: [
          "`Option<User>`؛ الغياب معلومة مجال لا فشل عملية",
          "`Result<User, String>` برسالة غير موجود",
          "`User` خالٍ يفحصه المستدعي",
          "`panic` عند عدم العثور لتنبيه المستدعي",
        ],
        optionsEn: [
          "Option<User>; absence is domain information, not operation failure",
          "Result<User, String> with a not-found message",
          "A null User the caller checks",
          "panic on not found to alert the caller",
        ],
        answer: 0,
        explanationAr:
          "تمييز الغياب عن الفشل يبقي معالجة الأخطاء لحالاتها الحقيقية.",
        explanationEn:
          "Distinguishing absence from failure keeps error handling for its real cases.",
      },
      {
        questionAr:
          "ثلاث خطوات تحليل قد تفشل كل منها وتريد مسار نجاح خطيًا. ما الأداة؟",
        questionEn:
          "Three parsing steps may each fail and you want a linear success path. Which tool?",
        optionsAr: [
          "تعشيش `match` ثلاثي متداخل",
          "عامل `?` على كل خطوة `Result`؛ نجاح يتقدم وفشل ينشر فورًا",
          "`unwrap` على كل خطوة وانهيار عند فشل",
          "تجاهل فشلات وسيطة وفحص أخير فقط",
        ],
        optionsEn: [
          "Triple nested match",
          "The ? operator on each Result step; success advances, failure propagates immediately",
          "unwrap each step and crash on failure",
          "Ignoring intermediate failures, checking only last",
        ],
        answer: 1,
        explanationAr:
          "`?` هو نشر الأخطاء الاصطلاحي الذي يبقي القصة السعيدة مقروءة.",
        explanationEn:
          "? is idiomatic error propagation keeping the happy story readable.",
      },
      {
        questionAr:
          "فشل شبكة يعاد محاولته وفساد بيانات يوقف النظام، وخطؤك سلسلة عامة واحدة. ما العيب والإصلاح؟",
        questionEn:
          "Network failure retries and data corruption halts the system, but your error is one generic string. What is the flaw and fix?",
        optionsAr: [
          "السلسلة قصيرة؛ أطلها بتفاصيل أكثر",
          "يجب `panic` على الفشلين معًا لتوحيد السياسة",
          "السلسلة تلغي التمييز؛ تعداد خطأ بحالات وسياق يجعل السياسة مطابقة صريحة",
          "أعد محاولة الفساد أيضًا حتى ينجح",
        ],
        optionsEn: [
          "The string is short; lengthen it with more detail",
          "panic on both failures to unify policy",
          "The string erases distinction; a contextual case error enum makes policy explicit matching",
          "Retry corruption too until it succeeds",
        ],
        answer: 2,
        explanationAr:
          "سياسات مميزة تحتاج حالات مميزة مكتوبة الأنواع لا تحليل نص.",
        explanationEn:
          "Distinct policies need distinct typed cases, not text parsing.",
      },
      {
        questionAr: "متى يكون `expect` مشروعًا في كود إنتاج؟",
        questionEn: "When is expect legitimate in production code?",
        optionsAr: [
          "حين تريد كودًا أقصر من معالجة خطأ",
          "حين الفشل نادر إحصائيًا فقط",
          "حين المستدعي بعيد ولا يرى الانهيار",
          "حين الفشل مستحيل مثبت بمنطق سابق ورسالة `expect` تشرح ذلك الإثبات",
        ],
        optionsEn: [
          "When you want shorter code than error handling",
          "When failure is merely statistically rare",
          "When the caller is far and will not see the crash",
          "When failure is proven impossible by prior logic and the expect message explains that proof",
        ],
        answer: 3,
        explanationAr: "ندرة الفشل ليست استحالته؛ متوقع نادر ما زال `Result`.",
        explanationEn:
          "Rarity of failure is not impossibility; rare-but-expected is still Result.",
      },
    ],
  },
  {
    slug: "rust-collections",
    titleAr: "المجموعات: `Vec` و`HashMap` و`String` بملكية واعية بالكلفة",
    titleEn: "Collections: Vec, HashMap, and String with cost-aware ownership",
    summaryAr:
      "مجموعات المكتبة القياسية هي خبز البرمجة اليومي: `Vec<T>` قائمة متغيرة الحجم على الكومة، و`HashMap<K, V>` خريطة تجزئة بمفاتيح مملوكة، و`String` نص مملوك قابل للنمو، و`HashSet` و`BTreeMap` لاحتياجات مرتبة أو فريدة. كل مجموعة تملك عناصرها وتنقلها وتحررها حتميًا، ومراجع عناصرها تخضع لقاعدة الاستعارة فلا مرجع يبقى عبر إلحاق يعيد التخصيص. نتعلم السعة والنمو المضاعف، وواجهة الدخول (`Entry API`) لعدّ وتجميع أنيق، وترتيبًا وبحثًا، واختيار المجموعة بكلفة عملياتها لا بعادتها.",
    summaryEn:
      "Standard-library collections are daily programming bread: Vec<T> a variable-size heap list, HashMap<K, V> a hash map with owned keys, String a growable owned text, and HashSet and BTreeMap for unique or ordered needs. Each collection owns its elements, moves them, and frees them deterministically, and element references obey borrowing rules so no reference survives a reallocating push. We learn capacity and doubling growth, the entry API for elegant counting and grouping, sorting and searching, and choosing collections by operation cost, not habit.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch08-00-common-collections.html",
    prerequisitesAr: [
      "إتمام دروس التعدادات والأخطاء؛ المجموعات تعيد `Option` ونتائج باستمرار.",
      "فهم الملكية والاستعارة؛ عناصر المجموعة مملوكة ومراجعها مستعارة بقواعد صارمة.",
      "معرفة قوائم وخرائط من لغة سابقة للمقارنة بكلفة وملكية صريحتين.",
    ],
    prerequisitesEn: [
      "Completing enums and errors; collections constantly return Option and results.",
      "Understanding ownership and borrowing; collection elements are owned and their references strictly borrowed.",
      "Knowing lists and maps from a prior language to compare with explicit cost and ownership.",
    ],
    objectivesAr: [
      "استخدام `Vec` إلحاقًا وتجولًا وترتيبًا وبحثًا بوعي بالسعة وإعادة التخصيص.",
      "استخدام `HashMap` بواجهة دخول لعدّ وتجميع وتخزين مؤقت أنيق.",
      "التمييز بين `String` المملوكة و`&str` الشريحة في البناء والتعديل والتمرير.",
      "اختيار بين `HashMap` و`BTreeMap` و`HashSet` و`Vec` بكلفة عمليات وترتيب مطلوب.",
      "تجنب أخطاء استعارة المجموعات: مرجع عبر إلحاق وتعديل أثناء تجول.",
    ],
    objectivesEn: [
      "Use Vec for pushing, iterating, sorting, and searching with capacity and reallocation awareness.",
      "Use HashMap with the entry API for elegant counting, grouping, and caching.",
      "Distinguish owned String from &str slice in building, modifying, and passing.",
      "Choose among HashMap, BTreeMap, HashSet, and Vec by operation cost and ordering needs.",
      "Avoid collection borrowing errors: references across pushes and modification during iteration.",
    ],
    explanationAr: [
      "`Vec<T>` قائمة كومة متغيرة الحجم: مؤشر وطول وسعة على المكدس وعناصر متجاورة على الكومة. الإلحاق (`push`) ثابت الزمن مستهلَكًا لأن السعة تتضاعف عند الامتلاء فتقل إعادة التخصيص والنسخ. حجز سعة مسبقة بـ`with_capacity` حين تعرف الحجم التقريبي يلغي إعادة تخصيصات وسيطة في مسارات حساسة. التجول بمرجع يقرأ، وبمرجع قابل للتغيير يعدّل عناصر، وبقيمة ينقل الملكية ويستهلك القائمة. الفهرسة خارج الحدود `panic` آمن، و`get` يعيد `Option` لوصول آمن بلا انهيار.",
      "`HashMap<K, V>` خريطة تجزئة بمفاتيح مملوكة عادة — سلاسل أو أعداد — وبحث وإدخال ثابت الزمن متوسطًا. واجهة الدخول (`Entry API`) تحل نمط «افحص ثم أدخل أو عدّل» ببحث واحد أنيق: `entry(key).or_insert(0)` للعدّ، و`or_insert_with` لقيم مكلفة، و`and_modify` لتحديث مشروط. ترتيب التجول غير مضمون ولا مستقر؛ من يحتاج ترتيب مفاتيح يستخدم `BTreeMap` لوغاريتمي العمليات مرتبًا دائمًا. `HashSet` قيم فريدة بلا مقابل، لعضوية وإزالة تكرار.",
      "`String` نص كومة مملوك قابل للنمو: إلحاق بـ`push_str`، وبناء بـ`format!`، وتجميع بمكرِّر `collect`. `&str` شريحة مستعارة لا تملك ولا تنمو. دوال تقرأ تأخذ `&str`، وبنى تخزن تأخذ `String`، وتحويل بينهما صريح الكلفة: `to_string` تخصيص ونسخ، واستعارة `&string` مجانية. فهرسة نص بالبايتات خطرة على حدود يونيكود؛ تجول حروفًا بـ`chars` أو بايتات واعية بـ`bytes` حسب الحاجة الفعلية.",
      "اختيار المجموعة قرار كلفة وترتيب: `Vec` لترتيب إدخال وتجول متكرر وبحث خطي صغير، و`HashMap` لبحث مفتاحي متكرر كبير، و`BTreeMap` لترتيب مفاتيح ومدى، و`HashSet` لعضوية فريدة. مرجع عنصر لا يعيش عبر إلحاق قد يعيد التخصيص، وتعديل مجموعة أثناء تجولها مرفوض؛ الحلول فهارس وجمع-ثم-تطبيق وفصل استعارة كما تعلمت. تخصيصات المجموعات كلفة حقيقية: أعد استخدام مخازن (`Buffer Reuse`) في حلقات ساخنة بدل تخصيص جديد كل دورة.",
    ],
    explanationEn: [
      "Vec<T> is a variable-size heap list: pointer, length, and capacity on the stack and contiguous elements on the heap. Pushing is amortized constant time because capacity doubles when full, reducing reallocations and copies. Reserving capacity ahead with with_capacity when you know approximate size eliminates intermediate reallocations in sensitive paths. Iterating by reference reads, by mutable reference modifies elements, and by value moves ownership consuming the list. Out-of-bounds indexing is a safe panic, and get returns Option for safe access without crashing.",
      "HashMap<K, V> is a hash map with usually owned keys—strings or numbers—and average constant-time lookup and insertion. The entry API solves the check-then-insert-or-modify pattern with one elegant lookup: entry(key).or_insert(0) for counting, or_insert_with for costly values, and_modify for conditional update. Iteration order is neither guaranteed nor stable; whoever needs key order uses BTreeMap with logarithmic operations always sorted. HashSet is unique values with no counterpart, for membership and deduplication.",
      "String is growable owned heap text: append with push_str, build with format!, assemble by iterator collect. &str is a borrowed slice owning nothing and not growing. Reading functions take &str, storing structures take String, and conversion cost is explicit: to_string allocates and copies, borrowing &string is free. Indexing text by bytes is dangerous on Unicode boundaries; iterate chars or conscious bytes according to actual need.",
      "Collection choice is a cost and ordering decision: Vec for insertion order, frequent iteration, and small linear search; HashMap for large repeated key lookup; BTreeMap for key order and ranges; HashSet for unique membership. An element reference does not live across a possibly reallocating push, and modifying a collection during iteration is rejected; solutions are indexes, collect-then-apply, and split borrowing as learned. Collection allocations are real cost: reuse buffers in hot loops instead of allocating anew each cycle.",
    ],
    sections: [
      {
        title: {
          ar: "`Vec` بسعة واعية ووصول آمن",
          en: "Vec with aware capacity and safe access",
        },
        paragraphs: {
          ar: [
            "حجز سعة تقريبية وإلحاق وتجول وترتيب وبحث، ووصول آمن بـ`get` يعيد `Option` بدل فهرسة قد تنهار. السعة والطول مفهومان مختلفان: طول عناصر حية وسعة مخصصة قبل إعادة تخصيص. طباعتهما تعلّمك نمو التضاعف عمليًا.",
            "ترتيب بـ`sort` و`sort_by_key` وبحث ثنائي على مرتب، وإزالة تكرار بعد ترتيب. كلها أساليب مكتبة قياسية محسّنة لا تعيد اختراعها؛ معرفة وجودها نصف إتقان المجموعات.",
          ],
          en: [
            "Reserving approximate capacity, pushing, iterating, sorting, searching, and safe access via get returning Option instead of possibly crashing indexing. Capacity and length are different concepts: live element count versus allocated space before reallocation. Printing both teaches doubling growth practically.",
            "Sorting with sort and sort_by_key, binary search on sorted data, and deduplication after sorting. All optimized standard-library methods not to reinvent; knowing they exist is half of collection mastery.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let mut scores: Vec<i32> = Vec::with_capacity(8);\n    println!("initial len={} capacity={}", scores.len(), scores.capacity());\n    for score in [88, 92, 75, 100, 64, 92] {\n        scores.push(score);\n    }\n    println!("after pushes len={} capacity={}", scores.len(), scores.capacity());\n\n    println!("safe get 2: {:?}", scores.get(2));\n    println!("safe get 99: {:?}", scores.get(99));\n\n    scores.sort_unstable();\n    scores.dedup();\n    println!("sorted unique: {scores:?}");\n    println!("binary search 92: {:?}", scores.binary_search(&92));\n    println!("max: {:?} sum: {}", scores.iter().max(), scores.iter().sum::<i32>());\n}',
          explanation: {
            ar: "سعة محجوزة ووصول آمن بـ`Option` وترتيب وبحث مكتبة قياسية؛ كلفة واعية بلا إعادة اختراع.",
            en: "Reserved capacity, safe Option access, and standard-library sort and search; aware cost without reinventing.",
          },
          expectedOutput:
            "initial len=0 capacity=8\nafter pushes len=6 capacity=8\nsafe get 2: Some(75)\nsafe get 99: None\nsorted unique: [64, 75, 88, 92, 100]\nbinary search 92: Ok(3)\nmax: Some(100) sum: 419",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `get` للوصول غير المضمون والفهرسة للمضمون",
            en: "Note: get for unguaranteed access, indexing for guaranteed",
          },
          body: {
            ar: "فهرسة `vec[i]` تنهار خارج الحدود؛ استخدمها فقط حين يثبت منطقك وجود العنصر. وصول بمدخل مستخدم أو حساب غير مضمون يستحق `get` و`Option` معالجًا.",
            en: "Indexing vec[i] panics out of bounds; use it only when your logic proves the element exists. Access by user input or unguaranteed computation deserves get and handled Option.",
          },
        },
      },
      {
        title: {
          ar: "واجهة الدخول: عدّ وتجميع ببحث واحد",
          en: "The entry API: counting and grouping with one lookup",
        },
        paragraphs: {
          ar: [
            "عدّ كلمات وتجميع عناصر حسب مفتاح بواجهة الدخول يبحث مرة واحدة لكل عنصر بدل فحص وإدخال منفصلين قد يتعارضان استعارة. `or_insert` و`or_default` و`and_modify` تعبر عن نية التجميع مباشرة. هذا النمط من أكثر أنماط `Rust` اليومية فائدة.",
            "ترتيب نتائج خريطة للعرض بتحويلها لقائمة وترتيبها، لأن تجول `HashMap` غير مرتب. جدول القرار التالي يلخص اختيار المجموعة بكلفة وترتيب.",
          ],
          en: [
            "Counting words and grouping elements by key with the entry API looks up once per element instead of separate check and insert that may borrow-conflict. or_insert, or_default, and and_modify express grouping intent directly. This pattern is among daily Rust's most useful.",
            "Sorting map results for display by converting to a list and sorting, because HashMap iteration is unordered. The decision table below summarizes collection choice by cost and ordering.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::collections::HashMap;\n\nfn main() {\n    let text = "rust ownership rust borrowing rust safety";\n    let mut counts: HashMap<&str, usize> = HashMap::new();\n    for word in text.split_whitespace() {\n        *counts.entry(word).or_insert(0) += 1;\n    }\n    let mut ranked: Vec<(&str, usize)> = counts.into_iter().collect();\n    ranked.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(b.0)));\n    for (word, count) in ranked {\n        println!("{word}: {count}");\n    }\n\n    // تجميع بـentry API\n    let mut groups: HashMap<&str, Vec<i32>> = HashMap::new();\n    for (group, value) in [("a", 1), ("b", 2), ("a", 3)] {\n        groups.entry(group).or_default().push(value);\n    }\n    println!("groups: {groups:?}");\n}',
          explanation: {
            ar: "عدّ وتجميع ببحث دخول واحد وترتيب عرض صريح؛ نمط يومي أنيق بلا فحص مزدوج.",
            en: "Counting and grouping with one entry lookup and explicit display sorting; an elegant daily pattern with no double check.",
          },
          expectedOutput:
            'rust: 3\nborrowing: 1\nownership: 1\nsafety: 1\ngroups: {"a": [1, 3], "b": [2]}',
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار المجموعة بكلفة وترتيب",
            en: "Decision table: choosing a collection by cost and ordering",
          },
          headers: {
            ar: ["الحاجة", "المجموعة", "كلفة نموذجية", "قرارك العملي"],
            en: [
              "Need",
              "Collection",
              "Typical cost",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب إدخال وتجول متكرر",
                "`Vec<T>`",
                "إلحاق مستهلَك ثابت وتجول خطي",
                "الافتراضي للقوائم عمومًا",
              ],
              cellsEn: [
                "Insertion order and frequent iteration",
                "Vec<T>",
                "Amortized constant push, linear iteration",
                "Default for lists generally",
              ],
            },
            {
              cellsAr: [
                "بحث مفتاحي كبير متكرر",
                "`HashMap<K, V>`",
                "ثابت متوسط بلا ترتيب تجول",
                "عدّ وتجميع وتخزين مؤقت",
              ],
              cellsEn: [
                "Large repeated key lookup",
                "HashMap<K, V>",
                "Average constant, unordered iteration",
                "Counting, grouping, caching",
              ],
            },
            {
              cellsAr: [
                "ترتيب مفاتيح وبحث مدى",
                "`BTreeMap<K, V>`",
                "لوغاريتمي مرتب دائمًا",
                "تقارير مرتبة ومدى زمني",
              ],
              cellsEn: [
                "Key order and range search",
                "BTreeMap<K, V>",
                "Logarithmic, always sorted",
                "Sorted reports and time ranges",
              ],
            },
            {
              cellsAr: [
                "عضوية فريدة وإزالة تكرار",
                "`HashSet<T>`",
                "ثابت متوسط للعضوية",
                "فحص وجود بلا قيم مقابلة",
              ],
              cellsEn: [
                "Unique membership and deduplication",
                "HashSet<T>",
                "Average constant membership",
                "Existence checks with no values",
              ],
            },
            {
              cellsAr: [
                "نص ينمو ويُخزن",
                "`String`",
                "تخصيص كومة ونمو مضاعف",
                "تخزين وبناء؛ قراءة بـ`&str`",
              ],
              cellsEn: [
                "Growing stored text",
                "String",
                "Heap allocation, doubling growth",
                "Storing and building; reading via &str",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجول `HashMap` غير مرتب وغير مستقر",
            en: "Warning: HashMap iteration is unordered and unstable",
          },
          body: {
            ar: "لا تعتمد على ترتيب تجول خريطة تجزئة في خرج أو اختبار أو منطق؛ حوّل لقائمة ورتّب صراحة أو استخدم `BTreeMap` لترتيب مضمون.",
            en: "Never depend on hash-map iteration order in output, tests, or logic; convert to a list and sort explicitly or use BTreeMap for guaranteed order.",
          },
        },
      },
      {
        title: {
          ar: "`String` بناءً و`&str` قراءة: كلفة صريحة",
          en: "String for building and &str for reading: explicit cost",
        },
        paragraphs: {
          ar: [
            "بناء نص بإلحاق وتجميع مكرِّر و`format!`، وتمريره للقراءة بشريحة مجانية، وتخزينه مملوكًا في بنية. كل تحويل مكلف مرئي: `to_string` و`clone` و`collect` تخصيصات تراها وتراجعها، بخلاف سلاسل لغات مدارة تخفي النسخ خلف جامع.",
            "إعادة استخدام مخزن نصي في حلقة ساخنة بـ`clear` وإعادة ملء تلغي تخصيصات متكررة. وعي الكلفة هذا — أين التخصيص وكم مرة — مهارة أداء أساسية في `Rust` لا تحسين لاحق غامض.",
          ],
          en: [
            "Building text by appending, iterator collecting, and format!, passing it for reading as a free slice, and storing it owned in a structure. Every costly conversion is visible: to_string, clone, and collect are allocations you see and review, unlike managed-language strings hiding copies behind a GC.",
            "Reusing a text buffer in a hot loop with clear and refill eliminates repeated allocations. This cost awareness—where allocation happens and how often—is a core Rust performance skill, not a mysterious later optimization.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let mut report = String::with_capacity(64);\n    report.push_str("report:");\n    for item in ["alpha", "beta", "gamma"] {\n        report.push(\' \');\n        report.push_str(item);\n    }\n    println!("{report} (len={} capacity={})", report.len(), report.capacity());\n\n    let joined: String = ["one", "two", "three"].join(", ");\n    println!("joined: {joined}");\n\n    // إعادة استخدام مخزن: امسح وأعد ملء دون تخصيص جديد\n    let mut buffer = String::with_capacity(32);\n    for n in 1..=3 {\n        buffer.clear();\n        buffer.push_str(&format!("iteration {n}"));\n        println!("{buffer} (capacity stays {})", buffer.capacity());\n    }\n}',
          explanation: {
            ar: "بناء مملوك بسعة محجوزة وإعادة استخدام مخزن بلا تخصيصات متكررة؛ كلفة مرئية مدارة.",
            en: "Owned building with reserved capacity and buffer reuse without repeated allocations; visible managed cost.",
          },
          expectedOutput:
            "report: alpha beta gamma (len=24 capacity=64)\njoined: one, two, three\niteration 1 (capacity stays 32)\niteration 2 (capacity stays 32)\niteration 3 (capacity stays 32)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل أين التخصيص في كل حلقة",
            en: "Tip: ask where allocation happens in every loop",
          },
          body: {
            ar: "تخصيص داخل حلقة ساخنة — سلسلة أو قائمة جديدة كل دورة — كلفة تتضاعف مع البيانات. ارفع المخزن خارج الحلقة وأعد استخدامه، واحجز سعة تقريبية حين تعرف الحجم.",
            en: "Allocation inside a hot loop—a new string or list each cycle—is cost multiplying with data. Hoist the buffer outside the loop and reuse it, reserving approximate capacity when size is known.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: مرجع عنصر عبر إلحاق يعيد التخصيص",
          en: "Pitfall: element reference across a reallocating push",
        },
        body: {
          ar: "إلحاق قد ينقل عناصر الكومة فيبطل مرجعًا سابقًا؛ الفاحص يرفض التداخل. احتفظ بفهرس أو أنهِ المرجع قبل الإلحاق أو احجز سعة كافية بوعي.",
          en: "Pushing may move heap elements invalidating a prior reference; the checker rejects overlap. Keep an index, end the reference before pushing, or reserve sufficient capacity deliberately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اعتماد ترتيب تجول `HashMap`",
          en: "Pitfall: depending on HashMap iteration order",
        },
        body: {
          ar: "ترتيب التجزئة غير مضمون ويتغير بين تشغيلات وإصدارات. رتّب للعرض والاختبار أو استخدم `BTreeMap` لترتيب بنيوي.",
          en: "Hash order is unguaranteed and changes across runs and versions. Sort for display and tests or use BTreeMap for structural order.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: نمو مجموعة بمدخل غير موثوق بلا حد",
          en: "Security pitfall: collection growth from untrusted input without limit",
        },
        body: {
          ar: "قائمة أو خريطة تنمو بمدخل مهاجم تستنزف ذاكرة الخدمة. حدّد عدد عناصر وحجمًا أقصى معلنًا وارفض التجاوز؛ حدود المجموعات سياسة أمنية.",
          en: "A list or map growing from attacker input exhausts service memory. Declare maximum element count and size and reject overflow; collection limits are security policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّ وتجميع وترتيب بواجهة الدخول",
          en: "Exercise 1: counting, grouping, and ranking with the entry API",
        },
        prompt: {
          ar: "لديك قائمة مبيعات بمنتج ومبلغ، اجمع إجمالي كل منتج وعدد عملياته بخريطة دخول، ورتّب النتائج تنازليًا بالإجمالي واطبعها بترتيب ثابت.",
          en: "Given a sales list of product and amount, aggregate each product's total and operation count with an entry map, rank results descending by total, and print in stable order.",
        },
        requirements: {
          ar: [
            "تجميع ببحث دخول واحد لكل عملية بيع.",
            "ترتيب عرض ثابت عند تساوي الإجماليات باسم المنتج.",
            "مبالغ أعداد صحيحة سنتات لا عائمة.",
          ],
          en: [
            "Aggregation with one entry lookup per sale.",
            "Stable display order on tied totals by product name.",
            "Amounts are integer cents, not floats.",
          ],
        },
        hint: {
          ar: "قيمة الخريطة صف إجمالي وعدد؛ `or_insert((0, 0))` ثم عدّل الحقلين عبر المرجع القابل للتغيير.",
          en: "Map value is a total-and-count tuple; or_insert((0, 0)) then modify both fields through the mutable reference.",
        },
        solution: {
          language: "rust",
          code: 'use std::collections::HashMap;\n\nfn main() {\n    let sales = [\n        ("book", 1999),\n        ("pen", 299),\n        ("book", 1999),\n        ("bag", 4999),\n        ("pen", 299),\n    ];\n    let mut totals: HashMap<&str, (i64, usize)> = HashMap::new();\n    for (product, amount) in sales {\n        let entry = totals.entry(product).or_insert((0, 0));\n        entry.0 += amount;\n        entry.1 += 1;\n    }\n    let mut ranked: Vec<(&str, (i64, usize))> = totals.into_iter().collect();\n    ranked.sort_by(|a, b| b.1.0.cmp(&a.1.0).then(a.0.cmp(b.0)));\n    for (product, (total, count)) in ranked {\n        println!("{product}: total={total} cents operations={count}");\n    }\n}',
          explanation: {
            ar: "تجميع دخول واحد وترتيب ثابت ومال صحيح؛ نمط تقارير يومي كامل.",
            en: "One-lookup aggregation, stable ranking, and integer money; a complete daily reporting pattern.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قائمة مهام بعمليات آمنة وحدود معلنة",
          en: "Exercise 2: task list with safe operations and declared limits",
        },
        prompt: {
          ar: "اكتب قائمة مهام نصية بإضافة بحد أقصى معلن، وإكمال بفهرس آمن بـ`get_mut`، وحذف منجزات بجمع-ثم-تطبيق أو `retain`، وطباعة مرقمة.",
          en: "Write a text task list with declared-maximum addition, safe index completion via get_mut, completed removal via collect-then-apply or retain, and numbered printing.",
        },
        requirements: {
          ar: [
            "تجاوز الحد الأقصى رفض صريح لا نمو صامت.",
            "فهرس غير صالح معالج بلا `panic`.",
            "حذف المنجزات بلا تعديل أثناء تجول يدوي خطر.",
          ],
          en: [
            "Exceeding the maximum is explicit rejection, not silent growth.",
            "Invalid index handled without panic.",
            "Completed removal without dangerous manual modification during iteration.",
          ],
        },
        hint: {
          ar: "بنية مهمة بعنوان ومنجز؛ `retain` يحتفظ بغير المنجز في مرور واحد آمن.",
          en: "Task struct with title and done flag; retain keeps unfinished in one safe pass.",
        },
        solution: {
          language: "rust",
          code: 'const MAX_TASKS: usize = 100;\n\n#[derive(Debug)]\nstruct Task {\n    title: String,\n    done: bool,\n}\n\nfn add(tasks: &mut Vec<Task>, title: &str) -> Result<(), String> {\n    if tasks.len() >= MAX_TASKS {\n        return Err(format!("task limit {MAX_TASKS} reached"));\n    }\n    tasks.push(Task { title: title.to_string(), done: false });\n    Ok(())\n}\n\nfn main() {\n    let mut tasks: Vec<Task> = Vec::new();\n    for title in ["learn ownership", "learn borrowing", "build project"] {\n        if let Err(e) = add(&mut tasks, title) {\n            println!("rejected: {e}");\n        }\n    }\n    if let Some(task) = tasks.get_mut(1) {\n        task.done = true;\n    }\n    if tasks.get_mut(99).is_none() {\n        println!("index 99 handled safely, no panic");\n    }\n    tasks.retain(|task| !task.done);\n    for (index, task) in tasks.iter().enumerate() {\n        println!("{}. {} done={}", index + 1, task.title, task.done);\n    }\n}',
          explanation: {
            ar: "حدود معلنة ووصول آمن وحذف بمرور واحد؛ مجموعة مدارة الملكية والكلفة والأمان.",
            en: "Declared limits, safe access, and one-pass removal; a collection managed in ownership, cost, and safety.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Vec` قائمة كومة بسعة متضاعفة ووصول آمن بـ`get` و`Option` بلا انهيار حدود.",
      "واجهة دخول `HashMap` عدّ وتجميع ببحث واحد أنيق، وتجولها غير مرتب دائمًا.",
      "`String` بناء وتخزين مملوك و`&str` قراءة مستعارة، وكل تحويل مكلف مرئي.",
      "اختيار المجموعة قرار كلفة وترتيب: قائمة أو تجزئة أو مرتبة أو فريدة بحسب الحاجة.",
      "مراجع عناصر لا تعيش عبر إلحاق معيد تخصيص، وحدود نمو بمدخل غير موثوق سياسة أمنية.",
    ],
    takeawaysEn: [
      "Vec is a heap list with doubling capacity and safe get/Option access without boundary crashes.",
      "HashMap's entry API counts and groups with one elegant lookup, and its iteration is always unordered.",
      "String builds and stores owned, &str reads borrowed, and every costly conversion is visible.",
      "Collection choice is a cost and ordering decision: list, hash, ordered, or unique by need.",
      "Element references do not live across reallocating pushes, and growth limits on untrusted input are security policy.",
    ],
    glossary: [
      {
        term: "Vec<T>",
        definition: {
          ar: "قائمة كومة متغيرة الحجم بعناصر متجاورة وسعة متضاعفة وإلحاق مستهلَك ثابت.",
          en: "A variable-size heap list with contiguous elements, doubling capacity, and amortized constant push.",
        },
      },
      {
        term: "HashMap<K, V>",
        definition: {
          ar: "خريطة تجزئة بمفاتيح مملوكة وبحث ثابت متوسط وتجول غير مرتب.",
          en: "A hash map with owned keys, average constant lookup, and unordered iteration.",
        },
      },
      {
        term: "Entry API",
        definition: {
          ar: "واجهة دخول خريطة لفحص وإدخال أو تعديل ببحث واحد أنيق للعدّ والتجميع.",
          en: "A map entry interface for check-insert-or-modify in one elegant lookup for counting and grouping.",
        },
      },
      {
        term: "Capacity",
        definition: {
          ar: "سعة مخصصة قبل إعادة تخصيص، مختلفة عن طول العناصر الحية الحالي.",
          en: "Allocated space before reallocation, distinct from current live element length.",
        },
      },
      {
        term: "BTreeMap",
        definition: {
          ar: "خريطة مرتبة مفاتيح بعمليات لوغاريتمية وبحث مدى وتجول مرتب مضمون.",
          en: "A key-ordered map with logarithmic operations, range search, and guaranteed sorted iteration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-collections-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
use std::collections::HashMap;

fn main() {
    let mut scores = vec![95, 80, 61];  // Vec: قائمة نامية مالكة
    scores.push(88);
    scores.sort_unstable_by(|a, b| b.cmp(a));
    println!("scores desc: {scores:?}");
    let mut capitals: HashMap<&str, &str> = HashMap::new();
    capitals.insert("Egypt", "Cairo");
    capitals.insert("Jordan", "Amman");
    println!("Egypt capital: {}", capitals["Egypt"]);
    let mut text = String::from("sanad");
    text.push_str(" academy");
    println!("text: {text}");
}
// المخرج المتوقع:
// scores desc: [95, 88, 80, 61]
// Egypt capital: Cairo
// text: sanad academy`,
    quiz: [
      {
        questionAr:
          "مرجع لعنصر `Vec` ثم إلحاق عناصر كثيرة ثم استخدام المرجع. لماذا يرفض الفاحص؟",
        questionEn:
          "A Vec element reference, then many pushes, then using the reference. Why does the checker reject?",
        optionsAr: [
          "الإلحاق قد يعيد تخصيص الكومة وينقل العناصر فيصبح المرجع معلقًا على ذاكرة محررة",
          "الإلحاق يغير طول القائمة فقط بلا خطر ذاكرة",
          "المراجع لا تعمل مع القوائم الكبيرة",
          "الفاحص يمنع نمو القوائم بعد أخذ أي مرجع للأبد",
        ],
        optionsEn: [
          "Pushing may reallocate the heap and move elements, making the reference dangle over freed memory",
          "Pushing only changes list length with no memory danger",
          "References do not work with large lists",
          "The checker forbids list growth forever after any reference",
        ],
        answer: 0,
        explanationAr:
          "حلها فهرس أو إنهاء مرجع قبل إلحاق أو سعة محجوزة كافية بوعي.",
        explanationEn:
          "Solutions are an index, ending the reference before pushing, or deliberately sufficient reserved capacity.",
      },
      {
        questionAr:
          "عدّ كلمات بفحص خريطة ثم إدخال منفصلين يتعارض استعارة ويبحث مرتين. ما النمط الأنيق؟",
        questionEn:
          "Counting words by separate map check then insert borrow-conflicts and looks up twice. What is the elegant pattern?",
        optionsAr: [
          "استنساخ الخريطة قبل كل إدخال",
          "واجهة الدخول `entry(word).or_insert(0)` ببحث واحد يعدّل أو يدخل",
          "ترتيب الكلمات أولًا ثم عدّ متجاورات فقط",
          "استخدام قائمة وبحث خطي لكل كلمة دائمًا",
        ],
        optionsEn: [
          "Cloning the map before each insert",
          "The entry API entry(word).or_insert(0) with one lookup modifying or inserting",
          "Sorting words first then counting adjacents only",
          "Using a list with linear search per word always",
        ],
        answer: 1,
        explanationAr:
          "الدخول نمط تجميع `Rust` الاصطلاحي الأول للعدّ والتجميع والتخزين المؤقت.",
        explanationEn:
          "Entry is Rust's first idiomatic aggregation pattern for counting, grouping, and caching.",
      },
      {
        questionAr:
          "تقرير يحتاج مفاتيح مرتبة دائمًا وبحث مدى زمني. ما المجموعة؟",
        questionEn:
          "A report needs always-sorted keys and time-range search. Which collection?",
        optionsAr: [
          "`HashMap` مع أمل بترتيب تجول ثابت",
          "`Vec` ببحث خطي لكل مدى",
          "`BTreeMap`؛ مرتبة بنيويًا بعمليات لوغاريتمية وبحث مدى",
          "`HashSet` بقيم مقابلة وهمية",
        ],
        optionsEn: [
          "HashMap hoping iteration order is stable",
          "Vec with linear search per range",
          "BTreeMap; structurally ordered with logarithmic operations and range search",
          "HashSet with dummy counterpart values",
        ],
        answer: 2,
        explanationAr:
          "الترتيب البنيوي المضمون يستحق كلفة لوغاريتمية حين يكون مطلبًا.",
        explanationEn:
          "Guaranteed structural order earns logarithmic cost when it is a requirement.",
      },
      {
        questionAr:
          "وصول لقائمة بفهرس من مدخل مستخدم غير مضمون. ما الأسلوب الآمن؟",
        questionEn:
          "Accessing a list by an unguaranteed user-input index. What is the safe style?",
        optionsAr: [
          "فهرسة مباشرة وانهيار واضح للمستخدم",
          "حصر الفهرس بباقي قسمة على الطول صامتًا",
          "استنساخ القائمة قبل الوصول احتياطيًا",
          "`get(index)` يعيد `Option` تعالجه، بدل فهرسة تنهار خارج الحدود",
        ],
        optionsEn: [
          "Direct indexing with a clear crash for the user",
          "Silently clamping index by modulo length",
          "Cloning the list before access just in case",
          "get(index) returning Option you handle, instead of indexing that panics out of bounds",
        ],
        answer: 3,
        explanationAr:
          "مدخل غير مضمون يستحق غيابًا صريحًا معالجًا لا انهيارًا ولا التفافًا صامتًا.",
        explanationEn:
          "Unguaranteed input deserves handled explicit absence, not crash or silent wrapping.",
      },
    ],
  },
  {
    slug: "rust-iterators-closures",
    titleAr: "المكرِّرات والإغلاقات: معالجة تصريحية صفرية الكلفة",
    titleEn: "Iterators and closures: declarative zero-cost processing",
    summaryAr:
      "المكرِّرات (`Iterators`) والإغلاقات (`Closures`) قلب أسلوب `Rust` التصريحي: سلاسل `filter` و`map` و`fold` و`collect` تعبر عن ماذا تريد لا كيف تلف، كسولة لا تعمل حتى تُستهلك، وتُترجم إلى حلقات مكافئة يدويًا بلا تخصيصات وسيطة ولا إرسال ديناميكي. الإغلاقات دوال مجهولة تلتقط بيئتها بملكية أو استعارة يحددها الاستخدام، وسماتها `Fn` و`FnMut` و`FnOnce` تعلن علاقتها بالالتقاط. نتعلم محولات ومستهلكات، وتجميعًا وطيًا، ومكرِّرات مخصصة، ومتى تكون الحلقة الصريحة أوضح من سلسلة طويلة.",
    summaryEn:
      "Iterators and closures are the heart of Rust's declarative style: filter, map, fold, and collect chains express what you want, not how to loop, lazy until consumed, compiling to hand-equivalent loops with no intermediate allocations or dynamic dispatch. Closures are anonymous functions capturing their environment by ownership or borrowing as use dictates, and their Fn, FnMut, and FnOnce traits declare their capture relation. We learn adapters and consumers, collecting and folding, custom iterators, and when an explicit loop is clearer than a long chain.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch13-02-iterators.html",
    prerequisitesAr: [
      "إتمام درس المجموعات؛ المكرِّرات تعمل عليها أساسًا.",
      "فهم الاستعارة والنقل؛ الإغلاقات تلتقط بيئتها بهما.",
      "معرفة دوال مجهولة أو لامبدا من لغة سابقة للمقارنة بسمات الالتقاط.",
    ],
    prerequisitesEn: [
      "Completing collections; iterators primarily operate on them.",
      "Understanding borrowing and move; closures capture their environment by them.",
      "Knowing anonymous functions or lambdas from a prior language to compare with capture traits.",
    ],
    objectivesAr: [
      "بناء سلاسل محولات كسولة تستهلك بـ`collect` أو `sum` أو `fold` بلا وسيطات مخصصة.",
      "كتابة إغلاقات تلتقط بمرجع أو تعديل أو نقل واختيار `move` بوعي.",
      "التمييز بين سمات `Fn` و`FnMut` و`FnOnce` في تواقيع دوال تأخذ إغلاقات.",
      "استخدام مستهلكات بحث وفحص وتجميع: `find` و`any` و`all` و`partition` و`zip`.",
      "الحكم متى تكون حلقة صريحة أوضح وأسهل تنقيحًا من سلسلة مكرِّرات طويلة.",
    ],
    objectivesEn: [
      "Build lazy adapter chains consumed by collect, sum, or fold with no allocated intermediates.",
      "Write closures capturing by reference, mutation, or move, choosing move deliberately.",
      "Distinguish Fn, FnMut, and FnOnce traits in signatures of functions taking closures.",
      "Use search, check, and grouping consumers: find, any, all, partition, and zip.",
      "Judge when an explicit loop is clearer and easier to debug than a long iterator chain.",
    ],
    explanationAr: [
      "المكرِّر (`Iterator`) بروتوكول عنصر تالٍ (`next`) يعيد `Option` حتى النفاد. المحولات (`Adapters`) كـ`filter` و`map` و`take` و`enumerate` تبني مكرِّرًا جديدًا كسولًا لا ينفذ شيئًا، والمستهلكات (`Consumers`) كـ`collect` و`sum` و`fold` و`for` تسحب العناصر فتعمل السلسلة كلها دفعة متدفقة بلا مجموعات وسيطة. الكسل يعني سلاسل طويلة على بيانات ضخمة بلا ذاكرة إضافية، وتوقفًا مبكرًا عند `find` أو `take` دون معالجة الباقي.",
      "صفرية الكلفة هنا حرفية: سلسلة مكرِّرات وإغلاقات مضمّنة (`Inlined`) تُترجم إلى حلقة آلة مكافئة لليدوية، بلا استدعاءات افتراضية ولا تخصيصات خفية. هذا يحررك أسلوبيًا: اكتب التصريحي الواضح دون خوف أداء، وقس فقط حين تشك بقياس إصدار فعلي. الاستثناءات كلف حقيقية تراها: `collect` يخصص مجموعة نتيجة، واستنساخ داخل `map` يخصص لكل عنصر، فوعي التخصيص يبقى مسؤوليتك.",
      "الإغلاق (`Closure`) دالة مجهولة تلتقط متغيرات بيئتها: بمرجع مشترك إن قرأت، وبمرجع قابل للتغيير إن عدّلت، وبنقل ملكية إن استهلكت أو أعلنت `move`. سماته تعلن ذلك: `Fn` يستدعى مرارًا بقراءة، و`FnMut` مرارًا بتعديل حالة ملتقطة، و`FnOnce` مرة واحدة لأنه يستهلك ملتقطه. دوال تأخذ إغلاقات تعلن أضعف سمة تكفيها بعمومية، فتقبل أوسع مستدعين. `move` إلزامي حين يعيش الإغلاق أطول من بيئته — خيوط ومهام غير متزامنة لاحقًا — فيملك ملتقطاته.",
      "مستهلكات غنية تختصر أنماطًا: `find` أول مطابق، و`any`/`all` فحص وجود وشمول بتوقف مبكر، و`partition` فصل بمحمول، و`zip` إقران مكرِّرين، و`fold` طي تراكمي بقيمة ابتدائية، و`collect` لبنى متنوعة من قائمة لخريطة لنتيجة أخطاء. مكرِّر مخصص بتنفيذ سمة `Iterator` لبنية مجالك يجعلها تعمل مع كل المحولات مجانًا. وحين يتعقد منطق بفروع وحالات وسيطة كثيرة، حلقة صريحة أوضح وأسهل تنقيحًا؛ الأسلوب التصريحي وسيلة وضوح لا عقيدة.",
    ],
    explanationEn: [
      "An iterator is a next-element protocol returning Option until exhaustion. Adapters like filter, map, take, and enumerate build a new lazy iterator executing nothing, and consumers like collect, sum, fold, and for pull elements so the whole chain runs streaming with no intermediate collections. Laziness means long chains over huge data with no extra memory, and early stopping at find or take without processing the rest.",
      "Zero cost here is literal: iterator chains and inlined closures compile to a machine loop equivalent to hand-written, with no virtual calls or hidden allocations. This frees you stylistically: write clear declarative code without performance fear, measuring only when suspicious with real release benchmarks. Exceptions are real costs you see: collect allocates a result collection, and cloning inside map allocates per element, so allocation awareness remains your responsibility.",
      "A closure is an anonymous function capturing environment variables: by shared reference if reading, mutable reference if modifying, and ownership move if consuming or declaring move. Its traits declare this: Fn callable repeatedly reading, FnMut repeatedly modifying captured state, FnOnce once because it consumes its capture. Functions taking closures declare the weakest sufficient trait generically, accepting the widest callers. move is mandatory when a closure outlives its environment—threads and async tasks later—so it owns its captures.",
      "Rich consumers shorten patterns: find first match, any/all existence and universality checks with early stop, partition splitting by predicate, zip pairing two iterators, fold accumulating with an initial value, and collect into varied structures from list to map to error result. A custom iterator implementing the Iterator trait for your domain structure makes it work with all adapters free. When logic grows complex with many branches and intermediate states, an explicit loop is clearer and easier to debug; declarative style is a clarity means, not dogma.",
    ],
    sections: [
      {
        title: {
          ar: "سلاسل كسولة متدفقة بلا وسيطات مخصصة",
          en: "Lazy streaming chains with no allocated intermediates",
        },
        paragraphs: {
          ar: [
            "سلسلة ترشيح وتحويل وأخذ وتجميع تعمل متدفقة عنصرًا عنصرًا عند الاستهلاك، وتتوقف مبكرًا عند حد `take` دون معالجة باقي مصدر ضخم أو لانهائي حتى. مدى لانهائي `1..` آمن مع `take` لأن الكسل لا يولّد إلا المطلوب.",
            "طي `fold` يراكم نتيجة معقدة بقيمة ابتدائية ودالة تراكم، أساس تجميعات لا تغطيها مستهلكات جاهزة. كل هذا بلا مجموعات وسيطة ولا كلفة إرسال؛ الوضوح التصريحي والأداء اليدوي معًا.",
          ],
          en: [
            "A filter, transform, take, and collect chain runs streaming element by element on consumption, stopping early at the take limit without processing the rest of a huge or even infinite source. An infinite range 1.. is safe with take because laziness generates only what is demanded.",
            "fold accumulates a complex result with an initial value and accumulation function, the basis of aggregations ready consumers do not cover. All with no intermediate collections or dispatch cost; declarative clarity and hand performance together.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // سلسلة كسولة على نطاق لانهائي، موقفة بـtake\n    let first_even_squares: Vec<i64> = (1..)\n        .filter(|n| n % 2 == 0)\n        .map(|n| n * n)\n        .take(5)\n        .collect();\n    println!("first even squares: {first_even_squares:?}");\n\n    let total = (1..=100)\n        .filter(|n| n % 3 == 0 || n % 5 == 0)\n        .fold(0, |acc, n| acc + n);\n    println!("sum divisible by 3 or 5 to 100: {total}");\n\n    let names = ["Sara", "Omar", "Lina", "Adam"];\n    let long_names: Vec<&&str> = names.iter().filter(|n| n.len() > 3).collect();\n    println!("names longer than 3: {long_names:?}");\n}',
          explanation: {
            ar: "كسل يوقف عند الحاجة وطي يراكم بلا وسيطات؛ تصريحي واضح بأداء حلقة يدوية.",
            en: "Laziness stops at need and fold accumulates without intermediates; clear declarative at hand-loop performance.",
          },
          expectedOutput:
            'first even squares: [4, 16, 36, 64, 100]\nsum divisible by 3 or 5 to 100: 2418\nnames longer than 3: ["Sara", "Omar", "Lina", "Adam"]',
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سلسلة بلا مستهلك لا تعمل إطلاقًا",
            en: "Note: a chain without a consumer never runs",
          },
          body: {
            ar: "محولات وحدها كسولة؛ نسيان `collect` أو حلقة أو مستهلك يعني كودًا صامتًا لا يفعل شيئًا ويحذّر المترجم غالبًا. كل سلسلة تنتهي بمستهلك معلن القصد.",
            en: "Adapters alone are lazy; forgetting collect, a loop, or a consumer means silent code doing nothing, usually compiler-warned. Every chain ends with an intent-declaring consumer.",
          },
        },
      },
      {
        title: {
          ar: "إغلاقات تلتقط بقراءة وتعديل ونقل",
          en: "Closures capturing by read, modify, and move",
        },
        paragraphs: {
          ar: [
            "إغلاق يقرأ عاملًا ملتقطًا، وآخر يعدّل عدادًا ملتقطًا عند كل استدعاء، وثالث ينقل ملكية سلسلة بـ`move` فيعيش مستقلًا عن بيئته. المترجم يستنتج نوع الالتقاط من الاستخدام، و`move` يفرض الملكية حين يحتاج العمر. سمات `Fn` و`FnMut` و`FnOnce` تصف هذه القدرات في التواقيع.",
            "دالة تأخذ إغلاقًا بعمومية وسمة أضعف كافية تقبل أوسع مستدعين. جدول القرار التالي يلخص اختيار سمة الإغلاق وأسلوب المعالجة.",
          ],
          en: [
            "A closure reads a captured factor, another modifies a captured counter per call, and a third moves string ownership with move living independent of its environment. The compiler infers capture kind from use, and move forces ownership when lifetime needs it. Fn, FnMut, and FnOnce traits describe these capabilities in signatures.",
            "A function taking a closure generically with the weakest sufficient trait accepts the widest callers. The decision table below summarizes closure-trait and processing-style choices.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn apply_twice<F: Fn(i32) -> i32>(value: i32, f: F) -> i32 {\n    f(f(value))\n}\n\nfn main() {\n    let factor = 3;\n    let multiply = |n| n * factor; // يلتقط factor بمرجع\n    println!("apply twice multiply by {factor}: {}", apply_twice(5, multiply));\n\n    let mut count = 0;\n    let mut tick = || {\n        count += 1; // يلتقط count قابل تعديل: FnMut\n        count\n    };\n    println!("tick: {} {}", tick(), tick());\n\n    let owned = String::from("moved into closure");\n    let show = move || owned; // نقل: إغلاق يملك سلسلة\n    println!("{}", show());\n    // مملوك غير صالح هنا: نُقل لإغلاق\n}',
          explanation: {
            ar: "التقاط قراءة وتعديل ونقل بسمات معلنة؛ إغلاقات آمنة العمر بلا جامع ولا مراجع معلقة.",
            en: "Read, modify, and move capture with declared traits; lifetime-safe closures with no GC or dangling references.",
          },
          expectedOutput:
            "apply twice multiply by 3: 45\ntick: 1 2\nmoved into closure",
        },
        table: {
          title: {
            ar: "جدول قرار: سمة إغلاق وأسلوب معالجة",
            en: "Decision table: closure trait and processing style",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا", "قرارك العملي"],
            en: ["Need", "Choice", "Why", "Your practical decision"],
          },
          rows: [
            {
              cellsAr: [
                "استدعاء متكرر قراءة فقط",
                "`Fn`",
                "أوسع قبول وأبسط عقد",
                "الافتراضي لمعالجات ومحمولات",
              ],
              cellsEn: [
                "Repeated read-only calls",
                "Fn",
                "Widest acceptance, simplest contract",
                "Default for processors and predicates",
              ],
            },
            {
              cellsAr: [
                "حالة ملتقطة تتعدل",
                "`FnMut`",
                "عدادات ومجمعات داخل إغلاق",
                "حين يحتاج الإغلاق ذاكرة بين استدعاءات",
              ],
              cellsEn: [
                "Captured state modifies",
                "FnMut",
                "Counters and accumulators inside closure",
                "When closure needs memory between calls",
              ],
            },
            {
              cellsAr: [
                "استهلاك ملتقط مرة واحدة",
                "`FnOnce`",
                "ينقل ملكية لا تتكرر",
                "مهام لمرة واحدة وخيوط منطلقة",
              ],
              cellsEn: [
                "Consuming capture once",
                "FnOnce",
                "Moves ownership that cannot repeat",
                "One-time tasks and spawned threads",
              ],
            },
            {
              cellsAr: [
                "تحويل وترشيح وتجميع",
                "سلسلة مكرِّرات",
                "تصريحي كسول صفري الكلفة",
                "الافتراضي لمعالجة مجموعات",
              ],
              cellsEn: [
                "Transform, filter, aggregate",
                "Iterator chain",
                "Declarative, lazy, zero-cost",
                "Default for collection processing",
              ],
            },
            {
              cellsAr: [
                "فروع وحالات وسيطة معقدة",
                "حلقة صريحة",
                "تنقيح وقراءة خطوات أوضح",
                "حين تتجاوز السلسلة وضوحها",
              ],
              cellsEn: [
                "Complex branches and intermediate states",
                "Explicit loop",
                "Clearer debugging and step reading",
                "When the chain exceeds its clarity",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `move` ينقل كل الملتقطات لا بعضها",
            en: "Warning: move moves all captures, not some",
          },
          body: {
            ar: "إغلاق `move` يأخذ ملكية كل متغير يلتقطه، فقد ينقل قيمة تحتاجها لاحقًا. انسخ أو استنسخ الصغير المقصود قبل الإغلاق واترك الأصل، بوعي بما ينتقل.",
            en: "A move closure takes ownership of every variable it captures, possibly moving a value you need later. Copy or clone the intended small piece before the closure and leave the original, aware of what moves.",
          },
        },
      },
      {
        title: {
          ar: "مستهلكات بحث وفصل وإقران وتجميع أخطاء",
          en: "Search, partition, zip, and error-collecting consumers",
        },
        paragraphs: {
          ar: [
            "بحث أول مطابق وفحص أي وكل بتوقف مبكر وفصل بمحمول وإقران مكرِّرين، كلها مستهلكات جاهزة تختصر حلقات يدوية عرضة لخطأ حد. تجميع نتائج `Result` بقائمة واحدة يتوقف عند أول خطأ وينشره، نمط تحليل دفعات أنيق.",
            "مكرِّر مخصص لبنية مجال بتنفيذ `next` يكسب كل المحولات والمستهلكات مجانًا. استثمر فيه حين تتجول بنيتك كثيرًا؛ وإلا مكرِّرات مكتبة قياسية تكفي أغلب الحالات.",
          ],
          en: [
            "First-match search, any/all checks with early stop, predicate partition, and iterator pairing are ready consumers shortening hand loops prone to boundary error. Collecting Results into one list stops at first error and propagates it, an elegant batch-parsing pattern.",
            "A custom iterator for a domain structure implementing next gains all adapters and consumers free. Invest in it when your structure iterates often; otherwise standard-library iterators cover most cases.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let numbers = [3, 7, 12, 5, 20, 8];\n    println!("first > 10: {:?}", numbers.iter().find(|n| **n > 10));\n    println!("any > 15: {}", numbers.iter().any(|n| *n > 15));\n    println!("all positive: {}", numbers.iter().all(|n| *n > 0));\n\n    let (evens, odds): (Vec<&i32>, Vec<&i32>) =\n        numbers.iter().partition(|n| *n % 2 == 0);\n    println!("evens: {evens:?} odds: {odds:?}");\n\n    let names = ["Sara", "Omar"];\n    let scores = [95, 88];\n    for (name, score) in names.iter().zip(scores.iter()) {\n        println!("{name}: {score}");\n    }\n\n    let parsed: Result<Vec<i32>, _> =\n        ["1", "2", "x"].iter().map(|s| s.parse::<i32>()).collect();\n    println!("batch parse with error: {parsed:?}");\n}',
          explanation: {
            ar: "بحث وفحص وفصل وإقران وتجميع أخطاء بمستهلكات جاهزة وتوقف مبكر؛ لا حلقات حد يدوية.",
            en: "Search, checks, partition, pairing, and error collection with ready consumers and early stop; no hand boundary loops.",
          },
          expectedOutput:
            "first > 10: Some(12)\nany > 15: true\nall positive: true\nevens: [12, 20, 8] odds: [3, 7, 5]\nSara: 95\nOmar: 88\nbatch parse with error: Err(ParseIntError { kind: InvalidDigit })",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ السلسلة من المصدر للمستهلك جملة واحدة",
            en: "Tip: read the chain source-to-consumer as one sentence",
          },
          body: {
            ar: "مصدر ثم ترشيح ثم تحويل ثم تجميع: إن قرأتها جملة مجال واضحة فهي جيدة، وإن احتجت تتبع متغيرات وسيطة ففككها بمراحل مسماة أو حلقة صريحة.",
            en: "Source then filter then transform then collect: if it reads as a clear domain sentence it is good; if you must trace intermediates, break it into named stages or an explicit loop.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: سلسلة محولات بلا مستهلك صامتة",
          en: "Pitfall: an adapter chain without a consumer is silent",
        },
        body: {
          ar: "الكسل يعني لا عمل بلا مستهلك؛ سلسلة منسية التجميع كود ميت يبدو عاملًا. أنهِ كل سلسلة بمستهلك معلن وانتبه تحذير المترجم.",
          en: "Laziness means no work without a consumer; a chain forgotten to collect is dead code looking alive. End every chain with a declared consumer and heed the compiler warning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: استنساخ داخل `map` لكل عنصر بلا وعي",
          en: "Pitfall: cloning inside map per element unaware",
        },
        body: {
          ar: "استنساخ سلسلة لكل عنصر تخصيصات تتضاعف مع البيانات. اعمل بمراجع وشرائح داخل السلسلة واستنسخ النتيجة النهائية فقط عند حاجة ملكية.",
          en: "Cloning a string per element is allocations multiplying with data. Work with references and slices inside the chain and clone only the final result when ownership is needed.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تجميع مدخل ضخم بلا حد عبر سلسلة كسولة",
          en: "Security pitfall: collecting huge input without limit via a lazy chain",
        },
        body: {
          ar: "كسل السلسلة لا يحمي `collect` أخيرًا من تخصيص ذاكرة مدخل مهاجم كاملة. حدّد عناصر بـ`take` وحد حجم معلن قبل التجميع.",
          en: "Chain laziness does not protect a final collect from allocating full attacker input memory. Cap elements with take and a declared size limit before collecting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط معالجة درجات تصريحي كامل",
          en: "Exercise 1: a complete declarative grade-processing pipeline",
        },
        prompt: {
          ar: "عالج درجات بسلسلة واحدة: ترشيح ناجح، وتحويل لتقدير حرفي، وعدّ ومتوسط وتصنيف، دون حلقات يدوية ولا مجموعات وسيطة غير لازمة.",
          en: "Process grades in one chain: filter passing, convert to letter grade, count, average, and classify, with no hand loops and no unneeded intermediate collections.",
        },
        requirements: {
          ar: [
            "سلسلة محولات واحدة على الأقل بثلاث مراحل.",
            "لا استنساخ داخل السلسلة؛ مراجع وقيم بسيطة فقط.",
            "حالة قائمة فارغة بلا قسمة صفر.",
          ],
          en: [
            "At least one adapter chain with three stages.",
            "No cloning inside the chain; references and simple values only.",
            "Empty list case with no zero division.",
          ],
        },
        hint: {
          ar: "متوسط من مجموع وعدّ بمستهلكين على مكرِّر مستنسخ مرجعيًا أو طي واحد يجمعهما معًا.",
          en: "Average from sum and count via two consumers on a reference-cloned iterator or one fold gathering both.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let grades = [95, 72, 40, 88, 59, 100];\n    let letters: Vec<&str> = grades\n        .iter()\n        .filter(|g| **g >= 60)\n        .map(|g| if *g >= 90 { "A" } else if *g >= 80 { "B" } else { "C" })\n        .collect();\n    println!("passing letters: {letters:?}");\n\n    let (sum, count) = grades\n        .iter()\n        .fold((0i64, 0usize), |(sum, count), g| (sum + i64::from(*g), count + 1));\n    let average = if count == 0 { 0.0 } else { sum as f64 / count as f64 };\n    println!("count={count} average={average:.1}");\n    println!("any perfect: {}", grades.iter().any(|g| *g == 100));\n}',
          explanation: {
            ar: "معالجة تصريحية متدفقة بلا وسيطات ولا استنساخ؛ وضوح جملة وأداء حلقة.",
            en: "Streaming declarative processing with no intermediates or cloning; sentence clarity at loop performance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة تأخذ إغلاقًا بسمة صحيحة وعداد ملتقط",
          en: "Exercise 2: a function taking a closure with the right trait and captured counter",
        },
        prompt: {
          ar: "اكتب دالة تطبق محولًا على قائمة بعمومية `Fn`، ودالة أخرى تستدعي مولّدًا `FnMut` مرارًا بعداد ملتقط، واشرح في تعليقات لماذا كل سمة هي الأضعف الكافية.",
          en: "Write a function applying a transformer to a list generically over Fn, and another repeatedly calling an FnMut generator with a captured counter, explaining in comments why each trait is the weakest sufficient.",
        },
        requirements: {
          ar: [
            "محول القائمة `Fn` لأنه يقرأ فقط ويستدعى مرارًا.",
            "المولّد `FnMut` لأنه يعدّل عدادًا ملتقطًا بين الاستدعاءات.",
            "تعليقات تبرر اختيار السمة لا مجرد استخدامها.",
          ],
          en: [
            "List transformer is Fn because it only reads and is called repeatedly.",
            "Generator is FnMut because it modifies a captured counter between calls.",
            "Comments justifying trait choice, not merely using it.",
          ],
        },
        hint: {
          ar: "عمومية `<F: Fn(i32) -> i32>` للمحول و`<F: FnMut() -> u32>` للمولّد؛ الأضعف الكافي أوسع قبولًا.",
          en: "Generics <F: Fn(i32) -> i32> for transformer and <F: FnMut() -> u32> for generator; weakest sufficient accepts widest.",
        },
        solution: {
          language: "rust",
          code: '// Fn: محول يقرأ التقطات فقط، منادى متكررًا\nfn transform<F: Fn(i32) -> i32>(values: &[i32], f: F) -> Vec<i32> {\n    values.iter().map(|v| f(*v)).collect()\n}\n\n// FnMut: مولّد يعدّل عدّادًا ملتقطًا بين استدعاءات\nfn generate<F: FnMut() -> u32>(count: usize, mut f: F) -> Vec<u32> {\n    (0..count).map(|_| f()).collect()\n}\n\nfn main() {\n    let factor = 10;\n    println!("transformed: {:?}", transform(&[1, 2, 3], |n| n * factor));\n\n    let mut next = 0;\n    let ids = generate(4, || {\n        next += 1;\n        next\n    });\n    println!("generated ids: {ids:?}");\n}',
          explanation: {
            ar: "سمات إغلاق بأضعف كافٍ وتبرير معلن؛ عقود دقيقة تقبل أوسع مستدعين آمنين.",
            en: "Closure traits at weakest sufficient with declared justification; precise contracts accepting widest safe callers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكرِّرات كسولة متدفقة بلا وسيطات مخصصة وتُترجم لحلقات مكافئة يدويًا.",
      "محولات تبني ومستهلكات تنفذ؛ سلسلة بلا مستهلك لا تعمل إطلاقًا.",
      "إغلاقات تلتقط بقراءة أو تعديل أو نقل وسماتها `Fn` و`FnMut` و`FnOnce` تعلن العقد.",
      "مستهلكات بحث وفصل وإقران وتجميع أخطاء تختصر حلقات حد يدوية بتوقف مبكر.",
      "تصريحي وسيلة وضوح لا عقيدة؛ منطق معقد متفرع حلقته الصريحة أوضح.",
    ],
    takeawaysEn: [
      "Lazy streaming iterators with no allocated intermediates compiling to hand-equivalent loops.",
      "Adapters build and consumers execute; a chain without a consumer never runs.",
      "Closures capture by read, modify, or move, and Fn, FnMut, FnOnce traits declare the contract.",
      "Search, partition, zip, and error-collection consumers shorten hand boundary loops with early stop.",
      "Declarative is a clarity means, not dogma; complex branching logic reads clearer as an explicit loop.",
    ],
    glossary: [
      {
        term: "Iterator",
        definition: {
          ar: "بروتوكول عنصر تالٍ يعيد `Option` حتى النفاد، أساس معالجة تصريحية كسولة.",
          en: "A next-element protocol returning Option until exhaustion, basis of lazy declarative processing.",
        },
      },
      {
        term: "Adapter / Consumer",
        definition: {
          ar: "محول يبني مكرِّرًا كسولًا ومستهلك يسحب العناصر فينفذ السلسلة كلها.",
          en: "An adapter builds a lazy iterator and a consumer pulls elements executing the whole chain.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "دالة مجهولة تلتقط بيئتها بقراءة أو تعديل أو نقل بحسب الاستخدام و`move`.",
          en: "An anonymous function capturing its environment by read, modify, or move according to use and move.",
        },
      },
      {
        term: "Fn / FnMut / FnOnce",
        definition: {
          ar: "سمات إغلاق تعلن استدعاء متكرر قراءة أو تعديل حالة أو استهلاك مرة واحدة.",
          en: "Closure traits declaring repeated read calls, state-modifying calls, or one-time consumption.",
        },
      },
      {
        term: "Fold",
        definition: {
          ar: "طي تراكمي بقيمة ابتدائية ودالة تراكم أساس تجميعات مخصصة.",
          en: "Accumulation with an initial value and accumulation function, basis of custom aggregations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-iterators-closures-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
fn main() {
    let numbers = vec![1, 2, 3, 4, 5, 6];
    let evens_doubled: Vec<i32> = numbers
        .iter()
        .filter(|n| *n % 2 == 0)   // إغلاق يرشح
        .map(|n| n * 2)            // إغلاق يحوّل
        .collect();
    println!("evens doubled: {evens_doubled:?}");
    let sum: i32 = numbers.iter().sum();
    println!("sum: {sum}");
}
// المخرج المتوقع:
// evens doubled: [4, 8, 12]
// sum: 21`,
    quiz: [
      {
        questionAr:
          "سلسلة `filter` و`map` بلا `collect` أو مستهلك لا تنفذ شيئًا. لماذا؟",
        questionEn:
          "A filter and map chain without collect or a consumer executes nothing. Why?",
        optionsAr: [
          "المحولات كسولة تبني وصف معالجة فقط، والمستهلك يسحب العناصر فينفذها",
          "المترجم يحذف السلاسل الطويلة تحسينًا",
          "`filter` يحتاج إذن تشغيل صريح",
          "البيانات فارغة حتمًا دون تجميع",
        ],
        optionsEn: [
          "Adapters are lazy, building only a processing description; a consumer pulls elements executing it",
          "The compiler deletes long chains as optimization",
          "filter needs explicit run permission",
          "Data is necessarily empty without collecting",
        ],
        answer: 0,
        explanationAr: "الكسل ميزة توقف مبكر وذاكرة، وثمنه وجوب مستهلك معلن.",
        explanationEn:
          "Laziness is an early-stop and memory feature whose price is a declared consumer.",
      },
      {
        questionAr: "إغلاق يعدّل عدادًا ملتقطًا عند كل استدعاء. ما سمته؟",
        questionEn:
          "A closure modifies a captured counter on each call. What is its trait?",
        optionsAr: [
          "`Fn`؛ قراءة فقط بلا حالة",
          "`FnMut`؛ استدعاء متكرر مع تعديل حالة ملتقطة",
          "`FnOnce`؛ استهلاك مرة واحدة فقط",
          "لا سمة؛ الإغلاقات بلا عقود أنواع",
        ],
        optionsEn: [
          "Fn; read-only with no state",
          "FnMut; repeated calls modifying captured state",
          "FnOnce; one-time consumption only",
          "No trait; closures have no type contracts",
        ],
        answer: 1,
        explanationAr: "السمة تعلن علاقة الالتقاط عقدًا في التواقيع العامة.",
        explanationEn:
          "The trait declares capture relation as a contract in public signatures.",
      },
      {
        questionAr:
          "سلسلة مكرِّرات طويلة على بيانات ضخمة بلا `collect` وسيط. ما كلفتها الذاكرية؟",
        questionEn:
          "A long iterator chain over huge data with no intermediate collect. What is its memory cost?",
        optionsAr: [
          "نسخة كاملة لكل مرحلة محول",
          "ذاكرة تتناسب مع طول السلسلة تربيعيًا",
          "متدفقة عنصرًا عنصرًا بلا مجموعات وسيطة، وتُترجم لحلقة مكافئة يدويًا",
          "تخصيص إرسال ديناميكي لكل عنصر",
        ],
        optionsEn: [
          "A full copy per adapter stage",
          "Memory quadratic in chain length",
          "Streaming element by element with no intermediate collections, compiling to a hand-equivalent loop",
          "Dynamic dispatch allocation per element",
        ],
        answer: 2,
        explanationAr:
          "صفرية الكلفة حرفية هنا؛ التخصيص فقط حيث تراه كتجميع نهائي.",
        explanationEn:
          "Zero cost is literal here; allocation only where you see it, like final collecting.",
      },
      {
        questionAr:
          "منطق معالجة بفروع كثيرة وحالات وسيطة متشابكة سلسلته غير مقروءة. ما القرار المهني؟",
        questionEn:
          "Processing logic with many branches and tangled intermediate states whose chain is unreadable. What is the professional decision?",
        optionsAr: [
          "إطالة السلسلة حتى تستقيم قراءتها",
          "استنساخ بيانات لتبسيط السلسلة قسرًا",
          "`unsafe` لتجاوز تعقيد الأنواع",
          "حلقة صريحة أوضح وأسهل تنقيحًا؛ التصريحي وسيلة وضوح لا عقيدة أسلوب",
        ],
        optionsEn: [
          "Lengthening the chain until it reads straight",
          "Cloning data to forcibly simplify the chain",
          "unsafe to bypass type complexity",
          "An explicit loop is clearer and easier to debug; declarative is a clarity means, not style dogma",
        ],
        answer: 3,
        explanationAr:
          "الوضوح معيار الأسلوب الأول والأداء مكافئ في الحالتين غالبًا.",
        explanationEn:
          "Clarity is the first style criterion and performance is usually equivalent either way.",
      },
    ],
  },
];
