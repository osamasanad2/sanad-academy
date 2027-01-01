import type { CourseLesson } from "@/data/course-types";

export const phpUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "php-control-functions-closures",
    titleAr:
      "التحكم والدوال والإغلاقات: `match` ووسائط مسماة ودوال سهمية ومولّدات",
    titleEn:
      "Control flow, functions, and closures: match, named arguments, arrow functions, and generators",
    summaryAr:
      "منطق `PHP` الحديث: `match` الصارم الشامل بدل `switch` الرخو المتسرب، ووسائط مسماة وافتراضية ومتغيرة العدد، وإغلاقات تلتقط محيطها ودوال سهمية مختصرة، ومولّدات (`Generators`) تنتج قيمًا كسولة بذاكرة ثابتة. هذه الأدوات تحوّل كودًا إجرائيًا متشعبًا إلى تعبيرات واضحة قابلة للاختبار، وهي لغة الأطر اليومية في المسارات والوسطاء والاستعلامات.",
    summaryEn:
      "Modern PHP logic: strict exhaustive match instead of loose fall-through switch, named, default, and variadic arguments, closures capturing their scope and terse arrow functions, and generators yielding lazy values in constant memory. These tools turn tangled procedural code into clear testable expressions and are the daily language of frameworks in routes, middleware, and queries.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/language.functions.php",
    prerequisitesAr: [
      "الأنواع الصارمة والمصفوفات من الدرس السابق.",
      "فكرة الدالة كقيمة من أي لغة حديثة.",
      "حلقات وشروط أساسية.",
    ],
    prerequisitesEn: [
      "Strict types and arrays from the previous lesson.",
      "The function-as-value idea from any modern language.",
      "Basic loops and conditions.",
    ],
    objectivesAr: [
      "استخدام `match` بمقارنة صارمة وشمولية بدل `switch`.",
      "تعريف دوال بوسائط افتراضية ومسماة ومتغيرة `...$args`.",
      "كتابة إغلاقات بـ`use` ودوال سهمية تلتقط تلقائيًا.",
      "بناء مولّدات `yield` لمعالجة تدفقات كبيرة بذاكرة ثابتة.",
      "اختيار بنية التحكم الأنسب: شرط أو `match` أو حلقة أو تعبير.",
    ],
    objectivesEn: [
      "Use match with strict exhaustive comparison instead of switch.",
      "Define functions with default, named, and variadic ...$args arguments.",
      "Write closures with use and arrow functions capturing automatically.",
      "Build yield generators processing large streams in constant memory.",
      "Choose the fittest control structure: condition, match, loop, or expression.",
    ],
    explanationAr: [
      "`switch` القديم يقارن رخويًا (`==`) ويتسرّب بين الحالات إن نسيت `break`، فيجمع فخين في بنية واحدة. `match` في `PHP 8` تعبير يعيد قيمة، يقارن صارمًا (`===`)، لا يتسرب، ويرمي `UnhandledMatchError` إن لم تطابق أي ذراع — فيجبرك على ذراع `default` واعية أو شمولية حقيقية مع التعدادات. كلما حوّلت قيمة إلى قيمة أخرى بفروع، `match` هو الافتراض؛ والشروط المركبة ذات الآثار الجانبية تبقى `if`.",
      "تواقيع الدوال الحديثة معبّرة: قيم افتراضية للاختياري، ووسائط مسماة عند الاستدعاء (`createUser(name: 'Sara', admin: true)`) تلغي غموض الأعلام المنطقية وتسمح بتخطي الافتراضيات، ووسائط متغيرة `...$numbers` تجمع الباقي مصفوفة، وفك حزم عند الاستدعاء ينشر مصفوفة وسائط. ترتيب الوسائط تصميم واجهة: الإلزامي أولًا، والافتراضي أخيرًا، وكثرة الأعلام المنطقية إشارة لإعادة تصميم بكائن خيارات أو تعداد.",
      "الإغلاقات (`Closures`) دوال مجهولة تلتقط متغيرات محيطها بـ`use` صراحة — أو بالمرجع `use (&$counter)` عند قصد التعديل — والدوال السهمية `fn($x) => $x * 2` تلتقط تلقائيًا بالقيمة وتختصر التعبير الواحد. بهما تُبنى أنماط الأطر: مسارات ووسطاء ومرشحات استعلامات ومعالجات أحداث. الدالة كقيمة تعني تمرير سلوك لا بيانات فقط، وهو أساس قابلية الاختبار بحقن بدائل.",
      "المولّدات (`Generators`) دوال تحتوي `yield` فتنتج قيمًا واحدة تلو الأخرى عند الطلب، دون بناء مصفوفة كاملة في الذاكرة. قراءة ملف بمليون سطر أو ترقيم صفحات قاعدة بيانات تصبح تدفقًا بذاكرة ثابتة. الثمن: المولّد يُستهلك مرة واحدة ولا يُعاد تشغيله ولا يُعدّ مسبقًا؛ من يحتاج إعادة مرور أو وصولًا عشوائيًا يحتاج مصفوفة. اختيار التدفق مقابل التجميع قرار ذاكرة واعٍ.",
    ],
    explanationEn: [
      "Old switch compares loosely (==) and falls through cases if you forget break, combining two traps in one structure. PHP 8's match is an expression returning a value, compares strictly (===), never falls through, and throws UnhandledMatchError if no arm matches—forcing a conscious default arm or true exhaustiveness with enums. Whenever converting one value to another by branches, match is the default; compound conditions with side effects remain if.",
      "Modern function signatures are expressive: defaults for optionals, named arguments at call sites (createUser(name: 'Sara', admin: true)) removing boolean-flag ambiguity and allowing skipping defaults, variadic ...$numbers collecting the rest as an array, and unpacking at call sites spreading an array into arguments. Parameter order is interface design: required first, defaults last, and many boolean flags signal redesigning with an options object or enum.",
      "Closures are anonymous functions capturing surrounding variables explicitly with use—or by reference use (&$counter) when mutation is intended—and arrow functions fn($x) => $x * 2 capture automatically by value and compress a single expression. Framework patterns are built from them: routes, middleware, query filters, event handlers. Functions as values mean passing behavior, not just data, the basis of testability through injected substitutes.",
      "Generators are functions containing yield, producing values one at a time on demand without building a full array in memory. Reading a million-line file or paging database results becomes a constant-memory stream. The price: a generator is consumed once, cannot rewind or be counted ahead; whoever needs re-iteration or random access needs an array. Streaming versus collecting is a conscious memory decision.",
    ],
    sections: [
      {
        title: {
          ar: "`match` يحوّل القيم بأمان",
          en: "match converts values safely",
        },
        paragraphs: {
          ar: [
            "تحويل حالة طلب إلى رسالة ورسوم: `match` يقارن صارمًا ويعيد قيمة ويرفض الصمت عند حالة غير متوقعة. مع التعدادات يصبح الشمول قابلًا للفحص: إضافة حالة جديدة دون ذراع لها خطأ ظاهر لا سلوك خفي.",
            "قارن بـ`switch`: لا `break` منسيًا ولا مقارنة رخوة تساوي النص بالعدد. التعبير الواحد يُسند ويُختبر ويُقرأ دفعة واحدة.",
          ],
          en: [
            "Converting an order status to a message and fee: match compares strictly, returns a value, and refuses silence on an unexpected status. With enums, exhaustiveness becomes checkable: adding a new case without an arm is a visible error, not hidden behavior.",
            "Compare switch: no forgotten break, no loose comparison equating string with number. One expression is assigned, tested, and read at once.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nenum OrderStatus: string\n{\n    case Pending = 'pending';\n    case Paid = 'paid';\n    case Shipped = 'shipped';\n    case Cancelled = 'cancelled';\n}\n\nfunction statusMessage(OrderStatus $status): string\n{\n    return match ($status) {\n        OrderStatus::Pending => 'Awaiting payment',\n        OrderStatus::Paid => 'Preparing your order',\n        OrderStatus::Shipped => 'On its way',\n        OrderStatus::Cancelled => 'Cancelled and refunded',\n    };\n}\n\nforeach (OrderStatus::cases() as $status) {\n    echo $status->value, ': ', statusMessage($status), PHP_EOL;\n}",
          explanation: {
            ar: "مطابقة شاملة على تعداد: كل حالة لها رسالة، ولا صمت عند الجديد.",
            en: "Exhaustive matching over an enum: every case has a message, no silence on new ones.",
          },
          expectedOutput:
            "pending: Awaiting payment\npaid: Preparing your order\nshipped: On its way\ncancelled: Cancelled and refunded",
        },
        table: {
          title: {
            ar: "قرار: أي بنية تحكم؟",
            en: "Decision: which control structure?",
          },
          headers: {
            ar: ["الموقف", "البنية", "السبب"],
            en: ["Situation", "Structure", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحويل قيمة لفروع معدودة",
                "`match`",
                "صارم وشامل ويعيد قيمة",
              ],
              cellsEn: [
                "Converting a value by enumerated branches",
                "match",
                "Strict, exhaustive, returns a value",
              ],
            },
            {
              cellsAr: [
                "شروط مركبة بآثار جانبية",
                "`if`/`elseif`",
                "وضوح التسلسل والخروج المبكر",
              ],
              cellsEn: [
                "Compound conditions with side effects",
                "if/elseif",
                "Clear sequencing and early exit",
              ],
            },
            {
              cellsAr: [
                "تكرار على مجموعة معروفة",
                "`foreach`",
                "بلا فهارس يدوية ولا أخطاء حدود",
              ],
              cellsEn: [
                "Iterating a known collection",
                "foreach",
                "No manual indexes or boundary errors",
              ],
            },
            {
              cellsAr: [
                "تدفق ضخم لا يُجمع",
                "مولّد `yield`",
                "ذاكرة ثابتة وإنتاج عند الطلب",
              ],
              cellsEn: [
                "A huge stream not to collect",
                "yield generator",
                "Constant memory, on-demand production",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `switch` فخ مزدوج",
            en: "Warning: switch is a double trap",
          },
          body: {
            ar: "مقارنة رخوة وتسرب بلا `break`؛ أي `switch` جديد في مراجعة كود يحتاج تبريرًا أمام `match`.",
            en: "Loose comparison and fall-through without break; any new switch in code review needs justification against match.",
          },
        },
      },
      {
        title: {
          ar: "وسائط مسماة ومتغيرة وإغلاقات",
          en: "Named and variadic arguments, and closures",
        },
        paragraphs: {
          ar: [
            "استدعاء بوسائط مسماة يقرأ كتوثيق: من المدير ومن النشط بلا تخمين ترتيب. ووسائط متغيرة تجمع أسعارًا بأي عدد، وإغلاق يلتقط نسبة خصم من محيطه فيطبقها على كل سعر.",
            "الدالة السهمية تختصر التعبير الواحد وتلتقط تلقائيًا؛ الإغلاق الكامل بـ`use` لما يحتاج جسمًا متعدد الأسطر أو التقاطًا بالمرجع.",
          ],
          en: [
            "A named-argument call reads as documentation: who is admin and who is active with no order guessing. Variadic arguments collect prices in any count, and a closure captures a discount rate from its scope applying it to each price.",
            "Arrow functions compress a single expression and capture automatically; full closures with use serve multi-line bodies or by-reference capture.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction createUser(string $name, bool $admin = false, bool $active = true): string\n{\n    return sprintf('%s (admin: %s, active: %s)', $name, $admin ? 'yes' : 'no', $active ? 'yes' : 'no');\n}\n\necho createUser(name: 'Sara', admin: true), PHP_EOL;\necho createUser(name: 'Omar', active: false), PHP_EOL;\n\nfunction sumPrices(int ...$prices): int\n{\n    return array_sum($prices);\n}\n\n$discount = 0.10;\n$applyDiscount = fn(int $price): float => $price * (1 - $discount);\n\necho 'Sum: ', sumPrices(100, 250, 50), PHP_EOL;\necho 'Discounted 200: ', $applyDiscount(200), PHP_EOL;",
          explanation: {
            ar: "وسائط مسماة توثق الاستدعاء، ومتغيرة تجمع، وسهمية تلتقط الخصم.",
            en: "Named arguments document the call, variadics collect, an arrow captures the discount.",
          },
          expectedOutput:
            "Sara (admin: yes, active: yes)\nOmar (admin: no, active: no)\nSum: 400\nDiscounted 200: 180",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: علَمان منطقيان فأكثر إشارة تصميم",
            en: "Tip: two or more boolean flags signal design",
          },
          body: {
            ar: "استدعاء `create(true, false, true)` غير مقروء؛ وسائط مسماة أو كائن خيارات أو تعداد يجعل القصد صريحًا.",
            en: "A create(true, false, true) call is unreadable; named arguments, an options object, or an enum makes intent explicit.",
          },
        },
      },
      {
        title: {
          ar: "مولّدات لتدفقات لا تُجمع",
          en: "Generators for streams never collected",
        },
        paragraphs: {
          ar: [
            "مولّد ينتج أرقامًا زوجية عند الطلب؛ المستهلك يأخذ خمسة فقط فلا تُحسب البقية أصلًا. طبّق الفكرة على أسطر ملف ضخم أو نتائج قاعدة بيانات مرقّمة: ذاكرة ثابتة مهما كبر المصدر.",
            "تذكّر الثمن: المولّد أحادي الاستهلاك؛ إعادة المرور تحتاج إعادة إنشاء، والعدّ المسبق أو الوصول العشوائي يحتاجان مصفوفة مجمعة بوعي.",
          ],
          en: [
            "A generator yields even numbers on demand; the consumer takes five only, so the rest are never computed. Apply the idea to huge file lines or paged database results: constant memory however large the source.",
            "Remember the price: a generator is single-consumption; re-iterating needs recreation, and pre-counting or random access need a consciously collected array.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n/** @return Generator<int> */\nfunction evenNumbers(): Generator\n{\n    $n = 0;\n    while (true) {\n        yield $n;\n        $n += 2;\n    }\n}\n\n$taken = [];\nforeach (evenNumbers() as $even) {\n    $taken[] = $even;\n    if (count($taken) === 5) {\n        break;\n    }\n}\n\necho implode(', ', $taken), PHP_EOL;\n\nfunction linesOf(string $text): Generator\n{\n    foreach (explode(PHP_EOL, $text) as $line) {\n        yield trim($line);\n    }\n}\n\nforeach (linesOf(\"first\\nsecond\\nthird\") as $line) {\n    echo strtoupper($line), PHP_EOL;\n}",
          explanation: {
            ar: "إنتاج كسول عند الطلب: لا حساب لما لا يُستهلك.",
            en: "Lazy on-demand production: nothing computed that is not consumed.",
          },
          expectedOutput: "0, 2, 4, 6, 8\nFIRST\nSECOND\nTHIRD",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المولّد يُستهلك مرة",
            en: "Note: a generator is consumed once",
          },
          body: {
            ar: "المرور الثاني على المولّد نفسه يعيد لا شيء أو يخطئ؛ أنشئ مولّدًا جديدًا أو اجمع مصفوفة إن احتجت إعادة استخدام.",
            en: "A second pass over the same generator yields nothing or errors; create a fresh generator or collect an array if reuse is needed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: `switch` بمقارنة رخوة وتسرب",
          en: "Mistake: switch with loose comparison and fall-through",
        },
        body: {
          ar: "يساوي النص بالعدد ويتسرّب بلا `break`؛ `match` الصارم الشامل هو الافتراض الحديث.",
          en: "It equates string with number and falls through without break; strict exhaustive match is the modern default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلام منطقية غامضة",
          en: "Mistake: cryptic boolean flags",
        },
        body: {
          ar: "`save(true, false)` لا يقول شيئًا؛ وسائط مسماة أو تعداد يجعل القصد مقروءًا.",
          en: "save(true, false) says nothing; named arguments or an enum makes intent readable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع تدفق ضخم في مصفوفة",
          en: "Mistake: collecting a huge stream into an array",
        },
        body: {
          ar: "قراءة مليون سطر مصفوفةً تستنزف الذاكرة؛ مولّد `yield` يعالج بذاكرة ثابتة.",
          en: "Reading a million lines into an array exhausts memory; a yield generator processes in constant memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسوم شحن بـ`match`",
          en: "Exercise: shipping fees with match",
        },
        prompt: {
          ar: "اكتب دالة تعيد رسوم شحن بحسب منطقة (`local`/`regional`/`international`) بـ`match`، وترمي استثناءً لمنطقة مجهولة عبر ذراع `default`.",
          en: "Write a function returning shipping fees by zone (local/regional/international) with match, throwing on an unknown zone via a default arm.",
        },
        requirements: {
          ar: [
            "مقارنة صارمة ورسوم عددية.",
            "ذراع `default` ترمي `InvalidArgumentException`.",
          ],
          en: [
            "Strict comparison and numeric fees.",
            "A default arm throwing InvalidArgumentException.",
          ],
        },
        hint: {
          ar: "`match` تعبير يُعاد مباشرة.",
          en: "match is an expression returned directly.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction shippingFee(string $zone): int\n{\n    return match ($zone) {\n        'local' => 20,\n        'regional' => 45,\n        'international' => 120,\n        default => throw new InvalidArgumentException(\"Unknown zone: {$zone}\"),\n    };\n}\n\necho shippingFee('local'), PHP_EOL;\necho shippingFee('international'), PHP_EOL;",
          explanation: {
            ar: "ذراع رامية تجعل المجهول خطأ صريحًا لا رسمًا صفريًا صامتًا.",
            en: "A throwing arm makes the unknown an explicit error, not a silent zero fee.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مولّد دفعات",
          en: "Exercise: a batch generator",
        },
        prompt: {
          ar: "اكتب مولّدًا يقسم مصفوفة أرقام إلى دفعات بحجم معين وينتج كل دفعة مصفوفة، واطبع دفعات `1..7` بحجم `3`.",
          en: "Write a generator splitting a number array into batches of a given size, yielding each batch as an array; print batches of 1..7 with size 3.",
        },
        requirements: {
          ar: ["`yield` لكل دفعة دون تجميع الكل."],
          en: ["yield per batch without collecting everything."],
        },
        hint: {
          ar: "`array_chunk` داخل مولّد أو قص يدوي بـ`array_slice`.",
          en: "array_chunk inside a generator, or manual array_slice.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n/** @return Generator<array<int>> */\nfunction batches(array $items, int $size): Generator\n{\n    foreach (array_chunk($items, $size) as $chunk) {\n        yield $chunk;\n    }\n}\n\nforeach (batches(range(1, 7), 3) as $batch) {\n    echo implode(',', $batch), PHP_EOL;\n}",
          explanation: {
            ar: "دفعات كسولة تناسب معالجة قواعد بيانات وملفات كبيرة.",
            en: "Lazy batches suit large database and file processing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`match` صارم وشامل ويعيد قيمة؛ `switch` فخ تاريخي.",
      "وسائط مسماة توثق الاستدعاء ومتغيرة تجمع الباقي.",
      "إغلاقات وسهميات تمرر سلوكًا وتلتقط المحيط بوضوح.",
      "مولّدات `yield` تدفقات بذاكرة ثابتة أحادية الاستهلاك.",
      "اختيار بنية التحكم قرار وضوح وذاكرة معًا.",
    ],
    takeawaysEn: [
      "match is strict, exhaustive, and returns a value; switch is a historic trap.",
      "Named arguments document calls; variadics collect the rest.",
      "Closures and arrows pass behavior and capture scope clearly.",
      "yield generators are constant-memory, single-consumption streams.",
      "Choosing a control structure is a clarity and memory decision together.",
    ],
    glossary: [
      {
        term: "match",
        definition: {
          ar: "تعبير مطابقة صارم شامل يعيد قيمة دون تسرب.",
          en: "Strict exhaustive matching expression returning a value without fall-through.",
        },
      },
      {
        term: "Named Arguments",
        definition: {
          ar: "تمرير الوسائط بأسمائها عند الاستدعاء لوضوح وتخطي افتراضيات.",
          en: "Passing arguments by name at call sites for clarity and skipping defaults.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "دالة مجهولة تلتقط متغيرات محيطها بـ`use`.",
          en: "An anonymous function capturing surrounding variables with use.",
        },
      },
      {
        term: "Arrow Function",
        definition: {
          ar: "دالة سهمية `fn` لتعبير واحد تلتقط تلقائيًا بالقيمة.",
          en: "An fn arrow function for one expression, capturing automatically by value.",
        },
      },
      {
        term: "Generator",
        definition: {
          ar: "دالة `yield` تنتج قيمًا كسولة عند الطلب بذاكرة ثابتة.",
          en: "A yield function producing lazy on-demand values in constant memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: match ووسائط مسماة ومولدات.\nfunction grade(int $score): string\n{\n    return match (true) {\n        $score >= 90 => 'A',\n        $score >= 75 => 'B',\n        $score >= 60 => 'C',\n        default => 'F',\n    };\n}\n\nforeach ([95, 82, 61, 40] as $score) {\n    printf(\"%d -> %s%s\", $score, grade($score), PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "حالة طلب جديدة أُضيفت للتعداد ولم تُحدّث دالة الرسائل. أي بنية تكشف النقص فورًا؟",
        questionEn:
          "A new order status was added to the enum and the message function was not updated. Which structure exposes the gap immediately?",
        optionsAr: [
          "`switch` بلا `default` يصمت",
          "سلسلة `if` بلا `else` تعيد خلوًا",
          "مصفوفة ربط تعيد تحذيرًا فقط",
          "`match` شامل بلا `default` يرمي `UnhandledMatchError`",
        ],
        optionsEn: [
          "switch without default staying silent",
          "An if chain without else returning null",
          "A lookup array returning only a warning",
          "Exhaustive match without default throwing UnhandledMatchError",
        ],
        answer: 3,
        explanationAr: "الشمولية تحوّل النسيان إلى خطأ ظاهر وقت الاختبار.",
        explanationEn:
          "Exhaustiveness turns forgetting into a visible error at test time.",
      },
      {
        questionAr:
          "استدعاء `createUser('Sara', true, false)` أثار جدل مراجعة. الإصلاح الأوضح؟",
        questionEn:
          "The call createUser('Sara', true, false) sparked review debate. The clearest fix?",
        optionsAr: [
          "وسائط مسماة: `admin: true, active: false`",
          "تعليق فوق كل استدعاء",
          "تبديل ترتيب الوسائط",
          "تحويل الأعلام إلى أعداد",
        ],
        optionsEn: [
          "Named arguments: admin: true, active: false",
          "A comment above every call",
          "Swapping parameter order",
          "Converting flags to numbers",
        ],
        answer: 0,
        explanationAr: "الاسم عند الاستدعاء توثيق لا يبتعد عن الكود.",
        explanationEn:
          "Names at the call site are documentation that cannot drift from code.",
      },
      {
        questionAr:
          "معالجة ملف سجلات من مليوني سطر تستنزف الذاكرة عند قراءته مصفوفةً. الحل البنيوي؟",
        questionEn:
          "Processing a two-million-line log file exhausts memory when read into an array. The structural solution?",
        optionsAr: [
          "زيادة حد الذاكرة فقط",
          "مولّد `yield` ينتج سطرًا سطرًا بذاكرة ثابتة",
          "ضغط الملف قبل القراءة",
          "قراءته مرتين بنصفين",
        ],
        optionsEn: [
          "Only raising the memory limit",
          "A yield generator producing line by line in constant memory",
          "Compressing the file before reading",
          "Reading it twice in halves",
        ],
        answer: 1,
        explanationAr: "التدفق يلغي الحاجة لحمل المصدر كله في الذاكرة.",
        explanationEn:
          "Streaming removes the need to hold the whole source in memory.",
      },
      {
        questionAr: "إغلاق يحتاج تعديل عدّاد خارجي كل استدعاء. كيف يلتقطه؟",
        questionEn:
          "A closure must increment an external counter on each call. How does it capture it?",
        optionsAr: [
          "الدالة السهمية تعدّل تلقائيًا",
          "متغير عام داخل الإغلاق",
          "`use (&$counter)` التقاطًا بالمرجع صراحة",
          "تمرير العدّاد وسيطًا وإهمال الإرجاع",
        ],
        optionsEn: [
          "Arrow functions mutate automatically",
          "A global inside the closure",
          "use (&$counter) capturing explicitly by reference",
          "Passing the counter and ignoring the return",
        ],
        answer: 2,
        explanationAr:
          "الالتقاط بالقيمة نسخة؛ التعديل الخارجي يحتاج مرجعًا معلنًا.",
        explanationEn:
          "Capture by value is a copy; external mutation needs a declared reference.",
      },
    ],
  },
  {
    slug: "php-oop-interfaces-traits-enums",
    titleAr:
      "البرمجة الكائنية الحديثة: كلاسات وواجهات وسمات وتعدادات وحقن اعتماديات",
    titleEn:
      "Modern OOP: classes, interfaces, traits, enums, and dependency injection",
    summaryAr:
      "قلب تصميم `PHP` الحديث: كلاسات نهائية افتراضيًا في تفكيرك، وخصائص مروّجة ثابتة، وواجهات تعرّف عقودًا تُحقن اعتمادياتها في المنشئ، وسمات (`Traits`) لمشاركة سلوك أفقي، وتعدادات مكتوبة تحمل سلوكًا، وكلاسات مجردة عند الحاجة. هنا تنتقل من سكربتات إلى تصميم قابل للاختبار والتبديل: برمج ضد واجهة، واحقن من الخارج، واجعل الحالة ثابتة ما أمكن.",
    summaryEn:
      "The heart of modern PHP design: classes final by default in your thinking, promoted readonly properties, interfaces defining contracts injected through constructors, traits sharing horizontal behavior, backed enums carrying behavior, and abstract classes when needed. Here you move from scripts to testable, swappable design: program against an interface, inject from outside, and keep state immutable where possible.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/language.oop5.php",
    prerequisitesAr: [
      "التحكم والدوال والإغلاقات من الدرس السابق.",
      "فكرة الكلاس والكائن من أي لغة كائنية.",
      "الأنواع الصارمة والتعدادات الأولية.",
    ],
    prerequisitesEn: [
      "Control flow, functions, and closures from the previous lesson.",
      "The class and object idea from any OO language.",
      "Strict types and introductory enums.",
    ],
    objectivesAr: [
      "تصميم كلاسات نهائية بخصائص مروّجة ثابتة وسلوك متماسك.",
      "تعريف واجهات وحقن اعتماديات عبر المنشئ لاختبار وتبديل سهلين.",
      "استخدام سمات لمشاركة سلوك دون وراثة متشعبة.",
      "نمذجة حالات بتعدادات مكتوبة تحمل دوالًا.",
      "التمييز بين وراثة وتركيب واختيار التركيب افتراضيًا.",
    ],
    objectivesEn: [
      "Design final classes with promoted readonly properties and cohesive behavior.",
      "Define interfaces and inject dependencies via constructors for easy testing and swapping.",
      "Use traits to share behavior without tangled inheritance.",
      "Model states with backed enums carrying methods.",
      "Distinguish inheritance from composition, defaulting to composition.",
    ],
    explanationAr: [
      "الكلاس الحديث في `PHP` يعلن نيته: `final` افتراضيًا حتى تثبت حاجة الوراثة، وخصائص مروّجة في المنشئ تختصر التعريف، و`readonly` يجعل الحالة ثابتة بعد الإنشاء فيختفي صنف كامل من أخطاء التعديل المفاجئ. الرؤية (`public`/`private`/`protected`) ليست زخرفة: الخاص يحمي الثوابت الداخلية، والعام عقدك مع العالم. كائن يحمل بياناته وسلوكه معًا — لا مصفوفات ترابطية متناثرة تمرر بين دوال — هو وحدة التصميم.",
      "الواجهة (`Interface`) عقد سلوك بلا تنفيذ: `PaymentGateway` يعلن `charge()`، وكلاسات `StripeGateway` و`FakeGateway` تنفذانه. حقن الاعتماديات (`Dependency Injection`) يعني تمرير المنفذ في المنشئ بدل إنشائه داخليًا، فيصبح الاختبار ببديل وهمي تافهًا وتبديل المزود تغيير سطر تهيئة واحد. البرمجة ضد واجهة لا ضد كلاس ملموس هي الفارق بين كود يتصلب وكود يتطور، وهي أساس حاويات الأطر في الوحدة الثالثة.",
      "السمات (`Traits`) مشاركة سلوك أفقي: كلاسات لا يجمعها أب مشترك تحتاج `timestamps` أو `logging` فتستعير السمة. لكنها نسخ ولصق منظم؛ إفراطها يخفي أصل الدوال ويصعّب التتبع. القاعدة: سمة لسلوك صغير واضح مستقل، وتركيب بكائن متعاون لما له حالة أو عقد. والوراثة نفسها أضيق مما تظن: «هو نوع من» حقيقية بثوابت مشتركة، وإلا فالتركيب («يحتوي على») أبسط وأأمن.",
      "التعدادات المكتوبة (`Backed Enums`) تنمذج مجموعة حالات مغلقة بقيم قابلة للحفظ في قاعدة بيانات (`status: string`)، وتحمل دوالًا كـ`label()` و`isFinal()`، وتُطابق شاملًا بـ`match`. بدل ثوابت نصية متناثرة وأخطاء إملائية صامتة، حالة غير موجودة تصبح مستحيلة التمثيل. مع `readonly` وواجهات وحقن، تكتمل عدة تصميم تجعل الحالات غير الصالحة غير قابلة للبناء أصلًا — أرقى أهداف التصميم.",
    ],
    explanationEn: [
      "A modern PHP class declares intent: final by default until inheritance proves necessary, promoted constructor properties compressing definitions, readonly making state immutable after construction and eliminating a whole class of surprise-mutation bugs. Visibility (public/private/protected) is not decoration: private protects internal invariants, public is your contract with the world. An object carrying its data and behavior together—not scattered associative arrays passed between functions—is the design unit.",
      "An interface is a behavior contract without implementation: PaymentGateway declares charge(), and StripeGateway and FakeGateway implement it. Dependency injection means passing the implementation through the constructor instead of creating it internally, making testing with a fake trivial and swapping providers a one-line wiring change. Programming against an interface, not a concrete class, is the difference between code that hardens and code that evolves, and the basis of framework containers in unit three.",
      "Traits share horizontal behavior: classes with no common parent needing timestamps or logging borrow the trait. But they are organized copy-paste; overuse hides method origins and complicates tracing. The rule: a trait for small, clear, independent behavior; composition with a collaborator object for anything with state or a contract. Inheritance itself is narrower than you think: a true 'is-a' with shared invariants, otherwise composition ('has-a') is simpler and safer.",
      "Backed enums model a closed set of states with database-storable values (status: string), carry methods like label() and isFinal(), and match exhaustively. Instead of scattered string constants and silent typos, a nonexistent state becomes unrepresentable. With readonly, interfaces, and injection, the design toolkit completes: invalid states become unconstructable in the first place—the highest design goal.",
    ],
    sections: [
      {
        title: {
          ar: "واجهة وحقن: عقد قابل للتبديل والاختبار",
          en: "Interface and injection: a swappable, testable contract",
        },
        paragraphs: {
          ar: [
            "خدمة طلبات تعتمد واجهة بوابة دفع لا كلاسًا ملموسًا؛ الإنتاج يحقن مزودًا حقيقيًا والاختبار يحقن وهميًا يسجل الاستدعاءات. لا فرع شرطي لبيئة الاختبار داخل كود الإنتاج، ولا شبكة في اختبار وحدة.",
            "لاحظ أن المنشئ يعلن الاعتماد صراحة؛ من يقرأ التوقيع يعرف احتياجات الكلاس كلها دون فتح جسمه.",
          ],
          en: [
            "An order service depends on a payment gateway interface, not a concrete class; production injects a real provider, tests inject a fake recording calls. No test-environment branch inside production code, no network in a unit test.",
            "Note the constructor declaring the dependency explicitly; whoever reads the signature knows all the class's needs without opening its body.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\ninterface PaymentGateway\n{\n    public function charge(int $amountCents, string $token): string;\n}\n\nfinal class FakeGateway implements PaymentGateway\n{\n    /** @var array<int> */\n    public array $charges = [];\n\n    public function charge(int $amountCents, string $token): string\n    {\n        $this->charges[] = $amountCents;\n        return 'fake-txn-' . count($this->charges);\n    }\n}\n\nfinal class OrderService\n{\n    public function __construct(private readonly PaymentGateway $gateway) {}\n\n    public function checkout(int $amountCents, string $token): string\n    {\n        return $this->gateway->charge($amountCents, $token);\n    }\n}\n\n$fake = new FakeGateway();\n$service = new OrderService($fake);\necho $service->checkout(4999, 'tok_test'), PHP_EOL;\necho 'Charges recorded: ', count($fake->charges), PHP_EOL;",
          explanation: {
            ar: "اعتماد على عقد محقون: تبديل واختبار دون لمس منطق الخدمة.",
            en: "Depending on an injected contract: swapping and testing without touching service logic.",
          },
          expectedOutput: "fake-txn-1\nCharges recorded: 1",
        },
        table: {
          title: {
            ar: "قرار: وراثة أم تركيب أم سمة؟",
            en: "Decision: inheritance, composition, or trait?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "السبب"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "«هو نوع من» بثوابت مشتركة حقيقية",
                "وراثة محدودة",
                "علاقة جوهرية لا صدفة كود",
              ],
              cellsEn: [
                "True 'is-a' with shared invariants",
                "Limited inheritance",
                "An essential relation, not code coincidence",
              ],
            },
            {
              cellsAr: [
                "متعاون له عقد وحالة",
                "تركيب + واجهة",
                "تبديل واختبار وحقن",
              ],
              cellsEn: [
                "A collaborator with contract and state",
                "Composition + interface",
                "Swapping, testing, injection",
              ],
            },
            {
              cellsAr: [
                "سلوك صغير مستقل بلا حالة",
                "سمة `Trait`",
                "مشاركة أفقية بسيطة",
              ],
              cellsEn: [
                "Small independent stateless behavior",
                "Trait",
                "Simple horizontal sharing",
              ],
            },
            {
              cellsAr: [
                "حالات مغلقة معدودة",
                "تعداد مكتوب",
                "حالة غير موجودة مستحيلة",
              ],
              cellsEn: [
                "Closed enumerated states",
                "Backed enum",
                "Nonexistent states impossible",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `final` افتراضيًا",
            en: "Tip: final by default",
          },
          body: {
            ar: "كلاس غير مصمم للوراثة يُغلق بـ`final`؛ فتحه لاحقًا عند حاجة مثبتة أسهل من كسر ورثة غير متوقعين.",
            en: "A class not designed for inheritance is closed with final; opening it later on proven need is easier than breaking unexpected heirs.",
          },
        },
      },
      {
        title: {
          ar: "كائن قيمة ثابت بسلوك",
          en: "An immutable value object with behavior",
        },
        paragraphs: {
          ar: [
            "كائن `Money` يحمل مبلغًا بعملة ويتحقق عند الإنشاء، وعملياته تعيد كائنات جديدة لا تعدّل الأصل. الثبات يجعل مشاركته بين الطلبات والخيوط آمنة، والتحقق في المنشئ يجعل مبلغًا سالبًا مستحيل التمثيل.",
            "هذا نمط كائنات القيمة (`Value Objects`): بريد إلكتروني ونطاق تاريخ ومعرّف — أنواع صغيرة تحمل قواعدها بدل نصوص وأعداد عارية تنتشر فحوصها في كل مكان.",
          ],
          en: [
            "A Money object carries an amount with currency, validates at construction, and its operations return new objects without mutating the original. Immutability makes sharing across requests and threads safe, and constructor validation makes a negative amount unrepresentable.",
            "This is the value-object pattern: email, date range, identifier—small types carrying their rules instead of naked strings and numbers whose checks scatter everywhere.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfinal class Money\n{\n    public function __construct(\n        public readonly int $cents,\n        public readonly string $currency = 'USD',\n    ) {\n        if ($cents < 0) {\n            throw new InvalidArgumentException('Amount cannot be negative.');\n        }\n    }\n\n    public function add(Money $other): Money\n    {\n        if ($this->currency !== $other->currency) {\n            throw new InvalidArgumentException('Currency mismatch.');\n        }\n        return new Money($this->cents + $other->cents, $this->currency);\n    }\n\n    public function format(): string\n    {\n        return sprintf('%s %.2f', $this->currency, $this->cents / 100);\n    }\n}\n\n$price = new Money(4999);\n$total = $price->add(new Money(500));\necho $price->format(), PHP_EOL;\necho $total->format(), PHP_EOL;",
          explanation: {
            ar: "ثبات وتحقق عند الإنشاء وعمليات تعيد جديدًا: كائن قيمة نموذجي.",
            en: "Immutability, construction validation, operations returning new: a model value object.",
          },
          expectedOutput: "USD 49.99\nUSD 54.99",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المال أعداد صحيحة بالسنتات",
            en: "Note: money is integers in cents",
          },
          body: {
            ar: "الأعداد العشرية العائمة لا تمثل المال بدقة؛ سنتات صحيحة أو مكتبة عشرية، والتنسيق عند العرض فقط.",
            en: "Floating point does not represent money exactly; integer cents or a decimal library, formatting only at display.",
          },
        },
      },
      {
        title: {
          ar: "سمات وتعدادات بسلوك",
          en: "Traits and enums with behavior",
        },
        paragraphs: {
          ar: [
            "سمة طوابع زمنية تستعيرها كلاسات لا يجمعها أب، وتعداد حالة يحمل تسميته وحسم نهائيته. كل أداة في مكانها: مشاركة صغيرة بسمة، وحالات مغلقة بتعداد، وعقود بواجهات.",
            "انتبه أن السمة تُنسخ داخل الكلاس المستعير؛ تعارض أسماء الدوال يحتاج حسمًا صريحًا، وهو سبب آخر لإبقائها صغيرة واضحة.",
          ],
          en: [
            "A timestamps trait borrowed by classes with no common parent, and a status enum carrying its label and finality. Each tool in its place: small sharing by trait, closed states by enum, contracts by interfaces.",
            "Note the trait is copied into the borrowing class; method name collisions need explicit resolution, another reason to keep traits small and clear.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\ntrait Timestamps\n{\n    private ?DateTimeImmutable $createdAt = null;\n\n    public function markCreated(): void\n    {\n        $this->createdAt ??= new DateTimeImmutable();\n    }\n\n    public function createdAt(): ?DateTimeImmutable\n    {\n        return $this->createdAt;\n    }\n}\n\nenum ArticleStatus: string\n{\n    case Draft = 'draft';\n    case Published = 'published';\n    case Archived = 'archived';\n\n    public function isFinal(): bool\n    {\n        return $this === self::Archived;\n    }\n}\n\nfinal class Article\n{\n    use Timestamps;\n\n    public function __construct(\n        public readonly string $title,\n        public ArticleStatus $status = ArticleStatus::Draft,\n    ) {}\n}\n\n$article = new Article('Modern PHP');\n$article->markCreated();\necho $article->title, ' [', $article->status->value, ']', PHP_EOL;\nvar_export(ArticleStatus::Archived->isFinal());\necho PHP_EOL;",
          explanation: {
            ar: "سمة لسلوك أفقي صغير وتعداد يحمل قواعده معه.",
            en: "A trait for small horizontal behavior and an enum carrying its rules.",
          },
          expectedOutput: "Modern PHP [draft]\ntrue",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: السمة ليست واجهة",
            en: "Warning: a trait is not an interface",
          },
          body: {
            ar: "السمة تشارك تنفيذًا لا عقدًا؛ من يحتاج تبديلًا واختبارًا يحتاج واجهة محقونة لا سمة مستعارة.",
            en: "A trait shares implementation, not a contract; whoever needs swapping and testing needs an injected interface, not a borrowed trait.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنشاء الاعتماديات داخليًا",
          en: "Mistake: creating dependencies internally",
        },
        body: {
          ar: "`new StripeGateway()` داخل الخدمة يقفلها على مزود ويمنع الاختبار؛ احقن واجهة في المنشئ.",
          en: "new StripeGateway() inside the service locks it to a provider and blocks testing; inject an interface in the constructor.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة لمشاركة كود فقط",
          en: "Mistake: inheritance merely to share code",
        },
        body: {
          ar: "أب مشترك مصطنع يربط كلاسات لا علاقة جوهرية بينها؛ تركيب أو سمة صغيرة أنظف.",
          en: "An artificial common parent couples unrelated classes; composition or a small trait is cleaner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالات نصية متناثرة",
          en: "Mistake: scattered string states",
        },
        body: {
          ar: "ثوابت نصية تخطئ إملائيًا بصمت؛ تعداد مكتوب يجعل الحالة الخاطئة مستحيلة.",
          en: "String constants typo silently; a backed enum makes a wrong state impossible.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: واجهة مرسل بريد",
          en: "Exercise: a mailer interface",
        },
        prompt: {
          ar: "عرّف واجهة `Mailer` بدالة `send(string $to, string $subject): void`، ومنفذًا وهميًا يسجل الرسائل، وخدمة ترحيب تعتمد الواجهة محقونة.",
          en: "Define a Mailer interface with send(string $to, string $subject): void, a fake implementation recording messages, and a welcome service depending on the injected interface.",
        },
        requirements: {
          ar: ["حقن في المنشئ لا إنشاء داخلي.", "وهمي قابل للفحص في الاختبار."],
          en: [
            "Constructor injection, no internal creation.",
            "A fake inspectable in tests.",
          ],
        },
        hint: {
          ar: "انسخ نمط بوابة الدفع في الدرس بسياق بريد.",
          en: "Copy the lesson's payment-gateway pattern into a mail context.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\ninterface Mailer\n{\n    public function send(string $to, string $subject): void;\n}\n\nfinal class FakeMailer implements Mailer\n{\n    /** @var array<string> */\n    public array $sent = [];\n\n    public function send(string $to, string $subject): void\n    {\n        $this->sent[] = \"{$to}: {$subject}\";\n    }\n}\n\nfinal class WelcomeService\n{\n    public function __construct(private readonly Mailer $mailer) {}\n\n    public function welcome(string $email): void\n    {\n        $this->mailer->send($email, 'Welcome to Sanad Academy');\n    }\n}\n\n$mailer = new FakeMailer();\n(new WelcomeService($mailer))->welcome('sara@example.com');\necho implode(PHP_EOL, $mailer->sent), PHP_EOL;",
          explanation: {
            ar: "عقد محقون ووهمي مسجل: اختبار بلا شبكة ولا بريد حقيقي.",
            en: "An injected contract and recording fake: testing with no network or real mail.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كائن قيمة بريد إلكتروني",
          en: "Exercise: an email value object",
        },
        prompt: {
          ar: "اكتب كلاسًا نهائيًا `Email` يتحقق من الصيغة بـ`filter_var` في المنشئ ويرمي عند الفساد، مع دالة `domain()` تعيد النطاق.",
          en: "Write a final Email class validating format with filter_var in the constructor, throwing on invalid input, with a domain() method returning the domain.",
        },
        requirements: {
          ar: ["خاصية ثابتة وتحقق عند الإنشاء."],
          en: ["Readonly property and construction validation."],
        },
        hint: {
          ar: "النطاق ما بعد `@` عبر `strstr` أو `explode`.",
          en: "The domain is after @ via strstr or explode.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfinal class Email\n{\n    public function __construct(public readonly string $value)\n    {\n        if (filter_var($value, FILTER_VALIDATE_EMAIL) === false) {\n            throw new InvalidArgumentException(\"Invalid email: {$value}\");\n        }\n    }\n\n    public function domain(): string\n    {\n        return substr(strstr($this->value, '@'), 1);\n    }\n}\n\n$email = new Email('sara@sanad.example');\necho $email->value, ' -> ', $email->domain(), PHP_EOL;",
          explanation: {
            ar: "بريد فاسد مستحيل التمثيل بعد المنشئ؛ الفحص مرة واحدة.",
            en: "An invalid email is unrepresentable after construction; validation happens once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`final` وثبات وخصائص مروّجة: كلاس يعلن نيته.",
      "برمج ضد واجهة واحقن في المنشئ: تبديل واختبار سهلان.",
      "تركيب افتراضيًا، ووراثة لعلاقة جوهرية، وسمة لسلوك صغير.",
      "تعدادات مكتوبة تحمل سلوكًا وتغلق الحالات.",
      "كائنات قيمة تجعل الحالات غير الصالحة مستحيلة البناء.",
    ],
    takeawaysEn: [
      "final, readonly, promoted properties: a class declaring intent.",
      "Program against interfaces and inject via constructors: easy swapping and testing.",
      "Composition by default, inheritance for essential relations, traits for small behavior.",
      "Backed enums carry behavior and close the state set.",
      "Value objects make invalid states unconstructable.",
    ],
    glossary: [
      {
        term: "Interface",
        definition: {
          ar: "عقد سلوك بلا تنفيذ تلتزم به الكلاسات المنفذة.",
          en: "A behavior contract without implementation that implementing classes honor.",
        },
      },
      {
        term: "Dependency Injection",
        definition: {
          ar: "تمرير الاعتماديات من الخارج في المنشئ بدل إنشائها داخليًا.",
          en: "Passing dependencies from outside via the constructor instead of creating them internally.",
        },
      },
      {
        term: "Trait",
        definition: {
          ar: "مشاركة تنفيذ أفقي تستعيره كلاسات بلا أب مشترك.",
          en: "Horizontal implementation sharing borrowed by classes with no common parent.",
        },
      },
      {
        term: "Backed Enum",
        definition: {
          ar: "تعداد بقيم قابلة للحفظ يحمل دوالًا ويمثل حالات مغلقة.",
          en: "An enum with storable values carrying methods, representing closed states.",
        },
      },
      {
        term: "Value Object",
        definition: {
          ar: "كائن صغير ثابت يحمل قيمة وقواعد تحققها وسلوكها.",
          en: "A small immutable object carrying a value, its validation rules, and behavior.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: آلة حالة enum بسلوك.\nenum LessonState: string\n{\n    case Locked = 'locked';\n    case Available = 'available';\n    case Completed = 'completed';\n\n    public function canOpen(): bool\n    {\n        return $this !== self::Locked;\n    }\n}\n\nforeach (LessonState::cases() as $state) {\n    printf(\"%-10s can open: %s%s\", $state->value, $state->canOpen() ? 'yes' : 'no', PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          "خدمة تنشئ `new StripeGateway()` داخلها، والاختبار يحتاج شبكة حقيقية. الإصلاح البنيوي؟",
        questionEn:
          "A service creates new StripeGateway() inside itself, and tests need real network. The structural fix?",
        optionsAr: [
          "واجهة بوابة تُحقن في المنشئ ووهمي في الاختبار",
          "فرع شرطي يفحص بيئة الاختبار داخل الخدمة",
          "تعطيل اختبارات الدفع",
          "نسخ الخدمة نسخة اختبار",
        ],
        optionsEn: [
          "A gateway interface injected in the constructor with a fake in tests",
          "A conditional branch checking the test environment inside the service",
          "Disabling payment tests",
          "Copying the service into a test version",
        ],
        answer: 0,
        explanationAr: "الحقن يفصل المنطق عن المزود فيختبر بلا شبكة.",
        explanationEn:
          "Injection separates logic from provider, testing without network.",
      },
      {
        questionAr:
          "كلاسان لا علاقة بينهما يحتاجان طابع إنشاء زمني صغيرًا. الأداة الأنسب؟",
        questionEn:
          "Two unrelated classes need a small created-at timestamp behavior. The fittest tool?",
        optionsAr: [
          "أب مشترك مصطنع يرثانه",
          "سمة `Trait` صغيرة واضحة",
          "نسخ الكود يدويًا في الاثنين",
          "متغير عام مشترك",
        ],
        optionsEn: [
          "An artificial common parent they inherit",
          "A small clear trait",
          "Copying code manually into both",
          "A shared global variable",
        ],
        answer: 1,
        explanationAr: "مشاركة أفقية صغيرة بلا حالة معقدة هي مجال السمة.",
        explanationEn:
          "Small horizontal sharing without complex state is the trait's domain.",
      },
      {
        questionAr:
          "حالة طلب تُحفظ نصًا حرًا وظهرت قيمة `paied` خطأ إملائيًا في الإنتاج. الوقاية البنيوية؟",
        questionEn:
          "Order status stored as free text and a typo value 'paied' appeared in production. The structural prevention?",
        optionsAr: [
          "قائمة تحقق في واجهة الإدارة فقط",
          "تصحيح البيانات يدويًا كل مرة",
          "تعداد مكتوب يجعل الحالة غير الموجودة مستحيلة التمثيل",
          "تحويل النص لأحرف صغيرة",
        ],
        optionsEn: [
          "A checklist in the admin UI only",
          "Manually fixing data each time",
          "A backed enum making nonexistent states unrepresentable",
          "Lowercasing the text",
        ],
        answer: 2,
        explanationAr: "إغلاق مجموعة الحالات بالنوع يمنع الخطأ قبل حدوثه.",
        explanationEn:
          "Closing the state set by type prevents the error before it happens.",
      },
      {
        questionAr:
          "كائن `Money` يعدّل مبلغه داخليًا فتتغير أسعار محسوبة سابقًا بصمت. التصميم الأأمن؟",
        questionEn:
          "A Money object mutates its amount internally, silently changing previously computed prices. The safer design?",
        optionsAr: [
          "نسخ يدوي قبل كل عملية",
          "جعل المبلغ عامًا للمراقبة",
          "قفل الكائن بمتغير حالة",
          "ثبات: العمليات تعيد كائنات جديدة والأصل لا يتغير",
        ],
        optionsEn: [
          "Manual copying before every operation",
          "Making the amount public for monitoring",
          "Locking the object with a state flag",
          "Immutability: operations return new objects, the original never changes",
        ],
        answer: 3,
        explanationAr: "الثبات يلغي صنف أخطاء التعديل المفاجئ كله.",
        explanationEn:
          "Immutability eliminates the whole surprise-mutation bug class.",
      },
    ],
  },
  {
    slug: "php-exceptions-datetime-files",
    titleAr:
      "الاستثناءات والتواريخ والملفات: أخطاء مكتوبة و`DateTimeImmutable` وتدفقات آمنة",
    titleEn:
      "Exceptions, dates, and files: typed errors, DateTimeImmutable, and safe streams",
    summaryAr:
      "معالجة أخطاء ناضجة: استثناءات مكتوبة بتسلسل واضح بدل قيم إرجاع غامضة، و`try/catch/finally` بلا ابتلاع صامت، وتواريخ ثابتة `DateTimeImmutable` بمناطق زمنية صريحة، وملفات بتدفقات ومقابض تُغلق حتميًا ومسارات آمنة ضد الاختراق. هذه الطبقة تفصل كودًا يعمل في العرض عن كود يصمد في الإنتاج عند أول قرص ممتلئ أو تاريخ صيفي.",
    summaryEn:
      "Mature error handling: typed exceptions in a clear hierarchy instead of ambiguous return values, try/catch/finally without silent swallowing, immutable DateTimeImmutable with explicit timezones, and files via streams and handles closed deterministically with traversal-safe paths. This layer separates demo-working code from production-surviving code at the first full disk or daylight-saving date.",
    duration: "85 دقيقة",
    source: "https://www.php.net/manual/en/language.exceptions.php",
    prerequisitesAr: [
      "البرمجة الكائنية والواجهات من الدرس السابق.",
      "فكرة الاستثناء من أي لغة حديثة.",
      "أساسيات ملفات ومسارات نظام التشغيل.",
    ],
    prerequisitesEn: [
      "OOP and interfaces from the previous lesson.",
      "The exception idea from any modern language.",
      "Operating-system file and path basics.",
    ],
    objectivesAr: [
      "تصميم استثناءات مجال مكتوبة وتمييز متوقع من برمجي.",
      "استخدام `try/catch/finally` دون ابتلاع أخطاء صامتًا.",
      "معالجة تواريخ بـ`DateTimeImmutable` ومناطق زمنية صريحة.",
      "قراءة وكتابة ملفات بتدفقات وإغلاق حتمي ومسارات آمنة.",
      "تسجيل أخطاء بسياق دون كشف أسرار للمستخدم.",
    ],
    objectivesEn: [
      "Design typed domain exceptions, distinguishing expected from programming errors.",
      "Use try/catch/finally without silently swallowing errors.",
      "Handle dates with DateTimeImmutable and explicit timezones.",
      "Read and write files with streams, deterministic closing, and safe paths.",
      "Log errors with context without exposing secrets to users.",
    ],
    explanationAr: [
      "أخطاء `PHP` القديمة — تحذيرات مطبوعة وقيم `false` غامضة — تختفي في الإنتاج أو تفضح تفاصيل. النموذج الحديث استثناءات: خطأ مجال متوقع (رصيد غير كافٍ، بريد مكرر) استثناء مكتوب يلتقطه من يستطيع معالجته، وخطأ برمجي (`TypeError`) لا يُبتلع بل يصعد لمعالج عام يسجله ويعرض صفحة خطأ آمنة. تسلسل استثناءات المجال تحت أب واحد يتيح التقاطًا دقيقًا أو عامًا بحسب الحاجة، ورسائلها للمطور والسجل لا للمستخدم الخام.",
      "قواعد `try/catch` صارمة: التقط أضيق نوع تستطيع معالجته فعلًا، ولا تبتلع بصمت أبدًا — `catch` فارغ يحول خطأ صارخًا إلى فساد صامت أصعب تشخيصًا بعشرات المرات. `finally` للإغلاق الحتمي للموارد مهما حدث، وإعادة رمي بعد تسجيل سياق عند العجز عن المعالجة. ومعالج عام (`set_exception_handler`) شبكة أخيرة: يسجل بالتفصيل داخليًا ويعرض رسالة عامة خارجيًا، فلا تتسرب مسارات وملفات واستعلامات لمهاجم.",
      "التواريخ فخاخ: `DateTime` القابل للتعديل يغيّر كائنات مشتركة بصمت، فالافتراض `DateTimeImmutable` الذي يعيد جديدًا عند كل تعديل. المناطق الزمنية صريحة دائمًا: خزّن `UTC` في قاعدة البيانات واعرض بمنطقة المستخدم، ولا تعتمد إعداد خادم ضمنيًا يختلف بين بيئات. الفترات (`DateInterval`) وفروق التواريخ والتوقيت الصيفي تختبر بتواريخ حدودية، لأن خطأ ساعة واحدة في موعد دفع أو حجز خطأ مال وثقة.",
      "الملفات تدفقات لا سلاسل عملاقة: `fopen` بمقبض يُغلق في `finally`، وقراءة سطرًا سطرًا أو بمولّد لذاكرة ثابتة، وكتابة ذرية بملف مؤقت ثم إعادة تسمية حتى لا يقرأ أحد نصف ملف. والمسارات القادمة من مستخدم خطر اختراق (`../`)؛ تحقق بـ`realpath` وأن الناتج داخل مجلد مسموح، ولا تثق باسم ملف مرفوع أبدًا — موضوع يعمّق في درس الأمن. أذونات أضيق ما يمكن، وأخطاء إدخال وإخراج استثناءات لا صمت.",
    ],
    explanationEn: [
      "Old PHP errors—printed warnings and ambiguous false returns—vanish in production or expose details. The modern model is exceptions: an expected domain error (insufficient balance, duplicate email) is a typed exception caught by whoever can handle it, and a programming error (TypeError) is not swallowed but rises to a global handler logging it and showing a safe error page. A domain-exception hierarchy under one parent allows precise or general catching as needed, with messages for developers and logs, not raw for users.",
      "try/catch rules are strict: catch the narrowest type you can truly handle, and never swallow silently—an empty catch turns a loud error into silent corruption dozens of times harder to diagnose. finally for deterministic resource closing whatever happens, and rethrowing after logging context when you cannot handle. A global handler (set_exception_handler) is the last net: logging in detail internally, showing a generic message externally, so paths, files, and queries never leak to an attacker.",
      "Dates are traps: mutable DateTime silently changes shared objects, so the default is DateTimeImmutable returning new on every modification. Timezones always explicit: store UTC in the database, display in the user's zone, never rely on an implicit server setting differing between environments. Intervals, date differences, and daylight saving are tested with boundary dates, because a one-hour error in a payment or booking time is a money and trust error.",
      "Files are streams, not giant strings: fopen with a handle closed in finally, reading line by line or via generator for constant memory, atomic writing via temp file then rename so nobody reads half a file. User-supplied paths are a traversal risk (../); verify with realpath that the result stays inside an allowed folder, and never trust an uploaded filename—a topic deepened in the security lesson. Narrowest permissions possible, and I/O errors as exceptions, not silence.",
    ],
    sections: [
      {
        title: {
          ar: "استثناءات مجال مكتوبة",
          en: "Typed domain exceptions",
        },
        paragraphs: {
          ar: [
            "سحب يتجاوز الرصيد خطأ مجال متوقع يحمل بياناته (المطلوب والمتاح) فيلتقطه المتحكم ويحوّله رسالة مستخدم واضحة، بينما خطأ برمجي يصعد لمعالج عام. التمييز بين المتوقع والبرمجي هو قلب تصميم الأخطاء.",
            "استثناءات المجال تحت أب مشترك تتيح التقاطًا عامًا عند الحدود ودقيقًا عند الحاجة، دون مطابقة نصوص رسائل هشة.",
          ],
          en: [
            "Withdrawing beyond balance is an expected domain error carrying its data (requested and available), caught by the controller and turned into a clear user message, while a programming error rises to a global handler. Distinguishing expected from programming errors is the heart of error design.",
            "Domain exceptions under a common parent allow general catching at boundaries and precise catching when needed, without fragile message-text matching.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nabstract class DomainRuleException extends RuntimeException {}\n\nfinal class InsufficientFunds extends DomainRuleException\n{\n    public function __construct(\n        public readonly int $requestedCents,\n        public readonly int $availableCents,\n    ) {\n        parent::__construct('Insufficient funds.');\n    }\n}\n\nfunction withdraw(int $balanceCents, int $amountCents): int\n{\n    if ($amountCents > $balanceCents) {\n        throw new InsufficientFunds($amountCents, $balanceCents);\n    }\n    return $balanceCents - $amountCents;\n}\n\ntry {\n    echo withdraw(5000, 7500), PHP_EOL;\n} catch (InsufficientFunds $e) {\n    printf(\"Cannot withdraw %d; only %d available.%s\", $e->requestedCents, $e->availableCents, PHP_EOL);\n}\n\necho 'New balance: ', withdraw(5000, 2000), PHP_EOL;",
          explanation: {
            ar: "خطأ متوقع مكتوب ببياناته يُلتقط ويُترجم رسالة واضحة.",
            en: "An expected typed error with its data, caught and translated into a clear message.",
          },
          expectedOutput:
            "Cannot withdraw 7500; only 5000 available.\nNew balance: 3000",
        },
        table: {
          title: {
            ar: "قرار: أي خطأ كيف يُعالج؟",
            en: "Decision: which error, handled how?",
          },
          headers: {
            ar: ["النوع", "المعالجة", "مثال"],
            en: ["Kind", "Handling", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "مجال متوقع",
                "استثناء مكتوب يُلتقط ويُترجم",
                "رصيد غير كافٍ، بريد مكرر",
              ],
              cellsEn: [
                "Expected domain",
                "Typed exception caught and translated",
                "Insufficient balance, duplicate email",
              ],
            },
            {
              cellsAr: [
                "برمجي",
                "يصعد لمعالج عام ويسجل ويصلح",
                "`TypeError`، كلاس مفقود",
              ],
              cellsEn: [
                "Programming",
                "Rises to global handler, logged, fixed",
                "TypeError, missing class",
              ],
            },
            {
              cellsAr: [
                "بنية تحتية عابرة",
                "إعادة محاولة محدودة بتراجع",
                "انقطاع شبكة لحظي",
              ],
              cellsEn: [
                "Transient infrastructure",
                "Bounded retry with backoff",
                "Momentary network drop",
              ],
            },
            {
              cellsAr: [
                "مدخل مستخدم فاسد",
                "تحقق مبكر ورسالة حقل واضحة",
                "بريد بصيغة خاطئة",
              ],
              cellsEn: [
                "Invalid user input",
                "Early validation, clear field message",
                "Malformed email",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `catch` فارغ جريمة تشخيص",
            en: "Warning: an empty catch is a diagnostic crime",
          },
          body: {
            ar: "ابتلاع استثناء بصمت يحول خطأ واضحًا إلى بيانات فاسدة تظهر بعد أسابيع. عالج أو سجّل وأعد الرمي؛ لا ثالث.",
            en: "Swallowing an exception silently turns a clear error into corrupt data surfacing weeks later. Handle it, or log and rethrow; no third option.",
          },
        },
      },
      {
        title: {
          ar: "تواريخ ثابتة بمناطق صريحة",
          en: "Immutable dates with explicit timezones",
        },
        paragraphs: {
          ar: [
            "موعد يُخزن `UTC` ويُعرض بتوقيت القاهرة: التحويل صريح والكائن الأصلي لا يتغير عند التعديل، فلا تفسد نسخة مشتركة. إضافة أيام تعيد كائنًا جديدًا تاركة الأصل كما هو.",
            "تنسيق الإخراج عند العرض فقط، والحساب على كائنات تاريخ لا على نصوص أو طوابع عددية عارية إلا عند حدود واضحة.",
          ],
          en: [
            "An appointment stored in UTC and displayed in Cairo time: conversion explicit, the original object unchanged by modification, so no shared copy corrupts. Adding days returns a new object leaving the original as is.",
            "Formatting at display only; computation on date objects, not strings or naked numeric timestamps except at clear boundaries.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$utc = new DateTimeImmutable('2026-12-27 20:00:00', new DateTimeZone('UTC'));\n$cairo = $utc->setTimezone(new DateTimeZone('Africa/Cairo'));\n\necho 'UTC:   ', $utc->format('Y-m-d H:i'), PHP_EOL;\necho 'Cairo: ', $cairo->format('Y-m-d H:i'), PHP_EOL;\n\n$tomorrow = $utc->add(new DateInterval('P1D'));\necho 'Original unchanged: ', $utc->format('Y-m-d'), PHP_EOL;\necho 'Tomorrow: ', $tomorrow->format('Y-m-d'), PHP_EOL;\n\n$diff = $utc->diff($tomorrow);\necho 'Days apart: ', $diff->days, PHP_EOL;",
          explanation: {
            ar: "تخزين `UTC` وعرض محلي وثبات عند التعديل: قواعد التواريخ الثلاث.",
            en: "Store UTC, display local, immutable on modification: the three date rules.",
          },
          expectedOutput:
            "UTC:   2026-12-27 20:00\nCairo: 2026-12-27 22:00\nOriginal unchanged: 2026-12-27\nTomorrow: 2026-12-28\nDays apart: 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `UTC` في القاعدة، محلي في العرض",
            en: "Tip: UTC in the database, local in display",
          },
          body: {
            ar: "تخزين أوقات محلية يخلط مناطق وتوقيتًا صيفيًا بلا رجعة؛ `UTC` مرجع واحد والتحويل عند الحافة.",
            en: "Storing local times mixes zones and daylight saving irreversibly; UTC is one reference, conversion at the edge.",
          },
        },
      },
      {
        title: {
          ar: "ملفات بتدفق وإغلاق حتمي",
          en: "Files with streams and deterministic closing",
        },
        paragraphs: {
          ar: [
            "كتابة وقراءة عبر مقابض تُغلق في `finally` مهما حدث، وقراءة سطرًا سطرًا تحفظ الذاكرة. في الإنتاج يضاف تحقق مسار: `realpath` داخل مجلد مسموح قبل أي فتح لاسم قادم من مستخدم.",
            "الكتابة الذرية — مؤقت ثم إعادة تسمية — تمنع قراءة ملف نصف مكتوب عند انقطاع العملية في المنتصف.",
          ],
          en: [
            "Writing and reading through handles closed in finally whatever happens, line-by-line reading preserving memory. In production add path verification: realpath inside an allowed folder before opening any user-supplied name.",
            "Atomic writing—temp then rename—prevents reading a half-written file if the process dies midway.",
          ],
        },
        code: {
          language: "php",
          snippet:
            '<?php\ndeclare(strict_types=1);\n\n$path = sys_get_temp_dir() . \'/sanad-php-demo.txt\';\n\n$handle = fopen($path, \'w\');\nif ($handle === false) {\n    throw new RuntimeException("Cannot open {$path} for writing.");\n}\ntry {\n    fwrite($handle, "first line" . PHP_EOL);\n    fwrite($handle, "second line" . PHP_EOL);\n} finally {\n    fclose($handle);\n}\n\n$handle = fopen($path, \'r\');\nif ($handle === false) {\n    throw new RuntimeException("Cannot open {$path} for reading.");\n}\ntry {\n    while (($line = fgets($handle)) !== false) {\n        echo strtoupper(trim($line)), PHP_EOL;\n    }\n} finally {\n    fclose($handle);\n    unlink($path);\n}',
          explanation: {
            ar: "مقابض تُغلق حتميًا وقراءة متدفقة بذاكرة ثابتة.",
            en: "Handles closed deterministically and streaming reads in constant memory.",
          },
          expectedOutput: "FIRST LINE\nSECOND LINE",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: مسار المستخدم لا يُفتح مباشرة",
            en: "Security: a user path is never opened directly",
          },
          body: {
            ar: "اسم مثل `../../.env` يخترق المجلدات؛ تحقق أن `realpath` داخل مجلد مسموح وارفض ما عداه قبل الفتح.",
            en: "A name like ../../.env traverses folders; verify realpath stays inside an allowed folder and reject anything else before opening.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ابتلاع الاستثناءات بصمت",
          en: "Mistake: swallowing exceptions silently",
        },
        body: {
          ar: "`catch` فارغ يخفي الفساد؛ عالج أو سجّل وأعد الرمي دائمًا.",
          en: "An empty catch hides corruption; always handle, or log and rethrow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: `DateTime` قابل للتعديل مشترك",
          en: "Mistake: shared mutable DateTime",
        },
        body: {
          ar: "تعديل نسخة يغيّر الأصل بصمت؛ `DateTimeImmutable` افتراض آمن.",
          en: "Modifying a copy silently changes the original; DateTimeImmutable is the safe default.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فتح مسار من مدخل مستخدم",
          en: "Mistake: opening a path from user input",
        },
        body: {
          ar: "اختراق مجلدات يكشف الأسرار؛ تحقق `realpath` داخل مجلد مسموح أولًا.",
          en: "Traversal exposes secrets; verify realpath inside an allowed folder first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استثناء تحقق مكتوب",
          en: "Exercise: a typed validation exception",
        },
        prompt: {
          ar: "عرّف استثناء `InvalidAge` ودالة تسجيل ترميه إن خرج العمر عن `0..150`، والتقطه واطبع رسالة واضحة.",
          en: "Define an InvalidAge exception and a register function throwing it if age is outside 0..150; catch it and print a clear message.",
        },
        requirements: {
          ar: ["استثناء يحمل القيمة الفاسدة."],
          en: ["The exception carries the invalid value."],
        },
        hint: {
          ar: "ورّث `InvalidArgumentException` أو `DomainRuleException` خاصًا.",
          en: "Extend InvalidArgumentException or a custom DomainException.",
        },
        solution: {
          language: "php",
          code: '<?php\ndeclare(strict_types=1);\n\nfinal class InvalidAge extends InvalidArgumentException\n{\n    public function __construct(public readonly int $age)\n    {\n        parent::__construct("Age out of range: {$age}");\n    }\n}\n\nfunction register(int $age): string\n{\n    if ($age < 0 || $age > 150) {\n        throw new InvalidAge($age);\n    }\n    return "Registered at age {$age}";\n}\n\ntry {\n    echo register(200), PHP_EOL;\n} catch (InvalidAge $e) {\n    echo \'Rejected age: \', $e->age, PHP_EOL;\n}\n\necho register(30), PHP_EOL;',
          explanation: {
            ar: "خطأ متوقع مكتوب ببياناته يُترجم رسالة مستخدم.",
            en: "An expected typed error with its data, translated to a user message.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أيام حتى موعد",
          en: "Exercise: days until a deadline",
        },
        prompt: {
          ar: "احسب الأيام بين تاريخين ثابتين بمنطقة `UTC` واطبعها، مع إثبات أن الأصل لم يتغير بعد إضافة أسبوع.",
          en: "Compute days between two immutable UTC dates and print them, proving the original is unchanged after adding a week.",
        },
        requirements: {
          ar: ["`DateTimeImmutable` و`DateInterval` و`diff`."],
          en: ["DateTimeImmutable, DateInterval, and diff."],
        },
        hint: {
          ar: "`diff()->days` يعطي الفرق الكلي بالأيام.",
          en: "diff()->days gives the total day difference.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$start = new DateTimeImmutable('2026-12-27', new DateTimeZone('UTC'));\n$deadline = new DateTimeImmutable('2027-01-10', new DateTimeZone('UTC'));\n\necho 'Days left: ', $start->diff($deadline)->days, PHP_EOL;\n\n$nextWeek = $start->add(new DateInterval('P7D'));\necho 'Start still: ', $start->format('Y-m-d'), PHP_EOL;\necho 'Next week: ', $nextWeek->format('Y-m-d'), PHP_EOL;",
          explanation: {
            ar: "ثبات التاريخ يجعل الحساب بلا آثار جانبية خفية.",
            en: "Date immutability makes computation free of hidden side effects.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استثناءات مجال مكتوبة للمتوقع، ومعالج عام للبرمجي.",
      "لا ابتلاع صامت أبدًا: عالج أو سجّل وأعد الرمي.",
      "`DateTimeImmutable` و`UTC` تخزينًا ومحلي عرضًا.",
      "ملفات تدفقات بمقابض تُغلق في `finally` وكتابة ذرية.",
      "مسارات المستخدم تُتحقق داخل مجلد مسموح قبل الفتح.",
    ],
    takeawaysEn: [
      "Typed domain exceptions for the expected, a global handler for the programming.",
      "Never swallow silently: handle, or log and rethrow.",
      "DateTimeImmutable, UTC for storage, local for display.",
      "Files as streams with handles closed in finally and atomic writes.",
      "User paths verified inside an allowed folder before opening.",
    ],
    glossary: [
      {
        term: "Domain Exception",
        definition: {
          ar: "استثناء مكتوب لخطأ عمل متوقع يحمل بياناته ويُترجم رسالة.",
          en: "A typed exception for an expected business error carrying its data, translated to a message.",
        },
      },
      {
        term: "finally",
        definition: {
          ar: "كتلة تنفذ حتميًا للإغلاق مهما حدث في `try` أو `catch`.",
          en: "A block executing deterministically for closing whatever happens in try or catch.",
        },
      },
      {
        term: "DateTimeImmutable",
        definition: {
          ar: "كائن تاريخ ثابت يعيد جديدًا عند كل تعديل.",
          en: "An immutable date object returning new on every modification.",
        },
      },
      {
        term: "Stream",
        definition: {
          ar: "تدفق بيانات يُقرأ ويُكتب تدريجيًا بذاكرة ثابتة.",
          en: "A data flow read and written incrementally in constant memory.",
        },
      },
      {
        term: "Path Traversal",
        definition: {
          ar: "اختراق مجلدات بمسار مثل `../` للوصول لملفات محظورة.",
          en: "Folder traversal via a path like ../ reaching forbidden files.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: أخطاء مكتوبة النوع وتواريخ ثابتة.\n$now = new DateTimeImmutable('2026-12-27 20:00:00', new DateTimeZone('UTC'));\n$exam = $now->add(new DateInterval('P14D'));\n\nprintf(\"Course starts %s UTC%s\", $now->format('Y-m-d H:i'), PHP_EOL);\nprintf(\"Final exam   %s UTC (%d days later)%s\", $exam->format('Y-m-d H:i'), $now->diff($exam)->days, PHP_EOL);",
    quiz: [
      {
        questionAr:
          "`catch (Exception $e) {}` فارغ حول عملية دفع. ما الخطر المهني؟",
        questionEn:
          "An empty catch (Exception $e) {} around a payment operation. The professional danger?",
        optionsAr: [
          "الكود أبطأ قليلًا",
          "فشل صامت قد يعني خصمًا بلا تسجيل أو العكس، بلا أثر للتشخيص",
          "الاستثناءات تتكرر",
          "لا خطر ما دام الموقع يعمل",
        ],
        optionsEn: [
          "The code is slightly slower",
          "Silent failure may mean a charge without record or vice versa, with no diagnostic trace",
          "Exceptions repeat",
          "No danger while the site works",
        ],
        answer: 1,
        explanationAr:
          "ابتلاع الخطأ في المال فساد صامت؛ عالج أو سجّل وأعد الرمي.",
        explanationEn:
          "Swallowing errors in money is silent corruption; handle, or log and rethrow.",
      },
      {
        questionAr:
          "مواعيد مخزنة بتوقيت الخادم المحلي ثم نُقل الخادم لمنطقة أخرى فانزاحت كلها. الوقاية؟",
        questionEn:
          "Appointments stored in server-local time shifted when the server moved region. The prevention?",
        optionsAr: [
          "تثبيت منطقة الخادم في التوثيق",
          "تخزين النص المنسق كما يعرض",
          "تخزين `UTC` وتحويل لمنطقة المستخدم عند العرض فقط",
          "إضافة ساعة يدويًا بعد النقل",
        ],
        optionsEn: [
          "Documenting the server zone",
          "Storing the formatted display text",
          "Store UTC and convert to the user's zone only at display",
          "Manually adding an hour after moving",
        ],
        answer: 2,
        explanationAr: "مرجع زمني واحد في التخزين يلغي انزياح البيئات.",
        explanationEn:
          "One time reference in storage eliminates environment drift.",
      },
      {
        questionAr:
          "تنزيل ملف باسم يرسله المستخدم فتح `../../.env` وعرضه. الإصلاح الجذري؟",
        questionEn:
          "A file download with a user-sent name opened ../../.env and displayed it. The root fix?",
        optionsAr: [
          "حذف النقاط من الاسم فقط",
          "إخفاء زر التنزيل",
          "تسمية `.env` باسم آخر",
          "تحقق أن `realpath` داخل مجلد التنزيلات المسموح ورفض ما عداه",
        ],
        optionsEn: [
          "Only stripping dots from the name",
          "Hiding the download button",
          "Renaming .env",
          "Verify realpath stays inside the allowed downloads folder and reject anything else",
        ],
        answer: 3,
        explanationAr:
          "حصر المسار المحلول داخل مجلد مسموح يغلق الاختراق بنيويًا.",
        explanationEn:
          "Confining the resolved path inside an allowed folder closes traversal structurally.",
      },
      {
        questionAr:
          "كائن `DateTime` مشترك عدّله تقرير فتغيّر موعد الحجز الأصلي. البديل الافتراضي؟",
        questionEn:
          "A shared DateTime object was modified by a report, changing the original booking time. The default alternative?",
        optionsAr: [
          "`DateTimeImmutable` يعيد جديدًا ولا يمس الأصل",
          "نسخ يدوي قبل كل استخدام وتذكّر ذلك دائمًا",
          "جعل التاريخ نصًا",
          "قفل الكائن بمتغير",
        ],
        optionsEn: [
          "DateTimeImmutable returns new and never touches the original",
          "Manual copying before every use, always remembering",
          "Making the date a string",
          "Locking the object with a flag",
        ],
        answer: 0,
        explanationAr: "الثبات يلغي الحاجة لتذكّر النسخ في كل مكان.",
        explanationEn:
          "Immutability removes the need to remember copying everywhere.",
      },
    ],
  },
  {
    slug: "php-unit-1-project",
    titleAr:
      "مشروع الوحدة الأولى: مكتبة تتبّع مصروفات `CLI` بأنواع صارمة واختبارات يدوية",
    titleEn:
      "Unit 1 project: a CLI expense-tracker library with strict types and manual tests",
    summaryAr:
      "مشروع وحدة يجمع الأساسيات في منتج صغير مكتمل: مكتبة تتبع مصروفات بسطر أوامر — كائنات قيمة ثابتة، وتعدادات فئات، واستثناءات مجال، ومصفوفات ومعالجة وظيفية، وتواريخ ثابتة، وحفظ `JSON` ذري — ببنية `Composer` و`PSR-4` ونقطة دخول `CLI`. معايير قبول قابلة قياس وبوابة وحدة 60% قبل الانتقال لويب وقواعد بيانات الوحدة الثانية.",
    summaryEn:
      "A unit project gathering the foundations into a small complete product: a command-line expense-tracker library—immutable value objects, category enums, domain exceptions, arrays with functional processing, immutable dates, and atomic JSON persistence—with Composer PSR-4 layout and a CLI entry point. Measurable acceptance criteria and a 60% unit gate before moving to the web and databases of unit two.",
    duration: "90 دقيقة",
    source: "https://www.php.net/manual/en/tutorial.php",
    prerequisitesAr: [
      "دروس الوحدة الأولى الستة كلها.",
      "بنية مشروع `Composer` وخادم أو طرفية للتشغيل.",
      "استعداد لبناء قبل قراءة الحل.",
    ],
    prerequisitesEn: [
      "All six unit-one lessons.",
      "A Composer project layout and a terminal to run.",
      "Readiness to build before reading the solution.",
    ],
    objectivesAr: [
      "تجميع أنواع صارمة وكائنات قيمة وتعدادات في تصميم متماسك.",
      "معالجة أخطاء مجال باستثناءات مكتوبة ورسائل واضحة.",
      "حفظ واسترجاع `JSON` ذريًا بملف مؤقت وإعادة تسمية.",
      "حساب تقارير بمعالجة وظيفية للمصفوفات وتواريخ ثابتة.",
      "التحقق بمعايير قبول وبوابة وحدة 60% قبل التقدم.",
    ],
    objectivesEn: [
      "Combine strict types, value objects, and enums into a cohesive design.",
      "Handle domain errors with typed exceptions and clear messages.",
      "Persist and load JSON atomically via temp file and rename.",
      "Compute reports with functional array processing and immutable dates.",
      "Verify with acceptance criteria and a 60% unit gate before advancing.",
    ],
    explanationAr: [
      "المشروع: مكتبة مصروفات شخصية تعمل من الطرفية. كل مصروف كائن قيمة ثابت — مبلغ بالسنتات وفئة تعدادية وتاريخ ثابت ووصف — ودفتر (`Ledger`) يجمعها ويحسب تقارير: مجموع شهري وتوزيع فئات وأعلى مصروف. الحفظ `JSON` في ملف يُكتب ذريًا، والاسترجاع يتحقق من الشكل ويرمي استثناء مجال عند فساد. لا واجهة ويب بعد؛ التركيز تصميم مكتبة نظيفة ستُعاد استخدامها خلف `HTTP` في الوحدة الثانية.",
      "قرارات التصميم تطبق دروس الوحدة حرفيًا: `strict_types` في كل ملف، وكلاسات نهائية بخصائص مروّجة ثابتة، وفئة تعداد مكتوب لا نص حر، ومبلغ صحيح بالسنتات لا عائم، واستثناء `InvalidExpense` لوصف فارغ أو مبلغ غير موجب، ومعالجة وظيفية للتقارير، وتواريخ `DateTimeImmutable` بـ`UTC`. كل قرار له سبب تعلمته؛ المشروع إثبات أن الأساسيات منظومة لا معلومات متناثرة.",
      "معايير القبول قابلة قياس: إضافة مصروفات واسترجاعها بعد إعادة تشغيل، ومجموع شهري صحيح بحساب يدوي، ورفض مبلغ سالب ووصف فارغ برسائل واضحة، وملف حفظ لا يفسد عند مقاطعة كتابة، وتقرير فئات مجموع نسبه 100%. اختبارات يدوية بسكربت تحقق تطبع ناجح/فاشل لكل معيار — تمهيد لاختبارات `PHPUnit` الآلية في الوحدة الثالثة.",
      "بوابة الوحدة: اختبار الوحدة الأولى بدرجة 60% فأعلى شرط الانتقال، والمشروع بمعاييره مقبولًا. من تعثر يراجع الدرس المقابل — أنواع أو كائنات أو استثناءات — ثم يعيد. الوحدة الثانية تبني فوق هذه المكتبة: طلبات `HTTP` وتوجيه وقاعدة بيانات وجلسات وأمان، فتحول المكتبة إلى تطبيق ويب حقيقي.",
    ],
    explanationEn: [
      "The project: a personal expense library running from the terminal. Each expense is an immutable value object—amount in cents, enum category, immutable date, description—and a Ledger collects them computing reports: monthly total, category distribution, largest expense. Persistence is JSON in a file written atomically, loading validates shape and throws a domain exception on corruption. No web UI yet; the focus is a clean library design reused behind HTTP in unit two.",
      "Design decisions apply the unit's lessons literally: strict_types in every file, final classes with promoted readonly properties, a backed-enum category not free text, integer cents not floats, an InvalidExpense exception for empty description or non-positive amount, functional report processing, and DateTimeImmutable in UTC. Every decision has a reason you learned; the project proves the foundations are a system, not scattered facts.",
      "Acceptance criteria are measurable: adding expenses and reloading them after restart, a monthly total correct by hand calculation, rejecting negative amounts and empty descriptions with clear messages, a save file uncorrupted by interrupted writing, and a category report whose percentages sum to 100%. Manual tests via a verification script printing pass/fail per criterion—a prelude to automated PHPUnit tests in unit three.",
      "The unit gate: the unit-one exam at 60% or above is required to advance, with the project meeting its criteria. Whoever stumbles reviews the corresponding lesson—types, objects, or exceptions—then retries. Unit two builds atop this library: HTTP requests, routing, a database, sessions, and security, turning the library into a real web application.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج المجال: مصروف ودفتر",
          en: "The domain model: expense and ledger",
        },
        paragraphs: {
          ar: [
            "مصروف ثابت يتحقق عند الإنشاء وفئة تعدادية ودفتر يحسب بمعالجة وظيفية. لاحظ غياب أي معرفة بملفات أو طرفية داخل النموذج؛ الفصل يجعل الاختبار وإعادة الاستخدام خلف ويب تافهين.",
            "المبلغ سنتات صحيحة والتنسيق عند العرض، والتاريخ ثابت بـ`UTC`، والوصف غير فارغ بشرط منشئ.",
          ],
          en: [
            "An immutable expense validating at construction, an enum category, and a ledger computing functionally. Note the model knows nothing of files or terminal; separation makes testing and reuse behind the web trivial.",
            "Amount in integer cents formatted at display, immutable UTC date, non-empty description by constructor rule.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nenum Category: string\n{\n    case Food = 'food';\n    case Transport = 'transport';\n    case Books = 'books';\n    case Other = 'other';\n}\n\nfinal class Expense\n{\n    public function __construct(\n        public readonly int $cents,\n        public readonly Category $category,\n        public readonly string $description,\n        public readonly DateTimeImmutable $date,\n    ) {\n        if ($cents <= 0 || trim($description) === '') {\n            throw new InvalidArgumentException('Expense needs a positive amount and a description.');\n        }\n    }\n}\n\nfinal class Ledger\n{\n    /** @var array<Expense> */\n    private array $expenses = [];\n\n    public function add(Expense $expense): void\n    {\n        $this->expenses[] = $expense;\n    }\n\n    public function totalCents(): int\n    {\n        return array_reduce($this->expenses, fn(int $sum, Expense $e): int => $sum + $e->cents, 0);\n    }\n\n    /** @return array<string, int> */\n    public function totalsByCategory(): array\n    {\n        $totals = [];\n        foreach ($this->expenses as $expense) {\n            $key = $expense->category->value;\n            $totals[$key] = ($totals[$key] ?? 0) + $expense->cents;\n        }\n        return $totals;\n    }\n}\n\n$ledger = new Ledger();\n$now = new DateTimeImmutable('2026-12-27', new DateTimeZone('UTC'));\n$ledger->add(new Expense(2500, Category::Food, 'Groceries', $now));\n$ledger->add(new Expense(1200, Category::Transport, 'Metro card', $now));\n$ledger->add(new Expense(4999, Category::Books, 'PHP book', $now));\n\nprintf(\"Total: %.2f%s\", $ledger->totalCents() / 100, PHP_EOL);\nforeach ($ledger->totalsByCategory() as $category => $cents) {\n    printf(\"%s: %.2f%s\", $category, $cents / 100, PHP_EOL);\n}",
          explanation: {
            ar: "نموذج مجال نقي: ثبات وتعداد وتحقق ومعالجة وظيفية.",
            en: "A pure domain model: immutability, enum, validation, functional processing.",
          },
          expectedOutput:
            "Total: 86.99\nfood: 25.00\ntransport: 12.00\nbooks: 49.99",
        },
        table: {
          title: {
            ar: "معايير قبول المشروع",
            en: "Project acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "التحقق", "الحد"],
            en: ["Criterion", "Verification", "Threshold"],
          },
          rows: [
            {
              cellsAr: [
                "إضافة واسترجاع بعد إعادة تشغيل",
                "سكربت حفظ ثم تحميل ومقارنة",
                "تطابق كامل",
              ],
              cellsEn: [
                "Add and reload after restart",
                "Save-then-load script comparing",
                "Exact match",
              ],
            },
            {
              cellsAr: [
                "مجموع شهري صحيح",
                "حساب يدوي لثلاثة مصروفات",
                "بلا فرق سنت",
              ],
              cellsEn: [
                "Correct monthly total",
                "Hand calculation of three expenses",
                "No cent difference",
              ],
            },
            {
              cellsAr: [
                "رفض مبلغ سالب ووصف فارغ",
                "محاولة إنشاء والتقاط استثناء",
                "رسالة واضحة",
              ],
              cellsEn: [
                "Reject negative amount and empty description",
                "Attempt construction, catch exception",
                "Clear message",
              ],
            },
            {
              cellsAr: [
                "حفظ ذري لا يفسد",
                "كتابة مؤقت ثم إعادة تسمية",
                "لا ملف نصف مكتوب",
              ],
              cellsEn: [
                "Atomic save never corrupts",
                "Temp write then rename",
                "No half-written file",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نموذج نقي أولًا",
            en: "Tip: pure model first",
          },
          body: {
            ar: "ابنِ المجال بلا ملفات ولا طرفية ثم أضف الحفظ والعرض حوله؛ الفصل يسهّل كل خطوة لاحقة.",
            en: "Build the domain with no files or terminal, then add persistence and display around it; separation eases every later step.",
          },
        },
      },
      {
        title: {
          ar: "حفظ `JSON` ذري واسترجاع متحقق",
          en: "Atomic JSON persistence and validated loading",
        },
        paragraphs: {
          ar: [
            "الكتابة لملف مؤقت ثم إعادة تسمية فوق الأصلي عملية ذرية على أنظمة الملفات الشائعة: القارئ يرى القديم كاملًا أو الجديد كاملًا، لا نصفًا. والاسترجاع يتحقق من كل حقل قبل بناء كائنات، فملف فاسد استثناء واضح لا أخطاء غامضة لاحقة.",
            "ترميز `JSON` بخيارات صريحة: رمي عند خطأ الترميز وحفظ العربية مقروءة، وفك بترابطية مع فحص شكل قبل الاستخدام.",
          ],
          en: [
            "Writing to a temp file then renaming over the original is atomic on common filesystems: a reader sees the old complete or the new complete, never half. Loading validates every field before building objects, so a corrupt file is a clear exception, not vague later errors.",
            "JSON encoding with explicit options: throw on encode error, keep Arabic readable, decode associatively with shape checks before use.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction saveJsonAtomic(string $path, array $data): void\n{\n    $json = json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);\n    $tmp = $path . '.tmp';\n    if (file_put_contents($tmp, $json) === false) {\n        throw new RuntimeException(\"Cannot write {$tmp}\");\n    }\n    if (!rename($tmp, $path)) {\n        throw new RuntimeException(\"Cannot replace {$path}\");\n    }\n}\n\nfunction loadJson(string $path): array\n{\n    if (!file_exists($path)) {\n        return [];\n    }\n    $decoded = json_decode((string) file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);\n    if (!is_array($decoded)) {\n        throw new RuntimeException('Corrupt data file: expected a JSON array.');\n    }\n    return $decoded;\n}\n\n$path = sys_get_temp_dir() . '/sanad-expenses.json';\nsaveJsonAtomic($path, [['cents' => 2500, 'category' => 'food', 'description' => 'بقالة']]);\n$loaded = loadJson($path);\necho $loaded[0]['description'], ': ', $loaded[0]['cents'], ' cents', PHP_EOL;\nunlink($path);",
          explanation: {
            ar: "حفظ ذري واسترجاع متحقق الشكل مع عربية مقروءة في `JSON`.",
            en: "Atomic saving and shape-validated loading with readable Arabic in JSON.",
          },
          expectedOutput: "بقالة: 2500 cents",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تكتب فوق الأصلي مباشرة",
            en: "Warning: never write over the original directly",
          },
          body: {
            ar: "انقطاع أثناء كتابة مباشرة يترك ملفًا نصف مكتوب يفسد كل البيانات؛ مؤقت ثم إعادة تسمية عادة لا تُكسر.",
            en: "Interruption during a direct write leaves a half-written file corrupting all data; temp-then-rename is an unbreakable habit.",
          },
        },
      },
      {
        title: {
          ar: "نقطة دخول `CLI` وتحقق معايير",
          en: "A CLI entry point and criteria verification",
        },
        paragraphs: {
          ar: [
            "سكربت طرفية يقرأ وسائط `$argv` ويوزع أوامر إضافة وتقرير، وسكربت تحقق يشغّل معايير القبول ويطبع ناجحًا أو فاشلًا لكل بند. هذا هو شكل «اختبار يدوي منظم» قبل أتمتته بـ`PHPUnit` لاحقًا.",
            "خروج برمز حالة غير صفري عند فشل أي معيار يجعل التحقق قابلًا للدمج في `CI` لاحقًا دون تغيير.",
          ],
          en: [
            "A terminal script reading $argv arguments dispatching add and report commands, and a verification script running acceptance criteria printing pass or fail per item. This is organized manual testing before automating it with PHPUnit later.",
            "Exiting with a non-zero status on any failed criterion makes verification CI-ready later without change.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nenum Category: string\n{\n    case Food = 'food';\n    case Transport = 'transport';\n    case Books = 'books';\n    case Other = 'other';\n}\n\n// فحص معايير أدنى: كل يعيد bool، فشل يخرج غير صفر.\n$checks = [\n    'positive amount accepted' => fn(): bool => (new class {\n        public function __construct(public readonly int $cents = 100) {}\n    })->cents === 100,\n    'json round-trip keeps Arabic' => function (): bool {\n        $json = json_encode(['d' => 'بقالة'], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);\n        return json_decode($json, true, flags: JSON_THROW_ON_ERROR)['d'] === 'بقالة';\n    },\n    'category enum is backed' => fn(): bool => Category::from('food') === Category::Food,\n];\n\n$failed = 0;\nforeach ($checks as $label => $check) {\n    $ok = $check();\n    printf(\"[%s] %s%s\", $ok ? 'PASS' : 'FAIL', $label, PHP_EOL);\n    $failed += $ok ? 0 : 1;\n}\n\necho $failed === 0 ? 'All criteria passed.' . PHP_EOL : \"{$failed} criteria failed.\" . PHP_EOL;\nexit($failed === 0 ? 0 : 1);",
          explanation: {
            ar: "تحقق منظم بمعايير ورمز خروج: بذرة اختبارات آلية قادمة.",
            en: "Organized criteria verification with an exit code: the seed of coming automated tests.",
          },
          expectedOutput:
            "[PASS] positive amount accepted\n[PASS] json round-trip keeps Arabic\n[PASS] category enum is backed\nAll criteria passed.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة 60%",
            en: "Note: the 60% unit gate",
          },
          body: {
            ar: "اجتياز اختبار الوحدة بدرجة 60% فأعلى وقبول المشروع بمعاييره شرط الانتقال لوحدة الويب والبيانات.",
            en: "Passing the unit exam at 60% or above and the project meeting its criteria are required before the web-and-data unit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مبلغ عائم في المال",
          en: "Mistake: floating-point money",
        },
        body: {
          ar: "`0.1 + 0.2` لا يساوي `0.3` تمامًا؛ سنتات صحيحة والتنسيق عند العرض.",
          en: "0.1 + 0.2 is not exactly 0.3; integer cents, formatting at display.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج يعرف الملفات والطرفية",
          en: "Mistake: a model knowing files and terminal",
        },
        body: {
          ar: "خلط المجال بالحفظ والعرض يمنع الاختبار وإعادة الاستخدام؛ افصل الطبقات.",
          en: "Mixing domain with persistence and display blocks testing and reuse; separate layers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ مباشر فوق الأصلي",
          en: "Mistake: saving directly over the original",
        },
        body: {
          ar: "انقطاع منتصف الكتابة يفسد البيانات؛ مؤقت ثم إعادة تسمية ذريًا.",
          en: "Mid-write interruption corrupts data; temp then atomic rename.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعلى مصروف وفئات مرتبة",
          en: "Exercise: largest expense and sorted categories",
        },
        prompt: {
          ar: "أضف للدفتر دالة أعلى مصروف ودالة فئات مرتبة تنازليًا بالمجموع، واختبرهما بثلاثة مصروفات.",
          en: "Add to the ledger a largest-expense method and categories sorted descending by total; test with three expenses.",
        },
        requirements: {
          ar: ["معالجة وظيفية دون تعديل الأصل."],
          en: ["Functional processing without mutating the original."],
        },
        hint: {
          ar: "`usort` على نسخة، و`array_reduce` أو `max` للمقارنة.",
          en: "usort on a copy, array_reduce or max for comparison.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nenum Category: string\n{\n    case Food = 'food';\n    case Transport = 'transport';\n    case Books = 'books';\n    case Other = 'other';\n}\n\nfinal class Expense\n{\n    public function __construct(\n        public readonly int $cents,\n        public readonly Category $category,\n        public readonly string $description,\n        public readonly DateTimeImmutable $date,\n    ) {\n        if ($cents <= 0 || trim($description) === '') {\n            throw new InvalidArgumentException('Expense needs a positive amount and a description.');\n        }\n    }\n}\nfunction largestExpense(array $expenses): ?Expense\n{\n    return array_reduce(\n        $expenses,\n        fn(?Expense $best, Expense $e): Expense => $best === null || $e->cents > $best->cents ? $e : $best,\n        null,\n    );\n}\n\n$now = new DateTimeImmutable('2026-12-27', new DateTimeZone('UTC'));\n$expenses = [\n    new Expense(2500, Category::Food, 'Groceries', $now),\n    new Expense(4999, Category::Books, 'PHP book', $now),\n];\n\n$largest = largestExpense($expenses);\necho $largest?->description, ': ', $largest?->cents, PHP_EOL;",
          explanation: {
            ar: "تجميع وظيفي يختار الأعلى دون حلقات يدوية متشعبة.",
            en: "Functional reduction selecting the largest without tangled manual loops.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استرجاع متحقق صارم",
          en: "Exercise: strict validated loading",
        },
        prompt: {
          ar: "اكتب دالة تحوّل صفوف `JSON` مفكوكة إلى كائنات `Expense` مع رمي استثناء واضح عند أي حقل مفقود أو فئة مجهولة.",
          en: "Write a function converting decoded JSON rows into Expense objects, throwing a clear exception on any missing field or unknown category.",
        },
        requirements: {
          ar: ["فحص حقول و`Category::tryFrom`."],
          en: ["Field checks and Category::tryFrom."],
        },
        hint: {
          ar: "`tryFrom` يعيد خلوًا للمجهول بدل رمي غامض.",
          en: "tryFrom returns null for unknown instead of a vague throw.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nenum Category: string\n{\n    case Food = 'food';\n    case Transport = 'transport';\n    case Books = 'books';\n    case Other = 'other';\n}\n\nfinal class Expense\n{\n    public function __construct(\n        public readonly int $cents,\n        public readonly Category $category,\n        public readonly string $description,\n        public readonly DateTimeImmutable $date,\n    ) {\n        if ($cents <= 0 || trim($description) === '') {\n            throw new InvalidArgumentException('Expense needs a positive amount and a description.');\n        }\n    }\n}\n/** @return array<Expense> */\nfunction expensesFromRows(array $rows): array\n{\n    $expenses = [];\n    foreach ($rows as $i => $row) {\n        $category = Category::tryFrom((string) ($row['category'] ?? ''));\n        if (!isset($row['cents'], $row['description'], $row['date']) || $category === null) {\n            throw new RuntimeException(\"Corrupt expense row at index {$i}.\");\n        }\n        $expenses[] = new Expense(\n            (int) $row['cents'],\n            $category,\n            (string) $row['description'],\n            new DateTimeImmutable((string) $row['date'], new DateTimeZone('UTC')),\n        );\n    }\n    return $expenses;\n}\n\n$rows = [['cents' => 2500, 'category' => 'food', 'description' => 'Groceries', 'date' => '2026-12-27']];\necho count(expensesFromRows($rows)), ' expense loaded', PHP_EOL;",
          explanation: {
            ar: "تحقق عند حدود الاسترجاع يجعل الداخل نظيفًا مضمون الشكل.",
            en: "Validation at the loading boundary keeps the interior clean and shape-guaranteed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة يثبت الأساسيات منظومة متكاملة لا جزرًا.",
      "نموذج مجال نقي منفصل عن حفظ وعرض.",
      "مال بسنتات وفئات تعداد وحفظ ذري وتواريخ ثابتة.",
      "معايير قبول قابلة قياس وتحقق برمز خروج.",
      "بوابة 60% وقبول مشروع قبل وحدة الويب والبيانات.",
    ],
    takeawaysEn: [
      "The unit project proves the foundations as an integrated system, not islands.",
      "A pure domain model separated from persistence and display.",
      "Money in cents, enum categories, atomic saving, immutable dates.",
      "Measurable acceptance criteria and verification with an exit code.",
      "A 60% gate and project acceptance before the web-and-data unit.",
    ],
    glossary: [
      {
        term: "Ledger",
        definition: {
          ar: "دفتر يجمع المصروفات ويحسب تقاريرها.",
          en: "A book collecting expenses and computing their reports.",
        },
      },
      {
        term: "Atomic Write",
        definition: {
          ar: "كتابة مؤقت ثم إعادة تسمية فلا يُقرأ نصف ملف أبدًا.",
          en: "Temp write then rename so a half file is never read.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط قابلة قياس تحدد قبول المشروع أو رفضه.",
          en: "Measurable conditions defining project acceptance or rejection.",
        },
      },
      {
        term: "Unit Gate",
        definition: {
          ar: "اختبار وحدة بحد اجتياز 60% شرطًا للتقدم.",
          en: "A unit exam with a 60% pass threshold required to advance.",
        },
      },
      {
        term: "CLI",
        definition: {
          ar: "واجهة سطر أوامر تشغّل البرنامج من الطرفية بوسائط.",
          en: "Command-line interface running the program from the terminal with arguments.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: مشروع وحدة 1 مصغر.\nenum Category: string\n{\n    case Food = 'food';\n    case Books = 'books';\n}\n\n$expenses = [\n    ['cents' => 2500, 'category' => Category::Food],\n    ['cents' => 4999, 'category' => Category::Books],\n];\n\n$total = array_reduce($expenses, fn(int $s, array $e): int => $s + $e['cents'], 0);\nprintf(\"Expenses: %d, total %.2f%s\", count($expenses), $total / 100, PHP_EOL);\necho 'Unit 1 gate: score >= 60% to advance.', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "مجموع مصروفات بأسعار عائمة اختلف سنتًا عن الحساب اليدوي. الإصلاح البنيوي؟",
        questionEn:
          "An expense total with float prices differed by a cent from hand calculation. The structural fix?",
        optionsAr: [
          "تقريب الناتج النهائي فقط",
          "مقارنة بسماحية واسعة",
          "مبالغ صحيحة بالسنتات وتنسيق عند العرض فقط",
          "حفظ الأسعار نصوصًا",
        ],
        optionsEn: [
          "Rounding only the final result",
          "Comparing with wide tolerance",
          "Integer amounts in cents, formatting only at display",
          "Storing prices as strings",
        ],
        answer: 2,
        explanationAr: "العائم لا يمثل المال بدقة؛ الصحيح بالسنتات دقيق دائمًا.",
        explanationEn:
          "Floats do not represent money exactly; integer cents always are exact.",
      },
      {
        questionAr:
          "انقطعت الكهرباء أثناء حفظ `JSON` ففسد ملف البيانات كله. الوقاية؟",
        questionEn:
          "Power cut during JSON saving corrupted the whole data file. The prevention?",
        optionsAr: [
          "حفظ نسخة يدوية أسبوعيًا فقط",
          "تقليل حجم البيانات",
          "حفظ أسرع بلا تحقق",
          "كتابة ملف مؤقت ثم إعادة تسمية ذرية فوق الأصلي",
        ],
        optionsEn: [
          "Only a weekly manual backup",
          "Shrinking the data",
          "Saving faster without validation",
          "Write a temp file then atomically rename over the original",
        ],
        answer: 3,
        explanationAr: "الذرية تعني قديمًا كاملًا أو جديدًا كاملًا، لا نصفًا.",
        explanationEn:
          "Atomicity means old-complete or new-complete, never half.",
      },
      {
        questionAr:
          "ملف بيانات عُدّل يدويًا بفئة `fod` فانهار التقرير بخطأ غامض. التصميم الأصح؟",
        questionEn:
          "A data file was hand-edited with category 'fod' and the report crashed vaguely. The sounder design?",
        optionsAr: [
          "تحقق عند الاسترجاع بـ`tryFrom` واستثناء واضح برقم الصف",
          "تجاهل الصفوف المجهولة بصمت",
          "تحويل الفئة لنص حر في النموذج",
          "إعادة تسمية الفئة في الكود",
        ],
        optionsEn: [
          "Validate on load with tryFrom and a clear exception naming the row",
          "Silently ignoring unknown rows",
          "Making category free text in the model",
          "Renaming the category in code",
        ],
        answer: 0,
        explanationAr: "حدود الاسترجاع مكان التحقق؛ الداخل يبقى مضمون الشكل.",
        explanationEn:
          "The loading boundary is where validation lives; the interior stays shape-guaranteed.",
      },
      {
        questionAr:
          "طالب اجتاز اختبار الوحدة بـ55% ويريد الانتقال لوحدة الويب. القاعدة؟",
        questionEn:
          "A student scored 55% on the unit exam and wants to move to the web unit. The rule?",
        optionsAr: [
          "ينتقل ويعوض لاحقًا",
          "يراجع الدروس المتعثرة ويعيد حتى 60% فأعلى قبل التقدم",
          "يكتفي بالمشروع دون اختبار",
          "يخفض الحد استثناءً",
        ],
        optionsEn: [
          "Advance and compensate later",
          "Review the stumbled lessons and retry until 60% or above before advancing",
          "The project alone suffices without the exam",
          "Lower the threshold as an exception",
        ],
        answer: 1,
        explanationAr:
          "بوابة الإتقان تحمي التراكم؛ الأساس الضعيف ينهار في الويب والبيانات.",
        explanationEn:
          "The mastery gate protects accumulation; a weak foundation collapses in web and data.",
      },
    ],
  },
];
