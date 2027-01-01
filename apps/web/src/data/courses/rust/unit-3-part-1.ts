import type { CourseLesson } from "@/data/course-types";

export const rustUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "rust-smart-pointers",
    titleAr: "المؤشرات الذكية: `Box` و`Rc` و`Arc` وخلايا داخلية بوعي كلفة",
    titleEn:
      "Smart pointers: Box, Rc, Arc, and interior mutability with cost awareness",
    summaryAr:
      "حين لا تكفي ملكية وحيدة واستعارة مباشرة تأتي مؤشرات ذكية (`Smart Pointers`): `Box<T>` تخصيص كومة بمالك واحد لأنواع تكرارية وكائنات سمات، و`Rc<T>` ملكية مشتركة بعدّ مراجع لخيط واحد، و`Arc<T>` نسختها الآمنة خيوطيًا، و`RefCell<T>` و`Mutex<T>` قابلية تغيير داخلية (`Interior Mutability`) تنقل فحص استعارة لوقت تشغيل أو قفل. كل مؤشر كلفة وقيود: عدّ ذري أو لا، فحص تشغيل قد ينهار، أقفال قد تتنازع. نتعلم اختيار أدنى مؤشر يكفي، وكسر دورات بمراجع ضعيفة (`Weak`)، وأنماط رسوم بيانية وحالات مشتركة بلا تسريب ولا سباق.",
    summaryEn:
      "When single ownership and direct borrowing do not suffice, smart pointers arrive: Box<T> heap allocation with one owner for recursive types and trait objects, Rc<T> shared ownership by reference counting for one thread, Arc<T> its thread-safe version, and RefCell<T> and Mutex<T> interior mutability moving borrow checking to runtime or locking. Each pointer has cost and constraints: atomic counting or not, runtime checks that may panic, locks that may contend. We learn choosing the weakest sufficient pointer, breaking cycles with weak references, and graph and shared-state patterns without leaks or races.",
    duration: "100 دقيقة",
    source: "https://doc.rust-lang.org/book/ch15-00-smart-pointers.html",
    prerequisitesAr: [
      "إتمام الوحدة الثانية؛ ملكية واستعارة وسمات أساس مؤشرات ذكية.",
      "فهم أن مالكًا واحدًا لا يكفي رسومًا بيانية وحالات مشتركة متعددة مالكين.",
      "معرفة خيوط تقريبية؛ سنميز أمان خيوطي لكل مؤشر بدقة.",
    ],
    prerequisitesEn: [
      "Completing unit two; ownership, borrowing, and traits underpin smart pointers.",
      "Understanding one owner does not suffice for graphs and multi-owner shared state.",
      "Rough thread knowledge; we distinguish each pointer's thread safety precisely.",
    ],
    objectivesAr: [
      "استخدام `Box` لأنواع تكرارية وكائنات سمات ونقل قيم كبيرة رخيصًا.",
      "اختيار `Rc` لملكية مشتركة خيط واحد و`Arc` لخيوط متعددة بكلفة عدّ واعية.",
      "استخدام `RefCell` و`Mutex` لقابلية تغيير داخلية بفحص أو قفل منضبط.",
      "كسر دورات مرجعية بمراجع ضعيفة `Weak` منعًا لتسريب عدّ مراجع.",
      "اختيار أدنى مؤشر يكفي بدل أقصى قوة افتراضيًا في كل تصميم.",
    ],
    objectivesEn: [
      "Use Box for recursive types, trait objects, and cheap large-value moves.",
      "Choose Rc for single-thread shared ownership and Arc for multiple threads with aware counting cost.",
      "Use RefCell and Mutex for interior mutability with disciplined checking or locking.",
      "Break reference cycles with Weak references preventing reference-count leaks.",
      "Choose the weakest sufficient pointer instead of maximum power by default in every design.",
    ],
    explanationAr: [
      "`Box<T>` أبسط مؤشر ذكي: قيمة على الكومة بمالك واحد، حجم مؤشر على المكدس. يحتاجه نوع تكراري — قائمة مرتبطة أو شجرة تعبير — لأن حجم بنية تحتوي نفسها مباشرة لانهائي، وصندوق يكسره بمؤشر معلوم الحجم. يحتاجه كائن سمة `Box<dyn Trait>` لتخزين أنواع مختلفة خلف عقد، ونقل قيمة كبيرة رخيصًا بنقل مؤشرها. تحريره حتمي بموت مالكه كأي ملكية، وفك مرجعه شفاف بأساليب قيمة داخله.",
      "ملكية مشتركة بعدّ مراجع: `Rc<T>` لخيط واحد يعدّ مالكين ويحرر عند صفر، استنساخه يزيد عدّادًا لا ينسخ بيانات. `Arc<T>` عدّ ذري آمن خيوطيًا بكلفة عمليات ذرية أغلى، لنقل ملكية مشتركة بين خيوط. كلاهما قراءة مشتركة افتراضيًا؛ تعديل داخلي يحتاج خلية. دورات مراجع قوية بين عقد `Rc` لا تصل صفرًا أبدًا فتتسرب؛ مرجع ضعيف `Weak` لا يزيد عدّ مالكين ويكسر دورة — أب يملك أبناء بقوة وأبناء يشيرون لأب بضعف.",
      "قابلية تغيير داخلية (`Interior Mutability`) تعديل عبر مرجع مشترك بفحص بديل: `RefCell<T>` خيط واحد يفحص قواعد استعارة وقت تشغيل وينهار `panic` عند تعارض، مفيد أنماطًا يثبتها منطقك ولا يراها مترجم ساكنًا. `Mutex<T>` خيوط متعددة يقفل حصريًا وينتظر متنازعين، و`RwLock` قرّاء كثيرون أو كاتب. تركيبات نموذجية: `Rc<RefCell<T>>` حالة مشتركة قابلة تعديل خيط واحد، و`Arc<Mutex<T>>` حالة مشتركة خيوطية. كل نقل فحص لتشغيل أو قفل مسؤولية انضباط: نطاقات قفل قصيرة ولا قفل عبر انتظار.",
      "اختيار مؤشر قرار كلفة وقيود لا قوة قصوى: ملكية وحيدة مباشرة أولًا، و`Box` لتكرار أو كائن سمة، و`Rc` لمشاركة خيط واحد، و`Arc` لمشاركة خيوط، وخلية فقط حين تعديل مشترك لازم فعلًا. مؤشر أقوى من حاجة يخفي تصميم ملكية ويكلف عدًّا وفحصًا وأقفالًا ويصعّب استدلال سباقات. رسوم بيانية وهياكل مترابطة قد تحتاج ساحة (`Arena`) بفهارس بدل مؤشرات متشابكة، نمط أبسط وأسرع أحيانًا من `Rc<RefCell>` في كل عقدة.",
    ],
    explanationEn: [
      "Box<T> is the simplest smart pointer: a heap value with one owner, pointer-sized on the stack. Recursive types need it—a linked list or expression tree—because a structure directly containing itself has infinite size, and a box breaks it with a known-size pointer. Trait objects Box<dyn Trait> need it to store differing types behind a contract, and moving a large value cheaply by moving its pointer. Its freeing is deterministic at owner death like any ownership, and dereferencing is transparent to inner value methods.",
      "Shared ownership by reference counting: Rc<T> for one thread counts owners and frees at zero; cloning it increments a counter, not copying data. Arc<T> is atomic counting, thread-safe at pricier atomic-operation cost, for sharing ownership across threads. Both are shared-reading by default; interior modification needs a cell. Strong reference cycles among Rc nodes never reach zero and leak; a Weak reference does not increase owner count and breaks cycles—parent owns children strongly, children point to parent weakly.",
      "Interior mutability modifies through a shared reference with alternative checking: RefCell<T> single-thread checks borrowing rules at runtime and panics on conflict, useful for patterns your logic proves but the compiler cannot statically see. Mutex<T> multi-thread locks exclusively making contenders wait, and RwLock allows many readers or one writer. Typical combinations: Rc<RefCell<T>> single-thread shared mutable state, and Arc<Mutex<T>> threaded shared state. Every check moved to runtime or locking is a discipline responsibility: short lock scopes and no locking across waiting.",
      "Pointer choice is a cost and constraint decision, not maximum power: direct single ownership first, Box for recursion or trait objects, Rc for single-thread sharing, Arc for thread sharing, and a cell only when shared modification is truly needed. A stronger-than-needed pointer hides ownership design and costs counting, checking, and locks, hindering race reasoning. Graphs and interlinked structures may need an arena with indexes instead of tangled pointers, sometimes simpler and faster than Rc<RefCell> in every node.",
    ],
    sections: [
      {
        title: {
          ar: "`Box` لأنواع تكرارية وكائنات سمات",
          en: "Box for recursive types and trait objects",
        },
        paragraphs: {
          ar: [
            "قائمة مرتبطة وشجرة تعبير بأنواع تكرارية يصندوقها `Box` بحجم معلوم، وتقييم شجرة بمطابقة شاملة. بلا صندوق حجم بنية لانهائي يرفضه مترجم؛ معه مؤشر كومة بمالك واحد وتحرير حتمي متسلسل.",
            "نقل قيمة كبيرة مصندقة ينقل مؤشرًا لا بيانات، وكائن سمة مصندق يجمع أنواعًا مختلفة. `Box` أدنى مؤشر ذكي وأول ما تلجأ إليه حين ملكية وحيدة تحتاج كومة.",
          ],
          en: [
            "A linked list and expression tree with recursive types boxed by Box at known size, evaluating a tree by exhaustive matching. Without a box a structure's size is infinite and compiler-rejected; with it, a heap pointer with one owner and chained deterministic freeing.",
            "Moving a boxed large value moves a pointer, not data, and a boxed trait object gathers different types. Box is the weakest smart pointer and first resort when single ownership needs heap.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '#[derive(Debug)]\nenum Expr {\n    Number(i64),\n    Add(Box<Expr>, Box<Expr>),\n    Multiply(Box<Expr>, Box<Expr>),\n}\n\nfn evaluate(expr: &Expr) -> i64 {\n    match expr {\n        Expr::Number(n) => *n,\n        Expr::Add(left, right) => evaluate(left) + evaluate(right),\n        Expr::Multiply(left, right) => evaluate(left) * evaluate(right),\n    }\n}\n\nfn main() {\n    // (2 + 3) * 4\n    let expr = Expr::Multiply(\n        Box::new(Expr::Add(\n            Box::new(Expr::Number(2)),\n            Box::new(Expr::Number(3)),\n        )),\n        Box::new(Expr::Number(4)),\n    );\n    println!("expression value: {}", evaluate(&expr));\n    let boxed = Box::new(vec![1, 2, 3]);\n    println!("boxed vec: {boxed:?} len={}", boxed.len());\n}',
          explanation: {
            ar: "تكرار مصندق بحجم معلوم وتقييم شامل؛ كومة بمالك واحد وتحرير حتمي.",
            en: "Boxed recursion at known size with exhaustive evaluation; heap with one owner and deterministic freeing.",
          },
          expectedOutput: "expression value: 20\nboxed vec: [1, 2, 3] len=3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `Box` ملكية وحيدة على كومة لا مشاركة",
            en: "Note: Box is single ownership on heap, not sharing",
          },
          body: {
            ar: "صندوق لا يشارك ملكية ولا يعدّ مراجع؛ مالك واحد يحرر عند موته. مشاركة تحتاج `Rc` أو `Arc` بقرار وكلفة إضافيين واعيين.",
            en: "A box does not share ownership or count references; one owner frees at death. Sharing needs Rc or Arc by deliberate extra decision and cost.",
          },
        },
      },
      {
        title: {
          ar: "ملكية مشتركة وخلايا داخلية بتركيبات نموذجية",
          en: "Shared ownership and interior cells in typical combinations",
        },
        paragraphs: {
          ar: [
            "`Rc` يشارك قراءة بين مالكين خيط واحد بعدّ مراجع، و`RefCell` داخله يسمح تعديلًا مشتركًا بفحص تشغيل. تركيبة حالة مشتركة قابلة تعديل في رسوم وواجهات خيط واحد. نطاقات استعارة خلية قصيرة تمنع انهيار تعارض.",
            "جدول قرار مؤشرات بكلفة وأمان خيوطي وحالة استخدام يلخص اختيار أدنى كافٍ.",
          ],
          en: [
            "Rc shares reading among single-thread owners by reference counting, and RefCell inside it allows shared modification with runtime checking. The shared-mutable-state combination in single-thread graphs and interfaces. Short cell-borrow scopes prevent conflict panics.",
            "A pointer decision table by cost, thread safety, and use case summarizes weakest-sufficient choice.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::cell::RefCell;\nuse std::rc::Rc;\n\nfn main() {\n    let shared = Rc::new(RefCell::new(vec!["alpha".to_string()]));\n    let owner_a = Rc::clone(&shared);\n    let owner_b = Rc::clone(&shared);\n    println!("owners: {}", Rc::strong_count(&shared));\n\n    owner_a.borrow_mut().push("beta".to_string());\n    println!("seen by owner_b: {:?}", owner_b.borrow());\n\n    let read_only = Rc::new(String::from("shared config"));\n    let reader = Rc::clone(&read_only);\n    println!("shared read: {reader} owners={}", Rc::strong_count(&read_only));\n}',
          explanation: {
            ar: "ملكية مشتركة معدودة وتعديل داخلي مفحوص تشغيلًا؛ مشاركة خيط واحد بلا نسخ بيانات.",
            en: "Counted shared ownership and runtime-checked interior modification; single-thread sharing without data copying.",
          },
          expectedOutput:
            'owners: 3\nseen by owner_b: ["alpha", "beta"]\nshared read: shared config owners=2',
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار مؤشر ذكي بأدنى كافٍ",
            en: "Decision table: choosing the weakest sufficient smart pointer",
          },
          headers: {
            ar: ["الحاجة", "المؤشر", "الكلفة والقيد", "قرارك العملي"],
            en: [
              "Need",
              "Pointer",
              "Cost and constraint",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تكرار أو كائن سمة مالك واحد",
                "`Box<T>`",
                "تخصيص كومة بلا عدّ",
                "الأدنى والأول دائمًا",
              ],
              cellsEn: [
                "Recursion or trait object, one owner",
                "Box<T>",
                "Heap allocation, no counting",
                "Weakest and always first",
              ],
            },
            {
              cellsAr: [
                "مشاركة قراءة خيط واحد",
                "`Rc<T>`",
                "عدّ غير ذري غير آمن خيوطيًا",
                "رسوم وواجهات خيط واحد",
              ],
              cellsEn: [
                "Shared reading, single thread",
                "Rc<T>",
                "Non-atomic count, not thread-safe",
                "Single-thread graphs and interfaces",
              ],
            },
            {
              cellsAr: [
                "مشاركة قراءة خيوط",
                "`Arc<T>`",
                "عدّ ذري أغلى آمن خيوطيًا",
                "حالة وإعدادات عبر خيوط",
              ],
              cellsEn: [
                "Shared reading, threads",
                "Arc<T>",
                "Pricier atomic count, thread-safe",
                "State and config across threads",
              ],
            },
            {
              cellsAr: [
                "تعديل مشترك خيط واحد",
                "`Rc<RefCell<T>>`",
                "فحص تشغيل قد ينهار تعارضًا",
                "نطاقات استعارة قصيرة منضبطة",
              ],
              cellsEn: [
                "Shared modification, single thread",
                "Rc<RefCell<T>>",
                "Runtime check may panic on conflict",
                "Short disciplined borrow scopes",
              ],
            },
            {
              cellsAr: [
                "تعديل مشترك خيوط",
                "`Arc<Mutex<T>>`",
                "قفل وتنازع وانتظار محتمل",
                "نطاقات قفل قصيرة بلا انتظار داخلها",
              ],
              cellsEn: [
                "Shared modification, threads",
                "Arc<Mutex<T>>",
                "Locking, contention, possible waiting",
                "Short lock scopes, no waiting inside",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `RefCell` تعارض استعارة انهيار تشغيل",
            en: "Warning: RefCell borrow conflict is a runtime panic",
          },
          body: {
            ar: "فحص منقول لتشغيل يعني تعارض قراءة وكتابة متداخلين ينهار بدل رفض ترجمة. أبقِ استعارات خلية قصيرة ولا تحتفظ بها عبر استدعاءات قد تستعير مجددًا.",
            en: "Checking moved to runtime means overlapping read/write conflict panics instead of compile rejection. Keep cell borrows short and never hold them across calls that may borrow again.",
          },
        },
      },
      {
        title: {
          ar: "دورات ومراجع ضعيفة وساحات فهارس",
          en: "Cycles, weak references, and index arenas",
        },
        paragraphs: {
          ar: [
            "عقد رسم بمراجع قوية متبادلة لا تصل عدّ صفر فتتسرب ذاكرة لا تحرر. مرجع ضعيف باتجاه واحد — ابن لأب — يكسر دورة ويحرر عند موت مالكين أقوياء، وترقيته `upgrade` تعيد `Option` إن ماتت بيانات. تصميم اتجاه ملكية قوية وروابط عكسية ضعيفة قاعدة رسوم شجرية.",
            "ساحة فهارس (`Arena`) تخزن عقدًا في قائمة وروابطها أعداد معرّفات، فلا مؤشرات متشابكة ولا دورات عدّ، وبحث فهرس سريع وترتيب ذاكرة ودود. أنظمة رسوم وألعاب ومترجمات تفضلها أحيانًا على `Rc<RefCell>` كل عقدة لبساطة وأداء.",
          ],
          en: [
            "Graph nodes with mutual strong references never reach zero count and leak unfreed memory. A weak reference in one direction—child to parent—breaks the cycle freeing at strong owners' death, and its upgrade returns Option if data died. Designing strong ownership direction with weak back-links is the tree-graph rule.",
            "An index arena stores nodes in a list with links as id numbers, so no tangled pointers or counting cycles, with fast index lookup and cache-friendly memory. Graph, game, and compiler systems sometimes prefer it over Rc<RefCell> per node for simplicity and performance.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::cell::RefCell;\nuse std::rc::{Rc, Weak};\n\nstruct Node {\n    name: String,\n    parent: RefCell<Weak<Node>>,\n    children: RefCell<Vec<Rc<Node>>>,\n}\n\nfn main() {\n    let parent = Rc::new(Node {\n        name: "parent".into(),\n        parent: RefCell::new(Weak::new()),\n        children: RefCell::new(Vec::new()),\n    });\n    let child = Rc::new(Node {\n        name: "child".into(),\n        parent: RefCell::new(Rc::downgrade(&parent)),\n        children: RefCell::new(Vec::new()),\n    });\n    parent.children.borrow_mut().push(Rc::clone(&child));\n\n    println!("parent strong owners: {}", Rc::strong_count(&parent));\n    if let Some(upgraded) = child.parent.borrow().upgrade() {\n        println!("child sees parent: {}", upgraded.name);\n    }\n    println!("children of parent: {}", parent.children.borrow().len());\n}',
          explanation: {
            ar: "ملكية قوية أب لأبناء ورابط ضعيف عكسي يكسر دورة؛ تحرير مضمون بلا تسريب عدّ.",
            en: "Strong parent-to-children ownership and weak back-link breaking the cycle; guaranteed freeing with no count leak.",
          },
          expectedOutput:
            "parent strong owners: 1\nchild sees parent: parent\nchildren of parent: 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم اتجاه ملكية قوية قبل مؤشرات",
            en: "Tip: draw strong ownership direction before pointers",
          },
          body: {
            ar: "أسهم ملكية قوية من مالك لمملوك وروابط عكسية ضعيفة أو فهارس؛ رسم واضح يمنع دورات وتسريبات قبل سطر كود واحد.",
            en: "Strong ownership arrows from owner to owned and weak or index back-links; a clear drawing prevents cycles and leaks before one code line.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `Arc<Mutex>` افتراضيًا لكل حالة مشتركة",
          en: "Pitfall: Arc<Mutex> by default for all shared state",
        },
        body: {
          ar: "أقوى تركيبة بلا حاجة خيوط أو تعديل كلفة عدّ ذري وأقفال وتصميم غامض. أدنى مؤشر يكفي: ملكية ثم صندوق ثم مشاركة ثم خلية بقرارات متدرجة.",
          en: "The strongest combination without thread or modification need costs atomic counting, locks, and obscure design. Weakest sufficient: ownership, then box, then sharing, then cell in graded decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: دورات `Rc` قوية تسرب ذاكرة صامتًا",
          en: "Pitfall: strong Rc cycles silently leaking memory",
        },
        body: {
          ar: "عقد تشير قويًا لبعضها لا تصل صفرًا فلا تحرر أبدًا. روابط عكسية ضعيفة أو ساحة فهارس تكسر دورة بتصميم اتجاه ملكية.",
          en: "Nodes strongly referencing each other never reach zero and never free. Weak back-links or an index arena break the cycle by ownership-direction design.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: قفل محتفظ عبر انتظار أو استدعاء خارجي",
          en: "Security pitfall: holding a lock across waiting or external calls",
        },
        body: {
          ar: "قفل عبر شبكة أو نوم يجمد متنازعين ويفتح حجب خدمة وجمودًا متبادلًا. انسخ ما تحتاج وحرر قفلًا قبل انتظار، ونطاقات قفل أقصر ما يمكن.",
          en: "Locking across network or sleep freezes contenders opening denial of service and deadlock. Copy what you need and release the lock before waiting, with shortest possible lock scopes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شجرة تعبير مصندقة وتقييم وطباعة",
          en: "Exercise 1: boxed expression tree with evaluation and printing",
        },
        prompt: {
          ar: "وسّع شجرة تعبير بطرح وقسمة آمنة تعيد نتيجة خطأ عند قسمة صفر، واطبع تعبيرًا بأقواس، وقيّم حالات نجاح وفشل.",
          en: "Extend an expression tree with subtraction and safe division returning an error result on zero division, print an expression parenthesized, and evaluate success and failure cases.",
        },
        requirements: {
          ar: [
            "أنواع تكرارية مصندقة بمالك واحد لكل عقدة.",
            "قسمة صفر خطأ مكتوب لا انهيار.",
            "طباعة أقواس تعكس بنية شجرة لا أولوية ضمنية.",
          ],
          en: [
            "Recursive types boxed with one owner per node.",
            "Zero division is a typed error, not a crash.",
            "Parenthesized printing reflects tree structure, not implicit precedence.",
          ],
        },
        hint: {
          ar: "تقييم يعيد `Result<i64, String>` وعامل `?` يسلسل عقدًا فرعية قبل عملية حالية.",
          en: "Evaluation returns Result<i64, String> and ? chains sub-nodes before the current operation.",
        },
        solution: {
          language: "rust",
          code: '#[derive(Debug)]\nenum Expr {\n    Number(i64),\n    Add(Box<Expr>, Box<Expr>),\n    Subtract(Box<Expr>, Box<Expr>),\n    Divide(Box<Expr>, Box<Expr>),\n}\n\nfn evaluate(expr: &Expr) -> Result<i64, String> {\n    match expr {\n        Expr::Number(n) => Ok(*n),\n        Expr::Add(l, r) => Ok(evaluate(l)? + evaluate(r)?),\n        Expr::Subtract(l, r) => Ok(evaluate(l)? - evaluate(r)?),\n        Expr::Divide(l, r) => {\n            let divisor = evaluate(r)?;\n            if divisor == 0 {\n                return Err("division by zero".into());\n            }\n            Ok(evaluate(l)? / divisor)\n        }\n    }\n}\n\nfn print_expr(expr: &Expr) -> String {\n    match expr {\n        Expr::Number(n) => n.to_string(),\n        Expr::Add(l, r) => format!("({} + {})", print_expr(l), print_expr(r)),\n        Expr::Subtract(l, r) => format!("({} - {})", print_expr(l), print_expr(r)),\n        Expr::Divide(l, r) => format!("({} / {})", print_expr(l), print_expr(r)),\n    }\n}\n\nfn main() {\n    let expr = Expr::Divide(\n        Box::new(Expr::Subtract(\n            Box::new(Expr::Number(20)),\n            Box::new(Expr::Number(8)),\n        )),\n        Box::new(Expr::Number(3)),\n    );\n    println!("{} = {:?}", print_expr(&expr), evaluate(&expr));\n    let bad = Expr::Divide(Box::new(Expr::Number(1)), Box::new(Expr::Number(0)));\n    println!("{} = {:?}", print_expr(&bad), evaluate(&bad));\n}',
          explanation: {
            ar: "شجرة مصندقة وتقييم أخطاء صريح وطباعة بنيوية؛ تكرار آمن بمالك واحد.",
            en: "Boxed tree, explicit error evaluation, and structural printing; safe recursion with one owner.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حالة مشتركة خيط واحد بعدّ وتعديل منضبط",
          en: "Exercise 2: single-thread shared state with counting and disciplined modification",
        },
        prompt: {
          ar: "ابنِ حالة إعدادات مشتركة بـ`Rc<RefCell>` بين ثلاثة مالكين، وعدّل من واحد واقرأ من آخر، واطبع عدّ مالكين قبل وبعد إسقاط مالك بنطاق.",
          en: "Build shared settings state with Rc<RefCell> among three owners, modify from one and read from another, printing owner count before and after dropping an owner by scope.",
        },
        requirements: {
          ar: [
            "استعارات خلية قصيرة لا محتفظ بها عبر طباعة طويلة.",
            "عدّ مالكين مطبوع يثبت مشاركة لا نسخ بيانات.",
            "إسقاط مالك بنطاق ينقص عدّ ولا يحرر بيانات باقية.",
          ],
          en: [
            "Short cell borrows not held across long printing.",
            "Printed owner count proves sharing, not data copying.",
            "Dropping an owner by scope decrements count without freeing remaining data.",
          ],
        },
        hint: {
          ar: "استنساخ `Rc` يزيد عدّادًا؛ إسقاط نسخة بنطاق ينقصه وبيانات تعيش ببقاء مالك واحد على الأقل.",
          en: "Cloning Rc increments the counter; dropping a clone by scope decrements it and data lives while at least one owner remains.",
        },
        solution: {
          language: "rust",
          code: 'use std::cell::RefCell;\nuse std::rc::Rc;\n\nfn main() {\n    let settings = Rc::new(RefCell::new(vec!["theme=dark".to_string()]));\n    let owner_a = Rc::clone(&settings);\n    println!("owners with a: {}", Rc::strong_count(&settings));\n    {\n        let owner_b = Rc::clone(&settings);\n        owner_b.borrow_mut().push("lang=ar".to_string());\n        println!("owners with b: {}", Rc::strong_count(&settings));\n    } // owner_b أُسقط، عدد ينخفض، بيانات تعيش\n    println!("owners after b scope: {}", Rc::strong_count(&settings));\n    println!("seen by a: {:?}", owner_a.borrow());\n}',
          explanation: {
            ar: "مشاركة معدودة وتعديل خلية منضبط وعدّ مالكين مثبت؛ حالة مشتركة بلا نسخ ولا تسريب.",
            en: "Counted sharing, disciplined cell modification, and proven owner count; shared state with no copying or leaking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Box` كومة مالك واحد لتكرار وكائنات سمات ونقل كبير رخيص.",
      "`Rc` مشاركة خيط واحد و`Arc` مشاركة خيوط بعدّ ذري أغلى واعٍ.",
      "خلايا داخلية تنقل فحصًا لتشغيل أو قفل بمسؤولية انضباط نطاقات قصيرة.",
      "روابط عكسية ضعيفة أو ساحات فهارس تكسر دورات عدّ وتسريبات رسوم.",
      "أدنى مؤشر يكفي دائمًا؛ قوة زائدة كلفة وغموض تصميم بلا مكسب.",
    ],
    takeawaysEn: [
      "Box is single-owner heap for recursion, trait objects, and cheap large moves.",
      "Rc shares single-thread and Arc shares threads at consciously pricier atomic counting.",
      "Interior cells move checking to runtime or locking with short-scope discipline responsibility.",
      "Weak back-links or index arenas break counting cycles and graph leaks.",
      "Weakest sufficient pointer always; excess power is cost and design obscurity without gain.",
    ],
    glossary: [
      {
        term: "Box<T>",
        definition: {
          ar: "مؤشر كومة مالك واحد لأنواع تكرارية وكائنات سمات ونقل قيم كبيرة.",
          en: "Single-owner heap pointer for recursive types, trait objects, and large-value moves.",
        },
      },
      {
        term: "Rc / Arc",
        definition: {
          ar: "ملكية مشتركة بعدّ مراجع خيط واحد أو ذري آمن خيوطيًا أغلى.",
          en: "Shared ownership by reference counting, single-thread or pricier thread-safe atomic.",
        },
      },
      {
        term: "Interior Mutability",
        definition: {
          ar: "تعديل عبر مرجع مشترك بفحص تشغيل `RefCell` أو قفل `Mutex`.",
          en: "Modification through a shared reference via RefCell runtime checking or Mutex locking.",
        },
      },
      {
        term: "Weak Reference",
        definition: {
          ar: "مرجع لا يزيد عدّ مالكين يكسر دورات ويرقّى لغياب أو حضور.",
          en: "A reference not increasing owner count, breaking cycles and upgrading to absence or presence.",
        },
      },
      {
        term: "Arena",
        definition: {
          ar: "ساحة عقد بقائمة وروابط فهارس معرّفات بديل مؤشرات متشابكة ودورات عدّ.",
          en: "A node arena with list storage and id-index links, alternative to tangled pointers and counting cycles.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-smart-pointers-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let boxed = Box::new(42);  // قيمة على الكومة بمالك واحد
    println!("boxed: {boxed}");
    let shared = Rc::new(RefCell::new(vec!["note".to_string()]));  // ملكية مشتركة + تعديل داخلي
    let second = Rc::clone(&shared);
    second.borrow_mut().push("second".to_string());
    println!("shared notes: {:?}", shared.borrow());
    println!("strong count: {}", Rc::strong_count(&shared));
}
// المخرج المتوقع:
// boxed: 42
// shared notes: ["note", "second"]
// strong count: 2`,
    quiz: [
      {
        questionAr:
          "نوع شجرة يحتوي نفسه مباشرة حجم لانهائي مرفوض. ما الحل الأدنى؟",
        questionEn:
          "A tree type directly containing itself has infinite size and is rejected. What is the weakest solution?",
        optionsAr: [
          "`Box` لعقد فرعية بمؤشر كومة معلوم الحجم ومالك واحد",
          "`Arc<Mutex>` لكل عقدة احتياطيًا",
          "مراجع خام بلا مالك",
          "قائمة مسطحة تلغي بنية شجرة دائمًا",
        ],
        optionsEn: [
          "Box for child nodes with a known-size heap pointer and one owner",
          "Arc<Mutex> per node just in case",
          "Raw references with no owner",
          "A flat list abolishing tree structure always",
        ],
        answer: 0,
        explanationAr: "تكرار يحتاج كسر حجم بمؤشر، وأدنى مؤشر مالك واحد يكفي.",
        explanationEn:
          "Recursion needs size-breaking by pointer, and the weakest single-owner pointer suffices.",
      },
      {
        questionAr:
          "حالة مشتركة قابلة تعديل بين خيوط متعددة. ما التركيبة الصحيحة؟",
        questionEn:
          "Shared mutable state across multiple threads. What is the correct combination?",
        optionsAr: [
          "`Rc<RefCell<T>>` أرخص وآمن خيوطيًا",
          "`Arc<Mutex<T>>` عدّ ذري آمن وقفل حصري بنطاقات قصيرة",
          "`Box<T>` مشترك بمراجع خام",
          "متغير عام قابل تعديل بلا قفل",
        ],
        optionsEn: [
          "Rc<RefCell<T>> cheaper and thread-safe",
          "Arc<Mutex<T>> with safe atomic counting and exclusive short-scope locking",
          "Box<T> shared by raw references",
          "A mutable global with no lock",
        ],
        answer: 1,
        explanationAr:
          "`Rc` و`RefCell` غير آمنين خيوطيًا ويرفض مترجم إرسالهما لخيوط.",
        explanationEn:
          "Rc and RefCell are not thread-safe and the compiler rejects sending them to threads.",
      },
      {
        questionAr:
          "عقد رسم بمراجع قوية متبادلة لا تحرر أبدًا. ما الإصلاح البنيوي؟",
        questionEn:
          "Graph nodes with mutual strong references never free. What is the structural fix?",
        optionsAr: [
          "زيادة عدّ مراجع دوريًا لتحرير قسري",
          "تسريب مقصود لكل رسم منشأ",
          "اتجاه ملكية قوية وروابط عكسية ضعيفة `Weak` أو ساحة فهارس تكسر دورة",
          "تحويل كل عقدة لصندوق مالك واحد",
        ],
        optionsEn: [
          "Periodically increasing reference counts to force freeing",
          "Deliberately leaking every created graph",
          "Strong ownership direction with Weak back-links or an index arena breaking the cycle",
          "Converting every node to a single-owner box",
        ],
        answer: 2,
        explanationAr:
          "دورة عدّ لا تصل صفرًا؛ كسر اتجاه بضعف أو فهرس يعيد تحريرًا حتميًا.",
        explanationEn:
          "A counting cycle never reaches zero; breaking direction with weakness or indexes restores deterministic freeing.",
      },
      {
        questionAr:
          "استعارة `RefCell` قابلة تعديل محتفظ بها أثناء استعارة قراءة ثانية. ماذا يحدث؟",
        questionEn:
          "A mutable RefCell borrow held during a second read borrow. What happens?",
        optionsAr: [
          "رفض ترجمة كاستعارة عادية تمامًا",
          "قبول صامت ببيانات قديمة",
          "انتظار تلقائي حتى تحرير أولى",
          "انهيار `panic` وقت تشغيل لأن فحص استعارة منقول لتشغيل لا ترجمة",
        ],
        optionsEn: [
          "Compile rejection exactly like ordinary borrowing",
          "Silent acceptance with stale data",
          "Automatic waiting until the first releases",
          "Runtime panic because borrow checking is moved to runtime, not compile time",
        ],
        answer: 3,
        explanationAr: "خلية مسؤولية انضباط نطاقات قصيرة لا حماية مترجم ساكنة.",
        explanationEn:
          "A cell is short-scope discipline responsibility, not static compiler protection.",
      },
    ],
  },
  {
    slug: "rust-concurrency-threads",
    titleAr: "التزامن بالخيوط والقنوات: `Send` و`Sync` وسباقات مستحيلة",
    titleEn:
      "Concurrency with threads and channels: Send, Sync, and impossible data races",
    summaryAr:
      "تزامن `Rust` بلا خوف (`Fearless Concurrency`) وعد مترجم: سباقات بيانات (`Data Races`) مستحيلة في كود آمن لأن سمتي `Send` و`Sync` تعلنان ما يعبر خيوطًا وما يشارك بمراجع، وفاحص استعارة يمنع كاتبًا وقارئًا متزامنين. خيوط نظام تشغيل بملكية منقولة `move`، وقنوات (`Channels`) تمرير رسائل بملكية، وحالة مشتركة `Arc<Mutex>` بأقفال منضبطة، ونطاقات خيوط مستعارة (`Scoped Threads`) حديثة. نتعلم إطلاق خيوط وضمها، وتجميعات عمال بقنوات، وتجنب جمود وتنازع، ومتى تزامن يفيد فعلًا ومتى تعقيد بلا مكسب.",
    summaryEn:
      "Rust fearless concurrency is a compiler promise: data races are impossible in safe code because Send and Sync traits declare what crosses threads and what shares by reference, and the borrow checker forbids simultaneous writer and reader. Operating-system threads with moved ownership, message-passing channels with ownership, Arc<Mutex> shared state with disciplined locks, and modern scoped threads. We learn spawning and joining threads, channel worker pools, avoiding deadlock and contention, and when concurrency truly helps versus complexity without gain.",
    duration: "95 دقيقة",
    source: "https://doc.rust-lang.org/book/ch16-01-threads.html",
    prerequisitesAr: [
      "إتمام درس مؤشرات ذكية؛ `Arc` و`Mutex` أدوات حالة مشتركة خيوطية.",
      "فهم ملكية نقل `move` للإغلاقات؛ خيوط تملك ملتقطاتها.",
      "معرفة خيوط أو تزامن تقريبية من لغة سابقة للمقارنة بضمانات مترجم.",
    ],
    prerequisitesEn: [
      "Completing smart pointers; Arc and Mutex are threaded shared-state tools.",
      "Understanding closure move ownership; threads own their captures.",
      "Rough thread or concurrency knowledge from a prior language to compare compiler guarantees.",
    ],
    objectivesAr: [
      "إطلاق خيوط وضمها بنتائج وأخطاء انهيار معالجة صراحة.",
      "تمرير رسائل بقنوات ملكية بين منتجين ومستهلكين وإغلاق منضبط.",
      "مشاركة حالة بـ`Arc<Mutex>` ونطاقات قفل قصيرة بلا جمود.",
      "شرح `Send` و`Sync` ولماذا `Rc` و`RefCell` لا يعبران خيوطًا.",
      "بناء تجميعة عمال محدودة بقناة مهام ونتائج وإيقاف نظيف.",
    ],
    objectivesEn: [
      "Spawn and join threads with results and explicitly handled panic errors.",
      "Pass messages via ownership channels between producers and consumers with disciplined closing.",
      "Share state with Arc<Mutex> and short lock scopes without deadlock.",
      "Explain Send and Sync and why Rc and RefCell do not cross threads.",
      "Build a bounded worker pool with task and result channels and clean shutdown.",
    ],
    explanationAr: [
      "خيط (`Thread`) وحدة تنفيذ نظام تشغيل بكدسة مستقلة، يطلق بـ`thread::spawn` وإغلاق `move` يملك ملتقطاته لأن عمر خيط قد يتجاوز مطلقه. مقبض ضم (`JoinHandle`) يعيد نتيجة خيط أو خطأ انهياره عند `join`، فلا نتائج ضائعة صامتة. خيوط نظام أثقل من مهام `async` وعددها المفرط يكلف ذاكرة وتبديل سياق؛ تجميعات محدودة بعدد معالجات أو حاجة إدخال/إخراج سياسة مهنية لا خيط لكل مهمة صغيرة.",
      "قنوات (`Channels`) تمرير رسائل بملكية: مرسل ينقل قيمة لمستقبل فيصبح مالكها وحيدًا، فلا مشاركة متزامنة ولا سباق. قناة `mpsc` منتجون متعددون مستهلك واحد، واستنساخ مرسل لمنتجين، وإغلاق عند سقوط كل مرسلين فينتهي تجول مستقبل نظيفًا. تمرير رسائل نموذج مفضل حين تتدفق مهام ونتائج؛ حالة مشتركة مقفلة حين بيانات واحدة تعدل من خيوط كثيرة فعلًا. اختيار نموذج بتدفق بيانات لا بعاده.",
      "حالة مشتركة `Arc<Mutex<T>>`: عدّ ذري يشارك ملكية وقفل حصري يعدل، ونطاق قفل قصير ينسخ أو يعدل ويحرر قبل انتظار أو حساب طويل. جمود (`Deadlock`) أقفال متعددة بترتيب متعاكس يجمّد خيوطًا؛ ترتيب قفل ثابت عالمي أو قفل واحد أوسع بحذر يمنعه. `RwLock` قرّاء كثيرون أو كاتب لقراءة غالبة. تنازع قفل ساخن يلغي مكسب تزامن؛ قسّم حالة أو مرر رسائل أو اجمع تعديلات محليًا ثم ادمج.",
      "سمتا `Send` و`Sync` عقدا أمان خيوطي يفرضهما مترجم: `Send` نوع تنتقل ملكيته لخيط آخر بأمان، و`Sync` نوع تشارك مراجعه بين خيوط بأمان. أغلب أنواع آمنة تلقائيًا، و`Rc` و`RefCell` ليسا كذلك لعدّ وفحص غير ذريين فيرفض مترجم إرسالهما. نطاقات خيوط (`thread::scope`) حديثة تستعير بيانات محلية بأمان لأنها تضم كل خيوط قبل خروج نطاق، فتلغي `Arc` و`move` في أنماط متوازية محدودة. سباق بيانات مستحيل آمنًا، لكن جمود ومنطق تزامن خاطئ ممكنان؛ ضمان ذاكرة لا صحة خوارزمية.",
    ],
    explanationEn: [
      "A thread is an operating-system execution unit with independent stack, spawned by thread::spawn with a move closure owning captures because thread life may exceed its spawner. A join handle returns the thread result or its panic error on join, so no silently lost results. OS threads are heavier than async tasks and excessive counts cost memory and context switching; bounded pools by CPU count or I/O need are professional policy, not a thread per tiny task.",
      "Channels pass messages by ownership: a sender moves a value to a receiver becoming its sole owner, so no simultaneous sharing or race. An mpsc channel has multiple producers and one consumer, sender cloning for producers, and closing when all senders drop so receiver iteration ends cleanly. Message passing is preferred when tasks and results flow; locked shared state when one data truly modifies from many threads. Choose the model by data flow, not habit.",
      "Shared state Arc<Mutex<T>>: atomic counting shares ownership and an exclusive lock modifies, with short lock scope copying or modifying and releasing before waiting or long computation. Deadlock from multiple locks in opposite order freezes threads; a fixed global lock order or one carefully wider lock prevents it. RwLock allows many readers or one writer for read-dominant data. Hot lock contention cancels concurrency gains; shard state, pass messages, or accumulate modifications locally then merge.",
      "Send and Sync traits are thread-safety contracts the compiler enforces: Send types move ownership to another thread safely, Sync types share references across threads safely. Most types are automatically safe, and Rc and RefCell are not, due to non-atomic counting and checking, so the compiler rejects sending them. Modern scoped threads (thread::scope) borrow local data safely because they join all threads before scope exit, eliminating Arc and move in bounded parallel patterns. Data races are safely impossible, but deadlock and wrong concurrency logic remain possible; memory guarantee is not algorithm correctness.",
    ],
    sections: [
      {
        title: {
          ar: "خيوط بملكية منقولة وضم بنتائج",
          en: "Threads with moved ownership and joined results",
        },
        paragraphs: {
          ar: [
            "خيوط تحسب أجزاء مستقلة بملكية منقولة وتضم نتائجها بمقابض. انهيار خيط خطأ ضم يعالج لا يختفي. نطاقات خيوط مستعارة تحسب على شرائح محلية بلا `Arc` لأن ضمًا مضمون قبل موت بيانات.",
            "توازي بيانات تقسيم عمل مستقل على معالجات؛ مكسبه بعمل حسابي كافٍ يفوق كلفة إطلاق وتنسيق. مهام صغيرة تافهة تسلسليًا أسرع غالبًا.",
          ],
          en: [
            "Threads compute independent parts with moved ownership and join results via handles. A thread panic is a join error handled, not vanishing. Scoped threads compute over local slices without Arc because joining is guaranteed before data death.",
            "Data parallelism splits independent work across CPUs; its gain needs enough compute to exceed spawn and coordination cost. Tiny trivial tasks are usually faster sequentially.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::thread;\n\nfn main() {\n    let data: Vec<i64> = (1..=100).collect();\n    let chunks: Vec<&[i64]> = data.chunks(25).collect();\n\n    let total: i64 = thread::scope(|scope| {\n        let handles: Vec<_> = chunks\n            .iter()\n            .map(|chunk| scope.spawn(move || chunk.iter().sum::<i64>()))\n            .collect();\n        handles\n            .into_iter()\n            .map(|handle| handle.join().unwrap())\n            .sum()\n    });\n    println!("parallel sum 1..=100 = {total}");\n\n    let handle = thread::spawn(move || {\n        let owned = String::from("computed in thread");\n        owned.len()\n    });\n    match handle.join() {\n        Ok(len) => println!("thread result length: {len}"),\n        Err(_) => println!("thread panicked, handled explicitly"),\n    }\n}',
          explanation: {
            ar: "توازي نطاقات مستعارة بأمان وضم نتائج صريح؛ سباق مستحيل وانهيار معالج.",
            en: "Safe scoped-thread parallelism with explicit joined results; impossible races and handled panics.",
          },
          expectedOutput:
            "parallel sum 1..=100 = 5050\nthread result length: 18",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نطاقات خيوط تلغي `Arc` لتوازٍ محدود",
            en: "Note: scoped threads eliminate Arc for bounded parallelism",
          },
          body: {
            ar: "حين خيوط تنتهي داخل نطاق بياناتها، استعارة شرائح آمنة مضمونة ضمًا. `Arc` لملكية تعبر حدود عمر غير معلوم لا لكل توازٍ.",
            en: "When threads end inside their data's scope, slice borrowing is join-guaranteed safe. Arc is for ownership crossing unknown lifetime boundaries, not every parallelism.",
          },
        },
      },
      {
        title: {
          ar: "قنوات تمرير رسائل وتجميعة عمال",
          en: "Message channels and a worker pool",
        },
        paragraphs: {
          ar: [
            "منتج يرسل مهام بقناة وعمال يستقبلون ويعالجون ويرسلون نتائج بقناة أخرى، ملكية تنتقل كل رسالة فلا حالة مشتركة. إغلاق مرسل مهام ينهي عمالًا نظيفًا بعد إفراغ قائمة. تجميعة محدودة عمال تتحكم موارد بدل خيط لكل مهمة.",
            "جدول قرار نموذج تزامن بتدفق بيانات وحالة وكلفة تنسيق.",
          ],
          en: [
            "A producer sends tasks by channel and workers receive, process, and send results by another channel, ownership moving each message with no shared state. Closing the task sender ends workers cleanly after draining the queue. A bounded worker pool controls resources instead of a thread per task.",
            "A concurrency-model decision table by data flow, state, and coordination cost.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (task_tx, task_rx) = mpsc::channel::<i64>();\n    let (result_tx, result_rx) = mpsc::channel::<i64>();\n\n    // عاملان يتشاركان مستقبلًا عبر خيوط بنطاق معقد بـmpsc؛\n    // هنا عامل واحد يعرض تدفق رسالة ملكية بنظافة.\n    let worker = thread::spawn(move || {\n        for task in task_rx {\n            let result = task * task;\n            result_tx.send(result).unwrap();\n        }\n        // قناة مهمة أُغلقت: حلقة تنتهي، عامل ينهي بنظافة\n    });\n\n    for task in 1..=5 {\n        task_tx.send(task).unwrap();\n    }\n    drop(task_tx); // إغلاق: عامل يفرّغ ثم يخرج\n\n    let mut results: Vec<i64> = result_rx.iter().collect();\n    results.sort_unstable();\n    println!("squared results: {results:?}");\n    worker.join().unwrap();\n    println!("worker shut down cleanly");\n}',
          explanation: {
            ar: "رسائل ملكية منقولة وإغلاق قناة ينهي عاملًا نظيفًا؛ لا حالة مشتركة ولا سباق.",
            en: "Ownership-moving messages and channel closing ending a worker cleanly; no shared state or races.",
          },
          expectedOutput:
            "squared results: [1, 4, 9, 16, 25]\nworker shut down cleanly",
        },
        table: {
          title: {
            ar: "جدول قرار: نموذج تزامن بتدفق بيانات",
            en: "Decision table: concurrency model by data flow",
          },
          headers: {
            ar: ["تدفق بيانات", "النموذج", "المكسب والثمن", "قرارك العملي"],
            en: [
              "Data flow",
              "Model",
              "Gain and price",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "مهام ونتائج متدفقة",
                "قنوات رسائل",
                "ملكية منقولة بلا أقفال",
                "تجميعات عمال وخطوط معالجة",
              ],
              cellsEn: [
                "Flowing tasks and results",
                "Message channels",
                "Moved ownership, no locks",
                "Worker pools and pipelines",
              ],
            },
            {
              cellsAr: [
                "بيانات واحدة تعدل كثيرًا",
                "`Arc<Mutex>`",
                "مشاركة مباشرة بتنازع محتمل",
                "نطاقات قفل قصيرة وترتيب ثابت",
              ],
              cellsEn: [
                "One data modified often",
                "Arc<Mutex>",
                "Direct sharing with possible contention",
                "Short lock scopes, fixed order",
              ],
            },
            {
              cellsAr: [
                "توازي محدود على شرائح",
                "نطاقات خيوط",
                "استعارة آمنة بلا `Arc`",
                "حساب متوازٍ داخل دالة",
              ],
              cellsEn: [
                "Bounded parallelism over slices",
                "Scoped threads",
                "Safe borrowing without Arc",
                "Parallel compute inside a function",
              ],
            },
            {
              cellsAr: [
                "انتظار إدخال/إخراج كثير",
                "`async` درس تالٍ",
                "مهام خفيفة بلا خيط لكل انتظار",
                "خوادم واتصالات كثيرة متزامنة",
              ],
              cellsEn: [
                "Much I/O waiting",
                "async, next lesson",
                "Light tasks, no thread per wait",
                "Servers and many concurrent connections",
              ],
            },
            {
              cellsAr: [
                "عمل صغير تسلسلي سريع",
                "بلا تزامن",
                "بساطة بلا كلفة تنسيق",
                "قس قبل تعقيد متوازٍ",
              ],
              cellsEn: [
                "Small fast sequential work",
                "No concurrency",
                "Simplicity with no coordination cost",
                "Measure before parallel complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قناة لا تغلق إن بقي مرسل حي",
            en: "Warning: a channel does not close while a sender lives",
          },
          body: {
            ar: "نسيان إسقاط مرسل أصلي بعد استنساخه لمنتجين يعلق مستقبلًا منتظرًا للأبد. ملكية مرسلين وإغلاقها جزء تصميم إيقاف نظيف لا تفصيل.",
            en: "Forgetting to drop the original sender after cloning it for producers hangs a receiver waiting forever. Sender ownership and closing are clean-shutdown design, not detail.",
          },
        },
      },
      {
        title: {
          ar: "حالة مشتركة مقفلة و`Send`/`Sync`",
          en: "Locked shared state and Send/Sync",
        },
        paragraphs: {
          ar: [
            "عداد مشترك `Arc<Mutex>` خيوط تزيده بنطاقات قفل قصيرة ونتيجة حتمية بلا سباق. مترجم يرفض `Rc` عبر خيوط لأن عدّه غير ذري، ويقبل `Arc` لعقده الآمن. سمات أمان تفرض اختيار أدوات صحيحة قبل تشغيل.",
            "ترتيب أقفال ثابت عند تعددها يمنع جمودًا، وقفل واحد أوسع أحيانًا أبسط وأسرع من أقفال دقيقة متنازعة. صمم حالة مشتركة صغيرة الحدود قدر إمكان.",
          ],
          en: [
            "A shared Arc<Mutex> counter incremented by threads in short lock scopes with deterministic result and no race. The compiler rejects Rc across threads because its counting is non-atomic, accepting Arc for its safe contract. Safety traits force correct tool choice before runtime.",
            "Fixed lock ordering with multiple locks prevents deadlock, and one wider lock is sometimes simpler and faster than contended fine locks. Design shared state with smallest possible boundaries.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0u64));\n    let mut handles = Vec::new();\n\n    for _ in 0..4 {\n        let counter = Arc::clone(&counter);\n        handles.push(thread::spawn(move || {\n            for _ in 0..250 {\n                let mut guard = counter.lock().unwrap();\n                *guard += 1;\n                // حارس أُسقط هنا: قفل محرر كل تكرار\n            }\n        }));\n    }\n    for handle in handles {\n        handle.join().unwrap();\n    }\n    println!("final counter: {}", *counter.lock().unwrap());\n    println!("expected: {}", 4 * 250);\n}',
          explanation: {
            ar: "حالة مشتركة ذرية مقفلة بنتيجة حتمية؛ سباق مستحيل بعقود `Send` و`Sync` مترجمة.",
            en: "Atomic locked shared state with deterministic result; races impossible by compiled Send and Sync contracts.",
          },
          expectedOutput: "final counter: 1000\nexpected: 1000",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قلّل حالة مشتركة قبل تحسين أقفالها",
            en: "Tip: shrink shared state before optimizing its locks",
          },
          body: {
            ar: "حالة مشتركة أصغر وحدود أوضح تلغي تنازعًا وجمودًا من جذرهما. رسائل وملكية منقولة غالبًا تصميم أنظف من قفل أذكى على فوضى مشتركة.",
            en: "Smaller shared state with clearer boundaries eliminates contention and deadlock at their root. Messages and moved ownership are often cleaner design than a smarter lock over shared chaos.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: خيط لكل مهمة صغيرة بلا حد",
          en: "Pitfall: a thread per tiny task without bound",
        },
        body: {
          ar: "خيوط نظام ثقيلة ذاكرة وتبديل سياق؛ آلاف مهام تافهة تخنق موارد. تجميعة عمال محدودة أو `async` لانتظار كثير بحسب طبيعة عمل.",
          en: "OS threads are heavy in memory and context switching; thousands of trivial tasks choke resources. A bounded worker pool or async for much waiting, by work nature.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: أقفال متعددة بترتيب متعاكس وجمود",
          en: "Pitfall: multiple locks in opposite order and deadlock",
        },
        body: {
          ar: "خيط يقفل أ ثم ب وآخر ب ثم أ يجمّدان للأبد. ترتيب قفل ثابت عالمي موثق أو قفل واحد أو رسائل تلغي جمودًا بنيويًا.",
          en: "One thread locking A then B and another B then A freeze forever. Documented fixed global lock order, one lock, or messages eliminate deadlock structurally.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مهام غير محدودة من مدخل مهاجم",
          en: "Security pitfall: unbounded tasks from attacker input",
        },
        body: {
          ar: "إطلاق خيوط أو مهام بطلبات غير موثوقة بلا حد استنزاف موارد وحجب خدمة. حدود تجميعة وقناة ومهلات ورفض فائض سياسة إنتاج إلزامية.",
          en: "Spawning threads or tasks from untrusted requests without limit exhausts resources and denies service. Pool and channel bounds, timeouts, and excess rejection are mandatory production policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تجميعة عمال قنوات بمهام ونتائج وإيقاف نظيف",
          en: "Exercise 1: channel worker pool with tasks, results, and clean shutdown",
        },
        prompt: {
          ar: "ابنِ عاملًا أو عاملين بقنوات مهام ونتائج يحسبان مربعات ومجاميع، وأغلق مرسلًا واجمع نتائج مرتبة وضم عمالًا بلا تعليق.",
          en: "Build one or two workers with task and result channels computing squares and sums, close the sender, collect sorted results, and join workers without hanging.",
        },
        requirements: {
          ar: [
            "إغلاق قناة صريح بإسقاط مرسل بعد إرسال كل مهام.",
            "نتائج كاملة بعدد مهام مرتبة حتميًا للعرض.",
            "ضم كل عمال ومعالجة خطأ انهيار صراحة.",
          ],
          en: [
            "Explicit channel closing by dropping sender after sending all tasks.",
            "Complete results equal to task count, deterministically sorted for display.",
            "Join all workers and handle panic errors explicitly.",
          ],
        },
        hint: {
          ar: "مستهلك واحد لقناة `mpsc`؛ عمال متعددون يحتاجون مستقبلًا مشتركًا مقفلًا أو قناة مكتبة خارجية بوعي.",
          en: "One consumer for an mpsc channel; multiple workers need a locked shared receiver or external-library channel deliberately.",
        },
        solution: {
          language: "rust",
          code: 'use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (task_tx, task_rx) = mpsc::channel::<i64>();\n    let (result_tx, result_rx) = mpsc::channel::<(i64, i64)>();\n\n    let worker = thread::spawn(move || {\n        for task in task_rx {\n            result_tx.send((task, task * task)).unwrap();\n        }\n    });\n\n    for task in 1..=6 {\n        task_tx.send(task).unwrap();\n    }\n    drop(task_tx);\n\n    let mut results: Vec<(i64, i64)> = result_rx.iter().collect();\n    results.sort_unstable();\n    for (task, square) in &results {\n        println!("{task}^2 = {square}");\n    }\n    match worker.join() {\n        Ok(()) => println!("worker joined cleanly, {} results", results.len()),\n        Err(_) => println!("worker panicked, handled"),\n    }\n}',
          explanation: {
            ar: "تدفق رسائل ملكية وإغلاق وضم نظيفان؛ تجميعة أساسية بلا حالة مشتركة.",
            en: "Ownership message flow with clean closing and joining; a basic pool with no shared state.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عدّ متوازٍ بنطاقات خيوط وحالة مقفلة مقارنة",
          en: "Exercise 2: parallel counting with scoped threads versus locked state",
        },
        prompt: {
          ar: "احسب مجموعًا متوازيًا بنطاقات خيوط على شرائح، وعدادًا مشتركًا مقفلًا بخيوط، وقارن تعليقًا متى يفضل كل نموذج بكلفة تنسيق.",
          en: "Compute a parallel sum with scoped threads over slices and a locked shared counter with threads, comparing in comments when each model is preferred by coordination cost.",
        },
        requirements: {
          ar: [
            "نطاقات خيوط بلا `Arc` لشرائح محلية محدودة عمر.",
            "عداد مقفل بنطاقات قفل قصيرة ونتيجة حتمية.",
            "مقارنة مكتوبة تدفق بيانات مقابل حالة مشتركة.",
          ],
          en: [
            "Scoped threads without Arc for lifetime-bounded local slices.",
            "Locked counter with short lock scopes and deterministic result.",
            "Written comparison of data flow versus shared state.",
          ],
        },
        hint: {
          ar: "مجموع شرائح مستقلة لا يحتاج حالة مشتركة أصلًا؛ عداد واحد متغير هو حالة قفل نموذجية.",
          en: "Independent slice sums need no shared state at all; one changing counter is the typical lock case.",
        },
        solution: {
          language: "rust",
          code: 'use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    // خيوط بنطاق: شرائح مستقلة، بلا حالة مشتركة، بلا Arc\n    let data: Vec<i64> = (1..=1000).collect();\n    let total: i64 = thread::scope(|scope| {\n        let handles: Vec<_> = data\n            .chunks(250)\n            .map(|chunk| scope.spawn(move || chunk.iter().sum::<i64>()))\n            .collect();\n        handles.into_iter().map(|h| h.join().unwrap()).sum()\n    });\n    println!("scoped parallel sum: {total}");\n\n    // حالة مقفلة: عدّاد واحد مشترك ومعدّل حقًا\n    let counter = Arc::new(Mutex::new(0u64));\n    let handles: Vec<_> = (0..4)\n        .map(|_| {\n            let counter = Arc::clone(&counter);\n            thread::spawn(move || {\n                for _ in 0..100 {\n                    *counter.lock().unwrap() += 1;\n                }\n            })\n        })\n        .collect();\n    for handle in handles {\n        handle.join().unwrap();\n    }\n    println!("locked counter: {}", *counter.lock().unwrap());\n}',
          explanation: {
            ar: "استقلال شرائح بلا مشاركة وحالة واحدة مقفلة؛ نموذج بتدفق بيانات لا عادة.",
            en: "Independent slices without sharing and one locked state; model by data flow, not habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سباقات بيانات مستحيلة كودًا آمنًا بعقود `Send` و`Sync` وفاحص استعارة.",
      "قنوات رسائل ملكية منقولة لمهام متدفقة وحالة مقفلة لبيانات مشتركة فعلًا.",
      "نطاقات خيوط توازٍ محدود مستعار بلا `Arc` وضم مضمون قبل موت بيانات.",
      "أقفال قصيرة وترتيب ثابت وحدود تجميعة تمنع جمودًا وتنازعًا واستنزافًا.",
      "تزامن بلا مكسب قياسي تعقيد مجاني؛ قس عملًا وانتظارًا قبل توازٍ.",
    ],
    takeawaysEn: [
      "Data races are impossible in safe code by Send/Sync contracts and the borrow checker.",
      "Ownership message channels for flowing tasks and locked state for truly shared data.",
      "Scoped threads are bounded borrowed parallelism without Arc, join-guaranteed before data death.",
      "Short locks, fixed order, and pool bounds prevent deadlock, contention, and exhaustion.",
      "Concurrency without measured gain is free complexity; measure work and waiting before parallelizing.",
    ],
    glossary: [
      {
        term: "Send / Sync",
        definition: {
          ar: "عقدا أمان خيوطي: نقل ملكية لخيط ومشاركة مراجع بين خيوط بأمان مترجم.",
          en: "Thread-safety contracts: moving ownership to a thread and sharing references across threads, compiler-safe.",
        },
      },
      {
        term: "Channel mpsc",
        definition: {
          ar: "قناة منتجين متعددين مستهلك واحد تمرر رسائل بملكية منقولة وإغلاق مرسلين.",
          en: "A multiple-producer single-consumer channel passing ownership-moving messages, closing with senders.",
        },
      },
      {
        term: "Scoped Thread",
        definition: {
          ar: "خيط نطاق يضم قبل خروج نطاق فيستعير بيانات محلية بأمان بلا `Arc`.",
          en: "A scoped thread joined before scope exit, borrowing local data safely without Arc.",
        },
      },
      {
        term: "Deadlock",
        definition: {
          ar: "جمود أقفال متعددة بترتيب متعاكس يجمّد خيوطًا منتظرة بعضها للأبد.",
          en: "Freezing from multiple locks in opposite order, threads waiting on each other forever.",
        },
      },
      {
        term: "Worker Pool",
        definition: {
          ar: "تجميعة عمال محدودة تعالج مهام قناة بموارد متحكم بها وإيقاف نظيف.",
          en: "A bounded worker pool processing channel tasks with controlled resources and clean shutdown.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-concurrency-threads-demo.rs
// التشغيل: rustc demo.rs -o demo && ./demo
use std::sync::mpsc;
use std::thread;

fn main() {
    let (sender, receiver) = mpsc::channel();  // قناة: تواصل بنقل الملكية
    let mut handles = vec![];
    for id in 1..=3 {
        let tx = sender.clone();
        handles.push(thread::spawn(move || {
            tx.send(id * 10).unwrap();
        }));
    }
    drop(sender);
    let mut results: Vec<i32> = receiver.iter().collect();
    results.sort();  // ترتيب الوصول غير حتمي، فنرتب للمخرج
    for handle in handles { handle.join().unwrap(); }
    println!("results: {results:?}");
}
// المخرج المتوقع:
// results: [10, 20, 30]`,
    quiz: [
      {
        questionAr: "محاولة إرسال `Rc` لخيط آخر يرفضها مترجم. لماذا؟",
        questionEn:
          "Attempting to send Rc to another thread is compiler-rejected. Why?",
        optionsAr: [
          "عدّ مراجع `Rc` غير ذري فليس `Send`؛ مشاركة خيوط تحتاج `Arc` ذريًا",
          "`Rc` كبير حجمًا على خيوط",
          "خيوط لا تقبل مؤشرات ذكية أصلًا",
          "يجب لف `Rc` بصندوق أولًا",
        ],
        optionsEn: [
          "Rc reference counting is non-atomic so it is not Send; thread sharing needs atomic Arc",
          "Rc is too large for threads",
          "Threads accept no smart pointers at all",
          "Rc must be boxed first",
        ],
        answer: 0,
        explanationAr: "عقود `Send` تفرض أداة آمنة خيوطيًا قبل تشغيل لا بعده.",
        explanationEn:
          "Send contracts force thread-safe tools before runtime, not after.",
      },
      {
        questionAr:
          "مهام ونتائج متدفقة بين مراحل معالجة بلا بيانات مشتركة. ما النموذج الأنظف؟",
        questionEn:
          "Tasks and results flowing between processing stages with no shared data. What is the cleanest model?",
        optionsAr: [
          "حالة عالمية مقفلة لكل مرحلة",
          "قنوات رسائل بملكية منقولة وإغلاق مرسلين لإيقاف نظيف",
          "متغيرات مشتركة بمراجع خام",
          "خيط واحد تسلسلي دائمًا مهما تدفق",
        ],
        optionsEn: [
          "Locked global state per stage",
          "Ownership-moving message channels with sender closing for clean shutdown",
          "Shared variables via raw references",
          "Always one sequential thread however it flows",
        ],
        answer: 1,
        explanationAr: "تدفق بيانات بلا مشاركة يعني رسائل لا أقفال.",
        explanationEn: "Data flow without sharing means messages, not locks.",
      },
      {
        questionAr:
          "خيطان يقفلان موردين بترتيب متعاكس ويتجمدان. ما الإصلاح البنيوي؟",
        questionEn:
          "Two threads lock two resources in opposite order and freeze. What is the structural fix?",
        optionsAr: [
          "إعادة تشغيل خيوط متجمدة دوريًا",
          "أقفال أسرع تقلل احتمال جمود كافيًا",
          "ترتيب قفل ثابت عالمي أو قفل واحد أو رسائل تلغي تعدد أقفال متعاكس",
          "تجاهل جمود نادر في إنتاج",
        ],
        optionsEn: [
          "Periodically restarting frozen threads",
          "Faster locks sufficiently reducing deadlock probability",
          "Fixed global lock order, one lock, or messages eliminating opposite multi-locking",
          "Ignoring rare deadlock in production",
        ],
        answer: 2,
        explanationAr: "جمود تصميم ترتيب لا سرعة؛ إلغاء بنيوي لا احتمالي.",
        explanationEn:
          "Deadlock is ordering design, not speed; structural elimination, not probability.",
      },
      {
        questionAr:
          "توازي حسابي محدود داخل دالة على شرائح محلية. ما أدنى أداة؟",
        questionEn:
          "Bounded compute parallelism inside a function over local slices. What is the weakest tool?",
        optionsAr: [
          "`Arc<Mutex>` لكل شريحة احتياطيًا",
          "قنوات ورسائل لكل عنصر",
          "خيوط منفصلة بملكية مستنسخة كاملة",
          "نطاقات خيوط تستعير شرائح وتضم قبل خروج نطاق بلا `Arc`",
        ],
        optionsEn: [
          "Arc<Mutex> per slice just in case",
          "Channels and messages per element",
          "Detached threads with fully cloned ownership",
          "Scoped threads borrowing slices and joining before scope exit without Arc",
        ],
        answer: 3,
        explanationAr: "عمر محدود مضمون ضمًا يلغي مشاركة ملكية معدودة.",
        explanationEn:
          "Bounded join-guaranteed lifetime eliminates counted shared ownership.",
      },
    ],
  },
  {
    slug: "rust-async-tokio",
    titleAr: "`async` و`Tokio`: آلاف مهام انتظار بلا آلاف خيوط",
    titleEn:
      "async and Tokio: thousands of waiting tasks without thousands of threads",
    summaryAr:
      "برمجة غير متزامنة (`async`/`await`) في `Rust` آلات حالة يولّدها مترجم بلا كلفة وقت تشغيل خفية، تنفذها بيئة تشغيل (`Runtime`) كـ`Tokio` بمهام خفيفة تنتظر إدخالًا/إخراجًا دون حجز خيط نظام لكل انتظار. خوادم واتصالات كثيرة متزامنة وعمليات شبكة متوازية مجالها، لا حساب معالج ثقيل. نتعلم مستقبلات (`Futures`) وكسلها، ومهام `tokio::spawn`، ومهلات وإلغاء، وقنوات غير متزامنة، وحظر معالج داخل `async` خطيئته الكبرى، وحدود بين كود متزامن وغير متزامن. أمثلة `Tokio` تحتاج اعتماديتها؛ أمثلة أساسية بمستقبلات مكتبة قياسية توضح نموذجًا.",
    summaryEn:
      "Asynchronous programming (async/await) in Rust is compiler-generated state machines with no hidden runtime cost, executed by a runtime like Tokio with lightweight tasks waiting on I/O without reserving an OS thread per wait. Servers, many concurrent connections, and parallel network operations are its field, not heavy CPU computation. We learn futures and their laziness, tokio::spawn tasks, timeouts and cancellation, async channels, blocking the executor inside async as its cardinal sin, and boundaries between synchronous and asynchronous code. Tokio examples need its dependency; standard-library future examples clarify the model.",
    duration: "100 دقيقة",
    source: "https://rust-lang.github.io/async-book/",
    prerequisitesAr: [
      "إتمام درس تزامن خيوط؛ `async` بديل انتظار لا بديل حساب متوازٍ.",
      "فهم ملكية `move` وسمات `Send`؛ مهام تعبر نقاط انتظار بملكية.",
      "معرفة شبكة وخوادم تقريبية؛ انتظار إدخال/إخراج مجال `async` الأساسي.",
    ],
    prerequisitesEn: [
      "Completing thread concurrency; async is a waiting alternative, not parallel-compute alternative.",
      "Understanding move ownership and Send traits; tasks cross await points with ownership.",
      "Rough network and server knowledge; I/O waiting is async's core field.",
    ],
    objectivesAr: [
      "شرح مستقبل كسول وآلة حالة `async` بلا تنفيذ حتى استطلاع أو انتظار.",
      "استخدام `Tokio` مهامًا ومهلات وقنوات غير متزامنة وإلغاء منضبطًا.",
      "التمييز بين تزامن انتظار `async` وتوازي حساب خيوط بطبيعة عمل.",
      "تجنب حظر منفذ بعمليات متزامنة ثقيلة داخل مهام غير متزامنة.",
      "إدارة حدود متزامن وغير متزامن بـ`spawn_blocking` وقنوات ومهلات صريحة.",
    ],
    objectivesEn: [
      "Explain lazy futures and async state machines executing nothing until polled or awaited.",
      "Use Tokio tasks, timeouts, async channels, and disciplined cancellation.",
      "Distinguish async waiting concurrency from thread compute parallelism by work nature.",
      "Avoid blocking the executor with heavy synchronous operations inside async tasks.",
      "Manage sync/async boundaries with spawn_blocking, channels, and explicit timeouts.",
    ],
    explanationAr: [
      "دالة `async` تعيد مستقبلًا (`Future`) كسولًا: لا عمل حتى يُستطلع (`Poll`) بمنفذ أو يُنتظر بـ`await` داخل مهمة جارية. مترجم يحولها آلة حالة تحفظ متغيرات عبر نقاط انتظار، بلا تخصيص خفي غالبًا ولا خيط لكل مستقبل. `await` يعلّق مهمة عند انتظار إدخال/إخراج فيعمل منفذ على مهام جاهزة أخرى، فيخدم خيوط قليلة آلاف اتصالات منتظرة. هذا تزامن انتظار لا توازي حساب؛ حلقة معالج ثقيلة داخل مهمة تحجز منفذًا وتمنع غيرها.",
      "`Tokio` بيئة تشغيل ناضجة: منفذ متعدد خيوط، ومهام `tokio::spawn` خفيفة بمقابض ضم ونتائج، ومؤقتات ومهلات `timeout`، وقنوات غير متزامنة `mpsc` و`oneshot` و`broadcast`، وشبكة وملفات غير متزامنة، وإشارات إيقاف. مهمة منطلقة يجب أن تكون `Send` غالبًا لتعبر خيوط منفذ، وملتقطاتها مملوكة `move`. إلغاء بإسقاط مستقبل أو مهلة يوقف عند نقطة انتظار تالية؛ كود يجب أن يكون آمن إلغاء بلا حالة نصف مكتوبة فسدة.",
      "حظر منفذ خطيئة `async` الكبرى: نوم متزامن أو قفل خيوط أو حساب ثقيل أو إدخال/إخراج حاجب داخل مهمة يجمّد خيط منفذ ومهامًا كثيرة خلفه. الحلول: أساليب غير متزامنة أصلية، و`tokio::task::spawn_blocking` لعمل حاجب أو حسابي على تجميعة خيوط مخصصة، وتقسيم حساب طويل بتنازل دوري. حدود متزامن وغير متزامن تصمم صراحة بقنوات ومهلات لا خلط عشوائي يستدعي حظرًا داخل انتظار.",
      "اختيار `async` بطبيعة عمل: انتظار شبكة وملفات واتصالات كثيرة ومهلات، نعم؛ حساب معالج متوازٍ، خيوط ونطاقات؛ عمل تسلسلي بسيط، متزامن عادي بلا بيئة تشغيل. تعقيد `async` حقيقي: أعمار عبر انتظار وسمات `Send` وإلغاء وتنقيح آثار مكدس أصعب. لا تدفعه بلا انتظار متزامن فعلي يقاس. خوادم `HTTP` حديثة وخدمات شبكة في `Rust` غالبًا `Tokio` مع أطر كـ`axum`، وستبني مشروعًا ختاميًا بواجهة أو أداة تستفيد نموذجًا بوعي.",
    ],
    explanationEn: [
      "An async function returns a lazy future: no work until polled by an executor or awaited inside a running task. The compiler turns it into a state machine preserving variables across await points, usually with no hidden allocation and no thread per future. await suspends a task on I/O waiting while the executor works on other ready tasks, so few threads serve thousands of waiting connections. This is waiting concurrency, not compute parallelism; a heavy CPU loop inside a task hogs an executor and starves others.",
      "Tokio is a mature runtime: multi-thread executor, lightweight tokio::spawn tasks with join handles and results, timers and timeout, async mpsc, oneshot, and broadcast channels, async networking and files, and shutdown signals. A spawned task usually must be Send to cross executor threads, with owned move captures. Cancellation by dropping a future or timeout stops at the next await point; code must be cancellation-safe with no corrupt half-written state.",
      "Blocking the executor is async's cardinal sin: synchronous sleep, thread locks, heavy computation, or blocking I/O inside a task freezes an executor thread and many tasks behind it. Solutions: native async methods, tokio::task::spawn_blocking for blocking or compute work on a dedicated thread pool, and chunking long computation with periodic yielding. Sync/async boundaries are designed explicitly with channels and timeouts, not random mixing calling blocking inside awaiting.",
      "Choosing async by work nature: network and file waiting, many connections and timeouts, yes; parallel CPU computation, threads and scopes; simple sequential work, ordinary synchronous with no runtime. Async complexity is real: lifetimes across awaits, Send traits, cancellation, and harder stack-trace debugging. Do not pay it without actual measured concurrent waiting. Modern Rust HTTP servers and network services are usually Tokio with frameworks like axum, and you will build a capstone interface or tool using the model deliberately.",
    ],
    sections: [
      {
        title: {
          ar: "مستقبلات كسولة وآلات حالة بلا خيط لكل انتظار",
          en: "Lazy futures and state machines without a thread per wait",
        },
        paragraphs: {
          ar: [
            "مستقبل أساسي بمكتبة قياسية يوضح كسلًا واستطلاعًا دون اعتماد `Tokio`: لا عمل حتى تنفيذ صريح في مثال تعليمي. في إنتاج منفذ `Tokio` يستطلع مهام جاهزة وينام عند انتظار إدخال/إخراج بنظام تشغيل. آلة حالة تحفظ موضع انتظار ومتغيرات عبره.",
            "إنشاء مستقبل ونسيان انتظاره كود صامت لا يعمل، كسلسلة مكرِّرات بلا مستهلك. كل مستقبل ينتظر أو ينطلق مهمة أو يستطلع بوعي قصد.",
          ],
          en: [
            "A basic standard-library future clarifies laziness and polling without a Tokio dependency: no work until explicit execution in a teaching example. In production a Tokio executor polls ready tasks and sleeps on OS I/O waiting. The state machine preserves await position and variables across it.",
            "Creating a future and forgetting to await it is silent non-working code, like an iterator chain without a consumer. Every future is awaited, spawned as a task, or polled with deliberate intent.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'use std::future::Future;\nuse std::pin::Pin;\nuse std::task::{Context, Poll, Wake};\nuse std::sync::Arc;\n\nstruct ReadyValue(i32);\n\nimpl Future for ReadyValue {\n    type Output = i32;\n    fn poll(self: Pin<&mut Self>, _cx: &mut Context<\'_>) -> Poll<i32> {\n        Poll::Ready(self.0)\n    }\n}\n\nstruct NoopWaker;\nimpl Wake for NoopWaker {\n    fn wake(self: Arc<Self>) {}\n}\n\nfn main() {\n    // مستقبل كسول: إنشاؤه لا يفعل عملًا\n    let mut future = Box::pin(ReadyValue(42));\n    println!("future created, not yet polled");\n    let waker = Arc::new(NoopWaker).into();\n    let mut context = Context::from_waker(&waker);\n    match future.as_mut().poll(&mut context) {\n        Poll::Ready(value) => println!("polled result: {value}"),\n        Poll::Pending => println!("pending: executor would wait"),\n    }\n    println!("Tokio polls thousands of such tasks on few threads");\n}',
          explanation: {
            ar: "مستقبل كسول حتى استطلاع وآلة حالة بلا خيط انتظار؛ نموذج `async` الأساسي عاريًا.",
            en: "A future lazy until polling and a state machine without a waiting thread; the bare async model.",
          },
          expectedOutput:
            "future created, not yet polled\npolled result: 42\nTokio polls thousands of such tasks on few threads",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مستقبل منسي بلا انتظار لا يعمل",
            en: "Note: a forgotten future without awaiting never runs",
          },
          body: {
            ar: "استدعاء دالة `async` وحده يبني مستقبلًا فقط. انتظر بـ`await` أو أطلق مهمة أو خزّن بقصد واضح؛ تحذير مترجم مستقبل غير مستخدم صديقك.",
            en: "Calling an async function alone only builds a future. Await it, spawn it as a task, or store it with clear intent; the unused-future compiler warning is your friend.",
          },
        },
      },
      {
        title: {
          ar: "`Tokio` مهامًا ومهلات وقنوات غير متزامنة",
          en: "Tokio tasks, timeouts, and async channels",
        },
        paragraphs: {
          ar: [
            "كود `Tokio` نموذجي بمهام منطلقة ومهلة وقناة غير متزامنة؛ يحتاج اعتماد `tokio` بميزات كاملة في مشروع حقيقي ولا يترجم وحده بمكتبة قياسية. عرضه هنا نمط إنتاجي تقرؤه وتطبقه في مشروع باعتمادية معلنة، لا مثال مستقل يدعي تشغيلًا بلا بيئة.",
            "جدول قرار نموذج تنفيذ بطبيعة عمل وانتظار وحساب يلخص اختيار `async` وخيوط ومتزامن.",
          ],
          en: [
            "Typical Tokio code with spawned tasks, timeout, and async channel; it needs the tokio dependency with full features in a real project and does not compile alone on the standard library. Presented here as a production pattern to read and apply in a project with declared dependency, not a standalone example claiming runtime-free execution.",
            "An execution-model decision table by work, waiting, and compute nature summarizes async, thread, and synchronous choice.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            '// يتطلب Cargo.toml: tokio = { version = "1", features = ["full"] }\n// نمط إنتاج (غير مترجم في فحوص std فقط لهذا درس):\n//\n// #[tokio::main]\n// async fn main() {\n//     let (tx, mut rx) = tokio::sync::mpsc::channel::<String>(32);\n//\n//     let producer = tokio::spawn(async move {\n//         for n in 1..=3 {\n//             tx.send(format!("message {n}")).await.unwrap();\n//         }\n//     });\n//\n//     let consumer = tokio::spawn(async move {\n//         while let Some(message) = rx.recv().await {\n//             println!("received: {message}");\n//         }\n//     });\n//\n//     let _ = tokio::time::timeout(\n//         std::time::Duration::from_secs(5),\n//         async { producer.await.unwrap(); consumer.await.unwrap(); },\n//     ).await;\n// }\n\nfn main() {\n    println!("Tokio pattern: spawn tasks, async channels, timeouts");\n    println!("requires tokio dependency with full features in Cargo.toml");\n    println!("thousands of waiting tasks on few executor threads");\n}',
          explanation: {
            ar: "نمط إنتاج `Tokio` باعتمادية معلنة صراحة؛ مهام وقنوات ومهلات بلا ادعاء تشغيل مكتبة قياسية.",
            en: "A Tokio production pattern with explicitly declared dependency; tasks, channels, and timeouts with no standard-library execution claim.",
          },
          expectedOutput:
            "Tokio pattern: spawn tasks, async channels, timeouts\nrequires tokio dependency with full features in Cargo.toml\nthousands of waiting tasks on few executor threads",
        },
        table: {
          title: {
            ar: "جدول قرار: نموذج تنفيذ بطبيعة عمل",
            en: "Decision table: execution model by work nature",
          },
          headers: {
            ar: ["طبيعة عمل", "النموذج", "المكسب والثمن", "قرارك العملي"],
            en: [
              "Work nature",
              "Model",
              "Gain and price",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "اتصالات وانتظار شبكة كثير",
                "`async`/`Tokio`",
                "مهام خفيفة بتعقيد إلغاء و`Send`",
                "خوادم وخدمات شبكة متزامنة",
              ],
              cellsEn: [
                "Many connections and network waiting",
                "async/Tokio",
                "Light tasks with cancellation/Send complexity",
                "Concurrent servers and network services",
              ],
            },
            {
              cellsAr: [
                "حساب معالج متوازٍ ثقيل",
                "خيوط ونطاقات",
                "توازي معالجات بكلفة خيوط",
                "معالجة بيانات وحساب علمي",
              ],
              cellsEn: [
                "Heavy parallel CPU computation",
                "Threads and scopes",
                "CPU parallelism at thread cost",
                "Data processing and scientific compute",
              ],
            },
            {
              cellsAr: [
                "عمل حاجب داخل خدمة `async`",
                "`spawn_blocking`",
                "تجميعة مخصصة بلا حظر منفذ",
                "ملفات حاجبة وحساب قصير ثقيل",
              ],
              cellsEn: [
                "Blocking work inside async service",
                "spawn_blocking",
                "Dedicated pool without executor blocking",
                "Blocking files and short heavy compute",
              ],
            },
            {
              cellsAr: [
                "تسلسلي بسيط بلا انتظار متزامن",
                "متزامن عادي",
                "بساطة كاملة بلا بيئة تشغيل",
                "أدوات وسكربتات ومنطق مجال",
              ],
              cellsEn: [
                "Simple sequential, no concurrent waiting",
                "Ordinary synchronous",
                "Full simplicity, no runtime",
                "Tools, scripts, domain logic",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حظر منفذ بنوم أو قفل متزامن خطيئة كبرى",
            en: "Warning: blocking the executor with synchronous sleep or locks is the cardinal sin",
          },
          body: {
            ar: "`std::thread::sleep` وقفل خيوط وحساب ثقيل داخل مهمة يجمّد منفذًا ومهامًا خلفه. بدائل غير متزامنة أصلية أو `spawn_blocking` حدود صريحة.",
            en: "std::thread::sleep, thread locks, and heavy computation inside a task freeze an executor and tasks behind it. Native async alternatives or spawn_blocking explicit boundaries.",
          },
        },
      },
      {
        title: {
          ar: "إلغاء ومهلات وحدود متزامن وغير متزامن",
          en: "Cancellation, timeouts, and sync/async boundaries",
        },
        paragraphs: {
          ar: [
            "مهلة تلغي مستقبلًا عند حد زمني بإسقاطه عند نقطة انتظار، فيجب كود آمن إلغاء: لا حالة نصف مكتوبة ولا قفل محتفظ عبر انتظار طويل. عمليات كتابة متعددة خطوات تحتاج معاملات أو تراجعًا عند إلغاء وسطي. صمم نقاط إلغاء واعية لا مفاجئة.",
            "حدود متزامن وغير متزامن بقنوات و`spawn_blocking` ومهلات صريحة عند كل عبور شبكة أو خدمة خارجية. انتظار بلا مهلة تعليق محتمل للأبد؛ كل عملية خارجية حد زمني وسياسة إعادة أو فشل معلنة.",
          ],
          en: [
            "A timeout cancels a future at a time limit by dropping it at an await point, so code must be cancellation-safe: no half-written state or lock held across long waiting. Multi-step write operations need transactions or rollback on mid-cancellation. Design conscious cancellation points, not surprises.",
            "Sync/async boundaries via channels, spawn_blocking, and explicit timeouts at every network or external-service crossing. Waiting without a timeout is potential forever-hanging; every external operation has a time limit and declared retry or failure policy.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    // قائمة أمان إلغاء كتوثيق قابل تنفيذ\n    let rules = [\n        "every external await has an explicit timeout",\n        "no lock held across a long await point",\n        "multi-step writes use transactions or rollback",\n        "blocking work goes to spawn_blocking, never executor",\n        "dropped future leaves no half-written state",\n    ];\n    for rule in rules {\n        println!("rule: {rule}");\n    }\n}',
          explanation: {
            ar: "قواعد إلغاء ومهلات وحدود صريحة؛ `async` آمن تصميمًا لا مجرد صياغة انتظار.",
            en: "Cancellation, timeout, and boundary rules explicit; async safe by design, not merely await syntax.",
          },
          expectedOutput:
            "rule: every external await has an explicit timeout\nrule: no lock held across a long await point\nrule: multi-step writes use transactions or rollback\nrule: blocking work goes to spawn_blocking, never executor\nrule: dropped future leaves no half-written state",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مهلة لكل انتظار خارجي بلا استثناء",
            en: "Tip: a timeout for every external wait, no exceptions",
          },
          body: {
            ar: "شبكة وخدمة وقاعدة بيانات قد تعلق؛ مهلة معلنة وسياسة فشل تحول تعليقًا صامتًا لخطأ معالج قابل قياس وتنبيه.",
            en: "Network, services, and databases may hang; a declared timeout and failure policy turn silent hanging into a handled, measurable, alertable error.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: حظر منفذ بحساب أو نوم متزامن",
          en: "Pitfall: blocking the executor with computation or synchronous sleep",
        },
        body: {
          ar: "مهمة تحجز خيط منفذ تجمّد آلاف مهام منتظرة خلفها. حساب ثقيل لخيوط أو `spawn_blocking` ونوم غير متزامن بمؤقت بيئة تشغيل.",
          en: "A task hogging an executor thread freezes thousands of waiting tasks behind it. Heavy compute to threads or spawn_blocking and async sleep via runtime timer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مستقبل منشأ منسي بلا انتظار أو إطلاق",
          en: "Pitfall: a created future forgotten without awaiting or spawning",
        },
        body: {
          ar: "كسل مستقبل يعني صمتًا كاملًا بلا عمل. انتظر أو أطلق مهمة بقصد معلن وانتبه تحذيرات مترجم.",
          en: "Future laziness means complete silence with no work. Await or spawn as a task with declared intent and heed compiler warnings.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مهام واتصالات غير محدودة بلا مهلات",
          en: "Security pitfall: unbounded tasks and connections without timeouts",
        },
        body: {
          ar: "إطلاق مهام بطلبات مهاجم وانتظار بلا مهلة استنزاف ذاكرة واتصالات وحجب خدمة. حدود تزامن ومهلات ورفض فائض سياسة إنتاج.",
          en: "Spawning tasks from attacker requests and waiting without timeouts exhausts memory and connections, denying service. Concurrency bounds, timeouts, and excess rejection are production policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مشروع `Tokio` مهام وقناة ومهلة باعتمادية معلنة",
          en: "Exercise 1: a Tokio project with tasks, channel, and timeout, declared dependency",
        },
        prompt: {
          ar: "أنشئ مشروع `Cargo` باعتماد `tokio` كامل الميزات، ومنتج ومستهلك بقناة غير متزامنة ومهلة كلية، ووثّق تشغيلًا فعليًا وخرجًا في `README` مشروعك.",
          en: "Create a Cargo project with full-feature tokio dependency, producer and consumer via async channel and overall timeout, documenting actual run and output in your project README.",
        },
        requirements: {
          ar: [
            "اعتمادية `tokio` معلنة إصدارًا وميزات في بيان مشروع.",
            "مهلة كلية تعالج تعليقًا محتملًا بخطأ واضح.",
            "إغلاق قناة وإنهاء مهام نظيف بلا تعليق عملية.",
          ],
          en: [
            "Tokio dependency declared with version and features in the project manifest.",
            "Overall timeout handling potential hanging with a clear error.",
            "Channel closing and clean task ending with no process hanging.",
          ],
        },
        hint: {
          ar: "`tokio::time::timeout` حول ضم مهام؛ إسقاط مرسل يغلق قناة فينتهي مستهلك `while let`.",
          en: "tokio::time::timeout around joining tasks; dropping the sender closes the channel ending the while-let consumer.",
        },
        solution: {
          language: "rust",
          code: '// Cargo.toml:\n// [dependencies]\n// tokio = { version = "1", features = ["full"] }\n//\n// #[tokio::main]\n// async fn main() {\n//     let (tx, mut rx) = tokio::sync::mpsc::channel::<i64>(16);\n//     let producer = tokio::spawn(async move {\n//         for n in 1..=5 {\n//             tx.send(n * n).await.unwrap();\n//         }\n//     });\n//     let consumer = tokio::spawn(async move {\n//         let mut results = Vec::new();\n//         while let Some(value) = rx.recv().await {\n//             results.push(value);\n//         }\n//         results\n//     });\n//     let joined = tokio::time::timeout(\n//         std::time::Duration::from_secs(5),\n//         async {\n//             producer.await.unwrap();\n//             consumer.await.unwrap()\n//         },\n//     ).await;\n//     match joined {\n//         Ok(results) => println!("results: {results:?}"),\n//         Err(_) => println!("timed out after 5s, handled explicitly"),\n//     }\n// }\n\nfn main() {\n    println!("exercise: build this in a Cargo project with tokio dependency");\n    println!("document actual cargo run output in project README");\n}',
          explanation: {
            ar: "نمط `Tokio` إنتاجي باعتمادية ومهلة وإغلاق نظيف؛ تطبيق فعلي بمشروع لا ادعاء نظري.",
            en: "A production Tokio pattern with dependency, timeout, and clean closing; real project application, not theoretical claim.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرار نموذج تنفيذ لثلاثة أعمال وتبرير قياسي",
          en: "Exercise 2: execution-model decisions for three workloads with measured justification",
        },
        prompt: {
          ar: "قرر نموذج تنفيذ لخادم اتصالات كثيرة، ومعالجة صور متوازية، وأداة ملفات تسلسلية، وبرر كلًا بطبيعة انتظار وحساب، واكتب برنامجًا يطبع قرارات وقواعد مهلات وحظر.",
          en: "Decide execution models for a many-connection server, parallel image processing, and a sequential file tool, justifying each by waiting and compute nature, writing a program printing decisions and timeout/blocking rules.",
        },
        requirements: {
          ar: [
            "تبرير انتظار مقابل حساب لكل عمل لا تفضيل موضة.",
            "قاعدة مهلة وحظر منفذ مذكورة لعمل غير متزامن.",
            "عمل تسلسلي بلا بيئة تشغيل مبرر بساطة.",
          ],
          en: [
            "Waiting-versus-compute justification per workload, not fashion preference.",
            "Timeout and executor-blocking rules stated for async work.",
            "Sequential work without a runtime justified by simplicity.",
          ],
        },
        hint: {
          ar: "اسأل كل عمل: ينتظر كثيرًا أم يحسب كثيرًا أم لا هذا ولا ذاك؟ جواب يحسم نموذجًا.",
          en: "Ask each workload: waits much, computes much, or neither? The answer settles the model.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let decisions = [\n        ("many-connection server", "async/Tokio", "waiting dominates, light tasks"),\n        ("parallel image processing", "threads/scopes", "CPU compute dominates"),\n        ("sequential file tool", "synchronous", "neither waiting nor parallel compute"),\n    ];\n    for (work, model, why) in decisions {\n        println!("{work} -> {model} ({why})");\n    }\n    println!("async rules: timeout every external await, never block executor");\n    println!("blocking work inside async service -> spawn_blocking boundary");\n}',
          explanation: {
            ar: "نموذج بطبيعة عمل مقاسة لا موضة تقنية؛ انتظار وحساب وبساطة لكل أداتها.",
            en: "Model by measured work nature, not tech fashion; waiting, compute, and simplicity each with its tool.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستقبل كسول آلة حالة لا يعمل حتى استطلاع أو انتظار أو إطلاق مهمة.",
      "`Tokio` مهام خفيفة انتظار إدخال/إخراج على خيوط منفذ قليلة باعتمادية معلنة.",
      "حظر منفذ بحساب أو نوم متزامن خطيئة كبرى وحدودها `spawn_blocking`.",
      "مهلات وإلغاء آمن وحدود تزامن سياسة إنتاج لكل انتظار خارجي.",
      "`async` لانتظار كثير وخيوط لحساب متوازٍ ومتزامن لبساطة تسلسلية.",
    ],
    takeawaysEn: [
      "A lazy future state machine works only when polled, awaited, or spawned as a task.",
      "Tokio lightweight I/O-waiting tasks on few executor threads with declared dependency.",
      "Blocking the executor with computation or synchronous sleep is the cardinal sin; spawn_blocking is its boundary.",
      "Timeouts, safe cancellation, and concurrency bounds are production policy for every external wait.",
      "Async for much waiting, threads for parallel compute, synchronous for sequential simplicity.",
    ],
    glossary: [
      {
        term: "Future",
        definition: {
          ar: "مستقبل كسول آلة حالة يعيد جاهزًا أو معلقًا عند استطلاع منفذ.",
          en: "A lazy state-machine future returning ready or pending when polled by an executor.",
        },
      },
      {
        term: "Tokio Runtime",
        definition: {
          ar: "بيئة تشغيل مهام غير متزامنة بمنفذ ومؤقتات وقنوات وشبكة ومهلات.",
          en: "An async task runtime with executor, timers, channels, networking, and timeouts.",
        },
      },
      {
        term: "Executor Blocking",
        definition: {
          ar: "حجز خيط منفذ بحساب أو انتظار متزامن يجمّد مهام منتظرة خلفه.",
          en: "Hogging an executor thread with computation or synchronous waiting, freezing tasks behind it.",
        },
      },
      {
        term: "Cancellation Safety",
        definition: {
          ar: "أمان إلغاء مستقبل عند نقطة انتظار بلا حالة نصف مكتوبة فسدة.",
          en: "Safety of cancelling a future at an await point with no corrupt half-written state.",
        },
      },
      {
        term: "spawn_blocking",
        definition: {
          ar: "حد تشغيل عمل حاجب أو حسابي على تجميعة خيوط مخصصة خارج منفذ.",
          en: "A boundary running blocking or compute work on a dedicated thread pool outside the executor.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-async-tokio-demo.rs
// ملاحظة صادقة: Tokio مكتبة خارجية تُضاف في Cargo.toml:
//   tokio = { version = "1", features = ["full"] }
// هذا المثال بالمكتبة القياسية فقط يوضح فكرة المستقبل (Future) دون اعتماديات.
// التشغيل: rustc demo.rs -o demo && ./demo
use std::future::Future;
use std::pin::Pin;
use std::task::{Context, Poll, RawWaker, RawWakerVTable, Waker};

struct ReadyNow(i32);
impl Future for ReadyNow {
    type Output = i32;
    fn poll(self: Pin<&mut Self>, _cx: &mut Context<'_>) -> Poll<i32> {
        Poll::Ready(self.0)  // مستقبل جاهز فورًا
    }
}

fn block_on<F: Future>(future: F) -> F::Output {
    fn clone(_: *const ()) -> RawWaker { RawWaker::new(std::ptr::null(), &VTABLE) }
    fn noop(_: *const ()) {}
    static VTABLE: RawWakerVTable = RawWakerVTable::new(clone, noop, noop, noop);
    let waker = unsafe { Waker::from_raw(RawWaker::new(std::ptr::null(), &VTABLE)) };
    let mut cx = Context::from_waker(&waker);
    let mut future = Box::pin(future);
    loop {
        if let Poll::Ready(value) = future.as_mut().poll(&mut cx) {
            return value;
        }
    }
}

fn main() {
    let value = block_on(async { 20 + 22 });  // كتلة async بلا مشغّل خارجي
    println!("async result: {value}");
    println!("with Tokio you would write: #[tokio::main] async fn main()");
}
// المخرج المتوقع:
// async result: 42
// with Tokio you would write: #[tokio::main] async fn main()`,
    quiz: [
      {
        questionAr:
          "خادم آلاف اتصالات أغلبها منتظرة شبكة. ما نموذج تنفيذ أنسب؟",
        questionEn:
          "A server with thousands of mostly network-waiting connections. What execution model fits best?",
        optionsAr: [
          "`async`/`Tokio` بمهام خفيفة على خيوط منفذ قليلة ومهلات لكل انتظار",
          "خيط نظام لكل اتصال بلا حد",
          "حلقة تسلسلية تعالج اتصالًا واحدًا",
          "حساب متوازٍ بنطاقات خيوط لكل انتظار",
        ],
        optionsEn: [
          "async/Tokio with lightweight tasks on few executor threads and timeouts per wait",
          "An OS thread per connection without bound",
          "A sequential loop handling one connection",
          "Parallel compute with scoped threads per wait",
        ],
        answer: 0,
        explanationAr: "انتظار غالب يعني مهام خفيفة لا خيوطًا محجوزة لكل اتصال.",
        explanationEn:
          "Dominant waiting means lightweight tasks, not reserved threads per connection.",
      },
      {
        questionAr: "مهمة `async` تنام بـ`std::thread::sleep` ثواني. ما الأثر؟",
        questionEn:
          "An async task sleeps with std::thread::sleep for seconds. What is the effect?",
        optionsAr: [
          "تعلّق مهمة وحدها بكفاءة مثالية",
          "تحظر خيط منفذ وتجمّد مهامًا كثيرة خلفها؛ الصح نوم مؤقت غير متزامن",
          "تسرّع منفذًا بمنحه راحة",
          "لا أثر لأن مهام خفيفة دائمًا",
        ],
        optionsEn: [
          "It suspends only the task with ideal efficiency",
          "It blocks an executor thread freezing many tasks behind it; async timer sleep is correct",
          "It speeds the executor by resting it",
          "No effect because tasks are always light",
        ],
        answer: 1,
        explanationAr: "حظر منفذ خطيئة `async` الكبرى بكل صور انتظار متزامن.",
        explanationEn:
          "Executor blocking is async's cardinal sin in every synchronous-wait form.",
      },
      {
        questionAr:
          "استدعاء دالة `async` وتخزين مستقبلها دون انتظار أو إطلاق. ماذا يعمل؟",
        questionEn:
          "Calling an async function and storing its future without awaiting or spawning. What runs?",
        optionsAr: [
          "يعمل خلفيًا فور استدعاء دالة",
          "يعمل عند إسقاط مستقبل تلقائيًا",
          "لا شيء؛ مستقبل كسول لا يعمل حتى استطلاع منفذ أو انتظار",
          "يعمل على خيط نظام جديد خفي",
        ],
        optionsEn: [
          "It runs in background immediately on call",
          "It runs automatically when the future drops",
          "Nothing; a lazy future does not run until executor polling or awaiting",
          "It runs on a hidden new OS thread",
        ],
        answer: 2,
        explanationAr: "كسل مستقبلات أساس نموذج وكلفة صفرية حتى طلب تنفيذ.",
        explanationEn:
          "Future laziness is the model's basis and zero cost until execution is demanded.",
      },
      {
        questionAr:
          "حساب صور ثقيل متوازٍ على معالجات داخل خدمة `async`. ما حدوده الصحيحة؟",
        questionEn:
          "Heavy parallel image computation on CPUs inside an async service. What is its correct boundary?",
        optionsAr: [
          "مهمة `async` واحدة تحسب وتحتكر منفذًا",
          "آلاف مهام `async` حسابية بلا خيوط",
          "تجاهل حساب حتى انتظار شبكة تالٍ",
          "خيوط أو `spawn_blocking` خارج منفذ، لا حلقة حساب داخل مهمة انتظار",
        ],
        optionsEn: [
          "One async task computing and monopolizing the executor",
          "Thousands of compute async tasks without threads",
          "Ignoring computation until next network wait",
          "Threads or spawn_blocking outside the executor, not a compute loop inside a waiting task",
        ],
        answer: 3,
        explanationAr: "حساب لمعالجات وخيوط وانتظار لمهام؛ خلطهما حظر منفذ.",
        explanationEn:
          "Compute for CPUs and threads, waiting for tasks; mixing them blocks the executor.",
      },
    ],
  },
  {
    slug: "rust-cargo-testing-modules",
    titleAr: "وحدات وحزم واختبار وتوثيق: مشروع `Rust` احترافي قابل صيانة",
    titleEn:
      "Modules, crates, testing, and documentation: a maintainable professional Rust project",
    summaryAr:
      "تنظيم مشروع `Rust` احترافي: وحدات (`Modules`) بخصوصية افتراضية ومسارات واضحة، وحزم مكتبة وثنائي ومساحات عمل، واختبارات وحدة وتكامل وتوثيق (`Doc Tests`)، وأدوات جودة `clippy` و`fmt` و`cargo audit` في `CI`. خصوصية افتراضية تخفي داخليات وتكشف واجهة مقصودة، وإعادة تصدير (`pub use`) تشكل سطح مكتبة نظيفًا. نتعلم بنية مشروع متعدد وحدات، واختبار أخطاء وحواف، وتوثيق أمثلة تعمل، وإصدارات دلالية واعتماديات منضبطة، أساس نشر مكتبة أو خدمة إنتاجية.",
    summaryEn:
      "Organizing a professional Rust project: modules with default privacy and clear paths, library and binary crates and workspaces, unit, integration, and documentation tests, and clippy, fmt, and cargo audit quality tools in CI. Default privacy hides internals and exposes an intended interface, and re-exports (pub use) shape a clean library surface. We learn multi-module project structure, error and edge testing, working documented examples, and semantic versions with disciplined dependencies, the basis for publishing a library or production service.",
    duration: "95 دقيقة",
    source: "https://doc.rust-lang.org/book/ch11-00-testing.html",
    prerequisitesAr: [
      "إتمام دروس وحدة إنتاج سابقة؛ تنظيم واختبار يجمعان مشروعًا كاملًا.",
      "بناء مشاريع وحدة بمكتبة وثنائي واختبارات أساسية سابقًا.",
      "معرفة إصدارات دلالية واعتماديات `Cargo` من درس أدوات.",
    ],
    prerequisitesEn: [
      "Completing prior production-unit lessons; organization and testing gather a complete project.",
      "Previously building unit projects with library, binary, and basic tests.",
      "Knowing semantic versions and Cargo dependencies from the toolchain lesson.",
    ],
    objectivesAr: [
      "تنظيم كود بوحدات خصوصية افتراضية ومسارات وإعادة تصدير واجهة نظيفة.",
      "كتابة اختبارات وحدة وتكامل وتوثيق تغطي نجاحًا وفشلًا وحوافًا.",
      "استخدام مساحات عمل وحزم مكتبة وثنائي لبنية مشروع متنامية.",
      "فرض جودة بـ`clippy` و`fmt` و`audit` واختبارات في `CI` قبل دمج.",
      "إدارة إصدارات دلالية واعتماديات وميزات بوعي توافق وكسر واجهة.",
    ],
    objectivesEn: [
      "Organize code in default-private modules with paths and clean-interface re-exports.",
      "Write unit, integration, and documentation tests covering success, failure, and edges.",
      "Use workspaces and library/binary crates for a growing project structure.",
      "Enforce quality with clippy, fmt, audit, and tests in CI before merging.",
      "Manage semantic versions, dependencies, and features with compatibility and interface-break awareness.",
    ],
    explanationAr: [
      "وحدات (`Modules`) تنظم كودًا بمساحات أسماء وخصوصية افتراضية: كل عنصر خاص بوحدته حتى يعلن `pub`، و`pub(crate)` داخلي حزمة، و`pub(super)` أب فقط. مسارات `crate::` و`super::` و`self::` واضحة، وملفات وحدات بمجلدات أو ملف `mod.rs` حديث بأسماء وحدات. إعادة تصدير `pub use` ترفع عناصر داخلية لواجهة مكتبة نظيفة قصيرة مسارات، فتخفي بنية داخلية قابلة تغيير خلف سطح مستقر مقصود.",
      "اختبارات ثلاث طبقات: وحدة داخل ملف بجانب منطق تصل خاصيات، وتكامل في `tests/` بواجهة عامة فقط كالمستهلك، وتوثيق أمثلة في تعليقات `///` تعمل بـ`cargo test` فلا توثيق كاذب. تغطية نجاح وفشل مميز وحواف فارغة وحدود، وأسماء اختبارات تصف سلوكًا. اختبارات خاصية (`Property Tests`) وقياس أداء (`Benchmarks`) أدوات متقدمة عند حاجة. كود بلا اختبار ادعاء، واختبار بلا فشل ممكن زينة.",
      "حزمة مكتبة وثنائي رقيق قالب مشروع، ومساحة عمل (`Workspace`) تجمع حزمًا متعددة — مكتبة مجال وواجهة وخدمة — بملف قفل وبناء مشترك واعتماديات محلية مسارات. ميزات (`Features`) أعلام اختيارية تجمعية تفعّل أجزاء مكتبة دون فرض اعتمادياتها على كل مستهلك، تصمم إضافية لا متنافية قدر إمكان. إصدارات دلالية: كسر واجهة رئيسي، وإضافة متوافقة فرعي، وإصلاح ترقيعي؛ أخطاء وحالات تعداد عامة جزء واجهة كسرها محسوب.",
      "جودة مفروضة آليًا: `cargo fmt --check` تنسيق، و`cargo clippy -- -D warnings` تنبيهات خبيرة أخطاء، و`cargo test` اختبارات، و`cargo audit` ثغرات اعتماديات، و`cargo doc` توثيق بلا روابط مكسورة، كلها بوابات `CI` قبل دمج. اعتماديات قليلة ناضجة محدثة بقرار مختبر، وملف قفل مثبّت لثنائيات. مشروع احترافي ليس كودًا يعمل اليوم بل بنية تتغير بأمان غدًا باختبارات وواجهات وخصوصية تحمي داخليات.",
    ],
    explanationEn: [
      "Modules organize code with namespaces and default privacy: every item is private to its module until declared pub, pub(crate) is crate-internal, and pub(super) parent-only. Paths crate::, super::, and self:: are clear, with module files in folders or modern named module files. Re-exports pub use lift internal items to a clean short-path library interface, hiding changeable internal structure behind a deliberate stable surface.",
      "Tests have three layers: unit inside the file beside logic accessing privates, integration in tests/ through public interface only like a consumer, and documentation examples in /// comments running under cargo test so no false documentation. Cover success, distinct failure, and empty and boundary edges, with test names describing behavior. Property tests and benchmarks are advanced tools when needed. Code without tests is a claim, and a test that cannot fail is decoration.",
      "A library crate with thin binary is the project template, and a workspace gathers multiple crates—domain library, interface, service—with shared lockfile, build, and local path dependencies. Features are additive optional flags enabling library parts without forcing their dependencies on every consumer, designed additive not mutually exclusive where possible. Semantic versions: interface break major, compatible addition minor, fix patch; public errors and enum cases are interface whose breakage counts.",
      "Quality is machine-enforced: cargo fmt --check formatting, cargo clippy -- -D warnings expert lints as errors, cargo test tests, cargo audit dependency vulnerabilities, and cargo doc documentation without broken links, all CI gates before merging. Few mature dependencies updated by tested decision, and a committed lockfile for binaries. A professional project is not code working today but structure changing safely tomorrow with tests, interfaces, and privacy protecting internals.",
    ],
    sections: [
      {
        title: {
          ar: "وحدات خصوصية افتراضية وواجهة إعادة تصدير نظيفة",
          en: "Default-private modules and clean re-export interface",
        },
        paragraphs: {
          ar: [
            "وحدة داخلية بحساب خاص وواجهة عامة معيدة تصدير عنصر مقصود فقط. مستهلك يرى سطحًا نظيفًا قصيرًا وبنية داخلية تتغير بحرية خلفه. خصوصية افتراضية تحمي ثوابت من تجاوز خارجي.",
            "مسارات واضحة و`pub(crate)` لتعاون داخلي بلا كشف عام. كل `pub` قرار واجهة طويل عمر يراجع كعقد لا عادة كتابة.",
          ],
          en: [
            "An internal module with private computation and a public interface re-exporting only the intended item. Consumers see a clean short surface and internal structure changes freely behind it. Default privacy protects invariants from external bypass.",
            "Clear paths and pub(crate) for internal cooperation without public exposure. Every pub is a long-lived interface decision reviewed as a contract, not a writing habit.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'mod pricing {\n    // مساعد خاص: غير ظاهر خارج هذه وحدة\n    fn tax_rate() -> f64 {\n        0.14\n    }\n\n    pub fn total_with_tax(subtotal_cents: i64) -> i64 {\n        let tax = (subtotal_cents as f64 * tax_rate()).round() as i64;\n        subtotal_cents + tax\n    }\n}\n\n// سطح عام نظيف عبر إعادة تصدير في مكتبة حقيقية:\n// pub use pricing::total_with_tax;\n\nfn main() {\n    println!("total with tax: {} cents", pricing::total_with_tax(10_000));\n    // pricing::tax_rate() كان سيُرفض: خاص بوحدته\n}',
          explanation: {
            ar: "خصوصية افتراضية تخفي مساعدًا داخليًا وواجهة عامة مقصودة فقط؛ سطح نظيف وثوابت محمية.",
            en: "Default privacy hides an internal helper with only an intended public interface; clean surface and protected invariants.",
          },
          expectedOutput: "total with tax: 11400 cents",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل `pub` عقد واجهة طويل عمر",
            en: "Note: every pub is a long-lived interface contract",
          },
          body: {
            ar: "عنصر عام يصعب سحبه أو تغييره دون كسر مستهلكين وإصدار رئيسي. اكشف أقل ما يحتاجه مستهلك فعلًا وأبقِ الباقي خاصًا قابل تغيير بحرية.",
            en: "A public item is hard to withdraw or change without breaking consumers and a major release. Expose the least consumers truly need and keep the rest private, freely changeable.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات وحدة وتوثيق تعمل لا تكذب",
          en: "Unit and documentation tests that run and do not lie",
        },
        paragraphs: {
          ar: [
            "اختبارات داخل وحدة تصل منطقًا خاصًا وتغطي نجاحًا وفشلًا وحوافًا، ومثال توثيق يعمل كاختبار فلا يتعفن شرح. في مشروع حقيقي تعيش تحت `#[cfg(test)]` وتعمل بـ`cargo test`؛ هنا طباعة تحقق توضح توقعات دقيقة.",
            "جدول طبقات اختبار وجودة `CI` يلخص بوابات مشروع احترافي قبل دمج ونشر.",
          ],
          en: [
            "Tests inside a module reach private logic covering success, failure, and edges, and a documentation example runs as a test so explanation never rots. In a real project they live under #[cfg(test)] running via cargo test; here verification printing shows precise expectations.",
            "A test-layer and CI quality table summarizes professional project gates before merging and publishing.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn divide(a: i64, b: i64) -> Result<i64, String> {\n    if b == 0 {\n        return Err("division by zero".into());\n    }\n    Ok(a / b)\n}\n\nfn main() {\n    // مشروع حقيقي: دوال #[test] تحت #[cfg(test)]، تعمل بـcargo test,\n    // زائد أمثلة مستند /// مترجمة وعاملة كاختبارات.\n    let checks = [\n        ("divide success 20/4=5", divide(20, 4) == Ok(5)),\n        ("divide by zero is typed error", divide(1, 0).is_err()),\n        ("divide negative -9/3=-3", divide(-9, 3) == Ok(-3)),\n    ];\n    for (name, passed) in checks {\n        println!("{}: {name}", if passed { "PASS" } else { "FAIL" });\n    }\n}',
          explanation: {
            ar: "نجاح وفشل وحواف بتوقعات دقيقة وتوثيق عامل؛ اختبارات عقد لا زينة.",
            en: "Success, failure, and edges with precise expectations and working documentation; contract tests, not decoration.",
          },
          expectedOutput:
            "PASS: divide success 20/4=5\nPASS: divide by zero is typed error\nPASS: divide negative -9/3=-3",
        },
        table: {
          title: {
            ar: "جدول قرار: طبقات اختبار وبوابات جودة",
            en: "Decision table: test layers and quality gates",
          },
          headers: {
            ar: ["الطبقة أو البوابة", "تغطي", "تعمل متى", "قرارك العملي"],
            en: [
              "Layer or gate",
              "Covers",
              "Runs when",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "اختبارات وحدة",
                "منطق خاص وحواف دقيقة",
                "كل `cargo test` و`CI`",
                "بجانب منطقها داخل وحدة",
              ],
              cellsEn: [
                "Unit tests",
                "Private logic and precise edges",
                "Every cargo test and CI",
                "Beside their logic inside module",
              ],
            },
            {
              cellsAr: [
                "اختبارات تكامل",
                "واجهة عامة كمستهلك خارجي",
                "`cargo test` و`CI`",
                "في `tests/` بلا خاصيات",
              ],
              cellsEn: [
                "Integration tests",
                "Public interface as external consumer",
                "cargo test and CI",
                "In tests/ with no privates",
              ],
            },
            {
              cellsAr: [
                "اختبارات توثيق",
                "أمثلة شرح تعمل فعلًا",
                "`cargo test` و`cargo doc`",
                "كل مثال عام قابل تشغيل",
              ],
              cellsEn: [
                "Documentation tests",
                "Explanation examples truly running",
                "cargo test and cargo doc",
                "Every public example runnable",
              ],
            },
            {
              cellsAr: [
                "تنسيق وتنبيهات",
                "أسلوب وأنماط رديئة مبكرة",
                "`fmt --check` و`clippy -D warnings`",
                "بوابات دمج لا اقتراحات",
              ],
              cellsEn: [
                "Formatting and lints",
                "Style and early poor patterns",
                "fmt --check and clippy -D warnings",
                "Merge gates, not suggestions",
              ],
            },
            {
              cellsAr: [
                "ثغرات اعتماديات",
                "قفل مقابل قاعدة ثغرات",
                "`cargo audit` في `CI` دوريًا",
                "تحديث مختبر بقرار صريح",
              ],
              cellsEn: [
                "Dependency vulnerabilities",
                "Lockfile against vulnerability database",
                "cargo audit periodically in CI",
                "Tested update by explicit decision",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختبار لا يمكن أن يفشل زينة خطرة",
            en: "Warning: a test that cannot fail is dangerous decoration",
          },
          body: {
            ar: "تأكيدات غامضة أو بلا توقع دقيق تعطي ثقة كاذبة وتخفي انحدارًا. كل اختبار توقع محدد يفشل عند كسر سلوك مقصود فعلًا.",
            en: "Vague assertions or no precise expectation give false confidence hiding regression. Every test has a specific expectation failing when intended behavior truly breaks.",
          },
        },
      },
      {
        title: {
          ar: "مساحات عمل وإصدارات دلالية وميزات إضافية",
          en: "Workspaces, semantic versions, and additive features",
        },
        paragraphs: {
          ar: [
            "مساحة عمل تجمع مكتبة مجال وخدمة وواجهة ببناء وقفل مشتركين واعتماديات محلية، فتتطور حدود حزم بوعي. ميزات إضافية تفعّل أجزاء دون فرض اعتماديات على كل مستهلك. إصدار دلالي يحسب كسر واجهة عامة بما فيها أخطاء وحالات تعداد.",
            "نشر مكتبة عقد طويل: توثيق أمثلة عاملة وسجل تغييرات وسياسة إهمال تدريجي. مشروع احترافي يصان سنوات لا يعمل يوم إطلاق فقط.",
          ],
          en: [
            "A workspace gathers domain library, service, and interface with shared build and lockfile and local dependencies, evolving crate boundaries deliberately. Additive features enable parts without forcing dependencies on every consumer. Semantic versioning counts public-interface breakage including errors and enum cases.",
            "Publishing a library is a long contract: working documented examples, changelog, and gradual deprecation policy. A professional project is maintained for years, not only working on launch day.",
          ],
        },
        code: {
          language: "rust",
          snippet:
            'fn main() {\n    let structure = [\n        "workspace/",\n        "  crates/domain/   (library: logic, enums, errors)",\n        "  crates/service/  (binary: thin over domain)",\n        "  crates/cli/      (binary: arguments and display)",\n        "  Cargo.lock       (shared, committed for binaries)",\n    ];\n    for line in structure {\n        println!("{line}");\n    }\n    println!("semver: break=major, add=minor, fix=patch");\n    println!("features: additive flags, no forced dependencies");\n}',
          explanation: {
            ar: "بنية مساحة عمل بحدود حزم واعية وإصدارات وميزات عقود طويلة لا تفاصيل بناء عابرة.",
            en: "Workspace structure with deliberate crate boundaries and version/feature long contracts, not passing build details.",
          },
          expectedOutput:
            "workspace/\n  crates/domain/   (library: logic, enums, errors)\n  crates/service/  (binary: thin over domain)\n  crates/cli/      (binary: arguments and display)\n  Cargo.lock       (shared, committed for binaries)\nsemver: break=major, add=minor, fix=patch\nfeatures: additive flags, no forced dependencies",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: واجهة صغيرة مختبرة خير من سطح واسع هش",
            en: "Tip: a small tested interface beats a wide fragile surface",
          },
          body: {
            ar: "كل عنصر عام التزام صيانة وتوافق؛ سطح صغير بخصوصية داخلية واختبارات عقد يتطور بأمان، وسطح واسع يكسر مستهلكين عند كل تحسين داخلي.",
            en: "Every public item is a maintenance and compatibility commitment; a small surface with internal privacy and contract tests evolves safely, a wide surface breaks consumers at every internal improvement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `pub` على كل شيء إلغاء خصوصية وثوابت",
          en: "Pitfall: pub on everything abolishing privacy and invariants",
        },
        body: {
          ar: "داخليات مكشوفة تتجاوز بنّائين متحققين وتصبح واجهة لا تسحب. خصوصية افتراضية وكشف مقصود أدنى ما يحتاجه مستهلك.",
          en: "Exposed internals bypass validating constructors and become an unwithdrawable interface. Default privacy and deliberate minimal exposure consumers need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: اختبارات نجاح فقط بلا فشل وحواف",
          en: "Pitfall: success-only tests with no failure or edges",
        },
        body: {
          ar: "أخطاء مميزة ومدخلات فارغة وحدود هي حيث تنكسر أنظمة إنتاج. غطِّ فشلًا وحوافًا كما مركزًا بتوقعات دقيقة.",
          en: "Distinct errors, empty inputs, and boundaries are where production systems break. Cover failure and edges like the center with precise expectations.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: اعتماديات كثيرة قديمة بلا تدقيق",
          en: "Security pitfall: many old dependencies without auditing",
        },
        body: {
          ar: "كل اعتمادية كود بصلاحياتك وثغراتها ثغراتك. قلّل وحدّث بقرار مختبر وشغّل `cargo audit` في `CI` دوريًا.",
          en: "Every dependency is code with your privileges and its vulnerabilities are yours. Minimize, update by tested decision, and run cargo audit periodically in CI.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وحدة أسعار بخصوصية وواجهة نظيفة واختبارات",
          en: "Exercise 1: pricing module with privacy, clean interface, and tests",
        },
        prompt: {
          ar: "ابنِ وحدة أسعار بحساب خصم وضريبة خاصين وواجهة عامة واحدة معيدة تصدير، واختبارات وحدة لحواف صفر وسالب وخصم كامل، وتوثيق مثال عامل.",
          en: "Build a pricing module with private discount and tax computation and one re-exported public interface, unit tests for zero, negative, and full-discount edges, and a working documented example.",
        },
        requirements: {
          ar: [
            "مساعدات حساب خاصة لا تصلها واجهة خارجية.",
            "مدخل سالب خطأ صريح لا سعر سالب صامت.",
            "مثال توثيق يعمل كاختبار في مشروع حقيقي.",
          ],
          en: [
            "Computation helpers private, unreachable from external interface.",
            "Negative input is explicit error, not silent negative price.",
            "Documentation example runs as a test in a real project.",
          ],
        },
        hint: {
          ar: "واجهة عامة تعيد `Result` وتتحقق حدود قبل حساب خاص؛ إعادة تصدير تختصر مسار مستهلك.",
          en: "Public interface returns Result validating bounds before private computation; re-export shortens consumer path.",
        },
        solution: {
          language: "rust",
          code: 'mod pricing {\n    fn discounted(subtotal: i64, percent: u32) -> i64 {\n        subtotal - subtotal * i64::from(percent) / 100\n    }\n\n    pub fn total(subtotal_cents: i64, discount_percent: u32) -> Result<i64, String> {\n        if subtotal_cents < 0 {\n            return Err("subtotal must not be negative".into());\n        }\n        if discount_percent > 100 {\n            return Err("discount must not exceed 100%".into());\n        }\n        Ok(discounted(subtotal_cents, discount_percent))\n    }\n}\n\nfn main() {\n    // مثال مستند في مكتبة حقيقية كان سيعمل تحت cargo test:\n    // assert_eq!(pricing::total(10_000, 10), Ok(9_000));\n    println!("discounted total: {:?}", pricing::total(10_000, 10));\n    println!("zero: {:?}", pricing::total(0, 50));\n    println!("negative: {:?}", pricing::total(-100, 10));\n    println!("full discount: {:?}", pricing::total(10_000, 100));\n}',
          explanation: {
            ar: "خصوصية حساب وواجهة متحقق وحواف مختبرة؛ سطح صغير آمن التطور.",
            en: "Private computation, validating interface, and tested edges; a small safely evolving surface.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بوابات جودة مشروع ومساحة عمل موثقة",
          en: "Exercise 2: documented project quality gates and workspace",
        },
        prompt: {
          ar: "وثّق في `README` مشروعك بنية مساحة عمل أو حزمة، وأوامر اختبار وتنسيق وتنبيه وتدقيق، وسياسة إصدار دلالي واعتماديات، وشغّلها فعليًا وسجل نتائج.",
          en: "Document in your project README workspace or crate structure, test, format, lint, and audit commands, and semantic-version and dependency policy, actually running them and recording results.",
        },
        requirements: {
          ar: [
            "أوامر جودة كاملة قابلة نسخ وتشغيل بلا شرح غامض.",
            "نتائج تشغيل فعلية مسجلة لا ادعاء بوابات نظرية.",
            "سياسة كسر واجهة وإصدار رئيسي معلنة.",
          ],
          en: [
            "Complete quality commands copyable and runnable with no vague explanation.",
            "Actual run results recorded, not theoretical gate claims.",
            "Declared interface-break and major-version policy.",
          ],
        },
        hint: {
          ar: "بوابات `CI` نفس أوامر محلية؛ تطابقهما يمنع «يعمل عندي» بين جهاز ودمج.",
          en: "CI gates are the same local commands; their match prevents works-for-me between machine and merge.",
        },
        solution: {
          language: "rust",
          code: 'fn main() {\n    let gates = [\n        "cargo fmt --check",\n        "cargo clippy --all-targets -- -D warnings",\n        "cargo test",\n        "cargo doc --no-deps",\n        "cargo audit",\n    ];\n    println!("quality gates (run locally and in CI identically):");\n    for gate in gates {\n        println!("  {gate}");\n    }\n    println!("semver policy: interface break = major release");\n    println!("record actual gate results in project README");\n}',
          explanation: {
            ar: "بوابات جودة موثقة متطابقة محليًا ودمجًا وسياسة إصدار معلنة؛ صيانة سنوات لا إطلاق يوم.",
            en: "Documented quality gates identical locally and in CI with declared version policy; years of maintenance, not launch day.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وحدات خصوصية افتراضية وواجهة إعادة تصدير نظيفة تحمي ثوابت وتطور داخلي.",
      "اختبارات وحدة وتكامل وتوثيق عاملة تغطي نجاحًا وفشلًا وحوافًا بتوقعات دقيقة.",
      "مساحات عمل وحزم مكتبة وثنائي حدود مشروع متنامٍ بوعي.",
      "بوابات `fmt` و`clippy` واختبار وتدقيق في `CI` جودة مفروضة آليًا.",
      "إصدارات دلالية وميزات إضافية واعتماديات قليلة عقود صيانة طويلة.",
    ],
    takeawaysEn: [
      "Default-private modules and clean re-export interface protect invariants and internal evolution.",
      "Working unit, integration, and documentation tests cover success, failure, and edges precisely.",
      "Workspaces and library/binary crates are deliberate growing-project boundaries.",
      "fmt, clippy, test, and audit CI gates are machine-enforced quality.",
      "Semantic versions, additive features, and few dependencies are long maintenance contracts.",
    ],
    glossary: [
      {
        term: "Module Privacy",
        definition: {
          ar: "خصوصية افتراضية عناصر وحدة حتى `pub` مقصود يكشف واجهة أدنى لازمة.",
          en: "Default privacy of module items until deliberate pub exposes the minimal needed interface.",
        },
      },
      {
        term: "Re-export pub use",
        definition: {
          ar: "إعادة تصدير عنصر داخلي لواجهة مكتبة نظيفة قصيرة مسار مستقرة سطح.",
          en: "Re-exporting an internal item to a clean short-path stable-surface library interface.",
        },
      },
      {
        term: "Doc Test",
        definition: {
          ar: "مثال توثيق في تعليقات يعمل اختبارًا بـ`cargo test` فلا شرح كاذب.",
          en: "A documentation example in comments running as a test under cargo test, so no false explanation.",
        },
      },
      {
        term: "Workspace",
        definition: {
          ar: "مساحة عمل حزم متعددة ببناء وقفل مشتركين واعتماديات محلية مسارات.",
          en: "A multi-crate workspace with shared build and lockfile and local path dependencies.",
        },
      },
      {
        term: "Semantic Versioning",
        definition: {
          ar: "إصدارات دلالية كسر واجهة رئيسي وإضافة متوافقة فرعي وإصلاح ترقيعي.",
          en: "Semantic versions: interface break major, compatible addition minor, fix patch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// rust-cargo-testing-modules-demo.rs
// داخل مشروع Cargo توضع الاختبارات في #[cfg(test)] وتُشغَّل بـ cargo test
// وحده هنا: rustc demo.rs -o demo && ./demo
mod math {
    pub fn add(a: i32, b: i32) -> i32 { a + b }
}

fn main() {
    assert_eq!(math::add(2, 3), 5);
    assert_eq!(math::add(-1, 1), 0);
    println!("module math works; 2 assertions passed");
    println!("in Cargo: cargo test runs #[test] functions");
}
// المخرج المتوقع:
// module math works; 2 assertions passed
// in Cargo: cargo test runs #[test] functions`,
    quiz: [
      {
        questionAr:
          "مساعد حساب داخلي معلن `pub` بلا حاجة مستهلك. ما كلفته الطويلة؟",
        questionEn:
          "An internal computation helper declared pub with no consumer need. What is its long cost?",
        optionsAr: [
          "يصبح عقد واجهة يصعب سحبه أو تغييره دون كسر مستهلكين وإصدار رئيسي",
          "لا كلفة؛ خصوصية شكلية فقط",
          "يسرّع ترجمة بكشف داخليات",
          "يمنع اختبارات وحدة من وصوله",
        ],
        optionsEn: [
          "It becomes an interface contract hard to withdraw or change without breaking consumers and a major release",
          "No cost; privacy is merely formal",
          "It speeds compilation by exposing internals",
          "It prevents unit tests reaching it",
        ],
        answer: 0,
        explanationAr: "كل كشف عام التزام صيانة وتوافق؛ أدنى سطح آمن تطور.",
        explanationEn:
          "Every public exposure is maintenance and compatibility commitment; minimal surface evolves safely.",
      },
      {
        questionAr:
          "مثال توثيق مكتبة لا يعمل عند نسخه. ما آلية `Rust` المانعة؟",
        questionEn:
          "A library documentation example does not work when copied. What Rust mechanism prevents it?",
        optionsAr: [
          "مراجعة بشرية دورية فقط",
          "اختبارات توثيق تعمل أمثلة تعليقات بـ`cargo test` فتكسر بناء عند كذبها",
          "حذف أمثلة من توثيق نهائيًا",
          "توثيق بلا كود قابل نسخ",
        ],
        optionsEn: [
          "Periodic human review only",
          "Documentation tests run comment examples under cargo test, breaking the build when they lie",
          "Removing examples from documentation entirely",
          "Documentation with no copyable code",
        ],
        answer: 1,
        explanationAr: "توثيق عامل عقد مختبر لا نثر يتعفن صامتًا.",
        explanationEn:
          "Working documentation is a tested contract, not silently rotting prose.",
      },
      {
        questionAr:
          "تغيير حالة تعداد خطأ عامة وحذف أخرى في مكتبة منشورة. ما إصدار دلالي؟",
        questionEn:
          "Changing a public error enum case and removing another in a published library. What semantic release?",
        optionsAr: [
          "ترقيعي إصلاح داخلي دائمًا",
          "فرعي إضافة متوافقة مهما حذف",
          "رئيسي كاسر واجهة لأن أخطاء عامة جزء عقد مستهلكين ومطابقاتهم",
          "لا إصدار؛ أخطاء ليست واجهة",
        ],
        optionsEn: [
          "Patch, always an internal fix",
          "Minor compatible addition however much removed",
          "Major interface-breaking because public errors are part of consumers' contract and matches",
          "No release; errors are not interface",
        ],
        answer: 2,
        explanationAr: "سطح عام كامل بما فيه أخطاء وحالات يحسب كسره دلاليًا.",
        explanationEn:
          "The full public surface including errors and cases counts its breakage semantically.",
      },
      {
        questionAr:
          "بوابات جودة محلية تختلف عن `CI` فينجح جهاز ويفشل دمج. ما الإصلاح؟",
        questionEn:
          "Local quality gates differ from CI so machine passes and merge fails. What is the fix?",
        optionsAr: [
          "تعطيل بوابات `CI` لتسريع دمج",
          "قبول فشل دمج كضريبة جودة",
          "فحص يدوي قبل كل دمج فقط",
          "أوامر `fmt` و`clippy` واختبار وتدقيق نفسها محليًا ودمجًا موثقة قابلة نسخ",
        ],
        optionsEn: [
          "Disabling CI gates to speed merging",
          "Accepting merge failure as quality tax",
          "Manual checking before each merge only",
          "The same fmt, clippy, test, and audit commands locally and in CI, documented and copyable",
        ],
        answer: 3,
        explanationAr: "تطابق بوابات يلغي يعمل عندي ويجعل جودة قابلة تكرار.",
        explanationEn:
          "Matching gates eliminate works-for-me and make quality reproducible.",
      },
    ],
  },
];
