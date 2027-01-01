import type { CourseLesson } from "@/data/course-types";

export const rustUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "rust-unsafe-performance",
    titleAr: "`unsafe` بوعي وأداء مقاس: قوة منخفضة بمسؤولية إثبات كاملة",
    titleEn:
      "Conscious unsafe and measured performance: low-level power with full proof responsibility",
    summaryAr:
      "`unsafe` في `Rust` بوابة ضيقة لقدرات لا يثبتها مترجم — إلغاء مرجع مؤشر خام، واستدعاء دوال أجنبية `FFI`، وتعديل ثابت قابل تغيير — تنقل مسؤولية إثبات سلامة إليك كاملة داخل كتل صغيرة موثقة خلف واجهات آمنة. أغلب كود إنتاج لا يحتاجها، ومن يحتاجها يغلّفها ويختبرها ويراجعها كحدود أمان. أداء يقاس ببناء إصدار وقياسات مرجعية (`Benchmarks`) وتنميط (`Profiling`) لا حدس، وتحسينات تخصيص ونسخ وتخطيط ذاكرة بوعي. نتعلم حدود `unsafe` المشروعة، و`FFI` آمن التغليف، وقياسًا قبل تحسين، وكلفة تجريدات وتخصيصات حقيقية.",
    summaryEn:
      "unsafe in Rust is a narrow gate to capabilities the compiler cannot prove—dereferencing raw pointers, calling foreign FFI functions, modifying mutable statics—transferring full safety-proof responsibility to you inside small documented blocks behind safe interfaces. Most production code does not need it, and whoever does wraps, tests, and reviews it as a security boundary. Performance is measured with release builds, benchmarks, and profiling, not intuition, with allocation, copying, and memory-layout optimizations deliberately. We learn legitimate unsafe boundaries, safely wrapped FFI, measuring before optimizing, and real abstraction and allocation costs.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch19-01-unsafe-rust.html",
    prerequisitesAr: [
      "إتمام دروس إنتاج سابقة؛ `unsafe` استثناء فوق أساس آمن متمكن.",
      "فهم مؤشرات وملكية واستعارة؛ `unsafe` يعلق فحوصها بمسؤوليتك.",
      "معرفة قياس أداء تقريبية؛ سنفرض بناء إصدار وقياسًا مرجعيًا.",
    ],
    prerequisitesEn: [
      "Completing prior production lessons; unsafe is an exception atop a mastered safe foundation.",
      "Understanding pointers, ownership, and borrowing; unsafe suspends their checks under your responsibility.",
      "Rough performance-measurement knowledge; we enforce release builds and benchmarking.",
    ],
    objectivesAr: [
      "تمييز قدرات `unsafe` الخمس وحدودها وما لا يعطّل من فحوص مترجم.",
      "تغليف `unsafe` صغير موثق خلف واجهة آمنة بثوابت مثبتة واختبارات.",
      "استدعاء `FFI` أجنبي بتغليف آمن وملكية وحدود سلاسل ومؤشرات منضبطة.",
      "قياس أداء ببناء إصدار وقياسات مرجعية وتنميط قبل أي تحسين.",
      "تحسين تخصيص ونسخ وتخطيط ذاكرة بوعي كلفة ودليل قياس.",
    ],
    objectivesEn: [
      "Distinguish unsafe's five capabilities and limits and what compiler checks it does not disable.",
      "Wrap small documented unsafe behind a safe interface with proven invariants and tests.",
      "Call foreign FFI with safe wrapping and disciplined ownership, string, and pointer boundaries.",
      "Measure performance with release builds, benchmarks, and profiling before any optimization.",
      "Optimize allocation, copying, and memory layout with cost awareness and measurement evidence.",
    ],
    explanationAr: [
      "`unsafe` لا يعطّل مترجمًا كاملًا؛ يفتح خمس قدرات فقط: إلغاء مرجع مؤشر خام، واستدعاء دالة أو أسلوب `unsafe`، والوصول لثابت قابل تغيير أو تعديله، وتنفيذ سمة `unsafe`، والوصول لحقول اتحاد (`Union`). فحوص أنواع واستعارة باقية حولها. داخل كتلة `unsafe` أنت تثبت ثوابت سلامة ذاكرة كان مترجم يثبتها: مؤشر صالح ومحاذى وغير معلق، وبيانات مهيأة، ولا سباق. خطأ واحد سلوك غير معرف (`Undefined Behavior`) قد يفسد أي شيء بلا إنذار.",
      "نمط مشروع: كتلة `unsafe` أصغر ما يمكن خلف واجهة آمنة تفرض ثوابت قبل دخولها، وتعليق سلامة (`SAFETY`) يشرح إثبات كل ثابت، واختبارات حدود ومراجعة مركزة. مكتبات قياسية نفسها `unsafe` داخليًا خلف واجهات آمنة كقوائم وسلاسل وقنوات. لا تستخدمه لإسكات فاحص استعارة أو تسريع حدسي؛ بدائل آمنة وساحات فهارس ومؤشرات ذكية تحل أغلب حاجات. كل `unsafe` دين أمان يراجع ويقلل ويوثق.",
      "واجهة دوال أجنبية (`FFI`) استدعاء مكتبات `C` ونظام تشغيل بمؤشرات وسلاسل منتهية بصفر وملكية موارد عبر حدود لغة. تغليف آمن يحوّل سلاسل `Rust` لتمثيل أجنبي، ويتحقق قيم إرجاع وأخطاء، ويحرر موارد أجنبية بمالك `Drop`، ولا يمرر مراجع تعيش أقصر من استدعاء. حدود `FFI` حدود أمان وذاكرة كاملة؛ اختبر فشلًا وحدودًا وراجع توقيعات أجنبية بدقة أنواع ومحاذاة واتفاقية استدعاء.",
      "أداء يقاس لا يحدس: بناء إصدار `--release` دائمًا، وقياس مرجعي (`Criterion`) بتكرار وإحصاء، وتنميط (`Profiling`) بأدوات نظام لتحديد بقع ساخنة فعلية قبل تحسين. تحسينات شائعة بدليل: إلغاء تخصيصات حلقات وإعادة استخدام مخازن، وحجز سعات، وتجنب استنساخ، وتخطيط بيانات متجاور ودود مخبأ، وتضمين دوال ساخنة. تجريدات صفرية كلفة غالبًا، وكلفة حقيقية تخصيص ونسخ وإرسال ديناميكي وقفل وتنازع. تحسين بلا قياس قبل وبعد خرافة قد تبطئ وتقبح.",
    ],
    explanationEn: [
      "unsafe does not disable the whole compiler; it opens only five capabilities: dereferencing a raw pointer, calling an unsafe function or method, accessing or modifying a mutable static, implementing an unsafe trait, and accessing union fields. Type and borrow checks remain around them. Inside an unsafe block you prove memory-safety invariants the compiler used to prove: pointer valid, aligned, and non-dangling, data initialized, and no races. One mistake is undefined behavior potentially corrupting anything without warning.",
      "The legitimate pattern: the smallest possible unsafe block behind a safe interface enforcing invariants before entry, a SAFETY comment explaining each invariant's proof, boundary tests, and focused review. The standard library itself is unsafe internally behind safe interfaces like lists, strings, and channels. Do not use it to silence the borrow checker or for intuitive speedup; safe alternatives, index arenas, and smart pointers solve most needs. Every unsafe is a security debt to review, minimize, and document.",
      "Foreign function interface (FFI) calls C libraries and operating systems with pointers, null-terminated strings, and resource ownership across language boundaries. Safe wrapping converts Rust strings to foreign representation, checks return values and errors, frees foreign resources with a Drop owner, and never passes references living shorter than the call. FFI boundaries are full security and memory boundaries; test failure and edges and review foreign signatures precisely for types, alignment, and calling convention.",
      "Performance is measured, not intuited: always release builds, Criterion benchmarking with repetition and statistics, and system profiling tools locating actual hot spots before optimizing. Common evidence-based optimizations: eliminating loop allocations and reusing buffers, reserving capacities, avoiding clones, cache-friendly contiguous data layout, and inlining hot functions. Abstractions are usually zero-cost; real cost is allocation, copying, dynamic dispatch, locking, and contention. Optimization without before/after measurement is superstition that may slow and uglify.",
    ],
    sections: [
      {
        title: {
          ar: "كتلة `unsafe` صغيرة موثقة خلف واجهة آمنة",
          en: "A small documented unsafe block behind a safe interface",
        },
        paragraphs: {
          ar: [
            "فصل شريحة لجزأين بمؤشر خام داخل واجهة آمنة تتحقق حدودًا قبل دخول `unsafe` وتعليق سلامة يثبت عدم تداخل وصلاحية. مستدعي آمن لا يرى مؤشرات ولا يستطيع كسر ثوابت بمدخل صالح النوع. هذا نمط مكتبة قياسية مصغر.",
            "أغلب كودك بلا `unsafe` إطلاقًا؛ وجوده في مراجعة سؤال إثبات وبديل آمن واختبار حدود، لا مرور عادي.",
          ],
          en: [
            "Splitting a slice in two by raw pointer inside a safe interface validating bounds before entering unsafe, with a safety comment proving non-overlap and validity. A safe caller sees no pointers and cannot break invariants with type-valid input. This is the standard-library pattern in miniature.",
            "Most of your code has no unsafe at all; its presence in review is a proof, safe-alternative, and boundary-test question, not ordinary passage.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn split_at_mut_safe(values: &mut [i32], index: usize) -> (&mut [i32], &mut [i32]) {\n    assert!(index <= values.len(), "split index out of bounds");\n    let ptr = values.as_mut_ptr();\n    let len = values.len();\n    // أمان: فهرس موثّق <= len أعلاه؛ شريحتان\n    // أجزاء غير متداخلة من تخصيص صالح واحد، وكلاهما\n    // عمران مربوطان باستعارة مدخل.\n    unsafe {\n        (\n            std::slice::from_raw_parts_mut(ptr, index),\n            std::slice::from_raw_parts_mut(ptr.add(index), len - index),\n        )\n    }\n}\n\nfn main() {\n    let mut values = [1, 2, 3, 4];\n    let (left, right) = split_at_mut_safe(&mut values, 2);\n    left[0] += 100;\n    right[0] += 1000;\n    println!("split modified: {values:?}");\n}',
          explanation: {
            ar: "واجهة آمنة تتحقق حدودًا وكتلة صغيرة موثقة سلامة؛ قوة منخفضة بمسؤولية إثبات معلنة.",
            en: "A safe interface validating bounds and a small safety-documented block; low-level power with declared proof responsibility.",
          },
          expectedOutput: "split modified: [101, 2, 1003, 4]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سلوك غير معرف لا يعني انهيارًا نظيفًا",
            en: "Warning: undefined behavior does not mean a clean crash",
          },
          body: {
            ar: "خطأ `unsafe` قد يفسد ذاكرة صامتًا أو يفتح ثغرة أو يعمل اليوم وينهار بمترجم غدًا. إثبات ثوابت واختبار حدود ومراجعة مركزة شروط قبول أي كتلة.",
            en: "An unsafe mistake may silently corrupt memory, open a vulnerability, or work today and crash with tomorrow's compiler. Invariant proof, boundary tests, and focused review are acceptance conditions for any block.",
          },
        },
      },
      {
        title: {
          ar: "قياس قبل تحسين: إصدار ومرجعي وتنميط",
          en: "Measure before optimizing: release, benchmark, profile",
        },
        paragraphs: {
          ar: [
            "قياس زمن عملية ببناء إصدار وتكرار ووسيط إحصائي، وتحديد بقعة ساخنة بتنميط قبل لمس كود. تحسين تخصيص بحجز سعة وإعادة مخزن يقاس قبل وبعد بدليل أرقام. حدس أداء بلا قياس يضيع وقتًا في أماكن باردة.",
            "جدول قرار تحسين بكلفة ودليل يرتب تخصيصًا ونسخًا وإرسالًا وقفلًا وتخطيطًا.",
          ],
          en: [
            "Timing an operation with release build, repetition, and statistical median, locating the hot spot by profiling before touching code. Allocation optimization by reserving capacity and reusing buffers is measured before and after with numeric evidence. Performance intuition without measurement wastes time in cold places.",
            "An optimization decision table by cost and evidence orders allocation, copying, dispatch, locking, and layout.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::time::Instant;\n\nfn build_with_capacity(count: usize) -> Vec<i64> {\n    let mut values = Vec::with_capacity(count);\n    for n in 0..count {\n        values.push(n as i64 * 2);\n    }\n    values\n}\n\nfn main() {\n    // قس بوضع إصدار: cargo run --release\n    let start = Instant::now();\n    let mut checksum = 0i64;\n    for _ in 0..100 {\n        let values = build_with_capacity(10_000);\n        checksum += values.iter().sum::<i64>();\n    }\n    println!("checksum={checksum} elapsed={:?}", start.elapsed());\n    println!("measure release, benchmark repeatedly, profile hot spots");\n    println!("optimize allocation/copy/dispatch/lock only with evidence");\n}',
          explanation: {
            ar: "قياس إصدار متكرر وحجز سعة واعٍ؛ تحسين بدليل أرقام لا حدس أماكن باردة.",
            en: "Repeated release measurement and aware capacity reservation; optimization by numeric evidence, not cold-place intuition.",
          },
          expectedOutput:
            "checksum=9999000000 elapsed=<varies by machine, release mode>",
        },
        table: {
          title: {
            ar: "جدول قرار: تحسين أداء بدليل كلفة",
            en: "Decision table: performance optimization by cost evidence",
          },
          headers: {
            ar: ["كلفة مشتبهة", "دليل قياس", "تحسين نموذجي", "قرارك العملي"],
            en: [
              "Suspected cost",
              "Measurement evidence",
              "Typical optimization",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تخصيصات حلقات",
                "تنميط تخصيص وبقعة ساخنة",
                "حجز سعة وإعادة مخازن",
                "ألغِ تخصيصًا قبل خوارزمية",
              ],
              cellsEn: [
                "Loop allocations",
                "Allocation profiling, hot spot",
                "Reserve capacity, reuse buffers",
                "Eliminate allocation before algorithm",
              ],
            },
            {
              cellsAr: [
                "استنساخ بيانات كبيرة",
                "قياس نسخ وذاكرة",
                "مراجع وشرائح ونقل ملكية",
                "استنسخ نتيجة نهائية فقط",
              ],
              cellsEn: [
                "Large data cloning",
                "Copy and memory measurement",
                "References, slices, ownership moves",
                "Clone only the final result",
              ],
            },
            {
              cellsAr: [
                "إرسال ديناميكي ساخن",
                "تنميط استدعاءات غير مباشرة",
                "عمومية ثابتة حيث تجانس",
                "ديناميكية لعدم تجانس فعلي فقط",
              ],
              cellsEn: [
                "Hot dynamic dispatch",
                "Indirect-call profiling",
                "Static generics where homogeneous",
                "Dynamic only for true heterogeneity",
              ],
            },
            {
              cellsAr: [
                "تنازع قفل",
                "زمن انتظار قفل مقاس",
                "تقسيم حالة أو رسائل أو تجميع محلي",
                "قلّل حالة مشتركة أولًا",
              ],
              cellsEn: [
                "Lock contention",
                "Measured lock wait time",
                "Shard state, messages, or local accumulation",
                "Shrink shared state first",
              ],
            },
            {
              cellsAr: [
                "تخطيط ذاكرة مبعثر",
                "إخفاقات مخبأ بتنميط نظام",
                "بيانات متجاورة وساحات فهارس",
                "تجاور قبل مؤشرات متشابكة",
              ],
              cellsEn: [
                "Scattered memory layout",
                "Cache misses by system profiling",
                "Contiguous data and index arenas",
                "Contiguity before tangled pointers",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قياس تطوير بلا تحسين كذب أدائي",
            en: "Note: unoptimized development measurement is performance falsehood",
          },
          body: {
            ar: "كل قرار تحسين ببناء `--release` وقياس متكرر وسيط؛ أرقام تطوير تضلل ترتيب بقع ساخنة وحجم مكاسب جذريًا.",
            en: "Every optimization decision uses --release builds and repeated median measurement; development numbers radically mislead hot-spot order and gain size.",
          },
        },
      },
      {
        title: {
          ar: "حدود `FFI` آمنة التغليف وملكية موارد أجنبية",
          en: "Safely wrapped FFI boundaries and foreign resource ownership",
        },
        paragraphs: {
          ar: [
            "استدعاء دالة `C` رياضية قياسية عبر `FFI` داخل واجهة آمنة بأنواع مطابقة وبلا مؤشرات معلقة. موارد أجنبية أعقد تلف بمالك `Drop` يحرر عند موت، وسلاسل تحول لتمثيل منتهٍ بصفر بتحقق فشل. حدود لغة حدود أمان كاملة تراجع توقيعًا وملكية وأخطاء.",
            "لا تمرر مرجع `Rust` يعيش أقصر من استدعاء أجنبي يحتفظ به، ولا تقبل مؤشرًا أجنبيًا بلا تحقق خلو وحدود قبل تحويله مرجعًا آمنًا.",
          ],
          en: [
            "Calling a standard C math function via FFI inside a safe interface with matching types and no dangling pointers. More complex foreign resources wrap in a Drop owner freeing at death, and strings convert to null-terminated representation with failure checking. A language boundary is a full security boundary reviewed for signature, ownership, and errors.",
            "Never pass a Rust reference living shorter than a foreign call retaining it, and never accept a foreign pointer without null and bounds checking before converting it to a safe reference.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// FFI لدالة رياضيات مكتبة C قياسية، مغلفة بأمان.\n// على Linux هذا يرتبط بـlibm عبر بيئة تشغيل C.\nextern "C" {\n    fn sqrt(x: f64) -> f64;\n}\n\nfn safe_sqrt(x: f64) -> Result<f64, String> {\n    if x < 0.0 {\n        return Err("square root of negative".into());\n    }\n    // أمان: sqrt دالة رياضيات C نقية تأخذ وتعيد\n    // f64 بقيمة؛ بلا مؤشرات أو ملكية أو مراجع محتجزة.\n    Ok(unsafe { sqrt(x) })\n}\n\nfn main() {\n    println!("sqrt(144) = {:?}", safe_sqrt(144.0));\n    println!("sqrt(-1) = {:?}", safe_sqrt(-1.0));\n}',
          explanation: {
            ar: "حد أجنبي مغلف آمنًا بتحقق مجال وتعليق سلامة؛ قوة `FFI` بمسؤولية حدود كاملة.",
            en: "A foreign boundary safely wrapped with domain checking and safety comment; FFI power with full boundary responsibility.",
          },
          expectedOutput:
            'sqrt(144) = Ok(12.0)\nsqrt(-1) = Err("square root of negative")',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابحث بديلًا آمنًا قبل أي `unsafe`",
            en: "Tip: search for a safe alternative before any unsafe",
          },
          body: {
            ar: "مكتبة قياسية وساحات فهارس ومؤشرات ذكية وإعادة تصميم ملكية تحل أغلب حاجات. `unsafe` آخر ملاذ مثبت الحاجة لا أول اختصار صراع مترجم.",
            en: "Standard library, index arenas, smart pointers, and ownership redesign solve most needs. unsafe is a proven-need last resort, not a first compiler-fight shortcut.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `unsafe` لإسكات فاحص استعارة",
          en: "Pitfall: unsafe to silence the borrow checker",
        },
        body: {
          ar: "تجاوز فحص بلا إثبات ثوابت ينقل خطأ ملكية لثغرة ذاكرة صامتة. أعد تصميم ملكية أو ساحة فهارس أو مؤشرًا ذكيًا آمنًا أولًا.",
          en: "Bypassing checks without invariant proof turns an ownership bug into a silent memory vulnerability. Redesign ownership, index arena, or safe smart pointer first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تحسين حدسي بلا قياس إصدار وتنميط",
          en: "Pitfall: intuitive optimization without release measurement and profiling",
        },
        body: {
          ar: "تعقيد كود في أماكن باردة قد يبطئ ويقبح بلا مكسب. قس ونمّط وحدد بقعة ساخنة ثم حسّن وقارن قبل وبعد.",
          en: "Complicating code in cold places may slow and uglify without gain. Measure, profile, locate the hot spot, then optimize and compare before/after.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مؤشر أجنبي بلا تحقق خلو وحدود",
          en: "Security pitfall: a foreign pointer without null and bounds checking",
        },
        body: {
          ar: "تحويل مؤشر `FFI` لمرجع آمن بلا تحقق يفتح قراءة ذاكرة غريبة وانهيارًا وثغرة. تحقق خلو وطول ومحاذاة وملكية قبل أي تحويل.",
          en: "Converting an FFI pointer to a safe reference without checking opens foreign-memory reading, crashes, and vulnerabilities. Check null, length, alignment, and ownership before any conversion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تغليف آمن لعملية مؤشرات بتعليق سلامة واختبارات حدود",
          en: "Exercise 1: safe wrapping of a pointer operation with safety comment and boundary tests",
        },
        prompt: {
          ar: "اكتب واجهة آمنة تفصل شريحة أو تبدل عنصرين بمؤشرات داخلية صغيرة موثقة، واختبر حدودًا فارغة وطرفية وخارج نطاق برفض آمن.",
          en: "Write a safe interface splitting a slice or swapping two elements with small documented internal pointers, testing empty, edge, and out-of-range boundaries with safe rejection.",
        },
        requirements: {
          ar: [
            "تحقق حدود كامل قبل دخول أي كتلة `unsafe`.",
            "تعليق سلامة يثبت كل ثابت مؤشر وعدم تداخل.",
            "بديل آمن مذكور ولماذا لم يكفِ أو استخدم فعلًا.",
          ],
          en: [
            "Complete bounds validation before entering any unsafe block.",
            "Safety comment proving every pointer invariant and non-overlap.",
            "Safe alternative mentioned and why it did not suffice or was actually used.",
          ],
        },
        hint: {
          ar: "بديل آمن `split_at_mut` قياسي موجود؛ تمرين تعليمي يوضح تغليفه لا استبداله إنتاجيًا بلا سبب.",
          en: "A safe standard split_at_mut exists; the teaching exercise illustrates its wrapping, not replacing it in production without reason.",
        },
        solution: {
          language: "rust",
          code: 'fn swap_safe(values: &mut [i32], a: usize, b: usize) -> Result<(), String> {\n    if a >= values.len() || b >= values.len() {\n        return Err("index out of bounds".into());\n    }\n    if a == b {\n        return Ok(());\n    }\n    // بديل آمن موجود (values.swap(a, b))؛ نسخة تعليم\n    // هذه تعرض نمط مؤشر مغلف خلف APIs كهذه.\n    let ptr = values.as_mut_ptr();\n    // أمان: كلا فهرسين موثّقان داخل حدود ومميزان أعلاه؛\n    // مؤشرات صالحة ومحاذاة وعناصر غير متداخلة\n    // من تخصيص حي واحد مستعار قابل تعديل لهذا استدعاء.\n    unsafe {\n        let value_a = *ptr.add(a);\n        *ptr.add(a) = *ptr.add(b);\n        *ptr.add(b) = value_a;\n    }\n    Ok(())\n}\n\nfn main() {\n    let mut values = [1, 2, 3, 4];\n    println!("swap ok: {:?}", swap_safe(&mut values, 0, 3));\n    println!("values: {values:?}");\n    println!("swap out of range: {:?}", swap_safe(&mut values, 0, 99));\n    println!("swap same: {:?}", swap_safe(&mut values, 1, 1));\n}',
          explanation: {
            ar: "حدود متحقق وتعليق إثبات وبديل آمن معلن؛ `unsafe` تعليمي مغلف لا اختصار إنتاجي.",
            en: "Validated bounds, proof comment, and declared safe alternative; wrapped teaching unsafe, not a production shortcut.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قياس تحسين تخصيص قبل وبعد ببناء إصدار",
          en: "Exercise 2: measuring allocation optimization before and after in release build",
        },
        prompt: {
          ar: "قارن بناء قائمة بلا حجز سعة وبحجزها وبإعادة مخزن في حلقة، بقياس متكرر وسيط ببناء إصدار، وسجل أرقامًا واستنتاجًا بلا تعميم خارج جهازك.",
          en: "Compare building a list without capacity reservation, with reservation, and with buffer reuse in a loop, by repeated median measurement in release build, recording numbers and a conclusion without generalizing beyond your machine.",
        },
        requirements: {
          ar: [
            "قياس ببناء إصدار صراحة وتكرارات متعددة لا تشغيل واحد.",
            "نتائج حسابية متطابقة بين طرق تحقق صحة قبل سرعة.",
            "استنتاج مقيد بجهاز وبيانات قياس لا قانون عام.",
          ],
          en: [
            "Explicit release-build measurement with multiple repetitions, not one run.",
            "Identical computational results across methods verifying correctness before speed.",
            "Conclusion bounded by measurement machine and data, not a universal law.",
          ],
        },
        hint: {
          ar: "وسيط تكرارات يقلل ضجيج نظام؛ مجموع تحقق يمنع تحسينًا يحذف عملًا صامتًا.",
          en: "Repetition median reduces system noise; a checksum prevents optimization silently deleting work.",
        },
        solution: {
          language: "rust",
          code: 'use std::time::Instant;\n\nfn median(mut times: Vec<u128>) -> u128 {\n    times.sort_unstable();\n    times[times.len() / 2]\n}\n\nfn main() {\n    // شغّل بـ: cargo run --release\n    let mut no_reserve_times = Vec::new();\n    let mut reserve_times = Vec::new();\n    let mut checksum = 0i64;\n\n    for _ in 0..20 {\n        let start = Instant::now();\n        let mut values = Vec::new();\n        for n in 0..50_000 {\n            values.push(n as i64);\n        }\n        checksum += values.iter().sum::<i64>();\n        no_reserve_times.push(start.elapsed().as_micros());\n\n        let start = Instant::now();\n        let mut values = Vec::with_capacity(50_000);\n        for n in 0..50_000 {\n            values.push(n as i64);\n        }\n        checksum += values.iter().sum::<i64>();\n        reserve_times.push(start.elapsed().as_micros());\n    }\n    println!("checksum={checksum}");\n    println!("no reserve median: {} us", median(no_reserve_times));\n    println!("with reserve median: {} us", median(reserve_times));\n    println!("conclusion bounded to this machine and workload");\n}',
          explanation: {
            ar: "قياس إصدار متكرر وسيط وتحقق صحة واستنتاج مقيد؛ تحسين بدليل لا خرافة.",
            en: "Repeated release median measurement, correctness check, and bounded conclusion; evidence-based optimization, not superstition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`unsafe` خمس قدرات ضيقة بمسؤولية إثبات كاملة وسلوك غير معرف عند خطأ.",
      "كتل صغيرة موثقة سلامة خلف واجهات آمنة وبديل آمن يبحث أولًا دائمًا.",
      "حدود `FFI` أمان وملكية كاملة بتحقق مؤشرات وسلاسل وأخطاء وتحرير موارد.",
      "أداء يقاس إصدارًا ومرجعيًا وتنميطًا قبل تحسين وبعده بدليل أرقام.",
      "كلفة حقيقية تخصيص ونسخ وإرسال وقفل وتخطيط لا تجريدات صفرية غالبًا.",
    ],
    takeawaysEn: [
      "unsafe is five narrow capabilities with full proof responsibility and undefined behavior on mistake.",
      "Small safety-documented blocks behind safe interfaces, with safe alternatives always searched first.",
      "FFI boundaries are full security and ownership with pointer, string, error checking, and resource freeing.",
      "Performance is measured in release, benchmark, and profiling before and after optimization with numeric evidence.",
      "Real cost is allocation, copying, dispatch, locking, and layout, usually not zero-cost abstractions.",
    ],
    glossary: [
      {
        term: "unsafe Block",
        definition: {
          ar: "كتلة قدرات منخفضة بمسؤولية إثبات سلامة ذاكرة كاملة على مبرمج.",
          en: "A low-level capability block with full memory-safety proof responsibility on the programmer.",
        },
      },
      {
        term: "Undefined Behavior",
        definition: {
          ar: "سلوك غير معرف عند كسر ثوابت سلامة قد يفسد أي شيء بلا إنذار.",
          en: "Undefined behavior on breaking safety invariants, potentially corrupting anything without warning.",
        },
      },
      {
        term: "FFI",
        definition: {
          ar: "واجهة دوال أجنبية لاستدعاء مكتبات `C` ونظام بمؤشرات وملكية حدود لغة.",
          en: "Foreign function interface calling C and system libraries with pointers and language-boundary ownership.",
        },
      },
      {
        term: "Benchmark / Profiling",
        definition: {
          ar: "قياس مرجعي متكرر إحصائي وتنميط بقع ساخنة قبل تحسين وبعده.",
          en: "Repeated statistical benchmarking and hot-spot profiling before and after optimization.",
        },
      },
      {
        term: "SAFETY Comment",
        definition: {
          ar: "تعليق سلامة يشرح إثبات ثوابت كتلة `unsafe` لمراجع ومستقبل.",
          en: "A safety comment explaining unsafe block invariant proofs for reviewers and future maintainers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-unsafe-performance-demo.rs
// التشغيل: rustc -O demo.rs -o demo && ./demo
fn main() {
    let numbers = vec![10, 20, 30];
    // unsafe لا يلغي القواعد: أنت تثبت السلامة بنفسك هنا لأن الفهرس داخل الحدود
    let value = unsafe { *numbers.get_unchecked(1) };
    println!("unchecked value: {value}");
    let safe = numbers.get(1).copied().unwrap_or(0);  // البديل الآمن المفضل
    println!("safe value: {safe}");
    println!("rule: measure first, unsafe last, document the proof");
}
// المخرج المتوقع:
// unchecked value: 20
// safe value: 20
// rule: measure first, unsafe last, document the proof`,
    quiz: [
      {
        questionAr: "صراع فاحص استعارة في كود مجال عادي. ما أول حل مهني؟",
        questionEn:
          "A borrow-checker conflict in ordinary domain code. What is the first professional solution?",
        optionsAr: [
          "إعادة تصميم ملكية أو ساحة فهارس أو مؤشر ذكي آمن، لا `unsafe` لإسكات فاحص",
          "كتلة `unsafe` واسعة حول منطق كامل",
          "مؤشرات خام بلا تعليق سلامة",
          "تسريب ذاكرة لتجاوز أعمار",
        ],
        optionsEn: [
          "Redesign ownership, index arena, or safe smart pointer, not unsafe to silence the checker",
          "A wide unsafe block around whole logic",
          "Raw pointers with no safety comment",
          "Leaking memory to bypass lifetimes",
        ],
        answer: 0,
        explanationAr:
          "`unsafe` آخر ملاذ مثبت حاجة بثوابت موثقة لا اختصار صراع.",
        explanationEn:
          "unsafe is a proven-need last resort with documented invariants, not a conflict shortcut.",
      },
      {
        questionAr: "تحسين مقترح بقياس بناء تطوير تشغيل واحد. ما عيب الدليل؟",
        questionEn:
          "A proposed optimization measured by one development-build run. What is the evidence flaw?",
        optionsAr: [
          "قياس واحد يكفي إن فرق كبير ظاهريًا",
          "تطوير بلا تحسين وتشغيل واحد ضجيج؛ يلزم إصدار وتكرار وسيط وتنميط بقعة ساخنة",
          "بناء تطوير أقرب إنتاج دائمًا",
          "تنميط يغني عن قياس قبل وبعد",
        ],
        optionsEn: [
          "One measurement suffices if the gap looks large",
          "Unoptimized development and one run is noise; release, repeated median, and hot-spot profiling are required",
          "Development build is always closer to production",
          "Profiling replaces before/after measurement",
        ],
        answer: 1,
        explanationAr: "قرار أداء بدليل إحصائي إصدار لا انطباع تشغيل عابر.",
        explanationEn:
          "Performance decisions by release statistical evidence, not passing-run impression.",
      },
      {
        questionAr:
          "مؤشر أجنبي من `FFI` يحوّل مرجعًا آمنًا مباشرة. ما تحقق إلزامي قبله؟",
        questionEn:
          "A foreign FFI pointer converts directly to a safe reference. What checking is mandatory before it?",
        optionsAr: [
          "اسم مكتبة أجنبية وسمعتها فقط",
          "سرعة استدعاء أجنبي مقاسة",
          "خلو وطول ومحاذاة وملكية وعمر بيانات قبل أي تحويل آمن",
          "توثيق دالة أجنبية عام",
        ],
        optionsEn: [
          "Foreign library name and reputation only",
          "Measured foreign call speed",
          "Null, length, alignment, ownership, and data lifetime before any safe conversion",
          "General foreign function documentation",
        ],
        answer: 2,
        explanationAr: "حدود لغة حدود أمان؛ مؤشر غير متحقق ثغرة ذاكرة جاهزة.",
        explanationEn:
          "A language boundary is a security boundary; an unchecked pointer is a ready memory vulnerability.",
      },
      {
        questionAr: "ماذا يفعل `unsafe` بفحوص مترجم حول كتلته؟",
        questionEn: "What does unsafe do to compiler checks around its block?",
        optionsAr: [
          "يعطّل كل فحوص مترجم في ملف كامل",
          "يحول كودًا لغة `C` بلا أنواع",
          "يلغي أخطاء منطق وسباقات كلها",
          "يفتح خمس قدرات محددة فقط وفحوص أنواع واستعارة باقية حولها بمسؤولية إثبات داخلية",
        ],
        optionsEn: [
          "Disables all compiler checks in the whole file",
          "Turns code into untyped C",
          "Eliminates all logic errors and races",
          "Opens only five specific capabilities with type and borrow checks remaining around them, proof responsibility inside",
        ],
        answer: 3,
        explanationAr: "بوابة ضيقة محددة لا إلغاء نظام سلامة كامل.",
        explanationEn:
          "A narrow specific gate, not abolition of the whole safety system.",
      },
    ],
  },
  {
    slug: "rust-wasm-cli",
    titleAr:
      "`WebAssembly` وأدوات سطر أوامر: توزيع ثنائي واحد ومشاركة منطق متصفح وخادم",
    titleEn:
      "WebAssembly and command-line tools: single-binary distribution and shared browser/server logic",
    summaryAr:
      "توزيع `Rust` قوتان عمليتان: أدوات سطر أوامر (`CLI`) بثنائي أصلي واحد سريع إقلاع وحجج منضبطة ورموز خروج وخرج قابل أنابيب، و`WebAssembly` (`WASM`) منطق حسابي عالي أداء داخل متصفح يشارك كود مكتبة مع خادم وأداة. نتعلم تصميم `CLI` احترافي بوسائط ومساعدة وأخطاء وخرج قياسي وخطأ منفصلين، وبناء أهداف منصات وإصدارات، ونموذج `WASM` بحدود جافاسكربت وذاكرة خطية وحجم ثنائي، ومتى يفيد كل توزيع ومتى يكون تعقيدًا بلا مكسب. أمثلة `WASM` تحتاج هدفًا وأدوات ربط؛ منطق مكتبة نقي يختبر أصليًا أولًا.",
    summaryEn:
      "Rust distribution has two practical strengths: command-line tools (CLI) with a single fast-starting native binary, disciplined arguments, exit codes, and pipeable output, and WebAssembly (WASM) high-performance compute logic inside the browser sharing library code with server and tool. We learn professional CLI design with arguments, help, errors, and separate standard output and error, platform target builds and releases, the WASM model with JavaScript boundaries, linear memory, and binary size, and when each distribution helps versus complexity without gain. WASM examples need a target and binding tools; pure library logic is tested natively first.",
    duration: "100 دقيقة",
    source: "https://rustwasm.github.io/docs/book/",
    prerequisitesAr: [
      "إتمام دروس إنتاج؛ مكتبة منطق وثنائي رقيق أساس توزيعين.",
      "راحة طرفية وأنابيب ورموز خروج من استخدام أدوات يومية.",
      "معرفة متصفح وجافاسكربت تقريبية؛ حدود `WASM` تربط بهما.",
    ],
    prerequisitesEn: [
      "Completing production lessons; logic library and thin binary underpin both distributions.",
      "Terminal, pipes, and exit-code comfort from daily tool use.",
      "Rough browser and JavaScript knowledge; WASM boundaries connect to them.",
    ],
    objectivesAr: [
      "تصميم `CLI` بوسائط ومساعدة وأخطاء ورموز خروج وخرج أنابيب منضبط.",
      "بناء ثنائيات أهداف منصات وإصدارات دلالية وتوزيع قابل تحقق.",
      "شرح نموذج `WASM` ذاكرة خطية وحدود جافاسكربت وحجم ثنائي وكلفة عبور.",
      "مشاركة منطق مكتبة نقي بين `CLI` وخادم و`WASM` بلا ازدواج.",
      "الحكم متى يفيد `WASM` أو `CLI` أصلي ومتى تعقيد بلا مكسب مقاس.",
    ],
    objectivesEn: [
      "Design a CLI with arguments, help, errors, exit codes, and disciplined pipeable output.",
      "Build platform-target binaries, semantic releases, and verifiable distribution.",
      "Explain the WASM model: linear memory, JavaScript boundaries, binary size, and crossing cost.",
      "Share pure library logic among CLI, server, and WASM without duplication.",
      "Judge when WASM or native CLI helps versus complexity without measured gain.",
    ],
    explanationAr: [
      "أداة سطر أوامر احترافية عقد واجهة: وسائط موضعية وخيارات مسماة ومساعدة `--help` واضحة وأمثلة، وخرج قياسي (`stdout`) لنتائج قابلة أنابيب وخطأ قياسي (`stderr`) لتشخيص، ورموز خروج صفر نجاح وغير صفر فشل مميز، ومدخل قياسي عند حاجة أنابيب. مكتبات تحليل وسائط كـ`clap` تولّد مساعدة وتحققًا، ومنطق مكتبة نقي يختبر بلا عملية خارجية. ثنائي أصلي واحد سريع إقلاع بلا وقت تشغيل مثبّت توزيعه نسخ ملف وصلاحية تنفيذ.",
      "بناء أهداف منصات (`Targets`) بترجمة متقاطعة لينكس وويندوز وماك معماريات متعددة، وإصدارات دلالية وملاحظات تغيير وبصمات تحقق (`Checksums`) وتوقيع عند حساسية. حجم ثنائي يقلل بملف إصدار مجرد رموز (`Strip`) وتحسين حجم عند حاجة، بموازنة أداء وتنقيح. توزيع عبر مديري حزم ومنصات إصدار و`cargo install` لمستخدمي `Rust`. اختبار ثنائي على منصات هدف فعلية لا افتراض توافق من بناء محلي واحد.",
      "`WebAssembly` صيغة ثنائية محمولة تنفذها متصفحات بذاكرة خطية معزولة (`Linear Memory`) وبيئة رملية أمان، بسرعة قريبة أصلي لحساب ثقيل. حدود جافاسكربت عبور قيم بسيطة رخيص وسلاسل وبنى بتحويل ونسخ عبر أدوات ربط كـ`wasm-bindgen`؛ عبور متكرر صغير قد يلغي مكسب حساب. حجم وحدة ووقت تحميل وترجمة متصفح كلفة بداية تقاس. منطق نقي بلا إدخال/إخراج نظام يشارك بين متصفح وخادم وأداة، وواجهات منصة تحقن بسمات وحدود.",
      "اختيار توزيع بعمل ومستخدم: أداة مطورين وبنية تحتية `CLI` أصلي، وحساب متصفح ثقيل أو منطق مشترك `WASM`، وخدمة شبكة خادم أصلي أو `async`. `WASM` خارج متصفح بيئات تشغيل مكونات وحواف شبكة مجال متنامٍ بحدود قدرات أمان. تعقيد بناء وربط وتصحيح `WASM` حقيقي؛ لا تدفعه لحساب تافه جافاسكربت يكفيه أو واجهة بسيطة. قس مكسب حساب وحجم تحميل وعبور حدود قبل تبني.",
    ],
    explanationEn: [
      "A professional CLI is an interface contract: positional arguments, named options, clear --help with examples, standard output for pipeable results and standard error for diagnostics, exit codes zero success and nonzero distinct failure, and standard input when piping needs it. Argument-parsing libraries like clap generate help and validation, and pure library logic tests without an external process. A single fast-starting native binary with no installed runtime distributes by copying a file and execute permission.",
      "Platform target builds cross-compile Linux, Windows, and Mac across architectures, with semantic releases, changelogs, checksums, and signing when sensitive. Binary size reduces via stripped release profile and size optimization when needed, balancing performance and debugging. Distribution through package managers, release platforms, and cargo install for Rust users. Test binaries on actual target platforms, not assumed compatibility from one local build.",
      "WebAssembly is a portable binary format browsers execute with isolated linear memory and a security sandbox, at near-native speed for heavy computation. JavaScript boundaries cross simple values cheaply and strings and structures by conversion and copying via binding tools like wasm-bindgen; frequent small crossings may cancel compute gain. Module size and browser load/compile time are startup costs to measure. Pure logic without system I/O shares among browser, server, and tool, with platform interfaces injected via traits and boundaries.",
      "Distribution choice by work and user: developer and infrastructure tools native CLI, heavy browser compute or shared logic WASM, network service native or async server. WASM outside browsers in component runtimes and network edges is a growing field with capability security boundaries. WASM build, binding, and debugging complexity is real; do not pay it for trivial computation JavaScript suffices or a simple interface. Measure compute gain, load size, and boundary crossing before adopting.",
    ],
    sections: [
      {
        title: {
          ar: "`CLI` عقد واجهة: وسائط وخرج ورموز خروج",
          en: "CLI as interface contract: arguments, output, and exit codes",
        },
        paragraphs: {
          ar: [
            "تحليل وسائط يدوي تعليمي بمساعدة وخيارات وخطأ منفصل ورمز خروج، ومنطق مكتبة نقي خلفه. إنتاجيًا مكتبة `clap` تولّد مساعدة وتحققًا ورسائل خطأ موحدة. خرج نتائج نظيف قابل أنابيب وتشخيص لخطأ قياسي لا يلوث بيانات.",
            "رموز خروج مميزة لفشل استخدام ومدخل وتنفيذ تتيح سكربتات أتمتة قرارًا دقيقًا. أداة بلا رموز ومساعدة وخرج منضبط نصف منتج مهما قوي منطقها.",
          ],
          en: [
            "Teaching manual argument parsing with help, options, separate error, and exit code, with pure library logic behind it. In production the clap library generates help, validation, and unified error messages. Clean result output pipeable and diagnostics to standard error not polluting data.",
            "Distinct exit codes for usage, input, and execution failure let automation scripts decide precisely. A tool without codes, help, and disciplined output is half a product however strong its logic.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::process::ExitCode;\n\nfn analyze(text: &str) -> (usize, usize) {\n    (text.split_whitespace().count(), text.chars().count())\n}\n\nfn run(args: &[String]) -> Result<String, (String, u8)> {\n    if args.iter().any(|a| a == "--help" || a == "-h") {\n        return Ok("usage: text-tool [--help] <text>\\nprints word and char counts".into());\n    }\n    let Some(text) = args.first() else {\n        return Err(("error: missing text argument (try --help)".into(), 2));\n    };\n    let (words, chars) = analyze(text);\n    Ok(format!("words={words} chars={chars}"))\n}\n\nfn main() -> ExitCode {\n    let args: Vec<String> = std::env::args().skip(1).collect();\n    match run(&args) {\n        Ok(output) => {\n            println!("{output}");\n            ExitCode::SUCCESS\n        }\n        Err((message, code)) => {\n            eprintln!("{message}");\n            ExitCode::from(code)\n        }\n    }\n}',
          explanation: {
            ar: "عقد أداة كامل مساعدة وخرج وخطأ ورمز خروج ومنطق نقي؛ واجهة أتمتة موثوقة.",
            en: "A complete tool contract: help, output, error, exit code, and pure logic; a trustworthy automation interface.",
          },
          expectedOutput:
            "usage: text-tool [--help] <text>\nprints word and char counts (with --help); words/chars line with text; error to stderr exit 2 without arguments",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خرج نتائج وخطأ قناتان منفصلتان",
            en: "Note: result output and error are separate channels",
          },
          body: {
            ar: "تشخيص على خرج قياسي يلوث أنابيب بيانات ويكسر سكربتات مستهلكة. نتائج لقياسي وتشخيص وأخطاء لخطأ قياسي دائمًا في أدوات احترافية.",
            en: "Diagnostics on standard output pollute data pipes and break consuming scripts. Results to standard output, diagnostics and errors to standard error, always in professional tools.",
          },
        },
      },
      {
        title: {
          ar: "منطق مكتبة مشترك بين أداة ومتصفح وخادم",
          en: "Shared library logic among tool, browser, and server",
        },
        paragraphs: {
          ar: [
            "منطق تحليل نقي بلا إدخال/إخراج منصة يختبر أصليًا ويعاد استخدامه في `CLI` وخادم ووحدة `WASM` بحدود واجهة رقيقة لكل منصة. ازدواج منطق بين جافاسكربت وخادم مصدر اختلاف قواعد؛ مصدر واحد `Rust` يلغيه. واجهات منصة كتخزين وشبكة تحقن سمات لا تتسرب لمنطق نقي.",
            "جدول قرار توزيع بعمل ومستخدم وكلفة حدود يلخص اختيار أداة ومتصفح وخادم.",
          ],
          en: [
            "Pure analysis logic with no platform I/O tests natively and reuses in CLI, server, and a WASM module with thin interface boundaries per platform. Duplicated logic between JavaScript and server is a rule-divergence source; one Rust source eliminates it. Platform interfaces like storage and network inject as traits, not leaking into pure logic.",
            "A distribution decision table by work, user, and boundary cost summarizes tool, browser, and server choice.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// منطق مكتبة نقي: بلا إدخال/إخراج منصة، مشترك بـCLI وخادم وWASM.\n// في بناء WASM هذا مصدّر عبر wasm-bindgen (يحتاج هدف\n// wasm32-unknown-unknown وأدوات ربط)؛ مختبر أصليًا هنا.\npub fn word_frequency_top(text: &str) -> Option<(String, usize)> {\n    use std::collections::HashMap;\n    let mut counts: HashMap<String, usize> = HashMap::new();\n    for word in text.split_whitespace() {\n        *counts.entry(word.to_lowercase()).or_insert(0) += 1;\n    }\n    counts.into_iter().max_by_key(|(_, count)| *count)\n}\n\nfn main() {\n    let text = "rust wasm rust cli rust server";\n    println!("top word: {:?}", word_frequency_top(text));\n    println!("same logic: CLI binary, server library, WASM module");\n}',
          explanation: {
            ar: "منطق نقي واحد بلا ازدواج قواعد وحدود منصة رقيقة؛ اختبار أصلي قبل ربط متصفح.",
            en: "One pure logic with no rule duplication and thin platform boundaries; native testing before browser binding.",
          },
          expectedOutput:
            'top word: Some(("rust", 3))\nsame logic: CLI binary, server library, WASM module',
        },
        table: {
          title: {
            ar: "جدول قرار: توزيع أداة أو متصفح أو خادم",
            en: "Decision table: tool, browser, or server distribution",
          },
          headers: {
            ar: ["عمل ومستخدم", "التوزيع", "المكسب والثمن", "قرارك العملي"],
            en: [
              "Work and user",
              "Distribution",
              "Gain and price",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "أداة مطورين وبنية تحتية",
                "`CLI` أصلي ثنائي واحد",
                "إقلاع فوري وتوزيع نسخ ملف",
                "مساعدة ورموز خروج وأنابيب منضبطة",
              ],
              cellsEn: [
                "Developer and infrastructure tool",
                "Native single-binary CLI",
                "Instant startup, copy-file distribution",
                "Help, exit codes, disciplined pipes",
              ],
            },
            {
              cellsAr: [
                "حساب متصفح ثقيل",
                "`WASM` منطق مشترك",
                "سرعة قريبة أصلية بكلفة حجم وعبور",
                "قس حسابًا وتحميلًا وعبور حدود",
              ],
              cellsEn: [
                "Heavy browser computation",
                "WASM shared logic",
                "Near-native speed at size and crossing cost",
                "Measure compute, load, and boundary crossing",
              ],
            },
            {
              cellsAr: [
                "خدمة شبكة اتصالات كثيرة",
                "خادم أصلي `async`",
                "انتظار خفيف بتعقيد إلغاء",
                "مهلات وحدود تزامن إنتاجية",
              ],
              cellsEn: [
                "Many-connection network service",
                "Native async server",
                "Light waiting with cancellation complexity",
                "Production timeouts and concurrency bounds",
              ],
            },
            {
              cellsAr: [
                "واجهة متصفح بسيطة تافهة حساب",
                "جافاسكربت مباشرة",
                "بساطة بلا بناء وربط `WASM`",
                "لا تدفع تعقيدًا بلا مكسب مقاس",
              ],
              cellsEn: [
                "Simple trivial-compute browser interface",
                "Direct JavaScript",
                "Simplicity without WASM build and binding",
                "Do not pay complexity without measured gain",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عبور حدود `WASM` متكرر صغير يلغي مكسب حساب",
            en: "Warning: frequent small WASM boundary crossings cancel compute gain",
          },
          body: {
            ar: "استدعاءات جافاسكربت صغيرة متكررة وتحويل سلاسل كل مرة كلفة عبور قد تفوق حسابًا. مرر دفعات بيانات واحسب كتلة كاملة داخل وحدة ثم أعد نتيجة مجمعة.",
            en: "Repeated small JavaScript calls and per-time string conversion are crossing cost possibly exceeding computation. Pass data batches, compute a whole block inside the module, then return an aggregated result.",
          },
        },
      },
      {
        title: {
          ar: "بناء أهداف وإصدارات وتوزيع قابل تحقق",
          en: "Target builds, releases, and verifiable distribution",
        },
        paragraphs: {
          ar: [
            "بناء إصدار لأهداف منصات متعددة واختبار ثنائيات عليها وبصمات تحقق وملاحظات تغيير وإصدار دلالي. حجم ثنائي بموازنة تجريد رموز وأداء وتنقيح. توزيع موثوق يثبت مصدر وسلامة ملف قبل تنفيذ مستخدم.",
            "أتمتة إصدار `CI` بمصفوفة منصات تلغي بناء يدويًا متعثرًا واختلاف بيئات. كل إصدار قابل إعادة بناء من وسم ومصدر وقفل اعتماديات موثق.",
          ],
          en: [
            "Release builds for multiple platform targets, testing binaries on them, checksums, changelogs, and semantic versioning. Binary size balancing symbol stripping, performance, and debugging. Trustworthy distribution proves file source and integrity before user execution.",
            "CI release automation with a platform matrix eliminates faltering manual builds and environment differences. Every release is rebuildable from a tag, source, and documented dependency lockfile.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let release_steps = [\n        "cargo test + clippy + fmt gates green",\n        "cargo build --release for each platform target",\n        "test binaries on actual target platforms",\n        "publish checksums and changelog with semantic version",\n        "sign artifacts when distribution sensitivity demands",\n    ];\n    for step in release_steps {\n        println!("release: {step}");\n    }\n}',
          explanation: {
            ar: "إصدار منصات مختبر وبصمات ودلالية؛ توزيع موثوق قابل إعادة بناء وتحقق.",
            en: "Tested platform releases with checksums and semantics; trustworthy rebuildable, verifiable distribution.",
          },
          expectedOutput:
            "release: cargo test + clippy + fmt gates green\nrelease: cargo build --release for each platform target\nrelease: test binaries on actual target platforms\nrelease: publish checksums and changelog with semantic version\nrelease: sign artifacts when distribution sensitivity demands",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر منطقًا نقيًا أصليًا قبل ربط منصات",
            en: "Tip: test pure logic natively before platform binding",
          },
          body: {
            ar: "منطق مكتبة بلا منصة يختبر بسرعة أصليًا؛ ربط `CLI` و`WASM` وخادم طبقات رقيقة فوقه. عطل منطق لا يختبئ خلف تعقيد بناء متصفح.",
            en: "Platform-free library logic tests fast natively; CLI, WASM, and server bindings are thin layers over it. Logic bugs do not hide behind browser build complexity.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تشخيص يلوث خرج نتائج أنابيب",
          en: "Pitfall: diagnostics polluting pipeable result output",
        },
        body: {
          ar: "رسائل تقدم وأخطاء على خرج قياسي تكسر سكربتات مستهلكة بيانات. نتائج لقياسي وتشخيص لخطأ قياسي ورموز خروج مميزة دائمًا.",
          en: "Progress and error messages on standard output break data-consuming scripts. Results to standard output, diagnostics to standard error, distinct exit codes always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `WASM` لحساب تافه تعقيد بلا مكسب",
          en: "Pitfall: WASM for trivial computation, complexity without gain",
        },
        body: {
          ar: "بناء وربط وحجم تحميل وعبور حدود لحساب جافاسكربت تافه خسارة صافية. قس مكسب حساب وحجم وعبور قبل تبني وحدة متصفح.",
          en: "Build, binding, load size, and boundary crossing for trivial JavaScript computation is a net loss. Measure compute gain, size, and crossing before adopting a browser module.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: توزيع ثنائي بلا بصمات أو مصدر موثوق",
          en: "Security pitfall: distributing binaries without checksums or trusted source",
        },
        body: {
          ar: "مستخدم ينفذ ملفًا مجهول سلامة باب سلسلة إمداد. بصمات تحقق وتوقيع وإصدارات من مصدر رسمي و`CI` قابل إعادة بناء.",
          en: "A user executing a file of unknown integrity is a supply-chain door. Checksums, signing, releases from an official source, and rebuildable CI.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أداة `CLI` كاملة بمساعدة ورموز خروج وأنابيب",
          en: "Exercise 1: a complete CLI tool with help, exit codes, and pipes",
        },
        prompt: {
          ar: "ابنِ أداة تحليل نص بوسائط ومساعدة وخيار تنسيق خرج ومدخل نص أو قياسي، ورموز خروج مميزة، واختبرها بسكربت أنابيب وحالات خطأ.",
          en: "Build a text-analysis tool with arguments, help, output-format option, and text or standard input, distinct exit codes, testing it with pipe scripts and error cases.",
        },
        requirements: {
          ar: [
            "مساعدة بأمثلة وخيارات موثقة كلها.",
            "نتائج لخرج قياسي وأخطاء لخطأ قياسي بلا خلط.",
            "رموز خروج نجاح واستخدام ومدخل مميزة مختبرة.",
          ],
          en: [
            "Help with examples and all options documented.",
            "Results to standard output and errors to standard error without mixing.",
            "Distinct tested success, usage, and input exit codes.",
          ],
        },
        hint: {
          ar: "منطق تحليل مكتبة نقي وثنائي وسائط رقيق؛ اختبار منطق بلا عملية واختبار أداة بعملية.",
          en: "Pure library analysis logic and thin argument binary; logic tests without a process and tool tests with one.",
        },
        solution: {
          language: "rust",
          code: 'use std::process::ExitCode;\n\nfn run(args: &[String]) -> Result<String, (String, u8)> {\n    if args.iter().any(|a| a == "--help") {\n        return Ok("usage: text-tool [--format plain|json] <text>".into());\n    }\n    let format_json = args.iter().any(|a| a == "--format=json");\n    let Some(text) = args.iter().find(|a| !a.starts_with("--")) else {\n        return Err(("error: missing text (try --help)".into(), 2));\n    };\n    let words = text.split_whitespace().count();\n    if format_json {\n        Ok(format!("{{\\"words\\":{words}}}"))\n    } else {\n        Ok(format!("words={words}"))\n    }\n}\n\nfn main() -> ExitCode {\n    let args: Vec<String> = std::env::args().skip(1).collect();\n    match run(&args) {\n        Ok(output) => {\n            println!("{output}");\n            ExitCode::SUCCESS\n        }\n        Err((message, code)) => {\n            eprintln!("{message}");\n            ExitCode::from(code)\n        }\n    }\n}',
          explanation: {
            ar: "عقد أداة كامل بتنسيق خرج ورموز مميزة وقنوات منفصلة؛ أتمتة موثوقة.",
            en: "A complete tool contract with output format, distinct codes, and separate channels; trustworthy automation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: منطق مشترك جاهز `WASM` بحدود دفعات",
          en: "Exercise 2: WASM-ready shared logic with batch boundaries",
        },
        prompt: {
          ar: "صمم مكتبة منطق حسابي نقي بواجهة دفعات بيانات واحدة تعيد نتيجة مجمعة، ووثّق خطة ربط `WASM` وقياس حجم وعبور قبل تبني فعلي.",
          en: "Design a pure compute-logic library with a single data-batch interface returning an aggregated result, documenting a WASM binding plan and size/crossing measurement before actual adoption.",
        },
        requirements: {
          ar: [
            "واجهة دفعة واحدة لا استدعاءات صغيرة متكررة عبر حدود.",
            "منطق نقي مختبر أصليًا بلا منصة.",
            "خطة قياس مكسب حساب وحجم تحميل وعبور موثقة.",
          ],
          en: [
            "One batch interface, not repeated small boundary calls.",
            "Pure logic tested natively with no platform.",
            "Documented plan measuring compute gain, load size, and crossing.",
          ],
        },
        hint: {
          ar: "دفعة أعداد تدخل ونتيجة مجمعة تخرج؛ عبور حدود مرة واحدة لكل عمل كامل.",
          en: "A number batch enters and an aggregated result leaves; one boundary crossing per complete work.",
        },
        solution: {
          language: "rust",
          code: '// منطق دفعة نقي: عبور حد واحد لكل حساب كامل,\n// جاهز لتغليف CLI أو خادم أو WASM (wasm-bindgen).\npub fn analyze_batch(values: &[i64]) -> (i64, i64, f64) {\n    if values.is_empty() {\n        return (0, 0, 0.0);\n    }\n    let sum: i64 = values.iter().sum();\n    let max = *values.iter().max().unwrap();\n    let average = sum as f64 / values.len() as f64;\n    (sum, max, average)\n}\n\nfn main() {\n    let batch: Vec<i64> = (1..=100).collect();\n    let (sum, max, average) = analyze_batch(&batch);\n    println!("batch sum={sum} max={max} average={average:.1}");\n    println!("measure WASM compute gain, module size, crossing cost first");\n}',
          explanation: {
            ar: "منطق دفعات نقي بعبور حدود واحد وخطة قياس تبني؛ مشاركة بلا ازدواج ولا تعقيد مجاني.",
            en: "Pure batch logic with one boundary crossing and an adoption measurement plan; sharing without duplication or free complexity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أداة `CLI` عقد مساعدة ووسائط وخرج أنابيب ورموز خروج مميزة وثنائي واحد.",
      "منطق مكتبة نقي يشارك بين أداة وخادم و`WASM` بلا ازدواج قواعد.",
      "`WASM` حساب متصفح ثقيل بذاكرة معزولة وكلفة حجم وعبور حدود تقاس.",
      "عبور حدود بدفعات مجمعة لا استدعاءات صغيرة متكررة تلغي مكسبًا.",
      "إصدارات منصات مختبرة وبصمات ودلالية توزيع موثوق قابل تحقق.",
    ],
    takeawaysEn: [
      "A CLI tool is a help, arguments, pipeable output, and distinct exit-code contract in one binary.",
      "Pure library logic shares among tool, server, and WASM without rule duplication.",
      "WASM is heavy browser computation with isolated memory and measured size and boundary-crossing cost.",
      "Boundary crossing in aggregated batches, not repeated small calls cancelling gain.",
      "Tested platform releases with checksums and semantics are trustworthy verifiable distribution.",
    ],
    glossary: [
      {
        term: "CLI Contract",
        definition: {
          ar: "عقد أداة وسائط ومساعدة وخرج قياسي وخطأ منفصل ورموز خروج مميزة.",
          en: "A tool contract of arguments, help, standard output, separate error, and distinct exit codes.",
        },
      },
      {
        term: "WebAssembly WASM",
        definition: {
          ar: "صيغة ثنائية محمولة بذاكرة خطية معزولة تنفذها متصفحات بسرعة قريبة أصلية.",
          en: "A portable binary format with isolated linear memory browsers execute at near-native speed.",
        },
      },
      {
        term: "Linear Memory",
        definition: {
          ar: "ذاكرة خطية معزولة وحدة `WASM` بحدود جافاسكربت عبور قيم ونسخ.",
          en: "Isolated linear memory of a WASM module with JavaScript value-crossing and copying boundaries.",
        },
      },
      {
        term: "Target Build",
        definition: {
          ar: "بناء هدف منصة ومعمارية بترجمة متقاطعة واختبار ثنائي فعلي عليها.",
          en: "A platform and architecture target build by cross-compilation with actual binary testing on it.",
        },
      },
      {
        term: "Checksum",
        definition: {
          ar: "بصمة تحقق سلامة ملف إصدار قبل تنفيذ مستخدم وتوزيع موثوق.",
          en: "An integrity checksum of a release file before user execution and trustworthy distribution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-wasm-cli-demo.rs — نواة أداة سطر أوامر
// التشغيل: rustc demo.rs -o demo && ./demo Sara
// المنطق نفسه يُترجم إلى WebAssembly بهدف wasm32 في مشروع Cargo
fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}

fn main() {
    let name = std::env::args().nth(1).unwrap_or_else(|| "world".to_string());
    println!("{}", greet(&name));
}
// المخرج المتوقع عند التشغيل بـ ./demo Sara:
// Hello, Sara!`,
    quiz: [
      {
        questionAr:
          "أداة تطبع تشخيص تقدم على خرج قياسي مع نتائج أنابيب. ما العيب؟",
        questionEn:
          "A tool prints progress diagnostics on standard output with pipeable results. What is the flaw?",
        optionsAr: [
          "يلوث بيانات مستهلكة ويكسر سكربتات؛ تشخيص لخطأ قياسي ونتائج لقياسي",
          "لا عيب إن تشخيص قصير",
          "يجب حذف تشخيص نهائيًا دائمًا",
          "أنابيب تتجاهل أسطر تقدم تلقائيًا",
        ],
        optionsEn: [
          "It pollutes consumed data and breaks scripts; diagnostics to standard error, results to standard output",
          "No flaw if diagnostics are short",
          "Diagnostics must always be deleted entirely",
          "Pipes automatically ignore progress lines",
        ],
        answer: 0,
        explanationAr: "قناتا خرج عقد أتمتة أساسي في أدوات احترافية.",
        explanationEn:
          "Two output channels are a core automation contract in professional tools.",
      },
      {
        questionAr:
          "حساب متصفح تافه بتبني `WASM` وبناء وربط وحجم تحميل. ما الحكم؟",
        questionEn:
          "Trivial browser computation adopting WASM with build, binding, and load size. What is the verdict?",
        optionsAr: [
          "`WASM` أسرع دائمًا مهما صغر حساب",
          "تعقيد بلا مكسب مقاس؛ جافاسكربت مباشرة أبسط وأسرع تحميلًا هنا",
          "حجم وحدة لا يهم متصفحًا حديثًا",
          "عبور حدود مجاني دائمًا",
        ],
        optionsEn: [
          "WASM is always faster however small the computation",
          "Complexity without measured gain; direct JavaScript is simpler and faster-loading here",
          "Module size never matters to a modern browser",
          "Boundary crossing is always free",
        ],
        answer: 1,
        explanationAr: "تبني تقنية بقياس مكسب وحجم وعبور لا موضة أدوات.",
        explanationEn:
          "Adopt technology by measured gain, size, and crossing, not tool fashion.",
      },
      {
        questionAr:
          "منطق قواعد مكرر جافاسكربت متصفح وخادم يختلف تدريجيًا. ما حل `Rust` البنيوي؟",
        questionEn:
          "Rule logic duplicated in browser JavaScript and server gradually diverges. What is Rust's structural solution?",
        optionsAr: [
          "نسخ قواعد بعناية أكبر كل إصدار",
          "خادم وحده يحسب ومتصفح ينتظر دائمًا",
          "مكتبة منطق نقي واحدة تشارك `WASM` متصفحًا وخادمًا وأداة بحدود رقيقة",
          "توثيق اختلافات قواعد مقبولة",
        ],
        optionsEn: [
          "Copying rules more carefully each release",
          "Server alone computes and browser always waits",
          "One pure logic library shared by browser WASM, server, and tool with thin boundaries",
          "Documenting accepted rule differences",
        ],
        answer: 2,
        explanationAr: "مصدر منطق واحد يلغي ازدواج اختلاف من جذره.",
        explanationEn:
          "One logic source eliminates duplication divergence at its root.",
      },
      {
        questionAr:
          "استدعاءات `WASM` صغيرة آلاف مرات بتحويل سلاسل كل مرة. ما إعادة تصميم؟",
        questionEn:
          "Thousands of small WASM calls converting strings each time. What is the redesign?",
        optionsAr: [
          "استدعاءات أصغر أكثر توازيًا",
          "تحويل سلاسل أسرع بلا دفعات",
          "إلغاء حساب متصفح نهائيًا",
          "دفعة بيانات واحدة تعبر حدودًا وحساب كامل داخل وحدة ونتيجة مجمعة تعود",
        ],
        optionsEn: [
          "Smaller more parallel calls",
          "Faster string conversion without batches",
          "Abolishing browser computation entirely",
          "One data batch crosses the boundary, full computation inside the module, aggregated result returns",
        ],
        answer: 3,
        explanationAr: "عبور حدود كلفة ثابتة تدفع مرة لدفعة لا لكل عنصر.",
        explanationEn:
          "Boundary crossing is a fixed cost paid once per batch, not per element.",
      },
    ],
  },
  {
    slug: "rust-capstone-project",
    titleAr: "المشروع الختامي: أداة أو خدمة إنتاجية بمعايير قبول وسلّم التقييم 100",
    titleEn:
      "Capstone project: a production tool or service with acceptance criteria and a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع دورة `Rust` كاملة في منتج إنتاجي قابل عرض: أداة سطر أوامر أو خدمة شبكة بمكتبة منطق نقي، ونمذجة تعدادات وأخطاء مكتوبة، ومجموعات ومكرِّرات، وسمات، وتزامن أو `async` بحسب طبيعة عمل، واختبارات شاملة، وبوابات جودة، وتوثيق وإصدار قابل توزيع. معايير قبول قابلة قياس وسلّم التقييم 100 نقطة يوزع درجات على صحة ونمذجة وأخطاء واختبار وأداء وأمان وتوثيق. اجتياز وحدات ثلاث وبوابات 60% ومشروع ختامي بمستوى سلّم التقييم معلن طريق شهادة كورس ومعرض أعمال مهني.",
    summaryEn:
      "A capstone gathering the whole Rust course into a presentable production product: a command-line tool or network service with pure logic library, enum modeling and typed errors, collections and iterators, traits, concurrency or async by work nature, comprehensive tests, quality gates, and documentation with distributable release. Measurable acceptance criteria and a 100-point rubric distributing marks across correctness, modeling, errors, testing, performance, security, and documentation. Passing three units with 60% gates and a capstone at a declared rubric level is the path to the course certificate and a professional portfolio.",
    duration: "120 دقيقة",
    source: "https://doc.rust-lang.org/std/",
    prerequisitesAr: [
      "إتمام وحدات ثلاث وبواباتها؛ مشروع يجمع ملكية ونمذجة وإنتاجًا.",
      "قدرة بناء مكتبة وثنائي واختبارات وبوابات جودة بلا إرشاد خطوة خطوة.",
      "اختيار منتج واقعي نطاق قابل إكمال وعرض بمعايير قبول واضحة.",
    ],
    prerequisitesEn: [
      "Completing three units and their gates; the project gathers ownership, modeling, and production.",
      "Able to build library, binary, tests, and quality gates without step-by-step guidance.",
      "Choosing a realistic product scope completable and presentable with clear acceptance criteria.",
    ],
    objectivesAr: [
      "بناء منتج كامل مكتبة منطق وواجهة أداة أو خدمة بحدود نظيفة.",
      "نمذجة مجال بتعدادات وأخطاء مكتوبة وثوابت محرك لا واجهات متناثرة.",
      "تزامن أو `async` بطبيعة عمل مقاسة ومهلات وحدود موارد إنتاجية.",
      "اختبارات وبوابات جودة وتوثيق وإصدار قابل توزيع وتحقق.",
      "تقييم ذاتي بسلّم التقييم 100 ومعايير قبول قابلة قياس قبل شهادة.",
    ],
    objectivesEn: [
      "Build a complete product: logic library and tool or service interface with clean boundaries.",
      "Model the domain with enums, typed errors, and engine invariants, not scattered interfaces.",
      "Concurrency or async by measured work nature with timeouts and production resource bounds.",
      "Tests, quality gates, documentation, and a distributable verifiable release.",
      "Self-assessment by a 100-point rubric and measurable acceptance criteria before the certificate.",
    ],
    explanationAr: [
      "اختيار مشروع بنطاق منتج حقيقي قابل إكمال: محلل سجلات أداة، أو مدير مهام خدمة، أو محرك بحث نصي مكتبة وأداة، أو خدمة `HTTP` صغيرة بـ`Tokio`. نطاق ضيق عميق خير من واسع سطحي؛ ميزات أساسية كاملة مختبرة وموثقة ومصدرة. مكتبة منطق نقي وواجهة رقيقة، ونمذجة تعدادات حالات وأخطاء مكتوبة، ومجموعات ومكرِّرات بحث وإحصاء، وسمة تصدير أو تخزين بمنفذين.",
      "تزامن بحسب عمل: توازي حساب خيوط، وانتظار شبكة `async`، وتسلسلي بسيط بلا تعقيد. مهلات وحدود موارد ومدخلات غير موثوقة ورفض فائض سياسات إنتاج لا زينة. أداء يقاس إصدارًا ومرجعيًا عند ادعاء سرعة، و`unsafe` غائب أو مغلف موثق مبرر نادر. أمان حدود مدخلات وتصدير وهروب صيغ وتدقيق اعتماديات.",
      "معايير قبول قابلة قياس قبل كود: حالات استخدام أساسية بنتائج متوقعة، وأخطاء مميزة، وحواف فارغة وضخمة، وأداء حد معلن إن ادعي، وبوابات جودة خضراء، وتوثيق استخدام وبنية وقرارات، وإصدار ثنائي أو حزمة ببصمات. اختبارات وحدة وتكامل وتوثيق تغطي عقد منتج. عرض معرض أعمال: مشكلة وحل وبنية وقرارات وقياسات وحدود معلنة بصدق.",
      "سلّم التقييم 100 يوزع: صحة ونمذجة 25، وأخطاء وحواف 15، واختبارات وجودة 20، وتزامن وأداء 15، وأمان وحدود 10، وتوثيق وإصدار وعرض 15. مستوى اجتياز معلن 70 فأكثر مع بوابات وحدات 60% طريق شهادة. تقييم ذاتي صادق بدليل لكل بند — اختبار وقياس وتوثيق — لا انطباع. مشروع ختامي بداية معرض مهني وتخصص تالٍ: أنظمة أو أدوات أو `WASM` أو خدمات شبكة.",
    ],
    explanationEn: [
      "Choosing a project with realistic completable product scope: a log-analyzer tool, task-manager service, text search engine library and tool, or small HTTP service with Tokio. Narrow deep scope beats wide shallow; core features complete, tested, documented, and released. Pure logic library and thin interface, enum state modeling and typed errors, collections and iterator search and statistics, and an export or storage trait with two implementers.",
      "Concurrency by work: compute parallelism threads, network waiting async, simple sequential without complexity. Timeouts, resource bounds, untrusted inputs, and excess rejection are production policies, not decoration. Performance measured in release and benchmark when claiming speed, and unsafe absent or wrapped, documented, and rarely justified. Security of input boundaries, export format escaping, and dependency auditing.",
      "Measurable acceptance criteria before code: core use cases with expected results, distinct errors, empty and huge edges, declared performance bound if claimed, green quality gates, usage, structure, and decision documentation, and a binary or package release with checksums. Unit, integration, and documentation tests cover the product contract. Portfolio presentation: problem, solution, architecture, decisions, measurements, and honestly declared limits.",
      "The 100-point rubric distributes: correctness and modeling 25, errors and edges 15, tests and quality 20, concurrency and performance 15, security and bounds 10, documentation, release, and presentation 15. A declared pass level of 70 or more with 60% unit gates is the certificate path. Honest self-assessment with evidence per item—test, measurement, documentation—not impression. The capstone begins a professional portfolio and next specialization: systems, tools, WASM, or network services.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل منتج كامل بحدود مكتبة وواجهة وثوابت",
          en: "Complete product structure with library, interface, and invariant boundaries",
        },
        paragraphs: {
          ar: [
            "محرك مجال بمكتبة منطق وحالات تعداد وأخطاء مكتوبة وواجهة أداة أو خدمة رقيقة. ثوابت داخل محرك وحدود مدخلات وموارد معلنة. بنية تثبت تكامل دورة كاملة لا مهارة درس منفرد.",
            "نطاق ضيق عميق بميزات أساسية كاملة مختبرة وموثقة ومصدرة خير من منتج واسع نصف عامل. معايير قبول مكتوبة قبل توسع ميزات.",
          ],
          en: [
            "A domain engine with logic library, enum states, typed errors, and a thin tool or service interface. Invariants inside the engine with declared input and resource bounds. A structure proving whole-course integration, not a single-lesson skill.",
            "Narrow deep scope with core features complete, tested, documented, and released beats a wide half-working product. Acceptance criteria written before feature expansion.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nenum JobState { Queued, Running, Done, Failed { reason: String } }\n\n#[derive(Debug)]\nenum JobError { EmptyName, LimitReached, NotFound(u64) }\n\nstruct Job { id: u64, name: String, state: JobState }\n\nstruct Engine { jobs: Vec<Job>, next_id: u64, limit: usize }\n\nimpl Engine {\n    fn new(limit: usize) -> Self {\n        Self { jobs: Vec::new(), next_id: 1, limit }\n    }\n    fn submit(&mut self, name: &str) -> Result<u64, JobError> {\n        if name.trim().is_empty() {\n            return Err(JobError::EmptyName);\n        }\n        if self.jobs.len() >= self.limit {\n            return Err(JobError::LimitReached);\n        }\n        let id = self.next_id;\n        self.next_id += 1;\n        self.jobs.push(Job { id, name: name.to_string(), state: JobState::Queued });\n        Ok(id)\n    }\n}\n\nfn main() {\n    let mut engine = Engine::new(100);\n    println!("submit: {:?}", engine.submit("analyze logs"));\n    println!("submit empty: {:?}", engine.submit(" "));\n    println!("jobs queued: {}", engine.jobs.len());\n}',
          explanation: {
            ar: "هيكل منتج بثوابت وأخطاء وحدود؛ أساس ختامي يجمع نمذجة وملكية وإنتاجًا.",
            en: "Product structure with invariants, errors, and bounds; a capstone foundation gathering modeling, ownership, and production.",
          },
          expectedOutput:
            "submit: Ok(1)\nsubmit empty: Err(EmptyName)\njobs queued: 1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نطاق ضيق عميق يكمل ويعرض",
            en: "Note: narrow deep scope completes and presents",
          },
          body: {
            ar: "ميزات أساسية كاملة مختبرة وموثقة ومصدرة تقنع مقيمًا وعميلًا أكثر من قائمة واسعة نصف عاملة. أكمل نواة ثم وسّع بمعايير قبول جديدة.",
            en: "Core features complete, tested, documented, and released persuade an evaluator and client more than a wide half-working list. Complete the core, then expand with new acceptance criteria.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم 100 ومعايير قبول قابلة قياس وشهادة",
          en: "100-point rubric, measurable acceptance criteria, and certificate",
        },
        paragraphs: {
          ar: [
            "سلّم التقييم يوزع درجات على صحة ونمذجة وأخطاء واختبار وتزامن وأداء وأمان وتوثيق وإصدار، ولكل بند دليل قابل فحص. مستوى اجتياز 70 مع بوابات وحدات 60% شهادة كورس. تقييم ذاتي صادق يكشف فجوات قبل عرض مهني.",
            "جدول سلّم التقييم كامل ببنود ودرجات ودليل اجتياز لكل بند.",
          ],
          en: [
            "A rubric distributes marks across correctness, modeling, errors, testing, concurrency, performance, security, documentation, and release, each item with inspectable evidence. Pass level 70 with 60% unit gates is the course certificate. Honest self-assessment reveals gaps before professional presentation.",
            "A complete rubric table with items, marks, and pass evidence per item.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let rubric = [\n        ("correctness and modeling", 25),\n        ("errors and edge cases", 15),\n        ("tests and quality gates", 20),\n        ("concurrency and performance", 15),\n        ("security and resource bounds", 10),\n        ("documentation, release, presentation", 15),\n    ];\n    let total: u32 = rubric.iter().map(|(_, points)| points).sum();\n    for (item, points) in rubric {\n        println!("{item}: {points} points");\n    }\n    println!("total: {total} points, pass level: 70 with unit gates >= 60%");\n}',
          explanation: {
            ar: "سلّم التقييم 100 موزع بدليل لكل بند ومستوى اجتياز معلن؛ شهادة بمعايير لا انطباع.",
            en: "A distributed 100-point rubric with evidence per item and declared pass level; certificate by criteria, not impression.",
          },
          expectedOutput:
            "correctness and modeling: 25 points\nerrors and edge cases: 15 points\ntests and quality gates: 20 points\nconcurrency and performance: 15 points\nsecurity and resource bounds: 10 points\ndocumentation, release, presentation: 15 points\ntotal: 100 points, pass level: 70 with unit gates >= 60%",
        },
        table: {
          title: {
            ar: "جدول سلّم التقييم المشروع الختامي 100 نقطة",
            en: "Capstone project rubric table, 100 points",
          },
          headers: {
            ar: ["البند", "الدرجة", "دليل اجتياز قابل فحص", "قرارك العملي"],
            en: [
              "Item",
              "Marks",
              "Inspectable pass evidence",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "صحة ونمذجة مجال",
                "25",
                "حالات استخدام متوقعة وتعدادات متنافية وثوابت محرك",
                "نواة كاملة قبل توسع",
              ],
              cellsEn: [
                "Correctness and domain modeling",
                "25",
                "Expected use cases, exclusive enums, engine invariants",
                "Complete core before expansion",
              ],
            },
            {
              cellsAr: [
                "أخطاء وحواف",
                "15",
                "أخطاء مميزة وفارغ وضخم وحدود مختبرة",
                "فشل مصمم كما نجاح",
              ],
              cellsEn: [
                "Errors and edges",
                "15",
                "Distinct errors, empty, huge, tested bounds",
                "Failure designed like success",
              ],
            },
            {
              cellsAr: [
                "اختبارات وجودة",
                "20",
                "وحدة وتكامل وتوثيق وبوابات خضراء",
                "`test`/`clippy`/`fmt`/`audit`",
              ],
              cellsEn: [
                "Tests and quality",
                "20",
                "Unit, integration, documentation, green gates",
                "test/clippy/fmt/audit",
              ],
            },
            {
              cellsAr: [
                "تزامن وأداء",
                "15",
                "نموذج بطبيعة عمل وقياس إصدار عند ادعاء",
                "مهلات وحدود موارد معلنة",
              ],
              cellsEn: [
                "Concurrency and performance",
                "15",
                "Model by work nature, release measurement if claimed",
                "Declared timeouts and resource bounds",
              ],
            },
            {
              cellsAr: [
                "أمان وحدود",
                "10",
                "مدخلات غير موثوقة وهروب صيغ وتدقيق اعتماديات",
                "حدود قبل ميزات إضافية",
              ],
              cellsEn: [
                "Security and bounds",
                "10",
                "Untrusted inputs, format escaping, dependency audit",
                "Bounds before extra features",
              ],
            },
            {
              cellsAr: [
                "توثيق وإصدار وعرض",
                "15",
                "استخدام وبنية وقرارات وإصدار ببصمات وعرض صادق",
                "معرض أعمال قابل فتح وتحقق",
              ],
              cellsEn: [
                "Documentation, release, presentation",
                "15",
                "Usage, structure, decisions, checksummed release, honest presentation",
                "Openable verifiable portfolio",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ادعاء أداء أو أمان بلا دليل يخصم سلّم التقييم",
            en: "Warning: performance or security claims without evidence deduct rubric marks",
          },
          body: {
            ar: "كل ادعاء سرعة بقياس إصدار وكل ادعاء أمان بحدود واختبار وتدقيق. عرض صادق بحدود معلنة أقوى مهنيًا من مبالغة تنكشف عند فحص.",
            en: "Every speed claim by release measurement and every security claim by bounds, tests, and audit. Honest presentation with declared limits is professionally stronger than exaggeration exposed on inspection.",
          },
        },
      },
      {
        title: {
          ar: "عرض معرض أعمال وتخصص تالٍ بعد شهادة",
          en: "Portfolio presentation and next specialization after the certificate",
        },
        paragraphs: {
          ar: [
            "عرض مشروع بمشكلة وحل وبنية مكتبة وواجهة وقرارات نمذجة وتزامن وقياسات وحدود وخطوات تالية. روابط مستودع وإصدار وتوثيق تعمل وتفتح. شهادة كورس ببوابات وحدات ومشروع سلّم التقييم بداية تخصص أنظمة أو أدوات أو شبكة أو `WASM`.",
            "مراجعة ذاتية بسلّم التقييم قبل عرض تكشف بندًا ضعيفًا يصلح بتركيز: اختبارات أو توثيق أو حدود. منتج ختامي وثيقة تعلم مهني لا مجرد كود منتهٍ.",
          ],
          en: [
            "Presenting the project with problem, solution, library/interface architecture, modeling and concurrency decisions, measurements, limits, and next steps. Repository, release, and documentation links work and open. A course certificate with unit gates and rubric project begins specialization in systems, tools, networking, or WASM.",
            "Rubric self-review before presentation reveals a weak item fixable by focus: tests, documentation, or bounds. A capstone is a professional learning document, not merely finished code.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let presentation = [\n        "problem and user",\n        "solution and core features",\n        "architecture: library logic, thin interface",\n        "modeling, error, and concurrency decisions",\n        "tests, quality gates, and measurements",\n        "security bounds and honest limits",\n        "release link, checksums, and next steps",\n    ];\n    for (index, section) in presentation.iter().enumerate() {\n        println!("{}. {section}", index + 1);\n    }\n}',
          explanation: {
            ar: "عرض مهني بمشكلة وبنية وقرارات وقياسات وحدود صادقة؛ شهادة ومعرض أعمال معًا.",
            en: "Professional presentation with problem, architecture, decisions, measurements, and honest limits; certificate and portfolio together.",
          },
          expectedOutput:
            "1. problem and user\n2. solution and core features\n3. architecture: library logic, thin interface\n4. modeling, error, and concurrency decisions\n5. tests, quality gates, and measurements\n6. security bounds and honest limits\n7. release link, checksums, and next steps",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أكمل نواة ثم اعرض ثم وسّع",
            en: "Tip: complete the core, present, then expand",
          },
          body: {
            ar: "منتج نواة كامل معروض بسلّم التقييم صادق يفتح تخصصًا وفرصًا أسرع من مشروع واسع لا ينتهي. توسع لاحق بمعايير قبول جديدة لا إعادة بناء فوضوية.",
            en: "A complete core product presented with an honest rubric opens specialization and opportunities faster than a wide never-finishing project. Later expansion by new acceptance criteria, not chaotic rebuilding.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: نطاق واسع سطحي لا يكتمل ولا يعرض",
          en: "Pitfall: wide shallow scope neither completing nor presenting",
        },
        body: {
          ar: "ميزات كثيرة نصف عاملة بلا اختبار وتوثيق وإصدار تخصم كل بنود سلّم التقييم. نواة ضيقة عميقة كاملة ثم توسع مقاس.",
          en: "Many half-working features without tests, documentation, and release deduct every rubric item. Narrow deep complete core, then measured expansion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تزامن أو `async` موضة بلا طبيعة عمل",
          en: "Pitfall: concurrency or async fashion without work nature",
        },
        body: {
          ar: "تعقيد انتظار وحساب بلا مكسب مقاس يضيف أخطاء إلغاء وجمود وتنقيح. نموذج بعمل مقاس وتسلسلي بسيط عند كفايته.",
          en: "Waiting and compute complexity without measured gain adds cancellation, deadlock, and debugging errors. Model by measured work and simple sequential when sufficient.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: منتج بلا حدود مدخلات وموارد ومهلات",
          en: "Security pitfall: a product without input, resource, and timeout bounds",
        },
        body: {
          ar: "مدخل ضخم ومهام غير محدودة وانتظار بلا مهلة استنزاف وحجب في أول عرض حقيقي. حدود ورفض فائض وتدقيق اعتماديات معايير قبول لا تحسين لاحق.",
          en: "Huge input, unbounded tasks, and timeout-less waiting exhaust and deny at first real presentation. Bounds, excess rejection, and dependency audit are acceptance criteria, not later improvement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة مشروع ختامي بمعايير قبول قبل كود",
          en: "Exercise 1: capstone plan with acceptance criteria before code",
        },
        prompt: {
          ar: "اكتب خطة منتج: مشكلة ومستخدم وميزات نواة ونمذجة وأخطاء وتزامن واختبارات وبوابات وإصدار، بمعايير قبول قابلة قياس لكل ميزة وسلّم التقييم ذاتي مستهدف.",
          en: "Write a product plan: problem, user, core features, modeling, errors, concurrency, tests, gates, and release, with measurable acceptance criteria per feature and a target self-rubric.",
        },
        requirements: {
          ar: [
            "نطاق نواة قابل إكمال بزمن معلن وميزات مؤجلة صريحة.",
            "معيار قياس لكل ميزة وخطأ وحد وحافة.",
            "نموذج تزامن مبرر بطبيعة عمل لا موضة.",
          ],
          en: [
            "Completable core scope with declared time and explicit deferred features.",
            "A measurement criterion per feature, error, bound, and edge.",
            "Concurrency model justified by work nature, not fashion.",
          ],
        },
        hint: {
          ar: "ابدأ حالات استخدام متوقعة نتائج ثم اشتق نمذجة وأخطاء واختبارات منها عكسيًا.",
          en: "Start with expected-result use cases then derive modeling, errors, and tests backward from them.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let plan = [\n        ("problem/user", "log analyzer for backend developers"),\n        ("core", "parse, filter, aggregate, export report"),\n        ("modeling", "enum levels, typed parse errors, engine invariants"),\n        ("concurrency", "scoped threads for large-file chunks, measured"),\n        ("tests/gates", "unit+integration+doc, clippy/fmt/audit green"),\n        ("release", "CLI binaries per platform with checksums"),\n        ("acceptance", "known log -> expected report; huge input bounded"),\n        ("rubric target", "85/100 with evidence per item"),\n    ];\n    for (section, detail) in plan {\n        println!("{section}: {detail}");\n    }\n}',
          explanation: {
            ar: "خطة منتج بمعايير قياس ونطاق نواة ونموذج عمل؛ بناء موجه بقبول لا ارتجال ميزات.",
            en: "A product plan with measurement criteria, core scope, and work model; building guided by acceptance, not feature improvisation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقييم ذاتي سلّم التقييم بدليل وإصلاح بند ضعيف",
          en: "Exercise 2: rubric self-assessment with evidence and weak-item repair",
        },
        prompt: {
          ar: "قيّم مشروعك ببنود سلّم التقييم 100 ودرجة ودليل لكل بند، وحدد أضعف بند وخطة إصلاح مركزة باختبار أو قياس أو توثيق، ثم أعد تقييمًا بعد إصلاح.",
          en: "Assess your project by 100-point rubric items with score and evidence per item, identify the weakest item and a focused repair plan by test, measurement, or documentation, then reassess after repair.",
        },
        requirements: {
          ar: [
            "درجة كل بند بدليل قابل فتح لا انطباع عام.",
            "أضعف بند واحد يصلح بتركيز قبل توسع ميزات.",
            "مجموع قبل وبعد ومستوى اجتياز 70 وبوابات وحدات موثقة.",
          ],
          en: [
            "Each item score with openable evidence, not general impression.",
            "One weakest item repaired with focus before feature expansion.",
            "Before/after totals, 70 pass level, and documented unit gates.",
          ],
        },
        hint: {
          ar: "دليل بند اختبار يعمل أو قياس إصدار أو توثيق يفتح؛ غياب دليل درجة منخفضة صادقة.",
          en: "Item evidence is a running test, release measurement, or openable documentation; absent evidence is an honestly low score.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let assessment = [\n        ("correctness/modeling", 22, 25, "use-case tests green"),\n        ("errors/edges", 12, 15, "distinct errors, huge input bounded"),\n        ("tests/quality", 16, 20, "gates green, integration thin"),\n        ("concurrency/performance", 12, 15, "release measurement recorded"),\n        ("security/bounds", 8, 10, "audit clean, limits declared"),\n        ("docs/release/presentation", 11, 15, "README done, release pending"),\n    ];\n    let total: u32 = assessment.iter().map(|(_, score, _, _)| score).sum();\n    for (item, score, max, evidence) in assessment {\n        println!("{item}: {score}/{max} evidence: {evidence}");\n    }\n    println!("total: {total}/100 pass level 70, weakest: docs/release");\n    println!("repair: publish checksummed release, then reassess");\n}',
          explanation: {
            ar: "تقييم بدليل وإصلاح أضعف بند مركز؛ سلّم التقييم أداة تحسين لا رقم عرض فقط.",
            en: "Evidence-based assessment and focused weakest-item repair; rubric as improvement tool, not merely a display number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي منتج كامل مكتبة وواجهة ونمذجة وأخطاء وتزامن واختبارات وإصدار.",
      "معايير قبول قابلة قياس قبل كود ونطاق نواة ضيق عميق يكمل ويعرض.",
      "سلّم التقييم 100 ببنود صحة وأخطاء واختبار وأداء وأمان وتوثيق ودليل لكل درجة.",
      "اجتياز 70 وبوابات وحدات 60% طريق شهادة كورس ومعرض أعمال مهني.",
      "عرض صادق بمشكلة وبنية وقرارات وقياسات وحدود بداية تخصص تالٍ.",
    ],
    takeawaysEn: [
      "A capstone is a complete product: library, interface, modeling, errors, concurrency, tests, and release.",
      "Measurable acceptance criteria before code and narrow deep core scope that completes and presents.",
      "A 100-point rubric across correctness, errors, testing, performance, security, documentation, with evidence per mark.",
      "Passing 70 with 60% unit gates is the course certificate and professional portfolio path.",
      "Honest presentation with problem, architecture, decisions, measurements, and limits begins the next specialization.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي منتج كامل يجمع مهارات دورة بمعايير قبول وسلّم التقييم معلن.",
          en: "A complete-product final project gathering course skills with acceptance criteria and a declared rubric.",
        },
      },
      {
        term: "Rubric 100",
        definition: {
          ar: "سلّم التقييم تقييم مئة نقطة موزعة بنودًا بدليل قابل فحص لكل درجة.",
          en: "A 100-point assessment rubric distributed by items with inspectable evidence per mark.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول قابلة قياس نتائج وأخطاء وحواف وأداء وبوابات قبل بناء.",
          en: "Measurable acceptance criteria for results, errors, edges, performance, and gates before building.",
        },
      },
      {
        term: "Unit Gates 60%",
        definition: {
          ar: "بوابات وحدات اختبار اجتياز ستين بالمئة قبل شهادة ومشروع ختامي.",
          en: "Unit gate exams at sixty percent pass before certificate and capstone.",
        },
      },
      {
        term: "Portfolio Presentation",
        definition: {
          ar: "عرض معرض أعمال بمشكلة وبنية وقرارات وقياسات وحدود صادقة وروابط تعمل.",
          en: "Portfolio presentation with problem, architecture, decisions, measurements, honest limits, and working links.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-capstone-project-demo.rs — نواة أداة إنتاجية
// التشغيل: rustc demo.rs -o demo && ./demo
use std::collections::HashMap;

struct Store {
    data: HashMap<String, String>,
}
impl Store {
    fn new() -> Self { Store { data: HashMap::new() } }
    fn put(&mut self, key: &str, value: &str) {
        self.data.insert(key.to_string(), value.to_string());
    }
    fn get(&self, key: &str) -> Option<&String> { self.data.get(key) }
}

fn main() {
    let mut store = Store::new();
    store.put("course", "rust");
    println!("course = {}", store.get("course").map(String::as_str).unwrap_or("missing"));
    println!("missing = {}", store.get("nope").map(String::as_str).unwrap_or("missing"));
}
// المخرج المتوقع:
// course = rust
// missing = missing`,
    quiz: [
      {
        questionAr:
          "مشروع ختامي واسع ميزات نصف عاملة بلا اختبارات وإصدار. ما إعادة توجيه سلّم التقييم؟",
        questionEn:
          "A capstone with wide half-working features, no tests or release. What is the rubric redirection?",
        optionsAr: [
          "نواة ضيقة عميقة كاملة مختبرة وموثقة ومصدرة ثم توسع بمعايير قبول جديدة",
          "ميزات أكثر تعوض غياب اختبار",
          "عرض ادعاءات أداء بلا قياس",
          "تأجيل توثيق وإصدار لما بعد شهادة",
        ],
        optionsEn: [
          "A narrow deep complete core, tested, documented, and released, then expansion by new acceptance criteria",
          "More features compensate absent tests",
          "Presenting performance claims without measurement",
          "Postponing documentation and release until after certificate",
        ],
        answer: 0,
        explanationAr: "سلّم التقييم يكافئ اكتمالًا بدليل لا اتساعًا بادعاء.",
        explanationEn:
          "The rubric rewards completeness with evidence, not breadth with claims.",
      },
      {
        questionAr: "ادعاء سرعة منتج بلا قياس إصدار أو تنميط. ما أثره تقييميًا؟",
        questionEn:
          "A product speed claim without release measurement or profiling. What is its assessment effect?",
        optionsAr: [
          "قبول إن كود يبدو سريعًا قراءة",
          "خصم بند أداء حتى دليل قياس متكرر إصدار وبقعة ساخنة موثقة",
          "درجة كاملة لثقة مطور",
          "تجاهل أداء من سلّم التقييم نهائيًا",
        ],
        optionsEn: [
          "Acceptance if code looks fast when read",
          "Deduction from the performance item until repeated release measurement and documented hot-spot evidence",
          "Full marks for developer confidence",
          "Ignoring performance from the rubric entirely",
        ],
        answer: 1,
        explanationAr: "كل ادعاء بدليل قابل فحص قاعدة سلّم التقييم ومهنية.",
        explanationEn:
          "Every claim with inspectable evidence is the rubric and professional rule.",
      },
      {
        questionAr:
          "منتج بلا حدود مدخلات ومهلات واعتماديات مدققة يعرض إنتاجيًا. ما فجوة؟",
        questionEn:
          "A product without input bounds, timeouts, or audited dependencies presents as production. What is the gap?",
        optionsAr: [
          "لا فجوة إن ميزات أساسية تعمل",
          "حدود تقلل سرعة عرض فقط",
          "أمان وحدود بند سلّم التقييم ناقص؛ حدود ورفض فائض وتدقيق معايير قبول لا تحسين لاحق",
          "تدقيق اعتماديات مسؤولية مستخدم",
        ],
        optionsEn: [
          "No gap if core features work",
          "Bounds only reduce presentation speed",
          "Security and bounds rubric item deficient; bounds, excess rejection, and audit are acceptance criteria, not later improvement",
          "Dependency audit is the user's responsibility",
        ],
        answer: 2,
        explanationAr:
          "إنتاجية تعني صمود مدخل حقيقي ومهاجم لا عرضًا مثاليًا فقط.",
        explanationEn:
          "Production means withstanding real and attacker input, not only an ideal demo.",
      },
      {
        questionAr: "طريق شهادة كورس بمشروع ختامي ما عتباته المعلنة؟",
        questionEn:
          "What are the declared course-certificate thresholds with the capstone?",
        optionsAr: [
          "إنهاء قراءة دروس فقط بلا بوابات",
          "مشروع أي درجة مع حضور كامل",
          "سلّم التقييم 100 كاملة شرط وحيد",
          "بوابات وحدات 60% فأكثر ومشروع سلّم التقييم 70 من 100 فأكثر بدليل بنود",
        ],
        optionsEn: [
          "Finishing lesson reading only, no gates",
          "A project at any score with full attendance",
          "A perfect 100 rubric as sole condition",
          "Unit gates at 60% or more and capstone rubric 70 of 100 or more with item evidence",
        ],
        answer: 3,
        explanationAr: "شهادة بمعايير قياس وبوابات ومشروع لا انطباع إكمال.",
        explanationEn:
          "Certificate by measurement criteria, gates, and project, not completion impression.",
      },
    ],
  },
];
