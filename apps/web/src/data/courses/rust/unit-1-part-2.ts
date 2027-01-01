import type { CourseLesson } from "@/data/course-types";

export const rustUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "rust-control-flow-functions",
    titleAr: "التحكم والدوال: حلقات تعيد قيمًا ودوال بلا إرجاع خفي",
    titleEn:
      "Control flow and functions: loops returning values and functions with no hidden returns",
    summaryAr:
      "بنية التحكم في `Rust` تعبيرية ومنضبطة: `if` بلا أقواس شرطية لكن بأقواس كتل إلزامية، وحلقات ثلاث — `loop` و`while` و`for` على مدى أو مكرِّر — و`loop` تعيد قيمة بـ`break`، ووسوم (`Labels`) لكسر حلقات متداخلة بدقة. الدوال تعلن أنواع وسائطها وإرجاعها دائمًا بلا استنتاج، وآخر تعبير بلا فاصلة هو الإرجاع، و`return` المبكر للخروج الشرطي. لا وسائط افتراضية ولا تحميل زائد؛ البدائل اصطلاحية: بنّائون (`Builders`) وتعدادات خيارات وسمات. نتقن هنا كتابة منطق واضح بلا طفرات زائدة، أساسًا لكل ما يأتي.",
    summaryEn:
      "Rust control flow is expressive and disciplined: if without condition parentheses but mandatory block braces, three loops—loop, while, and for over ranges or iterators—loop returning a value via break, and labels for precisely breaking nested loops. Functions always declare parameter and return types with no inference, the last expression without semicolon is the return, and early return handles conditional exit. No default arguments or overloading; alternatives are idiomatic: builders, option enums, and traits. Here we master writing clear logic without excess mutation, a foundation for everything ahead.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch03-05-control-flow.html",
    prerequisitesAr: [
      "إتمام درس الأنواع والمتغيرات وفهم التعبيرات والثبات الافتراضي.",
      "معرفة حلقات وشروط من لغة سابقة للمقارنة بأسلوب `Rust` التعبيري.",
      "راحة مع دوال بوسائط وإرجاع؛ سنضيف إعلان الأنواع الإلزامي.",
    ],
    prerequisitesEn: [
      "Completing the types lesson and understanding expressions and default immutability.",
      "Knowing loops and conditions from a prior language to compare with Rust's expression style.",
      "Comfort with functions, parameters, and returns; we add mandatory type declarations.",
    ],
    objectivesAr: [
      "كتابة `if`/`else` كتعبير بشروط `bool` صارمة بلا حقيقة ضمنية للأعداد.",
      "اختيار الحلقة المناسبة بين `loop` و`while` و`for` واستخدام `break` بقيمة ووسوم الحلقات.",
      "تعريف دوال بأنواع معلنة وإرجاع تعبيري وخروج مبكر منضبط.",
      "استخدام المدى (`Ranges`) والمكرِّرات الأساسية بدل فهارس يدوية عرضة للخطأ.",
      "تمييز غياب الوسائط الافتراضية والتحميل الزائد وبدائلهما الاصطلاحية.",
    ],
    objectivesEn: [
      "Write if/else as an expression with strict bool conditions and no numeric truthiness.",
      "Choose the right loop among loop, while, and for, and use break with a value and loop labels.",
      "Define functions with declared types, expression returns, and disciplined early exit.",
      "Use ranges and basic iterators instead of error-prone manual indexes.",
      "Recognize the absence of default arguments and overloading and their idiomatic alternatives.",
    ],
    explanationAr: [
      "شرط `if` في `Rust` يجب أن يكون `bool` صريحًا؛ لا أعداد «صادقة» ولا سلاسل فارغة كاذبة كما في لغات ديناميكية، فتكتب المقارنة كاملة ويمنع المترجم أخطاء فئة كاملة. لا أقواس حول الشرط لكن أقواس الكتلة إلزامية دائمًا، فلا غموض إلحاق `else` الشهير. ولأن `if` تعبير، كل فروعه تعيد النوع نفسه يتحقق منه المترجم، فتصنيفات واختيارات تُسند مباشرة لمتغيرات ثابتة بلا طفرات وسيطة.",
      "الحلقات ثلاث بأدوار واضحة: `loop` لانهائية مقصودة حتى `break` — مثالية لخوادم وخيوط عاملة وإعادة محاولة — وتعيد قيمة عبر `break value` فتغني عن متغير نتيجة قابل للتغيير. `while` لشرط استمرار، و`for` للتجول على مدى أو مجموعة بمكرِّر آمن بلا فهارس يدوية ولا تجاوز حدود. الوسوم (`'outer:`) تكسر أو تتابع حلقة خارجية من داخل متداخلة بدقة، بديلًا عن أعلام منطقية ملتبسة. القاعدة: `for` افتراضيًا، و`while` لشرط، و`loop` لقيمة أو لانهاية مقصودة.",
      "الدوال تعلن أنواع كل وسيط وإرجاعها دائمًا؛ لا استنتاج في التواقيع لأنها عقود عامة يجب أن تكون صريحة ومستقرة. آخر تعبير بلا فاصلة منقوطة هو قيمة الإرجاع، و`return` للخروج المبكر عند فشل شرط أو حالة حدية، فيبقى المسار السعيد بلا تعشيش عميق. الدالة بلا إرجاع معلن تعيد `()` الوحدة. الأسماء بـ`snake_case` باتفاقية يفرضها المترجم تحذيرًا، والتوثيق بتعليقات `///` يولّد صفحات `cargo doc`.",
      "لا وسائط افتراضية ولا تحميل زائد (`Overloading`) في `Rust` قصدًا: كل دالة اسم وتوقيع واحد واضحان. البدائل اصطلاحية ناضجة: دالة بوسائط أقل تستدعي الكاملة بقيم افتراضية، أو بنّاء (`Builder`) لخيارات كثيرة، أو تعداد خيارات يجعل الحالات صريحة، أو سمات (`Traits`) لسلوك متعدد الأنواع. هذا الانضباط يجعل قراءة أي استدعاء حاسمة: تعرف الدالة المقصودة من اسمها وحده دون حل تحميل غامض. المدى `0..n` حصري النهاية و`0..=n` شاملها، و`.rev()` يعكسه، والمكرِّرات ستتعمق في وحدة لاحقة.",
    ],
    explanationEn: [
      "An if condition in Rust must be an explicit bool; no truthy numbers or falsy empty strings as in dynamic languages, so you write the full comparison and the compiler prevents a whole error class. No parentheses around the condition but block braces always mandatory, so no famous dangling-else ambiguity. Because if is an expression, all branches return the same type verified by the compiler, so classifications and choices assign directly to immutable variables with no intermediate mutation.",
      "Loops are three with clear roles: loop is deliberately infinite until break—ideal for servers, worker threads, and retries—and returns a value via break value, sparing a mutable result variable. while is for a continuation condition, and for iterates a range or collection with a safe iterator, no manual indexes or boundary overflows. Labels ('outer:) break or continue an outer loop from inside a nested one precisely, replacing confusing boolean flags. The rule: for by default, while for a condition, loop for a value or deliberate infinity.",
      "Functions always declare every parameter type and the return type; no inference in signatures because they are public contracts that must be explicit and stable. The last expression without semicolon is the return value, and return exits early on a failed condition or edge case, keeping the happy path unnested. A function with no declared return yields the unit (). Names use snake_case by compiler-warned convention, and /// doc comments generate cargo doc pages.",
      "There are deliberately no default arguments or overloading in Rust: each function has one clear name and signature. Alternatives are mature and idiomatic: a fewer-parameter function calling the full one with defaults, a builder for many options, an options enum making cases explicit, or traits for multi-type behavior. This discipline makes reading any call decisive: you know the intended function from its name alone with no ambiguous overload resolution. Range 0..n excludes the end and 0..=n includes it, .rev() reverses it, and iterators deepen in a later unit.",
    ],
    sections: [
      {
        title: {
          ar: "حلقات تعيد قيمًا ووسوم تكسر بدقة",
          en: "Loops returning values and labels breaking precisely",
        },
        paragraphs: {
          ar: [
            "`loop` مع `break value` نمط بحث وإعادة محاولة نظيف: كرر حتى تجد أو تنجح، والقيمة تخرج من الحلقة نفسها إلى متغير ثابت. الوسوم تحل تعشيش البحث في مصفوفة ثنائية: كسر الحلقة الخارجية فور العثور دون أعلام. هذه الأدوات تلغي متغيرات حالة قابلة للتغيير كانت مصدر أخطاء في أسلوب أمري تقليدي.",
            "`for` على مدى أو مجموعة هو الافتراضي الآمن: لا فهرس تنساه ولا حد تتجاوزه، والمكرِّر يعرف النهاية. حين تحتاج الفهرس والقيمة معًا استخدم `.enumerate()`، وحين تحتاج عكسًا `.rev()`، وكلها بلا كلفة وقت تشغيل إضافية بفضل التجريدات صفرية الكلفة.",
          ],
          en: [
            "loop with break value is a clean search-and-retry pattern: repeat until found or succeeded, and the value exits the loop itself into an immutable variable. Labels solve nested search in a two-dimensional array: break the outer loop immediately on finding, with no flags. These tools eliminate mutable state variables that were error sources in traditional imperative style.",
            "for over a range or collection is the safe default: no index to forget and no bound to exceed, and the iterator knows the end. When you need index and value together use .enumerate(), and .rev() for reversal, all at no extra runtime cost thanks to zero-cost abstractions.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // حلقة تعيد قيمة: إعادة حتى نجاح\n    let mut attempts = 0;\n    let result = loop {\n        attempts += 1;\n        if attempts == 3 {\n            break format!("succeeded on attempt {attempts}");\n        }\n    };\n    println!("{result}");\n\n    // كسر موسوم: اخرج حلقة خارجية عند أول إيجاد\n    let grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];\n    let mut found = None;\n    \'outer: for (r, row) in grid.iter().enumerate() {\n        for (c, value) in row.iter().enumerate() {\n            if *value == 5 {\n                found = Some((r, c));\n                break \'outer;\n            }\n        }\n    }\n    println!("found 5 at {found:?}");\n\n    let sum: i32 = (1..=10).sum();\n    println!("sum 1..=10 = {sum}");\n}',
          explanation: {
            ar: "حلقة تعيد قيمة نتيجتها، ووسم يكسر الخارجية فور العثور، ومدى شامل النهاية يجمع بمكرِّر آمن.",
            en: "A loop returns its result value, a label breaks the outer loop on finding, and an inclusive range sums with a safe iterator.",
          },
          expectedOutput:
            "succeeded on attempt 3\nfound 5 at Some((1, 1))\nsum 1..=10 = 55",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `for` افتراضيًا والفهرس عند الحاجة فقط",
            en: "Note: for by default, indexes only when needed",
          },
          body: {
            ar: "التجول بفهارس يدوية في `Rust` علامة أسلوب قادم من `C`؛ المكرِّرات أأمن وأوضح وبالأداء نفسه. احتفظ بالفهارس لما تحتاج مواضع فعلًا، وحينها `.enumerate()` يجمعهما.",
            en: "Manual index iteration in Rust signals C-borrowed style; iterators are safer, clearer, and equally fast. Keep indexes for when you truly need positions, and then .enumerate() combines both.",
          },
        },
      },
      {
        title: {
          ar: "دوال بعقود صريحة وخروج مبكر منضبط",
          en: "Functions with explicit contracts and disciplined early exit",
        },
        paragraphs: {
          ar: [
            "توقيع الدالة عقد كامل: أنواع الوسائط والإرجاع معلنة، فتقرأ الواجهة دون الجسم وتعرف كل شيء. الخروج المبكر بـ`return` عند مدخل غير صالح يبقي المسار السعيد مسطحًا مقروءًا، بدل تعشيش `if` متداخل. وآخر تعبير بلا فاصلة هو الإرجاع الطبيعي للمسار السعيد.",
            "غياب الوسائط الافتراضية والتحميل الزائد يعني اسمًا واحدًا لمعنى واحد؛ خيارات كثيرة تعالج ببنّاء أو تعداد خيارات صريح. الجدول التالي يلخص قرارات التحكم والدوال اليومية وبدائلها الاصطلاحية.",
          ],
          en: [
            "A function signature is a complete contract: parameter and return types declared, so you read the interface without the body and know everything. Early return on invalid input keeps the happy path flat and readable instead of nested ifs. The last expression without semicolon is the happy path's natural return.",
            "Absent default arguments and overloading mean one name for one meaning; many options are handled by a builder or explicit options enum. The table below summarizes daily control-flow and function decisions and their idiomatic alternatives.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn classify(score: u32) -> &\'static str {\n    if score > 100 {\n        return "invalid"; // خروج مبكر يبقي مسارًا سعيدًا مسطحًا\n    }\n    if score >= 90 {\n        "excellent"\n    } else if score >= 60 {\n        "pass"\n    } else {\n        "fail"\n    } // آخر تعبير قيمة إرجاع\n}\n\nfn greet(name: &str) -> String {\n    greet_with(name, "hello") // غلاف وسائط أقل = وسيط افتراضي\n}\n\nfn greet_with(name: &str, prefix: &str) -> String {\n    format!("{prefix}, {name}")\n}\n\nfn main() {\n    for score in [95, 72, 40, 150] {\n        println!("{score} -> {}", classify(score));\n    }\n    println!("{}", greet("Sara"));\n    println!("{}", greet_with("Omar", "welcome"));\n}',
          explanation: {
            ar: "عقود أنواع صريحة وخروج مبكر وإرجاع تعبيري، وغلاف بوسائط أقل بديلًا اصطلاحيًا عن الوسائط الافتراضية.",
            en: "Explicit type contracts, early exit, and expression returns, with a fewer-parameter wrapper as the idiomatic default-argument alternative.",
          },
          expectedOutput:
            "95 -> excellent\n72 -> pass\n40 -> fail\n150 -> invalid\nhello, Sara\nwelcome, Omar",
        },
        table: {
          title: {
            ar: "جدول قرار: بنى التحكم وبدائل الدوال الاصطلاحية",
            en: "Decision table: control structures and idiomatic function alternatives",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا", "قرارك العملي"],
            en: ["Situation", "Choice", "Why", "Your practical decision"],
          },
          rows: [
            {
              cellsAr: [
                "تجول على مجموعة أو مدى",
                "`for` بمكرِّر",
                "آمن بلا فهارس ولا تجاوز حدود",
                "الافتراضي دائمًا؛ `.enumerate()` للمواضع",
              ],
              cellsEn: [
                "Iterating a collection or range",
                "for with iterator",
                "Safe, no indexes or boundary overflow",
                "Always the default; .enumerate() for positions",
              ],
            },
            {
              cellsAr: [
                "تكرار حتى نجاح بقيمة نتيجة",
                "`loop` + `break value`",
                "النتيجة تخرج من الحلقة لمتغير ثابت",
                "بديل نظيف عن علم ومتغير نتيجة قابلين للتغيير",
              ],
              cellsEn: [
                "Repeat until success with a result value",
                "loop + break value",
                "Result exits the loop into an immutable variable",
                "Clean alternative to mutable flag and result variables",
              ],
            },
            {
              cellsAr: [
                "كسر حلقة خارجية من متداخلة",
                "وسم `'outer:`",
                "دقيق بلا أعلام منطقية ملتبسة",
                "سمِّ الوسم بمعناه لا بحرف",
              ],
              cellsEn: [
                "Breaking an outer loop from a nested one",
                "Label 'outer:",
                "Precise with no confusing boolean flags",
                "Name the label by meaning, not a letter",
              ],
            },
            {
              cellsAr: [
                "وسائط افتراضية مرغوبة",
                "غلاف أقل وسائط أو بنّاء",
                "لا افتراضيات في اللغة قصدًا",
                "غلاف لخيار واحد وبنّاء لخيارات كثيرة",
              ],
              cellsEn: [
                "Default arguments wanted",
                "Fewer-parameter wrapper or builder",
                "No defaults in the language by design",
                "Wrapper for one option, builder for many",
              ],
            },
            {
              cellsAr: [
                "سلوك لأنواع متعددة",
                "سمات (`Traits`) لا تحميل زائد",
                "اسم واحد لمعنى واحد وعقد صريح",
                "ستتقنها في وحدة السمات والعموميات",
              ],
              cellsEn: [
                "Behavior for multiple types",
                "Traits, not overloading",
                "One name one meaning, explicit contract",
                "Mastered in the traits and generics unit",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شرط `if` عددٌ خطأ ترجمة لا حقيقة ضمنية",
            en: "Warning: a numeric if condition is a compile error, not truthiness",
          },
          body: {
            ar: "`if count` مرفوض؛ اكتب `if count > 0` صراحة. الصرامة تمنع أخطاء لغات ديناميكية حيث الصفر والسلسلة الفارغة يتصرفان مفاجئًا.",
            en: "if count is rejected; write if count > 0 explicitly. Strictness prevents dynamic-language bugs where zero and empty string behave surprisingly.",
          },
        },
      },
      {
        title: {
          ar: "مدى ومكرِّرات أساسية بلا فهارس خطرة",
          en: "Ranges and basic iterators without dangerous indexes",
        },
        paragraphs: {
          ar: [
            "المدى نوع قيمته بحد ذاته: `0..n` حصري و`0..=n` شامل و`(0..n).rev()` معكوس و`.step_by(2)` بخطوات. التجول على مجموعة بمرجع `for item in &vec` يقرأ دون نقل ملكية، وبقيمة `for item in vec` ينقلها ويستهلكها — فرق ملكية ستتقنه في الدرسين التاليين. المكرِّرات كسولة: لا عمل حتى تستهلكها بـ`sum` أو `collect` أو حلقة.",
            "هذا الأسلوب التصريحي — ماذا تريد لا كيف تلف — أوضح وأأمن وبالأداء نفسه بعد التحسين. الفهارس اليدوية تبقى لحالات المواضع الحقيقية كخوارزميات مصفوفات متجاورة، وحينها فحص الحدود يحميك بـ`panic` آمن بدل فساد ذاكرة صامت كما في `C`.",
          ],
          en: [
            "A range is a value type itself: 0..n exclusive, 0..=n inclusive, (0..n).rev() reversed, .step_by(2) stepping. Iterating a collection by reference for item in &vec reads without moving ownership, and by value for item in vec moves and consumes it—an ownership difference mastered in the next two lessons. Iterators are lazy: no work until consumed by sum, collect, or a loop.",
            "This declarative style—what you want, not how to loop—is clearer, safer, and equally fast after optimization. Manual indexes remain for true position cases like adjacent-array algorithms, and then bounds checking protects you with a safe panic instead of silent memory corruption as in C.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let names = ["Sara", "Omar", "Lina"];\n    for (index, name) in names.iter().enumerate() {\n        println!("{index}: {name}");\n    }\n\n    let evens: Vec<i32> = (0..20).filter(|n| n % 2 == 0).collect();\n    println!("evens: {evens:?}");\n\n    let countdown: Vec<i32> = (1..=5).rev().collect();\n    println!("countdown: {countdown:?}");\n\n    let total: i32 = (1..=100).step_by(10).sum();\n    println!("1+11+...+91 = {total}");\n}',
          explanation: {
            ar: "مدى ومكرِّرات كسولة تعبيرية بلا فهارس خطرة، وكلها تُترجم إلى حلقات مكافئة أداءً.",
            en: "Ranges and lazy expressive iterators without dangerous indexes, all compiling to performance-equivalent loops.",
          },
          expectedOutput:
            "0: Sara\n1: Omar\n2: Lina\nevens: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]\ncountdown: [5, 4, 3, 2, 1]\n1+11+...+91 = 460",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الحلقة كجملة تصريحية",
            en: "Tip: read the loop as a declarative sentence",
          },
          body: {
            ar: "`(0..20).filter(...).collect()` تُقرأ: أعداد حتى عشرين، زوجية فقط، اجمعها. حين تستطيع قراءة الكود جملةً فهو اصطلاحي غالبًا؛ وحين تحتاج تتبع فهارس وأعلام فأعد صياغته.",
            en: "(0..20).filter(...).collect() reads: numbers to twenty, evens only, collect them. When code reads as a sentence it is usually idiomatic; when you must trace indexes and flags, rephrase it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: فهارس يدوية وتجاوز حدود بلا داعٍ",
          en: "Pitfall: manual indexes and needless boundary overflow",
        },
        body: {
          ar: "حلقة فهرس تقليدية تدعو لأخطاء الحد الواحد (`Off-by-One`) وتجاوز يسبب `panic`. فضّل `for` بمكرِّر و`.enumerate()` للمواضع، واحصر الفهارس في خوارزميات مواضع حقيقية.",
          en: "A traditional index loop invites off-by-one errors and panicking overflows. Prefer for with iterators and .enumerate() for positions, confining indexes to true position algorithms.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تعشيش `if` عميق بدل خروج مبكر",
          en: "Pitfall: deep if nesting instead of early exit",
        },
        body: {
          ar: "التعشيش المتداخل يخفي المسار السعيد ويصعّب المراجعة. اخرج مبكرًا بـ`return` عند فشل الشروط، واترك المنطق الأساسي مسطحًا في نهاية الدالة.",
          en: "Nested indentation hides the happy path and hinders review. Exit early with return on failed conditions, leaving core logic flat at the function's end.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: حلقة إعادة محاولة بلا حد أقصى",
          en: "Security pitfall: a retry loop with no maximum bound",
        },
        body: {
          ar: "`loop` بلا عداد ومهلة قد يعلق خدمة أو يستنزف موارد عند فشل دائم لخدمة خارجية. كل إعادة محاولة بحد محاولات وتراجع زمني (`Backoff`) ومهلة كلية صريحة.",
          en: "A loop with no counter or timeout can hang a service or exhaust resources on permanent external failure. Every retry needs an attempt cap, backoff, and an explicit overall timeout.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بحث بقيمة حلقة ووسم في شبكة",
          en: "Exercise 1: search with loop value and label in a grid",
        },
        prompt: {
          ar: "اكتب دالة تبحث عن قيمة في شبكة أعداد وتعيد موضعها أو `None`، مستخدمة وسم حلقة للخروج الفوري، ودالة أخرى تحاكي إعادة محاولة تنجح في المحاولة الرابعة وتعيد عدد المحاولات بقيمة `loop`.",
          en: "Write a function searching a number grid for a value returning its position or None, using a loop label for immediate exit, and another simulating a retry succeeding on the fourth attempt returning the attempt count as a loop value.",
        },
        requirements: {
          ar: [
            "البحث يخرج فور العثور بوسم لا بأعلام.",
            "إعادة المحاولة بحد أقصى معلن لا حلقة مفتوحة.",
            "النتيجتان تطبعان بوضوح لحالتي نجاح وفشل.",
          ],
          en: [
            "Search exits immediately on finding via label, not flags.",
            "Retry has a declared maximum, not an open loop.",
            "Both results print clearly for success and failure cases.",
          ],
        },
        hint: {
          ar: "إعادة `Option<(usize, usize)>` من البحث تجعل الغياب صريحًا؛ الوسم يخرج من الحلقتين معًا بقيمة.",
          en: "Returning Option<(usize, usize)> from search makes absence explicit; the label exits both loops with a value.",
        },
        solution: {
          language: "rust",
          code: 'fn find(grid: &[[i32; 3]; 3], target: i32) -> Option<(usize, usize)> {\n    for (r, row) in grid.iter().enumerate() {\n        for (c, value) in row.iter().enumerate() {\n            if *value == target {\n                return Some((r, c));\n            }\n        }\n    }\n    None\n}\n\nfn retry() -> u32 {\n    let mut attempts = 0;\n    loop {\n        attempts += 1;\n        if attempts == 4 || attempts >= 10 {\n            break attempts;\n        }\n    }\n}\n\nfn main() {\n    let grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];\n    println!("find 5: {:?}", find(&grid, 5));\n    println!("find 42: {:?}", find(&grid, 42));\n    println!("retry succeeded after {} attempts (cap 10)", retry());\n}',
          explanation: {
            ar: "بحث بغياب صريح وإعادة محاولة محدودة بقيمة حلقة؛ تحكم دقيق بلا أعلام ولا حلقات مفتوحة.",
            en: "Search with explicit absence and bounded retry via loop value; precise control with no flags or open loops.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إحصاءات مدى بمكرِّرات تصريحية",
          en: "Exercise 2: range statistics with declarative iterators",
        },
        prompt: {
          ar: "احسب بمكرِّرات فقط: مجموع مربعات الأعداد الفردية حتى 50، وعدد الأعداد القابلة للقسمة على 3 أو 5 حتى 100، وأول عدد تتجاوز مربعاته التراكمية 1000 باستخدام `loop` بقيمة.",
          en: "Compute with iterators only: sum of squares of odd numbers to 50, count of numbers divisible by 3 or 5 to 100, and the first number where cumulative squares exceed 1000 using a value loop.",
        },
        requirements: {
          ar: [
            "لا فهارس يدوية في الحسابين الأولين.",
            "الحلقة الثالثة تعيد القيمة بـ`break` لمتغير ثابت.",
            "طباعة النتائج الثلاث مع وصف كل منها.",
          ],
          en: [
            "No manual indexes in the first two computations.",
            "The third loop returns its value via break to an immutable variable.",
            "Print all three results with a description of each.",
          ],
        },
        hint: {
          ar: "`filter` ثم `map` ثم `sum` سلسلة واحدة للمربعات الفردية؛ والعدّ بـ`filter(...).count()`.",
          en: "filter then map then sum is one chain for odd squares; counting via filter(...).count().",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let odd_squares: i64 = (1..=50i64)\n        .filter(|n| n % 2 == 1)\n        .map(|n| n * n)\n        .sum();\n    println!("sum of odd squares to 50 = {odd_squares}");\n\n    let divisible = (1..=100).filter(|n| n % 3 == 0 || n % 5 == 0).count();\n    println!("divisible by 3 or 5 to 100 = {divisible}");\n\n    let mut n = 0i64;\n    let mut cumulative = 0i64;\n    let crossing = loop {\n        n += 1;\n        cumulative += n * n;\n        if cumulative > 1000 {\n            break n;\n        }\n    };\n    println!("cumulative squares exceed 1000 at n={crossing} (sum={cumulative})");\n}',
          explanation: {
            ar: "حساب تصريحي بمكرِّرات كسولة وحلقة قيمة للعبور التراكمي؛ وضوح بلا فهارس ولا أعلام.",
            en: "Declarative lazy-iterator computation and a value loop for cumulative crossing; clarity with no indexes or flags.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرط `bool` صريح دائمًا و`if` تعبير فروعه بنوع واحد يتحقق منه المترجم.",
      "`for` افتراضيًا و`while` لشرط و`loop` لقيمة أو لانهاية مقصودة محدودة السياسة.",
      "وسوم الحلقات تكسر المتداخلة بدقة بلا أعلام منطقية ملتبسة.",
      "تواقيع الدوال عقود صريحة الأنواع، وآخر تعبير إرجاع، وخروج مبكر يبقي المسار السعيد مسطحًا.",
      "لا افتراضيات ولا تحميل زائد؛ أغلفة وبنّاؤون وتعدادات وسمات بدائل اصطلاحية ناضجة.",
    ],
    takeawaysEn: [
      "Always explicit bool conditions, and if is an expression whose branches share one compiler-verified type.",
      "for by default, while for conditions, loop for a value or deliberate policy-bounded infinity.",
      "Loop labels break nested loops precisely with no confusing boolean flags.",
      "Function signatures are explicit-type contracts, last expression returns, early exit keeps the happy path flat.",
      "No defaults or overloading; wrappers, builders, enums, and traits are mature idiomatic alternatives.",
    ],
    glossary: [
      {
        term: "Expression Loop",
        definition: {
          ar: "حلقة `loop` تعيد قيمة عبر `break value` إلى متغير ثابت، بلا متغير نتيجة قابل للتغيير.",
          en: "A loop returning a value via break value into an immutable variable, with no mutable result variable.",
        },
      },
      {
        term: "Loop Label",
        definition: {
          ar: "وسم كـ`'outer:` يسمي حلقة ليُكسر أو يُتابع من داخل حلقات متداخلة بدقة.",
          en: "A label like 'outer: naming a loop to break or continue it precisely from nested loops.",
        },
      },
      {
        term: "Range",
        definition: {
          ar: "مدى قيم `0..n` حصري النهاية أو `0..=n` شاملها، يُجال بمكرِّر آمن بلا فهارس.",
          en: "A value range 0..n exclusive or 0..=n inclusive, iterated safely without indexes.",
        },
      },
      {
        term: "Early Return",
        definition: {
          ar: "خروج مبكر بـ`return` عند فشل شرط، يبقي المسار السعيد مسطحًا مقروءًا.",
          en: "Early exit with return on a failed condition, keeping the happy path flat and readable.",
        },
      },
      {
        term: "Builder Pattern",
        definition: {
          ar: "بنّاء يجمع خيارات كثيرة بأساليب متسلسلة، بديل اصطلاحي عن الوسائط الافتراضية الكثيرة.",
          en: "A builder gathering many options via chained methods, the idiomatic alternative to many default arguments.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-control-flow-functions-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
fn grade(score: u32) -> &'static str {
    if score >= 90 { "A" } else if score >= 75 { "B" }
    else if score >= 60 { "C" } else { "F" }
}

fn main() {
    for score in [95, 80, 61, 40] {
        println!("{score} -> {}", grade(score));
    }
    let mut n = 0;
    let result = loop {       // الحلقة نفسها تعيد قيمة بـ break
        n += 1;
        if n == 5 { break n * 10; }
    };
    println!("loop result: {result}");
}
// المخرج المتوقع:
// 95 -> A
// 80 -> B
// 61 -> C
// 40 -> F
// loop result: 50`,
    quiz: [
      {
        questionAr:
          "بحث في شبكة متداخلة يجب أن يتوقف فور العثور على القيمة دون أعلام منطقية. ما الأداة؟",
        questionEn:
          "A nested grid search must stop immediately on finding the value without boolean flags. Which tool?",
        optionsAr: [
          "وسم حلقة `'outer:` مع `break 'outer` أو خروج مبكر بـ`return` من الدالة",
          "متغير `found` قابل للتغيير تفحصه كل حلقة",
          "`goto` إلى نهاية الدالة مباشرة",
          "استثناء يُرمى عند العثور ويُلتقط خارجًا",
        ],
        optionsEn: [
          "A loop label 'outer: with break 'outer, or early return from the function",
          "A mutable found variable checked by every loop",
          "goto directly to the function's end",
          "An exception thrown on finding and caught outside",
        ],
        answer: 0,
        explanationAr:
          "الوسوم والخروج المبكر أداتا `Rust` الدقيقتان للخروج المتداخل بلا حالة ملتبسة.",
        explanationEn:
          "Labels and early return are Rust's precise tools for nested exit without confusing state.",
      },
      {
        questionAr:
          "إعادة محاولة اتصال بخدمة خارجية قد تفشل دائمًا. ما التصميم الآمن؟",
        questionEn:
          "Retrying a connection to an external service that may fail permanently. What is the safe design?",
        optionsAr: [
          "`loop` مفتوحة حتى النجاح مهما طال",
          "`loop` بعداد محاولات أقصى وتراجع زمني ومهلة كلية، يعيد النتيجة أو الخطأ صراحة",
          "إعادة فورية بلا انتظار لسرعة الاسترداد",
          "تجاهل الفشل ومتابعة ببيانات فارغة",
        ],
        optionsEn: [
          "An open loop until success however long",
          "A loop with maximum attempt counter, backoff, and overall timeout, returning result or error explicitly",
          "Immediate retry with no waiting for fast recovery",
          "Ignoring failure and continuing with empty data",
        ],
        answer: 1,
        explanationAr:
          "حلقة بلا حدود عند فشل دائم تعليق واستنزاف؛ الحدود والتراجع سياسة مهنية إلزامية.",
        explanationEn:
          "An unbounded loop on permanent failure hangs and exhausts; caps and backoff are mandatory professional policy.",
      },
      {
        questionAr:
          "دالة تحتاج خمسة خيارات أغلبها افتراضي عادة. ما البديل الاصطلاحي في `Rust`؟",
        questionEn:
          "A function needs five options, most usually default. What is Rust's idiomatic alternative?",
        optionsAr: [
          "تحميل زائد بخمس نسخ من الدالة",
          "وسائط موضعية `Option` كلها بـ`None` غالبًا",
          "بنّاء (`Builder`) بأساليب متسلسلة أو تعداد خيارات صريح، إذ لا وسائط افتراضية في اللغة",
          "متغيرات عامة قابلة للتغيير للخيارات",
        ],
        optionsEn: [
          "Overloading with five function versions",
          "Positional Option parameters mostly None",
          "A builder with chained methods or an explicit options enum, since the language has no default arguments",
          "Mutable global variables for options",
        ],
        answer: 2,
        explanationAr:
          "البنّاء يجعل الخيارات مقروءة بأسمائها وقابلة للتوسع دون كسر الاستدعاءات.",
        explanationEn:
          "A builder makes options readable by name and extensible without breaking call sites.",
      },
      {
        questionAr: "شرط `if count` حيث `count` عدد صحيح. ماذا يفعل المترجم؟",
        questionEn:
          "Condition if count where count is an integer. What does the compiler do?",
        optionsAr: [
          "يعامل الصفر كاذبًا وغيره صادقًا",
          "يعامل أي عدد صادقًا دائمًا",
          "يحذّر لكنه يترجم ويعمل",
          "يرفض؛ الشرط يجب أن يكون `bool` صريحًا كـ`count > 0`",
        ],
        optionsEn: [
          "Treats zero as false and others true",
          "Treats any number as always true",
          "Warns but compiles and runs",
          "Rejects it; the condition must be an explicit bool like count > 0",
        ],
        answer: 3,
        explanationAr:
          "لا حقيقة ضمنية في `Rust`؛ المقارنة الصريحة تمنع أخطاء فئة كاملة.",
        explanationEn:
          "No implicit truthiness in Rust; explicit comparison prevents a whole error class.",
      },
    ],
  },
  {
    slug: "rust-ownership-move-copy",
    titleAr: "الملكية والنقل والنسخ: قلب `Rust` النابض",
    titleEn: "Ownership, move, and copy: the beating heart of Rust",
    summaryAr:
      "هذا أهم درس في الدورة كلها: الملكية (`Ownership`) نظام قواعد يحكم إدارة الذاكرة بلا جامع قمامة. لكل قيمة مالك واحد، والمالك الواحد في كل لحظة، وحين يخرج المالك عن النطاق تُحرَّر القيمة. الإسناد والتمرير للدالة ينقلان الملكية (`Move`) للأنواع المملوكة للكومة كـ`String` و`Vec`، فيبطل الأصل ويمنع المترجم استخدامه، بينما الأنواع البسيطة على المكدس تنسخ (`Copy`) فتبقى صالحة. نفهم الفرق بين المكدس والكومة، ومتى يحدث الاستنساخ الصريح (`Clone`) وكلفته، وكيف تصمم دوال تأخذ ملكية أو تعيدها، ولماذا هذه القواعد تلغي التحرير المزدوج والاستخدام بعد التحرير وتسريبات كاملة.",
    summaryEn:
      "This is the most important lesson in the whole course: ownership is the rule system governing memory management with no garbage collector. Every value has one owner, exactly one owner at any moment, and when the owner leaves scope the value is freed. Assignment and function passing move ownership for heap-owning types like String and Vec, invalidating the original so the compiler forbids its use, while simple stack types copy and remain valid. We understand stack versus heap, when explicit clone happens and its cost, how to design functions taking or returning ownership, and why these rules eliminate double free, use-after-free, and whole leak classes.",
    duration: "110 دقيقة",
    source: "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html",
    prerequisitesAr: [
      "إتمام دروس الأساسيات الثلاثة وفهم الثبات والتعبيرات والدوال.",
      "تصور تقريبي للمكدس والكومة من أي لغة؛ سنبنيه بدقة هنا.",
      "استعداد لصراع أول مع المترجم؛ هذا الدرس نقطة التحول في تعلم اللغة كلها.",
    ],
    prerequisitesEn: [
      "Completing the three foundation lessons and understanding immutability, expressions, and functions.",
      "A rough stack/heap picture from any language; we build it precisely here.",
      "Readiness for a first compiler fight; this lesson is the turning point in learning the whole language.",
    ],
    objectivesAr: [
      "شرح قواعد الملكية الثلاث وتطبيقها على نطاق أي قيمة.",
      "التمييز بين النقل (`Move`) والنسخ (`Copy`) والاستنساخ (`Clone`) وكلفة كل منها.",
      "تتبع ملكية قيمة عبر إسناد وتمرير دالة وإرجاعها دون أخطاء مترجم.",
      "شرح المكدس والكومة وعلاقتهما بأنواع `Copy` والمملوكة.",
      "تصميم دوال تأخذ ملكية حين تستهلك وتعيدها حين تحوّل، بوعي بالبديل الاستعاري القادم.",
    ],
    objectivesEn: [
      "Explain the three ownership rules and apply them to any value's scope.",
      "Distinguish move, copy, and clone and each one's cost.",
      "Trace a value's ownership through assignment, function passing, and return without compiler errors.",
      "Explain stack and heap and their relation to Copy and owned types.",
      "Design functions taking ownership when consuming and returning it when transforming, aware of the coming borrowing alternative.",
    ],
    explanationAr: [
      "قواعد الملكية ثلاث لا رابع لها: لكل قيمة في `Rust` مالك، ولا يوجد إلا مالك واحد في كل لحظة، وحين يخرج المالك عن النطاق تُسقط القيمة وتُحرَّر مواردها. المالك عادة متغير، والنطاق كتلة `{ }` أو جسم دالة. بهذه القواعد البسيطة يعرف المترجم ساكنًا متى تولد كل قيمة ومتى تموت، فيولّد كود تحرير حتميًا بلا جامع يتتبع وقت التشغيل وبلا تحرير يدوي تنساه أو تكرره. كل ما يبدو صرامة لاحقة — استعارة وعمر ومؤشرات ذكية — امتداد لهذه القواعد الثلاث.",
      "الذاكرة منطقتان: المكدس (`Stack`) سريع منظم آخر-داخل-أول-خارج لقيم معلومة الحجم وقت الترجمة كالأعداد والصفوف والمصفوفات الثابتة، والكومة (`Heap`) مرنة لقيم متغيرة الحجم أو العمر كـ`String` و`Vec` حيث يخزن المكدس مؤشرًا وطولًا وسعة وتخزن الكومة البيانات الفعلية. تخصيص الكومة أبطأ ويحتاج تحريرًا منضبطًا، وهو بالضبط ما تديره الملكية: مالك المؤشر على المكدس مسؤول عن تحرير بيانات الكومة عند موته، مرة واحدة حتمًا.",
      "الإسناد والتمرير للدالة للأنواع المملوكة نقل (`Move`) لا نسخ: `let b = a;` حيث `a` سلسلة `String` ينقل ملكية بيانات الكومة إلى `b` ويبطل `a`، فأي استخدام لاحق له خطأ ترجمة. هذا يمنع مالكين يحرران الذاكرة نفسها مرتين — التحرير المزدوج (`Double Free`) ثغرة أمنية كلاسيكية — بلا أي كلفة وقت تشغيل، مجرد تتبع ساكن. النقل نفسه رخيص: نسخ كلمات المؤشر والطول والسعة على المكدس فقط، لا بيانات الكومة. الدالة التي تأخذ قيمة مملوكة تستهلكها، وإعادتها تنقل الملكية للمستدعي من جديد.",
      "الأنواع البسيطة على المكدس — أعداد ومنطقي وحروف وصفوف منها — تنفذ سمة `Copy` فتنسخ بتاتها عند الإسناد ويبقى الأصل صالحًا، لأن نسخها رخيص ولا موارد كومة خلفها. الاستنساخ (`Clone`) صريح دائمًا: `a.clone()` يخصص كومة جديدة وينسخ البيانات بكلفة حقيقية تراها في الكود وتراجعها، لا نسخ عميق خفي كما في لغات أخرى. القاعدة الذهبية: انقل افتراضيًا، واستعِر للقراءة كما في الدرس التالي، واستنسخ فقط حين تحتاج نسخة مستقلة فعلًا وبرّر كلفتها. من يستنسخ لإسكات المترجم دون فهم يدفع أداءً ويخفي تصميمًا.",
    ],
    explanationEn: [
      "Ownership rules are three, no fourth: every value in Rust has an owner, there is only one owner at any moment, and when the owner goes out of scope the value is dropped and its resources freed. The owner is usually a variable, the scope a { } block or function body. With these simple rules the compiler knows statically when each value is born and dies, generating deterministic freeing code with no runtime-tracking GC and no manual free to forget or repeat. Everything that later seems strict—borrowing, lifetimes, smart pointers—extends these three rules.",
      "Memory is two regions: the stack, fast and last-in-first-out organized for compile-time-sized values like numbers, tuples, and fixed arrays; and the heap, flexible for variable-size or variable-lifetime values like String and Vec, where the stack stores pointer, length, and capacity and the heap stores actual data. Heap allocation is slower and needs disciplined freeing, exactly what ownership manages: the stack pointer's owner is responsible for freeing heap data at its death, exactly once, deterministically.",
      "Assignment and function passing for owned types is a move, not a copy: let b = a; where a is a String moves heap-data ownership to b and invalidates a, so any later use is a compile error. This prevents two owners freeing the same memory twice—double free, a classic security vulnerability—at zero runtime cost, mere static tracking. The move itself is cheap: copying pointer, length, and capacity words on the stack only, not heap data. A function taking an owned value consumes it, and returning it moves ownership back to the caller.",
      "Simple stack types—numbers, booleans, chars, and tuples of them—implement the Copy trait, so assignment copies their bits and the original stays valid, because copying is cheap with no heap resources behind them. Clone is always explicit: a.clone() allocates new heap and copies data at a real cost you see in code and review, no hidden deep copy as in other languages. The golden rule: move by default, borrow for reading as in the next lesson, and clone only when you truly need an independent copy, justifying its cost. Cloning to silence the compiler without understanding pays performance and hides design.",
    ],
    sections: [
      {
        title: {
          ar: "النقل يبطل الأصل والنسخ يبقيه: الفرق بيدك",
          en: "Move invalidates the original, copy keeps it: the difference in your hands",
        },
        paragraphs: {
          ar: [
            "قارن مصيرين: عدد صحيح يُسند فينسخ ويبقى الأصل صالحًا، وسلسلة `String` تُسند فتنتقل ويبطل الأصل. المترجم يعرف نوع كل قيمة وقاعدته، فيرفض استخدام المنقول قبل أن يعمل البرنامج أصلًا. هذا الرفض المبكر هو ما يحوّل ثغرات تحرير مزدوج واستخدام بعد تحرير من انهيارات إنتاج إلى رسائل ترجمة على جهازك.",
            "الاستنساخ الصريح هو مخرجك حين تحتاج القيمتين فعلًا: `clone()` يصنع نسخة كومة مستقلة بكلفة مرئية. لكن قبل الاستنساخ اسأل: هل أحتاج ملكية ثانية أم مجرد قراءة؟ القراءة استعارة في الدرس التالي بلا أي كلفة، وهي الحل الصحيح في أغلب حالات صراع المبتدئين مع النقل.",
          ],
          en: [
            "Compare two fates: an integer assigned copies and the original stays valid; a String assigned moves and the original is invalidated. The compiler knows each value's type and rule, rejecting use of the moved before the program ever runs. This early rejection turns double-free and use-after-free vulnerabilities from production crashes into compile messages on your machine.",
            "Explicit clone is your exit when you truly need both values: clone() makes an independent heap copy at visible cost. But before cloning ask: do I need a second ownership or merely to read? Reading is borrowing in the next lesson at zero cost, the correct solution in most beginner move fights.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // أنواع Copy: قيم مكدس تتكرر، أصلي يبقى صالحًا\n    let a = 42;\n    let b = a;\n    println!("copy: a={a} b={b} (both valid)");\n\n    // أنواع Move: ملكية heap تنتقل، أصلي يُبطل\n    let s1 = String::from("hello");\n    let s2 = s1; // نقل: s1 لم يعد صالحًا\n    println!("move: s2={s2}");\n    // println!("{s1}"); // خطأ ترجمة: استعارة قيمة منقولة\n\n    // Clone: نسخ عميق صريح، كلاهما صالح، كلفة ظاهرة\n    let s3 = s2.clone();\n    println!("clone: s2={s2} s3={s3} (both valid, heap copied)");\n}',
          explanation: {
            ar: "نسخ المكدس يبقي الأصل، ونقل الكومة يبطله، والاستنساخ الصريح يصنع نسخة مستقلة بكلفة مرئية.",
            en: "Stack copy keeps the original, heap a transfer that invalidates it, and explicit clone makes an independent copy at visible cost.",
          },
          expectedOutput:
            "copy: a=42 b=42 (both valid)\nmove: s2=hello\nclone: s2=hello s3=hello (both valid, heap copied)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النقل رخيص والاستنساخ مكلف",
            en: "Note: move is cheap, clone is expensive",
          },
          body: {
            ar: "النقل ينسخ كلمات مؤشر وطول وسعة على المكدس فقط مهما كبرت بيانات الكومة، بينما الاستنساخ يخصص وينسخ البيانات كلها. لا تخف من النقل في واجهاتك؛ خف من الاستنساخ غير المبرر.",
            en: "A move copies only pointer, length, and capacity words on the stack however large the heap data, while clone allocates and copies all data. Do not fear moves in your APIs; fear unjustified clones.",
          },
        },
      },
      {
        title: {
          ar: "الملكية عبر الدوال: استهلاك وتحويل وإرجاع",
          en: "Ownership across functions: consume, transform, and return",
        },
        paragraphs: {
          ar: [
            "دالة تأخذ `String` تستهلكها: المستدعي يفقدها ما لم تعيدها الدالة. نمط التحويل الكلاسيكي يأخذ ملكية ويعيد قيمة جديدة — أو المعدّلة نفسها — فيتسلسل النقل ذهابًا وإيابًا بلا استنساخ. هذا مناسب حين تستهلك الدالة مدخلها فعلًا أو تحوله، كمحللات تملك نصها وتبني بنية منه.",
            "لكن أغلب الدوال تقرأ فقط، وإجبار المستدعي على التخلي عن قيمته أو استعادتها عبء بلا داعٍ؛ لهذا وُجدت الاستعارة في الدرس التالي. صمم توقيعك بسؤال: هل أستهلك أم أقرأ أم أعدّل في المكان؟ الجواب يحدد `String` أو `&str` أو `&mut String`. الجدول التالي يلخص قرارات الملكية في الواجهات.",
          ],
          en: [
            "A function taking String consumes it: the caller loses it unless the function returns it. The classic transform pattern takes ownership and returns a new—or the modified—value, chaining moves back and forth with no cloning. This suits functions truly consuming or transforming input, like parsers owning their text and building a structure from it.",
            "But most functions only read, and forcing callers to surrender or reclaim their value is needless burden; that is why borrowing exists in the next lesson. Design your signature by asking: do I consume, read, or modify in place? The answer decides String, &str, or &mut String. The table below summarizes ownership decisions in APIs.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn consume(text: String) -> usize {\n    text.len() // نص أُسقط هنا، heap حُرر حتميًا\n}\n\nfn shout(text: String) -> String {\n    text.to_uppercase() // ملكية داخل، ملكية جديدة خارج\n}\n\nfn main() {\n    let title = String::from("ownership");\n    let loud = shout(title); // عنوان نُقل داخل، loud يملك نتيجة\n    println!("loud={loud}");\n    // عنوان غير صالح هنا\n\n    let note = String::from("temporary");\n    let len = consume(note); // ملاحظة مستهلكة\n    println!("consumed length={len}");\n    // ملاحظة غير صالحة هنا\n}',
          explanation: {
            ar: "دوال تستهلك أو تحوّل بنقل الملكية ذهابًا وإيابًا بلا استنساخ، والتحرير حتمي عند نهاية النطاق.",
            en: "Functions consume or transform by moving ownership back and forth with no cloning, and freeing is deterministic at scope end.",
          },
          expectedOutput: "loud=OWNERSHIP\nconsumed length=9",
        },
        table: {
          title: {
            ar: "جدول قرار: ملكية الوسائط في تواقيع الدوال",
            en: "Decision table: parameter ownership in function signatures",
          },
          headers: {
            ar: ["نية الدالة", "التوقيع", "أثره على المستدعي", "مثال"],
            en: ["Function intent", "Signature", "Effect on caller", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة فقط",
                "`&str` / `&T`",
                "يحتفظ بملكيته كاملة",
                "حساب طول أو بحث أو طباعة",
              ],
              cellsEn: [
                "Read only",
                "&str / &T",
                "Keeps full ownership",
                "Length, search, or printing",
              ],
            },
            {
              cellsAr: [
                "تعديل في المكان",
                "`&mut String`",
                "يحتفظ بها معدّلة",
                "إلحاق أو تنظيف أو ترتيب",
              ],
              cellsEn: [
                "Modify in place",
                "&mut String",
                "Keeps it, modified",
                "Append, clean, or sort",
              ],
            },
            {
              cellsAr: [
                "استهلاك أو تحويل",
                "`String`",
                "يفقدها ما لم تُعد",
                "محلل يبني بنية من نصه",
              ],
              cellsEn: [
                "Consume or transform",
                "String",
                "Loses it unless returned",
                "Parser building a structure from its text",
              ],
            },
            {
              cellsAr: [
                "نسخة مستقلة لازمة",
                "`clone()` صريح",
                "يحتفظ بالأصل والنسخة",
                "تخزين نسخة مع تعديل الأصل",
              ],
              cellsEn: [
                "Independent copy needed",
                "Explicit clone()",
                "Keeps original and copy",
                "Storing a copy while modifying the original",
              ],
            },
            {
              cellsAr: [
                "قيم مكدس بسيطة",
                "`i32` / `bool` نسخ",
                "يبقى الأصل صالحًا تلقائيًا",
                "أعداد وأعلام وإحداثيات صغيرة",
              ],
              cellsEn: [
                "Simple stack values",
                "i32 / bool copy",
                "Original stays valid automatically",
                "Numbers, flags, small coordinates",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أخذ ملكية للقراءة فقط عبء على المستدعي",
            en: "Warning: taking ownership merely to read burdens callers",
          },
          body: {
            ar: "دالة تأخذ `String` لتقرأ طولها تجبر كل مستدعي على التخلي أو الاستنساخ. اقرأ باستعارة `&str` واترك الملكية لأصحابها؛ التوقيع الجيد يطلب أقل ما يحتاجه فعلًا.",
            en: "A function taking String to read its length forces every caller to surrender or clone. Read by borrowing &str and leave ownership with its owners; a good signature asks only what it truly needs.",
          },
        },
      },
      {
        title: {
          ar: "النطاق والتحرير الحتمي: موت القيم معلوم",
          en: "Scope and deterministic freeing: value death is known",
        },
        paragraphs: {
          ar: [
            "كل قيمة تموت عند خروج مالكها عن النطاق بترتيب عكسي لإنشائها، وتُستدعى دالة `Drop` لتحرير مواردها — ذاكرة كومة أو مقبض ملف أو قفل. لا جامع يقرر لاحقًا ولا تحرير يدوي تنساه؛ النطاق نفسه عقد الموارد. هذا يجعل توقيت التحرير جزءًا من صحة البرنامج في أنظمة الزمن الحقيقي والمضمنة والملفات والأقفال.",
            "نقل الملكية إلى نطاق أطول عمرًا — إرجاع من دالة أو تخزين في بنية — يطيل حياة القيمة بوعي، والمترجم يتتبع المالك الجديد. هكذا تُبنى برامج كاملة بلا جامع: ملكية واضحة لكل مورد في كل لحظة، وتحرير حتمي معلوم الموضع، وثغرات ذاكرة كلاسيكية مستحيلة في الكود الآمن.",
          ],
          en: [
            "Every value dies when its owner leaves scope in reverse creation order, and Drop runs to free its resources—heap memory, file handle, or lock. No collector deciding later and no manual free to forget; scope itself is the resource contract. This makes freeing timing part of program correctness in real-time, embedded, file, and lock systems.",
            "Moving ownership to a longer-lived scope—returning from a function or storing in a structure—deliberately extends a value's life, and the compiler tracks the new owner. Thus whole programs build with no GC: clear ownership of every resource at every moment, deterministic freeing at known places, and classic memory vulnerabilities impossible in safe code.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'struct Resource {\n    name: &\'static str,\n}\n\nimpl Drop for Resource {\n    fn drop(&mut self) {\n        println!("dropping {}", self.name);\n    }\n}\n\nfn main() {\n    let _first = Resource { name: "first" };\n    {\n        let _second = Resource { name: "second" };\n        println!("inside inner scope");\n    } // ثانٍ أُسقط هنا، حتميًا\n    println!("back in outer scope");\n    let moved = Resource { name: "moved" };\n    let _owner = moved; // ملكية تنتقل، إسقاط يحدث مرة عند نهاية\n    println!("end of main");\n} // أول ومنقول أُسقطا هنا بترتيب عكسي\n',
          explanation: {
            ar: "تحرير حتمي عند خروج النطاق بترتيب عكسي، والنقل لا يكرر التحرير أبدًا؛ مالك واحد يعني موتًا واحدًا.",
            en: "Deterministic freeing at scope exit in reverse order, and moves never duplicate freeing; one owner means one death.",
          },
          expectedOutput:
            "inside inner scope\ndropping second\nback in outer scope\nend of main\ndropping moved\ndropping first",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فكّر بمن يملك قبل أن تكتب",
            en: "Tip: think who owns before you write",
          },
          body: {
            ar: "قبل كتابة دالة اسأل عن كل قيمة: من مالكها؟ ومتى تموت؟ وهل أحتاج ملكية أم قراءة؟ إجابات واضحة تعني كودًا يقبله المترجم من أول مرة غالبًا، وصراعًا أقل بكثير.",
            en: "Before writing a function ask of each value: who owns it? When does it die? Do I need ownership or reading? Clear answers mean code the compiler usually accepts first try, with far less fighting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: استخدام قيمة بعد نقلها وتوقع نسخ خفي",
          en: "Pitfall: using a value after moving it, expecting a hidden copy",
        },
        body: {
          ar: "لا نسخ عميق خفي في `Rust`؛ الإسناد للأنواع المملوكة نقل يبطل الأصل. إن احتجت القيمتين فاستنسخ صراحة أو استعِر للقراءة، واقرأ رسالة المترجم التي تسمي موضع النقل.",
          en: "No hidden deep copy in Rust; assignment of owned types moves and invalidates the original. If you need both values clone explicitly or borrow to read, and read the compiler message naming the move site.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: استنساخ كل شيء لإسكات المترجم",
          en: "Pitfall: cloning everything to silence the compiler",
        },
        body: {
          ar: "الاستنساخ العشوائي يكلف تخصيصات ونسخًا ويخفي تصميم ملكية رديئًا. اسأل أولًا: قراءة؟ استعِر. تحويل؟ انقل وأعد. نسخة مستقلة فعلًا؟ حينها فقط استنسخ وبرّر.",
          en: "Random cloning costs allocations and copies and hides poor ownership design. Ask first: reading? Borrow. Transforming? Move and return. Truly independent copy? Only then clone, justified.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ظن أن الملكية تمنع كل تسريب موارد",
          en: "Security pitfall: assuming ownership prevents every resource leak",
        },
        body: {
          ar: "الملكية تضمن تحريرًا حتميًا عند موت المالك، لكن قيمة مخزنة في بنية تنمو بلا حد — كاش أو قائمة — تبقى حية بملكيتها. حدود الحجم وسياسات الإخلاء مسؤوليتك كما في أي لغة.",
          en: "Ownership guarantees deterministic freeing at owner death, but a value stored in an unboundedly growing structure—cache or list—stays alive by its ownership. Size limits and eviction policies are your responsibility as in any language.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سلسلة تحويلات بنقل الملكية بلا استنساخ",
          en: "Exercise 1: a transformation chain moving ownership without cloning",
        },
        prompt: {
          ar: "اكتب ثلاث دوال تحويل متسلسلة على سلسلة — تنظيف فراغات، أحرف كبيرة، إضافة بادئة — كل منها تأخذ ملكية وتعيدها، ومرّر قيمة عبرها كلها دون أي `clone`، واطبع النتيجة وطولها.",
          en: "Write three chained transformation functions on a string—trim spaces, uppercase, add prefix—each taking and returning ownership, pass a value through all of them with no clone, and print the result and its length.",
        },
        requirements: {
          ar: [
            "لا `clone` إطلاقًا في الحل.",
            "كل دالة توقيعها `String -> String` بوعي بالاستهلاك والتحويل.",
            "الأصل لا يُستخدم بعد أول نقل، والنتيجة النهائية وحدها تُطبع.",
          ],
          en: [
            "No clone at all in the solution.",
            "Each function signed String -> String with deliberate consume-and-transform.",
            "The original is not used after the first move; only the final result prints.",
          ],
        },
        hint: {
          ar: "تسلسل الاستدعاءات متداخلًا أو بمتغيرات وسيطة منقولة؛ كل خطوة مالك جديد وحيد.",
          en: "Chain calls nested or via moved intermediate variables; each step has a single new owner.",
        },
        solution: {
          language: "rust",
          code: 'fn clean(text: String) -> String {\n    text.trim().to_string()\n}\n\nfn shout(text: String) -> String {\n    text.to_uppercase()\n}\n\nfn prefix(text: String) -> String {\n    format!("[{text}]")\n}\n\nfn main() {\n    let raw = String::from("  ownership matters  ");\n    let result = prefix(shout(clean(raw))); // ينتقل عبر سلسلة\n    println!("{result} ({} chars)", result.chars().count());\n    // raw غير صالح هنا: نُقل لـclean\n}',
          explanation: {
            ar: "ملكية تنتقل عبر سلسلة تحويلات بلا استنساخ ولا تحرير مزدوج؛ مالك واحد في كل لحظة.",
            en: "Ownership moves through a transformation chain with no cloning or double free; one owner at every moment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ميّز النسخ والنقل والاستنساخ عمليًا",
          en: "Exercise 2: distinguish copy, move, and clone in practice",
        },
        prompt: {
          ar: "اكتب برنامجًا يثبت بالخرج: عددًا يُنسخ فيبقى أصله، وصفًا من أعداد يُنسخ، وسلسلة تنتقل فيبطل أصلها، وسلسلة تُستنسخ فيبقى الاثنان، مع تعليقات تشرح كلفة كل عملية.",
          en: "Write a program proving by output: a number copies keeping its original, a tuple of numbers copies, a string moves invalidating its original, and a string clones keeping both, with comments explaining each operation's cost.",
        },
        requirements: {
          ar: [
            "أربع حالات مطبوعة بوضوح مع تسمية كل عملية.",
            "تعليق كلفة لكل عملية: بتات مكدس أو كلمات مؤشر أو نسخ كومة كامل.",
            "سطر الاستخدام بعد النقل موجود كتعليق مع سبب رفضه.",
          ],
          en: [
            "Four cases printed clearly labeling each operation.",
            "A cost comment per operation: stack bits, pointer words, or full heap copy.",
            "The use-after-move line present as a comment with its rejection reason.",
          ],
        },
        hint: {
          ar: "الصف من أنواع `Copy` كلها يكون `Copy` بدوره؛ صف فيه `String` ينتقل كله.",
          en: "A tuple of all Copy types is itself Copy; a tuple containing String moves as a whole.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    // Copy: بتات مكدس مكررة، كلفة تافهة\n    let n = 7;\n    let m = n;\n    println!("copy number: n={n} m={m}");\n\n    // tuple Copy: كل عناصر Copy\n    let point = (3, 4);\n    let same = point;\n    println!("copy tuple: point={point:?} same={same:?}");\n\n    // Move: كلمات مؤشر/طول/سعة فقط، بيانات heap بلا لمس\n    let s = String::from("moved");\n    let t = s;\n    println!("move string: t={t}");\n    // println!("{s}"); // مرفوض: استعارة قيمة منقولة\n\n    // Clone: تخصيص heap جديد + نسخ بيانات كامل، كلفة ظاهرة\n    let u = t.clone();\n    println!("clone string: t={t} u={u}");\n}',
          explanation: {
            ar: "أربع عمليات بكلف مختلفة تمامًا، والمترجم يفرض قواعد كل منها ساكنًا بلا كلفة تتبع وقت تشغيل.",
            en: "Four operations with entirely different costs, each rule compiler-enforced statically with no runtime tracking cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قواعد الملكية ثلاث: مالك لكل قيمة، مالك واحد في كل لحظة، تحرير عند خروج المالك عن النطاق.",
      "الإسناد والتمرير للأنواع المملوكة نقل يبطل الأصل ويمنع التحرير المزدوج بلا كلفة وقت تشغيل.",
      "أنواع المكدس البسيطة تنسخ `Copy` فيبقى أصلها، والاستنساخ `Clone` صريح مكلف مرئي.",
      "النقل رخيص كلمات مؤشر فقط، والتحرير حتمي معلوم الموضع بترتيب عكسي للإنشاء.",
      "صمم التوقيع بسؤال الاستهلاك أو القراءة أو التعديل؛ الملكية قرار واجهة لا تفصيل داخلي.",
    ],
    takeawaysEn: [
      "Three ownership rules: an owner per value, one owner at a time, freeing when the owner leaves scope.",
      "Assignment and passing owned types moves and invalidates the original, preventing double free at zero runtime cost.",
      "Simple stack types copy keeping their original, and clone is explicit, costly, and visible.",
      "Moves are cheap pointer words only, and freeing is deterministic at known places in reverse creation order.",
      "Design signatures by the consume/read/modify question; ownership is an interface decision, not an internal detail.",
    ],
    glossary: [
      {
        term: "Ownership",
        definition: {
          ar: "نظام قواعد مالك واحد لكل قيمة وتحرير حتمي عند خروج النطاق، أساس سلامة الذاكرة بلا جامع.",
          en: "The one-owner-per-value rule system with deterministic scope-exit freeing, basis of GC-free memory safety.",
        },
      },
      {
        term: "Move",
        definition: {
          ar: "نقل ملكية قيمة مملوكة إلى مالك جديد وإبطال الأصل، بكلفة كلمات مؤشر على المكدس فقط.",
          en: "Transferring an owned value's ownership to a new owner and invalidating the original, costing only stack pointer words.",
        },
      },
      {
        term: "Copy",
        definition: {
          ar: "سمة أنواع المكدس البسيطة التي تنسخ بتاتها عند الإسناد فيبقى الأصل صالحًا.",
          en: "The trait of simple stack types whose bits copy on assignment, keeping the original valid.",
        },
      },
      {
        term: "Clone",
        definition: {
          ar: "استنساخ صريح يخصص كومة جديدة وينسخ البيانات بكلفة حقيقية مرئية في الكود.",
          en: "Explicit duplication allocating new heap and copying data at a real cost visible in code.",
        },
      },
      {
        term: "Drop",
        definition: {
          ar: "دالة التدمير المستدعاة حتميًا عند موت المالك لتحرير ذاكرة أو ملف أو قفل.",
          en: "The destructor called deterministically at owner death to free memory, file, or lock.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-ownership-move-copy-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
fn main() {
    let a = String::from("sanad");
    let b = a;  // نقل (move): الملكية انتقلت إلى b
    // println!("{a}"); // خطأ ترجمة: a لم تعد مالكة
    println!("b owns: {b}");
    let x = 42;
    let y = x;  // نسخ (copy): الأعداد البسيطة تُنسخ وتبقى صالحة
    println!("x={x} y={y}");
    let c = b.clone();  // نسخ صريح مكلف حين تحتاجه فعلًا
    println!("cloned: {c}");
}
// المخرج المتوقع:
// b owns: sanad
// x=42 y=42
// cloned: sanad`,
    quiz: [
      {
        questionAr:
          "سلسلة `String` أُسندت لمتغير جديد ثم استُخدم الأصل في طباعة. ماذا يحدث؟",
        questionEn:
          "A String is assigned to a new variable then the original is used in printing. What happens?",
        optionsAr: [
          "خطأ ترجمة؛ الإسناد نقل الملكية وأبطل الأصل منعًا لتحرير مزدوج",
          "يعمل؛ السلسلة نُسخت عميقًا خفية عند الإسناد",
          "`panic` وقت التشغيل عند الطباعة",
          "يعمل لكن الأصل يصبح فارغًا",
        ],
        optionsEn: [
          "Compile error; assignment moved ownership and invalidated the original, preventing double free",
          "It works; the string was deep-copied hiddenly on assignment",
          "Panic at runtime on printing",
          "It works but the original becomes empty",
        ],
        answer: 0,
        explanationAr:
          "النقل قاعدة الأنواع المملوكة، والرفض وقت الترجمة يلغي فئة ثغرات كاملة قبل التشغيل.",
        explanationEn:
          "Move is the owned-type rule, and compile-time rejection eliminates a whole vulnerability class before runtime.",
      },
      {
        questionAr:
          "دالة تقرأ طول سلسلة فقط لكن توقيعها يأخذ `String`. ما العيب التصميمي؟",
        questionEn:
          "A function only reads a string's length but its signature takes String. What is the design flaw?",
        optionsAr: [
          "لا عيب؛ أخذ الملكية أسرع دائمًا من الاستعارة",
          "تجبر المستدعين على التخلي عن ملكيتهم أو الاستنساخ لقراءة فقط؛ الصح استعارة `&str`",
          "العيب أنها يجب أن تأخذ `clone` صراحة في التوقيع",
          "العيب أن `String` لا تعرف طولها دون ملكية",
        ],
        optionsEn: [
          "No flaw; taking ownership is always faster than borrowing",
          "It forces callers to surrender ownership or clone merely to read; borrowing &str is correct",
          "The flaw is it should take clone explicitly in the signature",
          "The flaw is String cannot know its length without ownership",
        ],
        answer: 1,
        explanationAr:
          "التوقيع الجيد يطلب أقل ما يحتاج؛ القراءة استعارة والملكية للاستهلاك والتحويل.",
        explanationEn:
          "A good signature asks only what it needs; reading borrows, ownership is for consuming and transforming.",
      },
      {
        questionAr: "متى يحدث الاستنساخ العميق لبيانات الكومة في `Rust`؟",
        questionEn: "When does deep copying of heap data happen in Rust?",
        optionsAr: [
          "عند كل إسناد لمتغير جديد تلقائيًا",
          "عند تمرير قيمة لأي دالة",
          "فقط عند استدعاء `clone()` صراحة، بكلفة مرئية في الكود قابلة للمراجعة",
          "حين يقرر جامع القمامة ضغط الكومة",
        ],
        optionsEn: [
          "Automatically at every assignment to a new variable",
          "When passing a value to any function",
          "Only on explicit clone() call, at a cost visible in code and reviewable",
          "When the garbage collector decides to compact the heap",
        ],
        answer: 2,
        explanationAr:
          "لا نسخ عميق خفي؛ الصراحة تجعل كل كلفة تخصيص قرارًا مرئيًا.",
        explanationEn:
          "No hidden deep copy; explicitness makes every allocation cost a visible decision.",
      },
      {
        questionAr: "قيمة مملوكة خرج مالكها عن النطاق. متى تُحرَّر مواردها؟",
        questionEn:
          "An owned value's owner leaves scope. When are its resources freed?",
        optionsAr: [
          "حين يقرر جامع القمامة في دورته التالية",
          "لا تُحرَّر أبدًا ما لم تستدعِ `free`",
          "عند انتهاء البرنامج كله دفعة واحدة",
          "حتميًا في تلك اللحظة باستدعاء `Drop`، بلا جامع وبلا تحرير يدوي",
        ],
        optionsEn: [
          "When the GC decides in its next cycle",
          "Never unless you call free",
          "All at once when the whole program ends",
          "Deterministically at that moment via Drop, with no GC and no manual free",
        ],
        answer: 3,
        explanationAr:
          "التحرير الحتمي المعلوم الموضع أساس إدارة موارد `Rust` كلها من ذاكرة وملفات وأقفال.",
        explanationEn:
          "Deterministic freeing at known places is the basis of all Rust resource management: memory, files, and locks.",
      },
    ],
  },
  {
    slug: "rust-borrowing-slices",
    titleAr: "الاستعارة والمراجع والشرائح: قرّاء كثيرون أو كاتب واحد",
    titleEn: "Borrowing, references, and slices: many readers or one writer",
    summaryAr:
      "الاستعارة (`Borrowing`) هي النصف الثاني من نظام الملكية: إقراض مرجع لقيمة دون نقل ملكيتها، بقاعدة ذهبية واحدة — قرّاء كثيرون (`&T`) أو كاتب واحد (`&mut T`)، لا الاثنان معًا في اللحظة نفسها. هذه القاعدة البسيطة تمنع سباقات البيانات والمراجع المعلقة وقت الترجمة، وتجعل أغلب الدوال تقرأ أو تعدّل دون استهلاك قيم المستدعي. نتعلم المراجع المشتركة والقابلة للتغيير، وفك المرجع (`Dereferencing`)، والشرائح (`Slices`) كـ`&str` و`&[T]` نوافذ آمنة على بيانات متجاورة، وفصل الاستعارة (`Split Borrowing`)، ولماذا يرفض فاحص الاستعارة أنماطًا تبدو بريئة وكيف تعيد صياغتها اصطلاحيًا.",
    summaryEn:
      "Borrowing is the second half of the ownership system: lending a reference to a value without moving its ownership, under one golden rule—many readers (&T) or one writer (&mut T), never both at the same moment. This simple rule prevents data races and dangling references at compile time and lets most functions read or modify without consuming callers' values. We learn shared and mutable references, dereferencing, slices as &str and &[T] safe windows onto contiguous data, split borrowing, and why the borrow checker rejects seemingly innocent patterns and how to rephrase them idiomatically.",
    duration: "105 دقيقة",
    source: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html",
    prerequisitesAr: [
      "إتمام درس الملكية والنقل والنسخ؛ الاستعارة تبنى عليه مباشرة.",
      "فهم أن أغلب الدوال تقرأ فقط وتحتاج بديلًا عن أخذ الملكية.",
      "معرفة مؤشرات أو مراجع من لغة سابقة تقريبًا؛ سنضبط قواعدها بدقة.",
    ],
    prerequisitesEn: [
      "Completing ownership, move, and copy; borrowing builds directly on it.",
      "Understanding most functions only read and need an alternative to taking ownership.",
      "Rough knowledge of pointers or references from a prior language; we pin down their rules precisely.",
    ],
    objectivesAr: [
      "تطبيق القاعدة الذهبية: قرّاء كثيرون أو كاتب واحد لا الاثنان معًا.",
      "كتابة دوال تستعير للقراءة `&T` وللتعديل `&mut T` دون استهلاك قيم المستدعي.",
      "استخدام الشرائح `&str` و`&[T]` نوافذ آمنة بفحص حدود على بيانات متجاورة.",
      "فهم فك المرجع التلقائي والصريح في الأساليب والمقارنات.",
      "إعادة صياغة أنماط يرفضها فاحص الاستعارة بفصل الاستعارة أو إعادة ترتيب النطاق.",
    ],
    objectivesEn: [
      "Apply the golden rule: many readers or one writer, never both together.",
      "Write functions borrowing to read &T and to modify &mut T without consuming callers' values.",
      "Use slices &str and &[T] as safe bounds-checked windows onto contiguous data.",
      "Understand automatic and explicit dereferencing in methods and comparisons.",
      "Rephrase borrow-checker-rejected patterns via split borrowing or scope reordering.",
    ],
    explanationAr: [
      "المرجع (`Reference`) إقراض مؤقت: `&value` يمنح قراءة دون ملكية، و`&mut value` يمنح تعديلًا حصريًا، والمالك الأصلي يستعيد كامل صلاحيته بعد انتهاء الاستعارة. القاعدة الذهبية التي يفرضها فاحص الاستعارة: في أي لحظة إما مراجع مشتركة كثيرة للقراءة، أو مرجع قابل للتغيير واحد حصري، ولا اجتماع بينهما. هذه القاعدة تلغي سباق البيانات من جذره — قراءة أثناء كتابة أو كتابتان متزامنتان — حتى في خيوط متعددة لاحقًا، وتلغي المراجع المعلقة لأن المرجع لا يعيش أطول من مالكه أبدًا.",
      "انتهاء الاستعارة بآخر استخدام لا بنهاية النطاق المعجمي في `Rust` الحديثة (`Non-Lexical Lifetimes`)، فأنماط كانت تُرفض قديمًا أصبحت مقبولة حين لا تتداخل الاستخدامات فعلًا. فك المرجع (`*ref`) صريح في الحساب والمقارنة، لكن استدعاء الأساليب يفك تلقائيًا (`Auto-deref`) فتكتب `text.len()` على مرجع كما على قيمة. المرجع نفسه لا يكون خاليًا أبدًا؛ الغياب يمثله `Option<&T>` صراحة، فلا إلغاء مرجع خالٍ كما في `C`.",
      "الشريحة (`Slice`) نافذة مستعارة على بيانات متجاورة: `&str` على بايتات نص، و`&[T]` على عناصر مصفوفة أو `Vec`، تحمل مؤشرًا وطولًا وتفحص حدودها عند الفهرسة. دوال تأخذ `&str` تقبل `String` مستعارة ونصًا حرفيًا وشريحة جزئية معًا، فهي التوقيع العام الصحيح لقراءة النصوص. شرائح النص يجب أن تقع على حدود حروف يونيكود وإلا `panic`، لأن تقطيع حرف متعدد البايتات فساد تمثيل. الشريحة لا تملك شيئًا؛ عمرها مقيد بمالك بياناتها يفرضه فاحص الاستعارة.",
      "حين يرفض الفاحص نمطًا بريئًا ظاهريًا — تعديل مجموعة أثناء التجول عليها، أو مرجع لعنصر ثم إلحاق قد يعيد تخصيص الكومة — فهو يمنع خطأ حقيقيًا: إبطال مكرِّر أو مرجع معلق بعد إعادة التخصيص. الحلول اصطلاحية: اجمع التعديلات ثم طبّقها، أو استخدم فهارس ومواضع، أو افصل الاستعارة (`split_at_mut`) لأجزاء غير متداخلة، أو أعد ترتيب النطاق لينتهي مرجع قبل آخر. تعلم قراءة رسائل الفاحص كخريطة إصلاح لا كجدار؛ هي تسمي الاستعارتين المتعارضتين وموضعيهما بدقة.",
    ],
    explanationEn: [
      "A reference is a temporary loan: &value grants reading without ownership, &mut value grants exclusive modification, and the original owner regains full rights after the borrow ends. The golden rule the borrow checker enforces: at any moment either many shared read references, or one exclusive mutable reference, never both together. This rule eliminates data races at the root—reading during writing or two simultaneous writes—even across threads later, and eliminates dangling references because a reference never outlives its owner.",
      "A borrow ends at last use, not lexical scope end, in modern Rust (non-lexical lifetimes), so patterns once rejected are now accepted when uses do not actually overlap. Dereferencing (*ref) is explicit in arithmetic and comparison, but method calls auto-deref so you write text.len() on a reference as on a value. A reference itself is never null; absence is represented explicitly by Option<&T>, so no null dereference as in C.",
      "A slice is a borrowed window onto contiguous data: &str over text bytes, &[T] over array or Vec elements, carrying pointer and length with bounds checking on indexing. Functions taking &str accept a borrowed String, a string literal, and a partial slice alike, making it the correct general signature for reading text. Text slices must fall on Unicode character boundaries or panic, because splitting a multi-byte character corrupts representation. A slice owns nothing; its lifetime is bound to its data's owner, enforced by the borrow checker.",
      "When the checker rejects a seemingly innocent pattern—modifying a collection while iterating it, or referencing an element then pushing which may reallocate the heap—it prevents a real bug: iterator invalidation or a dangling reference after reallocation. Solutions are idiomatic: collect modifications then apply them, use indexes and positions, split borrowing (split_at_mut) for non-overlapping parts, or reorder scope so one borrow ends before another. Learn to read checker messages as a repair map, not a wall; they name both conflicting borrows and their exact locations.",
    ],
    sections: [
      {
        title: {
          ar: "قرّاء كثيرون أو كاتب واحد: القاعدة بيدك",
          en: "Many readers or one writer: the rule in your hands",
        },
        paragraphs: {
          ar: [
            "مرجعان مشتركان يقرآن معًا بلا مشكلة، ومرجع قابل للتغيير يعدّل حصريًا ثم ينتهي فيعود المالك والقرّاء. التعارض فقط عند التداخل الزمني الفعلي للاستخدام، بفضل انتهاء الاستعارة بآخر استخدام. هذا التوازن بين أمان كامل ومرونة عملية هو ما يجعل النظام قابلًا للعيش اليومي لا نظريًا فقط.",
            "دوال القراءة تأخذ `&T` ودوال التعديل `&mut T`، والمستدعي يحتفظ بملكيته في الحالتين. لاحظ أن `&mut` يحتاج متغيرًا معلنًا `mut` أصلًا؛ لا تستعير قابلًا للتغيير من ثابت. التوقيع يعلن النية كاملة: قراءة أم تعديل أم استهلاك، قبل قراءة سطر واحد من الجسم.",
          ],
          en: [
            "Two shared references read together without issue, and a mutable reference modifies exclusively then ends, restoring owner and readers. Conflict occurs only on actual temporal overlap of use, thanks to borrows ending at last use. This balance of full safety and practical flexibility makes the system livable daily, not merely theoretical.",
            "Reading functions take &T and modifying functions &mut T, and the caller keeps ownership in both cases. Note &mut requires a variable declared mut in the first place; you cannot mutably borrow from an immutable. The signature declares full intent: read, modify, or consume, before reading one line of body.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn word_count(text: &str) -> usize {\n    text.split_whitespace().count()\n}\n\nfn append_tag(text: &mut String, tag: &str) {\n    text.push_str(tag);\n}\n\nfn main() {\n    let mut title = String::from("borrowing rules");\n    let first = &title;   // قارئ مشترك\n    let second = &title;  // قارئ مشترك آخر: سليم معًا\n    println!("readers: {first} | {second} ({} words)", word_count(first));\n    // قراء ينتهون عند آخر استخدام أعلاه\n\n    append_tag(&mut title, " [rust]"); // كاتب حصري، قصيرًا\n    println!("after exclusive write: {title}");\n    println!("owner still owns: {} words", word_count(&title));\n}',
          explanation: {
            ar: "قرّاء مشتركون معًا ثم كاتب حصري قصير ثم عودة المالك؛ القاعدة الذهبية بلا استهلاك ولا استنساخ.",
            en: "Shared readers together, then a brief exclusive writer, then the owner returns; the golden rule with no consumption or cloning.",
          },
          expectedOutput:
            "readers: borrowing rules | borrowing rules (2 words)\nafter exclusive write: borrowing rules [rust]\nowner still owns: 3 words",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاستعارة تنتهي بآخر استخدام",
            en: "Note: a borrow ends at last use",
          },
          body: {
            ar: "لا تحتاج كتل نطاق مصطنعة لإنهاء مراجع في `Rust` الحديثة؛ آخر استخدام فعلي هو النهاية. رتّب استخداماتك بحيث ينتهي القرّاء قبل الكاتب وسيقبل الفاحص النمط طبيعيًا.",
            en: "You need no artificial scope blocks to end references in modern Rust; last actual use is the end. Order uses so readers finish before the writer and the checker accepts the pattern naturally.",
          },
        },
      },
      {
        title: {
          ar: "الشرائح: نوافذ آمنة على النصوص والمصفوفات",
          en: "Slices: safe windows onto text and arrays",
        },
        paragraphs: {
          ar: [
            "دالة تأخذ `&str` هي التوقيع العام لقراءة النصوص: تقبل `&String` ونصًا حرفيًا وشريحة جزئية، لأن التحويل الاستعاري (`Deref Coercion`) يحوّل `&String` إلى `&str` تلقائيًا. كذلك `&[T]` يقبل مصفوفة و`Vec` وشريحة منها. اكتب دوالك على الشرائح تكسب عمومية بلا عموميات معقدة.",
            "الشريحة تحمل طولها وتفحص حدودها، فلا تجاوز صامتًا ولا قراءة ذاكرة غريبة. جدول القرار التالي يلخص اختيار نوع الوسيط النصي والمجموعي في الواجهات اليومية.",
          ],
          en: [
            "A function taking &str is the general text-reading signature: it accepts &String, string literals, and partial slices, because deref coercion converts &String to &str automatically. Likewise &[T] accepts arrays, Vec, and slices of them. Write functions over slices and gain generality without complex generics.",
            "A slice carries its length and checks bounds, so no silent overflow or foreign-memory reads. The decision table below summarizes choosing text and collection parameter types in daily APIs.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn first_word(text: &str) -> &str {\n    match text.find(\' \') {\n        Some(index) => &text[..index],\n        None => text,\n    }\n}\n\nfn average(values: &[i32]) -> f64 {\n    values.iter().sum::<i32>() as f64 / values.len() as f64\n}\n\nfn main() {\n    let owned = String::from("hello rust world");\n    println!("first of owned: {}", first_word(&owned));\n    println!("first of literal: {}", first_word("slices are windows"));\n\n    let array = [10, 20, 30, 40];\n    let vec = vec![5, 15, 25];\n    println!("array average: {}", average(&array));\n    println!("vec average: {}", average(&vec));\n    println!("slice average: {}", average(&array[1..3]));\n}',
          explanation: {
            ar: "توقيع شريحة واحد يقبل مملوكًا وحرفيًا وجزئيًا؛ عمومية آمنة بلا ملكية ولا استنساخ.",
            en: "One slice signature accepts owned, literal, and partial; safe generality with no ownership or cloning.",
          },
          expectedOutput:
            "first of owned: hello\nfirst of literal: slices\narray average: 25\nvec average: 15\nslice average: 25",
        },
        table: {
          title: {
            ar: "جدول قرار: نوع الوسيط في واجهات القراءة والتعديل",
            en: "Decision table: parameter type in reading and modifying APIs",
          },
          headers: {
            ar: ["نية الدالة", "التوقيع", "يقبل", "قرارك العملي"],
            en: [
              "Function intent",
              "Signature",
              "Accepts",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "قراءة نص",
                "`&str`",
                "`String` وحرفي وشريحة جزئية",
                "الافتراضي لقراءة النصوص دائمًا",
              ],
              cellsEn: [
                "Reading text",
                "&str",
                "String, literal, partial slice",
                "Always the default for text reading",
              ],
            },
            {
              cellsAr: [
                "قراءة مجموعة",
                "`&[T]`",
                "مصفوفة و`Vec` وشريحة",
                "الافتراضي لقراءة المجموعات",
              ],
              cellsEn: [
                "Reading a collection",
                "&[T]",
                "Array, Vec, slice",
                "Default for collection reading",
              ],
            },
            {
              cellsAr: [
                "تعديل نص في المكان",
                "`&mut String`",
                "سلسلة مملوكة قابلة للتغيير",
                "حين تحتاج نموًا وإلحاقًا فعلًا",
              ],
              cellsEn: [
                "Modifying text in place",
                "&mut String",
                "Owned mutable string",
                "When you truly need growth and appending",
              ],
            },
            {
              cellsAr: [
                "استهلاك وتحويل",
                "`String`",
                "ملكية كاملة تنتقل",
                "محللات وبنّاؤون يملكون مدخلهم",
              ],
              cellsEn: [
                "Consuming and transforming",
                "String",
                "Full ownership moves",
                "Parsers and builders owning their input",
              ],
            },
            {
              cellsAr: [
                "إرجاع جزء من مدخل",
                "`&str` بعمر مرتبط",
                "شريحة من بيانات المستدعي",
                "بلا تخصيص؛ العمر يربطه بالمصدر",
              ],
              cellsEn: [
                "Returning part of input",
                "&str with tied lifetime",
                "Slice of caller's data",
                "No allocation; lifetime ties it to source",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شريحة نص على غير حدود حرف تسبب `panic`",
            en: "Warning: a text slice off a character boundary panics",
          },
          body: {
            ar: "تقطيع `&str` بفهارس بايتات قد يقع وسط حرف يونيكود متعدد البايتات فيسبب `panic` آمنًا. استخدم أساليب نصية واعية بالحروف أو تحقق من الحدود بـ`is_char_boundary`.",
            en: "Slicing &str by byte indexes may land inside a multi-byte Unicode character, causing a safe panic. Use character-aware text methods or check boundaries with is_char_boundary.",
          },
        },
      },
      {
        title: {
          ar: "حين يرفض الفاحص: إبطال مكرِّر وإعادة تخصيص",
          en: "When the checker rejects: iterator invalidation and reallocation",
        },
        paragraphs: {
          ar: [
            "تعديل مجموعة أثناء التجول عليها أو الاحتفاظ بمرجع لعنصر ثم إلحاق قد يعيد تخصيص الكومة نمطان يرفضهما الفاحص لأنهما خطآن حقيقيان في لغات أخرى: مكرِّر مبطل ومرجع معلق على ذاكرة محررة. الرفض هنا حماية من ثغرة، والحل إعادة صياغة لا تجاوز بـ`unsafe`.",
            "الحلول الاصطلاحية: اجمع التعديلات في قائمة ثم طبّقها بعد التجول، أو احتفظ بفهرس وموضع بدل مرجع، أو افصل الاستعارة لأجزاء غير متداخلة بـ`split_at_mut`، أو استنسخ القيمة الصغيرة المقروءة حين يكون ذلك أبسط وكلفته تافهة. كل حل يجعل نية الملكية أوضح من النمط المرفوض نفسه.",
          ],
          en: [
            "Modifying a collection while iterating it, or holding an element reference then pushing which may reallocate the heap, are patterns the checker rejects because they are real bugs in other languages: invalidated iterator and dangling reference to freed memory. Rejection here is vulnerability protection, and the solution is rephrasing, not unsafe bypass.",
            "Idiomatic solutions: collect modifications in a list then apply after iteration, keep an index and position instead of a reference, split borrowing for non-overlapping parts with split_at_mut, or clone the small read value when simpler at trivial cost. Each solution makes ownership intent clearer than the rejected pattern itself.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let mut numbers = vec![1, 2, 3, 4];\n    // اجمع-ثم-طبّق: بلا تعديل أثناء تكرار\n    let additions: Vec<i32> = numbers.iter().map(|n| n * 10).collect();\n    numbers.extend(additions);\n    println!("after collect-then-apply: {numbers:?}");\n\n    // فهرس بدل مرجع عبر push\n    let first_index = 0;\n    numbers.push(99); // قد يعيد تخصيص؛ فهرس يبقى ذا معنى\n    println!("first by index: {}", numbers[first_index]);\n\n    // استعارة مقسمة: نصفان قابلان تعديل غير متداخلين\n    let mut data = [1, 2, 3, 4];\n    let (left, right) = data.split_at_mut(2);\n    left[0] += 100;\n    right[0] += 1000;\n    println!("split halves modified: {data:?}");\n}',
          explanation: {
            ar: "جمع ثم تطبيق وفهرس بدل مرجع وفصل استعارة؛ حلول اصطلاحية لأخطاء حقيقية كان الفاحص يمنعها.",
            en: "Collect-then-apply, index instead of reference, and split borrowing; idiomatic solutions to real bugs the checker was preventing.",
          },
          expectedOutput:
            "after collect-then-apply: [1, 2, 3, 4, 10, 20, 30, 40]\nfirst by index: 1\nsplit halves modified: [101, 2, 1003, 4]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ رسالة الفاحص كخريطة إصلاح",
            en: "Tip: read the checker message as a repair map",
          },
          body: {
            ar: "الرسالة تسمي الاستعارتين المتعارضتين وموضع إنشاء كل منهما وآخر استخدام. اسأل: هل يمكن إنهاء إحداهما أبكر، أو فصل البيانات، أو الاحتفاظ بفهرس؟ غالبًا إعادة ترتيب سطور تحل ما يبدو جدارًا.",
            en: "The message names both conflicting borrows, where each was created, and last use. Ask: can one end earlier, can data split, or can I keep an index? Usually reordering lines solves what looks like a wall.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: مرجع قابل للتغيير وآخر مشترك متداخلان",
          en: "Pitfall: overlapping mutable and shared references",
        },
        body: {
          ar: "كاتب وقارئ معًا هو سباق بيانات مصغر يرفضه الفاحص ولو في خيط واحد، لأن إعادة التخصيص أو التعديل قد تبطل القارئ. أنهِ القرّاء قبل الكاتب بإعادة ترتيب الاستخدامات.",
          en: "A writer and reader together is a miniature data race the checker rejects even in one thread, because reallocation or modification may invalidate the reader. End readers before the writer by reordering uses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تعديل مجموعة أثناء التجول عليها",
          en: "Pitfall: modifying a collection while iterating it",
        },
        body: {
          ar: "الإلحاق أثناء التجول يبطل المكرِّر وقد يعيد تخصيص الكومة. اجمع التعديلات ثم طبّقها، أو تجول على فهارس ومواضع بوعي بالحدود.",
          en: "Pushing during iteration invalidates the iterator and may reallocate the heap. Collect modifications then apply them, or iterate indexes and positions with boundary awareness.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تجاوز الفاحص بـ`unsafe` لإسكاته",
          en: "Security pitfall: bypassing the checker with unsafe to silence it",
        },
        body: {
          ar: "`unsafe` لا يصلح خطأ ملكية بل ينقل مسؤولية إثبات السلامة إليك، وخطأ واحد ثغرة ذاكرة كاملة. أعد صياغة النمط اصطلاحيًا؛ `unsafe` لأدوات منخفضة مثبتة الحاجة فقط في وحدة الإنتاج.",
          en: "unsafe does not fix an ownership bug but transfers safety-proof responsibility to you, and one mistake is a full memory vulnerability. Rephrase idiomatically; unsafe is only for proven-need low-level tools in the production unit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دوال قراءة وتعديل بلا استهلاك",
          en: "Exercise 1: reading and modifying functions without consumption",
        },
        prompt: {
          ar: "اكتب دالة تحسب إحصاءات نص بمرجع مشترك — كلمات وحروف وأطول كلمة — ودالة تنظف نصًا في مكانه بمرجع قابل للتغيير، وطبّقهما على سلسلة واحدة محتفظة بملكيتها طوال الوقت.",
          en: "Write a function computing text statistics by shared reference—words, characters, longest word—and a function cleaning text in place by mutable reference, applying both to one string retaining its ownership throughout.",
        },
        requirements: {
          ar: [
            "دالة الإحصاء تأخذ `&str` وتعيد صفًا بثلاث قيم.",
            "دالة التنظيف تأخذ `&mut String` وتعدّل في المكان.",
            "المالك يُستخدم بعد كل استدعاء إثباتًا لعدم الاستهلاك.",
          ],
          en: [
            "Statistics function takes &str and returns a three-value tuple.",
            "Cleaning function takes &mut String and modifies in place.",
            "Owner is used after each call proving non-consumption.",
          ],
        },
        hint: {
          ar: "أطول كلمة بمكرِّر `split_whitespace` و`max_by_key` على طول الكلمة؛ التنظيف بإعادة إسناد عبر فك المرجع.",
          en: "Longest word via split_whitespace iterator and max_by_key on word length; cleaning by reassigning through dereference.",
        },
        solution: {
          language: "rust",
          code: 'fn stats(text: &str) -> (usize, usize, usize) {\n    let words = text.split_whitespace().count();\n    let chars = text.chars().count();\n    let longest = text\n        .split_whitespace()\n        .map(|w| w.chars().count())\n        .max()\n        .unwrap_or(0);\n    (words, chars, longest)\n}\n\nfn clean(text: &mut String) {\n    *text = text.trim().to_lowercase();\n}\n\nfn main() {\n    let mut title = String::from("  Borrowing Is Sharing Safely  ");\n    let (words, chars, longest) = stats(&title);\n    println!("before: words={words} chars={chars} longest={longest}");\n    clean(&mut title);\n    println!("after clean: [{title}] (owner retained)");\n}',
          explanation: {
            ar: "قراءة مشتركة وتعديل حصري قصير وملكية باقية؛ الاستعارة تلغي الاستهلاك والاستنساخ معًا.",
            en: "Shared reading and brief exclusive modification with ownership retained; borrowing eliminates consumption and cloning together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شرائح آمنة على نصوص ومجموعات",
          en: "Exercise 2: safe slices over text and collections",
        },
        prompt: {
          ar: "اكتب دالة تعيد آخر كلمة من نص كشريحة بلا تخصيص، ودالة تحسب مجموع شريحة أعداد ومتوسطها، وطبّقهما على مملوك وحرفي ومصفوفة و`Vec` وشريحة جزئية.",
          en: "Write a function returning a text's last word as a slice with no allocation, and a function computing a number slice's sum and average, applying them to owned, literal, array, Vec, and partial slice.",
        },
        requirements: {
          ar: [
            "دالة آخر كلمة تعيد `&str` مرتبطًا بمدخلها بلا `String` جديدة.",
            "دالة الأعداد تأخذ `&[i32]` وتقبل كل مصادر المجموعات.",
            "حالة نص بلا فراغات وحالة شريحة فارغة معالجتان بلا `panic`.",
          ],
          en: [
            "Last-word function returns &str tied to its input with no new String.",
            "Number function takes &[i32] accepting all collection sources.",
            "No-space text and empty slice cases handled without panic.",
          ],
        },
        hint: {
          ar: "آخر كلمة بـ`split_whitespace().last()` أو بحث آخر فراغ؛ الشريحة الفارغة متوسطها صفر بشرط صريح.",
          en: "Last word via split_whitespace().last() or last-space search; empty slice average zero by explicit condition.",
        },
        solution: {
          language: "rust",
          code: 'fn last_word(text: &str) -> &str {\n    text.split_whitespace().last().unwrap_or("")\n}\n\nfn sum_average(values: &[i32]) -> (i32, f64) {\n    if values.is_empty() {\n        return (0, 0.0);\n    }\n    let sum: i32 = values.iter().sum();\n    (sum, sum as f64 / values.len() as f64)\n}\n\nfn main() {\n    let owned = String::from("slices are safe windows");\n    println!("last of owned: {}", last_word(&owned));\n    println!("last of literal: {}", last_word("single"));\n    let array = [10, 20, 30];\n    let vec = vec![5, 15];\n    println!("array: {:?}", sum_average(&array));\n    println!("vec: {:?}", sum_average(&vec));\n    println!("partial: {:?}", sum_average(&array[..2]));\n    println!("empty: {:?}", sum_average(&[]));\n}',
          explanation: {
            ar: "شرائح بلا تخصيص وتوقيعات عامة آمنة وحالات حدية معالجة؛ نوافذ مستعارة بفحص حدود.",
            en: "Allocation-free slices, safe general signatures, and handled edge cases; borrowed windows with bounds checking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القاعدة الذهبية: قرّاء كثيرون أو كاتب واحد في اللحظة نفسها، لا الاثنان معًا أبدًا.",
      "الاستعارة إقراض مؤقت ينتهي بآخر استخدام، والمالك يستعيد صلاحيته كاملة بعده.",
      "الشرائح `&str` و`&[T]` نوافذ آمنة بفحص حدود وتوقيعات عامة لقراءة النصوص والمجموعات.",
      "رفض الفاحص يمنع إبطال مكرِّر ومراجع معلقة حقيقية؛ الحل إعادة صياغة لا `unsafe`.",
      "المرجع لا يكون خاليًا أبدًا؛ الغياب `Option<&T>` صريح بلا إلغاء مرجع خالٍ.",
    ],
    takeawaysEn: [
      "The golden rule: many readers or one writer at the same moment, never both together.",
      "Borrowing is a temporary loan ending at last use, after which the owner regains full rights.",
      "Slices &str and &[T] are bounds-checked safe windows and general signatures for reading text and collections.",
      "Checker rejection prevents real iterator invalidation and dangling references; the solution is rephrasing, not unsafe.",
      "A reference is never null; absence is explicit Option<&T> with no null dereference.",
    ],
    glossary: [
      {
        term: "Borrowing",
        definition: {
          ar: "إقراض مرجع لقيمة دون نقل ملكيتها، بقاعدة قرّاء كثيرين أو كاتب واحد.",
          en: "Lending a reference to a value without moving ownership, under many-readers-or-one-writer.",
        },
      },
      {
        term: "Shared Reference &T",
        definition: {
          ar: "مرجع قراءة مشترك يمكن تعدده معًا ما دام لا كاتب متداخلًا.",
          en: "A shared read reference that can multiply together while no writer overlaps.",
        },
      },
      {
        term: "Mutable Reference &mut T",
        definition: {
          ar: "مرجع تعديل حصري وحيد في لحظته، يمنع أي قارئ أو كاتب آخر متداخل.",
          en: "An exclusive modification reference, sole at its moment, excluding any overlapping reader or writer.",
        },
      },
      {
        term: "Slice",
        definition: {
          ar: "نافذة مستعارة مؤشر وطول على بيانات متجاورة بفحص حدود، كـ`&str` و`&[T]`.",
          en: "A borrowed pointer-and-length window onto contiguous bounds-checked data, like &str and &[T].",
        },
      },
      {
        term: "Dangling Reference",
        definition: {
          ar: "مرجع يشير لذاكرة محررة؛ مستحيل في كود `Rust` الآمن بفرض فاحص الاستعارة.",
          en: "A reference pointing to freed memory; impossible in safe Rust by borrow-checker enforcement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-borrowing-slices-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
fn first_word(text: &str) -> &str {  // شريحة مستعارة لا تملك البيانات
    match text.find(' ') {
        Some(index) => &text[..index],
        None => text,
    }
}

fn main() {
    let sentence = String::from("sanad academy teaches");
    let word = first_word(&sentence);  // استعارة للقراءة فقط
    println!("first word: {word}");
    println!("original still owned: {sentence}");
    let mut numbers = vec![1, 2, 3];
    let borrowed = &mut numbers;       // كاتب واحد حصري
    borrowed.push(4);
    println!("numbers: {numbers:?}");
}
// المخرج المتوقع:
// first word: sanad
// original still owned: sanad academy teaches
// numbers: [1, 2, 3, 4]`,
    quiz: [
      {
        questionAr:
          "مرجع مشترك للقراءة ومرجع قابل للتغيير متداخلان زمنيًا على القيمة نفسها. ما حكم الفاحص؟",
        questionEn:
          "A shared read reference and a mutable reference overlap in time on the same value. What is the checker's ruling?",
        optionsAr: [
          "رفض؛ قرّاء كثيرون أو كاتب واحد لا الاثنان معًا، منعًا لسباق بيانات وإبطال مرجع",
          "قبول ما دام خيطًا واحدًا فقط",
          "قبول مع تحذير وقت ترجمة",
          "رفض فقط في بناء الإصدار",
        ],
        optionsEn: [
          "Rejection; many readers or one writer, never both, preventing data races and reference invalidation",
          "Acceptance while single-threaded",
          "Acceptance with a compile warning",
          "Rejection only in release builds",
        ],
        answer: 0,
        explanationAr:
          "القاعدة تطبق حتى في خيط واحد لأن التعديل وإعادة التخصيص قد يبطلان القارئ.",
        explanationEn:
          "The rule applies even single-threaded because modification and reallocation may invalidate the reader.",
      },
      {
        questionAr:
          "دالة قراءة نصوص تأخذ `&String` فلا تقبل نصًا حرفيًا. ما التوقيع الأعم الصحيح؟",
        questionEn:
          "A text-reading function takes &String so it rejects string literals. What is the correct general signature?",
        optionsAr: [
          "`String`؛ الملكية تقبل كل شيء",
          "`&str`؛ يقبل المملوك المستعار والحرفي والشريحة الجزئية بتحويل استعاري تلقائي",
          "`&mut String`؛ التعديل أعم من القراءة",
          "`Box<str>`؛ التخصيص على الكومة أعم",
        ],
        optionsEn: [
          "String; ownership accepts everything",
          "&str; it accepts borrowed owned, literal, and partial slice via automatic deref coercion",
          "&mut String; modification is more general than reading",
          "Box<str>; heap allocation is more general",
        ],
        answer: 1,
        explanationAr:
          "الشريحة هي واجهة قراءة النصوص العامة في `Rust` الاصطلاحية.",
        explanationEn:
          "The slice is idiomatic Rust's general text-reading interface.",
      },
      {
        questionAr:
          "احتفاظ بمرجع لعنصر `Vec` ثم إلحاق عناصر قد يعيد تخصيص الكومة. لماذا يرفض الفاحص؟",
        questionEn:
          "Holding a Vec element reference then pushing elements that may reallocate the heap. Why does the checker reject?",
        optionsAr: [
          "الإلحاق بطيء ويجب تجنبه عمومًا",
          "المراجع لا تعمل مع `Vec` أصلًا",
          "إعادة التخصيص تحرر الذاكرة القديمة فيصبح المرجع معلقًا على ذاكرة محررة؛ الحل فهرس أو إنهاء المرجع أولًا",
          "الفاحص يمنع نمو المجموعات بعد إنشائها",
        ],
        optionsEn: [
          "Pushing is slow and should generally be avoided",
          "References do not work with Vec at all",
          "Reallocation frees old memory making the reference dangle over freed memory; the fix is an index or ending the reference first",
          "The checker forbids collections growing after creation",
        ],
        answer: 2,
        explanationAr:
          "هذا خطأ استخدام بعد تحرير كلاسيكي في `C++` تلغيه الاستعارة وقت الترجمة.",
        explanationEn:
          "This is a classic C++ use-after-free that borrowing eliminates at compile time.",
      },
      {
        questionAr: "متى تنتهي استعارة في `Rust` الحديثة؟",
        questionEn: "When does a borrow end in modern Rust?",
        optionsAr: [
          "بنهاية الكتلة المعجمية دائمًا",
          "حين يقرر جامع القمامة",
          "بعد عدد ثابت من الأسطر",
          "بآخر استخدام فعلي للمرجع، لا بنهاية النطاق المعجمي",
        ],
        optionsEn: [
          "Always at lexical block end",
          "When the garbage collector decides",
          "After a fixed number of lines",
          "At the reference's last actual use, not lexical scope end",
        ],
        answer: 3,
        explanationAr:
          "أعمار غير معجمية (`NLL`) تجعل أنماطًا عملية كثيرة مقبولة بلا كتل مصطنعة.",
        explanationEn:
          "Non-lexical lifetimes make many practical patterns acceptable without artificial blocks.",
      },
    ],
  },
  {
    slug: "rust-unit-1-project",
    titleAr: "مشروع الوحدة الأولى: محلل نصوص سطر أوامر بالملكية والاستعارة",
    titleEn:
      "Unit 1 project: a command-line text analyzer with ownership and borrowing",
    summaryAr:
      "مشروع الوحدة يجمع كل ما تعلمته في أداة حقيقية: محلل نصوص سطر أوامر يقرأ نصًا ويحسب كلماته وحروفه وأسطرته وأكثر كلماته تكرارًا وأطولها، ببنية مكتبة وثنائي رقيق، ودوال تستعير للقراءة وتملك للنتائج، وشرائح بلا استنساخ زائد، واختبارات وحدة. هذا أول منتج كامل في الدورة بمعايير قبول قابلة للقياس: مدخلات حدية معالجة بلا `panic`، وخرج منسق ثابت، وكود يجتاز `clippy` و`fmt`. من يبني هذا المشروع بيديه يكون قد استوعب الملكية والاستعارة عمليًا لا نظريًا، وهو بوابة الوحدة الأولى قبل التعدادات والسمات.",
    summaryEn:
      "The unit project gathers everything learned into a real tool: a command-line text analyzer reading text and computing its words, characters, lines, most frequent and longest words, with library and thin-binary structure, functions borrowing to read and owning results, slices without excess cloning, and unit tests. This is the course's first complete product with measurable acceptance criteria: edge inputs handled without panic, stable formatted output, and code passing clippy and fmt. Whoever builds this project by hand has internalized ownership and borrowing practically, not theoretically, and it is unit one's gate before enums and traits.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html",
    prerequisitesAr: [
      "إتمام دروس الوحدة الأولى الستة: نموذج ذهني وأدوات وأنواع وتحكم وملكية واستعارة.",
      "قدرة على إنشاء مشروع `Cargo` بمكتبة وثنائي وتشغيل اختباراته.",
      "فهم الشرائح `&str` ودوال القراءة المستعيرة بلا استهلاك.",
    ],
    prerequisitesEn: [
      "Completing unit one's six lessons: mental model, toolchain, types, control, ownership, borrowing.",
      "Able to create a Cargo project with library and binary and run its tests.",
      "Understanding &str slices and borrowing read functions without consumption.",
    ],
    objectivesAr: [
      "بناء أداة كاملة ببنية مكتبة منطق وثنائي رقيق لوسائط وعرض.",
      "تصميم واجهات تستعير للقراءة وتملك النتائج بلا استنساخ زائد.",
      "معالجة مدخلات حدية — فارغ وفراغات فقط ويونيكود — بلا `panic`.",
      "كتابة اختبارات وحدة تغطي الحالات الطبيعية والحدية.",
      "اجتياز بوابة الوحدة بمعايير قبول قابلة للقياس و`clippy` و`fmt` نظيفين.",
    ],
    objectivesEn: [
      "Build a complete tool with logic-library and thin binary for arguments and display.",
      "Design interfaces borrowing to read and owning results without excess cloning.",
      "Handle edge inputs—empty, whitespace-only, Unicode—without panic.",
      "Write unit tests covering normal and edge cases.",
      "Pass the unit gate with measurable acceptance criteria and clean clippy and fmt.",
    ],
    explanationAr: [
      "المشروع محلل نصوص: يأخذ نصًا من وسيط سطر أوامر أو نصًا افتراضيًا، ويحسب عدد الكلمات والحروف والأسطر والجمل تقريبًا، وأطول كلمة، وأكثر كلمة تكرارًا مع عددها، ومتوسط طول الكلمة. البنية مكتبة `src/lib.rs` فيها منطق التحليل القابل للاختبار، وثنائي `src/main.rs` رقيق يحلّل الوسائط ويستدعي ويعرض. هذا الفصل هو قالب كل مشاريع الدورة اللاحقة ومشروعها الختامي.",
      "قرارات الملكية هي قلب المشروع التعليمي: دوال التحليل تستعير `&str` فلا تستهلك نص المستدعي ولا تستنسخه، والنتائج بنية `TextStats` مملوكة تعيدها الدالة للمستدعي، وأكثر كلمة تكرارًا سلسلة مملوكة `String` لأنها تعيش بعد انتهاء استعارة النص أو تُبنى منظفة من علامات ترقيم. كل توقيع قرار واعٍ: قراءة استعارة، نتيجة ملكية، ولا `clone` إلا مبررًا. من يبرر كل توقيع بجملة واحدة يكون قد فهم الوحدة.",
      "المدخلات الحدية جزء من القبول لا زينة: نص فارغ يعيد أصفارًا بلا قسمة على صفر، وفراغات فقط كلمات صفر، ويونيكود عربي يحسب حروفًا لا بايتات بـ`chars().count()`، وكلمات بعلامات ترقيم تنظف قبل العد التكراري. لا `unwrap` على مسارات قد تفشل في كود المشروع؛ الغياب يمثله `Option` أو قيم صفرية معلنة. الخرج منسق ثابت الأسطر قابل للمقارنة في اختبارات ومراجعة.",
      "معايير قبول المشروع قابلة للقياس: تحليل نص معلوم يعطي أرقامًا متوقعة موثقة في اختبارات، ومدخلات حدية بلا `panic`، و`cargo test` أخضر، و`cargo clippy` بلا تنبيهات غير مبررة، و`cargo fmt --check` نظيف، و`README` قصير يشرح الاستخدام وقرارات الملكية. بوابة الوحدة اختبارها 60% ككل بوابات المنصة، وشهادة الكورس بعد الوحدات الثلاث ومشروعها الختامي. أكمل المشروع بيديك قبل الانتقال؛ الوحدة الثانية تبني التعدادات والسمات فوق هذا الأساس.",
    ],
    explanationEn: [
      "The project is a text analyzer: it takes text from a command-line argument or a default text, and computes word, character, line, and approximate sentence counts, longest word, most frequent word with its count, and average word length. Structure is a src/lib.rs library with testable analysis logic and a thin src/main.rs binary parsing arguments, calling, and displaying. This split is the template for all later course projects and the capstone.",
      "Ownership decisions are the project's educational heart: analysis functions borrow &str, neither consuming nor cloning the caller's text, results are an owned TextStats structure returned to the caller, and the most frequent word is an owned String because it outlives the text borrow or is built cleaned of punctuation. Every signature is a deliberate decision: reading borrows, results own, and no clone without justification. Whoever justifies each signature in one sentence has understood the unit.",
      "Edge inputs are part of acceptance, not decoration: empty text returns zeros with no division by zero, whitespace-only yields zero words, Arabic Unicode counts characters not bytes via chars().count(), and punctuated words are cleaned before frequency counting. No unwrap on failable paths in project code; absence is Option or declared zero values. Output is stable formatted lines comparable in tests and review.",
      "Project acceptance criteria are measurable: analyzing known text gives expected numbers documented in tests, edge inputs without panic, cargo test green, cargo clippy with no unjustified warnings, cargo fmt --check clean, and a short README explaining usage and ownership decisions. The unit gate exam is 60% like all platform gates, and the course certificate follows the three units and capstone. Complete the project by hand before moving on; unit two builds enums and traits on this foundation.",
    ],
    sections: [
      {
        title: {
          ar: "بنية المشروع وبنية النتائج المملوكة",
          en: "Project structure and the owned results structure",
        },
        paragraphs: {
          ar: [
            "بنية `TextStats` تجمع نتائج التحليل في قيمة مملوكة واحدة تعيدها دالة التحليل، بدل متغيرات متناثرة أو صف غامض. الحقول بأنواع دقيقة: عدّات `usize` ومتوسط `f64` وأكثر كلمة `String` مملوكة وعددها. الدالة تستعير النص وتعيد البنية؛ ملكية النتيجة تنتقل للمستدعي نظيفة.",
            "الثنائي الرقيق يقرأ وسيطًا اختياريًا من `std::env::args` أو يستخدم نصًا افتراضيًا، ويستدعي المكتبة ويطبع تقريرًا منسقًا. لا منطق تحليل في الثنائي؛ اختبار المكتبة يغطي المنطق كله دون تشغيل عملية خارجية.",
          ],
          en: [
            "The TextStats structure gathers analysis results in one owned value returned by the analysis function, instead of scattered variables or an ambiguous tuple. Fields have precise types: usize counts, f64 average, most frequent word as owned String with its count. The function borrows text and returns the structure; result ownership moves cleanly to the caller.",
            "The thin binary reads an optional argument from std::env::args or uses default text, calls the library, and prints a formatted report. No analysis logic in the binary; library tests cover all logic without running an external process.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nstruct TextStats {\n    words: usize,\n    chars: usize,\n    lines: usize,\n    longest_word: String,\n    most_frequent: String,\n    most_frequent_count: usize,\n    average_word_len: f64,\n}\n\nfn analyze(text: &str) -> TextStats {\n    let words: Vec<&str> = text.split_whitespace().collect();\n    let word_count = words.len();\n    let total_word_chars: usize = words.iter().map(|w| w.chars().count()).sum();\n    let longest = words\n        .iter()\n        .max_by_key(|w| w.chars().count())\n        .map(|w| w.to_string())\n        .unwrap_or_default();\n    TextStats {\n        words: word_count,\n        chars: text.chars().count(),\n        lines: text.lines().count(),\n        longest_word: longest,\n        most_frequent: String::new(),\n        most_frequent_count: 0,\n        average_word_len: if word_count == 0 {\n            0.0\n        } else {\n            total_word_chars as f64 / word_count as f64\n        },\n    }\n}\n\nfn main() {\n    let text = "rust ownership and borrowing make rust safe";\n    let stats = analyze(text);\n    println!("words={} chars={} lines={}", stats.words, stats.chars, stats.lines);\n    println!("longest={} average={:.1}", stats.longest_word, stats.average_word_len);\n}',
          explanation: {
            ar: "تحليل مستعار المدخل مملوك النتيجة ببنية واحدة، وحالات فارغة بلا قسمة على صفر.",
            en: "Borrowed-input, owned-result analysis in one structure, with empty cases and no division by zero.",
          },
          expectedOutput:
            "words=7 chars=43 lines=1\nlongest=borrowing average=5.3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النتيجة مملوكة لأنها تعيش بعد الاستعارة",
            en: "Note: the result is owned because it outlives the borrow",
          },
          body: {
            ar: "أطول كلمة وأكثرها تكرارًا `String` مملوكة لا شريحة، لأن التقرير يعيش بعد انتهاء استعارة النص وقد يُنظّف من ترقيم. القاعدة: شريحة لما يبقى داخل عمر المصدر، وملكية لما يخرج عنه.",
            en: "Longest and most frequent words are owned String, not slices, because the report outlives the text borrow and may be punctuation-cleaned. The rule: slice for what stays within source lifetime, ownership for what leaves it.",
          },
        },
      },
      {
        title: {
          ar: "أكثر كلمة تكرارًا وتنظيف الترقيم واليونيكود",
          en: "Most frequent word, punctuation cleaning, and Unicode",
        },
        paragraphs: {
          ar: [
            "عدّ التكرار بخريطة `HashMap` من كلمة منظفة إلى عدد، والتنظيف يزيل ترقيمًا طرفيًا ويوحّد حالة الأحرف، فيُحسب «Rust,» و«rust» كلمة واحدة. هذه لمحة مبكرة عن المجموعات تتعمق في الوحدة الثانية؛ هنا يكفي استخدامها بوعي بملكية مفاتيحها المملوكة.",
            "اليونيكود يفرض حساب الحروف بـ`chars()` لا البايتات بـ`len()`؛ نص عربي طول بايتاته ضعف حروفه تقريبًا. جدول القرار التالي يلخص معايير قبول المشروع وبوابته القابلة للقياس.",
          ],
          en: [
            "Frequency counting uses a HashMap from cleaned word to count, cleaning stripping edge punctuation and unifying case, so 'Rust,' and 'rust' count as one word. This is an early glimpse of collections deepened in unit two; here using it with awareness of its owned keys suffices.",
            "Unicode demands counting characters with chars(), not bytes with len(); Arabic text byte length is roughly double its character count. The decision table below summarizes the project's measurable acceptance criteria and gate.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::collections::HashMap;\n\nfn clean(word: &str) -> String {\n    word.trim_matches(|c: char| !c.is_alphanumeric())\n        .to_lowercase()\n}\n\nfn most_frequent(text: &str) -> (String, usize) {\n    let mut counts: HashMap<String, usize> = HashMap::new();\n    for raw in text.split_whitespace() {\n        let word = clean(raw);\n        if !word.is_empty() {\n            *counts.entry(word).or_insert(0) += 1;\n        }\n    }\n    counts\n        .into_iter()\n        .max_by_key(|(_, count)| *count)\n        .unwrap_or_default()\n}\n\nfn main() {\n    let (word, count) = most_frequent("Rust, rust! ownership and RUST borrowing");\n    println!("most frequent: {word} x{count}");\n    let arabic = "الملكية والاستعارة";\n    println!("arabic chars={} bytes={}", arabic.chars().count(), arabic.len());\n    let (word, count) = most_frequent("");\n    println!("empty text: [{word}] x{count} (no panic)");\n}',
          explanation: {
            ar: "تنظيف ترقيم وحالة قبل عد التكرار، وحروف يونيكود لا بايتات، ومدخل فارغ بلا انهيار.",
            en: "Punctuation and case cleaning before frequency counting, Unicode characters not bytes, and empty input without crashing.",
          },
          expectedOutput:
            "most frequent: rust x3\narabic chars=18 bytes=35\nempty text: [] x0 (no panic)",
        },
        table: {
          title: {
            ar: "جدول قرار: معايير قبول مشروع الوحدة وبوابته",
            en: "Decision table: unit project acceptance criteria and gate",
          },
          headers: {
            ar: ["المعيار", "الدليل القابل للقياس", "العتبة", "قرارك العملي"],
            en: [
              "Criterion",
              "Measurable evidence",
              "Threshold",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "صحة التحليل",
                "اختبارات وحدة بأرقام متوقعة موثقة",
                "كلها خضراء بـ`cargo test`",
                "نص معلوم النتائج قبل أي توسع",
              ],
              cellsEn: [
                "Analysis correctness",
                "Unit tests with documented expected numbers",
                "All green under cargo test",
                "Known-result text before any expansion",
              ],
            },
            {
              cellsAr: [
                "مدخلات حدية",
                "فارغ وفراغات ويونيكود وترقيم",
                "بلا `panic` وبلا قسمة صفر",
                "اختبر الحواف كالمركز تمامًا",
              ],
              cellsEn: [
                "Edge inputs",
                "Empty, whitespace, Unicode, punctuation",
                "No panic, no zero division",
                "Test edges exactly like the center",
              ],
            },
            {
              cellsAr: [
                "قرارات ملكية",
                "تبرير كل توقيع بجملة في `README`",
                "لا `clone` غير مبرر",
                "قراءة استعارة ونتيجة ملكية",
              ],
              cellsEn: [
                "Ownership decisions",
                "Each signature justified in one README sentence",
                "No unjustified clone",
                "Reading borrows, results own",
              ],
            },
            {
              cellsAr: [
                "جودة أدوات",
                "`clippy` و`fmt --check`",
                "نظيفان أو تبرير مكتوب",
                "افرضهما في `CI` من أول مشروع",
              ],
              cellsEn: [
                "Tooling quality",
                "clippy and fmt --check",
                "Clean or written justification",
                "Enforce both in CI from the first project",
              ],
            },
            {
              cellsAr: [
                "بوابة الوحدة",
                "اختبار وحدة المنصة",
                "اجتياز 60% فأكثر",
                "لا تنتقل للوحدة الثانية قبلها",
              ],
              cellsEn: [
                "Unit gate",
                "Platform unit exam",
                "Pass at 60% or more",
                "Do not advance to unit two before it",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: طول البايتات ليس عدد الحروف",
            en: "Warning: byte length is not character count",
          },
          body: {
            ar: "`len()` على نص يعيد بايتات `UTF-8` لا حروفًا؛ نص عربي أو رموز تعبيرية يضلل إحصاءاتك وحدود شرائحك. احسب بـ`chars().count()` واقطع بحدود حروف واعية.",
            en: "len() on text returns UTF-8 bytes, not characters; Arabic text or emoji misleads your statistics and slice bounds. Count with chars().count() and cut at character-aware boundaries.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات وحدة تغطي المركز والحواف",
          en: "Unit tests covering center and edges",
        },
        paragraphs: {
          ar: [
            "اختبارات داخل `src/lib.rs` بقسم `#[cfg(test)]` تتحقق من نص معلوم الأرقام ومدخلات فارغة ويونيكود وتنظيف ترقيم. كل اختبار اسم يصف سلوكًا، وتأكيدات دقيقة لا «يعمل تقريبًا». هذه عادة مهنية من أول مشروع: منطق بلا اختبار ادعاء بلا دليل.",
            "شغّل `cargo test` و`cargo clippy -- -D warnings` و`cargo fmt --check` قبل اعتبار المشروع منتهيًا، ووثّق في `README` الاستخدام وقرارات الملكية ومعايير القبول المحققة. المشروع بوابة وحدة لا تمرين عابر؛ جودته مقياس استيعابك للملكية والاستعارة.",
          ],
          en: [
            "Tests inside src/lib.rs under #[cfg(test)] verify known-number text, empty inputs, Unicode, and punctuation cleaning. Each test name describes behavior, with precise assertions not 'roughly works'. This is a professional habit from the first project: logic without tests is a claim without evidence.",
            "Run cargo test, cargo clippy -- -D warnings, and cargo fmt --check before considering the project done, and document in README the usage, ownership decisions, and met acceptance criteria. The project is a unit gate, not a passing exercise; its quality measures your ownership and borrowing internalization.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn analyze_words(text: &str) -> usize {\n    text.split_whitespace().count()\n}\n\nfn main() {\n    // في مشروع حقيقي هذه تعيش تحت #[cfg(test)] في src/lib.rs\n    // and run with `cargo test`. Here they print as a smoke check.\n    let cases = [\n        ("hello rust world", 3),\n        ("", 0),\n        ("   ", 0),\n        ("الملكية والاستعارة أساس", 3),\n        ("one", 1),\n    ];\n    for (text, expected) in cases {\n        let actual = analyze_words(text);\n        let status = if actual == expected { "PASS" } else { "FAIL" };\n        println!("{status}: [{text}] words={actual} expected={expected}");\n    }\n}',
          explanation: {
            ar: "حالات مركز وحواف ويونيكود بتوقعات دقيقة؛ منطق مختبر لا مدّعى.",
            en: "Center, edge, and Unicode cases with precise expectations; tested logic, not claimed logic.",
          },
          expectedOutput:
            "PASS: [hello rust world] words=3 expected=3\nPASS: [] words=0 expected=0\nPASS: [   ] words=0 expected=0\nPASS: [الملكية والاستعارة أساس] words=3 expected=3\nPASS: [one] words=1 expected=1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب الاختبار قبل التوسع في الميزات",
            en: "Tip: write the test before expanding features",
          },
          body: {
            ar: "كل ميزة جديدة في المحلل تبدأ باختبار يفشل ثم كود ينجحه. ترتيب صغير يحميك من كسر أرقام موثقة أثناء إضافة إحصاءات جديدة، ويجعل بوابة الوحدة تحصيلًا لا مفاجأة.",
            en: "Every new analyzer feature starts with a failing test then code passing it. This small order protects documented numbers while adding statistics and makes the unit gate a formality, not a surprise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: منطق التحليل داخل الثنائي لا المكتبة",
          en: "Pitfall: analysis logic inside the binary, not the library",
        },
        body: {
          ar: "منطق في `main.rs` لا يُختبر ولا يُعاد استخدامه ولا يصلح `WASM` لاحقًا. المكتبة للمنطق والثنائي رقيق للوسائط والعرض من أول مشروع.",
          en: "Logic in main.rs cannot be tested, reused, or later compiled to WASM. Library for logic, thin binary for arguments and display, from the first project.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `unwrap` على مدخلات مستخدم قد تفشل",
          en: "Pitfall: unwrap on user inputs that may fail",
        },
        body: {
          ar: "مدخل فارغ أو غريب يحوّل `unwrap` إلى انهيار أمام المستخدم. عالج الغياب بـ`Option` وقيم صفرية معلنة وخرج واضح، واحصر `unwrap` في مستحيل مثبت.",
          en: "Empty or odd input turns unwrap into a crash before the user. Handle absence with Option, declared zero values, and clear output, confining unwrap to proven impossibilities.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: نص ضخم بلا حدود يستنزف الذاكرة",
          en: "Security pitfall: unbounded huge text exhausting memory",
        },
        body: {
          ar: "قراءة مدخل غير موثوق كاملًا بلا حد حجم قد تستنزف ذاكرة الخدمة. حدّد حجمًا أقصى معلنًا وارفض ما يتجاوزه برسالة واضحة؛ حدود المدخلات سياسة أمنية لا تفصيل.",
          en: "Reading untrusted input fully with no size limit can exhaust service memory. Declare a maximum size and reject beyond it with a clear message; input limits are security policy, not detail.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكمل المحلل بإحصاء الجمل والأسطر",
          en: "Exercise 1: complete the analyzer with sentence and line statistics",
        },
        prompt: {
          ar: "وسّع المحلل بعدّ الأسطر والجمل تقريبًا بعلامات انتهائها، وأضف اختبارات لنص متعدد الأسطر والجمل ونص بلا علامات، مع الحفاظ على توقيعات الاستعارة ونتائج الملكية.",
          en: "Extend the analyzer counting lines and approximate sentences by ending marks, adding tests for multi-line multi-sentence text and mark-less text, preserving borrowing signatures and owned results.",
        },
        requirements: {
          ar: [
            "عدّ الأسطر بـ`lines()` لا بعدّ يدوي لفواصل.",
            "جمل بلا علامات انتهاء تعد جملة واحدة إن وجدت كلمات.",
            "اختبارات جديدة تمر مع القديمة بـ`cargo test`.",
          ],
          en: [
            "Line counting via lines(), not manual separator counting.",
            "Mark-less text counts as one sentence if words exist.",
            "New tests pass with old ones under cargo test.",
          ],
        },
        hint: {
          ar: "الجمل عدّ حروف `.` و`!` و`؟` و`?` في النص؛ صفر علامات مع كلمات يعني جملة واحدة ضمنية.",
          en: "Sentences count '.', '!', '؟', '?' characters in text; zero marks with words means one implicit sentence.",
        },
        solution: {
          language: "rust",
          code: 'fn sentence_count(text: &str) -> usize {\n    let marks = text\n        .chars()\n        .filter(|c| matches!(c, \'.\' | \'!\' | \'?\' | \'؟\'))\n        .count();\n    if marks == 0 && text.split_whitespace().next().is_some() {\n        1\n    } else {\n        marks\n    }\n}\n\nfn main() {\n    let text = "Rust is safe. Ownership matters!\nBorrowing shares?";\n    println!("lines={} sentences={}", text.lines().count(), sentence_count(text));\n    println!("no marks: sentences={}", sentence_count("just some words"));\n    println!("empty: sentences={}", sentence_count(""));\n}',
          explanation: {
            ar: "إحصاء أسطر وجمل بمدخلات حدية معالجة وتوقيعات استعارة محفوظة؛ توسع مختبر لا كسر صامت.",
            en: "Line and sentence statistics with handled edges and preserved borrowing signatures; tested expansion, no silent breakage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقرير منسق وحد حجم مدخل معلن",
          en: "Exercise 2: formatted report and declared input size limit",
        },
        prompt: {
          ar: "اكتب دالة تقرير تنسق إحصاءات المحلل أسطرًا ثابتة، ودالة تحقق ترفض نصًا يتجاوز حد بايتات معلنًا برسالة خطأ واضحة، واختبر الحالتين.",
          en: "Write a report function formatting analyzer statistics as stable lines, and a validation function rejecting text exceeding a declared byte limit with a clear error message, testing both cases.",
        },
        requirements: {
          ar: [
            "تقرير ثابت الصيغة قابل للمقارنة في اختبار نصي.",
            "رفض التجاوز بـ`Result` لا `panic` ولا اقتطاع صامت.",
            "الحد معلن ثابتًا مسمى لا رقمًا سحريًا متناثرًا.",
          ],
          en: [
            "Stable-format report comparable in a textual test.",
            "Overflow rejection via Result, not panic or silent truncation.",
            "Limit declared as a named constant, not a scattered magic number.",
          ],
        },
        hint: {
          ar: "ثابت `MAX_INPUT_BYTES` ودالة `validate` تعيد `Result<(), String>`؛ التقرير بـ`format!` متعدد الأسطر.",
          en: "A MAX_INPUT_BYTES constant and validate returning Result<(), String>; report via multi-line format!.",
        },
        solution: {
          language: "rust",
          code: 'const MAX_INPUT_BYTES: usize = 1_000_000;\n\nfn validate(text: &str) -> Result<(), String> {\n    if text.len() > MAX_INPUT_BYTES {\n        return Err(format!(\n            "input too large: {} bytes (max {MAX_INPUT_BYTES})",\n            text.len()\n        ));\n    }\n    Ok(())\n}\n\nfn report(words: usize, chars: usize, longest: &str) -> String {\n    format!("words: {words}\\nchars: {chars}\\nlongest: {longest}")\n}\n\nfn main() {\n    match validate("a reasonable text") {\n        Ok(()) => println!("input accepted"),\n        Err(e) => println!("rejected: {e}"),\n    }\n    println!("{}", report(7, 43, "ownership"));\n}',
          explanation: {
            ar: "حد مدخل معلن ورفض صريح وتقرير ثابت؛ أمان وجودة قابلان للقياس في بوابة الوحدة.",
            en: "Declared input limit, explicit rejection, and stable report; measurable safety and quality at the unit gate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة محلل نصوص كامل: مكتبة منطق وثنائي رقيق واختبارات ومعايير قبول قابلة للقياس.",
      "قرارات الملكية قلب المشروع: قراءة استعارة ونتيجة ملكية ولا استنساخ غير مبرر.",
      "مدخلات حدية — فارغ ويونيكود وترقيم وحجم ضخم — معالجة بلا `panic` ولا قسمة صفر.",
      "حروف يونيكود بـ`chars()` لا بايتات بـ`len()` في كل إحصاء وحد شريحة.",
      "بوابة الوحدة 60% و`clippy` و`fmt` نظيفان قبل الانتقال للتعدادات والسمات.",
    ],
    takeawaysEn: [
      "The unit project is a complete text analyzer: logic library, thin binary, tests, and measurable acceptance criteria.",
      "Ownership decisions are the project's heart: reading borrows, results own, no unjustified cloning.",
      "Edge inputs—empty, Unicode, punctuation, huge size—handled with no panic or zero division.",
      "Unicode characters via chars(), not bytes via len(), in every statistic and slice bound.",
      "Unit gate at 60% with clean clippy and fmt before advancing to enums and traits.",
    ],
    glossary: [
      {
        term: "TextStats",
        definition: {
          ar: "بنية نتائج تحليل مملوكة تعيدها دالة مستعيرة المدخل، ملكيتها تنتقل للمستدعي.",
          en: "An owned analysis-results structure returned by a borrowed-input function, ownership moving to the caller.",
        },
      },
      {
        term: "Thin Binary",
        definition: {
          ar: "ثنائي رقيق يحلّل الوسائط ويعرض فقط، والمنطق كله في مكتبة قابلة للاختبار وإعادة الاستخدام.",
          en: "A thin binary only parsing arguments and displaying, with all logic in a testable, reusable library.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول قابلة للقياس بدليل — اختبارات وأدوات وحدود — لا انطباعات عامة.",
          en: "Measurable acceptance criteria with evidence—tests, tools, limits—not general impressions.",
        },
      },
      {
        term: "Unit Gate",
        definition: {
          ar: "بوابة وحدة باختبار اجتياز 60% في المنصة قبل الانتقال للوحدة التالية.",
          en: "A unit gate with a 60% platform pass exam before advancing to the next unit.",
        },
      },
      {
        term: "Input Limit",
        definition: {
          ar: "حد حجم مدخل معلن يرفض التجاوز صراحة حماية من استنزاف الموارد.",
          en: "A declared input size limit explicitly rejecting overflow, protecting against resource exhaustion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-unit-1-project-demo.rs — نواة محلل النصوص
// التشغيل: rustc demo.rs -o demo && ./demo
use std::collections::HashMap;

fn main() {
    let text = "rust is safe rust is fast";
    let mut counts: HashMap<&str, u32> = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(word).or_insert(0) += 1;
    }
    let mut pairs: Vec<_> = counts.into_iter().collect();
    pairs.sort();  // ترتيب حتمي للمخرج
    for (word, count) in pairs {
        println!("{word}: {count}");
    }
}
// المخرج المتوقع:
// fast: 1
// is: 2
// rust: 2
// safe: 1`,
    quiz: [
      {
        questionAr: "أين يوضع منطق تحليل النصوص في بنية المشروع الاحترافية؟",
        questionEn:
          "Where does text-analysis logic live in the professional project structure?",
        optionsAr: [
          "في مكتبة `src/lib.rs` قابلة للاختبار، والثنائي رقيق للوسائط والعرض فقط",
          "في `main.rs` كله لأنه نقطة الدخول",
          "في ملف اختبارات منفصل عن الكود",
          "في سكربت بناء خارجي يولّد النتائج",
        ],
        optionsEn: [
          "In a testable src/lib.rs library, with a thin binary only for arguments and display",
          "All in main.rs because it is the entry point",
          "In a test file separate from code",
          "In an external build script generating results",
        ],
        answer: 0,
        explanationAr:
          "فصل المكتبة عن الثنائي قالب كل مشاريع الدورة: اختبار وإعادة استخدام و`WASM` لاحقًا.",
        explanationEn:
          "Library/binary split is every course project's template: testing, reuse, and later WASM.",
      },
      {
        questionAr:
          "نص عربي إحصاء حروفه بـ`len()` أعطى ضعف المتوقع. ما السبب والإصلاح؟",
        questionEn:
          "Arabic text character statistics via len() gave double the expected. What is the cause and fix?",
        optionsAr: [
          "النص العربي يحتاج ترميزًا مختلفًا قبل العد",
          "`len()` يعد بايتات `UTF-8` لا حروفًا؛ الصح `chars().count()`",
          "الحروف العربية تُحسب مزدوجة لغويًا",
          "يجب قسمة النتيجة على اثنين دائمًا",
        ],
        optionsEn: [
          "Arabic text needs different encoding before counting",
          "len() counts UTF-8 bytes, not characters; chars().count() is correct",
          "Arabic letters count double linguistically",
          "The result must always be divided by two",
        ],
        answer: 1,
        explanationAr:
          "يونيكود متعدد البايتات يجعل البايت والحرف مفهومين مختلفين في كل إحصاء وحد.",
        explanationEn:
          "Multi-byte Unicode makes byte and character different concepts in every statistic and bound.",
      },
      {
        questionAr: "مدخل فارغ في المحلل يجب أن يعيد ماذا؟",
        questionEn: "What must empty input return in the analyzer?",
        optionsAr: [
          "خطأ يوقف البرنامج فورًا",
          "قيمًا افتراضية من نص سابق",
          "أصفارًا معلنة بلا قسمة على صفر وبلا `panic`، كحالة حدية مختبرة",
          "`panic` واضحًا ينبه المستخدم",
        ],
        optionsEn: [
          "An error stopping the program immediately",
          "Default values from previous text",
          "Declared zeros with no zero division and no panic, as a tested edge case",
          "A clear panic alerting the user",
        ],
        answer: 2,
        explanationAr:
          "الحواف جزء من معايير القبول؛ أداة تنهار على فارغ ليست منتجًا.",
        explanationEn:
          "Edges are part of acceptance criteria; a tool crashing on empty is not a product.",
      },
      {
        questionAr:
          "أكثر كلمة تكرارًا في بنية النتائج نوعها `String` لا `&str`. لماذا؟",
        questionEn:
          "The most frequent word in the results structure is String, not &str. Why?",
        optionsAr: [
          "لأن `&str` لا يخزن كلمات مفردة",
          "لأن `String` أسرع قراءة من الشريحة",
          "لأن البنى لا تقبل مراجع أصلًا في `Rust`",
          "لأنها تعيش بعد انتهاء استعارة النص وقد تُنظّف من ترقيم، فتحتاج ملكية مستقلة",
        ],
        optionsEn: [
          "Because &str cannot store single words",
          "Because String reads faster than slices",
          "Because structures cannot hold references at all in Rust",
          "Because it outlives the text borrow and may be punctuation-cleaned, needing independent ownership",
        ],
        answer: 3,
        explanationAr:
          "قاعدة العمر: شريحة داخل عمر المصدر وملكية لما يخرج عنه.",
        explanationEn:
          "The lifetime rule: slices within source lifetime, ownership for what leaves it.",
      },
    ],
  },
];
